export { TONE_ELEVATION_SCHEMA, type ToneElevationTokens } from "./schema/elevation.ts";
export { TONE_GEOMETRY_SCHEMA } from "./schema/geometry.ts";
export { type ToneGlassClarityPreset, TONE_GLASS_SCHEMA } from "./schema/glass.ts";
export {
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_SAND_CANVAS_SCHEMA,
  TONE_STATUS_SCHEMA,
  type ToneSchemaCanvasId,
  type ToneSchemaCanvasPolarity,
  type ToneSchemaCanvasPreset,
  type ToneStatusGroupTokens,
  type ToneStatusPolaritySchema,
} from "./schema/palettes.ts";
export { apcaContrast, contrastRatio, validateToneTokenSchema } from "./schema/validate.ts";

export const TONE_TOKENS_VERSION = "12.0.0";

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
