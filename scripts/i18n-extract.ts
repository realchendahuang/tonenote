/* ==========================================================================
 * Tone UI · Bilingual Copy AST Extractor, External Table Harvester & Delta Generator
 *
 * Scans `apps/web/src/{routes,components/home,components/system,components/docs,components/site}`
 * plus runtime-imported bilingual tables (`TONE_PRINCIPLES`, `TONE_ACCENT_PRESETS`,
 * `TONE_CANVAS_PRESETS_SCHEMA`, `TONE_FONT_PRESETS`, `TONE_ANIMATED_ICONS`) using the
 * TypeScript Compiler API to discover all bilingual (`zh` / `en`) string pairs from:
 *   1. Wired `t(zh, en, vars?)` / `resolveLocaleCopy(locale, section, zh, en, vars?)` calls
 *      (including `[...].join(sep)`, template literals, and file-level string constants)
 *   2. Bilingual `isZh ? zh : en` ternaries & paired string-array ternaries
 *   3. Object literals: `{ zh, en }`, `{ <prefix>Zh, <prefix>En | <prefix> }`,
 *      `{ zh<Suffix>, en<Suffix> }`, and paired array properties `{ <prefix>Zh: [...], <prefix>En: [...] }`
 *   4. Paired file-level string-array constants (`<NAME>_ZH = [...]` / `<NAME>_EN = [...]`)
 *
 * Outputs:
 *   - `<outDir>/<section>.json` (16 full catalogs)
 *   - `<outDir>/summary.json`
 *   - `<outDir>/delta.json` (only entries currently missing from landed `locales/<loc>/<sec>.ts`)
 *
 * Usage:
 *   pnpm exec tsx scripts/i18n-extract.ts [--out <dir>]
 * ========================================================================== */

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { isDirectExecution } from "./_shared/fs.ts";

const ROOT = resolve(import.meta.dirname, "..");
const WEB_SRC = join(ROOT, "apps/web/src");
const CONTENT_LOCALES_DIR = join(WEB_SRC, "lib/i18n/content/locales");

const DEFAULT_OUT_DIR =
  "/Users/chendahuang/.antigravity-profiles/bloyere/home/.gemini/antigravity/brain/be8fb65a-1ace-4b6a-be4b-71ee2c74d3d4/scratch/i18n-catalog";

export const CONTENT_SECTIONS = [
  "home",
  "ai",
  "comparisons",
  "system-meta",
  "system-brand",
  "system-foundations",
  "system-interaction",
  "system-guidelines",
  "system-resilience",
  "system-architecture",
  "components-meta",
  "components-core",
  "components-form",
  "components-overlay",
  "components-nav",
  "components-data",
  "components-blocks",
] as const;

export type ContentSectionId = (typeof CONTENT_SECTIONS)[number];

const CONTENT_SECTION_SET = new Set<string>(CONTENT_SECTIONS);

const SCAN_ROOTS = [
  join(WEB_SRC, "routes"),
  join(WEB_SRC, "components/home"),
  join(WEB_SRC, "components/system"),
  join(WEB_SRC, "components/docs"),
  join(WEB_SRC, "components/site"),
] as const;

const EXTRA_LOCALES = ["ja", "zh-tw", "ko", "fr", "de", "es", "pt", "ar"] as const;
type ExtraLocale = (typeof EXTRA_LOCALES)[number];

/**
 * Maps a repo-relative file path under `apps/web/src/` to its lazy content section,
 * or `"shallow"` for files handled inline via `pickLocalized` / `SiteMessages`.
 */
export function resolveFileSection(relPath: string): ContentSectionId | "shallow" | null {
  const normalized = relPath.replace(/\\/g, "/");

  if (
    normalized === "apps/web/src/routes/about-page.tsx" ||
    normalized === "apps/web/src/routes/showcase-page.tsx" ||
    normalized === "apps/web/src/components/site/docs-shell.tsx" ||
    normalized === "apps/web/src/components/site/content-shell.tsx" ||
    normalized === "apps/web/src/routes/route-loaders.ts"
  ) {
    return "shallow";
  }

  if (
    normalized === "apps/web/src/routes/overview-page.tsx" ||
    normalized.startsWith("apps/web/src/components/home/")
  ) {
    return "home";
  }

  if (
    normalized === "apps/web/src/routes/ai-page.tsx" ||
    normalized === "apps/web/src/components/site/ai-progressive-stage.tsx"
  ) {
    return "ai";
  }

  if (normalized === "apps/web/src/routes/comparisons-page.tsx") {
    return "comparisons";
  }

  if (
    normalized === "apps/web/src/routes/system-page.tsx" ||
    normalized === "apps/web/src/components/system/system-topics.ts" ||
    normalized === "apps/web/src/components/system/system-overview.tsx" ||
    normalized === "apps/web/src/components/system/system-shell.tsx" ||
    normalized === "apps/web/src/components/system/system-thumbnails.tsx" ||
    normalized === "apps/web/src/components/system/system-stage-primitives.tsx"
  ) {
    return "system-meta";
  }
  if (
    normalized === "apps/web/src/components/system/group-brand.tsx" ||
    normalized === "apps/web/src/components/system/principles-essay.tsx" ||
    normalized.startsWith("apps/web/src/components/system/principles/")
  ) {
    return "system-brand";
  }
  if (
    normalized === "apps/web/src/components/system/group-foundations-core.tsx" ||
    normalized === "apps/web/src/components/system/group-foundations-craft.tsx"
  ) {
    return "system-foundations";
  }
  if (
    normalized === "apps/web/src/components/system/group-interaction.tsx" ||
    normalized === "apps/web/src/components/system/motion-lab-panels.tsx"
  ) {
    return "system-interaction";
  }
  if (
    normalized === "apps/web/src/components/system/group-guidelines-core.tsx" ||
    normalized === "apps/web/src/components/system/group-guidelines-flow.tsx"
  ) {
    return "system-guidelines";
  }
  if (normalized === "apps/web/src/components/system/group-resilience.tsx") {
    return "system-resilience";
  }
  if (normalized === "apps/web/src/components/system/group-architecture.tsx") {
    return "system-architecture";
  }

  if (
    normalized === "apps/web/src/routes/components-page.tsx" ||
    normalized === "apps/web/src/routes/patterns-page.tsx" ||
    normalized === "apps/web/src/components/docs/catalog-detail-view.tsx" ||
    normalized === "apps/web/src/components/docs/catalog-index.ts" ||
    normalized === "apps/web/src/components/docs/catalog/pattern-thumbnails.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/types.ts" ||
    normalized === "apps/web/src/components/docs/catalog/demo-universe.ts" ||
    normalized === "apps/web/src/components/docs/optical-demo-stage.tsx" ||
    normalized === "apps/web/src/components/site/code.tsx" ||
    normalized === "apps/web/src/components/site/liquid-demos.tsx" ||
    normalized === "apps/web/src/components/site/liquid-glass-catalog.ts" ||
    normalized === "apps/web/src/components/site/frame.tsx" ||
    normalized === "apps/web/src/components/site/plain-link.tsx"
  ) {
    return "components-meta";
  }
  if (normalized === "apps/web/src/components/docs/catalog/core-entries.tsx") {
    return "components-core";
  }
  if (
    normalized === "apps/web/src/components/docs/catalog/form-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos-rich-text.tsx"
  ) {
    return "components-form";
  }
  if (normalized === "apps/web/src/components/docs/catalog/overlay-entries.tsx") {
    return "components-overlay";
  }
  if (normalized === "apps/web/src/components/docs/catalog/navigation-entries.tsx") {
    return "components-nav";
  }
  if (
    normalized === "apps/web/src/components/docs/catalog/data-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/feedback-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos-data-grid.tsx"
  ) {
    return "components-data";
  }
  if (
    normalized === "apps/web/src/components/docs/catalog/patterns-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/ai-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/fluid-mobile-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/editorial-blocks-entries.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos-agent-graph.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos-blocks.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos-stream.tsx" ||
    normalized === "apps/web/src/components/docs/catalog/heavy-demos.tsx"
  ) {
    return "components-blocks";
  }

  return null;
}

interface ExtractedString {
  text: string;
  interpolated: boolean;
  placeholders: string[];
}

interface RawOccurrence {
  section?: ContentSectionId;
  shortId?: string;
  file: string;
  line: number;
  pattern: string;
  zh: string;
  en: string;
  interpolated: boolean;
  placeholders: string[];
}

interface CatalogEntry {
  key: string;
  disambiguatedKey: string;
  en: string;
  zh: string;
  interpolated: boolean;
  placeholders: string[];
  occurrences: Array<{ file: string; line: number; pattern: string }>;
}

const PLACEHOLDER_RE = /\{([A-Za-z0-9_]+)\}/g;

function extractLiteralPlaceholders(text: string): string[] {
  const found: string[] = [];
  const seen = new Set<string>();
  for (const m of text.matchAll(PLACEHOLDER_RE)) {
    const name = m[1];
    if (name && !seen.has(name)) {
      seen.add(name);
      found.push(name);
    }
  }
  return found;
}

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectSourceFiles(full, out);
    } else if ((name.endsWith(".ts") || name.endsWith(".tsx")) && !name.endsWith(".d.ts")) {
      out.push(full);
    }
  }
  return out;
}

function unwrapParens(node: ts.Expression): ts.Expression {
  let cur = node;
  while (
    ts.isParenthesizedExpression(cur) ||
    ts.isAsExpression(cur) ||
    ts.isSatisfiesExpression(cur)
  ) {
    cur = cur.expression;
  }
  return cur;
}

function sanitizePlaceholderName(exprText: string, index: number): string {
  const trimmed = exprText.trim();
  const identMatch = trimmed.match(/^(?:[A-Za-z_$][\w$]*\.)*([A-Za-z_$][\w$]*)$/);
  if (identMatch?.[1]) return identMatch[1];
  return `v${index}`;
}

function extractStringValue(
  node: ts.Expression,
  sf: ts.SourceFile,
  constStrings?: Map<string, ExtractedString>,
  includeLiteralPlaceholders = false
): ExtractedString | null {
  const expr = unwrapParens(node);

  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) {
    const placeholders = includeLiteralPlaceholders ? extractLiteralPlaceholders(expr.text) : [];
    return { text: expr.text, interpolated: placeholders.length > 0, placeholders };
  }

  if (ts.isIdentifier(expr) && constStrings?.has(expr.text)) {
    return constStrings.get(expr.text)!;
  }

  if (ts.isTemplateExpression(expr)) {
    let text = expr.head.text;
    const placeholders: string[] = [];
    const seen = new Map<string, number>();
    expr.templateSpans.forEach((span, idx) => {
      const rawExpr = span.expression.getText(sf);
      const baseName = sanitizePlaceholderName(rawExpr, idx);
      const count = seen.get(baseName) ?? 0;
      seen.set(baseName, count + 1);
      const varName = count === 0 ? baseName : `${baseName}${count + 1}`;
      placeholders.push(varName);
      text += `{${varName}}${span.literal.text}`;
    });
    return { text, interpolated: true, placeholders };
  }

  if (ts.isBinaryExpression(expr) && expr.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = extractStringValue(expr.left, sf, constStrings, includeLiteralPlaceholders);
    const right = extractStringValue(expr.right, sf, constStrings, includeLiteralPlaceholders);
    if (left && right) {
      return {
        text: left.text + right.text,
        interpolated: left.interpolated || right.interpolated,
        placeholders: Array.from(new Set([...left.placeholders, ...right.placeholders])),
      };
    }
  }

  // `[ "line 1", "line 2" ].join("\n")`
  if (
    ts.isCallExpression(expr) &&
    ts.isPropertyAccessExpression(expr.expression) &&
    expr.expression.name.text === "join" &&
    expr.arguments.length === 1
  ) {
    const arrNode = unwrapParens(expr.expression.expression);
    const sepVal = extractStringValue(expr.arguments[0]!, sf, constStrings, false);
    if (ts.isArrayLiteralExpression(arrNode) && sepVal && !sepVal.interpolated) {
      const parts: string[] = [];
      const placeholders: string[] = [];
      let allStatic = true;
      for (const el of arrNode.elements) {
        if (ts.isSpreadElement(el)) {
          allStatic = false;
          break;
        }
        const part = extractStringValue(el, sf, constStrings, includeLiteralPlaceholders);
        if (!part) {
          allStatic = false;
          break;
        }
        parts.push(part.text);
        placeholders.push(...part.placeholders);
      }
      if (allStatic) {
        const joined = parts.join(sepVal.text);
        const litPh = includeLiteralPlaceholders ? extractLiteralPlaceholders(joined) : [];
        const allPh = Array.from(new Set([...placeholders, ...litPh]));
        return {
          text: joined,
          interpolated: allPh.length > 0,
          placeholders: allPh,
        };
      }
    }
  }

  return null;
}

function extractStringArray(
  node: ts.Expression,
  sf: ts.SourceFile,
  constStrings?: Map<string, ExtractedString>
): ExtractedString[] | null {
  const expr = unwrapParens(node);
  if (!ts.isArrayLiteralExpression(expr) || expr.elements.length === 0) return null;
  const out: ExtractedString[] = [];
  for (const el of expr.elements) {
    if (ts.isSpreadElement(el)) return null;
    const val = extractStringValue(el, sf, constStrings, false);
    if (!val) return null;
    out.push(val);
  }
  return out;
}

type LocaleConditionKind = "zh-first" | "en-first" | null;

function classifyLocaleCondition(cond: ts.Expression): LocaleConditionKind {
  const expr = unwrapParens(cond);

  if (ts.isIdentifier(expr)) {
    if (expr.text === "isZh" || expr.text === "isChinese") return "zh-first";
    return null;
  }

  if (ts.isPrefixUnaryExpression(expr) && expr.operator === ts.SyntaxKind.ExclamationToken) {
    const inner = classifyLocaleCondition(expr.operand);
    if (inner === "zh-first") return "en-first";
    if (inner === "en-first") return "zh-first";
    return null;
  }

  if (ts.isCallExpression(expr) && ts.isIdentifier(expr.expression)) {
    if (expr.expression.text === "isChineseLocale") return "zh-first";
    return null;
  }

  if (ts.isBinaryExpression(expr)) {
    const op = expr.operatorToken.kind;
    const isEq =
      op === ts.SyntaxKind.EqualsEqualsEqualsToken || op === ts.SyntaxKind.EqualsEqualsToken;
    const isNeq =
      op === ts.SyntaxKind.ExclamationEqualsEqualsToken ||
      op === ts.SyntaxKind.ExclamationEqualsToken;
    if (!isEq && !isNeq) return null;

    const left = unwrapParens(expr.left);
    const right = unwrapParens(expr.right);
    let lit: string | null = null;
    if (ts.isIdentifier(left) && left.text === "locale" && ts.isStringLiteral(right)) {
      lit = right.text;
    } else if (ts.isIdentifier(right) && right.text === "locale" && ts.isStringLiteral(left)) {
      lit = left.text;
    }
    if (lit === "zh" || lit === "zh-CN") {
      return isEq ? "zh-first" : "en-first";
    }
    if (lit === "en") {
      return isEq ? "en-first" : "zh-first";
    }
  }

  return null;
}

function getPropertyName(prop: ts.PropertyAssignment): string | null {
  if (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) {
    return prop.name.text;
  }
  return null;
}

function hasCompleteMultilocaleProps(propMap: Map<string, ts.PropertyAssignment>): boolean {
  let extraCount = 0;
  for (const loc of EXTRA_LOCALES) {
    if (propMap.has(loc)) extraCount += 1;
  }
  return extraCount === EXTRA_LOCALES.length;
}

function extractFromFile(
  absPath: string,
  defaultSection: ContentSectionId | "shallow" | null
): RawOccurrence[] {
  const sourceText = readFileSync(absPath, "utf-8");
  const scriptKind = absPath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(absPath, sourceText, ts.ScriptTarget.Latest, true, scriptKind);
  const relPath = relative(ROOT, absPath).replace(/\\/g, "/");
  const results: RawOccurrence[] = [];

  const getLine = (node: ts.Node): number =>
    sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;

  // Pre-pass: gather file-level string constants, paired `*_ZH`/`*_EN` string arrays,
  // and `const <alias> = useLocaleCopy("<section>", ...)` bindings.
  const constStrings = new Map<string, ExtractedString>();
  const constStringArrays = new Map<string, { items: ExtractedString[]; line: number }>();
  const copyFnSections = new Map<string, ContentSectionId | undefined>();

  function preVisit(node: ts.Node): void {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      const init = unwrapParens(node.initializer);
      // Detect `const t = useLocaleCopy("section", locale)`
      if (
        ts.isCallExpression(init) &&
        ts.isIdentifier(init.expression) &&
        init.expression.text === "useLocaleCopy" &&
        init.arguments.length >= 1
      ) {
        const secArg = unwrapParens(init.arguments[0]!);
        const secId =
          ts.isStringLiteral(secArg) && CONTENT_SECTION_SET.has(secArg.text)
            ? (secArg.text as ContentSectionId)
            : undefined;
        copyFnSections.set(node.name.text, secId);
      }

      // Capture simple top-level const strings & string arrays
      if (ts.isVariableStatement(node.parent.parent) && node.parent.parent.parent === sf) {
        const strVal = extractStringValue(init, sf, constStrings, false);
        // Skip template expressions here so runtime-evaluated module templates (like STREAM_SAMPLE_EN)
        // are handled via explicit evaluated harvester instead of fake `{ALDER_METRICS}` placeholders.
        if (strVal && !strVal.interpolated) {
          constStrings.set(node.name.text, strVal);
        }
        const arrVal = extractStringArray(init, sf, constStrings);
        if (arrVal) {
          constStringArrays.set(node.name.text, { items: arrVal, line: getLine(node) });
        }
      }
    }
    ts.forEachChild(node, preVisit);
  }
  preVisit(sf);

  // Also treat parameter `t: LocaleCopyFn` as a copy helper bound to defaultSection
  function registerParamAliases(node: ts.Node): void {
    if (
      ts.isParameter(node) &&
      ts.isIdentifier(node.name) &&
      node.type &&
      node.type.getText(sf).includes("LocaleCopyFn")
    ) {
      if (!copyFnSections.has(node.name.text)) {
        copyFnSections.set(node.name.text, undefined);
      }
    }
    ts.forEachChild(node, registerParamAliases);
  }
  registerParamAliases(sf);

  // Extract paired top-level `*_ZH` / `*_EN` string arrays (e.g. `HEATMAP_DAYS_ZH` / `HEATMAP_DAYS_EN`)
  for (const [name, zhArr] of constStringArrays) {
    if (!name.endsWith("_ZH")) continue;
    const enName = `${name.slice(0, -3)}_EN`;
    const enArr = constStringArrays.get(enName);
    if (!enArr || zhArr.items.length !== enArr.items.length) continue;
    for (let i = 0; i < zhArr.items.length; i += 1) {
      const z = zhArr.items[i]!;
      const e = enArr.items[i]!;
      if (z.text !== e.text) {
        results.push({
          file: relPath,
          line: zhArr.line,
          pattern: `const-array:${name}/${enName}`,
          zh: z.text,
          en: e.text,
          interpolated: z.interpolated || e.interpolated,
          placeholders: Array.from(new Set([...e.placeholders, ...z.placeholders])),
        });
      }
    }
  }

  function pushOccurrence(
    section: ContentSectionId | undefined,
    line: number,
    pattern: string,
    zhVal: ExtractedString,
    enVal: ExtractedString
  ): void {
    if (zhVal.text.trim() === "" && enVal.text.trim() === "") return;
    if (zhVal.text === enVal.text) return;
    results.push({
      section,
      file: relPath,
      line,
      pattern,
      zh: zhVal.text,
      en: enVal.text,
      interpolated: zhVal.interpolated || enVal.interpolated,
      placeholders: Array.from(new Set([...enVal.placeholders, ...zhVal.placeholders])),
    });
  }

  function visit(node: ts.Node): void {
    // 1. Wired `resolveLocaleCopy(locale, "<section>", zh, en, vars?)` and `t(zh, en, vars?)` calls
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const callee = node.expression.text;
      if (callee === "resolveLocaleCopy" && node.arguments.length >= 4) {
        const secNode = unwrapParens(node.arguments[1]!);
        const secId =
          ts.isStringLiteral(secNode) && CONTENT_SECTION_SET.has(secNode.text)
            ? (secNode.text as ContentSectionId)
            : undefined;
        const zhVal = extractStringValue(node.arguments[2]!, sf, constStrings, true);
        const enVal = extractStringValue(node.arguments[3]!, sf, constStrings, true);
        if (zhVal && enVal) {
          pushOccurrence(secId, getLine(node), "call:resolveLocaleCopy", zhVal, enVal);
          // Still traverse vars arg if present, in case it holds nested `t(...)` calls
          if (node.arguments[4]) visit(node.arguments[4]);
          return;
        }
      } else if (copyFnSections.has(callee) && node.arguments.length >= 2) {
        const targetSec =
          copyFnSections.get(callee) ??
          (defaultSection && defaultSection !== "shallow" ? defaultSection : undefined);
        const zhVal = extractStringValue(node.arguments[0]!, sf, constStrings, true);
        const enVal = extractStringValue(node.arguments[1]!, sf, constStrings, true);
        if (zhVal && enVal) {
          pushOccurrence(targetSec, getLine(node), `call:${callee}`, zhVal, enVal);
          if (node.arguments[2]) visit(node.arguments[2]);
          return;
        }
      }
    }

    // 2. Ternary expressions: `isZh ? "..." : "..."` & paired string-array ternaries
    if (ts.isConditionalExpression(node)) {
      const kind = classifyLocaleCondition(node.condition);
      if (kind) {
        const trueVal = extractStringValue(node.whenTrue, sf, constStrings, false);
        const falseVal = extractStringValue(node.whenFalse, sf, constStrings, false);
        if (trueVal && falseVal) {
          const zhVal = kind === "zh-first" ? trueVal : falseVal;
          const enVal = kind === "zh-first" ? falseVal : trueVal;
          pushOccurrence(undefined, getLine(node), "ternary", zhVal, enVal);
          return;
        }

        const trueExpr = unwrapParens(node.whenTrue);
        const falseExpr = unwrapParens(node.whenFalse);
        if (
          ts.isArrayLiteralExpression(trueExpr) &&
          ts.isArrayLiteralExpression(falseExpr) &&
          trueExpr.elements.length === falseExpr.elements.length &&
          trueExpr.elements.length > 0
        ) {
          const zhArr = kind === "zh-first" ? trueExpr.elements : falseExpr.elements;
          const enArr = kind === "zh-first" ? falseExpr.elements : trueExpr.elements;
          let matchedAny = false;
          for (let i = 0; i < zhArr.length; i += 1) {
            const zEl = zhArr[i]!;
            const eEl = enArr[i]!;
            if (ts.isSpreadElement(zEl) || ts.isSpreadElement(eEl)) continue;
            const zhVal = extractStringValue(zEl, sf, constStrings, false);
            const enVal = extractStringValue(eEl, sf, constStrings, false);
            if (zhVal && enVal && zhVal.text !== enVal.text) {
              matchedAny = true;
              pushOccurrence(undefined, getLine(node), "ternary-array", zhVal, enVal);
            }
          }
          if (matchedAny) return;
        }
      }
    }

    // 3. Object literals:
    //    - `{ zh, en }`
    //    - `{ <prefix>Zh, <prefix>En | <prefix> }` (string or string[])
    //    - `{ zh<Suffix>, en<Suffix> }` (string or string[])
    if (ts.isObjectLiteralExpression(node)) {
      const propMap = new Map<string, ts.PropertyAssignment>();
      for (const prop of node.properties) {
        if (ts.isPropertyAssignment(prop)) {
          const name = getPropertyName(prop);
          if (name) propMap.set(name, prop);
        }
      }

      if (!hasCompleteMultilocaleProps(propMap)) {
        const zhProp = propMap.get("zh");
        const enProp = propMap.get("en");
        if (zhProp && enProp) {
          const zhVal = extractStringValue(zhProp.initializer, sf, constStrings, true);
          const enVal = extractStringValue(enProp.initializer, sf, constStrings, true);
          if (zhVal && enVal) {
            pushOccurrence(undefined, getLine(zhProp), "obj:zh/en", zhVal, enVal);
          }
        }

        // Suffix style: `<prefix>Zh` / `<prefix>En` (or `<prefix>`)
        for (const [key, prop] of propMap) {
          if (!key.endsWith("Zh") || key === "Zh") continue;
          const prefix = key.slice(0, -2);
          const counterpart = propMap.get(`${prefix}En`) ?? propMap.get(prefix);
          if (!counterpart) continue;

          const zhVal = extractStringValue(prop.initializer, sf, constStrings, true);
          const enVal = extractStringValue(counterpart.initializer, sf, constStrings, true);
          if (zhVal && enVal) {
            pushOccurrence(
              undefined,
              getLine(prop),
              `obj:${key}/${getPropertyName(counterpart) ?? prefix}`,
              zhVal,
              enVal
            );
            continue;
          }

          // Paired string arrays: `rulesZh: [...]` / `rulesEn: [...]`
          const zhArr = extractStringArray(prop.initializer, sf, constStrings);
          const enArr = extractStringArray(counterpart.initializer, sf, constStrings);
          if (zhArr && enArr && zhArr.length === enArr.length) {
            for (let i = 0; i < zhArr.length; i += 1) {
              pushOccurrence(
                undefined,
                getLine(prop),
                `obj-array:${key}/${getPropertyName(counterpart) ?? prefix}`,
                zhArr[i]!,
                enArr[i]!
              );
            }
          }
        }

        // Prefix style: `zh<Suffix>` / `en<Suffix>` (e.g. `zhThesis`/`enThesis`, `zhBody`/`enBody`, `zhName`/`enName`)
        for (const [key, prop] of propMap) {
          if (!/^zh[A-Z]/.test(key)) continue;
          const suffix = key.slice(2);
          const enKey = `en${suffix}`;
          const counterpart = propMap.get(enKey);
          if (!counterpart) continue;

          const zhVal = extractStringValue(prop.initializer, sf, constStrings, true);
          const enVal = extractStringValue(counterpart.initializer, sf, constStrings, true);
          if (zhVal && enVal) {
            pushOccurrence(undefined, getLine(prop), `obj:${key}/${enKey}`, zhVal, enVal);
            continue;
          }

          const zhArr = extractStringArray(prop.initializer, sf, constStrings);
          const enArr = extractStringArray(counterpart.initializer, sf, constStrings);
          if (zhArr && enArr && zhArr.length === enArr.length) {
            for (let i = 0; i < zhArr.length; i += 1) {
              pushOccurrence(
                undefined,
                getLine(prop),
                `obj-array:${key}/${enKey}`,
                zhArr[i]!,
                enArr[i]!
              );
            }
          }
        }
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sf);
  return results;
}

/**
 * Extracts specific `(zhField, enField)` pairs from a named exported array constant in an
 * external source file (outside `apps/web/src/`, e.g. `packages/core/src/*` or `registry/*`).
 */
function extractExternalArrayFields(
  repoRelPath: string,
  exportConstName: string,
  zhField: string,
  enField: string,
  targetSections: readonly ContentSectionId[]
): RawOccurrence[] {
  const absPath = join(ROOT, repoRelPath);
  const sourceText = readFileSync(absPath, "utf-8");
  const scriptKind = absPath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(absPath, sourceText, ts.ScriptTarget.Latest, true, scriptKind);
  const results: RawOccurrence[] = [];

  const getLine = (node: ts.Node): number =>
    sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;

  function visit(node: ts.Node): void {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === exportConstName &&
      node.initializer
    ) {
      const init = unwrapParens(node.initializer);
      const objects: ts.Node[] = ts.isArrayLiteralExpression(init)
        ? [...init.elements]
        : ts.isObjectLiteralExpression(init)
          ? [init]
          : [];
      for (const el of objects) {
        const obj = unwrapParens(el as ts.Expression);
        if (!ts.isObjectLiteralExpression(obj)) continue;
        let zhVal: ExtractedString | null = null;
        let enVal: ExtractedString | null = null;
        for (const prop of obj.properties) {
          if (!ts.isPropertyAssignment(prop)) continue;
          const name = getPropertyName(prop);
          if (name === zhField) zhVal = extractStringValue(prop.initializer, sf);
          if (name === enField) enVal = extractStringValue(prop.initializer, sf);
        }
        if (zhVal && enVal && zhVal.text !== enVal.text) {
          for (const sec of targetSections) {
            results.push({
              section: sec,
              file: repoRelPath,
              line: getLine(obj),
              pattern: `external:${exportConstName}.${zhField}/${enField}`,
              zh: zhVal.text,
              en: enVal.text,
              interpolated: zhVal.interpolated || enVal.interpolated,
              placeholders: Array.from(new Set([...enVal.placeholders, ...zhVal.placeholders])),
            });
          }
        }
      }
      return;
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return results;
}

/**
 * Extracts runtime-evaluated `STREAM_SAMPLE_ZH` / `STREAM_SAMPLE_EN` from
 * `apps/web/src/components/docs/catalog/heavy-demos-stream.tsx` using `ALDER_METRICS`
 * so the dictionary key matches the exact string passed to `t(STREAM_SAMPLE_ZH, STREAM_SAMPLE_EN)` at runtime.
 */
function extractEvaluatedStreamSample(): RawOccurrence[] {
  const demoUniversePath = join(WEB_SRC, "components/docs/catalog/demo-universe.ts");
  const demoSrc = readFileSync(demoUniversePath, "utf-8");
  const batchMatch = demoSrc.match(/workspaceSyncBatch:\s*(\d+)/);
  const docsMatch = demoSrc.match(/activeDocs:\s*(\d+)/);
  const p95Match = demoSrc.match(/syncP95Ms:\s*(\d+)/);
  if (!batchMatch?.[1] || !docsMatch?.[1] || !p95Match?.[1]) return [];

  const syncBatch = Number(batchMatch[1]);
  const activeDocs = Number(docsMatch[1]).toLocaleString("en-US");
  const syncP95Ms = Number(p95Match[1]);

  const streamPath = join(WEB_SRC, "components/docs/catalog/heavy-demos-stream.tsx");
  const streamSrc = readFileSync(streamPath, "utf-8");
  const sf = ts.createSourceFile(
    streamPath,
    streamSrc,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

  const evalTemplate = (expr: ts.Expression): string | null => {
    const node = unwrapParens(expr);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    if (!ts.isTemplateExpression(node)) return null;
    let out = node.head.text;
    for (const span of node.templateSpans) {
      const code = span.expression.getText(sf).trim();
      if (code === "SYNC_BATCH") out += String(syncBatch);
      else if (code.startsWith("ALDER_METRICS.activeDocs.toLocaleString(")) out += activeDocs;
      else if (code === "ALDER_METRICS.syncP95Ms") out += String(syncP95Ms);
      else return null;
      out += span.literal.text;
    }
    return out;
  };

  let zhText: string | null = null;
  let enText: string | null = null;
  let line = 1;

  function visit(node: ts.Node): void {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      if (node.name.text === "STREAM_SAMPLE_ZH") {
        zhText = evalTemplate(node.initializer);
        line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
      } else if (node.name.text === "STREAM_SAMPLE_EN") {
        enText = evalTemplate(node.initializer);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);

  if (!zhText || !enText) return [];
  return [
    {
      section: "components-blocks",
      file: "apps/web/src/components/docs/catalog/heavy-demos-stream.tsx",
      line,
      pattern: "evaluated-const:STREAM_SAMPLE_ZH/EN",
      zh: zhText,
      en: enText,
      interpolated: false,
      placeholders: [],
    },
  ];
}

/**
 * Extracts a short-ID keyed `{ zh, en }` base copy table (e.g. `COMPARISONS_BASE_COPY`)
 * so secondary locale dictionaries store compact short IDs instead of full English paragraphs.
 */
function extractShortIdTable(
  repoRelPath: string,
  exportConstName: string,
  section: ContentSectionId
): RawOccurrence[] {
  const absPath = join(ROOT, repoRelPath);
  if (!existsSync(absPath)) return [];
  const sourceText = readFileSync(absPath, "utf-8");
  const sf = ts.createSourceFile(
    absPath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );
  const results: RawOccurrence[] = [];
  const getLine = (node: ts.Node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;

  function visit(node: ts.Node): void {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === exportConstName &&
      node.initializer
    ) {
      const init = unwrapParens(node.initializer);
      if (ts.isObjectLiteralExpression(init)) {
        for (const prop of init.properties) {
          if (!ts.isPropertyAssignment(prop)) continue;
          const shortId = getPropertyName(prop);
          const entryObj = unwrapParens(prop.initializer);
          if (!shortId || !ts.isObjectLiteralExpression(entryObj)) continue;
          let zhVal: ExtractedString | null = null;
          let enVal: ExtractedString | null = null;
          for (const field of entryObj.properties) {
            if (!ts.isPropertyAssignment(field)) continue;
            const fieldName = getPropertyName(field);
            if (fieldName === "zh") zhVal = extractStringValue(field.initializer, sf);
            if (fieldName === "en") enVal = extractStringValue(field.initializer, sf);
          }
          if (zhVal && enVal && zhVal.text !== enVal.text) {
            results.push({
              section,
              shortId,
              file: repoRelPath,
              line: getLine(prop),
              pattern: `short-id:${exportConstName}`,
              zh: zhVal.text,
              en: enVal.text,
              interpolated: zhVal.interpolated || enVal.interpolated,
              placeholders: Array.from(new Set([...enVal.placeholders, ...zhVal.placeholders])),
            });
          }
        }
      }
      return;
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return results;
}

function buildSectionCatalog(occurrences: RawOccurrence[]): {
  entries: CatalogEntry[];
  homonymEnKeys: string[];
  interpolatedCount: number;
} {
  const zhByEn = new Map<string, Set<string>>();
  for (const occ of occurrences) {
    if (occ.shortId) continue;
    let set = zhByEn.get(occ.en);
    if (!set) {
      set = new Set();
      zhByEn.set(occ.en, set);
    }
    set.add(occ.zh);
  }
  const homonymEnSet = new Set<string>();
  for (const [en, zhSet] of zhByEn) {
    if (zhSet.size > 1) homonymEnSet.add(en);
  }

  const byPair = new Map<string, CatalogEntry>();
  for (const occ of occurrences) {
    const disambiguatedKey = occ.shortId ?? `${occ.en}\u0000${occ.zh}`;
    const canonicalKey = occ.shortId ?? (homonymEnSet.has(occ.en) ? disambiguatedKey : occ.en);
    let entry = byPair.get(disambiguatedKey);
    if (!entry) {
      entry = {
        key: canonicalKey,
        disambiguatedKey,
        en: occ.en,
        zh: occ.zh,
        interpolated: occ.interpolated,
        placeholders: [...occ.placeholders],
        occurrences: [],
      };
      byPair.set(disambiguatedKey, entry);
    }
    entry.occurrences.push({ file: occ.file, line: occ.line, pattern: occ.pattern });
  }

  const entries = [...byPair.values()];
  const interpolatedCount = entries.filter((e) => e.interpolated).length;
  return {
    entries,
    homonymEnKeys: [...homonymEnSet].sort(),
    interpolatedCount,
  };
}

function hasOwn(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

interface DeltaEntry {
  key: string;
  disambiguatedKey: string;
  en: string;
  zh: string;
  placeholders: string[];
  isHomonym: boolean;
  missingInLocales: ExtraLocale[];
}

async function computeDelta(
  catalogsBySection: Map<ContentSectionId, { entries: CatalogEntry[]; homonymEnKeys: string[] }>
): Promise<{
  generatedAt: string;
  totalDeltaEntries: number;
  sections: Record<
    ContentSectionId,
    {
      totalEntries: number;
      deltaCount: number;
      homonymEnKeys: string[];
      entries: DeltaEntry[];
    }
  >;
}> {
  const sectionsOut = {} as Record<
    ContentSectionId,
    {
      totalEntries: number;
      deltaCount: number;
      homonymEnKeys: string[];
      entries: DeltaEntry[];
    }
  >;

  let totalDeltaEntries = 0;

  for (const sec of CONTENT_SECTIONS) {
    const catalog = catalogsBySection.get(sec)!;
    const loadedDicts = new Map<ExtraLocale, Readonly<Record<string, string>> | null>();

    for (const loc of EXTRA_LOCALES) {
      const filePath = join(CONTENT_LOCALES_DIR, loc, `${sec}.ts`);
      if (!existsSync(filePath)) {
        loadedDicts.set(loc, null);
        continue;
      }
      const mod = (await import(pathToFileURL(filePath).href)) as {
        default?: Record<string, string>;
        DICTIONARY?: Record<string, string>;
        CONTENT?: Record<string, string>;
        COPY?: Record<string, string>;
      };
      loadedDicts.set(loc, mod.default ?? mod.DICTIONARY ?? mod.CONTENT ?? mod.COPY ?? {});
    }

    const deltaEntries: DeltaEntry[] = [];
    for (const entry of catalog.entries) {
      const isHomonym = entry.key === entry.disambiguatedKey;
      const missingInLocales: ExtraLocale[] = [];

      for (const loc of EXTRA_LOCALES) {
        const dict = loadedDicts.get(loc);
        if (!dict) {
          missingInLocales.push(loc);
          continue;
        }
        const hit = hasOwn(dict, entry.disambiguatedKey) || (!isHomonym && hasOwn(dict, entry.key));
        if (!hit) {
          missingInLocales.push(loc);
        }
      }

      if (missingInLocales.length > 0) {
        deltaEntries.push({
          key: entry.key,
          disambiguatedKey: entry.disambiguatedKey,
          en: entry.en,
          zh: entry.zh,
          placeholders: entry.placeholders,
          isHomonym,
          missingInLocales,
        });
      }
    }

    totalDeltaEntries += deltaEntries.length;
    sectionsOut[sec] = {
      totalEntries: catalog.entries.length,
      deltaCount: deltaEntries.length,
      homonymEnKeys: catalog.homonymEnKeys,
      entries: deltaEntries,
    };
  }

  return {
    generatedAt: new Date().toISOString(),
    totalDeltaEntries,
    sections: sectionsOut,
  };
}

async function main(): Promise<void> {
  const outArgIndex = process.argv.indexOf("--out");
  const outDir =
    outArgIndex >= 0 && process.argv[outArgIndex + 1]
      ? resolve(process.argv[outArgIndex + 1]!)
      : DEFAULT_OUT_DIR;

  const files: string[] = [];
  for (const root of SCAN_ROOTS) {
    collectSourceFiles(root, files);
  }
  files.sort();

  const buckets = new Map<ContentSectionId | "shallow" | "unmapped", RawOccurrence[]>();
  const filesByBucket = new Map<ContentSectionId | "shallow" | "unmapped", Set<string>>();

  for (const sec of CONTENT_SECTIONS) {
    buckets.set(sec, []);
    filesByBucket.set(sec, new Set());
  }
  buckets.set("shallow", []);
  filesByBucket.set("shallow", new Set());
  buckets.set("unmapped", []);
  filesByBucket.set("unmapped", new Set());

  for (const absPath of files) {
    const relPath = relative(ROOT, absPath).replace(/\\/g, "/");
    const defaultSection = resolveFileSection(relPath) ?? "unmapped";
    const occs = extractFromFile(absPath, defaultSection === "unmapped" ? null : defaultSection);
    for (const occ of occs) {
      const target = occ.section ?? defaultSection;
      buckets.get(target)!.push(occ);
      filesByBucket.get(target)!.add(relPath);
    }
  }

  // External runtime-imported bilingual preset tables
  const externalOccurrences: RawOccurrence[] = [
    ...extractExternalArrayFields(
      "packages/core/src/principles.ts",
      "TONE_PRINCIPLES",
      "zhName",
      "enName",
      ["system-brand"]
    ),
    ...extractExternalArrayFields(
      "packages/core/src/theme-engine.ts",
      "TONE_ACCENT_PRESETS",
      "labelZh",
      "labelEn",
      ["home", "system-foundations"]
    ),
    ...extractExternalArrayFields(
      "packages/core/src/theme-engine.ts",
      "TONE_FONT_PRESETS",
      "labelZh",
      "labelEn",
      ["home"]
    ),
    ...extractExternalArrayFields(
      "packages/tokens/src/schema/palettes.ts",
      "TONE_CANVAS_PRESETS_SCHEMA",
      "labelZh",
      "labelEn",
      ["home"]
    ),
    ...extractExternalArrayFields(
      "registry/systems/brands/tone/modules/icons.tsx",
      "TONE_ANIMATED_ICONS",
      "labelZh",
      "labelEn",
      ["home"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "AI_PROMPT_GROUPS",
      "zhTitle",
      "enTitle",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "AI_FLAGSHIP_PROMPT",
      "zhTitle",
      "enTitle",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "AI_PROMPT_ITEMS",
      "zhTitle",
      "enTitle",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "BUILD_SCREEN_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "BLIND_REVIEW_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "THEME_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "DOCS_BRIDGE_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "EXPORT_TOKEN_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "CONSTRAINED_GENUI_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractExternalArrayFields(
      "apps/web/src/data/ai-prompts.ts",
      "OPEN_GENUI_PROTOCOL_OPTIONS",
      "zhLabel",
      "enLabel",
      ["ai"]
    ),
    ...extractEvaluatedStreamSample(),
    ...extractShortIdTable(
      "apps/web/src/lib/i18n/content/comparisons-schema.ts",
      "COMPARISONS_BASE_COPY",
      "comparisons"
    ),
  ];

  for (const occ of externalOccurrences) {
    if (!occ.section) continue;
    buckets.get(occ.section)!.push(occ);
    filesByBucket.get(occ.section)!.add(occ.file);
  }

  mkdirSync(outDir, { recursive: true });

  const catalogsBySection = new Map<
    ContentSectionId,
    { entries: CatalogEntry[]; homonymEnKeys: string[] }
  >();

  const summaryRows: Array<{
    section: string;
    files: number;
    occurrences: number;
    uniquePairs: number;
    interpolated: number;
    homonyms: number;
    fileList: string[];
  }> = [];

  let totalOccurrences = 0;
  let totalUniquePairs = 0;
  let totalInterpolated = 0;
  let totalHomonyms = 0;

  for (const sec of CONTENT_SECTIONS) {
    const occs = buckets.get(sec)!;
    const fileList = [...filesByBucket.get(sec)!].sort();
    const { entries, homonymEnKeys, interpolatedCount } = buildSectionCatalog(occs);
    catalogsBySection.set(sec, { entries, homonymEnKeys });

    writeFileSync(
      join(outDir, `${sec}.json`),
      JSON.stringify(
        {
          section: sec,
          files: fileList,
          totalOccurrences: occs.length,
          uniqueCount: entries.length,
          interpolatedCount,
          homonymCount: homonymEnKeys.length,
          homonymEnKeys,
          entries,
        },
        null,
        2
      ) + "\n",
      "utf-8"
    );

    summaryRows.push({
      section: sec,
      files: fileList.length,
      occurrences: occs.length,
      uniquePairs: entries.length,
      interpolated: interpolatedCount,
      homonyms: homonymEnKeys.length,
      fileList,
    });
    totalOccurrences += occs.length;
    totalUniquePairs += entries.length;
    totalInterpolated += interpolatedCount;
    totalHomonyms += homonymEnKeys.length;
  }

  const shallowOccs = buckets.get("shallow")!;
  const shallowCatalog = buildSectionCatalog(shallowOccs);
  const unmappedOccs = buckets.get("unmapped")!;
  const unmappedFiles = [...filesByBucket.get("unmapped")!].sort();

  const delta = await computeDelta(catalogsBySection);
  writeFileSync(join(outDir, "delta.json"), JSON.stringify(delta, null, 2) + "\n", "utf-8");

  writeFileSync(
    join(outDir, "summary.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        sections: summaryRows,
        totals: {
          sections: CONTENT_SECTIONS.length,
          occurrences: totalOccurrences,
          uniquePairs: totalUniquePairs,
          interpolated: totalInterpolated,
          homonyms: totalHomonyms,
          deltaEntries: delta.totalDeltaEntries,
        },
        shallow: {
          files: [...filesByBucket.get("shallow")!].sort(),
          occurrences: shallowOccs.length,
          uniquePairs: shallowCatalog.entries.length,
        },
        unmapped: {
          files: unmappedFiles,
          occurrences: unmappedOccs.length,
        },
      },
      null,
      2
    ) + "\n",
    "utf-8"
  );

  console.log("| Section | Files | Occurrences | Unique | Interpolated | Homonyms | Delta |");
  console.log("|---|---:|---:|---:|---:|---:|---:|");
  for (const row of summaryRows) {
    const secDelta = delta.sections[row.section as ContentSectionId].deltaCount;
    console.log(
      `| ${row.section} | ${row.files} | ${row.occurrences} | ${row.uniquePairs} | ${row.interpolated} | ${row.homonyms} | ${secDelta} |`
    );
  }
  console.log(
    `| **TOTAL (16 sections)** | — | **${totalOccurrences}** | **${totalUniquePairs}** | **${totalInterpolated}** | **${totalHomonyms}** | **${delta.totalDeltaEntries}** |`
  );
  console.log(
    `\nShallow pages (inline pickLocalized): ${shallowOccs.length} occurrences (${shallowCatalog.entries.length} unique) across ${filesByBucket.get("shallow")!.size} files.`
  );
  console.log(`Unmapped files with bilingual strings: ${unmappedFiles.length}`);
  console.log(`Wrote per-section catalogs & delta.json to: ${outDir}`);
}

if (isDirectExecution(import.meta.url)) {
  void main();
}
