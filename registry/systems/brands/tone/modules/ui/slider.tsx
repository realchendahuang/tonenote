"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import * as React from "react";
import { toneCn } from "../cn";
import {
  PRESS,
  cssVar,
  glassTokens,
  pressedLens,
  saturate,
  sliderOptics,
  stepSpring,
  toneGlassTheme,
  useGlassCanvas,
  type Spring,
} from "../glass-controls";
import { isToneLiquidOpticsRestricted } from "../liquid-engine";
import { useToneFieldContext, useToneFormError } from "./field";

export type ToneSliderValue = number | [number, number];

export interface ToneSliderProps<T extends ToneSliderValue = number> {
  /** Single scalar or `[min, max]` dual-thumb range value. */
  value?: T;
  defaultValue?: T;
  onValueChange?: (val: T) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: ReadonlyArray<number | { value: number; label?: string }>;
  /** Slider axis orientation (default `"horizontal"`). */
  orientation?: "horizontal" | "vertical";
  /** Visual housing: `"default"` bare track or `"capsule"` tactile floating pill instrument. */
  variant?: "default" | "capsule";
  /** Physical-quantity continuous spectrum gradient on track (`"kelvin"`, `"daylight"`, or CSS gradient). */
  trackGradient?: "none" | "kelvin" | "daylight" | (string & {});
  /** Icon rendered at the low (`min`) end of the capsule (left horizontally, bottom vertically). */
  startIcon?: React.ReactNode;
  /** Icon rendered at the high (`max`) end of the capsule (right horizontally, top vertically). */
  endIcon?: React.ReactNode;
  /** Track length in vertical orientation (px or CSS length, default `168`). */
  length?: number | string;
  tone?: "primary" | "accent";
  label?: string;
  formatValue?: (v: number) => string;
  showValue?: boolean;
  /** Show a floating value bubble above the active thumb(s) while dragging (default `true`). */
  showDragTooltip?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

/**
 * Upstream's hero-slider frame (the numbers the vendored renderer was tuned for): the
 * track is 32 design units tall, the resting thumb is a 132 × 68 white pill and the
 * pressed lens is 245 × 120. See `liquid-glass/controls/glass` and upstream's
 * `RangeSlider`.
 */
const SLIDER_FRAME = {
  trackDesignH: 32,
  trackHeightMd: 12,
  restDesignW: 132,
  restDesignH: 68,
  lensDesignW: 245,
  lensDesignH: 120,
  pressLeadDesign: 22,
  /** The canvas margins around the track, in design units. */
  marginX: 80,
  marginTop: 80,
  marginBottom: 220,
  /** The value spring's speed, and how much the velocity stretches the lens. */
  motionSmoothing: 30,
  motionStretch: 3,
} as const;

function resolveSliderGradient(
  trackGradient: ToneSliderProps["trackGradient"],
  isVertical: boolean
): string | undefined {
  if (!trackGradient || trackGradient === "none") return undefined;
  const dir = isVertical ? "180deg" : "90deg";
  if (trackGradient === "kelvin") {
    return isVertical
      ? `linear-gradient(${dir}, var(--tone-spectrum-cool) 0%, var(--tone-spectrum-mid) 48%, var(--tone-spectrum-warm) 100%)`
      : `linear-gradient(${dir}, var(--tone-spectrum-warm) 0%, var(--tone-spectrum-mid) 50%, var(--tone-spectrum-cool) 100%)`;
  }
  if (trackGradient === "daylight") {
    return isVertical
      ? `linear-gradient(${dir}, var(--tone-spectrum-warm) 0%, var(--tone-spectrum-mid) 100%)`
      : `linear-gradient(${dir}, var(--tone-spectrum-mid) 0%, var(--tone-spectrum-warm) 100%)`;
  }
  return trackGradient;
}

/** Splits a CSS value on its top-level commas (a `rgb()` keeps its own). */
function splitTopLevel(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const c = value[i]!;
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (c === "," && depth === 0) {
      out.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(value.slice(start).trim());
  return out;
}

/**
 * The spectrum gradients the CSS track paints (`kelvin`, `daylight`), built over the
 * very same box so the glass keeps them exactly.
 */
function buildSpectrumGradient(
  ctx: CanvasRenderingContext2D,
  kind: string,
  isVertical: boolean,
  host: HTMLElement | null,
  box: { x: number; y: number; w: number; h: number }
): CanvasGradient | null {
  if (kind !== "kelvin" && kind !== "daylight") return null;
  const warm = cssVar(host, "--tone-spectrum-warm", "#f59e0b");
  const mid = cssVar(host, "--tone-spectrum-mid", "#e4e4e7");
  const cool = cssVar(host, "--tone-spectrum-cool", "#60a5fa");
  const gradient = isVertical
    ? ctx.createLinearGradient(box.x, box.y, box.x, box.y + box.h)
    : ctx.createLinearGradient(box.x, box.y, box.x + box.w, box.y);
  if (kind === "kelvin") {
    if (isVertical) {
      gradient.addColorStop(0, cool);
      gradient.addColorStop(0.48, mid);
      gradient.addColorStop(1, warm);
    } else {
      gradient.addColorStop(0, warm);
      gradient.addColorStop(0.5, mid);
      gradient.addColorStop(1, cool);
    }
    return gradient;
  }
  if (isVertical) {
    gradient.addColorStop(0, warm);
    gradient.addColorStop(1, mid);
  } else {
    gradient.addColorStop(0, mid);
    gradient.addColorStop(1, warm);
  }
  return gradient;
}

/**
 * Turns a computed `linear-gradient(...)` into a canvas gradient over the same box, so
 * the glass track keeps the CSS gradient exactly.
 */
function cssLinearGradient(
  ctx: CanvasRenderingContext2D,
  cssImage: string,
  x: number,
  y: number,
  w: number,
  h: number
): CanvasGradient | null {
  const match = /linear-gradient\(([^()]*(\([^()]*\)[^()]*)*)\)/.exec(cssImage);
  if (!match) return null;
  const parts = splitTopLevel(match[1] ?? "");
  if (parts.length < 2) return null;

  let angle = 90;
  const head = parts[0] ?? "";
  const deg = /^(-?[\d.]+)deg$/.exec(head);
  if (deg) {
    angle = Number(deg[1]);
  } else if (head === "to top") angle = 0;
  else if (head === "to left") angle = 270;
  else if (head === "to bottom") angle = 180;

  const stops = parts.slice(1).map((part) => {
    const at = /^(.*?)\s+(-?[\d.]+)%$/.exec(part);
    if (at) return { color: at[1]!.trim(), pos: Number(at[2]) / 100 };
    return { color: part, pos: null as number | null };
  });

  const rad = (angle * Math.PI) / 180;
  const dx = Math.sin(rad);
  const dy = -Math.cos(rad);
  const len = Math.abs(w * dx) + Math.abs(h * dy);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const gradient = ctx.createLinearGradient(
    cx - (dx * len) / 2,
    cy - (dy * len) / 2,
    cx + (dx * len) / 2,
    cy + (dy * len) / 2
  );
  stops.forEach((stop, i) => {
    const pos = stop.pos ?? (stops.length === 1 ? 0 : i / (stops.length - 1));
    try {
      gradient.addColorStop(Math.min(1, Math.max(0, pos)), stop.color);
    } catch {
      /* An unsupported colour leaves the gradient as it was. */
    }
  });
  return gradient;
}

function ToneSliderInner<T extends ToneSliderValue = number>(
  {
    value: controlledValue,
    defaultValue,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    marks,
    orientation = "horizontal",
    variant = "default",
    trackGradient = "none",
    startIcon,
    endIcon,
    length = 168,
    tone = "accent",
    label,
    formatValue,
    showValue = true,
    showDragTooltip = false,
    disabled: disabledProp,
    id: idProp,
    name,
    "aria-label": ariaLabelProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  }: ToneSliderProps<T>,
  forwardedRef: React.ForwardedRef<HTMLInputElement>
) {
  const fieldCtx = useToneFieldContext();
  const resolvedName = name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const autoId = React.useId();
  const id = idProp ?? fieldCtx?.controlId ?? autoId;
  const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
  const labelId = `${id}-label`;
  const describedBy =
    [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
    undefined;
  const hasError = Boolean(fieldCtx?.invalid) || Boolean(!fieldCtx && formError);

  const [dragging, setDragging] = React.useState(false);
  const [pointerFocused, setPointerFocused] = React.useState(false);
  const [activeThumbIdx, setActiveThumbIdx] = React.useState<number | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<ToneSliderValue>(
    () => (defaultValue !== undefined ? defaultValue : min)
  );
  const isControlled = controlledValue !== undefined;
  const currentValue: ToneSliderValue = isControlled ? controlledValue : uncontrolledValue;
  const isRange = Array.isArray(currentValue);
  const rangePair: [number, number] = isRange
    ? [currentValue[0], currentValue[1]]
    : [min, currentValue];

  const span = max > min ? max - min : 100;
  const toPct = (v: number) => Math.min(100, Math.max(0, ((v - min) / span) * 100));
  const fmt = (v: number) => (formatValue ? formatValue(v) : String(v));

  const normalizedMarks = React.useMemo(() => {
    if (!marks || marks.length === 0 || max <= min) return [];
    return marks
      .map((m) => (typeof m === "number" ? { value: m, label: undefined } : m))
      .filter((m) => Number.isFinite(m.value) && m.value >= min && m.value <= max)
      .map((m) => ({
        ...m,
        pct: ((m.value - min) / (max - min)) * 100,
      }));
  }, [marks, min, max]);

  const hasMarkLabels = normalizedMarks.some((m) => m.label !== undefined);
  const p0 = isRange ? toPct(rangePair[0]) : toPct(currentValue as number);
  const p1 = isRange ? toPct(rangePair[1]) : p0;
  const mergeRangeBubbles = isRange && Math.abs(p1 - p0) < 16;
  const isVertical = orientation === "vertical";
  const isCapsule = variant === "capsule";
  const resolvedGradient = resolveSliderGradient(trackGradient, isVertical);
  const trackLengthStyle = typeof length === "number" ? `${length}px` : length;

  /* ------------------------------------------------------------------
   * The glass: upstream's lens, on upstream's renderer.
   * ------------------------------------------------------------------ */

  const controlRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const indicatorRef = React.useRef<HTMLDivElement | null>(null);
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const sizeRef = React.useRef({ w: 0, h: 0 });

  const glassOn = React.useMemo(
    () => !effectiveDisabled && !isToneLiquidOpticsRestricted(),
    [effectiveDisabled]
  );
  const glassOnRef = React.useRef(glassOn);
  glassOnRef.current = glassOn;

  const stateRef = React.useRef({
    p0,
    p1,
    dragging,
    activeThumbIdx,
    isRange,
    isVertical,
    isCapsule,
    tone,
    trackGradient,
  });
  stateRef.current = {
    p0,
    p1,
    dragging,
    activeThumbIdx,
    isRange,
    isVertical,
    isCapsule,
    tone,
    trackGradient,
  };

  const sim = React.useRef<{ value: Spring; press: Spring; stretch: number }>({
    value: { x: p0 / 100, v: 0 },
    press: { x: 0, v: 0 },
    stretch: 0,
  });

  const unit = SLIDER_FRAME.trackHeightMd / SLIDER_FRAME.trackDesignH;
  const rest = React.useMemo(
    () => ({ w: SLIDER_FRAME.restDesignW, h: SLIDER_FRAME.restDesignH }),
    []
  );
  const lensSize = React.useMemo(
    () => ({ w: SLIDER_FRAME.lensDesignW, h: SLIDER_FRAME.lensDesignH }),
    []
  );
  const optics = React.useMemo(
    () => ({
      ...sliderOptics,
      refraction: sliderOptics.refraction,
      dispersion: sliderOptics.dispersion,
    }),
    []
  );

  const { canvasRef, invalidate } = useGlassCanvas({
    // The canvas is sized by the layout, which is only known after the first paint.
    get width() {
      return sizeRef.current.w + SLIDER_FRAME.marginX * 2 * unit;
    },
    get height() {
      return sizeRef.current.h + (SLIDER_FRAME.marginTop + SLIDER_FRAME.marginBottom) * unit;
    },
    unit,
    cursorLight: true,
    step(dt: number, reduced: boolean) {
      const s = sim.current;
      const st = stateRef.current;
      const target = st.isRange
        ? st.activeThumbIdx === 1
          ? st.p1 / 100
          : st.p0 / 100
        : st.p0 / 100;
      const pressTarget = st.dragging ? 1 : 0;
      if (reduced) {
        s.value = { x: target, v: 0 };
        s.press = { x: pressTarget, v: 0 };
        s.stretch = 0;
        return false;
      }
      const moving = stepSpring(
        s.value,
        target,
        Math.max(SLIDER_FRAME.motionSmoothing, 0.01),
        1,
        dt
      );
      // Velocity-driven squash & stretch.
      const lengthDesign = Math.max((st.isVertical ? sizeRef.current.h : sizeRef.current.w) / unit, 1);
      const speed = s.value.v * lengthDesign;
      const stretch = Math.max(
        -0.04,
        Math.min(0.04, speed * 3e-5 * SLIDER_FRAME.motionStretch)
      );
      s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18);
      const zeta = Math.min(1, Math.max(0.05, 1 - PRESS.zeta));
      const pressing = stepSpring(s.press, pressTarget, PRESS.omega, zeta, dt);
      return moving || pressing || Math.abs(s.stretch) > 1e-4;
    },
    draw(bg: CanvasRenderingContext2D) {
      const st = stateRef.current;
      const s = sim.current;
      const host = wrapRef.current;
      if (!host || !glassOnRef.current) {
        return {
          x: 0,
          y: 0,
          hx: 0.5,
          hy: 0.5,
          radius: 0,
          bevel: 2,
          refract: 0,
          mag: 0,
          disp: 0,
          blurCenter: 0.35,
          blurEdge: 2.2,
          frost: 0,
          rim: 0,
          caustic: 0,
          inner: 0,
          topRefl: 0,
          shadowOpacity: 0,
          shadowSoftness: 34,
          shadowOffset: 22,
          stretchX: 1,
          stretchY: 1,
          shiftX: 0,
        };
      }

      const theme = toneGlassTheme(host);
      const look = glassTokens[theme];
      const w = sizeRef.current.w;
      const h = sizeRef.current.h;
      const trackPx = SLIDER_FRAME.trackHeightMd;
      const offX = SLIDER_FRAME.marginX * unit;
      const offY = SLIDER_FRAME.marginTop * unit;

      // The track's own paint, read off the DOM so the glass matches the CSS exactly.
      const trackEl = trackRef.current;
      const trackBox = st.isVertical
        ? { x: offX + (w - trackPx) / 2, y: offY, w: trackPx, h }
        : { x: offX, y: offY + (h - trackPx) / 2, w, h: trackPx };
      let trackFill: string | CanvasGradient = look.track;
      let accentFill = tone === "accent" ? look.accent : theme === "dark" ? "#fafafa" : "#09090b";
      const trackCss = trackEl ? getComputedStyle(trackEl).backgroundColor : "";
      if (trackCss && trackCss !== "rgba(0, 0, 0, 0)") trackFill = trackCss;
      const accentCss = indicatorRef.current
        ? getComputedStyle(indicatorRef.current).backgroundColor
        : "";
      if (accentCss && accentCss !== "rgba(0, 0, 0, 0)") accentFill = accentCss;
      const spectrum =
        trackGradient === "kelvin" || trackGradient === "daylight" ? trackGradient : "";
      if (resolvedGradient) {
        // The gradient the CSS track paints, over the very same box.
        let gradient: CanvasGradient | null = null;
        if (spectrum) {
          gradient = buildSpectrumGradient(bg, spectrum, isVertical, host, trackBox);
        } else {
          const image = trackEl ? getComputedStyle(trackEl).backgroundImage : "";
          gradient = cssLinearGradient(
            bg,
            image && image !== "none" ? image : resolvedGradient,
            trackBox.x,
            trackBox.y,
            trackBox.w,
            trackBox.h
          );
        }
        if (gradient) trackFill = gradient;
      }

      // The track and the fill, both beneath the glass.
      if (st.isVertical) {
        const tx = offX + (w - trackPx) / 2;
        const fillTop = h * (1 - s.value.x);
        bg.save();
        bg.translate(offX, offY);
        bg.beginPath();
        bg.roundRect(tx - offX, 0, trackPx, h, trackPx / 2);
        bg.fillStyle = trackFill;
        bg.fill();
        bg.beginPath();
        bg.roundRect(tx - offX, fillTop, trackPx, h - fillTop, trackPx / 2);
        bg.fillStyle = accentFill;
        bg.fill();
        bg.restore();
      } else {
        const ty = (h - trackPx) / 2;
        const fillEnd = st.isRange
          ? (st.p1 / 100) * w
          : s.value.x * w;
        const fillStart = st.isRange ? (st.p0 / 100) * w : 0;
        bg.save();
        bg.translate(offX, offY);
        bg.beginPath();
        bg.roundRect(0, ty, w, trackPx, trackPx / 2);
        bg.fillStyle = trackFill;
        bg.fill();
        bg.beginPath();
        bg.roundRect(fillStart, ty, Math.max(trackPx, fillEnd - fillStart), trackPx, trackPx / 2);
        bg.fillStyle = accentFill;
        bg.fill();
        bg.restore();
      }

      // The other thumb of a range slider: the glass lens stands for the active one, so
      // the other is painted into the layer beneath the glass.
      if (st.isRange) {
        const other = st.activeThumbIdx === 1 ? st.p0 / 100 : st.p1 / 100;
        const cx = st.isVertical ? w / 2 : other * w;
        const cy = st.isVertical ? h * (1 - other) : h / 2;
        bg.save();
        bg.translate(offX, offY);
        bg.beginPath();
        bg.arc(cx, cy, 9, 0, Math.PI * 2);
        bg.fillStyle = theme === "dark" ? "#eaecf0" : "#ffffff";
        bg.fill();
        bg.restore();
      }

      // The lens: a white pill at rest that swells into clear glass while it is held.
      const lens = pressedLens(s.press.x, rest, lensSize, 1, optics);
      const pc = saturate(s.press.x);
      const lengthDesign = Math.max((st.isVertical ? h : w) / unit, 1);
      const inset = lens.hy * (1 - 0.44 * pc);
      const lead = SLIDER_FRAME.pressLeadDesign * pc;
      const raw = s.value.x * lengthDesign - lead;
      const clamped = Math.min(lengthDesign - inset, Math.max(inset, raw));
      const lensX = st.isVertical ? w / 2 : clamped * unit;
      const lensY = st.isVertical ? (lengthDesign - clamped) * unit : h / 2;

      if (!host.dataset.toneSliderReady) host.dataset.toneSliderReady = "true";
      return {
        ...lens,
        x: SLIDER_FRAME.marginX + lensX / unit,
        y: SLIDER_FRAME.marginTop + lensY / unit,
        stretchX: 1 + Math.abs(s.stretch),
        stretchY: 1 - Math.abs(s.stretch) * 0.45,
        shiftX: st.isVertical ? 0 : s.stretch * -60,
        // The resting thumb is a white pill in both themes; it turns to glass only while held.
        frostCenter: "#ffffff",
        frostEdge: "#e9ebef",
      };
    },
  });

  // The control's box follows the layout.
  React.useEffect(() => {
    const control = controlRef.current;
    if (!control) return;
    const update = () => {
      sizeRef.current = { w: control.offsetWidth, h: control.offsetHeight };
      // The renderer sizes its drawing buffer from the spec: it has to redraw.
      invalidate();
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(control);
    return () => observer.disconnect();
  }, [invalidate]);

  // The canvas is the lens' own surface: it reaches past the track so the lens and its
  // shadow have room.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const place = () => {
      const w = sizeRef.current.w;
      const h = sizeRef.current.h;
      canvas.style.width = `${w + SLIDER_FRAME.marginX * 2 * unit}px`;
      canvas.style.height = `${h + (SLIDER_FRAME.marginTop + SLIDER_FRAME.marginBottom) * unit}px`;
      canvas.style.left = `${-SLIDER_FRAME.marginX * unit}px`;
      canvas.style.top = `${-SLIDER_FRAME.marginTop * unit}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    if (controlRef.current) observer.observe(controlRef.current);
    return () => observer.disconnect();
  }, [unit, canvasRef]);

  React.useEffect(() => {
    if (!dragging) return;
    const stop = () => {
      setDragging(false);
      setActiveThumbIdx(null);
    };
    window.addEventListener("pointerup", stop, { passive: true });
    window.addEventListener("pointercancel", stop, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [dragging]);

  const dragBubbleCls =
    "tone-glass-floating tone-tabular absolute rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[length:var(--tone-text-xs)] font-semibold whitespace-nowrap text-[var(--tone-ink)]";

  const sliderRoot = (
    <div
      ref={wrapRef}
      style={isVertical ? { height: trackLengthStyle } : undefined}
      className={toneCn(
        "relative flex items-center justify-center overflow-visible",
        isVertical ? "w-9" : "h-9 w-full"
      )}
    >
      <BaseSlider.Root
        orientation={orientation}
        value={isRange ? rangePair : (currentValue as number)}
        min={min}
        max={max}
        step={step}
        disabled={effectiveDisabled}
        name={resolvedName}
        onValueChange={(next) => {
          if (isRange) {
            const arr = Array.isArray(next) ? next : [rangePair[0], next];
            const a = typeof arr[0] === "number" && Number.isFinite(arr[0]) ? arr[0] : rangePair[0];
            const b = typeof arr[1] === "number" && Number.isFinite(arr[1]) ? arr[1] : rangePair[1];
            const pair: [number, number] = a <= b ? [a, b] : [b, a];
            if (!isControlled) setUncontrolledValue(pair);
            onValueChange?.(pair as T);
          } else {
            const v = Array.isArray(next) ? next[0] : next;
            if (typeof v === "number" && Number.isFinite(v)) {
              if (!isControlled) setUncontrolledValue(v);
              onValueChange?.(v as T);
            }
          }
        }}
        className={isVertical ? "flex h-full flex-col items-center" : "w-full"}
      >
        <BaseSlider.Control
          ref={controlRef}
          onPointerDown={() => {
            if (!effectiveDisabled) {
              setPointerFocused(true);
              setDragging(true);
            }
          }}
          onPointerUp={() => {
            setDragging(false);
            setActiveThumbIdx(null);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setActiveThumbIdx(null);
          }}
          onKeyDown={() => setPointerFocused(false)}
          onBlur={() => setPointerFocused(false)}
          style={isVertical ? { height: "100%" } : undefined}
          className={toneCn(
            "tone-slider-input group/slider relative flex touch-none items-center justify-center select-none",
            isVertical ? "w-11 flex-col py-1" : "h-12 w-full",
            effectiveDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          <canvas
            ref={canvasRef}
            data-tone-glass-skip=""
            aria-hidden="true"
            style={{
              position: "absolute",
              zIndex: 15,
              maxWidth: "none",
              pointerEvents: "none",
              width: 0,
              height: 0,
            }}
          />
          {showDragTooltip && dragging && !effectiveDisabled && (
            <div
              aria-hidden="true"
              className={toneCn(
                "pointer-events-none absolute z-20",
                isVertical ? "inset-y-0 -left-3" : "inset-x-0 -top-8"
              )}
            >
              {isRange ? (
                mergeRangeBubbles ? (
                  <span
                    style={
                      isVertical
                        ? { bottom: `${(p0 + p1) / 2}%` }
                        : { left: `${(p0 + p1) / 2}%` }
                    }
                    className={toneCn(
                      dragBubbleCls,
                      isVertical ? "right-0 translate-y-1/2" : "-translate-x-1/2"
                    )}
                  >
                    {fmt(rangePair[0])} – {fmt(rangePair[1])}
                  </span>
                ) : (
                  <>
                    <span
                      style={isVertical ? { bottom: `${p0}%` } : { left: `${p0}%` }}
                      className={toneCn(
                        dragBubbleCls,
                        isVertical ? "right-0 translate-y-1/2" : "-translate-x-1/2"
                      )}
                    >
                      {fmt(rangePair[0])}
                    </span>
                    <span
                      style={isVertical ? { bottom: `${p1}%` } : { left: `${p1}%` }}
                      className={toneCn(
                        dragBubbleCls,
                        isVertical ? "right-0 translate-y-1/2" : "-translate-x-1/2"
                      )}
                    >
                      {fmt(rangePair[1])}
                    </span>
                  </>
                )
              ) : (
                <span
                  style={isVertical ? { bottom: `${p0}%` } : { left: `${p0}%` }}
                  className={toneCn(
                    dragBubbleCls,
                    isVertical ? "right-0 translate-y-1/2" : "-translate-x-1/2"
                  )}
                >
                  {fmt(currentValue as number)}
                </span>
              )}
            </div>
          )}

          <BaseSlider.Track
            ref={trackRef}
            style={resolvedGradient ? { backgroundImage: resolvedGradient } : undefined}
            className={toneCn(
              "relative overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-switch-track)] transition-shadow [[data-tone-slider-ready='true']_&]:opacity-0",
              !dragging &&
                !pointerFocused &&
                "group-has-[:focus-visible]/slider:ring-2 group-has-[:focus-visible]/slider:ring-[var(--tone-control-accent,#3291ff)] group-has-[:focus-visible]/slider:ring-offset-2",
              isVertical ? "h-full w-3" : "h-3 w-full",
              hasError && "ring-1 ring-[var(--tone-danger)]"
            )}
          >
            {!resolvedGradient && (
              <BaseSlider.Indicator
                ref={indicatorRef}
                className={toneCn(
                  "rounded-[var(--tone-radius-pill)]",
                  isVertical ? "w-full" : "h-full",
                  tone === "accent"
                    ? "bg-[var(--tone-control-accent,#3291ff)]"
                    : "bg-[var(--tone-primary)]"
                )}
              />
            )}
          </BaseSlider.Track>

          {isRange ? (
            <>
              <BaseSlider.Thumb
                index={0}
                id={id}
                inputRef={forwardedRef}
                aria-label={ariaLabelProp ? `${ariaLabelProp} min` : undefined}
                aria-describedby={describedBy}
                aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
                data-dragging={dragging && (activeThumbIdx === 0 || activeThumbIdx === null) ? "true" : undefined}
                data-orientation={orientation}
                data-tone={tone}
                onPointerDown={() => {
                  setPointerFocused(true);
                  setActiveThumbIdx(0);
                }}
                onKeyDown={() => setPointerFocused(false)}
                onBlur={() => {
                  setPointerFocused(false);
                  setDragging(false);
                  setActiveThumbIdx(null);
                }}
                className={toneCn(
                  "tone-slider-thumb origin-center rounded-full outline-none [&_input]:outline-none [[data-tone-slider-ready='true']_&]:opacity-0",
                  isVertical && isCapsule ? "h-5 w-4" : "h-[18px] w-[18px]"
                )}
              />
              <BaseSlider.Thumb
                index={1}
                aria-label={ariaLabelProp ? `${ariaLabelProp} max` : undefined}
                aria-describedby={describedBy}
                aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
                data-dragging={dragging && (activeThumbIdx === 1 || activeThumbIdx === null) ? "true" : undefined}
                data-orientation={orientation}
                data-tone={tone}
                onPointerDown={() => {
                  setPointerFocused(true);
                  setActiveThumbIdx(1);
                }}
                onKeyDown={() => setPointerFocused(false)}
                onBlur={() => {
                  setPointerFocused(false);
                  setDragging(false);
                  setActiveThumbIdx(null);
                }}
                className={toneCn(
                  "tone-slider-thumb origin-center rounded-full outline-none [&_input]:outline-none [[data-tone-slider-ready='true']_&]:opacity-0",
                  isVertical && isCapsule ? "h-5 w-4" : "h-[18px] w-[18px]"
                )}
              />
            </>
          ) : (
            <BaseSlider.Thumb
              id={id}
              inputRef={forwardedRef}
              aria-label={ariaLabelProp}
              aria-describedby={describedBy}
              aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
              data-dragging={dragging ? "true" : undefined}
              data-orientation={orientation}
              data-tone={tone}
              onPointerDown={() => setPointerFocused(true)}
              onKeyDown={() => setPointerFocused(false)}
              onBlur={() => {
                setPointerFocused(false);
                setDragging(false);
              }}
              className={toneCn(
                "tone-slider-thumb origin-center rounded-full outline-none [&_input]:outline-none [[data-tone-slider-ready='true']_&]:opacity-0",
                isVertical && isCapsule ? "h-5 w-4" : "h-[18px] w-[18px]"
              )}
            />
          )}
        </BaseSlider.Control>
      </BaseSlider.Root>
    </div>
  );

  if (isCapsule) {
    return (
      <div
        className={toneCn(
          isVertical ? "inline-flex flex-col items-center gap-2" : "w-full min-w-0 space-y-2",
          className
        )}
      >
        {(label || (showValue && !isVertical)) && (
          <div
            className={toneCn(
              "flex items-center gap-2 text-[length:var(--tone-text-sm)]",
              isVertical ? "justify-center" : "justify-between"
            )}
          >
            {label ? (
              <label id={labelId} htmlFor={id} className="font-medium text-[var(--tone-ink)]">
                {label}
              </label>
            ) : (
              <span />
            )}
            {showValue && !isVertical && (
              <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                {isRange
                  ? `${fmt(rangePair[0])} – ${fmt(rangePair[1])}`
                  : fmt(currentValue as number)}
              </span>
            )}
          </div>
        )}
        <div
          className={toneCn(
            "inline-flex items-center justify-center overflow-visible rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-black/[0.045] dark:bg-white/[0.06]",
            isVertical ? "flex-col gap-2.5 px-2.5 py-3" : "w-full gap-3 px-3.5 py-2"
          )}
        >
          {isVertical ? (
            <>
              {endIcon && (
                <span aria-hidden="true" className="shrink-0 text-[var(--tone-ink-muted)]">
                  {endIcon}
                </span>
              )}
              {sliderRoot}
              {startIcon && (
                <span aria-hidden="true" className="shrink-0 text-[var(--tone-ink-muted)]">
                  {startIcon}
                </span>
              )}
            </>
          ) : (
            <>
              {startIcon && (
                <span aria-hidden="true" className="shrink-0 text-[var(--tone-ink-muted)]">
                  {startIcon}
                </span>
              )}
              <div className="min-w-0 flex-1">{sliderRoot}</div>
              {endIcon && (
                <span aria-hidden="true" className="shrink-0 text-[var(--tone-ink-muted)]">
                  {endIcon}
                </span>
              )}
            </>
          )}
        </div>
        {showValue && isVertical && (
          <span className="tone-tabular text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
            {isRange ? `${fmt(rangePair[0])} – ${fmt(rangePair[1])}` : fmt(currentValue as number)}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={toneCn(
        isVertical ? "inline-flex flex-col items-center gap-2" : "w-full min-w-0 space-y-2",
        className
      )}
    >
      {(label || showValue) && (
        <div
          className={toneCn(
            "flex items-center gap-2 text-[length:var(--tone-text-sm)]",
            isVertical ? "justify-center" : "justify-between"
          )}
        >
          {label ? (
            <label id={labelId} htmlFor={id} className="font-medium text-[var(--tone-ink)]">
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {isRange
                ? `${fmt(rangePair[0])} – ${fmt(rangePair[1])}`
                : fmt(currentValue as number)}
            </span>
          )}
        </div>
      )}
      {sliderRoot}
      {!isVertical && normalizedMarks.length > 0 && (
        <div
          aria-hidden="true"
          className={toneCn("relative w-full select-none", hasMarkLabels ? "h-5" : "h-2")}
        >
          {normalizedMarks.map((mark) => {
            const passed = isRange
              ? mark.value >= rangePair[0] && mark.value <= rangePair[1]
              : (currentValue as number) >= mark.value;
            return (
              <div
                key={mark.value}
                style={{ left: `${mark.pct}%` }}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-0.5"
              >
                <span
                  className={toneCn(
                    "block h-1.5 w-px transition-colors duration-[var(--tone-dur-micro)]",
                    passed ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border-strong)]"
                  )}
                />
                {mark.label !== undefined && (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={toneCn(
                      "tone-tabular text-[length:var(--tone-text-2xs)] leading-none whitespace-nowrap",
                      passed ? "font-medium text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                    )}
                  >
                    {mark.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const ToneSlider = React.forwardRef(ToneSliderInner) as <
  T extends ToneSliderValue = number,
>(
  props: ToneSliderProps<T> & { ref?: React.Ref<HTMLInputElement> }
) => React.ReactElement;

export const Slider = ToneSlider;
export type SliderProps<T extends ToneSliderValue = number> = ToneSliderProps<T>;
export type SliderValue = ToneSliderValue;
