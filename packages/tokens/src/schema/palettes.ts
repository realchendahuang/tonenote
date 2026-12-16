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
  borderControl: string;
  borderHover: string;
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
  id: "obsidian",
  source: "Radix Sand 12 · Pure Ink Monochrome (AAA >= 16:1)",
  light: {
    accent: "#1a1a17",
    solid: "#1a1a17",
    solidHover: "#2e2d2a",
    active: "#111110",
    onAccent: "#fdfdfc",
    hover: "#2e2d2a",
    ink: "#1a1a17",
    soft: "#eeeeea",
    border: "#d4d3cd",
    selectionBg: "rgba(26, 26, 23, 0.14)",
    selectionInk: "#1a1a17",
    ring: "rgba(26, 26, 23, 0.22)",
  },
  dark: {
    accent: "#eeeeec",
    solid: "#eeeeec",
    solidHover: "#ddddd8",
    active: "#ccccc6",
    onAccent: "#111110",
    hover: "#ffffff",
    ink: "#eeeeec",
    soft: "rgba(238, 238, 236, 0.1)",
    border: "rgba(238, 238, 236, 0.22)",
    selectionBg: "rgba(238, 238, 236, 0.2)",
    selectionInk: "#f0f0ec",
    ring: "rgba(238, 238, 236, 0.28)",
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
      bg: "#f7f7f5",
      stage: "#eeeeea",
      subtle: "#f2f2ef",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#eeeeea",
      border: "#e6e6e1",
      borderStrong: "#d2d1cb",
      borderControl: "#8a8881",
      borderHover: "#6f6d67",
      ink: "#1a1a17",
      inkSecondary: "#383733",
      inkMuted: "#504f4a",
      inkFaint: "#63625d",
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
      border: "#252522",
      borderStrong: "#43423d",
      borderControl: "#6e6c65",
      borderHover: "#84827a",
      ink: "#f0f0ec",
      inkSecondary: "#d2d0c9",
      inkMuted: "#b3b1a9",
      inkFaint: "#929088",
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
      border: "#ededf0",
      borderStrong: "#cfd0d6",
      borderControl: "#8c8c94",
      borderHover: "#71717a",
      ink: "#09090b",
      inkSecondary: "#36363c",
      inkMuted: "#4e4e57",
      inkFaint: "#63636d",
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
      border: "#222225",
      borderStrong: "#404046",
      borderControl: "#696971",
      borderHover: "#80808a",
      ink: "#fafafa",
      inkSecondary: "#d4d4d8",
      inkMuted: "#b3b3bc",
      inkFaint: "#909099",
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
      border: "#e8edf4",
      borderStrong: "#c5d1e0",
      borderControl: "#808da0",
      borderHover: "#66758b",
      ink: "#0f172a",
      inkSecondary: "#2e3c50",
      inkMuted: "#465468",
      inkFaint: "#5c6a7e",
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
      border: "#212b3b",
      borderStrong: "#3b4961",
      borderControl: "#627187",
      borderHover: "#7a8ba3",
      ink: "#f1f5f9",
      inkSecondary: "#cfd8e3",
      inkMuted: "#aab7c9",
      inkFaint: "#8a99ad",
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
      border: "#efede4",
      borderStrong: "#d2cfc3",
      borderControl: "#8d8a80",
      borderHover: "#747168",
      ink: "#100f0f",
      inkSecondary: "#383633",
      inkMuted: "#52504b",
      inkFaint: "#66645e",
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
      border: "#262421",
      borderStrong: "#45413c",
      borderControl: "#6f6b63",
      borderHover: "#858177",
      ink: "#e6e4da",
      inkSecondary: "#ccc9bf",
      inkMuted: "#b2afa5",
      inkFaint: "#928f86",
      primary: "#e6e4da",
      primaryHover: "#d4d1c7",
      onPrimary: "#100f0f",
    },
  },
] as const;

export const TONE_SAND_CANVAS_SCHEMA = TONE_CANVAS_PRESETS_SCHEMA[0]!;

export interface ToneStatusGroupTokens {
  /** Base semantic accent for icons, borders, and non-text indicators (WCAG 1.4.11 >= 3.0:1 on bg/surface/subtle). */
  base: string;
  /** Solid surface fill for filled buttons/badges/progress bars (WCAG 2.1 AA >= 4.5:1 with `onSolid`). */
  solid: string;
  solidHover: string;
  /** Readable semantic text ink (WCAG 2.1 AA >= 4.5:1 on bg/surface/soft). */
  ink: string;
  soft: string;
  border: string;
  /** Foreground ink rendered directly over `solid` (never paired with inverting `--tone-ink-on-primary`). */
  onSolid: string;
}

export interface ToneStatusPolaritySchema {
  success: ToneStatusGroupTokens;
  warning: ToneStatusGroupTokens;
  danger: ToneStatusGroupTokens;
  info: ToneStatusGroupTokens;
  ai: ToneStatusGroupTokens;
}

/**
 * Single-Source Five Semantic Status Groups (WCAG 2.1 AA >= 4.5:1 text & solid, >= 3.0:1 non-text icon).
 * Consumed by `scripts/build-tokens.ts` and validated at compile time by `validate.ts`.
 */
export const TONE_STATUS_SCHEMA: {
  light: ToneStatusPolaritySchema;
  dark: ToneStatusPolaritySchema;
} = {
  light: {
    success: {
      base: "#1a7e64",
      solid: "#1a7e64",
      solidHover: "#146b54",
      ink: "#156f57",
      soft: "#eef8f3",
      border: "#cde8db",
      onSolid: "#ffffff",
    },
    warning: {
      base: "#b87700",
      solid: "#ffc53d",
      solidHover: "#ffba18",
      ink: "#8a4f00",
      soft: "#fcf8e3",
      border: "#eedfa4",
      onSolid: "#1a1a17",
    },
    danger: {
      base: "#ce2d32",
      solid: "#ce2d32",
      solidHover: "#b82328",
      ink: "#bf2328",
      soft: "#fdf1f2",
      border: "#f4d1d2",
      onSolid: "#ffffff",
    },
    info: {
      base: "#2563a8",
      solid: "#006fca",
      solidHover: "#005eb0",
      ink: "#1d5796",
      soft: "#f2f6fb",
      border: "#d7e4f2",
      onSolid: "#ffffff",
    },
    ai: {
      base: "#5b5bd6",
      solid: "#5b5bd6",
      solidHover: "#5151cd",
      ink: "#524ec2",
      soft: "#f4f4fd",
      border: "#dcdef9",
      onSolid: "#ffffff",
    },
  },
  dark: {
    success: {
      base: "#237f66",
      solid: "#17785e",
      solidHover: "#1e856a",
      ink: "#1fd8a4",
      soft: "rgba(27, 127, 101, 0.16)",
      border: "rgba(41, 163, 131, 0.34)",
      onSolid: "#ffffff",
    },
    warning: {
      base: "#ffc53d",
      solid: "#ffc53d",
      solidHover: "#ffd60a",
      ink: "#ffca16",
      soft: "rgba(255, 197, 61, 0.15)",
      border: "rgba(255, 197, 61, 0.32)",
      onSolid: "#111110",
    },
    danger: {
      base: "#cb3c41",
      solid: "#c6292e",
      solidHover: "#d6353a",
      ink: "#ff9592",
      soft: "rgba(207, 46, 51, 0.16)",
      border: "rgba(229, 72, 77, 0.34)",
      onSolid: "#ffffff",
    },
    info: {
      base: "#1273c4",
      solid: "#0068c0",
      solidHover: "#0b75d1",
      ink: "#70b8ff",
      soft: "rgba(0, 112, 204, 0.16)",
      border: "rgba(0, 144, 255, 0.34)",
      onSolid: "#ffffff",
    },
    ai: {
      base: "#6262d5",
      solid: "#5858d2",
      solidHover: "#6561db",
      ink: "#b1a9ff",
      soft: "rgba(91, 91, 214, 0.16)",
      border: "rgba(91, 91, 214, 0.34)",
      onSolid: "#ffffff",
    },
  },
} as const;
