import type { Transition } from "motion/react";

export const TONE_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const TONE_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const TONE_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
};

export const TONE_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 1,
};

export const TONE_SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 24,
  mass: 0.75,
};

/** Damped fluid spring calibrated for ToneFluidTray height morphs and ToneDynamicPill capsules. */
export const TONE_SPRING_FLUID: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const TONE_ENTER_TRANSITION: Transition = {
  duration: 0.2,
  ease: TONE_EASE_OUT,
};

export const TONE_EXIT_TRANSITION: Transition = {
  duration: 0.13,
  ease: TONE_EASE_OUT,
};

export const TONE_REDUCED_TRANSITION: Transition = {
  duration: 0.12,
  ease: "easeOut",
};
