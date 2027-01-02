/* ==========================================================================
 * Tone UI v1.0 — Zero-Dependency Browser Runtime Visual Inspector
 * Inspects live DOM + computed styles across any stack (React, Vue, Svelte,
 * plain HTML, Django, Rails, Laravel, PHP) with zero Node/CLI required.
 * ========================================================================== */

import { TONE_UI_VERSION } from "@tonenote/core";

export const TONE_INSPECTOR_VERSION = TONE_UI_VERSION;
export const INSPECTOR_ROOT_ATTR = "data-tone-inspector-root";

export type ToneInspectorSeverity = "error" | "warning";

export type ToneInspectorRuleId =
  | "TONE-VIS-TOKENS"
  | "TONE-VIS-FONT"
  | "TONE-VIS-CONTRAST"
  | "TONE-VIS-TYPOGRAPHY"
  | "TONE-VIS-NESTED-CARD"
  | "TONE-VIS-RAW-CONTROL"
  | "TONE-VIS-OVERFLOW"
  | "TONE-VIS-DARK-ELEVATION"
  | "TONE-VIS-STATUS-SLOP"
  | "TONE-VIS-WEIGHT-BALANCE"
  | "TONE-VIS-STUCK"
  | "TONE-VIS-MOBILE-ERGONOMICS"
  | "TONE-VIS-DIALOG-ACTIONS"
  | "TONE-VIS-TRACK-PROPORTION"
  | "TONE-VIS-TIGHT-LEADING"
  | "TONE-VIS-BILINGUAL-LEAK"
  | "TONE-VIS-G2";

export const TONE_INSPECTOR_RULE_IDS: readonly ToneInspectorRuleId[] = [
  "TONE-VIS-TOKENS",
  "TONE-VIS-FONT",
  "TONE-VIS-CONTRAST",
  "TONE-VIS-TYPOGRAPHY",
  "TONE-VIS-NESTED-CARD",
  "TONE-VIS-RAW-CONTROL",
  "TONE-VIS-OVERFLOW",
  "TONE-VIS-DARK-ELEVATION",
  "TONE-VIS-STATUS-SLOP",
  "TONE-VIS-WEIGHT-BALANCE",
  "TONE-VIS-STUCK",
  "TONE-VIS-MOBILE-ERGONOMICS",
  "TONE-VIS-DIALOG-ACTIONS",
  "TONE-VIS-TRACK-PROPORTION",
  "TONE-VIS-TIGHT-LEADING",
  "TONE-VIS-BILINGUAL-LEAK",
  "TONE-VIS-G2",
];

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface ToneInspectorIssue {
  id: string;
  ruleId: ToneInspectorRuleId;
  severity: ToneInspectorSeverity;
  message: string;
  suggestion: string;
  selector: string;
  measured?: string;
  expected?: string;
  element?: Element;
}

export interface ToneTokenResolutionSummary {
  bg: string;
  surface: string;
  ink: string;
  resolved: boolean;
  missing: string[];
}

export interface ToneInspectorReport {
  version: string;
  timestamp: string;
  url: string;
  title: string;
  mode: "light" | "dark";
  viewport: { width: number; height: number };
  score: number;
  grade: "aligned" | "polish" | "off-system";
  errorCount: number;
  warningCount: number;
  tokens: ToneTokenResolutionSummary;
  issues: ToneInspectorIssue[];
}

export interface ToneInspectorOptions {
  /** Override document to inspect (defaults to global `document`). */
  doc?: Document;
  /** Override window reference (defaults to `doc.defaultView ?? window`). */
  win?: Window;
  /** Maximum DOM elements sampled for per-node checks (prevents stalls on huge pages). */
  maxElements?: number;
  /** Skip bounding-box geometry filtering (useful for jsdom/happy-dom unit tests). */
  includeZeroSizeElements?: boolean;
  /** Attach live DOM element references to each issue (default `true`; set `false` for pure JSON / CDP serialization). */
  includeElementRefs?: boolean;
}

export interface ToneInspectorHandle {
  readonly version: string;
  scan: () => ToneInspectorReport;
  report: () => ToneInspectorReport;
  toggleHighlights: (visible?: boolean) => boolean;
  formatMarkdown: (report?: ToneInspectorReport) => string;
  copyReport: () => Promise<boolean>;
  destroy: () => void;
}

// ============================================================================
// 1. Pure Color, Compositing & WCAG 2.1 Math Helpers
// ============================================================================

const NAMED_COLORS: Record<string, RgbaColor> = {
  transparent: { r: 0, g: 0, b: 0, a: 0 },
  black: { r: 0, g: 0, b: 0, a: 1 },
  white: { r: 255, g: 255, b: 255, a: 1 },
  gray: { r: 128, g: 128, b: 128, a: 1 },
  grey: { r: 128, g: 128, b: 128, a: 1 },
  silver: { r: 192, g: 192, b: 192, a: 1 },
  red: { r: 255, g: 0, b: 0, a: 1 },
  blue: { r: 0, g: 0, b: 255, a: 1 },
  green: { r: 0, g: 128, b: 0, a: 1 },
};

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function clampAlpha(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function hueToChannel(p: number, q: number, tInput: number): number {
  let t = tInput;
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}

function linearToSrgbByte(linear: number): number {
  const clamped = Math.max(0, Math.min(1, linear));
  const srgb = clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return clampByte(srgb * 255);
}

function srgbToLinear(c: number): number {
  const clamped = Math.max(0, Math.min(1, c));
  return clamped <= 0.04045 ? clamped / 12.92 : Math.pow((clamped + 0.055) / 1.055, 2.4);
}

function oklabToRgba(L: number, a: number, b: number, alpha: number): RgbaColor {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  const rLin = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return {
    r: linearToSrgbByte(rLin),
    g: linearToSrgbByte(gLin),
    b: linearToSrgbByte(bLin),
    a: clampAlpha(alpha),
  };
}

function parseCssAngleDeg(token: string): number | null {
  if (token === "none") return 0;
  const match = token.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?$/i);
  if (!match) return null;
  const val = Number.parseFloat(match[1]!);
  if (!Number.isFinite(val)) return null;
  const unit = (match[2] ?? "deg").toLowerCase();
  if (unit === "rad") return (val * 180) / Math.PI;
  if (unit === "grad") return val * 0.9;
  if (unit === "turn") return val * 360;
  return val;
}

function parseUnitOrPct(token: string, pctScale: number): number | null {
  if (token === "none") return 0;
  const isPct = token.endsWith("%");
  const num = Number.parseFloat(isPct ? token.slice(0, -1) : token);
  if (!Number.isFinite(num)) return null;
  return isPct ? (num / 100) * pctScale : num;
}

function parseAlphaToken(token: string | undefined): number | null {
  if (token === undefined) return 1;
  if (token === "none") return 0;
  const isPct = token.endsWith("%");
  const num = Number.parseFloat(isPct ? token.slice(0, -1) : token);
  if (!Number.isFinite(num)) return null;
  return clampAlpha(isPct ? num / 100 : num);
}

let offscreenColorCtx: CanvasRenderingContext2D | null | undefined;
const CSS_COLOR_CACHE_LIMIT = 512;
const cssColorCache = new Map<string, RgbaColor | null>();

export function clearCssColorCache(): void {
  cssColorCache.clear();
  offscreenColorCtx = undefined;
}

function cacheColorResult(key: string, value: RgbaColor | null): RgbaColor | null {
  if (cssColorCache.size >= CSS_COLOR_CACHE_LIMIT) {
    cssColorCache.clear();
  }
  cssColorCache.set(key, value ? { ...value } : null);
  return value ? { ...value } : null;
}

function parseCssColorViaCanvas(raw: string): RgbaColor | null {
  if (typeof document === "undefined") return null;
  if (offscreenColorCtx === undefined) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      offscreenColorCtx = canvas.getContext("2d", { willReadFrequently: true });
    } catch {
      offscreenColorCtx = null;
    }
  }
  const ctx = offscreenColorCtx;
  if (!ctx) return null;
  try {
    // Reject invalid CSS colors by probing against two distinct sentinel fillStyles.
    ctx.fillStyle = "#010203";
    ctx.fillStyle = raw;
    const probeA = ctx.fillStyle;
    if (probeA === "#010203") {
      ctx.fillStyle = "#040506";
      ctx.fillStyle = raw;
      if (ctx.fillStyle === "#040506") return null;
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    return {
      r: data[0] ?? 0,
      g: data[1] ?? 0,
      b: data[2] ?? 0,
      a: clampAlpha((data[3] ?? 255) / 255),
    };
  } catch {
    return null;
  }
}

export function parseCssColor(raw: string | null | undefined): RgbaColor | null {
  if (!raw) return null;
  const clean = raw.trim().toLowerCase();
  if (!clean) return null;

  if (cssColorCache.has(clean)) {
    const cached = cssColorCache.get(clean) ?? null;
    return cached ? { ...cached } : null;
  }

  const named = NAMED_COLORS[clean];
  if (named) return cacheColorResult(clean, named);

  if (clean.startsWith("#")) {
    const hex = clean.slice(1);
    if (!/^[0-9a-f]+$/.test(hex)) return cacheColorResult(clean, null);
    if (hex.length === 3 || hex.length === 4) {
      const r = Number.parseInt(hex[0]! + hex[0]!, 16);
      const g = Number.parseInt(hex[1]! + hex[1]!, 16);
      const b = Number.parseInt(hex[2]! + hex[2]!, 16);
      const a = hex.length === 4 ? Number.parseInt(hex[3]! + hex[3]!, 16) / 255 : 1;
      return cacheColorResult(clean, { r, g, b, a });
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
      return cacheColorResult(clean, { r, g, b, a });
    }
    return cacheColorResult(clean, null);
  }

  const rgbMatch = clean.match(
    /^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/
  );
  if (rgbMatch) {
    const r =
      rgbMatch[2] === "%" ? (Number.parseFloat(rgbMatch[1]!) / 100) * 255 : Number(rgbMatch[1]);
    const g =
      rgbMatch[4] === "%" ? (Number.parseFloat(rgbMatch[3]!) / 100) * 255 : Number(rgbMatch[3]);
    const b =
      rgbMatch[6] === "%" ? (Number.parseFloat(rgbMatch[5]!) / 100) * 255 : Number(rgbMatch[5]);
    const a =
      rgbMatch[7] !== undefined
        ? rgbMatch[8] === "%"
          ? Number.parseFloat(rgbMatch[7]) / 100
          : Number.parseFloat(rgbMatch[7])
        : 1;
    if ([r, g, b, a].some((v) => Number.isNaN(v))) return cacheColorResult(clean, null);
    return cacheColorResult(clean, {
      r: clampByte(r),
      g: clampByte(g),
      b: clampByte(b),
      a: clampAlpha(a),
    });
  }

  const hslMatch = clean.match(
    /^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/
  );
  if (hslMatch) {
    const h = (((Number.parseFloat(hslMatch[1]!) % 360) + 360) % 360) / 360;
    const s = Number.parseFloat(hslMatch[2]!) / 100;
    const l = Number.parseFloat(hslMatch[3]!) / 100;
    const a =
      hslMatch[4] !== undefined
        ? hslMatch[5] === "%"
          ? Number.parseFloat(hslMatch[4]) / 100
          : Number.parseFloat(hslMatch[4])
        : 1;
    if ([h, s, l, a].some((v) => Number.isNaN(v))) return cacheColorResult(clean, null);
    let r = l;
    let g = l;
    let b = l;
    if (s !== 0) {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hueToChannel(p, q, h + 1 / 3);
      g = hueToChannel(p, q, h);
      b = hueToChannel(p, q, h - 1 / 3);
    }
    return cacheColorResult(clean, {
      r: clampByte(r * 255),
      g: clampByte(g * 255),
      b: clampByte(b * 255),
      a: clampAlpha(a),
    });
  }

  // CSS Color 4: oklch(L C H [/ A]) — serialized by modern browsers for Tailwind CSS v4 palettes
  const oklchMatch = clean.match(
    /^oklch\(\s*([^\s/]+)\s+([^\s/]+)\s+([^\s/]+)(?:\s*\/\s*([^\s/]+))?\s*\)$/
  );
  if (oklchMatch) {
    const L = parseUnitOrPct(oklchMatch[1]!, 1);
    const C = parseUnitOrPct(oklchMatch[2]!, 0.4);
    const H = parseCssAngleDeg(oklchMatch[3]!);
    const A = parseAlphaToken(oklchMatch[4]);
    if (L === null || C === null || H === null || A === null) return cacheColorResult(clean, null);
    const rad = (H * Math.PI) / 180;
    return cacheColorResult(clean, oklabToRgba(L, C * Math.cos(rad), C * Math.sin(rad), A));
  }

  // CSS Color 4: oklab(L a b [/ A])
  const oklabMatch = clean.match(
    /^oklab\(\s*([^\s/]+)\s+([^\s/]+)\s+([^\s/]+)(?:\s*\/\s*([^\s/]+))?\s*\)$/
  );
  if (oklabMatch) {
    const L = parseUnitOrPct(oklabMatch[1]!, 1);
    const a = parseUnitOrPct(oklabMatch[2]!, 0.4);
    const b = parseUnitOrPct(oklabMatch[3]!, 0.4);
    const A = parseAlphaToken(oklabMatch[4]);
    if (L === null || a === null || b === null || A === null) return cacheColorResult(clean, null);
    return cacheColorResult(clean, oklabToRgba(L, a, b, A));
  }

  // CSS Color 4: color(srgb | srgb-linear | display-p3 r g b [/ A])
  const colorFnMatch = clean.match(
    /^color\(\s*(srgb|srgb-linear|display-p3)\s+([^\s/]+)\s+([^\s/]+)\s+([^\s/]+)(?:\s*\/\s*([^\s/]+))?\s*\)$/
  );
  if (colorFnMatch) {
    const space = colorFnMatch[1]!;
    const c1 = parseUnitOrPct(colorFnMatch[2]!, 1);
    const c2 = parseUnitOrPct(colorFnMatch[3]!, 1);
    const c3 = parseUnitOrPct(colorFnMatch[4]!, 1);
    const A = parseAlphaToken(colorFnMatch[5]);
    if (c1 === null || c2 === null || c3 === null || A === null) {
      return cacheColorResult(clean, null);
    }
    if (space === "srgb") {
      return cacheColorResult(clean, {
        r: clampByte(c1 * 255),
        g: clampByte(c2 * 255),
        b: clampByte(c3 * 255),
        a: A,
      });
    }
    if (space === "srgb-linear") {
      return cacheColorResult(clean, {
        r: linearToSrgbByte(c1),
        g: linearToSrgbByte(c2),
        b: linearToSrgbByte(c3),
        a: A,
      });
    }
    // display-p3 -> linear Display-P3 -> linear sRGB -> gamma sRGB
    const rP3 = srgbToLinear(c1);
    const gP3 = srgbToLinear(c2);
    const bP3 = srgbToLinear(c3);
    const rLin = 1.2249401763 * rP3 - 0.2249401763 * gP3;
    const gLin = -0.0420569547 * rP3 + 1.0420569547 * gP3;
    const bLin = -0.0196375546 * rP3 - 0.0786360456 * gP3 + 1.0982736002 * bP3;
    return cacheColorResult(clean, {
      r: linearToSrgbByte(rLin),
      g: linearToSrgbByte(gLin),
      b: linearToSrgbByte(bLin),
      a: A,
    });
  }

  const canvasParsed = parseCssColorViaCanvas(clean);
  return canvasParsed ? cacheColorResult(clean, canvasParsed) : null;
}

function toHexByte(n: number): string {
  return clampByte(n).toString(16).padStart(2, "0");
}

export function rgbaToHex(c: RgbaColor): string {
  return `#${toHexByte(c.r)}${toHexByte(c.g)}${toHexByte(c.b)}`;
}

export function compositeRgbaOver(fg: RgbaColor, bg: RgbaColor): RgbaColor {
  if (fg.a >= 0.999) return { r: fg.r, g: fg.g, b: fg.b, a: 1 };
  const a = clampAlpha(fg.a);
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function linearizeChannel(byte: number): number {
  const s = clampByte(byte) / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function computeRelativeLuminance(c: RgbaColor): number {
  return (
    0.2126 * linearizeChannel(c.r) + 0.7152 * linearizeChannel(c.g) + 0.0722 * linearizeChannel(c.b)
  );
}

export function computeContrastRatio(a: RgbaColor, b: RgbaColor): number {
  const la = computeRelativeLuminance(a);
  const lb = computeRelativeLuminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function isLargeText(fontSizePx: number, fontWeight: number): boolean {
  return fontSizePx >= 24 || (fontSizePx >= 18.66 && fontWeight >= 700);
}

export function rgbToHsl(c: RgbaColor): { h: number; s: number; l: number } {
  const r = clampByte(c.r) / 255;
  const g = clampByte(c.g) / 255;
  const b = clampByte(c.b) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) *
    60;
  return { h, s, l };
}

export function isChromaticColor(c: RgbaColor | null, minS = 0.22): boolean {
  if (!c || c.a < 0.05) return false;
  const chroma = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
  if (chroma < 24) return false;
  const { s, l } = rgbToHsl(c);
  if (l < 0.22 && chroma < 48) return false;
  return s >= minS && l > 0.08 && l < 0.94;
}

function isRedHue(h: number): boolean {
  return h <= 20 || h >= 340;
}

function isAlertDotHue(h: number): boolean {
  return h <= 45 || h >= 340;
}

function isNormalTintColor(c: RgbaColor | null, minS = 0.22): boolean {
  return Boolean(c && isChromaticColor(c, minS) && !isRedHue(rgbToHsl(c).h));
}

function rgbLightness(c: RgbaColor): number {
  return (Math.max(c.r, c.g, c.b) + Math.min(c.r, c.g, c.b)) / 510;
}

// ============================================================================
// 2. Pure Rule Analyzers (Exported for Unit Testing)
// ============================================================================

const BANNED_PRIMARY_FONTS = new Set([
  "serif",
  "ui-serif",
  "times",
  "times new roman",
  "georgia",
  "cambria",
  "palatino",
  "palatino linotype",
  "garamond",
  "baskerville",
  "simsun",
  "nsimsun",
  "宋体",
  "songti sc",
  "stsong",
  "fangsong",
  "kaiti",
  "arial",
  "comic sans ms",
  "cal sans",
]);

const MONOSPACE_FONTS = new Set([
  "tone mono",
  "ibm plex mono",
  "ui-monospace",
  "sfmono-regular",
  "menlo",
  "monaco",
  "consolas",
  "monospace",
  "jetbrains mono",
  "fira code",
]);

export interface FontStackAnalysis {
  banned: boolean;
  primaryFamily: string;
  matchedBanned?: string;
  isMonospace: boolean;
}

export function analyzeFontFamily(fontFamily: string): FontStackAnalysis {
  const tokens = fontFamily
    .split(",")
    .map((part) => part.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
  const primaryRaw = tokens[0] ?? "";
  const primaryLower = primaryRaw.toLowerCase();

  if (!primaryLower) {
    return { banned: false, primaryFamily: "", isMonospace: false };
  }
  if (MONOSPACE_FONTS.has(primaryLower)) {
    return { banned: false, primaryFamily: primaryRaw, isMonospace: true };
  }
  if (BANNED_PRIMARY_FONTS.has(primaryLower)) {
    return {
      banned: true,
      primaryFamily: primaryRaw,
      matchedBanned: primaryRaw,
      isMonospace: false,
    };
  }
  // Catch Songti / SimSun / Times variants even with foundry suffixes
  if (/(?:^|\b)(?:times new roman|simsun|nsimsun|songti|stsong|cal sans)\b/i.test(primaryLower)) {
    return {
      banned: true,
      primaryFamily: primaryRaw,
      matchedBanned: primaryRaw,
      isMonospace: false,
    };
  }

  return { banned: false, primaryFamily: primaryRaw, isMonospace: false };
}

export interface TypographyAnalysisInput {
  fontSizePx: number;
  fontWeight: number;
  textTransform: string;
  letterSpacingPx: number;
}

export interface TypographyFinding {
  kind: "micro-font-size" | "heavy-weight" | "micro-uppercase-eyebrow";
  severity: ToneInspectorSeverity;
  message: string;
  measured: string;
  expected: string;
  suggestion: string;
}

export function analyzeTypography(input: TypographyAnalysisInput): TypographyFinding[] {
  const findings: TypographyFinding[] = [];
  const { fontSizePx, fontWeight, textTransform, letterSpacingPx } = input;

  if (Number.isFinite(fontSizePx) && fontSizePx > 0 && fontSizePx < 11.9) {
    findings.push({
      kind: "micro-font-size",
      severity: "error",
      message: `Visible text renders at ${fontSizePx.toFixed(1)}px, below Tone UI's 12px floor`,
      measured: `${fontSizePx.toFixed(1)}px`,
      expected: ">= 12px (--tone-text-xs / --tone-text-sm)",
      suggestion:
        "Raise font-size to at least 12px (--tone-text-xs) or 13px (--tone-text-sm) for captions/metadata.",
    });
  }

  if (Number.isFinite(fontWeight) && fontWeight >= 700) {
    findings.push({
      kind: "heavy-weight",
      severity: "error",
      message: `Heavy font-weight ${fontWeight} breaks Tone UI's 400 / 500 / 600 weight charter`,
      measured: String(fontWeight),
      expected: "400, 500, or 600",
      suggestion:
        "Use font-weight 600 (--tone-weight-semibold) for headings/emphasis, never >= 700.",
    });
  }

  if (
    textTransform.toLowerCase() === "uppercase" &&
    Number.isFinite(fontSizePx) &&
    fontSizePx > 0 &&
    fontSizePx <= 14.5 &&
    Number.isFinite(letterSpacingPx) &&
    letterSpacingPx >= 0.5
  ) {
    findings.push({
      kind: "micro-uppercase-eyebrow",
      severity: "error",
      message: `Micro uppercase tracked eyebrow (${fontSizePx.toFixed(1)}px, letter-spacing ${letterSpacingPx.toFixed(2)}px)`,
      measured: `${fontSizePx.toFixed(1)}px uppercase tracking ${letterSpacingPx.toFixed(2)}px`,
      expected: "Normal-case --tone-text-sm (13px) with neutral tracking",
      suggestion:
        "Remove uppercase + wide letter-spacing; use .tone-eyebrow or sentence-case --tone-text-sm (13px) font-medium.",
    });
  }

  return findings;
}

export function parseFontWeight(raw: string | null | undefined): number {
  if (!raw) return 400;
  const clean = raw.trim().toLowerCase();
  if (clean === "normal") return 400;
  if (clean === "bold") return 700;
  const n = Number.parseFloat(clean);
  return Number.isFinite(n) ? n : 400;
}

export function parsePx(raw: string | null | undefined): number {
  if (!raw) return 0;
  const clean = raw.trim().toLowerCase();
  if (clean === "normal" || clean === "auto" || clean === "none") return 0;
  const n = Number.parseFloat(clean);
  return Number.isFinite(n) ? n : 0;
}

export type FourSideBorderStyle = Pick<
  CSSStyleDeclaration,
  "borderTopWidth" | "borderTopStyle" | "borderTopColor"
> &
  Partial<
    Pick<
      CSSStyleDeclaration,
      | "borderRightWidth"
      | "borderRightStyle"
      | "borderRightColor"
      | "borderBottomWidth"
      | "borderBottomStyle"
      | "borderBottomColor"
      | "borderLeftWidth"
      | "borderLeftStyle"
      | "borderLeftColor"
    >
  >;

function isVisibleBorderSide(
  widthRaw: string | undefined,
  styleRaw: string | undefined,
  colorRaw: string | undefined
): boolean {
  const bw = parsePx(widthRaw);
  const bStyle = (styleRaw ?? "").trim().toLowerCase();
  if (!(bw >= 0.5) || bStyle === "" || bStyle === "none" || bStyle === "hidden") {
    return false;
  }
  const bColor = parseCssColor(colorRaw);
  return bColor === null || bColor.a >= 0.08;
}

export function hasAllFourVisibleBorders(style: FourSideBorderStyle): boolean {
  const hasOtherSides =
    style.borderRightWidth !== undefined ||
    style.borderBottomWidth !== undefined ||
    style.borderLeftWidth !== undefined;
  if (!hasOtherSides) {
    return isVisibleBorderSide(style.borderTopWidth, style.borderTopStyle, style.borderTopColor);
  }
  return (
    isVisibleBorderSide(style.borderTopWidth, style.borderTopStyle, style.borderTopColor) &&
    isVisibleBorderSide(style.borderRightWidth, style.borderRightStyle, style.borderRightColor) &&
    isVisibleBorderSide(
      style.borderBottomWidth,
      style.borderBottomStyle,
      style.borderBottomColor
    ) &&
    isVisibleBorderSide(style.borderLeftWidth, style.borderLeftStyle, style.borderLeftColor)
  );
}

const SHADOW_COLOR_TOKEN_RE =
  /(?:rgba?|hsla?|oklch|oklab|lch|lab|hwb|color)\([^)]+\)|#[0-9a-f]{3,8}\b/i;

export function hasVisibleBoxShadow(boxShadowRaw: string | null | undefined): boolean {
  const shadow = (boxShadowRaw ?? "").trim();
  if (!shadow || shadow.toLowerCase() === "none") return false;
  const layers = shadow.split(/,(?![^(]*\))/);
  for (const layer of layers) {
    const isInset = /\binset\b/i.test(layer);
    const colorMatch = layer.match(SHADOW_COLOR_TOKEN_RE);
    if (!colorMatch) continue;
    const parsedColor = parseCssColor(colorMatch[0]);
    if (!parsedColor || parsedColor.a < 0.06) continue;
    const stripped = layer.replace(colorMatch[0], " ").replace(/\binset\b/gi, " ");
    const numTokens = stripped.match(/-?(?:\d+\.?\d*|\.\d+)(?:px)?/g) ?? [];
    const nums = numTokens.map((tok) => Number.parseFloat(tok)).filter((n) => Number.isFinite(n));
    if (!nums.some((n) => Math.abs(n) >= 0.5)) continue;
    if (isInset) {
      const [ox = 0, oy = 0, blur = 0, spread = 0] = nums;
      // Exempt single-edge 1px inset hairlines and dark-mode --tone-specular-top rims
      if (blur === 0 && spread === 0 && (ox !== 0) !== (oy !== 0)) continue;
    }
    return true;
  }
  return false;
}

export function hasVisibleBorderOrShadow(
  style: FourSideBorderStyle & Pick<CSSStyleDeclaration, "boxShadow">
): boolean {
  return hasAllFourVisibleBorders(style) || hasVisibleBoxShadow(style.boxShadow);
}

export function isCardLikeElement(
  el: Element,
  style: FourSideBorderStyle &
    Pick<CSSStyleDeclaration, "borderTopLeftRadius" | "paddingTop" | "boxShadow">
): boolean {
  if (el.classList.contains("tone-card") || el.getAttribute("data-slot") === "card") {
    return true;
  }
  if (el.classList.contains("card") || el.getAttribute("data-card") === "true") {
    return true;
  }
  const tag = el.tagName.toLowerCase();
  if (tag !== "div" && tag !== "section" && tag !== "article") {
    return false;
  }
  const radius = parsePx(style.borderTopLeftRadius);
  const pad = parsePx(style.paddingTop);
  return hasAllFourVisibleBorders(style) && radius >= 6 && pad >= 8;
}

const TONE_CONTROL_CLASS_RE =
  /\btone-(?:btn|input|textarea|select|switch|checkbox|radio|slider|tabs-trigger|accordion-trigger|segmented-item|menu-item|pagination-item)\b/;

const RAW_UA_BUTTON_BGS = new Set(["#efefef", "#f0f0f0", "#e5e5e5", "#d4d0c8", "#c0c0c0"]);

export function isUnstyledNativeControl(
  el: Element,
  style: Pick<
    CSSStyleDeclaration,
    | "borderTopLeftRadius"
    | "backgroundColor"
    | "fontFamily"
    | "paddingLeft"
    | "paddingTop"
    | "minHeight"
    | "height"
  >,
  hasToneAppFloor: boolean
): boolean {
  const tag = el.tagName.toLowerCase();
  if (tag !== "button" && tag !== "input" && tag !== "select" && tag !== "textarea") {
    return false;
  }
  if (tag === "input") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (type === "hidden" || type === "checkbox" || type === "radio" || type === "range") {
      return false;
    }
  }

  const classAttr = el.getAttribute("class") || "";
  if (TONE_CONTROL_CLASS_RE.test(classAttr) || el.hasAttribute("data-slot")) {
    return false;
  }
  if (hasToneAppFloor && el.closest(".tone-app") !== null) {
    return false;
  }

  const radius = parsePx(style.borderTopLeftRadius);
  const bg = parseCssColor(style.backgroundColor);
  const bgHex = bg && bg.a >= 0.9 ? rgbaToHex(bg) : "";
  const fontCheck = analyzeFontFamily(style.fontFamily || "");
  const padLeft = parsePx(style.paddingLeft);
  const minH = Math.max(parsePx(style.minHeight), parsePx(style.height));

  if (bgHex && RAW_UA_BUTTON_BGS.has(bgHex) && radius < 4) {
    return true;
  }
  if (fontCheck.banned && radius < 4) {
    return true;
  }
  if (radius < 4 && padLeft < 8 && minH < 28) {
    return true;
  }
  return false;
}

export interface DarkElevationCheckResult {
  monotonic: boolean;
  checked: boolean;
  details?: string;
}

export function checkDarkElevationLadder(tokens: {
  bg?: string;
  recessed?: string;
  subtle?: string;
  surface?: string;
  popover?: string;
  elevated?: string;
}): DarkElevationCheckResult {
  const parsed = {
    bg: parseCssColor(tokens.bg),
    recessed: parseCssColor(tokens.recessed),
    subtle: parseCssColor(tokens.subtle),
    surface: parseCssColor(tokens.surface),
    popover: parseCssColor(tokens.popover),
    elevated: parseCssColor(tokens.elevated),
  };

  if (
    !parsed.bg ||
    !parsed.recessed ||
    !parsed.subtle ||
    !parsed.surface ||
    !parsed.popover ||
    !parsed.elevated
  ) {
    return { monotonic: true, checked: false };
  }

  const lBg = computeRelativeLuminance(parsed.bg);
  const lRec = computeRelativeLuminance(parsed.recessed);
  const lSub = computeRelativeLuminance(parsed.subtle);
  const lSur = computeRelativeLuminance(parsed.surface);
  const lPop = computeRelativeLuminance(parsed.popover);
  const lElv = computeRelativeLuminance(parsed.elevated);

  const monotonic = lBg < lRec && lRec <= lSub && lSub < lSur && lSur < lPop && lPop <= lElv;
  return {
    monotonic,
    checked: true,
    details: `bg=${rgbaToHex(parsed.bg)} < recessed=${rgbaToHex(parsed.recessed)} <= subtle=${rgbaToHex(parsed.subtle)} < surface=${rgbaToHex(parsed.surface)} < popover=${rgbaToHex(parsed.popover)} <= elevated=${rgbaToHex(parsed.elevated)}`,
  };
}

function isRoundCornerShape(cs: string): boolean {
  return cs === "round" || cs === "superellipse(1)";
}

const RULE_SCORING_BUDGET: Record<
  ToneInspectorRuleId,
  { errorPenalty: number; warningPenalty: number; cap: number }
> = {
  "TONE-VIS-TOKENS": { errorPenalty: 25, warningPenalty: 12, cap: 25 },
  "TONE-VIS-FONT": { errorPenalty: 12, warningPenalty: 6, cap: 18 },
  "TONE-VIS-CONTRAST": { errorPenalty: 8, warningPenalty: 4, cap: 24 },
  "TONE-VIS-TYPOGRAPHY": { errorPenalty: 6, warningPenalty: 3, cap: 18 },
  "TONE-VIS-NESTED-CARD": { errorPenalty: 8, warningPenalty: 6, cap: 12 },
  "TONE-VIS-RAW-CONTROL": { errorPenalty: 6, warningPenalty: 5, cap: 15 },
  "TONE-VIS-OVERFLOW": { errorPenalty: 12, warningPenalty: 6, cap: 12 },
  "TONE-VIS-DARK-ELEVATION": { errorPenalty: 10, warningPenalty: 5, cap: 16 },
  "TONE-VIS-STATUS-SLOP": { errorPenalty: 6, warningPenalty: 4, cap: 14 },
  "TONE-VIS-WEIGHT-BALANCE": { errorPenalty: 6, warningPenalty: 4, cap: 10 },
  "TONE-VIS-STUCK": { errorPenalty: 10, warningPenalty: 5, cap: 15 },
  "TONE-VIS-MOBILE-ERGONOMICS": { errorPenalty: 8, warningPenalty: 4, cap: 12 },
  "TONE-VIS-DIALOG-ACTIONS": { errorPenalty: 10, warningPenalty: 5, cap: 10 },
  "TONE-VIS-TRACK-PROPORTION": { errorPenalty: 4, warningPenalty: 3, cap: 6 },
  "TONE-VIS-TIGHT-LEADING": { errorPenalty: 4, warningPenalty: 3, cap: 8 },
  "TONE-VIS-BILINGUAL-LEAK": { errorPenalty: 4, warningPenalty: 3, cap: 6 },
  "TONE-VIS-G2": { errorPenalty: 10, warningPenalty: 4, cap: 16 },
};

export function computeAlignmentScore(issues: readonly ToneInspectorIssue[]): number {
  const spentByRule = new Map<ToneInspectorRuleId, number>();

  for (const issue of issues) {
    const budget = RULE_SCORING_BUDGET[issue.ruleId];
    const current = spentByRule.get(issue.ruleId) ?? 0;
    const step = issue.severity === "error" ? budget.errorPenalty : budget.warningPenalty;
    spentByRule.set(issue.ruleId, Math.min(budget.cap, current + step));
  }

  let totalPenalty = 0;
  for (const penalty of spentByRule.values()) {
    totalPenalty += penalty;
  }

  return Math.max(0, Math.min(100, Math.round(100 - totalPenalty)));
}

export function classifyAlignmentGrade(score: number): "aligned" | "polish" | "off-system" {
  if (score >= 90) return "aligned";
  if (score >= 70) return "polish";
  return "off-system";
}

// ============================================================================
// 3. Live DOM Inspection Engine (Pure Core — Zero HUD Side Effects)
// ============================================================================

const SKIPPED_TAGS = new Set([
  "script",
  "style",
  "noscript",
  "template",
  "meta",
  "link",
  "head",
  "title",
  "svg",
  "path",
  "circle",
  "rect",
  "line",
  "polygon",
  "polyline",
  "defs",
  "symbol",
  "option",
  "optgroup",
]);

const NON_TEXT_INPUT_TYPES = new Set([
  "hidden",
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "button",
  "submit",
  "reset",
  "image",
]);

const FRAMED_EXEMPT_INSIDE =
  "table,[role='grid'],[role='treegrid'],dialog,[role='dialog'],[role='alertdialog'],[role='menu'],[role='listbox'],[role='tooltip'],[popover]";
const FIELD_CTRL_SEL =
  "input,select,textarea,[role='textbox'],[role='combobox'],[role='searchbox'],[contenteditable='true']";
const STATUS_EXEMPT_SEL =
  "[role='application'],[class*='leaflet'],[class*='mapboxgl'],[class*='legend'],[class*='chart'],[class*='brand'],.logo,header a,nav a,code,pre,mark,button,[role='button'],a,[data-slot='diff-line'],[data-tone-diff],[data-tone-swatch]";
const STUCK_EXEMPT_SEL =
  "[role='dialog'],[role='tooltip'],[role='menu'],[role='listbox'],[hidden],[aria-hidden='true'],dialog:not([open]),details:not([open]),.tone-collapse[data-open='false'],[data-state='closed'],[data-closed]";
const WEIGHT_EXEMPT_SEL =
  "h1,h2,h3,h4,h5,h6,dt,legend,summary,button,[role='button'],[role='tab'],th,header a,nav a,.logo,[class*='brand'],[data-slot='badge'],.tone-badge";
const DIALOG_CLOSE_SEL =
  ".tone-overlay-close,[data-slot='dialog-close'],[aria-label='Close'],[aria-label='关闭'],[aria-label*='Close dialog'],[aria-label*='关闭弹窗']";

const DOT_CHAR_RE = /^[•●·◦]$/;
const LEADING_DOT_RE = /^[•●·◦]/;
const STATUS_WORD_RE =
  /^(?:运行中|生效中|正常|在线|使用中|已完成|进行中|赏味|养豆|待处理|已暂停|已启用|已关闭|未开始|异常|故障|警告|超时|失败|成功|已同步|部署中|审核中|已归档|待审核|active|online|running|healthy|degraded|normal|enabled|live|ready|open|pending|paused|inactive|done|completed|failed|error|warning|ok|synced|deploying|building|queued|offline|archived)$/i;
const NUMERIC_OR_METRIC_RE = /^[\d\s+\-−–—~.,:/%°$¥€£₩₹▲▼↑↓△▽年月日时分秒天周月]+$/;
const CURRENCY_PREFIX_RE =
  /^(?:[A-Z]{3}|[$¥€£₩₹])\s*[\d,.]+(?:\s*\/\s*[A-Za-z\u4e00-\u9fff]{1,4})?$/i;
const CURRENCY_SUFFIX_RE =
  /^[\d,.]+\s*(?:[A-Z]{3}|[元块天周月年次项条个%]|\/[A-Za-z\u4e00-\u9fff]{1,4})$/i;
const METRIC_NUM_RE =
  /^[+\-~$¥€£₩]?\s*\d[\d,.:/%+\-\s]*([a-zA-Z]{1,4}|小时|分钟|[天分秒次个元万亿倍%°℃])?$/u;
const CJK_CHAR_RE = /[\u4e00-\u9fff]/;
const EN_SENTENCE_RE = /\b[A-Za-z]+(?:['’-][A-Za-z]+)?(?:\s+[A-Za-z]+(?:['’-][A-Za-z]+)?){3,}\b/g;
const EN_FUNC_WORD_RE = /^(?:the|and|of|to|for|with|is|are|your|in|a|an|our|from|that|this)$/i;
const ZERO_WIDTH_RE = /[\u200B-\u200D\uFEFF]/g;

interface BoxLike {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

function matchesSafe(el: Element, selector: string): boolean {
  try {
    return el.matches(selector);
  } catch {
    return false;
  }
}

function closestSafe(el: Element, selector: string): Element | null {
  try {
    return el.closest(selector);
  } catch {
    return null;
  }
}

function isSyntheticDomEnv(win: Window): boolean {
  const ua = win.navigator?.userAgent ?? "";
  return /happy-?dom|jsdom/i.test(ua);
}

function isInspectorOwnedNode(el: Element): boolean {
  return (
    el.hasAttribute(INSPECTOR_ROOT_ATTR) || closestSafe(el, `[${INSPECTOR_ROOT_ATTR}]`) !== null
  );
}

export function describeElementSelector(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (el.id) return `${tag}#${el.id}`;
  const classList = Array.from(el.classList).slice(0, 2);
  if (classList.length > 0) return `${tag}.${classList.join(".")}`;
  const slot = el.getAttribute("data-slot");
  if (slot) return `${tag}[data-slot="${slot}"]`;
  return tag;
}

function hasDirectVisibleText(el: Element): string {
  let out = "";
  for (let i = 0; i < el.childNodes.length; i += 1) {
    const node = el.childNodes[i];
    if (node && node.nodeType === 3) {
      const cleaned = (node.textContent || "").replace(ZERO_WIDTH_RE, "").trim();
      if (cleaned) out += (out ? " " : "") + cleaned;
    }
  }
  return out;
}

function getElementText(el: Element): string {
  const htmlEl = el as HTMLElement;
  const raw =
    typeof htmlEl.innerText === "string" && htmlEl.innerText.length > 0
      ? htmlEl.innerText
      : el.textContent || "";
  return raw.replace(ZERO_WIDTH_RE, "").trim();
}

function isTextFormControl(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  if (tag === "textarea" || tag === "select") return true;
  if (tag === "input") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(type);
  }
  return false;
}

function getBoxWithStyleFallback(
  el: Element,
  cs: CSSStyleDeclaration,
  includeZeroSize: boolean
): BoxLike {
  const r =
    typeof el.getBoundingClientRect === "function"
      ? el.getBoundingClientRect()
      : { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 };
  if (r.width > 0 || r.height > 0 || !includeZeroSize) {
    return {
      left: r.left,
      top: r.top,
      right: r.right,
      bottom: r.bottom,
      width: r.width,
      height: r.height,
    };
  }
  const w = parsePx(cs.width);
  const h = parsePx(cs.height);
  return {
    left: r.left,
    top: r.top,
    right: r.left + w,
    bottom: r.top + h,
    width: w,
    height: h,
  };
}

function isElementVisiblyHidden(
  el: Element,
  style: CSSStyleDeclaration,
  includeZeroSize: boolean
): boolean {
  if (
    el.hasAttribute("hidden") ||
    el.getAttribute("aria-hidden") === "true" ||
    closestSafe(el, "[hidden],[aria-hidden='true']") !== null
  ) {
    return true;
  }
  if (
    style.display === "none" ||
    style.visibility === "hidden" ||
    style.visibility === "collapse"
  ) {
    return true;
  }
  const opacity = Number.parseFloat(style.opacity || "1");
  if (Number.isFinite(opacity) && opacity <= 0.01) {
    return true;
  }
  if (!includeZeroSize && typeof el.getBoundingClientRect === "function") {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 1 && rect.height <= 1) {
      return true;
    }
  }
  return false;
}

function isControlDisabled(el: Element): boolean {
  return (
    el.hasAttribute("disabled") ||
    el.getAttribute("aria-disabled") === "true" ||
    el.getAttribute("data-disabled") === "true" ||
    matchesSafe(el, ":disabled") ||
    closestSafe(el, "[disabled],[aria-disabled='true'],[data-disabled='true'],option") !== null
  );
}

function hasDarkModeAttributes(node: Element | null): boolean {
  if (!node) return false;
  return (
    node.classList.contains("dark") ||
    node.getAttribute("data-theme") === "dark" ||
    node.getAttribute("data-tone-mode") === "dark" ||
    node.getAttribute("data-tn-mode") === "dark"
  );
}

function isDarkModeActive(doc: Document, win: Window): boolean {
  const html = doc.documentElement;
  const body = doc.body;
  if (hasDarkModeAttributes(html) || hasDarkModeAttributes(body)) return true;

  const htmlBg = parseCssColor(win.getComputedStyle(html).backgroundColor);
  if (htmlBg && htmlBg.a >= 0.9 && computeRelativeLuminance(htmlBg) < 0.15) return true;
  if (body) {
    const bodyBg = parseCssColor(win.getComputedStyle(body).backgroundColor);
    if (bodyBg && bodyBg.a >= 0.9 && computeRelativeLuminance(bodyBg) < 0.15) return true;
  }
  return false;
}

function resolveCumulativeOpacity(el: Element, win: Window): number {
  let alpha = 1;
  let cur: Element | null = el;
  while (cur) {
    const op = Number.parseFloat(win.getComputedStyle(cur).opacity || "1");
    if (Number.isFinite(op)) {
      alpha *= clampAlpha(op);
    }
    cur = cur.parentElement;
  }
  return alpha;
}

function getFirstVisibleTextRect(el: Element, doc: Document): BoxLike | null {
  if (typeof doc.createRange !== "function") return null;
  for (let i = 0; i < el.childNodes.length; i += 1) {
    const node = el.childNodes[i];
    if (!node || node.nodeType !== 3) continue;
    const raw = node.textContent || "";
    const trimmed = raw.replace(ZERO_WIDTH_RE, "").trim();
    if (!trimmed) continue;
    const start = raw.search(/\S/);
    if (start < 0) continue;
    try {
      const range = doc.createRange();
      range.setStart(node, start);
      range.setEnd(node, raw.trimEnd().length);
      if (typeof range.getClientRects === "function") {
        const rects = range.getClientRects();
        for (let j = 0; j < rects.length; j += 1) {
          const r = rects[j];
          if (r && r.width > 0 && r.height > 0) {
            return {
              left: r.left,
              top: r.top,
              right: r.right,
              bottom: r.bottom,
              width: r.width,
              height: r.height,
            };
          }
        }
      }
    } catch {
      // Ignore synthetic DOM Range errors
    }
  }
  return null;
}

function isScaledDown(el: Element, win: Window): boolean {
  const MatrixCtor =
    (win as unknown as { DOMMatrixReadOnly?: typeof DOMMatrixReadOnly }).DOMMatrixReadOnly ??
    (typeof DOMMatrixReadOnly !== "undefined" ? DOMMatrixReadOnly : undefined);

  for (let node: Element | null = el; node; node = node.parentElement) {
    const transform = (win.getComputedStyle(node).transform || "").trim();
    if (!transform || transform === "none") continue;
    if (MatrixCtor && /^matrix(?:3d)?\(/i.test(transform)) {
      try {
        const m = new MatrixCtor(transform);
        if (Math.hypot(m.m11, m.m12, m.m13) < 0.999 || Math.hypot(m.m21, m.m22, m.m23) < 0.999) {
          return true;
        }
        continue;
      } catch {
        // Fall through to regex parsing
      }
    }
    const matrix2d = transform.match(
      /matrix\(\s*([^,\s]+)\s*,\s*([^,\s]+)\s*,\s*([^,\s]+)\s*,\s*([^,\s]+)/i
    );
    if (matrix2d) {
      const a = Number.parseFloat(matrix2d[1]!);
      const b = Number.parseFloat(matrix2d[2]!);
      const c = Number.parseFloat(matrix2d[3]!);
      const d = Number.parseFloat(matrix2d[4]!);
      if (
        Number.isFinite(a) &&
        Number.isFinite(b) &&
        Number.isFinite(c) &&
        Number.isFinite(d) &&
        (Math.hypot(a, b) < 0.999 || Math.hypot(c, d) < 0.999)
      ) {
        return true;
      }
    }
    const scaleFn = transform.match(/scale(?:3d)?\(\s*([^,)\s]+)(?:\s*,\s*([^,)\s]+))?/i);
    if (scaleFn) {
      const sx = Number.parseFloat(scaleFn[1]!);
      const sy = scaleFn[2] !== undefined ? Number.parseFloat(scaleFn[2]) : sx;
      if (
        (Number.isFinite(sx) && Math.abs(sx) < 0.999) ||
        (Number.isFinite(sy) && Math.abs(sy) < 0.999)
      ) {
        return true;
      }
    }
    const scaleAxis = transform.match(/scale[XY]\(\s*([^)\s]+)\s*\)/i);
    if (scaleAxis) {
      const s = Number.parseFloat(scaleAxis[1]!);
      if (Number.isFinite(s) && Math.abs(s) < 0.999) return true;
    }
  }
  return false;
}

function getPseudoContainingOrigin(
  node: Element,
  pos: string,
  win: Window,
  doc: Document
): { left: number; top: number } {
  if (pos === "fixed") return { left: 0, top: 0 };
  for (let p: Element | null = node; p && p.nodeType === 1; p = p.parentElement) {
    if (win.getComputedStyle(p).position !== "static") {
      const pr = p.getBoundingClientRect();
      return { left: pr.left, top: pr.top };
    }
  }
  const dr = doc.documentElement?.getBoundingClientRect?.();
  return dr ? { left: dr.left, top: dr.top } : { left: 0, top: 0 };
}

function hasBackgroundImage(raw: string | null | undefined): boolean {
  const clean = (raw ?? "").trim().toLowerCase();
  return (
    clean !== "" &&
    clean !== "none" &&
    clean !== "initial" &&
    clean !== "inherit" &&
    clean !== "unset"
  );
}

function hasPseudoOverlayPlate(
  el: Element,
  rect: BoxLike,
  win: Window,
  doc: Document,
  imageOnly = false
): boolean {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let node: Element | null = el; node && node.nodeType === 1; node = node.parentElement) {
    for (const pseudo of ["::before", "::after"] as const) {
      let ps: CSSStyleDeclaration;
      try {
        ps = win.getComputedStyle(node, pseudo);
      } catch {
        continue;
      }
      if (!ps.content || ps.content === "none" || ps.content === "normal") continue;
      const hasBgImage = hasBackgroundImage(ps.backgroundImage);
      const psBg = parseCssColor(ps.backgroundColor);
      if (!(hasBgImage || (psBg && psBg.a > 0.05))) continue;
      if (imageOnly && !hasBgImage) continue;

      const pw = parsePx(ps.width);
      const ph = parsePx(ps.height);
      if (!(pw >= rect.width * 0.5 && ph >= rect.height * 0.5)) continue;

      const base =
        ps.position === "absolute" || ps.position === "fixed"
          ? getPseudoContainingOrigin(node, ps.position, win, doc)
          : node.getBoundingClientRect();
      const pl = base.left + parsePx(ps.left);
      const pt = base.top + parsePx(ps.top);
      if (cx >= pl && cx <= pl + pw && cy >= pt && cy <= pt + ph) {
        return true;
      }
    }
    const ownBg = parseCssColor(win.getComputedStyle(node).backgroundColor);
    if (ownBg && ownBg.a >= 0.99) break;
  }
  return false;
}

function isOverflowClippedStyle(overflowVal: string): boolean {
  return (
    overflowVal === "hidden" ||
    overflowVal === "clip" ||
    overflowVal === "scroll" ||
    overflowVal === "auto"
  );
}

function resolveEffectiveBackgroundAtPoint(
  el: Element,
  sampleRect: BoxLike | null,
  win: Window,
  doc: Document,
  fallbackCanvas: RgbaColor,
  includeZeroSize: boolean
): RgbaColor | null {
  const vw = win.innerWidth || doc.documentElement.clientWidth || 0;
  const vh = win.innerHeight || doc.documentElement.clientHeight || 0;
  const synthetic = isSyntheticDomEnv(win);
  const hasGeomRect =
    !includeZeroSize && sampleRect !== null && sampleRect.width > 0 && sampleRect.height > 0;

  let stack: Element[] = [];

  if (hasGeomRect) {
    const cx = sampleRect.left + sampleRect.width / 2;
    const cy = sampleRect.top + sampleRect.height / 2;

    if (hasPseudoOverlayPlate(el, sampleRect, win, doc, true)) {
      return null;
    }

    let usedHitStack = false;
    if (
      vw > 0 &&
      vh > 0 &&
      cx >= 0 &&
      cx < vw &&
      cy >= 0 &&
      cy < vh &&
      typeof doc.elementsFromPoint === "function"
    ) {
      const hitStack = doc.elementsFromPoint(cx, cy);
      if (hitStack.length > 0 || !synthetic) {
        const start = hitStack.indexOf(el);
        if (start < 0) return null;
        stack = hitStack.slice(start);
        usedHitStack = true;
      }
    }

    if (!usedHitStack) {
      // Offscreen or synthetic fallback: bail if clipped by any overflow ancestor, and only sample ancestors physically covering (cx, cy).
      for (let node: Element | null = el; node; node = node.parentElement) {
        const nr = node.getBoundingClientRect();
        const ns = win.getComputedStyle(node);
        if (nr.width > 0 || nr.height > 0) {
          const inX = cx >= nr.left && cx <= nr.right;
          const inY = cy >= nr.top && cy <= nr.bottom;
          const ovX = ns.overflowX || ns.overflow;
          const ovY = ns.overflowY || ns.overflow;
          if ((isOverflowClippedStyle(ovX) && !inX) || (isOverflowClippedStyle(ovY) && !inY)) {
            return null;
          }
          if (inX && inY) stack.push(node);
        } else if (synthetic) {
          stack.push(node);
        }
      }
    }
  } else {
    for (let node: Element | null = el; node; node = node.parentElement) {
      stack.push(node);
    }
  }

  const layers: RgbaColor[] = [];
  for (const node of stack) {
    if (isInspectorOwnedNode(node)) continue;
    const ns = win.getComputedStyle(node);
    if (resolveCumulativeOpacity(node, win) <= 0.05) continue;
    if (
      matchesSafe(node, "img,video,canvas,picture,iframe,svg image") ||
      hasBackgroundImage(ns.backgroundImage)
    ) {
      return null;
    }
    const bg = parseCssColor(ns.backgroundColor);
    if (bg && bg.a > 0) {
      layers.push(bg);
      if (bg.a >= 0.99) break;
    }
  }

  let out: RgbaColor = { ...fallbackCanvas, a: 1 };
  for (let i = layers.length - 1; i >= 0; i -= 1) {
    out = compositeRgbaOver(layers[i]!, out);
  }
  return out;
}

export function maxInViewportBand<T extends Element>(
  items: readonly T[],
  viewportHeight: number
): T[] {
  if (items.length === 0) return [];
  if (viewportHeight <= 0) return [...items];

  const entries = items.map((el) => ({ el, r: el.getBoundingClientRect() }));
  const hasAnyGeometry = entries.some((entry) => entry.r.width > 0 || entry.r.height > 0);
  if (!hasAnyGeometry) return [...items];

  entries.sort((a, b) => a.r.top - b.r.top);
  let best: T[] = [];
  for (let i = 0; i < entries.length; i += 1) {
    const bandTop = entries[i]!.r.top;
    const bandBottom = bandTop + viewportHeight;
    const band: T[] = [];
    for (const item of entries) {
      if (item.r.bottom > bandTop && item.r.top < bandBottom) {
        band.push(item.el);
      }
    }
    if (band.length > best.length) best = band;
  }
  return best;
}

function isButtonLikeElement(
  el: Element,
  cs: CSSStyleDeclaration,
  includeZeroSize: boolean
): boolean {
  if (matchesSafe(el, "button,[role='button']")) return true;
  if (el.tagName.toLowerCase() === "a") {
    const r = getBoxWithStyleFallback(el, cs, includeZeroSize);
    return r.height <= 64;
  }
  return false;
}

function isFieldWrapperElement(
  el: Element,
  cs: CSSStyleDeclaration,
  includeZeroSize: boolean
): boolean {
  const ctrls = el.querySelectorAll(FIELD_CTRL_SEL);
  if (ctrls.length === 0) return false;
  if (el.tagName.toLowerCase() === "label") return true;
  const r = getBoxWithStyleFallback(el, cs, includeZeroSize);
  return (
    ctrls.length === 1 &&
    (r.height === 0 || r.height <= 88) &&
    el.querySelector("h1,h2,h3,h4,table,[role='grid']") === null
  );
}

function isButtonLinkElement(el: Element, win: Window): boolean {
  const a = closestSafe(el, "a");
  if (!a) return false;
  if (matchesSafe(a, "[class*='btn'],[class*='button'],[class*='cta']")) return true;
  const bg = parseCssColor(win.getComputedStyle(a).backgroundColor);
  return Boolean(bg && bg.a >= 0.08 && closestSafe(a, "p,li,td") === null);
}

function isFormFieldLabel(el: Element): boolean {
  if (matchesSafe(el, "[data-slot='label'],.tone-label")) return true;
  const label = closestSafe(el, "label");
  if (!label) return false;
  if (label.hasAttribute("for")) return true;
  return (
    label.querySelector(
      "input,select,textarea,[role='switch'],[role='checkbox'],[role='radio'],[role='combobox']"
    ) !== null
  );
}

function resolvePaintedAncestorBg(el: Element, win: Window, fallbackCanvas: RgbaColor): RgbaColor {
  const chain: Element[] = [];
  for (let p = el.parentElement; p; p = p.parentElement) {
    chain.push(p);
  }
  let bg: RgbaColor = { ...fallbackCanvas, a: 1 };
  for (let i = chain.length - 1; i >= 0; i -= 1) {
    const c = parseCssColor(win.getComputedStyle(chain[i]!).backgroundColor);
    if (c && c.a > 0.01) bg = compositeRgbaOver(c, bg);
  }
  return bg;
}

function isDotPseudoStyle(ps: CSSStyleDeclaration | null): boolean {
  if (!ps || !ps.content || ps.content === "none" || ps.content === "normal") return false;
  const raw = ps.content.replace(/^['"]|['"]$/g, "").trim();
  if (DOT_CHAR_RE.test(raw)) return true;
  const w = parsePx(ps.width);
  const h = parsePx(ps.height);
  if (!(w >= 4 && w <= 14 && h >= 4 && h <= 14)) return false;
  const br = parsePx(ps.borderTopLeftRadius);
  const bg = parseCssColor(ps.backgroundColor);
  return Boolean(bg && bg.a >= 0.2 && (br >= 3 || (ps.borderTopLeftRadius || "").includes("%")));
}

function isDotElementNode(node: Element | null, win: Window, includeZeroSize: boolean): boolean {
  if (!node) return false;
  const ns = win.getComputedStyle(node);
  if (isElementVisiblyHidden(node, ns, includeZeroSize)) return false;
  const r = getBoxWithStyleFallback(node, ns, includeZeroSize);
  if (r.width < 4 || r.width > 14 || r.height < 4 || r.height > 14) return false;
  const t = getElementText(node);
  if (DOT_CHAR_RE.test(t)) return true;
  if (node.tagName.toLowerCase() === "svg") {
    const shapes = node.querySelectorAll("circle,ellipse,rect,path,polygon,polyline,line");
    return shapes.length === 1 && shapes[0]!.tagName.toLowerCase() === "circle";
  }
  if (t.length > 0) return false;
  const br = parsePx(ns.borderTopLeftRadius);
  const bg = parseCssColor(ns.backgroundColor);
  return Boolean(bg && bg.a >= 0.2 && (br >= 3 || (ns.borderTopLeftRadius || "").includes("%")));
}

function hasStatusTokenMatch(text: string, word: string): boolean {
  const t = text.trim();
  if (!t) return false;
  if (t === word) return true;
  return t.split(/[\s·•●|/,:;()[\]【】、，。]+/).some((part) => part === word);
}

function parseComputedLineHeightPx(rawLineHeight: string, fontSizePx: number): number {
  const clean = (rawLineHeight || "").trim().toLowerCase();
  if (!clean || clean === "normal") return fontSizePx * 1.2;
  if (/^\d+(?:\.\d+)?$/.test(clean)) {
    const mult = Number.parseFloat(clean);
    return Number.isFinite(mult) ? mult * fontSizePx : fontSizePx * 1.2;
  }
  const px = parsePx(clean);
  return px > 0 ? px : fontSizePx * 1.2;
}

function isTrackControlExempt(
  el: Element,
  r: BoxLike,
  win: Window,
  includeZeroSize: boolean
): boolean {
  if (r.width > 0 && r.height > 0 && Math.abs(r.width - r.height) <= 8) return true;
  if (el.querySelector("svg circle") !== null) return true;
  const kids = Array.from(el.children).filter(
    (k) => !isElementVisiblyHidden(k, win.getComputedStyle(k), includeZeroSize)
  );
  if (
    kids.length >= 4 &&
    kids.every((k) => {
      const kr = getBoxWithStyleFallback(k, win.getComputedStyle(k), includeZeroSize);
      return kr.width > 0 && kr.width <= 16;
    })
  ) {
    return true;
  }
  if (
    r.height >= 40 &&
    (el.querySelector("img,canvas,[class*='clip'],[class*='thumb']") !== null || kids.length >= 3)
  ) {
    return true;
  }
  return false;
}

function isDialogActionReachable(
  btn: Element,
  dialog: Element,
  win: Window,
  viewportWidth: number,
  viewportHeight: number
): boolean {
  const r = btn.getBoundingClientRect();
  if (r.bottom > viewportHeight + 1 || r.top < -1 || r.right > viewportWidth + 1 || r.left < -1) {
    return false;
  }
  for (
    let node: Element | null = btn.parentElement;
    node && node !== dialog.parentElement;
    node = node.parentElement
  ) {
    const ns = win.getComputedStyle(node);
    const ovY = ns.overflowY || ns.overflow;
    if (!isOverflowClippedStyle(ovY)) continue;
    const nr = node.getBoundingClientRect();
    if (nr.height > 0 && (r.bottom > nr.bottom + 1 || r.top < nr.top - 1)) {
      return false;
    }
  }
  return true;
}

function extractTextWithoutCode(node: Element): string {
  let out = "";
  for (let i = 0; i < node.childNodes.length; i += 1) {
    const ch = node.childNodes[i];
    if (!ch) continue;
    if (ch.nodeType === 3) {
      out += ch.textContent || "";
    } else if (
      ch.nodeType === 1 &&
      !matchesSafe(ch as Element, "code,pre,script,style,svg,kbd,samp,var")
    ) {
      out += " " + extractTextWithoutCode(ch as Element);
    }
  }
  return out.replace(/\s+/g, " ").trim();
}

export function serializeInspectorReport(report: ToneInspectorReport): ToneInspectorReport {
  return {
    ...report,
    viewport: { ...report.viewport },
    tokens: { ...report.tokens, missing: [...report.tokens.missing] },
    issues: report.issues.map((issue) => {
      const { element: _ignored, ...rest } = issue;
      return rest;
    }),
  };
}

export function inspectToneDocument(options: ToneInspectorOptions = {}): ToneInspectorReport {
  const doc = options.doc ?? (typeof document !== "undefined" ? document : undefined);
  const win =
    options.win ?? doc?.defaultView ?? (typeof window !== "undefined" ? window : undefined);
  if (!doc || !win) {
    return {
      version: TONE_INSPECTOR_VERSION,
      timestamp: new Date().toISOString(),
      url: "",
      title: "",
      mode: "light",
      viewport: { width: 0, height: 0 },
      score: 100,
      grade: "aligned",
      errorCount: 0,
      warningCount: 0,
      tokens: { bg: "", surface: "", ink: "", resolved: false, missing: [] },
      issues: [],
    };
  }
  const maxElements = options.maxElements ?? 1200;
  const includeZeroSize = options.includeZeroSizeElements ?? false;
  const includeElementRefs = options.includeElementRefs ?? true;
  const synthetic = isSyntheticDomEnv(win);

  const rootStyle = win.getComputedStyle(doc.documentElement);
  const darkMode = isDarkModeActive(doc, win);
  const issues: ToneInspectorIssue[] = [];
  let issueCounter = 0;

  const pushIssue = (issue: Omit<ToneInspectorIssue, "id">) => {
    issueCounter += 1;
    if (includeElementRefs) {
      issues.push({ id: `ti-${issueCounter}`, ...issue });
    } else {
      const { element: _ignored, ...rest } = issue;
      issues.push({ id: `ti-${issueCounter}`, ...rest });
    }
  };

  // (a) Tone CSS token resolution
  const tokenBg = rootStyle.getPropertyValue("--tone-bg").trim();
  const tokenSurface = rootStyle.getPropertyValue("--tone-bg-surface").trim();
  const tokenInk = rootStyle.getPropertyValue("--tone-ink").trim();
  const tokenPrimaryColor = parseCssColor(rootStyle.getPropertyValue("--tone-primary").trim());
  const tokenPrimaryHoverColor = parseCssColor(
    rootStyle.getPropertyValue("--tone-primary-hover").trim()
  );
  const missingTokens: string[] = [];
  if (!tokenBg) missingTokens.push("--tone-bg");
  if (!tokenSurface) missingTokens.push("--tone-bg-surface");
  if (!tokenInk) missingTokens.push("--tone-ink");
  const tokensResolved = missingTokens.length === 0;

  if (!tokensResolved) {
    pushIssue({
      ruleId: "TONE-VIS-TOKENS",
      severity: "error",
      message: `Tone UI CSS tokens missing on :root (${missingTokens.join(", ")})`,
      measured: `${3 - missingTokens.length}/3 core tokens resolved`,
      expected: "--tone-bg, --tone-bg-surface, --tone-ink resolved on :root",
      suggestion:
        "Load /packs/tone/tone.css (or tokens.css) and wrap the app container in class='tone-app'.",
      selector: ":root",
    });
  }

  const fallbackCanvas: RgbaColor =
    parseCssColor(tokenBg) ??
    (darkMode ? { r: 17, g: 17, b: 16, a: 1 } : { r: 247, g: 247, b: 245, a: 1 });

  const body = doc.body;
  const allElements = body ? Array.from(body.querySelectorAll("*")) : [];
  const limit = Math.min(allElements.length, maxElements);

  // (g1) Horizontal overflow check (root clip exemption + 2px tolerance + top-3 offenders)
  const viewportWidth = win.innerWidth || doc.documentElement.clientWidth || 0;
  const viewportHeight = win.innerHeight || doc.documentElement.clientHeight || 0;
  const scrollWidth = doc.documentElement.scrollWidth || 0;
  const rootOvX = rootStyle.overflowX || rootStyle.overflow;
  const bodyOvX = body
    ? win.getComputedStyle(body).overflowX || win.getComputedStyle(body).overflow
    : "";
  const rootOverflowClipped =
    rootOvX === "hidden" || rootOvX === "clip" || bodyOvX === "hidden" || bodyOvX === "clip";
  if (viewportWidth > 0 && scrollWidth > viewportWidth + 2 && !rootOverflowClipped) {
    const offenders: string[] = [];
    for (let i = 0; i < limit && offenders.length < 3; i += 1) {
      const el = allElements[i]!;
      if (isInspectorOwnedNode(el)) continue;
      const cs = win.getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.right <= viewportWidth + 2) continue;
      if (resolveCumulativeOpacity(el, win) <= 0.05) continue;
      const extraPx = Math.round((r.right - viewportWidth) * 10) / 10;
      offenders.push(`${describeElementSelector(el)} (+${extraPx}px)`);
    }
    pushIssue({
      ruleId: "TONE-VIS-OVERFLOW",
      severity: "error",
      message: `Horizontal viewport overflow detected (${scrollWidth}px > ${viewportWidth}px)${
        offenders.length > 0 ? `: ${offenders.join(", ")}` : ""
      }`,
      measured:
        offenders.length > 0
          ? `scrollWidth=${scrollWidth}px (${offenders.join("; ")})`
          : `scrollWidth=${scrollWidth}px`,
      expected: `scrollWidth <= ${viewportWidth}px`,
      suggestion:
        "Add min-w-0 on flex/grid children, overflow-x: clip on wide bands, or responsive wrapping.",
      selector: "html",
    });
  }

  // (g2) Dark elevation ladder check
  if (darkMode) {
    const ladder = checkDarkElevationLadder({
      bg: tokenBg,
      recessed: rootStyle.getPropertyValue("--tone-bg-recessed").trim(),
      subtle: rootStyle.getPropertyValue("--tone-bg-subtle").trim(),
      surface: tokenSurface,
      popover: rootStyle.getPropertyValue("--tone-bg-popover").trim(),
      elevated: rootStyle.getPropertyValue("--tone-bg-elevated").trim(),
    });
    if (ladder.checked && !ladder.monotonic) {
      pushIssue({
        ruleId: "TONE-VIS-DARK-ELEVATION",
        severity: "error",
        message: "Dark-mode surface elevation ladder is non-monotonic",
        measured: ladder.details,
        expected: "L(bg) < L(recessed) <= L(subtle) < L(surface) < L(popover) <= L(elevated)",
        suggestion: "Restore official Tone UI dark tokens from /packs/tone/tokens.css.",
        selector: ":root.dark",
      });
    }
  }

  // (b) Body font stack check
  let bodyFontFamily = "";
  if (body) {
    const bodyCs = win.getComputedStyle(body);
    bodyFontFamily = bodyCs.fontFamily || "";
    const bodyFontCheck = analyzeFontFamily(bodyFontFamily);
    if (bodyFontCheck.banned) {
      pushIssue({
        ruleId: "TONE-VIS-FONT",
        severity: "error",
        message: `Root body falls back to off-system font "${bodyFontCheck.matchedBanned}"`,
        measured: bodyFontFamily,
        expected: "var(--tone-font-sans) (Inter / Instrument Sans + CJK sans)",
        suggestion:
          "Set font-family: var(--tone-font-sans) or wrap content in .tone-app with tone.css.",
        selector: "body",
        element: body,
      });
    }
  }

  // Probe whether Range.getClientRects is active in this environment (true in real browsers or when mocked).
  let rangeRectsOperational = !synthetic && !includeZeroSize;
  if (!rangeRectsOperational && typeof doc.createRange === "function") {
    for (let i = 0; i < Math.min(limit, 40); i += 1) {
      const candidate = allElements[i]!;
      if (!isInspectorOwnedNode(candidate) && hasDirectVisibleText(candidate)) {
        if (getFirstVisibleTextRect(candidate, doc) !== null) {
          rangeRectsOperational = true;
          break;
        }
      }
    }
  }

  // State accumulators for multi-element & viewport-band guards
  const seenFontOverrides = new Set<string>();
  const cardElements = new Set<Element>();
  const nonToneFilledTiles: Element[] = [];
  const alertDotItems: Element[] = [];
  const alertPillsByWord = new Map<string, Element[]>();
  const statusEntries: Array<{
    el: Element;
    clean: string;
    isColorPill: boolean;
    row: Element | null;
    list: Element | null;
  }> = [];
  const flaggedStatus = new Set<Element>();
  const decoIconCandidates: Element[] = [];
  const weightEls: Array<{ el: Element; weight: number; chars: number }> = [];
  let totalWeightChars = 0;
  let heavyWeightChars = 0;
  let mediumPlusWeightChars = 0;
  const heavyDisplayNumCandidates: Array<{ el: Element; size: number; weight: number }> = [];
  const seenBottomNavBars = new Set<Element>();

  for (let i = 0; i < limit; i += 1) {
    const el = allElements[i]!;
    if (isInspectorOwnedNode(el)) continue;

    const tag = el.tagName.toLowerCase();
    if (SKIPPED_TAGS.has(tag)) continue;

    const cs = win.getComputedStyle(el);
    const selector = describeElementSelector(el);

    // (h) TONE-VIS-STUCK — First-screen content stuck at opacity ~0 (must run BEFORE hidden opacity skip!)
    if (
      cs.display !== "none" &&
      cs.visibility !== "hidden" &&
      cs.visibility !== "collapse" &&
      closestSafe(el, STUCK_EXEMPT_SEL) === null
    ) {
      const stuckRect = getBoxWithStyleFallback(el, cs, includeZeroSize);
      const inFirstScreen =
        viewportHeight <= 0 ||
        (stuckRect.top < viewportHeight && stuckRect.bottom > 0) ||
        (includeZeroSize && stuckRect.top === 0 && stuckRect.bottom > 0);
      const hasStuckArea = stuckRect.width >= 40 && stuckRect.height >= 16;
      const hasStuckContent =
        hasDirectVisibleText(el).length >= 4 ||
        (tag === "img" && (el as HTMLImageElement).complete);
      if (inFirstScreen && hasStuckArea && hasStuckContent) {
        let alpha = 1;
        let hider: Element | null = null;
        for (
          let node: Element | null = el;
          node && node.nodeType === 1;
          node = node.parentElement
        ) {
          const o = Number.parseFloat(win.getComputedStyle(node).opacity || "1");
          if (Number.isFinite(o)) {
            if (o < 0.5 && !hider) hider = node;
            alpha *= clampAlpha(o);
          }
        }
        if (alpha < 0.05 && hider) {
          const hs = win.getComputedStyle(hider);
          if (
            !/absolute|fixed/.test(hs.position) &&
            hs.pointerEvents !== "none" &&
            hs.visibility !== "hidden" &&
            hs.display !== "none"
          ) {
            pushIssue({
              ruleId: "TONE-VIS-STUCK",
              severity: "error",
              message: `First-screen content stuck invisible at opacity ${alpha.toFixed(2)}`,
              measured: `opacity=${alpha.toFixed(2)} (${Math.round(stuckRect.width)}x${Math.round(stuckRect.height)}px)`,
              expected: "opacity >= 0.05 after entrance settles",
              suggestion:
                "Ensure entrance animation settles to opacity: 1 and never leaves content hidden when intersection/scroll triggers miss.",
              selector,
              element: el,
            });
          }
        }
      }
    }

    if (isElementVisiblyHidden(el, cs, includeZeroSize)) continue;

    const cumAlpha = resolveCumulativeOpacity(el, win);
    if (cumAlpha <= 0.05) continue;

    const box = getBoxWithStyleFallback(el, cs, includeZeroSize);
    const isPosFloating = /absolute|fixed/.test(cs.position);
    const inFramedExempt = closestSafe(el, FRAMED_EXEMPT_INSIDE) !== null;

    // (e) Upgraded TONE-VIS-NESTED-CARD (four-side border + multi-layer box-shadow + exemptions)
    const isExplicitCard =
      el.classList.contains("tone-card") ||
      el.getAttribute("data-slot") === "card" ||
      el.classList.contains("card") ||
      el.getAttribute("data-card") === "true";
    const cardLike = !isPosFloating && !inFramedExempt && isCardLikeElement(el, cs);
    if (cardLike) {
      cardElements.add(el);
    }

    const isInlineChipExempt = matchesSafe(
      el,
      "[data-slot='badge'],.tone-badge,kbd,.tone-kbd,[data-slot='kbd'],code,pre"
    );
    const isNestedBoxCandidate =
      !isPosFloating &&
      !inFramedExempt &&
      !isInlineChipExempt &&
      !isButtonLikeElement(el, cs, includeZeroSize) &&
      !isFieldWrapperElement(el, cs, includeZeroSize) &&
      !matchesSafe(el, `${FIELD_CTRL_SEL},img,video,canvas,iframe,picture,hr`) &&
      (cardLike ||
        ((tag === "div" ||
          tag === "section" ||
          tag === "article" ||
          tag === "aside" ||
          tag === "fieldset" ||
          tag === "form" ||
          tag === "ul" ||
          tag === "ol" ||
          tag === "li") &&
          (includeZeroSize || (box.width >= 48 && box.height >= 32)) &&
          getElementText(el).length > 0)) &&
      hasVisibleBorderOrShadow(cs);

    if (isNestedBoxCandidate) {
      let ancestor: Element | null = el.parentElement;
      let insideCard = false;
      while (ancestor && ancestor !== body) {
        if (
          cardElements.has(ancestor) ||
          (!/absolute|fixed/.test(win.getComputedStyle(ancestor).position) &&
            isCardLikeElement(ancestor, win.getComputedStyle(ancestor)))
        ) {
          insideCard = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (insideCard) {
        pushIssue({
          ruleId: "TONE-VIS-NESTED-CARD",
          severity: "warning",
          message: "Nested border-in-border card creates wireframe clutter",
          measured: `border=${cs.borderTopWidth} ${cs.borderTopStyle}, shadow=${cs.boxShadow || "none"}`,
          expected:
            "Borderless recessed --tone-bg-subtle with box-shadow: none and concentric radius",
          suggestion:
            "Load Tone auto-floor.css (included in tone.css) or demote inner card to border-0 bg-[var(--tone-bg-subtle)].",
          selector,
          element: el,
        });
      }
    }

    // Collect non-Tone borderless filled tiles for gentle >= 6 card-wall warning (spares .tone-card)
    if (
      !isExplicitCard &&
      !el.classList.contains("tone-card-subtle") &&
      !el.classList.contains("tone-empty-well") &&
      !el.classList.contains("tone-empty-state") &&
      !isPosFloating &&
      !inFramedExempt &&
      !hasVisibleBorderOrShadow(cs) &&
      !isButtonLikeElement(el, cs, includeZeroSize) &&
      !isFieldWrapperElement(el, cs, includeZeroSize) &&
      !matchesSafe(
        el,
        `${FIELD_CTRL_SEL},img,video,canvas,iframe,picture,hr,header,footer,nav,aside,main`
      ) &&
      box.width >= 120 &&
      box.height >= 48 &&
      !(
        viewportWidth > 0 &&
        viewportHeight > 0 &&
        box.width >= viewportWidth * 0.95 &&
        box.height >= viewportHeight * 0.85
      ) &&
      getElementText(el).length > 0
    ) {
      const maxRadius = Math.max(
        parsePx(cs.borderTopLeftRadius),
        parsePx(cs.borderTopRightRadius),
        parsePx(cs.borderBottomRightRadius),
        parsePx(cs.borderBottomLeftRadius)
      );
      const ownBg = parseCssColor(cs.backgroundColor);
      if (maxRadius >= 4 && ownBg && ownBg.a >= 0.35) {
        const ancBg = resolvePaintedAncestorBg(el, win, fallbackCanvas);
        const selfBg = compositeRgbaOver(ownBg, ancBg);
        const lDiff = Math.abs(rgbLightness(selfBg) - rgbLightness(ancBg));
        const cDiff = Math.max(
          Math.abs(selfBg.r - ancBg.r),
          Math.abs(selfBg.g - ancBg.g),
          Math.abs(selfBg.b - ancBg.b)
        );
        if (lDiff >= 0.02 || cDiff >= 10) {
          nonToneFilledTiles.push(el);
        }
      }
    }

    // (f) Unstyled / off-system raw native controls
    if (
      (tag === "button" || tag === "input" || tag === "select" || tag === "textarea") &&
      !isControlDisabled(el) &&
      isUnstyledNativeControl(el, cs, tokensResolved)
    ) {
      pushIssue({
        ruleId: "TONE-VIS-RAW-CONTROL",
        severity: "warning",
        message: `Unstyled or off-system native <${tag}> control`,
        measured: `radius=${cs.borderTopLeftRadius || "0px"}, bg=${cs.backgroundColor || "default"}`,
        expected: "Tone UI control recipe (.tone-btn / .tone-input) or .tone-app semantic floor",
        suggestion: `Wrap the app in .tone-app with tone.css or apply .tone-${tag === "button" ? "btn" : "input"}.`,
        selector,
        element: el,
      });
    }

    // (g2-extra) Dark mode surface glare & backdrop brightness lift
    if (darkMode && closestSafe(el, '[data-tone-mode="light"], [data-theme="light"]') === null) {
      const bf = cs.backdropFilter || "";
      if (bf && bf !== "none" && /brightness\(1\.[0-9]/.test(bf)) {
        pushIssue({
          ruleId: "TONE-VIS-DARK-ELEVATION",
          severity: "warning",
          message: `Dark-mode backdrop-filter uses brightness lift (${bf})`,
          measured: bf,
          expected: "brightness(<= 1.0) or none in dark mode",
          suggestion: "Use var(--tone-glass-brightness) which stays <= 1.0 in dark mode.",
          selector,
          element: el,
        });
      }

      if (
        tag === "div" ||
        tag === "section" ||
        tag === "article" ||
        tag === "main" ||
        tag === "aside"
      ) {
        const bg = parseCssColor(cs.backgroundColor);
        if (bg && bg.a >= 0.9 && computeRelativeLuminance(bg) > 0.85) {
          const isControlOrSwatchPart =
            matchesSafe(
              el,
              '[role="slider"],[role="progressbar"],[role="meter"],[role="switch"],[role="checkbox"],[role="radio"],[data-tone-swatch],.tone-slider-thumb,.tone-progress-fill,.tone-meter-fill,.tone-switch-thumb,.tone-indicator'
            ) || closestSafe(el, '[role="slider"],[role="progressbar"],[role="meter"]') !== null;
          const hasLayoutSize = box.width > 0 || box.height > 0;
          const isSmallControlPart = hasLayoutSize && (box.width < 64 || box.height < 40);
          const matchesColorClose = (a: RgbaColor, b: RgbaColor | null): boolean =>
            b !== null &&
            Math.abs(a.r - b.r) <= 4 &&
            Math.abs(a.g - b.g) <= 4 &&
            Math.abs(a.b - b.b) <= 4;
          const isPureWhite = bg.r >= 253 && bg.g >= 253 && bg.b >= 253;
          const isInvertedPrimaryToken =
            !isPureWhite &&
            (matchesColorClose(bg, tokenPrimaryColor) ||
              matchesColorClose(bg, tokenPrimaryHoverColor));
          let isProperlyInkedPrimary = false;
          if (isInvertedPrimaryToken) {
            const ownText = getElementText(el);
            if (!ownText) {
              isProperlyInkedPrimary = true;
            } else {
              const fg = parseCssColor(cs.color);
              isProperlyInkedPrimary = fg !== null && computeContrastRatio(fg, bg) >= 4.5;
            }
          }
          if (!isControlOrSwatchPart && !isSmallControlPart && !isProperlyInkedPrimary) {
            pushIssue({
              ruleId: "TONE-VIS-DARK-ELEVATION",
              severity: "error",
              message: `Unmigrated glaring light surface (${rgbaToHex(bg)}) inside dark mode`,
              measured: rgbaToHex(bg),
              expected: "var(--tone-bg-surface) / var(--tone-bg-card) in dark mode",
              suggestion: "Replace hardcoded bg-white / #ffffff with bg-[var(--tone-bg-surface)].",
              selector,
              element: el,
            });
          }
        }
      }
    }

    // (i) TONE-VIS-STATUS-SLOP — Branch A (retired .tone-badge-dot & pulsing dots) + Branch D (decoIconCircles)
    const inStatusExempt =
      matchesSafe(el, STATUS_EXEMPT_SEL) || closestSafe(el, STATUS_EXEMPT_SEL) !== null;
    if (!inStatusExempt) {
      if (el.classList.contains("tone-badge-dot")) {
        pushIssue({
          ruleId: "TONE-VIS-STATUS-SLOP",
          severity: "error",
          message: "Retired .tone-badge-dot status dot violates TONE-024",
          measured: ".tone-badge-dot",
          expected: "Chromeless 1.5px optical linear micro-icon (<ToneBadge tone='...' />)",
          suggestion:
            "Remove .tone-badge-dot / dot prop and use Tone UI's chromeless 1.5px linear micro-icon.",
          selector,
          element: el,
        });
        flaggedStatus.add(el);
      } else if (
        !matchesSafe(el, ".tone-spinner,.tone-spinner-ring,[role='progressbar']") &&
        box.width >= 4 &&
        box.width <= 14 &&
        box.height >= 4 &&
        box.height <= 14 &&
        getElementText(el).length === 0
      ) {
        const dotBr = parsePx(cs.borderTopLeftRadius);
        const dotBg = parseCssColor(cs.backgroundColor);
        const isRoundedDot =
          Boolean(dotBg && dotBg.a >= 0.2) &&
          (dotBr >= 3 || (cs.borderTopLeftRadius || "").includes("%"));
        const animName = (cs.animationName || "").trim().toLowerCase();
        const isPulsing =
          (Boolean(animName) && animName !== "none") ||
          /\banimate-(?:pulse|ping)\b/.test(el.getAttribute("class") || "");
        if (isRoundedDot && isPulsing) {
          pushIssue({
            ruleId: "TONE-VIS-STATUS-SLOP",
            severity: "error",
            message: "Pulsing status dot violates Tone UI TONE-024 calm telemetry charter",
            measured: `${Math.round(box.width)}x${Math.round(box.height)}px animated dot`,
            expected: "Static 1.5px linear micro-icon or <ToneSpinner /> for active loading",
            suggestion:
              "Replace pulsing status dots with a 1.5px Lucide micro-icon or <ToneSpinner />.",
            selector,
            element: el,
          });
          flaggedStatus.add(el);
        }
      }
    }

    // Collect decorative colored icon circle candidates (20–56px, chromatic fill, no text, svg/i inside)
    if (
      !matchesSafe(
        el,
        "button,[role='button'],a,[class*='avatar'],.logo,[class*='brand'],[data-tone-swatch]"
      ) &&
      closestSafe(
        el,
        "header a,nav a,.logo,[class*='brand'],[class*='avatar'],[data-tone-swatch]"
      ) === null &&
      cs.position !== "fixed" &&
      el.querySelector("img") === null &&
      box.width >= 20 &&
      box.width <= 56 &&
      box.height >= 20 &&
      box.height <= 56 &&
      Math.max(box.width, box.height) / Math.min(box.width, box.height) <= 1.35
    ) {
      const iconBr = parsePx(cs.borderTopLeftRadius);
      if (iconBr >= 8 || (cs.borderTopLeftRadius || "").includes("%")) {
        const iconBg = parseCssColor(cs.backgroundColor);
        if (iconBg && iconBg.a >= 0.08) {
          const { s: sat, l: lit } = rgbToHsl(iconBg);
          if (
            sat >= 0.18 &&
            lit > 0.05 &&
            lit < 0.97 &&
            getElementText(el).length === 0 &&
            el.querySelector("svg,i") !== null
          ) {
            decoIconCandidates.push(el);
          }
        }
      }
    }

    // (j) TONE-VIS-TRACK-PROPORTION (calibrated for 6px ToneSlider & 6px/10px ToneProgress/ToneMeter)
    if (tag === "input" && (el.getAttribute("type") || "").toLowerCase() === "range") {
      if (box.width >= 40) {
        const rangeBg = parseCssColor(cs.backgroundColor);
        const hasBg =
          (rangeBg !== null && rangeBg.a >= 0.05) || hasBackgroundImage(cs.backgroundImage);
        const webkitApp = (cs as unknown as { webkitAppearance?: string }).webkitAppearance ?? "";
        const isCustom = cs.appearance === "none" || webkitApp === "none";
        if (isCustom && hasBg && box.height > 6.5) {
          pushIssue({
            ruleId: "TONE-VIS-TRACK-PROPORTION",
            severity: "warning",
            message: `Chunky range slider track (${Math.round(box.height)}px)`,
            measured: `${Math.round(box.height)}px track`,
            expected: "<= 6px track (ToneSlider sculptural proportion)",
            suggestion:
              "Slim the slider track to 6px (0.375rem) or use <ToneSlider> / .tone-slider-input.",
            selector,
            element: el,
          });
        }
      }
    } else if (matchesSafe(el, "[role='slider']")) {
      if (box.width >= 60 && !isTrackControlExempt(el, box, win, includeZeroSize)) {
        const descTracks = Array.from(el.querySelectorAll("*")).filter((child) => {
          const ccs = win.getComputedStyle(child);
          if (isElementVisiblyHidden(child, ccs, includeZeroSize)) return false;
          const cr = getBoxWithStyleFallback(child, ccs, includeZeroSize);
          const cbg = parseCssColor(ccs.backgroundColor);
          const hasBg = (cbg !== null && cbg.a >= 0.05) || hasBackgroundImage(ccs.backgroundImage);
          return (
            cr.width >= 60 &&
            cr.width >= box.width * 0.5 &&
            cr.height > 6.5 &&
            cr.height < 40 &&
            hasBg
          );
        });
        if (descTracks.length > 0) {
          const tr = getBoxWithStyleFallback(
            descTracks[0]!,
            win.getComputedStyle(descTracks[0]!),
            includeZeroSize
          );
          pushIssue({
            ruleId: "TONE-VIS-TRACK-PROPORTION",
            severity: "warning",
            message: `Chunky slider track (${Math.round(tr.height)}px)`,
            measured: `${Math.round(tr.height)}px track`,
            expected: "<= 6px slider track",
            suggestion:
              "Slim the slider track to 6px (--tone-slider-track) for Tone UI proportions.",
            selector,
            element: el,
          });
        } else if (box.height > 6.5 && box.height < 40) {
          const sbg = parseCssColor(cs.backgroundColor);
          if ((sbg && sbg.a >= 0.05) || hasBackgroundImage(cs.backgroundImage)) {
            pushIssue({
              ruleId: "TONE-VIS-TRACK-PROPORTION",
              severity: "warning",
              message: `Chunky slider track (${Math.round(box.height)}px)`,
              measured: `${Math.round(box.height)}px track`,
              expected: "<= 6px slider track",
              suggestion: "Slim the slider track to 6px for Tone UI proportions.",
              selector,
              element: el,
            });
          }
        }
      }
    } else if (matchesSafe(el, "progress,[role='progressbar'],[role='meter']")) {
      if (box.width >= 60 && !isTrackControlExempt(el, box, win, includeZeroSize)) {
        if (tag === "progress") {
          if (box.height > 10.5) {
            pushIssue({
              ruleId: "TONE-VIS-TRACK-PROPORTION",
              severity: "warning",
              message: `Chunky progress track (${Math.round(box.height)}px)`,
              measured: `${Math.round(box.height)}px`,
              expected: "6px (sm) or 10px (md) progress track",
              suggestion: "Use 6px (h-1.5) or 10px (h-2.5) via <ToneProgress>.",
              selector,
              element: el,
            });
          }
        } else {
          // Base UI Progress.Root / Meter.Root wraps label + track; penetrate to measure the visual track itself.
          const innerTracks = Array.from(el.querySelectorAll("*")).filter((child) => {
            const ccs = win.getComputedStyle(child);
            if (isElementVisiblyHidden(child, ccs, includeZeroSize)) return false;
            const cr = getBoxWithStyleFallback(child, ccs, includeZeroSize);
            const cbg = parseCssColor(ccs.backgroundColor);
            const hasBg =
              (cbg !== null && cbg.a >= 0.05) || hasBackgroundImage(ccs.backgroundImage);
            return (
              cr.width >= 60 &&
              cr.width >= box.width * 0.5 &&
              cr.height > 0 &&
              cr.height < 40 &&
              hasBg &&
              hasDirectVisibleText(child).length === 0
            );
          });
          if (innerTracks.length > 0) {
            const trackSet = new Set(innerTracks);
            const outerTracks = innerTracks.filter((t) => {
              for (let p = t.parentElement; p && p !== el; p = p.parentElement) {
                if (trackSet.has(p)) return false;
              }
              return true;
            });
            const primaryTrack = outerTracks[0] ?? innerTracks[0]!;
            const tr = getBoxWithStyleFallback(
              primaryTrack,
              win.getComputedStyle(primaryTrack),
              includeZeroSize
            );
            if (tr.height > 10.5) {
              pushIssue({
                ruleId: "TONE-VIS-TRACK-PROPORTION",
                severity: "warning",
                message: `Chunky progress/meter track (${Math.round(tr.height)}px)`,
                measured: `${Math.round(tr.height)}px track`,
                expected: "6px (sm) or 10px (md) track",
                suggestion:
                  "Keep progress/meter tracks at 6px–10px (<ToneProgress> / <ToneMeter>).",
                selector,
                element: el,
              });
            }
          } else if (el.children.length === 0 && box.height > 10.5) {
            pushIssue({
              ruleId: "TONE-VIS-TRACK-PROPORTION",
              severity: "warning",
              message: `Chunky progress/meter track (${Math.round(box.height)}px)`,
              measured: `${Math.round(box.height)}px`,
              expected: "6px (sm) or 10px (md) track",
              suggestion: "Keep progress/meter tracks at 6px–10px (<ToneProgress> / <ToneMeter>).",
              selector,
              element: el,
            });
          }
        }
      }
    }

    // (k) TONE-VIS-MOBILE-ERGONOMICS — Mobile chrome bloat (bottom nav > 5 items, 2x2 quick cards)
    if (viewportWidth > 0 && viewportWidth <= 480) {
      if (matchesSafe(el, "nav,[role='tablist'],[role='navigation'],footer")) {
        const parentEl = el.parentElement;
        const parentPos = parentEl ? win.getComputedStyle(parentEl).position : "";
        const isBottomPositioned =
          /fixed|sticky/.test(cs.position) || /fixed|sticky/.test(parentPos);
        const isAtBottom =
          box.height > 0 &&
          viewportHeight > 0 &&
          box.bottom >= viewportHeight - 36 &&
          box.top >= viewportHeight - 150;
        const barRoot = /fixed|sticky/.test(cs.position)
          ? el
          : parentEl && /fixed|sticky/.test(parentPos)
            ? parentEl
            : el;
        if (isBottomPositioned && isAtBottom && !seenBottomNavBars.has(barRoot)) {
          let alreadyCovered = false;
          for (const prev of seenBottomNavBars) {
            if (prev.contains(el) || el.contains(prev)) {
              alreadyCovered = true;
              break;
            }
          }
          if (!alreadyCovered) {
            seenBottomNavBars.add(barRoot);
            const items = Array.from(
              el.querySelectorAll("a,button,[role='tab'],[role='button']")
            ).filter(
              (item) =>
                !isElementVisiblyHidden(item, win.getComputedStyle(item), includeZeroSize) &&
                resolveCumulativeOpacity(item, win) > 0.05
            );
            if (items.length > 5) {
              pushIssue({
                ruleId: "TONE-VIS-MOBILE-ERGONOMICS",
                severity: "warning",
                message: `Mobile bottom navigation has ${items.length} items (exceeds 5-item cap)`,
                measured: `${items.length} bottom nav items`,
                expected: "<= 5 items in ToneBottomTabBar",
                suggestion: "Limit fixed mobile bottom tab bars to <= 5 primary destinations.",
                selector,
                element: el,
              });
            }
          }
        }
      }

      // 2x2 chunky interactive quick-entry card grid on phone viewports
      const visibleKids = Array.from(el.children).filter(
        (c) =>
          !isInspectorOwnedNode(c) &&
          !isElementVisiblyHidden(c, win.getComputedStyle(c), includeZeroSize) &&
          resolveCumulativeOpacity(c, win) > 0.05
      );
      if (
        visibleKids.length === 4 &&
        visibleKids.every((k) => matchesSafe(k, "a,button,[role='button']"))
      ) {
        const rects = visibleKids.map((k) => k.getBoundingClientRect());
        const twoByTwo =
          Math.abs(rects[0]!.top - rects[1]!.top) < 16 &&
          Math.abs(rects[2]!.top - rects[3]!.top) < 16 &&
          rects[2]!.top >= rects[0]!.bottom - 4 &&
          rects.every((kr) => kr.width >= 130 && kr.height >= 72);
        if (twoByTwo) {
          const hasBigImg = visibleKids.some((k) =>
            Array.from(k.querySelectorAll("img")).some((img) => {
              const ir = img.getBoundingClientRect();
              return ir.height >= 120 || (ir.width >= 120 && ir.height >= 100);
            })
          );
          if (!hasBigImg) {
            const isQuickCard = visibleKids.every((k) => {
              const hasIcon = k.querySelector("svg,img,i,[class*='icon']") !== null;
              const lines = getElementText(k)
                .split(/\n+/)
                .map((x) => x.trim())
                .filter(Boolean);
              return (
                hasIcon &&
                (lines.length >= 2 ||
                  k.querySelectorAll("p,span,div,small,strong,h3,h4").length >= 2)
              );
            });
            if (isQuickCard) {
              pushIssue({
                ruleId: "TONE-VIS-MOBILE-ERGONOMICS",
                severity: "warning",
                message: "Bloated 2x2 mobile quick-entry card grid crowds narrow viewport",
                measured: "4 interactive 2x2 shortcut tiles (>=130x72px)",
                expected: "Compact list rows or streamlined horizontal strip",
                suggestion:
                  "Replace 2x2 mobile shortcut tiles with compact rows or focused primary actions.",
                selector,
                element: el,
              });
            }
          }
        }
      }
    }

    // Text & Text-Control checks
    const control = isTextFormControl(el);
    const directText = hasDirectVisibleText(el);
    if (!control && !directText) continue;
    if (!control && closestSafe(el, "input,textarea,select") !== null) continue;

    // Collect status-slop candidates (Branch B & C) on non-heading, non-control text elements
    if (
      !control &&
      !inStatusExempt &&
      !flaggedStatus.has(el) &&
      !matchesSafe(el, "h1,h2,h3,h4,h5,h6")
    ) {
      const fullText = getElementText(el).replace(/\s+/g, " ");
      if (fullText.length >= 2 && fullText.length <= 28) {
        const fgColor = parseCssColor(cs.color);
        const bgColor = parseCssColor(cs.backgroundColor);
        const parentBg = el.parentElement
          ? parseCssColor(win.getComputedStyle(el.parentElement).backgroundColor)
          : null;
        const noPillBg =
          (!bgColor || bgColor.a < 0.05) &&
          !(
            parentBg &&
            parentBg.a >= 0.08 &&
            el.parentElement &&
            getElementText(el.parentElement) === fullText
          );
        let beforePseudo: CSSStyleDeclaration | null = null;
        try {
          beforePseudo = win.getComputedStyle(el, "::before");
        } catch {
          beforePseudo = null;
        }
        const hasDot =
          LEADING_DOT_RE.test(directText) ||
          isDotPseudoStyle(beforePseudo) ||
          isDotElementNode(el.firstElementChild, win, includeZeroSize) ||
          isDotElementNode(el.previousElementSibling, win, includeZeroSize);

        if (hasDot && noPillBg && fgColor && isChromaticColor(fgColor, 0.22)) {
          if (isAlertDotHue(rgbToHsl(fgColor).h)) {
            alertDotItems.push(el);
          } else {
            pushIssue({
              ruleId: "TONE-VIS-STATUS-SLOP",
              severity: "error",
              message: `Decorative status dot paired with chromatic text "${fullText.slice(0, 24)}"`,
              measured: `dot + ${rgbaToHex(fgColor)}`,
              expected: "Chromeless 1.5px optical linear micro-icon + neutral ink (TONE-024)",
              suggestion:
                "Remove status dots and use <ToneBadge tone='...'> with Tone UI's 1.5px linear micro-icon.",
              selector,
              element: el,
            });
            flaggedStatus.add(el);
          }
        } else {
          const clean = fullText.replace(/^[•●·◦]\s*/, "").trim();
          const isNumericOrMetric =
            NUMERIC_OR_METRIC_RE.test(clean) ||
            CURRENCY_PREFIX_RE.test(clean) ||
            CURRENCY_SUFFIX_RE.test(clean);
          if (clean.length >= 2 && clean.length <= 16 && !isNumericOrMetric) {
            const br = parsePx(cs.borderTopLeftRadius);
            const isRoundedPill =
              Boolean(bgColor && bgColor.a >= 0.08) &&
              (br >= 3 || (cs.borderTopLeftRadius || "").includes("%"));
            const isColorPill = isRoundedPill && isNormalTintColor(bgColor, 0.18);
            const bgChroma = bgColor
              ? Math.max(bgColor.r, bgColor.g, bgColor.b) -
                Math.min(bgColor.r, bgColor.g, bgColor.b)
              : 0;
            const bgHsl = bgColor ? rgbToHsl(bgColor) : { h: 0, s: 0, l: 0 };
            const isAlertPill =
              isRoundedPill &&
              bgChroma >= 24 &&
              bgHsl.s >= 0.18 &&
              bgHsl.l > 0.08 &&
              bgHsl.l < 0.96 &&
              isRedHue(bgHsl.h);
            const isBadgeSlot = matchesSafe(el, "[data-slot='badge'],.tone-badge");

            if (isAlertPill) {
              if (isBadgeSlot || hasAllFourVisibleBorders(cs)) {
                pushIssue({
                  ruleId: "TONE-VIS-STATUS-SLOP",
                  severity: "error",
                  message: `Pastel alert status box "${clean}" violates TONE-024`,
                  measured: `bg=${bgColor ? rgbaToHex(bgColor) : "tinted"}`,
                  expected: "Chromeless 1.5px linear icon + --tone-danger-ink without pastel fill",
                  suggestion:
                    "Use <ToneBadge tone='destructive'> (transparent ground + 1.5px XCircle icon).",
                  selector,
                  element: el,
                });
                flaggedStatus.add(el);
              } else {
                const list = alertPillsByWord.get(clean) ?? [];
                list.push(el);
                alertPillsByWord.set(clean, list);
              }
            } else if (
              isColorPill &&
              (STATUS_WORD_RE.test(clean) || isBadgeSlot || hasAllFourVisibleBorders(cs))
            ) {
              pushIssue({
                ruleId: "TONE-VIS-STATUS-SLOP",
                severity: "error",
                message: `Pastel chromatic status pill "${clean}" violates TONE-024`,
                measured: `bg=${bgColor ? rgbaToHex(bgColor) : "tinted"}`,
                expected: "Chromeless 1.5px linear micro-icon or monochrome warm-sand neutral chip",
                suggestion:
                  "Replace pastel status boxes with <ToneBadge tone='...'> (chromeless 1.5px icon).",
                selector,
                element: el,
              });
              flaggedStatus.add(el);
            } else {
              const isColorText = isNormalTintColor(fgColor, 0.22);
              const isStatusLike = hasDot || isColorPill || STATUS_WORD_RE.test(clean);
              if ((isColorPill || isColorText) && isStatusLike) {
                const row = closestSafe(
                  el,
                  "tr,li,[role='row'],[role='listitem'],[class~='row'],[class*='-row'],[class*='row-'],[class*='item']"
                );
                const list = row
                  ? (closestSafe(row, "tbody,table,ul,ol,[role='list'],[role='grid']") ??
                    row.parentElement)
                  : null;
                statusEntries.push({ el, clean, isColorPill, row, list });
              }
            }
          }
        }
      }
    }

    const fontSizePx = parsePx(cs.fontSize);
    if (!(fontSizePx > 0)) continue; // Zero-font icon buttons intentionally hide text

    const fontWeight = parseFontWeight(cs.fontWeight);
    const letterSpacingPx = parsePx(cs.letterSpacing);
    const disabled = isControlDisabled(el);

    // Sample Range text rect (for ordinary text) or control rect (for form controls)
    let sampleRect: BoxLike | null = null;
    if (control) {
      sampleRect = box;
    } else {
      const rangeRect = getFirstVisibleTextRect(el, doc);
      if (rangeRect) {
        sampleRect = rangeRect;
      } else if (!rangeRectsOperational) {
        sampleRect = box;
      } else {
        continue; // Empty Range on ordinary text: skip instead of measuring icon/padding box
      }
    }

    // (b) Element-level banned font override (skip if identical to already-reported body font)
    if (!control) {
      const elFont = cs.fontFamily || "";
      if (elFont && elFont !== bodyFontFamily && tag !== "code" && tag !== "pre" && tag !== "kbd") {
        const fontCheck = analyzeFontFamily(elFont);
        if (fontCheck.banned && !seenFontOverrides.has(`${selector}|${fontCheck.primaryFamily}`)) {
          seenFontOverrides.add(`${selector}|${fontCheck.primaryFamily}`);
          pushIssue({
            ruleId: "TONE-VIS-FONT",
            severity: "error",
            message: `Off-system font "${fontCheck.matchedBanned}" on <${tag}>`,
            measured: elFont,
            expected: "var(--tone-font-sans) or var(--tone-font-display)",
            suggestion: "Remove serif/Arial/SimSun font declarations and inherit --tone-font-sans.",
            selector,
            element: el,
          });
        }
      }
    }

    const scaled = isScaledDown(el, win);

    // (k-inputZoom) Mobile input font-size floor (>= 16px on <= 480px viewports)
    if (
      control &&
      !disabled &&
      viewportWidth > 0 &&
      viewportWidth <= 480 &&
      fontSizePx < 15.9 &&
      !scaled
    ) {
      pushIssue({
        ruleId: "TONE-VIS-MOBILE-ERGONOMICS",
        severity: "error",
        message: `Mobile text control renders at ${fontSizePx.toFixed(1)}px (< 16px triggers iOS Safari focus zoom)`,
        measured: `${fontSizePx.toFixed(1)}px`,
        expected: ">= 16px on <= 480px viewports (text-[16px] sm:...)",
        suggestion:
          "Apply text-[16px] on mobile viewports (or use <ToneInput> / <ToneTextarea> / .tone-app).",
        selector,
        element: el,
      });
    }

    // (d) Sub-12px (exempting sup/sub & scaledDown), heavy weight (>=700), or micro uppercase eyebrow
    if (!disabled) {
      const typoFindings = analyzeTypography({
        fontSizePx,
        fontWeight,
        textTransform: cs.textTransform || "none",
        letterSpacingPx,
      });
      const inSupSub = closestSafe(el, "sup,sub") !== null;
      for (const finding of typoFindings) {
        if (finding.kind === "micro-font-size" && (inSupSub || scaled)) continue;
        if (control && finding.kind === "micro-uppercase-eyebrow") continue;
        pushIssue({
          ruleId: "TONE-VIS-TYPOGRAPHY",
          severity: finding.severity,
          message: finding.message,
          measured: finding.measured,
          expected: finding.expected,
          suggestion: finding.suggestion,
          selector,
          element: el,
        });
      }
    }

    // (c) Real composited WCAG 2.1 contrast check (Range + elementsFromPoint + ::placeholder + media bail-out)
    if (!disabled) {
      let inkStyle: CSSStyleDeclaration = cs;
      let isPlaceholder = false;
      let hasTextToCheck = true;
      let displayLabel = directText;

      if (control) {
        const valueStr =
          tag === "select"
            ? Array.from((el as HTMLSelectElement).selectedOptions || [])
                .map((o) => o.text)
                .join("")
            : (el as HTMLInputElement | HTMLTextAreaElement).value || "";
        hasTextToCheck = valueStr.length > 0;
        displayLabel = valueStr;
        if (!hasTextToCheck) {
          const ph = (el.getAttribute("placeholder") || "").trim();
          const phShown =
            ph.length > 0 &&
            (matchesSafe(el, ":placeholder-shown") || (synthetic && valueStr.length === 0));
          if (phShown) {
            try {
              inkStyle = win.getComputedStyle(el, "::placeholder");
              isPlaceholder = true;
              hasTextToCheck = true;
              displayLabel = ph;
            } catch {
              hasTextToCheck = false;
            }
          }
        }
      }

      if (hasTextToCheck) {
        const effectiveBg = resolveEffectiveBackgroundAtPoint(
          el,
          sampleRect,
          win,
          doc,
          fallbackCanvas,
          includeZeroSize
        );
        const fgRaw = parseCssColor(inkStyle.color);
        if (effectiveBg && fgRaw && (fgRaw.a > 0 || control)) {
          const parsedInkOp = Number.parseFloat(inkStyle.opacity || "1");
          const inkAlpha =
            isPlaceholder && Number.isFinite(parsedInkOp) ? clampAlpha(parsedInkOp) : 1;
          const effectiveFg = compositeRgbaOver(
            { ...fgRaw, a: fgRaw.a * cumAlpha * inkAlpha },
            effectiveBg
          );
          const ratio = computeContrastRatio(effectiveFg, effectiveBg);
          const required = !control && isLargeText(fontSizePx, fontWeight) ? 3.0 : 4.5;
          const sparedByPseudoPlate =
            ratio < 1.5 &&
            !includeZeroSize &&
            sampleRect !== null &&
            sampleRect.width > 0 &&
            sampleRect.height > 0 &&
            hasPseudoOverlayPlate(el, sampleRect, win, doc, false);
          if (!sparedByPseudoPlate && ratio < required) {
            pushIssue({
              ruleId: "TONE-VIS-CONTRAST",
              severity: "error",
              message: `Insufficient WCAG contrast ${ratio.toFixed(2)}:1 on ${
                isPlaceholder ? "placeholder " : ""
              }"${displayLabel.slice(0, 28)}"`,
              measured: `${ratio.toFixed(2)}:1 (${rgbaToHex(effectiveFg)} on ${rgbaToHex(effectiveBg)})`,
              expected: `>= ${required.toFixed(1)}:1`,
              suggestion: isPlaceholder
                ? "Use --tone-ink-faint (calibrated >= 5.5:1) for placeholders without lowering ::placeholder opacity."
                : "Use calibrated --tone-ink / --tone-ink-secondary / --tone-ink-muted tokens without stacking opacity-*.",
              selector,
              element: el,
            });
          }
        }
      }
    }

    if (control) continue;

    // (l) TONE-VIS-TIGHT-LEADING (multiline body prose)
    const isZhText = CJK_CHAR_RE.test(directText);
    if (
      directText.length >= (isZhText ? 30 : 60) &&
      closestSafe(el, "code,pre,table,nav,button,label,figcaption,kbd") === null
    ) {
      const lhPx = parseComputedLineHeightPx(cs.lineHeight, fontSizePx);
      const isMultiline = box.height > 0 ? box.height >= lhPx * 1.8 : includeZeroSize;
      const lhRatio = lhPx / fontSizePx;
      const minLeading = isZhText ? 1.4 : 1.3;
      if (isMultiline && lhRatio < minLeading) {
        pushIssue({
          ruleId: "TONE-VIS-TIGHT-LEADING",
          severity: "warning",
          message: `Multiline ${isZhText ? "CJK" : "Latin"} body leading is too tight (${lhRatio.toFixed(2)})`,
          measured: `line-height ${lhRatio.toFixed(2)}`,
          expected: isZhText
            ? ">= 1.40 (Tone UI prose target 1.76–1.82)"
            : ">= 1.30 (Tone UI prose target 1.62)",
          suggestion:
            "Use .tone-prose or --tone-leading-relaxed (1.62 EN / 1.76–1.82 ZH) on multiline paragraphs.",
          selector,
          element: el,
        });
      }
    }

    // (m) Accumulate TONE-VIS-WEIGHT-BALANCE (character-weighted non-heading text + >=36px giant metric numerals)
    if (
      closestSafe(el, WEIGHT_EXEMPT_SEL) === null &&
      !isButtonLinkElement(el, win) &&
      !isFormFieldLabel(el)
    ) {
      const normalizedChars = directText.replace(/\s+/g, " ").trim().length;
      if (normalizedChars > 0) {
        weightEls.push({ el, weight: fontWeight, chars: normalizedChars });
        totalWeightChars += normalizedChars;
        if (fontWeight >= 600) heavyWeightChars += normalizedChars;
        if (fontWeight >= 500) mediumPlusWeightChars += normalizedChars;
      }
    }

    if (
      fontSizePx >= 36 &&
      fontWeight >= 600 &&
      closestSafe(el, "h1,h2,h3,button,[role='button'],header a,nav a,.logo,[class*='brand']") ===
        null
    ) {
      const metricTxt = getElementText(el).replace(/\s+/g, " ");
      if (
        metricTxt.length > 0 &&
        metricTxt.length <= 20 &&
        /\d/.test(metricTxt) &&
        METRIC_NUM_RE.test(metricTxt) &&
        !Array.from(el.children).some(
          (child) => getElementText(child).replace(/\s+/g, " ") === metricTxt
        )
      ) {
        heavyDisplayNumCandidates.push({ el, size: fontSizePx, weight: fontWeight });
      }
    }
  }

  // --- Post-loop aggregated & cluster guards ---

  // 1) Broken <img> check under TONE-VIS-STUCK
  const images = body ? Array.from(body.querySelectorAll("img")) : [];
  for (const img of images) {
    if (isInspectorOwnedNode(img)) continue;
    const imgCs = win.getComputedStyle(img);
    if (
      img.hasAttribute("hidden") ||
      img.getAttribute("aria-hidden") === "true" ||
      imgCs.display === "none" ||
      imgCs.visibility === "hidden" ||
      resolveCumulativeOpacity(img, win) <= 0.05
    ) {
      continue;
    }
    const srcAttr = (img.getAttribute("src") || "").trim();
    if (srcAttr && img.complete && img.naturalWidth === 0) {
      pushIssue({
        ruleId: "TONE-VIS-STUCK",
        severity: "error",
        message: `Broken image failed to load ("${srcAttr.slice(0, 64)}")`,
        measured: "complete=true, naturalWidth=0",
        expected: "naturalWidth > 0",
        suggestion: "Verify image asset URL/CORS or provide a clean fallback.",
        selector: describeElementSelector(img),
        element: img,
      });
    }
  }

  // 2) Non-Tone filled card wall warning (>= 6 borderless shadowless filled tiles in one viewport band)
  if (nonToneFilledTiles.length >= 6) {
    const tileSet = new Set(nonToneFilledTiles);
    const outerTiles = nonToneFilledTiles.filter((tile) => {
      for (let p = tile.parentElement; p; p = p.parentElement) {
        if (tileSet.has(p)) return false;
      }
      return true;
    });
    if (outerTiles.length >= 6) {
      const band = maxInViewportBand(outerTiles, viewportHeight);
      if (band.length >= 6) {
        const rep = band[0]!;
        pushIssue({
          ruleId: "TONE-VIS-NESTED-CARD",
          severity: "warning",
          message: `Dense unframed card wall detected (${band.length} non-Tone filled tiles in one viewport)`,
          measured: `${band.length} borderless filled tiles`,
          expected: "Whitespace layering or structured .tone-card hierarchy",
          suggestion:
            "Consolidate scattered filled tiles into structured .tone-card surfaces or whitespace groups.",
          selector: describeElementSelector(rep),
          element: rep,
        });
      }
    }
  }

  // 3) TONE-VIS-STATUS-SLOP post-loop aggregations
  if (alertDotItems.length >= 2) {
    for (const el of alertDotItems) {
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "error",
        message: `Repeated alert status dots (${alertDotItems.length} occurrences)`,
        measured: `${alertDotItems.length} dot + alert-hue items`,
        expected: "1.5px linear AlertTriangle / XCircle micro-icons (TONE-024)",
        suggestion: "Replace repeated alert dots with <ToneBadge tone='warning'|'destructive'>.",
        selector: describeElementSelector(el),
        element: el,
      });
      flaggedStatus.add(el);
    }
  }

  for (const [word, els] of alertPillsByWord.entries()) {
    if (els.length < 3) continue;
    const band = maxInViewportBand(els, viewportHeight);
    if (band.length >= 3 && !band.some((el) => flaggedStatus.has(el))) {
      const rep = band[0]!;
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "error",
        message: `Repeated alert status pill "${word}" (${band.length}x in one viewport)`,
        measured: `${band.length} red alert pills`,
        expected: "Chromeless 1.5px icon + --tone-danger-ink without pill stacking",
        suggestion:
          "Replace repeated pastel alert pills with chromeless <ToneBadge tone='destructive'>.",
        selector: describeElementSelector(rep),
        element: rep,
      });
      for (const el of band) flaggedStatus.add(el);
    }
  }

  // Status slop branch 2a: duplicate status token in the same list/table row
  const rowReported = new Set<Element>();
  for (const item of statusEntries) {
    if (!item.row || rowReported.has(item.row) || item.clean.length < 2 || item.clean.length > 10) {
      continue;
    }
    const rowOthers = Array.from(item.row.querySelectorAll("*")).filter((n) => {
      if (n === item.el || n.contains(item.el) || item.el.contains(n)) return false;
      if (isElementVisiblyHidden(n, win.getComputedStyle(n), includeZeroSize)) return false;
      return hasStatusTokenMatch(hasDirectVisibleText(n), item.clean);
    });
    if (rowOthers.length > 0) {
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "warning",
        message: `Duplicate status label "${item.clean}" repeated inside the same row`,
        measured: `"${item.clean}" in row subtitle + status cell`,
        expected: "Single authoritative status indicator per row",
        suggestion: "Remove redundant status copy from row subtitles when a status column exists.",
        selector: describeElementSelector(item.el),
        element: item.el,
      });
      rowReported.add(item.row);
      flaggedStatus.add(item.el);
    }
  }

  // Status slop branch 2b: repeated chromatic status across list rows / viewport band / pills
  const byList = new Map<Element, Map<Element, Element>>();
  const byWord = new Map<string, Element[]>();
  const colorPills: Element[] = [];
  for (const item of statusEntries) {
    if (item.list && item.row) {
      let rowMap = byList.get(item.list);
      if (!rowMap) {
        rowMap = new Map<Element, Element>();
        byList.set(item.list, rowMap);
      }
      if (!rowMap.has(item.row)) rowMap.set(item.row, item.el);
    }
    const wordList = byWord.get(item.clean) ?? [];
    wordList.push(item.el);
    byWord.set(item.clean, wordList);
    if (item.isColorPill) colorPills.push(item.el);
  }

  for (const rowMap of byList.values()) {
    const els = Array.from(rowMap.values());
    if (els.length >= 2 && !els.some((el) => flaggedStatus.has(el))) {
      const rep = els[0]!;
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "warning",
        message: `Repeated chromatic routine statuses across ${els.length} list rows`,
        measured: `${els.length} colored status rows`,
        expected: "Monochrome ink + 1.5px icons for routine statuses; hue for exceptions only",
        suggestion:
          "Use neutral monochrome ink for everyday statuses and reserve color for warning/destructive exceptions.",
        selector: describeElementSelector(rep),
        element: rep,
      });
      for (const el of els) flaggedStatus.add(el);
    }
  }

  for (const [word, els] of byWord.entries()) {
    if (els.length < 2) continue;
    const band = maxInViewportBand(els, viewportHeight);
    if (band.length >= 2 && !band.some((el) => flaggedStatus.has(el))) {
      const rep = band[0]!;
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "warning",
        message: `Repeated chromatic status "${word}" (${band.length}x in viewport)`,
        measured: `${band.length} chromatic "${word}" nodes`,
        expected: "Quiet monochrome status ink with exception-only semantic color",
        suggestion: "Demote routine repeated status labels to --tone-ink / --tone-ink-secondary.",
        selector: describeElementSelector(rep),
        element: rep,
      });
      for (const el of band) flaggedStatus.add(el);
    }
  }

  if (colorPills.length >= 2) {
    const band = maxInViewportBand(colorPills, viewportHeight);
    if (band.length >= 2 && !band.some((el) => flaggedStatus.has(el))) {
      const rep = band[0]!;
      pushIssue({
        ruleId: "TONE-VIS-STATUS-SLOP",
        severity: "error",
        message: `Repeated chromatic pills (${band.length}x in viewport) violate TONE-024`,
        measured: `${band.length} chromatic pills`,
        expected: "Chromeless 1.5px icon badges or monochrome neutral chips",
        suggestion:
          "Replace chromatic pill clutter with chromeless <ToneBadge> or neutral metadata chips.",
        selector: describeElementSelector(rep),
        element: rep,
      });
    }
  }

  // Status slop branch D: decorative chromatic icon circles (>= 3 in viewport band)
  if (decoIconCandidates.length >= 3) {
    const decoSet = new Set(decoIconCandidates);
    const outerDeco = decoIconCandidates.filter((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) {
        if (decoSet.has(p)) return false;
      }
      return true;
    });
    if (outerDeco.length >= 3) {
      const band = maxInViewportBand(outerDeco, viewportHeight);
      if (band.length >= 3) {
        const rep = band[0]!;
        pushIssue({
          ruleId: "TONE-VIS-STATUS-SLOP",
          severity: "warning",
          message: `Decorative colored icon circles (${band.length}x in viewport) break 90/9/1 restraint`,
          measured: `${band.length} chromatic 20–56px icon shells`,
          expected: "Direct 1.5px monochrome linear icons without pastel circle shells",
          suggestion:
            "Strip chromatic circular icon backgrounds and render clean 1.5px Lucide icons directly.",
          selector: describeElementSelector(rep),
          element: rep,
        });
      }
    }
  }

  // 4) TONE-VIS-WEIGHT-BALANCE post-loop checks
  if (weightEls.length >= 8 && totalWeightChars >= 40) {
    const heavyRatio = heavyWeightChars / totalWeightChars;
    const medRatio = mediumPlusWeightChars / totalWeightChars;
    if (heavyRatio >= 0.35) {
      const first = weightEls.find((item) => item.weight >= 600);
      if (first) {
        pushIssue({
          ruleId: "TONE-VIS-WEIGHT-BALANCE",
          severity: "warning",
          message: `Body and list text overuses >= 600 semibold weight (${Math.round(heavyRatio * 100)}% of characters)`,
          measured: `${Math.round(heavyRatio * 100)}% >=600 (${heavyWeightChars}/${totalWeightChars} chars)`,
          expected: "< 35% of non-heading/non-button copy at >= 600",
          suggestion:
            "Keep body copy and list items at font-weight 400 (regular) and reserve 600 strictly for headings/hero KPIs.",
          selector: describeElementSelector(first.el),
          element: first.el,
        });
      }
    } else if (medRatio >= 0.75) {
      const first = weightEls.find((item) => item.weight >= 500);
      if (first) {
        pushIssue({
          ruleId: "TONE-VIS-WEIGHT-BALANCE",
          severity: "warning",
          message: `Body and list text overuses >= 500 medium weight (${Math.round(medRatio * 100)}% of characters)`,
          measured: `${Math.round(medRatio * 100)}% >=500 (${mediumPlusWeightChars}/${totalWeightChars} chars)`,
          expected: "< 75% of non-heading/non-label copy at >= 500",
          suggestion:
            "Use 400 weight for running copy and secondary rows so 500/600 hierarchy remains distinct.",
          selector: describeElementSelector(first.el),
          element: first.el,
        });
      }
    }
  }

  if (heavyDisplayNumCandidates.length >= 3) {
    const bandEls = maxInViewportBand(
      heavyDisplayNumCandidates.map((c) => c.el),
      viewportHeight
    );
    if (bandEls.length >= 3) {
      const bandSet = new Set(bandEls);
      const firstMatch = heavyDisplayNumCandidates.find((c) => bandSet.has(c.el));
      if (firstMatch) {
        pushIssue({
          ruleId: "TONE-VIS-WEIGHT-BALANCE",
          severity: "warning",
          message: `${bandEls.length} giant display numerals (>= 36px) simultaneously use >= 600 weight`,
          measured: `${bandEls.length} metrics (${Math.round(firstMatch.size)}px / weight ${firstMatch.weight})`,
          expected:
            "Light 300 (.tone-telemetry-num) or regular 400 for >= 36px hero telemetry numerals",
          suggestion:
            "Apply .tone-telemetry-num (weight 300) or <ToneKpiCard appearance='hero'> for >= 36px hero metrics.",
          selector: describeElementSelector(firstMatch.el),
          element: firstMatch.el,
        });
      }
    }
  }

  // 5) TONE-VIS-DIALOG-ACTIONS — Open form dialog submit/last action reachability
  if (viewportWidth > 0 && viewportHeight > 0) {
    const dialogs = Array.from(
      doc.querySelectorAll("dialog[open],[role='dialog'],[role='alertdialog'],[aria-modal='true']")
    );
    const missedActions = new Set<Element>();
    for (const dialog of dialogs) {
      if (
        isInspectorOwnedNode(dialog) ||
        closestSafe(dialog, "[hidden],[aria-hidden='true'],[data-state='closed'],[data-closed]") !==
          null
      ) {
        continue;
      }
      const dcs = win.getComputedStyle(dialog);
      if (isElementVisiblyHidden(dialog, dcs, includeZeroSize)) continue;
      if (resolveCumulativeOpacity(dialog, win) <= 0.05) continue;
      const dr = dialog.getBoundingClientRect();
      if (dr.width <= 0 || dr.height <= 0 || dr.bottom <= 0 || dr.top >= viewportHeight) continue;
      if (dialog.querySelector("form,input:not([type='hidden']),textarea,select") === null)
        continue;

      const buttons = Array.from(
        dialog.querySelectorAll("button,[role='button'],input[type='submit'],input[type='button']")
      ).filter(
        (b) =>
          !matchesSafe(b, DIALOG_CLOSE_SEL) &&
          !isControlDisabled(b) &&
          !isElementVisiblyHidden(b, win.getComputedStyle(b), includeZeroSize) &&
          resolveCumulativeOpacity(b, win) > 0.05
      );
      if (buttons.length === 0) continue;

      const targets = new Set<Element>([
        buttons[buttons.length - 1]!,
        ...buttons.filter((b) => b.getAttribute("type") === "submit"),
      ]);
      for (const button of targets) {
        if (!isDialogActionReachable(button, dialog, win, viewportWidth, viewportHeight)) {
          missedActions.add(button);
        }
      }
    }

    for (const button of missedActions) {
      pushIssue({
        ruleId: "TONE-VIS-DIALOG-ACTIONS",
        severity: "error",
        message:
          "Form dialog primary/submit action is clipped outside viewport or inner scroll area",
        measured: "action button unreachable without scrolling dialog",
        expected: "Submit/primary action pinned in visible ToneDialogFooter within viewport",
        suggestion:
          "Place scrollable content inside <ToneDialogBody> and keep submit actions pinned in <ToneDialogFooter>.",
        selector: describeElementSelector(button),
        element: button,
      });
    }
  }

  // 6) TONE-VIS-BILINGUAL-LEAK — Chinese pages leaking full English sentences (respects [lang] subtree override)
  const docLang = (doc.documentElement.getAttribute("lang") || "").toLowerCase();
  if (docLang.startsWith("zh") && body) {
    const bodyText = getElementText(body);
    const zhCount = (bodyText.match(/[\u4e00-\u9fff]/g) || []).length;
    const enWords = (bodyText.match(/[A-Za-z]+/g) || []).length;
    if (zhCount >= 10 && zhCount / (zhCount + enWords) > 0.3) {
      const proseNodes = Array.from(body.querySelectorAll("p,blockquote,figcaption"));
      for (const el of proseNodes) {
        if (isInspectorOwnedNode(el)) continue;
        const ecs = win.getComputedStyle(el);
        if (isElementVisiblyHidden(el, ecs, includeZeroSize)) continue;
        if (resolveCumulativeOpacity(el, win) <= 0.05) continue;
        if (
          closestSafe(
            el,
            "h1,h2,h3,h4,h5,h6,nav,code,pre,[aria-hidden='true'],[data-tone-demo-locale='en'],[data-tone-bilingual-exempt]"
          ) !== null
        ) {
          continue;
        }
        // Respect explicit non-zh lang subtree overrides (e.g., bilingual EN/ZH side-by-side showcases)
        const closestLangNode = closestSafe(el, "[lang]");
        const closestLang = (closestLangNode?.getAttribute("lang") || "").toLowerCase();
        if (closestLang && !closestLang.startsWith("zh")) continue;

        const cleanText = extractTextWithoutCode(el);
        EN_SENTENCE_RE.lastIndex = 0;
        let match: RegExpExecArray | null;
        while ((match = EN_SENTENCE_RE.exec(cleanText)) !== null) {
          const seg = match[0];
          if (/^[A-Z0-9\s'’-]+$/.test(seg)) continue;
          const words = seg.split(/\s+/);
          if (words.every((w) => /^[A-Z]/.test(w))) continue;
          const funcCount = words.filter((w) => EN_FUNC_WORD_RE.test(w)).length;
          if (funcCount >= 2) {
            pushIssue({
              ruleId: "TONE-VIS-BILINGUAL-LEAK",
              severity: "warning",
              message: `Chinese page leaks English prose sentence: "${seg.slice(0, 36)}"`,
              measured: seg.slice(0, 48),
              expected: "Natural Chinese prose (or explicit lang='en' for intentional EN examples)",
              suggestion:
                "Translate leaked English prose into Chinese, or wrap intentional bilingual examples in lang='en'.",
              selector: describeElementSelector(el),
              element: el,
            });
            break;
          }
        }
      }
    }
  }

  // 7) TONE-VIS-G2 — Apple G² continuous curvature, optical --tone-g2-scale compensation & capsule/circle purity
  const winCss = (win as unknown as { CSS?: { supports?: (p: string, v?: string) => boolean } })
    .CSS;
  const supportsCornerShape =
    typeof winCss?.supports === "function" &&
    winCss.supports("corner-shape", "squircle") &&
    !winCss.supports("corner-shape", "__tone_invalid__");
  if (supportsCornerShape && tokensResolved) {
    const rootRadiusAttr = doc.documentElement?.getAttribute("data-tone-radius") ?? "";
    const rootCornerMode = doc.documentElement?.getAttribute("data-tone-corner-mode") ?? "";
    if (rootRadiusAttr !== "none" && rootCornerMode !== "round") {
      const rawG2Scale = rootStyle.getPropertyValue("--tone-g2-scale").trim();
      const parsedG2Scale = Number.parseFloat(rawG2Scale);
      if (!Number.isFinite(parsedG2Scale) || parsedG2Scale <= 1.05) {
        pushIssue({
          ruleId: "TONE-VIS-G2",
          severity: "error",
          message:
            "Root :root lost Apple G² optical compensation (--tone-g2-scale must exceed 1.05 under @supports (corner-shape: squircle))",
          measured: `--tone-g2-scale=${rawG2Scale || "(unset)"}`,
          expected: "--tone-g2-scale >= 1.35 (default 1.55)",
          suggestion:
            "Preserve @supports (corner-shape: squircle) --tone-g2-scale compensation in tokens.css and theme overrides.",
          selector: ":root",
          element: doc.documentElement,
        });
      }
    }

    let g2Violations = 0;
    for (let i = 0; i < limit && g2Violations < 8; i++) {
      const el = allElements[i]!;
      if (isInspectorOwnedNode(el)) continue;
      const ns = (el as Element & { namespaceURI?: string | null }).namespaceURI;
      if (ns === "http://www.w3.org/2000/svg") continue;
      if (closestSafe(el, '[data-tone-corner-mode="round"], [data-tone-radius="none"]')) continue;
      const rect = el.getBoundingClientRect();
      if (!includeZeroSize && (rect.width < 10 || rect.height < 10)) continue;
      const st = win.getComputedStyle(el);
      if (
        st.display === "none" ||
        st.visibility === "hidden" ||
        Number.parseFloat(st.opacity) < 0.05
      ) {
        continue;
      }
      const maxR = Math.max(
        parsePx(st.borderTopLeftRadius),
        parsePx(st.borderTopRightRadius),
        parsePx(st.borderBottomRightRadius),
        parsePx(st.borderBottomLeftRadius)
      );
      if (maxR <= 2) continue;
      const cs = st.getPropertyValue("corner-shape").trim();
      if (!cs) continue;

      const w = rect.width || 1;
      const h = rect.height || 1;
      const aspect = Math.max(w / h, h / w);
      const isSquareCircle = Math.abs(w - h) <= 2 && maxR >= 999;

      if (isSquareCircle && cs === "superellipse(1.75)") {
        g2Violations++;
        pushIssue({
          ruleId: "TONE-VIS-G2",
          severity: "error",
          message: `1:1 circular element degraded to boxy superellipse(1.75) instead of round`,
          measured: `${Math.round(w)}x${Math.round(h)} r=${maxR.toFixed(0)}px corner-shape=${cs}`,
          expected: "corner-shape: round / superellipse(1)",
          suggestion:
            "Use rounded-full (without .tone-corner-apple) for 1:1 circles so corner-shape resolves to round.",
          selector: describeElementSelector(el),
          element: el,
        });
      } else if (!isSquareCircle && maxR >= 999 && aspect > 1.25) {
        if (isRoundCornerShape(cs) || cs === "superellipse(1.75)") {
          g2Violations++;
          pushIssue({
            ruleId: "TONE-VIS-G2",
            severity: "error",
            message: `Rectangular capsule has corner-shape: ${cs} instead of Apple G² superellipse(1.06)`,
            measured: `${Math.round(w)}x${Math.round(h)} r=${maxR.toFixed(0)}px corner-shape=${cs}`,
            expected: "corner-shape: superellipse(1.06)",
            suggestion:
              "Use rounded-[var(--tone-radius-pill)] (never rounded-full or .tone-corner-apple) on rectangular capsules, and inherit corner-shape on rounded-[inherit] wrappers.",
            selector: describeElementSelector(el),
            element: el,
          });
        }
      } else if (maxR > 2 && maxR < 100 && aspect > 1.2 && isRoundCornerShape(cs)) {
        g2Violations++;
        pushIssue({
          ruleId: "TONE-VIS-G2",
          severity: "error",
          message: `Rectangular surface/control fell back to plain circular ${cs} instead of Apple G² superellipse`,
          measured: `${Math.round(w)}x${Math.round(h)} r=${maxR.toFixed(1)}px corner-shape=${cs}`,
          expected: "corner-shape: superellipse(1.75)",
          suggestion:
            "Remove conflicting corner-shape: round / .rounded-full overrides so Apple G² continuous curvature applies.",
          selector: describeElementSelector(el),
          element: el,
        });
      } else if (cs === "superellipse(1.75)" && maxR > 2 && maxR < 100 && aspect > 1.25) {
        const minSide = Math.min(w, h);
        const bgAlpha = parseCssColor(st.backgroundColor)?.a ?? 0;
        const hasVisiblePaint = hasVisibleBorderOrShadow(st) || bgAlpha > 0.02;
        if (minSide >= 24 && maxR >= minSide / 2 - 0.5 && hasVisiblePaint) {
          g2Violations++;
          pushIssue({
            ruleId: "TONE-VIS-G2",
            severity: "warning",
            message: `Non-pill superellipse(1.75) rectangle is radius-clamped into a bulgy pseudo-capsule`,
            measured: `${Math.round(w)}x${Math.round(h)} r=${maxR.toFixed(1)}px (half-minSide=${(minSide / 2).toFixed(1)}px) corner-shape=${cs}`,
            expected: `r <= ${(minSide * 0.42).toFixed(1)}px or rounded-[var(--tone-radius-pill)] (superellipse(1.06))`,
            suggestion:
              "Step down one --tone-radius-* tier (keep r <= 42% of min side) or use a true G² capsule rounded-[var(--tone-radius-pill)].",
            selector: describeElementSelector(el),
            element: el,
          });
        }
      }
    }
  }

  const score = computeAlignmentScore(issues);
  const errorCount = issues.filter((i) => i.severity === "error").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;

  return {
    version: TONE_INSPECTOR_VERSION,
    timestamp: new Date().toISOString(),
    url: win.location?.href ?? "",
    title: doc.title || "",
    mode: darkMode ? "dark" : "light",
    viewport: { width: viewportWidth, height: viewportHeight },
    score,
    grade: classifyAlignmentGrade(score),
    errorCount,
    warningCount,
    tokens: {
      bg: tokenBg,
      surface: tokenSurface,
      ink: tokenInk,
      resolved: tokensResolved,
      missing: missingTokens,
    },
    issues,
  };
}

// ============================================================================
// 4. Actionable Markdown Critique Report Formatter
// ============================================================================

export function formatInspectorMarkdownReport(report: ToneInspectorReport): string {
  const gradeLabel =
    report.grade === "aligned"
      ? "Aligned"
      : report.grade === "polish"
        ? "Needs Polish"
        : "Off-System";

  const lines: string[] = [
    `# Tone UI Visual Inspector Report`,
    "",
    `- **Alignment Score**: **${report.score}/100** (${gradeLabel})`,
    `- **Issues**: ${report.errorCount} error(s), ${report.warningCount} warning(s)`,
    `- **Mode / Viewport**: \`${report.mode}\` · ${report.viewport.width}×${report.viewport.height}`,
    ...(report.url ? [`- **URL**: ${report.url}`] : []),
    `- **Core Tokens**: ${
      report.tokens.resolved
        ? `Resolved (\`--tone-bg: ${report.tokens.bg}\`, \`--tone-bg-surface: ${report.tokens.surface}\`, \`--tone-ink: ${report.tokens.ink}\`)`
        : `Missing (${report.tokens.missing.map((t) => `\`${t}\``).join(", ")})`
    }`,
    "",
  ];

  if (report.issues.length === 0) {
    lines.push("Zero visual alignment issues detected. Page conforms to Tone UI.");
    lines.push("");
    lines.push("> Audited with Tone UI Skill · https://tonenote.chendahuang.com/skill");
    return lines.join("\n");
  }

  lines.push("## Findings & Actionable Fixes", "");
  const grouped = new Map<ToneInspectorRuleId, ToneInspectorIssue[]>();
  for (const issue of report.issues) {
    const list = grouped.get(issue.ruleId) ?? [];
    list.push(issue);
    grouped.set(issue.ruleId, list);
  }

  for (const [ruleId, ruleIssues] of grouped.entries()) {
    lines.push(`### ${ruleId} (${ruleIssues.length})`);
    for (const item of ruleIssues.slice(0, 12)) {
      const badge = item.severity === "error" ? "ERROR" : "WARN";
      const detail =
        item.measured && item.expected
          ? ` — measured \`${item.measured}\`, expected \`${item.expected}\``
          : "";
      lines.push(`- **[${badge}]** \`${item.selector}\`: ${item.message}${detail}`);
      lines.push(`  - Fix: ${item.suggestion}`);
    }
    if (ruleIssues.length > 12) {
      lines.push(`- _...and ${ruleIssues.length - 12} more ${ruleId} finding(s)._`);
    }
    lines.push("");
  }

  lines.push("> Audited with Tone UI Skill · https://tonenote.chendahuang.com/skill");
  return lines.join("\n").trimEnd();
}

// ============================================================================
// 5. Shadow DOM Visual Overlay & Floating HUD Pill
// ============================================================================

const HUD_STYLES = `
:host {
  all: initial;
  position: fixed;
  inset: 0;
  z-index: 2147483646;
  pointer-events: none;
  font-family: "Tone Sans", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  font-size: 13px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.ti-root {
  --ti-bg: #ffffff;
  --ti-bg-subtle: #f7f7f5;
  --ti-ink: #1a1a17;
  --ti-ink-secondary: #383733;
  --ti-ink-muted: #504f4a;
  --ti-border: #e8e8e3;
  --ti-border-strong: #d2d1cb;
  --ti-hover: rgba(26, 26, 23, 0.055);
  --ti-primary: #1a1a17;
  --ti-on-primary: #fdfdfc;
  --ti-danger: #ce2d32;
  --ti-on-danger: #ffffff;
  --ti-danger-soft: rgba(206, 45, 50, 0.08);
  --ti-warning: #b37400;
  --ti-warning-border: #d99b18;
  --ti-warning-soft: rgba(217, 155, 24, 0.09);
  --ti-success: #1a7e64;
  --ti-shadow: 0 12px 32px -8px rgba(26, 26, 23, 0.16), 0 2px 6px -1px rgba(26, 26, 23, 0.07);
  --ti-focus: 0 0 0 2px var(--ti-bg), 0 0 0 4px var(--ti-ink);
}

.ti-root[data-mode="dark"] {
  --ti-bg: #1b1b19;
  --ti-bg-subtle: #242421;
  --ti-ink: #f4f4f1;
  --ti-ink-secondary: #cfcfc9;
  --ti-ink-muted: #a1a09a;
  --ti-border: #2e2d2a;
  --ti-border-strong: #494844;
  --ti-hover: rgba(255, 255, 255, 0.07);
  --ti-primary: #f4f4f1;
  --ti-on-primary: #111110;
  --ti-danger: #f25c61;
  --ti-on-danger: #1a1a17;
  --ti-danger-soft: rgba(242, 92, 97, 0.13);
  --ti-warning: #ffc53d;
  --ti-warning-border: #ffc53d;
  --ti-warning-soft: rgba(255, 197, 61, 0.12);
  --ti-success: #3dd68c;
  --ti-shadow: 0 16px 38px -8px rgba(0, 0, 0, 0.55), 0 2px 8px -2px rgba(0, 0, 0, 0.35);
}

.ti-overlays {
  position: fixed;
  inset: 0;
  pointer-events: none;
}

.ti-overlays[hidden] {
  display: none;
}

.ti-box {
  position: fixed;
  border-radius: var(--tone-radius-sm, 6px);
  corner-shape: var(--tone-corner-shape, superellipse(1.75));
  pointer-events: none;
  border: 1.5px solid var(--ti-danger);
  background: var(--ti-danger-soft);
}

.ti-box[data-severity="warning"] {
  border-color: var(--ti-warning-border);
  background: var(--ti-warning-soft);
}

.ti-box[data-pulse="true"] {
  outline: 3px solid var(--ti-ink);
  outline-offset: 2px;
}

.ti-tag {
  position: absolute;
  top: -1px;
  left: -1px;
  transform: translateY(-100%);
  padding: 1px 6px;
  border-radius: calc(var(--tone-radius-sm, 6px) * 0.67) calc(var(--tone-radius-sm, 6px) * 0.67) calc(var(--tone-radius-sm, 6px) * 0.67) 0;
  corner-shape: var(--tone-corner-shape, superellipse(1.75));
  background: var(--ti-danger);
  color: var(--ti-on-danger);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ti-box[data-severity="warning"] .ti-tag {
  background: var(--ti-warning-border);
  color: #1a1a17;
}

.ti-dock {
  position: fixed;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  pointer-events: auto;
  max-width: calc(100vw - 32px);
}

.ti-panel {
  width: min(420px, calc(100vw - 32px));
  max-height: min(52vh, 420px);
  display: flex;
  flex-direction: column;
  background: var(--ti-bg);
  color: var(--ti-ink);
  border: 1px solid var(--ti-border-strong);
  border-radius: var(--tone-radius-lg, 16px);
  corner-shape: var(--tone-corner-shape, superellipse(1.75));
  box-shadow: var(--ti-shadow);
  overflow: hidden;
}

.ti-panel[hidden] {
  display: none;
}

.ti-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--ti-border);
  background: var(--ti-bg-subtle);
  font-size: 13px;
  font-weight: 600;
}

.ti-list {
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ti-item {
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  border-radius: var(--tone-radius-md, 10px);
  corner-shape: var(--tone-corner-shape, superellipse(1.75));
  background: transparent;
  color: var(--ti-ink);
  padding: 8px 10px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-family: inherit;
  font-size: 12px;
  transition: background-color 110ms ease-out, border-color 110ms ease-out;
}

.ti-item:hover {
  background: var(--ti-hover);
  border-color: var(--ti-border);
}

.ti-item:focus-visible {
  outline: none;
  box-shadow: var(--ti-focus);
}

.ti-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ti-rule {
  font-weight: 600;
  color: var(--ti-danger);
  font-variant-numeric: tabular-nums;
}

.ti-item[data-severity="warning"] .ti-rule {
  color: var(--ti-warning);
}

.ti-selector {
  color: var(--ti-ink-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ti-msg {
  color: var(--ti-ink);
  font-size: 12px;
  font-weight: 500;
}

.ti-fix {
  color: var(--ti-ink-muted);
  font-size: 12px;
  font-weight: 400;
}

.ti-pill {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 8px 6px 12px;
  background: var(--ti-bg);
  color: var(--ti-ink);
  border: 1px solid var(--ti-border-strong);
  border-radius: var(--tone-radius-pill, 9999px);
  corner-shape: superellipse(1.06);
  box-shadow: var(--ti-shadow);
}

.ti-score {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding-right: 4px;
}

.ti-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--tone-radius-pill, 9999px);
  corner-shape: round;
  background: var(--ti-success);
  flex-shrink: 0;
}

.ti-dot[data-grade="polish"] {
  background: var(--ti-warning-border);
}

.ti-dot[data-grade="off-system"] {
  background: var(--ti-danger);
}

.ti-counts {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ti-ink-muted);
  font-variant-numeric: tabular-nums;
  padding-right: 4px;
}

.ti-count-err {
  color: var(--ti-danger);
}

.ti-count-warn {
  color: var(--ti-warning);
}

.ti-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--ti-border);
  border-radius: var(--tone-radius-pill, 9999px);
  corner-shape: superellipse(1.06);
  background: transparent;
  color: var(--ti-ink-secondary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 110ms ease-out, border-color 110ms ease-out, color 110ms ease-out;
}

.ti-btn:hover {
  background: var(--ti-hover);
  border-color: var(--ti-border-strong);
  color: var(--ti-ink);
}

.ti-btn[data-active="true"] {
  background: var(--ti-primary);
  border-color: transparent;
  color: var(--ti-on-primary);
}

.ti-btn:focus-visible {
  outline: none;
  box-shadow: var(--ti-focus);
}

.ti-btn-icon {
  width: 28px;
  padding: 0;
}
`;

async function copyTextToClipboard(text: string, doc: Document): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy execCommand fallback
  }
  try {
    const ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "true");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    doc.body?.appendChild(ta);
    ta.select();
    const ok = typeof doc.execCommand === "function" ? doc.execCommand("copy") : false;
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function mountToneInspector(options: ToneInspectorOptions = {}): ToneInspectorHandle {
  const doc = options.doc ?? (typeof document !== "undefined" ? document : undefined);
  const win =
    options.win ?? doc?.defaultView ?? (typeof window !== "undefined" ? window : undefined);
  if (!doc || !win) {
    const emptyReport = inspectToneDocument(options);
    return {
      version: TONE_INSPECTOR_VERSION,
      scan: () => emptyReport,
      report: () => emptyReport,
      toggleHighlights: () => false,
      formatMarkdown: (r) => formatInspectorMarkdownReport(r ?? emptyReport),
      copyReport: async () => false,
      destroy: () => {},
    };
  }

  // Clean up any previous mounted inspector instance cleanly
  const existing = (win as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector;
  if (existing && typeof existing.destroy === "function") {
    existing.destroy();
  }
  doc.querySelectorAll(`[${INSPECTOR_ROOT_ATTR}]`).forEach((node) => node.remove());

  const host = doc.createElement("div");
  host.setAttribute(INSPECTOR_ROOT_ATTR, "true");
  const shadow = host.attachShadow({ mode: "open" });

  const styleEl = doc.createElement("style");
  styleEl.textContent = HUD_STYLES;
  shadow.appendChild(styleEl);

  const rootEl = doc.createElement("div");
  rootEl.className = "ti-root";
  shadow.appendChild(rootEl);

  const overlaysEl = doc.createElement("div");
  overlaysEl.className = "ti-overlays";
  rootEl.appendChild(overlaysEl);

  const dockEl = doc.createElement("div");
  dockEl.className = "ti-dock";
  rootEl.appendChild(dockEl);

  const panelEl = doc.createElement("div");
  panelEl.className = "ti-panel";
  panelEl.hidden = true;
  dockEl.appendChild(panelEl);

  const panelHead = doc.createElement("div");
  panelHead.className = "ti-panel-head";
  panelEl.appendChild(panelHead);

  const panelTitle = doc.createElement("span");
  panelTitle.textContent = "Tone Visual Inspector";
  panelHead.appendChild(panelTitle);

  const panelMode = doc.createElement("span");
  panelMode.style.fontWeight = "400";
  panelMode.style.opacity = "0.75";
  panelHead.appendChild(panelMode);

  const listEl = doc.createElement("div");
  listEl.className = "ti-list";
  panelEl.appendChild(listEl);

  const pillEl = doc.createElement("div");
  pillEl.className = "ti-pill";
  pillEl.setAttribute("role", "region");
  pillEl.setAttribute("aria-label", "Tone UI Visual Inspector");
  dockEl.appendChild(pillEl);

  const scoreWrap = doc.createElement("span");
  scoreWrap.className = "ti-score";
  const dotEl = doc.createElement("span");
  dotEl.className = "ti-dot";
  const scoreText = doc.createElement("span");
  scoreWrap.appendChild(dotEl);
  scoreWrap.appendChild(scoreText);
  pillEl.appendChild(scoreWrap);

  const countsEl = doc.createElement("span");
  countsEl.className = "ti-counts";
  pillEl.appendChild(countsEl);

  const detailsBtn = doc.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "ti-btn";
  detailsBtn.textContent = "Issues";
  pillEl.appendChild(detailsBtn);

  const toggleBtn = doc.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "ti-btn";
  toggleBtn.textContent = "Highlights";
  pillEl.appendChild(toggleBtn);

  const rescanBtn = doc.createElement("button");
  rescanBtn.type = "button";
  rescanBtn.className = "ti-btn";
  rescanBtn.textContent = "Re-scan";
  pillEl.appendChild(rescanBtn);

  const copyBtn = doc.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "ti-btn";
  copyBtn.textContent = "Copy Report";
  pillEl.appendChild(copyBtn);

  const closeBtn = doc.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "ti-btn ti-btn-icon";
  closeBtn.setAttribute("aria-label", "Close Tone Inspector");
  closeBtn.textContent = "×";
  pillEl.appendChild(closeBtn);

  let highlightsVisible = true;
  let lastReport: ToneInspectorReport | null = null;
  let rafId = 0;
  let boxMap = new Map<string, HTMLElement>();

  const renderOverlays = () => {
    overlaysEl.innerHTML = "";
    boxMap = new Map<string, HTMLElement>();
    if (!highlightsVisible || !lastReport) {
      overlaysEl.hidden = true;
      return;
    }
    overlaysEl.hidden = false;

    const vw = win.innerWidth || doc.documentElement.clientWidth || 0;
    const vh = win.innerHeight || doc.documentElement.clientHeight || 0;

    for (const issue of lastReport.issues) {
      if (!issue.element || typeof issue.element.getBoundingClientRect !== "function") continue;
      const rect = issue.element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (
        vw > 0 &&
        vh > 0 &&
        (rect.bottom < 0 || rect.top > vh || rect.right < 0 || rect.left > vw)
      ) {
        continue;
      }

      const box = doc.createElement("div");
      box.className = "ti-box";
      box.setAttribute("data-severity", issue.severity);
      box.style.left = `${Math.round(rect.left)}px`;
      box.style.top = `${Math.round(rect.top)}px`;
      box.style.width = `${Math.max(4, Math.round(rect.width))}px`;
      box.style.height = `${Math.max(4, Math.round(rect.height))}px`;

      const tag = doc.createElement("span");
      tag.className = "ti-tag";
      tag.textContent = issue.ruleId.replace("TONE-VIS-", "");
      box.appendChild(tag);

      overlaysEl.appendChild(box);
      boxMap.set(issue.id, box);
    }
  };

  const renderHud = (rep: ToneInspectorReport) => {
    rootEl.setAttribute("data-mode", rep.mode);
    dotEl.setAttribute("data-grade", rep.grade);
    scoreText.textContent = `Tone ${rep.score}/100`;
    panelMode.textContent = `${rep.mode} · ${rep.viewport.width}×${rep.viewport.height}`;

    countsEl.innerHTML = "";
    const errSpan = doc.createElement("span");
    errSpan.className = rep.errorCount > 0 ? "ti-count-err" : "";
    errSpan.textContent = `${rep.errorCount}E`;
    const sep = doc.createElement("span");
    sep.textContent = "·";
    const warnSpan = doc.createElement("span");
    warnSpan.className = rep.warningCount > 0 ? "ti-count-warn" : "";
    warnSpan.textContent = `${rep.warningCount}W`;
    countsEl.appendChild(errSpan);
    countsEl.appendChild(sep);
    countsEl.appendChild(warnSpan);

    toggleBtn.setAttribute("data-active", highlightsVisible ? "true" : "false");
    detailsBtn.setAttribute("data-active", !panelEl.hidden ? "true" : "false");

    listEl.innerHTML = "";
    if (rep.issues.length === 0) {
      const okItem = doc.createElement("div");
      okItem.className = "ti-item";
      okItem.textContent = "All Tone UI visual invariants passed.";
      listEl.appendChild(okItem);
    } else {
      for (const issue of rep.issues) {
        const btn = doc.createElement("button");
        btn.type = "button";
        btn.className = "ti-item";
        btn.setAttribute("data-severity", issue.severity);

        const top = doc.createElement("div");
        top.className = "ti-item-top";
        const ruleSpan = doc.createElement("span");
        ruleSpan.className = "ti-rule";
        ruleSpan.textContent = issue.ruleId;
        const selSpan = doc.createElement("span");
        selSpan.className = "ti-selector";
        selSpan.textContent = issue.selector;
        top.appendChild(ruleSpan);
        top.appendChild(selSpan);

        const msgSpan = doc.createElement("div");
        msgSpan.className = "ti-msg";
        msgSpan.textContent = issue.message;

        const fixSpan = doc.createElement("div");
        fixSpan.className = "ti-fix";
        fixSpan.textContent = issue.suggestion;

        btn.appendChild(top);
        btn.appendChild(msgSpan);
        btn.appendChild(fixSpan);

        btn.addEventListener("click", () => {
          if (issue.element && typeof issue.element.scrollIntoView === "function") {
            issue.element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          highlightsVisible = true;
          toggleBtn.setAttribute("data-active", "true");
          renderOverlays();
          const box = boxMap.get(issue.id);
          if (box) {
            box.setAttribute("data-pulse", "true");
            win.setTimeout(() => box.removeAttribute("data-pulse"), 900);
          }
        });

        listEl.appendChild(btn);
      }
    }

    renderOverlays();
  };

  const scan = (): ToneInspectorReport => {
    lastReport = inspectToneDocument({ ...options, doc, win });
    renderHud(lastReport);
    return lastReport;
  };

  const scheduleOverlaySync = () => {
    if (!highlightsVisible || rafId !== 0) return;
    rafId = win.requestAnimationFrame(() => {
      rafId = 0;
      renderOverlays();
    });
  };

  const toggleHighlights = (visible?: boolean): boolean => {
    highlightsVisible = visible ?? !highlightsVisible;
    toggleBtn.setAttribute("data-active", highlightsVisible ? "true" : "false");
    renderOverlays();
    return highlightsVisible;
  };

  const copyReport = async (): Promise<boolean> => {
    const rep = lastReport ?? scan();
    const md = formatInspectorMarkdownReport(rep);
    const ok = await copyTextToClipboard(md, doc);
    copyBtn.textContent = ok ? "Copied" : "Copy Failed";
    win.setTimeout(() => {
      copyBtn.textContent = "Copy Report";
    }, 1800);
    return ok;
  };

  const onToggleDetails = () => {
    panelEl.hidden = !panelEl.hidden;
    detailsBtn.setAttribute("data-active", !panelEl.hidden ? "true" : "false");
  };

  const onToggleHighlights = () => {
    toggleHighlights();
  };

  const onRescan = () => {
    scan();
  };

  const onCopy = () => {
    void copyReport();
  };

  const destroy = () => {
    if (rafId !== 0) {
      win.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    win.removeEventListener("scroll", scheduleOverlaySync, true);
    win.removeEventListener("resize", scheduleOverlaySync);
    detailsBtn.removeEventListener("click", onToggleDetails);
    toggleBtn.removeEventListener("click", onToggleHighlights);
    rescanBtn.removeEventListener("click", onRescan);
    copyBtn.removeEventListener("click", onCopy);
    closeBtn.removeEventListener("click", destroy);
    host.remove();
    const g = win as unknown as { __toneInspector?: ToneInspectorHandle };
    if (g.__toneInspector === handle) {
      delete g.__toneInspector;
    }
  };

  detailsBtn.addEventListener("click", onToggleDetails);
  toggleBtn.addEventListener("click", onToggleHighlights);
  rescanBtn.addEventListener("click", onRescan);
  copyBtn.addEventListener("click", onCopy);
  closeBtn.addEventListener("click", destroy);
  win.addEventListener("scroll", scheduleOverlaySync, true);
  win.addEventListener("resize", scheduleOverlaySync);

  (doc.documentElement || doc.body)?.appendChild(host);

  const handle: ToneInspectorHandle = {
    version: TONE_INSPECTOR_VERSION,
    scan,
    report: () => lastReport ?? scan(),
    toggleHighlights,
    formatMarkdown: (rep?: ToneInspectorReport) =>
      formatInspectorMarkdownReport(rep ?? lastReport ?? scan()),
    copyReport,
    destroy,
  };

  (win as unknown as { __toneInspector?: ToneInspectorHandle }).__toneInspector = handle;
  scan();
  return handle;
}
