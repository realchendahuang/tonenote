import { extractCssVariablesByMode } from "./dtcg.ts";
import type { SystemPack } from "./types.ts";

export interface CssExportOptions {
  /**
   * Include `@import url(...)` rules from `manifest.fontImportUrls` at the top of the CSS file.
   * Defaults to `true`.
   */
  includeFontImports?: boolean;
  /**
   * Append CJK mixed-typography fallback fonts to sans/display stacks when not already present.
   * Defaults to `false`.
   */
  includeCjk?: boolean;
}

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface ResolvedTokenEntry {
  cssVar: string;
  key: string;
  value: string;
}

export interface ModePalette {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  borderStrong: string;
  input: string;
  ring: string;
  sidebar: string;
  sidebarForeground: string;
  sidebarPrimary: string;
  sidebarPrimaryForeground: string;
  sidebarAccent: string;
  sidebarAccentForeground: string;
  sidebarBorder: string;
  sidebarRing: string;
  charts: [string, string, string, string, string];
  success?: string;
  warning?: string;
  shadowCard?: string;
  shadowElevated?: string;
}

export interface TypographyTokens {
  display: string;
  sans: string;
  serif?: string;
  mono: string;
}

export interface RadiusTokens {
  base: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  card: string;
  control: string;
  pill: string;
}

export interface MotionTokens {
  easeBrand?: string;
  durationBase?: string;
}

export interface ExtractedBrandTokens {
  light: ModePalette;
  dark: ModePalette;
  typography: TypographyTokens;
  radii: RadiusTokens;
  motion: MotionTokens;
  swatches: Array<{ key: string; hex: string }>;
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

export type ThemeExportMeta = Pick<
  SystemPack["manifest"],
  "name" | "slug" | "defaultMode" | "supportsModes" | "fontImportUrls"
>;

const DEFAULT_SANS_STACK =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const DEFAULT_MONO_STACK =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
const CJK_SANS_FALLBACKS = '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei"';
const CJK_SERIF_FALLBACKS = '"Noto Serif SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei"';

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function toHexByte(n: number): string {
  return clampByte(n).toString(16).padStart(2, "0");
}

function rgbaToHex(c: RgbaColor): string {
  return `#${toHexByte(c.r)}${toHexByte(c.g)}${toHexByte(c.b)}`;
}

function parseHexColor(raw: string): RgbaColor | null {
  const clean = raw.trim().toLowerCase();
  if (!clean.startsWith("#")) return null;
  const hex = clean.slice(1);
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

function parseRgbColor(raw: string): RgbaColor | null {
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
  return {
    r: clampByte(r),
    g: clampByte(g),
    b: clampByte(b),
    a: Math.max(0, Math.min(1, a)),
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

function parseHslColor(raw: string): RgbaColor | null {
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
  return {
    r: clampByte(r * 255),
    g: clampByte(g * 255),
    b: clampByte(b * 255),
    a: Math.max(0, Math.min(1, a)),
  };
}

function parseColor(raw: string): RgbaColor | null {
  return parseHexColor(raw) ?? parseRgbColor(raw) ?? parseHslColor(raw);
}

function isModernColorFunction(raw: string): boolean {
  const trimmed = raw.trim();
  return /^(?:oklch|oklab|lab|lch|color-mix|color)\([^;{}]+\)$/i.test(trimmed);
}

function isCssColorValue(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || /gradient\(/i.test(trimmed)) return false;
  if (parseColor(trimmed) !== null) return true;
  return isModernColorFunction(trimmed);
}

function isOpaqueColorValue(raw: string): boolean {
  const parsed = parseColor(raw);
  if (parsed) return parsed.a >= 0.92;
  return isModernColorFunction(raw);
}

function normalizeColorOutput(raw: string): string {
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

function compositeOver(fg: RgbaColor, bg: RgbaColor): RgbaColor {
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

function relativeLuminance(c: RgbaColor): number {
  return (
    0.2126 * toLinearChannel(c.r) + 0.7152 * toLinearChannel(c.g) + 0.0722 * toLinearChannel(c.b)
  );
}

function isShadowValue(val: string): boolean {
  return (
    Boolean(val) &&
    val !== "none" &&
    !isCssColorValue(val) &&
    /-?\d+(?:px|rem|em)?\s+-?\d+(?:px|rem|em)?/.test(val)
  );
}

function isDimensionValue(val: string): boolean {
  return /^0$|^[\d.]+(?:px|rem|em)$/.test(val.trim());
}

function isFontStackEntry(entry: ResolvedTokenEntry): boolean {
  if (/(size|weight|leading|tracking|height|opsz|feature|variation|scale)/.test(entry.key)) {
    return false;
  }
  const v = entry.value.trim();
  if (!v || /^[\d.-]+(px|rem|em|%)?$/.test(v)) return false;
  return /font/.test(entry.key);
}

function contrastRatio(a: RgbaColor, b: RgbaColor): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function saturation(c: RgbaColor): number {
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

function chroma(c: RgbaColor): number {
  const r = c.r / 255;
  const g = c.g / 255;
  const b = c.b / 255;
  return Math.max(r, g, b) - Math.min(r, g, b);
}

function isChromatic(c: RgbaColor): boolean {
  return chroma(c) >= 0.14 && saturation(c) >= 0.2;
}

function mixColors(a: RgbaColor, b: RgbaColor, weightB: number): string {
  const w = Math.max(0, Math.min(1, weightB));
  return rgbaToHex({
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
    a: 1,
  });
}

function resolveCssVarValue(raw: string, map: Map<string, string>, depth = 0): string {
  if (depth > 6) return raw.trim();
  const trimmed = raw.trim();
  const direct = trimmed.match(/^var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^)]+))?\)$/);
  if (direct) {
    const target = map.get(direct[1]);
    if (target) return resolveCssVarValue(target, map, depth + 1);
    return direct[2] ? resolveCssVarValue(direct[2], map, depth + 1) : trimmed;
  }
  if (!trimmed.includes("var(")) return trimmed;
  return trimmed.replace(
    /var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^)]+))?\)/g,
    (full, name: string, fallback?: string) => {
      const target = map.get(name);
      if (target) return resolveCssVarValue(target, map, depth + 1);
      return fallback ? resolveCssVarValue(fallback, map, depth + 1) : full;
    }
  );
}

function detectBrandPrefixes(vars: Iterable<string>, slug: string): Set<string> {
  const counts = new Map<string, number>();
  for (const name of vars) {
    const m = name.match(/^--([a-z0-9]+)-/i);
    if (m) {
      const p = m[1].toLowerCase();
      counts.set(p, (counts.get(p) ?? 0) + 1);
    }
  }
  const prefixes = new Set<string>();
  const slugHead = slug.toLowerCase().split("-")[0];
  if (slugHead) prefixes.add(slugHead);
  prefixes.add(slug.toLowerCase());

  let topPrefix = "";
  let topCount = 0;
  for (const [p, count] of counts.entries()) {
    if (count > topCount) {
      topPrefix = p;
      topCount = count;
    }
    if (
      count >= 3 &&
      !["color", "font", "radius", "shadow", "space", "bg", "ink", "text"].includes(p)
    ) {
      prefixes.add(p);
    }
  }
  if (topPrefix && topCount >= 2 && !["color", "font", "radius", "shadow"].includes(topPrefix)) {
    prefixes.add(topPrefix);
  }
  return prefixes;
}

function stripBrandPrefix(cssVar: string, prefixes: Set<string>, slug: string): string {
  const bare = cssVar.replace(/^--/, "").toLowerCase();
  const slugLower = slug.toLowerCase();
  if (bare.startsWith(`${slugLower}-`)) {
    return bare.slice(slugLower.length + 1);
  }
  const dashIdx = bare.indexOf("-");
  if (dashIdx > 0) {
    const head = bare.slice(0, dashIdx);
    if (prefixes.has(head)) {
      return bare.slice(dashIdx + 1);
    }
  }
  return bare;
}

function buildResolvedEntries(
  map: Map<string, string>,
  prefixes: Set<string>,
  slug: string
): ResolvedTokenEntry[] {
  const entries: ResolvedTokenEntry[] = [];
  for (const [cssVar, rawVal] of map.entries()) {
    const value = resolveCssVarValue(rawVal, map);
    entries.push({
      cssVar,
      key: stripBrandPrefix(cssVar, prefixes, slug),
      value,
    });
  }
  return entries;
}

function findColorByPatterns(
  entries: ResolvedTokenEntry[],
  patterns: RegExp[],
  options: {
    opaqueOnly?: boolean;
    exclude?: RegExp;
    predicate?: (entry: ResolvedTokenEntry, parsed: RgbaColor | null) => boolean;
  } = {}
): ResolvedTokenEntry | null {
  for (const re of patterns) {
    for (const entry of entries) {
      if (!re.test(entry.key)) continue;
      if (options.exclude?.test(entry.key)) continue;
      if (!isCssColorValue(entry.value)) continue;
      if (options.opaqueOnly && !isOpaqueColorValue(entry.value)) continue;
      const parsed = parseColor(entry.value);
      if (options.predicate && !options.predicate(entry, parsed)) continue;
      return entry;
    }
  }
  return null;
}

function pickBestForeground(
  bgRaw: string,
  candidates: Array<string | undefined>,
  lightInk: string,
  darkInk: string,
  options: { minContrast?: number; preferWhiteOnChromatic?: boolean; backdrop?: RgbaColor } = {}
): string {
  const minContrast = options.minContrast ?? 4.5;
  const bgParsed = parseColor(bgRaw);
  if (!bgParsed) {
    return candidates.find((c) => c && isCssColorValue(c)) ?? darkInk;
  }
  const backdrop = options.backdrop ?? { r: 255, g: 255, b: 255, a: 1 };
  const effectiveBg = bgParsed.a < 0.999 ? compositeOver(bgParsed, backdrop) : bgParsed;

  for (const cand of candidates) {
    if (!cand || !isCssColorValue(cand)) continue;
    const parsed = parseColor(cand);
    if (!parsed) return normalizeColorOutput(cand);
    const comp = compositeOver(parsed, effectiveBg);
    if (contrastRatio(comp, effectiveBg) >= minContrast) {
      return normalizeColorOutput(cand);
    }
  }

  const pureWhite: RgbaColor = { r: 255, g: 255, b: 255, a: 1 };
  const lightParsed = parseColor(lightInk) ?? pureWhite;
  const darkParsed = parseColor(darkInk) ?? { r: 10, g: 10, b: 10, a: 1 };
  const lightRatio = contrastRatio(lightParsed, effectiveBg);
  const darkRatio = contrastRatio(darkParsed, effectiveBg);

  // On vibrant midtone brand primaries (e.g. Apple Blue #007aff, Vercel Blue #0072f5,
  // Claude Clay #d97757, Stripe #7a73ff, Braun Orange #ff4f00), white button text is canonical.
  if (
    options.preferWhiteOnChromatic &&
    isChromatic(effectiveBg) &&
    relativeLuminance(effectiveBg) <= 0.28 &&
    contrastRatio(pureWhite, effectiveBg) >= 3.0
  ) {
    return "#ffffff";
  }

  if (Math.max(lightRatio, darkRatio) < minContrast) {
    const pureDark: RgbaColor = { r: 10, g: 10, b: 10, a: 1 };
    return contrastRatio(pureWhite, effectiveBg) >= contrastRatio(pureDark, effectiveBg)
      ? "#ffffff"
      : "#0a0a0a";
  }

  return lightRatio >= darkRatio ? normalizeColorOutput(lightInk) : normalizeColorOutput(darkInk);
}

function findPrimaryFromSwatches(
  entries: ResolvedTokenEntry[],
  allModeMaps: { light: Map<string, string>; dark: Map<string, string> },
  swatches: SystemPack["manifest"]["swatches"],
  bgParsed: RgbaColor | null
): ResolvedTokenEntry | null {
  const excludeSwatchNoise =
    /(soft|tint|wash|subtle|hover|active|pressed|border|rule|glow|shadow|ring|bg$|container|ink$|text$|on-|disabled|muted|inverse)/;

  const swatchHexes = swatches
    .map((s) => ({
      label: s.label,
      hex: s.hex.toLowerCase(),
      parsed: parseHexColor(s.hex),
    }))
    .filter((s) => s.parsed !== null);

  // Prefer vivid chromatic swatches only; monochrome systems fall through to action/cta/foreground
  const chromaticSwatches = swatchHexes.filter((s) => isChromatic(s.parsed!));

  for (const sw of chromaticSwatches) {
    let crossModeCandidate: ResolvedTokenEntry | null = null;
    for (const entry of entries) {
      if (excludeSwatchNoise.test(entry.key)) continue;
      if (!isOpaqueColorValue(entry.value)) continue;

      const currentHex = parseHexColor(entry.value);
      const currentParsed = parseColor(entry.value);
      if (bgParsed && currentParsed && contrastRatio(currentParsed, bgParsed) < 1.8) {
        continue;
      }

      if (currentHex && rgbaToHex(currentHex) === sw.hex) {
        return entry;
      }

      if (!crossModeCandidate) {
        const lightVal = allModeMaps.light.get(entry.cssVar);
        const darkVal = allModeMaps.dark.get(entry.cssVar);
        const lightResolved = lightVal
          ? resolveCssVarValue(lightVal, allModeMaps.light)
          : undefined;
        const darkResolved = darkVal ? resolveCssVarValue(darkVal, allModeMaps.dark) : undefined;
        const lightHex = lightResolved ? parseHexColor(lightResolved) : null;
        const darkHex = darkResolved ? parseHexColor(darkResolved) : null;

        if (
          (lightHex && rgbaToHex(lightHex) === sw.hex) ||
          (darkHex && rgbaToHex(darkHex) === sw.hex)
        ) {
          crossModeCandidate = entry;
        }
      }
    }
    if (crossModeCandidate) return crossModeCandidate;
  }

  return null;
}

function extractModePalette(
  mode: "light" | "dark",
  entries: ResolvedTokenEntry[],
  allModeMaps: { light: Map<string, string>; dark: Map<string, string> },
  manifest: SystemPack["manifest"]
): ModePalette {
  const defaultBg = mode === "dark" ? "#0a0a0a" : "#ffffff";
  const defaultFg = mode === "dark" ? "#f5f5f5" : "#111111";

  const bgExclude =
    /(hover|active|pressed|selected|focus|soft|tint|wash|subtle|btn|button|pill|tag|badge|chip|code|input|bubble|composer|header|nav|sidebar|rail|modal|popout|popover|overlay|scrim|acrylic|lg-|danger|error|warn|success|info|positive|negative|blue|red|green|amber|yellow|purple|pink|orange|coral|cyan|teal|emerald|crimson|gold|peach|lavender|mauve|sapphire|mint|butter|rose|sky|olive|heather|cactus|plum|clay|blurple|electric|charge|lcd|key-|inverse|agent|hero|store|play|tab|switch|track)/;

  const bgEntry =
    findColorByPatterns(
      entries,
      [
        /^bg$/,
        /^bg-canvas$/,
        /^bg-page$/,
        /^bg-base$/,
        /^bg-chat$/,
        /^bg-primary$/,
        /^bg-100$/,
        /^canvas$/,
        /^background$/,
        /^surface$/,
        /^surface-1$/,
        /^bg-shell$/,
        /^page-bg$/,
        /^paper$/,
        /^screen-bg$/,
      ],
      { opaqueOnly: true, exclude: bgExclude }
    ) ??
    findColorByPatterns(entries, [/^bg(-[a-z0-9]+)?$/, /^surface(-[a-z0-9]+)?$/], {
      opaqueOnly: true,
      exclude: bgExclude,
    });

  const background = bgEntry ? normalizeColorOutput(bgEntry.value) : defaultBg;
  const bgParsed = parseColor(background) ?? parseColor(defaultBg)!;

  const fgExclude =
    /(secondary|muted|subtle|tertiary|faint|helper|placeholder|disabled|inverse|on-color|on-primary|on-accent|on-gold|on-emerald|on-pill|on-red|on-blue|on-green|on-yellow|on-crimson|on-mauve|on-peach|on-dark|on-light|btn|button|tag|badge|chip|link|hover|active|danger|error|warn|success|info|positive|negative|blue|red|green|amber|yellow|purple|pink|orange|coral|cyan|teal|emerald|crimson|gold|peach|lavender|mauve|sapphire|mint|butter|rose|sky|olive|shell|lcd|shadow|silk|^face-|brand|accent)/;

  const fgEntry =
    findColorByPatterns(
      entries,
      [
        /^ink$/,
        /^ink-primary$/,
        /^ink-1$/,
        /^text$/,
        /^text-primary$/,
        /^text-1$/,
        /^fg$/,
        /^fg-primary$/,
        /^foreground$/,
        /^on-surface$/,
        /^on-bg$/,
        /^gray-1000$/,
        /^gray-950$/,
      ],
      {
        opaqueOnly: true,
        exclude: fgExclude,
        predicate: (_e, p) => !p || contrastRatio(p, bgParsed) >= 3.0,
      }
    ) ??
    findColorByPatterns(entries, [/^(ink|text|fg)(-[a-z0-9]+)?$/], {
      opaqueOnly: true,
      exclude: fgExclude,
      predicate: (_e, p) => !p || contrastRatio(p, bgParsed) >= 3.0,
    });

  const foreground = fgEntry
    ? normalizeColorOutput(fgEntry.value)
    : pickBestForeground(background, [], "#f5f5f5", "#111111");
  const fgParsed = parseColor(foreground) ?? parseColor(defaultFg)!;

  const cardEntry = findColorByPatterns(
    entries,
    [
      /^bg-card$/,
      /^card-bg$/,
      /^card$/,
      /^bg-surface$/,
      /^surface-card$/,
      /^surface-2$/,
      /^surface-container-low$/,
      /^surface-container$/,
      /^layer-01$/,
      /^bg-panel$/,
      /^bg-elevated$/,
      /^bg-200$/,
      /^bg-secondary$/,
      /^surface$/,
      /^bg-band$/,
      /^surface-alt$/,
    ],
    { opaqueOnly: true }
  );
  const card = cardEntry ? normalizeColorOutput(cardEntry.value) : background;
  const cardForeground = pickBestForeground(card, [foreground], "#f5f5f5", "#111111", {
    backdrop: bgParsed,
  });

  const popoverEntry = findColorByPatterns(
    entries,
    [
      /^bg-popover$/,
      /^popover-bg$/,
      /^bg-popout$/,
      /^bg-elevated$/,
      /^bg-drawer$/,
      /^bg-overlay$/,
      /^surface-container-high$/,
      /^surface-3$/,
      /^layer-02$/,
      /^bg-card$/,
      /^bg-surface$/,
      /^surface-2$/,
    ],
    { opaqueOnly: true }
  );
  const popover = popoverEntry ? normalizeColorOutput(popoverEntry.value) : card;
  const popoverForeground = pickBestForeground(popover, [foreground], "#f5f5f5", "#111111", {
    backdrop: bgParsed,
  });

  // Primary brand action color
  const primaryExclude =
    /(soft|tint|wash|subtle|hover|active|pressed|border|rule|glow|shadow|ring|container|disabled|muted|inverse|on-)/;

  const explicitPrimary = findColorByPatterns(
    entries,
    [
      /^primary$/,
      /^accent-fill$/,
      /^accent$/,
      /^brand-primary$/,
      /^brand-bg$/,
      /^brand-fill$/,
      /^brand-fg$/,
      /^brand$/,
      /^action$/,
      /^action-bg$/,
    ],
    {
      opaqueOnly: true,
      exclude: primaryExclude,
      predicate: (_e, p) => !p || contrastRatio(p, bgParsed) >= 1.8,
    }
  );

  const swatchPrimary = explicitPrimary
    ? null
    : findPrimaryFromSwatches(entries, allModeMaps, manifest.swatches, bgParsed);

  const fallbackPrimary =
    explicitPrimary ??
    swatchPrimary ??
    findColorByPatterns(
      entries,
      [
        /^btn-primary-bg$/,
        /^btn-primary$/,
        /^cta-bg$/,
        /^cta$/,
        /^solid-bg$/,
        /^link$/,
        /^border-focus$/,
        /^focus$/,
      ],
      {
        opaqueOnly: true,
        exclude: /(hover|active|soft|tint|shadow|glow|weight)/,
        predicate: (_e, p) => !p || contrastRatio(p, bgParsed) >= 1.8,
      }
    );

  // If even that didn't find a distinct color, try a high-contrast chromatic manifest swatch directly
  let primary = fallbackPrimary ? normalizeColorOutput(fallbackPrimary.value) : "";
  if (!primary) {
    for (const sw of manifest.swatches) {
      const parsed = parseHexColor(sw.hex);
      if (parsed && isChromatic(parsed) && contrastRatio(parsed, bgParsed) >= 1.8) {
        primary = rgbaToHex(parsed);
        break;
      }
    }
  }
  if (!primary) {
    primary = foreground;
  }

  // Match explicit on-<primary> foreground token if declared
  const primaryKeyStem = fallbackPrimary?.key.replace(/(-bg|-fill|-fg)$/, "").replace(/^btn-/, "");
  const primaryFgCandidates: Array<string | undefined> = [];
  if (primaryKeyStem) {
    const stemMatch = findColorByPatterns(
      entries,
      [
        new RegExp(`^on-${primaryKeyStem}$`),
        new RegExp(`^ink-on-${primaryKeyStem}$`),
        new RegExp(`^${primaryKeyStem}-fg$`),
        new RegExp(`^${primaryKeyStem}-foreground$`),
        new RegExp(`^btn-${primaryKeyStem}-fg$`),
      ],
      { opaqueOnly: true }
    );
    if (stemMatch) primaryFgCandidates.push(stemMatch.value);
  }
  const genericPrimaryFg = findColorByPatterns(
    entries,
    [
      /^on-primary$/,
      /^ink-on-primary$/,
      /^primary-fg$/,
      /^primary-foreground$/,
      /^on-accent$/,
      /^action-ink$/,
      /^btn-primary-fg$/,
      /^solid-fg$/,
      /^ink-on-color$/,
    ],
    { opaqueOnly: true }
  );
  if (genericPrimaryFg) primaryFgCandidates.push(genericPrimaryFg.value);

  const darkSurfaceInk =
    mode === "dark" && relativeLuminance(bgParsed) < 0.08
      ? background
      : relativeLuminance(fgParsed) < 0.12
        ? foreground
        : "#0a0a0a";

  const primaryForeground = pickBestForeground(
    primary,
    primaryFgCandidates,
    "#ffffff",
    darkSurfaceInk,
    {
      minContrast: 3.0,
      preferWhiteOnChromatic: true,
    }
  );

  // Secondary surface
  const secondaryEntry = findColorByPatterns(
    entries,
    [
      /^secondary-container$/,
      /^secondary$/,
      /^btn-secondary-bg$/,
      /^bg-subtle$/,
      /^bg-recessed$/,
      /^bg-secondary$/,
      /^bg-muted$/,
      /^bg-tertiary$/,
      /^bg-band$/,
      /^surface-container$/,
      /^surface-soft$/,
      /^surface-3$/,
      /^surface-4$/,
      /^layer-02$/,
      /^bg-mantle$/,
      /^bg-sidebar$/,
      /^bg-hover$/,
      /^gray-100$/,
      /^gray-150$/,
      /^fill-1$/,
    ],
    { opaqueOnly: false, exclude: /(border|ink|text|fg|shadow)/ }
  );
  const secondary = secondaryEntry
    ? normalizeColorOutput(secondaryEntry.value)
    : mixColors(bgParsed, fgParsed, mode === "dark" ? 0.12 : 0.06);

  const secondaryFgEntry = findColorByPatterns(
    entries,
    [
      /^on-secondary-container$/,
      /^ink-on-secondary$/,
      /^on-secondary$/,
      /^secondary-fg$/,
      /^secondary-foreground$/,
      /^btn-secondary-fg$/,
      /^btn-secondary-ink$/,
    ],
    { opaqueOnly: true }
  );
  const secondaryForeground = pickBestForeground(
    secondary,
    [secondaryFgEntry?.value, foreground],
    "#f5f5f5",
    "#111111",
    { backdrop: bgParsed }
  );

  // Muted surface + muted foreground
  const mutedEntry = findColorByPatterns(
    entries,
    [
      /^bg-muted$/,
      /^bg-recessed$/,
      /^bg-subtle$/,
      /^bg-wash$/,
      /^bg-well$/,
      /^bg-mantle$/,
      /^bg-crust$/,
      /^bg-sidebar$/,
      /^surface-dim$/,
      /^surface-container-highest$/,
      /^surface-4$/,
      /^bg-tertiary$/,
      /^bg-hover$/,
      /^gray-100$/,
      /^fill-0$/,
    ],
    { opaqueOnly: false, exclude: /(border|ink|text|fg|shadow)/ }
  );
  const muted = mutedEntry ? normalizeColorOutput(mutedEntry.value) : secondary;

  const mutedFgEntry = findColorByPatterns(
    entries,
    [
      /^ink-muted$/,
      /^text-muted$/,
      /^fg-muted$/,
      /^muted-fg$/,
      /^on-surface-variant$/,
      /^ink-secondary$/,
      /^text-secondary$/,
      /^ink-2$/,
      /^ink-3$/,
      /^ink-sub$/,
      /^ink-subtle$/,
      /^ink-helper$/,
      /^gray-900$/,
      /^gray-600$/,
    ],
    {
      opaqueOnly: true,
      exclude: /(shell|lcd|emerald|gold|disabled|on-dark|on-light)/,
      predicate: (_e, p) => !p || contrastRatio(p, bgParsed) >= 2.6,
    }
  );
  const mutedForeground = mutedFgEntry
    ? normalizeColorOutput(mutedFgEntry.value)
    : mixColors(fgParsed, bgParsed, 0.38);

  // Accent surface (prefer explicit distinct --accent when separate from --primary;
  // otherwise fall back to hover / selected highlight surface for shadcn/ui)
  const distinctAccentEntry = findColorByPatterns(entries, [/^accent$/], {
    opaqueOnly: true,
    exclude: /(border|shadow|text|ink|fg|soft|tint|wash|subtle|hover|active)/,
    predicate: (entry) =>
      entry.cssVar !== fallbackPrimary?.cssVar &&
      normalizeColorOutput(entry.value).toLowerCase() !== primary.toLowerCase(),
  });
  const accentEntry =
    distinctAccentEntry ??
    findColorByPatterns(
      entries,
      [
        /^primary-container$/,
        /^accent-soft$/,
        /^primary-soft$/,
        /^bg-hover$/,
        /^bg-selected$/,
        /^bg-active$/,
        /^surface-hover$/,
        /^layer-hover-01$/,
        /^fill-2$/,
      ],
      { opaqueOnly: false, exclude: /(border|shadow|text|ink|fg)/ }
    );
  const accent = accentEntry ? normalizeColorOutput(accentEntry.value) : secondary;
  const accentFgEntry = findColorByPatterns(
    entries,
    distinctAccentEntry
      ? [/^on-accent$/, /^ink-on-accent$/, /^accent-foreground$/, /^on-primary-container$/]
      : [/^on-primary-container$/, /^accent-ink$/, /^accent-text$/],
    { opaqueOnly: true }
  );
  const accentForeground = distinctAccentEntry
    ? pickBestForeground(accent, [accentFgEntry?.value], "#ffffff", darkSurfaceInk, {
        minContrast: 3.0,
        preferWhiteOnChromatic: true,
        backdrop: bgParsed,
      })
    : pickBestForeground(accent, [accentFgEntry?.value, foreground], "#f5f5f5", "#111111", {
        backdrop: bgParsed,
      });

  // Destructive / danger
  const destructiveEntry = findColorByPatterns(
    entries,
    [
      /^danger-solid$/,
      /^destructive-solid$/,
      /^destructive$/,
      /^danger$/,
      /^error$/,
      /^support-error$/,
      /^btn-danger$/,
      /^critical$/,
      /^negative$/,
      /^crimson-fill$/,
      /^crimson$/,
      /^red$/,
      /^coral$/,
    ],
    {
      opaqueOnly: true,
      exclude: /(soft|tint|bg$|border|shadow|glow|ink$|text$|hover|container|on-)/,
    }
  );
  const destructive = destructiveEntry
    ? normalizeColorOutput(destructiveEntry.value)
    : mode === "dark"
      ? "#ef4444"
      : "#dc2626";
  const destructiveFgEntry = findColorByPatterns(
    entries,
    [
      /^ink-on-danger$/,
      /^ink-on-destructive$/,
      /^ink-on-error$/,
      /^on-error$/,
      /^on-danger$/,
      /^on-destructive$/,
      /^danger-fg$/,
      /^destructive-fg$/,
      /^destructive-foreground$/,
      /^on-crimson$/,
      /^on-red$/,
    ],
    { opaqueOnly: true }
  );
  const destructiveForeground = pickBestForeground(
    destructive,
    [destructiveFgEntry?.value],
    "#ffffff",
    "#0a0a0a",
    { minContrast: 3.0, preferWhiteOnChromatic: true }
  );

  // Border / input / ring
  const borderEntry = findColorByPatterns(
    entries,
    [
      /^border$/,
      /^border-primary$/,
      /^border-subtle$/,
      /^rule$/,
      /^outline-variant$/,
      /^outline$/,
      /^seam$/,
      /^divider$/,
      /^stroke$/,
      /^guide-color$/,
      /^grid-line$/,
    ],
    {
      exclude: /(focus|danger|error|radius|width|w$|shadow|glow|inverse|shell|ai-|on-emerald)/,
    }
  );
  const border = borderEntry
    ? normalizeColorOutput(borderEntry.value)
    : mode === "dark"
      ? `rgba(${clampByte(fgParsed.r)}, ${clampByte(fgParsed.g)}, ${clampByte(fgParsed.b)}, 0.16)`
      : `rgba(${clampByte(fgParsed.r)}, ${clampByte(fgParsed.g)}, ${clampByte(fgParsed.b)}, 0.14)`;

  const borderStrongEntry = findColorByPatterns(
    entries,
    [
      /^border-strong$/,
      /^rule-strong$/,
      /^outline$/,
      /^seam-strong$/,
      /^border-interactive$/,
      /^border-tile$/,
    ],
    { exclude: /(focus|danger|error|radius|width|shadow|ai-)/ }
  );
  const borderStrong = borderStrongEntry ? normalizeColorOutput(borderStrongEntry.value) : border;

  const inputEntry = findColorByPatterns(
    entries,
    [/^input-border$/, /^border-input$/, /^border-strong$/, /^rule-strong$/, /^outline$/],
    { exclude: /(focus|danger|error|shadow)/ }
  );
  const input = inputEntry ? normalizeColorOutput(inputEntry.value) : border;

  const ringEntry = findColorByPatterns(
    entries,
    [/^ring$/, /^focus-ring$/, /^border-focus$/, /^focus$/, /^outline-focus$/],
    { exclude: /(shadow|inset|editorial)/ }
  );
  const ring = ringEntry ? normalizeColorOutput(ringEntry.value) : primary;

  // Sidebar surface
  const sidebarEntry = findColorByPatterns(
    entries,
    [
      /^bg-sidebar$/,
      /^sidebar-bg$/,
      /^bg-rail$/,
      /^bg-mantle$/,
      /^bg-shell$/,
      /^bg-panel$/,
      /^bg-band$/,
      /^surface-container-low$/,
      /^bg-secondary$/,
    ],
    { opaqueOnly: true }
  );
  const sidebar = sidebarEntry ? normalizeColorOutput(sidebarEntry.value) : card;
  const sidebarForeground = pickBestForeground(sidebar, [foreground], "#f5f5f5", "#111111", {
    backdrop: bgParsed,
  });
  const sidebarAccent = accent;
  const sidebarParsed = parseColor(sidebar) ?? bgParsed;
  const sidebarAccentForeground = pickBestForeground(
    sidebarAccent,
    [accentForeground, sidebarForeground],
    "#f5f5f5",
    "#111111",
    { backdrop: sidebarParsed }
  );

  // Optional semantic status colors
  const successEntry = findColorByPatterns(
    entries,
    [/^success$/, /^support-success$/, /^positive$/, /^health$/, /^charge$/, /^green$/],
    {
      opaqueOnly: true,
      exclude: /(soft|tint|bg$|border|shadow|glow|ink$|text$|hover|ring|btn|legacy)/,
    }
  );
  const warningEntry = findColorByPatterns(
    entries,
    [/^warning$/, /^support-warning$/, /^warn$/, /^amber$/, /^ochre$/, /^yellow$/],
    {
      opaqueOnly: true,
      exclude: /(soft|tint|bg$|border|shadow|glow|ink$|text$|hover|dot|container)/,
    }
  );

  // Chart palette (5 distinct colors anchored on brand primary + status/swatches)
  const chartPool: string[] = [];
  const pushUniqueColor = (raw: string | undefined) => {
    if (!raw || !isOpaqueColorValue(raw)) return;
    const norm = normalizeColorOutput(raw);
    if (!chartPool.some((c) => c.toLowerCase() === norm.toLowerCase())) {
      chartPool.push(norm);
    }
  };
  pushUniqueColor(primary);
  pushUniqueColor(successEntry?.value);
  pushUniqueColor(warningEntry?.value);
  pushUniqueColor(destructive);
  for (const sw of manifest.swatches) {
    const p = parseHexColor(sw.hex);
    if (p && isChromatic(p) && contrastRatio(p, bgParsed) >= 1.6) {
      pushUniqueColor(sw.hex);
    }
  }
  const defaultCharts =
    mode === "dark"
      ? ["#60a5fa", "#34d399", "#fbbf24", "#c084fc", "#fb7185"]
      : ["#2563eb", "#059669", "#d97706", "#7c3aed", "#e11d48"];
  for (const fallback of defaultCharts) {
    if (chartPool.length >= 5) break;
    pushUniqueColor(fallback);
  }
  const charts: [string, string, string, string, string] = [
    chartPool[0] ?? defaultCharts[0],
    chartPool[1] ?? defaultCharts[1],
    chartPool[2] ?? defaultCharts[2],
    chartPool[3] ?? defaultCharts[3],
    chartPool[4] ?? defaultCharts[4],
  ];

  // Elevation shadows
  const findShadow = (patterns: RegExp[]): string | undefined => {
    for (const re of patterns) {
      for (const entry of entries) {
        if (re.test(entry.key) && isShadowValue(entry.value)) {
          return entry.value;
        }
      }
    }
    return undefined;
  };

  const shadowCard = findShadow([
    /^shadow-card$/,
    /^card-shadow$/,
    /^shadow-sm$/,
    /^shadow-md$/,
    /^shadow-panel$/,
    /^shadow-2$/,
    /^shadow-4$/,
    /^elev-1$/,
    /^shadow-200$/,
    /^shadow$/,
  ]);
  const shadowElevated = findShadow([
    /^shadow-elevated$/,
    /^shadow-lg$/,
    /^shadow-popover$/,
    /^shadow-popout$/,
    /^shadow-md$/,
    /^shadow-16$/,
    /^shadow-8$/,
    /^elev-2$/,
    /^shadow-300$/,
  ]);

  return {
    background,
    foreground,
    card,
    cardForeground,
    popover,
    popoverForeground,
    primary,
    primaryForeground,
    secondary,
    secondaryForeground,
    muted,
    mutedForeground,
    accent,
    accentForeground,
    destructive,
    destructiveForeground,
    border,
    borderStrong,
    input,
    ring,
    sidebar,
    sidebarForeground,
    sidebarPrimary: primary,
    sidebarPrimaryForeground: primaryForeground,
    sidebarAccent,
    sidebarAccentForeground,
    sidebarBorder: border,
    sidebarRing: ring,
    charts,
    success: successEntry ? normalizeColorOutput(successEntry.value) : undefined,
    warning: warningEntry ? normalizeColorOutput(warningEntry.value) : undefined,
    shadowCard,
    shadowElevated,
  };
}

function appendCjkFallback(stack: string, isSerif: boolean): string {
  if (/PingFang SC|Noto Sans SC|Noto Serif SC|Hiragino Sans GB/i.test(stack)) {
    return stack;
  }
  const cjk = isSerif ? CJK_SERIF_FALLBACKS : CJK_SANS_FALLBACKS;
  const genericRe = /,\s*(sans-serif|serif|system-ui|ui-sans-serif|ui-serif)\s*$/i;
  if (genericRe.test(stack)) {
    return stack.replace(genericRe, `, ${cjk}, $1`);
  }
  return `${stack}, ${cjk}`;
}

function extractTypography(entries: ResolvedTokenEntry[], includeCjk: boolean): TypographyTokens {
  const findFont = (patterns: RegExp[]): string | undefined => {
    for (const re of patterns) {
      const hit = entries.find((e) => isFontStackEntry(e) && re.test(e.key));
      if (hit) return hit.value.trim();
    }
    return undefined;
  };

  const rawSans = findFont([
    /^font-sans$/,
    /^font-ui$/,
    /^font-body$/,
    /^font-text$/,
    /^font-primary$/,
    /^font-base$/,
  ]);
  const rawSerif = findFont([/^font-serif$/, /^font-editorial$/]);
  const rawDisplay = findFont([
    /^font-display$/,
    /^font-heading$/,
    /^font-title$/,
    /^font-serif$/,
    /^font-editorial$/,
  ]);
  const rawMono = findFont([/^font-mono$/, /^font-code$/, /^font-terminal$/, /^font-tabular$/]);

  let sans = rawSans ?? rawDisplay ?? DEFAULT_SANS_STACK;
  let display = rawDisplay ?? sans;
  let serif = rawSerif;
  const mono = rawMono ?? DEFAULT_MONO_STACK;

  if (includeCjk) {
    sans = appendCjkFallback(sans, false);
    const displayIsSerif =
      (rawSerif !== undefined && display === rawSerif) ||
      (/\bserif\b/i.test(display) && !/sans-serif/i.test(display));
    display = appendCjkFallback(display, displayIsSerif);
    if (serif) {
      serif = appendCjkFallback(serif, true);
    }
  }

  return {
    display,
    sans,
    ...(serif ? { serif } : {}),
    mono,
  };
}

function extractRadii(entries: ResolvedTokenEntry[]): RadiusTokens {
  const findRadius = (patterns: RegExp[]): string | undefined => {
    for (const re of patterns) {
      const hit = entries.find((e) => re.test(e.key) && isDimensionValue(e.value));
      if (hit) return hit.value.trim();
    }
    return undefined;
  };

  const exactSingle = findRadius([/^radius$/, /^radius-base$/, /^radius-default$/]);
  const xs = findRadius([/^radius-xs$/]);
  const sm = findRadius([/^radius-sm$/, /^radius-ctrl$/, /^radius-control$/, /^radius-block$/]);
  const md = findRadius([/^radius-md$/, /^radius-ctrl$/, /^radius-control$/, /^radius-card$/]);
  const lg = findRadius([/^radius-lg$/, /^radius-card$/, /^radius-bubble$/]);
  const xl = findRadius([/^radius-xl$/, /^radius-2xl$/, /^radius-composer$/]);
  const card = findRadius([/^radius-card$/, /^radius-lg$/, /^radius-md$/]);
  const control = findRadius([/^radius-ctrl$/, /^radius-control$/, /^radius-md$/, /^radius-sm$/]);
  const pill = findRadius([/^radius-pill$/, /^radius-full$/]);

  const anyRadius = findRadius([/radius/]);
  const fallbackBase = exactSingle ?? md ?? control ?? sm ?? card ?? anyRadius ?? "0px";

  return {
    base: md ?? control ?? exactSingle ?? card ?? sm ?? lg ?? anyRadius ?? "0px",
    sm: sm ?? xs ?? exactSingle ?? fallbackBase,
    md: md ?? control ?? exactSingle ?? fallbackBase,
    lg: lg ?? card ?? md ?? exactSingle ?? fallbackBase,
    xl: xl ?? lg ?? card ?? exactSingle ?? fallbackBase,
    card: card ?? lg ?? md ?? exactSingle ?? fallbackBase,
    control: control ?? md ?? sm ?? exactSingle ?? fallbackBase,
    pill: pill ?? "9999px",
  };
}

function extractMotion(
  entries: ResolvedTokenEntry[],
  manifest: SystemPack["manifest"]
): MotionTokens {
  const easeEntry = entries.find(
    (e) =>
      /(ease|curve)/.test(e.key) &&
      /cubic-bezier\(|linear\(|^(?:ease|ease-in|ease-out|ease-in-out|linear)$/.test(e.value.trim())
  );
  const manifestCurve = manifest.motionSignature?.primaryCurve?.trim();
  const validManifestCurve =
    manifestCurve && /^(?:cubic-bezier|linear)\([^)]+\)$/.test(manifestCurve)
      ? manifestCurve
      : undefined;

  const durationEntry =
    entries.find(
      (e) =>
        /^dur-(base|default|standard|panel|mode|glide|snap|fast|200|150)$/.test(e.key) &&
        /^[\d.]+(?:ms|s)$/.test(e.value.trim())
    ) ??
    entries.find((e) => /(^dur-|duration)/.test(e.key) && /^[\d.]+(?:ms|s)$/.test(e.value.trim()));

  return {
    easeBrand: easeEntry?.value.trim() ?? validManifestCurve,
    durationBase: durationEntry?.value.trim(),
  };
}

function extractSwatches(manifest: SystemPack["manifest"]): Array<{ key: string; hex: string }> {
  const seen = new Set<string>();
  const out: Array<{ key: string; hex: string }> = [];
  for (const sw of manifest.swatches) {
    const parsed = parseHexColor(sw.hex);
    if (!parsed) continue;
    const key = sw.label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push({ key, hex: rgbaToHex(parsed) });
  }
  return out;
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
 * Selects the higher-contrast readable foreground (`lightInk` vs `darkInk`)
 * against a given background CSS color.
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
  return lightRatio >= darkRatio ? normalizeColorOutput(lightInk) : normalizeColorOutput(darkInk);
}

/**
 * Extracts normalized light/dark palettes, typography stacks, radii, motion, and swatches
 * from any ToneNote `SystemPack`.
 */
export function extractBrandTokens(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): ExtractedBrandTokens {
  const { manifest, tokensCss } = pack;
  const { light: lightMap, dark: darkOnlyMap } = extractCssVariablesByMode(tokensCss);

  // CSS .dark inherits non-overridden variables from :root
  const darkMap = new Map<string, string>(lightMap);
  for (const [k, v] of darkOnlyMap.entries()) {
    darkMap.set(k, v);
  }

  const allKeys = new Set<string>([...lightMap.keys(), ...darkMap.keys()]);
  const prefixes = detectBrandPrefixes(allKeys, manifest.slug);

  const lightEntries = buildResolvedEntries(lightMap, prefixes, manifest.slug);
  const darkEntries = buildResolvedEntries(darkMap, prefixes, manifest.slug);

  const allModeMaps = { light: lightMap, dark: darkMap };
  const light = extractModePalette("light", lightEntries, allModeMaps, manifest);
  const dark = extractModePalette("dark", darkEntries, allModeMaps, manifest);
  const typography = extractTypography(lightEntries, Boolean(options.includeCjk));
  const radii = extractRadii(lightEntries);
  const motion = extractMotion(lightEntries, manifest);
  const swatches = extractSwatches(manifest);

  return {
    light,
    dark,
    typography,
    radii,
    motion,
    swatches,
  };
}

function formatFontImports(fontImportUrls: readonly string[], includeFontImports: boolean): string {
  if (!includeFontImports || !fontImportUrls || fontImportUrls.length === 0) return "";
  const validUrls = fontImportUrls.filter(Boolean);
  if (validUrls.length === 0) return "";
  return `${validUrls.map((url) => `@import url("${url}");`).join("\n")}\n\n`;
}

/**
 * Formats a Tailwind CSS v4 `@theme` stylesheet with `.dark` overrides from
 * already-extracted or customized `ExtractedBrandTokens`.
 */
export function formatTailwindV4ThemeCss(
  manifest: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const { light, dark, typography, radii, motion, swatches } = tokens;

  const polarityTip =
    manifest.defaultMode === "dark"
      ? `\n * Tip: ${manifest.name.en} is dark-first — add class="dark" to <html> for its signature polarity.`
      : "";

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote Tailwind CSS v4 Theme — ${manifest.name.en} (${manifest.slug})`,
    ` * Default polarity: ${manifest.defaultMode} · Supports: ${manifest.supportsModes.join(", ")}`,
    ` * Usage: Import after \`@import "tailwindcss";\` in your global stylesheet.${polarityTip}`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(manifest.fontImportUrls, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    `@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));`,
    "",
    "@theme {",
    "  /* Semantic Surface, Ink & Brand Colors (Light) */",
    `  --color-brand-bg: ${light.background};`,
    `  --color-brand-surface: ${light.card};`,
    `  --color-brand-surface-elevated: ${light.popover};`,
    `  --color-brand-surface-muted: ${light.muted};`,
    `  --color-brand-ink: ${light.foreground};`,
    `  --color-brand-ink-muted: ${light.mutedForeground};`,
    `  --color-brand-primary: ${light.primary};`,
    `  --color-brand-primary-fg: ${light.primaryForeground};`,
    `  --color-brand-secondary: ${light.secondary};`,
    `  --color-brand-secondary-fg: ${light.secondaryForeground};`,
    `  --color-brand-accent: ${light.accent};`,
    `  --color-brand-accent-fg: ${light.accentForeground};`,
    `  --color-brand-border: ${light.border};`,
    `  --color-brand-border-strong: ${light.borderStrong};`,
    `  --color-brand-ring: ${light.ring};`,
    `  --color-brand-danger: ${light.destructive};`,
    `  --color-brand-danger-fg: ${light.destructiveForeground};`
  );

  if (light.success) {
    lines.push(`  --color-brand-success: ${light.success};`);
  }
  if (light.warning) {
    lines.push(`  --color-brand-warning: ${light.warning};`);
  }

  if (swatches.length > 0) {
    lines.push("", "  /* Curated Brand Swatches */");
    for (const sw of swatches) {
      lines.push(`  --color-swatch-${sw.key}: ${sw.hex};`);
    }
  }

  lines.push(
    "",
    "  /* Typography */",
    `  --font-display: ${typography.display};`,
    `  --font-sans: ${typography.sans};`
  );
  if (typography.serif) {
    lines.push(`  --font-serif: ${typography.serif};`);
  }
  lines.push(`  --font-mono: ${typography.mono};`);

  lines.push(
    "",
    "  /* Radii */",
    `  --radius-sm: ${radii.sm};`,
    `  --radius-md: ${radii.md};`,
    `  --radius-lg: ${radii.lg};`,
    `  --radius-xl: ${radii.xl};`,
    `  --radius-card: ${radii.card};`,
    `  --radius-control: ${radii.control};`,
    `  --radius-pill: ${radii.pill};`
  );

  if (light.shadowCard || light.shadowElevated) {
    lines.push("", "  /* Elevation & Shadows */");
    if (light.shadowCard) {
      lines.push(`  --shadow-card: ${light.shadowCard};`);
    }
    if (light.shadowElevated) {
      lines.push(`  --shadow-elevated: ${light.shadowElevated};`);
    }
  }

  if (motion.easeBrand || motion.durationBase) {
    lines.push("", "  /* Motion */");
    if (motion.easeBrand) {
      lines.push(`  --ease-brand: ${motion.easeBrand};`);
    }
    if (motion.durationBase) {
      lines.push(`  --default-transition-duration: ${motion.durationBase};`);
    }
  }

  lines.push("}", "");

  // Dark mode overrides
  lines.push(
    ".dark {",
    "  color-scheme: dark;",
    `  --color-brand-bg: ${dark.background};`,
    `  --color-brand-surface: ${dark.card};`,
    `  --color-brand-surface-elevated: ${dark.popover};`,
    `  --color-brand-surface-muted: ${dark.muted};`,
    `  --color-brand-ink: ${dark.foreground};`,
    `  --color-brand-ink-muted: ${dark.mutedForeground};`,
    `  --color-brand-primary: ${dark.primary};`,
    `  --color-brand-primary-fg: ${dark.primaryForeground};`,
    `  --color-brand-secondary: ${dark.secondary};`,
    `  --color-brand-secondary-fg: ${dark.secondaryForeground};`,
    `  --color-brand-accent: ${dark.accent};`,
    `  --color-brand-accent-fg: ${dark.accentForeground};`,
    `  --color-brand-border: ${dark.border};`,
    `  --color-brand-border-strong: ${dark.borderStrong};`,
    `  --color-brand-ring: ${dark.ring};`,
    `  --color-brand-danger: ${dark.destructive};`,
    `  --color-brand-danger-fg: ${dark.destructiveForeground};`
  );

  if (dark.success && dark.success !== light.success) {
    lines.push(`  --color-brand-success: ${dark.success};`);
  }
  if (dark.warning && dark.warning !== light.warning) {
    lines.push(`  --color-brand-warning: ${dark.warning};`);
  }
  if (dark.shadowCard && dark.shadowCard !== light.shadowCard) {
    lines.push(`  --shadow-card: ${dark.shadowCard};`);
  }
  if (dark.shadowElevated && dark.shadowElevated !== light.shadowElevated) {
    lines.push(`  --shadow-elevated: ${dark.shadowElevated};`);
  }

  lines.push("}", "");

  return lines.join("\n");
}

const TONE_TAILWIND_INLINE_MAPPINGS: ReadonlyArray<readonly [twVar: string, toneVar: string]> = [
  ["--color-tone-bg", "--tone-bg"],
  ["--color-tone-surface", "--tone-bg-surface"],
  ["--color-tone-card", "--tone-bg-card"],
  ["--color-tone-sidebar", "--tone-bg-sidebar"],
  ["--color-tone-recessed", "--tone-bg-recessed"],
  ["--color-tone-subtle", "--tone-bg-subtle"],
  ["--color-tone-muted", "--tone-bg-muted"],
  ["--color-tone-elevated", "--tone-bg-elevated"],
  ["--color-tone-popover", "--tone-bg-popover"],
  ["--color-tone-input", "--tone-bg-input"],
  ["--color-tone-hover", "--tone-bg-hover"],
  ["--color-tone-selected", "--tone-bg-selected"],
  ["--color-tone-ink", "--tone-ink"],
  ["--color-tone-ink-secondary", "--tone-ink-secondary"],
  ["--color-tone-ink-muted", "--tone-ink-muted"],
  ["--color-tone-ink-faint", "--tone-ink-faint"],
  ["--color-tone-ink-disabled", "--tone-ink-disabled"],
  ["--color-tone-bg-disabled", "--tone-bg-disabled"],
  ["--color-tone-primary", "--tone-primary"],
  ["--color-tone-primary-hover", "--tone-primary-hover"],
  ["--color-tone-primary-fg", "--tone-ink-on-primary"],
  ["--color-tone-secondary", "--tone-secondary"],
  ["--color-tone-secondary-hover", "--tone-secondary-hover"],
  ["--color-tone-secondary-fg", "--tone-ink-on-secondary"],
  ["--color-tone-accent", "--tone-accent"],
  ["--color-tone-accent-hover", "--tone-accent-hover"],
  ["--color-tone-accent-ink", "--tone-accent-ink"],
  ["--color-tone-accent-soft", "--tone-accent-soft"],
  ["--color-tone-accent-border", "--tone-accent-border"],
  ["--color-tone-border", "--tone-border"],
  ["--color-tone-border-subtle", "--tone-border-subtle"],
  ["--color-tone-border-strong", "--tone-border-strong"],
  ["--color-tone-border-hover", "--tone-border-hover"],
  ["--color-tone-ring", "--tone-ring"],
  ["--color-tone-success", "--tone-success"],
  ["--color-tone-success-soft", "--tone-success-soft"],
  ["--color-tone-warning", "--tone-warning"],
  ["--color-tone-warning-soft", "--tone-warning-soft"],
  ["--color-tone-danger", "--tone-danger"],
  ["--color-tone-danger-solid", "--tone-danger-solid"],
  ["--color-tone-danger-soft", "--tone-danger-soft"],
  ["--color-tone-danger-fg", "--tone-ink-on-danger"],
  ["--color-tone-info", "--tone-info"],
  ["--color-tone-info-soft", "--tone-info-soft"],
  ["--color-tone-ai", "--tone-ai"],
  ["--color-tone-ai-soft", "--tone-ai-soft"],
  ["--color-tone-chart-1", "--tone-chart-1"],
  ["--color-tone-chart-2", "--tone-chart-2"],
  ["--color-tone-chart-3", "--tone-chart-3"],
  ["--color-tone-chart-4", "--tone-chart-4"],
  ["--color-tone-chart-5", "--tone-chart-5"],
  ["--color-tone-chart-6", "--tone-chart-6"],
  ["--color-tone-chart-7", "--tone-chart-7"],
  ["--color-tone-chart-8", "--tone-chart-8"],
  ["--font-tone-sans", "--tone-font-sans"],
  ["--font-tone-display", "--tone-font-display"],
  ["--font-tone-mono", "--tone-font-mono"],
  ["--spacing-tone-0-5", "--tone-space-0-5"],
  ["--spacing-tone-1", "--tone-space-1"],
  ["--spacing-tone-1-5", "--tone-space-1-5"],
  ["--spacing-tone-2", "--tone-space-2"],
  ["--spacing-tone-3", "--tone-space-3"],
  ["--spacing-tone-4", "--tone-space-4"],
  ["--spacing-tone-5", "--tone-space-5"],
  ["--spacing-tone-6", "--tone-space-6"],
  ["--spacing-tone-8", "--tone-space-8"],
  ["--spacing-tone-10", "--tone-space-10"],
  ["--spacing-tone-12", "--tone-space-12"],
  ["--spacing-tone-16", "--tone-space-16"],
  ["--spacing-tone-gap-inline", "--tone-gap-inline"],
  ["--spacing-tone-gap-field", "--tone-gap-field"],
  ["--spacing-tone-gap-section", "--tone-gap-section"],
  ["--spacing-tone-page-px", "--tone-page-px"],
  ["--z-tone-base", "--tone-z-base"],
  ["--z-tone-sticky", "--tone-z-sticky"],
  ["--z-tone-header", "--tone-z-header"],
  ["--z-tone-dock", "--tone-z-dock"],
  ["--z-tone-modal", "--tone-z-modal"],
  ["--z-tone-popover", "--tone-z-popover"],
  ["--z-tone-toast", "--tone-z-toast"],
  ["--z-tone-tooltip", "--tone-z-tooltip"],
  ["--radius-tone-xs", "--tone-radius-xs"],
  ["--radius-tone-sm", "--tone-radius-sm"],
  ["--radius-tone-md", "--tone-radius-md"],
  ["--radius-tone-lg", "--tone-radius-lg"],
  ["--radius-tone-xl", "--tone-radius-xl"],
  ["--radius-tone-2xl", "--tone-radius-2xl"],
  ["--radius-tone-pill", "--tone-radius-pill"],
  ["--shadow-tone-xs", "--tone-shadow-xs"],
  ["--shadow-tone-sm", "--tone-shadow-sm"],
  ["--shadow-tone-md", "--tone-shadow-md"],
  ["--shadow-tone-lg", "--tone-shadow-lg"],
  ["--shadow-tone-focus", "--tone-shadow-focus"],
];

const TONE_SEMANTIC_SENTINELS = [
  "--tone-bg",
  "--tone-ink",
  "--tone-primary",
  "--tone-accent",
  "--tone-border",
  "--tone-radius-md",
] as const;

/**
 * Emits a Tailwind CSS v4 `@theme inline` runtime bridge block for packs exposing the complete
 * `--tone-*` semantic variable system, preserving runtime `.dark` and ergonomic switching.
 */
export function buildToneTailwindInlineBlock(tokensCss: string): string | null {
  const { light, dark } = extractCssVariablesByMode(tokensCss);
  const defined = new Set<string>([...light.keys(), ...dark.keys()]);
  if (!TONE_SEMANTIC_SENTINELS.every((v) => defined.has(v))) {
    return null;
  }

  const mappedLines = TONE_TAILWIND_INLINE_MAPPINGS.filter(([, toneVar]) =>
    defined.has(toneVar)
  ).map(([twVar, toneVar]) => `  ${twVar}: var(${toneVar});`);
  if (mappedLines.length === 0) return null;

  return [
    "/* Runtime --tone-* Semantic Utilities Bridge (requires tokens.css loaded) */",
    "@theme inline {",
    ...mappedLines,
    "}",
    "",
  ].join("\n");
}

/**
 * Builds the standalone `tone-tailwind.css` bridge file used by the shadcn v3 Custom Registry
 * (`base.json`), wiring both `--tone-*` Tailwind utilities and shadcn semantic variables to `--tone-*`.
 */
export function buildToneTailwindBridgeCss(tokensCss: string): string {
  const { light, dark } = extractCssVariablesByMode(tokensCss);
  const defined = new Set<string>([...light.keys(), ...dark.keys()]);
  const hasBgHover = defined.has("--tone-bg-hover");
  const hasDangerSolid = defined.has("--tone-danger-solid");
  const hasChart1 = defined.has("--tone-chart-1");
  const hasChart6 = defined.has("--tone-chart-6");
  const hasChart7 = defined.has("--tone-chart-7");
  const hasChart8 = defined.has("--tone-chart-8");
  const hasFontDisplay = defined.has("--tone-font-display");
  const inlineBlock = buildToneTailwindInlineBlock(tokensCss);

  const lines: string[] = [
    "/* ==========================================================================",
    " * Tone UI — Tailwind CSS v4 `@theme inline` & shadcn/ui Runtime Bridge",
    ' * Usage: Import after `@import "tailwindcss";` and `@import "./tone-tokens.css";`',
    " * ========================================================================== */",
    "",
    `@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *, [data-tn-mode="dark"], [data-tn-mode="dark"] *));`,
    "",
    ":root,",
    ".dark,",
    '[data-theme="dark"],',
    '[data-tn-mode="dark"] {',
    "  --background: var(--tone-bg);",
    "  --foreground: var(--tone-ink);",
    "  --card: var(--tone-bg-card);",
    "  --card-foreground: var(--tone-ink);",
    "  --popover: var(--tone-bg-popover);",
    "  --popover-foreground: var(--tone-ink);",
    "  --primary: var(--tone-primary);",
    "  --primary-foreground: var(--tone-ink-on-primary);",
    "  --secondary: var(--tone-secondary);",
    "  --secondary-foreground: var(--tone-ink-on-secondary);",
    "  --muted: var(--tone-bg-muted);",
    "  --muted-foreground: var(--tone-ink-muted);",
    `  --accent: ${hasBgHover ? "var(--tone-bg-hover)" : "var(--tone-secondary)"};`,
    "  --accent-foreground: var(--tone-ink);",
    "  --brand-accent: var(--tone-accent);",
    "  --brand-accent-foreground: var(--tone-ink-on-primary);",
    `  --destructive: ${hasDangerSolid ? "var(--tone-danger-solid)" : "var(--tone-danger)"};`,
    "  --destructive-foreground: var(--tone-ink-on-danger);",
    "  --border: var(--tone-border);",
    "  --input: var(--tone-border-strong);",
    "  --ring: var(--tone-ring);",
    "  --radius: var(--tone-radius-md);",
    `  --chart-1: ${hasChart1 ? "var(--tone-chart-1)" : "var(--tone-primary)"};`,
    `  --chart-2: ${hasChart1 ? "var(--tone-chart-2)" : "var(--tone-ink-muted)"};`,
    `  --chart-3: ${hasChart1 ? "var(--tone-chart-3)" : "var(--tone-border-hover)"};`,
    `  --chart-4: ${hasChart1 ? "var(--tone-chart-4)" : "var(--tone-accent)"};`,
    `  --chart-5: ${hasChart1 ? "var(--tone-chart-5)" : "var(--tone-success)"};`,
    ...(hasChart6 ? ["  --chart-6: var(--tone-chart-6);"] : []),
    ...(hasChart7 ? ["  --chart-7: var(--tone-chart-7);"] : []),
    ...(hasChart8 ? ["  --chart-8: var(--tone-chart-8);"] : []),
    "  --sidebar: var(--tone-bg-sidebar);",
    "  --sidebar-foreground: var(--tone-ink);",
    "  --sidebar-primary: var(--tone-primary);",
    "  --sidebar-primary-foreground: var(--tone-ink-on-primary);",
    `  --sidebar-accent: ${hasBgHover ? "var(--tone-bg-hover)" : "var(--tone-secondary)"};`,
    "  --sidebar-accent-foreground: var(--tone-ink);",
    "  --sidebar-border: var(--tone-border);",
    "  --sidebar-ring: var(--tone-ring);",
    "}",
    "",
    "@theme inline {",
    "  --color-background: var(--background);",
    "  --color-foreground: var(--foreground);",
    "  --color-card: var(--card);",
    "  --color-card-foreground: var(--card-foreground);",
    "  --color-popover: var(--popover);",
    "  --color-popover-foreground: var(--popover-foreground);",
    "  --color-primary: var(--primary);",
    "  --color-primary-foreground: var(--primary-foreground);",
    "  --color-secondary: var(--secondary);",
    "  --color-secondary-foreground: var(--secondary-foreground);",
    "  --color-muted: var(--muted);",
    "  --color-muted-foreground: var(--muted-foreground);",
    "  --color-accent: var(--accent);",
    "  --color-accent-foreground: var(--accent-foreground);",
    "  --color-brand-accent: var(--brand-accent);",
    "  --color-brand-accent-foreground: var(--brand-accent-foreground);",
    ...(!inlineBlock ? ["  --color-tone-accent: var(--tone-accent);"] : []),
    "  --color-destructive: var(--destructive);",
    "  --color-destructive-foreground: var(--destructive-foreground);",
    "  --color-border: var(--border);",
    "  --color-input: var(--input);",
    "  --color-ring: var(--ring);",
    "  --color-chart-1: var(--chart-1);",
    "  --color-chart-2: var(--chart-2);",
    "  --color-chart-3: var(--chart-3);",
    "  --color-chart-4: var(--chart-4);",
    "  --color-chart-5: var(--chart-5);",
    ...(hasChart6 ? ["  --color-chart-6: var(--chart-6);"] : []),
    ...(hasChart7 ? ["  --color-chart-7: var(--chart-7);"] : []),
    ...(hasChart8 ? ["  --color-chart-8: var(--chart-8);"] : []),
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --font-sans: var(--tone-font-sans);",
    `  --font-display: ${hasFontDisplay ? "var(--tone-font-display)" : "var(--tone-font-sans)"};`,
    "  --font-mono: var(--tone-font-mono);",
    "  --radius-sm: var(--tone-radius-sm);",
    "  --radius-md: var(--tone-radius-md);",
    "  --radius-lg: var(--tone-radius-lg);",
    "  --radius-xl: var(--tone-radius-xl);",
    "}",
    "",
  ];

  if (inlineBlock) {
    lines.push(inlineBlock.trimEnd(), "");
  }

  return lines.join("\n");
}

/**
 * Generates a deterministic, zero-dependency Tailwind CSS v4 `@theme` stylesheet
 * with `.dark` overrides from any ToneNote `SystemPack`.
 */
export function buildTailwindV4ThemeCss(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const tokens = extractBrandTokens(pack, options);
  const baseCss = formatTailwindV4ThemeCss(pack.manifest, tokens, options);
  const toneInlineBlock = buildToneTailwindInlineBlock(pack.tokensCss);
  if (!toneInlineBlock) {
    return baseCss;
  }
  return `${baseCss}\n${toneInlineBlock}`;
}

/**
 * Formats a shadcn/ui CSS variables preset (`:root`, `.dark`, and Tailwind v4 `@theme inline`)
 * from already-extracted or customized `ExtractedBrandTokens`.
 */
export function formatShadcnCssVariables(
  manifest: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const { light, dark, typography, radii } = tokens;

  const polarityTip =
    manifest.defaultMode === "dark"
      ? `\n * Tip: ${manifest.name.en} is dark-first — add class="dark" to <html> for its signature polarity.`
      : "";

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote shadcn/ui Theme Preset — ${manifest.name.en} (${manifest.slug})`,
    ` * Default polarity: ${manifest.defaultMode} · Supports: ${manifest.supportsModes.join(", ")}`,
    ` * Usage: Paste into your globals.css alongside shadcn/ui & Tailwind CSS v4.${polarityTip}`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(manifest.fontImportUrls, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    ":root {",
    "  color-scheme: light;",
    `  --background: ${light.background};`,
    `  --foreground: ${light.foreground};`,
    `  --card: ${light.card};`,
    `  --card-foreground: ${light.cardForeground};`,
    `  --popover: ${light.popover};`,
    `  --popover-foreground: ${light.popoverForeground};`,
    `  --primary: ${light.primary};`,
    `  --primary-foreground: ${light.primaryForeground};`,
    `  --secondary: ${light.secondary};`,
    `  --secondary-foreground: ${light.secondaryForeground};`,
    `  --muted: ${light.muted};`,
    `  --muted-foreground: ${light.mutedForeground};`,
    `  --accent: ${light.accent};`,
    `  --accent-foreground: ${light.accentForeground};`,
    `  --destructive: ${light.destructive};`,
    `  --destructive-foreground: ${light.destructiveForeground};`,
    `  --border: ${light.border};`,
    `  --input: ${light.input};`,
    `  --ring: ${light.ring};`,
    `  --radius: ${radii.base};`,
    "",
    "  /* Chart Accents */",
    `  --chart-1: ${light.charts[0]};`,
    `  --chart-2: ${light.charts[1]};`,
    `  --chart-3: ${light.charts[2]};`,
    `  --chart-4: ${light.charts[3]};`,
    `  --chart-5: ${light.charts[4]};`,
    "",
    "  /* Sidebar Tokens */",
    `  --sidebar: ${light.sidebar};`,
    `  --sidebar-foreground: ${light.sidebarForeground};`,
    `  --sidebar-primary: ${light.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${light.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${light.sidebarAccentForeground};`,
    `  --sidebar-border: ${light.sidebarBorder};`,
    `  --sidebar-ring: ${light.sidebarRing};`,
    "",
    "  /* Typography */",
    `  --font-sans: ${typography.sans};`,
    `  --font-display: ${typography.display};`
  );
  if (typography.serif) {
    lines.push(`  --font-serif: ${typography.serif};`);
  }
  lines.push(`  --font-mono: ${typography.mono};`, "}", "");

  lines.push(
    ".dark {",
    "  color-scheme: dark;",
    `  --background: ${dark.background};`,
    `  --foreground: ${dark.foreground};`,
    `  --card: ${dark.card};`,
    `  --card-foreground: ${dark.cardForeground};`,
    `  --popover: ${dark.popover};`,
    `  --popover-foreground: ${dark.popoverForeground};`,
    `  --primary: ${dark.primary};`,
    `  --primary-foreground: ${dark.primaryForeground};`,
    `  --secondary: ${dark.secondary};`,
    `  --secondary-foreground: ${dark.secondaryForeground};`,
    `  --muted: ${dark.muted};`,
    `  --muted-foreground: ${dark.mutedForeground};`,
    `  --accent: ${dark.accent};`,
    `  --accent-foreground: ${dark.accentForeground};`,
    `  --destructive: ${dark.destructive};`,
    `  --destructive-foreground: ${dark.destructiveForeground};`,
    `  --border: ${dark.border};`,
    `  --input: ${dark.input};`,
    `  --ring: ${dark.ring};`,
    "",
    "  /* Chart Accents */",
    `  --chart-1: ${dark.charts[0]};`,
    `  --chart-2: ${dark.charts[1]};`,
    `  --chart-3: ${dark.charts[2]};`,
    `  --chart-4: ${dark.charts[3]};`,
    `  --chart-5: ${dark.charts[4]};`,
    "",
    "  /* Sidebar Tokens */",
    `  --sidebar: ${dark.sidebar};`,
    `  --sidebar-foreground: ${dark.sidebarForeground};`,
    `  --sidebar-primary: ${dark.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${dark.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${dark.sidebarAccentForeground};`,
    `  --sidebar-border: ${dark.sidebarBorder};`,
    `  --sidebar-ring: ${dark.sidebarRing};`,
    "}",
    "",
    "@theme inline {",
    "  --color-background: var(--background);",
    "  --color-foreground: var(--foreground);",
    "  --color-card: var(--card);",
    "  --color-card-foreground: var(--card-foreground);",
    "  --color-popover: var(--popover);",
    "  --color-popover-foreground: var(--popover-foreground);",
    "  --color-primary: var(--primary);",
    "  --color-primary-foreground: var(--primary-foreground);",
    "  --color-secondary: var(--secondary);",
    "  --color-secondary-foreground: var(--secondary-foreground);",
    "  --color-muted: var(--muted);",
    "  --color-muted-foreground: var(--muted-foreground);",
    "  --color-accent: var(--accent);",
    "  --color-accent-foreground: var(--accent-foreground);",
    "  --color-destructive: var(--destructive);",
    "  --color-destructive-foreground: var(--destructive-foreground);",
    "  --color-border: var(--border);",
    "  --color-input: var(--input);",
    "  --color-ring: var(--ring);",
    "  --color-chart-1: var(--chart-1);",
    "  --color-chart-2: var(--chart-2);",
    "  --color-chart-3: var(--chart-3);",
    "  --color-chart-4: var(--chart-4);",
    "  --color-chart-5: var(--chart-5);",
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --font-sans: var(--font-sans);",
    "  --font-display: var(--font-display);",
    ...(typography.serif ? ["  --font-serif: var(--font-serif);"] : []),
    "  --font-mono: var(--font-mono);",
    "  --radius-sm: max(0px, calc(var(--radius) - 4px));",
    "  --radius-md: max(0px, calc(var(--radius) - 2px));",
    "  --radius-lg: var(--radius);",
    "  --radius-xl: calc(var(--radius) + 4px);",
    "}",
    ""
  );

  return lines.join("\n");
}

/**
 * Generates a deterministic, zero-dependency shadcn/ui CSS variables preset
 * (`:root`, `.dark`, and Tailwind v4 `@theme inline` bridge) from any ToneNote `SystemPack`.
 */
export function buildShadcnCssVariables(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const tokens = extractBrandTokens(pack, options);
  return formatShadcnCssVariables(pack.manifest, tokens, options);
}

function appendDualThemeLightBlock(
  lines: string[],
  selectorHeader: string,
  tokens: ExtractedBrandTokens,
  includeCjk: boolean
): void {
  const { light, typography, radii } = tokens;
  const fallbackSerif = includeCjk
    ? appendCjkFallback('Georgia, "Times New Roman", serif', true)
    : 'Georgia, "Times New Roman", serif';
  const serifStack = typography.serif ?? fallbackSerif;

  lines.push(
    `${selectorHeader} {`,
    "  color-scheme: light;",
    `  --background: ${light.background};`,
    `  --foreground: ${light.foreground};`,
    `  --card: ${light.card};`,
    `  --card-foreground: ${light.cardForeground};`,
    `  --popover: ${light.popover};`,
    `  --popover-foreground: ${light.popoverForeground};`,
    `  --primary: ${light.primary};`,
    `  --primary-foreground: ${light.primaryForeground};`,
    `  --secondary: ${light.secondary};`,
    `  --secondary-foreground: ${light.secondaryForeground};`,
    `  --muted: ${light.muted};`,
    `  --muted-foreground: ${light.mutedForeground};`,
    `  --accent: ${light.accent};`,
    `  --accent-foreground: ${light.accentForeground};`,
    `  --destructive: ${light.destructive};`,
    `  --destructive-foreground: ${light.destructiveForeground};`,
    `  --border: ${light.border};`,
    `  --border-strong: ${light.borderStrong};`,
    `  --input: ${light.input};`,
    `  --ring: ${light.ring};`,
    `  --radius: ${radii.base};`,
    `  --radius-sm: ${radii.sm};`,
    `  --radius-md: ${radii.md};`,
    `  --radius-lg: ${radii.lg};`,
    `  --radius-xl: ${radii.xl};`,
    `  --radius-card: ${radii.card};`,
    `  --radius-control: ${radii.control};`,
    `  --radius-pill: ${radii.pill};`,
    `  --chart-1: ${light.charts[0]};`,
    `  --chart-2: ${light.charts[1]};`,
    `  --chart-3: ${light.charts[2]};`,
    `  --chart-4: ${light.charts[3]};`,
    `  --chart-5: ${light.charts[4]};`,
    `  --sidebar: ${light.sidebar};`,
    `  --sidebar-foreground: ${light.sidebarForeground};`,
    `  --sidebar-primary: ${light.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${light.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${light.sidebarAccentForeground};`,
    `  --sidebar-border: ${light.sidebarBorder};`,
    `  --sidebar-ring: ${light.sidebarRing};`,
    `  --font-sans: ${typography.sans};`,
    `  --font-display: ${typography.display};`,
    `  --font-serif: ${serifStack};`,
    `  --font-mono: ${typography.mono};`,
    `  --shadow-card: ${light.shadowCard ?? "none"};`,
    `  --shadow-elevated: ${light.shadowElevated ?? "none"};`,
    "}",
    ""
  );
}

function appendDualThemeDarkBlock(
  lines: string[],
  selectorHeader: string,
  tokens: ExtractedBrandTokens
): void {
  const { dark } = tokens;
  lines.push(
    `${selectorHeader} {`,
    "  color-scheme: dark;",
    `  --background: ${dark.background};`,
    `  --foreground: ${dark.foreground};`,
    `  --card: ${dark.card};`,
    `  --card-foreground: ${dark.cardForeground};`,
    `  --popover: ${dark.popover};`,
    `  --popover-foreground: ${dark.popoverForeground};`,
    `  --primary: ${dark.primary};`,
    `  --primary-foreground: ${dark.primaryForeground};`,
    `  --secondary: ${dark.secondary};`,
    `  --secondary-foreground: ${dark.secondaryForeground};`,
    `  --muted: ${dark.muted};`,
    `  --muted-foreground: ${dark.mutedForeground};`,
    `  --accent: ${dark.accent};`,
    `  --accent-foreground: ${dark.accentForeground};`,
    `  --destructive: ${dark.destructive};`,
    `  --destructive-foreground: ${dark.destructiveForeground};`,
    `  --border: ${dark.border};`,
    `  --border-strong: ${dark.borderStrong};`,
    `  --input: ${dark.input};`,
    `  --ring: ${dark.ring};`,
    `  --chart-1: ${dark.charts[0]};`,
    `  --chart-2: ${dark.charts[1]};`,
    `  --chart-3: ${dark.charts[2]};`,
    `  --chart-4: ${dark.charts[3]};`,
    `  --chart-5: ${dark.charts[4]};`,
    `  --sidebar: ${dark.sidebar};`,
    `  --sidebar-foreground: ${dark.sidebarForeground};`,
    `  --sidebar-primary: ${dark.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${dark.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${dark.sidebarAccentForeground};`,
    `  --sidebar-border: ${dark.sidebarBorder};`,
    `  --sidebar-ring: ${dark.sidebarRing};`,
    `  --shadow-card: ${dark.shadowCard ?? "none"};`,
    `  --shadow-elevated: ${dark.shadowElevated ?? "none"};`,
    "}",
    ""
  );
}

/**
 * Generates a deterministic, switchable dual-theme CSS bundle exposing
 * `[data-theme="<left>"]` and `[data-theme="<right>"]` (both Light + Dark polarities)
 * plus a shared Tailwind CSS v4 / shadcn/ui `@theme inline` bridge for multi-brand apps.
 */
export function buildDualThemeComparisonCss(
  leftPack: Pick<SystemPack, "manifest" | "tokensCss">,
  rightPack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const includeCjk = Boolean(options.includeCjk);

  const leftTokens = extractBrandTokens(leftPack, options);
  const rightTokens = extractBrandTokens(rightPack, options);

  const leftSlug = leftPack.manifest.slug;
  const rightSlug =
    rightPack.manifest.slug === leftSlug
      ? `${rightPack.manifest.slug}-alt`
      : rightPack.manifest.slug;

  const combinedFonts = Array.from(
    new Set([
      ...(leftPack.manifest.fontImportUrls ?? []),
      ...(rightPack.manifest.fontImportUrls ?? []),
    ])
  );

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote Multi-Theme Comparison Bundle`,
    ` * Theme A: ${leftPack.manifest.name.en} ([data-theme="${leftSlug}"], ${leftPack.manifest.defaultMode}-first)`,
    ` * Theme B: ${rightPack.manifest.name.en} ([data-theme="${rightSlug}"], ${rightPack.manifest.defaultMode}-first)`,
    ` * Usage: Apply data-theme="${leftSlug}" or data-theme="${rightSlug}" to <html> or any subtree.`,
    ` *        Toggle dark polarity with class="dark" or data-mode="dark".`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(combinedFonts, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    `@custom-variant dark (&:where(.dark, .dark *, [data-mode="dark"], [data-mode="dark"] *));`,
    "",
    `/* Theme A: ${leftPack.manifest.name.en} (${leftSlug}) — Light (Default Fallback) */`
  );

  appendDualThemeLightBlock(lines, `:root,\n[data-theme="${leftSlug}"]`, leftTokens, includeCjk);

  lines.push(`/* Theme A: ${leftPack.manifest.name.en} (${leftSlug}) — Dark */`);
  appendDualThemeDarkBlock(
    lines,
    `:root.dark,\n.dark [data-theme="${leftSlug}"]:not([data-mode="light"]),\n[data-theme="${leftSlug}"].dark,\n[data-theme="${leftSlug}"][data-mode="dark"]`,
    leftTokens
  );

  lines.push(`/* Theme B: ${rightPack.manifest.name.en} (${rightSlug}) — Light */`);
  appendDualThemeLightBlock(lines, `[data-theme="${rightSlug}"]`, rightTokens, includeCjk);

  lines.push(`/* Theme B: ${rightPack.manifest.name.en} (${rightSlug}) — Dark */`);
  appendDualThemeDarkBlock(
    lines,
    `.dark [data-theme="${rightSlug}"]:not([data-mode="light"]),\n[data-theme="${rightSlug}"].dark,\n[data-theme="${rightSlug}"][data-mode="dark"]`,
    rightTokens
  );

  lines.push(
    "/* Shared Tailwind CSS v4 + shadcn/ui Semantic Mapping */",
    "@theme inline {",
    "  --color-background: var(--background);",
    "  --color-foreground: var(--foreground);",
    "  --color-card: var(--card);",
    "  --color-card-foreground: var(--card-foreground);",
    "  --color-popover: var(--popover);",
    "  --color-popover-foreground: var(--popover-foreground);",
    "  --color-primary: var(--primary);",
    "  --color-primary-foreground: var(--primary-foreground);",
    "  --color-secondary: var(--secondary);",
    "  --color-secondary-foreground: var(--secondary-foreground);",
    "  --color-muted: var(--muted);",
    "  --color-muted-foreground: var(--muted-foreground);",
    "  --color-accent: var(--accent);",
    "  --color-accent-foreground: var(--accent-foreground);",
    "  --color-destructive: var(--destructive);",
    "  --color-destructive-foreground: var(--destructive-foreground);",
    "  --color-border: var(--border);",
    "  --color-input: var(--input);",
    "  --color-ring: var(--ring);",
    "  --color-chart-1: var(--chart-1);",
    "  --color-chart-2: var(--chart-2);",
    "  --color-chart-3: var(--chart-3);",
    "  --color-chart-4: var(--chart-4);",
    "  --color-chart-5: var(--chart-5);",
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --color-brand-bg: var(--background);",
    "  --color-brand-surface: var(--card);",
    "  --color-brand-surface-elevated: var(--popover);",
    "  --color-brand-surface-muted: var(--muted);",
    "  --color-brand-ink: var(--foreground);",
    "  --color-brand-ink-muted: var(--muted-foreground);",
    "  --color-brand-primary: var(--primary);",
    "  --color-brand-primary-fg: var(--primary-foreground);",
    "  --color-brand-secondary: var(--secondary);",
    "  --color-brand-secondary-fg: var(--secondary-foreground);",
    "  --color-brand-accent: var(--accent);",
    "  --color-brand-accent-fg: var(--accent-foreground);",
    "  --color-brand-border: var(--border);",
    "  --color-brand-border-strong: var(--border-strong);",
    "  --color-brand-ring: var(--ring);",
    "  --color-brand-danger: var(--destructive);",
    "  --color-brand-danger-fg: var(--destructive-foreground);",
    "  --font-sans: var(--font-sans);",
    "  --font-display: var(--font-display);",
    "  --font-serif: var(--font-serif);",
    "  --font-mono: var(--font-mono);",
    "  --radius-sm: var(--radius-sm);",
    "  --radius-md: var(--radius-md);",
    "  --radius-lg: var(--radius-lg);",
    "  --radius-xl: var(--radius-xl);",
    "  --radius-card: var(--radius-card);",
    "  --radius-control: var(--radius-control);",
    "  --radius-pill: var(--radius-pill);",
    "  --shadow-card: var(--shadow-card);",
    "  --shadow-elevated: var(--shadow-elevated);",
    "}",
    ""
  );

  return lines.join("\n");
}

/* ============================================================================
 * Cross-Platform Native Token Exporters (SwiftUI / Jetpack Compose / WeChat MiniProgram)
 * ============================================================================ */

export interface NativeTokenExportMeta {
  name?: string;
}

interface NativeColorPair {
  light: RgbaColor;
  dark: RgbaColor;
  lightRaw: string;
  darkRaw: string;
}

interface NativeTokenModel {
  displayName: string;
  colors: Record<string, NativeColorPair>;
  radii: Record<"xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "pill", number>;
  spacing: Record<
    | "space0_5"
    | "space1"
    | "space1_5"
    | "space2"
    | "space3"
    | "space4"
    | "space5"
    | "space6"
    | "space8"
    | "space10"
    | "space12"
    | "space16"
    | "gapInline"
    | "gapField"
    | "gapSection"
    | "pagePx"
    | "rowPy"
    | "cardPadding"
    | "controlHeight"
    | "titlebarHeight"
    | "mobileHeaderHeight"
    | "mobileTabbarHeight"
    | "touchTargetMin",
    number
  >;
  zIndex: Record<
    "base" | "sticky" | "header" | "dock" | "modal" | "popover" | "toast" | "tooltip",
    number
  >;
  fontSizes: Record<
    | "size2xs"
    | "sizeXs"
    | "sizeSm"
    | "sizeCaption"
    | "sizeBase"
    | "sizeLg"
    | "sizeXl"
    | "size2xl"
    | "size3xl",
    number
  >;
  leading: Record<"none" | "tight" | "snug" | "normal" | "relaxed", number>;
  tracking: Record<"tighter" | "tight" | "normal" | "wide", number>;
  weight: Record<"regular" | "medium" | "semibold" | "bold", number>;
  icons: Record<"xs" | "sm" | "md" | "lg" | "xl" | "stroke", number>;
  opacityDisabled: number;
  motionMs: Record<
    "durInstant" | "durMicro" | "durControl" | "durSurface" | "durSheet" | "durSpring",
    number
  >;
  lightVars: Map<string, string>;
  darkOnlyVars: Map<string, string>;
}

interface NativeIconSpec {
  key: string;
  swiftCase: string;
  kotlinConst: string;
  sfSymbol: string;
  materialSymbol: string;
}

const TONE_NATIVE_ICON_SPECS: ReadonlyArray<NativeIconSpec> = [
  {
    key: "search",
    swiftCase: "search",
    kotlinConst: "Search",
    sfSymbol: "magnifyingglass",
    materialSymbol: "search",
  },
  {
    key: "bell",
    swiftCase: "bell",
    kotlinConst: "Bell",
    sfSymbol: "bell",
    materialSymbol: "notifications",
  },
  {
    key: "trash",
    swiftCase: "trash",
    kotlinConst: "Trash",
    sfSymbol: "trash",
    materialSymbol: "delete",
  },
  {
    key: "send",
    swiftCase: "send",
    kotlinConst: "Send",
    sfSymbol: "paperplane",
    materialSymbol: "send",
  },
  {
    key: "settings",
    swiftCase: "settings",
    kotlinConst: "Settings",
    sfSymbol: "gearshape",
    materialSymbol: "settings",
  },
  {
    key: "refresh",
    swiftCase: "refresh",
    kotlinConst: "Refresh",
    sfSymbol: "arrow.clockwise",
    materialSymbol: "refresh",
  },
  {
    key: "check",
    swiftCase: "check",
    kotlinConst: "Check",
    sfSymbol: "checkmark",
    materialSymbol: "check",
  },
  {
    key: "copy",
    swiftCase: "copy",
    kotlinConst: "Copy",
    sfSymbol: "doc.on.doc",
    materialSymbol: "content_copy",
  },
  {
    key: "sparkles",
    swiftCase: "sparkles",
    kotlinConst: "Sparkles",
    sfSymbol: "sparkles",
    materialSymbol: "auto_awesome",
  },
  {
    key: "sun-moon",
    swiftCase: "sunMoon",
    kotlinConst: "SunMoon",
    sfSymbol: "circle.lefthalf.filled",
    materialSymbol: "contrast",
  },
  {
    key: "lock",
    swiftCase: "lock",
    kotlinConst: "Lock",
    sfSymbol: "lock",
    materialSymbol: "lock",
  },
  {
    key: "menu",
    swiftCase: "menu",
    kotlinConst: "Menu",
    sfSymbol: "line.3.horizontal",
    materialSymbol: "menu",
  },
  {
    key: "heart",
    swiftCase: "heart",
    kotlinConst: "Heart",
    sfSymbol: "heart",
    materialSymbol: "favorite",
  },
  {
    key: "bookmark",
    swiftCase: "bookmark",
    kotlinConst: "Bookmark",
    sfSymbol: "bookmark",
    materialSymbol: "bookmark",
  },
  {
    key: "folder",
    swiftCase: "folder",
    kotlinConst: "Folder",
    sfSymbol: "folder",
    materialSymbol: "folder",
  },
  {
    key: "terminal",
    swiftCase: "terminal",
    kotlinConst: "Terminal",
    sfSymbol: "terminal",
    materialSymbol: "terminal",
  },
  {
    key: "download",
    swiftCase: "download",
    kotlinConst: "Download",
    sfSymbol: "arrow.down.to.line",
    materialSymbol: "download",
  },
  {
    key: "upload",
    swiftCase: "upload",
    kotlinConst: "Upload",
    sfSymbol: "arrow.up.to.line",
    materialSymbol: "upload",
  },
  {
    key: "eye",
    swiftCase: "eye",
    kotlinConst: "Eye",
    sfSymbol: "eye",
    materialSymbol: "visibility",
  },
  {
    key: "zap",
    swiftCase: "zap",
    kotlinConst: "Zap",
    sfSymbol: "bolt",
    materialSymbol: "bolt",
  },
  {
    key: "shield",
    swiftCase: "shield",
    kotlinConst: "Shield",
    sfSymbol: "checkmark.shield",
    materialSymbol: "verified_user",
  },
  {
    key: "plus",
    swiftCase: "plus",
    kotlinConst: "Plus",
    sfSymbol: "plus",
    materialSymbol: "add",
  },
  {
    key: "arrow-right",
    swiftCase: "arrowRight",
    kotlinConst: "ArrowRight",
    sfSymbol: "arrow.right",
    materialSymbol: "arrow_forward",
  },
  {
    key: "layers",
    swiftCase: "layers",
    kotlinConst: "Layers",
    sfSymbol: "square.3.layers.3d",
    materialSymbol: "layers",
  },
  {
    key: "close",
    swiftCase: "close",
    kotlinConst: "Close",
    sfSymbol: "xmark",
    materialSymbol: "close",
  },
  {
    key: "chevron-down",
    swiftCase: "chevronDown",
    kotlinConst: "ChevronDown",
    sfSymbol: "chevron.down",
    materialSymbol: "expand_more",
  },
  {
    key: "chevron-right",
    swiftCase: "chevronRight",
    kotlinConst: "ChevronRight",
    sfSymbol: "chevron.right",
    materialSymbol: "chevron_right",
  },
  {
    key: "info",
    swiftCase: "info",
    kotlinConst: "Info",
    sfSymbol: "info.circle",
    materialSymbol: "info",
  },
  {
    key: "warning",
    swiftCase: "warning",
    kotlinConst: "Warning",
    sfSymbol: "exclamationmark.triangle",
    materialSymbol: "warning",
  },
  {
    key: "error",
    swiftCase: "error",
    kotlinConst: "Error",
    sfSymbol: "xmark.circle",
    materialSymbol: "error",
  },
  {
    key: "success",
    swiftCase: "success",
    kotlinConst: "Success",
    sfSymbol: "checkmark.circle",
    materialSymbol: "check_circle",
  },
  {
    key: "calendar",
    swiftCase: "calendar",
    kotlinConst: "Calendar",
    sfSymbol: "calendar",
    materialSymbol: "calendar_today",
  },
];

const NATIVE_COLOR_SPECS: ReadonlyArray<{
  key: string;
  cssVars: readonly string[];
  fallbackLight: string;
  fallbackDark: string;
}> = [
  {
    key: "bg",
    cssVars: ["--tone-bg", "--dh-bg", "--background"],
    fallbackLight: "#ffffff",
    fallbackDark: "#09090b",
  },
  {
    key: "surface",
    cssVars: ["--tone-bg-surface", "--tone-bg-card", "--dh-bg-surface", "--card"],
    fallbackLight: "#ffffff",
    fallbackDark: "#111113",
  },
  {
    key: "card",
    cssVars: ["--tone-bg-card", "--dh-bg-card", "--card"],
    fallbackLight: "#ffffff",
    fallbackDark: "#111113",
  },
  {
    key: "sidebar",
    cssVars: ["--tone-bg-sidebar", "--dh-bg-sidebar", "--sidebar"],
    fallbackLight: "#ffffff",
    fallbackDark: "#09090b",
  },
  {
    key: "subtle",
    cssVars: ["--tone-bg-subtle", "--tone-bg-recessed", "--dh-bg-subtle"],
    fallbackLight: "#fafafa",
    fallbackDark: "#141416",
  },
  {
    key: "muted",
    cssVars: ["--tone-bg-muted", "--dh-bg-muted", "--muted"],
    fallbackLight: "#f4f4f5",
    fallbackDark: "#27272a",
  },
  {
    key: "elevated",
    cssVars: ["--tone-bg-elevated", "--tone-bg-popover", "--dh-bg-elevated", "--popover"],
    fallbackLight: "#ffffff",
    fallbackDark: "#18181b",
  },
  {
    key: "popover",
    cssVars: ["--tone-bg-popover", "--dh-bg-popover", "--popover"],
    fallbackLight: "#ffffff",
    fallbackDark: "#18181b",
  },
  {
    key: "bgHover",
    cssVars: ["--tone-bg-hover", "--dh-bg-hover"],
    fallbackLight: "rgba(9, 9, 11, 0.04)",
    fallbackDark: "rgba(255, 255, 255, 0.055)",
  },
  {
    key: "ink",
    cssVars: ["--tone-ink", "--dh-ink", "--foreground"],
    fallbackLight: "#09090b",
    fallbackDark: "#fafafa",
  },
  {
    key: "inkSecondary",
    cssVars: ["--tone-ink-secondary", "--dh-ink-secondary"],
    fallbackLight: "#3f3f46",
    fallbackDark: "#d4d4d8",
  },
  {
    key: "inkMuted",
    cssVars: ["--tone-ink-muted", "--dh-ink-muted", "--muted-foreground"],
    fallbackLight: "#52525b",
    fallbackDark: "#a1a1aa",
  },
  {
    key: "inkFaint",
    cssVars: ["--tone-ink-faint", "--dh-ink-faint"],
    fallbackLight: "#63636b",
    fallbackDark: "#8e8e96",
  },
  {
    key: "inkDisabled",
    cssVars: ["--tone-ink-disabled", "--dh-ink-disabled"],
    fallbackLight: "#a1a1aa",
    fallbackDark: "#52525b",
  },
  {
    key: "bgDisabled",
    cssVars: ["--tone-bg-disabled", "--dh-bg-disabled"],
    fallbackLight: "#f4f4f5",
    fallbackDark: "#18181b",
  },
  {
    key: "primary",
    cssVars: ["--tone-primary", "--dh-primary", "--primary"],
    fallbackLight: "#09090b",
    fallbackDark: "#fafafa",
  },
  {
    key: "onPrimary",
    cssVars: ["--tone-ink-on-primary", "--dh-ink-on-primary", "--primary-foreground"],
    fallbackLight: "#ffffff",
    fallbackDark: "#09090b",
  },
  {
    key: "secondary",
    cssVars: ["--tone-secondary", "--dh-secondary", "--secondary"],
    fallbackLight: "#f4f4f5",
    fallbackDark: "#27272a",
  },
  {
    key: "onSecondary",
    cssVars: ["--tone-ink-on-secondary", "--dh-ink-on-secondary", "--secondary-foreground"],
    fallbackLight: "#09090b",
    fallbackDark: "#fafafa",
  },
  {
    key: "accent",
    cssVars: ["--tone-accent", "--dh-accent", "--accent"],
    fallbackLight: "#0b7fff",
    fallbackDark: "#4099ff",
  },
  {
    key: "accentHover",
    cssVars: ["--tone-accent-hover", "--dh-accent-hover"],
    fallbackLight: "#0066dd",
    fallbackDark: "#60aaff",
  },
  {
    key: "accentInk",
    cssVars: ["--tone-accent-ink", "--dh-accent-ink"],
    fallbackLight: "#0066dd",
    fallbackDark: "#7dc0ff",
  },
  {
    key: "accentSoft",
    cssVars: ["--tone-accent-soft", "--dh-accent-soft"],
    fallbackLight: "#eff6ff",
    fallbackDark: "rgba(64, 153, 255, 0.14)",
  },
  {
    key: "border",
    cssVars: ["--tone-border", "--dh-border", "--border"],
    fallbackLight: "#e4e4e7",
    fallbackDark: "rgba(255, 255, 255, 0.1)",
  },
  {
    key: "borderSubtle",
    cssVars: ["--tone-border-subtle", "--dh-border-subtle"],
    fallbackLight: "#f4f4f5",
    fallbackDark: "rgba(255, 255, 255, 0.065)",
  },
  {
    key: "borderStrong",
    cssVars: ["--tone-border-strong", "--dh-border-strong", "--input"],
    fallbackLight: "#d4d4d8",
    fallbackDark: "rgba(255, 255, 255, 0.18)",
  },
  {
    key: "borderHover",
    cssVars: ["--tone-border-hover", "--dh-border-hover"],
    fallbackLight: "#a1a1aa",
    fallbackDark: "rgba(255, 255, 255, 0.24)",
  },
  {
    key: "ring",
    cssVars: ["--tone-ring", "--dh-ring", "--ring"],
    fallbackLight: "rgba(11, 127, 255, 0.28)",
    fallbackDark: "rgba(64, 153, 255, 0.35)",
  },
  {
    key: "success",
    cssVars: ["--tone-success", "--dh-success"],
    fallbackLight: "#16a34a",
    fallbackDark: "#34d399",
  },
  {
    key: "successSoft",
    cssVars: ["--tone-success-soft", "--dh-success-soft"],
    fallbackLight: "#f2fbf5",
    fallbackDark: "rgba(52, 211, 153, 0.12)",
  },
  {
    key: "warning",
    cssVars: ["--tone-warning", "--dh-warning"],
    fallbackLight: "#d97706",
    fallbackDark: "#fbbf24",
  },
  {
    key: "warningSoft",
    cssVars: ["--tone-warning-soft", "--dh-warning-soft"],
    fallbackLight: "#fefaf0",
    fallbackDark: "rgba(251, 191, 36, 0.12)",
  },
  {
    key: "danger",
    cssVars: ["--tone-danger", "--dh-danger"],
    fallbackLight: "#dc2626",
    fallbackDark: "#f87171",
  },
  {
    key: "dangerSolid",
    cssVars: ["--tone-danger-solid", "--tone-danger", "--dh-danger-solid", "--destructive"],
    fallbackLight: "#dc2626",
    fallbackDark: "#dc2626",
  },
  {
    key: "dangerSoft",
    cssVars: ["--tone-danger-soft", "--dh-danger-soft"],
    fallbackLight: "#fef5f5",
    fallbackDark: "rgba(248, 113, 113, 0.12)",
  },
  {
    key: "onDanger",
    cssVars: ["--tone-ink-on-danger", "--dh-ink-on-danger", "--destructive-foreground"],
    fallbackLight: "#ffffff",
    fallbackDark: "#ffffff",
  },
  {
    key: "info",
    cssVars: ["--tone-info", "--dh-info"],
    fallbackLight: "#2563eb",
    fallbackDark: "#60a5fa",
  },
  {
    key: "infoSoft",
    cssVars: ["--tone-info-soft", "--dh-info-soft"],
    fallbackLight: "#f0f6ff",
    fallbackDark: "rgba(96, 165, 250, 0.12)",
  },
  {
    key: "ai",
    cssVars: ["--tone-ai", "--dh-ai"],
    fallbackLight: "#7c3aed",
    fallbackDark: "#a78bfa",
  },
  {
    key: "aiSoft",
    cssVars: ["--tone-ai-soft", "--dh-ai-soft"],
    fallbackLight: "#f7f4ff",
    fallbackDark: "rgba(167, 139, 250, 0.12)",
  },
  {
    key: "chart1",
    cssVars: ["--tone-chart-1", "--dh-chart-1"],
    fallbackLight: "#09090b",
    fallbackDark: "#fafafa",
  },
  {
    key: "chart2",
    cssVars: ["--tone-chart-2", "--dh-chart-2"],
    fallbackLight: "#52525b",
    fallbackDark: "#a1a1aa",
  },
  {
    key: "chart3",
    cssVars: ["--tone-chart-3", "--dh-chart-3"],
    fallbackLight: "#a1a1aa",
    fallbackDark: "#52525b",
  },
  {
    key: "chart4",
    cssVars: ["--tone-chart-4", "--tone-accent", "--dh-chart-4"],
    fallbackLight: "#0b7fff",
    fallbackDark: "#4099ff",
  },
  {
    key: "chart5",
    cssVars: ["--tone-chart-5", "--tone-success", "--dh-chart-5"],
    fallbackLight: "#15803d",
    fallbackDark: "#4ade80",
  },
  {
    key: "chart6",
    cssVars: ["--tone-chart-6", "--tone-warning", "--dh-chart-6"],
    fallbackLight: "#d97706",
    fallbackDark: "#fbbf24",
  },
  {
    key: "chart7",
    cssVars: ["--tone-chart-7", "--tone-ai", "--dh-chart-7"],
    fallbackLight: "#7c3aed",
    fallbackDark: "#a78bfa",
  },
  {
    key: "chart8",
    cssVars: ["--tone-chart-8", "--dh-chart-8"],
    fallbackLight: "#0e7490",
    fallbackDark: "#22d3ee",
  },
  {
    key: "glassBg",
    cssVars: ["--tone-glass-bg", "--dh-glass-bg"],
    fallbackLight: "rgba(255, 255, 255, 0.66)",
    fallbackDark: "rgba(24, 24, 27, 0.56)",
  },
  {
    key: "glassBgClear",
    cssVars: ["--tone-glass-bg-clear", "--dh-glass-bg-clear"],
    fallbackLight: "rgba(255, 255, 255, 0.34)",
    fallbackDark: "rgba(255, 255, 255, 0.07)",
  },
  {
    key: "glassBgElevated",
    cssVars: ["--tone-glass-bg-elevated", "--dh-glass-bg-elevated"],
    fallbackLight: "rgba(255, 255, 255, 0.84)",
    fallbackDark: "rgba(24, 24, 27, 0.76)",
  },
  {
    key: "glassBorder",
    cssVars: ["--tone-glass-border", "--dh-glass-border"],
    fallbackLight: "rgba(9, 9, 11, 0.08)",
    fallbackDark: "rgba(255, 255, 255, 0.14)",
  },
  {
    key: "glassSpecular",
    cssVars: ["--tone-glass-specular", "--dh-glass-specular"],
    fallbackLight: "rgba(255, 255, 255, 0.96)",
    fallbackDark: "rgba(255, 255, 255, 0.52)",
  },
];

function parsePxOrCalc(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map)
    .replace(
      /var\(\s*(?:--tone-ui-font-size|--dh-ui-font-size)\s*\)/g,
      map.get("--tone-ui-font-size") ?? map.get("--dh-ui-font-size") ?? "14px"
    )
    .trim();

  const calcMatch = resolved.match(/^calc\(\s*(-?[\d.]+)px\s*([+-])\s*(-?[\d.]+)px\s*\)$/i);
  if (calcMatch) {
    const a = parseFloat(calcMatch[1]);
    const b = parseFloat(calcMatch[3]);
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      return Math.round((calcMatch[2] === "+" ? a + b : a - b) * 100) / 100;
    }
  }
  const direct = resolved.match(/^(-?[\d.]+)(px|rem|em)$/i);
  if (direct) {
    const n = parseFloat(direct[1]);
    if (!Number.isNaN(n)) {
      return direct[2].toLowerCase() === "px" ? n : Math.round(n * 16 * 100) / 100;
    }
  }
  if (resolved === "0") return 0;
  return fallback;
}

function parseDurationMs(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const m = resolved.match(/^([\d.]+)(ms|s)$/i);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  if (Number.isNaN(n)) return fallback;
  return m[2].toLowerCase() === "s" ? Math.round(n * 1000) : Math.round(n);
}

function parseNumericVar(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const m = resolved.match(/^(-?[\d.]+)$/);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  return Number.isNaN(n) ? fallback : n;
}

function parseEmVar(raw: string | undefined, map: Map<string, string>, fallback: number): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  if (resolved === "0") return 0;
  const m = resolved.match(/^(-?[\d.]+)(?:em|rem)?$/i);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  return Number.isNaN(n) ? fallback : n;
}

function pickNativeColor(
  cssVars: readonly string[],
  map: Map<string, string>,
  fallback: string
): { parsed: RgbaColor; raw: string } {
  for (const varName of cssVars) {
    const val = map.get(varName);
    if (!val) continue;
    const resolved = resolveCssVarValue(val, map);
    const parsed = parseColor(resolved);
    if (parsed) {
      return { parsed, raw: normalizeColorOutput(resolved) };
    }
  }
  const fallbackParsed = parseColor(fallback) ?? { r: 0, g: 0, b: 0, a: 1 };
  return { parsed: fallbackParsed, raw: normalizeColorOutput(fallback) };
}

function pickNativeVar(map: Map<string, string>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const val = map.get(key);
    if (val !== undefined) return val;
  }
  return undefined;
}

function extractNativeTokenModel(css: string, meta?: NativeTokenExportMeta): NativeTokenModel {
  const { light: lightMap, dark: darkOnlyMap } = extractCssVariablesByMode(css);
  const darkMap = new Map<string, string>(lightMap);
  for (const [k, v] of darkOnlyMap.entries()) {
    darkMap.set(k, v);
  }

  const colors: Record<string, NativeColorPair> = {};
  for (const spec of NATIVE_COLOR_SPECS) {
    const lightHit = pickNativeColor(spec.cssVars, lightMap, spec.fallbackLight);
    const darkHit = pickNativeColor(spec.cssVars, darkMap, spec.fallbackDark);
    colors[spec.key] = {
      light: lightHit.parsed,
      dark: darkHit.parsed,
      lightRaw: lightHit.raw,
      darkRaw: darkHit.raw,
    };
  }

  const pickPx = (suffix: string, fallback: number, ...extraKeys: string[]) =>
    parsePxOrCalc(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`, ...extraKeys),
      lightMap,
      fallback
    );
  const pickMs = (suffix: string, fallback: number) =>
    parseDurationMs(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`),
      lightMap,
      fallback
    );
  const pickNum = (suffix: string, fallback: number) =>
    parseNumericVar(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`),
      lightMap,
      fallback
    );
  const pickEm = (suffix: string, fallback: number) =>
    parseEmVar(pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`), lightMap, fallback);

  const radii = {
    xs: pickPx("radius-xs", 4),
    sm: pickPx("radius-sm", 6),
    md: pickPx("radius-md", 8),
    lg: pickPx("radius-lg", 10),
    xl: pickPx("radius-xl", 12),
    xxl: pickPx("radius-2xl", 16),
    pill: pickPx("radius-pill", 9999),
  };

  const spacing = {
    space0_5: pickPx("space-0-5", 2, "--tone-space-0_5"),
    space1: pickPx("space-1", 4),
    space1_5: pickPx("space-1-5", 6, "--tone-space-1_5"),
    space2: pickPx("space-2", 8),
    space3: pickPx("space-3", 12),
    space4: pickPx("space-4", 16),
    space5: pickPx("space-5", 20),
    space6: pickPx("space-6", 24),
    space8: pickPx("space-8", 32),
    space10: pickPx("space-10", 40),
    space12: pickPx("space-12", 48),
    space16: pickPx("space-16", 64),
    gapInline: pickPx("gap-inline", 6),
    gapField: pickPx("gap-field", 12),
    gapSection: pickPx("gap-section", 24),
    pagePx: pickPx("page-px", 20),
    rowPy: pickPx("row-py", 10),
    cardPadding: pickPx("card-p", 20),
    controlHeight: pickPx("control-h", 36),
    titlebarHeight: pickPx("titlebar-h", 38),
    mobileHeaderHeight: pickPx("mobile-header-h", 52),
    mobileTabbarHeight: pickPx("mobile-tabbar-h", 56),
    touchTargetMin: 44,
  };

  const zIndex = {
    base: pickNum("z-base", 0),
    sticky: pickNum("z-sticky", 20),
    header: pickNum("z-header", 30),
    dock: pickNum("z-dock", 40),
    modal: pickNum("z-modal", 50),
    popover: pickNum("z-popover", 60),
    toast: pickNum("z-toast", 70),
    tooltip: pickNum("z-tooltip", 80),
  };

  const fontSizes = {
    size2xs: pickPx("text-2xs", 9),
    sizeXs: pickPx("text-xs", 11),
    sizeSm: pickPx("text-sm", 12),
    sizeCaption: pickPx("text-caption", 13),
    sizeBase: pickPx("text-base", 14, "--tone-ui-font-size", "--dh-ui-font-size"),
    sizeLg: pickPx("text-lg", 16),
    sizeXl: pickPx("text-xl", 18),
    size2xl: pickPx("text-2xl", 24),
    size3xl: pickPx("text-3xl", 30),
  };

  const leading = {
    none: pickNum("leading-none", 1),
    tight: pickNum("leading-tight", 1.2),
    snug: pickNum("leading-snug", 1.35),
    normal: pickNum("leading-normal", 1.5),
    relaxed: pickNum("leading-relaxed", 1.65),
  };

  const tracking = {
    tighter: pickEm("tracking-tighter", -0.03),
    tight: pickEm("tracking-tight", -0.02),
    normal: pickEm("tracking-normal", 0),
    wide: pickEm("tracking-wide", 0.02),
  };

  const weight = {
    regular: pickNum("weight-regular", 400),
    medium: pickNum("weight-medium", 500),
    semibold: pickNum("weight-semibold", 600),
    bold: pickNum("weight-bold", 700),
  };

  const icons = {
    xs: pickPx("icon-xs", 12),
    sm: pickPx("icon-sm", 14),
    md: pickPx("icon-md", 16),
    lg: pickPx("icon-lg", 20),
    xl: pickPx("icon-xl", 24),
    stroke: pickNum("icon-stroke", 1.5),
  };

  const opacityDisabled = pickNum("opacity-disabled", 0.45);

  const motionMs = {
    durInstant: pickMs("dur-instant", 75),
    durMicro: pickMs("dur-micro", 110),
    durControl: pickMs("dur-control", 160),
    durSurface: pickMs("dur-surface", 220),
    durSheet: pickMs("dur-sheet", 300),
    durSpring: pickMs("dur-spring", 360),
  };

  return {
    displayName: meta?.name?.trim() || "Tone UI",
    colors,
    radii,
    spacing,
    zIndex,
    fontSizes,
    leading,
    tracking,
    weight,
    icons,
    opacityDisabled,
    motionMs,
    lightVars: lightMap,
    darkOnlyVars: darkOnlyMap,
  };
}

function formatSwiftChannel(v: number): string {
  return (v / 255).toFixed(4);
}

function formatSwiftAlpha(a: number): string {
  return Number(Math.max(0, Math.min(1, a)).toFixed(3)).toString();
}

function formatSwiftColorLiteral(c: RgbaColor): string {
  return `Color(.sRGB, red: ${formatSwiftChannel(c.r)}, green: ${formatSwiftChannel(c.g)}, blue: ${formatSwiftChannel(c.b)}, opacity: ${formatSwiftAlpha(c.a)})`;
}

function formatSwiftRgbaTuple(c: RgbaColor): string {
  return `(${formatSwiftChannel(c.r)}, ${formatSwiftChannel(c.g)}, ${formatSwiftChannel(c.b)}, ${formatSwiftAlpha(c.a)})`;
}

function formatComposeColorHex(c: RgbaColor): string {
  const alphaByte = toHexByte(Math.max(0, Math.min(1, c.a)) * 255).toUpperCase();
  const rByte = toHexByte(c.r).toUpperCase();
  const gByte = toHexByte(c.g).toUpperCase();
  const bByte = toHexByte(c.b).toUpperCase();
  return `0x${alphaByte}${rByte}${gByte}${bByte}`;
}

function formatComposeSp(n: number): string {
  return `${Number(n.toFixed(1))}.sp`;
}

/**
 * Exports a SwiftUI `ToneTokens.swift` file containing Light/Dark adaptive `Color` tokens,
 * `CGFloat` radii/spacing/typography scales, and motion durations from a system's `tokens.css`.
 */
export function exportSwiftUI(css: string, meta?: NativeTokenExportMeta): string {
  const model = extractNativeTokenModel(css, meta);

  const adaptiveColorLines = NATIVE_COLOR_SPECS.map(({ key }) => {
    const pair = model.colors[key];
    return `        /// Light: ${pair.lightRaw} · Dark: ${pair.darkRaw}\n        public static let ${key}: Color = adaptive(light: ${formatSwiftRgbaTuple(pair.light)}, dark: ${formatSwiftRgbaTuple(pair.dark)})`;
  });

  const lightColorLines = NATIVE_COLOR_SPECS.map(({ key }) => {
    const pair = model.colors[key];
    return `        public static let ${key}: Color = ${formatSwiftColorLiteral(pair.light)} // ${pair.lightRaw}`;
  });

  const darkColorLines = NATIVE_COLOR_SPECS.map(({ key }) => {
    const pair = model.colors[key];
    return `        public static let ${key}: Color = ${formatSwiftColorLiteral(pair.dark)} // ${pair.darkRaw}`;
  });

  const sfSymbolLines = TONE_NATIVE_ICON_SPECS.map(
    ({ swiftCase, sfSymbol }) => `    case ${swiftCase} = "${sfSymbol}"`
  );

  return `// ============================================================================
// ${model.displayName} — SwiftUI Native Design Tokens (ToneTokens.swift)
// Generated by ToneNote · Light & Dark Adaptive sRGB Colors + CGFloat Scales
// ============================================================================

import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

public enum ToneTokens {
    private typealias RGBA = (r: Double, g: Double, b: Double, a: Double)

    private static func adaptive(light: RGBA, dark: RGBA) -> Color {
        #if canImport(UIKit)
        return Color(UIColor { traits in
            let c = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: c.r, green: c.g, blue: c.b, alpha: c.a)
        })
        #elseif canImport(AppKit)
        return Color(NSColor(name: nil) { appearance in
            let isDark = appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
            let c = isDark ? dark : light
            return NSColor(srgbRed: c.r, green: c.g, blue: c.b, alpha: c.a)
        })
        #else
        return Color(.sRGB, red: light.r, green: light.g, blue: light.b, opacity: light.a)
        #endif
    }

    public enum Colors {
${adaptiveColorLines.join("\n")}
    }

    public enum Light {
${lightColorLines.join("\n")}
    }

    public enum Dark {
${darkColorLines.join("\n")}
    }

    public enum Opacity {
        public static let disabled: Double = ${model.opacityDisabled}
    }

    public enum Radius {
        public static let xs: CGFloat = ${model.radii.xs}
        public static let sm: CGFloat = ${model.radii.sm}
        public static let md: CGFloat = ${model.radii.md}
        public static let lg: CGFloat = ${model.radii.lg}
        public static let xl: CGFloat = ${model.radii.xl}
        public static let xxl: CGFloat = ${model.radii.xxl}
        public static let pill: CGFloat = ${model.radii.pill}
    }

    public enum Spacing {
        public static let space0_5: CGFloat = ${model.spacing.space0_5}
        public static let space1: CGFloat = ${model.spacing.space1}
        public static let space1_5: CGFloat = ${model.spacing.space1_5}
        public static let space2: CGFloat = ${model.spacing.space2}
        public static let space3: CGFloat = ${model.spacing.space3}
        public static let space4: CGFloat = ${model.spacing.space4}
        public static let space5: CGFloat = ${model.spacing.space5}
        public static let space6: CGFloat = ${model.spacing.space6}
        public static let space8: CGFloat = ${model.spacing.space8}
        public static let space10: CGFloat = ${model.spacing.space10}
        public static let space12: CGFloat = ${model.spacing.space12}
        public static let space16: CGFloat = ${model.spacing.space16}
        public static let gapInline: CGFloat = ${model.spacing.gapInline}
        public static let gapField: CGFloat = ${model.spacing.gapField}
        public static let gapSection: CGFloat = ${model.spacing.gapSection}
        public static let pagePx: CGFloat = ${model.spacing.pagePx}
        public static let rowPy: CGFloat = ${model.spacing.rowPy}
        public static let cardPadding: CGFloat = ${model.spacing.cardPadding}
        public static let controlHeight: CGFloat = ${model.spacing.controlHeight}
        public static let titlebarHeight: CGFloat = ${model.spacing.titlebarHeight}
        public static let mobileHeaderHeight: CGFloat = ${model.spacing.mobileHeaderHeight}
        public static let mobileTabbarHeight: CGFloat = ${model.spacing.mobileTabbarHeight}
        public static let touchTargetMin: CGFloat = ${model.spacing.touchTargetMin}
    }

    public enum ZIndex {
        public static let base: Double = ${model.zIndex.base}
        public static let sticky: Double = ${model.zIndex.sticky}
        public static let header: Double = ${model.zIndex.header}
        public static let dock: Double = ${model.zIndex.dock}
        public static let modal: Double = ${model.zIndex.modal}
        public static let popover: Double = ${model.zIndex.popover}
        public static let toast: Double = ${model.zIndex.toast}
        public static let tooltip: Double = ${model.zIndex.tooltip}
    }

    public enum Icon {
        public static let xs: CGFloat = ${model.icons.xs}
        public static let sm: CGFloat = ${model.icons.sm}
        public static let md: CGFloat = ${model.icons.md}
        public static let lg: CGFloat = ${model.icons.lg}
        public static let xl: CGFloat = ${model.icons.xl}
        public static let strokeWidth: CGFloat = ${model.icons.stroke}
        public static let symbolWeight: Font.Weight = .regular
    }

    public enum Typography {
        public static let size2xs: CGFloat = ${model.fontSizes.size2xs}
        public static let sizeXs: CGFloat = ${model.fontSizes.sizeXs}
        public static let sizeSm: CGFloat = ${model.fontSizes.sizeSm}
        public static let sizeCaption: CGFloat = ${model.fontSizes.sizeCaption}
        public static let sizeBase: CGFloat = ${model.fontSizes.sizeBase}
        public static let sizeLg: CGFloat = ${model.fontSizes.sizeLg}
        public static let sizeXl: CGFloat = ${model.fontSizes.sizeXl}
        public static let size2xl: CGFloat = ${model.fontSizes.size2xl}
        public static let size3xl: CGFloat = ${model.fontSizes.size3xl}

        public static let leadingNone: CGFloat = ${model.leading.none}
        public static let leadingTight: CGFloat = ${model.leading.tight}
        public static let leadingSnug: CGFloat = ${model.leading.snug}
        public static let leadingNormal: CGFloat = ${model.leading.normal}
        public static let leadingRelaxed: CGFloat = ${model.leading.relaxed}

        /// Relative tracking (em multipliers); multiply by font size via \`tracking(_:fontSize:)\`.
        public static let trackingTighter: CGFloat = ${model.tracking.tighter}
        public static let trackingTight: CGFloat = ${model.tracking.tight}
        public static let trackingNormal: CGFloat = ${model.tracking.normal}
        public static let trackingWide: CGFloat = ${model.tracking.wide}

        public static let weightRegular: Font.Weight = .regular
        public static let weightMedium: Font.Weight = .medium
        public static let weightSemibold: Font.Weight = .semibold
        public static let weightBold: Font.Weight = .bold

        public static func tracking(_ em: CGFloat, fontSize: CGFloat = sizeBase) -> CGFloat {
            em * fontSize
        }

        public static func sans(_ size: CGFloat = sizeBase, weight: Font.Weight = .regular) -> Font {
            .system(size: size, weight: weight, design: .default)
        }

        public static func mono(_ size: CGFloat = sizeSm, weight: Font.Weight = .regular) -> Font {
            .system(size: size, weight: weight, design: .monospaced)
        }

        /// Dynamic Type semantic text styles (automatically scale with Accessibility text sizes).
        public static let caption2: Font = .system(.caption2, design: .default)
        public static let caption: Font = .system(.caption, design: .default)
        public static let footnote: Font = .system(.footnote, design: .default)
        public static let subheadline: Font = .system(.subheadline, design: .default)
        public static let body: Font = .system(.body, design: .default)
        public static let headline: Font = .system(.headline, design: .default)
        public static let title3: Font = .system(.title3, design: .default)
        public static let title2: Font = .system(.title2, design: .default)
        public static let title: Font = .system(.title, design: .default)

        /// Dynamic Type scaled system font helper.
        public static func scaledFont(
            _ textStyle: Font.TextStyle = .body,
            weight: Font.Weight = .regular,
            design: Font.Design = .default
        ) -> Font {
            .system(textStyle, design: design).weight(weight)
        }

        /// Dynamic Type custom font helper scaled relative to a SwiftUI \`Font.TextStyle\`.
        public static func customScaled(
            _ name: String,
            size: CGFloat = sizeBase,
            relativeTo textStyle: Font.TextStyle = .body
        ) -> Font {
            .custom(name, size: size, relativeTo: textStyle)
        }
    }

    public enum Motion {
        public static let durInstant: Double = ${(model.motionMs.durInstant / 1000).toFixed(3)}
        public static let durMicro: Double = ${(model.motionMs.durMicro / 1000).toFixed(3)}
        public static let durControl: Double = ${(model.motionMs.durControl / 1000).toFixed(3)}
        public static let durSurface: Double = ${(model.motionMs.durSurface / 1000).toFixed(3)}
        public static let durSheet: Double = ${(model.motionMs.durSheet / 1000).toFixed(3)}
        public static let durSpring: Double = ${(model.motionMs.durSpring / 1000).toFixed(3)}

        public static let springDefault: Animation = .spring(response: 0.34, dampingFraction: 0.88)
        public static let springSnappy: Animation = .spring(response: 0.26, dampingFraction: 0.78)
    }

    /// Apple Liquid Glass optical tokens for floating navigation & controls only (never content cards).
    public enum Glass {
        public static let blurRegular: CGFloat = ${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur", "--dh-glass-blur"), model.lightVars, 18)}
        public static let blurClear: CGFloat = ${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur-clear", "--dh-glass-blur-clear"), model.lightVars, 10)}
        public static let regularFill: Color = Colors.glassBg
        public static let clearFill: Color = Colors.glassBgClear
        public static let elevatedFill: Color = Colors.glassBgElevated
        public static let rimBorder: Color = Colors.glassBorder
        public static let specularHighlight: Color = Colors.glassSpecular
    }
}

/// Semantic SF Symbols mapping aligned with Tone UI \`TONE_NATIVE_ICON_MAP\`.
public enum ToneSFSymbol: String, CaseIterable, Sendable {
${sfSymbolLines.join("\n")}

    public var systemName: String { rawValue }
    public var image: Image { Image(systemName: rawValue) }
}

/// Tactile haptic feedback helper aligned with Tone UI \`triggerToneHaptic\`.
public enum ToneHaptics {
    public enum Kind: Sendable {
        case selection
        case impactLight
        case impactMedium
        case success
        case warning
        case error
    }

    @MainActor
    public static func trigger(_ kind: Kind = .selection) {
        #if canImport(UIKit) && !os(watchOS) && !os(tvOS)
        switch kind {
        case .selection:
            let generator = UISelectionFeedbackGenerator()
            generator.prepare()
            generator.selectionChanged()
        case .impactLight:
            let generator = UIImpactFeedbackGenerator(style: .light)
            generator.prepare()
            generator.impactOccurred()
        case .impactMedium:
            let generator = UIImpactFeedbackGenerator(style: .medium)
            generator.prepare()
            generator.impactOccurred()
        case .success:
            let generator = UINotificationFeedbackGenerator()
            generator.prepare()
            generator.notificationOccurred(.success)
        case .warning:
            let generator = UINotificationFeedbackGenerator()
            generator.prepare()
            generator.notificationOccurred(.warning)
        case .error:
            let generator = UINotificationFeedbackGenerator()
            generator.prepare()
            generator.notificationOccurred(.error)
        }
        #endif
    }
}

public enum ToneGlassStyle {
    case regular
    case clear
    case elevated
}

public struct ToneGlassSurfaceModifier<S: InsettableShape>: ViewModifier {
    @Environment(\\.accessibilityReduceTransparency) private var reduceTransparency

    public let style: ToneGlassStyle
    public let shape: S
    public let interactive: Bool

    public init(style: ToneGlassStyle = .regular, shape: S, interactive: Bool = true) {
        self.style = style
        self.shape = shape
        self.interactive = interactive
    }

    @ViewBuilder
    public func body(content: Content) -> some View {
        if reduceTransparency {
            content
                .background(ToneTokens.Colors.popover, in: shape)
                .overlay(
                    shape.strokeBorder(ToneTokens.Colors.borderStrong, lineWidth: 1)
                )
        } else {
            #if compiler(>=6.2)
            if #available(iOS 26.0, macOS 26.0, *) {
                switch style {
                case .clear:
                    content.glassEffect(interactive ? .clear.interactive() : .clear, in: shape)
                case .elevated:
                    content.glassEffect(
                        interactive
                            ? .regular.tint(ToneTokens.Glass.elevatedFill).interactive()
                            : .regular.tint(ToneTokens.Glass.elevatedFill),
                        in: shape
                    )
                case .regular:
                    content.glassEffect(interactive ? .regular.interactive() : .regular, in: shape)
                }
            } else {
                legacyGlass(content)
            }
            #else
            legacyGlass(content)
            #endif
        }
    }

    @ViewBuilder
    private func legacyGlass(_ content: Content) -> some View {
        let tint: Color = switch style {
        case .clear: ToneTokens.Glass.clearFill
        case .elevated: ToneTokens.Glass.elevatedFill
        case .regular: ToneTokens.Glass.regularFill
        }
        let material: Material = style == .elevated ? .regularMaterial : .ultraThinMaterial
        content
            .background(material, in: shape)
            .background(tint, in: shape)
            .overlay(
                shape.strokeBorder(
                    LinearGradient(
                        colors: [
                            ToneTokens.Glass.specularHighlight,
                            ToneTokens.Glass.rimBorder,
                            ToneTokens.Glass.specularHighlight.opacity(0.35),
                        ],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    ),
                    lineWidth: 1
                )
            )
    }
}

public extension View {
    /// Applies Tone UI Liquid Glass on floating chrome.
    /// Respects \`accessibilityReduceTransparency\` (falling back to opaque popover + strong border)
    /// and uses native hardware \`.glassEffect()\` on iOS 26 / macOS 26+ with automatic fallback on earlier OS versions.
    func toneGlassSurface<S: InsettableShape>(
        style: ToneGlassStyle = .regular,
        in shape: S = RoundedRectangle(cornerRadius: ToneTokens.Radius.xxl, style: .continuous),
        interactive: Bool = true
    ) -> some View {
        self.modifier(
            ToneGlassSurfaceModifier(style: style, shape: shape, interactive: interactive)
        )
    }
}
`;
}

/**
 * Exports a Jetpack Compose Material 3 `ToneTheme.kt` file containing `lightColorScheme`,
 * `darkColorScheme`, `object ToneTokens` (colors, dp radii/spacing, sp typography), and `ToneTheme`.
 */
export function exportCompose(css: string, meta?: NativeTokenExportMeta): string {
  const model = extractNativeTokenModel(css, meta);

  const lightLines = NATIVE_COLOR_SPECS.map(({ key }) => {
    const pair = model.colors[key];
    return `        val ${key} = Color(${formatComposeColorHex(pair.light)}) // ${pair.lightRaw}`;
  });

  const darkLines = NATIVE_COLOR_SPECS.map(({ key }) => {
    const pair = model.colors[key];
    return `        val ${key} = Color(${formatComposeColorHex(pair.dark)}) // ${pair.darkRaw}`;
  });

  const extendedColorFields = NATIVE_COLOR_SPECS.map(({ key }) => `    val ${key}: Color,`);
  const lightExtendedArgs = NATIVE_COLOR_SPECS.map(
    ({ key }) => `    ${key} = ToneTokens.LightColors.${key},`
  );
  const darkExtendedArgs = NATIVE_COLOR_SPECS.map(
    ({ key }) => `    ${key} = ToneTokens.DarkColors.${key},`
  );

  const materialIconConsts = TONE_NATIVE_ICON_SPECS.map(
    ({ kotlinConst, materialSymbol }) => `    const val ${kotlinConst} = "${materialSymbol}"`
  );
  const materialIconMapEntries = TONE_NATIVE_ICON_SPECS.map(
    ({ key, kotlinConst }) => `        "${key}" to ${kotlinConst},`
  );

  return `// ============================================================================
// ${model.displayName} — Jetpack Compose Native Design Tokens (ToneTheme.kt)
// Generated by ToneNote · Material 3 Light/Dark ColorSchemes + ToneTokens
// ============================================================================

package com.tone.ui.tokens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.hapticfeedback.HapticFeedback
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

object ToneTokens {
    object LightColors {
${lightLines.join("\n")}
    }

    object DarkColors {
${darkLines.join("\n")}
    }

    object Opacity {
        const val disabled = ${model.opacityDisabled}f
    }

    object Radius {
        val xs = ${model.radii.xs}.dp
        val sm = ${model.radii.sm}.dp
        val md = ${model.radii.md}.dp
        val lg = ${model.radii.lg}.dp
        val xl = ${model.radii.xl}.dp
        val xxl = ${model.radii.xxl}.dp
        val pill = ${model.radii.pill}.dp
    }

    object Spacing {
        val space0_5 = ${model.spacing.space0_5}.dp
        val space1 = ${model.spacing.space1}.dp
        val space1_5 = ${model.spacing.space1_5}.dp
        val space2 = ${model.spacing.space2}.dp
        val space3 = ${model.spacing.space3}.dp
        val space4 = ${model.spacing.space4}.dp
        val space5 = ${model.spacing.space5}.dp
        val space6 = ${model.spacing.space6}.dp
        val space8 = ${model.spacing.space8}.dp
        val space10 = ${model.spacing.space10}.dp
        val space12 = ${model.spacing.space12}.dp
        val space16 = ${model.spacing.space16}.dp
        val gapInline = ${model.spacing.gapInline}.dp
        val gapField = ${model.spacing.gapField}.dp
        val gapSection = ${model.spacing.gapSection}.dp
        val pagePx = ${model.spacing.pagePx}.dp
        val rowPy = ${model.spacing.rowPy}.dp
        val cardPadding = ${model.spacing.cardPadding}.dp
        val controlHeight = ${model.spacing.controlHeight}.dp
        val titlebarHeight = ${model.spacing.titlebarHeight}.dp
        val mobileHeaderHeight = ${model.spacing.mobileHeaderHeight}.dp
        val mobileTabbarHeight = ${model.spacing.mobileTabbarHeight}.dp
        val touchTargetMin = ${model.spacing.touchTargetMin}.dp
    }

    object ZIndex {
        const val base = ${model.zIndex.base}f
        const val sticky = ${model.zIndex.sticky}f
        const val header = ${model.zIndex.header}f
        const val dock = ${model.zIndex.dock}f
        const val modal = ${model.zIndex.modal}f
        const val popover = ${model.zIndex.popover}f
        const val toast = ${model.zIndex.toast}f
        const val tooltip = ${model.zIndex.tooltip}f
    }

    object Icon {
        val xs = ${model.icons.xs}.dp
        val sm = ${model.icons.sm}.dp
        val md = ${model.icons.md}.dp
        val lg = ${model.icons.lg}.dp
        val xl = ${model.icons.xl}.dp
        val strokeWidth = ${model.icons.stroke}.dp
    }

    object Typography {
        val size2xs = ${model.fontSizes.size2xs}.sp
        val sizeXs = ${model.fontSizes.sizeXs}.sp
        val sizeSm = ${model.fontSizes.sizeSm}.sp
        val sizeCaption = ${model.fontSizes.sizeCaption}.sp
        val sizeBase = ${model.fontSizes.sizeBase}.sp
        val sizeLg = ${model.fontSizes.sizeLg}.sp
        val sizeXl = ${model.fontSizes.sizeXl}.sp
        val size2xl = ${model.fontSizes.size2xl}.sp
        val size3xl = ${model.fontSizes.size3xl}.sp
        const val leadingNone = ${model.leading.none}f
        const val leadingTight = ${model.leading.tight}f
        const val leadingSnug = ${model.leading.snug}f
        const val leadingNormal = ${model.leading.normal}f
        const val leadingRelaxed = ${model.leading.relaxed}f
        val trackingTighter = (${model.tracking.tighter}).em
        val trackingTight = (${model.tracking.tight}).em
        val trackingNormal = (${model.tracking.normal}).em
        val trackingWide = (${model.tracking.wide}).em
        val weightRegular = FontWeight.Normal
        val weightMedium = FontWeight.Medium
        val weightSemiBold = FontWeight.SemiBold
        val weightBold = FontWeight.Bold
    }

    object Motion {
        const val durInstantMs = ${model.motionMs.durInstant}
        const val durMicroMs = ${model.motionMs.durMicro}
        const val durControlMs = ${model.motionMs.durControl}
        const val durSurfaceMs = ${model.motionMs.durSurface}
        const val durSheetMs = ${model.motionMs.durSheet}
        const val durSpringMs = ${model.motionMs.durSpring}
    }

    object Glass {
        val blurRegular = ${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur", "--dh-glass-blur"), model.lightVars, 18)}.dp
        val blurClear = ${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur-clear", "--dh-glass-blur-clear"), model.lightVars, 10)}.dp
        val lightRegular = LightColors.glassBg
        val lightClear = LightColors.glassBgClear
        val lightElevated = LightColors.glassBgElevated
        val lightBorder = LightColors.glassBorder
        val lightSpecular = LightColors.glassSpecular
        val darkRegular = DarkColors.glassBg
        val darkClear = DarkColors.glassBgClear
        val darkElevated = DarkColors.glassBgElevated
        val darkBorder = DarkColors.glassBorder
        val darkSpecular = DarkColors.glassSpecular
    }
}

/** Semantic Material Symbols names aligned with Tone UI \`TONE_NATIVE_ICON_MAP\`. */
object ToneMaterialIcon {
${materialIconConsts.join("\n")}

    val all: Map<String, String> = mapOf(
${materialIconMapEntries.join("\n")}
    )
}

enum class ToneHapticKind {
    Selection,
    ImpactLight,
    ImpactMedium,
    Success,
    Warning,
    Error,
}

/** Tactile haptic feedback helper aligned with Tone UI \`triggerToneHaptic\`. */
object ToneHaptics {
    fun trigger(haptic: HapticFeedback, kind: ToneHapticKind = ToneHapticKind.Selection) {
        val type = when (kind) {
            ToneHapticKind.Selection,
            ToneHapticKind.ImpactLight,
            ToneHapticKind.Success -> HapticFeedbackType.TextHandleMove
            ToneHapticKind.ImpactMedium,
            ToneHapticKind.Warning,
            ToneHapticKind.Error -> HapticFeedbackType.LongPress
        }
        haptic.performHapticFeedback(type)
    }
}

enum class ToneGlassStyle {
    Regular,
    Clear,
    Elevated,
}

fun toneGlassBorderBrush(darkTheme: Boolean): Brush {
    val highlight = if (darkTheme) ToneTokens.Glass.darkSpecular else ToneTokens.Glass.lightSpecular
    val edge = if (darkTheme) ToneTokens.Glass.darkBorder else ToneTokens.Glass.lightBorder
    return Brush.linearGradient(
        colors = listOf(highlight, edge, highlight.copy(alpha = 0.32f)),
    )
}

fun Modifier.toneGlassSurface(
    style: ToneGlassStyle = ToneGlassStyle.Regular,
    shape: Shape = RoundedCornerShape(ToneTokens.Radius.xxl),
    darkTheme: Boolean = false,
): Modifier {
    val fill = when (style) {
        ToneGlassStyle.Clear ->
            if (darkTheme) ToneTokens.Glass.darkClear else ToneTokens.Glass.lightClear
        ToneGlassStyle.Elevated ->
            if (darkTheme) ToneTokens.Glass.darkElevated else ToneTokens.Glass.lightElevated
        ToneGlassStyle.Regular ->
            if (darkTheme) ToneTokens.Glass.darkRegular else ToneTokens.Glass.lightRegular
    }
    return this
        .clip(shape)
        .background(color = fill, shape = shape)
        .border(width = 1.dp, brush = toneGlassBorderBrush(darkTheme), shape = shape)
}

@Immutable
data class ToneExtendedColors(
${extendedColorFields.join("\n")}
)

val ToneLightExtendedColors = ToneExtendedColors(
${lightExtendedArgs.join("\n")}
)

val ToneDarkExtendedColors = ToneExtendedColors(
${darkExtendedArgs.join("\n")}
)

val LocalToneColors = staticCompositionLocalOf { ToneLightExtendedColors }

val ToneLightColorScheme = lightColorScheme(
    primary = ToneTokens.LightColors.primary,
    onPrimary = ToneTokens.LightColors.onPrimary,
    secondary = ToneTokens.LightColors.secondary,
    onSecondary = ToneTokens.LightColors.onSecondary,
    tertiary = ToneTokens.LightColors.accent,
    onTertiary = ToneTokens.LightColors.onPrimary,
    background = ToneTokens.LightColors.bg,
    onBackground = ToneTokens.LightColors.ink,
    surface = ToneTokens.LightColors.surface,
    onSurface = ToneTokens.LightColors.ink,
    surfaceVariant = ToneTokens.LightColors.muted,
    onSurfaceVariant = ToneTokens.LightColors.inkMuted,
    outline = ToneTokens.LightColors.border,
    outlineVariant = ToneTokens.LightColors.borderSubtle,
    error = ToneTokens.LightColors.dangerSolid,
    onError = ToneTokens.LightColors.onDanger,
)

val ToneDarkColorScheme = darkColorScheme(
    primary = ToneTokens.DarkColors.primary,
    onPrimary = ToneTokens.DarkColors.onPrimary,
    secondary = ToneTokens.DarkColors.secondary,
    onSecondary = ToneTokens.DarkColors.onSecondary,
    tertiary = ToneTokens.DarkColors.accent,
    onTertiary = ToneTokens.DarkColors.onPrimary,
    background = ToneTokens.DarkColors.bg,
    onBackground = ToneTokens.DarkColors.ink,
    surface = ToneTokens.DarkColors.surface,
    onSurface = ToneTokens.DarkColors.ink,
    surfaceVariant = ToneTokens.DarkColors.muted,
    onSurfaceVariant = ToneTokens.DarkColors.inkMuted,
    outline = ToneTokens.DarkColors.border,
    outlineVariant = ToneTokens.DarkColors.borderSubtle,
    error = ToneTokens.DarkColors.dangerSolid,
    onError = ToneTokens.DarkColors.onDanger,
)

val ToneTypography = Typography(
    displayLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.size3xl,
        lineHeight = ${formatComposeSp(model.fontSizes.size3xl * 1.15)},
        letterSpacing = (-0.5).sp,
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.size2xl,
        lineHeight = ${formatComposeSp(model.fontSizes.size2xl * 1.2)},
        letterSpacing = (-0.3).sp,
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.sizeXl,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeXl * 1.3)},
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeLg,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeLg * 1.35)},
    ),
    titleSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeBase * 1.4)},
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeLg,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeLg * 1.5)},
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeBase * 1.5)},
    ),
    bodySmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeCaption,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeCaption * 1.45)},
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeBase * 1.3)},
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeSm,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeSm * 1.3)},
    ),
    labelSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeXs,
        lineHeight = ${formatComposeSp(model.fontSizes.sizeXs * 1.3)},
    ),
)

val ToneShapes = Shapes(
    extraSmall = RoundedCornerShape(ToneTokens.Radius.xs),
    small = RoundedCornerShape(ToneTokens.Radius.sm),
    medium = RoundedCornerShape(ToneTokens.Radius.md),
    large = RoundedCornerShape(ToneTokens.Radius.lg),
    extraLarge = RoundedCornerShape(ToneTokens.Radius.xl),
)

object ToneTheme {
    val colors: ToneExtendedColors
        @Composable
        @ReadOnlyComposable
        get() = LocalToneColors.current
}

@Composable
fun ToneTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val extendedColors = if (darkTheme) ToneDarkExtendedColors else ToneLightExtendedColors
    CompositionLocalProvider(LocalToneColors provides extendedColors) {
        MaterialTheme(
            colorScheme = if (darkTheme) ToneDarkColorScheme else ToneLightColorScheme,
            typography = ToneTypography,
            shapes = ToneShapes,
            content = content,
        )
    }
}
`;
}

/**
 * Exports a WeChat Mini Program `tone.wxss` stylesheet defining `page` CSS custom properties,
 * `@media (prefers-color-scheme: dark)` dark-mode overrides, and core Mini Program utility classes.
 */
export function exportMiniProgram(css: string, meta?: NativeTokenExportMeta): string {
  const model = extractNativeTokenModel(css, meta);

  const lightVarLines: string[] = [];
  const emittedLight = new Set<string>();

  for (const [k, raw] of model.lightVars.entries()) {
    let val = resolveCssVarValue(raw, model.lightVars);
    // Evaluate simple calc(14px ± Npx) font sizes into static px for broad Mini Program compatibility
    if (/^calc\(/i.test(val)) {
      const px = parsePxOrCalc(val, model.lightVars, Number.NaN);
      if (!Number.isNaN(px)) {
        val = `${px}px`;
      }
    }
    lightVarLines.push(`  ${k}: ${val};`);
    emittedLight.add(k);
  }

  // Ensure canonical core vars & mobile safe-area vars always exist even on minimal CSS inputs
  const requiredLightFallbacks: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", model.colors.bg.lightRaw],
    ["--tone-bg-surface", model.colors.surface.lightRaw],
    ["--tone-bg-card", model.colors.card.lightRaw],
    ["--tone-bg-muted", model.colors.muted.lightRaw],
    ["--tone-bg-popover", model.colors.popover.lightRaw],
    ["--tone-ink", model.colors.ink.lightRaw],
    ["--tone-ink-muted", model.colors.inkMuted.lightRaw],
    ["--tone-primary", model.colors.primary.lightRaw],
    ["--tone-ink-on-primary", model.colors.onPrimary.lightRaw],
    ["--tone-secondary", model.colors.secondary.lightRaw],
    ["--tone-ink-on-secondary", model.colors.onSecondary.lightRaw],
    ["--tone-accent", model.colors.accent.lightRaw],
    ["--tone-border", model.colors.border.lightRaw],
    ["--tone-border-strong", model.colors.borderStrong.lightRaw],
    ["--tone-danger-solid", model.colors.dangerSolid.lightRaw],
    ["--tone-ink-on-danger", model.colors.onDanger.lightRaw],
    ["--tone-shadow-sm", "0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.04)"],
    ["--tone-ease-out", "cubic-bezier(0.23, 1, 0.32, 1)"],
    ["--tone-glass-bg", model.colors.glassBg.lightRaw],
    ["--tone-glass-bg-clear", model.colors.glassBgClear.lightRaw],
    ["--tone-glass-bg-elevated", model.colors.glassBgElevated.lightRaw],
    ["--tone-glass-bar-bg", "rgba(255, 255, 255, 0.72)"],
    ["--tone-glass-bar-border", "rgba(9, 9, 11, 0.07)"],
    ["--tone-glass-bar-shadow", "inset 0 -0.5px 0 rgba(255, 255, 255, 0.75)"],
    [
      "--tone-glass-fill",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(255, 255, 255, 0.18) 42%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-clear",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.08) 45%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-elevated",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.45) 48%, rgba(255, 255, 255, 0.28) 100%)",
    ],
    ["--tone-glass-border", model.colors.glassBorder.lightRaw],
    ["--tone-glass-specular", model.colors.glassSpecular.lightRaw],
    ["--tone-glass-specular-mid", "rgba(255, 255, 255, 0.24)"],
    ["--tone-glass-specular-bottom", "rgba(255, 255, 255, 0.72)"],
    [
      "--tone-glass-blur",
      `${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur", "--dh-glass-blur"), model.lightVars, 18)}px`,
    ],
    [
      "--tone-glass-blur-clear",
      `${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur-clear", "--dh-glass-blur-clear"), model.lightVars, 10)}px`,
    ],
    [
      "--tone-glass-saturate",
      pickNativeVar(model.lightVars, "--tone-glass-saturate", "--dh-glass-saturate") ?? "185%",
    ],
    [
      "--tone-glass-brightness",
      pickNativeVar(model.lightVars, "--tone-glass-brightness", "--dh-glass-brightness") ?? "1.02",
    ],
    [
      "--tone-glass-contrast",
      pickNativeVar(model.lightVars, "--tone-glass-contrast", "--dh-glass-contrast") ?? "1",
    ],
    [
      "--tone-glass-shadow",
      pickNativeVar(model.lightVars, "--tone-glass-shadow", "--dh-glass-shadow") ??
        "0 10px 30px -10px rgba(9, 9, 11, 0.09), 0 2px 8px -2px rgba(9, 9, 11, 0.04), inset 0 1px 0.5px rgba(255, 255, 255, 0.96), inset 0 -0.5px 0 rgba(255, 255, 255, 0.6)",
    ],
    [
      "--tone-glass-shadow-sm",
      pickNativeVar(model.lightVars, "--tone-glass-shadow-sm", "--dh-glass-shadow-sm") ??
        "0 2px 10px -3px rgba(9, 9, 11, 0.06), 0 1px 2px rgba(9, 9, 11, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.95), inset 0 -0.5px 0 rgba(255, 255, 255, 0.5)",
    ],
    ["--tone-radius-sm", `${model.radii.sm}px`],
    ["--tone-radius-md", `${model.radii.md}px`],
    ["--tone-radius-lg", `${model.radii.lg}px`],
    ["--tone-radius-xl", `${model.radii.xl}px`],
    ["--tone-text-xs", `${model.fontSizes.sizeXs}px`],
    ["--tone-text-sm", `${model.fontSizes.sizeSm}px`],
    ["--tone-text-base", `${model.fontSizes.sizeBase}px`],
    ["--tone-text-lg", `${model.fontSizes.sizeLg}px`],
    ["--tone-safe-top", "env(safe-area-inset-top, 0px)"],
    ["--tone-safe-bottom", "env(safe-area-inset-bottom, 0px)"],
    ["--tone-mobile-header-h", `${model.spacing.mobileHeaderHeight}px`],
    ["--tone-mobile-tabbar-h", `${model.spacing.mobileTabbarHeight}px`],
    ["--tone-opacity-disabled", `${model.opacityDisabled}`],
    ["--tone-ink-disabled", model.colors.inkDisabled.lightRaw],
    ["--tone-bg-disabled", model.colors.bgDisabled.lightRaw],
    ["--tone-chart-1", model.colors.chart1.lightRaw],
    ["--tone-chart-2", model.colors.chart2.lightRaw],
    ["--tone-chart-3", model.colors.chart3.lightRaw],
    ["--tone-chart-4", model.colors.chart4.lightRaw],
    ["--tone-chart-5", model.colors.chart5.lightRaw],
    ["--tone-chart-6", model.colors.chart6.lightRaw],
    ["--tone-chart-7", model.colors.chart7.lightRaw],
    ["--tone-chart-8", model.colors.chart8.lightRaw],
    ["--tone-space-0-5", `${model.spacing.space0_5}px`],
    ["--tone-space-1", `${model.spacing.space1}px`],
    ["--tone-space-1-5", `${model.spacing.space1_5}px`],
    ["--tone-space-2", `${model.spacing.space2}px`],
    ["--tone-space-3", `${model.spacing.space3}px`],
    ["--tone-space-4", `${model.spacing.space4}px`],
    ["--tone-space-5", `${model.spacing.space5}px`],
    ["--tone-space-6", `${model.spacing.space6}px`],
    ["--tone-space-8", `${model.spacing.space8}px`],
    ["--tone-space-10", `${model.spacing.space10}px`],
    ["--tone-space-12", `${model.spacing.space12}px`],
    ["--tone-space-16", `${model.spacing.space16}px`],
    ["--tone-gap-inline", `${model.spacing.gapInline}px`],
    ["--tone-gap-field", `${model.spacing.gapField}px`],
    ["--tone-gap-section", `${model.spacing.gapSection}px`],
    ["--tone-page-px", `${model.spacing.pagePx}px`],
    ["--tone-z-base", `${model.zIndex.base}`],
    ["--tone-z-sticky", `${model.zIndex.sticky}`],
    ["--tone-z-header", `${model.zIndex.header}`],
    ["--tone-z-dock", `${model.zIndex.dock}`],
    ["--tone-z-modal", `${model.zIndex.modal}`],
    ["--tone-z-popover", `${model.zIndex.popover}`],
    ["--tone-z-toast", `${model.zIndex.toast}`],
    ["--tone-z-tooltip", `${model.zIndex.tooltip}`],
    ["--tone-icon-xs", `${model.icons.xs}px`],
    ["--tone-icon-sm", `${model.icons.sm}px`],
    ["--tone-icon-md", `${model.icons.md}px`],
    ["--tone-icon-lg", `${model.icons.lg}px`],
    ["--tone-icon-xl", `${model.icons.xl}px`],
    ["--tone-icon-stroke", `${model.icons.stroke}`],
    ["--tone-measure-prose", "65ch"],
  ];
  for (const [k, v] of requiredLightFallbacks) {
    if (!emittedLight.has(k)) {
      lightVarLines.push(`  ${k}: ${v};`);
    }
  }

  const darkVarLines: string[] = [];
  const emittedDark = new Set<string>();
  const darkLookup = new Map<string, string>(model.lightVars);
  for (const [k, v] of model.darkOnlyVars.entries()) {
    darkLookup.set(k, v);
  }
  for (const [k, raw] of model.darkOnlyVars.entries()) {
    const val = resolveCssVarValue(raw, darkLookup);
    darkVarLines.push(`    ${k}: ${val};`);
    emittedDark.add(k);
  }

  const requiredDarkFallbacks: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", model.colors.bg.darkRaw],
    ["--tone-bg-surface", model.colors.surface.darkRaw],
    ["--tone-bg-card", model.colors.card.darkRaw],
    ["--tone-bg-muted", model.colors.muted.darkRaw],
    ["--tone-bg-popover", model.colors.popover.darkRaw],
    ["--tone-ink", model.colors.ink.darkRaw],
    ["--tone-ink-muted", model.colors.inkMuted.darkRaw],
    ["--tone-primary", model.colors.primary.darkRaw],
    ["--tone-ink-on-primary", model.colors.onPrimary.darkRaw],
    ["--tone-secondary", model.colors.secondary.darkRaw],
    ["--tone-ink-on-secondary", model.colors.onSecondary.darkRaw],
    ["--tone-accent", model.colors.accent.darkRaw],
    ["--tone-border", model.colors.border.darkRaw],
    ["--tone-border-strong", model.colors.borderStrong.darkRaw],
    ["--tone-danger-solid", model.colors.dangerSolid.darkRaw],
    ["--tone-ink-on-danger", model.colors.onDanger.darkRaw],
    ["--tone-glass-bg", model.colors.glassBg.darkRaw],
    ["--tone-glass-bg-clear", model.colors.glassBgClear.darkRaw],
    ["--tone-glass-bg-elevated", model.colors.glassBgElevated.darkRaw],
    ["--tone-glass-bar-bg", "rgba(17, 17, 19, 0.72)"],
    ["--tone-glass-bar-border", "rgba(255, 255, 255, 0.09)"],
    ["--tone-glass-bar-shadow", "inset 0 -0.5px 0 rgba(255, 255, 255, 0.06)"],
    [
      "--tone-glass-fill",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 38%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-clear",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.03) 42%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-elevated",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(255, 255, 255, 0) 100%)",
    ],
    ["--tone-glass-border", model.colors.glassBorder.darkRaw],
    ["--tone-glass-specular", model.colors.glassSpecular.darkRaw],
    ["--tone-glass-specular-mid", "rgba(255, 255, 255, 0.12)"],
    ["--tone-glass-specular-bottom", "rgba(255, 255, 255, 0.24)"],
    ["--tone-glass-brightness", "1.08"],
    ["--tone-glass-contrast", "1.02"],
    ["--tone-ink-disabled", model.colors.inkDisabled.darkRaw],
    ["--tone-bg-disabled", model.colors.bgDisabled.darkRaw],
    ["--tone-chart-1", model.colors.chart1.darkRaw],
    ["--tone-chart-2", model.colors.chart2.darkRaw],
    ["--tone-chart-3", model.colors.chart3.darkRaw],
    ["--tone-chart-4", model.colors.chart4.darkRaw],
    ["--tone-chart-5", model.colors.chart5.darkRaw],
    ["--tone-chart-6", model.colors.chart6.darkRaw],
    ["--tone-chart-7", model.colors.chart7.darkRaw],
    ["--tone-chart-8", model.colors.chart8.darkRaw],
  ];
  for (const [k, v] of requiredDarkFallbacks) {
    if (!emittedDark.has(k)) {
      darkVarLines.push(`    ${k}: ${v};`);
    }
  }

  const darkClassLines = darkVarLines.map((line) => line.replace(/^ {4}/, "  "));

  return `/* ==========================================================================
 * ${model.displayName} — WeChat Mini Program Tokens (tone.wxss)
 * Generated by ToneNote · Light page variables + Dark prefers-color-scheme
 * Usage: Import in app.wxss via @import "./styles/tone.wxss";
 * ========================================================================== */

page {
${lightVarLines.join("\n")}
  background-color: var(--tone-bg);
  color: var(--tone-ink);
  font-size: var(--tone-text-base);
  -webkit-font-smoothing: antialiased;
}

@media (prefers-color-scheme: dark) {
  page {
${darkVarLines.join("\n")}
  }
}

/* Optional manual dark class override for custom theme toggles */
.tone-dark {
${darkClassLines.join("\n")}
  background-color: var(--tone-bg);
  color: var(--tone-ink);
}

/* Core Mini Program Surface & Safe-Area Utilities */
.tone-card {
  background-color: var(--tone-bg-card);
  color: var(--tone-ink);
  border: 1px solid var(--tone-border);
  border-radius: var(--tone-radius-xl);
}

.tone-btn-primary {
  background-color: var(--tone-primary);
  color: var(--tone-ink-on-primary);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-btn-secondary {
  background-color: var(--tone-secondary);
  color: var(--tone-ink-on-secondary);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-btn-danger {
  background-color: var(--tone-danger-solid);
  color: var(--tone-ink-on-danger);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-tabular {
  font-variant-numeric: tabular-nums;
}

.tone-pt-safe {
  padding-top: var(--tone-safe-top);
}

.tone-pb-safe {
  padding-bottom: var(--tone-safe-bottom);
}

/* Thin Neutral Scrollbar */
.tone-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--tone-border-strong) transparent;
}

.tone-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.tone-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.tone-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--tone-border-strong);
  border-radius: 9999px;
}

.tone-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--tone-border-hover);
}

/* Long-Form Markdown / AI Response Prose */
.tone-prose {
  color: var(--tone-ink);
  font-size: var(--tone-text-base);
  line-height: 1.65;
  max-width: var(--tone-measure-prose, 65ch);
  word-break: normal;
  overflow-wrap: break-word;
}

.tone-prose h1,
.tone-prose h2,
.tone-prose h3,
.tone-prose h4 {
  color: var(--tone-ink);
  font-weight: 600;
  line-height: 1.25;
  margin-top: 1.4em;
  margin-bottom: 0.55em;
}

.tone-prose p {
  margin-top: 0;
  margin-bottom: 0.85em;
}

.tone-prose ul,
.tone-prose ol {
  margin: 0.6em 0 0.9em;
  padding-left: 1.35em;
}

.tone-prose blockquote {
  margin: 0.9em 0;
  padding: 0.15em 0 0.15em 0.9em;
  border-left: 2px solid var(--tone-border-strong);
  color: var(--tone-ink-muted);
}

.tone-prose code {
  padding: 0.12em 0.35em;
  border-radius: var(--tone-radius-sm);
  background-color: var(--tone-bg-muted);
  font-size: 0.9em;
}

.tone-prose pre {
  padding: 12px 14px;
  border-radius: var(--tone-radius-md);
  border: 1px solid var(--tone-border);
  background-color: var(--tone-bg-muted);
  overflow-x: auto;
}

.tone-prose hr {
  border: 0;
  border-top: 1px solid var(--tone-border);
  margin: 1.25em 0;
}

.tone-prose a {
  color: var(--tone-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Invisible Pseudo-Element Hit-Area Expansion (>= 44px Minimum Touch Target) */
.tone-touch-target {
  position: relative;
}

.tone-touch-target::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, 44px);
  height: max(100%, 44px);
  transform: translate(-50%, -50%);
}

/* Scroll-Aware Header: Flush at Rest, Floats into Liquid Glass on Scroll */
.tone-scroll-header {
  background-color: transparent;
  background-image: none;
  border-bottom: 1px solid transparent;
  box-shadow: none;
  transition:
    background-color 220ms var(--tone-ease-out),
    border-color 220ms var(--tone-ease-out),
    box-shadow 240ms var(--tone-ease-out);
  -webkit-font-smoothing: antialiased;
}

.tone-scroll-header[data-scrolled="true"] {
  background-color: var(--tone-bg-popover);
  background-image: none;
  border-bottom-color: var(--tone-border);
  box-shadow: none;
}

/* Liquid Glass Floating Chrome Utilities (Floating Nav/Modals Only, Graceful Opaque Fallback) */
.tone-glass,
.tone-glass-clear,
.tone-glass-elevated {
  position: relative;
  isolation: isolate;
  background-color: var(--tone-bg-popover);
  background-image: none;
  color: var(--tone-ink);
  border: 1px solid var(--tone-border-strong);
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .tone-glass {
    background-color: var(--tone-glass-bg);
    background-image: var(--tone-glass-fill);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-glass-clear {
    background-color: var(--tone-glass-bg-clear);
    background-image: var(--tone-glass-fill-clear);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur-clear)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur-clear)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-glass-elevated {
    background-color: var(--tone-glass-bg-elevated);
    background-image: var(--tone-glass-fill-elevated);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-scroll-header[data-scrolled="true"] {
    background-color: var(--tone-glass-bar-bg);
    background-image: none;
    border-bottom-color: var(--tone-glass-bar-border);
    box-shadow: var(--tone-glass-bar-shadow);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    backdrop-filter: blur(20px) saturate(180%);
  }

  .tone-glass::before,
  .tone-glass-clear::before,
  .tone-glass-elevated::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    pointer-events: none;
    z-index: 2;
    background: linear-gradient(
      135deg,
      var(--tone-glass-specular) 0%,
      var(--tone-glass-specular-mid) 28%,
      transparent 56%,
      var(--tone-glass-specular-mid) 80%,
      var(--tone-glass-specular-bottom) 100%
    );
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    mask-composite: exclude;
  }
}

/* High-Contrast Accessibility Mode */
@media (prefers-contrast: more) {
  .tone-card,
  .tone-glass,
  .tone-glass-clear,
  .tone-glass-elevated,
  .tone-scroll-header[data-scrolled="true"] {
    background-color: var(--tone-bg-popover);
    background-image: none;
    border-color: var(--tone-ink);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .tone-glass::before,
  .tone-glass-clear::before,
  .tone-glass-elevated::before {
    display: none;
  }
}

/* Clean White-Paper Print Styling */
@media print {
  page {
    background-color: #ffffff;
    color: #000000;
  }

  .tone-glass,
  .tone-glass-clear,
  .tone-glass-elevated,
  .tone-card {
    background-color: #ffffff;
    background-image: none;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .tone-scroll-header,
  .tone-no-print {
    display: none;
  }
}
`;
}
