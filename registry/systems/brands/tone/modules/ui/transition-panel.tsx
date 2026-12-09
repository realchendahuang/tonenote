"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  TONE_EASE_DRAWER,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
} from "../motion-tokens";
import { useIsomorphicLayoutEffect, useReducedMotion } from "../portal";

/**
 * Family Drawer / Motion Primitives style height-morphing view transition panel.
 * Applies `overflow-hidden` strictly during active transition and restores `overflow-visible` at rest.
 */
export function ToneTransitionPanel({
  activeKey,
  direction = 1,
  className = "",
  children,
}: {
  activeKey: string | number;
  direction?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const innerRef = React.useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = React.useState<number | "auto">("auto");
  const [isAnimating, setIsAnimating] = React.useState(false);
  const prevKeyRef = React.useRef(activeKey);

  useIsomorphicLayoutEffect(() => {
    if (prevKeyRef.current !== activeKey) {
      prevKeyRef.current = activeKey;
      if (!reduced) setIsAnimating(true);
    }
  }, [activeKey, reduced]);

  useIsomorphicLayoutEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.borderBoxSize?.[0]?.blockSize ?? el.getBoundingClientRect().height;
      if (h > 0) setHeight(Math.round(h * 10) / 10);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeKey]);

  const offset = direction >= 0 ? 20 : -20;

  return (
    <motion.div
      animate={{ height: reduced ? "auto" : height }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.3, ease: TONE_EASE_DRAWER }}
      className={toneCn(
        "relative",
        isAnimating ? "overflow-hidden" : "overflow-visible",
        className
      )}
    >
      <div ref={innerRef}>
        <AnimatePresence
          mode="popLayout"
          initial={false}
          onExitComplete={() => setIsAnimating(false)}
        >
          <motion.div
            key={activeKey}
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                : {
                    opacity: 0,
                    x: -offset * 0.65,
                    transition: { duration: 0.14, ease: TONE_EASE_OUT },
                  }
            }
            transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
            onAnimationComplete={() => setIsAnimating(false)}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export const TransitionPanel = ToneTransitionPanel;
