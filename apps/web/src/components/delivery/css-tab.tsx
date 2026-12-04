import { Check, Copy, Download, Terminal } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";
import { downloadTextFile } from "@/lib/preview-utils";
import type { CssPresetFormat } from "./types";

export function DeliveryCssTab({
  slug,
  cssFormat,
  onSelectCssFormat,
  cssExportText,
  cssExportLoading,
  shadcnThemeCmd,
  copiedKey,
  onCopy,
  copy,
}: {
  slug: string;
  cssFormat: CssPresetFormat;
  onSelectCssFormat: (format: CssPresetFormat) => void;
  cssExportText: string;
  cssExportLoading: boolean;
  shadcnThemeCmd: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const cssFormatMeta: Record<
    CssPresetFormat,
    { label: string; hint: string; filename: string; mime: string; downloadLabel: string }
  > = {
    "tailwind-v4": {
      label: copy.delivery.formatTailwindV4,
      hint: copy.delivery.cssHintTailwind,
      filename: `${slug}.tailwind-v4.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    shadcn: {
      label: copy.delivery.formatShadcn,
      hint: copy.delivery.cssHintShadcn,
      filename: `${slug}.shadcn-theme.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    "tokens-css": {
      label: copy.delivery.formatTokensCss,
      hint: copy.delivery.cssHintTokens,
      filename: `${slug}.tokens.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    "design-md": {
      label: copy.delivery.formatDesignMd,
      hint: copy.delivery.cssHintDesign,
      filename: `${slug}.DESIGN.md`,
      mime: "text/markdown;charset=utf-8",
      downloadLabel: copy.actions.downloadMd,
    },
  };
  const activeCssMeta = cssFormatMeta[cssFormat];

  return (
    <div className="space-y-3.5">
      <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
        {activeCssMeta.hint}
      </p>

      {cssFormat === "shadcn" ? (
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-[11px] text-[var(--tone-ink)]"
            >
              {shadcnThemeCmd}
            </code>
          </div>
          <button
            type="button"
            onClick={() => onCopy("css-shadcn-cli", shadcnThemeCmd)}
            className="tone-surface tone-pressable tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {copiedKey === "css-shadcn-cli" ? (
              <Check className="h-3 w-3" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{copiedKey === "css-shadcn-cli" ? copy.actions.copied : copy.actions.copy}</span>
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["tailwind-v4", "shadcn", "tokens-css", "design-md"] as const).map((formatId) => {
            const active = cssFormat === formatId;
            return (
              <button
                key={formatId}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectCssFormat(formatId)}
                className={[
                  "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {cssFormatMeta[formatId].label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={cssExportLoading || !cssExportText}
            onClick={() => onCopy(`css-${cssFormat}`, cssExportText)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copiedKey === `css-${cssFormat}` ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedKey === `css-${cssFormat}` ? copy.actions.copied : copy.actions.copy}
            </span>
          </button>
          <button
            type="button"
            disabled={cssExportLoading || !cssExportText}
            onClick={() =>
              downloadTextFile(activeCssMeta.filename, cssExportText, activeCssMeta.mime)
            }
            className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{activeCssMeta.downloadLabel}</span>
          </button>
        </div>
      </div>

      <pre
        style={{ fontFamily: "var(--tone-font-mono)" }}
        className="tone-code-surface max-h-[32vh] overflow-auto p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
      >
        {cssExportLoading
          ? copy.delivery.loadingPayload
          : cssExportText.slice(0, 16000) +
            (cssExportText.length > 16000
              ? `\n… (copy or download ${activeCssMeta.filename} for complete file)`
              : "")}
      </pre>
    </div>
  );
}
