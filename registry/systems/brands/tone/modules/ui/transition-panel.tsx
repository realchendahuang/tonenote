"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection } from "../format";
import {
  resolveToneTransition,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_OVERLAY_SCALE,
  TONE_OVERLAY_TRAVEL,
  TONE_PAGE_TRAVEL,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { useToneLocale, useToneMotionMode } from "../runtime";

export type ToneTransitionPanelEffect = "slide" | "fade" | "scale";

export interface ToneTransitionPanelProps {
  activeKey: string | number;
  direction?: number;
  /** Transition choreography: `"slide"` (RTL-aware directional glide, default), `"fade"` (0px cross-fade), or `"scale"` (`0.97 -> 1` spring lift). */
  effect?: ToneTransitionPanelEffect;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Compositor-safe view transition panel with RTL-aware directional slide, pure cross-fade,
 * or restrained `0.97 -> 1` scale lift. Uses `layout="position"` projection and avoids
 * animating CSS `height` per frame.
 */
export function ToneTransitionPanel({
  activeKey,
  direction = 1,
  effect = "slide",
  className = "",
  style,
  children,
}: ToneTransitionPanelProps) {
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const isRtl = resolveToneLocaleDirection(useToneLocale()) === "rtl";
  const dirSign = isRtl ? -1 : 1;

  const offset = (direction >= 0 ? TONE_PAGE_TRAVEL : -TONE_PAGE_TRAVEL) * dirSign;
  const enterTransition = resolveToneTransition(
    effect === "fade" ? TONE_ENTER_TRANSITION : TONE_SPRING_SNAPPY,
    mode
  );
  const exitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);

  const initialState =
    mode === "instant"
      ? false
      : reduced || effect === "fade"
        ? { opacity: 0 }
        : effect === "scale"
          ? { opacity: 0, scale: TONE_OVERLAY_SCALE, y: TONE_OVERLAY_TRAVEL }
          : { opacity: 0, x: offset };

  const animateState =
    reduced || effect === "fade"
      ? { opacity: 1 }
      : effect === "scale"
        ? { opacity: 1, scale: 1, y: 0 }
        : { opacity: 1, x: 0 };

  const exitState =
    reduced || effect === "fade"
      ? { opacity: 0, transition: exitTransition }
      : effect === "scale"
        ? {
            opacity: 0,
            scale: TONE_OVERLAY_SCALE,
            y: -TONE_OVERLAY_TRAVEL,
            transition: exitTransition,
          }
        : {
            opacity: 0,
            x: -offset * 0.65,
            transition: exitTransition,
          };

  return (
    <div
      data-slot="transition-panel"
      data-effect={effect}
      className={toneCn("relative overflow-x-clip", className)}
      style={style}
    >
      <motion.div layout={reduced ? false : "position"} className="flow-root w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeKey}
            initial={initialState}
            animate={animateState}
            exit={exitState}
            transition={enterTransition}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export const TransitionPanel = ToneTransitionPanel;
