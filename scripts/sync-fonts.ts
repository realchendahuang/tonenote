import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { fontSplit } from "cn-font-split";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const NODE_MODULES = join(ROOT, "node_modules");
const FONTS_OUT_DIR = join(ROOT, "apps/web/public/fonts");

export const TONE_FONT_CDN_ORIGIN = "https://tonenote.chendahuang.com";

/** Exact unicode-range intervals for Instrument Sans Latin / Latin-Ext (excl. CJK). */
export const INSTRUMENT_SANS_LATIN_RANGE =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
export const INSTRUMENT_SANS_LATIN_EXT_RANGE =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";

/** Inter v4.1 Latin subset range (excludes CJK U+2E80+ so East Asian punctuation is never hijacked). */
export const INTER_LATIN_RANGE = "U+0000-27FF, U+A700-A7FF, U+FB00-FB06, U+FEFF, U+FFFD";

/** IBM Plex Mono range (excludes CJK U+2E80+ so 2ch CJK code alignment stays clean). */
export const IBM_PLEX_MONO_RANGE = "U+0000-27FF, U+A700-A7FF, U+FB00-FB06, U+FEFF, U+FFFD";

/**
 * Metric calibration aligning IBM Plex Sans SC (cap 0.733, asc 0.880, desc -0.120)
 * with Inter v4.1 (cap 0.728, asc 0.969, desc -0.241) and Instrument Sans (cap 0.720, asc 0.970, desc -0.250).
 */
export const TONE_CJK_METRICS = {
  sizeAdjust: "99%",
  ascentOverride: "97%",
  descentOverride: "24%",
  lineGapOverride: "0%",
} as const;

type Range = readonly [number, number];

/** Strict East Asian / CJK unicode blocks allowed inside Tone CJK Sans (zero ASCII/Latin overlap). */
const CJK_ALLOWED_BLOCKS: readonly Range[] = [
  [0x2e80, 0x2fdf], // CJK Radicals Supplement & Kangxi Radicals
  [0x3000, 0x303f], // CJK Symbols & Punctuation (、。《》「」【】)
  [0x3400, 0x4dbf], // CJK Unified Ideographs Extension A
  [0x4e00, 0x9fff], // CJK Unified Ideographs
  [0xf900, 0xfaff], // CJK Compatibility Ideographs
  [0xfe10, 0xfe6f], // Vertical & Small Form Variants
  [0xff00, 0xffef], // Halfwidth & Fullwidth Forms (，：；！？（）)
  [0x20000, 0x2a6df], // CJK Unified Ideographs Extension B
];

/** Locale-scoped shared punctuation routed to IBM Plex Sans SC under :lang(zh). */
const CJK_SHARED_PUNCT_CODEPOINTS: readonly number[] = [
  0x2014, // — (EM DASH for unbroken ——)
  0x2018, // ‘
  0x2019, // ’
  0x201c, // “
  0x201d, // ”
  0x2026, // … (HORIZONTAL ELLIPSIS for centered ……)
];

interface StaticFontCopySpec {
  readonly srcRel: string;
  readonly destRel: string;
  readonly role: "display" | "sans" | "mono";
}

const STATIC_FONT_COPIES: readonly StaticFontCopySpec[] = [
  {
    srcRel: "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
    destRel: "latin/instrument-sans-latin.woff2",
    role: "display",
  },
  {
    srcRel: "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-italic.woff2",
    destRel: "latin/instrument-sans-latin-italic.woff2",
    role: "display",
  },
  {
    srcRel:
      "@fontsource-variable/instrument-sans/files/instrument-sans-latin-ext-wght-normal.woff2",
    destRel: "latin/instrument-sans-latin-ext.woff2",
    role: "display",
  },
  {
    srcRel:
      "@fontsource-variable/instrument-sans/files/instrument-sans-latin-ext-wght-italic.woff2",
    destRel: "latin/instrument-sans-latin-ext-italic.woff2",
    role: "display",
  },
  {
    srcRel: "inter-ui/variable-latin/InterVariable-subset.woff2",
    destRel: "latin/inter-variable.woff2",
    role: "sans",
  },
  {
    srcRel: "inter-ui/variable-latin/InterVariable-Italic-subset.woff2",
    destRel: "latin/inter-variable-italic.woff2",
    role: "sans",
  },
  {
    srcRel: "@ibm/plex-mono/fonts/complete/woff2/IBMPlexMono-Regular.woff2",
    destRel: "mono/ibm-plex-mono-400.woff2",
    role: "mono",
  },
  {
    srcRel: "@ibm/plex-mono/fonts/complete/woff2/IBMPlexMono-Italic.woff2",
    destRel: "mono/ibm-plex-mono-400-italic.woff2",
    role: "mono",
  },
  {
    srcRel: "@ibm/plex-mono/fonts/complete/woff2/IBMPlexMono-Medium.woff2",
    destRel: "mono/ibm-plex-mono-500.woff2",
    role: "mono",
  },
  {
    srcRel: "@ibm/plex-mono/fonts/complete/woff2/IBMPlexMono-SemiBold.woff2",
    destRel: "mono/ibm-plex-mono-600.woff2",
    role: "mono",
  },
];

interface CjkWeightSpec {
  readonly ibmName: "Regular" | "Medium" | "SemiBold";
  readonly cssWeight: string;
}

const CJK_WEIGHT_SPECS: readonly CjkWeightSpec[] = [
  { ibmName: "Regular", cssWeight: "100 400" },
  { ibmName: "Medium", cssWeight: "500" },
  { ibmName: "SemiBold", cssWeight: "600 900" },
];

function parseUnicodeRangeString(raw: string): Range[] {
  const ranges: Range[] = [];
  for (const token of raw.split(",")) {
    const cleaned = token.trim().replace(/^U\+/i, "");
    if (!cleaned) continue;
    if (cleaned.includes("-")) {
      const [startHex, endHex] = cleaned.split("-");
      if (!startHex || !endHex) continue;
      const start = Number.parseInt(startHex, 16);
      const end = Number.parseInt(endHex, 16);
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
        ranges.push([start, end]);
      }
    } else if (cleaned.includes("?")) {
      const start = Number.parseInt(cleaned.replace(/\?/g, "0"), 16);
      const end = Number.parseInt(cleaned.replace(/\?/g, "F"), 16);
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
        ranges.push([start, end]);
      }
    } else {
      const cp = Number.parseInt(cleaned, 16);
      if (Number.isFinite(cp)) ranges.push([cp, cp]);
    }
  }
  return ranges;
}

function intersectRanges(input: readonly Range[], allowed: readonly Range[]): Range[] {
  const result: Range[] = [];
  for (const [aStart, aEnd] of input) {
    for (const [bStart, bEnd] of allowed) {
      const lo = Math.max(aStart, bStart);
      const hi = Math.min(aEnd, bEnd);
      if (lo <= hi) {
        result.push([lo, hi]);
      }
    }
  }
  if (result.length <= 1) return result;
  result.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const merged: [number, number][] = [[result[0]![0], result[0]![1]]];
  for (let i = 1; i < result.length; i++) {
    const [lo, hi] = result[i]!;
    const prev = merged[merged.length - 1]!;
    if (lo <= prev[1] + 1) {
      if (hi > prev[1]) prev[1] = hi;
    } else {
      merged.push([lo, hi]);
    }
  }
  return merged;
}

function formatHex(cp: number): string {
  const hex = cp.toString(16).toUpperCase();
  return hex.length < 4 ? hex.padStart(4, "0") : hex;
}

function formatUnicodeRange(ranges: readonly Range[]): string {
  return ranges
    .map(([lo, hi]) => (lo === hi ? `U+${formatHex(lo)}` : `U+${formatHex(lo)}-${formatHex(hi)}`))
    .join(",");
}

function copyIfChanged(src: string, dest: string): number {
  const srcStat = statSync(src);
  mkdirSync(dirname(dest), { recursive: true });
  if (existsSync(dest)) {
    const destStat = statSync(dest);
    if (destStat.size === srcStat.size && destStat.mtimeMs >= srcStat.mtimeMs) {
      return srcStat.size;
    }
  }
  copyFileSync(src, dest);
  return srcStat.size;
}

function writeTextIfChanged(dest: string, content: string): void {
  mkdirSync(dirname(dest), { recursive: true });
  if (existsSync(dest) && readFileSync(dest, "utf-8") === content) return;
  writeFileSync(dest, content, "utf-8");
}

/**
 * Renders the canonical Latin Display (`Instrument Sans Variable`), UI Sans (`Inter Variable v4.1` with `opsz`),
 * and Monospace (`IBM Plex Mono` 400/400i/500/600) `@font-face` rules for any base URL prefix.
 */
export function renderToneLatinFontFacesCss(basePrefix: string): string {
  const prefix = basePrefix.replace(/\/$/, "");
  return [
    "/* Tone UI Built-in Typeface System (SIL OFL 1.1) — Instrument Sans + Inter v4.1 (opsz) + IBM Plex Mono */",
    "@font-face {",
    '  font-family: "Tone Display";',
    "  font-style: normal;",
    "  font-weight: 400 700;",
    "  font-display: swap;",
    `  unicode-range: ${INSTRUMENT_SANS_LATIN_EXT_RANGE};`,
    `  src: url("${prefix}/latin/instrument-sans-latin-ext.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Display";',
    "  font-style: normal;",
    "  font-weight: 400 700;",
    "  font-display: swap;",
    `  unicode-range: ${INSTRUMENT_SANS_LATIN_RANGE};`,
    `  src: url("${prefix}/latin/instrument-sans-latin.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Display";',
    "  font-style: italic;",
    "  font-weight: 400 700;",
    "  font-display: swap;",
    `  unicode-range: ${INSTRUMENT_SANS_LATIN_EXT_RANGE};`,
    `  src: url("${prefix}/latin/instrument-sans-latin-ext-italic.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Display";',
    "  font-style: italic;",
    "  font-weight: 400 700;",
    "  font-display: swap;",
    `  unicode-range: ${INSTRUMENT_SANS_LATIN_RANGE};`,
    `  src: url("${prefix}/latin/instrument-sans-latin-italic.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Sans";',
    "  font-style: normal;",
    "  font-weight: 100 900;",
    "  font-display: swap;",
    `  unicode-range: ${INTER_LATIN_RANGE};`,
    `  src: url("${prefix}/latin/inter-variable.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Sans";',
    "  font-style: italic;",
    "  font-weight: 100 900;",
    "  font-display: swap;",
    `  unicode-range: ${INTER_LATIN_RANGE};`,
    `  src: url("${prefix}/latin/inter-variable-italic.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Mono";',
    "  font-style: normal;",
    "  font-weight: 100 400;",
    "  font-display: swap;",
    `  unicode-range: ${IBM_PLEX_MONO_RANGE};`,
    `  src: url("${prefix}/mono/ibm-plex-mono-400.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Mono";',
    "  font-style: italic;",
    "  font-weight: 100 400;",
    "  font-display: swap;",
    `  unicode-range: ${IBM_PLEX_MONO_RANGE};`,
    `  src: url("${prefix}/mono/ibm-plex-mono-400-italic.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Mono";',
    "  font-style: normal;",
    "  font-weight: 500;",
    "  font-display: swap;",
    `  unicode-range: ${IBM_PLEX_MONO_RANGE};`,
    `  src: url("${prefix}/mono/ibm-plex-mono-500.woff2") format("woff2");`,
    "}",
    "@font-face {",
    '  font-family: "Tone Mono";',
    "  font-style: normal;",
    "  font-weight: 600 900;",
    "  font-display: swap;",
    `  unicode-range: ${IBM_PLEX_MONO_RANGE};`,
    `  src: url("${prefix}/mono/ibm-plex-mono-600.woff2") format("woff2");`,
    "}",
    "",
  ].join("\n");
}

export interface SyncFontsSummary {
  readonly latinFiles: number;
  readonly latinBytes: number;
  readonly monoFiles: number;
  readonly monoBytes: number;
  readonly cjkFiles: number;
  readonly cjkBytes: number;
  readonly cjkCssBytes: number;
  readonly punctFaces: number;
}

const CJK_SPLIT_CACHE_VERSION = "cn-font-split-v2-freq-220k";

function collectSiteHotCjkCodepoints(): { tier1: number[]; tier2: number[] } {
  const freq = new Map<number, number>();
  const scanRoots = [
    join(ROOT, "apps/web/src"),
    join(ROOT, "registry/systems/brands/tone/modules"),
  ];
  const walk = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (["node_modules", "dist", "__tests__", "e2e", "public"].includes(entry.name)) continue;
        walk(full);
      } else if (/\.(?:tsx?|md)$/.test(entry.name)) {
        const txt = readFileSync(full, "utf-8");
        for (const ch of txt) {
          const cp = ch.codePointAt(0);
          if (cp === undefined) continue;
          if (
            (cp >= 0x4e00 && cp <= 0x9fff) ||
            (cp >= 0x3000 && cp <= 0x303f) ||
            (cp >= 0xff00 && cp <= 0xffef)
          ) {
            freq.set(cp, (freq.get(cp) ?? 0) + 1);
          }
        }
      }
    }
  };
  for (const root of scanRoots) walk(root);
  const ranked = [...freq.entries()]
    .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0] - b[0]))
    .map(([cp]) => cp);
  return {
    tier1: ranked.slice(0, 600),
    tier2: ranked.slice(600),
  };
}

export async function syncToneFonts(): Promise<SyncFontsSummary> {
  mkdirSync(FONTS_OUT_DIR, { recursive: true });

  // Remove legacy Geist binaries if still present in public/fonts
  for (const legacy of ["geist-variable.woff2", "geist-mono-variable.woff2"]) {
    const legacyPath = join(FONTS_OUT_DIR, legacy);
    if (existsSync(legacyPath)) {
      rmSync(legacyPath, { force: true });
    }
  }

  let latinFiles = 0;
  let latinBytes = 0;
  let monoFiles = 0;
  let monoBytes = 0;

  for (const spec of STATIC_FONT_COPIES) {
    const src = join(NODE_MODULES, spec.srcRel);
    if (!existsSync(src)) {
      throw new Error(`[sync-fonts] Missing required font source file: ${src}`);
    }
    const dest = join(FONTS_OUT_DIR, spec.destRel);
    const bytes = copyIfChanged(src, dest);
    if (spec.role === "mono") {
      monoFiles++;
      monoBytes += bytes;
    } else {
      latinFiles++;
      latinBytes += bytes;
    }
  }

  // Frequency-clustered CJK font splitting via cn-font-split (400 / 500 / 600) with incremental cache
  const cjkCompleteDir = join(NODE_MODULES, "@ibm/plex-sans-sc/fonts/complete/woff2/hinted");
  const cjkDestDir = join(FONTS_OUT_DIR, "cjk");
  mkdirSync(cjkDestDir, { recursive: true });

  const hotTiers = collectSiteHotCjkCodepoints();
  const splitHashInput = createHash("sha256");
  splitHashInput.update(CJK_SPLIT_CACHE_VERSION);
  splitHashInput.update(JSON.stringify(TONE_CJK_METRICS));
  splitHashInput.update(JSON.stringify(hotTiers));
  for (const weightSpec of CJK_WEIGHT_SPECS) {
    const srcWoff2 = join(cjkCompleteDir, `IBMPlexSansSC-${weightSpec.ibmName}.woff2`);
    if (!existsSync(srcWoff2)) {
      throw new Error(`[sync-fonts] Missing IBM Plex Sans SC complete WOFF2: ${srcWoff2}`);
    }
    const st = statSync(srcWoff2);
    splitHashInput.update(`${weightSpec.ibmName}:${st.size}`);
  }
  const splitHash = splitHashInput.digest("hex").slice(0, 16);
  const splitHashPath = join(FONTS_OUT_DIR, ".cjk-split-hash");
  const cjkCssPath = join(FONTS_OUT_DIR, "tone-fonts-cjk.css");
  const manifestPath = join(FONTS_OUT_DIR, "manifest.json");

  const latinCss = renderToneLatinFontFacesCss(".");
  writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts.css"), latinCss);

  if (
    existsSync(splitHashPath) &&
    readFileSync(splitHashPath, "utf-8").trim() === splitHash &&
    existsSync(cjkCssPath) &&
    existsSync(manifestPath)
  ) {
    const cachedManifest = JSON.parse(readFileSync(manifestPath, "utf-8")) as {
      stats?: SyncFontsSummary;
    };
    const existingChunks = readdirSync(cjkDestDir).filter((f) => f.endsWith(".woff2"));
    if (
      cachedManifest.stats &&
      existingChunks.length === cachedManifest.stats.cjkFiles &&
      existingChunks.length > 0
    ) {
      const cachedCjkCss = readFileSync(cjkCssPath, "utf-8");
      writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts-all.css"), `${latinCss}\n${cachedCjkCss}`);
      return {
        ...cachedManifest.stats,
        latinFiles,
        latinBytes,
        monoFiles,
        monoBytes,
      };
    }
  }

  const cjkCssRules: string[] = [
    "/* Tone UI Built-in CJK Typeface (SIL OFL 1.1) — IBM Plex Sans SC 400/500/600 frequency-clustered unicode-range slices */",
  ];
  const punctCssRules: string[] = [];
  const copiedCjkFiles = new Set<string>();
  let cjkBytes = 0;
  let punctFaces = 0;

  const metricDecls = `size-adjust:${TONE_CJK_METRICS.sizeAdjust};ascent-override:${TONE_CJK_METRICS.ascentOverride};descent-override:${TONE_CJK_METRICS.descentOverride};line-gap-override:${TONE_CJK_METRICS.lineGapOverride}`;

  const splitTmpRoot = mkdtempSync(join(tmpdir(), "tone-cjk-split-"));
  try {
    for (const weightSpec of CJK_WEIGHT_SPECS) {
      const srcWoff2 = join(cjkCompleteDir, `IBMPlexSansSC-${weightSpec.ibmName}.woff2`);
      const weightTmpDir = join(splitTmpRoot, weightSpec.ibmName);
      mkdirSync(weightTmpDir, { recursive: true });

      await fontSplit({
        input: srcWoff2,
        outDir: weightTmpDir,
        subsets: [hotTiers.tier1, hotTiers.tier2, [...CJK_SHARED_PUNCT_CODEPOINTS]].filter(
          (arr) => arr.length > 0
        ),
        chunkSize: 220 * 1024,
        languageAreas: true,
        autoSubset: true,
        reduceMins: true,
        multiThreads: true,
        testHtml: false,
        reporter: false,
        silent: true,
        renameOutputFont: `IBMPlexSansSC-${weightSpec.ibmName}-[index].[ext]`,
      });

      const rawCss = readFileSync(join(weightTmpDir, "result.css"), "utf-8");
      const blocks = rawCss.split("@font-face").slice(1);
      const punctChunkMap = new Map<string, number[]>();

      for (const block of blocks) {
        const urlMatch = /url\(["']?(?:\.\/)?([^"')]+\.woff2)["']?\)/.exec(block);
        const urMatch = /unicode-range:\s*([^;\n}]+)/.exec(block);
        if (!urlMatch?.[1] || !urMatch?.[1]) continue;

        const fileName = urlMatch[1];
        const parsedRanges = parseUnicodeRangeString(urMatch[1]);

        for (const cp of CJK_SHARED_PUNCT_CODEPOINTS) {
          if (parsedRanges.some(([lo, hi]) => cp >= lo && cp <= hi)) {
            const list = punctChunkMap.get(fileName) ?? [];
            if (!list.includes(cp)) list.push(cp);
            punctChunkMap.set(fileName, list);
          }
        }

        const cjkRanges = intersectRanges(parsedRanges, CJK_ALLOWED_BLOCKS);
        if (cjkRanges.length === 0) continue;

        const srcFile = join(weightTmpDir, fileName);
        if (!existsSync(srcFile)) continue;
        if (!copiedCjkFiles.has(fileName)) {
          cjkBytes += copyIfChanged(srcFile, join(cjkDestDir, fileName));
          copiedCjkFiles.add(fileName);
        }

        cjkCssRules.push(
          `@font-face{font-family:"Tone CJK Sans";font-style:normal;font-weight:${weightSpec.cssWeight};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(cjkRanges)};src:url("./cjk/${fileName}") format("woff2")}`
        );
      }

      const remainingPunct = new Set<number>(CJK_SHARED_PUNCT_CODEPOINTS);
      const rankedChunks = [...punctChunkMap.entries()].sort((a, b) => b[1].length - a[1].length);
      for (const [fileName, cps] of rankedChunks) {
        const covered = cps.filter((cp) => remainingPunct.has(cp));
        if (covered.length === 0) continue;
        for (const cp of covered) remainingPunct.delete(cp);
        const srcFile = join(weightTmpDir, fileName);
        if (!existsSync(srcFile)) continue;
        if (!copiedCjkFiles.has(fileName)) {
          cjkBytes += copyIfChanged(srcFile, join(cjkDestDir, fileName));
          copiedCjkFiles.add(fileName);
        }
        const punctRanges = intersectRanges(
          covered.map((cp): Range => [cp, cp]),
          [[0x2014, 0x2026]]
        );
        punctCssRules.push(
          `@font-face{font-family:"Tone CJK Punct Web";font-style:normal;font-weight:${weightSpec.cssWeight};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(punctRanges)};src:url("./cjk/${fileName}") format("woff2")}`
        );
        punctFaces++;
        if (remainingPunct.size === 0) break;
      }
    }
  } finally {
    rmSync(splitTmpRoot, { recursive: true, force: true });
  }

  // Remove any stale CJK files not in the current generated set
  for (const existing of readdirSync(cjkDestDir)) {
    if (!copiedCjkFiles.has(existing)) {
      rmSync(join(cjkDestDir, existing), { force: true });
    }
  }

  const cjkCss = `${[...cjkCssRules, ...punctCssRules].join("\n")}\n`;
  const allCss = `${latinCss}\n${cjkCss}`;

  writeTextIfChanged(cjkCssPath, cjkCss);
  writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts-all.css"), allCss);
  writeTextIfChanged(splitHashPath, `${splitHash}\n`);

  const manifest = {
    schema: "tone-fonts-v2",
    license: "SIL OFL 1.1",
    origin: TONE_FONT_CDN_ORIGIN,
    stylesheets: {
      latinAndMono: "/fonts/tone-fonts.css",
      cjk: "/fonts/tone-fonts-cjk.css",
      all: "/fonts/tone-fonts-all.css",
    },
    families: {
      display: {
        token: "--tone-font-display",
        cssFamily: "Tone Display",
        source: "Instrument Sans Variable",
        license: "SIL OFL 1.1",
        weights: "400–700",
        styles: ["normal", "italic"],
        axes: ["wght"],
      },
      sans: {
        token: "--tone-font-sans",
        cssFamily: "Tone Sans",
        source: "Inter Variable v4.1",
        license: "SIL OFL 1.1",
        weights: "100–900",
        styles: ["normal", "italic"],
        axes: ["opsz (14–32)", "wght"],
        openType: ["cv02", "cv03", "cv04"],
      },
      cjk: {
        token: "--tone-font-sans / --tone-font-display",
        cssFamily: "Tone CJK Sans",
        punctuationFamily: "Tone CJK Punct Web",
        source: "IBM Plex Sans SC",
        license: "SIL OFL 1.1",
        weights: [400, 500, 600],
        metrics: TONE_CJK_METRICS,
        chunks: copiedCjkFiles.size,
      },
      mono: {
        token: "--tone-font-mono",
        cssFamily: "Tone Mono",
        source: "IBM Plex Mono",
        license: "SIL OFL 1.1",
        weights: [400, 500, 600],
        styles: ["normal", "italic (400)"],
        openType: ["zero", "ss03"],
      },
    },
    stats: {
      latinFiles,
      latinBytes,
      monoFiles,
      monoBytes,
      cjkFiles: copiedCjkFiles.size,
      cjkBytes,
      cjkCssBytes: Buffer.byteLength(cjkCss, "utf-8"),
      punctFaces,
    },
  };
  writeTextIfChanged(
    join(FONTS_OUT_DIR, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`
  );

  return {
    latinFiles,
    latinBytes,
    monoFiles,
    monoBytes,
    cjkFiles: copiedCjkFiles.size,
    cjkBytes,
    cjkCssBytes: Buffer.byteLength(cjkCss, "utf-8"),
    punctFaces,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  void syncToneFonts().then((summary) => {
    console.log(
      `[sync-fonts] Built Tone UI static fonts: latin=${summary.latinFiles} (${(summary.latinBytes / 1024).toFixed(1)} KB), mono=${summary.monoFiles} (${(summary.monoBytes / 1024).toFixed(1)} KB), cjk=${summary.cjkFiles} chunks (${(summary.cjkBytes / 1024 / 1024).toFixed(2)} MB), cjkCss=${(summary.cjkCssBytes / 1024).toFixed(1)} KB, punctFaces=${summary.punctFaces}`
    );
  });
}
