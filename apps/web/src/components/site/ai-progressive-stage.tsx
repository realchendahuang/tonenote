import type { Locale } from "@tonenote/core";
import * as React from "react";
import { AI_SITE_STATS } from "@/data/ai-site-stats.generated";
import { useLocaleCopy } from "@/lib/i18n";

export function formatAiBytes(bytes: number | undefined): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return kb < 10 ? `${kb.toFixed(1)} KB` : `${Math.round(kb)} KB`;
}

const ON_DEMAND_BYTES = AI_SITE_STATS.onDemandBytes;
const FULL_DUMP_BYTES = Math.max(1, AI_SITE_STATS.fullDumpBytes);
const ON_DEMAND_KB_LABEL = formatAiBytes(ON_DEMAND_BYTES);
const FULL_DUMP_KB_LABEL = formatAiBytes(FULL_DUMP_BYTES);
const SAVED_PCT = Math.round((1 - ON_DEMAND_BYTES / FULL_DUMP_BYTES) * 100);
const ON_DEMAND_WIDTH_PCT = Math.max(4, Math.min(100, (ON_DEMAND_BYTES / FULL_DUMP_BYTES) * 100));

export function AiProgressiveStage({
  locale,
}: {
  locale: Locale;
  origin?: string;
}): React.ReactElement {
  const t = useLocaleCopy("ai", locale);

  return (
    <section
      id="progressive-disclosure-stage"
      aria-label={t("上下文占用对比", "Context footprint comparison")}
      className="min-w-0 space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("上下文占用", "Context footprint")}
        </h2>
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("省 {pct}%", "{pct}% smaller", { pct: SAVED_PCT })}
        </span>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-3 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-medium text-[var(--tone-ink)]">
                {t("按需读取", "On-demand")}
              </span>
              <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                SKILL.md · start.md · api/button.md
              </code>
            </div>
            <span className="tone-tabular shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)]">
              ~{ON_DEMAND_KB_LABEL}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]"
          >
            <div
              style={{ width: `${ON_DEMAND_WIDTH_PCT}%` }}
              className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-3 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-[var(--tone-ink-secondary)]">{t("全量灌入", "Full dump")}</span>
              <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                tokens.css · llms.txt · DESIGN.md
              </code>
            </div>
            <span className="tone-tabular shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
              {FULL_DUMP_KB_LABEL}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]"
          >
            <div className="h-full w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-control)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
