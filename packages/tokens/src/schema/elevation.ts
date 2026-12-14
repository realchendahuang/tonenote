/**
 * Tone UI — Single-Source Elevation, Shadow-Borders & Polarity-Separated Bevels
 *
 * Polarity discipline:
 * - `--tone-bevel-primary`: ONLY for inverting `--tone-primary` CTA buttons.
 * - `--tone-bevel-solid`: ONLY for non-inverting colored solid surfaces
 *   (`--tone-accent-solid`, `--tone-danger-solid`, checked checkboxes).
 *   Top specular alpha is strictly capped at <= 0.22 in BOTH light & dark modes.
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
    shadowBorder: "0 0 0 1px rgba(26, 26, 23, 0.075)",
    shadowXs: "0 0 0 1px rgba(26, 26, 23, 0.055), 0 1px 2px rgba(26, 26, 23, 0.045)",
    shadowSm:
      "0 0 0 1px rgba(26, 26, 23, 0.065), 0 2px 8px -2px rgba(26, 26, 23, 0.07), 0 1px 2px -1px rgba(26, 26, 23, 0.04)",
    shadowMd:
      "0 0 0 1px rgba(26, 26, 23, 0.07), 0 8px 24px -6px rgba(26, 26, 23, 0.1), 0 2px 6px -2px rgba(26, 26, 23, 0.045)",
    shadowLg:
      "0 0 0 1px rgba(26, 26, 23, 0.08), 0 16px 38px -8px rgba(26, 26, 23, 0.14), 0 4px 12px -4px rgba(26, 26, 23, 0.06)",
    shadowSoft:
      "0 2px 12px -2px rgba(26, 26, 23, 0.048), 0 12px 32px -12px rgba(26, 26, 23, 0.085), inset 0 1px 0 0 rgba(255, 255, 255, 0.92)",
    shadowCard:
      "0 1px 2px rgba(26, 26, 23, 0.04), 0 2px 8px -4px rgba(26, 26, 23, 0.05), 0 0 0 1px rgba(26, 26, 23, 0.07)",
    shadowPopover:
      "0 10px 28px -6px rgba(26, 26, 23, 0.12), 0 2px 6px -1px rgba(26, 26, 23, 0.045), 0 0 0 1px rgba(26, 26, 23, 0.08)",
    inputTrough: "inset 0 1px 2px rgba(26, 26, 23, 0.045)",
    shadowInputFocus:
      "inset 0 1px 1px rgba(26, 26, 23, 0.02), 0 0 0 3px color-mix(in srgb, var(--tone-accent) 16%, transparent)",
    shadowDangerFocus:
      "inset 0 1px 1px rgba(26, 26, 23, 0.02), 0 0 0 3px color-mix(in srgb, var(--tone-danger) 18%, transparent)",
    shadowFocus:
      "0 0 0 2px var(--tone-bg), 0 0 0 4px var(--tone-accent), 0 0 0 6px color-mix(in srgb, var(--tone-accent) 18%, transparent)",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
    bevelSheen:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0) 56%, rgba(26, 26, 23, 0.07) 100%)",
    bevelPrimary:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 0 rgba(26, 26, 23, 0.22), 0 1px 2px rgba(26, 26, 23, 0.14)",
    bevelSolid:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 0 rgba(26, 26, 23, 0.22), 0 1px 2px rgba(26, 26, 23, 0.14)",
    bevelPressed:
      "inset 0 1.5px 2.5px rgba(26, 26, 23, 0.28), inset 0 -0.5px 0 rgba(255, 255, 255, 0.14)",
    bevelHighlightNative: "rgba(255, 255, 255, 0.22)",
    bevelShadowNative: "rgba(0, 0, 0, 0.24)",
  },
  dark: {
    shadowBorder: "0 0 0 1px rgba(240, 240, 236, 0.09)",
    shadowXs:
      "0 0 0 1px rgba(240, 240, 236, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.05), 0 1px 2px rgba(0, 0, 0, 0.36)",
    shadowSm:
      "0 0 0 1px rgba(240, 240, 236, 0.09), inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 2px 8px rgba(0, 0, 0, 0.44)",
    shadowMd:
      "0 0 0 1px rgba(240, 240, 236, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.065), 0 8px 24px -4px rgba(0, 0, 0, 0.56)",
    shadowLg:
      "0 0 0 1px rgba(240, 240, 236, 0.11), inset 0 1px 0 0 rgba(255, 255, 255, 0.07), 0 18px 42px -10px rgba(0, 0, 0, 0.72)",
    shadowSoft:
      "0 0 0 1px rgba(240, 240, 236, 0.08), 0 4px 18px -4px rgba(0, 0, 0, 0.44), 0 16px 40px -12px rgba(0, 0, 0, 0.62), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
    shadowCard:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.075), 0 1px 3px rgba(0, 0, 0, 0.38), 0 0 0 1px rgba(240, 240, 236, 0.09)",
    shadowPopover:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.085), 0 16px 38px -10px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(240, 240, 236, 0.11)",
    inputTrough: "inset 0 1px 2px rgba(0, 0, 0, 0.32)",
    shadowInputFocus:
      "inset 0 1px 1px rgba(0, 0, 0, 0.2), 0 0 0 3px color-mix(in srgb, var(--tone-accent) 22%, transparent)",
    shadowDangerFocus:
      "inset 0 1px 1px rgba(0, 0, 0, 0.2), 0 0 0 3px color-mix(in srgb, var(--tone-danger) 24%, transparent)",
    shadowFocus:
      "0 0 0 2px var(--tone-bg), 0 0 0 4px var(--tone-accent), 0 0 0 6px color-mix(in srgb, var(--tone-accent) 22%, transparent)",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 0.075)",
    bevelSheen:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0) 56%, rgba(0, 0, 0, 0.08) 100%)",
    bevelPrimary:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 0 rgba(17, 17, 16, 0.24), 0 1px 2px rgba(0, 0, 0, 0.42)",
    bevelSolid:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 0 rgba(17, 17, 16, 0.28), 0 1px 2px rgba(0, 0, 0, 0.42)",
    bevelPressed:
      "inset 0 1.5px 2.5px rgba(17, 17, 16, 0.36), inset 0 -0.5px 0 rgba(255, 255, 255, 0.14)",
    bevelHighlightNative: "rgba(255, 255, 255, 0.2)",
    bevelShadowNative: "rgba(9, 9, 11, 0.24)",
  },
};
