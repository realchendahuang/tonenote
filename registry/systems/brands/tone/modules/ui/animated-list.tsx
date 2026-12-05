"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
} from "../motion-tokens";
import { useReducedMotion } from "../portal";

/**
 * popLayout spring list container: siblings glide seamlessly into place when items enter or exit.
 */
export function ToneAnimatedList({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <AnimatePresence mode="popLayout" initial={false}>
        {children}
      </AnimatePresence>
    </div>
  );
}

export const ToneAnimatedItem = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    className?: string;
    layoutId?: string;
  }
>(function ToneAnimatedItem({ children, className = "", layoutId }, ref) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      layout={!reduced}
      layoutId={layoutId}
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
          : {
              opacity: 0,
              scale: 0.98,
              y: -4,
              transition: { duration: 0.14, ease: TONE_EASE_OUT },
            }
      }
      transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
      className={className}
    >
      {children}
    </motion.div>
  );
});

ToneAnimatedItem.displayName = "ToneAnimatedItem";

export const AnimatedList = ToneAnimatedList;
export const AnimatedItem = ToneAnimatedItem;
