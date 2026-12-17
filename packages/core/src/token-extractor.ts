import {
  clampByte,
  compositeOver,
  contrastRatio,
  isChromatic,
  isCssColorValue,
  isOpaqueColorValue,
  mixColors,
  normalizeColorOutput,
  parseColor,
  parseHexColor,
  relativeLuminance,
  rgbaToHex,
  type RgbaColor,
} from "./color.ts";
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
  brandAccent?: string;
  brandAccentForeground?: string;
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

export type ThemeExportMeta = Pick<
  SystemPack["manifest"],
  "name" | "slug" | "defaultMode" | "supportsModes" | "fontImportUrls"
>;

const DEFAULT_SANS_STACK =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const DEFAULT_MONO_STACK =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
const CJK_SANS_FALLBACKS =
  '"PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", "Noto Sans SC", "Microsoft YaHei"';
const CJK_SERIF_FALLBACKS = '"Noto Serif SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei"';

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

export function resolveCssVarValue(raw: string, map: Map<string, string>, depth = 0): string {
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
        const target = map.get(varName);
        if (target !== undefined) {
          out += resolveCssVarValue(target, map, depth + 1);
        } else if (fallback !== undefined) {
          out += resolveCssVarValue(fallback, map, depth + 1);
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

export function appendCjkFallback(stack: string, isSerif: boolean): string {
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

function hasUnsafeCssUrlChar(raw: string): boolean {
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code <= 0x20 || code === 0x7f) return true;
    const ch = raw[i];
    if (ch === '"' || ch === "'" || ch === "(" || ch === ")" || ch === "\\" || ch === ";") {
      return true;
    }
  }
  return false;
}

export function isSafeCssImportUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  // Block CSS string/url breakout characters, whitespace, and control chars
  if (hasUnsafeCssUrlChar(trimmed)) return false;
  // Allow only https:, http:, or safe relative paths (blocking // and /\ open-redirect)
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return (
        (parsed.protocol === "https:" || parsed.protocol === "http:") && parsed.hostname.length > 0
      );
    } catch {
      return false;
    }
  }
  return /^(?:\/(?![/\\])|\.\.?\/)/.test(trimmed);
}

export function formatFontImports(
  fontImportUrls: readonly string[],
  includeFontImports: boolean
): string {
  if (!includeFontImports || !fontImportUrls || fontImportUrls.length === 0) return "";
  const validUrls = fontImportUrls
    .map((u) => (typeof u === "string" ? u.trim() : ""))
    .filter((u) => isSafeCssImportUrl(u));
  if (validUrls.length === 0) return "";
  return `${validUrls.map((url) => `@import url("${url}");`).join("\n")}\n\n`;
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

  // Brand accent (1% touchpoint token like `--tone-accent`), kept distinct from shadcn's hover `--accent`
  const primaryParsed = parseColor(primary);
  const brandAccentEntry = findColorByPatterns(entries, [/^accent$/], {
    opaqueOnly: true,
    exclude: /(border|shadow|text|ink|fg|soft|tint|wash|subtle|hover|active)/,
    predicate: (entry) => entry.cssVar !== "--accent",
  });
  const brandAccent = brandAccentEntry ? normalizeColorOutput(brandAccentEntry.value) : primary;
  const brandAccentFgEntry = findColorByPatterns(
    entries,
    [/^ink-on-accent$/, /^on-accent$/, /^accent-fg$/],
    { opaqueOnly: true }
  );
  const brandAccentForeground = pickBestForeground(
    brandAccent,
    [brandAccentFgEntry?.value, primaryForeground],
    "#ffffff",
    darkSurfaceInk,
    {
      minContrast: 3.0,
      preferWhiteOnChromatic: true,
      backdrop: bgParsed,
    }
  );

  // Accent surface (shadcn hover/subtle highlight surface):
  // 1. Honor explicit unprefixed `--accent` when declared (e.g. Tone UI `--accent: var(--tone-secondary)`)
  // 2. Otherwise prefer a genuinely distinct chromatic accent (never an achromatic near-duplicate of primary ink)
  // 3. Otherwise fall back to subtle hover / secondary surface
  const explicitShadcnAccentEntry = entries.find(
    (entry) => entry.cssVar === "--accent" && isCssColorValue(entry.value)
  );
  const explicitShadcnAccentFgEntry = entries.find(
    (entry) => entry.cssVar === "--accent-foreground" && isCssColorValue(entry.value)
  );
  const distinctAccentEntry = explicitShadcnAccentEntry
    ? null
    : findColorByPatterns(entries, [/^accent$/], {
        opaqueOnly: true,
        exclude: /(border|shadow|text|ink|fg|soft|tint|wash|subtle|hover|active)/,
        predicate: (entry, parsed) => {
          if (entry.cssVar === fallbackPrimary?.cssVar) return false;
          if (normalizeColorOutput(entry.value).toLowerCase() === primary.toLowerCase()) {
            return false;
          }
          // Prevent achromatic dark ink (`#eeeeec`) from diverging from primary (`#f0f0ec`) into glaring hover surfaces
          if (parsed && primaryParsed && !isChromatic(parsed)) {
            if (contrastRatio(parsed, primaryParsed) < 1.15) return false;
          }
          return true;
        },
      });
  const accentEntry =
    explicitShadcnAccentEntry ??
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
  const accentFgEntry =
    explicitShadcnAccentFgEntry ??
    findColorByPatterns(
      entries,
      distinctAccentEntry
        ? [/^on-accent$/, /^ink-on-accent$/, /^accent-foreground$/, /^on-primary-container$/]
        : [/^accent-foreground$/, /^on-primary-container$/, /^accent-ink$/, /^accent-text$/],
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
  const explicitSidebarAccentEntry = entries.find(
    (entry) => entry.cssVar === "--sidebar-accent" && isCssColorValue(entry.value)
  );
  const explicitSidebarAccentFgEntry = entries.find(
    (entry) => entry.cssVar === "--sidebar-accent-foreground" && isCssColorValue(entry.value)
  );
  const sidebarAccent = explicitSidebarAccentEntry
    ? normalizeColorOutput(explicitSidebarAccentEntry.value)
    : accent;
  const sidebarParsed = parseColor(sidebar) ?? bgParsed;
  const sidebarAccentForeground = pickBestForeground(
    sidebarAccent,
    [explicitSidebarAccentFgEntry?.value, accentForeground, sidebarForeground],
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
    brandAccent,
    brandAccentForeground,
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
