/**
 * Tone UI — Single-Source Unified Pure-CSS Liquid Glass & Clarity Preset Schema
 *
 * Unified Overlay-Only Liquid Glass Contract:
 *   - Static layout surfaces (`.tone-card`, inputs, tables, canvases) stay strictly opaque paper (`0px` blur).
 *   - All overlays, sticky chrome bars & active droplet pills share ONE unified Pure-CSS Liquid Glass engine:
 *     1. `.tone-glass-bar`         — Translucent sticky headers & structural chrome bars (zero top glare)
 *     2. `.tone-glass-floating`    — Dialogs, popovers, menus, docks, pills & toasts (`.tone-glass-media` alias)
 *     3. `.tone-glass-pill-active` — Airy liquid droplet active capsule inside tabs/segmented controls
 *
 * 4-Stop Optical Clarity Ladder (monotonic alpha & blur across `clear < regular < frosted < tinted`):
 *   - `clear`:   Light 0.34 / 10px (bar 0.42 / 10px) · Dark 0.36 / 10px (bar 0.42 / 10px)
 *   - `regular`: Light 0.68 / 20px (bar 0.74 / 18px) · Dark 0.72 / 20px (bar 0.76 / 18px)
 *   - `frosted`: Light 0.82 / 26px (bar 0.84 / 24px) · Dark 0.84 / 26px (bar 0.84 / 24px)
 *   - `tinted`:  Light 0.90 / 32px (bar 0.92 / 30px) · Dark 0.92 / 32px (bar 0.92 / 30px)
 *
 * Dark polarity & clarity invariants (compile-time enforced by validate.ts):
 * - brightness MUST equal "1" (zero dark lift)
 * - every dark fill gradient top white alpha MUST be <= 0.06 (zero glare band)
 * - every dark saturate (base, bar, pill, floating, media, clarity) MUST be <= 150%
 * - `media` fields mirror `floating` 1:1 so `.tone-glass-media` stays a seamless alias
 */

export interface ToneGlassClarityPreset {
  bg: string;
  bgClear: string;
  bgElevated: string;
  floatingBg: string;
  barBg: string;
  mediaBg: string;
  pillBg: string;
  barBlur: string;
  blur: string;
  blurClear: string;
  floatingBlur: string;
  mediaBlur: string;
  pillBlur: string;
  saturate: string;
  mediaSaturate: string;
  pillSaturate: string;
}

export const TONE_GLASS_SCHEMA = {
  light: {
    bg: "rgba(255, 255, 255, 0.68)",
    bgClear: "rgba(255, 255, 255, 0.34)",
    bgElevated: "rgba(255, 255, 255, 0.82)",
    barBg: "rgba(255, 255, 255, 0.74)",
    barBlur: "18px",
    barSaturate: "155%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(9, 9, 11, 0.04)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.08) 44%, rgba(255, 255, 255, 0) 76%, rgba(255, 255, 255, 0.18) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.05) 42%, rgba(255, 255, 255, 0) 76%, rgba(255, 255, 255, 0.14) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.12) 44%, rgba(255, 255, 255, 0.02) 76%, rgba(255, 255, 255, 0.22) 100%)",
    blur: "20px",
    blurClear: "10px",
    saturate: "175%",
    brightness: "1.02",
    contrast: "1.01",
    border: "rgba(9, 9, 11, 0.08)",
    edgeOuter: "rgba(9, 9, 11, 0.08)",
    specular: "rgba(255, 255, 255, 0.92)",
    specularMid: "rgba(255, 255, 255, 0.22)",
    specularBottom: "rgba(255, 255, 255, 0.62)",
    glint: "rgba(255, 255, 255, 0.56)",
    pressGlow: "rgba(255, 255, 255, 0.72)",
    pillBg: "rgba(255, 255, 255, 0.54)",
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
      bg: "rgba(255, 255, 255, 0.68)",
      fill: "var(--tone-glass-fill)",
      blur: "20px",
      saturate: "175%",
      border: "rgba(9, 9, 11, 0.08)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.72), inset 0 0 0 1px rgba(255, 255, 255, 0.28), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.82)",
      fill: "none",
      border: "rgba(9, 9, 11, 0.08)",
      shadow: "0 1px 4px -1px rgba(9, 9, 11, 0.05)",
    },
    media: {
      bg: "rgba(255, 255, 255, 0.68)",
      border: "rgba(9, 9, 11, 0.08)",
      blur: "20px",
      saturate: "175%",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.72), inset 0 0 0 1px rgba(255, 255, 255, 0.28), var(--tone-glass-dialog-shadow)",
    },
    clarity: {
      clear: {
        bg: "rgba(255, 255, 255, 0.34)",
        bgClear: "rgba(255, 255, 255, 0.22)",
        bgElevated: "rgba(255, 255, 255, 0.44)",
        floatingBg: "rgba(255, 255, 255, 0.34)",
        barBg: "rgba(255, 255, 255, 0.42)",
        mediaBg: "rgba(255, 255, 255, 0.34)",
        pillBg: "rgba(255, 255, 255, 0.34)",
        barBlur: "10px",
        blur: "10px",
        blurClear: "6px",
        floatingBlur: "10px",
        mediaBlur: "10px",
        pillBlur: "6px",
        saturate: "185%",
        mediaSaturate: "185%",
        pillSaturate: "185%",
      },
      frosted: {
        bg: "rgba(255, 255, 255, 0.82)",
        bgClear: "rgba(255, 255, 255, 0.64)",
        bgElevated: "rgba(255, 255, 255, 0.88)",
        floatingBg: "rgba(255, 255, 255, 0.82)",
        barBg: "rgba(255, 255, 255, 0.84)",
        mediaBg: "rgba(255, 255, 255, 0.82)",
        pillBg: "rgba(255, 255, 255, 0.74)",
        barBlur: "24px",
        blur: "26px",
        blurClear: "16px",
        floatingBlur: "26px",
        mediaBlur: "26px",
        pillBlur: "14px",
        saturate: "195%",
        mediaSaturate: "195%",
        pillSaturate: "195%",
      },
      tinted: {
        bg: "rgba(255, 255, 255, 0.90)",
        bgClear: "rgba(255, 255, 255, 0.78)",
        bgElevated: "rgba(255, 255, 255, 0.94)",
        floatingBg: "rgba(255, 255, 255, 0.90)",
        barBg: "rgba(255, 255, 255, 0.92)",
        mediaBg: "rgba(255, 255, 255, 0.90)",
        pillBg: "rgba(255, 255, 255, 0.86)",
        barBlur: "30px",
        blur: "32px",
        blurClear: "22px",
        floatingBlur: "32px",
        mediaBlur: "32px",
        pillBlur: "18px",
        saturate: "175%",
        mediaSaturate: "175%",
        pillSaturate: "175%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
  dark: {
    bg: "rgba(22, 22, 26, 0.72)",
    bgClear: "rgba(20, 20, 24, 0.36)",
    bgElevated: "rgba(28, 28, 32, 0.84)",
    barBg: "rgba(14, 14, 16, 0.76)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(255, 255, 255, 0.06)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.035) 0%, rgba(255, 255, 255, 0.008) 38%, rgba(255, 255, 255, 0) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.01) 38%, rgba(255, 255, 255, 0) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.012) 38%, rgba(255, 255, 255, 0) 100%)",
    blur: "20px",
    blurClear: "10px",
    saturate: "145%",
    brightness: "1",
    contrast: "1.01",
    border: "rgba(255, 255, 255, 0.14)",
    edgeOuter: "rgba(255, 255, 255, 0.14)",
    specular: "rgba(255, 255, 255, 0.24)",
    specularMid: "rgba(255, 255, 255, 0.06)",
    specularBottom: "rgba(255, 255, 255, 0.1)",
    glint: "rgba(255, 255, 255, 0.12)",
    pressGlow: "rgba(255, 255, 255, 0.16)",
    pillBg: "rgba(255, 255, 255, 0.085)",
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
      bg: "rgba(22, 22, 26, 0.72)",
      fill: "var(--tone-glass-fill)",
      blur: "20px",
      saturate: "145%",
      border: "rgba(255, 255, 255, 0.14)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.05), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.08)",
      fill: "none",
      border: "rgba(255, 255, 255, 0.14)",
      shadow: "0 4px 12px -4px rgba(0, 0, 0, 0.42)",
    },
    media: {
      bg: "rgba(22, 22, 26, 0.72)",
      border: "rgba(255, 255, 255, 0.14)",
      blur: "20px",
      saturate: "145%",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.05), var(--tone-glass-dialog-shadow)",
    },
    clarity: {
      clear: {
        bg: "rgba(20, 20, 24, 0.36)",
        bgClear: "rgba(20, 20, 24, 0.24)",
        bgElevated: "rgba(28, 28, 32, 0.46)",
        floatingBg: "rgba(20, 20, 24, 0.36)",
        barBg: "rgba(12, 12, 14, 0.42)",
        mediaBg: "rgba(20, 20, 24, 0.36)",
        pillBg: "rgba(255, 255, 255, 0.06)",
        barBlur: "10px",
        blur: "10px",
        blurClear: "6px",
        floatingBlur: "10px",
        mediaBlur: "10px",
        pillBlur: "6px",
        saturate: "138%",
        mediaSaturate: "138%",
        pillSaturate: "138%",
      },
      frosted: {
        bg: "rgba(22, 22, 26, 0.84)",
        bgClear: "rgba(22, 22, 26, 0.66)",
        bgElevated: "rgba(30, 30, 34, 0.90)",
        floatingBg: "rgba(22, 22, 26, 0.84)",
        barBg: "rgba(14, 14, 16, 0.84)",
        mediaBg: "rgba(22, 22, 26, 0.84)",
        pillBg: "rgba(36, 36, 40, 0.68)",
        barBlur: "24px",
        blur: "26px",
        blurClear: "16px",
        floatingBlur: "26px",
        mediaBlur: "26px",
        pillBlur: "14px",
        saturate: "148%",
        mediaSaturate: "148%",
        pillSaturate: "148%",
      },
      tinted: {
        bg: "rgba(22, 22, 26, 0.92)",
        bgClear: "rgba(22, 22, 26, 0.78)",
        bgElevated: "rgba(30, 30, 34, 0.95)",
        floatingBg: "rgba(22, 22, 26, 0.92)",
        barBg: "rgba(14, 14, 16, 0.92)",
        mediaBg: "rgba(22, 22, 26, 0.92)",
        pillBg: "rgba(36, 36, 40, 0.82)",
        barBlur: "30px",
        blur: "32px",
        blurClear: "22px",
        floatingBlur: "32px",
        mediaBlur: "32px",
        pillBlur: "18px",
        saturate: "140%",
        mediaSaturate: "140%",
        pillSaturate: "140%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
} as const;
