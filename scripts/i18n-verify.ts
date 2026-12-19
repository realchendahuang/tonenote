/* ==========================================================================
 * Tone UI · 10-Locale Content Localization Verifier
 *
 * Verifies per-(locale, section) dictionaries under:
 *   apps/web/src/lib/i18n/content/locales/<locale>/<section>.ts
 * against the AST-extracted catalogs in `<catalogDir>/<section>.json`
 * (via `--catalog <dir>`, `TONE_I18N_CATALOG_DIR`, or default `.tone/i18n-catalog`):
 *   1. 100% key coverage (requiring `${en}\u0000${zh}` for homonyms, `key` or `disambiguatedKey` otherwise)
 *   2. 100% `{varName}` placeholder parity (zero missing or renamed placeholders)
 *   3. `zh-tw` zero Mainland-terminology blocklist & Simplified-character leaks
 *   4. Non-empty & non-untranslated prose guard (>20 chars matching `en` excluding code/DNT)
 *   5. Duplicate object-literal key detection via TypeScript AST
 *
 * Usage:
 *   pnpm exec tsx scripts/i18n-verify.ts --locale ja
 *   pnpm exec tsx scripts/i18n-verify.ts --locale zh-tw --section home,ai
 *   pnpm exec tsx scripts/i18n-verify.ts --all
 * ========================================================================== */

import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { isDirectExecution } from "./_shared/fs.ts";
import { CONTENT_SECTIONS, type ContentSectionId } from "./i18n-extract.ts";

const ROOT = resolve(import.meta.dirname, "..");
export const CONTENT_LOCALES_DIR = join(ROOT, "apps/web/src/lib/i18n/content/locales");
export const DEFAULT_CATALOG_DIR = process.env.TONE_I18N_CATALOG_DIR?.trim()
  ? resolve(process.env.TONE_I18N_CATALOG_DIR.trim())
  : join(ROOT, ".tone/i18n-catalog");

export const EXTRA_LOCALES = ["ja", "zh-tw", "ko", "fr", "de", "es", "pt", "ar"] as const;
export type ExtraLocale = (typeof EXTRA_LOCALES)[number];

const EXTRA_LOCALE_SET = new Set<string>(EXTRA_LOCALES);
const CONTENT_SECTION_SET = new Set<string>(CONTENT_SECTIONS);

export interface ExtractedCatalogEntry {
  readonly key: string;
  readonly disambiguatedKey: string;
  readonly en: string;
  readonly zh: string;
  readonly interpolated: boolean;
  readonly placeholders: readonly string[];
}

export interface ExtractedSectionCatalog {
  readonly section: ContentSectionId;
  readonly totalOccurrences: number;
  readonly uniqueCount: number;
  readonly homonymCount: number;
  readonly homonymEnKeys: readonly string[];
  readonly entries: readonly ExtractedCatalogEntry[];
}

/**
 * Strictly forbidden Mainland Chinese terms in `zh-tw` (from `i18n-glossary.md` §5.1).
 * Context-sensitive single words (`文件`, `命令`, `項目`, `通過`, `渲染`) are checked via
 * unambiguous collocations below to avoid false positives on authentic Taiwan phrasing.
 */
export const ZH_TW_FORBIDDEN_TERMS: ReadonlyArray<{ term: string; preferred: string }> = [
  { term: "組件", preferred: "元件" },
  { term: "默認", preferred: "預設" },
  { term: "交互", preferred: "互動" },
  { term: "屏幕", preferred: "螢幕" },
  { term: "數據", preferred: "資料" },
  { term: "代碼", preferred: "程式碼" },
  { term: "源碼", preferred: "原始碼" },
  { term: "信息", preferred: "資訊" },
  { term: "支持", preferred: "支援" },
  { term: "優化", preferred: "最佳化" },
  { term: "鼠標", preferred: "滑鼠" },
  { term: "菜單", preferred: "選單" },
  { term: "搜索", preferred: "搜尋" },
  { term: "滾動", preferred: "捲動" },
  { term: "鏈接", preferred: "連結" },
  { term: "布局", preferred: "版面配置" },
  { term: "光標", preferred: "游標" },
  { term: "自定義", preferred: "自訂" },
  { term: "字號", preferred: "字級" },
  { term: "博客", preferred: "部落格" },
  { term: "當前", preferred: "目前" },
  { term: "切換到", preferred: "切換至" },
  { term: "異步", preferred: "非同步" },
  { term: "加載", preferred: "載入" },
  { term: "反饋", preferred: "回饋" },
  { term: "調用", preferred: "呼叫" },
  { term: "導入", preferred: "匯入" },
  { term: "導出", preferred: "匯出" },
  { term: "復位", preferred: "重設" },
  { term: "撤銷", preferred: "復原" },
  { term: "取色器", preferred: "選色器" },
  { term: "模版", preferred: "範本" },
  { term: "導航", preferred: "導覽" },
  { term: "打開", preferred: "開啟" },
  { term: "網絡", preferred: "網路" },
  { term: "兼容", preferred: "相容" },
  // Unambiguous Mainland collocations for context-dependent nouns
  { term: "文件上傳", preferred: "檔案上傳" },
  { term: "上傳文件", preferred: "上傳檔案" },
  { term: "下載文件", preferred: "下載檔案" },
  { term: "配置文件", preferred: "設定檔" },
  { term: "通過 CLI", preferred: "透過 CLI" },
  { term: "通過 shadcn", preferred: "透過 shadcn" },
  // Simplified Chinese leaks (accidental copy-paste from `zh`)
  { term: "组件", preferred: "元件" },
  { term: "默认", preferred: "預設" },
  { term: "数据", preferred: "資料" },
  { term: "代码", preferred: "程式碼" },
  { term: "菜单", preferred: "選單" },
  { term: "滚动", preferred: "捲動" },
  { term: "链接", preferred: "連結" },
  { term: "加载", preferred: "載入" },
  { term: "反馈", preferred: "回饋" },
  { term: "导航", preferred: "導覽" },
  { term: "网络", preferred: "網路" },
  { term: "无障碍", preferred: "無障礙" },
  { term: "复选框", preferred: "核取方塊" },
  { term: "输入框", preferred: "輸入框" },
  { term: "开关", preferred: "開關" },
  { term: "按钮", preferred: "按鈕" },
  { term: "颜色", preferred: "顏色" },
  { term: "字体", preferred: "字體" },
  { term: "样式", preferred: "樣式" },
  { term: "点击", preferred: "點擊" },
  { term: "设置", preferred: "設定" },
  { term: "创建", preferred: "建立" },
  { term: "编辑", preferred: "編輯" },
  { term: "删除", preferred: "刪除" },
  { term: "确认", preferred: "確認" },
  { term: "复制", preferred: "複製" },
  { term: "标签", preferred: "標籤" },
  { term: "图标", preferred: "圖示" },
  { term: "语言", preferred: "語言" },
];

const PLACEHOLDER_RE = /\{([A-Za-z0-9_]+)\}/g;

export function extractPlaceholders(text: string): string[] {
  const names = new Set<string>();
  for (const match of text.matchAll(PLACEHOLDER_RE)) {
    if (match[1]) names.add(match[1]);
  }
  return [...names].sort();
}

function hasOwn(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

const UNIVERSAL_DNT_RE =
  /\b(?:Tone UI|TN-BRAND-111|Base UI|shadcn\/ui|shadcn-vue|shadcn|Oil UI|Impeccable|Radix Sand|Radix UI|Radix|Tailwind CSS(?:\s+v\d+)?|React(?:\s+\d+)?|Vue(?:\s+\d+)?|Nuxt|Svelte(?:\s+\d+)?|SolidJS|Astro|HTMX|TanStack Router|Lucide|Figma|SwiftUI|Jetpack Compose|Flutter|React Native|Expo|HarmonyOS ArkUI|GitHub|Cloudflare|OpenUI|AG-UI|A2UI|WebMCP|MCP|OKLCH|WCAG(?:\s+[\d.]+\s+[A-Z]+)?|APCA|WAAPI|ARIA|CSS|HTML|SVG|DOM|CLI|JSON-LD|JSON|URL|KPI|OTP|PIN|RTL|LTR|CJK|SFX|CSP|CLS|ToneNote|Instrument Sans|Inter(?:\s+v[\d.]+)?|MiSans VF|HarmonyOS Sans|OPPO Sans(?:\s+[\d.]+)?|IBM Plex Mono|PingFang SC)\b/g;

const LATIN_CANONICAL_TERMS_RE =
  /\b(?:Design System|Theme Studio|Popover|Overlay|Toast|Showcase)\b/g;

/**
 * Returns `true` when an English string longer than 20 chars is legitimately identical
 * across locales (CLI command, URL, CSS token/selector, code snippet, version/font/brand spec,
 * or Latin-locale canonical glossary term like `Design System — Tone UI` in `fr`/`pt`).
 */
export function isExemptFromUntranslatedCheck(en: string, locale?: ExtraLocale): boolean {
  const trimmed = en.trim();
  if (trimmed.length <= 20) return true;
  // Any >20-char token with zero whitespace is a Tailwind class, CSS function, URL, path, email, or identifier — never prose.
  if (!/\s/.test(trimmed)) return true;
  if (
    /^(?:https?:\/\/|\/[a-z0-9_./-]+|npx\s|pnpm\s|npm\s|yarn\s|bunx?\s|curl\s|node\s|git\s|import\s|export\s|const\s|let\s|<[A-Za-z]|--tone-|\.tone-|@[a-z0-9-]+\/)/.test(
      trimmed
    )
  ) {
    return true;
  }

  let stripped = trimmed
    .replace(/\{[A-Za-z0-9_]+\}/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/--[a-z0-9-]+/gi, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(UNIVERSAL_DNT_RE, " ");

  if (locale === "fr" || locale === "pt" || locale === "de" || locale === "es") {
    stripped = stripped.replace(LATIN_CANONICAL_TERMS_RE, " ");
  }

  // Count remaining English words (lowercase prose words OR total alphabetic words)
  const remainingWords = stripped.match(/\b[A-Za-z]{3,}\b/g) ?? [];
  const lowercaseProseWords = stripped.match(/\b[a-z]{3,}\b/g) ?? [];

  if (remainingWords.length === 0) return true;
  // Title/formula with only proper nouns / acronyms (< 2 lowercase prose words and <= 2 remaining words)
  if (lowercaseProseWords.length < 2 && remainingWords.length <= 2) return true;

  return false;
}

export function findDuplicateKeysInDictionaryFile(absPath: string): string[] {
  const sourceText = readFileSync(absPath, "utf-8");
  const sf = ts.createSourceFile(
    absPath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );
  const duplicates: string[] = [];

  function checkObj(obj: ts.ObjectLiteralExpression): void {
    const seen = new Set<string>();
    for (const prop of obj.properties) {
      if (!ts.isPropertyAssignment(prop)) continue;
      let key: string | null = null;
      if (ts.isStringLiteral(prop.name) || ts.isNoSubstitutionTemplateLiteral(prop.name)) {
        key = prop.name.text;
      } else if (ts.isIdentifier(prop.name)) {
        key = prop.name.text;
      }
      if (key === null) continue;
      if (seen.has(key)) {
        duplicates.push(key);
      } else {
        seen.add(key);
      }
    }
  }

  function visit(node: ts.Node): void {
    if (ts.isExportAssignment(node)) {
      let expr = node.expression;
      while (
        ts.isAsExpression(expr) ||
        ts.isSatisfiesExpression(expr) ||
        ts.isParenthesizedExpression(expr)
      ) {
        expr = expr.expression;
      }
      if (ts.isObjectLiteralExpression(expr)) {
        checkObj(expr);
      }
      return;
    }
    if (ts.isVariableStatement(node)) {
      for (const decl of node.declarationList.declarations) {
        if (decl.initializer) {
          let expr = decl.initializer;
          while (
            ts.isAsExpression(expr) ||
            ts.isSatisfiesExpression(expr) ||
            ts.isParenthesizedExpression(expr)
          ) {
            expr = expr.expression;
          }
          if (ts.isObjectLiteralExpression(expr)) {
            checkObj(expr);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return duplicates;
}

export interface SectionVerificationResult {
  locale: ExtraLocale;
  section: ContentSectionId;
  filePath: string;
  fileExists: boolean;
  totalExpected: number;
  coveredCount: number;
  missingKeys: string[];
  emptyKeys: string[];
  duplicateKeys: string[];
  placeholderMismatches: Array<{ key: string; expected: string[]; actual: string[] }>;
  zhTwViolations: Array<{ key: string; term: string; preferred: string; value: string }>;
  untranslatedSuspects: Array<{ key: string; value: string }>;
  ok: boolean;
}

export function verifyDictionaryAgainstCatalog(
  locale: ExtraLocale,
  section: ContentSectionId,
  catalog: ExtractedSectionCatalog,
  dictionary: Readonly<Record<string, string>>,
  filePath: string,
  duplicateKeys: string[] = []
): SectionVerificationResult {
  const missingKeys: string[] = [];
  const emptyKeys: string[] = [];
  const placeholderMismatches: Array<{ key: string; expected: string[]; actual: string[] }> = [];
  const zhTwViolations: Array<{ key: string; term: string; preferred: string; value: string }> = [];
  const untranslatedSuspects: Array<{ key: string; value: string }> = [];

  let coveredCount = 0;

  for (const entry of catalog.entries) {
    const isHomonym = entry.key === entry.disambiguatedKey;
    let value: string | undefined;
    let matchedKey = entry.key;

    if (hasOwn(dictionary, entry.disambiguatedKey)) {
      value = dictionary[entry.disambiguatedKey];
      matchedKey = entry.disambiguatedKey;
    } else if (!isHomonym && hasOwn(dictionary, entry.key)) {
      value = dictionary[entry.key];
      matchedKey = entry.key;
    }

    if (value === undefined) {
      missingKeys.push(entry.key);
      continue;
    }

    const allowsEmpty = entry.en.trim().length === 0 || entry.zh.trim().length === 0;
    if (typeof value !== "string" || (!allowsEmpty && value.trim().length === 0)) {
      emptyKeys.push(matchedKey);
      continue;
    }

    coveredCount += 1;

    // Placeholder check
    const expectedVars = extractPlaceholders(entry.en);
    const actualVars = extractPlaceholders(value);
    if (
      expectedVars.length !== actualVars.length ||
      expectedVars.some((v, idx) => v !== actualVars[idx])
    ) {
      placeholderMismatches.push({
        key: matchedKey,
        expected: expectedVars,
        actual: actualVars,
      });
    }

    // zh-tw Mainland terminology & Simplified Chinese guard
    if (locale === "zh-tw") {
      for (const rule of ZH_TW_FORBIDDEN_TERMS) {
        if (value.includes(rule.term)) {
          zhTwViolations.push({
            key: matchedKey,
            term: rule.term,
            preferred: rule.preferred,
            value,
          });
        }
      }
    }

    // Untranslated prose check (>20 chars identical to English, non-code/non-DNT)
    if (value.trim() === entry.en.trim() && !isExemptFromUntranslatedCheck(entry.en, locale)) {
      untranslatedSuspects.push({ key: matchedKey, value });
    }
  }

  const ok =
    missingKeys.length === 0 &&
    emptyKeys.length === 0 &&
    duplicateKeys.length === 0 &&
    placeholderMismatches.length === 0 &&
    zhTwViolations.length === 0 &&
    untranslatedSuspects.length === 0;

  return {
    locale,
    section,
    filePath,
    fileExists: true,
    totalExpected: catalog.entries.length,
    coveredCount,
    missingKeys,
    emptyKeys,
    duplicateKeys,
    placeholderMismatches,
    zhTwViolations,
    untranslatedSuspects,
    ok,
  };
}

export function loadSectionCatalog(
  section: ContentSectionId,
  catalogDir = DEFAULT_CATALOG_DIR
): ExtractedSectionCatalog {
  const path = join(catalogDir, `${section}.json`);
  if (!existsSync(path)) {
    throw new Error(
      `Missing extracted catalog "${path}". Run "pnpm exec tsx scripts/i18n-extract.ts --out ${catalogDir}" first, or pass --catalog <dir> / set TONE_I18N_CATALOG_DIR.`
    );
  }
  return JSON.parse(readFileSync(path, "utf-8")) as ExtractedSectionCatalog;
}

export async function verifyLocaleSection(
  locale: ExtraLocale,
  section: ContentSectionId,
  options?: { catalogDir?: string; localesDir?: string }
): Promise<SectionVerificationResult> {
  const catalogDir = options?.catalogDir ?? DEFAULT_CATALOG_DIR;
  const localesDir = options?.localesDir ?? CONTENT_LOCALES_DIR;
  const catalog = loadSectionCatalog(section, catalogDir);
  const filePath = join(localesDir, locale, `${section}.ts`);

  if (!existsSync(filePath)) {
    return {
      locale,
      section,
      filePath,
      fileExists: false,
      totalExpected: catalog.entries.length,
      coveredCount: 0,
      missingKeys: catalog.entries.map((e) => e.key),
      emptyKeys: [],
      duplicateKeys: [],
      placeholderMismatches: [],
      zhTwViolations: [],
      untranslatedSuspects: [],
      ok: false,
    };
  }

  const duplicateKeys = findDuplicateKeysInDictionaryFile(filePath);
  const mod = (await import(pathToFileURL(filePath).href)) as {
    default?: Record<string, string>;
    DICTIONARY?: Record<string, string>;
    CONTENT?: Record<string, string>;
    COPY?: Record<string, string>;
  };
  const dict = mod.default ?? mod.DICTIONARY ?? mod.CONTENT ?? mod.COPY ?? {};

  return verifyDictionaryAgainstCatalog(locale, section, catalog, dict, filePath, duplicateKeys);
}

function parseListArg(args: string[], flag: string): string[] {
  const values: string[] = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === flag && args[i + 1]) {
      values.push(
        ...args[i + 1]!.split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
      i += 1;
    }
  }
  return values;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const jsonMode = args.includes("--json");
  const catalogArg = parseListArg(args, "--catalog")[0];
  const catalogDir = catalogArg ? resolve(catalogArg) : DEFAULT_CATALOG_DIR;

  const rawLocales = parseListArg(args, "--locale");
  const locales: ExtraLocale[] =
    rawLocales.length > 0
      ? rawLocales.map((loc) => {
          const normalized = loc.toLowerCase();
          if (!EXTRA_LOCALE_SET.has(normalized)) {
            throw new Error(
              `Unknown extra locale "${loc}". Expected one of: ${EXTRA_LOCALES.join(", ")}`
            );
          }
          return normalized as ExtraLocale;
        })
      : [...EXTRA_LOCALES];

  const rawSections = parseListArg(args, "--section");
  const sections: ContentSectionId[] =
    rawSections.length > 0
      ? rawSections.map((sec) => {
          if (!CONTENT_SECTION_SET.has(sec)) {
            throw new Error(
              `Unknown section "${sec}". Expected one of: ${CONTENT_SECTIONS.join(", ")}`
            );
          }
          return sec as ContentSectionId;
        })
      : [...CONTENT_SECTIONS];

  const results: SectionVerificationResult[] = [];
  for (const locale of locales) {
    for (const section of sections) {
      results.push(await verifyLocaleSection(locale, section, { catalogDir }));
    }
  }

  if (jsonMode) {
    console.log(JSON.stringify({ results }, null, 2));
  } else {
    console.log(
      "| Locale | Section | Coverage | Missing | Empty | Dup | Placeholders | zh-tw | Untranslated | Status |"
    );
    console.log("|---|---|---:|---:|---:|---:|---:|---:|---:|---|");
    for (const r of results) {
      const pct =
        r.totalExpected === 0
          ? "100%"
          : `${((r.coveredCount / r.totalExpected) * 100).toFixed(1)}%`;
      const status = !r.fileExists ? "MISSING FILE" : r.ok ? "PASS" : "FAIL";
      console.log(
        `| ${r.locale} | ${r.section} | ${r.coveredCount}/${r.totalExpected} (${pct}) | ${r.missingKeys.length} | ${r.emptyKeys.length} | ${r.duplicateKeys.length} | ${r.placeholderMismatches.length} | ${r.zhTwViolations.length} | ${r.untranslatedSuspects.length} | ${status} |`
      );
    }

    const failures = results.filter((r) => !r.ok);
    if (failures.length > 0) {
      console.log("\nDetails (first 5 issues per failing section):");
      for (const f of failures) {
        if (!f.fileExists) {
          console.log(`- [${f.locale}/${f.section}] missing file: ${f.filePath}`);
          continue;
        }
        if (f.missingKeys.length > 0) {
          console.log(
            `- [${f.locale}/${f.section}] missing ${f.missingKeys.length} key(s): ${f.missingKeys
              .slice(0, 5)
              .map((k) => JSON.stringify(k))
              .join(", ")}`
          );
        }
        if (f.emptyKeys.length > 0) {
          console.log(
            `- [${f.locale}/${f.section}] empty ${f.emptyKeys.length} key(s): ${f.emptyKeys
              .slice(0, 5)
              .map((k) => JSON.stringify(k))
              .join(", ")}`
          );
        }
        if (f.duplicateKeys.length > 0) {
          console.log(
            `- [${f.locale}/${f.section}] duplicate keys: ${f.duplicateKeys
              .slice(0, 5)
              .map((k) => JSON.stringify(k))
              .join(", ")}`
          );
        }
        if (f.placeholderMismatches.length > 0) {
          for (const pm of f.placeholderMismatches.slice(0, 5)) {
            console.log(
              `- [${f.locale}/${f.section}] placeholder mismatch for ${JSON.stringify(pm.key)}: expected [${pm.expected.join(", ")}], got [${pm.actual.join(", ")}]`
            );
          }
        }
        if (f.zhTwViolations.length > 0) {
          for (const v of f.zhTwViolations.slice(0, 5)) {
            console.log(
              `- [${f.locale}/${f.section}] zh-tw forbidden "${v.term}" (use "${v.preferred}") in ${JSON.stringify(v.key)} -> ${JSON.stringify(v.value)}`
            );
          }
        }
        if (f.untranslatedSuspects.length > 0) {
          for (const u of f.untranslatedSuspects.slice(0, 5)) {
            console.log(
              `- [${f.locale}/${f.section}] untranslated suspect: ${JSON.stringify(u.key)}`
            );
          }
        }
      }
    }
  }

  const failedCount = results.filter((r) => !r.ok).length;
  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

if (isDirectExecution(import.meta.url)) {
  void main();
}
