import type { Transition } from "motion/react";

export const TONE_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const TONE_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

/** Unified motion durations (seconds) — 1:1 parity with CSS `--tone-dur-*` ladder. */
export const TONE_DURATIONS = {
  instant: 0.075,
  micro: 0.11,
  control: 0.16,
  surface: 0.22,
  sheet: 0.3,
  spring: 0.36,
  roll: 0.44,
  pageExit: 0.12,
  pageEnter: 0.18,
} as const;

/** Snappy spring (k=520, c=38, m=0.9, zeta=0.878) — exact match for CSS `--tone-ease-spring-snappy`. */
export const TONE_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
};

/** Gentle settling spring (k=320, c=34, m=1, zeta=0.950) — exact match for CSS `--tone-ease-spring-soft`. */
export const TONE_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 1,
};

/** Micro-tactile detent spring (k=500, c=30, m=0.8, zeta=0.750, 2.8% overshoot) — exact match for CSS `--tone-ease-spring-tactile`. */
export const TONE_SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 0.8,
};

/** Damped fluid spring (k=420, c=34, m=0.85, zeta=0.900) — exact match for CSS `--tone-ease-spring`. */
export const TONE_SPRING_FLUID: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

/** Standard enter transition (160ms = `--tone-dur-control`). */
export const TONE_ENTER_TRANSITION: Transition = {
  duration: TONE_DURATIONS.control,
  ease: TONE_EASE_OUT,
};

/** Standard exit transition (110ms = `--tone-dur-micro`; exit faster than enter). */
export const TONE_EXIT_TRANSITION: Transition = {
  duration: TONE_DURATIONS.micro,
  ease: TONE_EASE_OUT,
};

/** Standard page enter transition (180ms = `--tone-dur-page-enter`; always <= 250ms). */
export const TONE_PAGE_ENTER_TRANSITION: Transition = {
  duration: TONE_DURATIONS.pageEnter,
  ease: TONE_EASE_OUT,
};

/** Standard page exit transition (120ms = `--tone-dur-page-exit`; exit faster than enter). */
export const TONE_PAGE_EXIT_TRANSITION: Transition = {
  duration: TONE_DURATIONS.pageExit,
  ease: TONE_EASE_OUT,
};

/** Architectural spatial travel distance (px) for hierarchical drill-in/back transitions. */
export const TONE_PAGE_TRAVEL = 14;

/** Calm opacity fallback under `prefers-reduced-motion: reduce` (120ms). */
export const TONE_REDUCED_TRANSITION: Transition = {
  duration: 0.12,
  ease: "easeOut",
};

/** Zero-latency instant cut under `data-tone-motion="instant"` (0ms). */
export const TONE_INSTANT_TRANSITION: Transition = {
  duration: 0,
};
