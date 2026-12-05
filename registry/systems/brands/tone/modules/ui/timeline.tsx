"use client";

import { toneCn } from "../cn";
import { ToneAnimatedItem, ToneAnimatedList } from "./animated-list";

/**
 * 4. ToneTimeline — Clean vertical event stream with staggered spring entrance.
 * Static vertical rail is mounted outside `<ToneAnimatedList>` so `AnimatePresence popLayout`
 * measures only keyed list items cleanly.
 */
export interface ToneTimelineItem {
  id: string;
  title: string;
  time: string;
  detail?: string;
  tone?: "neutral" | "success" | "info" | "warning" | "danger";
}

export function ToneTimeline({
  items,
  className = "",
}: {
  items: ReadonlyArray<ToneTimelineItem>;
  className?: string;
}) {
  const dotColor = (tone: ToneTimelineItem["tone"]) => {
    switch (tone) {
      case "success":
        return "var(--tone-success)";
      case "info":
        return "var(--tone-info)";
      case "warning":
        return "var(--tone-warning)";
      case "danger":
        return "var(--tone-danger)";
      default:
        return "var(--tone-primary)";
    }
  };

  return (
    <div className={toneCn("relative pl-5", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px bg-[var(--tone-border)]"
      />
      <ToneAnimatedList className="space-y-3">
        {items.map((item) => (
          <ToneAnimatedItem key={item.id} className="relative">
            <span
              aria-hidden="true"
              style={{ backgroundColor: dotColor(item.tone) }}
              className="absolute top-1.5 -left-[16.5px] h-2 w-2 rounded-full ring-4 ring-[var(--tone-bg-surface)]"
            />
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {item.title}
              </span>
              <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                {item.time}
              </span>
            </div>
            {item.detail && (
              <p className="mt-0.5 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                {item.detail}
              </p>
            )}
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

export const Timeline = ToneTimeline;
export type TimelineItem = ToneTimelineItem;
