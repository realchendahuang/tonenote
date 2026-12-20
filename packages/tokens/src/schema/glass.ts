/**
 * Tone UI — Solid-First Overlay Surfaces & Optional Media Glass Schema
 *
 * Default Primitives (Crisp Opaque Paper — zero fake frost on neutral grounds):
 *   1. `.tone-glass-bar`         — Sticky headers & structural chrome bars (solid --tone-bg)
 *   2. `.tone-glass-floating`    — Dialogs, popovers, menus, docks & toasts (solid --tone-bg-popover)
 *   3. `.tone-glass-pill-active` — Horizontal switcher active capsule (solid paper chip)
 *
 * Optional Media-Only Glass:
 *   4. `.tone-glass-media`       — Translucent frosted surface strictly for small controls/badges
 *                                  floating directly over photography, maps, video, or rich imagery
 *
 * Dark polarity invariants (compile-time enforced by validate.ts):
 * - brightness MUST equal "1" (zero dark lift)
 * - every dark fill gradient top white alpha MUST be <= 0.06 (zero glare band)
 * - every dark saturate (base, bar, pill, floating, media, clarity) MUST be <= 150%
 * - media glass stays genuinely translucent (light alpha 0.35–0.72, dark alpha 0.35–0.68, blur >= 10px)
 */

export interface ToneGlassClarityPreset {
  bg: string;
  bgClear: string;
  bgElevated: string;
  floatingBg: string;
  barBg: string;
  mediaBg: string;
  saturate: string;
  mediaSaturate: string;
}

export const TONE_GLASS_SCHEMA = {
  light: {
    bg: "rgba(255, 255, 255, 0.76)",
    bgClear: "rgba(255, 255, 255, 0.34)",
    bgElevated: "rgba(255, 255, 255, 0.88)",
    barBg: "rgba(255, 255, 255, 0.84)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(9, 9, 11, 0.04)",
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
    border: "rgba(9, 9, 11, 0.08)",
    specular: "rgba(255, 255, 255, 0.92)",
    specularMid: "rgba(255, 255, 255, 0.22)",
    specularBottom: "rgba(255, 255, 255, 0.62)",
    sheen: "rgba(255, 255, 255, 0.88)",
    glint: "rgba(255, 255, 255, 0.56)",
    pressGlow: "rgba(255, 255, 255, 0.72)",
    edgeOuter: "rgba(9, 9, 11, 0.06)",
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
    pillSpecular: "rgba(255, 255, 255, 0.98)",
    pillSpecularBottom: "rgba(255, 255, 255, 0.78)",
    pillRimEdge: "rgba(9, 9, 11, 0.07)",
    dialogShadow: "0 18px 42px -10px rgba(9, 9, 11, 0.12), 0 3px 8px -2px rgba(9, 9, 11, 0.05)",
    floating: {
      bg: "rgba(255, 255, 255, 0.88)",
      fill: "var(--tone-glass-fill)",
      blur: "24px",
      saturate: "165%",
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
      bg: "rgba(255, 255, 255, 0.58)",
      border: "rgba(9, 9, 11, 0.12)",
      blur: "16px",
      saturate: "145%",
      shadow: "0 4px 16px -4px rgba(9, 9, 11, 0.14), 0 1px 3px rgba(9, 9, 11, 0.08)",
    },
    clarity: {
      clear: {
        bg: "rgba(255, 255, 255, 0.21)",
        bgClear: "rgba(255, 255, 255, 0.16)",
        bgElevated: "rgba(255, 255, 255, 0.33)",
        floatingBg: "rgba(255, 255, 255, 0.34)",
        barBg: "rgba(255, 255, 255, 0.34)",
        mediaBg: "rgba(255, 255, 255, 0.34)",
        saturate: "179%",
        mediaSaturate: "135%",
      },
      frosted: {
        bg: "rgba(255, 255, 255, 0.63)",
        bgClear: "rgba(255, 255, 255, 0.48)",
        bgElevated: "rgba(255, 255, 255, 0.75)",
        floatingBg: "rgba(255, 255, 255, 0.91)",
        barBg: "rgba(255, 255, 255, 0.76)",
        mediaBg: "rgba(255, 255, 255, 0.68)",
        saturate: "203%",
        mediaSaturate: "155%",
      },
      tinted: {
        bg: "rgba(255, 255, 255, 0.8)",
        bgClear: "rgba(255, 255, 255, 0.7)",
        bgElevated: "rgba(255, 255, 255, 0.9)",
        floatingBg: "rgba(255, 255, 255, 0.95)",
        barBg: "rgba(255, 255, 255, 0.92)",
        mediaBg: "rgba(255, 255, 255, 0.82)",
        saturate: "176%",
        mediaSaturate: "140%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
  dark: {
    bg: "rgba(20, 20, 22, 0.74)",
    bgClear: "rgba(20, 20, 22, 0.4)",
    bgElevated: "rgba(30, 30, 34, 0.84)",
    barBg: "rgba(10, 10, 11, 0.82)",
    barBlur: "18px",
    barSaturate: "140%",
    barBorder: "var(--tone-rail)",
    barShadow: "0 1px 0 rgba(255, 255, 255, 0.06)",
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
    pillSpecular: "rgba(255, 255, 255, 0.48)",
    pillSpecularBottom: "rgba(255, 255, 255, 0.22)",
    pillRimEdge: "rgba(0, 0, 0, 0.4)",
    dialogShadow: "0 18px 44px -10px rgba(0, 0, 0, 0.48), 0 4px 12px -2px rgba(0, 0, 0, 0.28)",
    floating: {
      bg: "rgba(24, 24, 27, 0.9)",
      fill: "var(--tone-glass-fill)",
      blur: "24px",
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
      bg: "rgba(18, 18, 20, 0.52)",
      border: "rgba(255, 255, 255, 0.18)",
      blur: "16px",
      saturate: "140%",
      shadow: "0 6px 20px -4px rgba(0, 0, 0, 0.42), 0 1px 3px rgba(0, 0, 0, 0.24)",
    },
    clarity: {
      clear: {
        bg: "rgba(18, 18, 20, 0.19)",
        bgClear: "rgba(18, 18, 20, 0.15)",
        bgElevated: "rgba(30, 30, 34, 0.34)",
        floatingBg: "rgba(22, 22, 25, 0.36)",
        barBg: "rgba(10, 10, 11, 0.38)",
        mediaBg: "rgba(18, 18, 20, 0.32)",
        saturate: "130%",
        mediaSaturate: "130%",
      },
      frosted: {
        bg: "rgba(18, 18, 20, 0.58)",
        bgClear: "rgba(18, 18, 20, 0.46)",
        bgElevated: "rgba(30, 30, 34, 0.76)",
        floatingBg: "rgba(24, 24, 27, 0.93)",
        barBg: "rgba(10, 10, 11, 0.76)",
        mediaBg: "rgba(18, 18, 20, 0.64)",
        saturate: "145%",
        mediaSaturate: "145%",
      },
      tinted: {
        bg: "rgba(18, 18, 20, 0.75)",
        bgClear: "rgba(18, 18, 20, 0.68)",
        bgElevated: "rgba(30, 30, 34, 0.88)",
        floatingBg: "rgba(24, 24, 27, 0.96)",
        barBg: "rgba(10, 10, 11, 0.9)",
        mediaBg: "rgba(18, 18, 20, 0.78)",
        saturate: "135%",
        mediaSaturate: "135%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
} as const;
