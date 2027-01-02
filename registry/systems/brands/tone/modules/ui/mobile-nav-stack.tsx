"use client";

import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection, type ToneLocale } from "../format";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_SPRING_FLUID,
} from "../motion-tokens";
import { triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";

export interface ToneMobileNavEntry {
  key: string;
  title?: string;
  render: () => React.ReactNode;
}

export interface ToneMobileNavStackProps {
  /** Navigation stack ordered bottom-to-top; last item is the active foreground screen. */
  stack: ReadonlyArray<ToneMobileNavEntry>;
  /** Invoked when the user completes an edge-swipe back gesture or triggers pop. */
  onPop?: () => void;
  /** Enable iOS-style left-edge swipe-back gesture when stack depth > 1 (default `true`). */
  edgeSwipeBack?: boolean;
  /** Left-edge activation zone width in px (default `28`). */
  edgeWidth?: number;
  /** Fraction of container width required to commit pop on release (default `0.35`). */
  popThreshold?: number;
  /** Render inside a bounded container instead of `min-h-dvh` (ideal for previews/split views). */
  contained?: boolean;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Native-feel mobile navigation stack (`ToneMobileNavStack`) with iOS push/pop parallax
 * transitions and interactive left-edge swipe-back gesture tracking.
 */
export const ToneMobileNavStack = React.forwardRef<HTMLDivElement, ToneMobileNavStackProps>(
  function ToneMobileNavStack(
    {
      stack,
      onPop,
      edgeSwipeBack = true,
      edgeWidth = 28,
      popThreshold = 0.35,
      contained = true,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh" || locale === "zh-tw";
    const isRtl = resolveToneLocaleDirection(locale) === "rtl";
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";

    const hostRef = React.useRef<HTMLDivElement | null>(null);
    const prevDepthRef = React.useRef<number>(stack.length);
    const poppedByGestureRef = React.useRef(false);
    const lastDirectionRef = React.useRef<"push" | "pop" | "gesture-pop" | "none">("none");
    const gestureGenRef = React.useRef(0);
    const dragRef = React.useRef<{
      active: boolean;
      locked: boolean;
      pointerId: number;
      startX: number;
      startY: number;
      startTime: number;
      width: number;
    } | null>(null);

    const [dragging, setDragging] = React.useState(false);

    // Pure direction derivation during render (refs only updated in effect below)
    const direction: "push" | "pop" | "gesture-pop" | "none" =
      stack.length > prevDepthRef.current
        ? "push"
        : stack.length < prevDepthRef.current
          ? poppedByGestureRef.current
            ? "gesture-pop"
            : "pop"
          : lastDirectionRef.current;

    React.useEffect(() => {
      if (stack.length !== prevDepthRef.current) {
        if (poppedByGestureRef.current) poppedByGestureRef.current = false;
        prevDepthRef.current = stack.length;
        lastDirectionRef.current = direction;
      }
      gestureGenRef.current += 1;
    }, [stack.length, direction]);

    React.useEffect(() => {
      return () => {
        gestureGenRef.current += 1;
      };
    }, []);

    const dragX = useMotionValue(0);
    const dragProgress = useMotionValue(0);
    const underX = useTransform(dragProgress, [0, 1], isRtl ? ["26%", "0%"] : ["-26%", "0%"]);
    const underScrimOpacity = useTransform(dragProgress, [0, 1], [0.16, 0]);

    React.useEffect(() => {
      dragX.set(0);
      dragProgress.set(0);
    }, [stack.length, dragX, dragProgress]);

    const pushTransition = resolveToneTransition(
      { duration: TONE_DURATIONS.sheet, ease: TONE_EASE_DRAWER },
      motionMode
    );
    const popTransition = resolveToneTransition(
      { duration: TONE_DURATIONS.surface, ease: TONE_EASE_DRAWER },
      motionMode
    );
    const cancelSpringTx = resolveToneTransition(TONE_SPRING_FLUID, motionMode);

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        hostRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    const canSwipeBack = edgeSwipeBack && stack.length > 1 && Boolean(onPop);
    const topEntry = stack[stack.length - 1];
    const underEntry = stack.length > 1 ? stack[stack.length - 2] : null;

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canSwipeBack || e.button > 0) return;
      const host = hostRef.current;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const edgeDist = isRtl ? rect.right - e.clientX : e.clientX - rect.left;
      if (edgeDist > edgeWidth) return;
      dragRef.current = {
        active: true,
        locked: false,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        width: Math.max(240, rect.width),
      };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const st = dragRef.current;
      if (!st || !st.active || st.pointerId !== e.pointerId) return;
      const rawDx = e.clientX - st.startX;
      const inwardDx = isRtl ? -rawDx : rawDx;
      const dy = e.clientY - st.startY;

      if (!st.locked) {
        if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(inwardDx)) {
          dragRef.current = null;
          return;
        }
        if (inwardDx > 8 && inwardDx > Math.abs(dy)) {
          st.locked = true;
          setDragging(true);
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore capture failures in synthetic test events
          }
        } else {
          return;
        }
      }

      const clamped = Math.max(0, Math.min(st.width, inwardDx));
      dragX.set(isRtl ? -clamped : clamped);
      dragProgress.set(clamped / st.width);
    };

    const finishDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const st = dragRef.current;
      dragRef.current = null;
      if (!st || !st.locked) return;

      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore release failures
        }
      }

      const currentDist = Math.abs(dragX.get());
      const dt = Math.max(16, performance.now() - st.startTime);
      const velocityPxPerSec = (currentDist / dt) * 1000;
      const shouldPop =
        !cancelled && (currentDist >= st.width * popThreshold || velocityPxPerSec > 680);

      if (shouldPop && onPop) {
        triggerToneHaptic("impact-light");
        if (reduced) {
          poppedByGestureRef.current = true;
          setDragging(false);
          dragX.set(0);
          dragProgress.set(0);
          onPop();
          return;
        }
        const gen = gestureGenRef.current;
        const remainingRatio = Math.max(0.25, (st.width - currentDist) / st.width);
        const finishDur = Math.max(
          TONE_DURATIONS.instant,
          Math.min(TONE_DURATIONS.surface, remainingRatio * TONE_DURATIONS.surface)
        );
        void animate(dragX, isRtl ? -st.width : st.width, {
          duration: finishDur,
          ease: TONE_EASE_DRAWER,
        }).then(() => {
          if (gestureGenRef.current !== gen) return;
          poppedByGestureRef.current = true;
          setDragging(false);
          dragX.set(0);
          dragProgress.set(0);
          onPop();
        });
        void animate(dragProgress, 1, { duration: finishDur, ease: TONE_EASE_DRAWER });
      } else {
        setDragging(false);
        void animate(dragX, 0, cancelSpringTx);
        void animate(dragProgress, 0, cancelSpringTx);
      }
    };

    if (!topEntry) return null;

    return (
      <div
        ref={setRefs}
        data-tone-nav-stack="true"
        data-stack-depth={stack.length}
        aria-label={isZh ? "移动端导航栈" : "Mobile navigation stack"}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        className={toneCn(
          "relative w-full min-w-0 overflow-hidden bg-[var(--tone-bg)]",
          contained ? "h-full" : "min-h-dvh",
          className
        )}
      >
        {/* Underlying screen (visible during parallax push/pop & interactive edge-swipe back) */}
        {underEntry && (
          <motion.div
            key={`under-${underEntry.key}`}
            aria-hidden={!dragging}
            inert={!dragging}
            initial={!reduced && direction === "push" ? { x: "0%" } : false}
            animate={dragging ? undefined : { x: reduced ? "0%" : isRtl ? "26%" : "-26%" }}
            transition={pushTransition}
            style={dragging ? { x: underX } : undefined}
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[var(--tone-bg)]"
          >
            {underEntry.render()}
            <motion.div
              aria-hidden="true"
              initial={!reduced && direction === "push" ? { opacity: 0 } : false}
              animate={dragging ? undefined : { opacity: 0.16 }}
              transition={pushTransition}
              style={{
                ...(dragging ? { opacity: underScrimOpacity } : {}),
                backgroundColor: "var(--tone-scrim)",
              }}
              className="pointer-events-none absolute inset-0"
            />
          </motion.div>
        )}

        {/* Active foreground screen with symmetric push/pop exit transitions */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={`top-${topEntry.key}`}
            custom={direction}
            variants={{
              enter: (dir: "push" | "pop" | "gesture-pop" | "none") => {
                if (dir === "gesture-pop" || dir === "none") return { x: 0, opacity: 1 };
                if (reduced) return { opacity: 0 };
                return dir === "push"
                  ? { x: isRtl ? "-100%" : "100%", opacity: 1 }
                  : { x: isRtl ? "26%" : "-26%", opacity: 1 };
              },
              center: { x: 0, opacity: 1 },
              exit: (dir: "push" | "pop" | "gesture-pop" | "none") => {
                if (dir === "gesture-pop" || dir === "push") {
                  return { opacity: 0, transition: { duration: 0 } };
                }
                if (reduced) {
                  return { opacity: 0, transition: popTransition };
                }
                return {
                  x: isRtl ? "-100%" : "100%",
                  opacity: 1,
                  zIndex: 25,
                  transition: popTransition,
                };
              },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={direction === "pop" ? popTransition : pushTransition}
            style={dragging ? { x: dragX } : undefined}
            aria-label={topEntry.title}
            className={toneCn(
              "absolute inset-0 z-10 flex h-full w-full min-w-0 flex-col bg-[var(--tone-bg)]",
              stack.length > 1 &&
                "border-s border-[var(--tone-border-subtle)] shadow-[var(--tone-shadow-lg)]"
            )}
          >
            {/* Subtle interactive start-edge grab zone indicator */}
            {canSwipeBack && (
              <div
                aria-hidden="true"
                style={{ width: edgeWidth }}
                className="pointer-events-none absolute inset-y-0 start-0 z-30 touch-pan-y"
              />
            )}
            {topEntry.render()}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);

ToneMobileNavStack.displayName = "ToneMobileNavStack";

export const MobileNavStack = ToneMobileNavStack;
