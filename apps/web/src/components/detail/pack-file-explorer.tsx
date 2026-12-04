import { Check, Copy } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";

export interface PackFileEntry {
  path: string;
  rawUrl: string;
}

export function PackFileExplorer({
  slug,
  entries,
  activeEntry,
  packFileText,
  packFileLoading,
  packWrapLines,
  cjkEnabled,
  copiedKey,
  onSelectFile,
  onToggleWrapLines,
  onToggleCjk,
  onCopy,
  copy,
}: {
  slug: string;
  entries: readonly PackFileEntry[];
  activeEntry: PackFileEntry;
  packFileText: string;
  packFileLoading: boolean;
  packWrapLines: boolean;
  cjkEnabled: boolean;
  copiedKey: string | null;
  onSelectFile: (path: string) => void;
  onToggleWrapLines: () => void;
  onToggleCjk: (next: boolean) => void;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  return (
    <section className="space-y-4 border-t border-[var(--tone-border)] pt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
          {copy.detail.contextTitle}
        </h2>

        <label className="flex cursor-pointer items-center gap-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]">
          <input
            type="checkbox"
            checked={cjkEnabled}
            onChange={(e) => onToggleCjk(e.target.checked)}
            className="accent-[var(--tone-accent)]"
          />
          <span>{copy.detail.cjkLabel}</span>
        </label>
      </div>

      <div className="tone-card grid overflow-hidden lg:grid-cols-[220px_1fr]">
        <aside className="space-y-1 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3 lg:border-r lg:border-b-0">
          {entries.map((file) => {
            const active = file.path === activeEntry.path;
            return (
              <button
                key={file.path}
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => onSelectFile(file.path)}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className={[
                  "tone-focus tone-pressable flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-xs transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span className="truncate">{file.path}</span>
              </button>
            );
          })}
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-3 text-xs">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-[var(--tone-ink-muted)]"
              >
                {slug}/{activeEntry.path}
              </span>
              {!packFileLoading && packFileText ? (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular hidden shrink-0 text-[10px] text-[var(--tone-ink-faint)] sm:inline"
                >
                  {packFileText.split("\n").length} lines ·{" "}
                  {(packFileText.length / 1024).toFixed(1)} KB
                </span>
              ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-3.5">
              <button
                type="button"
                onClick={onToggleWrapLines}
                aria-pressed={packWrapLines}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className={[
                  "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[10px] transition-colors duration-[var(--tone-dur-micro)]",
                  packWrapLines
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {packWrapLines ? copy.actions.wrapLines : copy.actions.nowrapLines}
              </button>
              <a
                href={activeEntry.rawUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-focus rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              >
                {copy.actions.openRaw}
              </a>
              <button
                type="button"
                disabled={packFileLoading || !packFileText}
                onClick={() => onCopy("pack-file", packFileText)}
                className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] font-medium text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copiedKey === "pack-file" ? (
                  <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copiedKey === "pack-file" ? copy.actions.copied : copy.actions.copy}</span>
              </button>
            </div>
          </div>
          <pre
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className={[
              "max-h-[460px] overflow-auto bg-[var(--tone-bg-subtle)] p-5 text-[11.5px] leading-[1.65] text-[var(--tone-ink-secondary)]",
              packWrapLines ? "break-words whitespace-pre-wrap" : "whitespace-pre",
            ].join(" ")}
          >
            {packFileLoading ? copy.detail.loadingSource : packFileText}
          </pre>
        </div>
      </div>
    </section>
  );
}
