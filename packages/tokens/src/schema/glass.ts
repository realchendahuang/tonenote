/**
 * Tone UI — Single-Source Overlay Glass & Clarity Preset Schema
 *
 * Dark polarity invariants (compile-time enforced by validate.ts):
 * - brightness MUST equal "1" (zero dark lift)
 * - barFill MUST be "none" (zero sticky header white glare band)
 * - clarity saturate MUST be <= 150%
 */

export interface ToneGlassClarityPreset {
  bg: string;
  bgClear: string;
  bgElevated: string;
  vesselBg: string;
  lensBg: string;
  floatingBg: string;
  barBg: string;
  saturate: string;
}

export const TONE_GLASS_SCHEMA = {
  light: {
    tintBase: "#ffffff",
    bg: "rgba(255, 255, 255, 0.72)",
    bgClear: "rgba(255, 255, 255, 0.32)",
    bgElevated: "rgba(255, 255, 255, 0.84)",
    barBg: "rgba(247, 247, 245, 0.86)",
    barBlur: "18px",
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
    caustic: "rgba(255, 250, 240, 0.4)",
    sheen: "rgba(255, 255, 255, 0.88)",
    glint: "rgba(255, 255, 255, 0.56)",
    pressGlow: "rgba(255, 255, 255, 0.72)",
    edgeOuter: "rgba(26, 26, 23, 0.06)",
    pillBg: "#ffffff",
    pillBorder: "rgba(26, 26, 23, 0.065)",
    cardShadow: "0 16px 36px rgba(26, 26, 23, 0.075), 0 24px 52px rgba(26, 26, 23, 0.065)",
    dialogShadow: "0 20px 48px rgba(26, 26, 23, 0.105), 0 3px 10px rgba(26, 26, 23, 0.045)",
    shadow:
      "0 16px 36px -8px rgba(26, 26, 23, 0.09), 0 3px 10px -2px rgba(26, 26, 23, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    shadowSm:
      "0 4px 14px -3px rgba(26, 26, 23, 0.075), 0 1px 3px rgba(26, 26, 23, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
    substrate: {
      bg: "rgba(247, 247, 245, 0.88)",
      fill: "none",
      blur: "14px",
      saturate: "140%",
      border: "var(--tone-rail)",
      shadow: "0 2px 10px -4px rgba(26, 26, 23, 0.05)",
    },
    vessel: {
      bg: "rgba(255, 255, 255, 0.72)",
      fill: "none",
      blur: "10px",
      saturate: "165%",
      border: "rgba(26, 26, 23, 0.08)",
      shadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.78), var(--tone-glass-card-shadow)",
    },
    lens: {
      bg: "rgba(255, 255, 255, 0.52)",
      fill: "var(--tone-glass-fill-clear)",
      blur: "8px",
      saturate: "175%",
      border: "rgba(26, 26, 23, 0.095)",
      shadow:
        "0 6px 18px -5px rgba(26, 26, 23, 0.09), 0 1.5px 3.5px rgba(26, 26, 23, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.94), inset 0 -1px 1.5px rgba(26, 26, 23, 0.045)",
    },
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
      recessedBg: "rgba(26, 26, 23, 0.05)",
      border: "rgba(26, 26, 23, 0.085)",
      shadow: "0 2px 8px -3px rgba(26, 26, 23, 0.06)",
    },
    clarity: {
      clear: {
        bg: "rgba(255, 255, 255, 0.21)",
        bgClear: "rgba(255, 255, 255, 0.16)",
        bgElevated: "rgba(255, 255, 255, 0.33)",
        vesselBg: "rgba(255, 255, 255, 0.21)",
        lensBg: "rgba(255, 255, 255, 0.18)",
        floatingBg: "rgba(255, 255, 255, 0.25)",
        barBg: "rgba(247, 247, 245, 0.33)",
        saturate: "179%",
      },
      frosted: {
        bg: "rgba(255, 255, 255, 0.63)",
        bgClear: "rgba(255, 255, 255, 0.48)",
        bgElevated: "rgba(255, 255, 255, 0.75)",
        vesselBg: "rgba(255, 255, 255, 0.63)",
        lensBg: "rgba(255, 255, 255, 0.56)",
        floatingBg: "rgba(255, 255, 255, 0.66)",
        barBg: "rgba(247, 247, 245, 0.75)",
        saturate: "203%",
      },
      tinted: {
        bg: "rgba(255, 255, 255, 0.8)",
        bgClear: "rgba(255, 255, 255, 0.7)",
        bgElevated: "rgba(255, 255, 255, 0.9)",
        vesselBg: "rgba(255, 255, 255, 0.8)",
        lensBg: "rgba(255, 255, 255, 0.76)",
        floatingBg: "rgba(255, 255, 255, 0.84)",
        barBg: "rgba(247, 247, 245, 0.92)",
        saturate: "176%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
  dark: {
    tintBase: "#151514",
    bg: "rgba(24, 24, 23, 0.72)",
    bgClear: "rgba(24, 24, 23, 0.38)",
    bgElevated: "rgba(34, 34, 32, 0.82)",
    barBg: "rgba(17, 17, 16, 0.82)",
    barBlur: "18px",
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
    caustic: "rgba(255, 255, 255, 0.07)",
    sheen: "rgba(255, 255, 255, 0.1)",
    glint: "rgba(255, 255, 255, 0.12)",
    pressGlow: "rgba(255, 255, 255, 0.16)",
    edgeOuter: "rgba(0, 0, 0, 0.28)",
    pillBg: "#272724",
    pillBorder: "rgba(240, 240, 236, 0.06)",
    cardShadow: "0 16px 36px rgba(0, 0, 0, 0.28), 0 24px 52px rgba(0, 0, 0, 0.18)",
    dialogShadow: "0 20px 48px rgba(0, 0, 0, 0.38), 0 4px 12px rgba(0, 0, 0, 0.22)",
    shadow:
      "0 20px 48px -10px rgba(0, 0, 0, 0.62), 0 4px 12px -2px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
    shadowSm:
      "0 6px 18px -5px rgba(0, 0, 0, 0.48), 0 1.5px 4px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
    substrate: {
      bg: "rgba(17, 17, 16, 0.88)",
      fill: "none",
      blur: "14px",
      saturate: "140%",
      border: "var(--tone-rail)",
      shadow: "0 6px 20px -8px rgba(0, 0, 0, 0.42)",
    },
    vessel: {
      bg: "rgba(34, 34, 32, 0.64)",
      fill: "none",
      blur: "10px",
      saturate: "145%",
      border: "rgba(240, 240, 236, 0.14)",
      shadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.1), var(--tone-glass-card-shadow)",
    },
    lens: {
      bg: "rgba(30, 30, 28, 0.5)",
      fill: "var(--tone-glass-fill-clear)",
      blur: "8px",
      saturate: "145%",
      border: "rgba(240, 240, 236, 0.14)",
      shadow:
        "0 8px 20px -6px rgba(0, 0, 0, 0.52), 0 2px 5px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
    },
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
      recessedBg: "rgba(255, 255, 255, 0.075)",
      border: "rgba(255, 255, 255, 0.14)",
      shadow: "0 4px 12px -4px rgba(0, 0, 0, 0.42)",
    },
    clarity: {
      clear: {
        bg: "rgba(21, 21, 20, 0.19)",
        bgClear: "rgba(21, 21, 20, 0.15)",
        bgElevated: "rgba(34, 34, 32, 0.34)",
        vesselBg: "rgba(34, 34, 32, 0.24)",
        lensBg: "rgba(30, 30, 28, 0.22)",
        floatingBg: "rgba(21, 21, 20, 0.26)",
        barBg: "rgba(17, 17, 16, 0.38)",
        saturate: "130%",
      },
      frosted: {
        bg: "rgba(21, 21, 20, 0.58)",
        bgClear: "rgba(21, 21, 20, 0.46)",
        bgElevated: "rgba(34, 34, 32, 0.76)",
        vesselBg: "rgba(34, 34, 32, 0.6)",
        lensBg: "rgba(30, 30, 28, 0.58)",
        floatingBg: "rgba(21, 21, 20, 0.66)",
        barBg: "rgba(17, 17, 16, 0.76)",
        saturate: "145%",
      },
      tinted: {
        bg: "rgba(21, 21, 20, 0.75)",
        bgClear: "rgba(21, 21, 20, 0.68)",
        bgElevated: "rgba(34, 34, 32, 0.88)",
        vesselBg: "rgba(34, 34, 32, 0.78)",
        lensBg: "rgba(30, 30, 28, 0.76)",
        floatingBg: "rgba(21, 21, 20, 0.84)",
        barBg: "rgba(17, 17, 16, 0.9)",
        saturate: "135%",
      },
    } satisfies Record<"clear" | "frosted" | "tinted", ToneGlassClarityPreset>,
  },
} as const;
