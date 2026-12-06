import type { Locale } from "@tonenote/core";
import { Check, Copy, Terminal } from "lucide-react";
import * as React from "react";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"] as const;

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

export interface InstallCommandProps {
  registryUrl: string;
  locale: Locale;
  defaultPm?: PackageManager;
  compact?: boolean;
  className?: string;
}

const PM_STORAGE_KEY = "tonenote-package-manager";
const PM_CHANGE_EVENT = "tonenote:pm-change";

function isPackageManager(value: string | null): value is PackageManager {
  return value === "pnpm" || value === "npm" || value === "yarn" || value === "bun";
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

export function InstallCommand({
  registryUrl,
  locale,
  defaultPm = "pnpm",
  compact = false,
  className = "",
}: InstallCommandProps) {
  const [pm, setPm] = usePackageManagerPreference(defaultPm);
  const [copied, setCopied] = React.useState(false);

  const command = formatShadcnAddCommand(registryUrl, pm);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts.
    }
  }, [command]);

  return (
    <div
      className={[
        "overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {!compact ? (
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-1.5">
          <div className="flex items-center gap-1">
            <Terminal className="mr-1.5 h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
            {MANAGERS.map((item) => {
              const active = pm === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPm(item)}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className={[
                    "tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-2 py-0.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[inset_0_0_0_1px_var(--tone-border)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={locale === "zh" ? "复制命令" : "Copy command"}
            className="tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[var(--tone-success)]" />
                <span>{locale === "zh" ? "已复制" : "Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>{locale === "zh" ? "复制" : "Copy"}</span>
              </>
            )}
          </button>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
        <code
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-no-scrollbar block overflow-x-auto text-xs whitespace-nowrap text-[var(--tone-ink)]"
        >
          {command}
        </code>
        {compact ? (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={locale === "zh" ? "复制命令" : "Copy command"}
            className="tone-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
