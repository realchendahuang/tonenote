import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const REGISTRY_MODULES_DIR = path.join(REPO_ROOT, "registry/systems/brands/tone/modules");
const REGISTRY_STYLES_DIR = path.join(REPO_ROOT, "registry/systems/brands/tone/styles");
const TOKENS_CSS_PATH = path.join(REPO_ROOT, "registry/systems/brands/tone/tokens.css");
const WEB_SRC_DIR = path.join(REPO_ROOT, "apps/web/src");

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
    } else if (exts.some((ext) => entry.endsWith(ext)) && !entry.endsWith(".generated.ts")) {
      results.push(full);
    }
  }
  return results;
}

/**
 * Strip JS/TS/CSS comments while preserving newline counts so reported line numbers stay exact.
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

const RAW_TW_RADIUS_RE =
  /(?:^|[\s"'`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled|group-hover|peer-checked|before|after):)*rounded-(?:(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-)?(?:xs|sm|md|lg|xl|2xl|3xl|\[(?!0(?:px|rem)?\])\d+(?:\.\d+)?(?:px|rem)\]))(?=$|[\s"'`,;)])/g;

const INLINE_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])borderRadius\s*:\s*(?:["']((?!0(?:px|rem)?["']|1px["']|9999px["'])\d+(?:\.\d+)?(?:px|rem))["']|((?!0\b|1\b|9999\b)\d+(?:\.\d+)?)(?=\s*[,}\n]))/g;

const CSS_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])border-radius\s*:\s*((?!0(?:px|rem)?(?=\s*[;!}])|1px(?=\s*[;!}])|9999px(?=\s*[;!}]))\d+(?:\.\d+)?(?:px|rem))(?=\s*[;!}])/gi;

const ROUNDED_FULL_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled|group-hover|peer-checked):)*rounded-full(?=$|[\s"'`,;)])/;

const SQUARE_CIRCLE_EXPLICIT_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:size-(?:[0-9.]+|\[[^\]]+\])|aspect-square|tone-corner-round)(?=$|[\s"'`,;)])/;

const RECT_CAPSULE_SIGNAL_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:px-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|gap-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|w-auto|min-w-(?!0(?=$|[\s"'`,;)]))(?:[0-9.]+|\[[^\]]+\]))(?=$|[\s"'`,;)])/;

const WIDTH_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:max-)?w-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;)])/g;
const HEIGHT_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:max-)?h-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;)])/g;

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
    // Verified 1:1 circle (e.g. h-8 w-8, h-1.5 w-1.5, h-full w-full, w-5 max-h-5)
    return null;
  }

  if (widths.includes("full") && !heights.includes("full")) {
    return "w-full without h-full (use rounded-[var(--tone-radius-pill)])";
  }

  if (widths.length > 0 && heights.length > 0) {
    return `unequal dimensions w-${widths[0]} vs h-${heights[0]} (use rounded-[var(--tone-radius-pill)])`;
  }

  if (RECT_CAPSULE_SIGNAL_RE.test(classText)) {
    return "rectangular capsule signal px-/gap-/w-auto/min-w- without 1:1 circle sizing (use rounded-[var(--tone-radius-pill)])";
  }

  return null;
}

/**
 * Extract JSX `className="..."` / `className={...}` string chunks and CSS `@apply ...;` rules
 * along with their starting character offsets.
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

  // Match string literals (single/double) and template literal static chunks inside JSX/TS
  const strRe = /"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'|`([^`\\]*(?:\\.[^`\\]*)*)`/g;
  let m: RegExpExecArray | null;
  while ((m = strRe.exec(cleanSource)) !== null) {
    const raw = m[1] ?? m[2] ?? m[3] ?? "";
    if (!raw.includes("rounded")) continue;
    // Split template literals by `${...}` expressions so unrelated sibling classes don't mix
    if (m[3] !== undefined && raw.includes("${")) {
      const normalized = raw.replace(/\$\{[^}]*\}/g, " ");
      spans.push({ text: normalized, index: m.index + 1 });
    } else {
      spans.push({ text: raw, index: m.index + 1 });
    }
  }
  return spans;
}

describe("Permanent Apple G² Geometry Calibration & Zero-Miss Radius Gate", () => {
  it("enforces @supports (corner-shape: squircle) --tone-g2-scale optical compensation and capsule rules in tokens.css", () => {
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
    expect(tokensCss).toMatch(
      /\[class\*="tone-radius-pill"\][\s\S]*?corner-shape:\s*superellipse\(1\.06\)/
    );
    expect(tokensCss).toMatch(/\.rounded-full[\s\S]*?corner-shape:\s*round/);
  });

  it("bans raw Tailwind rectangular radii (rounded-{xs..3xl}, rounded-[Npx|Nrem]) across registry and apps/web/src", () => {
    const files = [
      ...collectFiles(REGISTRY_MODULES_DIR, [".ts", ".tsx"]),
      ...collectFiles(REGISTRY_STYLES_DIR, [".css"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx", ".css"], new Set(["__tests__", "i18n"])),
    ];

    const violations: string[] = [];
    for (const file of files) {
      const rel = path.relative(REPO_ROOT, file);
      if (rel.endsWith("01-tokens.generated.css")) continue;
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
      }
    }

    expect(violations, "Zero raw Tailwind rectangular radii allowed").toEqual([]);
  });

  it("bans raw inline borderRadius and CSS border-radius pixel literals outside token definitions", () => {
    const tsFiles = [
      ...collectFiles(REGISTRY_MODULES_DIR, [".ts", ".tsx"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx"], new Set(["__tests__", "i18n"])),
    ];
    const cssFiles = [
      ...collectFiles(REGISTRY_STYLES_DIR, [".css"]),
      ...collectFiles(path.join(WEB_SRC_DIR, "styles"), [".css"]),
    ];

    const violations: string[] = [];

    for (const file of tsFiles) {
      const rel = path.relative(REPO_ROOT, file);
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      INLINE_RAW_BORDER_RADIUS_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = INLINE_RAW_BORDER_RADIUS_RE.exec(clean)) !== null) {
        const line = lineNumberAt(clean, m.index);
        violations.push(`${rel}:${line} — raw inline borderRadius: ${m[1] ?? m[2]}`);
      }
    }

    for (const file of cssFiles) {
      const rel = path.relative(REPO_ROOT, file);
      if (rel.endsWith("01-tokens.generated.css") || rel.endsWith("02-base-typography.css")) {
        continue;
      }
      const clean = stripCommentsPreserveLines(readFileSync(file, "utf-8"));
      CSS_RAW_BORDER_RADIUS_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = CSS_RAW_BORDER_RADIUS_RE.exec(clean)) !== null) {
        const line = lineNumberAt(clean, m.index);
        violations.push(`${rel}:${line} — raw CSS border-radius: ${m[1]}`);
      }
    }

    expect(violations, "Zero raw pixel/rem border-radius literals allowed").toEqual([]);
  });

  it("bans non-circular rectangular rounded-full capsules across registry and apps/web/src", () => {
    const files = [
      ...collectFiles(REGISTRY_MODULES_DIR, [".ts", ".tsx"]),
      ...collectFiles(REGISTRY_STYLES_DIR, [".css"]),
      ...collectFiles(WEB_SRC_DIR, [".ts", ".tsx", ".css"], new Set(["__tests__", "i18n"])),
    ];

    const violations: string[] = [];
    for (const file of files) {
      const rel = path.relative(REPO_ROOT, file);
      if (rel.endsWith("01-tokens.generated.css")) continue;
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

  it("forbids mixing vendor pseudo-elements (::-moz- / ::-webkit-) with standard selectors in shared CSS rules", () => {
    const cssFiles = collectFiles(REGISTRY_STYLES_DIR, [".css"]);
    const violations: string[] = [];
    // Match selector headers right before `{` (outside @-rules)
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
});
