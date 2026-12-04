import { Check, Copy, Download, Terminal } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";
import type { ShellPlatform } from "./types";

export function DeliveryLocalTab({
  slug,
  cliCommand,
  shellPlatform,
  onSelectPlatform,
  activeLocalCommand,
  zipUrl,
  copiedKey,
  onCopy,
  copy,
}: {
  slug: string;
  cliCommand: string;
  shellPlatform: ShellPlatform;
  onSelectPlatform: (plat: ShellPlatform) => void;
  activeLocalCommand: string;
  zipUrl: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-0.5">
          <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
            {copy.delivery.cliTitle}
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">{copy.delivery.cliHint}</div>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink)]" />
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-xs text-[var(--tone-ink)]"
            >
              {cliCommand}
            </code>
          </div>
          <button
            type="button"
            onClick={() => onCopy("cli", cliCommand)}
            className="tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            {copiedKey === "cli" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === "cli" ? copy.actions.copied : copy.actions.copy}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
            {copy.delivery.shellFallbackTitle}
          </span>
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "unix", label: copy.delivery.shellUnix },
                { id: "powershell", label: copy.delivery.shellPs },
              ] as const
            ).map((plat) => (
              <button
                key={plat.id}
                type="button"
                aria-pressed={shellPlatform === plat.id}
                onClick={() => onSelectPlatform(plat.id)}
                className={[
                  "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  shellPlatform === plat.id
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {plat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
          <div className="flex min-w-0 items-center gap-2.5">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-xs text-[var(--tone-ink-secondary)]"
            >
              {activeLocalCommand}
            </code>
          </div>
          <button
            type="button"
            onClick={() => onCopy("local", activeLocalCommand)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {copiedKey === "local" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === "local" ? copy.actions.copied : copy.actions.copy}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 text-[length:var(--tone-text-sm)] shadow-[var(--tone-shadow-xs)]">
        <div className="min-w-0 space-y-0.5">
          <div
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="font-medium text-[var(--tone-ink)]"
          >
            tonenote-{slug}.zip
          </div>
          <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
            {copy.delivery.zipContentsHint}
          </div>
        </div>
        <a
          href={zipUrl}
          download={`tonenote-${slug}.zip`}
          className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{copy.actions.downloadZip}</span>
        </a>
      </div>
    </div>
  );
}
