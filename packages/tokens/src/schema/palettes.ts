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
  50: "#fafafa",
  100: "#f4f4f5",
  150: "#ebebee",
  200: "#e4e4e7",
  300: "#d4d4d8",
  400: "#a1a1aa",
  500: "#71717a",
  600: "#52525b",
  700: "#3f3f46",
  800: "#27272a",
  850: "#1c1c1f",
  900: "#141416",
  950: "#0a0a0b",
} as const;

export const TONE_DEFAULT_ACCENT_SCHEMA = {
  id: "obsidian",
  source: "Pure Architectural Ink Monochrome (AAA >= 18:1)",
  light: {
    accent: "#09090b",
    solid: "#09090b",
    solidHover: "#27272a",
    active: "#000000",
    onAccent: "#ffffff",
    hover: "#27272a",
    ink: "#09090b",
    soft: "#f4f4f5",
    border: "#d4d4d8",
    selectionBg: "rgba(9, 9, 11, 0.12)",
    selectionInk: "#09090b",
    ring: "rgba(9, 9, 11, 0.2)",
  },
  dark: {
    accent: "#fafafa",
    solid: "#fafafa",
    solidHover: "#e4e4e7",
    active: "#d4d4d8",
    onAccent: "#0a0a0b",
    hover: "#ffffff",
    ink: "#fafafa",
    soft: "rgba(250, 250, 250, 0.1)",
    border: "rgba(250, 250, 250, 0.2)",
    selectionBg: "rgba(250, 250, 250, 0.2)",
    selectionInk: "#fafafa",
    ring: "rgba(250, 250, 250, 0.28)",
  },
} as const;

/**
 * 90% Architectural Neutral Grounds + Harmonized 9% Ink Ladders (4 color temperatures).
 * Default: `neutral` (Pure Architectural White/Obsidian — zero yellow/olive cast).
 * Dark polarity enforces strictly monotonic elevation:
 *   bg < recessed <= subtle < surface/card < popover <= stage/elevated
 */
export const TONE_CANVAS_PRESETS_SCHEMA: readonly ToneSchemaCanvasPreset[] = [
  {
    id: "neutral",
    labelZh: "纯白",
    labelEn: "Pure",
    swatchLight: "#ffffff",
    swatchDark: "#0a0a0b",
    light: {
      bg: "#ffffff",
      stage: "#f4f4f5",
      subtle: "#fafafa",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#f4f4f5",
      border: "#e8e8eb",
      borderStrong: "#d4d4d8",
      borderControl: "#8c8c91",
      borderHover: "#717176",
      ink: "#09090b",
      inkSecondary: "#323236",
      inkMuted: "#505056",
      inkFaint: "#64646b",
      primary: "#09090b",
      primaryHover: "#27272a",
      onPrimary: "#ffffff",
    },
    dark: {
      bg: "#0a0a0b",
      stage: "#222225",
      subtle: "#121213",
      surface: "#171719",
      popover: "#1d1d20",
      input: "#121213",
      recessed: "#0f0f10",
      border: "#262629",
      borderStrong: "#3f3f44",
      borderControl: "#6d6d73",
      borderHover: "#86868d",
      ink: "#fafafa",
      inkSecondary: "#d4d4d8",
      inkMuted: "#b4b4ba",
      inkFaint: "#94949b",
      primary: "#fafafa",
      primaryHover: "#e4e4e7",
      onPrimary: "#0a0a0b",
    },
  },
  {
    id: "sand",
    labelZh: "暖沙",
    labelEn: "Sand",
    swatchLight: "#fdfdfc",
    swatchDark: "#101010",
    light: {
      bg: "#fdfdfc",
      stage: "#f5f4f2",
      subtle: "#f9f9f8",
      surface: "#ffffff",
      popover: "#ffffff",
      input: "#ffffff",
      recessed: "#f5f4f2",
      border: "#eceae6",
      borderStrong: "#d8d5d0",
      borderControl: "#8c8984",
      borderHover: "#716e69",
      ink: "#171615",
      inkSecondary: "#363432",
      inkMuted: "#504e4b",
      inkFaint: "#64625e",
      primary: "#171615",
      primaryHover: "#2d2b29",
      onPrimary: "#fdfdfc",
    },
    dark: {
      bg: "#101010",
      stage: "#232221",
      subtle: "#161515",
      surface: "#1b1a19",
      popover: "#201f1e",
      input: "#161515",
      recessed: "#141413",
      border: "#292725",
      borderStrong: "#43403d",
      borderControl: "#706d68",
      borderHover: "#88847e",
      ink: "#f5f4f2",
      inkSecondary: "#d7d4cf",
      inkMuted: "#b7b4ae",
      inkFaint: "#97948e",
      primary: "#f5f4f2",
      primaryHover: "#e2dfd9",
      onPrimary: "#101010",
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

export const TONE_DEFAULT_CANVAS_SCHEMA = TONE_CANVAS_PRESETS_SCHEMA[0]!;
export const TONE_SAND_CANVAS_SCHEMA = TONE_CANVAS_PRESETS_SCHEMA[1]!;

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
      onSolid: "#09090b",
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
      onSolid: "#0a0a0b",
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

/**
 * Semantic skeleton shimmer highlight tokens (non-text overlay luminance sweep).
 * Preserves calibrated contrast over `--tone-bg-muted` in both light & dark polarities.
 */
export const TONE_SKELETON_SCHEMA = {
  light: {
    shimmer: "rgba(255, 255, 255, 0.55)",
  },
  dark: {
    shimmer: "rgba(255, 255, 255, 0.06)",
  },
} as const;

/**
 * Single-Source Switch Unchecked Track Tokens (WCAG 1.4.11 >= 3.0:1 across all 4 canvases × 6 grounds
 * and >= 3.0:1 against the resting thumb in both Light & Dark polarities).
 */
export const TONE_SWITCH_SCHEMA = {
  light: {
    track: "#89898e",
    thumb: "#ffffff",
  },
  dark: {
    track: "#707076",
    thumb: "#fafafa",
  },
} as const;

/**
 * Single-Source Neutral Chart Series Token (Light `chart3` clears WCAG 1.4.11 >= 3.0:1 on white/stage).
 * Note: `--tone-warning-solid` / `--tone-chart-6` (`#ffc53d`, 1.58:1 on Light ground) MUST pair with
 * `--tone-warning-border` or `--tone-border-control` when drawn as a bar/chip over light surfaces.
 */
export const TONE_CHART_SCHEMA = {
  light: {
    chart3: "#8c8c91",
  },
  dark: {
    chart3: "#71717a",
  },
} as const;
