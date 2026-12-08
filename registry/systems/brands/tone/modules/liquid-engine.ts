"use client";

/**
 * Tone UI names for the vendored liquid-glass engine.
 *
 * The engine itself is `liquid-glass/engine.ts`, vendored from bilalgursen/liquid-glass (MIT,
 * see `liquid-glass/LICENSE`). Nothing is re-implemented here: this file only re-exports it
 * under the names the rest of Tone UI imports, so upstream can be re-synced by copying the file
 * again. Upstream is authoritative for every number in it.
 */

export {
  BUD as TONE_LIQUID_BUD,
  COHESION as TONE_LIQUID_COHESION,
  DESIGN_HEIGHT as TONE_LIQUID_DESIGN_HEIGHT,
  GLOW as TONE_LIQUID_GLOW,
  GLOW_BRIEF as TONE_LIQUID_GLOW_BRIEF,
  GLOW_SMALL as TONE_LIQUID_GLOW_SMALL,
  GOOEY as TONE_LIQUID_GOOEY,
  HANDED_ON as TONE_LIQUID_HANDED_ON,
  LIGHT as TONE_LIQUID_LIGHT,
  MENU as TONE_LIQUID_MENU,
  MIRROR as TONE_LIQUID_MIRROR,
  MORPH as TONE_LIQUID_MORPH,
  MORPH_GLOW as TONE_LIQUID_MORPH_GLOW,
  MORPH_GLOW_SMALL as TONE_LIQUID_MORPH_GLOW_SMALL,
  PULL as TONE_LIQUID_PULL,
  QUICK as TONE_LIQUID_QUICK,
  SPRINGS as TONE_LIQUID_SPRINGS,
  clamp as toneLiquidClamp,
  cohesionSoftness as toneCohesionSoftness,
  getGlassEngine as getToneLiquidEngine,
  glassTempo as toneGlassTempo,
  lerp as toneLiquidLerp,
  mixRgb as toneLiquidMixRgb,
  onGlassTempo as onToneGlassTempo,
  rgbCss as toneLiquidRgbCss,
  rubberBand as toneLiquidRubberBand,
  setGlassTempo as setToneGlassTempo,
  smooth as toneLiquidSmooth,
  stepSpring as stepToneSpring,
  surfaceColorOf as toneLiquidSurfaceColorOf,
  tempoOf as toneGlassTempoOf,
} from "./liquid-glass/engine";

export type {
  GlassEngine as ToneLiquidEngine,
  GlassLens as ToneLiquidLensFrame,
  GlassTempo as ToneLiquidTempo,
  GlassView as ToneLiquidView,
  Rgb as ToneLiquidRgb,
  Rgba as ToneLiquidRgba,
  Spring as ToneLiquidSpring,
} from "./liquid-glass/engine";

export type { GlassOptics as ToneLiquidOptics } from "./liquid-glass/glass-layer";

/** How the rim bends: along the rim, towards the centre, or straight in like a rounded bezel. */
export type ToneLiquidBendMode = "edge" | "radial" | "bezel";

/**
 * Kept for the telemetry panels that read the old fork's counters. The vendored engine does not
 * expose counters; `getToneLiquidEngine()` returns upstream's `GlassEngine` (`add`, `remove`,
 * `wake`, `drive`, `light`, `lit`, `resolveColor`).
 */
export type ToneLiquidEngineStats = {
  draws: number;
  skipped: number;
  uploads: number;
  activeViews: number;
  running: boolean;
};

/** True when the visitor asked for less transparency, more contrast, or forced colours. */
export function isToneLiquidOpticsRestricted(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return Boolean(
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches ||
      window.matchMedia("(prefers-contrast: more)").matches ||
      window.matchMedia("(forced-colors: active)").matches
  );
}
