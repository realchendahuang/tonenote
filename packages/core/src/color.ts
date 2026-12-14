export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface SrgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export type WcagContrastGrade = "AAA" | "AA" | "FAIL";

export interface WcagContrastAudit {
  ratio: number;
  formatted: string;
  grade: WcagContrastGrade;
  passesAA: boolean;
  passesAAA: boolean;
  passesAALarge: boolean;
}

export function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function toHexByte(n: number): string {
  return clampByte(n).toString(16).padStart(2, "0");
}

export function rgbaToHex(c: RgbaColor): string {
  return `#${toHexByte(c.r)}${toHexByte(c.g)}${toHexByte(c.b)}`;
}

export function parseHexColor(raw: string): RgbaColor | null {
  const clean = raw.trim().toLowerCase();
  if (!clean.startsWith("#")) return null;
  const hex = clean.slice(1);
  if (!/^[0-9a-f]+$/.test(hex)) return null;

  let r = 0;
  let g = 0;
  let b = 0;
  let a = 1;

  if (hex.length === 3 || hex.length === 4) {
    r = parseInt(hex[0] + hex[0], 16);
    g = parseInt(hex[1] + hex[1], 16);
    b = parseInt(hex[2] + hex[2], 16);
    if (hex.length === 4) a = parseInt(hex[3] + hex[3], 16) / 255;
  } else if (hex.length === 6 || hex.length === 8) {
    r = parseInt(hex.slice(0, 2), 16);
    g = parseInt(hex.slice(2, 4), 16);
    b = parseInt(hex.slice(4, 6), 16);
    if (hex.length === 8) a = parseInt(hex.slice(6, 8), 16) / 255;
  } else {
    return null;
  }

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) || Number.isNaN(a)) return null;
  return { r, g, b, a };
}

function parseRgbRaw(raw: string): RgbaColor | null {
  const m = raw
    .trim()
    .match(
      /^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i
    );
  if (!m) return null;

  const r = m[2] === "%" ? (parseFloat(m[1]) / 100) * 255 : parseFloat(m[1]);
  const g = m[4] === "%" ? (parseFloat(m[3]) / 100) * 255 : parseFloat(m[3]);
  const b = m[6] === "%" ? (parseFloat(m[5]) / 100) * 255 : parseFloat(m[5]);
  const a = m[7] !== undefined ? (m[8] === "%" ? parseFloat(m[7]) / 100 : parseFloat(m[7])) : 1;

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) || Number.isNaN(a)) return null;
  return { r, g, b, a };
}

export function parseRgbColor(raw: string): RgbaColor | null {
  const parsed = parseRgbRaw(raw);
  if (!parsed) return null;
  return {
    r: clampByte(parsed.r),
    g: clampByte(parsed.g),
    b: clampByte(parsed.b),
    a: Math.max(0, Math.min(1, parsed.a)),
  };
}

function hue2rgb(p: number, q: number, tInput: number): number {
  let t = tInput;
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}

export function parseHslSrgb(raw: string): SrgbColor | null {
  const m = raw
    .trim()
    .match(
      /^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i
    );
  if (!m) return null;

  const h = (((parseFloat(m[1]) % 360) + 360) % 360) / 360;
  const s = parseFloat(m[2]) / 100;
  const l = parseFloat(m[3]) / 100;
  const a = m[4] !== undefined ? (m[5] === "%" ? parseFloat(m[4]) / 100 : parseFloat(m[4])) : 1;
  if (Number.isNaN(h) || Number.isNaN(s) || Number.isNaN(l) || Number.isNaN(a)) return null;

  let r = l;
  let g = l;
  let b = l;
  if (s !== 0) {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return { r, g, b, a };
}

export function parseHslColor(raw: string): RgbaColor | null {
  const parsed = parseHslSrgb(raw);
  if (!parsed) return null;
  return {
    r: clampByte(parsed.r * 255),
    g: clampByte(parsed.g * 255),
    b: clampByte(parsed.b * 255),
    a: Math.max(0, Math.min(1, parsed.a)),
  };
}

/**
 * Parses hex, rgb/rgba, or hsl/hsla CSS colors into normalized sRGB unit components (`0..1`).
 */
export function parseColorSrgb(raw: string): SrgbColor | null {
  const hex = parseHexColor(raw);
  if (hex) return { r: hex.r / 255, g: hex.g / 255, b: hex.b / 255, a: hex.a };
  const rgb = parseRgbRaw(raw);
  if (rgb) return { r: rgb.r / 255, g: rgb.g / 255, b: rgb.b / 255, a: rgb.a };
  return parseHslSrgb(raw);
}

export function parseColor(raw: string): RgbaColor | null {
  return parseHexColor(raw) ?? parseRgbColor(raw) ?? parseHslColor(raw);
}

function isModernColorFunction(raw: string): boolean {
  const trimmed = raw.trim();
  return /^(?:oklch|oklab|lab|lch|color-mix|color)\([^;{}]+\)$/i.test(trimmed);
}

export function isCssColorValue(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || /gradient\(/i.test(trimmed)) return false;
  if (parseColor(trimmed) !== null) return true;
  return isModernColorFunction(trimmed);
}

export function isOpaqueColorValue(raw: string): boolean {
  const parsed = parseColor(raw);
  if (parsed) return parsed.a >= 0.92;
  return isModernColorFunction(raw);
}

export function normalizeColorOutput(raw: string): string {
  const trimmed = raw.trim();
  const hex = parseHexColor(trimmed);
  if (hex) {
    if (hex.a < 0.999) {
      return `rgba(${hex.r}, ${hex.g}, ${hex.b}, ${Number(hex.a.toFixed(3))})`;
    }
    return rgbaToHex(hex);
  }
  return trimmed;
}

export function compositeOver(fg: RgbaColor, bg: RgbaColor): RgbaColor {
  if (fg.a >= 0.999) return fg;
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function toLinearChannel(v: number): number {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(c: RgbaColor): number {
  return (
    0.2126 * toLinearChannel(c.r) + 0.7152 * toLinearChannel(c.g) + 0.0722 * toLinearChannel(c.b)
  );
}

export function contrastRatio(a: RgbaColor, b: RgbaColor): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function saturation(c: RgbaColor): number {
  const r = c.r / 255;
  const g = c.g / 255;
  const b = c.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const l = (max + min) / 2;
  const d = max - min;
  return l > 0.5 ? d / (2 - max - min) : d / (max + min);
}

export function chroma(c: RgbaColor): number {
  const r = c.r / 255;
  const g = c.g / 255;
  const b = c.b / 255;
  return Math.max(r, g, b) - Math.min(r, g, b);
}

export function isChromatic(c: RgbaColor): boolean {
  return chroma(c) >= 0.14 && saturation(c) >= 0.2;
}

export function mixColors(a: RgbaColor, b: RgbaColor, weightB: number): string {
  const w = Math.max(0, Math.min(1, weightB));
  return rgbaToHex({
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
    a: 1,
  });
}

/**
 * Parses any CSS hex/rgb/hsl color string and returns a normalized 6-digit `#rrggbb`
 * hex string (or `null` if unparseable). Useful for HTML color inputs and DTCG math.
 */
export function normalizeHexOrNull(raw: string): string | null {
  const parsed = parseColor(raw);
  return parsed ? rgbaToHex(parsed) : null;
}

/**
 * Linearly mixes two CSS colors (`weightB` in 0..1) and returns a `#rrggbb` hex string.
 */
export function blendHexColors(colorA: string, colorB: string, weightB: number): string {
  const parsedA = parseColor(colorA);
  const parsedB = parseColor(colorB);
  if (!parsedA || !parsedB) return colorA;
  return mixColors(parsedA, parsedB, weightB);
}

/**
 * Computes WCAG 2.1 contrast ratio and compliance grade (`AAA`, `AA`, `FAIL`)
 * between foreground and background CSS colors (alpha-compositing over backdrop).
 */
export function computeWcagContrast(
  foreground: string,
  background: string,
  backdrop = "#ffffff"
): WcagContrastAudit {
  const fgParsed = parseColor(foreground);
  const bgParsed = parseColor(background);
  if (!fgParsed || !bgParsed) {
    return {
      ratio: 1,
      formatted: "1.00:1",
      grade: "FAIL",
      passesAA: false,
      passesAAA: false,
      passesAALarge: false,
    };
  }
  const backdropParsed = parseColor(backdrop) ?? { r: 255, g: 255, b: 255, a: 1 };
  const effectiveBg = bgParsed.a < 0.999 ? compositeOver(bgParsed, backdropParsed) : bgParsed;
  const effectiveFg = fgParsed.a < 0.999 ? compositeOver(fgParsed, effectiveBg) : fgParsed;
  const raw = contrastRatio(effectiveFg, effectiveBg);
  const ratio = Math.round(raw * 100) / 100;
  const passesAAA = raw >= 7.0;
  const passesAA = raw >= 4.5;
  const passesAALarge = raw >= 3.0;
  const grade: WcagContrastGrade = passesAAA ? "AAA" : passesAA ? "AA" : "FAIL";
  return {
    ratio,
    formatted: `${ratio.toFixed(2)}:1`,
    grade,
    passesAA,
    passesAAA,
    passesAALarge,
  };
}

/**
 * Selects the readable foreground (`lightInk` vs `darkInk`) against a background CSS color.
 * Prefers `lightInk` whenever it satisfies WCAG 2.1 UI/large contrast (>= 3.0:1) AND matches
 * or beats `darkInk` under perceptual APCA-W3 (|Lc|), preventing vivid blues/reds/greens/cyans
 * from falling back to harsh black foregrounds. Falls back to the higher WCAG ratio otherwise.
 */
export function pickReadableForeground(
  background: string,
  lightInk = "#ffffff",
  darkInk = "#0a0a0a"
): string {
  const bgParsed = parseColor(background);
  if (!bgParsed) return lightInk;
  const lightParsed = parseColor(lightInk) ?? { r: 255, g: 255, b: 255, a: 1 };
  const darkParsed = parseColor(darkInk) ?? { r: 10, g: 10, b: 10, a: 1 };
  const lightRatio = contrastRatio(lightParsed, bgParsed);
  const darkRatio = contrastRatio(darkParsed, bgParsed);
  if (lightRatio >= 3.0) {
    const lightLc = computeApcaLc(lightInk, background);
    const darkLc = computeApcaLc(darkInk, background);
    if (lightLc >= darkLc) {
      return normalizeColorOutput(lightInk);
    }
  }
  return lightRatio >= darkRatio ? normalizeColorOutput(lightInk) : normalizeColorOutput(darkInk);
}

function apcaRelativeY(c: { r: number; g: number; b: number }): number {
  const r = Math.pow(c.r / 255, 2.4);
  const g = Math.pow(c.g / 255, 2.4);
  const b = Math.pow(c.b / 255, 2.4);
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  return y > 0.022 ? y : y + Math.pow(0.022 - y, Math.SQRT2);
}

/**
 * Computes perceptual lightness contrast |Lc| via APCA-W3 (0.0.98G-4g).
 * Returns rounded unsigned Lc in [0, 108] (e.g. >= 45 large UI, >= 60 body, >= 75 fluent).
 */
export function computeApcaLc(foreground: string, background: string): number {
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  if (!fg || !bg) return 0;

  const txtY = apcaRelativeY(fg);
  const bgY = apcaRelativeY(bg);
  if (Math.abs(bgY - txtY) < 0.0005) return 0;

  let sapc: number;
  if (bgY > txtY) {
    // Dark text on light background
    sapc = (Math.pow(bgY, 0.56) - Math.pow(txtY, 0.57)) * 1.14;
    sapc = sapc < 0.1 ? 0 : sapc - 0.027;
  } else {
    // Light text on dark background
    sapc = (Math.pow(bgY, 0.65) - Math.pow(txtY, 0.62)) * 1.14;
    sapc = sapc > -0.1 ? 0 : sapc + 0.027;
  }
  return Math.round(Math.abs(sapc * 100));
}
