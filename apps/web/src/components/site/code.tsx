import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import type { Locale, ToneComponentContract } from "@tonenote/core";
import { Check, Copy, X } from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";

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

function useSyncedStoragePreference<T extends string>(
  storageKey: string,
  eventName: string,
  guard: (value: string | null) => value is T,
  fallback: T
) {
  const [value, setValueState] = React.useState<T>(() => {
    if (typeof window === "undefined") return fallback;
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (guard(stored)) return stored;
    } catch {
      // Ignore storage access errors.
    }
    return fallback;
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onSync = (event: Event) => {
      const next = (event as CustomEvent<T>).detail;
      if (guard(next)) setValueState(next);
    };
    window.addEventListener(eventName, onSync);
    return () => window.removeEventListener(eventName, onSync);
  }, [eventName, guard]);

  const setValue = React.useCallback(
    (next: T) => {
      setValueState(next);
      if (typeof window === "undefined") return;
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // Ignore storage write errors.
      }
      window.dispatchEvent(new CustomEvent<T>(eventName, { detail: next }));
    },
    [eventName, storageKey]
  );

  return [value, setValue] as const;
}

export function useFrameworkPreference(fallback: FrameworkTab = "react") {
  return useSyncedStoragePreference(FW_STORAGE_KEY, FW_CHANGE_EVENT, isFrameworkTab, fallback);
}

export function usePackageManagerPreference(fallback: PackageManager = "pnpm") {
  return useSyncedStoragePreference(PM_STORAGE_KEY, PM_CHANGE_EVENT, isPackageManager, fallback);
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

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for HTTP / denied permissions / WebViews.
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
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
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    const ok = await copyTextWithFallback(text);
    setStatus(ok ? "copied" : "error");
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), ok ? 1400 : 2000);
  };

  const label =
    status === "error"
      ? t("复制失败，请手动复制", "Copy failed — please copy manually")
      : t("复制代码", "Copy code");

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        title={status === "error" ? label : undefined}
        className={`tone-touch-target tone-focus tone-pressable inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] ${className}`}
      >
        <span aria-hidden="true" className="icon-swap">
          <Copy
            className="size-3.5"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={status === "idle"}
          />
          <Check
            className="size-3.5 text-[var(--tone-success-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={status === "copied"}
          />
          <X
            className="size-3.5 text-[var(--tone-danger-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={status === "error"}
          />
        </span>
      </button>
      <span role="status" className="sr-only">
        {status === "copied"
          ? t("已复制", "Copied")
          : status === "error"
            ? t("复制失败", "Copy failed")
            : ""}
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
        <div className="flex h-10 items-center justify-between gap-2 border-b border-[var(--tone-border)] ps-4 pe-1.5">
          <span className="min-w-0 truncate font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {title}
          </span>
          <SiteCopyButton text={code} locale={locale} className="shrink-0" />
        </div>
      )}
      <div className="relative">
        {!title && (
          <SiteCopyButton
            text={code}
            locale={locale}
            className="absolute end-2 top-2 z-10 bg-[var(--tone-bg-subtle)]"
          />
        )}
        <pre
          className={`tone-scrollbar max-h-[520px] overflow-auto py-3.5 font-mono text-[length:var(--tone-text-caption)] leading-[1.7] text-[var(--tone-ink)] ${
            title ? "px-4" : "ps-4 pe-12"
          }`}
        >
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
  const t = useLocaleCopy("components-meta", locale);
  const [pm, setPm] = usePackageManagerPreference("pnpm");
  const [fw, setFw] = useFrameworkPreference("react");
  const tabsRowRef = React.useRef<HTMLDivElement | null>(null);
  const [tabsOverflow, setTabsOverflow] = React.useState({ start: false, end: false });

  React.useEffect(() => {
    const row = tabsRowRef.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      if (max <= 2) {
        setTabsOverflow((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
        return;
      }
      const dist = Math.abs(row.scrollLeft);
      const start = dist > 2;
      const end = dist < max - 2;
      setTabsOverflow((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(row);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      row.removeEventListener("scroll", update);
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [locale, fw, pm]);

  const isRtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  const tabsFadeMask =
    tabsOverflow.start || tabsOverflow.end
      ? `linear-gradient(to ${isRtl ? "left" : "right"}, ${
          tabsOverflow.start ? "transparent 0%, #000 18px" : "#000 0%"
        }, ${tabsOverflow.end ? "#000 calc(100% - 18px), transparent 100%" : "#000 100%"})`
      : undefined;

  const origin = React.useMemo(() => {
    try {
      return new URL(registryUrl).origin;
    } catch {
      return "https://tonenote.chendahuang.com";
    }
  }, [registryUrl]);

  const hasCrossFrameworkContract = Boolean(componentSlug && contract);
  const showFrameworkTabs = hasCrossFrameworkContract;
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
      return `/* Load Tone UI pure CSS core inside Tailwind v4 components layer */\n@import "${origin}/packs/tone/tone.css" layer(components);`;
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
      <div className="flex min-h-11 items-center gap-2 border-b border-[var(--tone-border)] px-3 py-1.5">
        <div
          ref={tabsRowRef}
          style={
            tabsFadeMask ? { maskImage: tabsFadeMask, WebkitMaskImage: tabsFadeMask } : undefined
          }
          className="tone-no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto overscroll-x-contain py-0.5"
        >
          {showFrameworkTabs ? (
            <ToneSegmentedControl<FrameworkTab>
              ariaLabel={t("目标框架", "Framework")}
              size="sm"
              className="shrink-0"
              value={effectiveFw}
              onChange={setFw}
              options={FRAMEWORKS.map((item) => ({
                value: item.id,
                label: (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] whitespace-nowrap">
                    <span>{item.label}</span>
                    {item.id === "vue" && !hasVueAdapter ? (
                      <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 font-sans text-[length:calc(12px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]">
                        {t("CSS 配方", "CSS Recipe")}
                      </span>
                    ) : null}
                  </span>
                ),
              }))}
            />
          ) : null}

          {showFrameworkTabs && isTerminalCmd ? (
            <span
              aria-hidden="true"
              className="mx-1 my-auto h-3.5 w-px shrink-0 bg-[var(--tone-border)]"
            />
          ) : null}

          {!showFrameworkTabs && componentSlug ? (
            <span
              title={t(
                "此高级组件通过 React 19 Registry 分发；跨框架逻辑请使用 @tone-ui/sdk",
                "Delivered via React 19 Registry; use @tone-ui/sdk for headless cross-framework primitives"
              )}
              className="inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-secondary)]"
            >
              {t("React 19 · 无头 SDK", "React 19 · Headless SDK")}
            </span>
          ) : null}

          {isTerminalCmd ? (
            <ToneSegmentedControl<PackageManager>
              ariaLabel={t("包管理器", "Package manager")}
              size="sm"
              className="shrink-0"
              value={pm}
              onChange={setPm}
              options={PACKAGE_MANAGERS.map((item) => ({
                value: item,
                label: <span className="font-mono whitespace-nowrap">{item}</span>,
              }))}
            />
          ) : null}
        </div>

        <SiteCopyButton text={cmd} locale={locale} className="my-auto shrink-0" />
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
