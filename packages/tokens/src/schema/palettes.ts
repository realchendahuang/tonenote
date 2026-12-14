/**
 * Tone UI — Single-Source Canvas Palettes & Default Accent Schema
 *
 * Sole source of truth for:
 * 1. `registry/systems/brands/tone/styles/01-tokens.generated.css` -> `tokens.css`
 * 2. `packages/core/src/generated/theme-presets.generated.ts` -> `theme-engine.ts`
 * 3. `packages/core/src/generated/native-fallbacks.generated.ts` -> SwiftUI / Compose / MiniProgram
 */

export type ToneSchemaCanvasId = "sand" | "neutral" | "slate" | "paper";

export interface ToneSchemaCanvasPolarity {
  bg: string;
  stage: string;
  subtle: string;
  surface: string;
  popover: string;
  input: string;
  recessed: string;
  border: string;
  borderStrong: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  inkFaint: string;
  primary: string;
  primaryHover: string;
  onPrimary: string;
}

export interface ToneSchemaCanvasPreset {
  id: ToneSchemaCanvasId;
  labelZh: string;
  labelEn: string;
  swatchLight: string;
  swatchDark: string;
  light: ToneSchemaCanvasPolarity;
  dark: ToneSchemaCanvasPolarity;
}

export const TONE_NEUTRAL_LADDER = {
  0: "#ffffff",
  50: "#fdfdfc",
  100: "#f9f9f8",
  150: "#f3f3f2",
  200: "#e3e3e0",
  300: "#d8d8d3",
  400: "#a1a09a",
  500: "#706f6c",
  600: "#65645f",
  700: "#494844",
  800: "#2e2d2a",
  850: "#222220",
  900: "#1a1a17",
  950: "#111110",
} as const;

export const TONE_DEFAULT_ACCENT_SCHEMA = {
  id: "terracotta",
  source: "Radix Tomato AA-Calibrated (WCAG >= 4.5:1)",
  light: {
    accent: "#cc3a1d",
    solid: "#cc3a1d",
    solidHover: "#b73116",
    active: "#a32911",
    onAccent: "#ffffff",
    hover: "#9c220c",
    ink: "#b92c11",
    soft: "#feebe7",
    border: "#f9c6bc",
    selectionBg: "rgba(204, 58, 29, 0.16)",
    selectionInk: "#1a1a17",
    ring: "rgba(204, 58, 29, 0.3)",
  },
  dark: {
    accent: "#c43519",
    solid: "#c43519",
    solidHover: "#d33e20",
    active: "#a32911",
    onAccent: "#ffffff",
    hover: "#ffad99",
    ink: "#ff977d",
    soft: "rgba(204, 58, 29, 0.18)",
    border: "rgba(229, 77, 46, 0.36)",
    selectionBg: "rgba(229, 77, 46, 0.24)",
    selectionInk: "#f0f0ec",
    ring: "rgba(255, 151, 125, 0.38)",
  },
} as const;

/**
 * 90% Architectural Neutral Grounds + Harmonized 9% Ink Ladders (4 color temperatures).
 * Dark polarity enforces strictly monotonic elevation:
 *   bg < recessed <= subtle < surface/card < popover <= stage/elevated
 */
export const TONE_CANVAS_PRESETS_SCHEMA: readonly ToneSchemaCanvasPreset[] = [
  {
    id: "sand",
    labelZh: "暖沙",
    labelEn: "Sand",
    swatchLight: "#f5f4f0",
    swatchDark: "#1a1a18",
    light: {
      bg: "#fdfdfc",
      stage: "#f3f3f2",
      subtle: "#f9f9f8",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#f3f3f2",
      border: "#e3e3e0",
      borderStrong: "#d8d8d3",
      ink: "#1a1a17",
      inkSecondary: "#3f3e3a",
      inkMuted: "#65645f",
      inkFaint: "#7c7b75",
      primary: "#1a1a17",
      primaryHover: "#2e2e2a",
      onPrimary: "#fdfdfc",
    },
    dark: {
      bg: "#111110",
      stage: "#222220",
      subtle: "#141413",
      surface: "#191918",
      popover: "#1e1e1c",
      input: "#141413",
      recessed: "#131312",
      border: "#2e2d2a",
      borderStrong: "#3e3d39",
      ink: "#f0f0ec",
      inkSecondary: "#c8c7c1",
      inkMuted: "#a8a69e",
      inkFaint: "#84827a",
      primary: "#f0f0ec",
      primaryHover: "#ddddd8",
      onPrimary: "#111110",
    },
  },
  {
    id: "neutral",
    labelZh: "纯白",
    labelEn: "Pure",
    swatchLight: "#ffffff",
    swatchDark: "#0a0a0a",
    light: {
      bg: "#ffffff",
      stage: "#f4f4f5",
      subtle: "#fafafa",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#f4f4f5",
      border: "#e4e4e7",
      borderStrong: "#d4d4d8",
      ink: "#09090b",
      inkSecondary: "#3f3f46",
      inkMuted: "#52525b",
      inkFaint: "#71717a",
      primary: "#09090b",
      primaryHover: "#27272a",
      onPrimary: "#ffffff",
    },
    dark: {
      bg: "#0a0a0a",
      stage: "#1e1e20",
      subtle: "#111111",
      surface: "#161616",
      popover: "#1b1b1b",
      input: "#111111",
      recessed: "#0f0f0f",
      border: "#27272a",
      borderStrong: "#3f3f46",
      ink: "#fafafa",
      inkSecondary: "#d4d4d8",
      inkMuted: "#a1a1aa",
      inkFaint: "#71717a",
      primary: "#fafafa",
      primaryHover: "#e4e4e7",
      onPrimary: "#0a0a0a",
    },
  },
  {
    id: "slate",
    labelZh: "冷石",
    labelEn: "Slate",
    swatchLight: "#eef2f6",
    swatchDark: "#0f172a",
    light: {
      bg: "#fbfcfe",
      stage: "#eff3f8",
      subtle: "#f5f8fc",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#eff3f8",
      border: "#dde4ee",
      borderStrong: "#cbd5e1",
      ink: "#0f172a",
      inkSecondary: "#334155",
      inkMuted: "#475569",
      inkFaint: "#64748b",
      primary: "#0f172a",
      primaryHover: "#1e293b",
      onPrimary: "#fbfcfe",
    },
    dark: {
      bg: "#0d1117",
      stage: "#1e2636",
      subtle: "#111620",
      surface: "#161c28",
      popover: "#1b2230",
      input: "#111620",
      recessed: "#10151e",
      border: "#263042",
      borderStrong: "#364359",
      ink: "#f1f5f9",
      inkSecondary: "#cbd5e1",
      inkMuted: "#94a3b8",
      inkFaint: "#64748b",
      primary: "#f1f5f9",
      primaryHover: "#e2e8f0",
      onPrimary: "#0d1117",
    },
  },
  {
    id: "paper",
    labelZh: "宣纸",
    labelEn: "Paper",
    swatchLight: "#f7f1e1",
    swatchDark: "#161412",
    light: {
      bg: "#fffcf0",
      stage: "#f2f0e5",
      subtle: "#f8f5ea",
      surface: "#fffdf7",
      popover: "#fffdf7",
      input: "#fffdf7",
      recessed: "#f2f0e5",
      border: "#e6e4d9",
      borderStrong: "#dad8ce",
      ink: "#100f0f",
      inkSecondary: "#403e3c",
      inkMuted: "#575653",
      inkFaint: "#6f6e69",
      primary: "#100f0f",
      primaryHover: "#282726",
      onPrimary: "#fffcf0",
    },
    dark: {
      bg: "#100f0f",
      stage: "#22201e",
      subtle: "#141312",
      surface: "#191716",
      popover: "#1e1c1a",
      input: "#141312",
      recessed: "#131211",
      border: "#2d2a27",
      borderStrong: "#403c37",
      ink: "#cecdc3",
      inkSecondary: "#b7b5ac",
      inkMuted: "#878580",
      inkFaint: "#6f6e69",
      primary: "#cecdc3",
      primaryHover: "#b7b5ac",
      onPrimary: "#100f0f",
    },
  },
] as const;

export const TONE_SAND_CANVAS_SCHEMA = TONE_CANVAS_PRESETS_SCHEMA[0]!;
