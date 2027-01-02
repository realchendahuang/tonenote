/** Framework-agnostic transition spec structurally compatible with `motion/react`, `motion-v`, and WAAPI. */
export interface ToneTransition {
  type?: "spring" | "tween" | "inertia" | "keyframes" | false;
  duration?: number;
  ease?: readonly [number, number, number, number] | "linear" | "easeIn" | "easeOut" | "easeInOut";
  stiffness?: number;
  damping?: number;
  mass?: number;
  delay?: number;
  [property: string]: unknown;
}

export const TONE_EASE_OUT = [0.23, 1, 0.32, 1] as const;
/** Accelerating exit curve for dialogs, popovers, collapses & page exits (matches `--tone-ease-exit`). */
export const TONE_EASE_EXIT = [0.4, 0, 1, 1] as const;
/** Crisp spatial exit curve for sliding drawers, sheets & dismissed toasts (matches `--tone-ease-exit-spatial`). */
export const TONE_EASE_EXIT_SPATIAL = [0.55, 0, 1, 0.45] as const;
export const TONE_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

/** Unified motion durations (seconds) — 1:1 parity with CSS `--tone-dur-*` ladder (schema/motion.ts). */
export const TONE_DURATIONS = {
  instant: 0.075,
  micro: 0.11,
  control: 0.16,
  surface: 0.22,
  panel: 0.22,
  sheet: 0.3,
  spring: 0.26,
  springSnappy: 0.24,
  springTactile: 0.29,
  springFluid: 0.26,
  springGentle: 0.37,
  roll: 0.44,
  pageExit: 0.12,
  pageEnter: 0.18,
} as const;

/** Unified tactile press-scale ladder aligned with DESIGN.md (`0.98` control / `0.95` icon / `0.99` card). */
export const TONE_PRESS = {
  control: 0.98,
  card: 0.99,
  icon: 0.95,
} as const;

/** Bounded choreography stagger constants (total wave capped at <= 160ms). */
export const TONE_STAGGER = {
  tight: 0.025,
  base: 0.04,
  maxTotal: 0.16,
} as const;

/** Computes a bounded stagger delay (seconds) so long lists never accumulate sluggish tails. */
export function toneStaggerDelay(
  index: number,
  step: number = TONE_STAGGER.base,
  maxTotal: number = TONE_STAGGER.maxTotal
): number {
  if (index <= 0 || step <= 0 || maxTotal <= 0) return 0;
  return Math.round(Math.min(index * step, maxTotal) * 10000) / 10000;
}

/** Restrained 280ms horizontal error-shake tween (`TONE_EASE_OUT`, zero elastic wobble). */
export const TONE_ERROR_SHAKE: {
  x: number[];
  transition: ToneTransition;
} = {
  x: [0, -5, 5, -3, 3, -1, 0],
  transition: {
    duration: 0.28,
    ease: TONE_EASE_OUT,
  },
};

/**
 * Snappy spring (k=520, c=38, m=0.9, zeta=0.878, resp=0.261s, settle=240ms) — exact match for CSS `--tone-ease-spring-snappy`.
 * NOTE: Always specify explicit `{ stiffness, damping, mass }`; never use Motion `visualDuration` (1.2x internal period trap).
 */
export const TONE_SPRING_SNAPPY: ToneTransition = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
};

/** Gentle settling spring (k=320, c=34, m=1, zeta=0.950) — exact match for CSS `--tone-ease-spring-soft`. */
export const TONE_SPRING_GENTLE: ToneTransition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 1,
};

/** Micro-tactile detent spring (k=500, c=30, m=0.8, zeta=0.750, 2.8% overshoot) — exact match for CSS `--tone-ease-spring-tactile`. */
export const TONE_SPRING_TACTILE: ToneTransition = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 0.8,
};

/** Damped fluid spring (k=420, c=34, m=0.85, zeta=0.900) — exact match for CSS `--tone-ease-spring`. */
export const TONE_SPRING_FLUID: ToneTransition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

/** Standard enter transition (160ms = `--tone-dur-control`). */
export const TONE_ENTER_TRANSITION: ToneTransition = {
  duration: TONE_DURATIONS.control,
  ease: TONE_EASE_OUT,
};

/** Standard exit transition (110ms = `--tone-dur-micro`; accelerates cleanly via `TONE_EASE_EXIT`). */
export const TONE_EXIT_TRANSITION: ToneTransition = {
  duration: TONE_DURATIONS.micro,
  ease: TONE_EASE_EXIT,
};

/** Standard page enter transition (180ms = `--tone-dur-page-enter`; always <= 250ms). */
export const TONE_PAGE_ENTER_TRANSITION: ToneTransition = {
  duration: TONE_DURATIONS.pageEnter,
  ease: TONE_EASE_OUT,
};

/** Standard page exit transition (120ms = `--tone-dur-page-exit`; accelerates cleanly via `TONE_EASE_EXIT`). */
export const TONE_PAGE_EXIT_TRANSITION: ToneTransition = {
  duration: TONE_DURATIONS.pageExit,
  ease: TONE_EASE_EXIT,
};

/** Architectural spatial travel distance (px) for hierarchical drill-in/back transitions. */
export const TONE_PAGE_TRAVEL = 14;

/** Calm opacity fallback under `prefers-reduced-motion: reduce` (120ms). */
export const TONE_REDUCED_TRANSITION: ToneTransition = {
  duration: 0.12,
  ease: "easeOut",
};

/** Zero-latency instant cut under `data-tone-motion="instant"` (0ms). */
export const TONE_INSTANT_TRANSITION: ToneTransition = {
  duration: 0,
};

/** Three-state motion mode separating calm OS reduced-motion (120ms opacity) from true 0ms instant mode. */
export type ToneMotionMode = "normal" | "reduced" | "instant";

/**
 * Resolves a Motion transition cleanly across Tone UI's three motion tiers:
 * - `"normal"` -> returns `normal`
 * - `"reduced"` (`prefers-reduced-motion: reduce`) -> returns `reducedOverride ?? TONE_REDUCED_TRANSITION` (120ms opacity)
 * - `"instant"` (`data-tone-motion="instant"`) -> returns `TONE_INSTANT_TRANSITION` (true 0ms)
 */
export function resolveToneTransition<T extends object = ToneTransition>(
  normal: T,
  mode: ToneMotionMode,
  reducedOverride?: T
): T {
  if (mode === "instant") return TONE_INSTANT_TRANSITION as unknown as T;
  if (mode === "reduced") return (reducedOverride ?? TONE_REDUCED_TRANSITION) as unknown as T;
  return normal;
}

/* ==========================================================================
 * Shared overlay / pop / stagger helpers (1:1 with CSS `.tone-popup-motion`, `.tone-dialog-motion`,
 * `.tone-pop-in`, `.tone-rise-in`; all <= 250ms, compositor-only opacity + transform).
 * ========================================================================== */

/** Origin-aware overlay travel distance (px) — matches `.tone-popup-motion` 4px. */
export const TONE_OVERLAY_TRAVEL = 4;
/** Overlay enter/exit scale floor (>= 0.95 per TONE-MOT-001) — matches `.tone-popup-motion` 0.97 -> 1. */
export const TONE_OVERLAY_SCALE = 0.97;
/** Dialog rise distance (px) — matches `.tone-dialog-motion` 6px. */
export const TONE_DIALOG_TRAVEL = 6;

export type ToneOverlaySide = "top" | "bottom" | "left" | "right";

export interface ToneOverlayMotionState {
  opacity: number;
  x?: number;
  y?: number;
  scale?: number;
}

/**
 * Offset (px) an overlay starts from / exits toward: a popup placed on `side` of its anchor
 * travels `travel` px toward the anchor (`bottom` popups rise from above, `top` popups sink from below).
 */
export function toneOverlayOffset(
  side: ToneOverlaySide = "bottom",
  travel: number = TONE_OVERLAY_TRAVEL
): { x: number; y: number } {
  switch (side) {
    case "top":
      return { x: 0, y: travel };
    case "left":
      return { x: travel, y: 0 };
    case "right":
      return { x: -travel, y: 0 };
    default:
      return { x: 0, y: -travel };
  }
}

/**
 * `initial` / `animate` / `exit` states for `motion/react` overlays, mode-aware:
 * - `"normal"`  -> opacity + origin-aware 4px travel + 0.97 -> 1 (pair with `TONE_SPRING_SNAPPY` enter / `TONE_EXIT_TRANSITION` exit)
 * - `"reduced"` -> opacity only (pair with `TONE_REDUCED_TRANSITION`)
 * - `"instant"` -> opacity only (pair with `TONE_INSTANT_TRANSITION`)
 */
export function toneOverlayMotion(
  side: ToneOverlaySide = "bottom",
  mode: ToneMotionMode = "normal",
  travel: number = TONE_OVERLAY_TRAVEL
): {
  initial: ToneOverlayMotionState;
  animate: ToneOverlayMotionState;
  exit: ToneOverlayMotionState;
} {
  if (mode !== "normal") {
    return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  }
  const { x, y } = toneOverlayOffset(side, travel);
  const hidden: ToneOverlayMotionState = { opacity: 0, x, y, scale: TONE_OVERLAY_SCALE };
  return { initial: hidden, animate: { opacity: 1, x: 0, y: 0, scale: 1 }, exit: hidden };
}

/** Small-element pop (tags, clear buttons, digits, badges): opacity + 0.92 -> 1 (pair with `TONE_SPRING_SNAPPY`). */
export function toneMarkMotion(mode: ToneMotionMode = "normal"): {
  initial: ToneOverlayMotionState;
  animate: ToneOverlayMotionState;
  exit: ToneOverlayMotionState;
} {
  if (mode !== "normal") {
    return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  }
  return {
    initial: { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.92 },
  };
}

/** Inline style publishing the stagger index consumed by `.tone-rise-in` (step 30ms, total capped at 160ms in CSS). */
export function toneStaggerStyle(index: number): Record<string, string | number> {
  return { "--tone-i": Math.max(0, Math.floor(index)) };
}
