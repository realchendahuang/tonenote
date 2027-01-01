import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  isDirectExecution,
  pruneStaleFiles,
  writeBufferIfChanged,
  writeTextIfChanged,
} from "./_shared/fs.ts";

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

/** IBM Plex Mono Latin + Symbols range (excludes Cyrillic/Greek/CJK so Mono stays compact & 2ch CJK code alignment stays clean). */
export const IBM_PLEX_MONO_RANGE =
  "U+0000-024F, U+1E00-1EFF, U+2000-27FF, U+FB00-FB06, U+FEFF, U+FFFD";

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

function subtractCodepointsFromRanges(
  ranges: readonly Range[],
  excluded: ReadonlySet<number>
): Range[] {
  if (excluded.size === 0) return [...ranges];
  const out: Range[] = [];
  for (const [lo, hi] of ranges) {
    let segStart: number | null = null;
    for (let cp = lo; cp <= hi; cp++) {
      if (excluded.has(cp)) {
        if (segStart !== null) {
          out.push([segStart, cp - 1]);
          segStart = null;
        }
      } else if (segStart === null) {
        segStart = cp;
      }
    }
    if (segStart !== null) {
      out.push([segStart, hi]);
    }
  }
  return out;
}

function isAllowedCjkCodepoint(cp: number): boolean {
  for (const [lo, hi] of CJK_ALLOWED_BLOCKS) {
    if (cp >= lo && cp <= hi) return true;
  }
  return false;
}

function stripTopLevelComments(source: string): string {
  return source
    .replace(/^[ \t]*\/\*\*[\s\S]*?^[ \t]*\*\//gm, "")
    .replace(/^[ \t]*\/\*[\s\S]*?^[ \t]*\*\//gm, "")
    .replace(/^[ \t]*\/\/[^\n]*/gm, "");
}

function extractCjkCodepoints(text: string): Set<number> {
  const out = new Set<number>();
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (cp !== undefined && isAllowedCjkCodepoint(cp)) {
      out.add(cp);
    }
  }
  return out;
}

function walkTsSourcePaths(relPath: string): string[] {
  const abs = join(ROOT, relPath);
  if (!existsSync(abs)) return [];
  if (statSync(abs).isFile()) return [abs];
  const out: string[] = [];
  for (const entry of readdirSync(abs, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  )) {
    if (entry.name === "__tests__") continue;
    const childRel = join(relPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkTsSourcePaths(childRel));
    } else if (/\.(?:ts|tsx)$/.test(entry.name)) {
      out.push(join(ROOT, childRel));
    }
  }
  return out;
}

interface HotCjkTierSpec {
  readonly id: "home" | "catalog" | "editorial";
  readonly codepoints: readonly number[];
  readonly includePunct: boolean;
}

function collectCjkFromPaths(
  relPaths: readonly string[],
  exclude: ReadonlySet<number>
): Set<number> {
  const acc = new Set<number>();
  for (const rel of relPaths) {
    for (const abs of walkTsSourcePaths(rel)) {
      const cleaned = stripTopLevelComments(readFileSync(abs, "utf-8"));
      for (const cp of extractCjkCodepoints(cleaned)) {
        if (!exclude.has(cp)) acc.add(cp);
      }
    }
  }
  return acc;
}

/**
 * Deterministically extracts 3 strictly disjoint first-screen hot CJK tiers from source files:
 * - `home`: shell + `/zh/` homepage + Principles Essay + shared CJK punctuation (1 single CJK file on `/zh/`)
 * - `catalog`: `/zh/components`, `/zh/guidelines`, `/zh/ai`, `/zh/showcase` additional glyphs
 * - `editorial`: `/zh/comparisons*` + `/zh/about` additional glyphs
 */
function extractHotCjkTiers(): readonly HotCjkTierSpec[] {
  // Tier 1: Shell + Homepage + Principles Essay
  const homeSet = collectCjkFromPaths(
    [
      "apps/web/src/lib/i18n/zh.ts",
      "apps/web/src/routes/overview-page.tsx",
      "apps/web/src/components/system/principles-essay.tsx",
      "apps/web/src/components/system/principles",
      "apps/web/src/components/site/code.tsx",
    ],
    new Set()
  );
  // Extract rendered charter + principle names & rules from packages/core/src/principles.ts (omit long audit rationales)
  const principlesPath = join(ROOT, "packages/core/src/principles.ts");
  if (existsSync(principlesPath)) {
    const principlesSrc = stripTopLevelComments(readFileSync(principlesPath, "utf-8"));
    for (const match of principlesSrc.matchAll(
      /\b(?:zh|zhName|zhRule):\s*(?:"([^"]*)"|'([^']*)')/g
    )) {
      const val = match[1] ?? match[2] ?? "";
      for (const cp of extractCjkCodepoints(val)) homeSet.add(cp);
    }
  }

  // Tier 2: /components, /guidelines, /ai, /showcase (disjoint from Tier 1)
  const catalogSet = collectCjkFromPaths(
    [
      "apps/web/src/routes/components-page.tsx",
      "apps/web/src/components/site/docs-shell.tsx",
      "apps/web/src/components/site/content-shell.tsx",
      "apps/web/src/components/docs/catalog/core-entries.tsx",
      "apps/web/src/routes/ai-page.tsx",
      "apps/web/src/components/site/ai-progressive-stage.tsx",
      "apps/web/src/routes/system-page.tsx",
      "apps/web/src/components/system/system-topics.ts",
      "apps/web/src/components/system/system-shell.tsx",
      "apps/web/src/components/system/system-thumbnails.tsx",
      "apps/web/src/routes/showcase-page.tsx",
      "apps/web/src/data/showcase.ts",
    ],
    homeSet
  );
  const catalogIdxPath = join(ROOT, "apps/web/src/components/docs/catalog-index.ts");
  if (existsSync(catalogIdxPath)) {
    const catalogIdxSrc = stripTopLevelComments(readFileSync(catalogIdxPath, "utf-8"));
    for (const match of catalogIdxSrc.matchAll(/\b(?:nameZh|labelZh):\s*"([^"]+)"/g)) {
      for (const cp of extractCjkCodepoints(match[1] ?? "")) {
        if (!homeSet.has(cp)) catalogSet.add(cp);
      }
    }
  }

  // Tier 3: /comparisons*, /about (disjoint from Tier 1 & Tier 2)
  const homeAndCatalog = new Set<number>([...homeSet, ...catalogSet]);
  const editorialSet = collectCjkFromPaths(
    [
      "apps/web/src/routes/comparisons-page.tsx",
      "apps/web/src/routes/comparisons-genui-page.tsx",
      "apps/web/src/components/comparisons",
      "apps/web/src/lib/i18n/content/comparisons-schema.ts",
      "apps/web/src/routes/about-page.tsx",
      "apps/web/src/data/acknowledgments-i18n.ts",
    ],
    homeAndCatalog
  );

  return [
    { id: "home", codepoints: [...homeSet].sort((a, b) => a - b), includePunct: true },
    { id: "catalog", codepoints: [...catalogSet].sort((a, b) => a - b), includePunct: false },
    { id: "editorial", codepoints: [...editorialSet].sort((a, b) => a - b), includePunct: false },
  ];
}

interface HotSubsetTierResult {
  readonly id: HotCjkTierSpec["id"];
  readonly fileName: string;
  readonly bytes: number;
  readonly glyphCount: number;
  readonly unicodeRange: string;
  readonly hasAllPunct: boolean;
}

interface HotSubsetManifestCache {
  readonly version: number;
  readonly cacheKey: string;
  readonly monoBytes: Readonly<Record<string, number>>;
  readonly presets: Readonly<Record<string, readonly HotSubsetTierResult[]>>;
}

const HOT_SUBSET_PIPELINE_VERSION = 2;

interface PythonRunner {
  readonly cmd: string;
  readonly baseArgs: readonly string[];
}

function detectFontToolsRunner(): PythonRunner | null {
  const candidates: readonly PythonRunner[] = [
    { cmd: "python3", baseArgs: [] },
    {
      cmd: "uv",
      baseArgs: ["run", "--offline", "--with", "fonttools", "--with", "brotli", "python3"],
    },
    { cmd: "uv", baseArgs: ["run", "--with", "fonttools", "--with", "brotli", "python3"] },
  ];
  for (const runner of candidates) {
    try {
      execFileSync(runner.cmd, [...runner.baseArgs, "-c", "import fontTools, brotli"], {
        stdio: "ignore",
        timeout: 30_000,
      });
      return runner;
    } catch {
      // Try next runner
    }
  }
  return null;
}

const FONTTOOLS_SUBSET_SCRIPT = String.raw`
import hashlib, io, json, os, sys
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options

job = json.loads(sys.stdin.read())
result = {"mono": {}, "presets": {}}

# 1. Slim IBM Plex Mono weights to Latin + Symbols + all OpenType features (zero/ss03), stripping Cyrillic/Greek/Vietnamese
mono_unicodes = set(range(0x0000, 0x0250)) | set(range(0x1E00, 0x1F00)) | set(range(0x2000, 0x2800)) | set(range(0xFB00, 0xFB07)) | {0xFEFF, 0xFFFD}
for item in job.get("monoJobs", []):
    f = TTFont(item["src"])
    opts = Options()
    opts.layout_features = ["*"]
    opts.flavor = "woff2"
    sub = Subsetter(options=opts)
    sub.populate(unicodes=mono_unicodes)
    sub.subset(f)
    buf = io.BytesIO()
    f.save(buf)
    data = buf.getvalue()
    # Verify round-trip readability
    TTFont(io.BytesIO(data)).getBestCmap()
    os.makedirs(os.path.dirname(item["dest"]), exist_ok=True)
    if not os.path.exists(item["dest"]) or open(item["dest"], "rb").read() != data:
        with open(item["dest"], "wb") as fp:
            fp.write(data)
    result["mono"][os.path.basename(item["dest"])] = len(data)

# 2. Synthesize variable WOFF2 hot-glyph CJK tiers from the vendor's already-split slices
punct_cps = set(job.get("punctCodepoints", []))

def copy_glyph_recursive(src_font, gname, glyph_order, new_glyf, new_hmtx, new_vmtx, new_gvar, seen_map, slice_idx, preferred_name=None):
    key = (slice_idx, gname)
    if key in seen_map:
        return seen_map[key]
    target_name = preferred_name if preferred_name and preferred_name not in new_glyf else f"g{slice_idx}_{len(glyph_order)}"
    seen_map[key] = target_name
    glyph = src_font["glyf"][gname]
    if glyph.isComposite():
        import copy
        glyph = copy.deepcopy(glyph)
        for comp in glyph.components:
            comp.glyphName = copy_glyph_recursive(
                src_font, comp.glyphName, glyph_order, new_glyf, new_hmtx, new_vmtx, new_gvar, seen_map, slice_idx
            )
    glyph_order.append(target_name)
    new_glyf[target_name] = glyph
    new_hmtx[target_name] = src_font["hmtx"][gname]
    if new_vmtx is not None and "vmtx" in src_font and gname in src_font["vmtx"].metrics:
        new_vmtx[target_name] = src_font["vmtx"][gname]
    if new_gvar is not None and "gvar" in src_font and gname in src_font["gvar"].variations:
        new_gvar[target_name] = src_font["gvar"].variations[gname]
    return target_name

for preset in job.get("presetJobs", []):
    pid = preset["id"]
    slice_paths = preset["slicePaths"]
    dest_dir = preset["destDir"]
    os.makedirs(dest_dir, exist_ok=True)

    fonts = []
    cp_to_src = {}
    for idx, sp in enumerate(slice_paths):
        f = TTFont(sp)
        fonts.append(f)
        cmap = f.getBestCmap() or {}
        for cp, gname in cmap.items():
            if cp not in cp_to_src:
                cp_to_src[cp] = (idx, gname)

    base_path = preset["baseSlicePath"]
    preset_results = []
    for tier in preset["tiers"]:
        tier_id = tier["id"]
        req_cjk = [cp for cp in tier["codepoints"] if cp in cp_to_src]
        req_all = list(req_cjk)
        if tier.get("includePunct"):
            for cp in sorted(punct_cps):
                if cp in cp_to_src and cp not in req_all:
                    req_all.append(cp)
        req_all.sort()
        if not req_cjk:
            continue

        out = TTFont(base_path)
        notdef_glyf = out["glyf"][".notdef"]
        notdef_hmtx = out["hmtx"][".notdef"]
        notdef_vmtx = out["vmtx"][".notdef"] if "vmtx" in out else None
        notdef_gvar = out["gvar"].variations.get(".notdef") if "gvar" in out else None

        glyph_order = [".notdef"]
        new_glyf = {".notdef": notdef_glyf}
        new_hmtx = {".notdef": notdef_hmtx}
        new_vmtx = {".notdef": notdef_vmtx} if notdef_vmtx is not None else None
        new_gvar = ({".notdef": notdef_gvar} if notdef_gvar is not None else {}) if "gvar" in out else None
        new_cmap = {}
        seen_map = {}

        for cp in req_all:
            sidx, gname = cp_to_src[cp]
            src_font = fonts[sidx]
            new_name = copy_glyph_recursive(
                src_font, gname, glyph_order, new_glyf, new_hmtx, new_vmtx, new_gvar, seen_map, sidx, f"u{cp:04X}"
            )
            new_cmap[cp] = new_name

        for drop_tbl in ("GSUB", "GPOS", "GDEF"):
            if drop_tbl in out:
                del out[drop_tbl]

        out.setGlyphOrder(glyph_order)
        out["glyf"].glyphs = new_glyf
        out["glyf"].glyphOrder = glyph_order
        out["hmtx"].metrics = new_hmtx
        if new_vmtx is not None:
            out["vmtx"].metrics = new_vmtx
        if new_gvar is not None:
            out["gvar"].variations = new_gvar
        out["maxp"].numGlyphs = len(glyph_order)
        for sub in out["cmap"].tables:
            if sub.isUnicode():
                sub.cmap = {cp: gn for cp, gn in new_cmap.items() if (sub.format != 4 or cp <= 0xFFFF)}
        if "post" in out and out["post"].formatType == 2.0:
            out["post"].extraNames = []
            out["post"].mapping = {}

        buf = io.BytesIO()
        out.flavor = "woff2"
        out.save(buf)
        data = buf.getvalue()
        verify_cmap = TTFont(io.BytesIO(data)).getBestCmap() or {}

        digest8 = hashlib.sha256(data).hexdigest()[:8]
        fname = f"hot-{tier_id}.{digest8}.woff2"
        out_path = os.path.join(dest_dir, fname)
        if not os.path.exists(out_path) or open(out_path, "rb").read() != data:
            with open(out_path, "wb") as fp:
                fp.write(data)

        mapped_cjk = sorted(cp for cp in req_cjk if cp in verify_cmap)
        has_all_punct = bool(tier.get("includePunct")) and all(cp in verify_cmap for cp in punct_cps)
        # Format compact unicode-range string directly so manifest.json stays lean
        ranges = []
        for cp in mapped_cjk:
            if ranges and cp <= ranges[-1][1] + 1:
                ranges[-1][1] = cp
            else:
                ranges.append([cp, cp])
        ur_str = ",".join(
            f"U+{lo:04X}" if lo == hi else f"U+{lo:04X}-{hi:04X}"
            for lo, hi in ranges
        )
        preset_results.append({
            "id": tier_id,
            "fileName": fname,
            "bytes": len(data),
            "glyphCount": len(mapped_cjk),
            "unicodeRange": ur_str,
            "hasAllPunct": has_all_punct,
        })

    result["presets"][pid] = preset_results

sys.stdout.write(json.dumps(result))
`;

function computeSubsetCacheKey(
  tiers: readonly HotCjkTierSpec[],
  presetInputs: readonly { id: string; slices: readonly { file: string; size: number }[] }[],
  monoInputs: readonly { destRel: string; size: number }[]
): string {
  return createHash("sha256")
    .update(
      JSON.stringify({
        v: HOT_SUBSET_PIPELINE_VERSION,
        tiers,
        punct: CJK_SHARED_PUNCT_CODEPOINTS,
        presetInputs,
        monoInputs,
      })
    )
    .digest("hex")
    .slice(0, 24);
}

function tryLoadValidHotSubsetCache(
  expectedCacheKey: string,
  cjkRootDir: string
): HotSubsetManifestCache | null {
  const manifestPath = join(FONTS_OUT_DIR, "manifest.json");
  if (!existsSync(manifestPath)) return null;
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf-8")) as {
      hotSubsets?: HotSubsetManifestCache;
    };
    const cache = parsed.hotSubsets;
    if (
      !cache ||
      cache.version !== HOT_SUBSET_PIPELINE_VERSION ||
      cache.cacheKey !== expectedCacheKey
    ) {
      return null;
    }
    for (const [monoFile, expectedBytes] of Object.entries(cache.monoBytes ?? {})) {
      const p = join(FONTS_OUT_DIR, "mono", monoFile);
      if (!existsSync(p) || statSync(p).size !== expectedBytes) return null;
    }
    for (const [presetId, tiers] of Object.entries(cache.presets ?? {})) {
      for (const tier of tiers) {
        const p = join(cjkRootDir, presetId, tier.fileName);
        if (!existsSync(p) || statSync(p).size !== tier.bytes) return null;
      }
    }
    return cache;
  } catch {
    return null;
  }
}

function copyIfChanged(src: string, dest: string): number {
  const srcBuf = readFileSync(src);
  writeBufferIfChanged(dest, srcBuf);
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
  readonly hotTierCount: number;
  readonly hotBytes: number;
  readonly css: string;
  readonly specimenLatinRule: string | null;
  readonly specimenLatinFileName: string | null;
}

function listPresetSourceSlices(spec: CjkPresetBuildSpec): {
  pkgDir: string;
  wghtCssPath: string;
  srcFilesDir: string;
  rawCss: string;
  sliceFileNames: string[];
  baseSlicePath: string;
} {
  const pkgDir = join(NODE_MODULES, spec.pkgName);
  const wghtCssPath = join(pkgDir, "wght.css");
  const srcFilesDir = join(pkgDir, "files");
  if (!existsSync(wghtCssPath) || !existsSync(srcFilesDir)) {
    throw new Error(`[sync-fonts] Missing CJK font package ${spec.pkgName} at ${pkgDir}`);
  }
  const rawCss = readFileSync(wghtCssPath, "utf-8");
  const blocks = rawCss.split("@font-face").slice(1);
  const seen = new Set<string>();
  const sliceFileNames: string[] = [];
  for (const block of blocks) {
    const urlMatch = /url\(["']?\.\/files\/([^"')]+\.woff2)["']?\)/.exec(block);
    if (!urlMatch?.[1]) continue;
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
    if (!seen.has(fileName) && existsSync(join(srcFilesDir, fileName))) {
      seen.add(fileName);
      sliceFileNames.push(fileName);
    }
  }
  const baseFileName =
    sliceFileNames.find((f) => f.includes(".0.woff2") || f.includes("-005-")) ?? sliceFileNames[0];
  if (!baseFileName) {
    throw new Error(`[sync-fonts] No WOFF2 slices found for ${spec.pkgName}`);
  }
  return {
    pkgDir,
    wghtCssPath,
    srcFilesDir,
    rawCss,
    sliceFileNames,
    baseSlicePath: join(srcFilesDir, baseFileName),
  };
}

function buildCjkPreset(
  spec: CjkPresetBuildSpec,
  cjkRootDir: string,
  specimenDir: string,
  metricDecls: string,
  hotTiers: readonly HotSubsetTierResult[]
): BuiltCjkPresetStats {
  const { srcFilesDir, rawCss } = listPresetSourceSlices(spec);

  const destSubDir = join(cjkRootDir, spec.id);
  mkdirSync(destSubDir, { recursive: true });

  const cjkCssRules: string[] = [
    `/* Tone UI Curated CJK Preset (${spec.id}) — ${spec.sourceName} (${spec.attribution} · ${spec.license}) hot-glyph + frequency-clustered unicode-range variable slices */`,
  ];
  const punctCssRules: string[] = [];
  const copiedFiles = new Set<string>();
  let totalBytes = 0;
  let hotBytes = 0;
  let punctFaces = 0;
  let specimenLatinRule: string | null = null;
  let specimenLatinFileName: string | null = null;

  // 1. Emit compact first-screen hot-glyph tiers FIRST and record all covered CJK codepoints
  //    so fallback slices subtract them cleanly (100% disjoint unicode-range cascade).
  const hotExcludedCjk = new Set<number>();
  let hotPunctFileName: string | null = null;
  for (const tier of hotTiers) {
    const tierPath = join(destSubDir, tier.fileName);
    if (!existsSync(tierPath)) continue;
    const tierRanges = intersectRanges(
      parseUnicodeRangeString(tier.unicodeRange),
      CJK_ALLOWED_BLOCKS
    );
    if (tierRanges.length === 0) continue;
    for (const [lo, hi] of tierRanges) {
      for (let cp = lo; cp <= hi; cp++) hotExcludedCjk.add(cp);
    }
    copiedFiles.add(tier.fileName);
    totalBytes += tier.bytes;
    hotBytes += tier.bytes;
    cjkCssRules.push(
      `@font-face{font-family:"${spec.cssFamily}";font-style:normal;font-weight:${spec.weightRange};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(tierRanges)};src:url("./cjk/${spec.id}/${tier.fileName}") format("woff2")}`
    );
    if (tier.hasAllPunct && !hotPunctFileName) {
      hotPunctFileName = tier.fileName;
    }
  }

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

    const cjkRanges = subtractCodepointsFromRanges(
      intersectRanges(parsedRanges, CJK_ALLOWED_BLOCKS),
      hotExcludedCjk
    );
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

  // Emit minimal locale-scoped shared CJK punctuation rules (— ‘ ’ “ ” …).
  // When `hot-home` already bundles all 6 shared punctuation glyphs, reuse that exact same WOFF2 URL
  // so Chromium performs ZERO additional HTTP font request for CJK punctuation!
  if (hotPunctFileName) {
    const punctRanges = intersectRanges(
      CJK_SHARED_PUNCT_CODEPOINTS.map((cp): Range => [cp, cp]),
      [[0x2014, 0x2026]]
    );
    punctCssRules.push(
      `@font-face{font-family:"${spec.punctFamily}";font-style:normal;font-weight:${spec.weightRange};font-display:swap;${metricDecls};unicode-range:${formatUnicodeRange(punctRanges)};src:url("./cjk/${spec.id}/${hotPunctFileName}") format("woff2")}`
    );
    punctFaces = 1;
  } else {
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
    hotTierCount: hotTiers.length,
    hotBytes,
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
  readonly hotTierCount: number;
  readonly defaultHotBytes: number;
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

  const cjkDestDir = join(FONTS_OUT_DIR, "cjk");
  const specimenDestDir = join(FONTS_OUT_DIR, "specimen");
  mkdirSync(cjkDestDir, { recursive: true });
  mkdirSync(specimenDestDir, { recursive: true });

  // Validate all static font sources and build deterministic subsetting cache signature
  const monoSpecs = STATIC_FONT_COPIES.filter((s) => s.role === "mono");
  const latinSpecs = STATIC_FONT_COPIES.filter((s) => s.role !== "mono");
  for (const spec of STATIC_FONT_COPIES) {
    const src = join(NODE_MODULES, spec.srcRel);
    if (!existsSync(src)) {
      throw new Error(`[sync-fonts] Missing required font source file: ${src}`);
    }
  }

  const hotTiersSpec = extractHotCjkTiers();
  const presetSlicesMeta = CJK_PRESET_BUILDS.map((spec) => {
    const info = listPresetSourceSlices(spec);
    return {
      spec,
      info,
      slices: info.sliceFileNames.map((file) => ({
        file,
        size: statSync(join(info.srcFilesDir, file)).size,
      })),
    };
  });
  const monoInputs = monoSpecs.map((spec) => ({
    destRel: spec.destRel,
    size: statSync(join(NODE_MODULES, spec.srcRel)).size,
  }));
  const subsetCacheKey = computeSubsetCacheKey(
    hotTiersSpec,
    presetSlicesMeta.map((p) => ({ id: p.spec.id, slices: p.slices })),
    monoInputs
  );

  // Reuse verified cached hot CJK subsets & slim Mono weights if inputs are unchanged;
  // otherwise run fontTools subsetting (gracefully falling back if Python/fontTools unavailable).
  let subsetCache = tryLoadValidHotSubsetCache(subsetCacheKey, cjkDestDir);
  if (!subsetCache) {
    const runner = detectFontToolsRunner();
    if (runner) {
      const payload = {
        punctCodepoints: [...CJK_SHARED_PUNCT_CODEPOINTS],
        monoJobs: monoSpecs.map((spec) => ({
          src: join(NODE_MODULES, spec.srcRel),
          dest: join(FONTS_OUT_DIR, spec.destRel),
        })),
        presetJobs: presetSlicesMeta.map(({ spec, info }) => ({
          id: spec.id,
          destDir: join(cjkDestDir, spec.id),
          baseSlicePath: info.baseSlicePath,
          slicePaths: info.sliceFileNames.map((f) => join(info.srcFilesDir, f)),
          tiers: hotTiersSpec.map((t) => ({
            id: t.id,
            codepoints: [...t.codepoints],
            includePunct: t.includePunct,
          })),
        })),
      };
      const stdout = execFileSync(runner.cmd, [...runner.baseArgs, "-c", FONTTOOLS_SUBSET_SCRIPT], {
        input: JSON.stringify(payload),
        encoding: "utf-8",
        maxBuffer: 32 * 1024 * 1024,
        timeout: 180_000,
      });
      const parsed = JSON.parse(stdout) as {
        mono: Record<string, number>;
        presets: Record<string, HotSubsetTierResult[]>;
      };
      subsetCache = {
        version: HOT_SUBSET_PIPELINE_VERSION,
        cacheKey: subsetCacheKey,
        monoBytes: parsed.mono,
        presets: parsed.presets,
      };
    } else {
      console.warn(
        "[sync-fonts] Warning: python3+fontTools/brotli not found; falling back to un-subsetted vendor font slices."
      );
    }
  }

  let latinFiles = 0;
  let latinBytes = 0;
  let monoFiles = 0;
  let monoBytes = 0;
  const activeLatinFiles = new Set<string>();
  const activeMonoFiles = new Set<string>();

  for (const spec of latinSpecs) {
    const src = join(NODE_MODULES, spec.srcRel);
    const dest = join(FONTS_OUT_DIR, spec.destRel);
    const bytes = copyIfChanged(src, dest);
    latinFiles++;
    latinBytes += bytes;
    activeLatinFiles.add(basename(spec.destRel));
  }

  for (const spec of monoSpecs) {
    const fileName = basename(spec.destRel);
    const dest = join(FONTS_OUT_DIR, spec.destRel);
    const cachedMonoBytes = subsetCache?.monoBytes[fileName];
    const bytes =
      cachedMonoBytes !== undefined && existsSync(dest)
        ? cachedMonoBytes
        : copyIfChanged(join(NODE_MODULES, spec.srcRel), dest);
    monoFiles++;
    monoBytes += bytes;
    activeMonoFiles.add(fileName);
  }

  // Prune any orphaned latin/ or mono/ font files from earlier releases
  pruneStaleFiles(join(FONTS_OUT_DIR, "latin"), activeLatinFiles);
  pruneStaleFiles(join(FONTS_OUT_DIR, "mono"), activeMonoFiles);

  const metricDecls = `size-adjust:${TONE_CJK_METRICS.sizeAdjust};ascent-override:${TONE_CJK_METRICS.ascentOverride};descent-override:${TONE_CJK_METRICS.descentOverride};line-gap-override:${TONE_CJK_METRICS.lineGapOverride}`;

  const builtPresets: BuiltCjkPresetStats[] = [];
  const activePresetIds = new Set<string>(CJK_PRESET_BUILDS.map((p) => p.id));

  for (const spec of CJK_PRESET_BUILDS) {
    const presetHotTiers = subsetCache?.presets[spec.id] ?? [];
    builtPresets.push(
      buildCjkPreset(spec, cjkDestDir, specimenDestDir, metricDecls, presetHotTiers)
    );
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
            hotTiers: stats.hotTierCount,
            hotBytes: stats.hotBytes,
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
      defaultHotTiers: defaultPreset.hotTierCount,
      defaultHotBytes: defaultPreset.hotBytes,
    },
    ...(subsetCache ? { hotSubsets: subsetCache } : {}),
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
    hotTierCount: defaultPreset.hotTierCount,
    defaultHotBytes: defaultPreset.hotBytes,
  };
}

if (isDirectExecution(import.meta.url)) {
  const manifestPath = join(FONTS_OUT_DIR, "manifest.json");
  const stampDir = join(ROOT, ".tone");
  const stampPath = join(stampDir, "sync-fonts.stamp");
  const scriptStat = statSync(fileURLToPath(import.meta.url));
  const fastStamp = `${scriptStat.size}:${Math.floor(scriptStat.mtimeMs)}`;
  if (
    !process.argv.includes("--force") &&
    existsSync(manifestPath) &&
    existsSync(join(FONTS_OUT_DIR, "tone-fonts-all.css")) &&
    existsSync(stampPath) &&
    readFileSync(stampPath, "utf-8").trim() === fastStamp
  ) {
    console.log("[sync-fonts] Up-to-date (fast stamp hit); skipping font copy.");
  } else {
    void syncToneFonts().then((summary) => {
      mkdirSync(stampDir, { recursive: true });
      writeTextIfChanged(stampPath, `${fastStamp}\n`);
      console.log(
        `[sync-fonts] Built Tone UI static fonts: latin=${summary.latinFiles} (${(summary.latinBytes / 1024).toFixed(1)} KB), mono=${summary.monoFiles} (${(summary.monoBytes / 1024).toFixed(1)} KB), cjk=${summary.presetCount} presets / ${summary.cjkFiles} chunks (${(summary.cjkBytes / 1024 / 1024).toFixed(2)} MB), defaultHot=${summary.hotTierCount} tiers (${(summary.defaultHotBytes / 1024).toFixed(1)} KB), defaultCjkCss=${(summary.cjkCssBytes / 1024).toFixed(1)} KB, punctFaces=${summary.punctFaces}`
      );
    });
  }
}
