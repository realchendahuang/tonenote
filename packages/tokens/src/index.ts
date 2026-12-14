export { TONE_ELEVATION_SCHEMA, type ToneElevationTokens } from "./schema/elevation.ts";
export { TONE_GEOMETRY_SCHEMA } from "./schema/geometry.ts";
export { type ToneGlassClarityPreset, TONE_GLASS_SCHEMA } from "./schema/glass.ts";
export {
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_SAND_CANVAS_SCHEMA,
  type ToneSchemaCanvasId,
  type ToneSchemaCanvasPolarity,
  type ToneSchemaCanvasPreset,
} from "./schema/palettes.ts";
export { apcaContrast, contrastRatio, validateToneTokenSchema } from "./schema/validate.ts";

export const TONE_TOKENS_VERSION = "12.0.0";

/** Canonical Tone UI default accent single source of truth (Radix Tomato AA >= 4.5:1). */
export const TONE_DEFAULT_ACCENT = {
  id: "terracotta",
  source: "Radix Tomato AA-Calibrated (WCAG >= 4.5:1)",
  light: "#cc3a1d",
  lightInk: "#b92c11",
  dark: "#c43519",
  darkInk: "#ff977d",
} as const;

export const TONE_TOKEN_FILES = [
  "tokens.css",
  "tailwind-v4.css",
  "shadcn-theme.css",
  "tokens.json",
  "figma-variables.json",
] as const;

export type ToneTokenFileName = (typeof TONE_TOKEN_FILES)[number];
