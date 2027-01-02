import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TONE_TOTAL_AUDIT_RULE_COUNT } from "../../../../packages/core/src/audit.ts";
import {
  deriveToneOklchTheme,
  TONE_RADIUS_PRESETS,
} from "../../../../packages/core/src/theme-engine.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const REGISTRY_TONE_DIR = path.join(REPO_ROOT, "registry/systems/brands/tone");
const REGISTRY_STYLES_DIR = path.join(REGISTRY_TONE_DIR, "styles");
const TOKENS_CSS_PATH = path.join(REGISTRY_TONE_DIR, "tokens.css");
const DESIGN_MD_PATH = path.join(REGISTRY_TONE_DIR, "DESIGN.md");
const WEB_SRC_DIR = path.join(REPO_ROOT, "apps/web/src");
const PACKAGES_CSS_SRC = path.join(REPO_ROOT, "packages/css/src");
const PACKAGES_VUE_SRC = path.join(REPO_ROOT, "packages/vue/src");
const PACKAGES_VANILLA_SRC = path.join(REPO_ROOT, "packages/vanilla/src");

const GENERATED_SKIP_FILES = new Set([
  "01-tokens.generated.css",
  "tokens.css",
  "primitives.tsx",
  "extensions.tsx",
]);

function collectFiles(
  dir: string,
  exts: readonly string[],
  skipDirNames: ReadonlySet<string> = new Set()
): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (skipDirNames.has(entry)) continue;
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectFiles(full, exts, skipDirNames));
    } else if (
      exts.some((ext) => entry.endsWith(ext)) &&
      !entry.endsWith(".generated.ts") &&
      !entry.endsWith(".test.ts") &&
      !entry.endsWith(".test.tsx") &&
      !entry.endsWith(".spec.ts") &&
      !GENERATED_SKIP_FILES.has(entry)
    ) {
      results.push(full);
    }
  }
  return results;
}

/**
 * Strip JS/TS/CSS/HTML comments while preserving newline counts so reported line numbers stay exact.
 */
function stripCommentsPreserveLines(source: string): string {
  let out = "";
  let i = 0;
  let quote: '"' | "'" | "`" | null = null;
  let escaped = false;
  while (i < source.length) {
    const ch = source[i]!;
    const next = source[i + 1];
    if (quote) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === quote) {
        quote = null;
      }
      i++;
      continue;
    }
    if (ch === "<" && next === "!" && source.slice(i, i + 4) === "<!--") {
      out += "    ";
      i += 4;
      while (i < source.length) {
        if (source.slice(i, i + 3) === "-->") {
          out += "   ";
          i += 3;
          break;
        }
        out += source[i] === "\n" ? "\n" : " ";
        i++;
      }
      continue;
    }
    if (ch === "/" && next === "/") {
      out += "  ";
      i += 2;
      while (i < source.length && source[i] !== "\n") {
        out += " ";
        i++;
      }
      continue;
    }
    if (ch === "/" && next === "*") {
      out += "  ";
      i += 2;
      while (i < source.length) {
        if (source[i] === "*" && source[i + 1] === "/") {
          out += "  ";
          i += 2;
          break;
        }
        out += source[i] === "\n" ? "\n" : " ";
        i++;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
    }
    out += ch;
    i++;
  }
  return out;
}

function lineNumberAt(src: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index && i < src.length; i++) {
    if (src[i] === "\n") line++;
  }
  return line;
}

// Catches raw Tailwind radii including arbitrary variant prefixes (e.g. data-[...]:rounded-md, [&>div]:rounded-lg, first:rounded-l-md) and rounded-4xl
const RAW_TW_RADIUS_RE =
  /(?:^|[\s"'`:!(])((?:(?:[A-Za-z0-9_[\]=/.>-]+):)*rounded-(?:(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-)?(?:xs|sm|md|lg|xl|2xl|3xl|4xl|\[(?!0(?:px|rem)?\])\d+(?:\.\d+)?(?:px|rem|%)\]))(?=$|[\s"'`,;})])/g;

// Catches bare Tailwind `rounded` (`border-radius: 0.25rem`) inside utility class strings
const BARE_TW_ROUNDED_RE =
  /(?:^|[\s"'`:!(])((?:(?:[A-Za-z0-9_[\]=/.>-]+):)*rounded)(?=$|[\s"'`,;})])/g;

// Catches inline JS borderRadius + physical/logical corner radius properties with raw pixel/rem/number literals
const INLINE_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])border(?:Top|Bottom|Start|End)?(?:Left|Right|Start|End)?Radius\s*:\s*(?:["']((?!0(?:px|rem)?["']|1px["']|9999px["'])\d+(?:\.\d+)?(?:px|rem))["']|((?!0\b|1\b|9999\b)\d+(?:\.\d+)?)(?=\s*[,}\n]))/g;

// Catches CSS border-radius & corner properties with single or multi-value raw px/rem literals (excluding 0/1px/2px/9999px)
const CSS_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])border(?:-(?:top|bottom|start|end)-(?:left|right|start|end))?-radius\s*:\s*([^;{}!\n]+?)(?=\s*[;!}\n])/gi;

const CSS_VALUE_HAS_RAW_PX_RE =
  /(?<![A-Za-z0-9_-])(?!0(?:px|rem)?\b|1px\b|2px\b|9999px\b)\d+(?:\.\d+)?(?:px|rem)\b/i;

const ROUNDED_FULL_RE =
  /(?:^|[\s"'`:!(])(?:(?:[A-Za-z0-9_[\]=/.>-]+):)*rounded-full(?=$|[\s"'`,;})])/;

const SQUARE_CIRCLE_EXPLICIT_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:size-(?:[0-9.]+|\[[^\]]+\])|aspect-square|tone-corner-round)(?=$|[\s"'`,;})])/;

const RECT_CAPSULE_SIGNAL_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:p[xlrse]?-(?!0(?=$|[\s"'`,;})])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|gap-(?!0(?=$|[\s"'`,;})])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|w-auto|min-w-(?!0(?=$|[\s"'`,;})]))(?:[0-9.]+|\[[^\]]+\]))(?=$|[\s"'`,;})])/;

const WIDTH_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:max-)?w-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;})])/g;
const HEIGHT_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:max-)?h-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;})])/g;

function extractDimensionTokens(classText: string, re: RegExp): string[] {
  const out: string[] = [];
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(classText)) !== null) {
    out.push(m[1]!);
  }
  return out;
}

function classifyRoundedFullViolation(classText: string): string | null {
  if (!ROUNDED_FULL_RE.test(classText)) return null;
  if (SQUARE_CIRCLE_EXPLICIT_RE.test(classText)) return null;

  const widths = extractDimensionTokens(classText, WIDTH_TOKEN_RE);
  const heights = extractDimensionTokens(classText, HEIGHT_TOKEN_RE);
  const hasMatchingSquarePair = widths.some((w) => heights.includes(w));

  if (hasMatchingSquarePair) {
    return null;
  }

  if (widths.includes("full") && !heights.includes("full")) {
    return "w-full without h-full (use rounded-[var(--tone-radius-pill)])";
  }

  if (widths.length > 0 && heights.length > 0) {
    return `unequal dimensions w-${widths[0]} vs h-${heights[0]} (use rounded-[var(--tone-radius-pill)])`;
  }

  if (RECT_CAPSULE_SIGNAL_RE.test(classText)) {
    return "rectangular capsule signal px-/pl-/pr-/gap-/w-auto/min-w- without 1:1 circle sizing (use rounded-[var(--tone-radius-pill)])";
  }

  return null;
}

function looksLikeUtilityClassString(text: string): boolean {
  return /(?:^|\s)(?:flex|inline-flex|grid|block|inline-block|relative|absolute|fixed|sticky|overflow-|bg-|border|text-|px-|py-|p-|h-|w-|size-|items-|justify-|gap-|shadow-|tone-)/.test(
    text
  );
}

/**
 * Extract JSX/Vue className/class string literals, `toneCn(...)`/`cn(...)` combined chunks,
 * and CSS `@apply ...;` rules with starting character offsets.
 */
function extractClassSpans(
  cleanSource: string,
  isCss: boolean
): Array<{ text: string; index: number }> {
  const spans: Array<{ text: string; index: number }> = [];
  if (isCss) {
    const applyRe = /@apply\s+([^;{}]+);/g;
    let m: RegExpExecArray | null;
    while ((m = applyRe.exec(cleanSource)) !== null) {
      spans.push({ text: m[1]!, index: m.index });
    }
    return spans;
  }

  const strRe = /"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'|`([^`\\]*(?:\\.[^`\\]*)*)`/g;
  let m: RegExpExecArray | null;
  while ((m = strRe.exec(cleanSource)) !== null) {
    const raw = m[1] ?? m[2] ?? m[3] ?? "";
    if (!raw.includes("rounded")) continue;
    if (m[3] !== undefined && raw.includes("${")) {
      const normalized = raw.replace(/\$\{[^}]*\}/g, " ");
      spans.push({ text: normalized, index: m.index + 1 });
    } else {
      spans.push({ text: raw, index: m.index + 1 });
    }
  }
  return spans;
}

describe("Permanent Apple G² Geometry Calibration & Zero-Miss Full-Repo Gate", () => {
  it("enforces @supports (corner-shape: squircle) --tone-g2-scale compensation, rounded-[inherit] inheritance, and capsule/circle rules in tokens.css", () => {
    const tokensCss = readFileSync(TOKENS_CSS_PATH, "utf-8");

    expect(tokensCss).toMatch(/@supports\s*\(corner-shape:\s*squircle\)/);
    expect(tokensCss).toMatch(/--tone-g2-scale:\s*1\.55/);
    expect(tokensCss).toMatch(/--tone-g2-scale:\s*1\.35/);
    expect(tokensCss).toMatch(/--tone-g2-scale:\s*1\.65/);
    expect(tokensCss).toMatch(/--tone-g2-scale:\s*1\.75/);
    expect(tokensCss).toMatch(/--tone-radius-sm:\s*calc\(6px\s*\*\s*var\(--tone-g2-scale\)\)/);
    expect(tokensCss).toMatch(/--tone-radius-md:\s*calc\(10px\s*\*\s*var\(--tone-g2-scale\)\)/);
    expect(tokensCss).toMatch(/--tone-radius-lg:\s*calc\(16px\s*\*\s*var\(--tone-g2-scale\)\)/);
    expect(tokensCss).toMatch(/--tone-radius-xl:\s*calc\(22px\s*\*\s*var\(--tone-g2-scale\)\)/);
    expect(tokensCss).toMatch(
      /--tone-radius-concentric:[\s\S]*?var\(--tone-parent-pad,\s*6px\)\s*\*\s*var\(--tone-g2-scale,\s*1\)/
    );
    expect(tokensCss).toMatch(/\[class\*="rounded-\[inherit\]"\][\s\S]*?corner-shape:\s*inherit/);
    expect(tokensCss).toMatch(
      /\[class\*="tone-radius-pill"\][\s\S]*?corner-shape:\s*superellipse\(1\.06\)/
    );
    expect(tokensCss).toMatch(/\.rounded-full[\s\S]*?corner-shape:\s*round/);
  });

  it("enforces G² optical compensation inside deriveToneOklchTheme().css across all 5 radius presets so Theme Studio / applyToneTheme never collapses radii", () => {
    const expectedScale: Record<string, string> = {
      none: "1",
      sm: "1.35",
      md: "1.55",
      lg: "1.65",
      full: "1.75",
    };

    for (const preset of TONE_RADIUS_PRESETS) {
      const derived = deriveToneOklchTheme({ accent: "cobalt", radius: preset.id });
      expect(
        derived.css,
        `preset "${preset.id}" must emit @supports (corner-shape: squircle)`
      ).toMatch(/@supports\s*\(corner-shape:\s*squircle\)/);
      expect(
        derived.css,
        `preset "${preset.id}" must emit --tone-g2-scale: ${expectedScale[preset.id]}`
      ).toContain(`--tone-g2-scale: ${expectedScale[preset.id]};`);
      if (preset.id === "none") {
        expect(derived.css).toContain("--tone-radius-md: 0px;");
      } else {
        expect(derived.css).toContain(
          `--tone-radius-md: calc(${preset.md} * var(--tone-g2-scale));`
        );
      }
    }
  });

  it("bans raw Tailwind rectangular radii (including bare rounded, rounded-4xl, arbitrary variants) across entire registry, apps/web/src, and packages", () => {
    const files = [
      ...collectFiles(REGISTRY_TONE_DIR, [".ts", ".tsx", ".css"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx", ".css"], new Set(["__tests__", "i18n"])),
      ...collectFiles(PACKAGES_CSS_SRC, [".css"], new Set(["__tests__"])),
      ...collectFiles(PACKAGES_VUE_SRC, [".ts", ".tsx", ".vue", ".css"], new Set(["__tests__"])),
      ...collectFiles(PACKAGES_VANILLA_SRC, [".ts", ".tsx", ".css"], new Set(["__tests__"])),
    ];

    const violations: string[] = [];
    for (const file of files) {
      const rel = path.relative(REPO_ROOT, file);
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      const isCss = file.endsWith(".css");
      const spans = extractClassSpans(clean, isCss);
      for (const span of spans) {
        RAW_TW_RADIUS_RE.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = RAW_TW_RADIUS_RE.exec(span.text)) !== null) {
          const line = lineNumberAt(clean, span.index + m.index);
          violations.push(`${rel}:${line} — raw Tailwind radius "${m[1]}"`);
        }
        if (looksLikeUtilityClassString(span.text)) {
          BARE_TW_ROUNDED_RE.lastIndex = 0;
          let bm: RegExpExecArray | null;
          while ((bm = BARE_TW_ROUNDED_RE.exec(span.text)) !== null) {
            const line = lineNumberAt(clean, span.index + bm.index);
            violations.push(`${rel}:${line} — bare raw Tailwind "${bm[1]}" (use --tone-radius-*)`);
          }
        }
      }
    }

    expect(violations, "Zero raw Tailwind rectangular radii allowed across monorepo").toEqual([]);
  });

  it("bans raw inline border*Radius and CSS border-*-radius pixel literals (single & multi-value) outside token definitions", () => {
    const tsFiles = [
      ...collectFiles(REGISTRY_TONE_DIR, [".ts", ".tsx"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx"], new Set(["__tests__", "i18n"])),
      ...collectFiles(PACKAGES_VUE_SRC, [".ts", ".tsx", ".vue"], new Set(["__tests__"])),
      ...collectFiles(PACKAGES_VANILLA_SRC, [".ts", ".tsx"], new Set(["__tests__"])),
    ];
    const cssFiles = [
      ...collectFiles(REGISTRY_STYLES_DIR, [".css"]),
      ...collectFiles(WEB_SRC_DIR, [".css"], new Set(["__tests__", "i18n"])),
      ...collectFiles(PACKAGES_CSS_SRC, [".css"], new Set(["__tests__"])),
    ];

    const violations: string[] = [];

    for (const file of tsFiles) {
      const rel = path.relative(REPO_ROOT, file);
      // cover.tsx renders standalone outside pack CSS scope (validate-registry forbids var(--*) in covers),
      // so it uses explicit inline G² cornerShape + compensated pixel radii.
      if (rel === "registry/systems/brands/tone/cover.tsx") continue;
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      INLINE_RAW_BORDER_RADIUS_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = INLINE_RAW_BORDER_RADIUS_RE.exec(clean)) !== null) {
        const line = lineNumberAt(clean, m.index);
        violations.push(`${rel}:${line} — raw inline border*Radius: ${m[1] ?? m[2]}`);
      }
    }

    for (const file of cssFiles) {
      const rel = path.relative(REPO_ROOT, file);
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      CSS_RAW_BORDER_RADIUS_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = CSS_RAW_BORDER_RADIUS_RE.exec(clean)) !== null) {
        const rawVal = m[1]!.trim();
        // Allow G²-scaled concentric calculations referencing --tone-radius-* & --tone-g2-scale
        if (rawVal.includes("--tone-radius-") && rawVal.includes("--tone-g2-scale")) {
          continue;
        }
        // Allow var(--tone-radius-*, <fallback>) expressions — the fallback is only for token-less hosts
        const strippedVars = rawVal.replace(/var\([^)]*\)/g, "");
        if (CSS_VALUE_HAS_RAW_PX_RE.test(strippedVars)) {
          const line = lineNumberAt(clean, m.index);
          violations.push(`${rel}:${line} — raw CSS border-radius: ${rawVal}`);
        }
      }
    }

    expect(violations, "Zero raw pixel/rem border-radius literals allowed").toEqual([]);
  });

  it("bans non-circular rectangular rounded-full capsules across entire registry, apps/web/src, and packages", () => {
    const files = [
      ...collectFiles(REGISTRY_TONE_DIR, [".ts", ".tsx", ".css"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx", ".css"], new Set(["__tests__", "i18n"])),
      ...collectFiles(PACKAGES_VUE_SRC, [".ts", ".tsx", ".vue"], new Set(["__tests__"])),
      ...collectFiles(PACKAGES_VANILLA_SRC, [".ts", ".tsx"], new Set(["__tests__"])),
    ];

    const violations: string[] = [];
    for (const file of files) {
      const rel = path.relative(REPO_ROOT, file);
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      const isCss = file.endsWith(".css");
      const spans = extractClassSpans(clean, isCss);
      for (const span of spans) {
        const reason = classifyRoundedFullViolation(span.text);
        if (reason) {
          const line = lineNumberAt(clean, span.index);
          violations.push(`${rel}:${line} — ${reason} ("${span.text.trim().slice(0, 90)}")`);
        }
      }
    }

    expect(violations, "Reserve rounded-full strictly for 1:1 true circles").toEqual([]);
  });

  it("enforces --tone-g2-scale compensation on every --tone-radius-concentric padding subtraction across registry", () => {
    const files = collectFiles(REGISTRY_TONE_DIR, [".ts", ".tsx", ".css"]);
    const violations: string[] = [];
    // Match CSS `--tone-radius-concentric: ...;` or TS `"--tone-radius-concentric": "..."`
    const cssConcentricRe = /--tone-radius-concentric\s*:\s*([^;{}]+);/g;
    const tsConcentricRe =
      /["']--tone-radius-concentric["']\s*:\s*(?:"([^"]+)"|'([^']+)'|`([^`]+)`)/g;

    for (const file of files) {
      const rel = path.relative(REPO_ROOT, file);
      // Nominal (non-@supports) fallback definitions inside 02-base-typography.css are overridden by its @supports block
      if (rel.endsWith("02-base-typography.css")) continue;
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      const re = file.endsWith(".css") ? cssConcentricRe : tsConcentricRe;
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(clean)) !== null) {
        const expr = m[1] ?? m[2] ?? m[3] ?? "";
        if (!expr.includes("calc(") || !expr.includes("-")) continue;
        if (!expr.includes("--tone-g2-scale")) {
          const line = lineNumberAt(clean, m.index);
          violations.push(
            `${rel}:${line} — uncompensated --tone-radius-concentric subtraction missing "* var(--tone-g2-scale, 1)"`
          );
        }
      }
    }

    expect(
      violations,
      "All concentric inner radius subtractions must scale padding by --tone-g2-scale"
    ).toEqual([]);
  });

  it("forbids mixing vendor pseudo-elements (::-moz- / ::-webkit-) with standard selectors in shared CSS rules", () => {
    const cssFiles = [
      ...collectFiles(REGISTRY_STYLES_DIR, [".css"]),
      ...collectFiles(PACKAGES_CSS_SRC, [".css"], new Set(["__tests__"])),
    ];
    const violations: string[] = [];
    const ruleHeaderRe = /(?:^|[{}])\s*([^@{}][^{}]*?)\s*\{/g;
    for (const file of cssFiles) {
      const rel = path.relative(REPO_ROOT, file);
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      ruleHeaderRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = ruleHeaderRe.exec(clean)) !== null) {
        const header = m[1]!.trim();
        if (!header.includes(",")) continue;
        const parts = header
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const hasMoz = parts.some((p) => /::-moz-/.test(p));
        const hasNonMoz = parts.some((p) => !/::-moz-/.test(p));
        if (hasMoz && hasNonMoz) {
          const line = lineNumberAt(clean, m.index);
          violations.push(
            `${rel}:${line} — mixed ::-moz- and non-moz selectors in one rule (invalidates entire rule in Blink)`
          );
        }
      }
    }
    expect(violations, "Isolate ::-moz- pseudo-element rules from standard selectors").toEqual([]);
  });

  it("enforces zero constitution drift in DESIGN.md against live audit rule count and G² spec", () => {
    const designMd = readFileSync(DESIGN_MD_PATH, "utf-8");

    expect(
      designMd,
      `DESIGN.md must cite live TONE_TOTAL_AUDIT_RULE_COUNT (${TONE_TOTAL_AUDIT_RULE_COUNT})`
    ).toMatch(new RegExp(`\\b${TONE_TOTAL_AUDIT_RULE_COUNT}\\b`));
    expect(designMd, "DESIGN.md must not retain stale 52-rule audit counts").not.toMatch(
      /\b52\s+(?:automated checks|Rules)\b|\b52-Rule\b/i
    );
    expect(designMd, "DESIGN.md must document --tone-g2-scale compensation").toContain(
      "--tone-g2-scale"
    );
    expect(designMd, "DESIGN.md must document @supports (corner-shape: squircle)").toContain(
      "@supports (corner-shape: squircle)"
    );
    expect(designMd, "DESIGN.md must document TONE-VIS-G2 runtime rule").toContain("TONE-VIS-G2");
    expect(
      designMd,
      "DESIGN.md must document rounded-[inherit] corner-shape inheritance"
    ).toContain("rounded-[inherit]");
  });
});
