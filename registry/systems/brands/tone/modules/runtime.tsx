"use client";

import * as React from "react";
import { resolveToneTransition, type ToneMotionMode, type ToneTransition } from "./motion-tokens";

const TONE_LOCALE_CONTEXT_KEY = Symbol.for("tone-ui.locale-context");
export const ToneLocaleContext: React.Context<"zh" | "en"> =
  ((globalThis as Record<PropertyKey, unknown>)[TONE_LOCALE_CONTEXT_KEY] as
    | React.Context<"zh" | "en">
    | undefined) ??
  (((globalThis as Record<PropertyKey, unknown>)[TONE_LOCALE_CONTEXT_KEY] = React.createContext<
    "zh" | "en"
  >("zh")) as React.Context<"zh" | "en">);

/**
 * Reads the active Tone UI locale from `ToneLocaleProvider` (defaults to `"zh"`),
 * with optional explicit prop override.
 */
export function useToneLocale(override?: "zh" | "en"): "zh" | "en" {
  const ctx = React.useContext(ToneLocaleContext);
  return override ?? ctx;
}

/**
 * SSR-safe isomorphic layout effect (eliminates Next.js useLayoutEffect warnings).
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Canonical Tone UI responsive breakpoints (px), synced 1:1 with `tokens.css` (`--tone-bp-*`)
 * and Tailwind CSS `@theme` breakpoints.
 */
export const TONE_BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type ToneBreakpointKey = keyof typeof TONE_BREAKPOINTS;

const getServerMediaQuerySnapshot = () => false;

/**
 * SSR-safe, hydration-safe CSS media query observer powered by `useSyncExternalStore`.
 * Returns `false` during SSR/hydration and reads `window.matchMedia(query).matches` synchronously
 * on client render, preventing desktop-to-mobile first-paint flicker on mobile devices.
 */
export function useToneMediaQuery(query: string): boolean {
  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return () => {};
      }
      const mq = window.matchMedia(query);
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onStoreChange);
        return () => mq.removeEventListener("change", onStoreChange);
      }
      mq.addListener(onStoreChange);
      return () => mq.removeListener(onStoreChange);
    },
    [query]
  );

  const getSnapshot = React.useCallback(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia(query).matches;
  }, [query]);

  return React.useSyncExternalStore(subscribe, getSnapshot, getServerMediaQuerySnapshot);
}

/**
 * Viewport mobile breakpoint hook. Defaults to `< 768px` (`TONE_BREAKPOINTS.md`).
 */
export function useToneIsMobile(breakpointPx: number = TONE_BREAKPOINTS.md): boolean {
  const maxWidth = Math.max(0, Math.floor(breakpointPx) - 1);
  return useToneMediaQuery(`(max-width: ${maxWidth}px)`);
}

/**
 * Container-aware responsive width observer. Tracks an element's own inline size via `ResizeObserver`
 * so complex widgets (DataTable, DataGrid, cards) can collapse to compact/card layouts when nested
 * inside narrow sidebars or drawers on wide desktop viewports.
 * Returns `false` when unmeasured (`width === 0`, e.g. SSR or jsdom).
 */
export function useToneContainerBelow(
  thresholdPx = 560,
  enabled = true
): {
  containerRef: (node: HTMLElement | null) => void;
  isCompact: boolean;
} {
  const [el, setEl] = React.useState<HTMLElement | null>(null);
  const [isCompact, setIsCompact] = React.useState(false);

  const containerRef = React.useCallback((node: HTMLElement | null) => {
    setEl(node);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!enabled || !el) {
      setIsCompact(false);
      return;
    }
    const update = (w: number) => {
      if (w <= 0) return;
      const next = w < thresholdPx;
      setIsCompact((prev) => (prev === next ? prev : next));
    };
    update(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const inlineSize = entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
      update(inlineSize);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [el, enabled, thresholdPx]);

  return { containerRef, isCompact };
}

export type ToneHapticKind =
  | "selection"
  | "impact-light"
  | "impact-medium"
  | "success"
  | "warning"
  | "error";

const TONE_HAPTIC_PATTERNS: Record<ToneHapticKind, number | number[]> = {
  selection: 6,
  "impact-light": 10,
  "impact-medium": 18,
  success: [10, 40, 14],
  warning: [16, 45, 16],
  error: [22, 40, 22, 40, 28],
};

/**
 * Synchronously checks whether `<html data-tone-motion="instant">` is active.
 */
export function isToneInstantMotion(): boolean {
  return (
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-tone-motion") === "instant"
  );
}

/**
 * Synchronously checks whether reduced or instant motion is active (`prefers-reduced-motion: reduce`
 * or `<html data-tone-motion="instant">`).
 */
export function isToneMotionReduced(): boolean {
  if (isToneInstantMotion()) return true;
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Tactile haptic feedback helper for touch devices.
 * SSR-safe, respects `prefers-reduced-motion: reduce` & `data-tone-motion="instant"`,
 * and silently no-ops when unsupported.
 */
export function triggerToneHaptic(kind: ToneHapticKind = "selection"): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  if (typeof navigator.vibrate !== "function") return;
  try {
    if (isToneMotionReduced()) return;
    navigator.vibrate(TONE_HAPTIC_PATTERNS[kind] ?? TONE_HAPTIC_PATTERNS.selection);
  } catch {
    // Ignore browser autoplay/permission restrictions on vibration API
  }
}

/* Shared singleton observer for `<html data-tone-motion="instant">` */
let toneInstantMotionObserver: MutationObserver | null = null;
const toneInstantMotionListeners = new Set<(instant: boolean) => void>();

function subscribeToneInstantMotion(listener: (instant: boolean) => void): () => void {
  if (typeof document === "undefined") return () => {};
  toneInstantMotionListeners.add(listener);
  if (!toneInstantMotionObserver && typeof MutationObserver !== "undefined") {
    toneInstantMotionObserver = new MutationObserver(() => {
      const next = isToneInstantMotion();
      toneInstantMotionListeners.forEach((fn) => fn(next));
    });
    toneInstantMotionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-tone-motion"],
    });
  }
  return () => {
    toneInstantMotionListeners.delete(listener);
    if (toneInstantMotionListeners.size === 0 && toneInstantMotionObserver) {
      toneInstantMotionObserver.disconnect();
      toneInstantMotionObserver = null;
    }
  };
}

/**
 * SSR-safe observer for `<html data-tone-motion="instant">`.
 */
export function useToneInstantMotion(): boolean {
  const [instant, setInstant] = React.useState(false);

  React.useEffect(() => {
    setInstant(isToneInstantMotion());
    return subscribeToneInstantMotion(setInstant);
  }, []);

  return instant;
}

/**
 * Three-state SSR-safe motion mode observer:
 * - `"instant"` when `<html data-tone-motion="instant">` is active (true 0ms)
 * - `"reduced"` when OS `prefers-reduced-motion: reduce` is active (calm 120ms opacity)
 * - `"normal"` otherwise
 */
export function useToneMotionMode(): ToneMotionMode {
  const [prefersReduced, setPrefersReduced] = React.useState(false);
  const instant = useToneInstantMotion();

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mq.matches);
    update();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  if (instant) return "instant";
  if (prefersReduced) return "reduced";
  return "normal";
}

/**
 * Resolves a motion transition across `"normal"` / `"reduced"` (120ms) / `"instant"` (0ms).
 * Structurally compatible with `motion/react` `Transition` without importing `motion/react`.
 */
export function useToneMotionTransition<T extends object = ToneTransition>(
  normal: T,
  reducedOverride?: T
): T {
  const mode = useToneMotionMode();
  return resolveToneTransition(normal, mode, reducedOverride);
}

/**
 * SSR-safe reduced-motion observer: honors BOTH OS `prefers-reduced-motion: reduce`
 * (including Safari <14 `addListener` fallback) AND `<html data-tone-motion="instant">`.
 */
export function useReducedMotion(): boolean {
  return useToneMotionMode() !== "normal";
}

export function mergeRefs<T>(
  ...refs: ReadonlyArray<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

/**
 * Checks whether a keyboard event is part of an active IME composition session (CJK input safety).
 */
export function isImeComposing(e: React.KeyboardEvent<unknown> | KeyboardEvent): boolean {
  const native = "nativeEvent" in e ? e.nativeEvent : e;
  return native.isComposing || e.keyCode === 229;
}

export type ToneGlassTier = "substrate" | "vessel" | "lens" | "floating";
export type ToneGlassSurfaceLevel = ToneGlassTier | "none";

const TONE_GLASS_SURFACE_CTX_KEY = Symbol.for("tone-ui.glass-surface-context");
/**
 * Tracks whether the current subtree sits inside an elevated translucent overlay
 * (`ToneDialog`, `ToneSheet`, `TonePopover`, `ToneGlass` floating) so child controls
 * adapt their surface contrast cleanly.
 */
export const ToneGlassSurfaceContext: React.Context<boolean> =
  ((globalThis as Record<PropertyKey, unknown>)[TONE_GLASS_SURFACE_CTX_KEY] as
    | React.Context<boolean>
    | undefined) ??
  (((globalThis as Record<PropertyKey, unknown>)[TONE_GLASS_SURFACE_CTX_KEY] =
    React.createContext<boolean>(false)) as React.Context<boolean>);

const TONE_GLASS_TIER_CTX_KEY = Symbol.for("tone-ui.glass-tier-context");
export const ToneGlassTierContext: React.Context<ToneGlassSurfaceLevel> =
  ((globalThis as Record<PropertyKey, unknown>)[TONE_GLASS_TIER_CTX_KEY] as
    | React.Context<ToneGlassSurfaceLevel>
    | undefined) ??
  (((globalThis as Record<PropertyKey, unknown>)[TONE_GLASS_TIER_CTX_KEY] =
    React.createContext<ToneGlassSurfaceLevel>("none")) as React.Context<ToneGlassSurfaceLevel>);

export interface ToneGlassContextState {
  tier: ToneGlassSurfaceLevel;
  insideGlass: boolean;
  isInsideContainer: boolean;
  isInsideFloating: boolean;
  isInsideLens: boolean;
}

export function useToneGlassContext(): ToneGlassContextState {
  const legacyFloating = React.useContext(ToneGlassSurfaceContext);
  const tier = React.useContext(ToneGlassTierContext);
  const resolvedTier: ToneGlassSurfaceLevel =
    tier !== "none" ? tier : legacyFloating ? "floating" : "none";
  return {
    tier: resolvedTier,
    insideGlass: resolvedTier !== "none",
    isInsideContainer: resolvedTier === "substrate" || resolvedTier === "vessel",
    isInsideFloating: resolvedTier === "floating",
    isInsideLens: resolvedTier === "lens",
  };
}

export interface ToneGlassSwapProps {
  children: React.ReactNode;
  swapKey: string | number;
  className?: string;
}

export function ToneGlassSwap({ children, swapKey, className = "" }: ToneGlassSwapProps) {
  return (
    <span
      key={swapKey}
      className={
        className
          ? `tone-glass-swap inline-flex animate-[tone-swap-in_var(--tone-dur-page-enter)_var(--tone-ease-out)_both] items-center justify-center ${className}`
          : "tone-glass-swap inline-flex animate-[tone-swap-in_var(--tone-dur-page-enter)_var(--tone-ease-out)_both] items-center justify-center"
      }
    >
      {children}
    </span>
  );
}
