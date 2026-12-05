import type { Locale } from "@tonenote/core";
import { Check, Code2, Copy, Eye, Moon, Sun } from "lucide-react";
import * as React from "react";
import { useGallery } from "@/state/gallery-store";

export interface CodePreviewCardProps {
  locale: Locale;
  code: string;
  children: React.ReactNode;
  title?: string;
  align?: "center" | "start";
  minHeightClass?: string;
}

export function CodePreviewCard({
  locale,
  code,
  children,
  title,
  align = "center",
  minHeightClass = "min-h-[220px]",
}: CodePreviewCardProps) {
  const { mode: siteMode } = useGallery();
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const [localModeOverride, setLocalModeOverride] = React.useState<"light" | "dark" | null>(null);
  const [copied, setCopied] = React.useState(false);

  const effectiveMode = localModeOverride ?? siteMode;

  const handleToggleLocalMode = React.useCallback(() => {
    setLocalModeOverride((prev) => {
      const current = prev ?? siteMode;
      return current === "dark" ? "light" : "dark";
    });
  }, [siteMode]);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors.
    }
  }, [code]);

  return (
    <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3.5 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={[
              "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tab === "preview"
                ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "预览" : "Preview"}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={[
              "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tab === "code"
                ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "代码" : "Code"}</span>
          </button>
          {title ? (
            <span className="ml-2 hidden text-xs text-[var(--tone-ink-faint)] sm:inline">
              {title}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5">
          {tab === "preview" ? (
            <button
              type="button"
              onClick={handleToggleLocalMode}
              aria-label={locale === "zh" ? "切换预览明暗" : "Toggle preview theme"}
              className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              {effectiveMode === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCopy}
              className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
                  <span>{locale === "zh" ? "已复制" : "Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{locale === "zh" ? "复制代码" : "Copy"}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Stage or Code */}
      {tab === "preview" ? (
        <div
          data-tone-mode={effectiveMode === "dark" ? "dark" : undefined}
          data-theme={effectiveMode}
          style={{
            backgroundColor: "var(--tone-bg)",
            color: "var(--tone-ink)",
          }}
          className={[
            "relative flex w-full flex-col justify-center p-6 sm:p-8",
            align === "center" ? "items-center" : "items-stretch",
            minHeightClass,
          ].join(" ")}
        >
          {children}
        </div>
      ) : (
        <div className="max-h-[420px] overflow-auto bg-[var(--tone-bg-recessed)] p-4">
          <pre
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="m-0 text-xs leading-6 text-[var(--tone-ink-secondary)]"
          >
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
