/* ==========================================================================
 * Tone UI v12.0 — Zero-Dependency Browser Runtime Visual Inspector
 * Inspects live DOM + computed styles across any stack (React, Vue, Svelte,
 * plain HTML, Django, Rails, Laravel, PHP) with zero Node/CLI required.
 * ========================================================================== */

export const TONE_INSPECTOR_VERSION = "12.0.0";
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
  | "TONE-VIS-DARK-ELEVATION";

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

  const named = NAMED_COLORS[clean];
  if (named) return { ...named };

  if (clean.startsWith("#")) {
    const hex = clean.slice(1);
    if (!/^[0-9a-f]+$/.test(hex)) return null;
    if (hex.length === 3 || hex.length === 4) {
      const r = Number.parseInt(hex[0]! + hex[0]!, 16);
      const g = Number.parseInt(hex[1]! + hex[1]!, 16);
      const b = Number.parseInt(hex[2]! + hex[2]!, 16);
      const a = hex.length === 4 ? Number.parseInt(hex[3]! + hex[3]!, 16) / 255 : 1;
      return { r, g, b, a };
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
    return null;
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
    if ([r, g, b, a].some((v) => Number.isNaN(v))) return null;
    return { r: clampByte(r), g: clampByte(g), b: clampByte(b), a: clampAlpha(a) };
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
    if ([h, s, l, a].some((v) => Number.isNaN(v))) return null;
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
    return {
      r: clampByte(r * 255),
      g: clampByte(g * 255),
      b: clampByte(b * 255),
      a: clampAlpha(a),
    };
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
    if (L === null || C === null || H === null || A === null) return null;
    const rad = (H * Math.PI) / 180;
    return oklabToRgba(L, C * Math.cos(rad), C * Math.sin(rad), A);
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
    if (L === null || a === null || b === null || A === null) return null;
    return oklabToRgba(L, a, b, A);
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
    if (c1 === null || c2 === null || c3 === null || A === null) return null;
    if (space === "srgb") {
      return { r: clampByte(c1 * 255), g: clampByte(c2 * 255), b: clampByte(c3 * 255), a: A };
    }
    if (space === "srgb-linear") {
      return {
        r: linearToSrgbByte(c1),
        g: linearToSrgbByte(c2),
        b: linearToSrgbByte(c3),
        a: A,
      };
    }
    // display-p3 -> linear Display-P3 -> linear sRGB -> gamma sRGB
    const rP3 = srgbToLinear(c1);
    const gP3 = srgbToLinear(c2);
    const bP3 = srgbToLinear(c3);
    const rLin = 1.2249401763 * rP3 - 0.2249401763 * gP3;
    const gLin = -0.0420569547 * rP3 + 1.0420569547 * gP3;
    const bLin = -0.0196375546 * rP3 - 0.0786360456 * gP3 + 1.0982736002 * bP3;
    return {
      r: linearToSrgbByte(rLin),
      g: linearToSrgbByte(gLin),
      b: linearToSrgbByte(bLin),
      a: A,
    };
  }

  return parseCssColorViaCanvas(clean);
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

export function hasVisibleBorderOrShadow(
  style: Pick<
    CSSStyleDeclaration,
    "borderTopWidth" | "borderTopStyle" | "borderTopColor" | "boxShadow"
  >
): boolean {
  const bw = parsePx(style.borderTopWidth);
  const bStyle = (style.borderTopStyle || "").trim().toLowerCase();
  const bColor = parseCssColor(style.borderTopColor);
  const hasVisibleBorder =
    bw > 0 &&
    bStyle !== "" &&
    bStyle !== "none" &&
    bStyle !== "hidden" &&
    (bColor === null || bColor.a > 0.01);

  const shadow = (style.boxShadow || "").trim().toLowerCase();
  const hasVisibleShadow = Boolean(shadow && shadow !== "none");

  return hasVisibleBorder || hasVisibleShadow;
}

export function isCardLikeElement(
  el: Element,
  style: Pick<
    CSSStyleDeclaration,
    | "borderTopWidth"
    | "borderTopStyle"
    | "borderTopColor"
    | "borderTopLeftRadius"
    | "paddingTop"
    | "boxShadow"
  >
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
  const bw = parsePx(style.borderTopWidth);
  const bStyle = (style.borderTopStyle || "").trim().toLowerCase();
  const radius = parsePx(style.borderTopLeftRadius);
  const pad = parsePx(style.paddingTop);
  const bColor = parseCssColor(style.borderTopColor);
  const hasBorder =
    bw >= 1 && bStyle !== "none" && bStyle !== "hidden" && (bColor === null || bColor.a > 0.01);
  return hasBorder && radius >= 6 && pad >= 8;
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
// 3. Live DOM Inspection Engine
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

function isInspectorOwnedNode(el: Element): boolean {
  return el.hasAttribute(INSPECTOR_ROOT_ATTR) || el.closest(`[${INSPECTOR_ROOT_ATTR}]`) !== null;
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
      const trimmed = (node.textContent || "").trim();
      if (trimmed) out += (out ? " " : "") + trimmed;
    }
  }
  return out;
}

function isElementVisiblyHidden(
  el: Element,
  style: CSSStyleDeclaration,
  includeZeroSize: boolean
): boolean {
  if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") {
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
    el.getAttribute("data-disabled") === "true"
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

function resolveEffectiveBackground(
  el: Element,
  win: Window,
  fallbackCanvas: RgbaColor
): RgbaColor {
  const layers: RgbaColor[] = [];
  let cur: Element | null = el;
  while (cur) {
    const bg = parseCssColor(win.getComputedStyle(cur).backgroundColor);
    if (bg && bg.a > 0) {
      layers.push(bg);
      if (bg.a >= 0.999) break;
    }
    cur = cur.parentElement;
  }
  let out: RgbaColor = { ...fallbackCanvas, a: 1 };
  for (let i = layers.length - 1; i >= 0; i -= 1) {
    out = compositeRgbaOver(layers[i]!, out);
  }
  return out;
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

export function inspectToneDocument(options: ToneInspectorOptions = {}): ToneInspectorReport {
  const doc = options.doc ?? document;
  const win = options.win ?? doc.defaultView ?? window;
  const maxElements = options.maxElements ?? 1200;
  const includeZeroSize = options.includeZeroSizeElements ?? false;

  const rootStyle = win.getComputedStyle(doc.documentElement);
  const darkMode = isDarkModeActive(doc, win);
  const issues: ToneInspectorIssue[] = [];
  let issueCounter = 0;

  const pushIssue = (issue: Omit<ToneInspectorIssue, "id">) => {
    issueCounter += 1;
    issues.push({ id: `ti-${issueCounter}`, ...issue });
  };

  // (a) Tone CSS token resolution
  const tokenBg = rootStyle.getPropertyValue("--tone-bg").trim();
  const tokenSurface = rootStyle.getPropertyValue("--tone-bg-surface").trim();
  const tokenInk = rootStyle.getPropertyValue("--tone-ink").trim();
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

  // (g1) Horizontal overflow check
  const viewportWidth = win.innerWidth || doc.documentElement.clientWidth || 0;
  const viewportHeight = win.innerHeight || doc.documentElement.clientHeight || 0;
  const scrollWidth = doc.documentElement.scrollWidth || 0;
  if (viewportWidth > 0 && scrollWidth > viewportWidth + 1) {
    pushIssue({
      ruleId: "TONE-VIS-OVERFLOW",
      severity: "error",
      message: `Horizontal viewport overflow detected (${scrollWidth}px > ${viewportWidth}px)`,
      measured: `scrollWidth=${scrollWidth}px`,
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
  const body = doc.body;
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

  // Walk visible DOM nodes inside body
  const allElements = body ? Array.from(body.querySelectorAll("*")) : [];
  const limit = Math.min(allElements.length, maxElements);
  const seenFontOverrides = new Set<string>();
  const cardElements = new Set<Element>();

  for (let i = 0; i < limit; i += 1) {
    const el = allElements[i]!;
    if (isInspectorOwnedNode(el)) continue;

    const tag = el.tagName.toLowerCase();
    if (SKIPPED_TAGS.has(tag)) continue;

    const cs = win.getComputedStyle(el);
    if (isElementVisiblyHidden(el, cs, includeZeroSize)) continue;

    const selector = describeElementSelector(el);

    // Track card-like nodes & check (e) nested border-in-border cards
    if (isCardLikeElement(el, cs)) {
      cardElements.add(el);
      let ancestor: Element | null = el.parentElement;
      let insideCard = false;
      while (ancestor && ancestor !== body) {
        if (
          cardElements.has(ancestor) ||
          isCardLikeElement(ancestor, win.getComputedStyle(ancestor))
        ) {
          insideCard = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (insideCard && hasVisibleBorderOrShadow(cs)) {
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
    if (darkMode && el.closest('[data-tone-mode="light"], [data-theme="light"]') === null) {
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

    // Text-bearing checks: (b) font override, (c) contrast, (d) typography floor/weight/eyebrow
    const directText = hasDirectVisibleText(el);
    if (!directText) continue;

    // (b) Element-level banned font override (skip if identical to already-reported body font)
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

    const fontSizePx = parsePx(cs.fontSize);
    const fontWeight = parseFontWeight(cs.fontWeight);
    const letterSpacingPx = parsePx(cs.letterSpacing);

    // (d) Sub-12px, heavy weight (>=700), or micro uppercase tracked eyebrow
    const typoFindings = analyzeTypography({
      fontSizePx,
      fontWeight,
      textTransform: cs.textTransform || "none",
      letterSpacingPx,
    });
    for (const finding of typoFindings) {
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

    // (c) Real composited WCAG 2.1 contrast check
    if (!isControlDisabled(el)) {
      const fgRaw = parseCssColor(cs.color);
      if (fgRaw) {
        const effectiveBg = resolveEffectiveBackground(el, win, fallbackCanvas);
        const cumulativeOpacity = resolveCumulativeOpacity(el, win);
        const effectiveFg = compositeRgbaOver(
          { ...fgRaw, a: fgRaw.a * cumulativeOpacity },
          effectiveBg
        );
        const ratio = computeContrastRatio(effectiveFg, effectiveBg);
        const required = isLargeText(fontSizePx, fontWeight) ? 3.0 : 4.5;
        if (ratio < required) {
          pushIssue({
            ruleId: "TONE-VIS-CONTRAST",
            severity: "error",
            message: `Insufficient WCAG contrast ${ratio.toFixed(2)}:1 on "${directText.slice(0, 28)}"`,
            measured: `${ratio.toFixed(2)}:1 (${rgbaToHex(effectiveFg)} on ${rgbaToHex(effectiveBg)})`,
            expected: `>= ${required.toFixed(1)}:1`,
            suggestion:
              "Use calibrated --tone-ink / --tone-ink-secondary / --tone-ink-muted tokens without stacking opacity-*.",
            selector,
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
    lines.push("Zero visual alignment issues detected. Page conforms to Tone UI v12.0.");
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
  --ti-bg-subtle: #f2f2ef;
  --ti-ink: #1a1a17;
  --ti-ink-secondary: #383733;
  --ti-ink-muted: #504f4a;
  --ti-border: #e6e6e1;
  --ti-border-strong: #d2d1cb;
  --ti-hover: rgba(26, 26, 23, 0.055);
  --ti-primary: #1a1a17;
  --ti-on-primary: #fdfdfc;
  --ti-danger: #ce2d32;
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
  border-radius: 6px;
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
  border-radius: 4px 4px 4px 0;
  background: var(--ti-danger);
  color: #ffffff;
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
  border-radius: 16px;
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
  border-radius: 10px;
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
  border-radius: 9999px;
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
  border-radius: 9999px;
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
  border-radius: 9999px;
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
  const doc = options.doc ?? document;
  const win = options.win ?? doc.defaultView ?? window;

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
