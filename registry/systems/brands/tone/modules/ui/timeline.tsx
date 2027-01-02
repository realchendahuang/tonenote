"use client";

import { AlertTriangle, Check, Circle, Cpu, Info, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_STAGGER,
  toneStaggerDelay,
} from "../motion-tokens";
import { useToneMotionMode } from "../runtime";

export interface ToneTimelineItem {
  id: string;
  title: string;
  time: string;
  detail?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  /** Semantic event tone (`"destructive"` canonical; `"danger"` kept as backward-compatible alias). */
  tone?: "neutral" | "success" | "info" | "warning" | "destructive" | "danger" | "ai";
}

export type ToneTimelineVariant = "default" | "compact" | "card";

export interface ToneTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items: ReadonlyArray<ToneTimelineItem>;
  /** `compact` tightens rhythm; `card` wraps each event in a hairline paper card. */
  variant?: ToneTimelineVariant;
  /** Marks the current event: connectors up to it fill with ink (spring-eased) and its node gains a calm halo. */
  currentId?: string;
  /** Opt-in bounded stagger entrance on initial mount (<= 150ms cap; default `false` for calm first paint). */
  animateOnMount?: boolean;
  className?: string;
}

/**
 * Chronological semantic `<ol>/<li>` vertical event stream with calm architectural neutral paper
 * nodes, uniform 1.5px optical icons, per-item centered connectors (never trailing past the last
 * node), spring list updates, and bounded mount stagger (`animateOnMount`).
 */
function resolveToneTimelineNode(tone: ToneTimelineItem["tone"]) {
  switch (tone) {
    case "success":
      return {
        border: "var(--tone-border)",
        ink: "var(--tone-ink-secondary)",
        Icon: Check,
      };
    case "info":
      return {
        border: "var(--tone-border)",
        ink: "var(--tone-ink-secondary)",
        Icon: Info,
      };
    case "warning":
      return {
        border: "var(--tone-border)",
        ink: "var(--tone-warning)",
        Icon: AlertTriangle,
      };
    case "destructive":
    case "danger":
      return {
        border: "var(--tone-danger-border)",
        ink: "var(--tone-danger)",
        Icon: XCircle,
      };
    case "ai":
      return {
        border: "var(--tone-border)",
        ink: "var(--tone-ink-secondary)",
        Icon: Cpu,
      };
    default:
      return {
        border: "var(--tone-border)",
        ink: "var(--tone-ink-muted)",
        Icon: Circle,
      };
  }
}

function renderTimelineItemContent(
  item: ToneTimelineItem,
  isLast: boolean,
  variant: ToneTimelineVariant,
  filled: boolean,
  isCurrent: boolean
) {
  const node = resolveToneTimelineNode(item.tone);
  const DefaultIcon = node.Icon;
  const isDefaultNeutral = !item.tone || item.tone === "neutral";
  return (
    <>
      {!isLast && (
        <span
          aria-hidden="true"
          className={toneCn(
            "pointer-events-none absolute start-3 top-6 w-px -translate-x-1/2 overflow-hidden bg-[var(--tone-border)] rtl:translate-x-1/2",
            variant === "compact" ? "-bottom-2" : "-bottom-3.5"
          )}
        >
          <span
            data-filled={filled || undefined}
            className="block h-full w-full origin-top scale-y-0 bg-[var(--tone-ink-secondary)] transition-[scale] duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] data-[filled=true]:scale-y-100"
          />
        </span>
      )}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: "var(--tone-bg-surface)",
          borderColor: node.border,
          color: node.ink,
        }}
        className={toneCn(
          "absolute start-0 top-0 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition-[box-shadow,border-color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
          isCurrent && "shadow-[0_0_0_3px_var(--tone-bg-muted)]"
        )}
      >
        {item.icon ? (
          item.icon
        ) : (
          <DefaultIcon
            size={isDefaultNeutral ? 8 : 12}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
          />
        )}
      </span>

      <div
        className={toneCn(
          variant === "card" &&
            "rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 transition-[border-color] duration-[var(--tone-dur-control)] hover:border-[var(--tone-border)]"
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
              {item.title}
            </span>
            {item.badge && <span className="inline-flex shrink-0">{item.badge}</span>}
          </span>
          <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {item.time}
          </span>
        </div>
        {item.detail && (
          <p className="mt-0.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
            {item.detail}
          </p>
        )}
        {item.meta && (
          <div className="mt-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {item.meta}
          </div>
        )}
      </div>
    </>
  );
}

export const ToneTimeline = React.forwardRef<HTMLOListElement, ToneTimelineProps>(
  function ToneTimeline(
    { items, variant = "default", currentId, animateOnMount = false, className = "", ...rest },
    ref
  ) {
    const currentIdx = currentId ? items.findIndex((it) => it.id === currentId) : -1;
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const exitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

    return (
      <ol
        ref={ref}
        data-slot="timeline"
        data-variant={variant === "default" ? undefined : variant}
        className={toneCn(
          "m-0 list-none p-0",
          variant === "compact" ? "space-y-2" : variant === "card" ? "space-y-3" : "space-y-3.5",
          className
        )}
        {...rest}
      >
        <AnimatePresence mode="popLayout" initial={animateOnMount}>
          {items.map((item, idx) => (
            <motion.li
              key={item.id}
              layout={reduced ? false : animateOnMount ? true : "position"}
              initial={
                motionMode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : animateOnMount
                      ? { opacity: 0, y: 6 }
                      : { opacity: 0, scale: 0.98, y: 6 }
              }
              animate={
                reduced
                  ? { opacity: 1 }
                  : animateOnMount
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: exitTransition }
                  : animateOnMount
                    ? { opacity: 0, y: -4, transition: exitTransition }
                    : { opacity: 0, scale: 0.98, y: -4, transition: exitTransition }
              }
              transition={resolveToneTransition(
                animateOnMount
                  ? {
                      ...TONE_SPRING_GENTLE,
                      delay: toneStaggerDelay(idx, TONE_STAGGER.base, 0.15),
                    }
                  : TONE_SPRING_GENTLE,
                motionMode
              )}
              className="relative ps-8"
            >
              {renderTimelineItemContent(
                item,
                idx === items.length - 1,
                variant,
                currentIdx >= 0 && idx < currentIdx,
                idx === currentIdx
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    );
  }
);

ToneTimeline.displayName = "ToneTimeline";

export const Timeline = ToneTimeline;
export type TimelineItem = ToneTimelineItem;
export type TimelineProps = ToneTimelineProps;
