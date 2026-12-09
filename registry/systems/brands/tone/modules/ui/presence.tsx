"use client";

import { AnimatePresence, motion, type Transition } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  TONE_EASE_DRAWER,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_TACTILE,
} from "../motion-tokens";
import { useIsomorphicLayoutEffect, useReducedMotion } from "../portal";

export type TonePresenceState = "entering" | "open" | "exiting";

/**
 * Interruptible bidirectional mount/exit state machine for overlays.
 */
export function usePresence(
  open: boolean,
  exitMs = 180
): { present: boolean; state: TonePresenceState } {
  const reduced = useReducedMotion();
  const [present, setPresent] = React.useState(open);
  const [state, setState] = React.useState<TonePresenceState>(open ? "open" : "exiting");
  const presentRef = React.useRef(present);
  presentRef.current = present;
  const timerRef = React.useRef<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (open) {
      setPresent(true);
      presentRef.current = true;
      if (reduced) {
        setState("open");
        return;
      }
      setState("entering");
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setState("open");
        });
      });
    } else if (presentRef.current) {
      setState("exiting");
      const delay = reduced ? 0 : exitMs;
      if (delay <= 0) {
        presentRef.current = false;
        setPresent(false);
      } else {
        timerRef.current = window.setTimeout(() => {
          presentRef.current = false;
          setPresent(false);
        }, delay);
      }
    }

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [open, exitMs, reduced]);

  return { present, state };
}

/**
 * Measures active tab/segment geometry via offsetLeft/offsetWidth + ResizeObserver.
 * Suppresses first-frame transition via `ready` flag to avoid mount slide flash.
 */
export function useSlidingIndicator(
  containerRef: React.RefObject<HTMLElement | null>,
  activeKey: string
): { left: number; width: number; right: number; ready: boolean } {
  const [metrics, setMetrics] = React.useState({ left: 0, width: 0, right: 0 });
  const [ready, setReady] = React.useState(false);
  const hasMeasuredRef = React.useRef(false);

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const escaped = activeKey.replace(/["\\]/g, "\\$&");
    const activeEl = container.querySelector<HTMLElement>(`[data-tone-indicator-key="${escaped}"]`);
    if (!activeEl) return;
    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    const right = Math.max(0, container.clientWidth - left - width);
    setMetrics((prev) =>
      prev.left === left && prev.width === width && prev.right === right
        ? prev
        : { left, width, right }
    );
    if (!hasMeasuredRef.current) {
      hasMeasuredRef.current = true;
      window.requestAnimationFrame(() => setReady(true));
    }
  }, [containerRef, activeKey]);

  useIsomorphicLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(container);
    window.addEventListener("resize", measure);
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (active) measure();
      });
    }
    return () => {
      active = false;
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, containerRef]);

  return { ...metrics, ready };
}

/* ==========================================================================
 * 0.2 Silky Presence, Morphing & Layout Motion Primitives (motion/react)
 * ========================================================================== */

export type TonePresenceVariant = "blur-scale" | "slide-up" | "slide-down" | "collapse" | "pop";

/**
 * Unified enter/exit presence wrapper: unmistakable blur+scale/slide/collapse/pop spring physics.
 * Clears inline `filter` to `"none"` on animation completion and degrades to calm 120ms opacity under reduced motion.
 */
export function TonePresence({
  show,
  variant = "blur-scale",
  triggerKey,
  className = "",
  children,
}: {
  show: boolean;
  variant?: TonePresenceVariant;
  triggerKey?: string | number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  const states = reduced
    ? {
        initial: variant === "collapse" ? { opacity: 0, height: 0 } : { opacity: 0 },
        animate: variant === "collapse" ? { opacity: 1, height: "auto" } : { opacity: 1 },
        exit:
          variant === "collapse"
            ? { opacity: 0, height: 0, transition: TONE_REDUCED_TRANSITION }
            : { opacity: 0, transition: TONE_REDUCED_TRANSITION },
        transition: TONE_REDUCED_TRANSITION,
      }
    : {
        "blur-scale": {
          initial: { opacity: 0, scale: 0.96, y: 10 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: {
            opacity: 0,
            scale: 0.97,
            y: -6,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-up": {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          exit: {
            opacity: 0,
            y: -12,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-down": {
          initial: { opacity: 0, y: -18 },
          animate: { opacity: 1, y: 0 },
          exit: {
            opacity: 0,
            y: 12,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        collapse: {
          initial: { opacity: 0, height: 0, y: -6 },
          animate: { opacity: 1, height: "auto", y: 0 },
          exit: {
            opacity: 0,
            height: 0,
            y: -4,
            transition: { duration: 0.18, ease: TONE_EASE_DRAWER },
          },
          transition: { duration: 0.28, ease: TONE_EASE_DRAWER },
        },
        pop: {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          exit: {
            opacity: 0,
            scale: 0.92,
            transition: { duration: 0.13, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_TACTILE,
        },
      }[variant];

  return (
    <AnimatePresence mode="wait" initial={false}>
      {show && (
        <motion.div
          key={triggerKey ?? "tone-presence"}
          initial={states.initial}
          animate={states.animate}
          exit={states.exit}
          transition={states.transition}
          className={variant === "collapse" ? toneCn("overflow-hidden", className) : className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Silky scene mount reveal: pure opacity + subtle y lift (never applies CSS filter on root wrapper,
 * preventing containing-block lockouts for descendants).
 */
export function ToneSceneReveal({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.28, ease: TONE_EASE_OUT }}
      onAnimationComplete={() => {
        if (ref.current) {
          ref.current.style.transform = "";
          ref.current.style.filter = "";
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered entrance element for hero copy, KPI cards, activity rows, chat turns, and settings panels.
 * Set `viewportTrigger` for below-the-fold sections to trigger smoothly via `whileInView`.
 */
export function ToneRevealItem({
  delay = 0,
  y = 16,
  x = 0,
  viewportTrigger = false,
  className = "",
  children,
}: {
  delay?: number;
  y?: number;
  x?: number;
  viewportTrigger?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  const initialState = reduced ? { opacity: 0 } : { opacity: 0, x, y };

  const visibleState = reduced
    ? { opacity: 1 }
    : {
        opacity: 1,
        x: 0,
        y: 0,
      };

  const transition: Transition = reduced
    ? TONE_REDUCED_TRANSITION
    : { ...TONE_SPRING_GENTLE, delay };

  if (viewportTrigger) {
    return (
      <motion.div
        initial={initialState}
        whileInView={visibleState}
        viewport={{ once: true, amount: 0.16 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      animate={visibleState}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Spring-growing monochrome bar for charts: rises cleanly from 0px on mount and glides on data updates.
 */
export function ToneAnimatedBar({
  heightPx,
  delay = 0,
  className = "",
}: {
  heightPx: number;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { height: heightPx, opacity: 0.88 } : { height: 0, opacity: 0.35 }}
      animate={{ height: heightPx, opacity: 0.88 }}
      whileHover={reduced ? { opacity: 1 } : { opacity: 1, scaleY: 1.03 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { ...TONE_SPRING_GENTLE, delay }}
      style={{ originY: 1 }}
      className={toneCn("w-full rounded-t-[4px] bg-[var(--tone-primary)]", className)}
    />
  );
}

/**
 * Smooth text morphing when labels/status copy change (Motion Primitives style).
 */
export function ToneTextMorph({ text, className = "" }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={toneCn("relative inline-flex items-center overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.16, ease: TONE_EASE_OUT }}
          className="inline-block whitespace-nowrap"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
