"use client";

import * as React from "react";
import { toneCn } from "./cn";

/* ==========================================================================
 * Tone UI · Pure CSS Refined Glass & Tactile Surface Primitives
 *
 * - Zero WebGL2, zero DOM snapshots, zero canvas overhead, zero SVG filter quirks.
 * - Uses native browser compositor `backdrop-filter` + calibrated dual-layer 1px
 *   specular inner highlights + light/dark adaptive tinting + solid fallback on
 *   `[data-tone-surface="solid"]`, `prefers-reduced-transparency`, and `forced-colors`.
 * ========================================================================== */

export type ToneGlassGlintMode = "press" | "hover" | "both";

/**
 * Zero-rerender CSS custom property press-glint handler for tactile surfaces.
 */
export function useToneGlassGlint(
  enabled = true,
  options: { mode?: ToneGlassGlintMode } = {}
) {
  const mode = options.mode ?? "press";
  const allowHover = mode === "hover" || mode === "both";
  const allowPress = mode === "press" || mode === "both";

  const setPoint = React.useCallback((el: HTMLElement, clientX: number, clientY: number) => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.round(((clientX - rect.left) / rect.width) * 1000) / 10;
    const y = Math.round(((clientY - rect.top) / rect.height) * 1000) / 10;
    el.style.setProperty("--tone-glint-x", `${x}%`);
    el.style.setProperty("--tone-glint-y", `${y}%`);
  }, []);

  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !allowHover || e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      setPoint(el, e.clientX, e.clientY);
      el.style.setProperty("--tone-glint-o", "0.55");
    },
    [enabled, allowHover, setPoint]
  );

  const onPointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !allowPress || e.button !== 0) return;
      const el = e.currentTarget;
      setPoint(el, e.clientX, e.clientY);
      el.dataset.toneGlassPress = "true";
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled, allowPress, setPoint]
  );

  const releasePress = React.useCallback(
    (el: HTMLElement) => {
      delete el.dataset.toneGlassPress;
      if (!allowHover) {
        el.style.setProperty("--tone-glint-o", "0");
      }
    },
    [allowHover]
  );

  const onPointerUp = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => releasePress(e.currentTarget),
    [releasePress]
  );

  const onPointerCancel = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => releasePress(e.currentTarget),
    [releasePress]
  );

  const onPointerLeave = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    delete e.currentTarget.dataset.toneGlassPress;
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  const onKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (!enabled || !allowPress || e.repeat) return;
      if (e.key !== " " && e.key !== "Enter") return;
      const el = e.currentTarget;
      el.style.setProperty("--tone-glint-x", "50%");
      el.style.setProperty("--tone-glint-y", "50%");
      el.dataset.toneGlassPress = "true";
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled, allowPress]
  );

  const onKeyUp = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key !== " " && e.key !== "Enter") return;
      releasePress(e.currentTarget);
    },
    [releasePress]
  );

  const onBlur = React.useCallback((e: React.FocusEvent<HTMLElement>) => {
    delete e.currentTarget.dataset.toneGlassPress;
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  return {
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
  };
}

/**
 * Tracks whether the current subtree sits inside an elevated translucent overlay
 * (`ToneDialog`, `ToneSheet`, `TonePopover`, `ToneGlass` floating) so child controls
 * adapt their surface contrast cleanly.
 */
export const ToneGlassSurfaceContext = React.createContext<boolean>(false);

export type ToneGlassTier = "substrate" | "vessel" | "lens" | "floating";
export type ToneGlassSurfaceLevel = ToneGlassTier | "none";

export const ToneGlassTierContext = React.createContext<ToneGlassSurfaceLevel>("none");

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

export type ToneGlassVariant = "regular" | "clear" | "elevated";
export type ToneGlassRadius = "md" | "lg" | "xl" | "2xl" | "pill";
export type ToneGlassClarity = "clear" | "regular" | "frosted" | "tinted";
export type ToneGlassPreset = "clear" | "tinted" | "card" | "dialog" | "pill";

export interface ToneGlassOptics {
  /** Normalized frost slider position (0 = clear crystal, 100 = dense frosted). */
  frost: number;
  clarity: ToneGlassClarity;
  blurPx: number;
  saturate: number;
  tintPercent: number;
  darkTintPercent: number;
  rimOpacity: number;
  barBlurPx: number;
  barTintPercent: number;
  sheenPercent: number;
  refractionScale: number;
  dispersionPx: number;
}

export const TONE_GLASS_CLARITY_STOPS: ReadonlyArray<ToneGlassOptics & { id: ToneGlassClarity }> = [
  {
    id: "clear",
    frost: 10,
    clarity: "clear",
    blurPx: 10,
    saturate: 1.5,
    tintPercent: 46,
    darkTintPercent: 42,
    rimOpacity: 0.78,
    barBlurPx: 14,
    barTintPercent: 62,
    sheenPercent: 32,
    refractionScale: 0,
    dispersionPx: 0,
  },
  {
    id: "regular",
    frost: 35,
    clarity: "regular",
    blurPx: 16,
    saturate: 1.65,
    tintPercent: 66,
    darkTintPercent: 62,
    rimOpacity: 0.72,
    barBlurPx: 20,
    barTintPercent: 76,
    sheenPercent: 26,
    refractionScale: 0,
    dispersionPx: 0,
  },
  {
    id: "frosted",
    frost: 68,
    clarity: "frosted",
    blurPx: 22,
    saturate: 1.75,
    tintPercent: 80,
    darkTintPercent: 78,
    rimOpacity: 0.62,
    barBlurPx: 24,
    barTintPercent: 86,
    sheenPercent: 20,
    refractionScale: 0,
    dispersionPx: 0,
  },
  {
    id: "tinted",
    frost: 92,
    clarity: "tinted",
    blurPx: 26,
    saturate: 1.5,
    tintPercent: 90,
    darkTintPercent: 88,
    rimOpacity: 0.5,
    barBlurPx: 28,
    barTintPercent: 92,
    sheenPercent: 14,
    refractionScale: 0,
    dispersionPx: 0,
  },
];

export function resolveToneGlassOptics(frostInput: number): ToneGlassOptics {
  const frost = Math.max(0, Math.min(100, Math.round(frostInput)));
  const t = frost / 100;
  const clarity: ToneGlassClarity =
    frost < 22 ? "clear" : frost < 52 ? "regular" : frost < 80 ? "frosted" : "tinted";
  const blurPx = Math.round(8 + t * 20);
  const tintPercent = Math.round(40 + t * 52);
  return {
    frost,
    clarity,
    blurPx,
    saturate: Number((1.45 + Math.sin(t * Math.PI) * 0.35).toFixed(2)),
    tintPercent,
    darkTintPercent: Math.round(38 + t * 52),
    rimOpacity: Number((0.82 - t * 0.34).toFixed(2)),
    barBlurPx: blurPx + 4,
    barTintPercent: Math.min(96, tintPercent + 10),
    sheenPercent: Math.round(34 - t * 20),
    refractionScale: 0,
    dispersionPx: 0,
  };
}

export interface ToneGlassProps extends React.HTMLAttributes<HTMLElement> {
  /** Render host HTML element (default `"div"`). */
  as?: "div" | "section" | "aside" | "header" | "nav" | "footer" | "article" | "button";
  /** Optional button type when `as="button"`. */
  type?: "button" | "submit" | "reset";
  variant?: ToneGlassVariant;
  preset?: ToneGlassPreset;
  tier?: ToneGlassTier;
  /** Frost density (0-100). */
  frost?: number;
  /** Adaptive ink polarity over bright/dark media (`"auto"` | `"light"` | `"dark"`). */
  tone?: "auto" | "light" | "dark";
  rounded?: ToneGlassRadius;
  interactive?: boolean;
  glintMode?: ToneGlassGlintMode;
  /** Deprecated compatibility props kept as no-ops for smooth upgrades. */
  bezelWidth?: number;
  refraction?: boolean | number;
  optical?: "liquid" | "refraction" | "neutral";
  cursorLight?: boolean;
  children?: React.ReactNode;
}

const RADIUS_CLASS: Record<ToneGlassRadius, string> = {
  md: "rounded-[var(--tone-radius-md)]",
  lg: "rounded-[var(--tone-radius-lg)]",
  xl: "rounded-[var(--tone-radius-xl)]",
  "2xl": "rounded-[var(--tone-radius-xl)]",
  pill: "rounded-full",
};

const PRESET_DEFAULTS: Record<ToneGlassPreset, { frost: number; tier: ToneGlassTier }> = {
  clear: { frost: 14, tier: "lens" },
  tinted: { frost: 42, tier: "lens" },
  card: { frost: 32, tier: "vessel" },
  dialog: { frost: 68, tier: "floating" },
  pill: { frost: 38, tier: "floating" },
};

export const ToneGlass = React.forwardRef<HTMLElement, ToneGlassProps>(function ToneGlass(
  {
    as = "div",
    variant = "regular",
    preset,
    tier,
    frost,
    tone = "auto",
    rounded = "xl",
    interactive = false,
    glintMode = "press",
    bezelWidth: _bezelWidth,
    refraction: _refraction,
    optical: _optical,
    cursorLight: _cursorLight,
    className = "",
    style,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
    children,
    ...rest
  },
  forwardedRef
) {
  const presetSpec = preset ? PRESET_DEFAULTS[preset] : undefined;
  void _bezelWidth;
  void _refraction;
  void _optical;
  void _cursorLight;
  const resolvedFrost =
    frost ??
    presetSpec?.frost ??
    (variant === "clear" ? 14 : variant === "elevated" ? 64 : 36);
  const resolvedTier: ToneGlassTier =
    tier ??
    presetSpec?.tier ??
    (variant === "elevated" ? "floating" : variant === "clear" ? "lens" : "vessel");
  const optics = resolveToneGlassOptics(resolvedFrost);
  const glint = useToneGlassGlint(interactive, { mode: glintMode });

  const tierClass =
    resolvedTier === "floating"
      ? "tone-glass-floating"
      : resolvedTier === "lens"
        ? "tone-glass-lens"
        : resolvedTier === "substrate"
          ? "tone-glass-substrate"
          : "tone-glass-vessel";

  const toneClass =
    tone === "dark"
      ? "text-white"
      : tone === "light"
        ? "text-[#09090b]"
        : "text-[var(--tone-ink)]";

  const mergedStyle: React.CSSProperties = {
    "--tone-glass-blur-local": `${optics.blurPx}px`,
    "--tone-glass-saturate-local": String(optics.saturate),
    "--tone-glass-tint-local": `${optics.tintPercent}%`,
    "--tone-glass-tint-dark-local": `${optics.darkTintPercent}%`,
    "--tone-glass-rim-local": String(optics.rimOpacity),
    ...style,
  } as React.CSSProperties;

  const Component = as as React.ElementType;

  return (
    <ToneGlassTierContext.Provider value={resolvedTier}>
      <ToneGlassSurfaceContext.Provider value={resolvedTier === "floating"}>
        <Component
          ref={forwardedRef}
          data-tone-glass-surface="true"
          data-tone-glass-tier={resolvedTier}
          data-tone-glass-tone={tone !== "auto" ? tone : undefined}
          style={mergedStyle}
          onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
            glint.onPointerMove(e);
            onPointerMove?.(e);
          }}
          onPointerDown={(e: React.PointerEvent<HTMLElement>) => {
            glint.onPointerDown(e);
            onPointerDown?.(e);
          }}
          onPointerUp={(e: React.PointerEvent<HTMLElement>) => {
            glint.onPointerUp(e);
            onPointerUp?.(e);
          }}
          onPointerCancel={(e: React.PointerEvent<HTMLElement>) => {
            glint.onPointerCancel(e);
            onPointerCancel?.(e);
          }}
          onPointerLeave={(e: React.PointerEvent<HTMLElement>) => {
            glint.onPointerLeave(e);
            onPointerLeave?.(e);
          }}
          onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
            glint.onKeyDown(e);
            onKeyDown?.(e);
          }}
          onKeyUp={(e: React.KeyboardEvent<HTMLElement>) => {
            glint.onKeyUp(e);
            onKeyUp?.(e);
          }}
          onBlur={(e: React.FocusEvent<HTMLElement>) => {
            glint.onBlur(e);
            onBlur?.(e);
          }}
          className={toneCn(
            "relative overflow-hidden border",
            tierClass,
            RADIUS_CLASS[rounded],
            toneClass,
            interactive && "tone-glass-interactive tone-pressable",
            className
          )}
          {...rest}
        >
          {children}
        </Component>
      </ToneGlassSurfaceContext.Provider>
    </ToneGlassTierContext.Provider>
  );
});

export interface ToneGlassPillProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ToneGlassVariant;
  frost?: number;
  tone?: "auto" | "light" | "dark";
  interactive?: boolean;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}

export function ToneGlassPill({
  variant = "regular",
  frost,
  tone = "auto",
  interactive = false,
  icon,
  badge,
  className = "",
  children,
  ...rest
}: ToneGlassPillProps) {
  return (
    <ToneGlass
      variant={variant}
      tier="floating"
      rounded="pill"
      frost={frost ?? (variant === "clear" ? 16 : 32)}
      tone={tone}
      interactive={interactive}
      className={toneCn("inline-flex items-center gap-2 px-3.5 py-1.5", className)}
      {...rest}
    >
      {icon}
      {children}
      {badge}
    </ToneGlass>
  );
}

export type ToneProgressiveBlurEdge = "top" | "bottom" | "left" | "right";
export type ToneProgressiveBlurIntensity = "subtle" | "regular" | "strong";

export interface ToneProgressiveBlurProps extends React.HTMLAttributes<HTMLDivElement> {
  edge?: ToneProgressiveBlurEdge;
  intensity?: ToneProgressiveBlurIntensity;
  height?: number | string;
}

const PROGRESSIVE_DIR: Record<ToneProgressiveBlurEdge, string> = {
  top: "to bottom",
  bottom: "to top",
  left: "to right",
  right: "to left",
};

const PROGRESSIVE_POS: Record<ToneProgressiveBlurEdge, string> = {
  top: "inset-x-0 top-0",
  bottom: "inset-x-0 bottom-0",
  left: "inset-y-0 left-0",
  right: "inset-y-0 right-0",
};

export function ToneProgressiveBlur({
  edge = "top",
  intensity = "regular",
  height = 56,
  className = "",
  style,
  ...rest
}: ToneProgressiveBlurProps) {
  const blurPx = intensity === "subtle" ? 8 : intensity === "strong" ? 20 : 14;
  const isHorizontal = edge === "left" || edge === "right";
  const mask = `linear-gradient(${PROGRESSIVE_DIR[edge]}, black 0%, rgba(0,0,0,0.65) 45%, transparent 100%)`;

  return (
    <div
      aria-hidden="true"
      data-tone-progressive-blur={edge}
      className={toneCn("pointer-events-none absolute z-10", PROGRESSIVE_POS[edge], className)}
      style={{
        ...(isHorizontal ? { width: height } : { height }),
        backdropFilter: `blur(${blurPx}px) saturate(140%)`,
        WebkitBackdropFilter: `blur(${blurPx}px) saturate(140%)`,
        maskImage: mask,
        WebkitMaskImage: mask,
        ...style,
      }}
      {...rest}
    />
  );
}

export interface ToneScrollHeaderProps extends React.HTMLAttributes<HTMLElement> {
  scrollTarget?: React.RefObject<HTMLElement | null>;
  /** Alias for `scrollTarget`. */
  scrollTargetRef?: React.RefObject<HTMLElement | null>;
  sticky?: boolean;
  threshold?: number;
  blur?: boolean;
  progressiveBlur?: boolean;
  children?: React.ReactNode;
}

export function ToneScrollHeader({
  scrollTarget,
  scrollTargetRef,
  sticky = true,
  threshold = 8,
  blur = true,
  progressiveBlur = false,
  className = "",
  children,
  ...rest
}: ToneScrollHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const resolvedTarget = scrollTarget ?? scrollTargetRef;

  React.useEffect(() => {
    const target = resolvedTarget?.current ?? window;
    const readTop = () =>
      resolvedTarget?.current ? resolvedTarget.current.scrollTop : window.scrollY;
    const onScroll = () => setScrolled(readTop() > threshold);
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [resolvedTarget, threshold]);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      data-progressive-blur={progressiveBlur ? "true" : undefined}
      className={toneCn(
        "tone-scroll-header",
        sticky ? "sticky top-0 z-[var(--tone-z-header)]" : "relative",
        "flex w-full items-center transition-[background-color,border-color,box-shadow] duration-[var(--tone-dur-surface)]",
        scrolled
          ? blur
            ? "tone-glass-floating border-b border-[var(--tone-border)]"
            : "border-b border-[var(--tone-border)] bg-[var(--tone-bg)]"
          : "border-b border-transparent bg-transparent",
        className
      )}
      {...rest}
    >
      {children}
    </header>
  );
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
      className={toneCn(
        "inline-flex items-center justify-center animate-[tone-swap-in_180ms_var(--tone-ease-out)_both]",
        className
      )}
    >
      {children}
    </span>
  );
}

export interface ToneGlassRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  children: React.ReactNode;
}

export function ToneGlassReveal({ open, children, className = "", ...rest }: ToneGlassRevealProps) {
  return (
    <div
      data-open={open ? "true" : "false"}
      aria-hidden={!open}
      className={toneCn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)]",
        open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
        className
      )}
      {...rest}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export type ToneSpatialAmbient = "none" | "warm" | "cool" | "neutral" | "prism";

export interface ToneSpatialStageProps extends React.HTMLAttributes<HTMLDivElement> {
  ambient?: ToneSpatialAmbient;
  ambientIntensity?: "subtle" | "regular" | "strong" | number;
  ambientPosition?: string;
  showFrame?: boolean;
  frameMarks?: boolean;
  children?: React.ReactNode;
}

export const ToneSpatialStage = React.forwardRef<HTMLDivElement, ToneSpatialStageProps>(
  function ToneSpatialStage(
    {
      ambient = "neutral",
      ambientIntensity: _ambientIntensity,
      ambientPosition: _ambientPosition,
      showFrame = false,
      frameMarks = false,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    void _ambientIntensity;
    void _ambientPosition;
    return (
      <div
        ref={ref}
        data-ambient={ambient}
        data-frame-marks={frameMarks ? "true" : undefined}
        className={toneCn(
          "relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)]",
          (showFrame || frameMarks) && "tone-stage-frame shadow-[var(--tone-shadow-soft)]",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

export interface ToneSpatialPinProps {
  x: number | string;
  y: number | string;
  label?: React.ReactNode;
  children?: React.ReactNode;
  active?: boolean;
  dot?: boolean;
  dotTone?: string;
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
}

export function ToneSpatialPin({
  x,
  y,
  label,
  children,
  active = false,
  dot = true,
  dotTone,
  ariaLabel,
  className = "",
  onClick,
}: ToneSpatialPinProps) {
  const left = typeof x === "number" ? `${x}%` : x;
  const top = typeof y === "number" ? `${y}%` : y;
  const dotColorClass =
    active || dotTone === "accent"
      ? "bg-[var(--tone-accent)]"
      : dotTone === "warning" || dotTone === "warm"
        ? "bg-[var(--tone-warning)]"
        : dotTone === "success"
          ? "bg-[var(--tone-success)]"
          : "bg-[var(--tone-ink-muted)]";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{ left, top }}
      className={toneCn(
        "tone-focus tone-pressable tone-glass-floating absolute -translate-x-1/2 -translate-y-1/2 inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]",
        active && "border-[var(--tone-accent)] ring-2 ring-[var(--tone-ring)]",
        className
      )}
    >
      {dot && <span className={toneCn("h-1.5 w-1.5 rounded-full", dotColorClass)} />}
      {label ?? children}
    </button>
  );
}

/* ==========================================================================
 * Tactile Spring Controls (Pure CSS + Pointer Drag — Zero WebGL)
 * ========================================================================== */

export interface ToneSlideToConfirmProps {
  children?: React.ReactNode;
  label?: React.ReactNode;
  onConfirm?: () => void | Promise<unknown>;
  pendingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  size?: "md" | "lg" | "xl" | "hero";
  fill?: boolean;
  disabled?: boolean;
  className?: string;
}

export function ToneSlideToConfirm({
  children,
  label,
  onConfirm,
  pendingLabel = "Confirming…",
  successLabel = "Confirmed",
  size = "md",
  fill = true,
  disabled = false,
  className = "",
}: ToneSlideToConfirmProps) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [status, setStatus] = React.useState<"idle" | "pending" | "success">("idle");
  const dragStartRef = React.useRef<{ x: number; maxTravel: number } | null>(null);

  const dims =
    size === "hero" || size === "xl"
      ? { trackH: 64, thumb: 54, pad: 5, text: "text-sm" }
      : size === "lg"
        ? { trackH: 52, thumb: 44, pad: 4, text: "text-sm" }
        : { trackH: 44, thumb: 36, pad: 4, text: "text-xs" };

  const triggerConfirm = React.useCallback(async () => {
    setProgress(1);
    setStatus("pending");
    try {
      await onConfirm?.();
      setStatus("success");
      window.setTimeout(() => {
        setStatus("idle");
        setProgress(0);
      }, 1500);
    } catch {
      setStatus("idle");
      setProgress(0);
    }
  }, [onConfirm]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || status !== "idle") return;
    const track = trackRef.current;
    if (!track) return;
    const maxTravel = Math.max(1, track.clientWidth - dims.thumb - dims.pad * 2);
    dragStartRef.current = { x: e.clientX, maxTravel };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const delta = e.clientX - dragStartRef.current.x;
    const next = Math.max(0, Math.min(1, delta / dragStartRef.current.maxTravel));
    setProgress(next);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    dragStartRef.current = null;
    if (progress >= 0.82) {
      void triggerConfirm();
    } else {
      setProgress(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || status !== "idle") return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      void triggerConfirm();
    }
  };

  const travelPercent = `calc(${progress} * (100% - ${dims.thumb + dims.pad * 2}px))`;

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-disabled={disabled}
      data-tone-slide-size={size}
      data-tone-slide-fill={fill ? "true" : "false"}
      onKeyDown={handleKeyDown}
      style={{ height: dims.trackH }}
      className={toneCn(
        "tone-focus relative flex w-full max-w-[340px] items-center overflow-hidden rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] select-none",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing",
        className
      )}
    >
      {fill && (
        <div
          aria-hidden="true"
          style={{ width: `calc(${dims.thumb + dims.pad * 2}px + ${travelPercent})` }}
          className={toneCn(
            "pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[var(--tone-accent-soft)]",
            !dragging && "transition-[width] duration-300 ease-[var(--tone-ease-spring)]"
          )}
        />
      )}

      <span
        className={toneCn(
          "pointer-events-none relative z-10 w-full text-center font-medium text-[var(--tone-ink-muted)] transition-opacity duration-150",
          dims.text
        )}
        style={{ opacity: status === "idle" ? Math.max(0.25, 1 - progress * 0.9) : 1 }}
      >
        {status === "pending" ? pendingLabel : status === "success" ? successLabel : (children ?? label)}
      </span>

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          width: dims.thumb,
          height: dims.thumb,
          left: dims.pad,
          transform: `translate3d(${travelPercent}, 0, 0) scale(${dragging ? 1.04 : 1})`,
        }}
        className={toneCn(
          "absolute z-20 flex items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)]",
          !dragging && "transition-transform duration-300 ease-[var(--tone-ease-spring-snappy)]"
        )}
      >
        {status === "success" ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M4.5 9.5L7.5 12.5L13.5 6"
              stroke="var(--tone-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5L10.5 8L6 12.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

export type ToneActionButtonState = "idle" | "pending" | "success" | "error";

export interface ToneActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  state?: ToneActionButtonState;
  pendingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  variant?: "primary" | "glass" | "secondary";
}

export const ToneActionButton = React.forwardRef<HTMLButtonElement, ToneActionButtonProps>(
  function ToneActionButton(
    {
      state = "idle",
      pendingLabel = "Working…",
      successLabel = "Done",
      variant = "glass",
      disabled,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const isBusy = state === "pending";
    const label =
      state === "pending" ? pendingLabel : state === "success" ? successLabel : children;

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled || isBusy}
        data-state={state}
        className={toneCn(
          "tone-focus tone-pressable inline-flex h-[var(--tone-control-h)] cursor-pointer items-center justify-center gap-2 rounded-[var(--tone-radius-md)] border px-4 text-[length:var(--tone-text-caption)] font-medium transition-colors duration-[var(--tone-dur-micro)] disabled:cursor-not-allowed disabled:opacity-50",
          variant === "primary"
            ? "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)] hover:bg-[var(--tone-primary-hover)]"
            : variant === "secondary"
              ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)]"
              : "tone-glass-lens text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
          className
        )}
        {...rest}
      >
        <ToneGlassSwap swapKey={state}>{label}</ToneGlassSwap>
      </button>
    );
  }
);
