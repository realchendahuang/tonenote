import {
  computeApcaLc,
  computeWcagContrast,
  normalizeHexOrNull,
  parseHexColor,
  pickReadableForeground,
  rgbaToHex,
  type WcagContrastAudit,
} from "./color.ts";
import { TONE_CANVAS_PRESETS_GENERATED } from "./generated/theme-presets.generated.ts";

/* ==========================================================================
 * Tone UI · Zero-Dependency OKLCH Theme Engine
 *
 * Derives WCAG-verified light & dark semantic accent tokens over a fixed
 * Pure Architectural Neutral ground and locked Apple G² continuous
 * corner geometry (`sm 6px / md 10px / lg 16px / xl 22px / pill 9999px`).
 * ========================================================================== */

export type TonePaletteFamilyId =
  | "radix"
  | "apple"
  | "tailwind"
  | "open-color"
  | "geist"
  | "primer";

export type ToneCanvasId = "sand" | "neutral" | "slate" | "paper";

export type ToneFontPresetId = "misans" | "harmony" | "oppo" | "system";

export const TONE_SPECIMEN_LATIN_CSS_HREF = "/fonts/tone-fonts-specimen-latin.css";

export interface ToneFontPreset {
  id: ToneFontPresetId;
  labelZh: string;
  labelEn: string;
  tagZh: string;
  tagEn: string;
  vendorZh: string;
  vendorEn: string;
  sourceName: string;
  npmPackage: string | null;
  license: string;
  attribution: string | null;
  cssHref: string | null;
  /** Authentic self-rendering stack for the Font Picker (native CJK + native Latin glyphs, zero cross-contamination). */
  previewStack: string;
  zhSansStack: string;
  zhDisplayStack: string;
  enSansStack: string;
  enDisplayStack: string;
}

const TONE_LATIN_SANS_CORE = '"Tone Sans", "InterVariable", "Inter Variable", "Inter"';
const TONE_LATIN_DISPLAY_CORE =
  '"Tone Display", "Instrument Sans Variable", "Instrument Sans", "Tone Sans", "InterVariable", "Inter Variable", "Inter"';
const TONE_OS_CJK_FALLBACK =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", sans-serif';
const TONE_SYSTEM_NATIVE_PREVIEW_STACK =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Segoe UI", system-ui, sans-serif';

/**
 * Curated Flagship CJK + Modern Latin Font Presets (selectable live in Font Studio & via `?font=`).
 * Default: `misans` (Xiaomi HyperOS MiSans VF — crisp geometric modern proportions, free commercial use).
 */
export const TONE_FONT_PRESETS: readonly ToneFontPreset[] = [
  {
    id: "misans",
    labelZh: "小米 MiSans",
    labelEn: "MiSans VF",
    tagZh: "几何利落",
    tagEn: "Geometric",
    vendorZh: "小米 HyperOS",
    vendorEn: "Xiaomi HyperOS",
    sourceName: "MiSans VF",
    npmPackage: "@luzixu/mi-sans",
    license: "Free Commercial (MiSans License)",
    attribution: "Xiaomi Inc.",
    cssHref: "/fonts/tone-fonts-cjk-misans.css",
    previewStack: '"Tone CJK Sans", "Tone Specimen MiSans", "MiSans VF", "MiSans", sans-serif',
    zhSansStack: `"Tone CJK Punct Web", "Tone CJK Punct", "Tone CJK Sans", ${TONE_LATIN_SANS_CORE}, "MiSans VF", "MiSans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    zhDisplayStack: `"Tone CJK Punct Web", "Tone CJK Punct", "Tone CJK Sans", ${TONE_LATIN_DISPLAY_CORE}, "MiSans VF", "MiSans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enSansStack: `"Tone CJK Sans", ${TONE_LATIN_SANS_CORE}, "MiSans VF", "MiSans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enDisplayStack: `"Tone CJK Sans", ${TONE_LATIN_DISPLAY_CORE}, "MiSans VF", "MiSans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
  },
  {
    id: "harmony",
    labelZh: "华为鸿蒙",
    labelEn: "HarmonyOS",
    tagZh: "人文修长",
    tagEn: "Humanist",
    vendorZh: "华为 · 汉仪",
    vendorEn: "Huawei · Hanyi",
    sourceName: "HarmonyOS Sans",
    npmPackage: "@luzixu/harmonyos-sans",
    license: "Free Commercial (HarmonyOS Sans License)",
    attribution: "Huawei Device Co., Ltd.",
    cssHref: "/fonts/tone-fonts-cjk-harmony.css",
    previewStack:
      '"Tone CJK Harmony", "Tone Specimen Harmony", "HarmonyOS Sans", "HarmonyOS Sans SC", sans-serif',
    zhSansStack: `"Tone CJK Punct Harmony", "Tone CJK Punct", "Tone CJK Harmony", ${TONE_LATIN_SANS_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    zhDisplayStack: `"Tone CJK Punct Harmony", "Tone CJK Punct", "Tone CJK Harmony", ${TONE_LATIN_DISPLAY_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enSansStack: `"Tone CJK Harmony", ${TONE_LATIN_SANS_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enDisplayStack: `"Tone CJK Harmony", ${TONE_LATIN_DISPLAY_CORE}, "HarmonyOS Sans", "HarmonyOS Sans SC", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
  },
  {
    id: "oppo",
    labelZh: "OPPO Sans",
    labelEn: "OPPO Sans",
    tagZh: "清爽现代",
    tagEn: "Clean Modern",
    vendorZh: "OPPO · 汉仪",
    vendorEn: "OPPO · Hanyi",
    sourceName: "OPPO Sans 4.0",
    npmPackage: "@luzixu/oppo-sans",
    license: "Free Commercial (OPPO Sans License)",
    attribution: "Guangdong OPPO Mobile Telecommunications Corp., Ltd.",
    cssHref: "/fonts/tone-fonts-cjk-oppo.css",
    previewStack: '"Tone CJK OPPO", "Tone Specimen OPPO", "OPPO Sans 4.0", "OPPO Sans", sans-serif',
    zhSansStack: `"Tone CJK Punct OPPO", "Tone CJK Punct", "Tone CJK OPPO", ${TONE_LATIN_SANS_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    zhDisplayStack: `"Tone CJK Punct OPPO", "Tone CJK Punct", "Tone CJK OPPO", ${TONE_LATIN_DISPLAY_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enSansStack: `"Tone CJK OPPO", ${TONE_LATIN_SANS_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
    enDisplayStack: `"Tone CJK OPPO", ${TONE_LATIN_DISPLAY_CORE}, "OPPO Sans 4.0", "OPPO Sans", "Tone CJK Local", "Tone CJK Fallback", ${TONE_OS_CJK_FALLBACK}`,
  },
  {
    id: "system",
    labelZh: "系统原生",
    labelEn: "System Native",
    tagZh: "苹方 · 0 KB",
    tagEn: "PingFang · 0 KB",
    vendorZh: "系统自带",
    vendorEn: "OS Native",
    sourceName: "PingFang SC / OS Native",
    npmPackage: null,
    license: "OS Built-in",
    attribution: null,
    cssHref: null,
    previewStack: TONE_SYSTEM_NATIVE_PREVIEW_STACK,
    zhSansStack: `${TONE_LATIN_SANS_CORE}, ${TONE_OS_CJK_FALLBACK}`,
    zhDisplayStack: `${TONE_LATIN_DISPLAY_CORE}, ${TONE_OS_CJK_FALLBACK}`,
    enSansStack: `${TONE_LATIN_SANS_CORE}, ${TONE_OS_CJK_FALLBACK}`,
    enDisplayStack: `${TONE_LATIN_DISPLAY_CORE}, ${TONE_OS_CJK_FALLBACK}`,
  },
] as const;

export function resolveToneFontPreset(raw?: string | null): ToneFontPreset {
  const cleaned = (raw ?? "misans").trim().toLowerCase();
  return TONE_FONT_PRESETS.find((p) => p.id === cleaned) ?? TONE_FONT_PRESETS[0]!;
}

export interface ToneCanvasPolarity {
  bg: string;
  stage: string;
  subtle: string;
  surface: string;
  popover?: string;
  input?: string;
  recessed?: string;
  border: string;
  borderStrong: string;
  borderControl?: string;
  borderHover?: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  inkFaint: string;
  primary: string;
  primaryHover: string;
  onPrimary: string;
}

export interface ToneCanvasPreset {
  id: ToneCanvasId;
  labelZh: string;
  labelEn: string;
  swatchLight: string;
  swatchDark: string;
  light: ToneCanvasPolarity;
  dark: ToneCanvasPolarity;
}

/**
 * 90% Architectural Neutral Grounds + Harmonized 9% Ink Ladders (4 color temperatures):
 * Sand (warm stone, default) · Neutral (pure monochrome) · Slate (cool tech) · Paper (warm editorial)
 *
 * Single Source of Truth: generated from `packages/tokens/src/schema/palettes.ts` by `scripts/build-tokens.ts`.
 */
export const TONE_CANVAS_PRESETS: readonly ToneCanvasPreset[] = TONE_CANVAS_PRESETS_GENERATED;

export type ToneAccentPresetId = string;

export interface TonePaletteFamily {
  id: TonePaletteFamilyId;
  nameZh: string;
  nameEn: string;
  repo: string;
  taglineZh: string;
  taglineEn: string;
  presets: readonly ToneAccentPreset[];
}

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
  /** Authoritative open-source palette provenance (Radix / Tailwind / Geist / Primer / Open Color). */
  source: string;
  family?: TonePaletteFamilyId;
  hex: string;
  isMono?: boolean;
  calibrated: {
    light: CalibratedAccentTokens;
    dark: CalibratedAccentTokens;
  };
}

/**
 * Curated accent presets grounded in Radix Colors v3 paired natively with
 * Tone UI Pure Architectural Neutral grounds (plus optional sand/slate/paper canvases):
 * - Step 9 (solid / accent): vibrant, clean surface fill for controls & indicators (WCAG UI >= 3:1)
 * - Step 10 (solidHover): crisp hover elevation
 * - Step 11 (ink): high-contrast readable text & links (WCAG 2.1 AA >= 4.5:1)
 */
export const TONE_ACCENT_PRESETS: readonly ToneAccentPreset[] = [
  {
    id: "obsidian",
    labelZh: "纯墨",
    labelEn: "Graphite",
    noteZh: "Pure Ink",
    noteEn: "Pure Ink",
    source: "Pure Architectural Ink Monochrome (AAA >= 18:1)",
    hex: "#09090b",
    isMono: true,
    calibrated: {
      light: {
        accent: "#09090b",
        solid: "#09090b",
        solidHover: "#27272a",
        active: "#000000",
        onAccent: "#ffffff",
        ink: "#09090b",
        soft: "#f4f4f5",
        border: "#d4d4d8",
        ring: "rgba(9, 9, 11, 0.2)",
        selectionBg: "rgba(9, 9, 11, 0.12)",
        bgSelected: "rgba(9, 9, 11, 0.06)",
      },
      dark: {
        accent: "#fafafa",
        solid: "#fafafa",
        solidHover: "#e4e4e7",
        active: "#d4d4d8",
        onAccent: "#0a0a0b",
        ink: "#fafafa",
        soft: "rgba(250, 250, 250, 0.1)",
        border: "rgba(250, 250, 250, 0.2)",
        ring: "rgba(250, 250, 250, 0.28)",
        selectionBg: "rgba(250, 250, 250, 0.2)",
        bgSelected: "rgba(250, 250, 250, 0.12)",
      },
    },
  },
  {
    id: "terracotta",
    labelZh: "赤陶",
    labelEn: "Tomato",
    noteZh: "Radix Tomato AA",
    noteEn: "Radix Tomato AA",
    source: "Radix Tomato AA-Calibrated (WCAG >= 4.5:1)",
    hex: "#cc3a1d",
    calibrated: {
      light: {
        accent: "#cc3a1d",
        solid: "#cc3a1d",
        solidHover: "#b73116",
        active: "#a32911",
        onAccent: "#ffffff",
        ink: "#b92c11",
        soft: "#feebe7",
        border: "#f9c6bc",
        ring: "rgba(204, 58, 29, 0.3)",
        selectionBg: "rgba(204, 58, 29, 0.16)",
        bgSelected: "rgba(204, 58, 29, 0.09)",
      },
      dark: {
        accent: "#c43519",
        solid: "#c43519",
        solidHover: "#d33e20",
        active: "#a32911",
        onAccent: "#ffffff",
        ink: "#ff977d",
        soft: "rgba(204, 58, 29, 0.18)",
        border: "rgba(229, 77, 46, 0.36)",
        ring: "rgba(255, 151, 125, 0.38)",
        selectionBg: "rgba(229, 77, 46, 0.24)",
        bgSelected: "rgba(229, 77, 46, 0.16)",
      },
    },
  },
  {
    id: "cobalt",
    labelZh: "蔚蓝",
    labelEn: "Blue",
    noteZh: "Radix Blue AA",
    noteEn: "Radix Blue AA",
    source: "Radix Blue AA-Calibrated (WCAG >= 4.5:1)",
    hex: "#006fca",
    calibrated: {
      light: {
        accent: "#006fca",
        solid: "#006fca",
        solidHover: "#005eb0",
        active: "#004e94",
        onAccent: "#ffffff",
        ink: "#1d5796",
        soft: "#f2f6fb",
        border: "#d7e4f2",
        ring: "rgba(0, 111, 202, 0.28)",
        selectionBg: "rgba(0, 111, 202, 0.16)",
        bgSelected: "rgba(0, 111, 202, 0.09)",
      },
      dark: {
        accent: "#0068c0",
        solid: "#0068c0",
        solidHover: "#0b75d1",
        active: "#0058a6",
        onAccent: "#ffffff",
        ink: "#70b8ff",
        soft: "rgba(0, 112, 204, 0.16)",
        border: "rgba(0, 144, 255, 0.36)",
        ring: "rgba(112, 184, 255, 0.38)",
        selectionBg: "rgba(0, 144, 255, 0.24)",
        bgSelected: "rgba(0, 144, 255, 0.16)",
      },
    },
  },
  {
    id: "forest",
    labelZh: "青松",
    labelEn: "Jade",
    noteZh: "Radix Jade AA",
    noteEn: "Radix Jade AA",
    source: "Radix Jade AA-Calibrated (WCAG >= 4.5:1)",
    hex: "#1a7e64",
    calibrated: {
      light: {
        accent: "#1a7e64",
        solid: "#1a7e64",
        solidHover: "#146b54",
        active: "#0f5945",
        onAccent: "#ffffff",
        ink: "#156f57",
        soft: "#eef8f3",
        border: "#cde8db",
        ring: "rgba(26, 126, 100, 0.28)",
        selectionBg: "rgba(26, 126, 100, 0.16)",
        bgSelected: "rgba(26, 126, 100, 0.09)",
      },
      dark: {
        accent: "#17785e",
        solid: "#17785e",
        solidHover: "#1e856a",
        active: "#12644e",
        onAccent: "#ffffff",
        ink: "#1fd8a4",
        soft: "rgba(27, 127, 101, 0.16)",
        border: "rgba(41, 163, 131, 0.36)",
        ring: "rgba(31, 216, 164, 0.38)",
        selectionBg: "rgba(41, 163, 131, 0.24)",
        bgSelected: "rgba(41, 163, 131, 0.16)",
      },
    },
  },
  {
    id: "indigo",
    labelZh: "鸢尾",
    labelEn: "Iris",
    noteZh: "Radix Iris",
    noteEn: "Radix Iris",
    source: "Radix Iris 9 / 11",
    hex: "#5b5bd6",
    calibrated: {
      light: {
        accent: "#5b5bd6",
        solid: "#5b5bd6",
        solidHover: "#5151cd",
        active: "#4747b8",
        onAccent: "#ffffff",
        ink: "#5753c6",
        soft: "#f0f1fe",
        border: "#cbd1fb",
        ring: "rgba(91, 91, 214, 0.28)",
        selectionBg: "rgba(91, 91, 214, 0.16)",
        bgSelected: "rgba(91, 91, 214, 0.09)",
      },
      dark: {
        accent: "#5b5bd6",
        solid: "#5b5bd6",
        solidHover: "#6e6ade",
        active: "#5151cd",
        onAccent: "#ffffff",
        ink: "#b1a9ff",
        soft: "rgba(91, 91, 214, 0.16)",
        border: "rgba(91, 91, 214, 0.36)",
        ring: "rgba(91, 91, 214, 0.38)",
        selectionBg: "rgba(91, 91, 214, 0.24)",
        bgSelected: "rgba(91, 91, 214, 0.16)",
      },
    },
  },
  {
    id: "crimson",
    labelZh: "朱砂",
    labelEn: "Red",
    noteZh: "Radix Red AA",
    noteEn: "Radix Red AA",
    source: "Radix Red AA-Calibrated (WCAG >= 4.5:1)",
    hex: "#ce2d32",
    calibrated: {
      light: {
        accent: "#ce2d32",
        solid: "#ce2d32",
        solidHover: "#b82328",
        active: "#a11c21",
        onAccent: "#ffffff",
        ink: "#bf2328",
        soft: "#fdf1f2",
        border: "#f4d1d2",
        ring: "rgba(206, 45, 50, 0.28)",
        selectionBg: "rgba(206, 45, 50, 0.16)",
        bgSelected: "rgba(206, 45, 50, 0.09)",
      },
      dark: {
        accent: "#c6292e",
        solid: "#c6292e",
        solidHover: "#d6353a",
        active: "#a82024",
        onAccent: "#ffffff",
        ink: "#ff9592",
        soft: "rgba(207, 46, 51, 0.16)",
        border: "rgba(229, 72, 77, 0.36)",
        ring: "rgba(255, 149, 146, 0.38)",
        selectionBg: "rgba(229, 72, 77, 0.24)",
        bgSelected: "rgba(229, 72, 77, 0.16)",
      },
    },
  },
] as const;

interface CompactPresetSeed {
  id: ToneAccentPresetId;
  family: TonePaletteFamilyId;
  zh: string;
  en: string;
  source: string;
  /** Official light solid (e.g. Step 9 / 600 / 6) */
  ls: string;
  /** Official light hover (optional — auto-derived via OKLCH if omitted) */
  lh?: string;
  /** Official light ink (e.g. Step 11 / 700 / 8 — auto-guarded to >= 4.5:1 on #fdfdfc) */
  li: string;
  /** Official dark solid (optional — defaults to ls for Radix Step 9) */
  ds?: string;
  /** Official dark ink (e.g. Dark Step 11 / 400 — auto-guarded to >= 4.5:1 on dark ground) */
  di: string;
  isMono?: boolean;
}

/** Light canvas reference for accent-ink guardrails — single-sourced from the default Pure Neutral preset. */
const TONE_LIGHT_CANVAS_REF = TONE_CANVAS_PRESETS_GENERATED[0]?.light.bg ?? "#ffffff";

function createOpenSourcePreset(s: CompactPresetSeed): ToneAccentPreset {
  const lightSolid = s.ls;
  const darkSolid = s.ds ?? s.ls;

  const lOk = hexToOklch(lightSolid);
  const dOk = hexToOklch(darkSolid);

  const lightHover =
    s.lh ?? (s.isMono ? "#27272a" : oklchToHex(Math.max(0.26, lOk.l - 0.045), lOk.c, lOk.h));
  const lightActive = s.isMono ? "#000000" : oklchToHex(Math.max(0.22, lOk.l - 0.09), lOk.c, lOk.h);
  const lightOnAccent = pickReadableForeground(lightSolid, "#ffffff", "#0a0a0b");
  const lightInk = s.isMono
    ? s.li
    : computeWcagContrast(s.li, TONE_LIGHT_CANVAS_REF).passesAA
      ? s.li
      : ensureContrastL(hexToOklch(s.li), TONE_LIGHT_CANVAS_REF, "darker", 4.65);
  const lightSoft = s.isMono ? "#f4f4f5" : oklchToHex(0.966, Math.min(0.024, lOk.c * 0.16), lOk.h);
  const lightBorder = s.isMono
    ? "#d4d4d8"
    : oklchToHex(0.878, Math.min(0.068, lOk.c * 0.42), lOk.h);

  const darkHover = s.isMono
    ? "#e4e4e7"
    : oklchToHex(Math.min(0.86, dOk.l + 0.055), dOk.c * 0.94, dOk.h);
  const darkActive = s.isMono ? "#d4d4d8" : oklchToHex(Math.max(0.42, dOk.l - 0.05), dOk.c, dOk.h);
  const darkOnAccent = pickReadableForeground(darkSolid, "#ffffff", "#0a0a0b");
  const darkInk = s.isMono
    ? s.di
    : computeWcagContrast(s.di, "#0a0a0b").passesAA
      ? s.di
      : ensureContrastL(hexToOklch(s.di), "#0a0a0b", "lighter", 6.0);

  return {
    id: s.id,
    family: s.family,
    labelZh: s.zh,
    labelEn: s.en,
    noteZh: s.source,
    noteEn: s.source,
    source: s.source,
    hex: lightSolid,
    isMono: s.isMono,
    calibrated: {
      light: {
        accent: lightSolid,
        solid: lightSolid,
        solidHover: lightHover,
        active: lightActive,
        onAccent: lightOnAccent,
        ink: lightInk,
        soft: lightSoft,
        border: lightBorder,
        ring: hexWithAlpha(lightSolid, 0.28),
        selectionBg: hexWithAlpha(lightSolid, 0.16),
        bgSelected: hexWithAlpha(lightSolid, 0.09),
      },
      dark: {
        accent: darkSolid,
        solid: darkSolid,
        solidHover: darkHover,
        active: darkActive,
        onAccent: darkOnAccent,
        ink: darkInk,
        soft: hexWithAlpha(darkSolid, 0.16),
        border: hexWithAlpha(darkSolid, 0.36),
        ring: hexWithAlpha(darkSolid, 0.38),
        selectionBg: hexWithAlpha(darkSolid, 0.24),
        bgSelected: hexWithAlpha(darkSolid, 0.16),
      },
    },
  };
}

/** Additional Radix Colors v3 scales complementing the 6 core presets (total 21 Radix scales). */
const RADIX_EXTRA_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "radix-ruby",
    family: "radix",
    zh: "红宝石",
    en: "Ruby",
    source: "Radix Ruby 9 / 11",
    ls: "#e54666",
    lh: "#dc3b5d",
    li: "#ca244d",
    di: "#ff949d",
  }),
  createOpenSourcePreset({
    id: "radix-crimson",
    family: "radix",
    zh: "绯红",
    en: "Crimson",
    source: "Radix Crimson 9 / 11",
    ls: "#e93d82",
    lh: "#df3478",
    li: "#cb1d63",
    di: "#ff92ad",
  }),
  createOpenSourcePreset({
    id: "radix-pink",
    family: "radix",
    zh: "蔷薇",
    en: "Pink",
    source: "Radix Pink 9 / 11",
    ls: "#d6409f",
    lh: "#cf3897",
    li: "#c2298a",
    di: "#ff8dcc",
  }),
  createOpenSourcePreset({
    id: "radix-plum",
    family: "radix",
    zh: "梅紫",
    en: "Plum",
    source: "Radix Plum 9 / 11",
    ls: "#ab4aba",
    lh: "#a144af",
    li: "#953ea3",
    di: "#f4a9f4",
  }),
  createOpenSourcePreset({
    id: "radix-purple",
    family: "radix",
    zh: "紫藤",
    en: "Purple",
    source: "Radix Purple 9 / 11",
    ls: "#8e4ec6",
    lh: "#8347b9",
    li: "#8145b5",
    di: "#d19dff",
  }),
  createOpenSourcePreset({
    id: "radix-violet",
    family: "radix",
    zh: "紫罗兰",
    en: "Violet",
    source: "Radix Violet 9 / 11",
    ls: "#6e56cf",
    lh: "#654dc4",
    li: "#6550b9",
    di: "#baa7ff",
  }),
  createOpenSourcePreset({
    id: "radix-indigo",
    family: "radix",
    zh: "靛蓝",
    en: "Indigo",
    source: "Radix Indigo 9 / 11",
    ls: "#3e63dd",
    lh: "#3358d4",
    li: "#3a5bc7",
    di: "#9eb1ff",
  }),
  createOpenSourcePreset({
    id: "radix-cyan",
    family: "radix",
    zh: "海青",
    en: "Cyan",
    source: "Radix Cyan 9 / 11",
    ls: "#00a2c7",
    lh: "#0797b9",
    li: "#107d98",
    di: "#4ccce6",
  }),
  createOpenSourcePreset({
    id: "radix-teal",
    family: "radix",
    zh: "青碧",
    en: "Teal",
    source: "Radix Teal 9 / 11",
    ls: "#12a594",
    lh: "#0d9b8a",
    li: "#008573",
    di: "#0bd8b6",
  }),
  createOpenSourcePreset({
    id: "radix-green",
    family: "radix",
    zh: "森绿",
    en: "Green",
    source: "Radix Green 9 / 11",
    ls: "#30a46c",
    lh: "#2b9a66",
    li: "#218358",
    di: "#3dd68c",
  }),
  createOpenSourcePreset({
    id: "radix-grass",
    family: "radix",
    zh: "草绿",
    en: "Grass",
    source: "Radix Grass 9 / 11",
    ls: "#46a758",
    lh: "#3e9b4f",
    li: "#2a7e3b",
    di: "#71d083",
  }),
  createOpenSourcePreset({
    id: "radix-orange",
    family: "radix",
    zh: "暖橙",
    en: "Orange",
    source: "Radix Orange 9 / 11",
    ls: "#f76b15",
    lh: "#ef5f00",
    li: "#cc4e00",
    di: "#ffa057",
  }),
  createOpenSourcePreset({
    id: "radix-amber",
    family: "radix",
    zh: "琥珀",
    en: "Amber",
    source: "Radix Amber 9 / 11",
    ls: "#ffc53d",
    lh: "#ffba18",
    li: "#ab6400",
    di: "#ffca16",
  }),
  createOpenSourcePreset({
    id: "radix-brown",
    family: "radix",
    zh: "焦糖",
    en: "Brown",
    source: "Radix Brown 9 / 11",
    ls: "#ad7f58",
    lh: "#a07553",
    li: "#825c3e",
    di: "#dbb594",
  }),
  createOpenSourcePreset({
    id: "radix-bronze",
    family: "radix",
    zh: "古铜",
    en: "Bronze",
    source: "Radix Bronze 9 / 11",
    ls: "#a18072",
    lh: "#957468",
    li: "#7d5e54",
    di: "#d4b3a5",
  }),
];

/** Radix Colors v3 in smooth spectral order (Mono → Red → Pink → Purple → Blue → Cyan/Green → Yellow/Orange → Earth). */
const RADIX_BY_ID = new Map<string, ToneAccentPreset>(
  [...TONE_ACCENT_PRESETS, ...RADIX_EXTRA_PRESETS].map((p) => [p.id, p])
);

const RADIX_SPECTRAL_ORDER = [
  "obsidian",
  "crimson",
  "radix-ruby",
  "radix-crimson",
  "radix-pink",
  "radix-plum",
  "radix-purple",
  "radix-violet",
  "indigo",
  "radix-indigo",
  "cobalt",
  "radix-cyan",
  "radix-teal",
  "forest",
  "radix-green",
  "radix-grass",
  "radix-amber",
  "radix-orange",
  "terracotta",
  "radix-brown",
  "radix-bronze",
] as const;

const RADIX_FULL_PRESETS: readonly ToneAccentPreset[] = RADIX_SPECTRAL_ORDER.map((id) =>
  RADIX_BY_ID.get(id)
).filter((p): p is ToneAccentPreset => Boolean(p));

/** Apple HIG 12 system colors calibrated for native glass & G² continuous corners. */
const APPLE_HIG_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "apple-graphite",
    family: "apple",
    zh: "石墨",
    en: "Graphite",
    source: "Apple HIG Graphite",
    ls: "#1d1d1f",
    lh: "#333336",
    li: "#1d1d1f",
    ds: "#f5f5f7",
    di: "#f5f5f7",
    isMono: true,
  }),
  createOpenSourcePreset({
    id: "apple-red",
    family: "apple",
    zh: "苹果红",
    en: "Red",
    source: "Apple HIG System Red",
    ls: "#ff3b30",
    lh: "#e02f25",
    li: "#d70015",
    ds: "#ff453a",
    di: "#ff6961",
  }),
  createOpenSourcePreset({
    id: "apple-pink",
    family: "apple",
    zh: "粉红",
    en: "Pink",
    source: "Apple HIG System Pink",
    ls: "#ff2d55",
    lh: "#e02046",
    li: "#d30f45",
    ds: "#ff375f",
    di: "#ff6482",
  }),
  createOpenSourcePreset({
    id: "apple-purple",
    family: "apple",
    zh: "系统紫",
    en: "Purple",
    source: "Apple HIG System Purple",
    ls: "#af52de",
    lh: "#9b3ec9",
    li: "#8944ab",
    ds: "#bf5af2",
    di: "#da8fff",
  }),
  createOpenSourcePreset({
    id: "apple-indigo",
    family: "apple",
    zh: "系统靛",
    en: "Indigo",
    source: "Apple HIG System Indigo",
    ls: "#5856d6",
    lh: "#4846c4",
    li: "#3634a3",
    ds: "#5e5ce6",
    di: "#7d7aff",
  }),
  createOpenSourcePreset({
    id: "apple-blue",
    family: "apple",
    zh: "系统蓝",
    en: "Blue",
    source: "Apple HIG System Blue",
    ls: "#007aff",
    lh: "#0066d6",
    li: "#0040dd",
    ds: "#0a84ff",
    di: "#409cff",
  }),
  createOpenSourcePreset({
    id: "apple-cyan",
    family: "apple",
    zh: "晴蓝",
    en: "Cyan",
    source: "Apple HIG System Cyan",
    ls: "#32ade6",
    lh: "#2099d1",
    li: "#0071a4",
    ds: "#64d2ff",
    di: "#70d7ff",
  }),
  createOpenSourcePreset({
    id: "apple-teal",
    family: "apple",
    zh: "海蓝",
    en: "Teal",
    source: "Apple HIG System Teal",
    ls: "#30b0c7",
    lh: "#219ab0",
    li: "#008299",
    ds: "#40c8e0",
    di: "#5de6ff",
  }),
  createOpenSourcePreset({
    id: "apple-mint",
    family: "apple",
    zh: "薄荷",
    en: "Mint",
    source: "Apple HIG System Mint",
    ls: "#00c7be",
    lh: "#00b0a8",
    li: "#0c817b",
    ds: "#63e6e2",
    di: "#66d4cf",
  }),
  createOpenSourcePreset({
    id: "apple-green",
    family: "apple",
    zh: "系统绿",
    en: "Green",
    source: "Apple HIG System Green",
    ls: "#34c759",
    lh: "#28b04a",
    li: "#248a3d",
    ds: "#30d158",
    di: "#32d74b",
  }),
  createOpenSourcePreset({
    id: "apple-yellow",
    family: "apple",
    zh: "系统黄",
    en: "Yellow",
    source: "Apple HIG System Yellow",
    ls: "#ffcc00",
    lh: "#e6b800",
    li: "#b25000",
    ds: "#ffd60a",
    di: "#ffd426",
  }),
  createOpenSourcePreset({
    id: "apple-orange",
    family: "apple",
    zh: "系统橙",
    en: "Orange",
    source: "Apple HIG System Orange",
    ls: "#ff9500",
    lh: "#e58400",
    li: "#c93400",
    ds: "#ff9f0a",
    di: "#ffb340",
  }),
];

/** Complete 17 chromatic Tailwind CSS v4 OKLCH palettes (600 solid / 700 ink; dark 500 / 400). */
const TAILWIND_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "tw-red",
    family: "tailwind",
    zh: "正红",
    en: "Red",
    source: "Tailwind v4 red-600 / 700",
    ls: "#dc2626",
    lh: "#b91c1c",
    li: "#b91c1c",
    ds: "#ef4444",
    di: "#f87171",
  }),
  createOpenSourcePreset({
    id: "tw-orange",
    family: "tailwind",
    zh: "炽橙",
    en: "Orange",
    source: "Tailwind v4 orange-600 / 700",
    ls: "#ea580c",
    lh: "#c2410c",
    li: "#c2410c",
    ds: "#f97316",
    di: "#fb923c",
  }),
  createOpenSourcePreset({
    id: "tw-amber",
    family: "tailwind",
    zh: "琥珀",
    en: "Amber",
    source: "Tailwind v4 amber-600 / 700",
    ls: "#d97706",
    lh: "#b45309",
    li: "#b45309",
    ds: "#f59e0b",
    di: "#fbbf24",
  }),
  createOpenSourcePreset({
    id: "tw-yellow",
    family: "tailwind",
    zh: "明黄",
    en: "Yellow",
    source: "Tailwind v4 yellow-500 / 700",
    ls: "#eab308",
    lh: "#ca8a04",
    li: "#a16207",
    ds: "#facc15",
    di: "#fde047",
  }),
  createOpenSourcePreset({
    id: "tw-lime",
    family: "tailwind",
    zh: "青柠",
    en: "Lime",
    source: "Tailwind v4 lime-600 / 700",
    ls: "#65a30d",
    lh: "#4d7c0f",
    li: "#4d7c0f",
    ds: "#84cc16",
    di: "#a3e635",
  }),
  createOpenSourcePreset({
    id: "tw-green",
    family: "tailwind",
    zh: "翠绿",
    en: "Green",
    source: "Tailwind v4 green-600 / 700",
    ls: "#16a34a",
    lh: "#15803d",
    li: "#15803d",
    ds: "#22c55e",
    di: "#4ade80",
  }),
  createOpenSourcePreset({
    id: "tw-emerald",
    family: "tailwind",
    zh: "祖母绿",
    en: "Emerald",
    source: "Tailwind v4 emerald-600 / 700",
    ls: "#059669",
    lh: "#047857",
    li: "#047857",
    ds: "#10b981",
    di: "#34d399",
  }),
  createOpenSourcePreset({
    id: "tw-teal",
    family: "tailwind",
    zh: "水鸭青",
    en: "Teal",
    source: "Tailwind v4 teal-600 / 700",
    ls: "#0d9488",
    lh: "#0f766e",
    li: "#0f766e",
    ds: "#14b8a6",
    di: "#2dd4bf",
  }),
  createOpenSourcePreset({
    id: "tw-cyan",
    family: "tailwind",
    zh: "青空",
    en: "Cyan",
    source: "Tailwind v4 cyan-600 / 700",
    ls: "#0891b2",
    lh: "#0e7490",
    li: "#0e7490",
    ds: "#06b6d4",
    di: "#22d3ee",
  }),
  createOpenSourcePreset({
    id: "tw-sky",
    family: "tailwind",
    zh: "天蓝",
    en: "Sky",
    source: "Tailwind v4 sky-600 / 700",
    ls: "#0284c7",
    lh: "#0369a1",
    li: "#0369a1",
    ds: "#0ea5e9",
    di: "#38bdf8",
  }),
  createOpenSourcePreset({
    id: "tw-blue",
    family: "tailwind",
    zh: "钴蓝",
    en: "Blue",
    source: "Tailwind v4 blue-600 / 700",
    ls: "#2563eb",
    lh: "#1d4ed8",
    li: "#1d4ed8",
    ds: "#3b82f6",
    di: "#60a5fa",
  }),
  createOpenSourcePreset({
    id: "tw-indigo",
    family: "tailwind",
    zh: "靛蓝",
    en: "Indigo",
    source: "Tailwind v4 indigo-600 / 700",
    ls: "#4f46e5",
    lh: "#4338ca",
    li: "#4338ca",
    ds: "#6366f1",
    di: "#818cf8",
  }),
  createOpenSourcePreset({
    id: "tw-violet",
    family: "tailwind",
    zh: "紫罗兰",
    en: "Violet",
    source: "Tailwind v4 violet-600 / 700",
    ls: "#7c3aed",
    lh: "#6d28d9",
    li: "#6d28d9",
    ds: "#8b5cf6",
    di: "#a78bfa",
  }),
  createOpenSourcePreset({
    id: "tw-purple",
    family: "tailwind",
    zh: "绛紫",
    en: "Purple",
    source: "Tailwind v4 purple-600 / 700",
    ls: "#9333ea",
    lh: "#7e22ce",
    li: "#7e22ce",
    ds: "#a855f7",
    di: "#c084fc",
  }),
  createOpenSourcePreset({
    id: "tw-fuchsia",
    family: "tailwind",
    zh: "品红",
    en: "Fuchsia",
    source: "Tailwind v4 fuchsia-600 / 700",
    ls: "#c026d3",
    lh: "#a21caf",
    li: "#a21caf",
    ds: "#d946ef",
    di: "#e879f9",
  }),
  createOpenSourcePreset({
    id: "tw-pink",
    family: "tailwind",
    zh: "桃粉",
    en: "Pink",
    source: "Tailwind v4 pink-600 / 700",
    ls: "#db2777",
    lh: "#be185d",
    li: "#be185d",
    ds: "#ec4899",
    di: "#f472b6",
  }),
  createOpenSourcePreset({
    id: "tw-rose",
    family: "tailwind",
    zh: "玫瑰",
    en: "Rose",
    source: "Tailwind v4 rose-600 / 700",
    ls: "#e11d48",
    lh: "#be123c",
    li: "#be123c",
    ds: "#f43f5e",
    di: "#fb7185",
  }),
];

/** Complete 13 Open Color (yeun/open-color) palettes. */
const OPEN_COLOR_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "oc-dark",
    family: "open-color",
    zh: "炭黑",
    en: "Dark",
    source: "Open Color dark-8",
    ls: "#212529",
    lh: "#343a40",
    li: "#212529",
    ds: "#f1f3f5",
    di: "#f1f3f5",
    isMono: true,
  }),
  createOpenSourcePreset({
    id: "oc-red",
    family: "open-color",
    zh: "丹红",
    en: "Red",
    source: "Open Color red-6 / 8",
    ls: "#fa5252",
    lh: "#f03e3e",
    li: "#e03131",
    ds: "#ff6b6b",
    di: "#ffa8a8",
  }),
  createOpenSourcePreset({
    id: "oc-pink",
    family: "open-color",
    zh: "樱花粉",
    en: "Pink",
    source: "Open Color pink-6 / 8",
    ls: "#e64980",
    lh: "#d6336c",
    li: "#c2255c",
    ds: "#f06595",
    di: "#faa2c1",
  }),
  createOpenSourcePreset({
    id: "oc-grape",
    family: "open-color",
    zh: "葡萄紫",
    en: "Grape",
    source: "Open Color grape-6 / 8",
    ls: "#be4bdb",
    lh: "#ae3ec9",
    li: "#9c36b5",
    ds: "#cc5de8",
    di: "#e599f7",
  }),
  createOpenSourcePreset({
    id: "oc-violet",
    family: "open-color",
    zh: "堇紫",
    en: "Violet",
    source: "Open Color violet-6 / 8",
    ls: "#7950f2",
    lh: "#7048e8",
    li: "#6741d9",
    ds: "#845ef7",
    di: "#b197fc",
  }),
  createOpenSourcePreset({
    id: "oc-indigo",
    family: "open-color",
    zh: "矢车菊",
    en: "Indigo",
    source: "Open Color indigo-6 / 8",
    ls: "#4c6ef5",
    lh: "#4263eb",
    li: "#3b5bdb",
    ds: "#5c7cfa",
    di: "#91a7ff",
  }),
  createOpenSourcePreset({
    id: "oc-blue",
    family: "open-color",
    zh: "晴空蓝",
    en: "Blue",
    source: "Open Color blue-6 / 8",
    ls: "#228be6",
    lh: "#1c7ed6",
    li: "#1971c2",
    ds: "#339af0",
    di: "#74c0fc",
  }),
  createOpenSourcePreset({
    id: "oc-cyan",
    family: "open-color",
    zh: "湖蓝",
    en: "Cyan",
    source: "Open Color cyan-6 / 9",
    ls: "#15aabf",
    lh: "#1098ad",
    li: "#0b7285",
    ds: "#22b8cf",
    di: "#66d9e8",
  }),
  createOpenSourcePreset({
    id: "oc-teal",
    family: "open-color",
    zh: "薄荷青",
    en: "Teal",
    source: "Open Color teal-6 / 9",
    ls: "#12b886",
    lh: "#0ca678",
    li: "#087f5b",
    ds: "#20c997",
    di: "#63e6be",
  }),
  createOpenSourcePreset({
    id: "oc-green",
    family: "open-color",
    zh: "嫩绿",
    en: "Green",
    source: "Open Color green-6 / 9",
    ls: "#40c057",
    lh: "#37b24d",
    li: "#2b8a3e",
    ds: "#51cf66",
    di: "#8ce99a",
  }),
  createOpenSourcePreset({
    id: "oc-lime",
    family: "open-color",
    zh: "青苹",
    en: "Lime",
    source: "Open Color lime-6 / 9",
    ls: "#82c91e",
    lh: "#74b816",
    li: "#5c940d",
    ds: "#94d82d",
    di: "#c0eb75",
  }),
  createOpenSourcePreset({
    id: "oc-yellow",
    family: "open-color",
    zh: "鹅黄",
    en: "Yellow",
    source: "Open Color yellow-6 / 9",
    ls: "#fab005",
    lh: "#f59f00",
    li: "#e67700",
    ds: "#fcc419",
    di: "#ffe066",
  }),
  createOpenSourcePreset({
    id: "oc-orange",
    family: "open-color",
    zh: "柑橘橙",
    en: "Orange",
    source: "Open Color orange-6 / 9",
    ls: "#fd7e14",
    lh: "#f76707",
    li: "#c9400b",
    ds: "#ff922b",
    di: "#ffc078",
  }),
];

/** Complete 10 Vercel Geist Design System color scales. */
const GEIST_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "geist-mono",
    family: "geist",
    zh: "极简黑",
    en: "Mono",
    source: "Geist Gray 1000",
    ls: "#171717",
    lh: "#2e2e2e",
    li: "#171717",
    ds: "#ededed",
    di: "#ededed",
    isMono: true,
  }),
  createOpenSourcePreset({
    id: "geist-blue",
    family: "geist",
    zh: "极客蓝",
    en: "Blue",
    source: "Geist Blue 700 / 800",
    ls: "#0070f3",
    lh: "#0060df",
    li: "#0060df",
    ds: "#3291ff",
    di: "#52a8ff",
  }),
  createOpenSourcePreset({
    id: "geist-cyan",
    family: "geist",
    zh: "电光青",
    en: "Cyan",
    source: "Geist Cyan 700 / 800",
    ls: "#00a6d6",
    lh: "#008fb8",
    li: "#007399",
    ds: "#50e3c2",
    di: "#79ffe1",
  }),
  createOpenSourcePreset({
    id: "geist-teal",
    family: "geist",
    zh: "青碧",
    en: "Teal",
    source: "Geist Teal 700 / 800",
    ls: "#067a6e",
    lh: "#05635a",
    li: "#067a6e",
    ds: "#0ac5b3",
    di: "#2dd4bf",
  }),
  createOpenSourcePreset({
    id: "geist-green",
    family: "geist",
    zh: "通行绿",
    en: "Green",
    source: "Geist Green 700 / 800",
    ls: "#299764",
    lh: "#238054",
    li: "#1d7a4e",
    ds: "#46a758",
    di: "#62c073",
  }),
  createOpenSourcePreset({
    id: "geist-amber",
    family: "geist",
    zh: "琥珀",
    en: "Amber",
    source: "Geist Amber 700 / 800",
    ls: "#a35200",
    lh: "#8a4400",
    li: "#a35200",
    ds: "#f5a623",
    di: "#ffb224",
  }),
  createOpenSourcePreset({
    id: "geist-red",
    family: "geist",
    zh: "警报红",
    en: "Red",
    source: "Geist Red 700 / 800",
    ls: "#e5484d",
    lh: "#cb2a2f",
    li: "#cb2a2f",
    ds: "#f75f5f",
    di: "#ff6166",
  }),
  createOpenSourcePreset({
    id: "geist-pink",
    family: "geist",
    zh: "洋红",
    en: "Pink",
    source: "Geist Pink 700 / 800",
    ls: "#eb367f",
    lh: "#d6256d",
    li: "#c01b60",
    ds: "#f75f9f",
    di: "#ff7eb3",
  }),
  createOpenSourcePreset({
    id: "geist-purple",
    family: "geist",
    zh: "霓虹紫",
    en: "Purple",
    source: "Geist Purple 700 / 800",
    ls: "#7928ca",
    lh: "#6b21b6",
    li: "#6b21b6",
    ds: "#8e4ec6",
    di: "#bf7af0",
  }),
  createOpenSourcePreset({
    id: "geist-violet",
    family: "geist",
    zh: "星紫",
    en: "Violet",
    source: "Geist Violet 700 / 800",
    ls: "#6e56cf",
    lh: "#5b42c2",
    li: "#5b42c2",
    ds: "#8b72f2",
    di: "#b1a2ff",
  }),
];

/** Complete 9 GitHub Primer semantic color scales. */
const PRIMER_PRESETS: readonly ToneAccentPreset[] = [
  createOpenSourcePreset({
    id: "primer-neutral",
    family: "primer",
    zh: "墨黑",
    en: "Neutral",
    source: "Primer gray-9",
    ls: "#1f2328",
    lh: "#32383f",
    li: "#1f2328",
    ds: "#f0f6fc",
    di: "#f0f6fc",
    isMono: true,
  }),
  createOpenSourcePreset({
    id: "primer-blue",
    family: "primer",
    zh: "深海蓝",
    en: "Blue",
    source: "Primer blue-5 / dark blue-4",
    ls: "#0969da",
    lh: "#0858b9",
    li: "#0969da",
    ds: "#2f81f7",
    di: "#58a6ff",
  }),
  createOpenSourcePreset({
    id: "primer-green",
    family: "primer",
    zh: "合并绿",
    en: "Green",
    source: "Primer green-5 / dark green-4",
    ls: "#1a7f37",
    lh: "#15692d",
    li: "#1a7f37",
    ds: "#2ea043",
    di: "#3fb950",
  }),
  createOpenSourcePreset({
    id: "primer-yellow",
    family: "primer",
    zh: "警示黄",
    en: "Yellow",
    source: "Primer yellow-5 / dark yellow-4",
    ls: "#9a6700",
    lh: "#7d4e00",
    li: "#9a6700",
    ds: "#d29922",
    di: "#e3b341",
  }),
  createOpenSourcePreset({
    id: "primer-orange",
    family: "primer",
    zh: "铜橙",
    en: "Orange",
    source: "Primer orange-5 / dark orange-4",
    ls: "#bc4c00",
    lh: "#9e3f00",
    li: "#bc4c00",
    ds: "#db6d28",
    di: "#f0883e",
  }),
  createOpenSourcePreset({
    id: "primer-coral",
    family: "primer",
    zh: "珊瑚红",
    en: "Coral",
    source: "Primer coral-5 / dark coral-4",
    ls: "#c4432b",
    lh: "#a63520",
    li: "#c4432b",
    ds: "#ec6547",
    di: "#f78166",
  }),
  createOpenSourcePreset({
    id: "primer-red",
    family: "primer",
    zh: "错误红",
    en: "Red",
    source: "Primer red-5 / dark red-4",
    ls: "#cf222e",
    lh: "#b51c27",
    li: "#cf222e",
    ds: "#da3633",
    di: "#f85149",
  }),
  createOpenSourcePreset({
    id: "primer-pink",
    family: "primer",
    zh: "赞助粉",
    en: "Pink",
    source: "Primer pink-5 / dark pink-4",
    ls: "#bf3989",
    lh: "#a42e74",
    li: "#bf3989",
    ds: "#db61a2",
    di: "#f778ba",
  }),
  createOpenSourcePreset({
    id: "primer-purple",
    family: "primer",
    zh: "星云紫",
    en: "Purple",
    source: "Primer purple-5 / dark purple-4",
    ls: "#8250df",
    lh: "#703fd0",
    li: "#8250df",
    ds: "#8957e5",
    di: "#a371f7",
  }),
];

/**
 * Six complete open-source / platform color systems (82 calibrated presets total):
 * Radix v3 (21) · Apple HIG (12) · Tailwind v4 (17) · Open Color (13) · Vercel Geist (10) · GitHub Primer (9)
 */
export const TONE_PALETTE_FAMILIES: readonly TonePaletteFamily[] = [
  {
    id: "radix",
    nameZh: "Radix v3",
    nameEn: "Radix v3",
    repo: "radix-ui/colors",
    taglineZh: "现代通透 · 与 Sand 中性灰 100% 原生配套（21 色全量）",
    taglineEn: "Clean & native to Tone UI neutral grounds (full 21 scales)",
    presets: RADIX_FULL_PRESETS,
  },
  {
    id: "apple",
    nameZh: "Apple HIG",
    nameEn: "Apple HIG",
    repo: "apple/hig-colors",
    taglineZh: "iOS / macOS 原生玻璃系统色（12 色全量）",
    taglineEn: "iOS & macOS native glass system colors (full 12 scales)",
    presets: APPLE_HIG_PRESETS,
  },
  {
    id: "tailwind",
    nameZh: "Tailwind v4",
    nameEn: "Tailwind v4",
    repo: "tailwindlabs/tailwindcss",
    taglineZh: "OKLCH 全量重校 · 清爽现代、高辨识度（17 色全量）",
    taglineEn: "OKLCH-calibrated · crisp modern vibrancy (full 17 scales)",
    presets: TAILWIND_PRESETS,
  },
  {
    id: "open-color",
    nameZh: "Open Color",
    nameEn: "Open Color",
    repo: "yeun/open-color",
    taglineZh: "温和明亮 · 经典手调 UI 色板（13 色全量）",
    taglineEn: "Soft, bright hand-tuned UI palette (full 13 scales)",
    presets: OPEN_COLOR_PRESETS,
  },
  {
    id: "geist",
    nameZh: "Vercel Geist",
    nameEn: "Vercel Geist",
    repo: "vercel/geist",
    taglineZh: "极简黑白 + 锋利单色点睛（10 色全量）",
    taglineEn: "Monochrome minimalism with razor-sharp accents (full 10 scales)",
    presets: GEIST_PRESETS,
  },
  {
    id: "primer",
    nameZh: "GitHub Primer",
    nameEn: "GitHub Primer",
    repo: "primer/primitives",
    taglineZh: "理性克制 · 开发者工具标准语义色（9 色全量）",
    taglineEn: "Disciplined engineering clarity for developer tools (full 9 scales)",
    presets: PRIMER_PRESETS,
  },
] as const;

export const TONE_ALL_ACCENT_PRESETS: readonly ToneAccentPreset[] = TONE_PALETTE_FAMILIES.flatMap(
  (family) => family.presets
);

export function findPaletteFamilyForPreset(
  presetId: ToneAccentPresetId | null
): TonePaletteFamilyId {
  if (!presetId) return "radix";
  for (const family of TONE_PALETTE_FAMILIES) {
    if (family.presets.some((p) => p.id === presetId)) {
      return family.id;
    }
  }
  return "radix";
}

export type ToneFontSizeId = "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "20";
export type ToneDensityId = "compact" | "default" | "spacious";
export type ToneFontWeightId = "light" | "normal" | "bold";
export type ToneRadiusId = "none" | "sm" | "md" | "lg" | "full";
export type ToneThemeArchetypeId = "tone" | "swiss" | "editorial" | "crisp";

export const TONE_FONT_SIZES: readonly ToneFontSizeId[] = [
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
];
export const TONE_DENSITY_IDS: readonly ToneDensityId[] = ["compact", "default", "spacious"];
export const TONE_FONT_WEIGHT_IDS: readonly ToneFontWeightId[] = ["light", "normal", "bold"];
export const TONE_RADIUS_IDS: readonly ToneRadiusId[] = ["none", "sm", "md", "lg", "full"];

export interface ToneRadiusPreset {
  id: ToneRadiusId;
  labelEn: string;
  labelZh: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  cornerShape: string;
  g2Scale: string;
}

export const TONE_RADIUS_PRESETS: readonly ToneRadiusPreset[] = [
  {
    id: "none",
    labelEn: "Sharp",
    labelZh: "直角",
    sm: "0px",
    md: "0px",
    lg: "0px",
    xl: "0px",
    cornerShape: "round",
    g2Scale: "1",
  },
  {
    id: "sm",
    labelEn: "Subtle",
    labelZh: "微圆",
    sm: "3px",
    md: "5px",
    lg: "8px",
    xl: "12px",
    cornerShape: "superellipse(1.5)",
    g2Scale: "1.35",
  },
  {
    id: "md",
    labelEn: "Default",
    labelZh: "标准",
    sm: "6px",
    md: "10px",
    lg: "16px",
    xl: "22px",
    cornerShape: "superellipse(1.75)",
    g2Scale: "1.55",
  },
  {
    id: "lg",
    labelEn: "Soft",
    labelZh: "柔润",
    sm: "8px",
    md: "14px",
    lg: "20px",
    xl: "28px",
    cornerShape: "superellipse(1.9)",
    g2Scale: "1.65",
  },
  {
    id: "full",
    labelEn: "Round",
    labelZh: "圆润",
    sm: "12px",
    md: "18px",
    lg: "26px",
    xl: "34px",
    cornerShape: "superellipse(2)",
    g2Scale: "1.75",
  },
] as const;

const FONT_SCALE_BY_SIZE: Record<ToneFontSizeId, string> = {
  "12": "0.8",
  "13": "0.8667",
  "14": "0.9333",
  "15": "1",
  "16": "1.0667",
  "17": "1.1333",
  "18": "1.2",
  "19": "1.2667",
  "20": "1.3333",
};

const FONT_LEADING_BY_SIZE: Record<ToneFontSizeId, { body: string; normal: string }> = {
  "12": { body: "1.68", normal: "1.72" },
  "13": { body: "1.66", normal: "1.7" },
  "14": { body: "1.64", normal: "1.67" },
  "15": { body: "1.62", normal: "1.65" },
  "16": { body: "1.6", normal: "1.62" },
  "17": { body: "1.58", normal: "1.6" },
  "18": { body: "1.55", normal: "1.56" },
  "19": { body: "1.53", normal: "1.54" },
  "20": { body: "1.5", normal: "1.52" },
};

const DENSITY_TOKEN_SETS: Record<ToneDensityId, Record<string, string>> = {
  compact: {
    "--tone-control-h": "30px",
    "--tone-control-h-sm": "26px",
    "--tone-control-h-md": "30px",
    "--tone-control-h-lg": "36px",
    "--tone-row-py": "6px",
    "--tone-card-p": "14px",
    "--tone-gap-inline": "4px",
    "--tone-gap-field": "8px",
    "--tone-gap-section": "18px",
    "--tone-grid-gutter": "16px",
  },
  default: {
    "--tone-control-h": "36px",
    "--tone-control-h-sm": "32px",
    "--tone-control-h-md": "36px",
    "--tone-control-h-lg": "42px",
    "--tone-row-py": "10px",
    "--tone-card-p": "20px",
    "--tone-gap-inline": "6px",
    "--tone-gap-field": "12px",
    "--tone-gap-section": "24px",
    "--tone-grid-gutter": "20px",
  },
  spacious: {
    "--tone-control-h": "44px",
    "--tone-control-h-sm": "38px",
    "--tone-control-h-md": "44px",
    "--tone-control-h-lg": "48px",
    "--tone-row-py": "14px",
    "--tone-card-p": "24px",
    "--tone-gap-inline": "8px",
    "--tone-gap-field": "16px",
    "--tone-gap-section": "32px",
    "--tone-grid-gutter": "24px",
  },
};

function buildFontSizeVars(size: ToneFontSizeId): Record<string, string> {
  if (size === "15") return {};
  const scale = FONT_SCALE_BY_SIZE[size];
  const leading = FONT_LEADING_BY_SIZE[size];
  return {
    "--tone-font-scale": scale,
    "--tone-ui-font-size": `${size}px`,
    "--tone-leading-body": leading.body,
    "--tone-leading-normal": leading.normal,
    "--tone-text-2xs": "max(calc(12px * var(--tone-font-scale, 1)), 12px)",
    "--tone-text-xs": "max(calc(12px * var(--tone-font-scale, 1)), 12px)",
    "--tone-text-sm": "max(calc(13px * var(--tone-font-scale, 1)), 12px)",
    "--tone-text-caption": "max(calc(14px * var(--tone-font-scale, 1)), 12px)",
    "--tone-text-base": "var(--tone-ui-font-size)",
    "--tone-text-lg": "calc(17px * var(--tone-font-scale, 1))",
    "--tone-text-xl": "calc(19px * var(--tone-font-scale, 1))",
    "--tone-text-xl-plus": "calc(21px * var(--tone-font-scale, 1))",
    "--tone-text-2xl": "calc(25px * var(--tone-font-scale, 1))",
    "--tone-text-3xl": "calc(31px * var(--tone-font-scale, 1))",
    "--tone-text-display-sm":
      "calc(clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem) * var(--tone-font-scale, 1))",
    "--tone-text-display-md":
      "calc(clamp(2.125rem, 1.5rem + 2.4vw, 3.5rem) * var(--tone-font-scale, 1))",
    "--tone-text-display-lg":
      "calc(clamp(2.5rem, 1.65rem + 3.4vw, 4.5rem) * var(--tone-font-scale, 1))",
  };
}

function buildFontWeightVars(weight: ToneFontWeightId): Record<string, string> {
  if (weight === "light") {
    return {
      "--tone-weight-light": "300",
      "--tone-weight-regular": "350",
      "--tone-weight-medium": "450",
      "--tone-weight-semibold": "550",
      "--tone-weight-bold": "600",
      "--font-weight-light": "var(--tone-weight-light)",
      "--font-weight-normal": "var(--tone-weight-regular)",
      "--font-weight-medium": "var(--tone-weight-medium)",
      "--font-weight-semibold": "var(--tone-weight-semibold)",
      "--font-weight-bold": "var(--tone-weight-bold)",
    };
  }
  if (weight === "bold") {
    return {
      "--tone-weight-light": "400",
      "--tone-weight-regular": "500",
      "--tone-weight-medium": "600",
      "--tone-weight-semibold": "700",
      "--tone-weight-bold": "700",
      "--font-weight-light": "var(--tone-weight-light)",
      "--font-weight-normal": "var(--tone-weight-regular)",
      "--font-weight-medium": "var(--tone-weight-medium)",
      "--font-weight-semibold": "var(--tone-weight-semibold)",
      "--font-weight-bold": "var(--tone-weight-bold)",
    };
  }
  return {};
}

function buildRadiusVars(radius: ToneRadiusId): Record<string, string> {
  const preset = TONE_RADIUS_PRESETS.find((r) => r.id === radius) ?? TONE_RADIUS_PRESETS[2]!;
  return {
    ...TONE_RADIUS_TOKENS,
    "--tone-radius-sm": preset.sm,
    "--tone-radius-md": preset.md,
    "--tone-radius-lg": preset.lg,
    "--tone-radius-xl": preset.xl,
    "--tone-corner-shape": preset.cornerShape,
    ...(radius === "none" ? { "--tone-radius-concentric": "0px" } : {}),
  };
}

export const DEFAULT_TONE_GLASS = 50;

export function clampToneGlass(value?: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return DEFAULT_TONE_GLASS;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function lerpGlassAnchor(glass: number, v0: number, v50: number, v100: number): number {
  if (glass <= 50) return v0 + ((v50 - v0) * glass) / 50;
  return v50 + ((v100 - v50) * (glass - 50)) / 50;
}

function formatGlassRgba(r: number, g: number, b: number, alpha: number): string {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha.toFixed(2)})`;
}

export interface DerivedToneGlassVars {
  glass: number;
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
}

/**
 * Derives monotonic Light & Dark Liquid Glass CSS variables for global `glass` (0–100).
 * Piecewise-linear across `0 → 50 → 100`, where `glass = 50` matches `TONE_GLASS_SCHEMA` 1:1.
 * Enforces dark-mode saturation caps (`<= 150%`) and never emits dark `brightness > 1`.
 */
export function deriveToneGlassVars(glassInput?: number): DerivedToneGlassVars {
  const glass = clampToneGlass(glassInput);

  const lFloatA = lerpGlassAnchor(glass, 0.28, 0.54, 0.88);
  const lFloatBlur = `${Math.round(lerpGlassAnchor(glass, 8, 16, 28))}px`;
  const lFloatSat = `${Math.round(lerpGlassAnchor(glass, 175, 185, 195))}%`;
  const lBarA = lerpGlassAnchor(glass, 0.4, 0.68, 0.9);
  const lBarBlur = `${Math.round(lerpGlassAnchor(glass, 10, 18, 28))}px`;
  const lBarSat = `${Math.round(lerpGlassAnchor(glass, 160, 170, 180))}%`;
  const lPillA = lerpGlassAnchor(glass, 0.3, 0.48, 0.78);
  const lPillBlur = `${Math.round(lerpGlassAnchor(glass, 6, 10, 16))}px`;
  const lPillSat = `${Math.round(lerpGlassAnchor(glass, 185, 195, 195))}%`;

  const dFloatR = lerpGlassAnchor(glass, 18, 20, 20);
  const dFloatB = lerpGlassAnchor(glass, 22, 24, 24);
  const dFloatA = lerpGlassAnchor(glass, 0.32, 0.58, 0.9);
  const dFloatBlur = `${Math.round(lerpGlassAnchor(glass, 8, 16, 28))}px`;
  const dFloatSat = `${Math.min(150, Math.round(lerpGlassAnchor(glass, 135, 145, 148)))}%`;
  const dBarR = lerpGlassAnchor(glass, 12, 14, 14);
  const dBarB = lerpGlassAnchor(glass, 14, 16, 16);
  const dBarA = lerpGlassAnchor(glass, 0.42, 0.7, 0.9);
  const dBarBlur = `${Math.round(lerpGlassAnchor(glass, 10, 18, 28))}px`;
  const dBarSat = `${Math.min(150, Math.round(lerpGlassAnchor(glass, 130, 140, 145)))}%`;
  const dPillA = lerpGlassAnchor(glass, 0.06, 0.09, 0.18);
  const dPillBlur = `${Math.round(lerpGlassAnchor(glass, 6, 10, 16))}px`;
  const dPillSat = `${Math.min(150, Math.round(lerpGlassAnchor(glass, 138, 148, 148)))}%`;

  const lightFloatBg = formatGlassRgba(255, 255, 255, lFloatA);
  const lightBarBg = formatGlassRgba(255, 255, 255, lBarA);
  const lightPillBg = formatGlassRgba(255, 255, 255, lPillA);

  const darkFloatBg = formatGlassRgba(dFloatR, dFloatR, dFloatB, dFloatA);
  const darkBarBg = formatGlassRgba(dBarR, dBarR, dBarB, dBarA);
  const darkPillBg = formatGlassRgba(255, 255, 255, dPillA);

  return {
    glass,
    lightVars: {
      "--tone-glass-bg": lightFloatBg,
      "--tone-glass-blur": lFloatBlur,
      "--tone-glass-saturate": lFloatSat,
      "--tone-glass-floating-bg": lightFloatBg,
      "--tone-glass-floating-blur": lFloatBlur,
      "--tone-glass-floating-saturate": lFloatSat,
      "--tone-glass-media-bg": lightFloatBg,
      "--tone-glass-media-blur": lFloatBlur,
      "--tone-glass-media-saturate": lFloatSat,
      "--tone-glass-bar-bg": lightBarBg,
      "--tone-glass-bar-blur": lBarBlur,
      "--tone-glass-bar-saturate": lBarSat,
      "--tone-glass-pill-bg": lightPillBg,
      "--tone-glass-pill-blur": lPillBlur,
      "--tone-glass-pill-saturate": lPillSat,
    },
    darkVars: {
      "--tone-glass-bg": darkFloatBg,
      "--tone-glass-blur": dFloatBlur,
      "--tone-glass-saturate": dFloatSat,
      "--tone-glass-floating-bg": darkFloatBg,
      "--tone-glass-floating-blur": dFloatBlur,
      "--tone-glass-floating-saturate": dFloatSat,
      "--tone-glass-media-bg": darkFloatBg,
      "--tone-glass-media-blur": dFloatBlur,
      "--tone-glass-media-saturate": dFloatSat,
      "--tone-glass-bar-bg": darkBarBg,
      "--tone-glass-bar-blur": dBarBlur,
      "--tone-glass-bar-saturate": dBarSat,
      "--tone-glass-pill-bg": darkPillBg,
      "--tone-glass-pill-blur": dPillBlur,
      "--tone-glass-pill-saturate": dPillSat,
    },
  };
}

export interface ToneThemeConfig {
  /** Curated preset ID or any `#RRGGBB` hex. */
  accent?: string;
  /** 90% Neutral ground temperature (`sand` | `neutral` | `slate` | `paper`). */
  canvas?: ToneCanvasId;
  /** Curated bilingual font preset (`misans` | `harmony` | `oppo` | `system`). */
  font?: ToneFontPresetId;
  /** Global UI font-size ladder base (`12`..`20`, default `15`). */
  fontSize?: ToneFontSizeId;
  /** Global information density tier (`compact` | `default` | `spacious`). */
  density?: ToneDensityId;
  /** Global optical font-weight emphasis (`light` | `normal` | `bold`). */
  fontWeight?: ToneFontWeightId;
  /** Global parametric concentric radius tier (`none` | `sm` | `md` | `lg` | `full`, default `md`). */
  radius?: ToneRadiusId;
  /** Global Liquid Glass optical intensity (`0`..`100`, default `50`). */
  glass?: number;
}

export const DEFAULT_TONE_THEME_CONFIG: Required<ToneThemeConfig> = {
  accent: "obsidian",
  canvas: "neutral",
  font: "misans",
  fontSize: "15",
  density: "default",
  fontWeight: "normal",
  radius: "md",
  glass: DEFAULT_TONE_GLASS,
};

export interface ToneThemeArchetype {
  id: ToneThemeArchetypeId;
  labelEn: string;
  labelZh: string;
  config: Required<ToneThemeConfig>;
}

/** 4 curated Brand Archetype presets for 1-click theme switching. */
export const TONE_THEME_ARCHETYPES: readonly ToneThemeArchetype[] = [
  {
    id: "tone",
    labelEn: "Tone",
    labelZh: "基准",
    config: {
      accent: "obsidian",
      canvas: "neutral",
      font: "misans",
      fontSize: "15",
      density: "default",
      fontWeight: "normal",
      radius: "md",
      glass: DEFAULT_TONE_GLASS,
    },
  },
  {
    id: "swiss",
    labelEn: "Swiss",
    labelZh: "工程",
    config: {
      accent: "cobalt",
      canvas: "slate",
      font: "system",
      fontSize: "14",
      density: "compact",
      fontWeight: "normal",
      radius: "sm",
      glass: DEFAULT_TONE_GLASS,
    },
  },
  {
    id: "editorial",
    labelEn: "Editorial",
    labelZh: "阅读",
    config: {
      accent: "terracotta",
      canvas: "paper",
      font: "harmony",
      fontSize: "17",
      density: "spacious",
      fontWeight: "normal",
      radius: "lg",
      glass: DEFAULT_TONE_GLASS,
    },
  },
  {
    id: "crisp",
    labelEn: "Accessible",
    labelZh: "清晰",
    config: {
      accent: "indigo",
      canvas: "neutral",
      font: "misans",
      fontSize: "18",
      density: "spacious",
      fontWeight: "bold",
      radius: "md",
      glass: DEFAULT_TONE_GLASS,
    },
  },
] as const;

export type ToneSemanticCollision = "danger" | "success" | "warning" | null;

export interface DerivedToneTheme {
  accentInput: string;
  accentHex: string;
  canvasId: ToneCanvasId;
  fontId: ToneFontPresetId;
  fontSize: ToneFontSizeId;
  density: ToneDensityId;
  fontWeight: ToneFontWeightId;
  radius: ToneRadiusId;
  glass: number;
  familyId: TonePaletteFamilyId;
  presetId: ToneAccentPresetId | null;
  isMono: boolean;
  oklch: OklchColor;
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
  css: string;
  semanticCollision: ToneSemanticCollision;
  wcag: {
    lightSolid: WcagContrastAudit;
    lightInk: WcagContrastAudit;
    darkSolid: WcagContrastAudit;
    darkInk: WcagContrastAudit;
  };
  apca: {
    lightSolidLc: number;
    lightInkLc: number;
    darkSolidLc: number;
    darkInkLc: number;
  };
}

/** Family-harmonized semantic status seed colors (calibrated at derivation time to guarantee WCAG AA >= 4.5:1 solid/ink & 1.4.11 >= 3.0:1 icon). */
const FAMILY_SEMANTIC_STATUS: Record<
  TonePaletteFamilyId,
  {
    light: { success: string; warning: string; danger: string; info: string; ai: string };
    dark: { success: string; warning: string; danger: string; info: string; ai: string };
  }
> = {
  radix: {
    light: {
      success: "#1a7e64",
      warning: "#b87700",
      danger: "#ce2d32",
      info: "#2563a8",
      ai: "#5b5bd6",
    },
    dark: {
      success: "#17785e",
      warning: "#ffc53d",
      danger: "#c6292e",
      info: "#0068c0",
      ai: "#5858d2",
    },
  },
  apple: {
    light: {
      success: "#34c759",
      warning: "#ff9500",
      danger: "#ff3b30",
      info: "#007aff",
      ai: "#af52de",
    },
    dark: {
      success: "#30d158",
      warning: "#ff9f0a",
      danger: "#ff453a",
      info: "#0a84ff",
      ai: "#bf5af2",
    },
  },
  tailwind: {
    light: {
      success: "#059669",
      warning: "#d97706",
      danger: "#dc2626",
      info: "#2563eb",
      ai: "#7c3aed",
    },
    dark: {
      success: "#10b981",
      warning: "#f59e0b",
      danger: "#ef4444",
      info: "#3b82f6",
      ai: "#8b5cf6",
    },
  },
  "open-color": {
    light: {
      success: "#12b886",
      warning: "#fab005",
      danger: "#fa5252",
      info: "#228be6",
      ai: "#7950f2",
    },
    dark: {
      success: "#20c997",
      warning: "#fcc419",
      danger: "#ff6b6b",
      info: "#339af0",
      ai: "#845ef7",
    },
  },
  geist: {
    light: {
      success: "#299764",
      warning: "#a35200",
      danger: "#e5484d",
      info: "#0070f3",
      ai: "#7928ca",
    },
    dark: {
      success: "#46a758",
      warning: "#f5a623",
      danger: "#f75f5f",
      info: "#3291ff",
      ai: "#8e4ec6",
    },
  },
  primer: {
    light: {
      success: "#1a7f37",
      warning: "#9a6700",
      danger: "#cf222e",
      info: "#0969da",
      ai: "#8250df",
    },
    dark: {
      success: "#2ea043",
      warning: "#d29922",
      danger: "#da3633",
      info: "#2f81f7",
      ai: "#8957e5",
    },
  },
};

type StatusGroupKey = "success" | "warning" | "danger" | "info" | "ai";

interface DerivedStatusTokenGroup {
  base: string;
  solid: string;
  solidHover: string;
  ink: string;
  soft: string;
  border: string;
  onSolid: string;
}

/**
 * Derives a complete 7-token semantic status group from a family seed color with hard WCAG guarantees:
 * - `base`: icon/border indicator >= 3.0:1 on bg, surface, and subtle grounds
 * - `solid` + `onSolid`: button/badge fill >= 4.5:1 AA contrast
 * - `ink`: readable semantic copy >= 4.5:1 on bg, surface, and composited soft ground
 */
function deriveCalibratedStatusGroup(
  seedHex: string,
  statusKey: StatusGroupKey,
  polarity: "light" | "dark",
  bgHex: string,
  surfaceHex: string,
  subtleHex: string
): DerivedStatusTokenGroup {
  const seedOk = hexToOklch(seedHex);
  const darkInkCandidate = polarity === "dark" ? "#111110" : "#1a1a17";

  // 1. Base non-text indicator (icons/borders): preserve seed whenever >= 3.0:1 across bg/surface/subtle
  let base = seedHex;
  const worstBaseGround = [bgHex, surfaceHex, subtleHex].reduce((worst, g) =>
    computeWcagContrast(base, g).ratio < computeWcagContrast(base, worst).ratio ? g : worst
  );
  if (computeWcagContrast(base, worstBaseGround).ratio < 3.0) {
    base = ensureContrastL(
      seedOk,
      worstBaseGround,
      polarity === "light" ? "darker" : "lighter",
      3.15
    );
  }

  // 2. Solid CTA fill + paired non-inverting onSolid foreground (strict WCAG 2.1 AA >= 4.5:1)
  // Warning solids keep warm amber/gold readability with dark ink on high-luminance yellows,
  // or white ink on deep browns (e.g. Geist #a35200 / Primer #9a6700).
  const preferredSolidSeed =
    statusKey === "warning" && polarity === "light" && seedHex === "#b87700" ? "#ffc53d" : seedHex;
  const preferredSolidOk = hexToOklch(preferredSolidSeed);
  const onSolid = pickReadableForeground(preferredSolidSeed, "#ffffff", darkInkCandidate);
  let solid = preferredSolidSeed;
  if (computeWcagContrast(onSolid, solid).ratio < 4.5) {
    solid = ensureContrastL(
      preferredSolidOk,
      onSolid,
      onSolid === "#ffffff" ? "darker" : "lighter",
      4.65
    );
  }
  const solidOk = hexToOklch(solid);
  const solidHover =
    polarity === "light"
      ? oklchToHex(Math.max(0.24, solidOk.l - 0.05), solidOk.c, solidOk.h)
      : oklchToHex(Math.min(0.86, solidOk.l + 0.05), solidOk.c * 0.96, solidOk.h);

  // 3. Soft tint, border, and WCAG AA readable text ink
  const soft =
    polarity === "light"
      ? oklchToHex(0.966, Math.min(0.026, seedOk.c * 0.18), seedOk.h)
      : hexWithAlpha(seedHex, 0.16);
  const border =
    polarity === "light"
      ? oklchToHex(0.875, Math.min(0.064, seedOk.c * 0.42), seedOk.h)
      : hexWithAlpha(seedHex, 0.34);

  const inkGrounds = polarity === "light" ? [bgHex, surfaceHex, soft] : [bgHex, surfaceHex];
  let ink = ensureContrastL(
    {
      l: polarity === "light" ? Math.min(0.48, seedOk.l) : Math.max(0.76, seedOk.l),
      c: polarity === "light" ? Math.min(0.16, seedOk.c) : Math.min(0.14, seedOk.c * 0.92),
      h: seedOk.h,
    },
    polarity === "light" ? bgHex : surfaceHex,
    polarity === "light" ? "darker" : "lighter",
    polarity === "light" ? 4.8 : 6.0
  );
  for (const g of inkGrounds) {
    if (computeWcagContrast(ink, g, bgHex).ratio < 4.5) {
      ink = ensureContrastL(hexToOklch(ink), g, polarity === "light" ? "darker" : "lighter", 4.65);
    }
  }
  if (polarity === "dark" && computeWcagContrast(ink, soft, bgHex).ratio < 4.5) {
    ink = ensureContrastL(hexToOklch(ink), surfaceHex, "lighter", 7.2);
  }

  return { base, solid, solidHover, ink, soft, border, onSolid };
}

function detectSemanticCollision(oklch: OklchColor, isMono: boolean): ToneSemanticCollision {
  if (isMono || oklch.c < 0.085) return null;
  if (oklch.h <= 32 || oklch.h >= 344) return "danger";
  if (oklch.h >= 134 && oklch.h <= 172) return "success";
  if (oklch.h >= 72 && oklch.h <= 102) return "warning";
  return null;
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

/**
 * Locked Brand House geometry: single Apple G² continuous corner curve
 * with a disciplined 5-step concentric ladder (`sm / md / lg / xl / pill`).
 */
export const TONE_RADIUS_TOKENS = {
  "--tone-radius-sm": "6px",
  "--tone-radius-md": "10px",
  "--tone-radius-lg": "16px",
  "--tone-radius-xl": "22px",
  "--tone-radius-pill": "9999px",
  "--tone-corner-shape": "superellipse(1.75)",
  "--tone-corner-smoothing": "0.65",
} as const;

export function resolveAccentInput(raw?: string): {
  presetId: ToneAccentPresetId | null;
  preset: ToneAccentPreset | null;
  hex: string;
  isMono: boolean;
} {
  const cleaned = (raw ?? "obsidian").trim().toLowerCase();
  const preset = TONE_ALL_ACCENT_PRESETS.find((p) => p.id === cleaned);
  if (preset) {
    return { presetId: preset.id, preset, hex: preset.hex, isMono: Boolean(preset.isMono) };
  }
  const normalized = normalizeHexOrNull(cleaned);
  if (normalized) {
    const ok = hexToOklch(normalized);
    return { presetId: null, preset: null, hex: normalized, isMono: ok.c < 0.025 };
  }
  const fallback = TONE_ACCENT_PRESETS[0];
  return {
    presetId: fallback.id,
    preset: fallback,
    hex: fallback.hex,
    isMono: Boolean(fallback.isMono),
  };
}

const CONTRAST_YIELD_VAR_KEYS = new Set<string>([
  "--tone-ink",
  "--tone-ink-secondary",
  "--tone-ink-muted",
  "--tone-ink-faint",
  "--tone-accent-ink",
  "--tone-success-ink",
  "--tone-warning-ink",
  "--tone-danger-ink",
  "--tone-info-ink",
  "--tone-ai-ink",
  "--tone-border",
  "--tone-border-control",
  "--tone-border-strong",
  "--tone-border-hover",
  "--tone-ring",
]);

const DARK_MODE_SELECTOR =
  '.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]';

const SWITCH_THUMB_LIGHT_SHADOW =
  "0 1px 2.5px rgba(9, 9, 11, 0.22), 0 0.5px 1px rgba(9, 9, 11, 0.12), 0 0 0 0.5px rgba(9, 9, 11, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.92)";
const SWITCH_THUMB_DARK_ORB_SHADOW =
  "0 1px 2.5px rgba(0, 0, 0, 0.28), 0 0.5px 1px rgba(0, 0, 0, 0.16), inset 0 0.5px 0 rgba(255, 255, 255, 0.14)";

/**
 * Resolves the tactile orb color & shadow for a checked Switch track.
 * Physical switch thumbs stay crisp white across every chromatic accent track (matching
 * Apple HIG / Radix / Linear) and invert to matte dark ink strictly on near-white
 * achromatic tracks (e.g. Dark-mode monochrome presets like `obsidian` `#fafafa`).
 */
function resolveSwitchThumbChecked(
  trackHex: string,
  isMono: boolean
): { bg: string; shadow: string } {
  const ok = hexToOklch(trackHex);
  const isNearWhiteAchromatic = (isMono && ok.l >= 0.72) || (ok.l >= 0.88 && ok.c < 0.045);
  if (isNearWhiteAchromatic) {
    return { bg: "#0a0a0b", shadow: SWITCH_THUMB_DARK_ORB_SHADOW };
  }
  return { bg: "#ffffff", shadow: SWITCH_THUMB_LIGHT_SHADOW };
}

function formatCssVarEntries(
  entries: ReadonlyArray<readonly [string, string]>,
  indent = "    "
): string {
  return entries.map(([k, v]) => `${indent}${k}: ${v};`).join("\n");
}

function formatScopedThemeCss(
  headerComment: string,
  lightVars: Record<string, string>,
  darkVars: Record<string, string>,
  fontPreset: ToneFontPreset,
  radiusPreset: ToneRadiusPreset,
  density: ToneDensityId
): string {
  const lightEntries = Object.entries(lightVars);
  const darkEntries = Object.entries(darkVars);

  const lightScreen = lightEntries.filter(([k]) => !CONTRAST_YIELD_VAR_KEYS.has(k));
  const darkScreen = darkEntries.filter(([k]) => !CONTRAST_YIELD_VAR_KEYS.has(k));
  const lightContrast = lightEntries.filter(([k]) => CONTRAST_YIELD_VAR_KEYS.has(k));
  const darkContrast = darkEntries.filter(([k]) => CONTRAST_YIELD_VAR_KEYS.has(k));

  const fontOverrideLayer =
    fontPreset.id !== "misans"
      ? `

@layer tone.base {
@media screen {
  :root,
  :root:lang(zh),
  [lang^="zh"] {
    --tone-font-sans: ${fontPreset.zhSansStack};
    --tone-font-display: ${fontPreset.zhDisplayStack};
  }

  [lang^="en"] {
    --tone-font-sans: ${fontPreset.enSansStack};
    --tone-font-display: ${fontPreset.enDisplayStack};
  }
}
}`
      : "";

  const effectiveMdBase =
    density === "compact" && radiusPreset.id === "md" ? "8.75px" : radiusPreset.md;
  const g2CompensationLayer = `

@layer tone.base {
@media screen {
  @supports (corner-shape: squircle) {
    :root:not([data-tone-corner-mode="round"]) {
      --tone-g2-scale: ${radiusPreset.g2Scale};
      --tone-radius-sm: ${radiusPreset.id === "none" ? "0px" : `calc(${radiusPreset.sm} * var(--tone-g2-scale))`};
      --tone-radius-md: ${radiusPreset.id === "none" ? "0px" : `calc(${effectiveMdBase} * var(--tone-g2-scale))`};
      --tone-radius-lg: ${radiusPreset.id === "none" ? "0px" : `calc(${radiusPreset.lg} * var(--tone-g2-scale))`};
      --tone-radius-xl: ${radiusPreset.id === "none" ? "0px" : `calc(${radiusPreset.xl} * var(--tone-g2-scale))`};
    }

    [data-tone-corner-mode="round"] {
      --tone-corner-shape: round;
      --tone-g2-scale: 1;
      --tone-radius-sm: ${radiusPreset.sm};
      --tone-radius-md: ${radiusPreset.md};
      --tone-radius-lg: ${radiusPreset.lg};
      --tone-radius-xl: ${radiusPreset.xl};
      --tone-radius-concentric: ${radiusPreset.id === "none" ? "0px" : "max(calc(var(--tone-parent-radius, var(--tone-radius-lg)) - var(--tone-parent-pad, 6px)), 2px)"};
    }
  }
}
}`;

  return `${headerComment}
@layer tone.tokens {
@media screen {
  :root {
${formatCssVarEntries(lightScreen)}
  }

  ${DARK_MODE_SELECTOR} {
${formatCssVarEntries(darkScreen)}
  }
}

@media screen and (prefers-contrast: no-preference), screen and (prefers-contrast: less) {
  :root {
${formatCssVarEntries(lightContrast)}
  }

  ${DARK_MODE_SELECTOR} {
${formatCssVarEntries(darkContrast)}
  }
}
}${g2CompensationLayer}${fontOverrideLayer}`;
}

export function deriveToneOklchTheme(config: ToneThemeConfig = {}): DerivedToneTheme {
  const resolvedAccent = resolveAccentInput(config.accent);
  const baseOklch = hexToOklch(resolvedAccent.hex);
  const isMono = resolvedAccent.isMono;
  const fontPreset = resolveToneFontPreset(config.font);
  const fontSize: ToneFontSizeId =
    config.fontSize && (TONE_FONT_SIZES as readonly string[]).includes(config.fontSize)
      ? config.fontSize
      : "15";
  const density: ToneDensityId =
    config.density === "compact" || config.density === "spacious" ? config.density : "default";
  const fontWeight: ToneFontWeightId =
    config.fontWeight === "light" || config.fontWeight === "bold" ? config.fontWeight : "normal";
  const radius: ToneRadiusId =
    config.radius && (TONE_RADIUS_IDS as readonly string[]).includes(config.radius)
      ? config.radius
      : "md";
  const glass = clampToneGlass(config.glass);
  const derivedGlass = deriveToneGlassVars(glass);
  const lightBarAlpha = Number(lerpGlassAnchor(glass, 0.4, 0.68, 0.9).toFixed(2));
  const darkBarAlpha = Number(lerpGlassAnchor(glass, 0.42, 0.7, 0.9).toFixed(2));

  const canvasPreset =
    TONE_CANVAS_PRESETS.find((c) => c.id === config.canvas) ?? TONE_CANVAS_PRESETS[0];

  const lightBg = canvasPreset.light.bg;
  const lightStage = canvasPreset.light.stage;
  const lightSubtle = canvasPreset.light.subtle;
  const lightSurface = canvasPreset.light.surface;

  const darkBg = canvasPreset.dark.bg;
  const darkStage = canvasPreset.dark.stage;
  const darkSubtle = canvasPreset.dark.subtle;
  const darkSurface = canvasPreset.dark.surface;

  // Light & Dark accent derivation:
  // 1) Curated presets use exact Radix Colors v3 Step 9 (solid) + Step 11 (ink) pairs on Tone UI neutral grounds.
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
    lightInk =
      isMono || computeWcagContrast(cal.light.ink, lightBg).passesAA
        ? cal.light.ink
        : ensureContrastL(hexToOklch(cal.light.ink), lightBg, "darker", 4.65);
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
    // Custom achromatic neutral input: preserve mid-gray lightness where WCAG AA allows,
    // and fall back to the single-source obsidian calibrated preset for extreme black/white.
    const obsidianCal = TONE_ACCENT_PRESETS[0].calibrated!;
    if (baseOklch.l < 0.24 || baseOklch.l > 0.9) {
      lightAccent = obsidianCal.light.accent;
      lightSolid = obsidianCal.light.solid;
      lightSolidHover = obsidianCal.light.solidHover;
      lightActive = obsidianCal.light.active;
      lightOnAccent = obsidianCal.light.onAccent;
      lightInk = obsidianCal.light.ink;
      lightSoft = obsidianCal.light.soft;
      lightBorder = obsidianCal.light.border;
      lightRing = obsidianCal.light.ring;
      lightSelectionBg = obsidianCal.light.selectionBg;
      lightBgSelected = obsidianCal.light.bgSelected;

      darkAccent = obsidianCal.dark.accent;
      darkSolid = obsidianCal.dark.solid;
      darkSolidHover = obsidianCal.dark.solidHover;
      darkActive = obsidianCal.dark.active;
      darkOnAccent = obsidianCal.dark.onAccent;
      darkInk = obsidianCal.dark.ink;
      darkSoft = obsidianCal.dark.soft;
      darkBorder = obsidianCal.dark.border;
      darkRing = obsidianCal.dark.ring;
      darkSelectionBg = obsidianCal.dark.selectionBg;
      darkBgSelected = obsidianCal.dark.bgSelected;
    } else {
      const cNeutral = Math.min(0.02, baseOklch.c);
      const h = baseOklch.h;
      lightSolid = ensureContrastL(
        { l: Math.min(0.52, Math.max(0.24, baseOklch.l)), c: cNeutral, h },
        "#ffffff",
        "darker",
        4.6
      );
      const lightSolidOk = hexToOklch(lightSolid);
      lightAccent = lightSolid;
      lightSolidHover = oklchToHex(Math.max(0.2, lightSolidOk.l - 0.06), cNeutral, h);
      lightActive = oklchToHex(Math.max(0.16, lightSolidOk.l - 0.11), cNeutral, h);
      lightOnAccent = pickReadableForeground(lightSolid, "#fdfdfc", "#111110");
      lightInk = ensureContrastL({ l: lightSolidOk.l, c: cNeutral, h }, lightBg, "darker", 4.7);
      lightSoft = oklchToHex(0.955, Math.min(0.008, cNeutral), h);
      lightBorder = oklchToHex(0.86, Math.min(0.012, cNeutral), h);
      lightRing = hexWithAlpha(lightAccent, 0.24);
      lightSelectionBg = hexWithAlpha(lightAccent, 0.14);
      lightBgSelected = hexWithAlpha(lightAccent, 0.08);

      darkAccent = ensureContrastL(
        { l: Math.max(0.68, Math.min(0.88, 1 - baseOklch.l + 0.18)), c: cNeutral, h },
        darkBg,
        "lighter",
        5.0
      );
      const darkAccentOk = hexToOklch(darkAccent);
      darkSolid = darkAccent;
      darkSolidHover = oklchToHex(Math.min(0.92, darkAccentOk.l + 0.06), cNeutral, h);
      darkActive = oklchToHex(Math.max(0.56, darkAccentOk.l - 0.06), cNeutral, h);
      darkOnAccent = pickReadableForeground(darkSolid, "#ffffff", "#111110");
      darkInk = ensureContrastL(
        { l: Math.min(0.9, darkAccentOk.l + 0.06), c: cNeutral, h },
        darkBg,
        "lighter",
        6.0
      );
      darkSoft = hexWithAlpha(darkAccent, 0.12);
      darkBorder = hexWithAlpha(darkAccent, 0.26);
      darkRing = hexWithAlpha(darkAccent, 0.3);
      darkSelectionBg = hexWithAlpha(darkAccent, 0.2);
      darkBgSelected = hexWithAlpha(darkAccent, 0.13);
    }
  } else {
    // Ink-restrained chroma ceiling so custom HEX inputs stay harmonious on neutral grounds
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

  const familyId = findPaletteFamilyForPreset(resolvedAccent.presetId);
  const semantic = FAMILY_SEMANTIC_STATUS[familyId];
  const semanticCollision = detectSemanticCollision(baseOklch, isMono);
  const lightSwitchThumb = resolveSwitchThumbChecked(lightAccent, isMono);
  const darkSwitchThumb = resolveSwitchThumbChecked(darkAccent, isMono);

  const statusKeys: readonly StatusGroupKey[] = ["success", "warning", "danger", "info", "ai"];
  const lightStatusVars: Record<string, string> = {};
  const darkStatusVars: Record<string, string> = {};
  for (const st of statusKeys) {
    const lg = deriveCalibratedStatusGroup(
      semantic.light[st],
      st,
      "light",
      lightBg,
      lightSurface,
      lightSubtle
    );
    lightStatusVars[`--tone-${st}`] = lg.base;
    lightStatusVars[`--tone-${st}-solid`] = lg.solid;
    lightStatusVars[`--tone-${st}-solid-hover`] = lg.solidHover;
    lightStatusVars[`--tone-${st}-ink`] = lg.ink;
    lightStatusVars[`--tone-${st}-soft`] = lg.soft;
    lightStatusVars[`--tone-${st}-border`] = lg.border;
    lightStatusVars[`--tone-ink-on-${st}`] = lg.onSolid;

    const dg = deriveCalibratedStatusGroup(
      semantic.dark[st],
      st,
      "dark",
      darkBg,
      darkSurface,
      darkSubtle
    );
    darkStatusVars[`--tone-${st}`] = dg.base;
    darkStatusVars[`--tone-${st}-solid`] = dg.solid;
    darkStatusVars[`--tone-${st}-solid-hover`] = dg.solidHover;
    darkStatusVars[`--tone-${st}-ink`] = dg.ink;
    darkStatusVars[`--tone-${st}-soft`] = dg.soft;
    darkStatusVars[`--tone-${st}-border`] = dg.border;
    darkStatusVars[`--tone-ink-on-${st}`] = dg.onSolid;
  }

  const lightVars: Record<string, string> = {
    "--tone-bg": lightBg,
    "--tone-canvas-base": lightBg,
    "--tone-bg-stage": lightStage,
    "--tone-bg-recessed": canvasPreset.light.recessed ?? lightStage,
    "--tone-bg-sidebar": lightSubtle,
    "--tone-bg-subtle": lightSubtle,
    "--tone-bg-muted": hexWithAlpha(canvasPreset.light.ink, 0.05),
    "--tone-bg-surface": lightSurface,
    "--tone-bg-card": lightSurface,
    "--tone-bg-elevated": lightSurface,
    "--tone-bg-popover": canvasPreset.light.popover ?? lightSurface,
    "--tone-bg-input": canvasPreset.light.input ?? lightSurface,
    "--tone-bg-hover": hexWithAlpha(canvasPreset.light.ink, 0.04),
    "--tone-bg-active": hexWithAlpha(canvasPreset.light.ink, 0.08),
    "--tone-bg-bubble": lightStage,
    "--tone-bg-disabled": hexWithAlpha(canvasPreset.light.ink, 0.04),
    "--tone-switch-track": canvasPreset.light.borderStrong,
    "--tone-control-track": hexWithAlpha(canvasPreset.light.ink, 0.055),
    "--tone-rail": hexWithAlpha(canvasPreset.light.ink, 0.065),
    "--tone-rivet": hexWithAlpha(canvasPreset.light.ink, 0.14),
    "--tone-optical-grid-line": hexWithAlpha(canvasPreset.light.ink, 0.08),
    "--tone-grid-line": hexWithAlpha(canvasPreset.light.ink, 0.045),
    "--tone-stage-frame-mark": hexWithAlpha(canvasPreset.light.ink, 0.16),
    ...derivedGlass.lightVars,
    "--tone-glass-bar-bg":
      canvasPreset.id === "neutral"
        ? derivedGlass.lightVars["--tone-glass-bar-bg"]!
        : hexWithAlpha(lightBg, lightBarAlpha),
    "--tone-secondary": lightStage,
    "--tone-secondary-hover": canvasPreset.light.border,
    "--tone-ink-on-secondary": canvasPreset.light.ink,
    "--tone-border": canvasPreset.light.border,
    "--tone-border-subtle": hexWithAlpha(canvasPreset.light.ink, 0.055),
    "--tone-border-control": canvasPreset.light.borderControl ?? canvasPreset.light.borderStrong,
    "--tone-border-strong": canvasPreset.light.borderStrong,
    ...(canvasPreset.light.borderHover
      ? { "--tone-border-hover": canvasPreset.light.borderHover }
      : {}),
    "--tone-ink": canvasPreset.light.ink,
    "--tone-ink-secondary": canvasPreset.light.inkSecondary,
    "--tone-ink-muted": canvasPreset.light.inkMuted,
    "--tone-ink-faint": canvasPreset.light.inkFaint,
    "--tone-primary": canvasPreset.light.primary,
    "--tone-primary-hover": canvasPreset.light.primaryHover,
    "--tone-ink-on-primary": canvasPreset.light.onPrimary,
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
    "--tone-switch-thumb-checked": lightSwitchThumb.bg,
    "--tone-switch-thumb-checked-shadow": lightSwitchThumb.shadow,
    "--tone-bg-selected": lightBgSelected,
    "--tone-ring": lightRing,
    "--tone-selection-bg": lightSelectionBg,
    ...lightStatusVars,
    "--tone-chart-4": lightAccent,
    ...buildRadiusVars(radius),
    ...buildFontSizeVars(fontSize),
    ...(density !== "default" ? DENSITY_TOKEN_SETS[density] : {}),
    ...buildFontWeightVars(fontWeight),
  };

  const darkVars: Record<string, string> = {
    "--tone-bg": darkBg,
    "--tone-canvas-base": darkBg,
    "--tone-bg-stage": darkStage,
    "--tone-bg-recessed": canvasPreset.dark.recessed ?? darkSubtle,
    "--tone-bg-sidebar": darkSubtle,
    "--tone-bg-subtle": darkSubtle,
    "--tone-bg-muted": hexWithAlpha(canvasPreset.dark.ink, 0.08),
    "--tone-bg-surface": darkSurface,
    "--tone-bg-card": darkSurface,
    "--tone-bg-elevated": darkStage,
    "--tone-bg-popover": canvasPreset.dark.popover ?? darkSurface,
    "--tone-bg-input": canvasPreset.dark.input ?? darkSubtle,
    "--tone-bg-hover": hexWithAlpha(canvasPreset.dark.ink, 0.065),
    "--tone-bg-active": hexWithAlpha(canvasPreset.dark.ink, 0.11),
    "--tone-bg-bubble": canvasPreset.dark.popover ?? darkSurface,
    "--tone-bg-disabled": hexWithAlpha(canvasPreset.dark.ink, 0.045),
    "--tone-switch-track": canvasPreset.dark.borderStrong,
    "--tone-control-track": hexWithAlpha(canvasPreset.dark.ink, 0.08),
    "--tone-control-thumb": darkStage,
    "--tone-rail": hexWithAlpha(canvasPreset.dark.ink, 0.08),
    "--tone-rivet": hexWithAlpha(canvasPreset.dark.ink, 0.16),
    "--tone-optical-grid-line": hexWithAlpha(canvasPreset.dark.ink, 0.09),
    "--tone-grid-line": hexWithAlpha(canvasPreset.dark.ink, 0.055),
    "--tone-stage-frame-mark": hexWithAlpha(canvasPreset.dark.ink, 0.2),
    ...derivedGlass.darkVars,
    "--tone-glass-bar-bg":
      canvasPreset.id === "neutral"
        ? derivedGlass.darkVars["--tone-glass-bar-bg"]!
        : hexWithAlpha(darkBg, darkBarAlpha),
    "--tone-secondary": darkStage,
    "--tone-secondary-hover": canvasPreset.dark.borderStrong,
    "--tone-ink-on-secondary": canvasPreset.dark.ink,
    "--tone-border": canvasPreset.dark.border,
    "--tone-border-subtle": hexWithAlpha(canvasPreset.dark.ink, 0.06),
    "--tone-border-control": canvasPreset.dark.borderControl ?? canvasPreset.dark.borderStrong,
    "--tone-border-strong": canvasPreset.dark.borderStrong,
    ...(canvasPreset.dark.borderHover
      ? { "--tone-border-hover": canvasPreset.dark.borderHover }
      : {}),
    "--tone-ink": canvasPreset.dark.ink,
    "--tone-ink-secondary": canvasPreset.dark.inkSecondary,
    "--tone-ink-muted": canvasPreset.dark.inkMuted,
    "--tone-ink-faint": canvasPreset.dark.inkFaint,
    "--tone-primary": canvasPreset.dark.primary,
    "--tone-primary-hover": canvasPreset.dark.primaryHover,
    "--tone-ink-on-primary": canvasPreset.dark.onPrimary,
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
    "--tone-switch-thumb-checked": darkSwitchThumb.bg,
    "--tone-switch-thumb-checked-shadow": darkSwitchThumb.shadow,
    "--tone-bg-selected": darkBgSelected,
    "--tone-ring": darkRing,
    "--tone-selection-bg": darkSelectionBg,
    ...darkStatusVars,
    "--tone-chart-4": darkAccent,
  };

  const scaleMeta = [
    fontSize !== "15" ? `size=${fontSize}px` : "",
    density !== "default" ? `density=${density}` : "",
    fontWeight !== "normal" ? `weight=${fontWeight}` : "",
    radius !== "md" ? `radius=${radius}` : "",
    glass !== DEFAULT_TONE_GLASS ? `glass=${glass}%` : "",
  ]
    .filter(Boolean)
    .join(", ");
  const radiusPreset = TONE_RADIUS_PRESETS.find((r) => r.id === radius) ?? TONE_RADIUS_PRESETS[2]!;
  const css = formatScopedThemeCss(
    `/* Tone UI · OKLCH Theme Override (accent=${resolvedAccent.hex}, canvas=${canvasPreset.id}, font=${fontPreset.id}, family=${familyId}${scaleMeta ? `, ${scaleMeta}` : ""}) */`,
    lightVars,
    darkVars,
    fontPreset,
    radiusPreset,
    density
  );

  return {
    accentInput: config.accent ?? "obsidian",
    accentHex: resolvedAccent.hex,
    canvasId: canvasPreset.id,
    fontId: fontPreset.id,
    fontSize,
    density,
    fontWeight,
    radius,
    glass,
    familyId,
    presetId: resolvedAccent.presetId,
    isMono,
    oklch: baseOklch,
    lightVars,
    darkVars,
    css,
    semanticCollision,
    wcag: {
      lightSolid: computeWcagContrast(lightOnAccent, lightSolid),
      lightInk: computeWcagContrast(lightInk, lightBg),
      darkSolid: computeWcagContrast(darkOnAccent, darkSolid),
      darkInk: computeWcagContrast(darkInk, darkBg),
    },
    apca: {
      lightSolidLc: computeApcaLc(lightOnAccent, lightSolid),
      lightInkLc: computeApcaLc(lightInk, lightBg),
      darkSolidLc: computeApcaLc(darkOnAccent, darkSolid),
      darkInkLc: computeApcaLc(darkInk, darkBg),
    },
  };
}
