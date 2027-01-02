import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { auditBrandComplianceRules, deriveToneOklchTheme } from "@tonenote/core";
import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../../../..");
const webSrcDir = resolve(repoRoot, "apps/web/src");
const toneBrandDir = resolve(repoRoot, "registry/systems/brands/tone");
const tokensCssPath = resolve(toneBrandDir, "tokens.css");

function walkSourceFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "__tests__" || entry.name === "node_modules") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkSourceFiles(full, acc);
    } else if (/\.(tsx?|css)$/.test(entry.name) && !entry.name.endsWith(".gen.ts")) {
      acc.push(full);
    }
  }
  return acc;
}

function stripComments(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, (block) => block.replace(/[^\n]/g, " "))
    .replace(/(?<![:\\])\/\/[^\n]*/g, " ");
}

function stripIgnoredComplianceBlocks(input: string): string {
  return input.replace(
    /\/\*\s*tone-compliance-ignore:start\s*\*\/[\s\S]*?\/\*\s*tone-compliance-ignore:end\s*\*\//g,
    (block) => block.replace(/[^\n]/g, " ")
  );
}

/**
 * Deterministic brace- and quote-aware JSX opening-tag scanner (handles arbitrary nested JSX expressions).
 */
function findJsxOpeningTags(
  source: string,
  tagNames: readonly string[]
): Array<{ tag: string; index: number }> {
  const results: Array<{ tag: string; index: number }> = [];
  const startRe = new RegExp(`<(${tagNames.join("|")})(?=[\\s/>])`, "g");
  let m: RegExpExecArray | null;
  while ((m = startRe.exec(source)) !== null) {
    let i = m.index + m[0].length;
    let braceDepth = 0;
    let quote: '"' | "'" | "`" | null = null;
    while (i < source.length) {
      const ch = source[i]!;
      if (quote) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
      } else if (ch === "{") {
        braceDepth++;
      } else if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
      } else if (ch === ">" && braceDepth === 0) {
        results.push({ tag: source.slice(m.index, i + 1), index: m.index });
        break;
      }
      i++;
    }
  }
  return results;
}

/**
 * Extracts full `className=...` attribute values (quoted literals, template literals, and arbitrary `{...}` expressions
 * including `[...].join(" ")` arrays and ternaries).
 */
function findClassNameExpressions(source: string): Array<{ expr: string; index: number }> {
  const results: Array<{ expr: string; index: number }> = [];
  const attrRe = /\bclassName\s*=\s*/g;
  let m: RegExpExecArray | null;
  while ((m = attrRe.exec(source)) !== null) {
    const valStart = m.index + m[0].length;
    const first = source[valStart];
    if (first === '"' || first === "'") {
      let i = valStart + 1;
      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
          continue;
        }
        if (source[i] === first) {
          results.push({ expr: source.slice(valStart, i + 1), index: m.index });
          break;
        }
        i++;
      }
    } else if (first === "{") {
      let i = valStart + 1;
      let depth = 1;
      let quote: '"' | "'" | "`" | null = null;
      while (i < source.length && depth > 0) {
        const ch = source[i]!;
        if (quote) {
          if (ch === "\\") {
            i += 2;
            continue;
          }
          if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          quote = ch;
        } else if (ch === "{") {
          depth++;
        } else if (ch === "}") {
          depth--;
          if (depth === 0) {
            results.push({ expr: source.slice(valStart, i + 1), index: m.index });
            break;
          }
        }
        i++;
      }
    }
  }
  return results;
}

/**
 * Extracts top-level styling attributes (`className`, `class`, `style`, `fontSize`, `font-size`)
 * per JSX/HTML opening tag, ignoring nested JSX elements passed via unrelated props.
 */
function extractJsxTagStylingBlocks(source: string): Array<{ text: string; index: number }> {
  const results: Array<{ text: string; index: number }> = [];
  const startRe = /<([A-Za-z][A-Za-z0-9.]*)(?=[\s/>])/g;
  let m: RegExpExecArray | null;
  while ((m = startRe.exec(source)) !== null) {
    let i = m.index + m[0].length;
    let braceDepth = 0;
    let quote: '"' | "'" | "`" | null = null;
    const parts: string[] = [];

    while (i < source.length) {
      const ch = source[i]!;
      if (quote) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
        i++;
        continue;
      }
      if (ch === "{") {
        braceDepth++;
        i++;
        continue;
      }
      if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
        i++;
        continue;
      }
      if (ch === ">" && braceDepth === 0) {
        if (parts.length > 0) {
          results.push({ text: parts.join(" "), index: m.index });
        }
        break;
      }
      if (braceDepth === 0) {
        const prev = i > 0 ? source[i - 1]! : "";
        if (/[\s/]/.test(prev)) {
          const rest = source.slice(i);
          const attrMatch = /^(?:className|class|style|fontSize|font-size)\s*=\s*/.exec(rest);
          if (attrMatch) {
            const attrStart = i;
            let j = i + attrMatch[0].length;
            const first = source[j];
            if (first === '"' || first === "'") {
              j++;
              while (j < source.length) {
                if (source[j] === "\\") {
                  j += 2;
                  continue;
                }
                if (source[j] === first) {
                  j++;
                  break;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
            if (first === "{") {
              j++;
              let depth = 1;
              let q: '"' | "'" | "`" | null = null;
              while (j < source.length && depth > 0) {
                const c = source[j]!;
                if (q) {
                  if (c === "\\") {
                    j += 2;
                    continue;
                  }
                  if (c === q) q = null;
                } else if (c === '"' || c === "'" || c === "`") {
                  q = c;
                } else if (c === "{") {
                  depth++;
                } else if (c === "}") {
                  depth--;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
          }
        }
      }
      i++;
    }
  }
  return results;
}

const sourceFiles = walkSourceFiles(webSrcDir);
const toneModuleTsxFiles = walkSourceFiles(resolve(toneBrandDir, "modules")).filter((file) =>
  file.endsWith(".tsx")
);
const toneSourceFiles = [
  ...walkSourceFiles(resolve(toneBrandDir, "modules")),
  ...walkSourceFiles(resolve(toneBrandDir, "examples")),
  resolve(toneBrandDir, "cover.tsx"),
  resolve(toneBrandDir, "showcase.tsx"),
];
const tokensCss = readFileSync(tokensCssPath, "utf-8");
const definedToneVars = new Set(
  [...tokensCss.matchAll(/(--tone-[a-z0-9-]+)\s*:/g)].map((m) => m[1])
);

describe("Tone UI Official Website Self-Compliance (apps/web/src)", () => {
  it("passes Tone UI RFC 2119 auditBrandComplianceRules across all site source files", () => {
    const failures: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file).replace(/\\/g, "/");
      const raw = stripIgnoredComplianceBlocks(readFileSync(file, "utf-8"));
      const isCss = file.endsWith(".css");
      const result = auditBrandComplianceRules({
        slug: "tone",
        filePath: rel,
        css: isCss ? raw : undefined,
        code: isCss ? undefined : raw,
        declaredVars: definedToneVars,
      });

      if (result.violations.length > 0) {
        failures.push(
          `${rel}: ${result.violations.map((v) => `[${v.ruleId}/${v.level}] ${v.pattern}`).join(", ")}`
        );
      }
    }

    expect(failures).toEqual([]);
  });

  it("enforces Dogfood-Only zero MUST violations (TONE-001..TONE-023) across all Tone UI modules", () => {
    const failures: string[] = [];
    expect(toneModuleTsxFiles.length).toBeGreaterThanOrEqual(100);

    for (const file of toneModuleTsxFiles) {
      const rel = relative(repoRoot, file).replace(/\\/g, "/");
      const raw = readFileSync(file, "utf-8");
      const result = auditBrandComplianceRules({
        slug: "tone",
        filePath: rel,
        code: raw,
        declaredVars: definedToneVars,
      });
      const mustViolations = result.violations.filter((v) => v.level === "MUST");
      if (mustViolations.length > 0) {
        failures.push(
          `${rel}: ${mustViolations.map((v) => `[${v.ruleId}] ${v.pattern}`).join(", ")}`
        );
      }
    }

    expect(failures).toEqual([]);
  });

  it("enforces Dogfood-Only zero MUST violations (TONE-001..TONE-023) across all apps/web/src files", () => {
    const failures: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file).replace(/\\/g, "/");
      const raw = readFileSync(file, "utf-8");
      const isCss = file.endsWith(".css");
      const result = auditBrandComplianceRules({
        slug: "tone",
        filePath: rel,
        css: isCss ? raw : undefined,
        code: isCss ? undefined : raw,
        declaredVars: definedToneVars,
      });
      const mustViolations = result.violations.filter((v) => v.level === "MUST");
      if (mustViolations.length > 0) {
        failures.push(
          `${rel}: ${mustViolations.map((v) => `[${v.ruleId}] ${v.pattern}`).join(", ")}`
        );
      }
    }

    expect(failures).toEqual([]);
  });

  it("consumes --tone-* semantic tokens exclusively (zero legacy --site-*/--kind-*/--tok-*/--text-*/--ease-* drift)", () => {
    const legacyHits: string[] = [];
    const legacyPattern = /--(?:site-|kind-|tok-|text-|ease-)|\bsite-display\b/;
    const tailwindV4TextScaleBridge =
      /^\s*--text-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl):\s*calc\([^;]*var\(--tone-font-scale/;

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file);
      const isGlobalsCss = rel === "apps/web/src/styles/globals.css";
      const cleaned = stripComments(readFileSync(file, "utf-8"));
      cleaned.split("\n").forEach((line, idx) => {
        if (isGlobalsCss && tailwindV4TextScaleBridge.test(line)) {
          return;
        }
        if (legacyPattern.test(line)) {
          legacyHits.push(`${rel}:${idx + 1}: ${line.trim()}`);
        }
      });
    }

    expect(legacyHits).toEqual([]);
  });

  it("only references --tone-* CSS custom properties declared in tokens.css", () => {
    const missingHits: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file);
      const raw = readFileSync(file, "utf-8");
      const missing = new Set<string>();
      for (const m of raw.matchAll(/var\(\s*(--tone-[a-z0-9-]+)\s*[,)]/g)) {
        if (!definedToneVars.has(m[1]!)) {
          missing.add(m[1]!);
        }
      }
      if (missing.size > 0) {
        missingHits.push(`${rel}: ${[...missing].join(", ")}`);
      }
    }

    expect(missingHits).toEqual([]);
  });

  it("enforces Scrollbar Discipline on every scrollable container (zero raw scrollbars, [scrollbar-width], or .no-scrollbar)", () => {
    const scrollbarViolations: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file);
      const lines = readFileSync(file, "utf-8").split("\n");
      lines.forEach((line, idx) => {
        if (/(?<![a-z-])no-scrollbar\b|\[scrollbar-width:/.test(line)) {
          scrollbarViolations.push(`${rel}:${idx + 1} (legacy scrollbar class): ${line.trim()}`);
        }
        if (
          /\boverflow-(?:x-auto|y-auto|auto|x-scroll|y-scroll|scroll)\b/.test(line) &&
          !/tone-scrollbar|tone-no-scrollbar|ToneScrollArea/.test(line)
        ) {
          // Check surrounding lines for split className arrays (e.g. optical-demo-stage.tsx).
          const nearby = lines
            .slice(Math.max(0, idx - 2), Math.min(lines.length, idx + 3))
            .join(" ");
          if (!/tone-scrollbar|tone-no-scrollbar|ToneScrollArea/.test(nearby)) {
            scrollbarViolations.push(
              `${rel}:${idx + 1} (missing tone-scrollbar/tone-no-scrollbar): ${line.trim()}`
            );
          }
        }
      });
    }

    expect(scrollbarViolations).toEqual([]);
  });

  it("enforces touch-discoverable hover reveals, focus safety, 400/500/600 weight discipline, motion primitives, and semantic colors", () => {
    const violations: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file);
      const raw = stripIgnoredComplianceBlocks(readFileSync(file, "utf-8"));
      const lines = raw.split("\n");

      // Expression-aware className checks (covers quoted strings, template literals, ternaries, and `[...].join(" ")` arrays).
      for (const { expr, index } of findClassNameExpressions(raw)) {
        const lineNum = raw.slice(0, index).split("\n").length;
        if (/\bopacity-0\b/.test(expr) && /group-hover:opacity-100/.test(expr)) {
          violations.push(`${rel}:${lineNum} (multi-line hover trap; use .tone-hover-reveal)`);
        }
        if (/(?<!var\(--tone-)\bshadow-(?:xs|sm|md|lg|xl|2xl)\b/.test(expr)) {
          violations.push(`${rel}:${lineNum} (raw Tailwind shadow utility; use --tone-shadow-*)`);
        }
        if (/(?<!var\(--tone-)\bease-(?:in|out|in-out|linear)\b/.test(expr)) {
          violations.push(`${rel}:${lineNum} (raw Tailwind easing utility; use --tone-ease-*)`);
        }
      }

      lines.forEach((line, idx) => {
        if (/opacity-0.*group-hover:opacity-100|group-hover:opacity-100.*opacity-0/.test(line)) {
          violations.push(`${rel}:${idx + 1} (use .tone-hover-reveal): ${line.trim()}`);
        }
        if (/\bfocus:outline-none\b/.test(line)) {
          violations.push(
            `${rel}:${idx + 1} (use .tone-input-focus / .tone-focus): ${line.trim()}`
          );
        }
        if (/\boutline-none\b/.test(line)) {
          const nearby = lines
            .slice(Math.max(0, idx - 2), Math.min(lines.length, idx + 3))
            .join(" ");
          if (!/\btone-input-focus\b|\btone-focus\b|focus-visible:/.test(nearby)) {
            violations.push(
              `${rel}:${idx + 1} (unguarded outline-none; add .tone-input-focus / .tone-focus): ${line.trim()}`
            );
          }
        }
        if (/\bbackdrop-blur(?:-[a-z0-9[\]]+)?\b/.test(line)) {
          violations.push(
            `${rel}:${idx + 1} (hardcoded backdrop-blur; use <ToneGlass> / .tone-glass-* / .tone-modal-scrim): ${line.trim()}`
          );
        }
        if (/\bduration-(?:[0-9]+|\[[0-9]+ms[^\]]*\])\b/.test(line)) {
          violations.push(
            `${rel}:${idx + 1} (hardcoded duration; use --tone-dur-*): ${line.trim()}`
          );
        }
        if (/\banimate-(?:pulse|bounce|ping)\b/.test(line)) {
          violations.push(
            `${rel}:${idx + 1} (use .tone-skeleton or .tone-spinner): ${line.trim()}`
          );
        }
        if (/shadow-\[[^\]]*rgba\(/.test(line)) {
          violations.push(`${rel}:${idx + 1} (use --tone-shadow-*): ${line.trim()}`);
        }
        if (
          /\b(bg|text|border|ring|fill|stroke)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]/.test(
            line
          )
        ) {
          violations.push(`${rel}:${idx + 1} (raw Tailwind palette color): ${line.trim()}`);
        }
        if (/\b(?:ring|bg|border|text)-(?:black|white)\b/.test(line)) {
          violations.push(`${rel}:${idx + 1} (hardcoded black/white utility): ${line.trim()}`);
        }
        if (/\bfont-(?:bold|extrabold|black)\b/.test(line)) {
          violations.push(`${rel}:${idx + 1} (weight > 600): ${line.trim()}`);
        }
      });

      // Verify site route pages never apply overlay-only ToneGlass to static non-overlay elements.
      if (rel.startsWith("apps/web/src/routes/") && /<ToneGlass\b/.test(raw)) {
        violations.push(
          `${rel}: routes must keep static page badges/cards opaque (ToneGlass is overlays-only)`
        );
      }

      // Verify raw text/search inputs, textareas, and selects keep the 16px mobile floor (prevents iOS Safari focus zoom).
      if (file.endsWith(".tsx")) {
        for (const { tag, index } of findJsxOpeningTags(raw, ["input", "textarea", "select"])) {
          if (/type="(?:checkbox|radio|range|color|file|hidden)"/.test(tag)) continue;
          if (!/text-\[16px\]|text-base/.test(tag)) {
            const lineNum = raw.slice(0, index).split("\n").length;
            violations.push(`${rel}:${lineNum} (form control missing 16px mobile font floor)`);
          }
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("enforces --tone-z-* layering tokens across all site source files (zero hardcoded z-20..90 or arbitrary z-[N])", () => {
    const zViolations: string[] = [];

    for (const file of sourceFiles) {
      const rel = relative(repoRoot, file);
      const lines = readFileSync(file, "utf-8").split("\n");
      lines.forEach((line, idx) => {
        if (
          /\bz-(?:20|30|40|50|60|70|80|90)\b/.test(line) ||
          (/\bz-\[/.test(line) && !/z-\[var\(--tone-z-/.test(line))
        ) {
          zViolations.push(`${rel}:${idx + 1}: ${line.trim()}`);
        }
      });
    }

    expect(zViolations).toEqual([]);
  });

  it("keeps dynamic theme CSS single-sourced in deriveToneOklchTheme with exact Sand parity and print/contrast scoping", () => {
    const galleryStoreSrc = readFileSync(
      resolve(repoRoot, "apps/web/src/state/gallery-store.tsx"),
      "utf-8"
    );
    expect(galleryStoreSrc).not.toContain("buildDerivedSurfaceVars");
    expect(galleryStoreSrc).not.toContain("THEME_SCREEN_VARS");
    expect(galleryStoreSrc).not.toContain("THEME_CONTRAST_YIELD_VARS");
    expect(galleryStoreSrc).toContain("${derived.css}");

    const neutral = deriveToneOklchTheme({ accent: "terracotta", canvas: "neutral" });
    expect(neutral.lightVars["--tone-bg-popover"]).toBe("#ffffff");
    expect(neutral.lightVars["--tone-bg-input"]).toBe("#ffffff");
    expect(neutral.lightVars["--tone-bg-sidebar"]).toBe("#fafafa");
    expect(neutral.lightVars["--tone-border-control"]).toBe("#8c8c91");
    expect(neutral.darkVars["--tone-bg-surface"]).toBe("#171719");
    expect(neutral.darkVars["--tone-bg-popover"]).toBe("#1d1d20");
    expect(neutral.darkVars["--tone-bg-input"]).toBe("#121213");
    expect(neutral.darkVars["--tone-bg-recessed"]).toBe("#0f0f10");
    expect(neutral.darkVars["--tone-bg-sidebar"]).toBe("#121213");
    expect(neutral.darkVars["--tone-bg-elevated"]).toBe("#222225");
    expect(neutral.darkVars["--tone-border-control"]).toBe("#6d6d73");

    const sand = deriveToneOklchTheme({ accent: "terracotta", canvas: "sand" });
    expect(sand.lightVars["--tone-bg-popover"]).toBe("#ffffff");
    expect(sand.lightVars["--tone-bg-input"]).toBe("#ffffff");
    expect(sand.lightVars["--tone-bg-sidebar"]).toBe("#f9f9f8");
    expect(sand.lightVars["--tone-border-control"]).toBe("#8c8984");
    expect(sand.darkVars["--tone-bg-surface"]).toBe("#1b1a19");
    expect(sand.darkVars["--tone-bg-popover"]).toBe("#201f1e");
    expect(sand.darkVars["--tone-bg-input"]).toBe("#161515");
    expect(sand.darkVars["--tone-bg-recessed"]).toBe("#141413");
    expect(sand.darkVars["--tone-bg-sidebar"]).toBe("#161515");
    expect(sand.darkVars["--tone-bg-elevated"]).toBe("#232221");
    expect(sand.darkVars["--tone-border-control"]).toBe("#706d68");

    const slate = deriveToneOklchTheme({ accent: "cobalt", canvas: "slate" });
    expect(slate.css).toContain("@media screen {");
    expect(slate.css).toContain(
      "@media screen and (prefers-contrast: no-preference), screen and (prefers-contrast: less) {"
    );
    expect(slate.css).toContain(`--tone-bg-popover: ${slate.darkVars["--tone-bg-popover"]};`);
    expect(slate.css).toContain(`--tone-bg-input: ${slate.darkVars["--tone-bg-input"]};`);
    expect(slate.css).toContain(
      `--tone-border-control: ${slate.darkVars["--tone-border-control"]};`
    );
    expect(slate.css).toContain(`--tone-glass-bar-bg: ${slate.darkVars["--tone-glass-bar-bg"]};`);
  });

  it("enforces the 12px typography floor and zero micro uppercase eyebrows across apps/web/src and Tone UI registry sources", () => {
    const sub12TwRe =
      /(?:^|[^a-zA-Z0-9_-])text-\[\s*(?:length\s*:\s*)?(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*\]/i;
    const sub12CssRe =
      /(?:^|[^a-zA-Z0-9_-])font-size\s*:\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\b/i;
    const sub12SvgAttrRe =
      /(?:^|[^a-zA-Z0-9_-])font-size\s*=\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])/i;
    const sub12JsRe =
      /(?:^|[^a-zA-Z0-9_-])fontSize\s*(?::|=)\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["']|(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z]))/;
    const deprecated2xsRe = /--tone-text-2xs(?![a-zA-Z0-9_-])(?!\s*:)/;
    const tinyEyebrowSizeRe =
      /(?:^|[^a-zA-Z0-9_-])(?:text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*\]|fontSize\s*(?::|=)\s*(?:\{\s*(?:12(?:\.0+)?(?![0-9.%a-zA-Z])|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["'])\s*\}|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["']|12(?:\.0+)?(?![0-9.%a-zA-Z]))|font-size\s*:\s*(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\b)/;
    const uppercaseRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
    const trackingRe = /(?:^|[^a-zA-Z0-9_-])tracking-/;

    const collectViolations = (files: readonly string[]): string[] => {
      const hits: string[] = [];

      for (const file of files) {
        const rel = relative(repoRoot, file);
        const raw = stripIgnoredComplianceBlocks(readFileSync(file, "utf-8"));
        const cleaned = stripComments(raw);

        cleaned.split("\n").forEach((line, idx) => {
          if (sub12TwRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (sub-12px Tailwind utility): ${line.trim()}`);
          }
          if (sub12CssRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (sub-12px CSS font-size): ${line.trim()}`);
          }
          if (sub12SvgAttrRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (sub-12px SVG font-size): ${line.trim()}`);
          }
          if (sub12JsRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (sub-12px inline/SVG fontSize): ${line.trim()}`);
          }
          if (deprecated2xsRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (deprecated --tone-text-2xs usage): ${line.trim()}`);
          }
          if (tinyEyebrowSizeRe.test(line) && uppercaseRe.test(line) && trackingRe.test(line)) {
            hits.push(`${rel}:${idx + 1} (micro uppercase tracked eyebrow): ${line.trim()}`);
          }
        });

        for (const { expr, index } of findClassNameExpressions(cleaned)) {
          if (tinyEyebrowSizeRe.test(expr) && uppercaseRe.test(expr) && trackingRe.test(expr)) {
            const lineNum = cleaned.slice(0, index).split("\n").length;
            hits.push(`${rel}:${lineNum} (multi-line micro uppercase tracked eyebrow)`);
          }
        }

        if (!file.endsWith(".css")) {
          for (const { text, index } of extractJsxTagStylingBlocks(cleaned)) {
            if (tinyEyebrowSizeRe.test(text) && uppercaseRe.test(text) && trackingRe.test(text)) {
              const lineNum = cleaned.slice(0, index).split("\n").length;
              hits.push(`${rel}:${lineNum} (multi-line JSX tag micro uppercase tracked eyebrow)`);
            }
          }
        }
      }

      return hits;
    };

    expect(collectViolations(sourceFiles)).toEqual([]);
    expect(collectViolations(toneSourceFiles)).toEqual([]);

    // Enforce >= 14px readability floor on <p> and <label> elements across apps/web/src/**
    const sub14ParagraphOrLabelRe =
      /--tone-text-(?:xs|sm)(?![a-zA-Z0-9_-])|(?:^|[^a-zA-Z0-9_-])text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.\d+)?|13(?:\.\d+)?)px\s*\]|fontSize\s*(?::|=)\s*(?:\{\s*(?:12(?:\.\d+)?|13(?:\.\d+)?)(?![0-9.%a-zA-Z])|["']\s*(?:12(?:\.\d+)?|13(?:\.\d+)?)(?:px)?\s*["']\s*\}|["']\s*(?:12(?:\.\d+)?|13(?:\.\d+)?)(?:px)?\s*["']|(?:12(?:\.\d+)?|13(?:\.\d+)?)(?![0-9.%a-zA-Z]))/;
    const paragraphOrLabelViolations: string[] = [];

    for (const file of sourceFiles) {
      if (!file.endsWith(".tsx")) continue;
      const rel = relative(repoRoot, file);
      const rawWithoutBlocks = stripIgnoredComplianceBlocks(readFileSync(file, "utf-8"));
      const rawLines = rawWithoutBlocks.split("\n");
      const cleaned = stripComments(rawWithoutBlocks);

      for (const { tag, index } of findJsxOpeningTags(cleaned, ["p", "label"])) {
        if (/\brole\s*=\s*["']alert["']/.test(tag)) continue;
        const startLine = cleaned.slice(0, index).split("\n").length;
        const endLine = startLine + tag.split("\n").length - 1;
        const rawContext = rawLines.slice(Math.max(0, startLine - 2), endLine).join("\n");
        if (/compliance-ignore/.test(rawContext)) continue;

        if (sub14ParagraphOrLabelRe.test(tag)) {
          paragraphOrLabelViolations.push(
            `${rel}:${startLine} (<p>/<label> below 14px floor): ${tag.replace(/\s+/g, " ").trim()}`
          );
        }
      }
    }

    expect(paragraphOrLabelViolations).toEqual([]);

    // Also verify tokens.css itself holds the 12px physical floor and zero sub-12px declarations.
    const tokensCleaned = stripComments(tokensCss);
    const tokenHits: string[] = [];
    tokensCleaned.split("\n").forEach((line, idx) => {
      if (sub12CssRe.test(line)) {
        tokenHits.push(`tokens.css:${idx + 1} (sub-12px CSS font-size): ${line.trim()}`);
      }
    });
    expect(tokenHits).toEqual([]);
    expect(tokensCss).toContain(
      "--tone-text-2xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);"
    );
    expect(tokensCss).toContain("--tone-text-xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);");
    expect(tokensCss).toContain("--tone-text-sm: max(calc(var(--tone-ui-font-size) - 2px), 13px);");
    expect(tokensCss).toContain(
      "--tone-text-caption: max(calc(var(--tone-ui-font-size) - 1px), 14px);"
    );
  });

  it("enforces pure single Liquid Glass engine, zero clarity presets, zero bar glare, G² Fresnel rims, and solid fallback", () => {
    // Retired aliases, Tier 2 layout glass, and multi-stop clarity presets must stay purged from tokens.css
    expect(tokensCss).not.toContain(".tone-chrome-glass-bar");
    expect(tokensCss).not.toContain(".tone-glass-vessel");
    expect(tokensCss).not.toContain("[data-tone-glass-clarity");

    // 1. Sticky bar & scroll header: base opaque fallback + @supports Liquid Glass upgrade, always zero top-edge white glare
    const glassBarBlocks = [
      ...tokensCss.matchAll(/(?:^|\n)\s*\.tone-glass-bar\s*\{([\s\S]*?)\}/g),
    ].map((m) => m[1]!);
    expect(glassBarBlocks.length).toBe(2);
    for (const block of glassBarBlocks) {
      expect(block).toContain("background-image: none;");
      expect(block).not.toContain("var(--tone-glass-fill)");
      expect(block).not.toContain("brightness(");
    }
    expect(
      glassBarBlocks.some((b) => /backdrop-filter:\s*blur\(var\(--tone-glass-bar-blur/.test(b))
    ).toBe(true);

    const scrollHeaderBlocks = [
      ...tokensCss.matchAll(
        /(?:^|\n)\s*\.tone-scroll-header\[data-scrolled="true"\]\s*\{([\s\S]*?)\}/g
      ),
    ].map((m) => m[1]!);
    expect(scrollHeaderBlocks.length).toBe(2);
    for (const block of scrollHeaderBlocks) {
      expect(block).toContain("background-image: none;");
      expect(block).not.toContain("var(--tone-glass-fill)");
      expect(block).not.toContain("brightness(");
    }
    expect(
      scrollHeaderBlocks.some((b) => /backdrop-filter:\s*blur\(var\(--tone-glass-bar-blur/.test(b))
    ).toBe(true);

    // 2. Unified .tone-glass-floating (and .tone-glass-media alias) + .tone-glass-pill-active use real backdrop-filter inside @supports
    expect(tokensCss).toMatch(
      /\.tone-glass-floating,\s*\n\s*\.tone-glass-media\s*\{[\s\S]*?backdrop-filter:\s*blur\(var\(--tone-glass-floating-blur\)\)/
    );
    expect(tokensCss).toMatch(
      /\.tone-glass-pill-active\s*\{[\s\S]*?backdrop-filter:\s*blur\(var\(--tone-glass-pill-blur\)\)/
    );

    // 3. 135° Fresnel hairline rims inherit G² corner-shape cleanly
    const floatingRimMatch = tokensCss.match(
      /\.tone-glass-floating::before,\s*\n\s*\.tone-glass-media::before\s*\{([\s\S]*?)\}/
    );
    expect(floatingRimMatch?.[1]).toContain("corner-shape: inherit;");
    expect(floatingRimMatch?.[1]).toContain("mask-composite: exclude;");

    const pillRimMatch = tokensCss.match(/\.tone-glass-pill-active::before\s*\{([\s\S]*?)\}/);
    expect(pillRimMatch?.[1]).toContain("corner-shape: inherit;");
    expect(pillRimMatch?.[1]).toContain("mask-composite: exclude;");

    // 4. Dark mode polarity discipline: brightness === 1, restrained top white alpha <= 0.06, saturate <= 150%
    const darkGlassStart = tokensCss.indexOf(
      "/* Dark Warm-Neutral 3-Primitive Overlay Glass Tokens"
    );
    const darkGlassEnd = tokensCss.indexOf("/* Dark Floating Overlay Chrome Primitive");
    expect(darkGlassStart).toBeGreaterThan(-1);
    expect(darkGlassEnd).toBeGreaterThan(darkGlassStart);
    const darkGlassSection = tokensCss.slice(darkGlassStart, darkGlassEnd);
    const darkGlassFill = darkGlassSection.match(/--tone-glass-fill:\s*([\s\S]*?);/)?.[1];
    expect(darkGlassFill).toBeTruthy();
    expect(darkGlassSection).toContain("--tone-glass-brightness: 1;");
    expect(darkGlassFill).not.toContain("rgba(255, 255, 255, 0.1)");
    for (const satMatch of darkGlassSection.matchAll(/--tone-glass-[a-z-]*saturate:\s*(\d+)%/g)) {
      expect(Number(satMatch[1])).toBeLessThanOrEqual(150);
    }

    // 5. Explicit solid opt-out ([data-tone-surface="solid"]) cleanly disables backdrop-filter
    expect(tokensCss).toMatch(/\[data-tone-surface="solid"\][\s\S]*?backdrop-filter:\s*none;/);
  });

  it("enforces monotonic dark elevation, bevel restraint, control contrast, and pure-CSS parity invariants", () => {
    const hexLum = (hex: string): number => {
      const m = hex.replace("#", "");
      const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(m.slice(i, i + 2), 16));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };

    // 1. Dark canvas surface elevation must stay strictly monotonic (canvas < subtle < surface < popover <= elevated)
    for (const canvas of ["sand", "neutral", "slate", "paper"] as const) {
      const t = deriveToneOklchTheme({ accent: "terracotta", canvas });
      expect(hexLum(t.darkVars["--tone-bg"]!)).toBeLessThan(
        hexLum(t.darkVars["--tone-bg-subtle"]!)
      );
      expect(hexLum(t.darkVars["--tone-bg-subtle"]!)).toBeLessThan(
        hexLum(t.darkVars["--tone-bg-surface"]!)
      );
      expect(hexLum(t.darkVars["--tone-bg-surface"]!)).toBeLessThan(
        hexLum(t.darkVars["--tone-bg-popover"]!)
      );
      expect(hexLum(t.darkVars["--tone-bg-popover"]!)).toBeLessThanOrEqual(
        hexLum(t.darkVars["--tone-bg-elevated"]!)
      );
    }

    // 2. Dark bevel must never paint a glaring 0.9+ white top neon bar over accent/danger buttons or checkboxes
    const darkElevationSection = tokensCss.slice(
      tokensCss.indexOf("/* Dark Elevation,"),
      tokensCss.indexOf("/* Dark Warm-Neutral 3-Primitive Overlay Glass Tokens")
    );
    expect(darkElevationSection).toContain(
      "--tone-shadow-border: 0 0 0 1px rgba(255, 255, 255, 0.08);"
    );
    expect(darkElevationSection).not.toContain("--tone-shadow-card: none;");
    expect(darkElevationSection).not.toMatch(/--tone-shadow-card:[^;]*0 0 0 1px/);
    expect(darkElevationSection).not.toMatch(/--tone-shadow-xs:[^;]*0 0 0 1px/);
    expect(darkElevationSection).not.toMatch(
      /--tone-bevel-primary:[^;]*rgba\(255,\s*255,\s*255,\s*0\.[5-9]/
    );

    // 3. Dark radio indicator uses --tone-ink-on-accent (white on accent), never dark --tone-ink-on-primary
    const radioSrc = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/modules/ui/radio-group.tsx"),
      "utf-8"
    );
    expect(radioSrc).toContain("bg-[var(--tone-ink-on-accent)]");
    expect(radioSrc).not.toContain("bg-[var(--tone-ink-on-primary)]");

    // 4. DatePicker & TimePicker clear buttons use flex trailing slots (never absolute top-1/2 overlap hacks)
    for (const picker of ["date-picker.tsx", "time-picker.tsx"]) {
      const src = readFileSync(
        resolve(repoRoot, "registry/systems/brands/tone/modules/ui", picker),
        "utf-8"
      );
      expect(src).toContain("tone-field-trigger-trailing");
      expect(src).not.toContain('showClear && "pr-11"');
      expect(src).not.toContain("absolute top-1/2 right-");
    }

    // 5. Pure CSS recipes: no SVG spinner collision, no misspelled press-scale vars, no dark-black switch thumb
    const feedbackCss = readFileSync(
      resolve(repoRoot, "packages/css/src/components/feedback.css"),
      "utf-8"
    );
    const buttonCss = readFileSync(
      resolve(repoRoot, "packages/css/src/components/button.css"),
      "utf-8"
    );
    const cardCss = readFileSync(
      resolve(repoRoot, "packages/css/src/components/card.css"),
      "utf-8"
    );
    const interactiveCss = readFileSync(
      resolve(repoRoot, "packages/css/src/components/interactive.css"),
      "utf-8"
    );
    expect(feedbackCss).toContain(".tone-spinner:not(svg)");
    expect(buttonCss).not.toContain("--tone-press-icon-scale");
    expect(cardCss).not.toContain("--tone-press-card-scale");
    expect(interactiveCss).not.toMatch(/\.tone-switch\s*\{/);
    expect(interactiveCss).not.toMatch(/\.tone-switch-thumb\s*\{/);
    const tactileCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/styles/04-controls-tactile.css"),
      "utf-8"
    );
    const glassCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/styles/03-surfaces-glass.css"),
      "utf-8"
    );
    expect(tactileCss).toContain("var(--tone-switch-thumb-checked");
    expect(tactileCss).not.toMatch(/\.tone-switch-thumb\s*\{[^}]*var\(--tone-bg-surface\)/);
    expect(tactileCss).not.toMatch(/\.tone-switch-thumb\s*\{[^}]*var\(--tone-control-thumb\b/);
    expect(tactileCss).not.toMatch(
      /\.tone-switch\[data-checked="true"\][\s\S]*?--tone-ink-on-accent/
    );
    expect(glassCss).toContain("var(--tone-switch-thumb-checked");

    // 6. ToneButton inner label must inherit button justify-content so full-width justify-between triggers anchor chevrons to the trailing edge
    const buttonTsx = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/modules/ui/button.tsx"),
      "utf-8"
    );
    expect(buttonTsx).toContain("w-full min-w-0 items-center [justify-content:inherit]");
    expect(buttonCss).toContain("justify-content: inherit;");

    // 7. Zero TONE-016 polarity token mismatches across every Tone UI component module & CSS recipe
    const uiDir = resolve(repoRoot, "registry/systems/brands/tone/modules/ui");
    for (const file of readdirSync(uiDir)) {
      if (!file.endsWith(".tsx")) continue;
      const src = readFileSync(resolve(uiDir, file), "utf-8");
      const res = auditBrandComplianceRules({ slug: "tone", code: src });
      const polarityViolations = res.violations.filter((v) => v.ruleId === "TONE-016");
      expect(polarityViolations, `TONE-016 polarity mismatch in modules/ui/${file}`).toHaveLength(
        0
      );
    }
    expect(
      auditBrandComplianceRules({ slug: "tone", css: buttonCss }).violations.filter(
        (v) => v.ruleId === "TONE-016"
      )
    ).toHaveLength(0);

    // 8. 4-tier ink zero-drift, crisp global antialiasing, language-aware tracking & 100% natural CJK scale
    const generatedTokensCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/styles/01-tokens.generated.css"),
      "utf-8"
    );
    expect(generatedTokensCss).toContain("--tone-ink-secondary: #323236;");
    expect(generatedTokensCss).toContain("--tone-ink-muted: #505056;");
    expect(generatedTokensCss).toContain("--tone-ink-faint: #64646b;");
    expect(generatedTokensCss).toContain("--tone-ink-secondary: #d4d4d8;");
    expect(generatedTokensCss).toContain("--tone-ink-muted: #b4b4ba;");
    expect(generatedTokensCss).toContain("--tone-ink-faint: #94949b;");
    expect(generatedTokensCss).toMatch(/:root\s*\{[^}]*-webkit-font-smoothing:\s*antialiased;/);
    expect(generatedTokensCss).toContain("--tone-tracking-display: -0.024em;");
    expect(generatedTokensCss).toContain("--tone-tracking-heading: -0.015em;");
    expect(generatedTokensCss).toContain("--tone-tracking-body: -0.004em;");

    const layersCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/styles/00-layers.css"),
      "utf-8"
    );
    expect(layersCss).toContain("size-adjust: 100%;");
    expect(layersCss).not.toContain("size-adjust: 95.5%;");

    const appShellSrc = readFileSync(
      resolve(repoRoot, "apps/web/src/components/app-shell.tsx"),
      "utf-8"
    );
    expect(appShellSrc).not.toMatch(/\bantialiased\b/);
    expect(appShellSrc).toContain("text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]");

    const docsShellSrc = readFileSync(
      resolve(repoRoot, "apps/web/src/components/site/docs-shell.tsx"),
      "utf-8"
    );
    expect(docsShellSrc).toContain(
      '"text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"'
    );

    // 9. WCAG 1.4.11 control border contrast, global focus-visible fallback & zero ink*opacity double-dimming
    expect(generatedTokensCss).toContain("--tone-border-control: #8c8c91;");
    expect(generatedTokensCss).toContain("--tone-border-control: #6d6d73;");
    expect(generatedTokensCss).toContain("--tone-border-control-soft:");
    const baseTypoCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/styles/02-base-typography.css"),
      "utf-8"
    );
    expect(baseTypoCss).toContain(":focus-visible");
    expect(baseTypoCss).toContain(":where(");

    // Forbid stacking non-disabled opacity-40..80 onto muted/faint ink tokens in UI modules
    const doubleDimRe =
      /(?:text-\[var\(--tone-ink-(?:muted|faint)\)\][^"\n]*\b(?<!disabled:)opacity-(?:40|45|50|55|60|65|70|75|80)\b|\b(?<!disabled:)opacity-(?:40|45|50|55|60|65|70|75|80)\b[^"\n]*text-\[var\(--tone-ink-(?:muted|faint)\)\])/;
    for (const file of readdirSync(uiDir)) {
      if (!file.endsWith(".tsx")) continue;
      const lines = readFileSync(resolve(uiDir, file), "utf-8").split("\n");
      const badLines = lines
        .map((l, idx) => ({ l, line: idx + 1 }))
        .filter(({ l }) => !/disabled|cursor-not-allowed/.test(l) && doubleDimRe.test(l));
      expect(
        badLines.map((x) => `${file}:${x.line}`),
        `Ink*opacity double-dimming forbidden in modules/ui/${file}`
      ).toEqual([]);
    }

    // 10. Typography Weight Charter, unified field labels, mono restraint & language-aware zh tracking
    expect(baseTypoCss).toMatch(/:root:lang\(zh\)[\s\S]*?--tone-tracking-heading:\s*0em;/);
    expect(baseTypoCss).toMatch(/:root:lang\(zh\)[\s\S]*?--tone-tracking-body:\s*0em;/);

    const checkboxSrc = readFileSync(resolve(uiDir, "checkbox.tsx"), "utf-8");
    const switchSrc = readFileSync(resolve(uiDir, "switch.tsx"), "utf-8");
    const radioGroupSrc = readFileSync(resolve(uiDir, "radio-group.tsx"), "utf-8");
    expect(checkboxSrc).toContain('description ? "font-medium" : "font-normal"');
    expect(switchSrc).toContain('description ? "font-medium" : "font-normal"');
    expect(radioGroupSrc).toContain('opt.description ? "font-medium" : "font-normal"');

    const labelSrc = readFileSync(resolve(uiDir, "label.tsx"), "utf-8");
    const fieldSrc = readFileSync(resolve(uiDir, "field.tsx"), "utf-8");
    const sliderSrc = readFileSync(resolve(uiDir, "slider.tsx"), "utf-8");
    expect(labelSrc).toContain("text-[var(--tone-ink-secondary)]");
    expect(fieldSrc).toContain("text-[var(--tone-ink-secondary)]");
    expect(sliderSrc).toContain("text-[var(--tone-ink-secondary)]");
    expect(sliderSrc).not.toContain("font-mono");

    const fontsRegistry = JSON.parse(
      readFileSync(resolve(repoRoot, "apps/web/public/r/tone/fonts.json"), "utf-8")
    ) as { dependencies: string[]; files: Array<{ content: string }> };
    expect(fontsRegistry.dependencies).toContain("@luzixu/mi-sans");
    expect(fontsRegistry.files[0]?.content).toContain('@import "@luzixu/mi-sans/wght.css";');
  });

  it("keeps /guidelines specs free of leaked brand filenames, mono bloat on brand/chart specimens, and faint-ink readable copy", () => {
    const systemDir = resolve(repoRoot, "apps/web/src/components/system");
    const brandSrc = readFileSync(resolve(systemDir, "group-brand.tsx"), "utf-8");
    const guidelinesCoreSrc = readFileSync(
      resolve(systemDir, "group-guidelines-core.tsx"),
      "utf-8"
    );
    const chartingSrc = guidelinesCoreSrc.slice(
      guidelinesCoreSrc.indexOf("function ChartingTopic(")
    );

    // Brand & Charting specs keep ordinary UI dimensions, metrics, and brand kit labels in sans + tone-tabular.
    expect(brandSrc).not.toContain("font-mono");
    expect(brandSrc).not.toMatch(/(?<!(?:href|src)=)\{(?:v|asset)\.file\}/);
    expect(brandSrc).not.toContain("text-[var(--tone-ink-faint)]");
    expect(chartingSrc).not.toContain("font-mono");

    // Across all /guidelines modules, readable text elements must never use --tone-ink-faint (icons & placeholders only).
    const faintTextViolations: string[] = [];
    for (const file of readdirSync(systemDir)) {
      if (!file.endsWith(".tsx")) continue;
      const src = readFileSync(resolve(systemDir, file), "utf-8");
      for (const { tag, index } of findJsxOpeningTags(src, [
        "div",
        "span",
        "p",
        "code",
        "td",
        "th",
      ])) {
        if (!/text-\[var\(--tone-ink-faint\)\]/.test(tag)) continue;
        // Allow copy-icon wrapper in SystemTokenGrid and icon cell in IconsTopic mapping table.
        if (/icon-swap|w-10|text-right text-\[var\(--tone-ink-faint\)\]/.test(tag)) continue;
        const lineNum = src.slice(0, index).split("\n").length;
        faintTextViolations.push(`${file}:${lineNum}`);
      }
    }
    expect(faintTextViolations).toEqual([]);
  });
});
