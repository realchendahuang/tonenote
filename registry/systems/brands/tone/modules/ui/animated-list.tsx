"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
  TONE_STAGGER,
  toneStaggerDelay,
} from "../motion-tokens";
import { useToneMotionMode } from "../runtime";

export type ToneAnimatedListStagger = "tight" | "base" | "none";

const AnimatedListStaggerContext = React.createContext<ToneAnimatedListStagger>("base");

export interface ToneAnimatedListProps {
  /** Default stagger cadence inherited by `ToneAnimatedItem` children (`"base"` 40ms, `"tight"` 25ms, `"none"` 0ms; total wave capped at 160ms). */
  stagger?: ToneAnimatedListStagger;
  className?: string;
  children: React.ReactNode;
}

/**
 * popLayout spring list container: siblings glide seamlessly into place when items enter or exit.
 */
export function ToneAnimatedList({
  stagger = "base",
  className = "",
  children,
}: ToneAnimatedListProps) {
  return (
    <AnimatedListStaggerContext.Provider value={stagger}>
      <div data-slot="animated-list" data-stagger={stagger} className={className}>
        <AnimatePresence mode="popLayout" initial={false}>
          {children}
        </AnimatePresence>
      </div>
    </AnimatedListStaggerContext.Provider>
  );
}

export interface ToneAnimatedItemProps {
  children: React.ReactNode;
  className?: string;
  layoutId?: string;
  /** Optional bounded stagger index for entrance choreography (capped at `TONE_STAGGER.maxTotal`). */
  staggerIndex?: number;
  /** Optional stagger cadence override (`"tight"` | `"base"` | `"none"`). */
  stagger?: ToneAnimatedListStagger;
}

export const ToneAnimatedItem = React.forwardRef<HTMLDivElement, ToneAnimatedItemProps>(
  function ToneAnimatedItem({ children, className = "", layoutId, staggerIndex, stagger }, ref) {
    const inheritedStagger = React.useContext(AnimatedListStaggerContext);
    const activeStagger = stagger ?? inheritedStagger;
    const mode = useToneMotionMode();
    const reduced = mode !== "normal";
    const step =
      activeStagger === "none"
        ? 0
        : activeStagger === "tight"
          ? TONE_STAGGER.tight
          : TONE_STAGGER.base;
    const delay =
      staggerIndex !== undefined && staggerIndex > 0 && step > 0 && !reduced
        ? toneStaggerDelay(staggerIndex, step, TONE_STAGGER.maxTotal)
        : 0;
    const exitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
    const enterTransition = resolveToneTransition(
      delay > 0 ? { ...TONE_SPRING_SNAPPY, delay } : TONE_SPRING_SNAPPY,
      mode
    );

    return (
      <motion.div
        ref={ref}
        layout={reduced ? false : "position"}
        layoutId={layoutId}
        initial={
          mode === "instant" ? false : reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }
        }
        animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        exit={
          reduced
            ? { opacity: 0, transition: exitTransition }
            : {
                opacity: 0,
                scale: 0.98,
                y: -4,
                transition: exitTransition,
              }
        }
        transition={enterTransition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }
);

ToneAnimatedItem.displayName = "ToneAnimatedItem";

export const AnimatedList = ToneAnimatedList;
export const AnimatedItem = ToneAnimatedItem;
