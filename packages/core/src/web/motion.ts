/**
 * Framework-agnostic motion specification compatible with CSS WAAPI, Motion (`motion/react` / `motion-v`),
 * Vue `<Transition>`, Svelte transitions, and native bridges. Zero framework imports.
 */
export interface ToneTransitionSpec {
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
  transition: ToneTransitionSpec;
} = {
  x: [0, -5, 5, -3, 3, -1, 0],
  transition: {
    duration: 0.28,
    ease: TONE_EASE_OUT,
  },
};

export const TONE_SPRING_SNAPPY: ToneTransitionSpec = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
};

export const TONE_SPRING_GENTLE: ToneTransitionSpec = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 1,
};

export const TONE_SPRING_TACTILE: ToneTransitionSpec = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 0.8,
};

export const TONE_SPRING_FLUID: ToneTransitionSpec = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const TONE_ENTER_TRANSITION: ToneTransitionSpec = {
  duration: TONE_DURATIONS.control,
  ease: TONE_EASE_OUT,
};

export const TONE_EXIT_TRANSITION: ToneTransitionSpec = {
  duration: TONE_DURATIONS.micro,
  ease: TONE_EASE_EXIT,
};

export const TONE_PAGE_ENTER_TRANSITION: ToneTransitionSpec = {
  duration: TONE_DURATIONS.pageEnter,
  ease: TONE_EASE_OUT,
};

export const TONE_PAGE_EXIT_TRANSITION: ToneTransitionSpec = {
  duration: TONE_DURATIONS.pageExit,
  ease: TONE_EASE_EXIT,
};

export const TONE_PAGE_TRAVEL = 14;

export const TONE_REDUCED_TRANSITION: ToneTransitionSpec = {
  duration: 0.12,
  ease: "easeOut",
};

export const TONE_INSTANT_TRANSITION: ToneTransitionSpec = {
  duration: 0,
};

/** Three-state motion mode separating calm OS reduced-motion (120ms opacity) from true 0ms instant mode. */
export type ToneMotionMode = "normal" | "reduced" | "instant";

/** Reads the active motion tier from DOM (`data-tone-motion="instant"`) and OS media query. */
export function resolveToneMotionMode(root?: HTMLElement | null): ToneMotionMode {
  const el = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (el?.getAttribute("data-tone-motion") === "instant") {
    return "instant";
  }
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return "reduced";
  }
  return "normal";
}

/** Subscribes to live motion tier changes (`data-tone-motion` attribute + `prefers-reduced-motion`). */
export function subscribeToneMotionMode(
  listener: (mode: ToneMotionMode) => void,
  root?: HTMLElement | null
): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  const el = root ?? document.documentElement;
  let current = resolveToneMotionMode(el);
  listener(current);

  const notify = () => {
    const next = resolveToneMotionMode(el);
    if (next !== current) {
      current = next;
      listener(next);
    }
  };

  const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  mq?.addEventListener?.("change", notify);

  const observer = typeof MutationObserver !== "undefined" ? new MutationObserver(notify) : null;
  observer?.observe(el, { attributes: true, attributeFilter: ["data-tone-motion"] });

  return () => {
    mq?.removeEventListener?.("change", notify);
    observer?.disconnect();
  };
}

/**
 * Resolves a transition cleanly across Tone UI's three motion tiers:
 * - `"normal"` -> returns `normal`
 * - `"reduced"` -> returns `reducedOverride ?? TONE_REDUCED_TRANSITION` (120ms opacity)
 * - `"instant"` -> returns `TONE_INSTANT_TRANSITION` (true 0ms)
 */
export function resolveToneTransition<T extends object = ToneTransitionSpec>(
  normal: T,
  mode: ToneMotionMode,
  reducedOverride?: T
): T {
  if (mode === "instant") return TONE_INSTANT_TRANSITION as unknown as T;
  if (mode === "reduced") return (reducedOverride ?? TONE_REDUCED_TRANSITION) as unknown as T;
  return normal;
}

/**
 * Framework-free sliding active-indicator tracker (replaces heavy JS `layoutId` for tabs & segmented rails).
 * Publishes `--tone-indicator-x`, `--tone-indicator-y`, `--tone-indicator-w`, and `--tone-indicator-h`
 * onto `container` whenever the active child changes or resizes.
 */
export function createToneIndicatorTracker(
  container: HTMLElement,
  activeSelector = '[data-state="active"], [aria-selected="true"], [aria-checked="true"]'
): { sync: () => void; destroy: () => void } {
  let primed = false;
  let rafId: number | null = null;
  const sync = () => {
    const active = container.querySelector<HTMLElement>(activeSelector);
    if (!active) {
      container.style.setProperty("--tone-indicator-opacity", "0");
      return;
    }
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    const left =
      Math.round((aRect.left - cRect.left - container.clientLeft + container.scrollLeft) * 100) /
      100;
    const top =
      Math.round((aRect.top - cRect.top - container.clientTop + container.scrollTop) * 100) / 100;
    const width = aRect.width > 0 ? Math.round(aRect.width * 100) / 100 : active.offsetWidth;
    const height = aRect.height > 0 ? Math.round(aRect.height * 100) / 100 : active.offsetHeight;
    container.style.setProperty("--tone-indicator-x", `${left}px`);
    container.style.setProperty("--tone-indicator-y", `${top}px`);
    container.style.setProperty("--tone-indicator-w", `${width}px`);
    container.style.setProperty("--tone-indicator-h", `${height}px`);
    container.style.setProperty("--tone-indicator-opacity", "1");
    container.setAttribute("data-tone-indicator", "ready");
    if (!primed) {
      primed = true;
      if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          container.setAttribute("data-tone-indicator-animated", "true");
        });
      } else {
        container.setAttribute("data-tone-indicator-animated", "true");
      }
    }
  };

  sync();

  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => sync()) : null;
  ro?.observe(container);

  const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => sync()) : null;
  mo?.observe(container, {
    subtree: true,
    attributes: true,
    attributeFilter: ["data-state", "aria-selected", "aria-checked"],
  });

  return {
    sync,
    destroy: () => {
      if (rafId !== null && typeof window !== "undefined") {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ro?.disconnect();
      mo?.disconnect();
      container.removeAttribute("data-tone-indicator");
      container.removeAttribute("data-tone-indicator-animated");
    },
  };
}
