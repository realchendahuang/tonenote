import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionTransition } from "@registry/systems/brands/tone/modules/portal";
import type { Locale, ToneComponentContract } from "@tonenote/core";
import { Check, Copy } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
export type FrameworkTab = "react" | "vue" | "html";

const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "bun", "yarn"];
const FRAMEWORKS: ReadonlyArray<{ id: FrameworkTab; label: string }> = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue 3" },
  { id: "html", label: "HTML" },
];
const PM_STORAGE_KEY = "tonenote-package-manager";
const PM_CHANGE_EVENT = "tonenote:pm-change";
const FW_STORAGE_KEY = "tonenote-framework";
const FW_CHANGE_EVENT = "tonenote:fw-change";

function isPackageManager(value: string | null): value is PackageManager {
  return value === "pnpm" || value === "npm" || value === "yarn" || value === "bun";
}

function isFrameworkTab(value: string | null): value is FrameworkTab {
  return value === "react" || value === "vue" || value === "html";
}

export function formatShadcnAddCommand(
  registryUrl: string,
  pm: PackageManager,
  cliPkg = "shadcn@latest"
): string {
  switch (pm) {
    case "pnpm":
      return `pnpm dlx ${cliPkg} add ${registryUrl}`;
    case "yarn":
      return `yarn dlx ${cliPkg} add ${registryUrl}`;
    case "bun":
      return `bunx --bun ${cliPkg} add ${registryUrl}`;
    case "npm":
    default:
      return `npx ${cliPkg} add ${registryUrl}`;
  }
}

export function useFrameworkPreference(fallback: FrameworkTab = "react") {
  const [fw, setFwState] = React.useState<FrameworkTab>(() => {
    if (typeof window === "undefined") return fallback;
    try {
      const stored = window.localStorage.getItem(FW_STORAGE_KEY);
      if (isFrameworkTab(stored)) return stored;
    } catch {
      // Ignore storage errors.
    }
    return fallback;
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onSync = (event: Event) => {
      const next = (event as CustomEvent<FrameworkTab>).detail;
      if (isFrameworkTab(next)) setFwState(next);
    };
    window.addEventListener(FW_CHANGE_EVENT, onSync);
    return () => window.removeEventListener(FW_CHANGE_EVENT, onSync);
  }, []);

  const setFw = React.useCallback((next: FrameworkTab) => {
    setFwState(next);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(FW_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new CustomEvent<FrameworkTab>(FW_CHANGE_EVENT, { detail: next }));
  }, []);

  return [fw, setFw] as const;
}

export function usePackageManagerPreference(fallback: PackageManager = "pnpm") {
  const [pm, setPmState] = React.useState<PackageManager>(() => {
    if (typeof window === "undefined") return fallback;
    try {
      const stored = window.localStorage.getItem(PM_STORAGE_KEY);
      if (isPackageManager(stored)) return stored;
    } catch {
      // Ignore storage access errors.
    }
    return fallback;
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onSync = (event: Event) => {
      const next = (event as CustomEvent<PackageManager>).detail;
      if (isPackageManager(next)) setPmState(next);
    };
    window.addEventListener(PM_CHANGE_EVENT, onSync);
    return () => window.removeEventListener(PM_CHANGE_EVENT, onSync);
  }, []);

  const setPm = React.useCallback((next: PackageManager) => {
    setPmState(next);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(PM_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new CustomEvent<PackageManager>(PM_CHANGE_EVENT, { detail: next }));
  }, []);

  return [pm, setPm] as const;
}

const TSX_RE = new RegExp(
  [
    String.raw`(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)`,
    String.raw`(?<string>'[^'\n]*'|"[^"\n]*"|\`[^\`]*\`)`,
    String.raw`(?<=<\/?)(?<tag>[A-Za-z][\w.]*)`,
    String.raw`(?<attr>\b[a-zA-Z][\w-]*)(?==[{"'])`,
    String.raw`\b(?<keyword>import|from|export|const|let|function|return|type|default|true|false|null|undefined|new|async|await)\b`,
  ].join("|"),
  "g"
);

const BASH_RE = /(?<comment>#[^\n]*)|(?<string>'[^'\n]*'|"[^"\n]*")|^(?<keyword>[\w-]+)/gm;

export type SiteCodeLang = "tsx" | "bash" | "text";

function langOf(title?: string): SiteCodeLang {
  if (title === "terminal" || title === "bash" || title === "sh") return "bash";
  if (title === "prompt" || title === "text") return "text";
  return "tsx";
}

function highlightCode(code: string, lang: SiteCodeLang): React.ReactNode[] {
  if (lang === "text") return [code];
  const out: React.ReactNode[] = [];
  let last = 0;
  const re = lang === "bash" ? BASH_RE : TSX_RE;
  for (const match of code.matchAll(re)) {
    const kind = Object.entries(match.groups ?? {}).find(([, v]) => v !== undefined)?.[0];
    if (!kind || match.index === undefined) continue;
    if (match.index > last) out.push(code.slice(last, match.index));
    out.push(
      <span key={match.index} className={`tok-${kind}`}>
        {match[0]}
      </span>
    );
    last = match.index + match[0].length;
  }
  out.push(code.slice(last));
  return out;
}

/**
 * Ghost icon copy button with blur/scale cross-fade (`.icon-swap`) matching
 * liquidglass.onemorethink.dev.
 */
export function SiteCopyButton({
  text,
  locale,
  className = "",
}: {
  text: string;
  locale: Locale;
  className?: string;
}) {
  const [done, setDone] = React.useState(false);
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setDone(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setDone(false), 1400);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={locale === "zh" ? "复制代码" : "Copy code"}
        className={`tone-touch-target tone-focus tone-pressable inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] ${className}`}
      >
        <span aria-hidden="true" className="icon-swap">
          <Copy className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth data-shown={!done} />
          <Check
            className="size-3.5 text-[var(--tone-success-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={done}
          />
        </span>
      </button>
      <span role="status" className="sr-only">
        {done ? (locale === "zh" ? "已复制" : "Copied") : ""}
      </span>
    </>
  );
}

/** Syntax-highlighted code block on `--tone-bg-subtle` surface. */
export function SiteCodeBlock({
  code,
  title,
  locale,
  bare = false,
  className = "",
}: {
  code: string;
  title?: string;
  locale: Locale;
  bare?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden bg-[var(--tone-bg-subtle)] ${
        bare ? "" : "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]"
      } ${className}`}
    >
      {title && (
        <div className="flex h-10 items-center justify-between border-b border-[var(--tone-border)] pr-1.5 pl-4">
          <span className="font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {title}
          </span>
          <SiteCopyButton text={code} locale={locale} />
        </div>
      )}
      <div className="relative">
        {!title && (
          <SiteCopyButton text={code} locale={locale} className="absolute top-2 right-2 z-10" />
        )}
        <pre className="tone-scrollbar max-h-[520px] overflow-auto px-4 py-3.5 font-mono text-[length:var(--tone-text-caption)] leading-[1.7] text-[var(--tone-ink)]">
          <code>{highlightCode(code, langOf(title))}</code>
        </pre>
      </div>
    </div>
  );
}

/**
 * Multi-framework & package-manager tabbed install block (`React | Vue 3 | HTML` + `pnpm | npm | bun | yarn`).
 */
export function SiteInstallCommand({
  registryUrl,
  customCommand,
  locale,
  componentSlug,
  contract,
  className = "",
}: {
  registryUrl: string;
  customCommand?: string;
  locale: Locale;
  componentSlug?: string;
  contract?: ToneComponentContract;
  className?: string;
}) {
  const [pm, setPm] = usePackageManagerPreference("pnpm");
  const [fw, setFw] = useFrameworkPreference("react");
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();

  const origin = React.useMemo(() => {
    try {
      return new URL(registryUrl).origin;
    } catch {
      return "https://tonenote.chendahuang.com";
    }
  }, [registryUrl]);

  const showFrameworkTabs = Boolean(componentSlug);
  const effectiveFw: FrameworkTab = showFrameworkTabs ? fw : "react";
  const hasVueAdapter = contract?.frameworks.vue === "adapter";

  const cmd = React.useMemo(() => {
    if (customCommand) {
      return customCommand;
    }
    if (effectiveFw === "vue" && componentSlug) {
      if (hasVueAdapter) {
        return formatShadcnAddCommand(
          `${origin}/r/tone-vue/${componentSlug}.json`,
          pm,
          "shadcn-vue@latest"
        );
      }
      return `/* Load Tone UI pure CSS core + Reka UI */\n@import "${origin}/packs/tone/tone.css";`;
    }
    if (effectiveFw === "html") {
      const rootClass = contract?.rootClass.replace(/^\./, "") ?? "tone-surface";
      const rootTag = contract?.parts[0]?.tag ?? "div";
      const variantAttr = contract?.variants?.[0] ? ` data-variant="${contract.variants[0]}"` : "";
      const behaviorScript = contract?.vanillaBehavior
        ? `\n<script type="module" src="${origin}/packs/tone/tone-vanilla.js"></script>`
        : "";
      return `<link rel="stylesheet" href="${origin}/packs/tone/tone.css">${behaviorScript}\n<${rootTag} class="${rootClass}"${variantAttr}>…</${rootTag}>`;
    }
    return formatShadcnAddCommand(registryUrl, pm);
  }, [componentSlug, contract, customCommand, effectiveFw, hasVueAdapter, origin, pm, registryUrl]);

  const isTerminalCmd =
    Boolean(customCommand) || effectiveFw === "react" || (effectiveFw === "vue" && hasVueAdapter);

  return (
    <div
      className={`min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] ${className}`}
    >
      <div className="flex min-h-10 flex-wrap items-stretch gap-2 border-b border-[var(--tone-border)] px-3">
        {showFrameworkTabs ? (
          <LayoutGroup id={`site-install-fw-${groupId}`}>
            <div
              role="tablist"
              aria-label={locale === "zh" ? "目标框架" : "Framework"}
              className="inline-flex items-stretch gap-1"
            >
              {FRAMEWORKS.map((item) => {
                const active = item.id === effectiveFw;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFw(item.id)}
                    className={`tone-focus relative inline-flex h-10 cursor-pointer items-center gap-1.5 px-2 font-mono text-[12.5px] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                      active
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {item.id === "vue" && !hasVueAdapter ? (
                      <span className="relative z-10 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 font-sans text-[12px] font-normal text-[var(--tone-ink-muted)]">
                        CSS Recipe
                      </span>
                    ) : null}
                    {active ? (
                      <motion.span
                        layoutId="site-install-fw-underline"
                        transition={pillTransition}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[var(--tone-ink)]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        ) : null}

        {showFrameworkTabs && isTerminalCmd ? (
          <span aria-hidden="true" className="mx-1 my-auto h-3.5 w-px bg-[var(--tone-border)]" />
        ) : null}

        {isTerminalCmd ? (
          <LayoutGroup id={`site-install-${groupId}`}>
            <div
              role="tablist"
              aria-label={locale === "zh" ? "包管理器" : "Package manager"}
              className="inline-flex items-stretch gap-1"
            >
              {PACKAGE_MANAGERS.map((item) => {
                const active = item === pm;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPm(item)}
                    className={`tone-focus relative inline-flex h-10 cursor-pointer items-center px-1.5 font-mono text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                      active
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                    }`}
                  >
                    <span className="relative z-10">{item}</span>
                    {active ? (
                      <motion.span
                        layoutId="site-install-pm-underline"
                        transition={pillTransition}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1.5 bottom-0 left-1.5 h-[2px] rounded-full bg-[var(--tone-ink)]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        ) : null}

        <SiteCopyButton text={cmd} locale={locale} className="my-auto ml-auto" />
      </div>
      <div className="flex min-w-0 items-baseline gap-3 px-4 py-3">
        {isTerminalCmd ? (
          <span
            aria-hidden="true"
            className="font-mono text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] select-none"
          >
            $
          </span>
        ) : null}
        <code className="min-w-0 flex-1 font-mono text-[length:var(--tone-text-caption)] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
          {cmd}
        </code>
      </div>
    </div>
  );
}
