import type { Locale } from "@tonenote/core";
import { Check, Copy } from "lucide-react";
import * as React from "react";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "bun", "yarn"];
const PM_STORAGE_KEY = "tonenote-package-manager";
const PM_CHANGE_EVENT = "tonenote:pm-change";

function isPackageManager(value: string | null): value is PackageManager {
  return value === "pnpm" || value === "npm" || value === "yarn" || value === "bun";
}

export function formatShadcnAddCommand(registryUrl: string, pm: PackageManager): string {
  switch (pm) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add ${registryUrl}`;
    case "yarn":
      return `yarn dlx shadcn@latest add ${registryUrl}`;
    case "bun":
      return `bunx --bun shadcn@latest add ${registryUrl}`;
    case "npm":
    default:
      return `npx shadcn@latest add ${registryUrl}`;
  }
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
 * Package-manager tabbed install block (`pnpm | npm | bun | yarn`).
 */
export function SiteInstallCommand({
  registryUrl,
  locale,
  className = "",
}: {
  registryUrl: string;
  locale: Locale;
  className?: string;
}) {
  const [pm, setPm] = usePackageManagerPreference("pnpm");
  const cmd = formatShadcnAddCommand(registryUrl, pm);

  return (
    <div
      className={`min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] ${className}`}
    >
      <div className="flex h-10 items-center gap-1 border-b border-[var(--tone-border)] pr-1.5 pl-2">
        <div
          role="tablist"
          aria-label={locale === "zh" ? "包管理器" : "Package manager"}
          className="inline-flex items-center gap-0.5"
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
                className={`tone-focus tone-pressable h-7 cursor-pointer rounded-[var(--tone-radius-sm)] px-2 font-mono text-[length:var(--tone-text-sm)] ${
                  active
                    ? "bg-[var(--tone-bg-stage)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <SiteCopyButton text={cmd} locale={locale} className="ml-auto" />
      </div>
      <div className="flex min-w-0 items-baseline gap-3 px-4 py-3">
        <span
          aria-hidden="true"
          className="font-mono text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] select-none"
        >
          $
        </span>
        <code className="min-w-0 flex-1 font-mono text-[length:var(--tone-text-caption)] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
          {cmd}
        </code>
      </div>
    </div>
  );
}
