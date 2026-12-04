import { Check, Copy, Download } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";
import { NativeExportsCard } from "./registry-native-tab";
import type { NativeExportTarget, TokenJsonFormat } from "./types";

export function DeliveryFigmaTab({
  tokenFormat,
  onSelectTokenFormat,
  tokenJsonText,
  tokenJsonLoading,
  activeTokenUrl,
  activeTokenFilename,
  nativeTargets,
  copiedKey,
  onCopy,
  copy,
}: {
  tokenFormat: TokenJsonFormat;
  onSelectTokenFormat: (format: TokenJsonFormat) => void;
  tokenJsonText: string;
  tokenJsonLoading: boolean;
  activeTokenUrl: string;
  activeTokenFilename: string;
  nativeTargets: readonly NativeExportTarget[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  return (
    <div className="space-y-3.5">
      <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
        {copy.delivery.figmaHint}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={tokenFormat === "figma"}
            onClick={() => onSelectTokenFormat("figma")}
            className={[
              "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tokenFormat === "figma"
                ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {copy.delivery.formatFigma}
          </button>
          <button
            type="button"
            aria-pressed={tokenFormat === "dtcg"}
            onClick={() => onSelectTokenFormat("dtcg")}
            className={[
              "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
              tokenFormat === "dtcg"
                ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {copy.delivery.formatDtcg}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={tokenJsonLoading || !tokenJsonText}
            onClick={() => onCopy("figma-json", tokenJsonText)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copiedKey === "figma-json" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === "figma-json" ? copy.actions.copied : copy.actions.copy}</span>
          </button>
          <a
            href={activeTokenUrl}
            download={activeTokenFilename}
            className="tone-pressable tone-focus inline-flex h-8 items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{copy.actions.downloadJson}</span>
          </a>
        </div>
      </div>

      <pre
        style={{ fontFamily: "var(--tone-font-mono)" }}
        className="tone-code-surface max-h-[24vh] overflow-auto p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
      >
        {tokenJsonLoading
          ? copy.delivery.loadingPayload
          : tokenJsonText.slice(0, 14000) +
            (tokenJsonText.length > 14000 ? "\n… (download full JSON for all tokens)" : "")}
      </pre>

      <NativeExportsCard
        targets={nativeTargets}
        copiedKey={copiedKey}
        onCopy={onCopy}
        copy={copy}
        compact
      />
    </div>
  );
}
