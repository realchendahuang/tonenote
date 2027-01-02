/**
 * Tone UI — Single-Source Unified Pure-CSS Liquid Glass Schema
 *
 * Unified Overlay-Only Liquid Glass Contract:
 *   - Static layout surfaces (`.tone-card`, inputs, tables, canvases) stay strictly opaque paper (`0px` blur).
 *   - All overlays, sticky chrome bars & active droplet pills share ONE & ONLY ONE golden Pure-CSS Liquid Glass formula
 *     (plus automatic solid accessibility fallback via `[data-tone-surface="solid"]`, `prefers-reduced-transparency`,
 *     `prefers-contrast: more`, `forced-colors`, and nested glass deduplication):
 *     1. `.tone-glass-bar`         — Translucent sticky headers & structural chrome bars (18px blur, zero top glare)
 *     2. `.tone-glass-floating`    — Dialogs, popovers, menus, docks, pills & toasts (16px blur; `.tone-glass-media` alias)
 *     3. `.tone-glass-pill-active` — Airy liquid droplet active capsule inside tabs/segmented controls (10px blur)
 *
 * Dark polarity & golden calibration invariants (compile-time enforced by validate.ts):
 * - brightness MUST equal "1" (zero dark lift)
 * - every dark fill gradient top white alpha MUST be <= 0.06 (zero glare band)
 * - every dark saturate (base, bar, pill, floating, media) MUST be <= 150%
 * - `media` fields mirror `floating` 1:1 so `.tone-glass-media` stays a seamless alias
 */

export const TONE_GLASS_SCHEMA = {
  light: {
    bg: "rgba(255, 255, 255, 0.54)",
    bgClear: "rgba(255, 255, 255, 0.34)",
    bgElevated: "rgba(255, 255, 255, 0.76)",
    barBg: "rgba(255, 255, 255, 0.68)",
    barBlur: "18px",
    barSaturate: "170%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(9, 9, 11, 0.04)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.10) 42%, rgba(255, 255, 255, 0) 74%, rgba(255, 255, 255, 0.22) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.05) 42%, rgba(255, 255, 255, 0) 76%, rgba(255, 255, 255, 0.14) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.12) 44%, rgba(255, 255, 255, 0.02) 76%, rgba(255, 255, 255, 0.22) 100%)",
    blur: "16px",
    blurClear: "10px",
    saturate: "185%",
    brightness: "1.02",
    contrast: "1.01",
    border: "rgba(9, 9, 11, 0.085)",
    edgeOuter: "rgba(9, 9, 11, 0.085)",
    specular: "rgba(255, 255, 255, 0.92)",
    specularMid: "rgba(255, 255, 255, 0.22)",
    specularBottom: "rgba(255, 255, 255, 0.62)",
    glint: "rgba(255, 255, 255, 0.56)",
    pressGlow: "rgba(255, 255, 255, 0.72)",
    pillBg: "rgba(255, 255, 255, 0.48)",
    pillFill:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.68) 0%, rgba(255, 255, 255, 0.14) 44%, rgba(255, 255, 255, 0.04) 74%, rgba(255, 255, 255, 0.28) 100%)",
    pillBorder: "rgba(9, 9, 11, 0.085)",
    pillShadow:
      "0 3px 12px -3px rgba(9, 9, 11, 0.09), 0 1px 2px rgba(9, 9, 11, 0.045), inset 0 1px 0.75px rgba(255, 255, 255, 0.96), inset 0 -1px 1.25px rgba(9, 9, 11, 0.055)",
    pillActiveBg: "rgba(255, 255, 255, 0.42)",
    pillActiveShadow:
      "0 14px 30px -6px rgba(9, 9, 11, 0.16), 0 3px 8px -2px rgba(9, 9, 11, 0.07), inset 0 1.25px 1px rgba(255, 255, 255, 0.98), inset 0 -1.25px 1.75px rgba(9, 9, 11, 0.075)",
    pillBlur: "10px",
    pillSaturate: "195%",
    dialogShadow: "0 18px 42px -10px rgba(9, 9, 11, 0.12), 0 3px 8px -2px rgba(9, 9, 11, 0.05)",
    floating: {
      bg: "rgba(255, 255, 255, 0.54)",
      fill: "var(--tone-glass-fill)",
      blur: "16px",
      saturate: "185%",
      border: "rgba(9, 9, 11, 0.085)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.78), inset 0 0 0 1px rgba(255, 255, 255, 0.34), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.82)",
      fill: "none",
      border: "rgba(9, 9, 11, 0.08)",
      shadow: "0 1px 4px -1px rgba(9, 9, 11, 0.05)",
    },
    media: {
      bg: "rgba(255, 255, 255, 0.54)",
      border: "rgba(9, 9, 11, 0.085)",
      blur: "16px",
      saturate: "185%",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.78), inset 0 0 0 1px rgba(255, 255, 255, 0.34), var(--tone-glass-dialog-shadow)",
    },
  },
  dark: {
    bg: "rgba(20, 20, 24, 0.58)",
    bgClear: "rgba(20, 20, 24, 0.36)",
    bgElevated: "rgba(28, 28, 32, 0.78)",
    barBg: "rgba(14, 14, 16, 0.70)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(255, 255, 255, 0.06)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.01) 38%, rgba(255, 255, 255, 0) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.01) 38%, rgba(255, 255, 255, 0) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.012) 38%, rgba(255, 255, 255, 0) 100%)",
    blur: "16px",
    blurClear: "10px",
    saturate: "145%",
    brightness: "1",
    contrast: "1.01",
    border: "rgba(255, 255, 255, 0.15)",
    edgeOuter: "rgba(255, 255, 255, 0.15)",
    specular: "rgba(255, 255, 255, 0.24)",
    specularMid: "rgba(255, 255, 255, 0.06)",
    specularBottom: "rgba(255, 255, 255, 0.1)",
    glint: "rgba(255, 255, 255, 0.12)",
    pressGlow: "rgba(255, 255, 255, 0.16)",
    pillBg: "rgba(255, 255, 255, 0.09)",
    pillFill:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.012) 44%, rgba(0, 0, 0, 0.18) 100%)",
    pillBorder: "rgba(255, 255, 255, 0.15)",
    pillShadow:
      "0 6px 18px -6px rgba(0, 0, 0, 0.6), 0 1px 3px rgba(0, 0, 0, 0.36), inset 0 1px 1px rgba(255, 255, 255, 0.3), inset 0 -1px 1.5px rgba(0, 0, 0, 0.44)",
    pillActiveBg: "rgba(255, 255, 255, 0.11)",
    pillActiveShadow:
      "0 16px 34px -6px rgba(0, 0, 0, 0.74), 0 3px 8px rgba(0, 0, 0, 0.42), inset 0 1px 1.25px rgba(255, 255, 255, 0.34), inset 0 -1.25px 2px rgba(0, 0, 0, 0.5)",
    pillBlur: "10px",
    pillSaturate: "148%",
    dialogShadow: "0 18px 44px -10px rgba(0, 0, 0, 0.48), 0 4px 12px -2px rgba(0, 0, 0, 0.28)",
    floating: {
      bg: "rgba(20, 20, 24, 0.58)",
      fill: "var(--tone-glass-fill)",
      blur: "16px",
      saturate: "145%",
      border: "rgba(255, 255, 255, 0.15)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.11), inset 0 0 0 1px rgba(255, 255, 255, 0.05), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.08)",
      fill: "none",
      border: "rgba(255, 255, 255, 0.14)",
      shadow: "0 4px 12px -4px rgba(0, 0, 0, 0.42)",
    },
    media: {
      bg: "rgba(20, 20, 24, 0.58)",
      border: "rgba(255, 255, 255, 0.15)",
      blur: "16px",
      saturate: "145%",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.11), inset 0 0 0 1px rgba(255, 255, 255, 0.05), var(--tone-glass-dialog-shadow)",
    },
  },
} as const;
