import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDirectExecution, pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";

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
 * Natural optical calibration aligning modern flagship screen CJK fonts
 * (MiSans VF / HarmonyOS Sans / OPPO Sans 4.0) with Inter v4.1 (asc 0.969, desc -0.241)
 * at full 100% scale so ideographs stay tall, crisp, and un-squished.
 */
export const TONE_CJK_METRICS = {
  sizeAdjust: "100%",
  ascentOverride: "97%",
  descentOverride: "24%",
  lineGapOverride: "0%",
} as const;

type Range = readonly [number, number];

/** Strict East Asian / CJK unicode blocks allowed inside Tone CJK fonts (zero ASCII/Latin overlap). */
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

/** Locale-scoped shared punctuation routed to the active CJK font under :lang(zh). */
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

interface CjkPresetBuildSpec {
  readonly id: "misans" | "harmony" | "oppo";
  readonly pkgName: string;
  readonly sourceName: string;
  readonly attribution: string;
  readonly license: string;
  readonly cssFamily: string;
  readonly punctFamily: string;
  readonly specimenLatinFamily: string;
  readonly weightRange: string;
  readonly outCssName: string;
  readonly aliasDefaultCss?: boolean;
  readonly skipExtraChunks?: boolean;
}

const CJK_PRESET_BUILDS: readonly CjkPresetBuildSpec[] = [
  {
    id: "misans",
    pkgName: "@luzixu/mi-sans",
    sourceName: "MiSans VF",
    attribution: "Xiaomi Inc. (HyperOS)",
    license: "Free Commercial (MiSans License)",
    cssFamily: "Tone CJK Sans",
    punctFamily: "Tone CJK Punct Web",
    specimenLatinFamily: "Tone Specimen MiSans",
    weightRange: "150 700",
    outCssName: "tone-fonts-cjk-misans.css",
    aliasDefaultCss: true,
    skipExtraChunks: false,
  },
  {
    id: "harmony",
    pkgName: "@luzixu/harmonyos-sans",
    sourceName: "HarmonyOS Sans",
    attribution: "Huawei Device Co., Ltd.",
    license: "Free Commercial (HarmonyOS Sans License)",
    cssFamily: "Tone CJK Harmony",
    punctFamily: "Tone CJK Punct Harmony",
    specimenLatinFamily: "Tone Specimen Harmony",
    weightRange: "40 900",
    outCssName: "tone-fonts-cjk-harmony.css",
    skipExtraChunks: true,
  },
  {
    id: "oppo",
    pkgName: "@luzixu/oppo-sans",
    sourceName: "OPPO Sans 4.0",
    attribution: "Guangdong OPPO Mobile Telecommunications Corp., Ltd.",
    license: "Free Commercial (OPPO Sans License)",
    cssFamily: "Tone CJK OPPO",
    punctFamily: "Tone CJK Punct OPPO",
    specimenLatinFamily: "Tone Specimen OPPO",
    weightRange: "100 700",
    outCssName: "tone-fonts-cjk-oppo.css",
    skipExtraChunks: true,
  },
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
  const srcBuf = readFileSync(src);
  mkdirSync(dirname(dest), { recursive: true });
  if (existsSync(dest)) {
    const destStat = statSync(dest);
    if (destStat.size === srcBuf.length && readFileSync(dest).equals(srcBuf)) {
      return srcBuf.length;
    }
  }
  copyFileSync(src, dest);
  return srcBuf.length;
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

interface BuiltCjkPresetStats {
  readonly id: CjkPresetBuildSpec["id"];
  readonly sourceName: string;
  readonly chunks: number;
  readonly bytes: number;
  readonly cssBytes: number;
  readonly punctFaces: number;
  readonly css: string;
  readonly specimenLatinRule: string | null;
  readonly specimenLatinFileName: string | null;
}

function buildCjkPreset(
  spec: CjkPresetBuildSpec,
  cjkRootDir: string,
  specimenDir: string,
  metricDecls: string
): BuiltCjkPresetStats {
  const pkgDir = join(NODE_MODULES, spec.pkgName);
  const wghtCssPath = join(pkgDir, "wght.css");
  const srcFilesDir = join(pkgDir, "files");
  if (!existsSync(wghtCssPath) || !existsSync(srcFilesDir)) {
    throw new Error(`[sync-fonts] Missing CJK font package ${spec.pkgName} at ${pkgDir}`);
  }

  const destSubDir = join(cjkRootDir, spec.id);
  mkdirSync(destSubDir, { recursive: true });

  const cjkCssRules: string[] = [
    `/* Tone UI Curated CJK Preset (${spec.id}) — ${spec.sourceName} (${spec.attribution} · ${spec.license}) frequency-clustered unicode-range variable slices */`,
  ];
  const punctCssRules: string[] = [];
  const copiedFiles = new Set<string>();
  let totalBytes = 0;
  let punctFaces = 0;
  let specimenLatinRule: string | null = null;
  let specimenLatinFileName: string | null = null;

  const rawCss = readFileSync(wghtCssPath, "utf-8");
  const blocks = rawCss.split("@font-face").slice(1);
  const punctChunkMap = new Map<string, number[]>();

  for (const block of blocks) {
    const urlMatch = /url\(["']?\.\/files\/([^"')]+\.woff2)["']?\)/.exec(block);
    const urMatch = /unicode-range:\s*([^;\n}]+)/.exec(block);
    if (!urlMatch?.[1] || !urMatch?.[1]) continue;

    const rawFileName = urlMatch[1];
    const fileName = basename(rawFileName);
    if (
      fileName !== rawFileName ||
      fileName.includes("..") ||
      fileName.includes("/") ||
      fileName.includes("\\")
    ) {
      throw new Error(`[sync-fonts] Unsafe font filename in ${spec.pkgName}: ${rawFileName}`);
    }
    if (spec.skipExtraChunks && fileName.includes("extra")) continue;

    const parsedRanges = parseUnicodeRangeString(urMatch[1]);

    // Capture the native Basic Latin slice once per preset for authentic font-picker specimen rendering
    // (kept strictly in an isolated opt-in stylesheet so page copy stays 100% on Inter v4.1).
    if (
      !specimenLatinRule &&
      parsedRanges.some(([lo, hi]) => 0x41 >= lo && 0x41 <= hi) &&
      parsedRanges.some(([lo, hi]) => 0x61 >= lo && 0x61 <= hi)
    ) {
      const srcFile = join(srcFilesDir, fileName);
      if (existsSync(srcFile)) {
        const destFileName = `${spec.id}-${fileName}`;
        copyIfChanged(srcFile, join(specimenDir, destFileName));
        specimenLatinFileName = destFileName;
        specimenLatinRule = `@font-face{font-family:"${spec.specimenLatinFamily}";font-style:normal;font-weight:${spec.weightRange};font-display:swap;unicode-range:U+0020-007E;src:url("./specimen/${destFileName}") format("woff2")}`;
      }
    }

    for (const cp of CJK_SHARED_PUNCT_CODEPOINTS) {
      if (parsedRanges.some(([lo, hi]) => cp >= lo && cp <= hi)) {
        const list = punctChunkMap.get(fileName) ?? [];
        if (!list.includes(cp)) list.push(cp);
        punctChunkMap.set(fileName, list);
      }
    }

    const cjkRanges = intersectRanges(parsedRanges, CJK_ALLOWED_BLOCKS);
    if (cjkRanges.length === 0) continue;

    const srcFile = join(srcFilesDir, fileName);
    if (!existsSync(srcFile)) continue;
    if (!copiedFiles.has(fileName)) {
      totalBytes += copyIfChanged(srcFile, join(destSubDir, fileName));
      copiedFiles.add(fileName);
    }

    cjkCssRules.push(
      `@font-face{font-family:"${spec.cssFamily}";font-style:normal;font-weight:${spec.weightRange};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(cjkRanges)};src:url("./cjk/${spec.id}/${fileName}") format("woff2")}`
    );
  }

  // Emit minimal locale-scoped shared CJK punctuation rules (— ‘ ’ “ ” …)
  const remainingPunct = new Set<number>(CJK_SHARED_PUNCT_CODEPOINTS);
  const rankedChunks = [...punctChunkMap.entries()].sort((a, b) => b[1].length - a[1].length);
  for (const [fileName, cps] of rankedChunks) {
    const covered = cps.filter((cp) => remainingPunct.has(cp));
    if (covered.length === 0) continue;
    for (const cp of covered) remainingPunct.delete(cp);
    const srcFile = join(srcFilesDir, fileName);
    if (!existsSync(srcFile)) continue;
    if (!copiedFiles.has(fileName)) {
      totalBytes += copyIfChanged(srcFile, join(destSubDir, fileName));
      copiedFiles.add(fileName);
    }
    const punctRanges = intersectRanges(
      covered.map((cp): Range => [cp, cp]),
      [[0x2014, 0x2026]]
    );
    punctCssRules.push(
      `@font-face{font-family:"${spec.punctFamily}";font-style:normal;font-weight:${spec.weightRange};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(punctRanges)};src:url("./cjk/${spec.id}/${fileName}") format("woff2")}`
    );
    punctFaces++;
    if (remainingPunct.size === 0) break;
  }

  // Clean stale files inside this preset subdirectory
  pruneStaleFiles(destSubDir, copiedFiles);

  const css = `${[...cjkCssRules, ...punctCssRules].join("\n")}\n`;
  writeTextIfChanged(join(FONTS_OUT_DIR, spec.outCssName), css);
  if (spec.aliasDefaultCss) {
    writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts-cjk.css"), css);
  }

  return {
    id: spec.id,
    sourceName: spec.sourceName,
    chunks: copiedFiles.size,
    bytes: totalBytes,
    cssBytes: Buffer.byteLength(css, "utf-8"),
    punctFaces,
    css,
    specimenLatinRule,
    specimenLatinFileName,
  };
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
  readonly presetCount: number;
}

export async function syncToneFonts(): Promise<SyncFontsSummary> {
  mkdirSync(FONTS_OUT_DIR, { recursive: true });

  // Remove legacy Geist binaries or obsolete split cache metadata if present
  for (const legacy of ["geist-variable.woff2", "geist-mono-variable.woff2", ".cjk-split-hash"]) {
    const legacyPath = join(FONTS_OUT_DIR, legacy);
    if (existsSync(legacyPath)) {
      rmSync(legacyPath, { force: true });
    }
  }

  let latinFiles = 0;
  let latinBytes = 0;
  let monoFiles = 0;
  let monoBytes = 0;
  const activeLatinFiles = new Set<string>();
  const activeMonoFiles = new Set<string>();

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
      activeMonoFiles.add(basename(spec.destRel));
    } else {
      latinFiles++;
      latinBytes += bytes;
      activeLatinFiles.add(basename(spec.destRel));
    }
  }

  // Prune any orphaned latin/ or mono/ font files from earlier releases
  pruneStaleFiles(join(FONTS_OUT_DIR, "latin"), activeLatinFiles);
  pruneStaleFiles(join(FONTS_OUT_DIR, "mono"), activeMonoFiles);

  const cjkDestDir = join(FONTS_OUT_DIR, "cjk");
  const specimenDestDir = join(FONTS_OUT_DIR, "specimen");
  mkdirSync(cjkDestDir, { recursive: true });
  mkdirSync(specimenDestDir, { recursive: true });

  const metricDecls = `size-adjust:${TONE_CJK_METRICS.sizeAdjust};ascent-override:${TONE_CJK_METRICS.ascentOverride};descent-override:${TONE_CJK_METRICS.descentOverride};line-gap-override:${TONE_CJK_METRICS.lineGapOverride}`;

  const builtPresets: BuiltCjkPresetStats[] = [];
  const activePresetIds = new Set<string>(CJK_PRESET_BUILDS.map((p) => p.id));

  for (const spec of CJK_PRESET_BUILDS) {
    builtPresets.push(buildCjkPreset(spec, cjkDestDir, specimenDestDir, metricDecls));
  }

  // Clean stale specimen Latin slices and emit isolated font-picker specimen stylesheet
  const activeSpecimenFiles = new Set(
    builtPresets.map((p) => p.specimenLatinFileName).filter((f): f is string => Boolean(f))
  );
  pruneStaleFiles(specimenDestDir, activeSpecimenFiles);
  const specimenLatinRules = [
    "/* Tone UI Font-Picker Native Latin Specimen Slices (loaded strictly on demand when Font Studio opens) */",
    ...builtPresets.map((p) => p.specimenLatinRule).filter((r): r is string => Boolean(r)),
  ];
  writeTextIfChanged(
    join(FONTS_OUT_DIR, "tone-fonts-specimen-latin.css"),
    `${specimenLatinRules.join("\n")}\n`
  );

  // Remove any stale flat CJK files (e.g., previous Noto Sans SC / IBM Plex Sans SC chunks)
  for (const entry of readdirSync(cjkDestDir)) {
    if (!activePresetIds.has(entry)) {
      rmSync(join(cjkDestDir, entry), { force: true, recursive: true });
    }
  }

  const defaultPreset = builtPresets.find((p) => p.id === "misans")!;
  const latinCss = renderToneLatinFontFacesCss(".");
  const allCss = `${latinCss}\n${defaultPreset.css}`;

  writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts.css"), latinCss);
  writeTextIfChanged(join(FONTS_OUT_DIR, "tone-fonts-all.css"), allCss);

  const totalCjkFiles = builtPresets.reduce((acc, p) => acc + p.chunks, 0);
  const totalCjkBytes = builtPresets.reduce((acc, p) => acc + p.bytes, 0);

  const manifest = {
    schema: "tone-fonts-v3",
    defaultCjkPreset: "misans",
    origin: TONE_FONT_CDN_ORIGIN,
    stylesheets: {
      latinAndMono: "/fonts/tone-fonts.css",
      cjk: "/fonts/tone-fonts-cjk.css",
      cjkPresets: {
        misans: "/fonts/tone-fonts-cjk-misans.css",
        harmony: "/fonts/tone-fonts-cjk-harmony.css",
        oppo: "/fonts/tone-fonts-cjk-oppo.css",
        system: null,
      },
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
        defaultPreset: "misans",
        presets: CJK_PRESET_BUILDS.map((spec) => {
          const stats = builtPresets.find((b) => b.id === spec.id)!;
          return {
            id: spec.id,
            cssFamily: spec.cssFamily,
            punctuationFamily: spec.punctFamily,
            source: spec.sourceName,
            npmPackage: spec.pkgName,
            attribution: spec.attribution,
            license: spec.license,
            weights: spec.weightRange,
            axes: ["wght"],
            metrics: TONE_CJK_METRICS,
            chunks: stats.chunks,
            bytes: stats.bytes,
            cssBytes: stats.cssBytes,
          };
        }),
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
      cjkFiles: totalCjkFiles,
      cjkBytes: totalCjkBytes,
      defaultCjkCssBytes: defaultPreset.cssBytes,
      punctFaces: defaultPreset.punctFaces,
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
    cjkFiles: totalCjkFiles,
    cjkBytes: totalCjkBytes,
    cjkCssBytes: defaultPreset.cssBytes,
    punctFaces: defaultPreset.punctFaces,
    presetCount: builtPresets.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void syncToneFonts().then((summary) => {
    console.log(
      `[sync-fonts] Built Tone UI static fonts: latin=${summary.latinFiles} (${(summary.latinBytes / 1024).toFixed(1)} KB), mono=${summary.monoFiles} (${(summary.monoBytes / 1024).toFixed(1)} KB), cjk=${summary.presetCount} presets / ${summary.cjkFiles} chunks (${(summary.cjkBytes / 1024 / 1024).toFixed(2)} MB), defaultCjkCss=${(summary.cjkCssBytes / 1024).toFixed(1)} KB, punctFaces=${summary.punctFaces}`
    );
  });
}
