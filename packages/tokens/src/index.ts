import { TONE_DEFAULT_ACCENT_SCHEMA } from "./schema/palettes.ts";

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
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_GEOMETRY_SCHEMA,
  TONE_GLASS_SCHEMA,
  TONE_MOTION_RESOLVED,
  TONE_MOTION_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_SAND_CANVAS_SCHEMA,
  TONE_SKELETON_SCHEMA,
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

export const TONE_TOKENS_VERSION = "1.2.0";

/** Canonical Tone UI default accent single source of truth (derived directly from TONE_DEFAULT_ACCENT_SCHEMA). */
export const TONE_DEFAULT_ACCENT = {
  id: TONE_DEFAULT_ACCENT_SCHEMA.id,
  source: TONE_DEFAULT_ACCENT_SCHEMA.source,
  light: TONE_DEFAULT_ACCENT_SCHEMA.light.accent,
  lightInk: TONE_DEFAULT_ACCENT_SCHEMA.light.ink,
  dark: TONE_DEFAULT_ACCENT_SCHEMA.dark.accent,
  darkInk: TONE_DEFAULT_ACCENT_SCHEMA.dark.ink,
} as const;

export const TONE_TOKEN_FILES = [
  "tokens.css",
  "tailwind-v4.css",
  "shadcn-theme.css",
  "tokens.json",
  "figma-variables.json",
] as const;

export type ToneTokenFileName = (typeof TONE_TOKEN_FILES)[number];
