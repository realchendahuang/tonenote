import {
  computeWcagContrast,
  normalizeHexOrNull,
  parseHexColor,
  pickReadableForeground,
  rgbaToHex,
  type WcagContrastAudit,
} from "./color.ts";

/* ==========================================================================
 * Tone UI · Zero-Dependency OKLCH Theme Engine
 *
 * Derives WCAG-verified light & dark semantic tokens, optional tinted
 * architectural neutral surfaces, concentric radius scales, ergonomic
 * density, and motion rhythm from any curated preset or custom #RRGGBB hex.
 * ========================================================================== */

export type ToneAccentPresetId =
  | "cobalt"
  | "obsidian"
  | "terracotta"
  | "forest"
  | "indigo"
  | "crimson";

export type ToneCanvasTintKnob = "pure" | "subtle" | "warm";
export type ToneRadiusKnob = "sharp" | "balanced" | "soft";
export type ToneSurfaceKnob = "glass" | "solid";
export type ToneFontSizeKnob = "13" | "14" | "15" | "16";
export type ToneDensityKnob = "compact" | "default" | "spacious";
export type ToneMotionKnob = "fluid" | "crisp" | "instant";

export interface OklchColor {
  /** Perceptual lightness in [0, 1] */
  l: number;
  /** Chroma in [0, ~0.37] */
  c: number;
  /** Hue angle in degrees [0, 360) */
  h: number;
}

export interface CalibratedAccentTokens {
  accent: string;
  solid: string;
  solidHover: string;
  active: string;
  onAccent: string;
  ink: string;
  soft: string;
  border: string;
  ring: string;
  selectionBg: string;
  bgSelected: string;
}

export interface ToneAccentPreset {
  id: ToneAccentPresetId;
  labelZh: string;
  labelEn: string;
  noteZh: string;
  noteEn: string;
  /** Authoritative open-source palette provenance (Flexoki / Radix Colors). */
  source: string;
  hex: string;
  isMono?: boolean;
  calibrated: {
    light: CalibratedAccentTokens;
    dark: CalibratedAccentTokens;
  };
}

/**
 * Curated accent presets grounded in Flexoki (Steph Ango's warm-paper ink palette)
 * paired with Radix Colors Sand 12-step neutrals. Every Light (600 ink) and Dark
 * (400 luminous ink) token is hand-calibrated and WCAG 2.1 AA verified.
 */
export const TONE_ACCENT_PRESETS: readonly ToneAccentPreset[] = [
  {
    id: "terracotta",
    labelZh: "赤陶",
    labelEn: "Terracotta",
    noteZh: "Flexoki Orange",
    noteEn: "Flexoki Orange",
    source: "Flexoki Orange 600 / 400",
    hex: "#bc5215",
    calibrated: {
      light: {
        accent: "#bc5215",
        solid: "#bc5215",
        solidHover: "#a34510",
        active: "#8c3a0d",
        onAccent: "#ffffff",
        ink: "#a84610",
        soft: "#fbf2eb",
        border: "#edd4c2",
        ring: "rgba(188, 82, 21, 0.28)",
        selectionBg: "rgba(188, 82, 21, 0.16)",
        bgSelected: "rgba(188, 82, 21, 0.09)",
      },
      dark: {
        accent: "#da702c",
        solid: "#da702c",
        solidHover: "#e58242",
        active: "#c76222",
        onAccent: "#111110",
        ink: "#e28244",
        soft: "rgba(218, 112, 44, 0.15)",
        border: "rgba(218, 112, 44, 0.34)",
        ring: "rgba(218, 112, 44, 0.36)",
        selectionBg: "rgba(218, 112, 44, 0.24)",
        bgSelected: "rgba(218, 112, 44, 0.16)",
      },
    },
  },
  {
    id: "obsidian",
    labelZh: "纯墨",
    labelEn: "Graphite",
    noteZh: "Radix Sand 12",
    noteEn: "Radix Sand 12",
    source: "Radix Sand 12",
    hex: "#1a1a17",
    isMono: true,
    calibrated: {
      light: {
        accent: "#1a1a17",
        solid: "#1a1a17",
        solidHover: "#2e2d2a",
        active: "#111110",
        onAccent: "#fdfdfc",
        ink: "#1a1a17",
        soft: "#f3f3f2",
        border: "#d8d8d3",
        ring: "rgba(26, 26, 23, 0.22)",
        selectionBg: "rgba(26, 26, 23, 0.14)",
        bgSelected: "rgba(26, 26, 23, 0.07)",
      },
      dark: {
        accent: "#eeeeec",
        solid: "#eeeeec",
        solidHover: "#ddddd8",
        active: "#ccccc6",
        onAccent: "#111110",
        ink: "#eeeeec",
        soft: "rgba(238, 238, 236, 0.1)",
        border: "rgba(238, 238, 236, 0.22)",
        ring: "rgba(238, 238, 236, 0.28)",
        selectionBg: "rgba(238, 238, 236, 0.2)",
        bgSelected: "rgba(238, 238, 236, 0.13)",
      },
    },
  },
  {
    id: "cobalt",
    labelZh: "普鲁士蓝",
    labelEn: "Prussian",
    noteZh: "Flexoki Blue",
    noteEn: "Flexoki Blue",
    source: "Flexoki Blue 600 / 400",
    hex: "#205ea6",
    calibrated: {
      light: {
        accent: "#205ea6",
        solid: "#205ea6",
        solidHover: "#1a4f8d",
        active: "#154175",
        onAccent: "#ffffff",
        ink: "#205ea6",
        soft: "#eef4fa",
        border: "#c8dbee",
        ring: "rgba(32, 94, 166, 0.28)",
        selectionBg: "rgba(32, 94, 166, 0.16)",
        bgSelected: "rgba(32, 94, 166, 0.09)",
      },
      dark: {
        accent: "#4385be",
        solid: "#4385be",
        solidHover: "#5797ce",
        active: "#3774aa",
        onAccent: "#111110",
        ink: "#66a0c8",
        soft: "rgba(67, 133, 190, 0.16)",
        border: "rgba(67, 133, 190, 0.34)",
        ring: "rgba(67, 133, 190, 0.36)",
        selectionBg: "rgba(67, 133, 190, 0.24)",
        bgSelected: "rgba(67, 133, 190, 0.16)",
      },
    },
  },
  {
    id: "forest",
    labelZh: "青松",
    labelEn: "Cyan",
    noteZh: "Flexoki Cyan",
    noteEn: "Flexoki Cyan",
    source: "Flexoki Cyan 600 / 400",
    hex: "#24837b",
    calibrated: {
      light: {
        accent: "#24837b",
        solid: "#24837b",
        solidHover: "#1d6e67",
        active: "#175a54",
        onAccent: "#ffffff",
        ink: "#1e766e",
        soft: "#edf7f6",
        border: "#c2e3df",
        ring: "rgba(36, 131, 123, 0.28)",
        selectionBg: "rgba(36, 131, 123, 0.16)",
        bgSelected: "rgba(36, 131, 123, 0.09)",
      },
      dark: {
        accent: "#3aa99f",
        solid: "#3aa99f",
        solidHover: "#4dbab0",
        active: "#30948b",
        onAccent: "#111110",
        ink: "#5abdac",
        soft: "rgba(58, 169, 159, 0.15)",
        border: "rgba(58, 169, 159, 0.34)",
        ring: "rgba(58, 169, 159, 0.36)",
        selectionBg: "rgba(58, 169, 159, 0.24)",
        bgSelected: "rgba(58, 169, 159, 0.16)",
      },
    },
  },
  {
    id: "indigo",
    labelZh: "鸢尾",
    labelEn: "Iris",
    noteZh: "Flexoki Purple",
    noteEn: "Flexoki Purple",
    source: "Flexoki Purple 600 / 400",
    hex: "#5e409d",
    calibrated: {
      light: {
        accent: "#5e409d",
        solid: "#5e409d",
        solidHover: "#4f3487",
        active: "#412a71",
        onAccent: "#ffffff",
        ink: "#5e409d",
        soft: "#f3f0fa",
        border: "#d8cef0",
        ring: "rgba(94, 64, 157, 0.28)",
        selectionBg: "rgba(94, 64, 157, 0.16)",
        bgSelected: "rgba(94, 64, 157, 0.09)",
      },
      dark: {
        accent: "#8b7ec8",
        solid: "#8b7ec8",
        solidHover: "#9d91d4",
        active: "#796bb9",
        onAccent: "#111110",
        ink: "#a699d6",
        soft: "rgba(139, 126, 200, 0.16)",
        border: "rgba(139, 126, 200, 0.34)",
        ring: "rgba(139, 126, 200, 0.36)",
        selectionBg: "rgba(139, 126, 200, 0.24)",
        bgSelected: "rgba(139, 126, 200, 0.16)",
      },
    },
  },
  {
    id: "crimson",
    labelZh: "朱砂",
    labelEn: "Vermilion",
    noteZh: "Flexoki Red",
    noteEn: "Flexoki Red",
    source: "Flexoki Red 600 / 350",
    hex: "#af3029",
    calibrated: {
      light: {
        accent: "#af3029",
        solid: "#af3029",
        solidHover: "#962721",
        active: "#7f201b",
        onAccent: "#ffffff",
        ink: "#af3029",
        soft: "#fcf0ef",
        border: "#efcbc8",
        ring: "rgba(175, 48, 41, 0.28)",
        selectionBg: "rgba(175, 48, 41, 0.16)",
        bgSelected: "rgba(175, 48, 41, 0.09)",
      },
      dark: {
        accent: "#dc6054",
        solid: "#dc6054",
        solidHover: "#e67267",
        active: "#c84e43",
        onAccent: "#111110",
        ink: "#e6786e",
        soft: "rgba(220, 96, 84, 0.16)",
        border: "rgba(220, 96, 84, 0.34)",
        ring: "rgba(220, 96, 84, 0.36)",
        selectionBg: "rgba(220, 96, 84, 0.24)",
        bgSelected: "rgba(220, 96, 84, 0.16)",
      },
    },
  },
] as const;

const LEGACY_ACCENT_ALIASES: Record<string, string> = {
  blue: "cobalt",
  mono: "obsidian",
  emerald: "forest",
  violet: "indigo",
  rose: "crimson",
  amber: "#d97706",
};

export interface ToneThemeConfig {
  /** Curated preset ID (`cobalt`, `obsidian`, `terracotta`, `forest`, `indigo`, `crimson`) or any `#RRGGBB` hex. */
  accent?: string;
  /** Neutral ground temperature (`pure` architectural gray, `subtle` 1.5% brand-hue breath, `warm` editorial paper). */
  tint?: ToneCanvasTintKnob;
  /** Concentric radius geometry (`sharp` 4-8px, `balanced` 6-12px, `soft` 10-18px). */
  radius?: ToneRadiusKnob;
  /** Floating surface material (`glass` pure CSS refined translucency, `solid` high-contrast opaque). */
  surface?: ToneSurfaceKnob | "liquid-glass";
  /** Relative UI base font size in px (`13` | `14` | `15` | `16`). */
  fontSize?: ToneFontSizeKnob;
  /** Ergonomic spacing density (`compact` | `default` | `spacious`). */
  density?: ToneDensityKnob;
  /** Spring & transition tempo (`fluid` | `crisp` | `instant`). */
  motion?: ToneMotionKnob;
}

export interface DerivedToneTheme {
  accentInput: string;
  accentHex: string;
  presetId: ToneAccentPresetId | null;
  isMono: boolean;
  oklch: OklchColor;
  tint: ToneCanvasTintKnob;
  radius: ToneRadiusKnob;
  surface: ToneSurfaceKnob;
  fontSize: ToneFontSizeKnob;
  density: ToneDensityKnob;
  motion: ToneMotionKnob;
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
  htmlAttributes: Record<string, string>;
  css: string;
  wcag: {
    lightSolid: WcagContrastAudit;
    lightInk: WcagContrastAudit;
    darkSolid: WcagContrastAudit;
    darkInk: WcagContrastAudit;
  };
}

/* ---------- sRGB <-> OKLab <-> OKLCH Exact Conversions ---------- */

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(0, c), 1 / 2.4) - 0.055;
}

export function hexToOklch(hex: string): OklchColor {
  const parsed = parseHexColor(hex) ?? { r: 29, g: 111, b: 255, a: 1 };
  const r = srgbToLinear(parsed.r / 255);
  const g = srgbToLinear(parsed.g / 255);
  const b = srgbToLinear(parsed.b / 255);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bv = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const C = Math.sqrt(a * a + bv * bv);
  let H = (Math.atan2(bv, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    l: Math.max(0, Math.min(1, L)),
    c: Math.max(0, C),
    h: C < 1e-4 ? 0 : H,
  };
}

function oklchToLinearRgbRaw(L: number, C: number, H: number): [number, number, number] {
  const rad = (H * Math.PI) / 180;
  const a = C * Math.cos(rad);
  const b = C * Math.sin(rad);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bv = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return [r, g, bv];
}

function inSrgbGamut(rgb: [number, number, number]): boolean {
  const eps = 1e-4;
  return (
    rgb[0] >= -eps &&
    rgb[0] <= 1 + eps &&
    rgb[1] >= -eps &&
    rgb[1] <= 1 + eps &&
    rgb[2] >= -eps &&
    rgb[2] <= 1 + eps
  );
}

/**
 * Converts an OKLCH color to the closest in-gamut sRGB `#rrggbb` hex by binary-searching
 * chroma at constant perceptual lightness and hue.
 */
export function oklchToHex(lInput: number, cInput: number, hInput: number): string {
  const L = Math.max(0, Math.min(1, lInput));
  const H = ((hInput % 360) + 360) % 360;
  let C = Math.max(0, cInput);

  let rgb = oklchToLinearRgbRaw(L, C, H);
  if (!inSrgbGamut(rgb)) {
    let lo = 0;
    let hi = C;
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      const test = oklchToLinearRgbRaw(L, mid, H);
      if (inSrgbGamut(test)) {
        lo = mid;
        rgb = test;
      } else {
        hi = mid;
      }
    }
    C = lo;
    rgb = oklchToLinearRgbRaw(L, C, H);
  }

  return rgbaToHex({
    r: Math.max(0, Math.min(255, Math.round(linearToSrgb(Math.max(0, Math.min(1, rgb[0]))) * 255))),
    g: Math.max(0, Math.min(255, Math.round(linearToSrgb(Math.max(0, Math.min(1, rgb[1]))) * 255))),
    b: Math.max(0, Math.min(255, Math.round(linearToSrgb(Math.max(0, Math.min(1, rgb[2]))) * 255))),
    a: 1,
  });
}

function hexWithAlpha(hex: string, alpha: number): string {
  const parsed = parseHexColor(hex) ?? { r: 29, g: 111, b: 255, a: 1 };
  return `rgba(${parsed.r}, ${parsed.g}, ${parsed.b}, ${Number(alpha.toFixed(3))})`;
}

/**
 * Adjusts OKLCH lightness step-by-step until the color achieves at least `minRatio` WCAG contrast
 * against `bgHex`.
 */
function ensureContrastL(
  base: OklchColor,
  bgHex: string,
  direction: "darker" | "lighter",
  minRatio = 4.6
): string {
  let L = base.l;
  let hex = oklchToHex(L, base.c, base.h);
  for (let i = 0; i < 36; i++) {
    if (computeWcagContrast(hex, bgHex).ratio >= minRatio) {
      return hex;
    }
    L = direction === "darker" ? Math.max(0.14, L - 0.02) : Math.min(0.95, L + 0.02);
    hex = oklchToHex(L, base.c, base.h);
  }
  return hex;
}

const RADIUS_SCALES: Record<
  ToneRadiusKnob,
  {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
    cornerShape: string;
    cornerSmoothing: string;
  }
> = {
  sharp: {
    xs: "2px",
    sm: "4px",
    md: "5px",
    lg: "6px",
    xl: "8px",
    "2xl": "10px",
    "3xl": "14px",
    cornerShape: "round",
    cornerSmoothing: "0",
  },
  balanced: {
    xs: "4px",
    sm: "6px",
    md: "8px",
    lg: "10px",
    xl: "12px",
    "2xl": "16px",
    "3xl": "24px",
    cornerShape: "superellipse(1.68)",
    cornerSmoothing: "0.6",
  },
  soft: {
    xs: "6px",
    sm: "9px",
    md: "12px",
    lg: "15px",
    xl: "18px",
    "2xl": "22px",
    "3xl": "30px",
    cornerShape: "superellipse(2)",
    cornerSmoothing: "0.8",
  },
};

const DENSITY_SCALES: Record<
  ToneDensityKnob,
  { rowPy: string; cardP: string; controlH: string; controlHSm: string; controlHLg: string }
> = {
  compact: {
    rowPy: "6px",
    cardP: "14px",
    controlH: "32px",
    controlHSm: "28px",
    controlHLg: "38px",
  },
  default: {
    rowPy: "10px",
    cardP: "20px",
    controlH: "36px",
    controlHSm: "32px",
    controlHLg: "42px",
  },
  spacious: {
    rowPy: "12px",
    cardP: "24px",
    controlH: "40px",
    controlHSm: "36px",
    controlHLg: "46px",
  },
};

const MOTION_SCALES: Record<
  ToneMotionKnob,
  {
    instant: string;
    micro: string;
    control: string;
    surface: string;
    sheet: string;
    spring: string;
  }
> = {
  fluid: {
    instant: "75ms",
    micro: "110ms",
    control: "160ms",
    surface: "220ms",
    sheet: "300ms",
    spring: "360ms",
  },
  crisp: {
    instant: "55ms",
    micro: "85ms",
    control: "125ms",
    surface: "175ms",
    sheet: "230ms",
    spring: "260ms",
  },
  instant: {
    instant: "0ms",
    micro: "35ms",
    control: "70ms",
    surface: "100ms",
    sheet: "140ms",
    spring: "160ms",
  },
};

export function resolveAccentInput(raw?: string): {
  presetId: ToneAccentPresetId | null;
  preset: ToneAccentPreset | null;
  hex: string;
  isMono: boolean;
} {
  const cleaned = (raw ?? "terracotta").trim().toLowerCase();
  const mapped = LEGACY_ACCENT_ALIASES[cleaned] ?? cleaned;
  const preset = TONE_ACCENT_PRESETS.find((p) => p.id === mapped);
  if (preset) {
    return { presetId: preset.id, preset, hex: preset.hex, isMono: Boolean(preset.isMono) };
  }
  const normalized = normalizeHexOrNull(mapped);
  if (normalized) {
    const ok = hexToOklch(normalized);
    return { presetId: null, preset: null, hex: normalized, isMono: ok.c < 0.025 };
  }
  const fallback = TONE_ACCENT_PRESETS[0];
  return { presetId: fallback.id, preset: fallback, hex: fallback.hex, isMono: false };
}

function formatCssVarBlock(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
}

export function deriveToneOklchTheme(config: ToneThemeConfig = {}): DerivedToneTheme {
  const resolvedAccent = resolveAccentInput(config.accent);
  const tint: ToneCanvasTintKnob =
    config.tint === "subtle" || config.tint === "warm" ? config.tint : "pure";
  const radius: ToneRadiusKnob =
    config.radius === "sharp" || config.radius === "soft" ? config.radius : "balanced";
  const surface: ToneSurfaceKnob = config.surface === "solid" ? "solid" : "glass";
  const fontSize: ToneFontSizeKnob =
    config.fontSize === "13" || config.fontSize === "14" || config.fontSize === "16"
      ? config.fontSize
      : "15";
  const density: ToneDensityKnob =
    config.density === "compact" || config.density === "spacious" ? config.density : "default";
  const motion: ToneMotionKnob =
    config.motion === "crisp" || config.motion === "instant" ? config.motion : "fluid";

  const baseOklch = hexToOklch(resolvedAccent.hex);
  const isMono = resolvedAccent.isMono;

  // Neutral ground derivation:
  // - `pure`: Authentic Radix Colors Sand 12-step neutral ground (#fdfdfc / #111110)
  // - `subtle`: 1.5% brand-hue breathed neutral ground
  // - `warm`: Warm editorial paper ground (#faf8f4 / #11100e)
  const neutralHue = tint === "warm" ? 72 : isMono ? 95 : baseOklch.h;
  const neutralChromaLight = tint === "pure" ? 0 : tint === "warm" ? 0.008 : 0.008;
  const neutralChromaDark = tint === "pure" ? 0 : tint === "warm" ? 0.007 : 0.009;

  const lightBg =
    tint === "pure"
      ? "#fdfdfc"
      : tint === "warm"
        ? "#faf8f4"
        : oklchToHex(0.992, neutralChromaLight, neutralHue);
  const lightStage =
    tint === "pure"
      ? "#f3f3f2"
      : tint === "warm"
        ? "#f2ede4"
        : oklchToHex(0.96, neutralChromaLight * 1.4, neutralHue);
  const lightSubtle =
    tint === "pure"
      ? "#f9f9f8"
      : tint === "warm"
        ? "#f6f2ea"
        : oklchToHex(0.976, neutralChromaLight * 1.15, neutralHue);
  const lightSurface = "#ffffff";

  const darkBg =
    tint === "pure"
      ? "#111110"
      : tint === "warm"
        ? "#11100e"
        : oklchToHex(0.165, neutralChromaDark, neutralHue);
  const darkStage =
    tint === "pure"
      ? "#222220"
      : tint === "warm"
        ? "#1d1a17"
        : oklchToHex(0.24, neutralChromaDark * 1.2, neutralHue);
  const darkSubtle =
    tint === "pure"
      ? "#181817"
      : tint === "warm"
        ? "#191714"
        : oklchToHex(0.205, neutralChromaDark * 1.15, neutralHue);
  const darkSurface =
    tint === "pure"
      ? "#151514"
      : tint === "warm"
        ? "#161411"
        : oklchToHex(0.19, neutralChromaDark * 1.1, neutralHue);

  // Light & Dark accent derivation:
  // 1) Curated presets use exact hand-calibrated Flexoki / Radix Sand scales (never naive L shifts).
  // 2) Arbitrary custom HEX inputs use chroma-restrained OKLCH derivation with WCAG 2.1 AA guarantees.
  let lightAccent: string;
  let lightSolid: string;
  let lightSolidHover: string;
  let lightActive: string;
  let lightOnAccent: string;
  let lightInk: string;
  let lightSoft: string;
  let lightBorder: string;
  let lightRing: string;
  let lightSelectionBg: string;
  let lightBgSelected: string;

  let darkAccent: string;
  let darkSolid: string;
  let darkSolidHover: string;
  let darkActive: string;
  let darkOnAccent: string;
  let darkInk: string;
  let darkSoft: string;
  let darkBorder: string;
  let darkRing: string;
  let darkSelectionBg: string;
  let darkBgSelected: string;

  if (resolvedAccent.preset) {
    const cal = resolvedAccent.preset.calibrated;
    lightAccent = cal.light.accent;
    lightSolid = cal.light.solid;
    lightSolidHover = cal.light.solidHover;
    lightActive = cal.light.active;
    lightOnAccent = cal.light.onAccent;
    lightInk = cal.light.ink;
    lightSoft = cal.light.soft;
    lightBorder = cal.light.border;
    lightRing = cal.light.ring;
    lightSelectionBg = cal.light.selectionBg;
    lightBgSelected = cal.light.bgSelected;

    darkAccent = cal.dark.accent;
    darkSolid = cal.dark.solid;
    darkSolidHover = cal.dark.solidHover;
    darkActive = cal.dark.active;
    darkOnAccent = cal.dark.onAccent;
    darkInk = cal.dark.ink;
    darkSoft = cal.dark.soft;
    darkBorder = cal.dark.border;
    darkRing = cal.dark.ring;
    darkSelectionBg = cal.dark.selectionBg;
    darkBgSelected = cal.dark.bgSelected;
  } else if (isMono) {
    lightAccent = "#1a1a17";
    lightSolid = "#1a1a17";
    lightSolidHover = "#2e2d2a";
    lightActive = "#111110";
    lightOnAccent = "#fdfdfc";
    lightInk = "#1a1a17";
    lightSoft = "#f3f3f2";
    lightBorder = "#d8d8d3";
    lightRing = "rgba(26, 26, 23, 0.22)";
    lightSelectionBg = "rgba(26, 26, 23, 0.14)";
    lightBgSelected = "rgba(26, 26, 23, 0.07)";

    darkAccent = "#eeeeec";
    darkSolid = "#eeeeec";
    darkSolidHover = "#ddddd8";
    darkActive = "#ccccc6";
    darkOnAccent = "#111110";
    darkInk = "#eeeeec";
    darkSoft = "rgba(238, 238, 236, 0.1)";
    darkBorder = "rgba(238, 238, 236, 0.22)";
    darkRing = "rgba(238, 238, 236, 0.28)";
    darkSelectionBg = "rgba(238, 238, 236, 0.2)";
    darkBgSelected = "rgba(238, 238, 236, 0.13)";
  } else {
    // Ink-restrained chroma ceiling so custom HEX inputs stay harmonious on Radix Sand
    const cClamped = Math.max(0.06, Math.min(0.18, baseOklch.c));
    const h = baseOklch.h;

    lightAccent = oklchToHex(Math.min(0.58, Math.max(0.42, baseOklch.l)), cClamped, h);
    lightSolid = ensureContrastL(
      { l: Math.min(0.54, Math.max(0.4, baseOklch.l - 0.03)), c: cClamped, h },
      "#ffffff",
      "darker",
      4.6
    );
    const lightSolidOk = hexToOklch(lightSolid);
    lightSolidHover = oklchToHex(Math.max(0.28, lightSolidOk.l - 0.06), lightSolidOk.c, h);
    lightActive = oklchToHex(Math.max(0.22, lightSolidOk.l - 0.11), lightSolidOk.c, h);
    lightOnAccent = pickReadableForeground(lightSolid, "#ffffff", "#111110");
    lightInk = ensureContrastL({ l: lightSolidOk.l, c: cClamped, h }, lightBg, "darker", 4.7);
    lightSoft = oklchToHex(0.964, Math.min(0.024, cClamped * 0.18), h);
    lightBorder = oklchToHex(0.875, Math.min(0.062, cClamped * 0.42), h);
    lightRing = hexWithAlpha(lightAccent, 0.28);
    lightSelectionBg = hexWithAlpha(lightAccent, 0.16);
    lightBgSelected = hexWithAlpha(lightAccent, 0.09);

    // Dark mode: tame neon chroma while lifting perceptual lightness for calm dark-canvas legibility
    const darkChroma = Math.min(0.145, cClamped * 0.84);
    darkAccent = ensureContrastL({ l: 0.68, c: darkChroma, h }, darkBg, "lighter", 5.0);
    const darkAccentOk = hexToOklch(darkAccent);
    darkSolid = darkAccent;
    darkSolidHover = oklchToHex(Math.min(0.84, darkAccentOk.l + 0.06), darkChroma * 0.92, h);
    darkActive = oklchToHex(Math.max(0.54, darkAccentOk.l - 0.05), darkChroma, h);
    darkOnAccent = pickReadableForeground(darkSolid, "#ffffff", "#111110");
    darkInk = ensureContrastL(
      { l: Math.min(0.82, darkAccentOk.l + 0.07), c: darkChroma * 0.85, h },
      darkBg,
      "lighter",
      6.0
    );
    darkSoft = hexWithAlpha(darkAccent, 0.15);
    darkBorder = hexWithAlpha(darkAccent, 0.34);
    darkRing = hexWithAlpha(darkAccent, 0.36);
    darkSelectionBg = hexWithAlpha(darkAccent, 0.24);
    darkBgSelected = hexWithAlpha(darkAccent, 0.16);
  }

  const r = RADIUS_SCALES[radius];
  const d = DENSITY_SCALES[density];
  const m = MOTION_SCALES[motion];

  const sharedScaleVars: Record<string, string> = {
    "--tone-ui-font-size": `${fontSize}px`,
    "--tone-radius-xs": r.xs,
    "--tone-radius-sm": r.sm,
    "--tone-radius-md": r.md,
    "--tone-radius-lg": r.lg,
    "--tone-radius-xl": r.xl,
    "--tone-radius-2xl": r["2xl"],
    "--tone-radius-3xl": r["3xl"],
    "--tone-corner-shape": r.cornerShape,
    "--tone-corner-smoothing": r.cornerSmoothing,
    "--tone-row-py": d.rowPy,
    "--tone-card-p": d.cardP,
    "--tone-control-h": d.controlH,
    "--tone-control-h-sm": d.controlHSm,
    "--tone-control-h-md": d.controlH,
    "--tone-control-h-lg": d.controlHLg,
    "--tone-dur-instant": m.instant,
    "--tone-dur-micro": m.micro,
    "--tone-dur-control": m.control,
    "--tone-dur-surface": m.surface,
    "--tone-dur-sheet": m.sheet,
    "--tone-dur-spring": m.spring,
  };

  const lightVars: Record<string, string> = {
    "--tone-bg": lightBg,
    "--tone-canvas-base": lightBg,
    "--tone-bg-stage": lightStage,
    "--tone-bg-recessed": lightStage,
    "--tone-bg-sidebar": lightBg,
    "--tone-bg-subtle": lightSubtle,
    "--tone-bg-surface": lightSurface,
    "--tone-bg-card": lightSurface,
    "--tone-bg-elevated": lightSurface,
    "--tone-accent": lightAccent,
    "--tone-accent-solid": lightSolid,
    "--tone-accent-solid-hover": lightSolidHover,
    "--tone-accent-active": lightActive,
    "--tone-ink-on-accent": lightOnAccent,
    "--tone-accent-hover": lightSolidHover,
    "--tone-accent-ink": lightInk,
    "--tone-accent-soft": lightSoft,
    "--tone-accent-border": lightBorder,
    "--tone-control-accent": lightAccent,
    "--tone-bg-selected": lightBgSelected,
    "--tone-ring": lightRing,
    "--tone-selection-bg": lightSelectionBg,
    "--tone-chart-4": lightAccent,
    ...sharedScaleVars,
  };

  const darkVars: Record<string, string> = {
    "--tone-bg": darkBg,
    "--tone-canvas-base": darkBg,
    "--tone-bg-stage": darkStage,
    "--tone-bg-recessed": darkStage,
    "--tone-bg-sidebar": darkBg,
    "--tone-bg-subtle": darkSubtle,
    "--tone-bg-surface": darkSurface,
    "--tone-bg-card": darkSurface,
    "--tone-bg-elevated": darkSubtle,
    "--tone-accent": darkAccent,
    "--tone-accent-solid": darkSolid,
    "--tone-accent-solid-hover": darkSolidHover,
    "--tone-accent-active": darkActive,
    "--tone-ink-on-accent": darkOnAccent,
    "--tone-accent-hover": darkSolidHover,
    "--tone-accent-ink": darkInk,
    "--tone-accent-soft": darkSoft,
    "--tone-accent-border": darkBorder,
    "--tone-control-accent": darkAccent,
    "--tone-bg-selected": darkBgSelected,
    "--tone-ring": darkRing,
    "--tone-selection-bg": darkSelectionBg,
    "--tone-chart-4": darkAccent,
  };

  const htmlAttributes: Record<string, string> = {};
  if (fontSize !== "14") htmlAttributes["data-tone-font-size"] = fontSize;
  if (density !== "default") htmlAttributes["data-tone-density"] = density;
  if (surface === "solid") htmlAttributes["data-tone-surface"] = "solid";
  if (motion !== "fluid") htmlAttributes["data-tone-motion"] = motion;
  if (tint !== "pure") htmlAttributes["data-tone-tint"] = tint;
  if (radius !== "balanced") htmlAttributes["data-tone-radius"] = radius;

  const attrList = Object.entries(htmlAttributes)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  const attrComment = attrList ? `/* Optional <html> attributes: <html ${attrList}> */\n\n` : "";

  const css = `${attrComment}/* Tone UI · OKLCH Theme Override (accent=${resolvedAccent.hex}, tint=${tint}, radius=${radius}, surface=${surface}) */
:root {
${formatCssVarBlock(lightVars)}
}

.dark, [data-theme="dark"], [data-tone-mode="dark"] {
${formatCssVarBlock(darkVars)}
}`;

  return {
    accentInput: config.accent ?? "terracotta",
    accentHex: resolvedAccent.hex,
    presetId: resolvedAccent.presetId,
    isMono,
    oklch: baseOklch,
    tint,
    radius,
    surface,
    fontSize,
    density,
    motion,
    lightVars,
    darkVars,
    htmlAttributes,
    css,
    wcag: {
      lightSolid: computeWcagContrast(lightOnAccent, lightSolid),
      lightInk: computeWcagContrast(lightInk, lightBg),
      darkSolid: computeWcagContrast(darkOnAccent, darkSolid),
      darkInk: computeWcagContrast(darkInk, darkBg),
    },
  };
}
