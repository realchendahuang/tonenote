"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_STAGGER,
  toneStaggerDelay,
} from "../motion-tokens";
import { useToneMotionMode } from "../runtime";
import { ToneAnimatedItem, ToneAnimatedList } from "./animated-list";

export interface ToneTimelineItem {
  id: string;
  title: string;
  time: string;
  detail?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  tone?: "neutral" | "success" | "info" | "warning" | "danger";
}

export interface ToneTimelineProps {
  items: ReadonlyArray<ToneTimelineItem>;
  /** Opt-in bounded stagger entrance on initial mount (<= 150ms cap; default `false` for calm first paint). */
  animateOnMount?: boolean;
  className?: string;
}

/**
 * Chronological vertical event stream with surface-agnostic semantic nodes, optional icons/badges,
 * spring list updates on insert/remove, and optional bounded mount stagger (`animateOnMount`).
 */
function resolveToneTimelinePalette(tone: ToneTimelineItem["tone"]) {
  switch (tone) {
    case "success":
      return {
        dot: "var(--tone-success)",
        soft: "var(--tone-success-soft)",
        border: "var(--tone-success-border)",
        ink: "var(--tone-success-ink)",
      };
    case "info":
      return {
        dot: "var(--tone-info)",
        soft: "var(--tone-info-soft)",
        border: "var(--tone-info-border)",
        ink: "var(--tone-info-ink)",
      };
    case "warning":
      return {
        dot: "var(--tone-warning)",
        soft: "var(--tone-warning-soft)",
        border: "var(--tone-warning-border)",
        ink: "var(--tone-warning-ink)",
      };
    case "danger":
      return {
        dot: "var(--tone-danger)",
        soft: "var(--tone-danger-soft)",
        border: "var(--tone-danger-border)",
        ink: "var(--tone-danger-ink)",
      };
    default:
      return {
        dot: "var(--tone-primary)",
        soft: "var(--tone-bg-subtle)",
        border: "var(--tone-border-strong)",
        ink: "var(--tone-ink-secondary)",
      };
  }
}

export function ToneTimeline({ items, animateOnMount = false, className = "" }: ToneTimelineProps) {
  const hasIcons = items.some((item) => Boolean(item.icon));
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const exitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

  const renderItemContent = (item: ToneTimelineItem) => {
    const palette = resolveToneTimelinePalette(item.tone);
    return (
      <>
        {item.icon ? (
          <span
            aria-hidden="true"
            style={{
              backgroundColor: palette.soft,
              borderColor: palette.border,
              color: palette.ink,
            }}
            className="absolute top-0 -left-8 flex h-6 w-6 items-center justify-center rounded-full border"
          >
            {item.icon}
          </span>
        ) : (
          <span
            aria-hidden="true"
            style={{
              backgroundColor: palette.soft,
              borderColor: palette.border,
            }}
            className={toneCn(
              "absolute top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border",
              hasIcons ? "-left-[27px]" : "-left-[23.5px]"
            )}
          >
            <span style={{ backgroundColor: palette.dot }} className="h-1.5 w-1.5 rounded-full" />
          </span>
        )}

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
              {item.title}
            </span>
            {item.badge && <span className="inline-flex shrink-0">{item.badge}</span>}
          </span>
          <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
            {item.time}
          </span>
        </div>
        {item.detail && (
          <p className="mt-0.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
            {item.detail}
          </p>
        )}
        {item.meta && (
          <div className="mt-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
            {item.meta}
          </div>
        )}
      </>
    );
  };

  return (
    <div className={toneCn("relative", hasIcons ? "pl-8" : "pl-6", className)}>
      <span
        aria-hidden="true"
        className={toneCn(
          "pointer-events-none absolute top-2.5 bottom-2.5 w-px bg-[var(--tone-border)]",
          hasIcons ? "left-[11px]" : "left-[7px]"
        )}
      />
      {animateOnMount ? (
        <div className="space-y-3.5">
          <AnimatePresence mode="popLayout" initial>
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                layout={!reduced}
                initial={
                  motionMode === "instant" ? false : reduced ? { opacity: 0 } : { opacity: 0, y: 6 }
                }
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: exitTransition }
                    : { opacity: 0, y: -4, transition: exitTransition }
                }
                transition={resolveToneTransition(
                  {
                    ...TONE_SPRING_GENTLE,
                    delay: toneStaggerDelay(idx, TONE_STAGGER.base, 0.15),
                  },
                  motionMode
                )}
                className="relative"
              >
                {renderItemContent(item)}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <ToneAnimatedList className="space-y-3.5">
          {items.map((item) => (
            <ToneAnimatedItem key={item.id} className="relative">
              {renderItemContent(item)}
            </ToneAnimatedItem>
          ))}
        </ToneAnimatedList>
      )}
    </div>
  );
}

export const Timeline = ToneTimeline;
export type TimelineItem = ToneTimelineItem;
export type TimelineProps = ToneTimelineProps;
