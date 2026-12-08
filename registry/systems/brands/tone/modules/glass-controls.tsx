"use client";

/**
 * Glass form controls on the vendored upstream WebGL2 renderer.
 *
 * Upstream's own controls (`liquid-glass/controls/Switch.tsx`, `RangeSlider.tsx`,
 * `Checkbox.tsx`) build on `@ui-sdk/react`. Tone UI builds on `@base-ui/react`
 * instead, so the behaviour — role, keyboard, the hidden input a form reads — comes
 * from Base UI, while the glass is upstream's: its renderer, its physics and every
 * number in it are used unchanged.
 *
 * The numbers below are upstream's: `controls/glass/tokens.ts` for the colours,
 * `controls/glass/physics.ts` for the springs and the pressed-lens morph, and the
 * hero-slider parameters each control was designed around.
 *
 * Without WebGL2 (or when the visitor asked for less transparency, more contrast or
 * forced colours) nothing is painted and the DOM keeps its plain CSS look.
 */

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { toneCn } from "./cn";
import { isToneLiquidOpticsRestricted } from "./liquid-engine";
import { drawTrack, roundRect, scaleOptics } from "./liquid-glass/controls/glass/draw";
import {
  PRESS,
  pressedLens,
  saturate,
  sliderOptics,
  stepSpring,
  type Spring,
} from "./liquid-glass/controls/glass/physics";
import {
  glassTokens,
  type GlassThemeName,
  type GlassTokens,
} from "./liquid-glass/controls/glass/tokens";
import { useGlassCanvas } from "./liquid-glass/controls/glass/useGlassCanvas";

/* ==========================================================================
 * Upstream's vendored renderer, re-exported by name.
 *
 * `modules/ui/*` are separate registry items: they may not reach into
 * `./liquid-glass/**` themselves, so every vendored symbol the UI controls need is
 * re-exported here (the bundler inlines the vendored part into this scope).
 * ========================================================================== */

export { drawTrack, roundRect, scaleOptics } from "./liquid-glass/controls/glass/draw";
export {
  PRESS,
  pressedLens,
  saturate,
  sliderOptics,
  stepSpring,
  type GlassOptics,
  type LensState,
  type Spring,
} from "./liquid-glass/controls/glass/physics";
export {
  glassTokens,
  type GlassThemeName,
  type GlassTokens,
} from "./liquid-glass/controls/glass/tokens";
export { useGlassCanvas } from "./liquid-glass/controls/glass/useGlassCanvas";
export type { GlassViewSpec } from "./liquid-glass/controls/glass/runtime";

/* ==========================================================================
 * Upstream's numbers
 * ========================================================================== */

/** The hero slider's design units (upstream `RangeSlider` + `params.ts`). */
export const TONE_LIQUID_SLIDER_SPEC = {
  /** The track is 32 design units tall in the hero slider's frame. */
  trackDesignH: 32,
  /** The `md` track is 12 CSS px tall. */
  trackHeightMd: 12,
  /** The resting white pill. */
  restDesignW: 132,
  restDesignH: 68,
  /** The pressed lens. */
  lensDesignW: 245,
  lensDesignH: 120,
  /** The lens leads the value by 22 design units. */
  pressLeadDesign: 22,
  refract: 37,
  bevel: 62,
  magnify: 0,
  dispersion: 0.12,
  shiftXFactor: -60,
  /** The canvas margins around the track. */
  marginX: 80,
  marginTop: 80,
  marginBottom: 220,
  /** The value spring's speed, and how much the velocity stretches the lens. */
  motionSmoothing: 30,
  motionStretch: 3,
} as const;

/** Upstream `Switch`: a 60-unit-tall track with a 51-unit frosted knob. */
export const TONE_LIQUID_SWITCH_SPEC = {
  /** The track, in design units. */
  trackW: 137,
  trackH: 60,
  /** The frosted knob. */
  knobW: 81,
  knobH: 51,
  /** The knob's inset in the track. */
  pad: 4.5,
  /** The knob's travel between the two ends. */
  travel: 47,
  /** The canvas margins around the track. */
  marginX: 60,
  marginTop: 50,
  marginBottom: 130,
  /** The track's height in CSS px, per size. */
  heights: { sm: 22, md: 28, lg: 36 },
  /** The knob swells to 1.55x while it is held. */
  heldScale: 1.55,
  refract: 26,
  dispersion: 0.12,
  /** How little the knob bounces when it settles. */
  knobBounce: 0.3,
  /** A flick: let go while the knob still moves at least `speed` px per ms. */
  flickSpeed: 0.11,
  flickWindowMs: 80,
} as const;

/** Upstream `Checkbox`: a 100-unit glass cap over a recessed box. */
export const TONE_LIQUID_CAP_SPEC = {
  /** The cap is drawn in a 100-unit box. */
  boxDesign: 100,
  /** The recessed well, in CSS px, per size. */
  boxSizes: { sm: 18, md: 22, lg: 28 },
  /** The default well. */
  defaultBoxPx: 22,
  /** The cap overhangs the well and bends it at rest too. */
  capOverhang: 1.2,
  /** The cap swells while it is held. */
  pressSwell: 1.18,
  /** How much of the resting refraction the well keeps. */
  restBend: 0.55,
  /** The well's corner radius, in design units. */
  radius: 30,
  /** The canvas margins around the well. */
  marginX: 40,
  marginTop: 40,
  marginBottom: 120,
  /** The fill spring (upstream: omega 18, zeta 1). */
  fillSpring: { omega: 18, zeta: 1 },
} as const;

/* ==========================================================================
 * Shared helpers
 * ========================================================================== */

/**
 * Tone UI's dark mode lives on `.dark`, `[data-theme="dark"]`,
 * `[data-tn-mode="dark"]` or `[data-tone-mode="dark"]`; upstream's renderer only
 * knows `data-theme` and a `dark` class on `<html>`.
 */
export function toneGlassTheme(el: HTMLElement | null): GlassThemeName {
  if (!el || typeof el.closest !== "function") return "light";
  const dark = el.closest(
    '.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]'
  );
  return dark ? "dark" : "light";
}

/** Reads a CSS custom property off an element, falling back to upstream's token. */
export function cssVar(el: HTMLElement | null, name: string, fallback: string): string {
  if (!el || typeof window === "undefined") return fallback;
  try {
    const value = getComputedStyle(el).getPropertyValue(name).trim();
    return value || fallback;
  } catch {
    return fallback;
  }
}

/**
 * The glass may only be drawn when the visitor did not ask for less transparency, more
 * contrast or forced colours. Without it the DOM keeps its plain CSS look.
 */
function toneGlassEnabled(disabled: boolean): boolean {
  return !disabled && !isToneLiquidOpticsRestricted();
}

/** A lens that draws nothing, for the frames where the glass is switched off. */
const BLANK_LENS = {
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
} as const;

/* ==========================================================================
 * useToneLiquidCap — the domed crystal cap over a recessed well
 * ========================================================================== */

export interface ToneLiquidCapOptions {
  /** Checked state (animates the spring-drawn mark underneath the crystal cap). */
  checked: boolean;
  /** Optional indeterminate dash state. */
  indeterminate?: boolean;
  /** Pressed pointer/keyboard state (swells the clear crystal cap). */
  pressed?: boolean;
  /** Disable the WebGL2 cap and preserve the crisp DOM fallback. */
  disabled?: boolean;
  /** Recessed well size in CSS px (default `22`; the cap overhangs it by `1.2x`). */
  boxSize?: number;
  /** Optional active well fill color CSS value (defaults to the kit's blue). */
  accentColor?: string;
}

export interface ToneLiquidCapResult {
  hostRef: React.RefObject<HTMLSpanElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

/**
 * A reusable glass cap over a recessed well, exactly as upstream draws it: the well and
 * the mark sit under the glass, the cap overhangs the well and swells while it is held.
 * The caller renders the `<canvas>` with the returned `canvasRef`; the hook sizes and
 * places it.
 */
export function useToneLiquidCap({
  checked,
  indeterminate = false,
  pressed = false,
  disabled = false,
  boxSize = TONE_LIQUID_CAP_SPEC.defaultBoxPx,
  accentColor,
}: ToneLiquidCapOptions): ToneLiquidCapResult {
  const hostRef = React.useRef<HTMLSpanElement | null>(null);
  const stateRef = React.useRef({ checked, indeterminate, pressed, accentColor });
  stateRef.current = { checked, indeterminate, pressed, accentColor };

  const unit = boxSize / TONE_LIQUID_CAP_SPEC.boxDesign;
  const canvasW =
    (TONE_LIQUID_CAP_SPEC.boxDesign + TONE_LIQUID_CAP_SPEC.marginX * 2) * unit;
  const canvasH =
    (TONE_LIQUID_CAP_SPEC.boxDesign +
      TONE_LIQUID_CAP_SPEC.marginTop +
      TONE_LIQUID_CAP_SPEC.marginBottom) *
    unit;

  const sim = React.useRef<{ fill: Spring; press: Spring }>({
    fill: { x: checked || indeterminate ? 1 : 0, v: 0 },
    press: { x: 0, v: 0 },
  });

  const glassOn = React.useMemo(() => toneGlassEnabled(disabled), [disabled]);
  const glassOnRef = React.useRef(glassOn);
  glassOnRef.current = glassOn;

  const { canvasRef } = useGlassCanvas({
    width: canvasW,
    height: canvasH,
    unit,
    cursorLight: true,
    step(dt: number, reduced: boolean) {
      const s = sim.current;
      const on = stateRef.current.checked || stateRef.current.indeterminate;
      if (reduced) {
        s.fill = { x: on ? 1 : 0, v: 0 };
        s.press = { x: stateRef.current.pressed ? 1 : 0, v: 0 };
        return false;
      }
      const a = stepSpring(
        s.fill,
        on ? 1 : 0,
        TONE_LIQUID_CAP_SPEC.fillSpring.omega,
        TONE_LIQUID_CAP_SPEC.fillSpring.zeta,
        dt
      );
      const b = stepSpring(
        s.press,
        stateRef.current.pressed ? 1 : 0,
        PRESS.omega,
        PRESS.zeta,
        dt
      );
      return a || b;
    },
    draw(bg: CanvasRenderingContext2D, _fg: CanvasRenderingContext2D, tokens: GlassTokens) {
      const host = hostRef.current;
      const s = sim.current;
      if (!host || !glassOnRef.current) return { ...BLANK_LENS };

      const theme = toneGlassTheme(host);
      const look = glassTokens[theme];
      const x = TONE_LIQUID_CAP_SPEC.marginX * unit;
      const y = TONE_LIQUID_CAP_SPEC.marginTop * unit;
      const designRadius = TONE_LIQUID_CAP_SPEC.radius;
      const pxRadius = (designRadius / TONE_LIQUID_CAP_SPEC.boxDesign) * boxSize;

      // The recessed well, the accent fill and the mark — all beneath the glass.
      roundRect(bg, x, y, boxSize, boxSize, pxRadius);
      bg.fillStyle = look.well;
      bg.fill();
      const p = saturate(s.fill.x);
      if (p > 0) {
        bg.save();
        bg.globalAlpha = p;
        roundRect(bg, x, y, boxSize, boxSize, pxRadius);
        bg.fillStyle = stateRef.current.accentColor ?? look.accent;
        bg.fill();
        drawCapMark(
          bg,
          p,
          x + boxSize / 2,
          y + boxSize / 2,
          boxSize,
          stateRef.current.indeterminate
        );
        bg.restore();
      }

      // The cap overhangs the well and bends it at rest too, so the glass always reads
      // as glass.
      const scaled = scaleOptics(
        sliderOptics,
        (TONE_LIQUID_CAP_SPEC.boxDesign *
          TONE_LIQUID_CAP_SPEC.capOverhang *
          TONE_LIQUID_CAP_SPEC.pressSwell) /
          120
      );
      const optics = {
        ...scaled,
        restRefraction: scaled.refraction * TONE_LIQUID_CAP_SPEC.restBend,
        cornerRadius:
          designRadius * TONE_LIQUID_CAP_SPEC.capOverhang * TONE_LIQUID_CAP_SPEC.pressSwell,
      };
      const lens = pressedLens(
        s.press.x,
        { w: TONE_LIQUID_CAP_SPEC.boxDesign * TONE_LIQUID_CAP_SPEC.capOverhang, h: TONE_LIQUID_CAP_SPEC.boxDesign * TONE_LIQUID_CAP_SPEC.capOverhang },
        {
          w:
            TONE_LIQUID_CAP_SPEC.boxDesign *
            TONE_LIQUID_CAP_SPEC.capOverhang *
            TONE_LIQUID_CAP_SPEC.pressSwell,
          h:
            TONE_LIQUID_CAP_SPEC.boxDesign *
            TONE_LIQUID_CAP_SPEC.capOverhang *
            TONE_LIQUID_CAP_SPEC.pressSwell,
        },
        0,
        optics
      );
      lens.radius = designRadius * (lens.hy / (TONE_LIQUID_CAP_SPEC.boxDesign / 2));

      // The first painted frame means the glass is really there.
      if (!host.dataset.toneCapReady) host.dataset.toneCapReady = "true";

      return {
        ...lens,
        x: TONE_LIQUID_CAP_SPEC.marginX + TONE_LIQUID_CAP_SPEC.boxDesign / 2,
        y: TONE_LIQUID_CAP_SPEC.marginTop + TONE_LIQUID_CAP_SPEC.boxDesign / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
      };
    },
  });

  // The canvas is the cap's own surface: it reaches past the well so the overhang and
  // the shadow have room.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.width = `${canvasW}px`;
    canvas.style.height = `${canvasH}px`;
    canvas.style.left = `${-TONE_LIQUID_CAP_SPEC.marginX * unit}px`;
    canvas.style.top = `${-TONE_LIQUID_CAP_SPEC.marginTop * unit}px`;
    canvas.style.display = glassOn ? "" : "none";
    if (!glassOn && hostRef.current) delete hostRef.current.dataset.toneCapReady;
  }, [canvasW, canvasH, unit, glassOn, canvasRef]);

  return { hostRef, canvasRef };
}

/** The check stroke draws itself in as the fill arrives; the dash does the same. */
function drawCapMark(
  ctx: CanvasRenderingContext2D,
  progress: number,
  cx: number,
  cy: number,
  box: number,
  indeterminate: boolean
) {
  if (progress <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = Math.max(2, box * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (indeterminate) {
    const half = box * 0.22 * progress;
    ctx.beginPath();
    ctx.moveTo(cx - half, cy);
    ctx.lineTo(cx + half, cy);
    ctx.stroke();
    ctx.restore();
    return;
  }
  const points: Array<[number, number]> = [
    [-0.27, 0.02],
    [-0.08, 0.2],
    [0.29, -0.2],
  ].map(([px, py]) => [cx + px * box, cy + py * box]);
  const l1 = Math.hypot(points[1][0] - points[0][0], points[1][1] - points[0][1]);
  const l2 = Math.hypot(points[2][0] - points[1][0], points[2][1] - points[1][1]);
  const total = l1 + l2;
  ctx.setLineDash([total, total]);
  ctx.lineDashOffset = total * (1 - progress);
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  ctx.lineTo(points[1][0], points[1][1]);
  ctx.lineTo(points[2][0], points[2][1]);
  ctx.stroke();
  ctx.restore();
}

/* ==========================================================================
 * ToneLiquidSlider — Base UI slider on upstream's lens
 * ========================================================================== */

export interface ToneLiquidSliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  tone?: "primary" | "accent";
  disabled?: boolean;
  className?: string;
}

/**
 * A range slider on upstream's glass: the thumb is a white pill at rest and swells into
 * a clear lens while it is held, leading the value so the fill's edge curves across the
 * optical bevel.
 */
export function ToneLiquidSlider({
  value: controlledValue,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = true,
  tone = "accent",
  disabled = false,
  className = "",
}: ToneLiquidSliderProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const [dragging, setDragging] = React.useState(false);
  const val = controlledValue !== undefined ? controlledValue : uncontrolled;
  const fraction = max > min ? saturate((val - min) / (max - min)) : 0;

  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const stateRef = React.useRef({ fraction, dragging });
  stateRef.current = { fraction, dragging };

  const unit = TONE_LIQUID_SLIDER_SPEC.trackHeightMd / TONE_LIQUID_SLIDER_SPEC.trackDesignH;
  const areaW = React.useRef(0);
  const areaH = 48;

  const sim = React.useRef<{ value: Spring; press: Spring; stretch: number; pressed: boolean }>({
    value: { x: fraction, v: 0 },
    press: { x: 0, v: 0 },
    stretch: 0,
    pressed: false,
  });

  const glassOn = React.useMemo(() => toneGlassEnabled(disabled), [disabled]);
  const glassOnRef = React.useRef(glassOn);
  glassOnRef.current = glassOn;

  const optics = React.useMemo(
    () => ({
      ...sliderOptics,
      refraction: TONE_LIQUID_SLIDER_SPEC.refract,
      dispersion: TONE_LIQUID_SLIDER_SPEC.dispersion,
    }),
    []
  );

  const rest = React.useMemo(
    () => ({ w: TONE_LIQUID_SLIDER_SPEC.restDesignW, h: TONE_LIQUID_SLIDER_SPEC.restDesignH }),
    []
  );
  const lensSize = React.useMemo(
    () => ({ w: TONE_LIQUID_SLIDER_SPEC.lensDesignW, h: TONE_LIQUID_SLIDER_SPEC.lensDesignH }),
    []
  );

  const { canvasRef, invalidate } = useGlassCanvas({
    // The canvas is sized by the layout, which is only known after the first paint.
    get width() {
      return areaW.current + TONE_LIQUID_SLIDER_SPEC.marginX * 2 * unit;
    },
    get height() {
      return (TONE_LIQUID_SLIDER_SPEC.marginTop + TONE_LIQUID_SLIDER_SPEC.marginBottom) * unit;
    },
    unit,
    cursorLight: true,
    step(dt: number, reduced: boolean) {
      const s = sim.current;
      const pressTarget = s.pressed ? 1 : 0;
      const target = stateRef.current.fraction;
      if (reduced) {
        s.value = { x: target, v: 0 };
        s.press = { x: pressTarget, v: 0 };
        s.stretch = 0;
        return false;
      }
      const moving = stepSpring(
        s.value,
        target,
        Math.max(TONE_LIQUID_SLIDER_SPEC.motionSmoothing, 0.01),
        1,
        dt
      );
      // Velocity-driven squash & stretch.
      const speed = s.value.v * Math.max(areaW.current, 1);
      const stretch = Math.max(
        -0.04,
        Math.min(0.04, speed * 3e-5 * TONE_LIQUID_SLIDER_SPEC.motionStretch)
      );
      s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18);
      const zeta = Math.min(1, Math.max(0.05, 1 - PRESS.zeta));
      const pressing = stepSpring(s.press, pressTarget, PRESS.omega, zeta, dt);
      return moving || pressing || Math.abs(s.stretch) > 1e-4;
    },
    draw(bg: CanvasRenderingContext2D, _fg: CanvasRenderingContext2D, tokens: GlassTokens) {
      const host = hostRef.current;
      const s = sim.current;
      if (!host || !glassOnRef.current) return { ...BLANK_LENS };
      const theme = toneGlassTheme(host);
      const look = glassTokens[theme];
      const length = Math.max(areaW.current / unit, 1);

      drawTrack(bg, {
        x: TONE_LIQUID_SLIDER_SPEC.marginX * unit,
        y: TONE_LIQUID_SLIDER_SPEC.marginTop * unit,
        length: areaW.current,
        height: TONE_LIQUID_SLIDER_SPEC.trackDesignH * unit,
        fillEnd: (TONE_LIQUID_SLIDER_SPEC.marginX + s.value.x * length) * unit,
        track: look.track,
        accent: tone === "accent" ? look.accent : look.text,
      });

      const lens = pressedLens(s.press.x, rest, lensSize, 1, optics);
      const pc = saturate(s.press.x);
      const inset = lens.hx * (1 - 0.44 * pc);
      const x = Math.min(
        length - inset,
        Math.max(inset, s.value.x * length - TONE_LIQUID_SLIDER_SPEC.pressLeadDesign * pc)
      );
      if (!host.dataset.toneSliderReady) host.dataset.toneSliderReady = "true";
      return {
        ...lens,
        x: TONE_LIQUID_SLIDER_SPEC.marginX + x,
        y: TONE_LIQUID_SLIDER_SPEC.marginTop,
        stretchX: 1 + Math.abs(s.stretch),
        stretchY: 1 - Math.abs(s.stretch) * 0.45,
        shiftX: s.stretch * TONE_LIQUID_SLIDER_SPEC.shiftXFactor,
        // The resting thumb is a white pill in both themes; it turns to glass only while held.
        frostCenter: "#ffffff",
        frostEdge: "#e9ebef",
      };
    },
  });

  // The track's length follows the host element.
  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const update = () => {
      areaW.current = host.offsetWidth;
      // The renderer sizes its drawing buffer from the spec: it has to redraw.
      invalidate();
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    return () => observer.disconnect();
  }, [invalidate]);

  // The canvas is the lens' own surface: it reaches past the track so the lens and its
  // shadow have room.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const place = () => {
      const width = areaW.current + TONE_LIQUID_SLIDER_SPEC.marginX * 2 * unit;
      const height =
        (TONE_LIQUID_SLIDER_SPEC.marginTop + TONE_LIQUID_SLIDER_SPEC.marginBottom) * unit;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.style.left = `${-TONE_LIQUID_SLIDER_SPEC.marginX * unit}px`;
      canvas.style.top = `${areaH / 2 - TONE_LIQUID_SLIDER_SPEC.marginTop * unit}px`;
      canvas.style.display = glassOn ? "" : "none";
      if (!glassOn && hostRef.current) delete hostRef.current.dataset.toneSliderReady;
    };
    place();
    const observer = new ResizeObserver(place);
    if (hostRef.current) observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [unit, glassOn, canvasRef]);

  return (
    <div className={toneCn("w-full min-w-0 space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-[length:var(--tone-text-sm)]">
          <span className="font-medium text-[var(--tone-ink)]">{label}</span>
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink-muted)]">{val}</span>
          )}
        </div>
      )}
      <div ref={hostRef} className="relative flex h-12 items-center overflow-visible">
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
        <BaseSlider.Root
          value={val}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          aria-label={label ?? "Slider"}
          onValueChange={(next) => {
            const num = Array.isArray(next) ? next[0] : next;
            if (controlledValue === undefined) setUncontrolled(num);
            onValueChange?.(num);
          }}
          onPointerDown={() => {
            if (!disabled) {
              setDragging(true);
              sim.current.pressed = true;
            }
          }}
          onPointerUp={() => {
            setDragging(false);
            sim.current.pressed = false;
          }}
          onPointerCancel={() => {
            setDragging(false);
            sim.current.pressed = false;
          }}
          onKeyDown={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          className="relative flex w-full cursor-pointer items-center py-2.5 select-none"
        >
          <BaseSlider.Control className="group relative flex w-full items-center">
            <BaseSlider.Track className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--tone-switch-track)] [[data-tone-slider-ready='true']_&]:opacity-0">
              <BaseSlider.Indicator
                className={toneCn(
                  "h-full rounded-full",
                  tone === "accent"
                    ? "bg-[var(--tone-control-accent,#3291ff)]"
                    : "bg-[var(--tone-primary)]"
                )}
              />
            </BaseSlider.Track>
            <BaseSlider.Thumb
              className={toneCn(
                "block h-[25.5px] w-[49.5px] rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-opacity outline-none [&_input]:outline-none dark:bg-[#eaecf0]",
                "[[data-tone-slider-ready='true']_&]:opacity-0"
              )}
            />
          </BaseSlider.Control>
        </BaseSlider.Root>
      </div>
    </div>
  );
}

/* ==========================================================================
 * ToneLiquidSwitch — Base UI switch on upstream's knob
 * ========================================================================== */

export interface ToneLiquidSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  "aria-label"?: string;
  size?: "sm" | "md" | "lg";
  activeColor?: string;
  tone?: "primary" | "accent";
  disabled?: boolean;
  className?: string;
}

/**
 * A toggle on upstream's glass: the knob is a frosted white pill that swells into a
 * clear lens while it is held or flicked, and the track fills as it travels.
 */
export function ToneLiquidSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  "aria-label": ariaLabel,
  size = "md",
  activeColor,
  tone = "accent",
  disabled = false,
  className = "",
}: ToneLiquidSwitchProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
  const [pressed, setPressed] = React.useState(false);
  const checked = controlledChecked !== undefined ? controlledChecked : uncontrolled;
  const checkedRef = React.useRef(checked);
  checkedRef.current = checked;

  const hostRef = React.useRef<HTMLSpanElement | null>(null);
  const sim = React.useRef<{ pos: Spring; press: Spring; dragPos: number | null; pressed: boolean }>({
    pos: { x: checked ? 1 : 0, v: 0 },
    press: { x: 0, v: 0 },
    dragPos: null,
    pressed: false,
  });
  // One pointer at a time, and where it has been lately: a flick toggles whatever the
  // knob's place.
  const drag = React.useRef<{
    id: number;
    startX: number;
    startPos: number;
    moved: boolean;
    trail: Array<{ x: number; t: number }>;
  } | null>(null);
  const pointerToggled = React.useRef(false);

  const glassOn = React.useMemo(() => toneGlassEnabled(disabled), [disabled]);
  const glassOnRef = React.useRef(glassOn);
  glassOnRef.current = glassOn;

  const unit = TONE_LIQUID_SWITCH_SPEC.heights[size] / TONE_LIQUID_SWITCH_SPEC.trackH;
  const trackW = TONE_LIQUID_SWITCH_SPEC.trackW * unit;
  const trackH = TONE_LIQUID_SWITCH_SPEC.trackH * unit;
  const travel = TONE_LIQUID_SWITCH_SPEC.travel * unit;

  const { canvasRef } = useGlassCanvas({
    width: (TONE_LIQUID_SWITCH_SPEC.trackW + TONE_LIQUID_SWITCH_SPEC.marginX * 2) * unit,
    height:
      (TONE_LIQUID_SWITCH_SPEC.trackH +
        TONE_LIQUID_SWITCH_SPEC.marginTop +
        TONE_LIQUID_SWITCH_SPEC.marginBottom) *
      unit,
    unit,
    cursorLight: true,
    step(dt: number, reduced: boolean) {
      const s = sim.current;
      const target = s.dragPos ?? (checkedRef.current ? 1 : 0);
      if (reduced) {
        s.pos = { x: target, v: 0 };
        s.press = { x: s.pressed ? 1 : 0, v: 0 };
        return false;
      }
      // The knob swells into the clear lens while it crosses the track, then settles.
      const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > 0.08;
      const a =
        s.dragPos !== null
          ? stepSpring(s.pos, target, 40, 1, dt)
          : stepSpring(s.pos, target, 15, 1 - TONE_LIQUID_SWITCH_SPEC.knobBounce, dt);
      const b = stepSpring(
        s.press,
        s.pressed || travelling ? 1 : 0,
        PRESS.omega,
        PRESS.zeta,
        dt
      );
      return a || b;
    },
    draw(bg: CanvasRenderingContext2D, _fg: CanvasRenderingContext2D, tokens: GlassTokens) {
      const host = hostRef.current;
      const s = sim.current;
      if (!host || !glassOnRef.current) return { ...BLANK_LENS };
      const theme = toneGlassTheme(host);
      const look = glassTokens[theme];
      const accent =
        activeColor ??
        (tone === "accent"
          ? look.accent
          : cssVar(host, "--tone-primary", theme === "dark" ? "#fafafa" : "#09090b"));

      drawTrack(bg, {
        x: TONE_LIQUID_SWITCH_SPEC.marginX * unit,
        y: (TONE_LIQUID_SWITCH_SPEC.marginTop + TONE_LIQUID_SWITCH_SPEC.trackH / 2) * unit,
        length: trackW,
        height: trackH,
        fillEnd: (TONE_LIQUID_SWITCH_SPEC.marginX + TONE_LIQUID_SWITCH_SPEC.trackW) * unit,
        track: look.track,
        accent,
        fillOpacity: saturate(s.pos.x),
      });

      const k = (TONE_LIQUID_SWITCH_SPEC.knobH * TONE_LIQUID_SWITCH_SPEC.heldScale) / 120;
      const o = {
        ...scaleOptics(sliderOptics, k),
        refraction: TONE_LIQUID_SWITCH_SPEC.refract,
        cornerRadius: 999,
      };
      const lens = pressedLens(
        s.press.x,
        { w: TONE_LIQUID_SWITCH_SPEC.knobW, h: TONE_LIQUID_SWITCH_SPEC.knobH },
        {
          w: TONE_LIQUID_SWITCH_SPEC.knobW * TONE_LIQUID_SWITCH_SPEC.heldScale,
          h: TONE_LIQUID_SWITCH_SPEC.knobH * TONE_LIQUID_SWITCH_SPEC.heldScale,
        },
        1,
        o
      );
      if (!host.dataset.toneSwitchReady) host.dataset.toneSwitchReady = "true";
      return {
        ...lens,
        x:
          TONE_LIQUID_SWITCH_SPEC.marginX +
          TONE_LIQUID_SWITCH_SPEC.pad +
          TONE_LIQUID_SWITCH_SPEC.knobW / 2 +
          s.pos.x * TONE_LIQUID_SWITCH_SPEC.travel,
        y: TONE_LIQUID_SWITCH_SPEC.marginTop + TONE_LIQUID_SWITCH_SPEC.trackH / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        // The resting knob stays a white pill in both themes.
        frostCenter: "#ffffff",
        frostEdge: "#e9ebef",
      };
    },
  });

  // The canvas is the knob's own surface: it reaches past the track so the overhang and
  // the shadow have room.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.width = `${(TONE_LIQUID_SWITCH_SPEC.trackW + TONE_LIQUID_SWITCH_SPEC.marginX * 2) * unit}px`;
    canvas.style.height = `${(TONE_LIQUID_SWITCH_SPEC.trackH + TONE_LIQUID_SWITCH_SPEC.marginTop + TONE_LIQUID_SWITCH_SPEC.marginBottom) * unit}px`;
    canvas.style.left = `${-TONE_LIQUID_SWITCH_SPEC.marginX * unit}px`;
    canvas.style.top = `${-TONE_LIQUID_SWITCH_SPEC.marginTop * unit}px`;
    canvas.style.display = glassOn ? "" : "none";
    if (!glassOn && hostRef.current) delete hostRef.current.dataset.toneSwitchReady;
  }, [unit, glassOn, canvasRef]);

  const localX = (e: React.PointerEvent<HTMLElement>) =>
    e.clientX - e.currentTarget.getBoundingClientRect().left;

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.button !== 0 || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.current.pressed = true;
    setPressed(true);
    drag.current = {
      id: e.pointerId,
      startX: localX(e),
      startPos: checkedRef.current ? 1 : 0,
      moved: false,
      trail: [{ x: localX(e), t: e.timeStamp }],
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    d.trail.push({ x: localX(e), t: e.timeStamp });
    while (
      d.trail.length > 2 &&
      e.timeStamp - d.trail[0].t > TONE_LIQUID_SWITCH_SPEC.flickWindowMs
    ) {
      d.trail.shift();
    }
    const dx = localX(e) - d.startX;
    if (!d.moved && Math.abs(dx) < 3) return;
    d.moved = true;
    sim.current.dragPos = saturate(d.startPos + dx / Math.max(travel, 1));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (d && e.pointerId !== d.id) return;
    drag.current = null;
    const s = sim.current;
    s.pressed = false;
    setPressed(false);
    if (!d) return;
    // Taken by the browser (a scroll, a system gesture): nothing is toggled.
    if (e.type === "pointercancel") {
      s.dragPos = null;
      return;
    }
    const first = d.trail[0];
    const span = e.timeStamp - first.t;
    const speed =
      span > 0 && span <= TONE_LIQUID_SWITCH_SPEC.flickWindowMs * 2
        ? (localX(e) - first.x) / span
        : 0;
    const next = !d.moved
      ? !checkedRef.current
      : Math.abs(speed) >= TONE_LIQUID_SWITCH_SPEC.flickSpeed
        ? speed > 0
        : (s.dragPos ?? 0) > 0.5;
    s.dragPos = null;
    pointerToggled.current = true;
    if (controlledChecked === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
  };

  const control = (
    <span
      ref={hostRef}
      style={{ width: trackW, height: trackH }}
      className={toneCn(
        "relative inline-flex shrink-0 items-center overflow-visible",
        !label && className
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
      <BaseSwitch.Root
        render={<button type="button" />}
        nativeButton={true}
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel ?? label ?? "Toggle"}
        onCheckedChange={(next, details) => {
          // Pointer presses toggle on pointerup; keyboard and label clicks only arrive here.
          if (!pointerToggled.current) {
            if (controlledChecked === undefined) setUncontrolled(next);
            onCheckedChange?.(next);
            return;
          }
          pointerToggled.current = false;
          details.cancel();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          width: trackW,
          height: trackH,
          ...(!glassOn && checked && activeColor ? { backgroundColor: activeColor } : undefined),
        }}
        className={toneCn(
          "tone-focus relative inline-flex cursor-pointer touch-none items-center rounded-full p-[2px] transition-colors duration-200",
          checked
            ? tone === "accent"
              ? "bg-[var(--tone-control-accent,#3291ff)]"
              : "bg-[var(--tone-primary)]"
            : "bg-[var(--tone-switch-track)]",
          "[[data-tone-switch-ready='true']_&]:border-transparent [[data-tone-switch-ready='true']_&]:bg-transparent",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <BaseSwitch.Thumb
          aria-hidden="true"
          style={{
            width: TONE_LIQUID_SWITCH_SPEC.knobW * unit,
            height: TONE_LIQUID_SWITCH_SPEC.knobH * unit,
            transform: checked ? `translateX(${travel}px)` : "translateX(0)",
          }}
          className={toneCn(
            "block rounded-full bg-white shadow-[0_1.5px_4px_rgba(0,0,0,0.14)] transition-transform duration-200 dark:bg-[#eaecf0]",
            "[[data-tone-switch-ready='true']_&]:opacity-0"
          )}
        />
      </BaseSwitch.Root>
    </span>
  );

  if (!label) return control;

  return (
    <label
      className={toneCn(
        "inline-flex cursor-pointer items-center gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      {control}
      <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
        {label}
      </span>
    </label>
  );
}

/* ==========================================================================
 * ToneLiquidCheckbox — Base UI checkbox under upstream's crystal cap
 * ========================================================================== */

export interface ToneLiquidCheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  accentColor?: string;
  className?: string;
}

/**
 * A checkbox under upstream's domed crystal cap: the recessed well and the spring-drawn
 * mark sit beneath the glass, which magnifies them.
 */
export function ToneLiquidCheckbox({
  checked: controlledChecked,
  defaultChecked = false,
  indeterminate = false,
  onCheckedChange,
  label,
  disabled = false,
  size = "md",
  accentColor,
  className = "",
}: ToneLiquidCheckboxProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
  const [pressed, setPressed] = React.useState(false);
  const checked = controlledChecked !== undefined ? controlledChecked : uncontrolled;
  const boxSize = TONE_LIQUID_CAP_SPEC.boxSizes[size];

  const { hostRef, canvasRef } = useToneLiquidCap({
    checked,
    indeterminate,
    pressed,
    disabled,
    boxSize,
    accentColor,
  });

  React.useEffect(() => {
    if (!pressed) return;
    const stop = () => setPressed(false);
    window.addEventListener("pointerup", stop, { passive: true });
    window.addEventListener("pointercancel", stop, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [pressed]);

  const box = (
    <span
      ref={hostRef}
      style={{ width: boxSize, height: boxSize }}
      className="relative inline-flex shrink-0 items-center justify-center overflow-visible"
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
      <BaseCheckbox.Root
        render={<button type="button" />}
        nativeButton={true}
        checked={checked}
        indeterminate={indeterminate}
        disabled={disabled}
        aria-label={typeof label === "string" ? label : "Checkbox"}
        onPointerDown={() => {
          if (!disabled) setPressed(true);
        }}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onCheckedChange={(next) => {
          if (disabled) return;
          if (controlledChecked === undefined) setUncontrolled(next);
          onCheckedChange?.(next);
        }}
        className={toneCn(
          "tone-focus inline-flex items-center justify-center border transition-colors",
          checked || indeterminate
            ? "border-transparent bg-[var(--tone-control-accent,#3291ff)] text-white"
            : "border-[var(--tone-border-strong)] bg-black/[0.06] dark:bg-white/[0.1]",
          "[[data-tone-cap-ready='true']_&]:border-transparent [[data-tone-cap-ready='true']_&]:bg-transparent [[data-tone-cap-ready='true']_&]:text-transparent"
        )}
        style={{ width: boxSize, height: boxSize, borderRadius: Math.round(boxSize * 0.27) }}
      >
        <BaseCheckbox.Indicator
          keepMounted
          className="inline-flex items-center justify-center [[data-tone-cap-ready='true']_&]:opacity-0"
        >
          <svg
            width={Math.round(boxSize * 0.62)}
            height={Math.round(boxSize * 0.62)}
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            {indeterminate ? (
              <path
                d="M3.5 8h9"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M3 8.5 6.5 12 13 4.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    </span>
  );

  if (label === undefined || label === null || label === "") {
    return <span className="inline-flex">{box}</span>;
  }

  return (
    <label
      className={toneCn(
        "inline-flex cursor-pointer items-center gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {box}
      <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
        {label}
      </span>
    </label>
  );
}
