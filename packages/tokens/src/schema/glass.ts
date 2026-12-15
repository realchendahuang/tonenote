/**
 * Tone UI — Single-Source 3-Primitive Overlay Glass & Clarity Preset Schema
 *
 * Active Primitives:
 *   1. `.tone-glass-bar`         — Sticky headers & structural chrome bars
 *   2. `.tone-glass-floating`    — Dialogs, popovers, menus, docks & toasts
 *   3. `.tone-glass-pill-active` — Airy liquid droplet active capsule
 *
 * Dark polarity invariants (compile-time enforced by validate.ts):
 * - brightness MUST equal "1" (zero dark lift)
 * - every dark fill gradient top white alpha MUST be <= 0.06 (zero glare band)
 * - every dark saturate (base, bar, pill, floating, clarity) MUST be <= 150%
 */

export interface ToneGlassClarityPreset {
  bg: string;
  bgClear: string;
  bgElevated: string;
  floatingBg: string;
  barBg: string;
  saturate: string;
}

export const TONE_GLASS_SCHEMA = {
  light: {
    bg: "rgba(255, 255, 255, 0.72)",
    bgClear: "rgba(255, 255, 255, 0.32)",
    bgElevated: "rgba(255, 255, 255, 0.84)",
    barBg: "rgba(247, 247, 245, 0.86)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(26, 26, 23, 0.045)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.08) 44%, rgba(255, 255, 255, 0) 76%, rgba(255, 255, 255, 0.18) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.05) 42%, rgba(255, 255, 255, 0) 76%, rgba(255, 255, 255, 0.14) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.12) 44%, rgba(255, 255, 255, 0.02) 76%, rgba(255, 255, 255, 0.22) 100%)",
    blur: "14px",
    blurClear: "4px",
    saturate: "150%",
    brightness: "1.02",
    contrast: "1.01",
    border: "rgba(26, 26, 23, 0.08)",
    specular: "rgba(255, 255, 255, 0.92)",
    specularMid: "rgba(255, 255, 255, 0.22)",
    specularBottom: "rgba(255, 255, 255, 0.62)",
    sheen: "rgba(255, 255, 255, 0.88)",
    glint: "rgba(255, 255, 255, 0.56)",
    pressGlow: "rgba(255, 255, 255, 0.72)",
    edgeOuter: "rgba(26, 26, 23, 0.06)",
    pillBg: "rgba(255, 255, 255, 0.56)",
    pillFill:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.18) 46%, rgba(255, 255, 255, 0.06) 76%, rgba(255, 255, 255, 0.34) 100%)",
    pillBorder: "rgba(26, 26, 23, 0.055)",
    pillShadow:
      "0 3px 10px -2px rgba(26, 26, 23, 0.048), 0 1px 2px rgba(26, 26, 23, 0.028), inset 0 1px 1.5px rgba(255, 255, 255, 0.96), inset 0 -1px 1.5px rgba(255, 255, 255, 0.52)",
    pillActiveBg: "rgba(255, 255, 255, 0.34)",
    pillActiveShadow:
      "0 6px 18px -4px rgba(26, 26, 23, 0.078), 0 1.5px 3.5px rgba(26, 26, 23, 0.038), inset 0 1.5px 2px rgba(255, 255, 255, 0.98), inset 0 -1px 2px rgba(255, 255, 255, 0.62)",
    pillBlur: "6px",
    pillSaturate: "178%",
    dialogShadow: "0 20px 48px rgba(26, 26, 23, 0.105), 0 3px 10px rgba(26, 26, 23, 0.045)",
    floating: {
      bg: "rgba(255, 255, 255, 0.74)",
      fill: "var(--tone-glass-fill)",
      blur: "18px",
      saturate: "170%",
      border: "rgba(26, 26, 23, 0.08)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.72), inset 0 0 0 1px rgba(255, 255, 255, 0.28), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.78)",
      fill: "none",
      border: "rgba(26, 26, 23, 0.085)",
      shadow: "0 2px 8px -3px rgba(26, 26, 23, 0.06)",
    },
    clarity: {
      clear: {
        bg: "rgba(255, 255, 255, 0.21)",
        bgClear: "rgba(255, 255, 255, 0.16)",
        bgElevated: "rgba(255, 255, 255, 0.33)",
        floatingBg: "rgba(255, 255, 255, 0.25)",
        barBg: "rgba(247, 247, 245, 0.33)",
        saturate: "179%",
      },
      frosted: {
        bg: "rgba(255, 255, 255, 0.63)",
        bgClear: "rgba(255, 255, 255, 0.48)",
        bgElevated: "rgba(255, 255, 255, 0.75)",
        floatingBg: "rgba(255, 255, 255, 0.66)",
        barBg: "rgba(247, 247, 245, 0.75)",
        saturate: "203%",
      },
      tinted: {
        bg: "rgba(255, 255, 255, 0.8)",
        bgClear: "rgba(255, 255, 255, 0.7)",
        bgElevated: "rgba(255, 255, 255, 0.9)",
        floatingBg: "rgba(255, 255, 255, 0.84)",
        barBg: "rgba(247, 247, 245, 0.92)",
        saturate: "176%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
  dark: {
    bg: "rgba(24, 24, 23, 0.72)",
    bgClear: "rgba(24, 24, 23, 0.38)",
    bgElevated: "rgba(34, 34, 32, 0.82)",
    barBg: "rgba(17, 17, 16, 0.82)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(240, 240, 236, 0.05)",
    fill: "linear-gradient(180deg, rgba(255, 255, 255, 0.035) 0%, rgba(255, 255, 255, 0.008) 38%, rgba(255, 255, 255, 0) 100%)",
    fillClear:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.01) 38%, rgba(255, 255, 255, 0) 100%)",
    fillElevated:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.012) 38%, rgba(255, 255, 255, 0) 100%)",
    blur: "14px",
    blurClear: "4px",
    saturate: "140%",
    brightness: "1",
    contrast: "1.01",
    border: "rgba(255, 255, 255, 0.13)",
    specular: "rgba(255, 255, 255, 0.24)",
    specularMid: "rgba(255, 255, 255, 0.06)",
    specularBottom: "rgba(255, 255, 255, 0.1)",
    sheen: "rgba(255, 255, 255, 0.1)",
    glint: "rgba(255, 255, 255, 0.12)",
    pressGlow: "rgba(255, 255, 255, 0.16)",
    edgeOuter: "rgba(0, 0, 0, 0.28)",
    pillBg: "rgba(38, 38, 35, 0.48)",
    pillFill:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.014) 46%, rgba(0, 0, 0, 0.12) 100%)",
    pillBorder: "rgba(240, 240, 236, 0.15)",
    pillShadow:
      "0 8px 20px -6px rgba(0, 0, 0, 0.56), 0 2px 4px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
    pillActiveBg: "rgba(255, 255, 255, 0.12)",
    pillActiveShadow:
      "0 12px 26px -6px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 2px rgba(0, 0, 0, 0.38)",
    pillBlur: "6px",
    pillSaturate: "145%",
    dialogShadow: "0 20px 48px rgba(0, 0, 0, 0.38), 0 4px 12px rgba(0, 0, 0, 0.22)",
    floating: {
      bg: "rgba(21, 21, 20, 0.74)",
      fill: "var(--tone-glass-fill)",
      blur: "18px",
      saturate: "145%",
      border: "rgba(240, 240, 236, 0.14)",
      shadow:
        "inset 0 1px 0 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.05), var(--tone-glass-dialog-shadow)",
    },
    nested: {
      bg: "rgba(255, 255, 255, 0.08)",
      fill: "none",
      border: "rgba(255, 255, 255, 0.14)",
      shadow: "0 4px 12px -4px rgba(0, 0, 0, 0.42)",
    },
    clarity: {
      clear: {
        bg: "rgba(21, 21, 20, 0.19)",
        bgClear: "rgba(21, 21, 20, 0.15)",
        bgElevated: "rgba(34, 34, 32, 0.34)",
        floatingBg: "rgba(21, 21, 20, 0.26)",
        barBg: "rgba(17, 17, 16, 0.38)",
        saturate: "130%",
      },
      frosted: {
        bg: "rgba(21, 21, 20, 0.58)",
        bgClear: "rgba(21, 21, 20, 0.46)",
        bgElevated: "rgba(34, 34, 32, 0.76)",
        floatingBg: "rgba(21, 21, 20, 0.66)",
        barBg: "rgba(17, 17, 16, 0.76)",
        saturate: "145%",
      },
      tinted: {
        bg: "rgba(21, 21, 20, 0.75)",
        bgClear: "rgba(21, 21, 20, 0.68)",
        bgElevated: "rgba(34, 34, 32, 0.88)",
        floatingBg: "rgba(21, 21, 20, 0.84)",
        barBg: "rgba(17, 17, 16, 0.9)",
        saturate: "135%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
} as const;
