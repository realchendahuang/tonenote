"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { toneCn } from "./cn";
import {
  ToneGlassSurfaceContext,
  ToneGlassSwap,
  ToneGlassTierContext,
  resolveToneGlassOptics,
  useToneGlassContext,
  type ToneGlassTier,
} from "./glass";
import {
  TONE_LIQUID_DESIGN_HEIGHT,
  TONE_LIQUID_PULL,
  TONE_LIQUID_SPRINGS,
  getToneLiquidEngine,
  isToneLiquidOpticsRestricted,
  stepToneSpring,
  toneCohesionSoftness,
  toneLiquidClamp,
  toneLiquidLerp,
  toneLiquidMixRgb,
  toneLiquidRgbCss,
  toneLiquidSmooth,
  toneLiquidSurfaceColorOf,
  type ToneLiquidBendMode,
  type ToneLiquidEngine,
  type ToneLiquidEngineStats,
  type ToneLiquidLensFrame,
  type ToneLiquidOptics,
  type ToneLiquidRgb,
  type ToneLiquidSpring,
  type ToneLiquidView,
} from "./liquid-engine";
import {
  drawToneAroundSnapshot,
  drawToneDomSnapshot,
  markToneLiquidMoved,
  scheduleToneLiquidSettle,
} from "./liquid-snapshot";
import {
  TONE_SWEEP_PALETTES,
  flushToneCssTransitions,
  toneGatherPage,
  toneLeanPage,
  tonePullPage,
  toneSweepPage,
  type TonePageGatherOptions,
  type TonePagePullHandle,
  type TonePagePullOptions,
  type TonePageSweepDirection,
  type TonePageSweepLook,
  type TonePageSweepOptions,
  type TonePageSweepPalette,
  type ToneSweepPointInput,
} from "./liquid-sweep";

export type {
  ToneLiquidBendMode,
  ToneLiquidEngine,
  ToneLiquidEngineStats,
  ToneLiquidLensFrame,
  ToneLiquidOptics,
  ToneLiquidRgb,
  ToneLiquidSpring,
  ToneLiquidView,
  TonePageGatherOptions,
  TonePagePullHandle,
  TonePagePullOptions,
  TonePageSweepDirection,
  TonePageSweepLook,
  TonePageSweepOptions,
  TonePageSweepPalette,
  ToneSweepPointInput,
};
export {
  TONE_LIQUID_DESIGN_HEIGHT,
  TONE_LIQUID_SPRINGS,
  TONE_SWEEP_PALETTES,
  flushToneCssTransitions,
  getToneLiquidEngine,
  isToneLiquidOpticsRestricted,
  stepToneSpring,
  toneGatherPage,
  toneLeanPage,
  toneLiquidClamp,
  toneLiquidLerp,
  toneLiquidSurfaceColorOf,
  tonePullPage,
  toneSweepPage,
};

/* ==========================================================================
 * Tone UI Core · Unified WebGL2 Radical Liquid Glass Primitives & Controls
 *   - Unified singleton WebGL2 engine (zero context exhaustion, Idle 0-rAF)
 *   - Seamless CSS fallback until first GPU frame (`data-tone-glass-ready`)
 *   - Tier-aware ToneGlassTierContext: interactive lenses work inside glass cards & overlays
 *   - Respects explicit `data-tone-surface="solid"` and OS accessibility media queries
 * ========================================================================== */

export type ToneLiquidMaterial = "clear" | "tinted";
export type ToneLiquidDropletMode = "none" | "apart" | "merged";
export type ToneLiquidPreset = "clear" | "tinted" | "card" | "dialog" | "pill";

export interface ToneLiquidPresetSpec {
  material: ToneLiquidMaterial;
  tint: number;
  blur: number;
  swell: boolean;
  pull: boolean;
  cursorLight: boolean;
  optics: ToneLiquidOptics;
}

/**
 * Calibrated physical WebGL2 Liquid Glass presets:
 * - `"clear"`: 0-blur crystal bevel for buttons, inputs, triggers (bends straight lines & grid cleanly)
 * - `"tinted"`: glossy solid-fill crystal pill with press GLOW, PULL, SWELL & cursorLight
 * - `"card"`: 3px low-frost radial rim warp (`bendCurve: 12`, borderless light / fine specular dark)
 * - `"dialog"`: 10.25px radial frosted overlay with `frostMix: 0.89` (11% sharp bent backdrop bleeds through)
 * - `"pill"`: floating bar/dock/segmented chrome with subtle frost & optical edge refraction
 */
export const TONE_LIQUID_PRESETS: Record<ToneLiquidPreset, ToneLiquidPresetSpec> = {
  clear: {
    material: "clear",
    tint: 0,
    blur: 0,
    swell: true,
    pull: true,
    cursorLight: true,
    optics: {
      bendMode: "edge",
      refraction: 1.05,
      dispersion: 0.12,
      clearBlur: 0.35,
      clearBlurEdge: 2.2,
      saturation: 1.4,
      mirror: 1,
      rimShine: 0,
      borderAlpha: 0,
      borderWidth: 0.6,
      cursorLight: true,
      dark: {
        tint: 0.08,
        tintColor: "#121315",
        borderColor: "#ffffff",
        borderAlpha: 0.28,
      },
    },
  },
  tinted: {
    material: "tinted",
    tint: 1,
    blur: 0,
    swell: true,
    pull: true,
    cursorLight: true,
    optics: {
      dispersion: 0.12,
      rimShine: 0,
      cursorLight: true,
    },
  },
  card: {
    material: "clear",
    tint: 0.85,
    blur: 3,
    swell: false,
    pull: false,
    cursorLight: false,
    optics: {
      bendMode: "radial",
      bendDepth: 0.7,
      bendCurve: 12,
      refraction: 1,
      dispersion: 0,
      saturation: 1.5,
      light: 0,
      rimShine: 0,
      mirror: 0,
      shadow: 0,
      borderAlpha: 0,
      borderWidth: 0.95,
      outlineWidth: 0.1,
      cursorLight: false,
      dark: {
        tint: 0.62,
        tintColor: "#282828",
        borderColor: "#ffffff",
        borderAlpha: 0.45,
        outlineColor: "#000000",
        outlineAlpha: 0.17,
      },
    },
  },
  dialog: {
    material: "clear",
    tint: 0.6,
    blur: 10.25,
    swell: false,
    pull: false,
    cursorLight: false,
    optics: {
      bendMode: "radial",
      bendDepth: 0.7,
      bendCurve: 12,
      refraction: 1,
      dispersion: 0,
      frostMix: 0.89,
      frostEdge: 1.15,
      saturation: 1.5,
      light: 0,
      rimShine: 0,
      mirror: 0,
      shadow: 0,
      borderColor: "#000000",
      borderAlpha: 0.08,
      borderWidth: 0.3,
      cursorLight: false,
      dark: {
        tint: 0.6,
        tintColor: "#000000",
        borderColor: "#ffffff",
        borderAlpha: 0.79,
      },
    },
  },
  pill: {
    material: "clear",
    tint: 0.52,
    blur: 6,
    swell: false,
    pull: false,
    cursorLight: true,
    optics: {
      bendMode: "edge",
      refraction: 1,
      dispersion: 0.12,
      frostMix: 0.85,
      saturation: 1.45,
      light: 0.85,
      rimShine: 0,
      mirror: 0.85,
      shadow: 0.85,
      borderColor: "#000000",
      borderAlpha: 0.06,
      borderWidth: 0.5,
      cursorLight: true,
      dark: {
        tint: 0.48,
        tintColor: "#141518",
        borderColor: "#ffffff",
        borderAlpha: 0.3,
      },
    },
  },
};

function mergeToneLiquidOptics(
  base?: ToneLiquidOptics,
  override?: ToneLiquidOptics
): ToneLiquidOptics | undefined {
  if (!base) return override;
  if (!override) return base;
  return {
    ...base,
    ...override,
    dark: base.dark || override.dark ? { ...base.dark, ...override.dark } : undefined,
  };
}

export interface ToneLiquidLayerProps {
  /** Calibrated physical WebGL2 preset (`"clear" | "tinted" | "card" | "dialog" | "pill"`). */
  preset?: ToneLiquidPreset;
  /** `clear`: refracts backdrop behind host; `tinted`: shades host's CSS fill color. */
  material?: ToneLiquidMaterial;
  /** Gooey droplet separation mode for direct `[data-tone-glass-drop]` child. */
  droplet?: ToneLiquidDropletMode;
  /** Tint cover opacity over backdrop (0..1). */
  tint?: number;
  /** Frosted Gaussian blur sigma in CSS px (default 0: sharp optical lens). */
  blur?: number;
  /** Optional continuous Tone frost value (0..100) calibrated with ToneGlass clarity stops. */
  frost?: number;
  /** CSS selector for bounded backdrop root (defaults to closest stage or body). */
  backdrop?: string;
  /** Optional React ref for bounded backdrop container (recommended for large app pages). */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** Repaint backdrop every frame when animated content moves behind glass. */
  live?: boolean;
  /** Extra buffer room (px) in backdrop snapshot while glass translates/resizes. */
  slack?: number | { x?: number; y?: number };
  /** CSS selector for elements excluded from backdrop sampling. */
  except?: string;
  /** Disable WebGL2 rendering and keep crisp CSS fallback. */
  disabled?: boolean;
  /** Expressive hover/press liquid drop swell (true for buttons, false for static cards/dialogs). */
  swell?: boolean;
  /** Rubber-band drag pull on held buttons (default true when swell=true). */
  pull?: boolean;
  /** Gentle 40% rim light lean toward pointer while moving (strict Idle 0-rAF when pointer stops). */
  cursorLight?: boolean;
  /** Explicit opt-in for adjacent button SDF bridge fusion (COHESION; default false). */
  cohesion?: boolean;
  /** Increment/change to trigger a brief celebratory swell & press-glow pulse. */
  pulse?: unknown;
  /** Override surface polarity (`auto` detects backdrop luminance). */
  tone?: "auto" | "light" | "dark";
  /** Allow WebGL2 rendering even when nested inside a floating glass overlay (interactive lenses always allowed). */
  allowNested?: boolean;
  /** Optional external SDF blob ref driven by `ToneLiquidPopup` for gooey stretch/morph transitions. */
  blobRef?: React.RefObject<ToneLiquidLensFrame["blob"] | null>;
  /** Fine-grained optical tuning (bendMode, MIRROR, dispersion, shadow, borders). */
  optics?: ToneLiquidOptics;
}

const LIQUID_PRESS_SCALE = 1.075;
const LIQUID_HOVER_SCALE = 1.035;
const LIQUID_HOVER_GROW = 0.075;
const LIQUID_MAX_GROW_PX = 6;
const LIQUID_DROPLET_GAP = 0.24;
const LIQUID_GROW_STEP = 24;
const LIQUID_PULSE_HOLD = 0.16;

/**
 * Headless WebGL2 Liquid Glass layer. Mount as the FIRST child inside any positioned
 * `data-tone-glass-host` element. Keeps pure CSS appearance during SSR/initial paint and
 * hands over seamlessly on the first rendered WebGL2 frame (`data-tone-glass-ready="true"`).
 */
export function ToneLiquidLayer({
  preset,
  material,
  droplet = "none",
  tint,
  blur,
  frost,
  backdrop,
  backdropRef,
  live = false,
  slack = 0,
  except,
  disabled = false,
  swell,
  pull,
  cursorLight,
  cohesion = false,
  pulse,
  tone = "auto",
  allowNested = false,
  blobRef,
  optics,
}: ToneLiquidLayerProps) {
  const glassCtx = useToneGlassContext();
  const presetSpec = preset ? TONE_LIQUID_PRESETS[preset] : null;
  const resolvedMaterial: ToneLiquidMaterial = material ?? presetSpec?.material ?? "clear";
  const resolvedSwell = swell ?? presetSpec?.swell ?? true;
  const resolvedPull = pull ?? presetSpec?.pull ?? resolvedSwell;
  const resolvedCursorLight =
    cursorLight ?? optics?.cursorLight ?? presetSpec?.cursorLight ?? resolvedSwell;
  const mergedOptics = React.useMemo(
    () => mergeToneLiquidOptics(presetSpec?.optics, optics),
    [presetSpec, optics]
  );

  // Interactive lenses, explicit presets ("dialog"/"card"/"clear"/"tinted"/"pill") and container glass
  // NEVER get suppressed; only unlabeled static sub-surfaces inside floating overlays yield.
  const blockedByFloatingNest =
    glassCtx.isInsideFloating && !resolvedSwell && !allowNested && !preset;
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const dropletRef = React.useRef(droplet);
  dropletRef.current = droplet;

  const frostSpec = React.useMemo(
    () => (frost !== undefined ? resolveToneGlassOptics(frost) : null),
    [frost]
  );
  const resolvedTint =
    tint ??
    (frostSpec
      ? Math.min(0.86, Math.max(0.12, frostSpec.tintPercent / 100))
      : presetSpec !== null
        ? presetSpec.tint
        : 0.48);
  const resolvedBlur =
    blur ?? (frostSpec ? Math.max(0, frostSpec.svgBlur * 0.85) : (presetSpec?.blur ?? 0));
  const resolvedSat = mergedOptics?.saturation ?? (frostSpec ? frostSpec.saturate : 1.45);

  const roomX = Math.max(0, typeof slack === "number" ? slack : (slack.x ?? 0));
  const roomY = Math.max(0, typeof slack === "number" ? slack : (slack.y ?? 0));

  const tuneRef = React.useRef({
    preset,
    tint: resolvedTint,
    blur: resolvedBlur,
    sat: resolvedSat,
    tone,
    cursorLight: resolvedCursorLight,
    optics: mergedOptics,
    backdropRef,
    blobRef,
  });
  tuneRef.current = {
    preset,
    tint: resolvedTint,
    blur: resolvedBlur,
    sat: resolvedSat,
    tone,
    cursorLight: resolvedCursorLight,
    optics: mergedOptics,
    backdropRef,
    blobRef,
  };

  const pokeRef = React.useRef<(() => void) | null>(null);
  React.useEffect(() => {
    pokeRef.current?.();
  }, [droplet, preset, resolvedTint, resolvedBlur, resolvedSat, tone, resolvedCursorLight, mergedOptics]);

  const pulseRef = React.useRef<(() => void) | null>(null);
  const lastPulseRef = React.useRef(pulse);
  React.useEffect(() => {
    if (Object.is(lastPulseRef.current, pulse)) return;
    lastPulseRef.current = pulse;
    pulseRef.current?.();
  }, [pulse]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const isBlocked = () =>
      disabled ||
      blockedByFloatingNest ||
      isToneLiquidOpticsRestricted() ||
      Boolean(host.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]'));

    if (isBlocked()) {
      delete host.dataset.toneGlassReady;
      return;
    }

    const engine = getToneLiquidEngine();
    if (!engine) return;

    const clear = resolvedMaterial === "clear";
    let w = 0;
    let h = 0;
    let hasDroplet = false;
    let corner: number | null = null;
    let corners: [number, number, number, number] | null = null;
    let surface: ToneLiquidRgb = [1, 1, 1];
    let color: [ToneLiquidRgb, ToneLiquidRgb] = [
      [1, 1, 1],
      [1, 1, 1],
    ];
    let border: [ToneLiquidRgb, ToneLiquidRgb] | null = null;
    let borderAlpha = 1;
    let outline: { color: ToneLiquidRgb; alpha: number } | null = null;
    let darkGlass = false;
    let prevSurfLum = -1;
    let colorT = 1;
    let sampled = false;
    let pressed = false;
    let hovered = false;
    let ready = false;
    let settleTimer = 0;
    let pulseClock = 0;
    let closing = 0;
    let unstretched = "";
    let unstretchedAt = "";

    const pressSpring: ToneLiquidSpring = { x: 0, v: 0 };
    const growX: ToneLiquidSpring = { x: 0, v: 0 };
    const growY: ToneLiquidSpring = { x: 0, v: 0 };
    const scaleSpring: ToneLiquidSpring = { x: 1, v: 0 };
    const dropSpring: ToneLiquidSpring = { x: dropletRef.current === "apart" ? 1 : 0, v: 0 };

    const page = {
      canvas: document.createElement("canvas"),
      ctx: null as CanvasRenderingContext2D | null,
      key: "",
      at: 0,
      stale: true,
      fill: "",
      size: "",
      lx: 0,
      ly: 0,
      sx: 0,
      sy: 0,
      pinned: [] as Element[],
      painted: [] as Element[],
      pins: [] as { left: number; top: number; right: number; bottom: number }[],
      rigid: false,
      ex: 0,
      ey: 0,
      a: 1,
      d: 1,
      e: 0,
      f: 0,
      box: { left: 0, top: 0, right: 0, bottom: 0 },
      read: "",
      scrolled: false,
      near: undefined as Element[] | undefined,
    };

    const maxScale = () => 1 + (2 * LIQUID_MAX_GROW_PX) / Math.max(w, 1);

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: false,
      button: resolvedSwell,
      pull: resolvedPull && resolvedSwell,
      cohesion: cohesion && resolvedSwell,
      grow: 1,
      step: (dt, still) => {
        if (still) {
          pressSpring.x = growX.x = growY.x = pressSpring.v = growX.v = growY.v = 0;
          dropSpring.x = hasDroplet && dropletRef.current === "apart" ? 1 : 0;
          dropSpring.v = 0;
          closing = dropSpring.x ? 0 : 1;
          pulseClock = 0;
          scaleSpring.x = 1;
          view.grow = 1;
          if (colorT !== 1) view.dirty = true;
          colorT = 1;
          return false;
        }
        const pulsing = pulseClock > 0;
        pulseClock = Math.max(0, pulseClock - dt);
        const hov = hovered || pulsing ? 1 : 0;
        const down = pressed || (resolvedSwell && view.held === true) || pulsing;
        const target = down
          ? Math.min(LIQUID_PRESS_SCALE, maxScale())
          : hov
            ? Math.min(LIQUID_HOVER_SCALE, maxScale())
            : 1;
        const a = stepToneSpring(pressSpring, down ? 1 : 0, TONE_LIQUID_SPRINGS.press, dt);
        const b = stepToneSpring(growX, hov, TONE_LIQUID_SPRINGS.hoverX, dt);
        const c = stepToneSpring(growY, hov, TONE_LIQUID_SPRINGS.hoverY, dt);
        const d = stepToneSpring(scaleSpring, target, TONE_LIQUID_SPRINGS.press, dt);
        const apart = dropletRef.current === "apart" && view.visible && !pressed;
        const e = hasDroplet
          ? stepToneSpring(
              dropSpring,
              apart ? 1 : 0,
              apart ? TONE_LIQUID_SPRINGS.dropletOut : TONE_LIQUID_SPRINGS.dropletIn,
              dt
            )
          : false;
        closing = toneLiquidClamp(closing + (apart ? -1 : 1) * dt * 12);
        view.grow = scaleSpring.x;
        const fading = 1 - colorT > 0.004;
        colorT = fading ? colorT + (1 - colorT) * Math.min(1, dt * 14) : 1;
        const activeBlob = tuneRef.current.blobRef?.current;
        const blobLive = Boolean(activeBlob && activeBlob.fade > 0.001);
        return (
          a || b || c || d || e || pulsing || fading || blobLive || (clear && live && view.visible)
        );
      },
      lens: (refresh) => {
        if (isBlocked()) {
          if (ready) {
            ready = false;
            delete host.dataset.toneGlassReady;
          }
          return null;
        }
        if (refresh) {
          page.stale = true;
          w = host.offsetWidth;
          h = host.offsetHeight;
          const style = window.getComputedStyle(host);
          const pxOf = (val: string) =>
            val.endsWith("%") ? (Math.min(w, h) * parseFloat(val)) / 100 : parseFloat(val) || 0;
          const px = pxOf(style.borderTopLeftRadius);
          corner = px >= Math.min(w, h) / 2 - 0.5 ? null : px;
          const four: [number, number, number, number] = [
            px,
            pxOf(style.borderTopRightRadius),
            pxOf(style.borderBottomRightRadius),
            pxOf(style.borderBottomLeftRadius),
          ];
          corners = corner !== null && four.some((r) => Math.abs(r - px) > 0.01) ? four : null;

          const hadDrop = hasDroplet;
          hasDroplet =
            dropletRef.current !== "none" &&
            [...host.children].some((el) => el.hasAttribute("data-tone-glass-drop"));
          if (hasDroplet !== hadDrop) engine.wake();

          const s = engine.resolveColor(toneLiquidSurfaceColorOf(host.parentElement));
          surface = [s[0], s[1], s[2]];
          const surfLum = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2];
          const polarityFlipped = prevSurfLum >= 0 && Math.abs(surfLum - prevSurfLum) > 0.25;
          prevSurfLum = surfLum;
          const { optics: o, tone: toneMode } = tuneRef.current;

          if (clear) {
            const preferDark =
              toneMode === "dark" ? true : toneMode === "light" ? false : surfLum <= 0.45;
            const custom =
              o?.tintColor ||
              (preferDark ? (o?.dark?.tintColor ?? "#141518") : "#ffffff");
            const resolved = engine.resolveColor(custom);
            const tc: ToneLiquidRgb = [resolved[0], resolved[1], resolved[2]];
            darkGlass = preferDark;
            host.dataset.toneGlassTone = preferDark ? "dark" : "light";
            color = [tc, tc];

            const line = preferDark ? { ...o, ...o?.dark } : o;
            const defaultBorderCol = preferDark ? "#ffffff" : "#000000";
            const defaultBorderAlpha = preferDark ? 0.28 : 0;
            const bAlpha = line?.borderAlpha ?? defaultBorderAlpha;
            const bc = bAlpha > 0 ? engine.resolveColor(line?.borderColor ?? defaultBorderCol) : null;
            border = bc ? [[bc[0], bc[1], bc[2]], [bc[0], bc[1], bc[2]]] : null;
            borderAlpha = bc ? toneLiquidClamp(bAlpha * bc[3]) : 0;

            const oAlpha = line?.outlineAlpha ?? 0;
            const oc =
              oAlpha > 0 ? engine.resolveColor(line?.outlineColor ?? "#000000") : null;
            outline = oc ? { color: [oc[0], oc[1], oc[2]], alpha: toneLiquidClamp(oAlpha * oc[3]) } : null;

            colorT = 1;
            sampled = true;
          } else {
            const hadReady = host.dataset.toneGlassReady === "true";
            const prevTransition = host.style.transition;
            host.style.transition = "none";
            if (hadReady) delete host.dataset.toneGlassReady;
            const st = window.getComputedStyle(host);
            const fill = engine.resolveColor(st.backgroundColor);
            const bw = st.borderTopStyle === "solid" ? parseFloat(st.borderTopWidth) || 0 : 0;
            const bc = engine.resolveColor(st.borderTopColor);
            if (hadReady) {
              host.dataset.toneGlassReady = "true";
              void window.getComputedStyle(host).backgroundColor;
            }
            host.style.transition = prevTransition;
            const next = toneLiquidMixRgb(surface, [fill[0], fill[1], fill[2]], fill[3]);
            const nextBorder: ToneLiquidRgb | null =
              bw > 0 && bc[3] > 0.02 ? toneLiquidMixRgb(next, [bc[0], bc[1], bc[2]], bc[3]) : null;
            if (polarityFlipped || !sampled) {
              color = [next, next];
              border = nextBorder ? [nextBorder, nextBorder] : null;
              colorT = 1;
              sampled = true;
            } else {
              const now = toneLiquidMixRgb(color[0], color[1], colorT);
              const nowBorder = border ? toneLiquidMixRgb(border[0], border[1], colorT) : (nextBorder ?? next);
              const changed =
                now.some((val, idx) => Math.abs(val - next[idx]) > 0.004) ||
                Boolean(border) !== Boolean(nextBorder);
              color = [now, next];
              border = nextBorder ? [nowBorder, nextBorder] : null;
              colorT = changed ? 0 : 1;
              if (changed) engine.wake();
            }
            borderAlpha = 1;
            outline = null;
          }
        }
        if (w < 2 || h < 2) return null;

        const p = toneLiquidClamp(pressSpring.x, -0.06, 1.08);
        const s = Math.max(0.5, scaleSpring.x);
        const k = toneLiquidLerp(1, Math.min(LIQUID_PRESS_SCALE, maxScale()), p) / s;
        const grow = (h * LIQUID_HOVER_GROW) / s;
        const t = hasDroplet ? toneLiquidClamp(dropSpring.x, 0, 1.04) : 0;
        const pullDrop = h * (1 + LIQUID_DROPLET_GAP) * t;
        const hy = (h / 2) * k + grow * growY.x;
        const dropX =
          (w / 2 - h / 2) * k +
          grow * toneLiquidLerp(growX.x - growY.x, growX.x * 0.5, toneLiquidSmooth(0, 0.15, t));
        const reach = Math.max((w / 2) * k + grow * growX.x, t > 0.001 ? dropX + hy : 0);

        // Undo host pull stretch on the canvas so pill geometry stays circular & refraction unwarped
        const px = view.pulled?.sx ?? 1;
        const py = view.pulled?.sy ?? 1;
        const most =
          px === 1 && py === 1
            ? 0
            : Math.max(w, h) <= TONE_LIQUID_PULL.smallUntil
              ? TONE_LIQUID_PULL.smallStretchMax
              : TONE_LIQUID_PULL.stretchMax;
        const meltPad = cohesion && resolvedSwell ? Math.ceil(toneCohesionSoftness(h) / 4) + 3 : 0;

        const {
          preset: activePreset,
          tint: tintVal,
          blur: blurVal,
          sat,
          cursorLight: useCursorLight,
          optics: o,
          backdropRef: bRef,
        } = tuneRef.current;
        const cast = (o?.shadow ?? 1) > 0;
        host.dataset.toneGlassShadow = cast ? "canvas" : "css";
        if (activePreset) host.dataset.toneGlassPreset = activePreset;
        else delete host.dataset.toneGlassPreset;
        const softly = (resolvedSwell ? 34 : 20) * Math.max(0.05, o?.shadowSoftness ?? 1) * 1.5;
        const below =
          ((resolvedSwell ? 22 : 11) * Math.max(0, o?.shadowOffset ?? 1) * 1.6 + softly) /
          TONE_LIQUID_DESIGN_HEIGHT;
        const bevelWidth =
          o?.bendMode !== "bezel"
            ? 0
            : o.bendDepth === undefined
              ? Math.min(0.3 * Math.min(w, h), 36)
              : (toneLiquidClamp(o.bendDepth) * Math.min(w, h)) / 2;
        const bezel =
          bevelWidth > 0
            ? {
                depth: bevelWidth,
                bend: (o?.refraction ?? 2) * 0.5 * bevelWidth,
                zoom: o?.zoom,
                split: 0.2 * Math.max(0, o?.dispersion ?? 0.35),
                shine: o?.rimShine ?? 0.65,
              }
            : undefined;

        const activeBlob = tuneRef.current.blobRef?.current ?? undefined;
        const hasActiveBlob = Boolean(activeBlob && activeBlob.fade > 0.001);
        const blobPadX = hasActiveBlob
          ? Math.ceil(Math.abs(activeBlob!.x) + activeBlob!.hx + activeBlob!.neck + 12)
          : 0;
        const blobPadTop = hasActiveBlob
          ? Math.ceil(Math.max(0, -activeBlob!.y + activeBlob!.hy + activeBlob!.neck + 12))
          : 0;
        const blobPadBottom = hasActiveBlob
          ? Math.ceil(Math.max(0, activeBlob!.y + activeBlob!.hy + activeBlob!.neck + 12))
          : 0;

        const padX = Math.max(8, Math.ceil(reach * (1 + most) - w / 2 + 2), meltPad, blobPadX);
        const above = Math.max(10, Math.ceil(hy * (1 + most) - h / 2 + 2), meltPad, blobPadTop);
        const padBottom = Math.max(
          !cast ? above : Math.round(h * Math.max(0.8, below + 0.08) + 4),
          blobPadBottom
        );
        const padTop =
          above +
          (roomX > 0 || roomY > 0
            ? (LIQUID_GROW_STEP - ((Math.ceil(h) + above + padBottom) % LIQUID_GROW_STEP)) %
              LIQUID_GROW_STEP
            : 0);

        const originStr = `${padX + w / 2}px ${padTop + h / 2}px`;
        const undoStr = px === 1 && py === 1 ? "" : `${(1 / px).toFixed(6)} ${(1 / py).toFixed(6)}`;
        if (undoStr !== unstretched || (undoStr && originStr !== unstretchedAt)) {
          canvas.style.transformOrigin = unstretchedAt = originStr;
          canvas.style.scale = unstretched = undoStr;
        }

        const rect = host.getBoundingClientRect();
        const pc = toneLiquidClamp(pressSpring.x);
        const unit = h / TONE_LIQUID_DESIGN_HEIGHT;
        const bevel = toneLiquidLerp(TONE_LIQUID_DESIGN_HEIGHT * 0.42, 62, pc);
        const radius = corner === null ? 999 : corner * (hy / (h / 2));
        const each = corners
          ? (corners.map((r) => r * (hy / (h / 2))) as [number, number, number, number])
          : undefined;
        const strength = Math.max(toneLiquidClamp(o?.light ?? 1, 0, 3), 1e-4);
        const bridge =
          h * 0.34 * py * toneLiquidSmooth(0, 0.15, t) * (1 - toneLiquidSmooth(0.8, 1, t));
        const dip = Math.hypot(hy * py, (pullDrop * k * px) / 2) - hy * py;

        const resolveRoot = () => {
          if (bRef?.current) return bRef.current;
          if (backdrop) {
            const matched = host.closest(backdrop);
            if (matched) return matched;
          }
          if (activePreset === "dialog" || window.getComputedStyle(host).position === "fixed") {
            return document.body;
          }
          return (
            host.closest("[data-tone-liquid-stage]") ??
            host.closest(".tone-stage") ??
            document.body
          );
        };

        return {
          left: -padX - host.clientLeft,
          top: -padTop - host.clientTop,
          width: w + 2 * padX,
          height: h + padTop + padBottom,
          unit,
          cx: padX + w / 2,
          cy: padTop + h / 2,
          hx: ((w / 2 - pullDrop / 2) * k + grow * growX.x) * px,
          hy: hy * py,
          radius,
          corners: each,
          bodyX: (-pullDrop / 2) * k * px,
          droplet:
            t > 0.001
              ? {
                  x: dropX * px,
                  r: hy * py,
                  k: toneLiquidLerp(bridge, Math.min(bridge, 4 * dip), closing),
                }
              : undefined,
          blob: hasActiveBlob ? activeBlob : undefined,
          bevel:
            (corner === null ? bevel : Math.min(bevel, (radius / unit) * 1.2)) *
            Math.max(0.05, o?.bevel ?? 1),
          band:
            corner === null || hasDroplet
              ? undefined
              : bevel * 0.35 * Math.max(0.05, o?.bendDepth ?? 1),
          shadow: (0.12 * toneLiquidLerp(0.55, 1, pc) * Math.max(0, o?.shadow ?? 1)) / strength,
          shadowSoftness: 34 * toneLiquidLerp(0.6, 1, pc) * Math.max(0.05, o?.shadowSoftness ?? 1),
          shadowOffset: 22 * toneLiquidLerp(0.5, 1, pc) * Math.max(0, o?.shadowOffset ?? 1),
          shadowFlush: o?.shadowFlush,
          strength,
          tune: {
            rim: o?.rim,
            rimWidth: o?.rimWidth,
            fresnel: o?.fresnel,
            inner: o?.inner,
            reflection: o?.reflection,
            caustic: o?.caustic,
            mirror: o?.mirror ?? 1,
            bendCurve: o?.bendCurve,
            bendDepth: o?.bendDepth,
            saturation: sat,
            frostEdge: o?.frostEdge,
          },
          color: toneLiquidMixRgb(color[0], color[1], colorT),
          border: border ? toneLiquidMixRgb(border[0], border[1], colorT) : undefined,
          borderAlpha: clear ? borderAlpha : 1,
          borderWidth: clear ? (o?.borderWidth ?? 1) : 1,
          outline:
            clear && outline
              ? { ...outline, width: Math.max(0, o?.outlineWidth ?? 1) }
              : undefined,
          surface,
          edgeClear: 0.02,
          rimShine: o?.rimShine ?? 0,
          cursorLight: useCursorLight,
          pointerLight: true,
          reflection: !clear
            ? undefined
            : {
                height: h,
                live,
                paint: (around, aroundReach) => {
                  const r = host.getBoundingClientRect();
                  const box = {
                    left: r.left + (r.width - w) / 2 - padX,
                    top: r.top + (r.height - h) / 2 - padTop,
                    width: w + 2 * padX,
                    height: h + padTop + padBottom,
                  };
                  drawToneAroundSnapshot(around, resolveRoot(), box, aroundReach, {
                    skip: (el) =>
                      el === host ||
                      el.hasAttribute("data-tone-glass-skip") ||
                      (Boolean(except) && el.matches(except!)),
                    onStale: markDirty,
                  });
                },
              },
          refraction: clear
            ? {
                paint: (back) => {
                  back.translate(padX, padTop);
                  const fill = toneLiquidRgbCss(surface);
                  const recoloured = fill !== page.fill;
                  page.fill = fill;
                  back.fillStyle = fill;
                  back.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom);
                  const root = resolveRoot();
                  const r = host.getBoundingClientRect();
                  const lx = r.left + (r.width - w) / 2;
                  const ly = r.top + (r.height - h) / 2;
                  const target = back.canvas;
                  const key = `${target.width}:${target.height}:${Math.round(lx * 2)}:${Math.round(
                    ly * 2
                  )}:${Math.round(window.scrollX)}:${Math.round(window.scrollY)}`;
                  const now = performance.now();
                  if (!page.ctx) page.ctx = page.canvas.getContext("2d");
                  const region = {
                    left: lx - padX,
                    top: ly - padTop,
                    right: lx + w + padX,
                    bottom: ly + h + padBottom,
                  };
                  const dx = lx - page.lx + window.scrollX - page.sx;
                  const dy = ly - page.ly + window.scrollY - page.sy;
                  const touching = page.pinned.filter((el) => {
                    const b = el.getBoundingClientRect();
                    return (
                      b.width > 0 &&
                      b.height > 0 &&
                      b.right > region.left &&
                      b.left < region.right &&
                      b.bottom > region.top &&
                      b.top < region.bottom
                    );
                  });
                  const still =
                    window.scrollX === page.sx && window.scrollY === page.sy
                      ? touching.every((el) => page.painted.includes(el))
                      : page.rigid &&
                        !touching.length &&
                        !page.pins.some(
                          (b) =>
                            b.right > dx - padX &&
                            b.left < dx + w + padX &&
                            b.bottom > dy - padTop &&
                            b.top < dy + h + padBottom
                        );
                  const rides =
                    !live &&
                    still &&
                    page.size === `${target.width}:${target.height}` &&
                    Math.abs(dx) < 0.05 &&
                    Math.abs(dy) < 0.05;
                  const at = back.getTransform();
                  const moved = key !== page.key;
                  const holds =
                    !live &&
                    page.ex + page.ey > 0 &&
                    still &&
                    at.a === page.a &&
                    at.d === page.d &&
                    dx - padX > page.box.left - 0.05 &&
                    dy - padTop > page.box.top - 0.05 &&
                    dx + w + padX < page.box.right + 0.05 &&
                    dy + h + padBottom < page.box.bottom + 0.05;
                  const byScroll = page.scrolled;
                  page.scrolled = false;
                  if (page.near !== view.near) {
                    page.near = view.near;
                    page.stale = true;
                  }
                  const aged = now - page.at > (live ? 16 : 120);
                  const carried = rides && byScroll;
                  const again =
                    Boolean(page.ctx) &&
                    (page.stale ||
                      recoloured ||
                      (!holds && ((moved && !rides) || (aged && !carried))));
                  window.clearTimeout(settleTimer);
                  settleTimer = 0;

                  if (page.ctx && again) {
                    page.stale = false;
                    page.key = key;
                    page.at = now;
                    page.size = `${target.width}:${target.height}`;
                    page.lx = lx;
                    page.ly = ly;
                    page.sx = window.scrollX;
                    page.sy = window.scrollY;
                    const rx = live ? 0 : roomX;
                    const ry = live ? 0 : roomY;
                    const ex = Math.round(rx * at.a);
                    const ey = Math.round(ry * at.d);
                    page.ex = ex;
                    page.ey = ey;
                    page.a = at.a;
                    page.d = at.d;
                    page.e = at.e;
                    page.f = at.f;
                    page.box = {
                      left: -padX - rx,
                      top: -padTop - ry,
                      right: w + padX + rx,
                      bottom: h + padBottom + ry,
                    };
                    const reachBox = {
                      left: region.left - rx,
                      top: region.top - ry,
                      right: region.right + rx,
                      bottom: region.bottom + ry,
                    };
                    if (
                      page.canvas.width !== target.width + 2 * ex ||
                      page.canvas.height !== target.height + 2 * ey
                    ) {
                      page.canvas.width = target.width + 2 * ex;
                      page.canvas.height = target.height + 2 * ey;
                    }
                    const pc2 = page.ctx;
                    pc2.setTransform(1, 0, 0, 1, 0, 0);
                    pc2.clearRect(0, 0, page.canvas.width, page.canvas.height);
                    pc2.setTransform(at.a, at.b, at.c, at.d, at.e + ex, at.f + ey);
                    const found = {
                      pinned: [] as Element[],
                      touched: false,
                      loose: false,
                      truncated: false,
                    };
                    drawToneDomSnapshot(pc2, root, {
                      origin: { left: lx, top: ly },
                      region: reachBox,
                      pinnedIn: region,
                      skip: (el) =>
                        el === host ||
                        el.hasAttribute("data-tone-glass-skip") ||
                        Boolean(view.near?.includes(el)) ||
                        (Boolean(except) && el.matches(except!)),
                      onStale: () => {
                        page.stale = true;
                        view.dirty = true;
                        engine.wake();
                      },
                      found,
                    });
                    page.pinned = found.pinned;
                    page.rigid = !found.loose;
                    page.painted = [];
                    page.pins = [];
                    for (const el of found.touched ? found.pinned : []) {
                      const b = el.getBoundingClientRect();
                      if (
                        !(
                          b.width > 0 &&
                          b.height > 0 &&
                          b.right > region.left &&
                          b.left < region.right &&
                          b.bottom > region.top &&
                          b.top < region.bottom
                        )
                      ) {
                        continue;
                      }
                      page.painted.push(el);
                      page.pins.push({
                        left: b.left - lx,
                        top: b.top - ly,
                        right: b.right - lx,
                        bottom: b.bottom - ly,
                      });
                    }
                  }

                  back.save();
                  back.setTransform(1, 0, 0, 1, 0, 0);
                  const kept = holds && !again;
                  const ox = kept ? -Math.round(page.ex + page.a * dx + page.e - at.e) : -page.ex;
                  const oy = kept ? -Math.round(page.ey + page.d * dy + page.f - at.f) : -page.ey;
                  back.drawImage(page.canvas, ox, oy);
                  back.restore();

                  if (kept ? !rides || (!byScroll && now - page.at > 120) : carried && aged && !again) {
                    scheduleToneLiquidSettle(
                      (timer) => {
                        settleTimer = timer;
                      },
                      () => {
                        page.stale = true;
                        view.repaint = true;
                        engine.wake();
                      }
                    );
                  }
                  const readKey = `${target.width}:${target.height}:${ox}:${oy}`;
                  const shifted = readKey !== page.read;
                  page.read = readKey;
                  if (kept && shifted) markToneLiquidMoved(now);
                  return again || recoloured || shifted;
                },
                refract: toneLiquidLerp(44, 37, pc) * Math.max(0, o?.refraction ?? 1),
                magnify: Math.max(0, o?.magnify ?? 0),
                // Clean physical crystal edge dispersion (0.12 default; 0 on radial cards/dialogs).
                dispersion: Math.max(0, o?.dispersion ?? 0.12),
                blurCenter: Math.max(0, o?.clearBlur ?? 0.35),
                blurEdge: Math.max(0, o?.clearBlurEdge ?? 2.2),
                frost: toneLiquidClamp(darkGlass ? (o?.dark?.tint ?? tintVal) : tintVal),
                blur: blurVal,
                blurMix: o?.frostMix,
                radial: o?.bendMode === "radial" ? 0.065 * Math.max(0, o?.refraction ?? 1) : undefined,
                bezel,
              }
            : undefined,
          screenX: rect.left + rect.width / 2,
          screenY: rect.top + rect.height / 2,
          scale: rect.width / Math.max(w * px, 1e-3),
        };
      },
      drawn: () => {
        if (ready) return;
        ready = true;
        host.dataset.toneGlassReady = "true";
      },
      lost: () => {
        ready = false;
        delete host.dataset.toneGlassReady;
        view.grow = 1;
      },
    };

    const isDisabled = () => host.matches(':disabled, [aria-disabled="true"], [data-disabled]');
    const markDirty = () => {
      view.dirty = true;
      engine.wake();
    };
    pokeRef.current = markDirty;
    pulseRef.current = () => {
      if (!resolvedSwell || isDisabled()) return;
      pulseClock = LIQUID_PULSE_HOLD;
      engine.light(view);
      markDirty();
    };

    const onDown = () => {
      if (!resolvedSwell || isDisabled()) return;
      pressed = true;
      engine.wake();
    };
    const onUp = () => {
      pressed = false;
      engine.wake();
    };
    const onEnter = (e: PointerEvent) => {
      if (!resolvedSwell || e.pointerType !== "mouse" || isDisabled()) return;
      hovered = true;
      markDirty();
    };
    const onLeave = () => {
      pressed = false;
      hovered = false;
      markDirty();
    };

    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      view.visible = Boolean(entry?.isIntersecting);
      markDirty();
    });
    io.observe(host);

    const ro = new ResizeObserver(markDirty);
    ro.observe(host);

    const mo = new MutationObserver(markDirty);
    mo.observe(host, {
      childList: true,
      attributes: true,
      attributeFilter: [
        "class",
        "disabled",
        "aria-pressed",
        "aria-checked",
        "aria-selected",
        "aria-expanded",
        "data-state",
        "data-tone-surface",
      ],
    });

    const onScroll = (e: Event) => {
      const box = e.target instanceof Element ? e.target : null;
      if (!box) page.scrolled = true;
      else if (box.contains(host)) page.stale = true;
      else {
        const a = box.getBoundingClientRect();
        const b = canvas.getBoundingClientRect();
        if (!(a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom)) return;
      }
      view.repaint = true;
      engine.wake();
    };
    if (clear) window.addEventListener("scroll", onScroll, { passive: true, capture: true });

    engine.add(view);
    return () => {
      engine.remove(view);
      window.clearTimeout(settleTimer);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerleave", onLeave);
      delete host.dataset.toneGlassReady;
      delete host.dataset.toneGlassTone;
      delete host.dataset.toneGlassShadow;
      delete host.dataset.toneGlassPreset;
      canvas.style.scale = "";
      pokeRef.current = null;
      pulseRef.current = null;
    };
  }, [
    preset,
    resolvedMaterial,
    backdrop,
    live,
    roomX,
    roomY,
    except,
    disabled,
    resolvedSwell,
    resolvedPull,
    cohesion,
    blockedByFloatingNest,
  ]);

  return (
    <canvas
      ref={canvasRef}
      data-tone-glass-skip=""
      aria-hidden="true"
      style={{
        position: "absolute",
        zIndex: -1,
        maxWidth: "none",
        pointerEvents: "none",
        width: 0,
        height: 0,
      }}
    />
  );
}

/* ==========================================================================
 * ToneLiquidSurface — Ready-to-Use WebGL2 Liquid Glass Container
 * ========================================================================== */

export interface ToneLiquidSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: ToneLiquidPreset;
  tier?: ToneGlassTier;
  material?: ToneLiquidMaterial;
  frost?: number;
  tint?: number;
  blur?: number;
  tone?: "auto" | "light" | "dark";
  interactive?: boolean;
  pull?: boolean;
  cursorLight?: boolean;
  cohesion?: boolean;
  live?: boolean;
  backdrop?: string;
  backdropRef?: React.RefObject<HTMLElement | null>;
  optics?: ToneLiquidOptics;
}

const LIQUID_SURFACE_TIER_CLASS: Record<ToneGlassTier, string> = {
  substrate: "tone-glass-substrate",
  vessel: "tone-glass-vessel",
  lens: "tone-glass-lens",
  floating: "tone-glass-floating",
};

const LIQUID_SURFACE_PRESET_RADIUS: Record<ToneLiquidPreset, string> = {
  clear: "rounded-[var(--tone-radius-pill)]",
  tinted: "rounded-[var(--tone-radius-pill)]",
  card: "rounded-[28px]",
  dialog: "rounded-[38px]",
  pill: "rounded-[var(--tone-radius-pill)]",
};

/**
 * Ready-to-use WebGL2 Liquid Glass surface rendered via Tone UI's singleton engine with
 * calibrated presets (`clear`, `tinted`, `card`, `dialog`, `pill`), automatic CSS fallback,
 * tier-aware context nesting, and accessibility guards.
 */
export const ToneLiquidSurface = React.forwardRef<HTMLDivElement, ToneLiquidSurfaceProps>(
  function ToneLiquidSurface(
    {
      preset,
      tier,
      material,
      frost,
      tint,
      blur,
      tone = "auto",
      interactive,
      pull,
      cursorLight,
      cohesion = false,
      live = false,
      backdrop,
      backdropRef,
      optics,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const glassCtx = useToneGlassContext();
    const isNested = glassCtx.insideGlass;
    const effectiveTier: ToneGlassTier =
      tier ??
      (preset === "card"
        ? "vessel"
        : preset === "clear" || preset === "tinted"
          ? "lens"
          : "floating");
    const effectiveInteractive =
      interactive ?? (preset === "clear" || preset === "tinted");
    const effectiveRadius = preset
      ? LIQUID_SURFACE_PRESET_RADIUS[preset]
      : "rounded-[var(--tone-radius-pill)]";
    return (
      <div
        ref={ref}
        data-tone-glass-host=""
        data-tone-glass-tier={effectiveTier}
        data-tone-glass-preset={preset}
        data-tone-glass-nested={isNested ? "true" : undefined}
        data-tone-glass-surface={effectiveTier === "floating" ? "true" : effectiveTier}
        className={toneCn(
          LIQUID_SURFACE_TIER_CLASS[effectiveTier],
          "overflow-visible border text-[var(--tone-ink)]",
          effectiveRadius,
          effectiveInteractive && "cursor-pointer",
          className
        )}
        {...rest}
      >
        <ToneLiquidLayer
          preset={preset}
          material={material}
          frost={frost}
          tint={tint}
          blur={blur}
          tone={tone}
          swell={effectiveInteractive}
          pull={pull ?? effectiveInteractive}
          cursorLight={cursorLight}
          cohesion={cohesion}
          live={live}
          backdrop={backdrop}
          backdropRef={backdropRef}
          allowNested={effectiveTier === "lens" || effectiveInteractive || glassCtx.isInsideContainer}
          optics={optics}
        />
        <ToneGlassTierContext.Provider value={effectiveTier}>
          <ToneGlassSurfaceContext.Provider
            value={effectiveTier === "floating" || glassCtx.isInsideFloating}
          >
            {children}
          </ToneGlassSurfaceContext.Provider>
        </ToneGlassTierContext.Provider>
      </div>
    );
  }
);

/* ==========================================================================
 * ToneLiquidPopup — WebGL2 Gooey / Morph / Grow Popup Surface Driver
 * ========================================================================== */

export type ToneLiquidPopupMode = "stretch" | "morph" | "grow";

export interface ToneLiquidPopupProps extends Omit<ToneLiquidLayerProps, "preset" | "blobRef"> {
  /** Opening liquid physics mode: `"stretch"` (gooey neck from anchor), `"morph"` (trigger -> popup), `"grow"` (outline pour). */
  mode?: ToneLiquidPopupMode;
  /** Open state driving spring entrance (defaults to `true` when mounted inside conditional Base UI portal). */
  open?: boolean;
  /** Optional trigger/anchor element ref to stretch or morph out of. */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /** Base WebGL2 optical preset (default `"dialog"`). */
  preset?: ToneLiquidPreset;
}

/**
 * Headless WebGL2 liquid popup layer for `ToneSelect`, `ToneDropdownMenu`, `TonePopover`,
 * `ToneContextMenu`, and `ToneMenu`. Automatically sets `data-tone-glass-skip=""` on its
 * host so open popups never self-photograph, and drives `uBlob` / `uBlobNeck` / `uBlobFade`
 * springs back to Idle 0-rAF as soon as the entrance settles.
 */
export function ToneLiquidPopup({
  mode = "stretch",
  open = true,
  anchorRef,
  preset = "dialog",
  slack = { x: 48, y: 72 },
  allowNested = true,
  disabled = false,
  ...rest
}: ToneLiquidPopupProps) {
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const blobRef = React.useRef<ToneLiquidLensFrame["blob"] | null>(null);

  React.useEffect(() => {
    const probe = probeRef.current;
    const host = probe?.parentElement;
    if (!host) return;
    host.setAttribute("data-tone-glass-skip", "");

    if (!open || disabled || isToneLiquidOpticsRestricted()) {
      blobRef.current = null;
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      blobRef.current = null;
      return;
    }

    const engine = getToneLiquidEngine();
    if (!engine) return;

    const hr = host.getBoundingClientRect();
    if (hr.width < 2 || hr.height < 2) return;

    const anchorEl =
      anchorRef?.current ??
      document.querySelector<HTMLElement>(
        '[data-popup-open], [aria-expanded="true"][aria-haspopup], [aria-expanded="true"][aria-controls]'
      );
    const ar = anchorEl && !host.contains(anchorEl) ? anchorEl.getBoundingClientRect() : null;

    // Anchor offset relative to popup center in CSS px (clamped so huge jumps never blow up pad)
    const rawDx = ar ? ar.left + ar.width / 2 - (hr.left + hr.width / 2) : 0;
    const rawDy = ar
      ? ar.top + ar.height / 2 - (hr.top + hr.height / 2)
      : -Math.min(hr.height * 0.42, 42);
    const dx = toneLiquidClamp(rawDx, -120, 120);
    const dy = toneLiquidClamp(rawDy, -120, 120);
    const ahx = ar ? Math.min(ar.width / 2, hr.width * 0.48) : Math.min(hr.width * 0.28, 44);
    const ahy = ar ? Math.min(ar.height / 2, 24) : 18;
    const aRadius = Math.min(ahx, ahy);
    const neckPx = mode === "stretch" ? 46 : mode === "morph" ? 30 : 18;
    const springSpec =
      mode === "morph"
        ? { omega: 22, zeta: 0.72 }
        : mode === "grow"
          ? { omega: 18, zeta: 0.64 }
          : { omega: 17, zeta: 0.68 };

    const progress: ToneLiquidSpring = { x: 0, v: 0 };
    blobRef.current = {
      x: dx,
      y: dy,
      hx: ahx,
      hy: ahy,
      r: aRadius,
      neck: neckPx,
      fade: 1,
    };

    const stopDrive = engine.drive((dt) => {
      const moving = stepToneSpring(progress, 1, springSpec, dt);
      const p = toneLiquidClamp(progress.x, 0, 1.08);
      // Gooey neck stretches then snaps smoothly into the popup body
      const fade =
        mode === "stretch"
          ? toneLiquidClamp(1 - toneLiquidSmooth(0.18, 0.88, p))
          : toneLiquidClamp(1 - toneLiquidSmooth(0.05, 0.72, p));
      if (fade <= 0.002 || !moving) {
        blobRef.current = null;
        return false;
      }
      const pullIn = toneLiquidSmooth(0, 1, p);
      blobRef.current = {
        x: dx * (1 - pullIn * 0.65),
        y: dy * (1 - pullIn * 0.65),
        hx: ahx,
        hy: ahy,
        r: aRadius,
        neck: neckPx,
        fade,
      };
      return true;
    });

    return () => {
      stopDrive();
      blobRef.current = null;
    };
  }, [open, mode, anchorRef, disabled]);

  return (
    <>
      <span ref={probeRef} aria-hidden="true" style={{ display: "none" }} />
      <ToneLiquidLayer
        preset={preset}
        slack={slack}
        allowNested={allowNested}
        disabled={disabled}
        blobRef={blobRef}
        {...rest}
      />
    </>
  );
}

/* ==========================================================================
 * ToneLiquidLens — Travelling Convex Glass Lens for Segmented Controls & Tabs
 * ========================================================================== */

export interface ToneLiquidLensProps {
  /** Current active value (triggers lens travel whenever value changes). */
  value: string;
  /** Disable WebGL2 lens and fall back cleanly to flat CSS highlight. */
  disabled?: boolean;
}

const LENS_OPTICS_SCALE = (80 * 1.35) / TONE_LIQUID_DESIGN_HEIGHT;
const LENS_TRAVEL_W = 0.12;
const LENS_TRAVEL_H = 0.35;

function paintLensOptions(
  back: CanvasRenderingContext2D,
  front: CanvasRenderingContext2D,
  root: HTMLElement,
  selectedColor: string,
  surfaceCss: string
) {
  const o = root.getBoundingClientRect();
  const range = document.createRange();
  const walk = (el: Element) => {
    if (el instanceof HTMLCanvasElement || el.hasAttribute("data-tone-glass-highlight")) return;
    const st = window.getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden") return;
    for (const node of el.childNodes) {
      if (node instanceof Element) {
        walk(node);
      } else if (node.nodeType === Node.TEXT_NODE) {
        const text = (node.textContent ?? "").replace(/\s+/g, " ").trim();
        if (!text) continue;
        range.selectNodeContents(node);
        const rect = range.getBoundingClientRect();
        if (rect.width < 0.5) continue;
        const font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
        for (const [ctx, col] of [
          [back, st.color],
          [front, selectedColor],
        ] as const) {
          ctx.font = font;
          ctx.fillStyle = col;
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          ctx.fillText(text, rect.left - o.left, rect.top - o.top + rect.height / 2 + 0.5);
        }
      }
    }
  };
  const rootStyle = window.getComputedStyle(root);
  const rad = Math.min(parseFloat(rootStyle.borderTopLeftRadius) || 0, o.width / 2, o.height / 2);
  back.beginPath();
  back.roundRect(0, 0, o.width, o.height, rad);
  back.fillStyle = surfaceCss;
  back.fill();
  if (rootStyle.backgroundColor && rootStyle.backgroundColor !== "rgba(0, 0, 0, 0)") {
    back.beginPath();
    back.roundRect(0, 0, o.width, o.height, rad);
    back.fillStyle = rootStyle.backgroundColor;
    back.fill();
  }
  walk(root);
}

/**
 * Travelling optical convex lens for `role="tablist"` / `role="radiogroup"`.
 * Swells into a clear magnifying WebGL2 crystal lens while sliding between options, refracting
 * labels underneath, then settles softly back into the resting crystal indicator pill.
 * Works seamlessly inside `.tone-glass-vessel` cards, `.tone-glass-substrate` panes, and dialogs.
 */
export function ToneLiquidLens({ value, disabled = false }: ToneLiquidLensProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const valueRef = React.useRef(value);
  valueRef.current = value;
  const notifyRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    notifyRef.current?.();
  }, [value]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx || disabled || isToneLiquidOpticsRestricted()) return;
    if (host.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')) return;
    const engine = getToneLiquidEngine();
    if (!engine) return;

    type OptionBox = { x: number; y: number; w: number; h: number; r: number };
    let hostW = 0;
    let hostH = 0;
    let padX = 16;
    let padY = 20;
    let targetBox: OptionBox | null = null;
    let surface: ToneLiquidRgb = [1, 1, 1];
    let pillColor: ToneLiquidRgb = [1, 1, 1];
    let selectedTextColor = "#09090b";
    let dragging = false;
    let activeMotion = false;
    let initialized = false;

    const sx: ToneLiquidSpring = { x: 0, v: 0 };
    const sw: ToneLiquidSpring = { x: 0, v: 0 };
    const lift: ToneLiquidSpring = { x: 0, v: 0 };

    const measureActive = (): OptionBox | null => {
      const active = host.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"], [role="radio"][aria-checked="true"]'
      );
      if (!active) return null;
      const hr = host.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      hostW = hr.width;
      hostH = hr.height;
      const surf = engine.resolveColor(toneLiquidSurfaceColorOf(host.parentElement));
      surface = [surf[0], surf[1], surf[2]];
      const hl = active.querySelector<HTMLElement>("[data-tone-glass-highlight]");
      if (hl) {
        const hs = window.getComputedStyle(hl);
        const c = engine.resolveColor(hs.backgroundColor);
        pillColor = [c[0], c[1], c[2]];
      } else {
        const isDark = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.45;
        pillColor = isDark ? [0.165, 0.169, 0.188] : [1, 1, 1];
      }
      selectedTextColor = window.getComputedStyle(active).color;
      const rad = parseFloat(window.getComputedStyle(hl ?? active).borderTopLeftRadius) || ar.height / 2;
      return {
        x: ar.left - hr.left + ar.width / 2,
        y: ar.top - hr.top + ar.height / 2,
        w: ar.width,
        h: ar.height,
        r: Math.min(rad, ar.height / 2),
      };
    };

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: true,
      step: (dt, still) => {
        if (!targetBox) return false;
        if (still) {
          sx.x = targetBox.x;
          sw.x = targetBox.w;
          sx.v = sw.v = lift.x = lift.v = 0;
          activeMotion = false;
          delete host.dataset.toneLensMoving;
          return false;
        }
        const a = stepToneSpring(sx, targetBox.x, dragging ? TONE_LIQUID_SPRINGS.drag : TONE_LIQUID_SPRINGS.slide, dt);
        const b = stepToneSpring(sw, targetBox.w, TONE_LIQUID_SPRINGS.slide, dt);
        const travelling = dragging || Math.abs(sx.x - targetBox.x) > 1.5 || Math.abs(sx.v) > 25;
        const c = stepToneSpring(lift, travelling ? 1 : 0, TONE_LIQUID_SPRINGS.press, dt);
        const moving = a || b || c || lift.x > 0.01 || engine.lit(view);
        if (moving !== activeMotion) {
          activeMotion = moving;
          if (moving) host.dataset.toneLensMoving = "true";
          else delete host.dataset.toneLensMoving;
        }
        return moving;
      },
      lens: (refresh) => {
        if (refresh || !targetBox) {
          const box = measureActive();
          if (!box) return null;
          targetBox = box;
          if (!initialized) {
            initialized = true;
            sx.x = box.x;
            sw.x = box.w;
          }
        }
        if (!targetBox || (!activeMotion && lift.x <= 0.01 && !engine.lit(view))) return null;
        const t = toneLiquidClamp(lift.x);
        const h = targetBox.h;
        padX = Math.max(16, Math.round(h * 0.4));
        padY = Math.max(18, Math.round(h * 0.45));
        const unit = (h / TONE_LIQUID_DESIGN_HEIGHT) * LENS_OPTICS_SCALE;
        const hx = (sw.x / 2) * (1 + LENS_TRAVEL_W * t);
        const hy = (h / 2) * (1 + LENS_TRAVEL_H * t);
        const hr = host.getBoundingClientRect();
        return {
          left: -padX,
          top: -padY,
          width: hostW + padX * 2,
          height: hostH + padY * 2,
          unit,
          cx: padX + sx.x,
          cy: padY + targetBox.y,
          hx,
          hy,
          radius: targetBox.r * (1 + LENS_TRAVEL_H * t),
          bodyX: 0,
          bevel: toneLiquidLerp(38, 62 * LENS_OPTICS_SCALE, t),
          shadow: 0.12 * toneLiquidLerp(0.55, 1, t),
          shadowSoftness: 34 * LENS_OPTICS_SCALE,
          shadowOffset: 22 * LENS_OPTICS_SCALE,
          strength: Math.max(t, 1e-4),
          color: pillColor,
          surface,
          edgeClear: 0,
          rimShine: 0,
          cursorLight: true,
          pointerLight: true,
          refraction: {
            part: true,
            paint: (back, front) => {
              back.save();
              front.save();
              back.translate(padX, padY);
              front.translate(padX, padY);
              paintLensOptions(back, front, host, selectedTextColor, toneLiquidRgbCss(surface));
              back.restore();
              front.restore();
            },
            refract: toneLiquidLerp(6, 37, t) * LENS_OPTICS_SCALE * toneLiquidLerp(0.06, 1, t),
            magnify: 0.14 * t,
            dispersion: 0.12 * t,
            blurCenter: toneLiquidLerp(0.35, 4, 1 - t),
            blurEdge: toneLiquidLerp(2.2, 4, 1 - t),
            frost: 1 - t,
          },
          screenX: hr.left + sx.x,
          screenY: hr.top + targetBox.y,
        };
      },
      lost: () => {
        delete host.dataset.toneLensMoving;
      },
    };

    const sync = () => {
      const next = measureActive();
      if (!next) return;
      const moved = initialized && targetBox && Math.abs(next.x - targetBox.x) > 1;
      targetBox = next;
      if (!initialized) {
        initialized = true;
        sx.x = next.x;
        sw.x = next.w;
      } else if (moved) {
        activeMotion = true;
        host.dataset.toneLensMoving = "true";
        engine.light(view, { brief: true });
      }
      view.dirty = true;
      engine.wake();
    };

    notifyRef.current = sync;
    sync();

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      activeMotion = true;
      host.dataset.toneLensMoving = "true";
      view.dirty = true;
      engine.wake();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      view.dirty = true;
      engine.wake();
    };
    host.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });

    const ro = new ResizeObserver(sync);
    ro.observe(host);
    engine.add(view);

    return () => {
      engine.remove(view);
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      delete host.dataset.toneLensMoving;
      notifyRef.current = null;
    };
  }, [disabled]);

  return (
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
  );
}

/* ==========================================================================
 * ToneLiquidSegmentedControl — Tabs / Segmented Control with Travelling Lens
 * ========================================================================== */

export interface ToneLiquidSegmentedOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface ToneLiquidSegmentedControlProps<T extends string = string> {
  options: ReadonlyArray<ToneLiquidSegmentedOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  size?: "sm" | "md";
  "aria-label"?: string;
  className?: string;
}

/**
 * Segmented control whose active indicator swells into a WebGL2 convex magnifying lens
 * while sliding across options, degrading gracefully to a crisp solid pill when WebGL2
 * or transparency is unavailable.
 */
export function ToneLiquidSegmentedControl<T extends string = string>({
  options,
  value,
  onValueChange,
  size = "md",
  "aria-label": ariaLabel = "Segmented control",
  className = "",
}: ToneLiquidSegmentedControlProps<T>) {
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIdx = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (!enabledIdx.length) return;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = enabledIdx[(enabledIdx.indexOf(idx) + 1) % enabledIdx.length] ?? null;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next =
        enabledIdx[(enabledIdx.indexOf(idx) - 1 + enabledIdx.length) % enabledIdx.length] ?? null;
    } else if (e.key === "Home") {
      next = enabledIdx[0] ?? null;
    } else if (e.key === "End") {
      next = enabledIdx[enabledIdx.length - 1] ?? null;
    }
    if (next !== null) {
      e.preventDefault();
      const target = options[next];
      if (target && !target.disabled) {
        onValueChange(target.value);
        btnRefs.current[next]?.focus();
      }
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      data-tone-glass-host=""
      className={toneCn(
        "relative inline-flex items-center rounded-[var(--tone-radius-pill)] bg-black/[0.055] p-1 select-none dark:bg-white/[0.08]",
        className
      )}
    >
      <ToneLiquidLens value={value} />
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => {
              if (!opt.disabled) onValueChange(opt.value);
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={toneCn(
              "tone-focus relative inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
              size === "sm"
                ? "h-7 px-3 text-[length:var(--tone-text-sm)]"
                : "h-8 px-3.5 text-[length:var(--tone-text-caption)]",
              active
                ? "text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              opt.disabled && "cursor-not-allowed opacity-45"
            )}
          >
            {active && (
              <span
                data-tone-glass-highlight=""
                aria-hidden="true"
                className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] transition-opacity duration-100 [[data-tone-lens-moving='true']_&]:opacity-0"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * ToneLiquidActionButton — Async Promise Button with Gooey Droplet Merge
 * ========================================================================== */

export type ToneLiquidActionState = "idle" | "pending" | "success" | "error";

export interface ToneLiquidActionButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Async handler; the droplet merges into the pill until settled. */
  onAction: () => unknown | Promise<unknown>;
  pendingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  /** Milliseconds after success before splitting the droplet apart again (0 = stay merged). */
  resetAfter?: number;
  /** Changing this key resets the button cleanly back to `"idle"`. */
  resetKey?: unknown;
  material?: ToneLiquidMaterial;
  size?: "sm" | "md" | "lg";
  /** Enable adjacent button SDF bridge fusion (default false). */
  cohesion?: boolean;
  backdropRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Async action button whose trailing arrow floats apart as a separated liquid glass droplet;
 * pressing executes `onAction`, melting the droplet smoothly into the pill while morphing
 * arrow -> spinner -> self-drawing checkmark with smooth ResizeObserver width interpolation.
 */
export function ToneLiquidActionButton({
  children,
  onAction,
  pendingLabel = "Processing…",
  successLabel = "Done",
  errorLabel = "Retry",
  resetAfter = 2400,
  resetKey,
  material = "tinted",
  size = "md",
  cohesion = false,
  backdropRef,
  disabled = false,
  className = "",
  style,
  ...rest
}: ToneLiquidActionButtonProps) {
  const [status, setStatus] = React.useState<ToneLiquidActionState>("idle");
  const [pulseCount, setPulseCount] = React.useState(0);
  const [bendPulse, setBendPulse] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);
  const [labelWidth, setLabelWidth] = React.useState<number | null>(null);
  const labelInnerRef = React.useRef<HTMLSpanElement | null>(null);
  const timerRef = React.useRef<number>(0);
  const bendTimerRef = React.useRef<number>(0);
  const lastResetKeyRef = React.useRef(resetKey);

  React.useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current);
      window.clearTimeout(bendTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (Object.is(lastResetKeyRef.current, resetKey)) return;
    lastResetKeyRef.current = resetKey;
    window.clearTimeout(timerRef.current);
    setStatus("idle");
  }, [resetKey]);

  React.useEffect(() => {
    const el = labelInnerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const sync = () => {
      const next = Math.ceil(el.getBoundingClientRect().width);
      if (next > 0) setLabelWidth(next);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [status, children, pendingLabel, successLabel, errorLabel]);

  const fireBend = React.useCallback(() => {
    window.clearTimeout(bendTimerRef.current);
    setBendPulse(1);
    bendTimerRef.current = window.setTimeout(() => setBendPulse(0), 260);
  }, []);

  const handleClick = async () => {
    if (disabled || status === "pending") return;
    window.clearTimeout(timerRef.current);
    setStatus("pending");
    fireBend();
    try {
      await onAction();
      setStatus("success");
      setPulseCount((n) => n + 1);
      fireBend();
      if (resetAfter > 0) {
        timerRef.current = window.setTimeout(() => {
          setStatus("idle");
          fireBend();
        }, resetAfter);
      }
    } catch {
      setStatus("error");
      fireBend();
      timerRef.current = window.setTimeout(() => setStatus("idle"), 1800);
    }
  };

  const label =
    status === "pending"
      ? pendingLabel
      : status === "success"
        ? successLabel
        : status === "error"
          ? errorLabel
          : children;

  const sizeSpec =
    size === "sm"
      ? { h: "h-9 pl-4 text-[length:var(--tone-text-sm)]", drop: 36, apartGap: 14, mergedGap: 4 }
      : size === "lg"
        ? { h: "h-12 pl-6 text-[length:var(--tone-text-base)]", drop: 48, apartGap: 18, mergedGap: 6 }
        : { h: "h-10 pl-5 text-[length:var(--tone-text-caption)]", drop: 40, apartGap: 16, mergedGap: 5 };

  const isApart = status === "idle" || status === "error";
  const spacerW = isApart ? sizeSpec.drop + sizeSpec.apartGap : sizeSpec.drop - 2;

  return (
    <button
      type="button"
      data-tone-glass-host=""
      disabled={disabled || status === "pending"}
      onClick={handleClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={
        {
          "--tone-glass-bend": bendPulse,
          ...style,
        } as React.CSSProperties
      }
      className={toneCn(
        "tone-focus relative inline-flex cursor-pointer items-center justify-center overflow-visible rounded-[var(--tone-radius-pill)] font-medium whitespace-nowrap select-none disabled:cursor-wait",
        material === "tinted"
          ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          : "tone-glass-lens text-[var(--tone-ink)]",
        sizeSpec.h,
        "pr-1",
        className
      )}
      {...rest}
    >
      <ToneLiquidLayer
        preset={material === "tinted" ? "tinted" : "clear"}
        material={material}
        droplet={isApart ? "apart" : "merged"}
        pulse={pulseCount}
        cohesion={cohesion}
        backdropRef={backdropRef}
        disabled={disabled}
        allowNested={true}
        optics={{ dispersion: 0.12, rimShine: 0, cursorLight: true }}
      />
      {/* Smoothly animated label slot */}
      <span
        data-tone-glass-bend=""
        style={
          labelWidth !== null
            ? {
                width: `${labelWidth}px`,
                transition: "width 280ms var(--tone-ease-spring-snappy)",
              }
            : undefined
        }
        className="relative z-10 inline-flex items-center overflow-hidden"
      >
        <span ref={labelInnerRef} className="inline-flex shrink-0 items-center">
          <ToneGlassSwap swapKey={status}>{label}</ToneGlassSwap>
        </span>
      </span>
      {/* Smoothly collapsing droplet spacer */}
      <span
        aria-hidden="true"
        style={{
          width: `${spacerW}px`,
          transition: "width 320ms var(--tone-ease-spring-snappy)",
        }}
        className="pointer-events-none inline-block shrink-0"
      />
      {/* Persistent droplet icon morphing arrow -> spinner -> self-drawing checkmark */}
      <span
        data-tone-glass-drop=""
        aria-hidden="true"
        style={{
          width: sizeSpec.drop,
          height: sizeSpec.drop,
          transform: isApart
            ? hovered
              ? "translate3d(1.5px, 0, 0)"
              : "translate3d(0, 0, 0)"
            : "translate3d(-3px, 0, 0)",
          transition: "transform 280ms var(--tone-ease-spring-snappy)",
        }}
        className="pointer-events-none absolute top-0 right-0 z-10 inline-flex items-center justify-center"
      >
        {status === "pending" ? (
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="tone-spinner"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        ) : status === "success" ? (
          <svg
            key={`check-${pulseCount}`}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 13l4.5 4.5L19 7.5" className="tone-glass-check-draw" />
          </svg>
        ) : (
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        )}
      </span>
    </button>
  );
}

/* ==========================================================================
 * ToneSlideToConfirm — Deliberate Irreversible Action Slide Bar
 * ========================================================================== */

export type ToneSlideConfirmState = "idle" | "pending" | "success" | "error";
export type ToneSlideConfirmSize = "sm" | "md" | "lg" | "hero";

export interface ToneSlideToConfirmProps {
  /** Instruction inside the track (e.g. "Slide to explore" / "滑动探索组件"). */
  label: string;
  /** Runs once the thumb crosses the threshold or reaches the end. */
  onConfirm: () => unknown | Promise<unknown>;
  pendingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  /** Completion threshold (0.6..0.98, default 0.85). */
  threshold?: number;
  /** Milliseconds after success before resetting to idle (0 = stay confirmed). */
  resetAfter?: number;
  /** Track scale (`"hero"` renders the sculptural 384x96px flagship centerpiece). */
  size?: ToneSlideConfirmSize;
  /** Subtle light sweep across the idle instruction label (default `true`). */
  shimmer?: boolean;
  /** Whether to flood the track behind the orb with `fillColor` (defaults to `false` on `size="hero"`, `true` otherwise). */
  fill?: boolean;
  /** Custom fill color CSS value (defaults to Apple sky-blue `#3291ff`). */
  fillColor?: string;
  /** Automatically lean the page inward with `tonePullPage` while dragging (default `false`). */
  sweep?: boolean;
  /** Continuous drag progress hook (e.g. to drive `tonePullPage`). */
  onPull?: (progress: number, dragging: boolean, trackEl: HTMLDivElement | null) => void;
  /** Fired right as the thumb crosses confirmation threshold with focal viewport point. */
  onSweep?: (point: { x: number; y: number }, trackEl: HTMLDivElement | null) => void;
  disabled?: boolean;
  className?: string;
}

const SLIDE_SIZE_SPEC: Record<
  ToneSlideConfirmSize,
  { height: number; pad: number; maxWidth: string; fontSize: number; icon: number; labelPad: string; textShift: number }
> = {
  sm: { height: 42, pad: 4, maxWidth: "max-w-[260px]", fontSize: 13, icon: 15, labelPad: "pl-11 pr-5", textShift: 12 },
  md: { height: 48, pad: 4, maxWidth: "max-w-[300px]", fontSize: 14, icon: 17, labelPad: "pl-12 pr-6", textShift: 12 },
  lg: { height: 56, pad: 4, maxWidth: "max-w-[340px]", fontSize: 15, icon: 20, labelPad: "pl-14 pr-6", textShift: 16 },
  hero: { height: 96, pad: 4, maxWidth: "max-w-[384px]", fontSize: 20, icon: 28, labelPad: "pl-[96px] pr-8", textShift: 34 },
};

const LIGHT_FROST_EDGE_RGB: ToneLiquidRgb = [0.914, 0.922, 0.937];
const DARK_FROST_EDGE_RGB: ToneLiquidRgb = [0.84, 0.85, 0.875];

/**
 * Deliberate sculptural slide-to-confirm track with a WebGL2 crystal droplet thumb.
 * At rest, the thumb sits as a pure snow-white capsule (`frost = 1`, zero muddy inner bands);
 * grabbing or sliding melts it (`frost: 1 -> 0`) into a 0-frost magnifying liquid crystal orb
 * that bends the monochrome track & text purely (`fill={false}` on `size="hero"`).
 */
export function ToneSlideToConfirm({
  label,
  onConfirm,
  pendingLabel = "Confirming…",
  successLabel = "Confirmed",
  errorLabel = "Failed — try again",
  threshold = 0.85,
  resetAfter = 2400,
  size = "md",
  shimmer = true,
  fill: fillProp,
  fillColor: customFillColor,
  sweep = false,
  onPull,
  onSweep,
  disabled = false,
  className = "",
}: ToneSlideToConfirmProps) {
  const showFill = fillProp ?? size !== "hero";
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const thumbDomRef = React.useRef<HTMLSpanElement | null>(null);
  const fillDomRef = React.useRef<HTMLDivElement | null>(null);
  const pullHandleRef = React.useRef<TonePagePullHandle | null>(null);
  const [status, setStatus] = React.useState<ToneSlideConfirmState>("idle");
  const [progress, setProgress] = React.useState(0);
  const [draggingUi, setDraggingUi] = React.useState(false);
  const statusRef = React.useRef(status);
  statusRef.current = status;

  const progressRef = React.useRef(0);
  const draggingRef = React.useRef(false);
  const dragStartRef = React.useRef({ x: 0, startP: 0, lastX: 0, lastT: 0, vx: 0 });
  const resetTimerRef = React.useRef<number>(0);

  React.useEffect(
    () => () => {
      window.clearTimeout(resetTimerRef.current);
      pullHandleRef.current?.dispose();
      pullHandleRef.current = null;
    },
    []
  );

  const spec = SLIDE_SIZE_SPEC[size];
  const heightPx = spec.height;
  const thumbPad = spec.pad;
  const thumbSize = heightPx - thumbPad * 2;

  const commitConfirm = React.useCallback(async () => {
    if (disabled || statusRef.current === "pending" || statusRef.current === "success") return;
    window.clearTimeout(resetTimerRef.current);
    pullHandleRef.current?.dispose();
    pullHandleRef.current = null;
    setDraggingUi(false);
    progressRef.current = 1;
    setProgress(1);
    setStatus("pending");
    const tr = trackRef.current?.getBoundingClientRect();
    const focal = tr
      ? { x: tr.left + tr.width * 0.5, y: tr.top + tr.height * 0.5 }
      : { x: typeof window !== "undefined" ? window.innerWidth * 0.5 : 640, y: 400 };
    onPull?.(1, false, trackRef.current);
    onSweep?.(focal, trackRef.current);
    getToneLiquidEngine()?.wake();
    try {
      await onConfirm();
      setStatus("success");
      getToneLiquidEngine()?.wake();
      if (resetAfter > 0) {
        resetTimerRef.current = window.setTimeout(() => {
          progressRef.current = 0;
          setProgress(0);
          setStatus("idle");
          getToneLiquidEngine()?.wake();
        }, resetAfter);
      }
    } catch {
      setStatus("error");
      progressRef.current = 0;
      setProgress(0);
      getToneLiquidEngine()?.wake();
      resetTimerRef.current = window.setTimeout(() => {
        setStatus("idle");
        getToneLiquidEngine()?.wake();
      }, 2000);
    }
  }, [disabled, onConfirm, onPull, onSweep, resetAfter]);

  // Unified singleton WebGL2 thumb renderer (pure white orb at rest -> 0-frost magnifying lens on drag)
  React.useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!track || !canvas || !ctx || disabled || isToneLiquidOpticsRestricted()) return;
    if (track.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')) return;
    const engine = getToneLiquidEngine();
    if (!engine) return;

    const posSpring: ToneLiquidSpring = { x: progressRef.current, v: 0 };
    const liftSpring: ToneLiquidSpring = { x: 0, v: 0 };
    let ready = false;
    let w = 0;
    let h = heightPx;
    let surface: ToneLiquidRgb = [0.984, 0.984, 0.988];
    let trackBg = "rgba(0,0,0,0.06)";
    let textColor = "rgba(9,9,11,0.58)";
    let activeFillCss = customFillColor ?? "#3291ff";
    let fillRgb: ToneLiquidRgb = [0.196, 0.569, 1];
    let restThumbColor: ToneLiquidRgb = [1, 1, 1];
    let isDarkTheme = false;

    const readStyles = () => {
      const r = track.getBoundingClientRect();
      w = r.width;
      h = r.height || heightPx;
      const st = window.getComputedStyle(track);
      trackBg = st.backgroundColor;
      const s = engine.resolveColor(toneLiquidSurfaceColorOf(track.parentElement));
      surface = [s[0], s[1], s[2]];
      isDarkTheme = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.45;
      textColor = isDarkTheme ? "rgba(250,250,250,0.68)" : "rgba(9,9,11,0.58)";
      activeFillCss = customFillColor ?? "#3291ff";
      const fr = engine.resolveColor(activeFillCss);
      fillRgb = [fr[0], fr[1], fr[2]];
      restThumbColor = isDarkTheme ? [0.94, 0.945, 0.96] : [1, 1, 1];
    };

    const syncDom = (pVal: number) => {
      const travel = Math.max(1, (w || track.offsetWidth || 260) - thumbPad * 2 - thumbSize);
      const tx = toneLiquidClamp(pVal, -0.04, 1.04) * travel;
      if (thumbDomRef.current) {
        thumbDomRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, -50%, 0)`;
      }
      if (fillDomRef.current) {
        const fillW = showFill && pVal > 0.005 ? Math.min(w || 384, thumbPad + thumbSize + tx) : 0;
        fillDomRef.current.style.width = `${fillW.toFixed(1)}px`;
        fillDomRef.current.style.opacity = showFill && pVal > 0.005 ? "1" : "0";
      }
    };

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: true,
      step: (dt, still) => {
        const targetP = progressRef.current;
        const targetLift = draggingRef.current ? 1 : 0;
        if (still) {
          posSpring.x = targetP;
          liftSpring.x = targetLift;
          posSpring.v = liftSpring.v = 0;
          syncDom(posSpring.x);
          return false;
        }
        const a = stepToneSpring(
          posSpring,
          targetP,
          draggingRef.current ? TONE_LIQUID_SPRINGS.drag : TONE_LIQUID_SPRINGS.slide,
          dt
        );
        const b = stepToneSpring(liftSpring, targetLift, TONE_LIQUID_SPRINGS.press, dt);
        syncDom(posSpring.x);
        return a || b;
      },
      lens: (refresh) => {
        if (refresh || w < 2) readStyles();
        if (w < 2) return null;
        const padX = Math.max(22, Math.round(thumbSize * 0.48));
        const padTop = Math.max(20, Math.round(thumbSize * 0.38));
        const padBottom = Math.max(28, Math.round(thumbSize * 0.72));
        const t = toneLiquidClamp(liftSpring.x);
        const p = toneLiquidClamp(posSpring.x);
        const isSuccess = statusRef.current === "success";
        const travel = Math.max(1, w - thumbPad * 2 - thumbSize);
        const cxLocal = thumbPad + thumbSize / 2 + p * travel;
        const speedStretch = toneLiquidClamp(Math.abs(posSpring.v) * 0.085, 0, 0.22) * t;
        const baseR = thumbSize / 2;
        const swellScale = 1 + 0.16 * t;
        const hx = baseR * (swellScale + speedStretch);
        const hy = baseR * (swellScale - speedStretch * 0.55);
        const unit = (thumbSize / 80) * ((80 * 1.35) / TONE_LIQUID_DESIGN_HEIGHT);
        const rect = track.getBoundingClientRect();
        const frost = isSuccess ? 0.92 : 1 - t;
        const clear = toneLiquidClamp(1 - frost);
        const strength = Math.max(clear, 1e-4);
        const targetShadow = 0.042 * (1 - clear) + 0.12 * toneLiquidLerp(0.65, 1, t) * clear;
        const shownLabel =
          statusRef.current === "pending"
            ? pendingLabel
            : statusRef.current === "success"
              ? successLabel
              : statusRef.current === "error"
                ? errorLabel
                : label;

        return {
          left: -padX,
          top: -padTop,
          width: w + padX * 2,
          height: h + padTop + padBottom,
          unit,
          cx: padX + cxLocal,
          cy: padTop + h / 2,
          hx,
          hy,
          radius: hy,
          bodyX: 0,
          frostEdgeColor: isSuccess
            ? undefined
            : isDarkTheme
              ? DARK_FROST_EDGE_RGB
              : LIGHT_FROST_EDGE_RGB,
          bevel: toneLiquidLerp(40, 62, t),
          shadow: targetShadow / strength,
          shadowSoftness: 32,
          shadowOffset: 18,
          strength,
          color: isSuccess && showFill ? fillRgb : restThumbColor,
          surface,
          edgeClear: 0,
          rimShine: 0,
          cursorLight: true,
          pointerLight: true,
          refraction: {
            part: true,
            paint: (back) => {
              back.save();
              back.translate(padX, padTop);
              back.fillStyle = toneLiquidRgbCss(surface);
              back.fillRect(-padX, -padTop, w + padX * 2, h + padTop + padBottom);
              back.beginPath();
              back.roundRect(0, 0, w, h, h / 2);
              back.fillStyle = trackBg;
              back.fill();
              if (showFill && p > 0.008) {
                back.save();
                back.beginPath();
                back.roundRect(0, 0, w, h, h / 2);
                back.clip();
                back.fillStyle = activeFillCss;
                back.beginPath();
                back.roundRect(0, 0, Math.max(h, cxLocal + baseR * 0.4), h, h / 2);
                back.fill();
                back.restore();
              }
              back.font = `500 ${spec.fontSize}px -apple-system, BlinkMacSystemFont, "Geist Variable", "Geist", sans-serif`;
              back.fillStyle = showFill && p > 0.45 ? "#ffffff" : textColor;
              back.textAlign = "center";
              back.textBaseline = "middle";
              back.fillText(shownLabel, w / 2 + spec.textShift, h / 2 + 0.5);
              back.restore();
            },
            refract: toneLiquidLerp(0, 42, t),
            magnify: toneLiquidLerp(0, 0.14, t),
            dispersion: 0.12 * clear,
            blurCenter: toneLiquidLerp(0.35, 0.2, t),
            blurEdge: 2.0,
            frost,
          },
          screenX: rect.left + cxLocal,
          screenY: rect.top + h / 2,
        };
      },
      drawn: () => {
        if (ready) return;
        ready = true;
        track.dataset.toneSlideReady = "true";
      },
      lost: () => {
        ready = false;
        delete track.dataset.toneSlideReady;
      },
    };

    const wakeDirty = () => {
      view.dirty = true;
      engine.wake();
    };
    const ro = new ResizeObserver(wakeDirty);
    ro.observe(track);
    engine.add(view);

    return () => {
      engine.remove(view);
      ro.disconnect();
      delete track.dataset.toneSlideReady;
    };
  }, [
    disabled,
    heightPx,
    thumbPad,
    thumbSize,
    label,
    pendingLabel,
    successLabel,
    errorLabel,
    spec.fontSize,
    spec.textShift,
    showFill,
    customFillColor,
  ]);

  const maxTravel = () =>
    Math.max(1, (trackRef.current?.offsetWidth ?? 260) - thumbPad * 2 - thumbSize);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || status === "pending" || status === "success" || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setDraggingUi(true);
    const now = performance.now();
    dragStartRef.current = {
      x: e.clientX,
      startP: progressRef.current,
      lastX: e.clientX,
      lastT: now,
      vx: 0,
    };
    if (sweep && !pullHandleRef.current) {
      pullHandleRef.current = tonePullPage({
        point: trackRef.current,
        keep: trackRef.current,
        drag: 0.2,
        dragCurve: 3,
      });
    }
    onPull?.(progressRef.current, true, trackRef.current);
    getToneLiquidEngine()?.wake();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - dragStartRef.current.lastT);
    dragStartRef.current.vx = (e.clientX - dragStartRef.current.lastX) / dt;
    dragStartRef.current.lastX = e.clientX;
    dragStartRef.current.lastT = now;
    const next = toneLiquidClamp(
      dragStartRef.current.startP + (e.clientX - dragStartRef.current.x) / maxTravel()
    );
    progressRef.current = next;
    setProgress(next);
    pullHandleRef.current?.update(next);
    onPull?.(next, true, trackRef.current);
    getToneLiquidEngine()?.wake();
    if (next >= 0.99) {
      draggingRef.current = false;
      void commitConfirm();
    }
  };

  const onPointerEnd = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDraggingUi(false);
    const flicked = dragStartRef.current.vx > 0.55 && progressRef.current > 0.48;
    if (progressRef.current >= threshold || flicked) {
      void commitConfirm();
    } else {
      progressRef.current = 0;
      setProgress(0);
      pullHandleRef.current?.release(260);
      pullHandleRef.current = null;
      onPull?.(0, false, trackRef.current);
      getToneLiquidEngine()?.wake();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || status === "pending" || status === "success") return;
    if (e.key === "End" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      void commitConfirm();
    } else if (e.key === "Home") {
      e.preventDefault();
      progressRef.current = 0;
      setProgress(0);
      getToneLiquidEngine()?.wake();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = toneLiquidClamp(progressRef.current + 0.15);
      progressRef.current = next;
      setProgress(next);
      getToneLiquidEngine()?.wake();
      if (next >= threshold) void commitConfirm();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const next = toneLiquidClamp(progressRef.current - 0.15);
      progressRef.current = next;
      setProgress(next);
      getToneLiquidEngine()?.wake();
    }
  };

  const displayText =
    status === "pending"
      ? pendingLabel
      : status === "success"
        ? successLabel
        : status === "error"
          ? errorLabel
          : label;

  // Bare membrane subtle vertical swell while dragging in monochrome `fill={false}` mode
  const membraneScaleY = !showFill && draggingUi ? 1 + 0.032 * Math.sin(progress * Math.PI * 0.85 + 0.25) : 1;

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-disabled={disabled}
      data-tone-slide-size={size}
      data-tone-slide-fill={showFill ? "true" : "false"}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
      style={{
        height: heightPx,
        transform: membraneScaleY !== 1 ? `scaleY(${membraneScaleY.toFixed(4)})` : undefined,
        transition: draggingUi ? "transform 160ms var(--tone-ease-out)" : "transform 320ms var(--tone-ease-spring-snappy)",
      }}
      className={toneCn(
        "tone-focus relative flex w-full touch-none items-center justify-center overflow-visible rounded-[var(--tone-radius-pill)] bg-black/[0.06] select-none dark:bg-white/[0.09]",
        spec.maxWidth,
        disabled ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing",
        className
      )}
    >
      {/* Optional trailing fill clipped cleanly inside the pill track (disabled when fill={false}) */}
      {showFill && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--tone-radius-pill)]">
          <div
            ref={fillDomRef}
            style={{
              backgroundColor: customFillColor ?? "var(--tone-control-accent, #3291ff)",
              width: 0,
              opacity: 0,
            }}
            className="h-full rounded-[var(--tone-radius-pill)] transition-opacity duration-150"
          />
        </div>
      )}
      <canvas
        ref={canvasRef}
        data-tone-glass-skip=""
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: 12,
          maxWidth: "none",
          pointerEvents: "none",
          width: 0,
          height: 0,
        }}
      />
      <span
        style={{ fontSize: spec.fontSize }}
        className={toneCn(
          "pointer-events-none relative z-10 w-full text-center font-medium tracking-[-0.015em] transition-colors duration-150",
          spec.labelPad,
          showFill && (progress > 0.45 || status === "success")
            ? "text-white"
            : shimmer && status === "idle" && !disabled
              ? "tone-shimmer-text"
              : "text-[var(--tone-ink-muted)]"
        )}
      >
        <ToneGlassSwap swapKey={status}>{displayText}</ToneGlassSwap>
      </span>
      <span
        ref={thumbDomRef}
        aria-hidden="true"
        style={{
          width: thumbSize,
          height: thumbSize,
          left: thumbPad,
          transform: "translate3d(0px, -50%, 0)",
        }}
        className={toneCn(
          "pointer-events-none absolute top-1/2 z-20 inline-flex items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-colors duration-150 dark:bg-[#eaecf0]",
          status === "success" && showFill ? "text-white" : "text-[#09090b]",
          "[[data-tone-slide-ready='true']_&]:bg-transparent [[data-tone-slide-ready='true']_&]:shadow-none"
        )}
      >
        {status === "pending" ? (
          <svg
            width={spec.icon}
            height={spec.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="tone-spinner"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        ) : status === "success" ? (
          <svg
            width={spec.icon}
            height={spec.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 13l4.5 4.5L19 7.5" className="tone-glass-check-draw" />
          </svg>
        ) : (
          <svg
            width={spec.icon}
            height={spec.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        )}
      </span>
    </div>
  );
}

/* ==========================================================================
 * ToneLiquidSlider — Base UI Range Slider with Unified WebGL2 Expanding Lens
 * ========================================================================== */

/** Calibrated design-unit optical constants shared by `ToneLiquidSlider` & `ToneSlider`. */
export const TONE_LIQUID_SLIDER_SPEC = {
  trackDesignH: 32,
  trackHeightMd: 12,
  restDesignW: 132,
  restDesignH: 68,
  lensDesignW: 245,
  lensDesignH: 120,
  pressLeadDesign: 22,
  refract: 37,
  bevel: 62,
  magnify: 0,
  dispersion: 0.12,
  shiftXFactor: -60,
} as const;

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
 * Range slider built on `@base-ui/react/slider` with Apple-calibrated 12px track (`#c6c5c9` / `#34353b`
 * + `#3291ff`). At rest, the thumb is a pure alabaster-white pill (`49.5x25.5px`, `clear = 0` zero gray
 * inner shadow); on hold/drag it blooms into a dramatic `91.9x45px` (`1.86x / 1.76x`) 0-frost magnifying
 * water droplet offset by `PRESS_LEAD = 22` so the blue/gray boundary curves across the optical bevel.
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
  const [pointerFocused, setPointerFocused] = React.useState(false);
  const val = controlledValue !== undefined ? controlledValue : uncontrolled;
  const pct = max > min ? toneLiquidClamp((val - min) / (max - min)) : 0;

  const trackWrapRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const pctRef = React.useRef(pct);
  pctRef.current = pct;
  const dragRef = React.useRef(dragging);
  dragRef.current = dragging;

  React.useEffect(() => {
    if (!dragging) return;
    const stop = () => setDragging(false);
    window.addEventListener("pointerup", stop, { passive: true });
    window.addEventListener("pointercancel", stop, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [dragging]);

  React.useEffect(() => {
    const wrap = trackWrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx || disabled || isToneLiquidOpticsRestricted()) return;
    if (wrap.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')) return;
    const engine = getToneLiquidEngine();
    if (!engine) return;

    const liftSpring: ToneLiquidSpring = { x: 0, v: 0 };
    const xSpring: ToneLiquidSpring = { x: pctRef.current, v: 0 };
    let ready = false;
    let surface: ToneLiquidRgb = [0.925, 0.925, 0.933];
    let fillCol = "#3291ff";
    let trackCol = "#c6c5c9";
    let restThumb: ToneLiquidRgb = [1, 1, 1];
    let isDarkTheme = false;
    let w = 0;

    const readLook = () => {
      w = wrap.offsetWidth;
      const s = engine.resolveColor(toneLiquidSurfaceColorOf(wrap.parentElement));
      surface = [s[0], s[1], s[2]];
      isDarkTheme = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.45;
      trackCol = isDarkTheme ? "#34353b" : "#c6c5c9";
      restThumb = isDarkTheme ? [0.94, 0.945, 0.96] : [1, 1, 1];
      fillCol =
        tone === "accent" ? "#3291ff" : isDarkTheme ? "#fafafa" : "#171717";
    };

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: true,
      step: (dt, still) => {
        const tp = pctRef.current;
        const tl = dragRef.current ? 1 : 0;
        if (still) {
          xSpring.x = tp;
          liftSpring.x = tl;
          xSpring.v = liftSpring.v = 0;
          return false;
        }
        const a = stepToneSpring(
          xSpring,
          tp,
          dragRef.current ? TONE_LIQUID_SPRINGS.drag : TONE_LIQUID_SPRINGS.slide,
          dt
        );
        const b = stepToneSpring(liftSpring, tl, TONE_LIQUID_SPRINGS.press, dt);
        return a || b;
      },
      lens: (refresh) => {
        if (refresh || w < 2) readLook();
        if (w < 2) return null;
        const t = toneLiquidClamp(liftSpring.x);
        const trackH = TONE_LIQUID_SLIDER_SPEC.trackHeightMd;
        const unit = trackH / TONE_LIQUID_SLIDER_SPEC.trackDesignH; // constant 0.375
        const restW = TONE_LIQUID_SLIDER_SPEC.restDesignW * unit; // 49.5px
        const restH = TONE_LIQUID_SLIDER_SPEC.restDesignH * unit; // 25.5px
        const lensW = TONE_LIQUID_SLIDER_SPEC.lensDesignW * unit; // 91.875px
        const lensH = TONE_LIQUID_SLIDER_SPEC.lensDesignH * unit; // 45px
        const padX = 56;
        const padY = 34;
        const h = 48;
        const signedStretch = toneLiquidClamp(xSpring.v * 0.065, -0.22, 0.22) * t;
        const absStretch = Math.abs(signedStretch);
        const thumbW = toneLiquidLerp(restW, lensW, t) * (1 + absStretch);
        const thumbH = toneLiquidLerp(restH, lensH, t) * (1 - absStretch * 0.42);
        const inset = (restW / 2) * (1 - 0.44 * t);
        const p = toneLiquidClamp(xSpring.x);
        const fillEndX = inset + p * Math.max(1, w - 2 * inset);
        const pressLeadPx = TONE_LIQUID_SLIDER_SPEC.pressLeadDesign * unit * t;
        const cxLocal = toneLiquidClamp(fillEndX - pressLeadPx, thumbW * 0.34, w - thumbW * 0.34);
        const rect = wrap.getBoundingClientRect();
        const frost = 1 - t;
        const clear = toneLiquidClamp(1 - frost);
        const strength = Math.max(clear, 1e-4);
        const targetShadow = 0.038 * (1 - clear) + 0.12 * toneLiquidLerp(0.55, 1, t) * clear;

        return {
          left: -padX,
          top: -padY,
          width: w + padX * 2,
          height: h + padY * 2,
          unit,
          cx: padX + cxLocal,
          cy: padY + h / 2,
          hx: thumbW / 2,
          hy: thumbH / 2,
          radius: thumbH / 2,
          bodyX: 0,
          frostEdgeColor: isDarkTheme ? DARK_FROST_EDGE_RGB : LIGHT_FROST_EDGE_RGB,
          bevel: toneLiquidLerp(40, TONE_LIQUID_SLIDER_SPEC.bevel, t),
          shadow: targetShadow / strength,
          shadowSoftness: 32,
          shadowOffset: 16,
          strength,
          color: restThumb,
          surface,
          edgeClear: 0,
          rimShine: 0,
          cursorLight: true,
          pointerLight: true,
          refraction: {
            part: true,
            paint: (back) => {
              back.save();
              back.translate(padX, padY);
              back.fillStyle = toneLiquidRgbCss(surface);
              back.fillRect(-padX, -padY, w + padX * 2, h + padY * 2);
              const ty = (h - trackH) / 2;
              back.beginPath();
              back.roundRect(0, ty, w, trackH, trackH / 2);
              back.fillStyle = trackCol;
              back.fill();
              back.beginPath();
              back.roundRect(0, ty, Math.max(trackH, fillEndX), trackH, trackH / 2);
              back.fillStyle = fillCol;
              back.fill();
              back.restore();
            },
            refract: toneLiquidLerp(0, TONE_LIQUID_SLIDER_SPEC.refract, t),
            magnify: TONE_LIQUID_SLIDER_SPEC.magnify,
            dispersion: TONE_LIQUID_SLIDER_SPEC.dispersion * clear,
            blurCenter: toneLiquidLerp(0.35, 0.2, t),
            blurEdge: 1.9,
            shiftX: signedStretch * TONE_LIQUID_SLIDER_SPEC.shiftXFactor,
            frost,
          },
          screenX: rect.left + cxLocal,
          screenY: rect.top + h / 2,
        };
      },
      drawn: () => {
        if (ready) return;
        ready = true;
        wrap.dataset.toneSliderReady = "true";
      },
      lost: () => {
        ready = false;
        delete wrap.dataset.toneSliderReady;
      },
    };

    const wakeDirty = () => {
      view.dirty = true;
      engine.wake();
    };
    const ro = new ResizeObserver(wakeDirty);
    ro.observe(wrap);
    engine.add(view);
    return () => {
      engine.remove(view);
      ro.disconnect();
      delete wrap.dataset.toneSliderReady;
    };
  }, [disabled, tone]);

  React.useEffect(() => {
    getToneLiquidEngine()?.wake();
  }, [pct, dragging]);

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
      <div ref={trackWrapRef} className="relative flex h-12 items-center overflow-visible">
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
            setPointerFocused(true);
            setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={() => setPointerFocused(false)}
          onBlur={() => setPointerFocused(false)}
          className="relative flex w-full cursor-pointer items-center py-2.5 select-none"
        >
          <BaseSlider.Control className="group relative flex w-full items-center">
            <BaseSlider.Track
              className={toneCn(
                "relative h-3 w-full overflow-hidden rounded-full bg-[var(--tone-switch-track)]",
                !dragging &&
                  !pointerFocused &&
                  "group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-2 group-has-[:focus-visible]:outline-[var(--tone-control-accent,#3291ff)]"
              )}
            >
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
 * ToneLiquidSwitch — Base UI Switch with Drag/Flick & WebGL2 Expanding Droplet
 * ========================================================================== */

/** Calibrated design-unit optical & flick constants shared by `ToneLiquidSwitch` & `ToneSwitch`. */
export const TONE_LIQUID_SWITCH_SPEC = {
  trackW: 64,
  trackH: 28,
  restKnobW: 37.8,
  restKnobH: 23.8,
  heldScale: 1.55,
  refract: 26,
  bevel: 62,
  dispersion: 0.12,
  flickSpeed: 0.11,
  flickWindowMs: 80,
} as const;

export interface ToneLiquidSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  tone?: "primary" | "accent";
  disabled?: boolean;
  className?: string;
}

/**
 * Toggle switch built on `@base-ui/react/switch` (`64x28px`) with pointer drag + flick velocity
 * toggle (`0.11 px/ms`, `80ms` window). Pure luminous white resting capsule (`clear = 0` zero gray
 * inner shadow) that swells `1.55x` into a crystal-clear magnifying WebGL2 droplet on press/drag.
 */
export function ToneLiquidSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  tone = "accent",
  disabled = false,
  className = "",
}: ToneLiquidSwitchProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
  const [pressed, setPressed] = React.useState(false);
  const checked = controlledChecked !== undefined ? controlledChecked : uncontrolled;

  const wrapRef = React.useRef<HTMLSpanElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const checkedRef = React.useRef(checked);
  checkedRef.current = checked;
  const pressedRef = React.useRef(pressed);
  pressedRef.current = pressed;
  const dragPosRef = React.useRef<number | null>(null);
  const dragStateRef = React.useRef<{
    id: number;
    startX: number;
    startPos: number;
    moved: boolean;
    samples: Array<{ x: number; t: number }>;
  } | null>(null);
  const suppressClickRef = React.useRef(false);

  const commitChecked = React.useCallback(
    (next: boolean) => {
      if (controlledChecked === undefined) setUncontrolled(next);
      onCheckedChange?.(next);
    },
    [controlledChecked, onCheckedChange]
  );

  React.useEffect(() => {
    if (!pressed) return;
    const stop = () => {
      setPressed(false);
      dragPosRef.current = null;
      dragStateRef.current = null;
    };
    window.addEventListener("pointerup", stop, { passive: true });
    window.addEventListener("pointercancel", stop, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [pressed]);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx || disabled || isToneLiquidOpticsRestricted()) return;
    if (wrap.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')) return;
    const engine = getToneLiquidEngine();
    if (!engine) return;

    const posSpring: ToneLiquidSpring = { x: checkedRef.current ? 1 : 0, v: 0 };
    const liftSpring: ToneLiquidSpring = { x: 0, v: 0 };
    const knobSpringSpec = { omega: 15, zeta: 0.7 };
    let ready = false;
    let surface: ToneLiquidRgb = [0.925, 0.925, 0.933];
    let onTrackRgb: ToneLiquidRgb = [0.196, 0.569, 1];
    let offTrackRgb: ToneLiquidRgb = [0.776, 0.773, 0.788];
    let restThumb: ToneLiquidRgb = [1, 1, 1];
    let isDarkTheme = false;
    const { trackW, trackH, restKnobW, restKnobH, heldScale, refract, bevel } =
      TONE_LIQUID_SWITCH_SPEC;
    const unit = trackH / 60;

    const readLook = () => {
      const s = engine.resolveColor(toneLiquidSurfaceColorOf(wrap.parentElement));
      surface = [s[0], s[1], s[2]];
      isDarkTheme = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.45;
      const offC = engine.resolveColor(isDarkTheme ? "#34353b" : "#c6c5c9");
      offTrackRgb = [offC[0], offC[1], offC[2]];
      const onC = engine.resolveColor(
        tone === "accent" ? "#3291ff" : isDarkTheme ? "#fafafa" : "#171717"
      );
      onTrackRgb = [onC[0], onC[1], onC[2]];
      restThumb = isDarkTheme ? [0.94, 0.945, 0.96] : [1, 1, 1];
    };

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: true,
      step: (dt, still) => {
        const tx = dragPosRef.current !== null ? dragPosRef.current : checkedRef.current ? 1 : 0;
        const travelling = Math.abs(posSpring.x - tx) > 0.045;
        const tl = pressedRef.current || travelling ? 1 : 0;
        if (still) {
          posSpring.x = tx;
          liftSpring.x = pressedRef.current ? 1 : 0;
          posSpring.v = liftSpring.v = 0;
          return false;
        }
        const a = stepToneSpring(
          posSpring,
          tx,
          dragPosRef.current !== null ? TONE_LIQUID_SPRINGS.drag : knobSpringSpec,
          dt
        );
        const b = stepToneSpring(liftSpring, tl, TONE_LIQUID_SPRINGS.press, dt);
        return a || b;
      },
      lens: (refresh) => {
        if (refresh) readLook();
        const t = toneLiquidClamp(liftSpring.x);
        const p = toneLiquidClamp(posSpring.x);
        const padX = 28;
        const padY = 22;
        const speedStretch =
          toneLiquidClamp(Math.abs(posSpring.v) * 0.055, 0, 0.16) * Math.max(t, 0.35);
        const knobW = toneLiquidLerp(restKnobW, restKnobW * heldScale, t) * (1 + speedStretch);
        const knobH = toneLiquidLerp(restKnobH, restKnobH * heldScale, t) * (1 - speedStretch * 0.4);
        const edgePad = (trackH - restKnobH) / 2;
        const cxLocal = toneLiquidLerp(
          edgePad + restKnobW / 2,
          trackW - edgePad - restKnobW / 2,
          p
        );
        const rect = wrap.getBoundingClientRect();
        const darkOnPrimary = isDarkTheme && tone === "primary" && p > 0.5;
        const knobColor: ToneLiquidRgb = darkOnPrimary ? [0.09, 0.1, 0.12] : restThumb;
        const frost = 1 - t;
        const clear = toneLiquidClamp(1 - frost);
        const strength = Math.max(clear, 1e-4);
        const targetShadow = 0.038 * (1 - clear) + 0.12 * toneLiquidLerp(0.55, 1, t) * clear;

        return {
          left: -padX,
          top: -padY,
          width: trackW + padX * 2,
          height: trackH + padY * 2,
          unit,
          cx: padX + cxLocal,
          cy: padY + trackH / 2,
          hx: knobW / 2,
          hy: knobH / 2,
          radius: knobH / 2,
          bodyX: 0,
          frostEdgeColor: darkOnPrimary
            ? undefined
            : isDarkTheme
              ? DARK_FROST_EDGE_RGB
              : LIGHT_FROST_EDGE_RGB,
          bevel: toneLiquidLerp(40, bevel, t),
          shadow: targetShadow / strength,
          shadowSoftness: 30,
          shadowOffset: 14,
          strength,
          color: knobColor,
          surface,
          edgeClear: 0,
          rimShine: 0,
          cursorLight: true,
          pointerLight: true,
          refraction: {
            paint: (back) => {
              back.save();
              back.translate(padX, padY);
              back.fillStyle = toneLiquidRgbCss(surface);
              back.fillRect(-padX, -padY, trackW + padX * 2, trackH + padY * 2);
              back.beginPath();
              back.roundRect(0, 0, trackW, trackH, trackH / 2);
              back.fillStyle = toneLiquidRgbCss(toneLiquidMixRgb(offTrackRgb, onTrackRgb, p));
              back.fill();
              back.restore();
            },
            refract: toneLiquidLerp(0, refract, t),
            magnify: 0,
            dispersion: TONE_LIQUID_SWITCH_SPEC.dispersion * clear,
            blurCenter: toneLiquidLerp(0.35, 0.2, t),
            blurEdge: 1.8,
            frost,
          },
          screenX: rect.left + cxLocal,
          screenY: rect.top + trackH / 2,
        };
      },
      drawn: () => {
        if (ready) return;
        ready = true;
        wrap.dataset.toneSwitchReady = "true";
      },
      lost: () => {
        ready = false;
        delete wrap.dataset.toneSwitchReady;
      },
    };

    engine.add(view);
    return () => {
      engine.remove(view);
      delete wrap.dataset.toneSwitchReady;
    };
  }, [disabled, tone]);

  React.useEffect(() => {
    getToneLiquidEngine()?.wake();
  }, [checked, pressed]);

  const travelPx =
    TONE_LIQUID_SWITCH_SPEC.trackW -
    (TONE_LIQUID_SWITCH_SPEC.trackH - TONE_LIQUID_SWITCH_SPEC.restKnobH) -
    TONE_LIQUID_SWITCH_SPEC.restKnobW;

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setPressed(true);
    const now = performance.now();
    dragStateRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: checkedRef.current ? 1 : 0,
      moved: false,
      samples: [{ x: e.clientX, t: now }],
    };
    getToneLiquidEngine()?.wake();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const st = dragStateRef.current;
    if (!st || st.id !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 4) st.moved = true;
    const now = performance.now();
    st.samples.push({ x: e.clientX, t: now });
    const cutoff = now - TONE_LIQUID_SWITCH_SPEC.flickWindowMs;
    while (st.samples.length > 2 && st.samples[0].t < cutoff) st.samples.shift();
    if (st.moved) {
      dragPosRef.current = toneLiquidClamp(st.startPos + dx / Math.max(travelPx, 12));
      getToneLiquidEngine()?.wake();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const st = dragStateRef.current;
    if (!st || st.id !== e.pointerId) return;
    const wasMoved = st.moved;
    const finalDragPos = dragPosRef.current;
    const samples = st.samples;
    dragStateRef.current = null;
    dragPosRef.current = null;
    setPressed(false);
    if (wasMoved && finalDragPos !== null) {
      suppressClickRef.current = true;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = Math.max(1, last.t - first.t);
      const vx = (last.x - first.x) / dt; // px / ms
      const nextChecked =
        Math.abs(vx) >= TONE_LIQUID_SWITCH_SPEC.flickSpeed ? vx > 0 : finalDragPos >= 0.5;
      if (nextChecked !== checkedRef.current) commitChecked(nextChecked);
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 40);
    }
    getToneLiquidEngine()?.wake();
  };

  return (
    <label
      className={toneCn(
        "inline-flex cursor-pointer items-center gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <span
        ref={wrapRef}
        className="relative inline-flex h-[28px] w-[64px] shrink-0 items-center overflow-visible"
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
          checked={checked}
          disabled={disabled}
          aria-label={label ?? "Toggle"}
          onCheckedChange={(next) => {
            if (suppressClickRef.current) return;
            commitChecked(next);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={toneCn(
            "tone-focus relative inline-flex h-[28px] w-[64px] cursor-pointer touch-none items-center rounded-full p-[2.1px] transition-colors duration-200",
            checked
              ? tone === "accent"
                ? "bg-[var(--tone-control-accent,#3291ff)]"
                : "bg-[var(--tone-primary)]"
              : "bg-[var(--tone-switch-track)]"
          )}
        >
          <BaseSwitch.Thumb
            className={toneCn(
              "block h-[23.8px] w-[37.8px] rounded-full bg-white shadow-[0_1.5px_4px_rgba(0,0,0,0.14)] transition-transform duration-200 dark:bg-[#eaecf0] [[data-tone-switch-ready='true']_&]:opacity-0",
              checked ? "translate-x-[22px]" : "translate-x-0"
            )}
          />
        </BaseSwitch.Root>
      </span>
      {label && (
        <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
          {label}
        </span>
      )}
    </label>
  );
}

/* ==========================================================================
 * useToneLiquidCap & ToneLiquidCheckbox — Domed Clear Crystal Glass Cap
 * ========================================================================== */

export const TONE_LIQUID_CAP_SPEC = {
  boxDesign: 100,
  defaultBoxPx: 22,
  capOverhang: 1.2,
  pressSwell: 1.18,
  restBend: 0.55,
  refract: 30,
  bevel: 62,
  dispersion: 0.12,
  checkSpring: { omega: 18, zeta: 1 },
} as const;

export interface ToneLiquidCapOptions {
  /** Checked state (animates spring-drawn checkmark underneath the domed crystal cap). */
  checked: boolean;
  /** Optional indeterminate dash state. */
  indeterminate?: boolean;
  /** Pressed pointer/keyboard state (swells clear crystal cap by `1.18x`). */
  pressed?: boolean;
  /** Disable WebGL2 cap rendering and preserve crisp DOM fallback. */
  disabled?: boolean;
  /** Recessed well size in CSS px (default `22`; cap overhangs `1.2x` = `26.4px`). */
  boxSize?: number;
  /** Optional active well fill color CSS value (defaults to `#3291ff`). */
  accentColor?: string;
}

export interface ToneLiquidCapResult {
  hostRef: React.RefObject<HTMLSpanElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

/**
 * Reusable WebGL2 domed crystal glass cap hook for checkboxes & small optical toggles.
 * Renders an ALWAYS-CLEAR (`frost = 0`) domed lens (`1.2x` overhang over a `22px` recessed well)
 * magnifying an animated spring-drawn checkmark (`omega=18, zeta=1`) painted beneath the cap.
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
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const stateRef = React.useRef({ checked, indeterminate, pressed });
  stateRef.current = { checked, indeterminate, pressed };

  React.useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx || disabled || isToneLiquidOpticsRestricted()) return;
    if (host.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')) return;
    const engine = getToneLiquidEngine();
    if (!engine) return;

    const pressSpring: ToneLiquidSpring = { x: 0, v: 0 };
    const checkSpring: ToneLiquidSpring = { x: stateRef.current.checked || stateRef.current.indeterminate ? 1 : 0, v: 0 };
    let ready = false;
    let surface: ToneLiquidRgb = [0.925, 0.925, 0.933];
    let isDarkTheme = false;
    let wellBg = "rgba(0,0,0,0.065)";
    let wellBorder = "rgba(0,0,0,0.14)";
    let accentRgb: ToneLiquidRgb = [0.196, 0.569, 1];
    let wellOffRgb: ToneLiquidRgb = [0.87, 0.875, 0.89];

    const readLook = () => {
      const s = engine.resolveColor(toneLiquidSurfaceColorOf(host.parentElement));
      surface = [s[0], s[1], s[2]];
      isDarkTheme = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.45;
      wellBg = isDarkTheme ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.065)";
      wellBorder = isDarkTheme ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.14)";
      const ac = engine.resolveColor(accentColor ?? "#3291ff");
      accentRgb = [ac[0], ac[1], ac[2]];
      const wb = engine.resolveColor(wellBg);
      wellOffRgb = toneLiquidMixRgb(surface, [wb[0], wb[1], wb[2]], wb[3]);
    };

    const view: ToneLiquidView = {
      canvas,
      ctx,
      dirty: true,
      visible: true,
      step: (dt, still) => {
        const targetPress = stateRef.current.pressed ? 1 : 0;
        const targetCheck = stateRef.current.checked || stateRef.current.indeterminate ? 1 : 0;
        if (still) {
          pressSpring.x = targetPress;
          checkSpring.x = targetCheck;
          pressSpring.v = checkSpring.v = 0;
          return false;
        }
        const a = stepToneSpring(pressSpring, targetPress, TONE_LIQUID_SPRINGS.press, dt);
        const b = stepToneSpring(checkSpring, targetCheck, TONE_LIQUID_CAP_SPEC.checkSpring, dt);
        return a || b;
      },
      lens: (refresh) => {
        if (refresh) readLook();
        const pc = toneLiquidClamp(pressSpring.x);
        const ck = toneLiquidClamp(checkSpring.x);
        const pad = Math.max(16, Math.round(boxSize * 0.85));
        const capBase = boxSize * TONE_LIQUID_CAP_SPEC.capOverhang;
        const capSize = capBase * toneLiquidLerp(1, TONE_LIQUID_CAP_SPEC.pressSwell, pc);
        const capRadius = capSize * 0.31;
        const unit = boxSize / TONE_LIQUID_CAP_SPEC.boxDesign;
        const rect = host.getBoundingClientRect();

        return {
          left: -pad,
          top: -pad,
          width: boxSize + pad * 2,
          height: boxSize + pad * 2,
          unit,
          cx: pad + boxSize / 2,
          cy: pad + boxSize / 2,
          hx: capSize / 2,
          hy: capSize / 2,
          radius: capRadius,
          bodyX: 0,
          bevel: toneLiquidLerp(48, TONE_LIQUID_CAP_SPEC.bevel, pc),
          shadow: 0.11 * toneLiquidLerp(0.68, 1, pc),
          shadowSoftness: 28,
          shadowOffset: 14,
          strength: toneLiquidLerp(0.78, 1, pc),
          color: isDarkTheme ? [0.16, 0.17, 0.19] : [1, 1, 1],
          surface,
          edgeClear: 0,
          rimShine: 0,
          border: isDarkTheme ? [1, 1, 1] : [0, 0, 0],
          borderAlpha: isDarkTheme ? 0.32 : 0.08,
          borderWidth: 0.65,
          cursorLight: true,
          pointerLight: true,
          refraction: {
            part: true,
            paint: (back) => {
              back.save();
              back.translate(pad, pad);
              back.fillStyle = toneLiquidRgbCss(surface);
              back.fillRect(-pad, -pad, boxSize + pad * 2, boxSize + pad * 2);

              const r = boxSize * 0.27;
              const wellFill = toneLiquidMixRgb(wellOffRgb, accentRgb, ck);
              back.beginPath();
              back.roundRect(0, 0, boxSize, boxSize, r);
              back.fillStyle = toneLiquidRgbCss(wellFill);
              back.fill();

              if (ck < 0.96) {
                back.strokeStyle = wellBorder;
                back.lineWidth = 1;
                back.stroke();
              }

              // Spring-drawn checkmark or indeterminate dash underneath the magnifying crystal cap
              if (ck > 0.04) {
                back.strokeStyle = "#ffffff";
                back.lineWidth = Math.max(2, boxSize * 0.11);
                back.lineCap = "round";
                back.lineJoin = "round";
                back.globalAlpha = toneLiquidClamp(ck * 1.4);

                if (stateRef.current.indeterminate) {
                  const midY = boxSize * 0.5;
                  const halfLen = boxSize * 0.22 * ck;
                  back.beginPath();
                  back.moveTo(boxSize * 0.5 - halfLen, midY);
                  back.lineTo(boxSize * 0.5 + halfLen, midY);
                  back.stroke();
                } else {
                  const p0 = { x: boxSize * 0.27, y: boxSize * 0.52 };
                  const p1 = { x: boxSize * 0.43, y: boxSize * 0.68 };
                  const p2 = { x: boxSize * 0.74, y: boxSize * 0.34 };
                  const seg1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
                  const seg2 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
                  const drawLen = (seg1 + seg2) * ck;
                  back.beginPath();
                  back.moveTo(p0.x, p0.y);
                  if (drawLen <= seg1) {
                    const f = drawLen / Math.max(seg1, 1e-3);
                    back.lineTo(toneLiquidLerp(p0.x, p1.x, f), toneLiquidLerp(p0.y, p1.y, f));
                  } else {
                    back.lineTo(p1.x, p1.y);
                    const f = (drawLen - seg1) / Math.max(seg2, 1e-3);
                    back.lineTo(toneLiquidLerp(p1.x, p2.x, f), toneLiquidLerp(p1.y, p2.y, f));
                  }
                  back.stroke();
                }
              }
              back.restore();
            },
            refract:
              TONE_LIQUID_CAP_SPEC.refract *
              toneLiquidLerp(TONE_LIQUID_CAP_SPEC.restBend, 1, pc),
            magnify: toneLiquidLerp(0.06, 0.18, pc),
            dispersion: TONE_LIQUID_CAP_SPEC.dispersion,
            blurCenter: 0.22,
            blurEdge: 1.7,
            frost: 0,
          },
          screenX: rect.left + boxSize / 2,
          screenY: rect.top + boxSize / 2,
        };
      },
      drawn: () => {
        if (ready) return;
        ready = true;
        host.dataset.toneCapReady = "true";
      },
      lost: () => {
        ready = false;
        delete host.dataset.toneCapReady;
      },
    };

    engine.add(view);
    return () => {
      engine.remove(view);
      delete host.dataset.toneCapReady;
    };
  }, [disabled, boxSize, accentColor]);

  React.useEffect(() => {
    getToneLiquidEngine()?.wake();
  }, [checked, indeterminate, pressed]);

  return { hostRef, canvasRef };
}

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
 * Standalone WebGL2 domed clear crystal glass checkbox (`22px` recessed well + `26.4px`
 * clear crystal lens cap + spring-drawn checkmark).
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
  const boxSize = size === "sm" ? 18 : size === "lg" ? 26 : 22;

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

  const toggle = () => {
    if (disabled) return;
    const next = !checked;
    if (controlledChecked === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
  };

  return (
    <label
      className={toneCn(
        "inline-flex cursor-pointer items-center gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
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
        <button
          type="button"
          role="checkbox"
          aria-checked={indeterminate ? "mixed" : checked}
          disabled={disabled}
          onClick={toggle}
          onPointerDown={(e) => {
            if (e.button === 0 && !disabled) setPressed(true);
          }}
          style={{ width: boxSize, height: boxSize, borderRadius: Math.round(boxSize * 0.27) }}
          className={toneCn(
            "tone-focus inline-flex items-center justify-center border transition-colors",
            checked || indeterminate
              ? "border-transparent bg-[var(--tone-control-accent,#3291ff)] text-white"
              : "border-[var(--tone-border-strong)] bg-black/[0.06] dark:bg-white/[0.1]",
            "[[data-tone-cap-ready='true']_&]:border-transparent [[data-tone-cap-ready='true']_&]:bg-transparent [[data-tone-cap-ready='true']_&]:text-transparent"
          )}
        >
          {(checked || indeterminate) && (
            <svg
              width={Math.round(boxSize * 0.62)}
              height={Math.round(boxSize * 0.62)}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {indeterminate ? <path d="M3.5 8h9" /> : <path d="M3 8.5 6.5 12 13 4.5" />}
            </svg>
          )}
        </button>
      </span>
      {label && (
        <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
          {label}
        </span>
      )}
    </label>
  );
}
