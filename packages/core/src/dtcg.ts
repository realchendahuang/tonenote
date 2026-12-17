import { parseColorSrgb, parseHexColor, toHexByte, type SrgbColor } from "./color.ts";
import type { ColorMode, SystemManifest, SystemPack } from "./types.ts";

export interface DtcgColorValue {
  colorSpace: "srgb";
  components: [number, number, number];
  alpha?: number;
  hex: string;
}

export interface DtcgDimensionValue {
  value: number;
  unit: "px" | "rem";
}

export interface DtcgDurationValue {
  value: number;
  unit: "ms" | "s";
}

export interface DtcgShadowLayer {
  color: DtcgColorValue | string;
  offsetX: DtcgDimensionValue;
  offsetY: DtcgDimensionValue;
  blur: DtcgDimensionValue;
  spread: DtcgDimensionValue;
  inset?: boolean;
}

export type DtcgTokenType =
  | "color"
  | "dimension"
  | "fontFamily"
  | "fontWeight"
  | "cubicBezier"
  | "duration"
  | "shadow"
  | "number"
  | "string";

export interface DtcgTokenNode {
  $type: DtcgTokenType;
  $value: unknown;
  $description?: string;
  $extensions?: Record<string, unknown>;
}

export interface DtcgDensityPreset {
  controlHeight: DtcgDimensionValue;
  rowPy: DtcgDimensionValue;
  cardPadding: DtcgDimensionValue;
  gapField: DtcgDimensionValue;
  gapSection: DtcgDimensionValue;
}

export interface DtcgDocument {
  $schema: string;
  $description: string;
  $extensions: {
    "com.tonenote": {
      format: "w3c-dtcg-2025.10";
      id: string;
      slug: string;
      name: SystemManifest["name"];
      kind: NonNullable<SystemManifest["kind"]>;
      defaultMode: ColorMode;
      supportsModes: ColorMode[];
      modeProvenance?: SystemManifest["modeProvenance"];
      sourceSurface?: SystemManifest["sourceSurface"];
      fontImportUrls: string[];
      densityModes?: Record<"compact" | "default" | "spacious", DtcgDensityPreset>;
    };
  };
  color: Record<string, DtcgTokenNode>;
  dimension: Record<string, DtcgTokenNode>;
  fontFamily: Record<string, DtcgTokenNode>;
  fontWeight: Record<string, DtcgTokenNode>;
  duration: Record<string, DtcgTokenNode>;
  cubicBezier: Record<string, DtcgTokenNode>;
  shadow: Record<string, DtcgTokenNode>;
  number: Record<string, DtcgTokenNode>;
}

export interface FigmaVariableToken {
  $type: "color" | "number" | "string";
  $value: unknown;
  $description?: string;
  $extensions: {
    "com.figma": {
      hiddenFromPublishing: boolean;
      scopes: string[];
      codeSyntax: {
        WEB: string;
      };
      modeValues?: Partial<Record<ColorMode, unknown>>;
    };
  };
}

export interface FigmaVariablesDocument {
  $description: string;
  $extensions: {
    "com.figma": {
      collectionName: string;
      modes: ColorMode[];
      defaultMode: ColorMode;
      source: string;
      densityModes?: Record<
        "compact" | "default" | "spacious",
        Record<"controlHeight" | "rowPy" | "cardPadding" | "gapField" | "gapSection", number>
      >;
    };
  };
  color: Record<string, FigmaVariableToken>;
  dimension: Record<string, FigmaVariableToken>;
  typography: Record<string, FigmaVariableToken>;
  motion: Record<string, FigmaVariableToken>;
  modes: Partial<Record<ColorMode, Record<string, Record<string, FigmaVariableToken>>>>;
}

interface ParsedCssModes {
  light: Map<string, string>;
  dark: Map<string, string>;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function srgbToDtcgColor(c: SrgbColor): DtcgColorValue {
  const normalizedHex = `#${toHexByte(c.r * 255)}${toHexByte(c.g * 255)}${toHexByte(c.b * 255)}`;
  const out: DtcgColorValue = {
    colorSpace: "srgb",
    components: [round4(c.r), round4(c.g), round4(c.b)],
    hex: normalizedHex,
  };
  if (c.a < 0.9999) {
    out.alpha = round4(c.a);
  }
  return out;
}

function parseHexToSrgb(raw: string): DtcgColorValue | null {
  const hex = parseHexColor(raw);
  if (!hex) return null;
  return srgbToDtcgColor({ r: hex.r / 255, g: hex.g / 255, b: hex.b / 255, a: hex.a });
}

function parseColorOrTransparentSrgb(raw: string): SrgbColor | null {
  const trimmed = raw.trim();
  if (trimmed.toLowerCase() === "transparent") {
    return { r: 0, g: 0, b: 0, a: 0 };
  }
  const mixed = parseColorMixSrgb(trimmed);
  if (mixed) return mixed;
  return parseColorSrgb(trimmed);
}

function parseColorMixArg(raw: string): { color: SrgbColor; pct: number | null } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Match trailing or leading percentage outside parentheses: "<color> 48%" or "48% <color>"
  const trailingPct = trimmed.match(/^([\s\S]+?)\s+([\d.]+)%$/);
  if (trailingPct) {
    const color = parseColorOrTransparentSrgb(trailingPct[1]);
    const pct = parseFloat(trailingPct[2]);
    if (color && Number.isFinite(pct) && pct >= 0 && pct <= 100) {
      return { color, pct };
    }
  }

  const leadingPct = trimmed.match(/^([\d.]+)%\s+([\s\S]+)$/);
  if (leadingPct) {
    const color = parseColorOrTransparentSrgb(leadingPct[2]);
    const pct = parseFloat(leadingPct[1]);
    if (color && Number.isFinite(pct) && pct >= 0 && pct <= 100) {
      return { color, pct };
    }
  }

  const color = parseColorOrTransparentSrgb(trimmed);
  return color ? { color, pct: null } : null;
}

/**
 * Evaluates a CSS Color 5 `color-mix(in srgb, <c1> [p1%], <c2> [p2%])` expression into sRGB.
 * Follows premultiplied-alpha sRGB interpolation & CSS Color 5 percentage normalization.
 */
export function parseColorMixSrgb(raw: string): SrgbColor | null {
  const m = raw.trim().match(/^color-mix\(\s*([\s\S]+)\s*\)$/i);
  if (!m) return null;

  const args = splitTopLevelCommas(m[1]);
  if (args.length !== 3) return null;
  if (!/^in\s+srgb$/i.test(args[0].trim())) return null;

  const left = parseColorMixArg(args[1]);
  const right = parseColorMixArg(args[2]);
  if (!left || !right) return null;

  let p1 = left.pct;
  let p2 = right.pct;
  if (p1 === null && p2 === null) {
    p1 = 50;
    p2 = 50;
  } else if (p1 !== null && p2 === null) {
    p2 = Math.max(0, 100 - p1);
  } else if (p1 === null && p2 !== null) {
    p1 = Math.max(0, 100 - p2);
  }

  const sum = p1! + p2!;
  if (sum <= 0) return null;

  const alphaMultiplier = sum < 100 ? sum / 100 : 1;
  const w1 = p1! / sum;
  const w2 = p2! / sum;

  const a1 = left.color.a;
  const a2 = right.color.a;
  const premulA = w1 * a1 + w2 * a2;
  const outA = Math.max(0, Math.min(1, premulA * alphaMultiplier));
  if (premulA <= 1e-6) {
    return { r: 0, g: 0, b: 0, a: 0 };
  }

  const r = Math.max(0, Math.min(1, (left.color.r * a1 * w1 + right.color.r * a2 * w2) / premulA));
  const g = Math.max(0, Math.min(1, (left.color.g * a1 * w1 + right.color.g * a2 * w2) / premulA));
  const b = Math.max(0, Math.min(1, (left.color.b * a1 * w1 + right.color.b * a2 * w2) / premulA));
  return { r, g, b, a: outA };
}

function formatSrgbAsCss(c: SrgbColor): string {
  const r = Math.max(0, Math.min(255, Math.round(c.r * 255)));
  const g = Math.max(0, Math.min(255, Math.round(c.g * 255)));
  const b = Math.max(0, Math.min(255, Math.round(c.b * 255)));
  if (c.a >= 0.9999) {
    return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
  }
  return `rgba(${r}, ${g}, ${b}, ${Number(c.a.toFixed(3))})`;
}

/**
 * Replaces all statically evaluable `color-mix(in srgb, ...)` sub-expressions inside a CSS value
 * (standalone colors or box-shadow layers) with concrete `#rrggbb` / `rgba(...)` literals.
 */
export function resolveColorMixExpressions(raw: string): string {
  if (!/color-mix\(/i.test(raw)) return raw;

  let out = "";
  let i = 0;
  while (i < raw.length) {
    const slice = raw.slice(i);
    if (/^color-mix\(/i.test(slice)) {
      let depth = 1;
      let j = i + "color-mix(".length;
      while (j < raw.length && depth > 0) {
        const ch = raw[j];
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        if (depth > 0) j++;
      }
      if (depth === 0) {
        const expr = raw.slice(i, j + 1);
        const evaluated = parseColorMixSrgb(expr);
        out += evaluated ? formatSrgbAsCss(evaluated) : expr;
        i = j + 1;
        continue;
      }
    }
    out += raw[i];
    i++;
  }
  return out;
}

function parseColorValue(raw: string): DtcgColorValue | null {
  const parsed = parseColorMixSrgb(raw) ?? parseColorSrgb(raw);
  return parsed ? srgbToDtcgColor(parsed) : null;
}

function colorToFigmaHex(color: DtcgColorValue): string {
  if (color.alpha !== undefined && color.alpha < 0.9999) {
    return `${color.hex}${toHexByte(color.alpha * 255)}`;
  }
  return color.hex;
}

interface CalcUnitValue {
  value: number;
  unit: "px" | "rem" | null;
}

function evaluateStaticCalcDimension(raw: string): DtcgDimensionValue | null {
  const m = raw.trim().match(/^calc\(([\s\S]+)\)$/i);
  if (!m) return null;
  const expr = m[1].trim();
  if (!expr || /var\(|%|vw|vh|vmin|vmax|ch|ex/i.test(expr)) return null;

  let pos = 0;
  const len = expr.length;

  function skipWs(): void {
    while (pos < len && /\s/.test(expr[pos])) pos++;
  }

  function parseExpr(): CalcUnitValue | null {
    let left: CalcUnitValue | null = parseTerm();
    if (!left) return null;

    while (true) {
      skipWs();
      if (pos >= len) break;
      const op = expr[pos];
      if (op !== "+" && op !== "-") break;
      pos++;
      const right: CalcUnitValue | null = parseTerm();
      if (!right) return null;

      const sign = op === "+" ? 1 : -1;
      if (left.unit === right.unit) {
        left = { value: left.value + sign * right.value, unit: left.unit };
      } else if (left.unit === null && left.value === 0) {
        left = { value: sign * right.value, unit: right.unit };
      } else if (right.unit === null && right.value === 0) {
        left = { value: left.value, unit: left.unit };
      } else if (
        (left.unit === "px" && right.unit === "rem") ||
        (left.unit === "rem" && right.unit === "px")
      ) {
        const leftPx: number = left.unit === "rem" ? left.value * 16 : left.value;
        const rightPx: number = right.unit === "rem" ? right.value * 16 : right.value;
        left = { value: leftPx + sign * rightPx, unit: "px" };
      } else {
        return null;
      }
    }
    return left;
  }

  function parseTerm(): CalcUnitValue | null {
    let left: CalcUnitValue | null = parseFactor();
    if (!left) return null;

    while (true) {
      skipWs();
      if (pos >= len) break;
      const op = expr[pos];
      if (op !== "*" && op !== "/") break;
      pos++;
      const right: CalcUnitValue | null = parseFactor();
      if (!right) return null;

      if (op === "*") {
        if (left.unit !== null && right.unit !== null) return null;
        left = { value: left.value * right.value, unit: left.unit ?? right.unit };
      } else {
        if (right.unit !== null || right.value === 0) return null;
        left = { value: left.value / right.value, unit: left.unit };
      }
    }
    return left;
  }

  function parseFactor(): CalcUnitValue | null {
    skipWs();
    if (pos >= len) return null;
    const ch = expr[pos];
    if (ch === "(") {
      pos++;
      const inner = parseExpr();
      skipWs();
      if (!inner || expr[pos] !== ")") return null;
      pos++;
      return inner;
    }
    if (ch === "+" || ch === "-") {
      pos++;
      const inner = parseFactor();
      if (!inner) return null;
      return { value: ch === "-" ? -inner.value : inner.value, unit: inner.unit };
    }

    const slice = expr.slice(pos);
    const numMatch = slice.match(/^(\d+(?:\.\d+)?|\.\d+)(px|rem|em)?(?![a-zA-Z_%])/i);
    if (!numMatch) return null;
    pos += numMatch[0].length;
    const value = parseFloat(numMatch[1]);
    if (Number.isNaN(value)) return null;
    const rawUnit = numMatch[2]?.toLowerCase();
    const unit: "px" | "rem" | null =
      rawUnit === "px" ? "px" : rawUnit === "rem" || rawUnit === "em" ? "rem" : null;
    return { value, unit };
  }

  const result = parseExpr();
  skipWs();
  if (!result || pos !== len || !Number.isFinite(result.value)) return null;
  if (result.unit === null) {
    return result.value === 0 ? { value: 0, unit: "px" } : null;
  }
  return { value: round4(result.value), unit: result.unit };
}

function evaluateStaticMinMaxDimension(raw: string): DtcgDimensionValue | null {
  const m = raw.trim().match(/^(min|max)\(([\s\S]+)\)$/i);
  if (!m) return null;
  const fn = m[1].toLowerCase();
  const args = splitTopLevelCommas(m[2]);
  if (args.length < 2) return null;

  const parsed: DtcgDimensionValue[] = [];
  for (const arg of args) {
    const dim = parseDimensionValue(arg);
    if (!dim) return null;
    parsed.push(dim);
  }

  const allSameUnit = parsed.every((d) => d.unit === parsed[0].unit);
  if (allSameUnit) {
    const values = parsed.map((d) => d.value);
    const selected = fn === "max" ? Math.max(...values) : Math.min(...values);
    return { value: round4(selected), unit: parsed[0].unit };
  }

  const pxValues = parsed.map((d) => (d.unit === "rem" ? d.value * 16 : d.value));
  const selected = fn === "max" ? Math.max(...pxValues) : Math.min(...pxValues);
  return { value: round4(selected), unit: "px" };
}

function parseDimensionValue(raw: string): DtcgDimensionValue | null {
  const trimmed = raw.trim();
  if (trimmed === "0") return { value: 0, unit: "px" };
  if (/^calc\(/i.test(trimmed)) {
    return evaluateStaticCalcDimension(trimmed);
  }
  if (/^(?:min|max)\(/i.test(trimmed)) {
    return evaluateStaticMinMaxDimension(trimmed);
  }
  const m = trimmed.match(/^(-?[\d.]+)(px|rem|em)$/i);
  if (!m) return null;
  const value = parseFloat(m[1]);
  if (Number.isNaN(value)) return null;
  const unit = m[2].toLowerCase() === "px" ? "px" : "rem";
  return { value, unit };
}

function parseDurationValue(raw: string): DtcgDurationValue | null {
  const m = raw.trim().match(/^([\d.]+)(ms|s)$/i);
  if (!m) return null;
  const value = parseFloat(m[1]);
  if (Number.isNaN(value)) return null;
  return { value, unit: m[2].toLowerCase() === "ms" ? "ms" : "s" };
}

function parseCubicBezier(raw: string): [number, number, number, number] | null {
  const m = raw
    .trim()
    .match(
      /^cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/i
    );
  if (!m) return null;
  const nums: [number, number, number, number] = [
    parseFloat(m[1]),
    parseFloat(m[2]),
    parseFloat(m[3]),
    parseFloat(m[4]),
  ];
  return nums.some((n) => Number.isNaN(n)) ? null : nums;
}

function parseFontFamily(raw: string): string[] {
  return raw
    .split(",")
    .map((part) => part.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseShadowValue(raw: string): DtcgShadowLayer[] | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "none") return null;
  const layers = splitTopLevelCommas(trimmed);
  const parsed: DtcgShadowLayer[] = [];

  for (const layer of layers) {
    let rest = layer.trim();
    const inset = /\binset\b/i.test(rest);
    rest = rest.replace(/\binset\b/gi, "").trim();

    let colorStr: string | null = null;
    const fnColor = rest.match(/(?:rgba?|hsla?|oklch)\([^)]+\)/i);
    const hexColor = rest.match(/#[0-9a-fA-F]{3,8}\b/);
    if (fnColor) {
      colorStr = fnColor[0];
      rest = rest.replace(fnColor[0], "").trim();
    } else if (hexColor) {
      colorStr = hexColor[0];
      rest = rest.replace(hexColor[0], "").trim();
    }

    const lengths = rest
      .split(/\s+/)
      .filter(Boolean)
      .map((tok) => parseDimensionValue(tok));
    if (lengths.length < 2 || lengths.some((l) => l === null)) {
      return null;
    }

    const colorObj = colorStr ? (parseColorValue(colorStr) ?? colorStr) : "#000000";
    const entry: DtcgShadowLayer = {
      color: colorObj,
      offsetX: lengths[0]!,
      offsetY: lengths[1]!,
      blur: lengths[2] ?? { value: 0, unit: "px" },
      spread: lengths[3] ?? { value: 0, unit: "px" },
    };
    if (inset) entry.inset = true;
    parsed.push(entry);
  }

  return parsed.length > 0 ? parsed : null;
}

function stripCssComments(css: string): string {
  let out = "";
  let i = 0;
  let inQuote: string | null = null;
  while (i < css.length) {
    const ch = css[i];
    if (inQuote) {
      out += ch;
      if (ch === "\\" && i + 1 < css.length) {
        out += css[i + 1];
        i += 2;
        continue;
      }
      if (ch === inQuote) inQuote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQuote = ch;
      out += ch;
      i++;
      continue;
    }
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function extractDeclarations(body: string, target: Map<string, string>) {
  const declRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g;
  for (const m of body.matchAll(declRe)) {
    const key = m[1].trim();
    const val = m[2].replace(/\s+/g, " ").trim();
    if (val) target.set(key, val);
  }
}

export function extractCssVariablesByMode(tokensCss: string): ParsedCssModes {
  const light = new Map<string, string>();
  const dark = new Map<string, string>();
  const clean = stripCssComments(tokensCss);

  let i = 0;
  const len = clean.length;
  while (i < len) {
    while (i < len && /\s/.test(clean[i])) i++;
    if (i >= len) break;

    let headerEnd = i;
    let inQuote: string | null = null;
    let found = "";
    while (headerEnd < len) {
      const ch = clean[headerEnd];
      if (inQuote) {
        if (ch === "\\" && headerEnd + 1 < len) {
          headerEnd += 2;
          continue;
        }
        if (ch === inQuote) inQuote = null;
      } else {
        if (ch === '"' || ch === "'") inQuote = ch;
        else if (ch === "{" || ch === ";") {
          found = ch;
          break;
        }
      }
      headerEnd++;
    }

    if (!found) break;
    const header = clean.slice(i, headerEnd).trim();
    if (found === ";") {
      i = headerEnd + 1;
      continue;
    }

    let depth = 1;
    let blockEnd = headerEnd + 1;
    inQuote = null;
    while (blockEnd < len && depth > 0) {
      const ch = clean[blockEnd];
      if (inQuote) {
        if (ch === "\\" && blockEnd + 1 < len) {
          blockEnd += 2;
          continue;
        }
        if (ch === inQuote) inQuote = null;
      } else {
        if (ch === '"' || ch === "'") inQuote = ch;
        else if (ch === "{") depth++;
        else if (ch === "}") depth--;
      }
      blockEnd++;
    }

    const body = clean.slice(headerEnd + 1, blockEnd - 1);
    if (/^@layer\b/i.test(header)) {
      const nested = extractCssVariablesByMode(body);
      for (const [k, v] of nested.light) light.set(k, v);
      for (const [k, v] of nested.dark) dark.set(k, v);
    } else if (
      /^@media\b/i.test(header) &&
      !/\b(?:print|forced-colors|prefers-reduced-motion|prefers-reduced-transparency|max-width|min-width|max-height|min-height|hover|pointer|color-gamut)\b/i.test(
        header
      ) &&
      !/prefers-contrast\s*:\s*(?:more|high|custom)\b/i.test(header)
    ) {
      const nested = extractCssVariablesByMode(body);
      for (const [k, v] of nested.light) {
        if (!light.has(k)) light.set(k, v);
      }
      for (const [k, v] of nested.dark) {
        if (!dark.has(k)) dark.set(k, v);
      }
    } else if (!header.startsWith("@")) {
      const selectors = splitTopLevelCommas(header).map((s) => s.trim());
      const isLightRoot = selectors.some((s) => /^(:root|html|body)$/.test(s));
      const isDarkRoot = selectors.some((s) =>
        /^(:root\.dark|html\.dark|body\.dark|\.dark:root|\.dark|\[data-(?:theme|tn-mode|tone-mode)=["']dark["']\])$/.test(
          s
        )
      );
      if (isLightRoot) extractDeclarations(body, light);
      if (isDarkRoot) extractDeclarations(body, dark);
    }

    i = blockEnd;
  }

  return { light, dark };
}

interface ClassifiedToken {
  group: keyof Pick<
    DtcgDocument,
    | "color"
    | "dimension"
    | "fontFamily"
    | "fontWeight"
    | "duration"
    | "cubicBezier"
    | "shadow"
    | "number"
  >;
  dtcgType: DtcgTokenType;
  dtcgValue: unknown;
  figmaType: "color" | "number" | "string";
  figmaValue: unknown;
  figmaGroup: "color" | "dimension" | "typography" | "motion";
  figmaScopes: string[];
}

function inferDimensionScopes(cssVar: string): string[] {
  const lower = cssVar.toLowerCase();
  if (/radius|round|pill/.test(lower)) return ["CORNER_RADIUS"];
  if (/blur/.test(lower)) return ["EFFECT_FLOAT"];
  if (/space|gap|pad|margin|gutter|inset|-px$|-py$/.test(lower)) return ["GAP"];
  if (/tracking|letter-spacing/.test(lower)) return ["LETTER_SPACING"];
  if (/font-size|text-|fs-|display|heading|title(?!bar)/.test(lower)) return ["FONT_SIZE"];
  if (/border-w|stroke|ring/.test(lower)) return ["STROKE_FLOAT"];
  if (/icon-|container-/.test(lower)) return ["WIDTH_HEIGHT"];
  return ["WIDTH_HEIGHT", "GAP"];
}

function inferColorScopes(cssVar: string): string[] {
  const lower = cssVar.toLowerCase();
  if (/text|ink|fg|foreground|muted|label|heading/.test(lower)) return ["TEXT_FILL"];
  if (/border|stroke|divider|hairline|ring|outline|grid-line/.test(lower)) return ["STROKE_COLOR"];
  if (/bg|surface|canvas|panel|card|fill|overlay|scrim/.test(lower)) return ["FRAME_FILL"];
  return ["ALL_FILLS"];
}

function resolveCssVarRef(raw: string, map: Map<string, string>, depth = 0): string {
  if (depth > 6) return raw.trim();
  const trimmed = raw.trim();
  if (!trimmed.includes("var(")) return trimmed;

  let out = "";
  let i = 0;
  while (i < trimmed.length) {
    if (trimmed.startsWith("var(", i)) {
      let depthParen = 1;
      let j = i + 4;
      let firstComma = -1;
      while (j < trimmed.length && depthParen > 0) {
        const ch = trimmed[j];
        if (ch === "(") depthParen++;
        else if (ch === ")") depthParen--;
        else if (ch === "," && depthParen === 1 && firstComma === -1) {
          firstComma = j;
        }
        if (depthParen > 0) j++;
      }
      if (depthParen === 0) {
        const innerEnd = j;
        const varName = (
          firstComma === -1 ? trimmed.slice(i + 4, innerEnd) : trimmed.slice(i + 4, firstComma)
        ).trim();
        const fallback =
          firstComma === -1 ? undefined : trimmed.slice(firstComma + 1, innerEnd).trim();
        const target =
          map.get(varName) ??
          (varName === "--tone-ui-font-size" || varName === "--dh-ui-font-size"
            ? "14px"
            : undefined);
        if (target !== undefined) {
          out += resolveCssVarRef(target, map, depth + 1);
        } else if (fallback !== undefined) {
          out += resolveCssVarRef(fallback, map, depth + 1);
        } else {
          out += trimmed.slice(i, innerEnd + 1);
        }
        i = innerEnd + 1;
        continue;
      }
    }
    out += trimmed[i];
    i++;
  }
  return out.trim();
}

function classifyCssValue(cssVar: string, rawVal: string): ClassifiedToken | null {
  const lower = cssVar.toLowerCase();
  const val = resolveColorMixExpressions(rawVal.trim());

  const color = parseColorValue(val);
  if (color) {
    return {
      group: "color",
      dtcgType: "color",
      dtcgValue: color,
      figmaType: "color",
      figmaValue: colorToFigmaHex(color),
      figmaGroup: "color",
      figmaScopes: inferColorScopes(cssVar),
    };
  }

  const bezier = parseCubicBezier(val);
  if (bezier) {
    return {
      group: "cubicBezier",
      dtcgType: "cubicBezier",
      dtcgValue: bezier,
      figmaType: "string",
      figmaValue: val,
      figmaGroup: "motion",
      figmaScopes: ["ALL_SCOPES"],
    };
  }

  const duration = parseDurationValue(val);
  if (duration) {
    const msVal = duration.unit === "s" ? round4(duration.value * 1000) : duration.value;
    return {
      group: "duration",
      dtcgType: "duration",
      dtcgValue: duration,
      figmaType: "number",
      figmaValue: msVal,
      figmaGroup: "motion",
      figmaScopes: ["ALL_SCOPES"],
    };
  }

  const dim = parseDimensionValue(val);
  if (dim && !/weight|opacity|(?:^|-)z(?:-|$)|z-index|line-height|leading/.test(lower)) {
    const pxVal = dim.unit === "rem" ? round4(dim.value * 16) : dim.value;
    return {
      group: "dimension",
      dtcgType: "dimension",
      dtcgValue: dim,
      figmaType: "number",
      figmaValue: pxVal,
      figmaGroup: /font-size|text-|fs-|tracking|letter-spacing/.test(lower)
        ? "typography"
        : "dimension",
      figmaScopes: inferDimensionScopes(cssVar),
    };
  }

  if (
    (/shadow|elevation|glow|specular|bevel/.test(lower) || /\binset\b/i.test(val)) &&
    val !== "none"
  ) {
    const layers = parseShadowValue(val);
    if (layers) {
      return {
        group: "shadow",
        dtcgType: "shadow",
        dtcgValue: layers.length === 1 ? layers[0] : layers,
        figmaType: "string",
        figmaValue: val,
        figmaGroup: "dimension",
        figmaScopes: ["EFFECT_FLOAT"],
      };
    }
  }

  if (
    (/font/.test(lower) && !/size|weight|leading|tracking|height|feature|variation/.test(lower)) ||
    (/sans-serif|serif|monospace|ui-monospace|system-ui/i.test(val) && val.includes(","))
  ) {
    const stack = parseFontFamily(val);
    if (stack.length > 0) {
      return {
        group: "fontFamily",
        dtcgType: "fontFamily",
        dtcgValue: stack,
        figmaType: "string",
        figmaValue: stack[0],
        figmaGroup: "typography",
        figmaScopes: ["FONT_FAMILY"],
      };
    }
  }

  if (/^-?[\d.]+$/.test(val)) {
    const num = parseFloat(val);
    if (!Number.isNaN(num)) {
      if (/weight/.test(lower)) {
        return {
          group: "fontWeight",
          dtcgType: "fontWeight",
          dtcgValue: num,
          figmaType: "number",
          figmaValue: num,
          figmaGroup: "typography",
          figmaScopes: ["FONT_WEIGHT"],
        };
      }
      const figmaScopes = /opacity/.test(lower)
        ? ["OPACITY"]
        : /stroke/.test(lower)
          ? ["STROKE_FLOAT"]
          : /leading|line-height/.test(lower)
            ? ["LINE_HEIGHT"]
            : ["ALL_SCOPES"];
      return {
        group: "number",
        dtcgType: "number",
        dtcgValue: num,
        figmaType: "number",
        figmaValue: num,
        figmaGroup: /leading|line-height/.test(lower) ? "typography" : "dimension",
        figmaScopes,
      };
    }
  }

  return null;
}

function tokenKeyFromCssVar(cssVar: string): string {
  return cssVar.replace(/^--/, "");
}

/**
 * Generates a W3C Design Tokens Community Group (DTCG 2025.10) JSON document
 * from a brand's `tokens.css` and `SystemManifest`.
 */
export function buildDtcgTokens(brand: Pick<SystemPack, "manifest" | "tokensCss">): DtcgDocument {
  const { manifest, tokensCss } = brand;
  const { light, dark } = extractCssVariablesByMode(tokensCss);

  const doc: DtcgDocument = {
    $schema: "https://www.designtokens.org/tr/2025.10/format/",
    $description: `${manifest.name.en} — ${manifest.tagline.en} (Generated by ToneNote from tokens.css)`,
    $extensions: {
      "com.tonenote": {
        format: "w3c-dtcg-2025.10",
        id: manifest.id,
        slug: manifest.slug,
        name: manifest.name,
        kind: manifest.kind ?? "brand",
        defaultMode: manifest.defaultMode,
        supportsModes: manifest.supportsModes,
        modeProvenance: manifest.modeProvenance,
        sourceSurface: manifest.sourceSurface,
        fontImportUrls: manifest.fontImportUrls,
        densityModes: {
          compact: {
            controlHeight: { value: 30, unit: "px" },
            rowPy: { value: 6, unit: "px" },
            cardPadding: { value: 14, unit: "px" },
            gapField: { value: 8, unit: "px" },
            gapSection: { value: 18, unit: "px" },
          },
          default: {
            controlHeight: { value: 36, unit: "px" },
            rowPy: { value: 10, unit: "px" },
            cardPadding: { value: 20, unit: "px" },
            gapField: { value: 12, unit: "px" },
            gapSection: { value: 24, unit: "px" },
          },
          spacious: {
            controlHeight: { value: 44, unit: "px" },
            rowPy: { value: 14, unit: "px" },
            cardPadding: { value: 24, unit: "px" },
            gapField: { value: 16, unit: "px" },
            gapSection: { value: 32, unit: "px" },
          },
        },
      },
    },
    color: {},
    dimension: {},
    fontFamily: {},
    fontWeight: {},
    duration: {},
    cubicBezier: {},
    shadow: {},
    number: {},
  };

  const allKeys = new Set<string>([...light.keys(), ...dark.keys()]);
  const mergedDark = new Map<string, string>(light);
  for (const [k, v] of dark.entries()) {
    mergedDark.set(k, v);
  }

  for (const cssVar of allKeys) {
    const rawLight = light.get(cssVar);
    const rawDark = dark.get(cssVar);
    const resolvedLight = rawLight ? resolveCssVarRef(rawLight, light) : undefined;
    const resolvedDark = rawDark
      ? resolveCssVarRef(rawDark, mergedDark)
      : resolvedLight
        ? resolveCssVarRef(rawLight!, mergedDark)
        : undefined;

    const lightParsed = resolvedLight ? classifyCssValue(cssVar, resolvedLight) : null;
    const darkParsed = resolvedDark ? classifyCssValue(cssVar, resolvedDark) : null;
    const primary =
      manifest.defaultMode === "dark" ? (darkParsed ?? lightParsed) : (lightParsed ?? darkParsed);
    if (!primary) continue;

    const key = tokenKeyFromCssVar(cssVar);
    if (!key || key === "__proto__" || key === "constructor" || key === "prototype") continue;
    const node: DtcgTokenNode = {
      $type: primary.dtcgType,
      $value: primary.dtcgValue,
      $description: `CSS custom property ${cssVar}`,
      $extensions: {
        "com.tonenote.cssVar": cssVar,
      },
    };

    if (
      lightParsed &&
      darkParsed &&
      JSON.stringify(lightParsed.dtcgValue) !== JSON.stringify(darkParsed.dtcgValue)
    ) {
      node.$extensions!["com.tonenote.modes"] = {
        light: lightParsed.dtcgValue,
        dark: darkParsed.dtcgValue,
      };
    }

    doc[primary.group][key] = node;
  }

  // Ensure curated manifest swatches are always represented under color tokens
  for (const sw of manifest.swatches) {
    const swKey = `swatch-${sw.label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}`;
    if (!doc.color[swKey]) {
      const parsed = parseHexToSrgb(sw.hex);
      if (parsed) {
        doc.color[swKey] = {
          $type: "color",
          $value: parsed,
          $description: `Brand swatch: ${sw.label}`,
        };
      }
    }
  }

  // Ensure motionSignature primaryCurve is exported even if not declared as a CSS var
  if (manifest.motionSignature?.primaryCurve) {
    const curve = parseCubicBezier(manifest.motionSignature.primaryCurve);
    if (curve && Object.keys(doc.cubicBezier).length === 0) {
      doc.cubicBezier["motion-primary"] = {
        $type: "cubicBezier",
        $value: curve,
        $description: `Primary easing curve (${manifest.motionSignature.personality.en})`,
      };
    }
  }

  return doc;
}

/**
 * Generates a Figma Variables native JSON import document (`$extensions["com.figma"]` with
 * `scopes` and `codeSyntax.WEB`, plus per-mode collections for Light/Dark).
 */
export function buildFigmaVariables(
  brand: Pick<SystemPack, "manifest" | "tokensCss">
): FigmaVariablesDocument {
  const { manifest, tokensCss } = brand;
  const { light, dark } = extractCssVariablesByMode(tokensCss);

  const modesList: ColorMode[] =
    manifest.supportsModes.length > 0 ? manifest.supportsModes : [manifest.defaultMode];

  const doc: FigmaVariablesDocument = {
    $description: `${manifest.name.en} Figma Variables collection (ToneNote Clean-Room Export)`,
    $extensions: {
      "com.figma": {
        collectionName: `ToneNote / ${manifest.name.en}`,
        modes: modesList,
        defaultMode: manifest.defaultMode,
        source: `https://tonenote.chendahuang.com/packs/${manifest.slug}/figma-variables.json`,
        densityModes: {
          compact: {
            controlHeight: 30,
            rowPy: 6,
            cardPadding: 14,
            gapField: 8,
            gapSection: 18,
          },
          default: {
            controlHeight: 36,
            rowPy: 10,
            cardPadding: 20,
            gapField: 12,
            gapSection: 24,
          },
          spacious: {
            controlHeight: 44,
            rowPy: 14,
            cardPadding: 24,
            gapField: 16,
            gapSection: 32,
          },
        },
      },
    },
    color: {},
    dimension: {},
    typography: {},
    motion: {},
    modes: {},
  };

  for (const mode of modesList) {
    doc.modes[mode] = {
      color: {},
      dimension: {},
      typography: {},
      motion: {},
    };
  }

  const allKeys = new Set<string>([...light.keys(), ...dark.keys()]);
  const mergedDark = new Map<string, string>(light);
  for (const [k, v] of dark.entries()) {
    mergedDark.set(k, v);
  }

  for (const cssVar of allKeys) {
    const rawLight = light.get(cssVar);
    const rawDark = dark.get(cssVar);
    const resolvedLight = rawLight ? resolveCssVarRef(rawLight, light) : undefined;
    const resolvedDark = rawDark
      ? resolveCssVarRef(rawDark, mergedDark)
      : resolvedLight
        ? resolveCssVarRef(rawLight!, mergedDark)
        : undefined;

    const lightParsed = resolvedLight ? classifyCssValue(cssVar, resolvedLight) : null;
    const darkParsed = resolvedDark ? classifyCssValue(cssVar, resolvedDark) : null;
    const primary =
      manifest.defaultMode === "dark" ? (darkParsed ?? lightParsed) : (lightParsed ?? darkParsed);
    if (!primary) continue;

    const key = tokenKeyFromCssVar(cssVar);
    if (!key || key === "__proto__" || key === "constructor" || key === "prototype") continue;
    const modeValues: Partial<Record<ColorMode, unknown>> = {};
    if (lightParsed && modesList.includes("light")) modeValues.light = lightParsed.figmaValue;
    if (darkParsed && modesList.includes("dark")) modeValues.dark = darkParsed.figmaValue;

    const token: FigmaVariableToken = {
      $type: primary.figmaType,
      $value: primary.figmaValue,
      $description: `CSS variable ${cssVar}`,
      $extensions: {
        "com.figma": {
          hiddenFromPublishing: false,
          scopes: primary.figmaScopes,
          codeSyntax: {
            WEB: `var(${cssVar})`,
          },
          ...(Object.keys(modeValues).length > 1 ? { modeValues } : {}),
        },
      },
    };

    doc[primary.figmaGroup][key] = token;

    for (const mode of modesList) {
      const modeParsed =
        mode === "dark" ? (darkParsed ?? lightParsed) : (lightParsed ?? darkParsed);
      if (!modeParsed) continue;
      doc.modes[mode]![primary.figmaGroup][key] = {
        $type: modeParsed.figmaType,
        $value: modeParsed.figmaValue,
        $description: `CSS variable ${cssVar} (${mode} mode)`,
        $extensions: {
          "com.figma": {
            hiddenFromPublishing: false,
            scopes: modeParsed.figmaScopes,
            codeSyntax: {
              WEB: `var(${cssVar})`,
            },
          },
        },
      };
    }
  }

  return doc;
}
