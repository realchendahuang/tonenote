/**
 * Tone UI — Single-Source Elevation, Shadow-Borders & Matte Tactile Button Tokens
 *
 * Matte Architectural Ink discipline:
 * - Solid CTA surfaces (`--tone-primary`, `--tone-accent-solid`, `--tone-danger-solid`,
 *   checked checkboxes) stay crisp matte with zero glossy gradient sheen (`--tone-bevel-sheen: none`)
 *   and zero shiny white top inset highlight (`inset 0 1px 0 rgba(255,255,255,...)`).
 * - Polarity tokens `--tone-bevel-primary` and `--tone-bevel-solid` remain strictly separated
 *   for semantic clarity and polarity auditing (`TONE-016`).
 */

export interface ToneElevationTokens {
  shadowBorder: string;
  shadowXs: string;
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
  shadowSoft: string;
  shadowCard: string;
  shadowPopover: string;
  inputTrough: string;
  shadowInputFocus: string;
  shadowDangerFocus: string;
  shadowFocus: string;
  specularTop: string;
  bevelSheen: string;
  bevelPrimary: string;
  bevelSolid: string;
  bevelPressed: string;
  bevelHighlightNative: string;
  bevelShadowNative: string;
}

export const TONE_ELEVATION_SCHEMA: {
  light: ToneElevationTokens;
  dark: ToneElevationTokens;
} = {
  light: {
    shadowBorder: "0 0 0 1px rgba(9, 9, 11, 0.065)",
    shadowXs: "0 1px 2px rgba(9, 9, 11, 0.04)",
    shadowSm: "0 1px 2px rgba(9, 9, 11, 0.04), 0 4px 10px -3px rgba(9, 9, 11, 0.06)",
    shadowMd: "0 2px 4px -1px rgba(9, 9, 11, 0.045), 0 10px 24px -8px rgba(9, 9, 11, 0.09)",
    shadowLg: "0 4px 10px -2px rgba(9, 9, 11, 0.055), 0 20px 44px -12px rgba(9, 9, 11, 0.13)",
    shadowSoft: "0 2px 6px -2px rgba(9, 9, 11, 0.035), 0 12px 28px -14px rgba(9, 9, 11, 0.075)",
    shadowCard: "0 1px 2px rgba(9, 9, 11, 0.035), 0 1px 3px -1px rgba(9, 9, 11, 0.025)",
    shadowPopover: "0 2px 6px -1px rgba(9, 9, 11, 0.05), 0 12px 28px -8px rgba(9, 9, 11, 0.11)",
    inputTrough: "0 1px 2px rgba(9, 9, 11, 0.025)",
    shadowInputFocus: "0 0 0 3px color-mix(in srgb, var(--tone-accent) 16%, transparent)",
    shadowDangerFocus: "0 0 0 3px color-mix(in srgb, var(--tone-danger) 18%, transparent)",
    shadowFocus:
      "0 0 0 2px var(--tone-bg), 0 0 0 4px var(--tone-accent), 0 0 0 6px color-mix(in srgb, var(--tone-accent) 18%, transparent)",
    specularTop: "none",
    bevelSheen: "none",
    bevelPrimary: "0 1px 2px rgba(9, 9, 11, 0.09)",
    bevelSolid: "0 1px 2px rgba(9, 9, 11, 0.09)",
    bevelPressed: "inset 0 1px 2px rgba(9, 9, 11, 0.18)",
    bevelHighlightNative: "rgba(255, 255, 255, 0)",
    bevelShadowNative: "rgba(0, 0, 0, 0.16)",
  },
  dark: {
    shadowBorder: "0 0 0 1px rgba(255, 255, 255, 0.08)",
    shadowXs: "0 1px 2px rgba(0, 0, 0, 0.28)",
    shadowSm: "0 2px 8px -2px rgba(0, 0, 0, 0.42)",
    shadowMd: "0 8px 22px -6px rgba(0, 0, 0, 0.5)",
    shadowLg: "0 18px 42px -10px rgba(0, 0, 0, 0.64)",
    shadowSoft: "0 4px 14px -4px rgba(0, 0, 0, 0.36), 0 14px 32px -12px rgba(0, 0, 0, 0.48)",
    shadowCard: "0 1px 2px rgba(0, 0, 0, 0.32)",
    shadowPopover: "0 12px 32px -8px rgba(0, 0, 0, 0.56), 0 4px 10px -2px rgba(0, 0, 0, 0.34)",
    inputTrough: "inset 0 1px 1.5px rgba(0, 0, 0, 0.24)",
    shadowInputFocus: "0 0 0 3px color-mix(in srgb, var(--tone-accent) 22%, transparent)",
    shadowDangerFocus: "0 0 0 3px color-mix(in srgb, var(--tone-danger) 24%, transparent)",
    shadowFocus:
      "0 0 0 2px var(--tone-bg), 0 0 0 4px var(--tone-accent), 0 0 0 6px color-mix(in srgb, var(--tone-accent) 22%, transparent)",
    specularTop: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    bevelSheen: "none",
    bevelPrimary: "0 1px 2px rgba(0, 0, 0, 0.34)",
    bevelSolid: "0 1px 2px rgba(0, 0, 0, 0.34)",
    bevelPressed: "inset 0 1px 2px rgba(0, 0, 0, 0.28)",
    bevelHighlightNative: "rgba(255, 255, 255, 0)",
    bevelShadowNative: "rgba(9, 9, 11, 0.24)",
  },
};
