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
const BAR_TRACK_WIDTH = 524;
const ON_DEMAND_BAR_WIDTH = Math.max(22, Math.round((BAR_TRACK_WIDTH * ON_DEMAND_WIDTH_PCT) / 100));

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
      className="min-w-0 space-y-3"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("上下文占用", "Context footprint")}
        </h2>
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("省 {pct}%", "{pct}% smaller", { pct: SAVED_PCT })}
        </span>
      </div>

      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-card)] sm:p-4">
        <div className="w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
          <svg
            viewBox="0 0 640 112"
            className="block h-auto w-full text-[var(--tone-ink)]"
            aria-hidden="true"
          >
            {/* Precision vertical guide ticks */}
            <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
              <line x1="92" y1="12" x2="92" y2="100" />
              <line x1="223" y1="12" x2="223" y2="100" />
              <line x1="354" y1="12" x2="354" y2="100" />
              <line x1="485" y1="12" x2="485" y2="100" />
              <line x1="616" y1="12" x2="616" y2="100" />
            </g>

            {/* Row 1: On-demand slim slices (L0 -> L1 -> L2) */}
            <g>
              <path
                d="M 48 45 L 26 38 L 48 31 L 70 38 Z"
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <path
                d="M 48 37 L 26 30 L 48 23 L 70 30 Z"
                fill="var(--tone-bg-surface)"
                stroke="currentColor"
                strokeOpacity="0.86"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <circle cx="48" cy="30" r="2.2" fill="currentColor" fillOpacity="0.9" />

              <rect
                x="92"
                y="24"
                width={BAR_TRACK_WIDTH}
                height="16"
                rx="8"
                fill="var(--tone-bg-surface)"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <rect
                x="92"
                y="24"
                width={ON_DEMAND_BAR_WIDTH}
                height="16"
                rx="8"
                fill="currentColor"
                fillOpacity="0.9"
              />
            </g>

            {/* Row 2: Monolithic full dump */}
            <g>
              <rect
                x="28"
                y="65"
                width="40"
                height="26"
                rx="5"
                fill="currentColor"
                fillOpacity="0.1"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.1"
              />
              <line
                x1="28"
                y1="74"
                x2="68"
                y2="74"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              <line
                x1="28"
                y1="82"
                x2="68"
                y2="82"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
              />

              <rect
                x="92"
                y="70"
                width={BAR_TRACK_WIDTH}
                height="16"
                rx="8"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1">
                <line x1="256" y1="70" x2="256" y2="86" />
                <line x1="428" y1="70" x2="428" y2="86" />
              </g>
            </g>
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 px-1 sm:grid-cols-2 sm:gap-4">
          <div className="flex items-center justify-between gap-3 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--tone-ink)]">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
              />
              <span className="truncate">{t("按需读取", "On-demand")}</span>
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
              ~{ON_DEMAND_KB_LABEL}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <span className="flex min-w-0 items-center gap-2 text-[var(--tone-ink-secondary)]">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-control)]"
              />
              <span className="truncate">{t("全量灌入", "Full dump")}</span>
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
              {FULL_DUMP_KB_LABEL}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
