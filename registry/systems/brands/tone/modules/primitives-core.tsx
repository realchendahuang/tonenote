"use client";

import { FileIcon } from "@react-symbols/icons/utils";
import { AlertCircle, ArrowDown, ArrowUp, ArrowUpDown, Check, ChevronDown, ChevronRight, FileCode2, Loader2, Paperclip, Search, ShieldAlert, ShieldCheck, SlidersHorizontal, Square, Terminal, Volume2, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig, type Transition } from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { ToneEmptyState } from "./empty-state";
import { isToneSoundEnabled, setToneSoundEnabled, type ToneLocale, type ToneSoundKind, type ToneSoundOptions, triggerToneSound } from "./format";
import { ToneGlassSurfaceContext, useToneGlassContext } from "./glass";
import { TONE_ICON_STROKE, ToneIconCheck, ToneIconSend } from "./icons";
import { TONE_EASE_DRAWER, TONE_EASE_OUT, TONE_REDUCED_TRANSITION, TONE_SPRING_GENTLE, TONE_SPRING_SNAPPY, TONE_SPRING_TACTILE } from "./motion-tokens";
import { isImeComposing, TonePortal, useDialogA11y, useIsomorphicLayoutEffect, useReducedMotion, useToneInstantMotion, useToneIsMobile, useToneLocale } from "./portal";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneCheckbox } from "./ui/checkbox";
import { ToneCombobox } from "./ui/combobox";
import { ToneCopyButton } from "./ui/copy-button";
import { ToneInput } from "./ui/input";
import { TonePagination } from "./ui/pagination";
import { TonePopover } from "./ui/popover";
import { ToneRollingNumber } from "./ui/rolling-number";
import { ToneSegmentedControl } from "./ui/segmented-control";
import { ToneSkeleton } from "./ui/skeleton";
import { ToneSlider } from "./ui/slider";
import { ToneSwitch } from "./ui/switch";
import { ToneTooltip } from "./ui/tooltip";

export interface ToneSoundContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  toggle: () => void;
  play: (kind?: ToneSoundKind, options?: ToneSoundOptions) => boolean;
}

const ToneSoundContext = React.createContext<ToneSoundContextValue | null>(null);

/**
 * Optional micro-acoustics preferences provider wrapping `./format` Web Audio cues
 * (`isToneSoundEnabled` / `setToneSoundEnabled` / `triggerToneSound`). Default `false` (strict opt-in).
 */
export function ToneSoundProvider({
  defaultEnabled = false,
  enabled: controlledEnabled,
  onEnabledChange,
  children,
}: {
  defaultEnabled?: boolean;
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  children: React.ReactNode;
}) {
  const [uncontrolled, setUncontrolled] = React.useState<boolean>(() =>
    controlledEnabled !== undefined ? controlledEnabled : defaultEnabled
  );
  const enabled = controlledEnabled !== undefined ? controlledEnabled : uncontrolled;

  React.useEffect(() => {
    setToneSoundEnabled(enabled);
  }, [enabled]);

  const setEnabled = React.useCallback(
    (next: boolean) => {
      setToneSoundEnabled(next);
      if (controlledEnabled === undefined) setUncontrolled(next);
      onEnabledChange?.(next);
    },
    [controlledEnabled, onEnabledChange]
  );

  const toggle = React.useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  const play = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => {
      if (!enabled && !options?.force) return false;
      return triggerToneSound(kind, { ...options, force: options?.force ?? enabled });
    },
    [enabled]
  );

  const ctxValue = React.useMemo<ToneSoundContextValue>(
    () => ({ enabled, setEnabled, toggle, play }),
    [enabled, setEnabled, toggle, play]
  );

  return <ToneSoundContext.Provider value={ctxValue}>{children}</ToneSoundContext.Provider>;
}

/**
 * Reads and toggles optional Tone UI micro-acoustics (`ToneSoundProvider` or module-level state).
 */
export function useToneSound(): ToneSoundContextValue {
  const ctx = React.useContext(ToneSoundContext);
  const [fallbackEnabled, setFallbackEnabled] = React.useState<boolean>(() => isToneSoundEnabled());

  const setFallback = React.useCallback((next: boolean) => {
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const toggleFallback = React.useCallback(() => {
    const next = !isToneSoundEnabled();
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const playFallback = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => triggerToneSound(kind, options),
    []
  );

  return React.useMemo(
    () =>
      ctx ?? {
        enabled: fallbackEnabled,
        setEnabled: setFallback,
        toggle: toggleFallback,
        play: playFallback,
      },
    [ctx, fallbackEnabled, setFallback, toggleFallback, playFallback]
  );
}

export interface ToneVisualViewportState {
  keyboardInset: number;
  height: number;
  offsetTop: number;
  isKeyboardOpen: boolean;
}

let toneKeyboardInsetWriterCount = 0;

/**
 * Tracks `window.visualViewport` resize/scroll events to compute mobile soft-keyboard inset
 * and publishes `--tone-keyboard-inset` onto `document.documentElement` (SSR-safe, ref-counted).
 */
export function useToneVisualViewport(options?: {
  enabled?: boolean;
  writeCssVar?: boolean;
}): ToneVisualViewportState {
  const enabled = options?.enabled ?? true;
  const writeCssVar = options?.writeCssVar ?? true;
  const [state, setState] = React.useState<ToneVisualViewportState>({
    keyboardInset: 0,
    height: 0,
    offsetTop: 0,
    isKeyboardOpen: false,
  });

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    if (writeCssVar) toneKeyboardInsetWriterCount += 1;

    const sync = () => {
      const rawInset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      const keyboardInset = rawInset > 40 ? rawInset : 0;
      const height = Math.round(vv.height);
      const offsetTop = Math.round(vv.offsetTop);
      setState((prev) =>
        prev.keyboardInset === keyboardInset &&
        prev.height === height &&
        prev.offsetTop === offsetTop
          ? prev
          : {
              keyboardInset,
              height,
              offsetTop,
              isKeyboardOpen: keyboardInset > 0,
            }
      );
      if (writeCssVar && typeof document !== "undefined") {
        document.documentElement.style.setProperty("--tone-keyboard-inset", `${keyboardInset}px`);
      }
    };

    sync();
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => {
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
      if (writeCssVar) {
        toneKeyboardInsetWriterCount = Math.max(0, toneKeyboardInsetWriterCount - 1);
        if (toneKeyboardInsetWriterCount === 0 && typeof document !== "undefined") {
          document.documentElement.style.setProperty("--tone-keyboard-inset", "0px");
        }
      }
    };
  }, [enabled, writeCssVar]);

  return state;
}

/* ==========================================================================
 * 0.1 Brand Marks, Motion Physics Engine & Silky Presence Primitives
 * ========================================================================== */

export function ToneMotionRoot({ children }: { children: React.ReactNode }) {
  const instant = useToneInstantMotion();
  return <MotionConfig reducedMotion={instant ? "always" : "user"}>{children}</MotionConfig>;
}

const TONE_MARK_SQUIRCLE_PATH =
  "M 18.48 0 C 22.512 0 24.529 0 26.069 0.785 A 7.2 7.2 0 0 1 29.215 3.931 C 30 5.471 30 7.488 30 11.52 L 30 18.48 C 30 22.512 30 24.529 29.215 26.069 A 7.2 7.2 0 0 1 26.069 29.215 C 24.529 30 22.512 30 18.48 30 L 11.52 30 C 7.488 30 5.471 30 3.931 29.215 A 7.2 7.2 0 0 1 0.785 26.069 C 0 24.529 0 22.512 0 18.48 L 0 11.52 C 0 7.488 0 5.471 0.785 3.931 A 7.2 7.2 0 0 1 3.931 0.785 C 5.471 0 7.488 0 11.52 0 Z";

/**
 * Official Tone UI Brand House emblem framed in an Apple G² continuous squircle:
 * two architectural pillars + a single 1% functional accent dot.
 */
export function ToneMark({
  className = "h-7 w-7",
  variant = "surface",
}: {
  className?: string;
  variant?: "surface" | "solid" | "mono";
}) {
  const isSurface = variant === "surface";
  const isMono = variant === "mono";
  const bgFill = isSurface ? "var(--tone-bg-surface)" : "var(--tone-primary)";
  const strokeColor = isSurface ? "var(--tone-border)" : "none";
  const inkFill = isSurface ? "var(--tone-ink)" : "var(--tone-ink-on-primary)";
  const dotFill = isMono ? "var(--tone-ink-on-primary)" : "var(--tone-accent)";

  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d={TONE_MARK_SQUIRCLE_PATH}
        transform="translate(1 1)"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth={isSurface ? 1.5 : 0}
      />
      <rect x="7" y="7.5" width="7" height="17" rx="2.4" fill={inkFill} />
      <rect x="16.5" y="14" width="8.5" height="10.5" rx="2.4" fill={inkFill} opacity="0.24" />
      <circle cx="20.75" cy="10" r="2.8" fill={dotFill} />
    </svg>
  );
}

/**
 * 6px functional status / accent indicator dot.
 */
export function ToneSealDot({
  tone = "accent",
  className = "",
}: {
  tone?: "accent" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}) {
  const bgMap = {
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
    neutral: "var(--tone-ink-muted)",
  }[tone];

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: bgMap }}
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${className}`}
    />
  );
}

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
 * Linear / Vercel style shared layoutId gliding hover background across lists, menus & navs.
 */
export function ToneHoverHighlight({
  items,
  activeId,
  onSelect,
  orientation = "vertical",
  className = "",
}: {
  items: ReadonlyArray<{
    id: string;
    label: React.ReactNode;
    meta?: React.ReactNode;
    icon?: React.ReactNode;
  }>;
  activeId?: string;
  onSelect?: (id: string) => void;
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const groupId = React.useId();
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <LayoutGroup id={groupId}>
      <div
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          orientation === "horizontal" ? "inline-flex items-center gap-0.5" : "flex flex-col gap-0.5",
          className
        )}
      >
        {items.map((item) => {
          const isHovered = hoveredId === item.id;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId((curr) => (curr === item.id ? null : curr))}
              onClick={() => onSelect?.(item.id)}
              className={toneCn(
                "tone-focus relative flex cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] transition-colors",
                isActive
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={reduced ? undefined : `${groupId}-active`}
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                />
              )}
              {isHovered && !isActive && (
                <motion.span
                  layoutId={reduced ? undefined : `${groupId}-hover`}
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                />
              )}
              <span className="relative z-10 flex min-w-0 items-center gap-2">
                {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="relative z-10 shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/**
 * Smooth text morphing when labels/status copy change (Motion Primitives style).
 */
export function ToneTextMorph({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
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

export type ToneStatefulButtonStatus = "idle" | "loading" | "success" | "error";

/**
 * Width-morphing stateful button (idle -> loading -> success stroke draw -> idle).
 */
export function ToneStatefulButton({
  status = "idle",
  idleLabel,
  loadingLabel,
  successLabel,
  errorLabel,
  onClick,
  variant = "primary",
  size = "md",
  locale: localeProp,
  className = "",
}: {
  status?: ToneStatefulButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "secondary";
  size?: "sm" | "md";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const label =
    status === "loading"
      ? (loadingLabel ?? idleLabel)
      : status === "success"
        ? (successLabel ?? (isZh ? "已完成" : "Done"))
        : status === "error"
          ? (errorLabel ?? (isZh ? "重试" : "Retry"))
          : idleLabel;

  const glassCtx = useToneGlassContext();
  const isFloatingSecondary =
    glassCtx.isInsideFloating && (variant === "outline" || variant === "secondary");

  const variantCls = {
    primary:
      status === "error"
        ? "tone-pressable tone-bevel-cta border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-danger-solid-hover)] active:shadow-[var(--tone-bevel-pressed)]"
        : "tone-pressable tone-bevel-cta border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
    outline: isFloatingSecondary
      ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      : "tone-pressable border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]",
    secondary: isFloatingSecondary
      ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      : "tone-pressable border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)] active:shadow-[var(--tone-input-trough)]",
  }[variant];

  const sizeCls =
    size === "sm"
      ? "h-[var(--tone-control-h-sm)] px-3.5 text-[length:var(--tone-text-sm)]"
      : "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)]";

  const iconMotion = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, width: 14 },
        exit: { opacity: 0 },
        transition: TONE_REDUCED_TRANSITION,
      }
    : {
        initial: { opacity: 0, scale: 0.6, width: 0 },
        animate: { opacity: 1, scale: 1, width: 14 },
        exit: { opacity: 0, scale: 0.6, width: 0 },
        transition: { duration: 0.16, ease: TONE_EASE_OUT },
      };

  return (
    <motion.button
      type="button"
      layout={!reduced}
      animate={!reduced && status === "error" ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
      disabled={status === "loading"}
      onClick={onClick}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "tone-focus relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-visible rounded-[var(--tone-radius-md)] border font-medium transition-colors disabled:cursor-wait",
        variantCls,
        sizeCls,
        className
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {status === "loading" && (
          <motion.span
            key="spin"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <Loader2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="tone-spinner" />
          </motion.span>
        )}
        {status === "success" && (
          <motion.span
            key="ok"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <ToneIconCheck size={14} active />
          </motion.span>
        )}
        {status === "error" && (
          <motion.span
            key="err"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </motion.span>
        )}
      </AnimatePresence>
      <ToneTextMorph text={label} />
    </motion.button>
  );
}

/**
 * Shared-element Morphing Card (Motion Primitives MorphingDialog pattern).
 * Uses a scoped `<LayoutGroup>`, renders a layout placeholder while open to avoid dual `layoutId` mounts,
 * and portals its modal layer with unified `useDialogA11y` (focus trap, scroll lock, stack Escape).
 */
export function ToneMorphCard({
  id,
  title,
  meta,
  summary,
  detail,
  badge,
  open: controlledOpen,
  onOpenChange,
  maxWidth = "md",
  locale: localeProp,
  className = "",
}: {
  id: string;
  title: string;
  meta?: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
  badge?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );
  const scope = React.useId();
  const reduced = useReducedMotion();
  const [portalActive, setPortalActive] = React.useState(open);
  if (open && !portalActive) {
    setPortalActive(true);
  }
  const triggerRef = React.useRef<HTMLDivElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const handleClose = React.useCallback(() => setOpen(false), [setOpen]);
  const { zIndex } = useDialogA11y(open, panelRef, handleClose);
  const maxWidthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  }[maxWidth];

  const cardInner = (withLayoutId: boolean) => (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {withLayoutId ? (
            <motion.div
              layoutId={`${scope}-${id}-title`}
              className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]"
            >
              {title}
            </motion.div>
          ) : (
            <div className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
              {title}
            </div>
          )}
          {meta &&
            (withLayoutId ? (
              <motion.div
                layoutId={`${scope}-${id}-meta`}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]"
              >
                {meta}
              </motion.div>
            ) : (
              <div
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]"
              >
                {meta}
              </div>
            ))}
        </div>
        {badge}
      </div>
      <div className="mt-2.5 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
        {summary}
      </div>
    </>
  );

  return (
    <LayoutGroup id={scope}>
      <div ref={triggerRef} className="min-w-0">
        {open ? (
          <div
            aria-hidden="true"
            className={toneCn(
              "tone-card pointer-events-none invisible rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(false)}
          </div>
        ) : (
          <motion.div
            layoutId={reduced ? undefined : `${scope}-${id}-card`}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
            whileTap={reduced ? undefined : { scale: 0.99 }}
            transition={TONE_SPRING_GENTLE}
            className={toneCn(
              "tone-card tone-hover-card tone-focus cursor-pointer rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(!reduced)}
          </motion.div>
        )}
      </div>

      {(open || portalActive) && (
        <TonePortal anchorRef={triggerRef}>
          <AnimatePresence onExitComplete={() => setPortalActive(false)}>
            {open && (
              <motion.div
                key="morph-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT }}
                onClick={handleClose}
                style={{
                  backgroundColor: "var(--tone-scrim)",
                  fontFamily: "var(--tone-font-sans)",
                  zIndex,
                }}
                className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4"
              >
                <motion.div
                  ref={panelRef}
                  tabIndex={-1}
                  data-tone-glass-host=""
                  data-tone-glass-surface="true"
                  layoutId={reduced ? undefined : `${scope}-${id}-card`}
                onClick={(e) => e.stopPropagation()}
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
                className={`tone-glass-floating relative w-full ${maxWidthClass} overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none`}
              >
                <div className="relative z-10 overflow-hidden rounded-[inherit]">
                  <ToneGlassSurfaceContext.Provider value={true}>
                    <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-6 pt-5 pb-4">
                      <div className="min-w-0">
                        <motion.div
                          layoutId={reduced ? undefined : `${scope}-${id}-title`}
                          className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]"
                        >
                          {title}
                        </motion.div>
                        {meta && (
                          <motion.div
                            layoutId={reduced ? undefined : `${scope}-${id}-meta`}
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
                          >
                            {meta}
                          </motion.div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {badge}
                        <button
                          type="button"
                          aria-label={isZh ? "关闭" : "Close"}
                          onClick={handleClose}
                          className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </button>
                      </div>
                    </div>
                    <motion.div
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      transition={
                        reduced ? TONE_REDUCED_TRANSITION : { duration: 0.2, ease: TONE_EASE_OUT, delay: 0.04 }
                      }
                      className="px-6 py-4 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
                    >
                      {detail}
                    </motion.div>
                  </ToneGlassSurfaceContext.Provider>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </TonePortal>
      )}
    </LayoutGroup>
  );
}

/**
 * Floating bottom selection/action dock (Raycast / Linear / Apple Liquid Glass style).
 */
export function ToneFloatingBar({
  open,
  count,
  label,
  onClear,
  children,
  position = "inline",
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  count?: number;
  label?: string;
  onClear?: () => void;
  children?: React.ReactNode;
  position?: "fixed" | "inline";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const barNode = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tone-floating-bar"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
              : {
                  opacity: 0,
                  y: 10,
                  scale: 0.97,
                  transition: { duration: 0.14, ease: TONE_EASE_OUT },
                }
          }
          transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
          className={toneCn(
            position === "fixed"
              ? "fixed bottom-[calc(5rem+var(--tone-safe-bottom))] left-1/2 z-[var(--tone-z-dock)] -translate-x-1/2"
              : "inline-flex",
            className
          )}
        >
          <div
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            className="tone-floating-bar tone-glass-floating relative inline-flex flex-wrap items-center gap-2 overflow-visible rounded-[var(--tone-radius-lg)] border px-3 py-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink)]"
          >
            <ToneGlassSurfaceContext.Provider value={true}>
              {count !== undefined && (
                <span className="inline-flex items-center gap-1.5 pr-1 font-medium text-[var(--tone-ink)]">
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-1.5 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-on-primary)]">
                    <ToneRollingNumber value={count} />
                  </span>
                  {label && <span>{label}</span>}
                </span>
              )}
              {children}
              {onClear && (
                <button
                  type="button"
                  aria-label={isZh ? "清除选择" : "Clear selection"}
                  onClick={onClear}
                  className="tone-pressable tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </ToneGlassSurfaceContext.Provider>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (position === "fixed") {
    return <TonePortal>{barNode}</TonePortal>;
  }
  return barNode;
}

export interface ToneSidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  children?: ReadonlyArray<{ id: string; label: string; badge?: string | number }>;
}

export interface ToneSidebarNavGroup {
  label?: string;
  items: ReadonlyArray<ToneSidebarNavItem>;
}

export function ToneSidebarNav({
  groups,
  activeId,
  onSelect,
  collapsed = false,
  ariaLabel,
  locale: localeProp,
  className = "",
}: {
  groups: ReadonlyArray<ToneSidebarNavGroup>;
  activeId: string;
  onSelect: (id: string) => void;
  collapsed?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [flyoutId, setFlyoutId] = React.useState<string | null>(null);
  const reduced = useReducedMotion();
  const navId = React.useId();

  return (
    <LayoutGroup id={navId}>
      <nav
        aria-label={ariaLabel ?? (isZh ? "侧边栏导航" : "Sidebar navigation")}
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn("space-y-4", className)}
      >
        {groups.map((grp, gIdx) => (
          <div key={grp.label ?? gIdx} className="space-y-1">
            {grp.label && !collapsed && (
              <div className="px-2.5 pb-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                {grp.label}
              </div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = Boolean(expanded[item.id]);
                const isActive =
                  item.id === activeId ||
                  Boolean(item.children?.some((child) => child.id === activeId));
                const isHovered = hoveredId === item.id;

                const buttonEl = (
                  <button
                    type="button"
                    aria-label={collapsed ? item.label : undefined}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onClick={() => {
                      if (hasChildren && !collapsed) {
                        setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      } else if (!hasChildren || !collapsed) {
                        onSelect(item.id);
                      }
                    }}
                    className={toneCn(
                      "tone-focus relative flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] text-[length:var(--tone-text-caption)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      collapsed
                        ? "h-[calc(var(--tone-control-h)-4px)] justify-center px-0"
                        : "justify-between gap-2 px-2.5 py-[calc(var(--tone-row-py)*0.65)]",
                      isActive
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`${navId}-active`}
                        transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                      />
                    )}
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId={`${navId}-hover`}
                        transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                      />
                    )}
                    <span className="relative z-10 flex min-w-0 items-center gap-2">
                      {item.icon && (
                        <span
                          className={`shrink-0 ${isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"}`}
                        >
                          {item.icon}
                        </span>
                      )}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!collapsed && (
                      <span className="relative z-10 flex shrink-0 items-center gap-1.5">
                        {item.badge !== undefined && (
                          <span className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                            {item.badge}
                          </span>
                        )}
                        {hasChildren && (
                          <motion.span
                            animate={{ rotate: isOpen ? 90 : 0 }}
                            transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                            className="inline-flex text-[var(--tone-ink-faint)]"
                          >
                            <ChevronRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </motion.span>
                        )}
                      </span>
                    )}
                  </button>
                );

                return (
                  <div key={item.id}>
                    {collapsed ? (
                      hasChildren ? (
                        <TonePopover
                          open={flyoutId === item.id}
                          onOpenChange={(nextOpen) => setFlyoutId(nextOpen ? item.id : null)}
                          side="right"
                          align="start"
                          sideOffset={10}
                          className="w-48 p-1.5"
                          trigger={buttonEl}
                        >
                          <div className="space-y-0.5">
                            <div className="px-2 py-1 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-faint)]">
                              {item.label}
                            </div>
                            {item.children!.map((sub) => {
                              const subActive = sub.id === activeId;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => {
                                    onSelect(sub.id);
                                    setFlyoutId(null);
                                  }}
                                  className={toneCn(
                                    "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors",
                                    subActive
                                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                  )}
                                >
                                  <span className="truncate">{sub.label}</span>
                                  {sub.badge !== undefined && (
                                    <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                                      {sub.badge}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </TonePopover>
                      ) : (
                        <ToneTooltip content={item.label} side="right">
                          {buttonEl}
                        </ToneTooltip>
                      )
                    ) : (
                      buttonEl
                    )}

                    <AnimatePresence initial={false}>
                      {hasChildren && !collapsed && isOpen && (
                        <motion.div
                          key={`${item.id}-children`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.15, ease: TONE_EASE_OUT },
                          }}
                          transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_DRAWER }}
                          className="overflow-hidden"
                        >
                          <div className="mt-0.5 ml-4 space-y-0.5 border-l border-[var(--tone-border)] pl-2.5">
                            {item.children!.map((sub) => {
                              const subActive = sub.id === activeId;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => onSelect(sub.id)}
                                  className={toneCn(
                                    "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-[calc(var(--tone-row-py)*0.45)] text-left text-[length:var(--tone-text-sm)] transition-colors",
                                    subActive
                                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                  )}
                                >
                                  <span className="truncate">{sub.label}</span>
                                  {sub.badge !== undefined && (
                                    <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                                      {sub.badge}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </LayoutGroup>
  );
}

export type ToneDensity = "compact" | "default" | "spacious";
export type ToneDensityValue = ToneDensity | "comfortable";

export function ToneDensityToggle<T extends ToneDensityValue = ToneDensity>({
  density,
  onChange,
  showSpacious,
  locale: localeProp,
  className = "",
}: {
  density: T;
  onChange: (d: T) => void;
  showSpacious?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isLegacyComfortable = density === "comfortable";
  const includeSpacious = showSpacious ?? !isLegacyComfortable;
  const normalizedValue = isLegacyComfortable ? "default" : density;

  const options = includeSpacious
    ? [
        { value: "compact", label: isZh ? "紧凑" : "Compact" },
        { value: "default", label: isZh ? "标准" : "Default" },
        { value: "spacious", label: isZh ? "舒展" : "Spacious" },
      ]
    : [
        { value: "default", label: isZh ? "标准" : "Default" },
        { value: "compact", label: isZh ? "紧凑" : "Compact" },
      ];

  return (
    <ToneSegmentedControl
      ariaLabel={isZh ? "界面密度" : "Interface density"}
      size="sm"
      value={normalizedValue}
      onChange={(v) => {
        const next = isLegacyComfortable && v === "default" ? "comfortable" : v;
        onChange(next as T);
      }}
      className={className}
      options={options}
    />
  );
}

export type ToneFontSizeStep = 13 | 14 | 15 | 16;

export function ToneFontSizeControl({
  size,
  onChange,
  locale: localeProp,
  className = "",
}: {
  size: ToneFontSizeStep;
  onChange: (size: ToneFontSizeStep) => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  return (
    <ToneSegmentedControl
      ariaLabel={isZh ? "界面字号" : "UI font size"}
      size="sm"
      value={String(size)}
      onChange={(v) => onChange(Number(v) as ToneFontSizeStep)}
      className={className}
      options={([13, 14, 15, 16] as const).map((n) => ({
        value: String(n),
        label: <span className="tone-tabular">{n}px</span>,
      }))}
    />
  );
}

export interface ToneDataTableColumn<T> {
  id: string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  hideBelowMd?: boolean;
  sortValue?: (row: T) => string | number;
  cell: (row: T) => React.ReactNode;
}

export interface ToneDataTableFacet<T> {
  id: string;
  label: string;
  getValue: (row: T) => string;
  options: ReadonlyArray<{ value: string; label: string }>;
}

export interface ToneDataTableSort {
  id: string;
  dir: "asc" | "desc";
}

export interface ToneDataTableProps<T> {
  data: ReadonlyArray<T>;
  columns: ReadonlyArray<ToneDataTableColumn<T>>;
  getRowId: (row: T) => string;
  searchKeys?: ReadonlyArray<keyof T>;
  searchPlaceholder?: string;
  facets?: ReadonlyArray<ToneDataTableFacet<T>>;
  selectable?: boolean;
  pageSize?: number;
  onRowClick?: (row: T) => void;
  bulkActions?: (selectedIds: string[], clear: () => void) => React.ReactNode;
  emptyTitle?: string;
  locale?: ToneLocale;
  mobileView?: "cards" | "scroll";
  forceMobileView?: boolean;
  manual?: boolean;
  totalCount?: number;
  page?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  sort?: ToneDataTableSort | null;
  onSortChange?: (next: ToneDataTableSort | null) => void;
  searchValue?: string;
  onSearchChange?: (q: string) => void;
  facetValues?: Record<string, string[]>;
  onFacetValuesChange?: (next: Record<string, string[]>) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  loading?: boolean;
  enableColumnVisibility?: boolean;
  className?: string;
}

export function ToneDataTable<T>({
  data,
  columns,
  getRowId,
  searchKeys,
  searchPlaceholder,
  facets = [],
  selectable = false,
  pageSize: initialPageSize = 5,
  onRowClick,
  bulkActions,
  emptyTitle,
  locale: localeProp,
  mobileView = "cards",
  forceMobileView = false,
  manual = false,
  totalCount,
  page: controlledPage,
  onPageChange,
  onPageSizeChange,
  sort: controlledSort,
  onSortChange,
  searchValue: controlledSearchValue,
  onSearchChange,
  facetValues: controlledFacetValues,
  onFacetValuesChange,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  loading = false,
  enableColumnVisibility = false,
  className = "",
}: ToneDataTableProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isMobile = useToneIsMobile();
  const renderCards = Boolean((forceMobileView || isMobile) && mobileView === "cards");

  const [internalQuery, setInternalQuery] = React.useState("");
  const [internalFacetValues, setInternalFacetValues] = React.useState<Record<string, string[]>>({});
  const [internalSort, setInternalSort] = React.useState<ToneDataTableSort | null>(null);
  const [internalSelectedIds, setInternalSelectedIds] = React.useState<string[]>([]);
  const [internalPage, setInternalPage] = React.useState(1);
  const [internalPageSize, setInternalPageSize] = React.useState(initialPageSize);
  const [hiddenColIds, setHiddenColIds] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setInternalPageSize(initialPageSize);
  }, [initialPageSize]);

  const isSearchControlled = controlledSearchValue !== undefined;
  const query = isSearchControlled ? controlledSearchValue : internalQuery;

  const isFacetsControlled = controlledFacetValues !== undefined;
  const facetValues = isFacetsControlled ? controlledFacetValues : internalFacetValues;
  const updateFacetValues = React.useCallback(
    (next: Record<string, string[]>) => {
      if (!isFacetsControlled) setInternalFacetValues(next);
      onFacetValuesChange?.(next);
    },
    [isFacetsControlled, onFacetValuesChange]
  );

  const isSortControlled = controlledSort !== undefined;
  const sort = isSortControlled ? controlledSort : internalSort;

  const isPageControlled = controlledPage !== undefined;
  const page = isPageControlled ? controlledPage : internalPage;
  const activePageSize = onPageSizeChange ? initialPageSize : internalPageSize;

  const isSelectionControlled = controlledSelectedIds !== undefined;
  const rawSelectedIds = isSelectionControlled ? controlledSelectedIds : internalSelectedIds;

  const handlePageChange = React.useCallback(
    (nextPage: number) => {
      if (!isPageControlled) setInternalPage(nextPage);
      onPageChange?.(nextPage);
    },
    [isPageControlled, onPageChange]
  );

  const handlePageSizeChange = React.useCallback(
    (nextSize: number) => {
      if (!onPageSizeChange) setInternalPageSize(nextSize);
      onPageSizeChange?.(nextSize);
      handlePageChange(1);
    },
    [onPageSizeChange, handlePageChange]
  );

  const handleQueryChange = React.useCallback(
    (nextQuery: string) => {
      if (!isSearchControlled) setInternalQuery(nextQuery);
      onSearchChange?.(nextQuery);
      handlePageChange(1);
    },
    [isSearchControlled, onSearchChange, handlePageChange]
  );

  const activeDataIds = React.useMemo(() => new Set(data.map(getRowId)), [data, getRowId]);
  const validSelectedIds = React.useMemo(
    () => (manual ? rawSelectedIds : rawSelectedIds.filter((id) => activeDataIds.has(id))),
    [manual, rawSelectedIds, activeDataIds]
  );

  const updateSelectedIds = React.useCallback(
    (updater: (prev: string[]) => string[]) => {
      const next = updater(validSelectedIds);
      if (!isSelectionControlled) setInternalSelectedIds(next);
      onSelectionChange?.(next);
    },
    [validSelectedIds, isSelectionControlled, onSelectionChange]
  );

  const clearSelection = React.useCallback(() => {
    updateSelectedIds(() => []);
  }, [updateSelectedIds]);

  const facetCounts = React.useMemo(() => {
    const result: Record<string, Record<string, number>> = {};
    for (const facet of facets) {
      const counts: Record<string, number> = {};
      for (const row of data) {
        const val = facet.getValue(row);
        counts[val] = (counts[val] ?? 0) + 1;
      }
      result[facet.id] = counts;
    }
    return result;
  }, [data, facets]);

  const filtered = React.useMemo(() => {
    if (manual) return data;
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      if (q && searchKeys && searchKeys.length > 0) {
        const match = searchKeys.some((k) =>
          String(row[k] ?? "")
            .toLowerCase()
            .includes(q)
        );
        if (!match) return false;
      }
      for (const facet of facets) {
        const activeVals = facetValues[facet.id];
        if (activeVals && activeVals.length > 0) {
          if (!activeVals.includes(facet.getValue(row))) return false;
        }
      }
      return true;
    });
  }, [manual, data, query, searchKeys, facets, facetValues]);

  const sorted = React.useMemo(() => {
    if (manual || !sort) return filtered;
    const col = columns.find((c) => c.id === sort.id);
    if (!col?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const va = col.sortValue!(a);
      const vb = col.sortValue!(b);
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [manual, filtered, sort, columns]);

  const totalItems = totalCount ?? sorted.length;
  const safePageSize = Math.max(1, activePageSize);
  const pageCount = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const pageRows = manual
    ? data
    : sorted.slice((currentPage - 1) * safePageSize, currentPage * safePageSize);

  const hasFilters =
    query.trim().length > 0 || Object.values(facetValues).some((arr) => arr.length > 0);
  const showSearch = Boolean(
    (searchKeys && searchKeys.length > 0) || isSearchControlled || onSearchChange
  );

  const toggleableColumns = React.useMemo(
    () => columns.filter((col) => col.header.trim().length > 0),
    [columns]
  );

  const visibleColumns = React.useMemo(() => {
    const visible = columns.filter((col) => !hiddenColIds[col.id]);
    return visible.length > 0 ? visible : columns.slice(0, 1);
  }, [columns, hiddenColIds]);

  const hiddenCount = React.useMemo(
    () => toggleableColumns.filter((col) => hiddenColIds[col.id]).length,
    [toggleableColumns, hiddenColIds]
  );

  const allOnPageSelected =
    pageRows.length > 0 && pageRows.every((r) => validSelectedIds.includes(getRowId(r)));
  const someOnPageSelected =
    !allOnPageSelected && pageRows.some((r) => validSelectedIds.includes(getRowId(r)));

  const toggleSort = (colId: string) => {
    const next: ToneDataTableSort | null =
      !sort || sort.id !== colId
        ? { id: colId, dir: "asc" }
        : sort.dir === "asc"
          ? { id: colId, dir: "desc" }
          : null;
    if (!isSortControlled) setInternalSort(next);
    onSortChange?.(next);
  };

  const titleCol = visibleColumns[0];
  const restCols = visibleColumns.slice(1);
  const actionCols = restCols.filter(
    (col) => !col.header.trim() || col.id === "actions" || col.id === "action"
  );
  const detailCols = restCols.filter(
    (col) => col.header.trim().length > 0 && col.id !== "actions" && col.id !== "action"
  );

  const skeletonRowCount = Math.max(1, Math.min(safePageSize, 5));
  const pageSizeOptions = React.useMemo(
    () => Array.from(new Set([initialPageSize, safePageSize, 5, 10, 20])).sort((a, b) => a - b),
    [initialPageSize, safePageSize]
  );
  const showPagination = manual
    ? totalItems > safePageSize || pageCount > 1 || currentPage > 1 || Boolean(onPageSizeChange)
    : totalItems > Math.min(initialPageSize, safePageSize) || pageCount > 1;

  return (
    <div className={toneCn("min-w-0 space-y-3", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {showSearch && (
            <ToneInput
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              clearable
              onClear={() => handleQueryChange("")}
              locale={locale}
              leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              placeholder={searchPlaceholder ?? (isZh ? "筛选..." : "Filter...")}
              className="h-[calc(var(--tone-control-h)-4px)]"
              wrapperClassName={renderCards ? "w-full sm:w-56" : "w-44 sm:w-56"}
            />
          )}
          {facets.map((facet) => (
            <ToneCombobox
              key={facet.id}
              multiple
              triggerVariant="dashed"
              label={facet.label}
              locale={locale}
              value={facetValues[facet.id] ?? []}
              onChange={(next) => {
                updateFacetValues({
                  ...facetValues,
                  [facet.id]: Array.isArray(next) ? next : [next],
                });
                handlePageChange(1);
              }}
              options={facet.options.map((opt) => ({
                ...opt,
                count: facetCounts[facet.id]?.[opt.value] ?? 0,
              }))}
            />
          ))}
          {hasFilters && (
            <ToneButton
              variant="ghost"
              size="sm"
              onClick={() => {
                if (!isSearchControlled) setInternalQuery("");
                onSearchChange?.("");
                updateFacetValues({});
                handlePageChange(1);
              }}
            >
              <span>{isZh ? "重置" : "Reset"}</span>
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </ToneButton>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {enableColumnVisibility && toggleableColumns.length > 0 && (
            <TonePopover
              side="bottom"
              align="end"
              className="w-52 p-2"
              trigger={
                <ToneButton
                  variant="outline"
                  size="sm"
                  aria-label={isZh ? "列显示设置" : "Toggle columns"}
                >
                  <SlidersHorizontal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "列" : "Columns"}</span>
                  {hiddenCount > 0 && (
                    <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                      {toggleableColumns.length - hiddenCount}/{toggleableColumns.length}
                    </span>
                  )}
                </ToneButton>
              }
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  <span>{isZh ? "显示列" : "Visible columns"}</span>
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setHiddenColIds({})}
                      className="tone-focus cursor-pointer text-[var(--tone-ink)] hover:underline"
                    >
                      {isZh ? "重置" : "Reset"}
                    </button>
                  )}
                </div>
                <div className="space-y-1">
                  {toggleableColumns.map((col) => {
                    const isVisible = !hiddenColIds[col.id];
                    const isLastVisible =
                      isVisible && visibleColumns.filter((c) => c.header.trim().length > 0).length <= 1;
                    return (
                      <div
                        key={col.id}
                        className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                      >
                        <ToneCheckbox
                          label={col.header}
                          checked={isVisible}
                          disabled={isLastVisible}
                          onCheckedChange={(checked) => {
                            setHiddenColIds((prev) => ({
                              ...prev,
                              [col.id]: !checked,
                            }));
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </TonePopover>
          )}

          <ToneFloatingBar
            open={selectable && validSelectedIds.length > 0}
            count={validSelectedIds.length}
            label={isZh ? "项已选" : "selected"}
            locale={locale}
            onClear={clearSelection}
          >
            {bulkActions?.(validSelectedIds, clearSelection)}
          </ToneFloatingBar>
        </div>
      </div>

      {/* Cards (Mobile Adaptive) vs Table (Desktop / Scroll) */}
      {renderCards ? (
        <div className="space-y-2.5" aria-busy={loading || undefined}>
          {selectable && !loading && pageRows.length > 0 && (
            <div className="flex items-center justify-between px-1">
              <ToneCheckbox
                label={isZh ? "全选本页" : "Select page"}
                checked={
                  allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false
                }
                onCheckedChange={(checked) => {
                  const ids = pageRows.map(getRowId);
                  updateSelectedIds((prev) =>
                    checked
                      ? Array.from(new Set([...prev, ...ids]))
                      : prev.filter((id) => !ids.includes(id))
                  );
                }}
              />
              <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {totalItems} {isZh ? "项" : "items"}
              </span>
            </div>
          )}

          {loading ? (
            Array.from({ length: skeletonRowCount }).map((_, idx) => (
              <div
                key={`card-skel-${idx}`}
                data-tone-loading="true"
                className="tone-card min-w-0 space-y-3 rounded-[var(--tone-radius-lg)] p-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <ToneSkeleton className="h-4 w-2/5" />
                  <ToneSkeleton className="h-4 w-16" />
                </div>
                <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-16" />
                    <ToneSkeleton className="h-3.5 w-24" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-20" />
                    <ToneSkeleton className="h-3.5 w-20" />
                  </div>
                </div>
              </div>
            ))
          ) : pageRows.length === 0 ? (
            <ToneEmptyState title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")} />
          ) : (
            pageRows.map((row) => {
              const rowId = getRowId(row);
              const isSelected = validSelectedIds.includes(rowId);
              return (
                <div
                  key={rowId}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          onRowClick(row);
                        }
                      : undefined
                  }
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(row);
                          }
                        }
                      : undefined
                  }
                  className={toneCn(
                    "tone-card min-w-0 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 text-[var(--tone-ink)] transition-colors",
                    isSelected && "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]",
                    onRowClick && "tone-hover-card tone-focus cursor-pointer"
                  )}
                >
                  {/* Card Title Row */}
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      {selectable && (
                        <div
                          className="pt-0.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ToneCheckbox
                            ariaLabel={isZh ? `选择 ${rowId}` : `Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </div>
                      )}
                      {titleCol && (
                        <div className="min-w-0 flex-1 text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                          {titleCol.cell(row)}
                        </div>
                      )}
                    </div>
                    {actionCols.length > 0 && (
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {actionCols.map((col) => (
                          <React.Fragment key={col.id}>{col.cell(row)}</React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Key-Value Details */}
                  {detailCols.length > 0 && (
                    <dl className="mt-2.5 divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1.5">
                      {detailCols.map((col) => (
                        <div
                          key={col.id}
                          className="flex items-center justify-between gap-3 py-1.5 text-[length:var(--tone-text-sm)]"
                        >
                          <dt className="shrink-0 text-[var(--tone-ink-muted)]">{col.header}</dt>
                          <dd className="min-w-0 truncate text-right font-medium text-[var(--tone-ink)]">
                            {col.cell(row)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <table className="w-full border-collapse text-left text-[length:var(--tone-text-caption)]">
            <thead>
              <tr className="h-9 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                {selectable && (
                  <th className="w-9 px-3">
                    <ToneCheckbox
                      ariaLabel={isZh ? "全选本页" : "Select all"}
                      disabled={loading}
                      checked={
                        allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false
                      }
                      onCheckedChange={(checked) => {
                        const ids = pageRows.map(getRowId);
                        updateSelectedIds((prev) =>
                          checked
                            ? Array.from(new Set([...prev, ...ids]))
                            : prev.filter((id) => !ids.includes(id))
                        );
                      }}
                    />
                  </th>
                )}
                {visibleColumns.map((col) => {
                  const isSortable = Boolean(col.sortable && (manual || col.sortValue));
                  const ariaSort: React.AriaAttributes["aria-sort"] = isSortable
                    ? sort?.id === col.id
                      ? sort.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                    : undefined;

                  return (
                    <th
                      key={col.id}
                      aria-sort={ariaSort}
                      className={[
                        "px-3 font-medium whitespace-nowrap",
                        col.align === "right" ? "text-right" : "text-left",
                        col.hideBelowMd ? "hidden md:table-cell" : "",
                      ].join(" ")}
                    >
                      {isSortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(col.id)}
                          className={`tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 py-0.5 hover:text-[var(--tone-ink)] ${
                            col.align === "right" ? "flex-row-reverse" : ""
                          }`}
                        >
                          <span>{col.header}</span>
                          {sort?.id === col.id ? (
                            sort.dir === "asc" ? (
                              <ArrowUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            ) : (
                              <ArrowDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            )
                          ) : (
                            <ArrowUpDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="opacity-45" />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody
              aria-busy={loading || undefined}
              className="divide-y divide-[var(--tone-border-subtle)]"
            >
              {loading ? (
                Array.from({ length: skeletonRowCount }).map((_, rowIdx) => (
                  <tr key={`row-skel-${rowIdx}`} data-tone-loading="true">
                    {selectable && (
                      <td
                        className="w-9 px-3"
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                      >
                        <ToneSkeleton className="h-4 w-4 rounded-[5px]" />
                      </td>
                    )}
                    {visibleColumns.map((col, colIdx) => (
                      <td
                        key={col.id}
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                        className={[
                          "px-3 whitespace-nowrap",
                          col.align === "right" ? "text-right" : "text-left",
                          col.hideBelowMd ? "hidden md:table-cell" : "",
                        ].join(" ")}
                      >
                        <ToneSkeleton
                          className={toneCn(
                            "h-4",
                            colIdx === 0 ? "w-32" : col.align === "right" ? "ml-auto w-16" : "w-24"
                          )}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              ) : pageRows.length === 0 ? (
                <tr>
                  <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="p-6">
                    <ToneEmptyState title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")} />
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => {
                  const rowId = getRowId(row);
                  const isSelected = validSelectedIds.includes(rowId);
                  return (
                    <tr
                      key={rowId}
                      tabIndex={onRowClick ? 0 : undefined}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      onKeyDown={
                        onRowClick
                          ? (e) => {
                              const target = e.target as HTMLElement;
                              if (
                                target !== e.currentTarget &&
                                target.closest("button, a, input, select, textarea")
                              ) {
                                return;
                              }
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onRowClick(row);
                              }
                            }
                          : undefined
                      }
                      className={[
                        "transition-colors duration-[var(--tone-dur-instant)]",
                        isSelected ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-hover)]",
                        onRowClick ? "tone-focus cursor-pointer" : "",
                      ].join(" ")}
                    >
                      {selectable && (
                        <td
                          className="w-9 px-3"
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ToneCheckbox
                            ariaLabel={isZh ? `选择 ${rowId}` : `Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </td>
                      )}
                      {visibleColumns.map((col) => (
                        <td
                          key={col.id}
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          className={[
                            "px-3 whitespace-nowrap",
                            col.align === "right" ? "text-right" : "text-left",
                            col.hideBelowMd ? "hidden md:table-cell" : "",
                          ].join(" ")}
                        >
                          {col.cell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {showPagination && (
        <TonePagination
          page={currentPage}
          pageCount={pageCount}
          onPageChange={handlePageChange}
          pageSize={safePageSize}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={handlePageSizeChange}
          totalItems={totalItems}
          locale={locale}
        />
      )}
    </div>
  );
}

export interface ToneProseProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: "sm" | "base" | "lg";
  measure?: boolean;
  className?: string;
}

/**
 * Long-form Markdown & AI response typography container.
 * Applies `.tone-prose` rhythm, CJK phrase wrapping (`.tone-wrap-phrase`),
 * and optional `var(--tone-measure-prose)` measure constraint.
 */
export function ToneProse({
  children,
  size = "base",
  measure = true,
  className = "",
  style,
  ...rest
}: ToneProseProps) {
  const sizeClass =
    size === "sm"
      ? "text-[length:var(--tone-text-caption)]"
      : size === "lg"
        ? "text-[length:var(--tone-text-lg)]"
        : "text-[length:var(--tone-text-base)]";

  return (
    <div
      data-tone-prose-size={size}
      style={{
        fontFamily: "var(--tone-font-sans)",
        maxWidth: measure ? "var(--tone-measure-prose)" : "none",
        ...style,
      }}
      className={toneCn(
        "tone-prose tone-wrap-phrase leading-[var(--tone-prose-leading,1.65)] text-[var(--tone-ink)]",
        sizeClass,
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * 5. AI Workbench Components (6 Exports — ZCode-Inspired)
 * ========================================================================== */

export function ToneThinkingShimmer({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`tone-shimmer-text text-[length:var(--tone-text-caption)] font-medium ${className}`}>
      {text}
    </span>
  );
}

export interface ToneMentionChip {
  id: string;
  label: string;
  kind: "file" | "skill" | "command" | "plugin";
}

export interface ToneModelOption {
  value: string;
  label: string;
  group?: string;
  provider?: string;
  description?: string;
  contextWindow?: string;
  badge?: string;
  disabled?: boolean;
}

export interface ToneModelParams {
  temperature?: number;
  reasoning?: boolean;
}

export interface ToneModelSwitcherProps {
  models: ReadonlyArray<ToneModelOption>;
  value: string;
  onValueChange: (value: string) => void;
  params?: ToneModelParams;
  onParamsChange?: (next: ToneModelParams) => void;
  showParams?: boolean;
  searchable?: boolean;
  size?: "sm" | "md";
  side?: "top" | "bottom";
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Searchable, grouped AI model selector with optional parameter tuning (temperature & reasoning toggle).
 */
export function ToneModelSwitcher({
  models,
  value,
  onValueChange,
  params,
  onParamsChange,
  showParams,
  searchable,
  size = "md",
  side = "bottom",
  ariaLabel,
  locale: localeProp,
  className = "",
}: ToneModelSwitcherProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const activeModel = models.find((m) => m.value === value) ?? models[0];
  const enableSearch = searchable ?? models.length > 5;
  const enableParams = showParams ?? Boolean(onParamsChange);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return models;
    return models.filter(
      (m) =>
        m.label.toLowerCase().includes(q) ||
        m.value.toLowerCase().includes(q) ||
        (m.group ?? "").toLowerCase().includes(q) ||
        (m.provider ?? "").toLowerCase().includes(q) ||
        (m.description ?? "").toLowerCase().includes(q)
    );
  }, [models, query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, ToneModelOption[]>();
    for (const item of filtered) {
      const key = item.group ?? item.provider ?? "";
      const bucket = map.get(key);
      if (bucket) bucket.push(item);
      else map.set(key, [item]);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <TonePopover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
      side={side}
      align="start"
      className="w-72 p-2"
      trigger={
        <button
          type="button"
          aria-label={ariaLabel ?? (isZh ? "选择模型" : "Select model")}
          className={toneCn(
            "tone-focus tone-pressable inline-flex max-w-full cursor-pointer items-center justify-between gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]",
            size === "sm"
              ? "h-[calc(var(--tone-control-h)-6px)] px-2.5 text-[length:var(--tone-text-xs)]"
              : "h-[var(--tone-control-h)] px-3 text-[length:var(--tone-text-sm)]",
            className
          )}
        >
          <span className="truncate font-medium">{activeModel?.label ?? value}</span>
          {activeModel?.badge && (
            <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
              {activeModel.badge}
            </span>
          )}
          <ChevronDown
            size={12}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={`shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      }
    >
      <div className="space-y-2">
        {enableSearch && (
          <ToneInput
            size="sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leadingIcon={<Search size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
            placeholder={isZh ? "搜索模型..." : "Search models..."}
            clearable
            onClear={() => setQuery("")}
            locale={locale}
          />
        )}

        <div className="tone-scrollbar max-h-60 space-y-2 overflow-y-auto pr-0.5">
          {grouped.length === 0 ? (
            <div className="px-2 py-4 text-center text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
              {isZh ? "无匹配模型" : "No matching models"}
            </div>
          ) : (
            grouped.map(([groupName, groupItems]) => (
              <div key={groupName || "__default"} className="space-y-0.5">
                {groupName && (
                  <div className="px-2 pt-1 pb-0.5 text-[length:var(--tone-text-2xs)] font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
                    {groupName}
                  </div>
                )}
                {groupItems.map((item) => {
                  const selected = item.value === value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      disabled={item.disabled}
                      onClick={() => {
                        onValueChange(item.value);
                        setOpen(false);
                      }}
                      className={toneCn(
                        "tone-focus flex w-full cursor-pointer items-start justify-between gap-2 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45",
                        selected
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <div className="mt-0.5 line-clamp-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                            {item.description}
                          </div>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                        {item.contextWindow && (
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]"
                          >
                            {item.contextWindow}
                          </span>
                        )}
                        {selected && (
                          <Check
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink)]"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {enableParams && onParamsChange && (
          <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-2.5">
            <ToneSlider
              label={isZh ? "温度 (Temperature)" : "Temperature"}
              min={0}
              max={2}
              step={0.1}
              value={params?.temperature ?? 0.7}
              onValueChange={(nextTemp) =>
                onParamsChange({ ...params, temperature: Number(nextTemp.toFixed(1)) })
              }
            />
            <ToneSwitch
              label={isZh ? "深度思考" : "Extended reasoning"}
              checked={Boolean(params?.reasoning)}
              onCheckedChange={(checked) => onParamsChange({ ...params, reasoning: checked })}
            />
          </div>
        )}
      </div>
    </TonePopover>
  );
}

export const ModelSwitcher = ToneModelSwitcher;

export interface TonePromptAttachment {
  id: string;
  name: string;
  kind?: "image" | "file" | "audio";
  previewUrl?: string;
  size?: string;
}

export interface ToneSlashCommand {
  id: string;
  command: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export function TonePromptComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  streaming = false,
  placeholder,
  mentions = [],
  onRemoveMention,
  attachments = [],
  onAddAttachment,
  onRemoveAttachment,
  slashCommands = [],
  mentionCandidates = [],
  onSelectSlashCommand,
  onSelectMention,
  models,
  model,
  onModelChange,
  modelParams,
  onModelParamsChange,
  contextPercent = 34,
  stickyKeyboard = true,
  locale: localeProp,
  className = "",
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  streaming?: boolean;
  placeholder?: string;
  mentions?: ReadonlyArray<ToneMentionChip>;
  onRemoveMention?: (id: string) => void;
  attachments?: ReadonlyArray<TonePromptAttachment>;
  onAddAttachment?: () => void;
  onRemoveAttachment?: (id: string) => void;
  slashCommands?: ReadonlyArray<ToneSlashCommand>;
  mentionCandidates?: ReadonlyArray<ToneMentionChip>;
  onSelectSlashCommand?: (command: ToneSlashCommand) => void;
  onSelectMention?: (mention: ToneMentionChip) => void;
  models?: ReadonlyArray<ToneModelOption>;
  model?: string;
  onModelChange?: (m: string) => void;
  modelParams?: ToneModelParams;
  onModelParamsChange?: (next: ToneModelParams) => void;
  contextPercent?: number;
  stickyKeyboard?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const { keyboardInset } = useToneVisualViewport({ enabled: stickyKeyboard });
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [caretPos, setCaretPos] = React.useState(value.length);
  const [menuDismissedAt, setMenuDismissedAt] = React.useState<string | null>(null);
  const [activeMenuIdx, setActiveMenuIdx] = React.useState(0);
  const clampedCtx = Math.min(100, Math.max(0, contextPercent));
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedCtx / 100);

  useIsomorphicLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 44), 200)}px`;
  }, [value]);

  const activeTrigger = React.useMemo(() => {
    const clampedCaret = Math.min(caretPos, value.length);
    const before = value.slice(0, clampedCaret);
    const match = before.match(/(?:^|\s)([/@])([^\s/@]*)$/);
    if (!match) return null;
    const triggerChar = match[1] as "/" | "@";
    const queryText = match[2] ?? "";
    const tokenStart = clampedCaret - queryText.length - 1;
    const key = `${tokenStart}:${triggerChar}${queryText}`;
    if (menuDismissedAt === key) return null;
    if (triggerChar === "/" && slashCommands.length > 0) {
      const q = queryText.toLowerCase();
      const items = slashCommands.filter(
        (cmd) =>
          cmd.command.toLowerCase().includes(q) ||
          cmd.label.toLowerCase().includes(q) ||
          (cmd.description ?? "").toLowerCase().includes(q)
      );
      if (items.length === 0) return null;
      return { kind: "slash" as const, tokenStart, tokenEnd: clampedCaret, key, items };
    }
    if (triggerChar === "@" && mentionCandidates.length > 0) {
      const q = queryText.toLowerCase();
      const items = mentionCandidates.filter(
        (m) => m.label.toLowerCase().includes(q) || m.kind.toLowerCase().includes(q)
      );
      if (items.length === 0) return null;
      return { kind: "mention" as const, tokenStart, tokenEnd: clampedCaret, key, items };
    }
    return null;
  }, [caretPos, value, menuDismissedAt, slashCommands, mentionCandidates]);

  React.useEffect(() => {
    setActiveMenuIdx(0);
  }, [activeTrigger?.key]);

  const commitTriggerSelection = (index: number) => {
    if (!activeTrigger) return;
    const before = value.slice(0, activeTrigger.tokenStart);
    const after = value.slice(activeTrigger.tokenEnd);
    if (activeTrigger.kind === "slash") {
      const cmd = activeTrigger.items[index];
      if (!cmd) return;
      const inserted = onSelectSlashCommand ? "" : `/${cmd.command} `;
      const nextVal = `${before}${inserted}${after}`;
      onChange(nextVal);
      setCaretPos(before.length + inserted.length);
      onSelectSlashCommand?.(cmd);
    } else {
      const mention = activeTrigger.items[index];
      if (!mention) return;
      const inserted = onSelectMention ? "" : `@${mention.label} `;
      const nextVal = `${before}${inserted}${after}`;
      onChange(nextVal);
      setCaretPos(before.length + inserted.length);
      onSelectMention?.(mention);
    }
    setMenuDismissedAt(null);
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const chipDotColor = (kind: ToneMentionChip["kind"]) => {
    switch (kind) {
      case "file":
        return "var(--tone-info)";
      case "skill":
        return "var(--tone-ai)";
      case "plugin":
        return "var(--tone-warning)";
      default:
        return "var(--tone-ink-faint)";
    }
  };

  const canSend = streaming || value.trim().length > 0 || attachments.length > 0;

  return (
    <div
      data-tone-glass-host=""
      data-tone-glass-surface="true"
      style={
        keyboardInset > 0
          ? { transform: "translate3d(0, calc(var(--tone-keyboard-inset, 0px) * -1), 0)" }
          : undefined
      }
      className={toneCn(
        "tone-glass-vessel relative overflow-visible rounded-[var(--tone-radius-xl)] border p-3.5 transition-[border-color,transform] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-border-hover)]",
        className
      )}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
      {/* Floating / Slash Command & @ Mention Completion Menu */}
      <AnimatePresence>
        {activeTrigger && (
          <motion.div
            key={`trigger-${activeTrigger.kind}`}
            role="listbox"
            aria-label={
              activeTrigger.kind === "slash"
                ? isZh
                  ? "斜杠命令"
                  : "Slash commands"
                : isZh
                  ? "引用候选项"
                  : "Mention suggestions"
            }
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
            className="absolute right-0 bottom-full left-0 z-[var(--tone-z-popover)] mb-2"
          >
            <div
              data-tone-glass-host=""
              data-tone-glass-overlay="true"
              className="tone-glass-floating relative overflow-visible rounded-[var(--tone-radius-lg)] border"
            >
              <div className="tone-scrollbar relative z-10 max-h-56 overflow-y-auto rounded-[inherit] p-1.5">
            <div className="px-2 py-1 text-[length:var(--tone-text-2xs)] font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
              {activeTrigger.kind === "slash"
                ? isZh
                  ? "命令 (/)"
                  : "Commands (/)"
                : isZh
                  ? "引用 (@)"
                  : "Mentions (@)"}
            </div>
            {activeTrigger.kind === "slash"
              ? activeTrigger.items.map((cmd, idx) => {
                  const active = idx === activeMenuIdx;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveMenuIdx(idx)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        commitTriggerSelection(idx);
                      }}
                      className={toneCn(
                        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left transition-colors",
                        active
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {cmd.icon && <span className="shrink-0 text-[var(--tone-ink-muted)]">{cmd.icon}</span>}
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="shrink-0 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink)]"
                        >
                          /{cmd.command}
                        </span>
                        <span className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                          {cmd.description ?? cmd.label}
                        </span>
                      </span>
                    </button>
                  );
                })
              : activeTrigger.items.map((m, idx) => {
                  const active = idx === activeMenuIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveMenuIdx(idx)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        commitTriggerSelection(idx);
                      }}
                      className={toneCn(
                        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left transition-colors",
                        active
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: chipDotColor(m.kind) }}
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="truncate text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]"
                        >
                          {m.label}
                        </span>
                      </span>
                      <span className="shrink-0 text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)] uppercase">
                        {m.kind}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Multimodal Attachments Bar */}
      <AnimatePresence initial={false}>
        {attachments.length > 0 && (
          <motion.div
            key="attachments-wrap"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT }}
            className="mb-2 flex flex-wrap items-center gap-2 overflow-hidden"
          >
            {attachments.map((att) => (
              <div
                key={att.id}
                className="group relative inline-flex max-w-[200px] items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1 pr-2 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
              >
                {att.kind === "image" && att.previewUrl ? (
                  <img
                    src={att.previewUrl}
                    alt={att.name}
                    className="h-7 w-7 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] object-cover"
                  />
                ) : (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
                    {att.kind === "audio" ? (
                      <Volume2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    ) : (
                      <FileIcon
                        fileName={att.name}
                        autoAssign
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    )}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium text-[var(--tone-ink)]">{att.name}</div>
                  {att.size && (
                    <div className="tone-tabular text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                      {att.size}
                    </div>
                  )}
                </div>
                {onRemoveAttachment && (
                  <button
                    type="button"
                    aria-label={isZh ? `移除附件 ${att.name}` : `Remove attachment ${att.name}`}
                    onClick={() => onRemoveAttachment(att.id)}
                    className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {mentions.length > 0 && (
          <motion.div
            key="mentions-wrap"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT }}
            className="mb-2 flex flex-wrap items-center gap-1.5 overflow-hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {mentions.map((m) => (
                <motion.span
                  key={m.id}
                  layout={!reduced}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: chipDotColor(m.kind) }}
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span>{m.label}</span>
                  {onRemoveMention && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除 ${m.label}` : `Remove ${m.label}`}
                      onClick={() => onRemoveMention(m.id)}
                      className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded opacity-70 transition-opacity hover:opacity-100"
                    >
                      <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <textarea
        ref={textareaRef}
        rows={2}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setCaretPos(e.target.selectionStart ?? e.target.value.length);
          setMenuDismissedAt(null);
        }}
        onSelect={(e) => {
          setCaretPos(e.currentTarget.selectionStart ?? e.currentTarget.value.length);
        }}
        onKeyDown={(e) => {
          if (isImeComposing(e)) return;
          if (activeTrigger) {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveMenuIdx((prev) => (prev + 1) % activeTrigger.items.length);
              return;
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveMenuIdx(
                (prev) => (prev - 1 + activeTrigger.items.length) % activeTrigger.items.length
              );
              return;
            }
            if (e.key === "Enter" || e.key === "Tab") {
              e.preventDefault();
              commitTriggerSelection(activeMenuIdx);
              return;
            }
            if (e.key === "Escape") {
              e.preventDefault();
              setMenuDismissedAt(activeTrigger.key);
              return;
            }
          }
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (!streaming && (value.trim() || attachments.length > 0)) onSubmit();
          }
        }}
        placeholder={
          placeholder ?? (isZh ? "输入任务、/ 命令或 @ 引用文件..." : "Ask, type / command, or @mention...")
        }
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="tone-scrollbar tone-field-autosize max-h-[200px] min-h-[44px] w-full resize-none overflow-y-auto bg-transparent text-[16px] sm:text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          {onAddAttachment && (
            <button
              type="button"
              onClick={onAddAttachment}
              aria-label={isZh ? "添加附件" : "Add attachment"}
              title={isZh ? "添加附件" : "Add attachment"}
              className="tone-focus tone-pressable inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Paperclip size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
          {models && model && onModelChange && (
            <ToneModelSwitcher
              size="sm"
              side="top"
              models={models}
              value={model}
              onValueChange={onModelChange}
              params={modelParams}
              onParamsChange={onModelParamsChange}
              locale={locale}
              ariaLabel={isZh ? "选择模型" : "Select model"}
            />
          )}
          <span
            title={isZh ? `上下文 ${clampedCtx}%` : `Context ${clampedCtx}%`}
            className="tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]"
          >
            <svg viewBox="0 0 18 18" className="h-4 w-4 -rotate-90" aria-hidden="true">
              <circle
                cx="9"
                cy="9"
                r={radius}
                fill="none"
                stroke="var(--tone-border-strong)"
                strokeWidth="2"
              />
              <circle
                cx="9"
                cy="9"
                r={radius}
                fill="none"
                stroke={clampedCtx > 80 ? "var(--tone-warning)" : "var(--tone-accent)"}
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span>{clampedCtx}%</span>
          </span>
        </div>

        <button
          type="button"
          onClick={streaming ? onStop : onSubmit}
          disabled={!canSend}
          aria-label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
          className={[
            "tone-pressable tone-focus inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]",
            !canSend
              ? "cursor-not-allowed opacity-35"
              : "cursor-pointer hover:bg-[var(--tone-primary-hover)]",
          ].join(" ")}
        >
          {streaming ? <Square size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth fill="currentColor" /> : <ToneIconSend size={14} />}
        </button>
      </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );
}

export function ToneChatMessage({
  role,
  content,
  timestamp,
  streaming = false,
  actions,
  copyText,
  className = "",
}: {
  role: "user" | "assistant";
  content: React.ReactNode;
  timestamp?: string;
  streaming?: boolean;
  actions?: React.ReactNode;
  copyText?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (role === "user") {
    return (
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
        className={toneCn("flex justify-end", className)}
      >
        <div className="tone-wrap-phrase max-w-xl rounded-[var(--tone-radius-lg)] rounded-tr-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5 text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)]">
          {content}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
      className={toneCn("space-y-2", className)}
    >
      <div className="tone-wrap-phrase text-[length:var(--tone-text-base)] leading-[1.7] text-[var(--tone-ink)]">
        {content}
        {streaming && <span aria-hidden="true" className="tone-stream-caret ml-1" />}
      </div>
      {(copyText || actions || timestamp) && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
          {copyText && <ToneCopyButton value={copyText} variant="ghost" size="sm" />}
          {actions}
          {timestamp && (
            <span className="tone-tabular ml-auto text-[length:var(--tone-text-xs)]">{timestamp}</span>
          )}
        </div>
      )}
    </motion.div>
  );
}

export interface ToneToolTraceStep {
  id: string;
  tool: string;
  label: string;
  status: "running" | "done" | "error";
  durationMs?: number;
  diff?: ReadonlyArray<{ kind: "add" | "del" | "ctx"; line: string }>;
}

export function ToneToolTrace({
  steps,
  title,
  defaultOpen = true,
  locale: localeProp,
  className = "",
}: {
  steps: ReadonlyArray<ToneToolTraceStep>;
  title?: string;
  defaultOpen?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [open, setOpen] = React.useState(defaultOpen);
  const reduced = useReducedMotion();
  const runningStep = steps.find((s) => s.status === "running");

  return (
    <div className={toneCn("text-[length:var(--tone-text-caption)]", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="group tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-1.5 py-1 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Terminal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-muted)]" />
          {runningStep ? (
            <ToneThinkingShimmer text={runningStep.label} />
          ) : (
            <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
              {title ?? (isZh ? `${steps.length} 个步骤` : `${steps.length} steps`)}
            </span>
          )}
        </span>
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--tone-ink-faint)] opacity-70 group-hover:opacity-100"
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="trace-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{
              height: 0,
              opacity: 0,
              transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.16, ease: TONE_EASE_OUT },
            }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.28, ease: TONE_EASE_DRAWER }}
            className="overflow-hidden"
          >
            <div className="mt-1 ml-2 space-y-2 border-l border-[var(--tone-border)] pl-4">
              {steps.map((step, sIdx) => (
                <motion.div
                  key={step.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    reduced ? TONE_REDUCED_TRANSITION : { ...TONE_SPRING_GENTLE, delay: sIdx * 0.06 }
                  }
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                        {step.status === "running" ? (
                          <FileCode2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
                        ) : step.status === "error" ? (
                          <AlertCircle size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-danger-ink)]" />
                        ) : (
                          <ToneIconCheck
                            size={13}
                            strokeWidth={2.2}
                            active
                            className="text-[var(--tone-success-ink)]"
                          />
                        )}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="shrink-0 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]"
                      >
                        {step.tool}
                      </span>
                      {step.status === "running" ? (
                        <ToneThinkingShimmer
                          text={step.label}
                          className="truncate text-[length:var(--tone-text-sm)]"
                        />
                      ) : (
                        <span className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                          {step.label}
                        </span>
                      )}
                    </span>
                    {step.durationMs !== undefined && (
                      <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                        {step.durationMs}ms
                      </span>
                    )}
                  </div>

                  {step.diff && step.diff.length > 0 && (
                    <pre
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 text-[11.5px] leading-5"
                    >
                      {step.diff.map((d, idx) => (
                        <div
                          key={idx}
                          className={
                            d.kind === "add"
                              ? "bg-[var(--tone-success-soft)] px-1.5 text-[var(--tone-success-ink)]"
                              : d.kind === "del"
                                ? "bg-[var(--tone-danger-soft)] px-1.5 text-[var(--tone-danger-ink)]"
                                : "px-1.5 text-[var(--tone-ink-muted)]"
                          }
                        >
                          {d.kind === "add" ? "+ " : d.kind === "del" ? "- " : "  "}
                          {d.line}
                        </div>
                      ))}
                    </pre>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export type ToneApprovalRiskLevel = "low" | "medium" | "high" | "critical";

export interface ToneApprovalParameter {
  key: string;
  value: string;
  editable?: boolean;
  description?: string;
}

export function ToneApprovalCard({
  title,
  scope = [],
  riskLevel,
  parameters = [],
  onParameterChange,
  status = "pending",
  onApprove,
  onApproveAlways,
  onReject,
  allowSessionToggle = false,
  alwaysApproveLabel,
  requireRejectReason = false,
  rejectReasonPlaceholder,
  approveLabel,
  rejectLabel,
  locale: localeProp,
  className = "",
}: {
  title: string;
  scope?: ReadonlyArray<string>;
  riskLevel?: ToneApprovalRiskLevel;
  parameters?: ReadonlyArray<ToneApprovalParameter>;
  onParameterChange?: (key: string, value: string) => void;
  status?: "pending" | "approved" | "rejected";
  onApprove?: () => void;
  onApproveAlways?: () => void;
  onReject?: (reason?: string) => void;
  allowSessionToggle?: boolean;
  alwaysApproveLabel?: string;
  requireRejectReason?: boolean;
  rejectReasonPlaceholder?: string;
  approveLabel?: string;
  rejectLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [alwaysSession, setAlwaysSession] = React.useState(false);
  const [rejecting, setRejecting] = React.useState(false);
  const [rejectReason, setRejectReason] = React.useState("");

  const riskConfig = riskLevel
    ? {
        low: {
          label: isZh ? "低风险" : "Low risk",
          badgeTone: "neutral" as const,
          borderClass: "border-[var(--tone-border-strong)]",
          iconColor: "text-[var(--tone-success)]",
          isAlert: false,
        },
        medium: {
          label: isZh ? "中风险" : "Medium risk",
          badgeTone: "warning" as const,
          borderClass: "border-[var(--tone-warning)]",
          iconColor: "text-[var(--tone-warning)]",
          isAlert: false,
        },
        high: {
          label: isZh ? "高风险" : "High risk",
          badgeTone: "danger" as const,
          borderClass: "border-[var(--tone-danger)]",
          iconColor: "text-[var(--tone-danger)]",
          isAlert: true,
        },
        critical: {
          label: isZh ? "高危操作" : "Critical",
          badgeTone: "danger" as const,
          borderClass: "border-[var(--tone-danger)]",
          iconColor: "text-[var(--tone-danger)]",
          isAlert: true,
        },
      }[riskLevel]
    : null;

  const showSessionOption = status === "pending" && (allowSessionToggle || Boolean(onApproveAlways));

  return (
    <div
      className={toneCn(
        "space-y-3 rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg-surface)] p-4 text-[var(--tone-ink)]",
        riskConfig && riskLevel !== "low" ? riskConfig.borderClass : "border-[var(--tone-border)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {riskConfig?.isAlert ? (
            <ShieldAlert
              size={16}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className={
                status === "rejected"
                  ? "shrink-0 text-[var(--tone-ink-muted)]"
                  : `shrink-0 ${riskConfig.iconColor}`
              }
            />
          ) : (
            <ShieldCheck
              size={16}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className={
                status === "rejected"
                  ? "shrink-0 text-[var(--tone-ink-muted)]"
                  : `shrink-0 ${riskConfig?.iconColor ?? "text-[var(--tone-success)]"}`
              }
            />
          )}
          <span className="truncate text-[length:var(--tone-text-base)] font-semibold">{title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {riskConfig && (
            <ToneBadge variant="soft" tone={riskConfig.badgeTone} dot={riskLevel === "critical"}>
              {riskConfig.label}
            </ToneBadge>
          )}
          {status !== "pending" && (
            <ToneBadge variant="plain" tone={status === "approved" ? "success" : "neutral"} dot>
              {status === "approved" ? (isZh ? "已批准" : "Approved") : isZh ? "已拒绝" : "Declined"}
            </ToneBadge>
          )}
        </div>
      </div>

      {scope.length > 0 && (
        <ul
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="space-y-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
        >
          {scope.map((line, i) => (
            <li key={i} className="truncate">
              · {line}
            </li>
          ))}
        </ul>
      )}

      {parameters.length > 0 && (
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
          {parameters.map((param) => (
            <div
              key={param.key}
              className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 text-[length:var(--tone-text-xs)]"
            >
              <div className="min-w-0">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {param.key}
                </span>
                {param.description && (
                  <span className="ml-1.5 text-[var(--tone-ink-faint)]">{param.description}</span>
                )}
              </div>
              {param.editable && status === "pending" && onParameterChange ? (
                <input
                  type="text"
                  aria-label={param.key}
                  value={param.value}
                  onChange={(e) => onParameterChange(param.key, e.target.value)}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-focus h-7 min-w-[140px] flex-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-2.5 text-right text-[length:var(--tone-text-xs)] text-[var(--tone-ink)] sm:max-w-[240px]"
                />
              ) : (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular truncate font-medium text-[var(--tone-ink)]"
                >
                  {param.value}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {showSessionOption && (
        <div className="pt-0.5">
          <ToneCheckbox
            checked={alwaysSession}
            onCheckedChange={setAlwaysSession}
            label={
              alwaysApproveLabel ??
              (isZh ? "本次会话内始终允许同类操作" : "Always allow for this session")
            }
          />
        </div>
      )}

      {status === "pending" && rejecting && requireRejectReason && (
        <div className="flex flex-col gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 sm:flex-row sm:items-center">
          <input
            type="text"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (e.key === "Enter") {
                e.preventDefault();
                onReject?.(rejectReason.trim() || undefined);
                setRejecting(false);
                setRejectReason("");
              } else if (e.key === "Escape") {
                setRejecting(false);
              }
            }}
            placeholder={
              rejectReasonPlaceholder ??
              (isZh ? "说明暂缓或修改建议（可选）..." : "Reason or guidance (optional)...")
            }
            className="tone-focus h-8 min-w-0 flex-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
          />
          <div className="flex shrink-0 items-center gap-1.5">
            <ToneButton
              variant="destructive"
              size="sm"
              onClick={() => {
                onReject?.(rejectReason.trim() || undefined);
                setRejecting(false);
                setRejectReason("");
              }}
            >
              {isZh ? "确认暂缓" : "Confirm"}
            </ToneButton>
            <ToneButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setRejecting(false);
                setRejectReason("");
              }}
            >
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
          </div>
        </div>
      )}

      {status === "pending" && !rejecting && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <ToneButton
            variant={riskLevel === "critical" ? "destructive" : "primary"}
            size="sm"
            onClick={() => {
              if (alwaysSession && onApproveAlways) onApproveAlways();
              else onApprove?.();
            }}
          >
            <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{approveLabel ?? (isZh ? "允许执行" : "Approve")}</span>
          </ToneButton>
          <ToneButton
            variant="outline"
            size="sm"
            onClick={() => {
              if (requireRejectReason) {
                setRejecting(true);
              } else {
                onReject?.();
              }
            }}
          >
            <span>{rejectLabel ?? (isZh ? "暂缓" : "Decline")}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}
