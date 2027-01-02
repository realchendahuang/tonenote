"use client";

import { ArrowUpRight } from "lucide-react";
import { toneCn } from "./cn";
import { sanitizeToneSafeHref, type ToneLocale } from "./format";
import { TONE_ICON_STROKE } from "./icons";
import { useToneLocale } from "./runtime";
import { ToneHoverCard } from "./ui/hover-card";

function normalizeCitationPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const pct = value > 0 && value <= 1 ? value * 100 : value;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

function isZhLocale(locale: ToneLocale): boolean {
  const norm = locale.trim().toLowerCase();
  return (
    norm === "zh" ||
    norm === "zh-tw" ||
    norm === "zh-cn" ||
    norm === "zh-hant" ||
    norm === "zh-hans" ||
    norm === "zh-hk"
  );
}

export interface ToneCitationSource {
  id: string;
  index: number;
  title: string;
  domain: string;
  url?: string;
  excerpt: string;
  confidence?: number;
  publishedAt?: string;
}

export type ToneCitationChipVariant = "default" | "pill" | "inline";

export interface ToneCitationChipProps {
  source: ToneCitationSource;
  /** Visual framing: `"default"` hairline chip, `"pill"` rounded capsule, or `"inline"` chromeless superscript-feel token. */
  variant?: ToneCitationChipVariant;
  showDomain?: boolean;
  onSelect?: (source: ToneCitationSource) => void;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Lightweight inline citation badge with hover preview card.
 * Extracted from `ai.tsx` so `ai-stream.tsx` never pulls in `@xyflow/react` or `diff`.
 */
export function ToneCitationChip({
  source,
  variant = "default",
  showDomain = false,
  onSelect,
  locale: localeProp,
  className = "",
}: ToneCitationChipProps) {
  const isZh = isZhLocale(useToneLocale(localeProp));
  const safeUrl = sanitizeToneSafeHref(source.url);
  return (
    <ToneHoverCard
      side="top"
      align="start"
      className="w-72"
      trigger={
        <button
          type="button"
          data-slot="citation-chip"
          data-variant={variant === "default" ? undefined : variant}
          onClick={() => onSelect?.(source)}
          style={{ fontSize: "var(--tone-text-sm)" }}
          className={toneCn(
            "tone-focus tone-pressable tone-press-icon tone-touch-target tone-tabular mx-0.5 inline-flex h-[20px] cursor-pointer items-center gap-1 align-baseline font-semibold",
            variant === "inline"
              ? "rounded-[var(--tone-radius-sm)] border border-transparent bg-transparent px-1 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              : variant === "pill"
                ? "rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                : "rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            className
          )}
        >
          <span>[{source.index}]</span>
          {showDomain && <span className="max-w-[90px] truncate font-normal">{source.domain}</span>}
        </button>
      }
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="line-clamp-2 font-semibold text-[var(--tone-ink)]"
            >
              {source.title}
            </div>
            <div
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
            >
              {source.domain}
              {source.publishedAt ? ` · ${source.publishedAt}` : ""}
            </div>
          </div>
          {safeUrl && (
            <a
              href={safeUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={source.title}
              className="group/ext tone-focus tone-pressable tone-press-icon tone-touch-target shrink-0 rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-safe:group-hover/ext:translate-x-0.5 motion-safe:group-hover/ext:-translate-y-0.5 rtl:motion-safe:group-hover/ext:-translate-x-0.5"
              />
            </a>
          )}
        </div>
        <p
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="line-clamp-3 border-s-2 border-[var(--tone-border)] ps-2.5 leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {source.excerpt}
        </p>
        {source.confidence !== undefined && (
          <div
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular flex items-center justify-between text-[var(--tone-ink-muted)]"
          >
            <span>{isZh ? `来源 #${source.index}` : `Source #${source.index}`}</span>
            <span>
              {isZh
                ? `匹配度 ${normalizeCitationPct(source.confidence)}%`
                : `Match ${normalizeCitationPct(source.confidence)}%`}
            </span>
          </div>
        )}
      </div>
    </ToneHoverCard>
  );
}
