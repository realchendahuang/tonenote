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
    [/^on-secondary-container$/, /^btn-secondary-fg$/, /^btn-secondary-ink$/, /^on-secondary$/],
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

  // Accent surface (hover / selected highlight in shadcn/ui)
  const accentEntry = findColorByPatterns(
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
    [/^on-primary-container$/, /^accent-ink$/, /^accent-text$/],
    { opaqueOnly: true }
  );
  const accentForeground = pickBestForeground(
    accent,
    [accentFgEntry?.value, foreground],
    "#f5f5f5",
    "#111111",
    { backdrop: bgParsed }
  );

  // Destructive / danger
  const destructiveEntry = findColorByPatterns(
    entries,
    [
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
    [/^on-error$/, /^on-danger$/, /^on-destructive$/, /^on-crimson$/, /^on-red$/],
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

/**
 * Generates a deterministic, zero-dependency Tailwind CSS v4 `@theme` stylesheet
 * with `.dark` overrides from any ToneNote `SystemPack`.
 */
export function buildTailwindV4ThemeCss(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const tokens = extractBrandTokens(pack, options);
  return formatTailwindV4ThemeCss(pack.manifest, tokens, options);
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
