export {
  apcaContrast,
  computeSpringMetrics,
  contrastRatio,
  evaluateCubicBezier,
  formatCubicBezier,
  fromResponseBounce,
  sampleSpringLinear,
  solveSpringAt,
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_GEOMETRY_SCHEMA,
  TONE_GLASS_SCHEMA,
  TONE_MOTION_RESOLVED,
  TONE_MOTION_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_SAND_CANVAS_SCHEMA,
  TONE_STATUS_SCHEMA,
  type ToneCubicBezier,
  type ToneElevationTokens,
  type ToneGlassClarityPreset,
  type ToneSchemaCanvasId,
  type ToneSchemaCanvasPolarity,
  type ToneSchemaCanvasPreset,
  type ToneSpringMetrics,
  type ToneSpringPresetId,
  type ToneSpringSpec,
  type ToneStatusGroupTokens,
  type ToneStatusPolaritySchema,
  validateToneTokenSchema,
} from "./schema/index.ts";

export const TONE_TOKENS_VERSION = "1.0.1";

/** Canonical Tone UI default accent single source of truth (Radix Sand 12 · Pure Ink Monochrome). */
export const TONE_DEFAULT_ACCENT = {
  id: "obsidian",
  source: "Radix Sand 12 · Pure Ink Monochrome (AAA >= 16:1)",
  light: "#1a1a17",
  lightInk: "#1a1a17",
  dark: "#eeeeec",
  darkInk: "#eeeeec",
} as const;

export const TONE_TOKEN_FILES = [
  "tokens.css",
  "tailwind-v4.css",
  "shadcn-theme.css",
  "tokens.json",
  "figma-variables.json",
] as const;

export type ToneTokenFileName = (typeof TONE_TOKEN_FILES)[number];
