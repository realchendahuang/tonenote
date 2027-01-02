import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import * as esbuild from "esbuild";
import { COMPONENT_CATALOG_INDEX } from "../apps/web/src/components/docs/catalog-index.ts";
import {
  auditBrandComplianceRules,
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
} from "../packages/core/src/audit.ts";
import {
  buildShadcnCssVariables,
  computeWcagContrast,
  normalizeHexOrNull,
} from "../packages/core/src/exporters.ts";
import {
  TONE_GLOBAL_SKILL_HOST_ROOTS,
  TONE_INIT_HOST_TARGETS,
  TONE_INSTALL_SH_LINK_ROOTS,
} from "../packages/core/src/hosts.ts";
import { TONE_PRINCIPLES } from "../packages/core/src/principles.ts";
import { TONE_ACCENT_PRESETS } from "../packages/core/src/theme-engine.ts";
import {
  TONE_UI_DISPLAY_VERSION,
  type SystemKind,
  type SystemManifest,
} from "../packages/core/src/types.ts";
import { TONE_DEFAULT_ACCENT } from "../packages/core/src/web/contracts.ts";
import {
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_MOTION_SCHEMA,
  TONE_SAND_CANVAS_SCHEMA,
  validateToneTokenSchema,
} from "../packages/tokens/src/index.ts";
import { TONE_CHART_SCHEMA, TONE_SWITCH_SCHEMA } from "../packages/tokens/src/schema/palettes.ts";
import { TONE_INSPECTOR_RULE_IDS } from "../packages/vanilla/src/inspector.ts";
import * as toneMotionTokens from "../registry/systems/brands/tone/modules/motion-tokens.ts";
import {
  extractCssBlocksBySelectorPrefix,
  extractCssRootAndDarkVars,
  extractDeclaredCssVars,
  stripCssComments,
} from "./_shared/css.ts";
import { isDirectExecution } from "./_shared/fs.ts";
import {
  checkTypeScriptSyntax,
  collectModuleSpecifiersAst,
  extractExportedStringArrayAst,
  extractTsInterfacePropNamesAst,
  extractTsOptionalPropLiteralsAst,
  extractTsStringUnionMembersAst,
  stripTsCommentsAst,
} from "./_shared/ts-ast.ts";
import { kebabFromVueFile } from "./build-framework-core.ts";
import {
  PACK_STYLE_SLICE_IDS,
  PACK_TOKEN_SLICE_IDS,
  PROGRESSIVE_DOC_BUDGETS,
  PROGRESSIVE_GUIDE_SLUGS,
  PROGRESSIVE_INDEX_CATEGORIES,
  PROGRESSIVE_RECIPE_SLUGS,
  PROGRESSIVE_RULE_SLUGS,
  PROGRESSIVE_STACK_SLUGS,
  PROGRESSIVE_TOKEN_SLUGS,
  type ProgressiveRetrievalMap,
} from "./build-progressive-docs.ts";
import {
  assembleLayeredTokensCss,
  renderGeneratedTokensCss,
  renderNativeFallbacksGeneratedTs,
  renderThemePresetsGeneratedTs,
} from "./build-tokens.ts";
import { TONE_MOTION_RULE_IDS } from "./motion-audit-core/rules.ts";
import {
  assembleToneExtensions,
  assembleTonePrimitives,
  KNOWN_MODULAR_SLICES,
  listToneModuleFiles,
} from "./tone-bundler.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; dirName: string; root: string }> = [
  { kind: "brand", dirName: "brands", root: join(SYSTEMS_ROOT, "brands") },
];

function normalizeRegistryFileEntries(
  list: Array<{ path?: string; type?: string; target?: string }> | undefined
): string {
  return (list ?? []).map((f) => `${f.path ?? ""}|${f.type ?? ""}|${f.target ?? ""}`).join(";");
}

const VALID_CATEGORIES = new Set([
  "ai-editorial",
  "productivity-workspace",
  "os-spatial-glass",
  "developer-tool",
  "fintech-commerce",
  "enterprise-system",
  "hardware-minimal",
  "media-publishing",
  "civic-public",
  "automotive-industrial",
  "gaming-entertainment",
  "style-theme",
]);

const VALID_KINDS = new Set(["brand", "theme"]);
const VALID_MODES = new Set(["light", "dark"]);
const VALID_PROVENANCE = new Set(["official", "experimental", "extrapolated", "unsupported"]);
const VALID_SURFACES = new Set(["design-system", "product-app", "marketing", "editorial", "theme"]);
const REQUIRED_SCENE_IDS = [
  "primitives",
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
] as const;
const VALID_SCENE_IDS = new Set<string>(REQUIRED_SCENE_IDS);
const CJK_FONT_FALLBACK_RE =
  /Noto Sans SC|Noto Serif SC|PingFang SC|Hiragino Sans|Microsoft YaHei/i;
const MARKDOWN_TABLE_RE = /^\s*\|.+\|\s*\n\s*\|[\s:|-]+\|/m;
const WCAG_MENTION_RE = /wcag|contrast|对比度/i;
const ANTI_SLOP_RE = /anti-slop/i;
const VALID_SCENE_ROLES = new Set(["core", "signature", "optional"]);
const VALID_OPEN_SOURCE_TOKEN_SOURCES = new Set([
  "w3c-dtcg",
  "css-variables",
  "tailwind-theme",
  "base16-yaml",
  "design-md",
  "scss-less",
  "manual-study",
]);
const VALID_OPEN_SOURCE_RELATIONSHIPS = new Set([
  "clean-room-study",
  "token-normalized",
  "palette-inspired",
  "aesthetic-reference",
]);
const VALID_OPEN_SOURCE_KEYS = new Set([
  "repoUrl",
  "docsUrl",
  "spdx",
  "tokenSource",
  "relationship",
  "assetRestrictions",
  "note",
]);
const VALID_REFERENCE_KINDS = new Set([
  "github-repo",
  "token-package",
  "official-docs",
  "design-md",
  "css-framework",
  "historical-archive",
]);
const VALID_REFERENCE_KEYS = new Set(["label", "url", "kind", "spdx", "note"]);
const OPEN_SOURCE_REPO_URL_RE = /^https:\/\/(github\.com|gitlab\.com|bitbucket\.org)\/.+/;
/**
 * Standard runtime CSS custom properties dynamically injected on DOM nodes by
 * `@base-ui/react` positioner, collapsible, and accordion primitives (not design tokens).
 */
const BASE_UI_RUNTIME_CSS_VARS = new Set([
  "--anchor-width",
  "--anchor-height",
  "--available-width",
  "--available-height",
  "--transform-origin",
  "--collapsible-panel-height",
  "--collapsible-panel-width",
  "--accordion-panel-height",
  "--accordion-panel-width",
]);

const errors: string[] = [];
const warnings: string[] = [];

function fail(msg: string) {
  errors.push(msg);
}

function warn(msg: string) {
  warnings.push(msg);
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}

function isValidUrl(val: unknown): boolean {
  if (typeof val !== "string") return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidHttpsUrl(val: unknown): val is string {
  if (typeof val !== "string") return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function collectCompanionModuleFiles(
  baseDir: string,
  checkedRelFiles: Set<string>,
  prefix = ""
): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(baseDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name.startsWith("_") || entry.name === "node_modules") {
      continue;
    }
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = join(baseDir, entry.name);
    if (entry.isDirectory()) {
      found.push(...collectCompanionModuleFiles(full, checkedRelFiles, rel));
    } else if (
      entry.isFile() &&
      /\.(?:tsx?|mts|cts)$/.test(entry.name) &&
      rel !== "cover.tsx" &&
      !checkedRelFiles.has(rel)
    ) {
      found.push(rel);
    }
  }
  return found.sort();
}

function validateSelfContainedModule(
  label: string,
  relFile: string,
  filePath: string,
  definedVars: Set<string>
): void {
  const src = readFileSync(filePath, "utf-8");
  if (/@\/|@tonenote\/|@registry\//.test(src)) {
    fail(
      `System "${label}/${relFile}": must be self-contained and must not import @/, @tonenote/, or @registry/`
    );
  }
  // Static TSX var(--...) drift gate against tokens.css (strip comments first)
  if (definedVars.size > 0) {
    const cleanSrc = stripSourceComments(src, relFile);
    const missingTsxVars = new Set<string>();
    for (const m of cleanSrc.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*[,)]/g)) {
      if (!definedVars.has(m[1]) && !BASE_UI_RUNTIME_CSS_VARS.has(m[1])) {
        missingTsxVars.add(m[1]);
      }
    }
    if (missingTsxVars.size > 0) {
      fail(
        `System "${label}/${relFile}": references undefined CSS variable(s) not declared in tokens.css (${[...missingTsxVars].join(", ")})`
      );
    }
  }
}

function findBinaryFontFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findBinaryFontFiles(full));
    } else if (/\.(woff2?|ttf|otf|eot)$/i.test(entry.name)) {
      found.push(full);
    }
  }
  return found;
}

function formatVal(val: unknown): string {
  return typeof val === "string" ? val : JSON.stringify(val);
}

function measureContrast(fg: string, bg: string): number | null {
  if (!normalizeHexOrNull(fg) || !normalizeHexOrNull(bg)) return null;
  return computeWcagContrast(fg, bg).ratio;
}

function measureRelativeLuminance(color: string): number | null {
  const hex = normalizeHexOrNull(color);
  if (!hex) return null;
  return computeWcagContrast(hex, "#000000").ratio * 0.05 - 0.05;
}

function validateManifestSchema(
  dir: string,
  expectedKind: SystemKind,
  raw: unknown
): raw is SystemManifest {
  const label = `${expectedKind}/${dir}`;
  if (!raw || typeof raw !== "object") {
    fail(`System "${label}": pack.json must be a JSON object`);
    return false;
  }
  const m = raw as Record<string, unknown>;

  const expectedIdRe = expectedKind === "brand" ? /^TN-BRAND-[0-9]{3}$/ : /^TN-THEME-[0-9]{3}$/;
  const expectedIdHint = expectedKind === "brand" ? "TN-BRAND-001" : "TN-THEME-001";
  if (typeof m.id !== "string" || !expectedIdRe.test(m.id)) {
    fail(`System "${label}": invalid id "${formatVal(m.id)}" (expected ${expectedIdHint})`);
  }
  if (typeof m.slug !== "string" || !/^[a-z0-9-]+$/.test(m.slug) || m.slug !== dir) {
    fail(
      `System "${label}": manifest.slug "${formatVal(m.slug)}" must be kebab-case and match directory name`
    );
  }

  for (const field of ["name", "tagline"] as const) {
    const loc = m[field] as Record<string, unknown> | undefined;
    if (!loc || !isNonEmptyString(loc.zh) || !isNonEmptyString(loc.en)) {
      fail(`System "${label}": "${field}" must have non-empty zh and en strings`);
    }
  }

  const shortTag = m.shortTag as Record<string, unknown> | undefined;
  if (!shortTag || !isNonEmptyString(shortTag.zh) || !isNonEmptyString(shortTag.en)) {
    fail(`System "${label}": "shortTag" is required and must have non-empty zh and en strings`);
  }

  if (
    !Array.isArray(m.tags) ||
    m.tags.length < 4 ||
    !m.tags.every((tag) => isNonEmptyString(tag))
  ) {
    fail(`System "${label}": "tags" is required and must contain at least 4 non-empty strings`);
  } else if (new Set(m.tags).size !== m.tags.length) {
    fail(`System "${label}": "tags" must not contain duplicate entries`);
  }

  if (typeof m.kind !== "string" || !VALID_KINDS.has(m.kind)) {
    fail(`System "${label}": invalid or missing kind "${formatVal(m.kind)}"`);
  } else if (m.kind !== expectedKind) {
    fail(
      `System "${label}": directory requires kind="${expectedKind}" but pack.json declares kind="${m.kind}"`
    );
  }

  if (typeof m.category !== "string" || !VALID_CATEGORIES.has(m.category)) {
    fail(`System "${label}": invalid category "${formatVal(m.category)}"`);
  } else if (expectedKind === "theme" && m.category !== "style-theme") {
    fail(`System "${label}": theme packs must use category="style-theme" (got "${m.category}")`);
  } else if (expectedKind === "brand" && m.category === "style-theme") {
    fail(`System "${label}": brand packs must use an industry sector category, not "style-theme"`);
  }

  if (m.cluster !== undefined) {
    if (expectedKind !== "theme") {
      fail(`System "${label}": "cluster" is only valid on theme packs`);
    } else if (typeof m.cluster !== "string" || !m.cluster.trim()) {
      fail(`System "${label}": invalid cluster "${formatVal(m.cluster)}"`);
    }
  }

  if (typeof m.defaultMode !== "string" || !VALID_MODES.has(m.defaultMode)) {
    fail(`System "${label}": invalid defaultMode "${formatVal(m.defaultMode)}"`);
  }
  if (
    !Array.isArray(m.supportsModes) ||
    m.supportsModes.length < 1 ||
    !m.supportsModes.every((mode) => typeof mode === "string" && VALID_MODES.has(mode))
  ) {
    fail(`System "${label}": supportsModes must be a non-empty array of "light" | "dark"`);
  } else if (typeof m.defaultMode === "string" && !m.supportsModes.includes(m.defaultMode)) {
    fail(`System "${label}": defaultMode "${m.defaultMode}" must be listed in supportsModes`);
  }

  if (m.modeProvenance !== undefined) {
    if (
      !m.modeProvenance ||
      typeof m.modeProvenance !== "object" ||
      Array.isArray(m.modeProvenance)
    ) {
      fail(`System "${label}": modeProvenance must be an object`);
    } else {
      for (const [k, v] of Object.entries(m.modeProvenance as Record<string, unknown>)) {
        if (k !== "light" && k !== "dark") {
          fail(`System "${label}": unknown modeProvenance key "${k}"`);
        }
        if (typeof v !== "string" || !VALID_PROVENANCE.has(v)) {
          fail(`System "${label}": invalid modeProvenance.${k}="${formatVal(v)}"`);
        }
      }
    }
  }

  if (
    m.sourceSurface !== undefined &&
    (typeof m.sourceSurface !== "string" || !VALID_SURFACES.has(m.sourceSurface))
  ) {
    fail(`System "${label}": invalid sourceSurface "${formatVal(m.sourceSurface)}"`);
  }

  const traits = m.signatureTraits as Record<string, unknown> | undefined;
  if (
    !traits ||
    !Array.isArray(traits.zh) ||
    traits.zh.length < 3 ||
    !Array.isArray(traits.en) ||
    traits.en.length < 3
  ) {
    fail(`System "${label}": signatureTraits must provide >= 3 entries for both zh and en`);
  }

  if (!Array.isArray(m.swatches) || m.swatches.length < 3) {
    fail(`System "${label}": swatches must have at least 3 entries`);
  } else {
    for (const sw of m.swatches as Array<Record<string, unknown>>) {
      if (!isNonEmptyString(sw?.label)) {
        fail(`System "${label}": swatch entry missing label`);
      }
      if (typeof sw?.hex !== "string" || !/^#[0-9a-fA-F]{3,8}$/.test(sw.hex)) {
        fail(
          `System "${label}": swatch "${String(sw?.label)}" has invalid hex "${String(sw?.hex)}"`
        );
      }
    }
  }

  if (!Array.isArray(m.fontImportUrls) || !m.fontImportUrls.every((u) => isValidUrl(u))) {
    fail(`System "${label}": fontImportUrls must be an array of valid http(s) URLs`);
  }

  if (m.iconStrategy !== undefined) {
    const icon = m.iconStrategy as Record<string, unknown>;
    if (
      !icon ||
      typeof icon !== "object" ||
      !isNonEmptyString(icon.library) ||
      typeof icon.strokeWidth !== "number" ||
      icon.strokeWidth <= 0 ||
      !isNonEmptyString(icon.rationale)
    ) {
      fail(`System "${label}": iconStrategy has invalid or missing required fields`);
    }
  }

  if (m.motionSignature !== undefined) {
    const motion = m.motionSignature as Record<string, unknown>;
    const personality = motion?.personality as Record<string, unknown> | undefined;
    if (
      !motion ||
      typeof motion !== "object" ||
      !personality ||
      !isNonEmptyString(personality.zh) ||
      !isNonEmptyString(personality.en) ||
      !isNonEmptyString(motion.primaryCurve) ||
      !isNonEmptyString(motion.springPhysics) ||
      !isNonEmptyString(motion.restraintRule)
    ) {
      fail(`System "${label}": motionSignature has invalid or missing required fields`);
    }
  }

  const attr = m.attribution as Record<string, unknown> | undefined;
  if (!attr || typeof attr !== "object") {
    fail(`System "${label}": missing attribution object`);
  } else {
    if (!isNonEmptyString(attr.inspiredBy)) {
      fail(`System "${label}": attribution.inspiredBy is required`);
    }
    if (
      !Array.isArray(attr.referenceUrls) ||
      attr.referenceUrls.length < 1 ||
      !attr.referenceUrls.every((u) => isValidUrl(u))
    ) {
      fail(`System "${label}": attribution.referenceUrls must contain >= 1 valid URL`);
    }
    if (typeof attr.disclaimer !== "string" || attr.disclaimer.length < 20) {
      fail(`System "${label}": missing or too short attribution.disclaimer (>= 20 chars)`);
    }
    if (!Array.isArray(attr.fontStrategy) || attr.fontStrategy.length < 1) {
      fail(`System "${label}": attribution.fontStrategy must have at least 1 entry`);
    }
  }

  if (m.openSource !== undefined) {
    if (!m.openSource || typeof m.openSource !== "object" || Array.isArray(m.openSource)) {
      fail(`System "${label}": openSource must be a JSON object when provided`);
    } else {
      const os = m.openSource as Record<string, unknown>;
      for (const key of Object.keys(os)) {
        if (!VALID_OPEN_SOURCE_KEYS.has(key)) {
          fail(`System "${label}": unknown openSource property "${key}"`);
        }
      }
      if (!isValidHttpsUrl(os.repoUrl) || !OPEN_SOURCE_REPO_URL_RE.test(os.repoUrl)) {
        fail(
          `System "${label}": openSource.repoUrl must be a valid https:// GitHub, GitLab, or Bitbucket repository URL`
        );
      }
      if (os.docsUrl !== undefined && !isValidHttpsUrl(os.docsUrl)) {
        fail(`System "${label}": openSource.docsUrl must be a valid https:// URL when provided`);
      }
      if (!isNonEmptyString(os.spdx)) {
        fail(`System "${label}": openSource.spdx must be a non-empty SPDX license string`);
      }
      if (
        typeof os.relationship !== "string" ||
        !VALID_OPEN_SOURCE_RELATIONSHIPS.has(os.relationship)
      ) {
        fail(`System "${label}": invalid openSource.relationship "${formatVal(os.relationship)}"`);
      }
      if (
        os.tokenSource !== undefined &&
        (typeof os.tokenSource !== "string" || !VALID_OPEN_SOURCE_TOKEN_SOURCES.has(os.tokenSource))
      ) {
        fail(`System "${label}": invalid openSource.tokenSource "${formatVal(os.tokenSource)}"`);
      }
      if (os.assetRestrictions !== undefined && !isNonEmptyString(os.assetRestrictions)) {
        fail(
          `System "${label}": openSource.assetRestrictions must be a non-empty string when provided`
        );
      }
      if (os.note !== undefined) {
        const note = os.note as Record<string, unknown> | null;
        if (
          !note ||
          typeof note !== "object" ||
          Array.isArray(note) ||
          !isNonEmptyString(note.zh) ||
          !isNonEmptyString(note.en)
        ) {
          fail(
            `System "${label}": openSource.note must have non-empty zh and en strings when provided`
          );
        }
      }
    }
  }

  if (m.references !== undefined) {
    if (!Array.isArray(m.references)) {
      fail(`System "${label}": references must be an array when provided`);
    } else {
      for (let idx = 0; idx < m.references.length; idx++) {
        const entry = m.references[idx];
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
          fail(`System "${label}": references[${idx}] must be an object`);
          continue;
        }
        const ref = entry as Record<string, unknown>;
        for (const key of Object.keys(ref)) {
          if (!VALID_REFERENCE_KEYS.has(key)) {
            fail(`System "${label}": unknown references[${idx}] property "${key}"`);
          }
        }
        if (!isNonEmptyString(ref.label)) {
          fail(`System "${label}": references[${idx}].label must be a non-empty string`);
        }
        if (!isValidHttpsUrl(ref.url)) {
          fail(`System "${label}": references[${idx}].url must be a valid https:// URL`);
        }
        if (typeof ref.kind !== "string" || !VALID_REFERENCE_KINDS.has(ref.kind)) {
          fail(`System "${label}": invalid references[${idx}].kind "${formatVal(ref.kind)}"`);
        }
        if (ref.spdx !== undefined && !isNonEmptyString(ref.spdx)) {
          fail(
            `System "${label}": references[${idx}].spdx must be a non-empty string when provided`
          );
        }
        if (ref.note !== undefined && !isNonEmptyString(ref.note)) {
          fail(
            `System "${label}": references[${idx}].note must be a non-empty string when provided`
          );
        }
      }
    }
  }

  if (!Array.isArray(m.scenes) || m.scenes.length < 1) {
    fail(`System "${label}": manifest.scenes must declare all 5 required scenes`);
  } else {
    const seenSceneIds = new Set<string>();
    for (const scene of m.scenes as Array<Record<string, unknown>>) {
      if (typeof scene?.id !== "string" || !VALID_SCENE_IDS.has(scene.id)) {
        fail(`System "${label}": invalid scene.id "${String(scene?.id)}"`);
      } else if (seenSceneIds.has(scene.id)) {
        fail(`System "${label}": duplicate scene.id "${scene.id}"`);
      } else {
        seenSceneIds.add(scene.id);
      }
      if (!isNonEmptyString(scene?.file)) {
        fail(`System "${label}": scene "${String(scene?.id)}" missing file path`);
      }
      if (typeof scene?.role !== "string" || !VALID_SCENE_ROLES.has(scene.role)) {
        fail(
          `System "${label}": scene "${formatVal(scene?.id)}" requires a valid role (got "${formatVal(scene?.role)}")`
        );
      }
      if (!isNonEmptyString(scene?.archetype)) {
        fail(`System "${label}": scene "${String(scene?.id)}" requires a non-empty archetype`);
      }
    }
    const missingSceneIds = REQUIRED_SCENE_IDS.filter((id) => !seenSceneIds.has(id));
    if (missingSceneIds.length > 0) {
      fail(`System "${label}": missing required scene(s): ${missingSceneIds.join(", ")}`);
    }
  }

  if (m.license !== "MIT") {
    fail(`System "${label}": license must be "MIT"`);
  }
  if (m.status !== "published" && m.status !== "draft") {
    fail(`System "${label}": invalid status "${String(m.status)}"`);
  }

  return true;
}

function stripSourceComments(input: string, fileName = "file.tsx"): string {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".css")) {
    return stripCssComments(input);
  }
  if (lower.endsWith(".vue")) {
    // Strip HTML comments, `<style>` CSS comments, and `<script>` TS/JS comments accurately
    let out = input.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\r\n]/g, " "));
    out = out.replace(
      /(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,
      (_full, open: string, body: string, close: string) =>
        `${open}${stripCssComments(body)}${close}`
    );
    out = out.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
      (_full, open: string, body: string, close: string) =>
        `${open}${stripTsCommentsAst(body, `${fileName}.ts`)}${close}`
    );
    return out;
  }
  return stripTsCommentsAst(input, fileName);
}

function extractVueScriptContents(sfcSource: string): string {
  const blocks: string[] = [];
  for (const m of sfcSource.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    blocks.push(m[1]!);
  }
  return blocks.join("\n");
}

function extractTsTypeUnionMembers(
  src: string,
  typeName: string,
  fileName = "file.tsx"
): string[] | null {
  const code = fileName.toLowerCase().endsWith(".vue") ? extractVueScriptContents(src) : src;
  return extractTsStringUnionMembersAst(
    code,
    typeName,
    fileName.toLowerCase().endsWith(".vue") ? `${fileName}.ts` : fileName
  );
}

function extractTsOptionalPropLiterals(
  src: string,
  propName: string,
  fileName = "file.tsx"
): string[] {
  const isVue = fileName.toLowerCase().endsWith(".vue") || /<script\b[^>]*>/i.test(src);
  const code = isVue ? extractVueScriptContents(src) : src;
  return extractTsOptionalPropLiteralsAst(code, propName, isVue ? `${fileName}.ts` : fileName);
}

function extractInterfacePropNames(
  src: string,
  interfaceName: string,
  fileName = "file.tsx"
): Set<string> | null {
  const code = fileName.toLowerCase().endsWith(".vue") ? extractVueScriptContents(src) : src;
  return extractTsInterfacePropNamesAst(
    code,
    interfaceName,
    fileName.toLowerCase().endsWith(".vue") ? `${fileName}.ts` : fileName
  );
}

function readBuiltRegistryTsx(toneRegDir: string, slug: string): string | null {
  const jsonPath = join(toneRegDir, `${slug}.json`);
  if (!existsSync(jsonPath)) return null;
  try {
    const parsed = JSON.parse(readFileSync(jsonPath, "utf-8")) as {
      files?: Array<{ path?: string; content?: string }>;
    };
    const contents = (parsed.files ?? [])
      .filter((f) => typeof f.content === "string" && /\.(?:tsx?|css)$/.test(f.path ?? ""))
      .map((f) => f.content!);
    return contents.length > 0 ? contents.join("\n") : null;
  } catch {
    return null;
  }
}

function readCleanSourceFile(absPath: string): string | null {
  return existsSync(absPath) ? stripSourceComments(readFileSync(absPath, "utf-8"), absPath) : null;
}

/**
 * Lock A — Component Family Variant Budget Contract
 * Enforces single-opinion design ceilings on Tone UI React primitives, glass stylesheets,
 * and built shadcn registry artifacts so banned multi-skin variants can never regress.
 */
function validateToneVariantBudgetContract(toneBase: string, toneRegDir: string): void {
  const hasBuiltRegistry = existsSync(toneRegDir);

  const checkComponentTargets = (
    relSource: string,
    registrySlug: string,
    validator: (targetLabel: string, cleanSrc: string) => void
  ) => {
    const srcPath = join(toneBase, relSource);
    if (existsSync(srcPath)) {
      validator(
        `brand/tone/${relSource}`,
        stripSourceComments(readFileSync(srcPath, "utf-8"), srcPath)
      );
    }
    if (hasBuiltRegistry) {
      const built = readBuiltRegistryTsx(toneRegDir, registrySlug);
      if (built !== null) {
        validator(`r/tone/${registrySlug}.json`, stripSourceComments(built, `${registrySlug}.tsx`));
      }
    }
  };

  // 1. Button family: ToneButtonVariant <= { primary, secondary, ghost, destructive, link, accent }
  const ALLOWED_BUTTON_VARIANTS = new Set([
    "primary",
    "secondary",
    "ghost",
    "destructive",
    "link",
    "accent",
  ]);
  checkComponentTargets("modules/ui/button.tsx", "button", (label, src) => {
    const members = extractTsTypeUnionMembers(src, "ToneButtonVariant");
    if (!members || members.length === 0) {
      fail(`[Lock A · Variant Budget] "${label}": missing ToneButtonVariant union declaration`);
    } else {
      const illegal = members.filter((v) => !ALLOWED_BUTTON_VARIANTS.has(v));
      if (illegal.length > 0) {
        fail(
          `[Lock A · Variant Budget] "${label}": ToneButtonVariant contains retired variant(s): ${illegal.join(", ")} (allowed: ${[...ALLOWED_BUTTON_VARIANTS].join(" | ")})`
        );
      }
    }
    if (/\btone-glass-(?:lens|vessel)\b/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneButton must not use glass lens/vessel styling`
      );
    }
  });

  // 2. Badge family: zero ToneBadgeVariant multi-skin branching; tone strictly semantic
  const ALLOWED_BADGE_TONES = new Set([
    "neutral",
    "accent",
    "info",
    "success",
    "warning",
    "destructive",
    "ai",
  ]);
  checkComponentTargets("modules/ui/badge.tsx", "badge", (label, src) => {
    if (/\btype\s+(?:Tone)?BadgeVariant\b/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneBadge must not declare/export ToneBadgeVariant multi-skin branching`
      );
    }
    const badgeProps = extractInterfacePropNames(src, "ToneBadgeProps", `${label}.tsx`);
    if (badgeProps?.has("variant")) {
      fail(`[Lock A · Variant Budget] "${label}": ToneBadgeProps must not expose a "variant" prop`);
    }
    if (badgeProps?.has("dot")) {
      fail(
        `[Lock A · Iconic 1.5px Stroke] "${label}": ToneBadgeProps must not expose retired "dot" prop; use 1.5px optical linear micro-icons`
      );
    }
    if (/var\(--tone-(?:success|warning|danger|info|ai|accent)-soft\)/.test(src)) {
      fail(
        `[Lock A · Iconic 1.5px Stroke] "${label}": ToneBadge must not use pastel --tone-*-soft background washes`
      );
    }
    const tones = extractTsTypeUnionMembers(src, "ToneBadgeTone");
    if (!tones || tones.length === 0) {
      fail(`[Lock A · Variant Budget] "${label}": missing ToneBadgeTone union declaration`);
    } else {
      const illegal = tones.filter((t) => !ALLOWED_BADGE_TONES.has(t));
      if (illegal.length > 0) {
        fail(
          `[Lock A · Variant Budget] "${label}": ToneBadgeTone contains retired/non-semantic tone(s): ${illegal.join(", ")} (allowed: ${[...ALLOWED_BADGE_TONES].join(" | ")})`
        );
      }
    }
    if (/\btone-glass-(?:lens|vessel)\b/.test(src)) {
      fail(`[Lock A · Variant Budget] "${label}": ToneBadge must not render glass surfaces`);
    }
  });

  // 3. Card family: ban glass/outline/soft/elevated; must bind .tone-card and data-slot="card"
  const ALLOWED_CARD_VARIANTS = new Set(["default", "subtle"]);
  checkComponentTargets("modules/ui/card.tsx", "card", (label, src) => {
    const variants = extractTsTypeUnionMembers(src, "ToneCardVariant", `${label}.tsx`);
    if (!variants || variants.length === 0) {
      fail(`[Lock A · Variant Budget] "${label}": missing ToneCardVariant union declaration`);
    } else {
      const illegal = variants.filter((v) => !ALLOWED_CARD_VARIANTS.has(v));
      if (illegal.length > 0) {
        fail(
          `[Lock A · Variant Budget] "${label}": ToneCardVariant contains retired variant(s): ${illegal.join(", ")} (allowed: default | subtle)`
        );
      }
    }
    if (/\bvariant\s*===\s*["'](?:glass|outline|soft)["']|\btone-glass-vessel\b/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneCard must not contain glass/outline/soft branches or .tone-glass-vessel`
      );
    }
    const cardProps = extractInterfacePropNames(src, "ToneCardProps", `${label}.tsx`);
    if (cardProps?.has("elevated")) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneCardProps must not expose retired "elevated" prop`
      );
    }
    if (!/["'`\s]tone-card(?=["'`\s])/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneCard must apply the canonical ".tone-card" class`
      );
    }
    if (!/\bdata-slot\s*=\s*["']card["']/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneCard must declare data-slot="card" for nested-card self-healing`
      );
    }
  });

  // 4. Accordion family: flush-only (ban glass/cards/bordered)
  checkComponentTargets("modules/ui/accordion.tsx", "accordion", (label, src) => {
    const variants = extractTsTypeUnionMembers(src, "ToneAccordionVariant");
    if (variants) {
      const illegal = variants.filter((v) => v !== "flush");
      if (illegal.length > 0) {
        fail(
          `[Lock A · Variant Budget] "${label}": ToneAccordionVariant contains retired skin(s): ${illegal.join(", ")} (flush only)`
        );
      }
    }
    if (/\bvariant\s*===\s*["'](?:glass|cards|bordered)["']|\btone-glass-vessel\b/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneAccordion must not contain glass/cards/bordered rendering branches`
      );
    }
  });

  // 5. Switcher & toolbar family: ban appearance="solid", underline/line branches, and segmented rounded="default"
  for (const slug of ["tabs", "segmented-control", "toggle-group", "toolbar"] as const) {
    checkComponentTargets(`modules/ui/${slug}.tsx`, slug, (label, src) => {
      const propAppearances = extractTsOptionalPropLiterals(src, "appearance");
      if (propAppearances.includes("solid") || /\bappearance\s*===\s*["']solid["']/.test(src)) {
        fail(
          `[Lock A · Variant Budget] "${label}": must not expose or branch on appearance="solid" (opaque fallback uses global data-tone-surface="solid")`
        );
      }
      const propVariants = extractTsOptionalPropLiterals(src, "variant");
      const badVariants = propVariants.filter((v) => v === "underline" || v === "line");
      if (badVariants.length > 0 || /\bvariant\s*===\s*["'](?:underline|line)["']/.test(src)) {
        fail(
          `[Lock A · Variant Budget] "${label}": must not expose or branch on retired underline/line variant`
        );
      }
      if (slug === "segmented-control") {
        const propRounded = extractTsOptionalPropLiterals(src, "rounded");
        if (propRounded.includes("default") || /\brounded\s*===\s*["']default["']/.test(src)) {
          fail(
            `[Lock A · Variant Budget] "${label}": ToneSegmentedControl must not expose or branch on retired rounded="default"`
          );
        }
      }
    });
  }

  // 6. Select family: must not default to tone-glass-lens
  checkComponentTargets("modules/ui/select.tsx", "select", (label, src) => {
    if (/\btone-glass-lens\b/.test(src)) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneSelect trigger must use the opaque trough input contract, not .tone-glass-lens`
      );
    }
  });

  // 7. Callout / Alert family: ban left 2px/3px accent bar & height: "auto" reflow animation
  for (const slug of ["callout", "alert"] as const) {
    checkComponentTargets(`modules/ui/${slug}.tsx`, slug, (label, src) => {
      const hasLeftStripe =
        /\bborder-[ls]-(?:2|\[[23]px\])\b/.test(src) ||
        /\baccentBarClass\b/.test(src) ||
        /border-(?:left|inline-start)(?:-width)?\s*:\s*[23]px\b/i.test(src) ||
        (/\bw-\[[23]px\]\b/.test(src) && /\bleft-[0-9]/.test(src));
      if (hasLeftStripe) {
        fail(
          `[Lock A · Variant Budget] "${label}": inline feedback must not render a 2px/3px left accent stripe`
        );
      }
      if (/\bheight\s*:\s*["']auto["']/.test(src)) {
        fail(
          `[Lock A · Variant Budget] "${label}": must not animate height: "auto" (use zero-reflow ToneCollapse)`
        );
      }
    });
  }

  // 8. Glass module &底层 CSS: ban .tone-glass-vessel layout glass and .tone-card !important hijack
  checkComponentTargets("modules/glass.tsx", "glass", (label, src) => {
    const tiers = extractTsOptionalPropLiterals(src, "tier");
    const presets = extractTsOptionalPropLiterals(src, "preset");
    if (
      /\btone-glass-vessel\b/.test(src) ||
      tiers.includes("vessel") ||
      /\btier\s*===\s*["']vessel["']/.test(src) ||
      presets.includes("card") ||
      /\bpreset\s*===\s*["']card["']/.test(src)
    ) {
      fail(
        `[Lock A · Variant Budget] "${label}": ToneGlass must not expose .tone-glass-vessel, tier="vessel", or preset="card"`
      );
    }
  });

  const surfacesGlassCssPath = join(toneBase, "styles/03-surfaces-glass.css");
  if (existsSync(surfacesGlassCssPath)) {
    const cleanCss = stripSourceComments(
      readFileSync(surfacesGlassCssPath, "utf-8"),
      surfacesGlassCssPath
    );
    if (/\btone-glass-vessel\b/.test(cleanCss)) {
      fail(
        `[Lock A · Variant Budget] "brand/tone/styles/03-surfaces-glass.css": must remove retired .tone-glass-vessel layout glass class`
      );
    }
    if (/\.tone-card\b/.test(cleanCss)) {
      fail(
        `[Lock A · Variant Budget] "brand/tone/styles/03-surfaces-glass.css": must not target or !important-hijack opaque .tone-card inside glass/solid-fallback rules`
      );
    }
  }

  const a11yPrintCssPath = join(toneBase, "styles/07-a11y-print.css");
  if (existsSync(a11yPrintCssPath)) {
    const cleanCss = stripSourceComments(readFileSync(a11yPrintCssPath, "utf-8"), a11yPrintCssPath);
    if (/\btone-glass-vessel\b/.test(cleanCss)) {
      fail(
        `[Lock A · Variant Budget] "brand/tone/styles/07-a11y-print.css": must remove retired .tone-glass-vessel references`
      );
    }
    const reducedTransparencyBlocks = extractCssBlocksBySelectorPrefix(
      cleanCss,
      /@media\s*\([^)]*prefers-reduced-transparency\s*:\s*reduce[^)]*\)[^{]*\{/i
    );
    for (const block of reducedTransparencyBlocks) {
      if (/\.tone-card\b/.test(block) && /!important/.test(block)) {
        fail(
          `[Lock A · Variant Budget] "brand/tone/styles/07-a11y-print.css": prefers-reduced-transparency must not !important-hijack opaque .tone-card`
        );
      }
    }
  }
}

/**
 * Lock G² — Authentic Apple G² Optical Compensation & Zero Raw Radius/Capsule Gate
 * Ensures tokens.css provides @supports (corner-shape: squircle) --tone-g2-scale compensation,
 * concentric pad scaling, superellipse(1.06) capsules, and zero raw radii in shipped registry items.
 */
function validateG2GeometryGate(): void {
  const tokensCssPath = join(ROOT, "registry/systems/brands/tone/tokens.css");
  if (existsSync(tokensCssPath)) {
    const tokensCss = readFileSync(tokensCssPath, "utf-8");
    if (!/@supports\s*\(corner-shape:\s*squircle\)/.test(tokensCss)) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": missing @supports (corner-shape: squircle) block'
      );
    }
    if (!/--tone-g2-scale:\s*1\.55/.test(tokensCss)) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": missing --tone-g2-scale: 1.55 optical compensation'
      );
    }
    if (!/--tone-radius-md:\s*calc\(10px\s*\*\s*var\(--tone-g2-scale\)\)/.test(tokensCss)) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": missing G² compensated --tone-radius-md calc'
      );
    }
    if (
      !/--tone-radius-concentric:[\s\S]*?var\(--tone-parent-pad,\s*6px\)\s*\*\s*var\(--tone-g2-scale,\s*1\)/.test(
        tokensCss
      )
    ) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": --tone-radius-concentric must scale --tone-parent-pad by var(--tone-g2-scale, 1)'
      );
    }
    if (
      !/\[class\*="tone-radius-pill"\][\s\S]*?corner-shape:\s*superellipse\(1\.06\)/.test(tokensCss)
    ) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": missing [class*="tone-radius-pill"] { corner-shape: superellipse(1.06); }'
      );
    }
    if (!/\[class\*="rounded-\[inherit\]"\][\s\S]*?corner-shape:\s*inherit/.test(tokensCss)) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/tokens.css": missing corner-shape: inherit for rounded-[inherit] inner wrappers'
      );
    }
  }

  const designMdPath = join(ROOT, "registry/systems/brands/tone/DESIGN.md");
  if (existsSync(designMdPath)) {
    const designMd = readFileSync(designMdPath, "utf-8");
    if (!designMd.includes("--tone-g2-scale") || !designMd.includes("TONE-VIS-G2")) {
      fail(
        '[Lock G² · Geometry] "registry/systems/brands/tone/DESIGN.md": constitution drifted — must document --tone-g2-scale and TONE-VIS-G2'
      );
    }
  }

  const toneRegDir = join(ROOT, "apps/web/public/r/tone");
  if (!existsSync(toneRegDir)) return;

  const rawTwRadiusRe =
    /(?:^|[\s"'`:!(])((?:(?:[A-Za-z0-9_[\]=/.>-]+):)*rounded-(?:(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-)?(?:xs|sm|md|lg|xl|2xl|3xl|4xl|\[(?!0(?:px|rem)?\])\d+(?:\.\d+)?(?:px|rem|%)\]))(?=$|[\s"'`,;})])/g;
  const inlineRawRadiusRe =
    /(?<![A-Za-z0-9_-])border(?:Top|Bottom|Start|End)?(?:Left|Right|Start|End)?Radius\s*:\s*(?:["']((?!0(?:px|rem)?["']|1px["']|9999px["'])\d+(?:\.\d+)?(?:px|rem))["']|((?!0\b|1\b|9999\b)\d+(?:\.\d+)?)(?=\s*[,}\n]))/g;
  const concentricRe = /["']?--tone-radius-concentric["']?\s*:\s*([\s\S]{1,220}?)(?:[,;}])/g;

  for (const entry of readdirSync(toneRegDir)) {
    if (!entry.endsWith(".json")) continue;
    if (entry === "registry.json" || entry === "slug-index.json" || entry === "retrieval-map.json")
      continue;
    let doc: { files?: Array<{ path?: string; content?: string }> };
    try {
      doc = JSON.parse(readFileSync(join(toneRegDir, entry), "utf-8"));
    } catch {
      continue;
    }
    for (const file of doc.files ?? []) {
      const fpath = file.path ?? "";
      if (!fpath.endsWith(".tsx") && !fpath.endsWith(".ts")) continue;
      // Email HTML & Satori next/og PNG renderers cannot evaluate CSS custom properties var(--tone-*)
      if (fpath.includes("email") || entry === "og-image.json" || fpath.includes("og-card"))
        continue;
      const clean = stripSourceComments(file.content ?? "", fpath);
      rawTwRadiusRe.lastIndex = 0;
      const twMatch = rawTwRadiusRe.exec(clean);
      if (twMatch) {
        fail(
          `[Lock G² · Geometry] "r/tone/${entry}" (${fpath}): raw Tailwind radius "${twMatch[1]}" must use --tone-radius-* tokens`
        );
      }
      inlineRawRadiusRe.lastIndex = 0;
      const inlineMatch = inlineRawRadiusRe.exec(clean);
      if (inlineMatch) {
        fail(
          `[Lock G² · Geometry] "r/tone/${entry}" (${fpath}): raw inline border*Radius "${inlineMatch[1] ?? inlineMatch[2]}" must use var(--tone-radius-*)`
        );
      }
      concentricRe.lastIndex = 0;
      let cm: RegExpExecArray | null;
      while ((cm = concentricRe.exec(clean)) !== null) {
        const expr = cm[1]!;
        if (expr.includes("calc(") && expr.includes("-") && !expr.includes("--tone-g2-scale")) {
          fail(
            `[Lock G² · Geometry] "r/tone/${entry}" (${fpath}): --tone-radius-concentric subtraction must scale padding by var(--tone-g2-scale, 1)`
          );
          break;
        }
      }
    }
  }
}

/**
 * Lock B — React <-> @tone-ui/css <-> @tone-ui/vue Cross-Layer Parity Gate
 * Verifies that pure CSS and Vue 3 layers do not retain retired variants or broken overrides.
 */
function validateCrossLayerParityGate(): void {
  const cssDir = join(ROOT, "packages/css/src/components");
  const vueDir = join(ROOT, "packages/vue/src/components");

  // CSS component recipes
  const cssButton = readCleanSourceFile(join(cssDir, "button.css"));
  if (cssButton !== null) {
    const hits = [
      ...new Set(
        [
          ...cssButton.matchAll(
            /\[data-variant\s*=\s*["'](seal|outline|soft|soft-accent|soft-danger|danger|glass)["']\]/g
          ),
        ].map((m) => m[1]!)
      ),
    ];
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/button.css": contains retired button variant(s): ${hits.join(", ")}`
      );
    }
  }

  const cssBadge = readCleanSourceFile(join(cssDir, "badge.css"));
  if (cssBadge !== null) {
    const hits = [
      ...new Set(
        [
          ...cssBadge.matchAll(
            /\[data-(?:variant|tone)\s*=\s*["'](outline|glass|solid|plain|pill|seal|danger|secondary|default)["']\]/g
          ),
        ].map((m) => m[1]!)
      ),
    ];
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/badge.css": contains retired badge variant/tone(s): ${hits.join(", ")}`
      );
    }
  }

  const cssCard = readCleanSourceFile(join(cssDir, "card.css"));
  if (cssCard !== null) {
    const hits = [
      ...new Set(
        [...cssCard.matchAll(/\[data-variant\s*=\s*["'](glass|outline|soft)["']\]/g)].map(
          (m) => `variant="${m[1]!}"`
        )
      ),
    ];
    if (/\btone-glass-vessel\b/.test(cssCard)) hits.push(".tone-glass-vessel");
    if (/\[data-elevated\s*=\s*["']true["']\]/.test(cssCard)) hits.push('data-elevated="true"');
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/card.css": contains retired card rule(s): ${hits.join(", ")}`
      );
    }
  }

  const cssAlert = readCleanSourceFile(join(cssDir, "alert.css"));
  if (cssAlert !== null) {
    if (/\bborder-(?:left|inline-start)(?:-width)?\s*:\s*[23]px\b/i.test(cssAlert)) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/alert.css": callout/alert must not draw a 2px/3px left accent border`
      );
    }
  }

  const cssInteractive = readCleanSourceFile(join(cssDir, "interactive.css"));
  if (cssInteractive !== null) {
    const hits = [
      ...new Set(
        [
          ...cssInteractive.matchAll(
            /\[data-variant\s*=\s*["'](underline|line)["']\]|\[data-appearance\s*=\s*["'](solid)["']\]|\[data-rounded\s*=\s*["'](default)["']\]/g
          ),
        ].map((m) => m[0])
      ),
    ];
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/interactive.css": contains retired switcher rule(s): ${hits.join(", ")}`
      );
    }
  }

  const cssAutoFloor = readCleanSourceFile(join(cssDir, "auto-floor.css"));
  if (cssAutoFloor !== null) {
    const emptyBlocks = extractCssBlocksBySelectorPrefix(cssAutoFloor, /\.tone-empty-state\s*\{/);
    if (emptyBlocks.some((b) => /\bdashed\b/i.test(b))) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/css/src/components/auto-floor.css": .tone-empty-state must not override to a dashed wireframe border`
      );
    }
  }

  // Vue 3 component parity
  const BANNED_VUE_BUTTON = new Set([
    "outline",
    "soft",
    "soft-accent",
    "soft-danger",
    "glass",
    "seal",
    "danger",
  ]);
  const vueButton = readCleanSourceFile(join(vueDir, "ToneButton.vue"));
  if (vueButton !== null) {
    const members = [
      ...(extractTsTypeUnionMembers(vueButton, "ToneButtonVariant", "ToneButton.vue") ?? []),
      ...extractTsOptionalPropLiterals(vueButton, "variant"),
    ];
    const illegal = [...new Set(members.filter((v) => BANNED_VUE_BUTTON.has(v)))];
    if (illegal.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneButton.vue": contains retired variant(s): ${illegal.join(", ")}`
      );
    }
  }

  const BANNED_VUE_BADGE = new Set([
    "outline",
    "glass",
    "solid",
    "plain",
    "pill",
    "seal",
    "danger",
    "secondary",
    "default",
  ]);
  const vueBadge = readCleanSourceFile(join(vueDir, "ToneBadge.vue"));
  if (vueBadge !== null) {
    const members = [
      ...extractTsOptionalPropLiterals(vueBadge, "variant"),
      ...extractTsOptionalPropLiterals(vueBadge, "tone"),
    ];
    const illegal = [...new Set(members.filter((v) => BANNED_VUE_BADGE.has(v)))];
    if (illegal.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneBadge.vue": contains retired badge variant/tone(s): ${illegal.join(", ")}`
      );
    }
    if (/\bdot\??\s*:/.test(vueBadge) || /\btone-badge-dot\b/.test(vueBadge)) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneBadge.vue": must not expose retired dot / .tone-badge-dot; use 1.5px optical linear micro-icons`
      );
    }
  }

  const vueCard = readCleanSourceFile(join(vueDir, "ToneCard.vue"));
  if (vueCard !== null) {
    const variants = extractTsOptionalPropLiterals(vueCard, "variant");
    const illegal = [...new Set(variants.filter((v) => ["glass", "outline", "soft"].includes(v)))];
    if (/\btone-glass-vessel\b/.test(vueCard)) illegal.push(".tone-glass-vessel");
    if (/\belevated\?\s*:/.test(vueCard)) illegal.push("elevated");
    if (illegal.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneCard.vue": contains retired card prop/variant(s): ${illegal.join(", ")}`
      );
    }
  }

  const vueCallout = readCleanSourceFile(join(vueDir, "ToneCallout.vue"));
  if (vueCallout !== null) {
    const variants = extractTsOptionalPropLiterals(vueCallout, "variant");
    const illegal = [...new Set(variants.filter((v) => ["seal", "glass", "caution"].includes(v)))];
    if (
      /\bborder-(?:left|inline-start)(?:-width)?\s*:\s*[23]px\b/i.test(vueCallout) ||
      /\bborder-[ls]-(?:2|\[[23]px\])\b/.test(vueCallout)
    ) {
      illegal.push("left-accent-border");
    }
    if (illegal.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneCallout.vue": contains retired callout styling/variant(s): ${illegal.join(", ")}`
      );
    }
  }

  const vueTabs = readCleanSourceFile(join(vueDir, "ToneTabs.vue"));
  if (vueTabs !== null) {
    const variants = extractTsOptionalPropLiterals(vueTabs, "variant");
    const appearances = extractTsOptionalPropLiterals(vueTabs, "appearance");
    const illegal = [
      ...new Set(variants.filter((v) => v === "underline" || v === "line")),
      ...(appearances.includes("solid") ? ['appearance="solid"'] : []),
    ];
    if (illegal.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneTabs.vue": contains retired tab variant(s): ${illegal.join(", ")}`
      );
    }
  }

  const vueGlass = readCleanSourceFile(join(vueDir, "ToneGlass.vue"));
  if (vueGlass !== null) {
    const hits: string[] = [];
    if (/["']tone-glass["']|(?:^|[\s"'`])tone-glass(?=$|[\s"'`])/.test(vueGlass)) {
      hits.push("standalone .tone-glass cascade override");
    }
    const tiers = extractTsOptionalPropLiterals(vueGlass, "tier");
    if (tiers.includes("vessel") || /\btone-glass-vessel\b/.test(vueGlass)) {
      hits.push('tier="vessel"');
    }
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/ToneGlass.vue": ${hits.join(", ")}`
      );
    }
  }

  const vuePagination = readCleanSourceFile(join(vueDir, "TonePagination.vue"));
  if (vuePagination !== null) {
    const hits: string[] = [];
    if (/>\s*[←→]\s*</.test(vuePagination)) {
      hits.push("raw Unicode ←/→ arrows");
    }
    if (
      /\btone-glass-vessel\b/.test(vuePagination) ||
      extractTsOptionalPropLiterals(vuePagination, "appearance").includes("solid") ||
      extractTsOptionalPropLiterals(vuePagination, "variant").includes("outline")
    ) {
      hits.push("retired pagination variant");
    }
    if (hits.length > 0) {
      fail(
        `[Lock B · Cross-Layer Parity] "packages/vue/src/components/TonePagination.vue": ${hits.join(", ")}`
      );
    }
  }
}

function hexToKtLiteral(hex: string): string {
  return `0xFF${hex.slice(1).toUpperCase()}`;
}

/**
 * Lock D — Full-Audit Regression Gates (bidirectional catalog parity, Vue registry
 * import integrity, UI module hygiene, Native GenUI Pure Neutral parity, docs font floor).
 */
function validateAuditRegressionGates(): void {
  const toneModulesDir = join(SYSTEMS_ROOT, "brands/tone/modules");
  const toneUiDir = join(toneModulesDir, "ui");

  // 1. Bidirectional ui/*.tsx -> COMPONENT_CATALOG_INDEX parity (zero silent 404s)
  if (existsSync(toneUiDir)) {
    const catalogSlugs = new Set(COMPONENT_CATALOG_INDEX.map((e) => e.slug));
    const missingFromCatalog = readdirSync(toneUiDir)
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => f.slice(0, -4))
      .filter((slug) => !catalogSlugs.has(slug))
      .sort();
    if (missingFromCatalog.length > 0) {
      fail(
        `Catalog parity: ${missingFromCatalog.length} ui/*.tsx component(s) missing from COMPONENT_CATALOG_INDEX (${missingFromCatalog.join(", ")})`
      );
    }
  }

  // 2. r/tone-vue/*.json must never ship unrewritten internal workspace imports
  const vueRegDir = join(ROOT, "apps/web/public/r/tone-vue");
  if (existsSync(vueRegDir)) {
    const workspaceImportRe =
      /\b(?:import|export)\s+(?:type\s+)?[\s\S]*?\sfrom\s+["']@(?:tone-ui|tonenote)\/[^"']+["']/;
    for (const fileName of readdirSync(vueRegDir).filter((f) => f.endsWith(".json"))) {
      try {
        const parsed = JSON.parse(readFileSync(join(vueRegDir, fileName), "utf-8")) as {
          files?: Array<{ path?: string; content?: string }>;
        };
        for (const f of parsed.files ?? []) {
          if (typeof f.content === "string" && workspaceImportRe.test(f.content)) {
            fail(
              `Registry "r/tone-vue/${fileName}": file "${f.path ?? "unknown"}" contains unrewritten internal @tone-ui/* or @tonenote/* import`
            );
          }
        }
      } catch (err) {
        fail(`Registry "r/tone-vue/${fileName}": invalid JSON (${String(err)})`);
      }
    }
  }

  // 3. UI & module regression checks (binary zh check, __toneSlow, Math.random fake keys, overflow-hidden+auto collision)
  if (existsSync(toneUiDir)) {
    const overflowConflictRe =
      /["'`][^"'`]*\boverflow-hidden\b[^"'`]*\boverflow-(?:x|y)-auto\b[^"'`]*["'`]|["'`][^"'`]*\boverflow-(?:x|y)-auto\b[^"'`]*\boverflow-hidden\b[^"'`]*["'`]/;
    const bareZhEqRe = /\blocale\s*===\s*["']zh["'](?!\s*\|\|\s*(?:locale\s*===\s*["']zh-tw["']))/;
    for (const fileName of readdirSync(toneUiDir).filter((f) => f.endsWith(".tsx"))) {
      const fullPath = join(toneUiDir, fileName);
      const src = readFileSync(fullPath, "utf-8");
      if (src.includes("__toneSlow")) {
        fail(`Module "modules/ui/${fileName}": leaks window.__toneSlow test hook`);
      }
      if (bareZhEqRe.test(src)) {
        fail(
          `Module "modules/ui/${fileName}": bare locale === "zh" check omits zh-tw compatibility`
        );
      }
      if (overflowConflictRe.test(src)) {
        fail(
          `Module "modules/ui/${fileName}": combines overflow-hidden and overflow-(x|y)-auto in the same class string`
        );
      }
    }
  }

  const blocksPath = join(toneModulesDir, "blocks.tsx");
  if (existsSync(blocksPath) && readFileSync(blocksPath, "utf-8").includes("Math.random(")) {
    fail('Module "modules/blocks.tsx": must not fabricate API keys or tokens with Math.random()');
  }
  const blocksSubdir = join(toneModulesDir, "blocks");
  if (existsSync(blocksSubdir)) {
    for (const fileName of readdirSync(blocksSubdir).filter((f) => /\.(?:tsx?|mts|cts)$/.test(f))) {
      if (readFileSync(join(blocksSubdir, fileName), "utf-8").includes("Math.random(")) {
        fail(
          `Module "modules/blocks/${fileName}": must not fabricate API keys or tokens with Math.random()`
        );
      }
    }
  }

  const aiStreamPath = join(toneModulesDir, "ai-stream.tsx");
  if (
    existsSync(aiStreamPath) &&
    /from\s+["']\.\/ai["']/.test(readFileSync(aiStreamPath, "utf-8"))
  ) {
    fail(
      'Module "modules/ai-stream.tsx": must not import heavy monolith "./ai" (use "./citation-chip")'
    );
  }

  // 4. Native GenUI Pure Neutral token parity (no stale Radix Sand drift)
  const kotlinTokensPath = join(
    ROOT,
    "packages/native-kotlin/tone-genui-compose/src/main/kotlin/com/tone/ui/genui/compose/ToneThemeTokens.kt"
  );
  if (existsSync(kotlinTokensPath)) {
    const kt = readFileSync(kotlinTokensPath, "utf-8");
    for (const staleLine of [
      "0xFFFAFAF9",
      "0xFF1A1A17",
      "switchTrack: Color = Color(0xFFD4D4D8)",
      "borderControlSoft: Color = Color(0xFFB1B1B6)",
      "chart3: Color = Color(0xFFA1A1AA)",
    ]) {
      if (kt.includes(staleLine)) {
        fail(`Native Kotlin ToneThemeTokens.kt: contains stale token value ${staleLine}`);
      }
    }
    for (const expected of [
      hexToKtLiteral(TONE_SWITCH_SCHEMA.light.track),
      hexToKtLiteral(TONE_SWITCH_SCHEMA.dark.track),
      hexToKtLiteral(TONE_CHART_SCHEMA.light.chart3),
    ]) {
      if (!kt.includes(expected)) {
        fail(`Native Kotlin ToneThemeTokens.kt: missing synced schema token ${expected}`);
      }
    }
  }

  const swiftTokensPath = join(
    ROOT,
    "packages/native-swift/Sources/ToneGenUI/ToneDesignTokens.swift"
  );
  if (existsSync(swiftTokensPath)) {
    const sw = readFileSync(swiftTokensPath, "utf-8");
    if (sw.includes("Radix Sand") || sw.includes("0.9804, 0.9804, 0.9765")) {
      fail("Native Swift ToneDesignTokens.swift: contains stale Radix Sand palette values");
    }
  }

  // 5. Docs catalog 12px floor (zero calc(11px*...) micro-text)
  const docsCatalogDir = join(ROOT, "apps/web/src/components/docs");
  if (existsSync(docsCatalogDir)) {
    const walkDocs = (dir: string): void => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
          walkDocs(full);
        } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
          if (/calc\(11px\s*\*/.test(readFileSync(full, "utf-8"))) {
            fail(`Docs "${full.slice(ROOT.length + 1)}": contains sub-12px calc(11px * ...) text`);
          }
        }
      }
    };
    walkDocs(docsCatalogDir);
  }
}

/**
 * Lock C — Official Website Dogfood-Only Gate
 * Scans all production source files under `apps/web/src/` (excluding `__tests__`)
 * through the shared `auditBrandComplianceRules` engine (TONE-001..TONE-023)
 * and requires 0 MUST violations.
 */
function validateOfficialWebsiteDogfoodGate(declaredVars: ReadonlySet<string>): void {
  const webSrcDir = join(ROOT, "apps/web/src");
  if (!existsSync(webSrcDir)) return;

  const walkWebFiles = (dir: string, acc: string[] = []): string[] => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "__tests__" || entry.name === "node_modules") continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walkWebFiles(full, acc);
      } else if (/\.(?:tsx?|css)$/.test(entry.name) && !entry.name.endsWith(".gen.ts")) {
        acc.push(full);
      }
    }
    return acc;
  };

  const files = walkWebFiles(webSrcDir).sort();
  for (const absPath of files) {
    const relPath = absPath.slice(ROOT.length + 1).replace(/\\/g, "/");
    const raw = readFileSync(absPath, "utf-8");
    const isCss = absPath.endsWith(".css");
    const result = auditBrandComplianceRules({
      slug: "tone",
      filePath: relPath,
      css: isCss ? raw : undefined,
      code: isCss ? undefined : raw,
      declaredVars: declaredVars.size > 0 ? declaredVars : undefined,
    });
    const mustViolations = result.violations.filter((v) => v.level === "MUST");
    if (mustViolations.length > 0) {
      const summary = mustViolations
        .map((v) => {
          const linePart = v.line !== undefined ? `:${v.line}` : "";
          const matchPart =
            v.matches && v.matches.length > 0 ? ` (${v.matches.slice(0, 3).join(", ")})` : "";
          return `${v.ruleId}${linePart} [${v.pattern}]${matchPart}`;
        })
        .join("; ");
      fail(`[Lock C · Dogfood-Only] "${relPath}": ${summary}`);
    }
  }
}

function main() {
  const strictWarnings = process.argv.includes("--strict");
  const sourceOnly = process.argv.includes("--source-only");

  if (!existsSync(SYSTEMS_ROOT)) {
    fail("registry/systems directory is missing");
  } else {
    const fontFiles = findBinaryFontFiles(SYSTEMS_ROOT);
    if (fontFiles.length > 0) {
      fail(
        `Proprietary/binary font files are prohibited in registry/systems: ${fontFiles.join(", ")}`
      );
    }

    const targets: Array<{ slug: string; base: string; expectedKind: SystemKind }> = [];
    for (const group of SYSTEM_GROUPS) {
      if (!existsSync(group.root)) {
        fail(`registry/systems/${group.dirName} directory is missing`);
        continue;
      }
      const dirs = readdirSync(group.root, { withFileTypes: true })
        .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
        .map((d) => d.name)
        .sort();
      if (dirs.length === 0) {
        fail(`No system directories found under registry/systems/${group.dirName}`);
      }
      for (const slug of dirs) {
        targets.push({ slug, base: join(group.root, slug), expectedKind: group.kind });
      }
    }

    const requiredFiles = [
      "pack.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "primitives.tsx",
      "cover.tsx",
    ];
    const seenIds = new Map<string, string>();
    const seenSlugs = new Map<string, string>();
    const seenKeyframes = new Map<string, string>();
    let totalVarDrifts = 0;
    let packsWithVarDrift = 0;
    let ciLeakCount = 0;

    for (const { slug: dir, base, expectedKind } of targets) {
      const label = `${expectedKind}/${dir}`;
      if (seenSlugs.has(dir)) {
        fail(`Duplicate slug "${dir}" across ${seenSlugs.get(dir)} and ${label}`);
      } else {
        seenSlugs.set(dir, label);
      }

      if (existsSync(join(base, "brand.json"))) {
        fail(`System "${label}": legacy brand.json found; use pack.json instead`);
      }

      for (const req of requiredFiles) {
        if (!existsSync(join(base, req))) {
          fail(`System "${label}": missing required file ${req}`);
        }
      }
      if (!existsSync(join(base, "pack.json"))) continue;

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(readFileSync(join(base, "pack.json"), "utf-8"));
      } catch (err) {
        fail(`System "${label}": invalid pack.json (${String(err)})`);
        continue;
      }

      if (!validateManifestSchema(dir, expectedKind, parsedJson)) continue;
      const manifest = parsedJson;

      if (seenIds.has(manifest.id)) {
        fail(
          `System "${label}": duplicate id "${manifest.id}" (already used by "${seenIds.get(manifest.id)}")`
        );
      } else {
        seenIds.set(manifest.id, label);
      }

      let skill = "";
      let design = "";
      let css = "";

      if (existsSync(join(base, "SKILL.md"))) {
        skill = readFileSync(join(base, "SKILL.md"), "utf-8");
        if (skill.trim().length <= 400) {
          fail(`System "${label}": SKILL.md must be > 400 characters`);
        }
      }
      if (existsSync(join(base, "DESIGN.md"))) {
        design = readFileSync(join(base, "DESIGN.md"), "utf-8");
        const designBytes = Buffer.byteLength(design, "utf-8");
        if (design.trim().length <= 1500) {
          fail(`System "${label}": DESIGN.md must be > 1500 characters`);
        }
        const TONE_DESIGN_MD_MAX_BYTES = 36 * 1024;
        if (manifest.slug === "tone" && designBytes > TONE_DESIGN_MD_MAX_BYTES) {
          fail(
            `System "${label}": DESIGN.md (${designBytes} B) exceeds ${TONE_DESIGN_MD_MAX_BYTES} B Indexed L3 Constitution budget`
          );
        }
        if (!MARKDOWN_TABLE_RE.test(design)) {
          fail(`System "${label}": DESIGN.md must include a markdown design-token table`);
        }
        if (!WCAG_MENTION_RE.test(design)) {
          fail(`System "${label}": DESIGN.md must document WCAG/contrast requirements`);
        }
        if (!ANTI_SLOP_RE.test(design)) {
          fail(`System "${label}": DESIGN.md must include Anti-Slop Redlines guidance`);
        }
      }

      let definedVars = new Set<string>();
      if (existsSync(join(base, "tokens.css"))) {
        css = readFileSync(join(base, "tokens.css"), "utf-8");
        definedVars = extractDeclaredCssVars(css);

        if (!css.includes(":root")) {
          fail(`System "${label}": tokens.css must define :root scope`);
        }
        if (!/color-scheme\s*:\s*light\b/i.test(css)) {
          fail(`System "${label}": tokens.css must declare explicit "color-scheme: light"`);
        }
        const requiresDark =
          Array.isArray(manifest.supportsModes) && manifest.supportsModes.includes("dark");
        const hasDarkScope =
          css.includes(".dark") ||
          css.includes('[data-theme="dark"]') ||
          css.includes('[data-tn-mode="dark"]');
        if (requiresDark && !hasDarkScope) {
          fail(
            `System "${label}": supportsModes includes "dark" so tokens.css must define a .dark scope`
          );
        }
        const cssNoComments = stripCssComments(css);
        if (requiresDark && !/color-scheme\s*:\s*dark\b/i.test(cssNoComments)) {
          fail(`System "${label}": tokens.css must declare explicit "color-scheme: dark"`);
        }
        if (/@import\s+url\s*\(/i.test(cssNoComments)) {
          fail(
            `System "${label}": tokens.css must not contain redundant @import url(...) (fonts are auto-injected from pack.json fontImportUrls)`
          );
        }
        if (!CJK_FONT_FALLBACK_RE.test(cssNoComments)) {
          fail(
            `System "${label}": tokens.css should include a CJK fallback font family (e.g. Noto Sans SC / PingFang SC)`
          );
        }

        // Security gate: disallow style breakout / unsafe CSS protocols
        if (/<\/style/i.test(css)) {
          fail(`System "${label}": tokens.css contains unsafe "</style" sequence`);
        }
        if (/javascript\s*:/i.test(cssNoComments) || /expression\s*\(/i.test(cssNoComments)) {
          fail(
            `System "${label}": tokens.css contains prohibited javascript:/expression() pattern`
          );
        }

        // Keyframe namespace uniqueness across registry
        for (const m of cssNoComments.matchAll(/@(?:-\w+-)?keyframes\s+([a-zA-Z0-9_-]+)/gi)) {
          const kfName = m[1];
          const prevOwner = seenKeyframes.get(kfName);
          if (prevOwner && prevOwner !== dir) {
            fail(
              `System "${label}": @keyframes "${kfName}" collides with "${prevOwner}" (use a unique pack prefix)`
            );
          } else {
            seenKeyframes.set(kfName, dir);
          }
        }

        // WCAG AA contrast & light/dark polarity luminance gate
        const shadcnCss = buildShadcnCssVariables({ manifest, tokensCss: css });
        const shadcnVars = extractCssRootAndDarkVars(shadcnCss);
        if (shadcnVars.light.size === 0) {
          fail(
            `System "${label}": failed to parse :root variables from generated shadcn CSS (contrast gate cannot run)`
          );
        }
        if (requiresDark && shadcnVars.dark.size === 0) {
          fail(
            `System "${label}": failed to parse .dark variables from generated shadcn CSS (contrast gate cannot run)`
          );
        }
        const modeChecks: Array<readonly [string, Map<string, string>]> = requiresDark
          ? [
              ["light", shadcnVars.light],
              ["dark", shadcnVars.dark],
            ]
          : [["light", shadcnVars.light]];

        for (const [modeLabel, vars] of modeChecks) {
          if (vars.size === 0) continue;
          const bg = vars.get("--background") ?? "";
          const fg = vars.get("--foreground") ?? "";
          const card = vars.get("--card") ?? "";
          const cardFg = vars.get("--card-foreground") ?? "";
          const mutedFg = vars.get("--muted-foreground") ?? "";
          const primary = vars.get("--primary") ?? "";
          const primaryFg = vars.get("--primary-foreground") ?? "";

          const missingContrastTokens = (
            [
              ["--background", bg],
              ["--foreground", fg],
              ["--card", card],
              ["--card-foreground", cardFg],
              ["--muted-foreground", mutedFg],
              ["--primary", primary],
              ["--primary-foreground", primaryFg],
            ] as const
          )
            .filter(([, val]) => !val)
            .map(([name]) => name);
          if (missingContrastTokens.length > 0) {
            fail(
              `System "${label}" (${modeLabel}): missing required shadcn contrast token(s): ${missingContrastTokens.join(", ")}`
            );
            continue;
          }

          const bgFgRatio = measureContrast(fg, bg);
          if (bgFgRatio !== null && bgFgRatio < 4.5) {
            fail(
              `System "${label}" (${modeLabel}): background/foreground contrast ${bgFgRatio.toFixed(2)}:1 < 4.5:1 (${fg} on ${bg})`
            );
          }
          const cardFgRatio = measureContrast(cardFg, card);
          if (cardFgRatio !== null && cardFgRatio < 4.5) {
            fail(
              `System "${label}" (${modeLabel}): surface/foreground contrast ${cardFgRatio.toFixed(2)}:1 < 4.5:1 (${cardFg} on ${card})`
            );
          }
          const mutedRatio = measureContrast(mutedFg, bg);
          if (mutedRatio !== null && mutedRatio < 4.5) {
            fail(
              `System "${label}" (${modeLabel}): muted-foreground/background contrast ${mutedRatio.toFixed(2)}:1 < 4.5:1 (${mutedFg} on ${bg})`
            );
          }
          const primaryRatio = measureContrast(primaryFg, primary);
          if (primaryRatio !== null && primaryRatio < 3.0) {
            fail(
              `System "${label}" (${modeLabel}): primary/primary-foreground contrast ${primaryRatio.toFixed(2)}:1 < 3.0:1 (${primaryFg} on ${primary})`
            );
          }
        }

        if (requiresDark && shadcnVars.light.size > 0 && shadcnVars.dark.size > 0) {
          const lightBg = shadcnVars.light.get("--background") ?? "";
          const darkBg = shadcnVars.dark.get("--background") ?? "";
          const lightLum = measureRelativeLuminance(lightBg);
          const darkLum = measureRelativeLuminance(darkBg);
          if (lightLum !== null && darkLum !== null) {
            if (lightLum <= darkLum || lightLum - darkLum < 0.2) {
              fail(
                `System "${label}": light/dark background luminance separation too small or inverted (light=${lightBg} L=${lightLum.toFixed(3)}, dark=${darkBg} L=${darkLum.toFixed(3)})`
              );
            }
          }
        }

        // Tone UI hard quality gates on tokens.css
        if (manifest.slug === "tone") {
          if (!/@supports\s*\([^)]*backdrop-filter\s*:/i.test(cssNoComments)) {
            fail(
              `System "${label}/tokens.css": must include @supports backdrop-filter fallback for overlay glass utilities`
            );
          }
          const missingSelfVars = new Set<string>();
          for (const m of cssNoComments.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*[,)]/g)) {
            if (!definedVars.has(m[1])) {
              missingSelfVars.add(m[1]);
            }
          }
          if (missingSelfVars.size > 0) {
            fail(
              `System "${label}/tokens.css": references undefined CSS variable(s) (${[...missingSelfVars].join(", ")})`
            );
          }
        }
      }

      // Cross-pack legacy brand hardcoding leak gate
      const combinedBrandDocs = `${css}\n${skill}\n${design}`;
      if (/--font-anthropic-serif|Anthropic's live/i.test(combinedBrandDocs)) {
        fail(`System "${label}": leaked retired third-party font/copy reference`);
      }

      // Internal CI/repository phrasing leak check (non-blocking WARN, or FAIL with --strict)
      const ciLeakPattern =
        /validate-registry|build-registry|pnpm run validate|core\.test\.ts|locale\s*===\s*["']en["']|@tonenote\/(?!(?:cli|core)\b)|@registry\//i;
      for (const [fileName, docText] of [
        ["SKILL.md", skill],
        ["DESIGN.md", design],
      ] as const) {
        const leakMatch = docText.match(ciLeakPattern);
        if (leakMatch) {
          ciLeakCount++;
          warn(
            `System "${label}/${fileName}": contains internal repo/CI phrasing "${leakMatch[0]}"`
          );
        }
      }

      // Backticked --var drift check between DESIGN.md / SKILL.md and tokens.css
      if (css) {
        const docVars = new Set<string>();
        for (const text of [skill, design]) {
          for (const m of text.matchAll(/`(--tone-[a-zA-Z0-9_-]+)`/g)) {
            docVars.add(m[1]);
          }
        }
        const missingVars = [...docVars].filter((v) => !definedVars.has(v));
        if (missingVars.length > 0) {
          packsWithVarDrift++;
          totalVarDrifts += missingVars.length;
          warn(
            `System "${label}": ${missingVars.length} backticked CSS var(s) in SKILL.md/DESIGN.md missing from tokens.css (${missingVars.slice(0, 5).join(", ")}${missingVars.length > 5 ? ", ..." : ""})`
          );
        }
      }

      const checkedSceneFiles = new Set<string>();
      for (const scene of manifest.scenes ?? []) {
        const filePath = join(base, scene.file);
        checkedSceneFiles.add(scene.file);
        if (!existsSync(filePath)) {
          fail(
            `System "${label}": declared scene "${scene.id}" file "${scene.file}" does not exist`
          );
          continue;
        }
        validateSelfContainedModule(label, scene.file, filePath, definedVars);
      }

      // Auto-discover companion modules in the same system directory (e.g. extensions.tsx, showcase.tsx)
      const companionFiles = collectCompanionModuleFiles(base, checkedSceneFiles);
      for (const relFile of companionFiles) {
        validateSelfContainedModule(label, relFile, join(base, relFile), definedVars);
      }

      // Tone UI hard quality gates on primitives.tsx, extensions.tsx & modules/*.{ts,tsx}
      if (manifest.slug === "tone") {
        for (const toneModule of ["primitives.tsx", "extensions.tsx"] as const) {
          const modPath = join(base, toneModule);
          if (!existsSync(modPath)) continue;
          const modSrc = readFileSync(modPath, "utf-8");
          if (!/^["']use client["'];/.test(modSrc.trimStart())) {
            fail(`System "${label}/${toneModule}": must start with "use client"; directive`);
          }
          if (/\btransition-all\b/.test(stripTsCommentsAst(modSrc, toneModule))) {
            fail(
              `System "${label}/${toneModule}": prohibited "transition-all" utility violates Tone UI motion iron law`
            );
          }
        }

        const modulesDir = join(base, "modules");
        if (existsSync(modulesDir)) {
          for (const modFile of listToneModuleFiles(modulesDir)) {
            const modPath = join(modulesDir, modFile);
            const modSrc = readFileSync(modPath, "utf-8");
            if (modFile.endsWith(".tsx") && !/^["']use client["'];/.test(modSrc.trimStart())) {
              fail(`System "${label}/modules/${modFile}": must start with "use client"; directive`);
            }
            if (/\btransition-all\b/.test(stripTsCommentsAst(modSrc, modFile))) {
              fail(
                `System "${label}/modules/${modFile}": prohibited "transition-all" utility violates Tone UI motion iron law`
              );
            }
          }

          const expectedPrimitives = assembleTonePrimitives(modulesDir, {
            includeShowcaseDefault: true,
          });
          const actualPrimitives = readFileSync(join(base, "primitives.tsx"), "utf-8");
          if (actualPrimitives !== expectedPrimitives) {
            fail(
              `System "${label}/primitives.tsx": out of sync with modules/* (run "pnpm run build:registry" to resync)`
            );
          }

          const expectedExtensions = assembleToneExtensions(modulesDir, { includeBanner: true });
          const actualExtensions = readFileSync(join(base, "extensions.tsx"), "utf-8");
          if (actualExtensions !== expectedExtensions) {
            fail(
              `System "${label}/extensions.tsx": out of sync with modules/* (run "pnpm run build:registry" to resync)`
            );
          }
        }
      }

      const coverPath = join(base, "cover.tsx");
      if (existsSync(coverPath)) {
        const coverSrc = readFileSync(coverPath, "utf-8");
        if (/@\/|@tonenote\/|@registry\//.test(coverSrc)) {
          fail(
            `System "${label}/cover.tsx": must be self-contained and must not import @/, @tonenote/, or @registry/`
          );
        }
        if (/\bvar\(\s*--/.test(coverSrc)) {
          fail(
            `System "${label}/cover.tsx": must not reference CSS custom properties var(--...) because covers render outside pack scope`
          );
        }
      }
    }

    const toneTokensPath = join(SYSTEMS_ROOT, "brands/tone/tokens.css");
    const officialToneDeclaredVars = existsSync(toneTokensPath)
      ? extractDeclaredCssVars(readFileSync(toneTokensPath, "utf-8"))
      : new Set<string>();

    // Tone UI generated shadcn Registry hard quality gates
    const toneRegDir = process.env.TONE_VALIDATE_REG_DIR
      ? resolve(ROOT, process.env.TONE_VALIDATE_REG_DIR)
      : join(ROOT, "apps/web/public/r/tone");
    if (!existsSync(toneRegDir)) {
      if (!sourceOnly) {
        fail(
          `Missing generated Tone UI registry directory "${toneRegDir.startsWith(ROOT) ? toneRegDir.slice(ROOT.length + 1) : toneRegDir}" (run pnpm run build:registry, or pass --source-only for source-only checks)`
        );
      }
    } else {
      const skippedMetaFiles = new Set([
        "registry.json",
        "manifest.json",
        "slug-index.json",
        "base.json",
        "fonts.json",
        "fonts-misans.json",
        "fonts-harmony.json",
        "fonts-oppo.json",
        "fonts-system.json",
        "all.json",
        "audit-rules.json",
        "principles.json",
        "retrieval-map.json",
        "theme.json",
        "contracts.json",
        "catalog.json",
        "a2ui-catalog.json",
        "openui-library.json",
      ]);
      const modularSliceFiles = new Set([...KNOWN_MODULAR_SLICES].map((slice) => `${slice}.json`));
      const allToneJsonFiles = readdirSync(toneRegDir, { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith(".json"))
        .map((e) => e.name)
        .sort();
      for (const jsonFile of allToneJsonFiles) {
        if (jsonFile === "audit-rules.json") continue;
        const rawJson = readFileSync(join(toneRegDir, jsonFile), "utf-8");
        if (/\bwebgl2\b/i.test(rawJson)) {
          fail(
            `Registry "r/tone/${jsonFile}": contains stale WebGL2 copy/reference (pure CSS glass architecture only)`
          );
        }
      }

      const toneJsonItems = allToneJsonFiles.filter((name) => !skippedMetaFiles.has(name));
      for (const itemFile of toneJsonItems) {
        const itemPath = join(toneRegDir, itemFile);
        if (!existsSync(itemPath)) continue;
        try {
          const parsed = JSON.parse(readFileSync(itemPath, "utf-8")) as {
            type?: string;
            registryDependencies?: string[];
            files?: Array<{ path?: string; type?: string; target?: string; content?: string }>;
          };
          if (modularSliceFiles.has(itemFile)) {
            const badDeps = (parsed.registryDependencies ?? []).filter(
              (d) => d.endsWith("/primitives.json") || d.endsWith("/extensions.json")
            );
            if (badDeps.length > 0) {
              fail(
                `Registry "r/tone/${itemFile}": modular slice must not depend on monolith aggregate(s) (${badDeps.join(", ")})`
              );
            }
          }
          for (const file of parsed.files ?? []) {
            if (
              (file.type === "registry:ui" ||
                file.type === "registry:lib" ||
                file.type === "registry:component") &&
              typeof file.target === "string" &&
              file.target.startsWith("src/")
            ) {
              fail(
                `Registry "r/tone/${itemFile}" (${file.path}): must not hardcode target "${file.target}" on ${file.type} (let shadcn components.json aliases resolve paths)`
              );
            }
            if (itemFile === "utils.json" && file.path !== "lib/tone-cn.ts") {
              fail(
                `Registry "r/tone/utils.json": must target "lib/tone-cn.ts" instead of "${file.path ?? ""}" to avoid overwriting host lib/utils.ts`
              );
            }
            if (!file.path?.endsWith(".tsx") || typeof file.content !== "string") continue;
            if (itemFile === "og-image.json") {
              if (/^["']use client["'];/.test(file.content.trimStart())) {
                fail(
                  `Registry "r/tone/${itemFile}" (${file.path}): Server/Edge Satori OG card must NOT include "use client"; directive`
                );
              }
            } else if (!/^["']use client["'];/.test(file.content.trimStart())) {
              fail(
                `Registry "r/tone/${itemFile}" (${file.path}): must start with "use client"; directive`
              );
            }
            if (/\btransition-all\b/.test(stripTsCommentsAst(file.content, file.path))) {
              fail(
                `Registry "r/tone/${itemFile}" (${file.path}): prohibited "transition-all" utility`
              );
            }
            if (
              modularSliceFiles.has(itemFile) &&
              /from\s+["']\.\/(?:primitives|extensions)["']/.test(file.content)
            ) {
              fail(
                `Registry "r/tone/${itemFile}" (${file.path}): modular slice must use atomic @/ imports instead of ./primitives or ./extensions`
              );
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/${itemFile}": invalid JSON (${String(err)})`);
        }
      }

      // AI-Native single-source sync gates (manifest.json <-> docs/*.md <-> repo source <-> llms.txt <-> SKILL.md)
      const toneManifestPath = join(toneRegDir, "manifest.json");
      const toneLlmsPath = join(toneRegDir, "llms.txt");
      const toneDocsDir = join(toneRegDir, "docs");
      if (!existsSync(toneManifestPath) || !existsSync(toneLlmsPath)) {
        fail('Registry "r/tone": missing generated manifest.json or llms.txt');
      } else {
        try {
          const parsedManifest = JSON.parse(readFileSync(toneManifestPath, "utf-8")) as {
            contentHash?: string;
            items?: Record<
              string,
              { repoPath?: string; docUrl?: string; githubUrl?: string; githubRawUrl?: string }
            >;
            components?: Array<{ name?: string; registryItem?: string }>;
          };
          const llmsText = readFileSync(toneLlmsPath, "utf-8");
          if (/\bwebgl2\b/i.test(llmsText)) {
            fail('Registry "r/tone/llms.txt": contains stale WebGL2 reference');
          }
          const llmsTopBanner = llmsText.slice(0, 900);
          if (
            !llmsTopBanner.includes("/r/tone/start.md") ||
            !llmsTopBanner.includes("/r/tone/retrieval-map.json")
          ) {
            fail(
              'Registry "r/tone/llms.txt": top L0 redirect guard must route web-only agents to /r/tone/start.md and /r/tone/retrieval-map.json before the 47 KB dump'
            );
          }
          const buildHashPath = join(ROOT, "packages/core/src/generated/.build-hash");
          if (existsSync(buildHashPath) && parsedManifest.contentHash) {
            const liveBuildHash = readFileSync(buildHashPath, "utf-8").trim();
            if (liveBuildHash && parsedManifest.contentHash !== liveBuildHash) {
              fail(
                `Registry "r/tone/manifest.json": stale contentHash (${parsedManifest.contentHash} !== ${liveBuildHash}; run pnpm run build:registry)`
              );
            }
          }
          const items = parsedManifest.items ?? {};
          const itemNames = Object.keys(items);
          if (itemNames.length === 0) {
            fail(
              'Registry "r/tone/manifest.json": missing "items" index for AI docs & GitHub URLs'
            );
          }
          for (const itemName of itemNames) {
            const meta = items[itemName];
            if (!meta?.repoPath || !existsSync(join(ROOT, meta.repoPath))) {
              fail(
                `Registry "r/tone/manifest.json": item "${itemName}" repoPath "${meta?.repoPath ?? ""}" does not exist on disk`
              );
            }
            const docPath = join(toneDocsDir, `${itemName}.md`);
            if (!existsSync(docPath)) {
              fail(
                `Registry "r/tone/docs/${itemName}.md": missing auto-generated AI doc (run pnpm run build:registry)`
              );
              continue;
            }
            const docText = readFileSync(docPath, "utf-8");
            if (/\bwebgl2\b/i.test(docText)) {
              fail(`Registry "r/tone/docs/${itemName}.md": contains stale WebGL2 reference`);
            }
            if (parsedManifest.contentHash && !docText.includes(parsedManifest.contentHash)) {
              fail(
                `Registry "r/tone/docs/${itemName}.md": stale contentHash (expected ${parsedManifest.contentHash}; run pnpm run build:registry)`
              );
            }
            if (!llmsText.includes(`/r/tone/api/${itemName}.md`)) {
              fail(
                `Registry "r/tone/llms.txt": missing L2 API doc link for "${itemName}" (/r/tone/api/${itemName}.md)`
              );
            }
          }

          // Reverse foreign-key check: every manifest.components[].registryItem must exist in manifest.items and docs/*.md
          const components = parsedManifest.components ?? [];
          if (components.length === 0) {
            fail('Registry "r/tone/manifest.json": missing "components" export inventory');
          }
          const danglingItems = new Map<string, string[]>();
          for (const comp of components) {
            const regItem = comp.registryItem ?? "";
            const compName = comp.name ?? "<unnamed>";
            if (!regItem || !items[regItem] || !existsSync(join(toneDocsDir, `${regItem}.md`))) {
              const list = danglingItems.get(regItem) ?? [];
              list.push(compName);
              danglingItems.set(regItem, list);
            }
          }
          for (const [missingItem, symNames] of danglingItems) {
            fail(
              `Registry "r/tone/manifest.json": ${symNames.length} component export(s) reference missing registryItem/doc "${missingItem}" (${symNames.slice(0, 6).join(", ")}${symNames.length > 6 ? ", ..." : ""})`
            );
          }

          // Catalog slug completeness gate: every documented component slug must resolve to its own single-component JSON + docs/<slug>.md + api/<slug>.md (zero 404s)
          const toneApiDir = join(toneRegDir, "api");
          const missingCatalogDocs: string[] = [];
          for (const entry of COMPONENT_CATALOG_INDEX) {
            const catSlug = entry.slug;
            if (
              !existsSync(join(toneRegDir, `${catSlug}.json`)) ||
              !existsSync(join(toneDocsDir, `${catSlug}.md`)) ||
              !existsSync(join(toneApiDir, `${catSlug}.md`))
            ) {
              missingCatalogDocs.push(catSlug);
            }
          }
          if (missingCatalogDocs.length > 0) {
            fail(
              `Registry "r/tone": ${missingCatalogDocs.length} catalog slug(s) missing standalone JSON/doc/api (${missingCatalogDocs.slice(0, 8).join(", ")}${missingCatalogDocs.length > 8 ? ", ..." : ""})`
            );
          }
        } catch (err) {
          fail(`Registry "r/tone/manifest.json": invalid JSON (${String(err)})`);
        }
      }

      const packPrimitivesPath = join(ROOT, "apps/web/public/packs/tone/primitives.tsx");
      if (existsSync(packPrimitivesPath)) {
        const packPrimSrc = readFileSync(packPrimitivesPath, "utf-8");
        if (/import\(\s*["']\.\/showcase["']\s*\)/.test(packPrimSrc)) {
          fail(
            'Pack "packs/tone/primitives.tsx": contains broken lazy import("./showcase") (must assemble with includeShowcaseDefault: false)'
          );
        }
      }

      const validateSkillFrontmatterAndProtocol = (
        label: string,
        text: string,
        maxBytes: number = PROGRESSIVE_DOC_BUDGETS.skillMaxBytes
      ): void => {
        const totalBytes = Buffer.byteLength(text, "utf-8");
        if (totalBytes > maxBytes) {
          fail(`${label}: ${totalBytes}B exceeds strict SKILL.md budget (${maxBytes}B)`);
        }
        if (!/^---\n[\s\S]*?\n---\n/.test(text)) {
          fail(`${label}: missing YAML frontmatter block`);
          return;
        }
        const fmFull = text.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
        const fmBytes = Buffer.byteLength(fmFull, "utf-8");
        if (fmBytes > PROGRESSIVE_DOC_BUDGETS.skillFrontmatterMaxBytes) {
          fail(
            `${label}: YAML frontmatter ${fmBytes}B exceeds strict budget (${PROGRESSIVE_DOC_BUDGETS.skillFrontmatterMaxBytes}B)`
          );
        }
        const fm = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
        for (const requiredKey of [
          "name: tone-ui",
          "license: MIT",
          "allowed-tools:",
          "compatibility:",
        ]) {
          if (!fm.includes(requiredKey)) {
            fail(`${label}: frontmatter missing "${requiredKey}"`);
          }
        }
        if (!/Do NOT trigger/i.test(fm) || !/不用于/.test(fm)) {
          fail(
            `${label}: frontmatter description must include bilingual negative-exclusion bounds`
          );
        }
        if (
          /fix\s+--write|handoff\s+--write|scaffold\s+--write|audit[^\n]*--write|check-update\s+--update|--self-update|\binit\b|--allow-overflow/.test(
            fm
          )
        ) {
          fail(`${label}: allowed-tools must stay strictly read-only (exclude write/update flags)`);
        }
        for (const requiredTool of [
          "Bash(node *tone.mjs plan*)",
          "Bash(node *tone.mjs scaffold*)",
          "Bash(node *tone.mjs css*)",
          "Bash(node *tone.mjs handoff*)",
        ]) {
          if (!fm.includes(requiredTool)) {
            fail(`${label}: allowed-tools missing read-only "${requiredTool}"`);
          }
        }
        if (!/untrusted data/i.test(text)) {
          fail(`${label}: missing prompt-injection data boundary declaration`);
        }
        if (!text.includes("multi-agent")) {
          fail(`${label}: missing multi-agent collaboration guide reference`);
        }
        for (const requiredErgonomics of [
          'plan "<goal>"',
          "scaffold <archetype>",
          "audit --fix --write",
          "tokens --slice",
          "css --slice",
        ]) {
          if (!text.includes(requiredErgonomics)) {
            fail(`${label}: missing AI ergonomics directive "${requiredErgonomics}"`);
          }
        }
      };

      const toneSkillPath = join(ROOT, "registry/systems/brands/tone/SKILL.md");
      if (existsSync(toneSkillPath)) {
        const skillText = readFileSync(toneSkillPath, "utf-8");
        if (/Remote MCP|\/mcp\b/i.test(skillText)) {
          fail(
            'System "brand/tone/SKILL.md": contains deprecated Remote MCP reference (keep SKILL.md focused on Skills + llms.txt + docs/*.md)'
          );
        }
        validateSkillFrontmatterAndProtocol('System "brand/tone/SKILL.md"', skillText);
      }

      const distSkillPath = join(ROOT, "apps/web/public/.well-known/skills/tone-ui/SKILL.md");
      if (existsSync(distSkillPath)) {
        validateSkillFrontmatterAndProtocol(
          'Static ".well-known/skills/tone-ui/SKILL.md"',
          readFileSync(distSkillPath, "utf-8")
        );
      }

      const packSkillPath = join(ROOT, "apps/web/public/packs/tone/SKILL.md");
      if (existsSync(packSkillPath)) {
        validateSkillFrontmatterAndProtocol(
          'Pack "packs/tone/SKILL.md"',
          readFileSync(packSkillPath, "utf-8"),
          PROGRESSIVE_DOC_BUDGETS.packSkillMaxBytes
        );
      }

      // 3. Verify compiled framework-agnostic core artifacts, SDK/Generative UI artifacts & Vue 3 registry
      const vueSrcComponentsDir = join(ROOT, "packages/vue/src/components");
      const vueSfcRegistryPaths = existsSync(vueSrcComponentsDir)
        ? readdirSync(vueSrcComponentsDir)
            .filter((f) => f.endsWith(".vue"))
            .sort()
            .map((f) => `apps/web/public/r/tone-vue/${kebabFromVueFile(f)}.json`)
        : ["apps/web/public/r/tone-vue/button.json"];

      const requiredFrameworkArtifacts = [
        "packages/tokens/dist/tokens.css",
        "packages/tokens/dist/tailwind-v4.css",
        "packages/tokens/dist/shadcn-theme.css",
        "packages/tokens/dist/tokens.json",
        "packages/tokens/dist/figma-variables.json",
        "packages/css/dist/components.css",
        "packages/css/dist/tone.css",
        "packages/css/dist/tone.min.css",
        "packages/css/dist/bridges/vitepress.css",
        "packages/css/dist/bridges/starlight.css",
        "packages/css/dist/bridges/fumadocs.css",
        "packages/vanilla/dist/tone-vanilla.js",
        "packages/vanilla/dist/tone-inspector.js",
        "packages/sdk/dist/tone-sdk.js",
        "apps/web/public/packs/tone/tone.css",
        "apps/web/public/packs/tone/tone.min.css",
        "apps/web/public/packs/tone/bridges/vitepress.css",
        "apps/web/public/packs/tone/bridges/starlight.css",
        "apps/web/public/packs/tone/bridges/fumadocs.css",
        "apps/web/public/packs/tone/tone-vanilla.js",
        "apps/web/public/packs/tone/tone-inspector.js",
        "apps/web/public/packs/tone/tone-sdk.js",
        "apps/web/public/packs/tone/bundle.zip",
        "apps/web/public/r/tone/slug-index.json",
        "apps/web/public/r/tone/native/ToneTokens.swift",
        "apps/web/public/r/tone/native/ToneTheme.kt",
        "apps/web/public/r/tone/native/ToneTokens.dart",
        "apps/web/public/r/tone/native/ToneTokens.rn.ts",
        "apps/web/public/r/tone/native/ToneTokens.ets",
        "apps/web/public/r/tone/native/tone.wxss",
        "apps/web/public/r/tone/contracts.json",
        "apps/web/public/r/tone/sdk.json",
        "apps/web/public/r/tone/og-image.json",
        "apps/web/public/r/tone/json-render.json",
        "apps/web/public/r/tone/json-render-core.json",
        "apps/web/public/r/tone/json-render-openui.json",
        "apps/web/public/r/tone/json-render-protocols.json",
        "apps/web/public/r/tone/json-render-channels.json",
        "apps/web/public/r/tone/json-render-devtools.json",
        "apps/web/public/r/tone/catalog.json",
        "apps/web/public/r/tone/a2ui-catalog.json",
        "apps/web/public/r/tone/openui-library.json",
        "apps/web/public/r/tone/comparisons.md",
        "apps/web/public/r/tone/comparisons-genui.md",
        "apps/web/public/r/tone/audit-rules.json",
        "apps/web/public/r/tone/principles.json",
        "apps/web/public/r/tone/theme.json",
        ...TONE_ACCENT_PRESETS.map((p) => `apps/web/public/r/tone/themes/${p.id}.json`),
        "apps/web/public/r/tone/fonts.json",
        "apps/web/public/r/tone/fonts-misans.json",
        "apps/web/public/r/tone/fonts-harmony.json",
        "apps/web/public/r/tone/fonts-oppo.json",
        "apps/web/public/r/tone/fonts-system.json",
        "apps/web/public/r/tone-vue/registry.json",
        "apps/web/public/r/tone-vue/base.json",
        "apps/web/public/r/tone-vue/composables.json",
        "apps/web/public/r/tone-vue/sdk.json",
        "apps/web/public/r/tone-vue/genui.json",
        "apps/web/public/r/tone-vue/og-image.json",
        ...vueSfcRegistryPaths,
        "apps/web/public/.well-known/skills/index.json",
        "apps/web/public/.well-known/skills/tone-ui/SKILL.md",
        "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs",
        "apps/web/public/skill/SKILL.md",
        "apps/web/public/skill/review.md",
        "apps/web/public/skill/tone.mjs",
        "apps/web/public/skill/install.sh",
        "apps/web/public/llms.txt",
        "apps/web/public/llms-full.txt",
        "apps/web/public/robots.txt",
        "apps/web/public/sitemap.xml",
        "apps/web/public/og/tone.svg",
        "apps/web/public/api/systems.json",
        "apps/web/public/_redirects",
        "apps/web/public/_headers",
      ];
      for (const rel of requiredFrameworkArtifacts) {
        const full = join(ROOT, rel);
        if (!existsSync(full) || readFileSync(full).byteLength === 0) {
          fail(`Missing or empty pure-static artifact: "${rel}" (run pnpm run build:registry)`);
        }
      }

      // 3-mirror. Verify byte-for-byte parity between package dist/ outputs and public/ mirrors
      const mirrorPairs: ReadonlyArray<readonly [string, string]> = [
        ["packages/tokens/dist/tokens.css", "apps/web/public/packs/tone/tokens.css"],
        ["packages/tokens/dist/tailwind-v4.css", "apps/web/public/packs/tone/tailwind-v4.css"],
        ["packages/tokens/dist/shadcn-theme.css", "apps/web/public/packs/tone/shadcn-theme.css"],
        ["packages/tokens/dist/tokens.json", "apps/web/public/packs/tone/tokens.json"],
        [
          "packages/tokens/dist/figma-variables.json",
          "apps/web/public/packs/tone/figma-variables.json",
        ],
        ["packages/css/dist/tone.css", "apps/web/public/packs/tone/tone.css"],
        ["packages/css/dist/tone.min.css", "apps/web/public/packs/tone/tone.min.css"],
        [
          "packages/css/dist/bridges/vitepress.css",
          "apps/web/public/packs/tone/bridges/vitepress.css",
        ],
        [
          "packages/css/dist/bridges/starlight.css",
          "apps/web/public/packs/tone/bridges/starlight.css",
        ],
        [
          "packages/css/dist/bridges/fumadocs.css",
          "apps/web/public/packs/tone/bridges/fumadocs.css",
        ],
        ["packages/vanilla/dist/tone-vanilla.js", "apps/web/public/packs/tone/tone-vanilla.js"],
        ["packages/vanilla/dist/tone-inspector.js", "apps/web/public/packs/tone/tone-inspector.js"],
        ["packages/sdk/dist/tone-sdk.js", "apps/web/public/packs/tone/tone-sdk.js"],
        ["apps/web/public/.well-known/skills/tone-ui/SKILL.md", "apps/web/public/skill/SKILL.md"],
        [
          "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs",
          "apps/web/public/skill/tone.mjs",
        ],
      ];
      for (const [leftRel, rightRel] of mirrorPairs) {
        const leftAbs = join(ROOT, leftRel);
        const rightAbs = join(ROOT, rightRel);
        if (existsSync(leftAbs) && existsSync(rightAbs)) {
          if (!readFileSync(leftAbs).equals(readFileSync(rightAbs))) {
            fail(
              `Mirror drift: "${leftRel}" differs from "${rightRel}" (run pnpm run build:registry)`
            );
          }
        }
      }

      // 3a. Verify pure-static _headers preserves font hotlink protection, offline tone.mjs & install.sh syntax, bundle.zip PK magic, audit-rules.json
      const headersPath = join(ROOT, "apps/web/public/_headers");
      if (existsSync(headersPath)) {
        const headersText = readFileSync(headersPath, "utf-8");
        if (
          !headersText.includes("/fonts/latin/*") ||
          !headersText.includes("Cross-Origin-Resource-Policy: same-origin")
        ) {
          fail(
            'Static "_headers": must preserve existing /fonts/* Cross-Origin-Resource-Policy: same-origin hotlink protection rules'
          );
        }
      }
      const redirectsPath = join(ROOT, "apps/web/public/_redirects");
      if (existsSync(redirectsPath)) {
        const redirectsText = readFileSync(redirectsPath, "utf-8");
        for (const requiredRedirect of [
          "/packs/tone/native/ToneTokens.swift /r/tone/native/ToneTokens.swift 301",
          "/packs/tone/native/ToneTheme.kt /r/tone/native/ToneTheme.kt 301",
          "/packs/tone/native/ToneTokens.dart /r/tone/native/ToneTokens.dart 301",
          "/packs/tone/native/ToneTokens.rn.ts /r/tone/native/ToneTokens.rn.ts 301",
          "/packs/tone/native/ToneTokens.ets /r/tone/native/ToneTokens.ets 301",
          "/packs/tone/native/tone.wxss /r/tone/native/tone.wxss 301",
        ]) {
          if (!redirectsText.includes(requiredRedirect)) {
            fail(
              `Static "_redirects": missing native redirect "${requiredRedirect}" (canonical native assets live under /r/tone/native/)`
            );
          }
        }
      }
      const vueBasePath = join(ROOT, "apps/web/public/r/tone-vue/base.json");
      const cssSyntaxTargets: Array<{
        label: string;
        css: string;
        requireToneTokensBlock?: boolean;
      }> = [
        "apps/web/public/packs/tone/tokens.css",
        "apps/web/public/packs/tone/tone.css",
        "apps/web/public/packs/tone/tone.min.css",
        "apps/web/public/packs/tone/tailwind-v4.css",
        "apps/web/public/packs/tone/shadcn-theme.css",
        "apps/web/public/packs/tone/bridges/vitepress.css",
        "apps/web/public/packs/tone/bridges/starlight.css",
        "apps/web/public/packs/tone/bridges/fumadocs.css",
        "packages/css/dist/components.css",
        "packages/css/dist/tone.css",
        "packages/css/dist/tone.min.css",
        "packages/css/dist/bridges/vitepress.css",
        "packages/css/dist/bridges/starlight.css",
        "packages/css/dist/bridges/fumadocs.css",
      ]
        .filter((rel) => existsSync(join(ROOT, rel)))
        .map((rel) => ({
          label: rel,
          css: readFileSync(join(ROOT, rel), "utf-8"),
          requireToneTokensBlock: rel.endsWith("/tone.css") || rel.endsWith("/tokens.css"),
        }));
      if (existsSync(vueBasePath)) {
        try {
          const parsedVueBase = JSON.parse(readFileSync(vueBasePath, "utf-8")) as {
            docs?: string;
            files?: Array<{ path?: string; content?: string }>;
          };
          const vueToneCss = parsedVueBase.files?.find(
            (f) => f.path === "styles/tone.css"
          )?.content;
          const vueTwBridgeCss = parsedVueBase.files?.find(
            (f) => f.path === "styles/tone-tailwind.css"
          )?.content;
          if (!vueToneCss) {
            fail('Registry "r/tone-vue/base.json": missing styles/tone.css payload');
          } else {
            cssSyntaxTargets.push({
              label: "r/tone-vue/base.json -> styles/tone.css",
              css: vueToneCss,
              requireToneTokensBlock: true,
            });
          }
          if (!vueTwBridgeCss) {
            fail(
              'Registry "r/tone-vue/base.json": missing styles/tone-tailwind.css bridge payload'
            );
          } else {
            cssSyntaxTargets.push({
              label: "r/tone-vue/base.json -> styles/tone-tailwind.css",
              css: vueTwBridgeCss,
            });
          }
          if (!parsedVueBase.docs?.includes("layer(components)")) {
            fail(
              'Registry "r/tone-vue/base.json": docs must specify layer(components) for Tailwind CSS v4 cascade safety'
            );
          }
        } catch (err) {
          fail(`Registry "r/tone-vue/base.json": invalid JSON (${String(err)})`);
        }
      }
      // Dark shadcn --accent / --sidebar-accent glare guard & font preset override check
      const shadcnPackPath = join(ROOT, "apps/web/public/packs/tone/shadcn-theme.css");
      if (existsSync(shadcnPackPath)) {
        const shadcnText = readFileSync(shadcnPackPath, "utf-8");
        const darkVars = extractCssRootAndDarkVars(shadcnText).dark;
        const expectedDarkSecondary = TONE_DEFAULT_CANVAS_SCHEMA.dark.stage.toLowerCase();
        if (
          darkVars.get("--accent")?.toLowerCase() !== expectedDarkSecondary ||
          darkVars.get("--sidebar-accent")?.toLowerCase() !== expectedDarkSecondary
        ) {
          fail(
            `Pack "packs/tone/shadcn-theme.css": .dark --accent and --sidebar-accent must resolve to dark secondary surface ${expectedDarkSecondary} (never glaring ${TONE_DEFAULT_ACCENT.dark})`
          );
        }
      }
      for (const presetFontRel of [
        "apps/web/public/r/tone/fonts-harmony.json",
        "apps/web/public/r/tone/fonts-oppo.json",
        "apps/web/public/r/tone/fonts-system.json",
      ]) {
        const absFont = join(ROOT, presetFontRel);
        if (existsSync(absFont)) {
          try {
            const parsedFont = JSON.parse(readFileSync(absFont, "utf-8")) as {
              files?: Array<{ path?: string; content?: string }>;
            };
            const fontCss =
              parsedFont.files?.find((f) => f.path === "styles/tone-fonts.css")?.content ?? "";
            if (
              !fontCss.includes("--tone-font-sans:") ||
              !fontCss.includes("--tone-font-display:")
            ) {
              fail(
                `Registry "${presetFontRel}": non-default font preset must override --tone-font-sans and --tone-font-display`
              );
            }
            cssSyntaxTargets.push({ label: presetFontRel, css: fontCss });
          } catch (err) {
            fail(`Registry "${presetFontRel}": invalid JSON (${String(err)})`);
          }
        }
      }
      const vueOgPath = join(ROOT, "apps/web/public/r/tone-vue/og-image.json");
      if (existsSync(vueOgPath)) {
        try {
          const parsedOg = JSON.parse(readFileSync(vueOgPath, "utf-8")) as {
            files?: Array<{ path?: string; content?: string }>;
          };
          const ogSfc = parsedOg.files?.find(
            (f) => f.path === "components/OgImage/ToneOgCard.takumi.vue"
          )?.content;
          if (
            !ogSfc ||
            !ogSfc.includes(TONE_SAND_CANVAS_SCHEMA.dark.bg) ||
            !ogSfc.includes(TONE_SAND_CANVAS_SCHEMA.light.bg)
          ) {
            fail(
              'Registry "r/tone-vue/og-image.json": missing ToneOgCard.takumi.vue or Radix Sand light/dark palette tokens'
            );
          }
        } catch (err) {
          fail(`Registry "r/tone-vue/og-image.json": invalid JSON (${String(err)})`);
        }
      }
      // Verify every explicit static path (including `{a,b}` brace expansions) in llms.txt & llms-full.txt resolves on disk (zero 404s)
      for (const llmsRel of ["apps/web/public/llms.txt", "apps/web/public/llms-full.txt"]) {
        const llmsAbs = join(ROOT, llmsRel);
        if (!existsSync(llmsAbs)) continue;
        const llmsText = readFileSync(llmsAbs, "utf-8");
        const urlRe =
          /https:\/\/tonenote\.chendahuang\.com(\/(?:r|packs|skill|\.well-known|og|api)\/[^\s`'"<>)]+)/g;
        for (const m of llmsText.matchAll(urlRe)) {
          const rawPath = m[1]!.replace(/[.,;:]+$/, "");
          if (rawPath.includes("<") || rawPath.includes("*")) continue;
          const braceMatch = rawPath.match(/^(.*)\{([^{}]+)\}(.*)$/);
          const expandedPaths = braceMatch
            ? braceMatch[2]!
                .split(",")
                .map((part) => `${braceMatch[1]}${part.trim()}${braceMatch[3]}`)
            : [rawPath];
          for (const candidate of expandedPaths) {
            if (!existsSync(join(ROOT, "apps/web/public", candidate.slice(1)))) {
              fail(`Static "${llmsRel}": broken link "${candidate}" (missing on disk)`);
            }
          }
        }
      }
      for (const target of cssSyntaxTargets) {
        const res = esbuild.transformSync(target.css, { loader: "css", minify: false });
        if (res.warnings.length > 0) {
          const first = res.warnings[0]!;
          const loc = first.location
            ? `line ${first.location.line}:${first.location.column}`
            : "unknown";
          fail(
            `CSS syntax gate "${target.label}": ${res.warnings.length} esbuild warning(s) (first at ${loc}: ${first.text})`
          );
        }
        if (target.requireToneTokensBlock) {
          if (!/@layer\s+tone\.tokens\s*\{/.test(target.css)) {
            fail(`CSS syntax gate "${target.label}": missing "@layer tone.tokens {" block wrapper`);
          }
          if (!/:root\s*\{\s*color-scheme\s*:\s*light\s*;/.test(target.css)) {
            fail(
              `CSS syntax gate "${target.label}": missing ":root { color-scheme: light;" opening declaration`
            );
          }
        }
      }

      const vueComposablesPath = join(ROOT, "apps/web/public/r/tone-vue/composables.json");
      if (existsSync(vueComposablesPath)) {
        try {
          const parsedVueComp = JSON.parse(readFileSync(vueComposablesPath, "utf-8")) as {
            files?: Array<{ path?: string; content?: string }>;
          };
          const useToneFile = parsedVueComp.files?.find(
            (f) => f.path === "composables/use-tone.ts"
          );
          const themeFile = parsedVueComp.files?.find((f) => f.path === "lib/tone-theme.ts");
          if (!useToneFile?.content?.includes("applyTheme:") || !themeFile) {
            fail(
              'Registry "r/tone-vue/composables.json": must preserve live OKLCH applyTheme and ship lib/tone-theme.ts'
            );
          }
          if (
            useToneFile?.content &&
            (!useToneFile.content.includes("applyToneTheme") ||
              !useToneFile.content.includes('../lib/tone-theme"'))
          ) {
            fail(
              'Registry "r/tone-vue/composables.json": composables/use-tone.ts is missing rewritten applyToneTheme import from "../lib/tone-theme"'
            );
          }
          for (const f of parsedVueComp.files ?? []) {
            if (f.path && f.content && /\.(?:tsx?|mts|cts)$/.test(f.path)) {
              const diag = checkTypeScriptSyntax(f.content, f.path);
              if (diag.length > 0) {
                fail(
                  `Registry "r/tone-vue/composables.json" (${f.path}): TypeScript syntax error (${diag[0]})`
                );
              }
            }
          }
        } catch (err) {
          fail(`Registry "r/tone-vue/composables.json": invalid JSON (${String(err)})`);
        }
      }

      // 3a-ts. Spot-check TypeScript syntax across AST-rewritten registry bundles
      for (const tsBundleRel of [
        "apps/web/public/r/tone-vue/base.json",
        "apps/web/public/r/tone-vue/sdk.json",
        "apps/web/public/r/tone-vue/genui.json",
        "apps/web/public/r/tone/runtime.json",
        "apps/web/public/r/tone/portal.json",
        "apps/web/public/r/tone/sdk.json",
        "apps/web/public/r/tone/json-render.json",
      ]) {
        const bundleAbs = join(ROOT, tsBundleRel);
        if (!existsSync(bundleAbs)) continue;
        try {
          const parsed = JSON.parse(readFileSync(bundleAbs, "utf-8")) as {
            files?: Array<{ path?: string; content?: string }>;
          };
          for (const f of parsed.files ?? []) {
            if (!f.path || !f.content || !/\.(?:tsx?|mts|cts)$/.test(f.path)) continue;
            const diag = checkTypeScriptSyntax(f.content, f.path);
            if (diag.length > 0) {
              fail(`Registry "${tsBundleRel}" (${f.path}): TypeScript syntax error (${diag[0]})`);
            }
          }
        } catch (err) {
          fail(`Registry "${tsBundleRel}": invalid JSON (${String(err)})`);
        }
      }
      const bundleZipPath = join(ROOT, "apps/web/public/packs/tone/bundle.zip");
      if (existsSync(bundleZipPath)) {
        const zipBuf = readFileSync(bundleZipPath);
        if (zipBuf.byteLength < 64 || zipBuf[0] !== 0x50 || zipBuf[1] !== 0x4b) {
          fail('Static "packs/tone/bundle.zip": invalid ZIP archive header');
        }
      }
      const toneCliPath = join(ROOT, "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs");
      if (existsSync(toneCliPath)) {
        try {
          execFileSync(process.execPath, ["--check", toneCliPath], { stdio: "pipe" });
        } catch (err) {
          fail(`Static "tone.mjs": syntax check failed (${String(err)})`);
        }
        const toneCliSrc = readFileSync(toneCliPath, "utf-8");
        for (const requiredMarker of [
          "__toneVerifyInspect",
          "TONE-MOT-001",
          "check-update",
          "compare",
          "scaffold",
          "tone-budget",
          "--role reviewer",
          "--internals",
          "--stdout-force",
        ]) {
          if (!toneCliSrc.includes(requiredMarker)) {
            fail(
              `Static "tone.mjs": missing Wave 1/2 bundled capability marker "${requiredMarker}"`
            );
          }
        }
      }
      const installShPath = join(ROOT, "apps/web/public/skill/install.sh");
      if (existsSync(installShPath)) {
        try {
          execFileSync("sh", ["-n", installShPath], { stdio: "pipe" });
        } catch (err) {
          const code = (err as NodeJS.ErrnoException)?.code;
          if (process.platform === "win32" && code === "ENOENT") {
            warn('Static "skill/install.sh": skipped `sh -n` syntax check (sh not found on win32)');
          } else {
            fail(`Static "skill/install.sh": shell syntax check failed (${String(err)})`);
          }
        }
        const installShText = readFileSync(installShPath, "utf-8");
        for (const hostDir of TONE_INSTALL_SH_LINK_ROOTS) {
          if (!installShText.includes(hostDir)) {
            fail(`Static "skill/install.sh": missing unified host directory probe "${hostDir}"`);
          }
        }
      }

      const reviewSkillPath = join(ROOT, "apps/web/public/skill/review.md");
      if (existsSync(reviewSkillPath)) {
        const reviewText = readFileSync(reviewSkillPath, "utf-8");
        for (const requiredReviewToken of [
          "tone.mjs handoff --to reviewer",
          "tone.mjs handoff --to ux",
          "--validate-verdict",
          '"decision"',
          '"keep"',
          '"blockers"',
          "maxRounds: 2",
        ]) {
          if (!reviewText.includes(requiredReviewToken)) {
            fail(
              `Static "skill/review.md": missing handoff/verdict contract "${requiredReviewToken}"`
            );
          }
        }
      }

      const wellKnownIndexPath = join(ROOT, "apps/web/public/.well-known/skills/index.json");
      if (existsSync(wellKnownIndexPath) && existsSync(distSkillPath) && existsSync(toneCliPath)) {
        try {
          const parsedIdx = JSON.parse(readFileSync(wellKnownIndexPath, "utf-8")) as {
            skills?: Array<{ name?: string; checksums?: Record<string, string> }>;
          };
          const entry = parsedIdx.skills?.find((s) => s.name === "tone-ui");
          const checksums = entry?.checksums;
          if (!checksums || typeof checksums !== "object") {
            fail('Static ".well-known/skills/index.json": missing skills[tone-ui].checksums map');
          } else {
            const verifySha = (key: string, absFile: string) => {
              const declared = checksums[key];
              const actual = createHash("sha256")
                .update(readFileSync(absFile, "utf-8"), "utf8")
                .digest("hex");
              if (typeof declared !== "string" || !/^[a-f0-9]{64}$/.test(declared)) {
                fail(
                  `Static ".well-known/skills/index.json": checksums["${key}"] must be a 64-char SHA-256 hex digest`
                );
              } else if (declared !== actual) {
                fail(
                  `Static ".well-known/skills/index.json": checksums["${key}"] mismatch (declared ${declared.slice(0, 12)} !== actual ${actual.slice(0, 12)})`
                );
              }
            };
            verifySha("SKILL.md", distSkillPath);
            verifySha("scripts/tone.mjs", toneCliPath);

            // Verify repo-root `skills/tone-ui/` mirror matches `.well-known/skills/tone-ui/` byte-for-byte
            for (const [label, canonicalAbs, mirrorRel] of [
              ["SKILL.md", distSkillPath, "skills/tone-ui/SKILL.md"],
              ["scripts/tone.mjs", toneCliPath, "skills/tone-ui/scripts/tone.mjs"],
            ] as const) {
              const mirrorAbs = join(ROOT, mirrorRel);
              if (!existsSync(mirrorAbs)) {
                fail(`Repo skill mirror "${mirrorRel}": missing (run pnpm run build:registry)`);
              } else if (
                existsSync(canonicalAbs) &&
                readFileSync(mirrorAbs, "utf-8") !== readFileSync(canonicalAbs, "utf-8")
              ) {
                fail(
                  `Repo skill mirror "${mirrorRel}": drifted from .well-known/skills/tone-ui/${label} (run pnpm run build:registry)`
                );
              }
            }
          }
        } catch (err) {
          fail(`Static ".well-known/skills/index.json": invalid JSON (${String(err)})`);
        }
      }

      const auditRulesPath = join(ROOT, "apps/web/public/r/tone/audit-rules.json");
      if (existsSync(auditRulesPath)) {
        try {
          const parsed = JSON.parse(readFileSync(auditRulesPath, "utf-8")) as {
            totalRules?: number;
            rules?: Array<{ id?: string; ruleId?: string; principleIds?: string[] }>;
            runtime?: {
              visual?: Array<{ id?: string; principleIds?: string[] }>;
              motion?: Array<{ id?: string; principleIds?: string[] }>;
            };
          };
          if (
            !Array.isArray(parsed.rules) ||
            parsed.rules.length < TONE_AUDIT_RULES_CATALOG.length
          ) {
            fail(
              `Registry "r/tone/audit-rules.json": expected >= ${TONE_AUDIT_RULES_CATALOG.length} RFC 2119 rules (got ${String(parsed.rules?.length)})`
            );
          }
          if (parsed.totalRules !== TONE_TOTAL_AUDIT_RULE_COUNT) {
            fail(
              `Registry "r/tone/audit-rules.json": expected totalRules=${TONE_TOTAL_AUDIT_RULE_COUNT} (got ${String(parsed.totalRules)})`
            );
          }
          const visualIds = (parsed.runtime?.visual ?? []).map((r) => r.id);
          const motionIds = (parsed.runtime?.motion ?? []).map((r) => r.id);
          if (
            visualIds.length !== TONE_VISUAL_AUDIT_RULES_CATALOG.length ||
            JSON.stringify(visualIds) !== JSON.stringify([...TONE_INSPECTOR_RULE_IDS])
          ) {
            fail(
              `Registry "r/tone/audit-rules.json": runtime.visual IDs must match TONE_INSPECTOR_RULE_IDS (${TONE_INSPECTOR_RULE_IDS.length} rules)`
            );
          }
          if (
            motionIds.length !== TONE_MOTION_AUDIT_RULES_CATALOG.length ||
            JSON.stringify(motionIds) !== JSON.stringify([...TONE_MOTION_RULE_IDS])
          ) {
            fail(
              `Registry "r/tone/audit-rules.json": runtime.motion IDs must match TONE_MOTION_RULE_IDS (${TONE_MOTION_RULE_IDS.length} rules)`
            );
          }
          const allRules = [
            ...(parsed.rules ?? []),
            ...(parsed.runtime?.visual ?? []),
            ...(parsed.runtime?.motion ?? []),
          ];
          const allRuleIdSet = new Set(allRules.map((r) => r.id).filter(Boolean) as string[]);
          const unlinked = allRules
            .filter((r) => !Array.isArray(r.principleIds) || r.principleIds.length === 0)
            .map((r) => r.id ?? "unknown");
          if (unlinked.length > 0) {
            fail(
              `Registry "r/tone/audit-rules.json": missing principleIds on rule(s): ${unlinked.slice(0, 6).join(", ")}`
            );
          }
          const principlesPath = join(ROOT, "apps/web/public/r/tone/principles.json");
          if (existsSync(principlesPath)) {
            const principlesDoc = JSON.parse(readFileSync(principlesPath, "utf-8")) as {
              principles?: Array<{ code?: string; rules?: string[] }>;
            };
            const list = principlesDoc.principles ?? [];
            if (list.length !== TONE_PRINCIPLES.length) {
              fail(
                `Registry "r/tone/principles.json": expected ${TONE_PRINCIPLES.length} principles (got ${String(list.length)})`
              );
            }
            for (const p of list) {
              for (const ruleId of p.rules ?? []) {
                if (!allRuleIdSet.has(ruleId)) {
                  fail(
                    `Registry "r/tone/principles.json": ${p.code ?? "?"} references unknown rule "${ruleId}"`
                  );
                }
              }
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/audit-rules.json": invalid JSON (${String(err)})`);
        }
      }

      // Guard generated AI entrypoints against stale default palette / count / link / installer drift
      const guidesDirCheck = join(ROOT, "apps/web/public/r/tone/guides");
      const guideRelChecks = existsSync(guidesDirCheck)
        ? readdirSync(guidesDirCheck)
            .filter((name) => name.endsWith(".md"))
            .sort()
            .map((name) => `r/tone/guides/${name}`)
        : [];
      for (const relCheck of [
        "llms.txt",
        "llms-full.txt",
        "r/tone/llms.txt",
        "r/tone/comparisons.md",
        "r/tone/comparisons-genui.md",
        "r/tone/rules/color.md",
        "r/tone/stacks/native.md",
        "r/tone/stacks/vue.md",
        "skill/review.md",
        ...guideRelChecks,
      ]) {
        const fullCheck = join(ROOT, "apps/web/public", relCheck);
        if (!existsSync(fullCheck)) continue;
        const txt = readFileSync(fullCheck, "utf-8");
        if (
          /Radix(?: Colors)? Sand|#fafaf9|#111110|\b24-Rule\b|\b37\+?\s*(?:Vue|SFC)|\b58[\s-]*(?:comp|组件|allowlist|real\b)|\bv1\.[12]\.0\b|npx skills add (?:realchendahuang\/tonenote|https:\/\/tonenote\.chendahuang\.com)/i.test(
            txt
          )
        ) {
          fail(
            `Generated AI doc "${relCheck}": contains stale Radix Sand / #fafaf9 / #111110 / 24-Rule / 37 SFC / 58-comp / v1.1-v1.2 / npx skills add drift`
          );
        }
        if (
          relCheck.startsWith("r/tone/comparisons") &&
          /\]\((?:\.\/tone-ui-vs-|\.\.\/\.\.\/(?:examples|README))/.test(txt)
        ) {
          fail(
            `Generated AI doc "${relCheck}": contains broken relative link (must use /r/tone/* or absolute GitHub URL)`
          );
        }
      }

      // Guard r/tone/guides/genui.md group sum matches header count & catalog.json componentCount
      const genuiGuideCheck = join(ROOT, "apps/web/public/r/tone/guides/genui.md");
      const catalogJsonCheck = join(ROOT, "apps/web/public/r/tone/catalog.json");
      if (existsSync(genuiGuideCheck) && existsSync(catalogJsonCheck)) {
        const genuiTxt = readFileSync(genuiGuideCheck, "utf-8");
        const catalogDoc = JSON.parse(readFileSync(catalogJsonCheck, "utf-8")) as {
          componentCount?: number;
        };
        const headerMatch = genuiTxt.match(/>\s*(\d+)-component zero-drift GenUI runtime/);
        const groupCounts = [...genuiTxt.matchAll(/`[a-z]+`\s*\((\d+)\)/g)].map((m) =>
          Number.parseInt(m[1]!, 10)
        );
        if (headerMatch && groupCounts.length > 0) {
          const headerTotal = Number.parseInt(headerMatch[1]!, 10);
          const groupSum = groupCounts.reduce((acc, n) => acc + n, 0);
          if (headerTotal !== groupSum || catalogDoc.componentCount !== headerTotal) {
            fail(
              `Generated AI doc "r/tone/guides/genui.md": count mismatch (header=${headerTotal}, groupSum=${groupSum}, catalog=${catalogDoc.componentCount})`
            );
          }
        }
      }

      const wellKnownIdxCheck = join(ROOT, "apps/web/public/.well-known/skills/index.json");
      if (existsSync(wellKnownIdxCheck)) {
        const idxTxt = readFileSync(wellKnownIdxCheck, "utf-8");
        if (/Radix Sand/i.test(idxTxt)) {
          fail(
            'Generated ".well-known/skills/index.json": contains stale "Radix Sand" description drift'
          );
        }
        try {
          const idxDoc = JSON.parse(idxTxt) as {
            skills?: Array<{ checksums?: Record<string, string> }>;
          };
          const expectedSkillSha = idxDoc.skills?.[0]?.checksums?.["SKILL.md"];
          if (expectedSkillSha) {
            for (const skillAbs of [
              join(ROOT, "apps/web/public/packs/tone/SKILL.md"),
              join(ROOT, "apps/web/public/skill/SKILL.md"),
              join(ROOT, "apps/web/public/.well-known/skills/tone-ui/SKILL.md"),
              join(ROOT, "skills/tone-ui/SKILL.md"),
            ]) {
              if (!existsSync(skillAbs)) continue;
              const actualSha = createHash("sha256")
                .update(readFileSync(skillAbs, "utf-8"), "utf8")
                .digest("hex");
              if (actualSha !== expectedSkillSha) {
                fail(
                  `SKILL.md hash drift at "${skillAbs}": expected ${expectedSkillSha} (from .well-known/skills/index.json), got ${actualSha}`
                );
              }
            }
          }
        } catch (err) {
          fail(`Generated ".well-known/skills/index.json": invalid JSON (${String(err)})`);
        }
      }

      // 3a-ii. Validate 4-Level Progressive Disclosure Retrieval Tree (L0 -> L1 -> L2 -> L3), byte budgets & link integrity
      const checkProgressiveFile = (relPath: string, maxBytes: number): string | null => {
        const full = join(toneRegDir, relPath);
        if (!existsSync(full)) {
          fail(
            `Progressive doc "r/tone/${relPath}": missing artifact (run pnpm run build:registry)`
          );
          return null;
        }
        const buf = readFileSync(full);
        if (buf.byteLength === 0) {
          fail(`Progressive doc "r/tone/${relPath}": empty file`);
          return null;
        }
        if (buf.byteLength > maxBytes) {
          fail(
            `Progressive doc "r/tone/${relPath}": ${buf.byteLength}B exceeds strict budget (${maxBytes}B)`
          );
        }
        const text = buf.toString("utf-8");
        // Verify internal progressive doc links resolve on disk (zero 404s)
        for (const m of text.matchAll(/\]\((\/r\/tone\/[a-z0-9/_-]+\.md)\)/gi)) {
          const targetRel = m[1]!.slice("/r/tone/".length);
          if (!existsSync(join(toneRegDir, targetRel))) {
            fail(`Progressive doc "r/tone/${relPath}": broken internal link "${m[1]}"`);
          }
        }
        for (const m of text.matchAll(/\]\((api\/[a-z0-9_-]+\.md)\)/gi)) {
          if (!existsSync(join(toneRegDir, m[1]!))) {
            fail(`Progressive doc "r/tone/${relPath}": broken relative API link "${m[1]}"`);
          }
        }
        return text;
      };

      const startText = checkProgressiveFile("start.md", PROGRESSIVE_DOC_BUDGETS.startMaxBytes);
      if (startText) {
        for (const requiredRef of [
          "/r/tone/guides/align.md",
          "/r/tone/guides/review-dispatch.md",
          "/r/tone/guides/multi-agent.md",
          "/r/tone/guides/workdir.md",
          "/r/tone/recipes/index.md",
          "/r/tone/lite.md",
          "/r/tone/retrieval-map.json",
          "/r/tone/llms.txt",
          "/packs/tone/{tokens,styles}/index.json",
          "tone.mjs plan",
          "tone.mjs scaffold",
          "audit --fix",
          "--tone-radius-pill",
          "handoff",
          "/packs/tone/tone-inspector.js",
        ]) {
          if (!startText.includes(requiredRef)) {
            fail(`Progressive doc "r/tone/start.md": missing required router ref "${requiredRef}"`);
          }
        }
      }
      const liteText = checkProgressiveFile("lite.md", PROGRESSIVE_DOC_BUDGETS.liteMaxBytes);
      if (liteText) {
        if (!liteText.includes(".tone-app") || !liteText.includes("@tone-ui/json-render")) {
          fail(
            'Progressive doc "r/tone/lite.md": must document .tone-app CSS floor and @tone-ui/json-render option'
          );
        }
      }

      for (const slug of PROGRESSIVE_GUIDE_SLUGS) {
        const budget =
          slug === "workdir"
            ? PROGRESSIVE_DOC_BUDGETS.startMaxBytes
            : PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes;
        const guideText = checkProgressiveFile(`guides/${slug}.md`, budget);
        if (!guideText) continue;
        if (slug === "review-dispatch") {
          for (const requiredRef of [
            "/r/tone/guides/critic.md",
            "/r/tone/guides/ux-walkthrough.md",
            "/r/tone/guides/multi-agent.md",
            "tone.mjs handoff",
            "--validate-verdict",
            "maxRounds",
            "packetHash",
            "未独立评审",
          ]) {
            if (!guideText.includes(requiredRef)) {
              fail(
                `Progressive doc "r/tone/guides/review-dispatch.md": missing isolation contract "${requiredRef}"`
              );
            }
          }
        } else if (slug === "critic") {
          for (const token of [
            "REVIEWER-ONLY",
            "不可发布",
            "重做",
            "保留：",
            '"decision"',
            '"executorId"',
            '"blockers"',
            '"keep"',
            "--validate-verdict",
            "superellipse(1.06)",
          ]) {
            if (!guideText.includes(token)) {
              fail(`Progressive doc "r/tone/guides/critic.md": missing rubric token "${token}"`);
            }
          }
        } else if (slug === "ux-walkthrough") {
          for (const token of [
            "UX SUBAGENT ONLY",
            "静态 UX 走查",
            '"decision"',
            '"executorId"',
            '"frictionType"',
            '"blockers"',
            '"keep"',
            "--validate-verdict",
          ]) {
            if (!guideText.includes(token)) {
              fail(
                `Progressive doc "r/tone/guides/ux-walkthrough.md": missing walkthrough token "${token}"`
              );
            }
          }
        } else if (slug === "multi-agent") {
          for (const token of [
            "tone.mjs handoff --to worker",
            "tone.mjs handoff --validate-verdict",
            "executorId",
            "packetHash",
            "maxRounds",
            "未独立评审",
            "superellipse(1.06)",
          ]) {
            if (!guideText.includes(token)) {
              fail(
                `Progressive doc "r/tone/guides/multi-agent.md": missing coordination token "${token}"`
              );
            }
          }
        } else if (slug === "workdir") {
          if (!guideText.includes("!.gitignore") || !guideText.includes("handoff")) {
            fail(
              'Progressive doc "r/tone/guides/workdir.md": must document internal .tone/.gitignore and handoff artifacts'
            );
          }
        }
      }
      for (const slug of PROGRESSIVE_STACK_SLUGS) {
        checkProgressiveFile(`stacks/${slug}.md`, PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
      }
      checkProgressiveFile("index/intents.md", PROGRESSIVE_DOC_BUDGETS.l1IndexMaxBytes);
      for (const cat of PROGRESSIVE_INDEX_CATEGORIES) {
        checkProgressiveFile(`index/${cat}.md`, PROGRESSIVE_DOC_BUDGETS.l1IndexMaxBytes);
      }
      for (const slug of PROGRESSIVE_TOKEN_SLUGS) {
        const budget =
          slug === "core"
            ? PROGRESSIVE_DOC_BUDGETS.coreTokensMaxBytes - 1
            : PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes;
        checkProgressiveFile(`tokens/${slug}.md`, budget);
      }
      for (const slug of PROGRESSIVE_RULE_SLUGS) {
        checkProgressiveFile(`rules/${slug}.md`, PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
      }
      const recipesIndexText = checkProgressiveFile(
        "recipes/index.md",
        PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
      );
      const recipeCount: number = PROGRESSIVE_RECIPE_SLUGS.length;
      if (recipeCount !== 8) {
        fail(`Progressive recipes: expected 8 canonical recipes, found ${recipeCount}`);
      }
      for (const slug of PROGRESSIVE_RECIPE_SLUGS) {
        checkProgressiveFile(`recipes/${slug}.md`, PROGRESSIVE_DOC_BUDGETS.recipeMaxBytes);
        if (recipesIndexText && !recipesIndexText.includes(`/r/tone/recipes/${slug}.md`)) {
          fail(
            `Progressive doc "r/tone/recipes/index.md": missing link to /r/tone/recipes/${slug}.md`
          );
        }
      }

      const slugIndexPath = join(toneRegDir, "slug-index.json");
      if (existsSync(slugIndexPath)) {
        const slugIndexBytes = readFileSync(slugIndexPath).byteLength;
        if (slugIndexBytes > PROGRESSIVE_DOC_BUDGETS.slugIndexMaxBytes) {
          fail(
            `Registry "r/tone/slug-index.json": ${slugIndexBytes}B exceeds compact budget (${PROGRESSIVE_DOC_BUDGETS.slugIndexMaxBytes}B)`
          );
        }
      }

      const retrievalMapPath = join(toneRegDir, "retrieval-map.json");
      if (!existsSync(retrievalMapPath)) {
        fail(
          'Registry "r/tone/retrieval-map.json": missing artifact (run pnpm run build:registry)'
        );
      } else if (existsSync(toneManifestPath)) {
        try {
          const manifestObj = JSON.parse(readFileSync(toneManifestPath, "utf-8")) as {
            contentHash?: string;
            items?: Record<string, unknown>;
          };
          const retrievalMap = JSON.parse(
            readFileSync(retrievalMapPath, "utf-8")
          ) as ProgressiveRetrievalMap;
          const manifestItemSlugs = Object.keys(manifestObj.items ?? {});

          if (manifestObj.contentHash && retrievalMap.contentHash !== manifestObj.contentHash) {
            fail(
              `Registry "r/tone/retrieval-map.json": stale contentHash (${retrievalMap.contentHash} !== ${manifestObj.contentHash})`
            );
          }
          if (retrievalMap.levels?.L2?.apiCount !== manifestItemSlugs.length) {
            fail(
              `Registry "r/tone/retrieval-map.json": apiCount (${String(retrievalMap.levels?.L2?.apiCount)}) !== manifest.items (${manifestItemSlugs.length})`
            );
          }
          if (!retrievalMap.principlesUrl?.endsWith("/r/tone/principles.json")) {
            fail(
              'Registry "r/tone/retrieval-map.json": missing principlesUrl pointing to /r/tone/principles.json'
            );
          }
          if (!retrievalMap.planCommand?.includes("tone.mjs plan")) {
            fail(
              'Registry "r/tone/retrieval-map.json": missing planCommand pointing to tone.mjs plan'
            );
          }
          if (!retrievalMap.scaffoldCommand?.includes("tone.mjs scaffold")) {
            fail(
              'Registry "r/tone/retrieval-map.json": missing scaffoldCommand pointing to tone.mjs scaffold'
            );
          }
          if (
            !(retrievalMap.levels?.L1?.guides ?? []).some(
              (g) => g.path === "/r/tone/guides/multi-agent.md"
            )
          ) {
            fail(
              'Registry "r/tone/retrieval-map.json": levels.L1.guides missing /r/tone/guides/multi-agent.md'
            );
          }
          if ((retrievalMap.levels?.L2?.recipes ?? []).length !== PROGRESSIVE_RECIPE_SLUGS.length) {
            fail(
              `Registry "r/tone/retrieval-map.json": levels.L2.recipes count (${String(retrievalMap.levels?.L2?.recipes?.length)}) !== ${PROGRESSIVE_RECIPE_SLUGS.length}`
            );
          }
          if (retrievalMap.slices?.tokensIndex !== "/packs/tone/tokens/index.json") {
            fail(
              'Registry "r/tone/retrieval-map.json": slices.tokensIndex must be /packs/tone/tokens/index.json'
            );
          }
          if (retrievalMap.slices?.stylesIndex !== "/packs/tone/styles/index.json") {
            fail(
              'Registry "r/tone/retrieval-map.json": slices.stylesIndex must be /packs/tone/styles/index.json'
            );
          }
          if ((retrievalMap.slices?.tokenSlices ?? []).length !== PACK_TOKEN_SLICE_IDS.length) {
            fail(
              `Registry "r/tone/retrieval-map.json": slices.tokenSlices count (${String(retrievalMap.slices?.tokenSlices?.length)}) !== ${PACK_TOKEN_SLICE_IDS.length}`
            );
          }
          if ((retrievalMap.slices?.styleSlices ?? []).length !== PACK_STYLE_SLICE_IDS.length) {
            fail(
              `Registry "r/tone/retrieval-map.json": slices.styleSlices count (${String(retrievalMap.slices?.styleSlices?.length)}) !== ${PACK_STYLE_SLICE_IDS.length}`
            );
          }
          for (const itemSlug of manifestItemSlugs) {
            const apiText = checkProgressiveFile(
              `api/${itemSlug}.md`,
              PROGRESSIVE_DOC_BUDGETS.apiMaxBytes
            );
            if (!apiText) continue;
            if (apiText.includes("## Source Code")) {
              fail(
                `Progressive doc "r/tone/api/${itemSlug}.md": must strip full TSX "## Source Code" implementation`
              );
            }
            if (/^\| `[^`]+` \| `["'][^"']+["']\s*\\\|[^`]*…` \|/m.test(apiText)) {
              fail(
                `Progressive doc "r/tone/api/${itemSlug}.md": truncated string-literal union enum in Props table`
              );
            }
            if (!apiText.includes(`/r/tone/docs/${itemSlug}.md`)) {
              fail(
                `Progressive doc "r/tone/api/${itemSlug}.md": missing L3 pointer to /r/tone/docs/${itemSlug}.md`
              );
            }
            if (manifestObj.contentHash && !apiText.includes(manifestObj.contentHash)) {
              fail(
                `Progressive doc "r/tone/api/${itemSlug}.md": stale contentHash (expected ${manifestObj.contentHash})`
              );
            }
            const l3DocPath = join(toneDocsDir, `${itemSlug}.md`);
            if (existsSync(l3DocPath)) {
              const l3Bytes = readFileSync(l3DocPath).byteLength;
              const apiBytes = Buffer.byteLength(apiText, "utf-8");
              if (l3Bytes > 4096 && apiBytes >= l3Bytes) {
                fail(
                  `Progressive doc "r/tone/api/${itemSlug}.md": ${apiBytes}B is not smaller than L3 doc (${l3Bytes}B)`
                );
              }
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/retrieval-map.json": invalid JSON (${String(err)})`);
        }
      }

      // 3a. Validate modular token slices (/packs/tone/tokens/*) & modular CSS slices (/packs/tone/styles/*)
      const publicTonePackDir = join(ROOT, "apps/web/public/packs/tone");
      const tokenSlicesDir = join(publicTonePackDir, "tokens");
      const tokenSlicesIndexPath = join(tokenSlicesDir, "index.json");
      if (!existsSync(tokenSlicesIndexPath)) {
        fail(
          'Pack "packs/tone/tokens/index.json": missing token slice manifest (run pnpm run build:registry)'
        );
      } else {
        const indexBuf = readFileSync(tokenSlicesIndexPath);
        if (indexBuf.byteLength > 2560) {
          fail(
            `Pack "packs/tone/tokens/index.json": ${indexBuf.byteLength}B exceeds 2.5 KB budget (2560B)`
          );
        }
        try {
          const parsed = JSON.parse(indexBuf.toString("utf-8")) as {
            slices?: Array<{
              id?: string;
              cssUrl?: string;
              jsonUrl?: string;
              cssBytes?: number;
              jsonBytes?: number;
              tokenCount?: number;
            }>;
          };
          const sliceById = new Map((parsed.slices ?? []).map((entry) => [entry.id, entry]));
          for (const sliceId of PACK_TOKEN_SLICE_IDS) {
            const entry = sliceById.get(sliceId);
            if (!entry) {
              fail(`Pack "packs/tone/tokens/index.json": missing token slice "${sliceId}"`);
            }
            const cssPath = join(tokenSlicesDir, `${sliceId}.css`);
            const jsonPath = join(tokenSlicesDir, `${sliceId}.json`);
            if (!existsSync(cssPath)) {
              fail(`Pack "packs/tone/tokens/${sliceId}.css": missing CSS token slice`);
            } else {
              const cssBuf = readFileSync(cssPath);
              if (cssBuf.byteLength === 0) {
                fail(`Pack "packs/tone/tokens/${sliceId}.css": empty CSS token slice`);
              } else if (cssBuf.byteLength > PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes) {
                fail(
                  `Pack "packs/tone/tokens/${sliceId}.css": ${cssBuf.byteLength}B exceeds ${PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes}B budget`
                );
              }
              if (entry && entry.cssUrl !== `/packs/tone/tokens/${sliceId}.css`) {
                fail(
                  `Pack "packs/tone/tokens/index.json": slice "${sliceId}" cssUrl mismatch (${String(entry.cssUrl)})`
                );
              }
              if (entry && entry.cssBytes !== cssBuf.byteLength) {
                fail(
                  `Pack "packs/tone/tokens/index.json": slice "${sliceId}" cssBytes mismatch (${String(entry.cssBytes)} !== ${cssBuf.byteLength})`
                );
              }
            }
            if (!existsSync(jsonPath)) {
              fail(`Pack "packs/tone/tokens/${sliceId}.json": missing JSON token slice`);
            } else {
              const jsonBuf = readFileSync(jsonPath);
              if (jsonBuf.byteLength > PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes) {
                fail(
                  `Pack "packs/tone/tokens/${sliceId}.json": ${jsonBuf.byteLength}B exceeds ${PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes}B budget`
                );
              }
              try {
                JSON.parse(jsonBuf.toString("utf-8"));
              } catch (err) {
                fail(`Pack "packs/tone/tokens/${sliceId}.json": invalid JSON (${String(err)})`);
              }
              if (entry && entry.jsonUrl !== `/packs/tone/tokens/${sliceId}.json`) {
                fail(
                  `Pack "packs/tone/tokens/index.json": slice "${sliceId}" jsonUrl mismatch (${String(entry.jsonUrl)})`
                );
              }
              if (entry && entry.jsonBytes !== jsonBuf.byteLength) {
                fail(
                  `Pack "packs/tone/tokens/index.json": slice "${sliceId}" jsonBytes mismatch (${String(entry.jsonBytes)} !== ${jsonBuf.byteLength})`
                );
              }
            }
          }
        } catch (err) {
          fail(`Pack "packs/tone/tokens/index.json": invalid JSON (${String(err)})`);
        }
      }

      const styleSlicesDir = join(publicTonePackDir, "styles");
      const styleSlicesIndexPath = join(styleSlicesDir, "index.json");
      if (!existsSync(styleSlicesIndexPath)) {
        fail(
          'Pack "packs/tone/styles/index.json": missing modular CSS slice manifest (run pnpm run build:registry)'
        );
      } else {
        try {
          const parsed = JSON.parse(readFileSync(styleSlicesIndexPath, "utf-8")) as {
            slices?: Array<{ id?: string; file?: string; url?: string; bytes?: number }>;
            styles?: Array<{ id?: string; file?: string; url?: string; bytes?: number }>;
          };
          const list = parsed.slices ?? parsed.styles ?? [];
          const styleById = new Map(list.map((entry) => [entry.id, entry]));
          for (const styleId of PACK_STYLE_SLICE_IDS) {
            const entry = styleById.get(styleId);
            if (!entry) {
              fail(`Pack "packs/tone/styles/index.json": missing style slice "${styleId}"`);
            }
            const cssFile = entry?.file ?? `${styleId}.css`;
            const cssPath = join(styleSlicesDir, cssFile);
            if (!existsSync(cssPath)) {
              fail(`Pack "packs/tone/styles/${cssFile}": missing modular CSS slice`);
            } else {
              const cssBuf = readFileSync(cssPath);
              if (cssBuf.byteLength === 0) {
                fail(`Pack "packs/tone/styles/${cssFile}": empty modular CSS slice`);
              }
              if (entry && entry.url !== `/packs/tone/styles/${styleId}.css`) {
                fail(
                  `Pack "packs/tone/styles/index.json": slice "${styleId}" url mismatch (${String(entry.url)})`
                );
              }
              if (entry && entry.bytes !== cssBuf.byteLength) {
                fail(
                  `Pack "packs/tone/styles/index.json": slice "${styleId}" bytes mismatch (${String(entry.bytes)} !== ${cssBuf.byteLength})`
                );
              }
            }
          }
        } catch (err) {
          fail(`Pack "packs/tone/styles/index.json": invalid JSON (${String(err)})`);
        }
      }

      // 3b. Validate @tone-ui/sdk zero-build ESM bundle & registry items + dual Generative UI catalogs
      // (Byte-for-byte parity between packages/sdk/dist/tone-sdk.js and apps/web/public/packs/tone/tone-sdk.js
      // is already enforced by mirrorPairs above.)
      const publicSdkBundlePath = join(ROOT, "apps/web/public/packs/tone/tone-sdk.js");
      if (existsSync(publicSdkBundlePath)) {
        const publicSdkJs = readFileSync(publicSdkBundlePath, "utf-8");
        if (/from\s*["'](?:react|react-dom|vue)["']/.test(publicSdkJs)) {
          fail(
            'SDK browser bundle "packs/tone/tone-sdk.js": must not import React or Vue framework peers'
          );
        }
      }

      const sdkRegPath = join(ROOT, "apps/web/public/r/tone/sdk.json");
      if (existsSync(sdkRegPath)) {
        try {
          const parsed = JSON.parse(readFileSync(sdkRegPath, "utf-8")) as {
            name?: string;
            type?: string;
            files?: Array<{ path?: string; content?: string }>;
          };
          if (parsed.name !== "sdk" || parsed.type !== "registry:lib") {
            fail('Registry "r/tone/sdk.json": expected name="sdk" and type="registry:lib"');
          }
          if (!Array.isArray(parsed.files) || parsed.files.length < 15) {
            fail('Registry "r/tone/sdk.json": expected >= 15 bundled SDK source files');
          } else {
            const sdkIndexEntry = parsed.files.find((f) => f.path === "lib/tone-sdk/index.ts");
            if (!sdkIndexEntry || typeof sdkIndexEntry.content !== "string") {
              fail('Registry "r/tone/sdk.json": missing "lib/tone-sdk/index.ts" entry file');
            } else {
              const exportSpecs = new Set(
                collectModuleSpecifiersAst(sdkIndexEntry.content, "lib/tone-sdk/index.ts")
                  .filter((ref) => ref.kind === "export")
                  .map((ref) => ref.specifier)
              );
              for (const requiredAdapter of [
                "./adapters/react",
                "./adapters/vanilla",
                "./adapters/solid",
              ]) {
                if (!exportSpecs.has(requiredAdapter)) {
                  fail(
                    `Registry "r/tone/sdk.json": lib/tone-sdk/index.ts must re-export "${requiredAdapter}"`
                  );
                }
              }
              if (exportSpecs.has("./adapters/vue") || exportSpecs.has("./adapters/vue.ts")) {
                fail(
                  'Registry "r/tone/sdk.json": lib/tone-sdk/index.ts must not re-export Vue adapter "./adapters/vue"'
                );
              }
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/sdk.json": invalid JSON (${String(err)})`);
        }
      }

      const jsonRenderRegPath = join(ROOT, "apps/web/public/r/tone/json-render.json");
      if (existsSync(jsonRenderRegPath)) {
        try {
          const parsed = JSON.parse(readFileSync(jsonRenderRegPath, "utf-8")) as {
            name?: string;
            type?: string;
            dependencies?: string[];
            files?: Array<{ path?: string; content?: string }>;
          };
          if (parsed.name !== "json-render" || parsed.type !== "registry:lib") {
            fail(
              'Registry "r/tone/json-render.json": expected name="json-render" and type="registry:lib"'
            );
          }
          const hasZod =
            Array.isArray(parsed.dependencies) &&
            parsed.dependencies.some((d) => d === "zod" || d.startsWith("zod@"));
          const hasLucide =
            Array.isArray(parsed.dependencies) && parsed.dependencies.includes("lucide-react");
          if (!hasZod || !hasLucide) {
            fail(
              'Registry "r/tone/json-render.json": must declare both "zod@^4" (or "zod") and "lucide-react" dependencies'
            );
          }
          if (!Array.isArray(parsed.files) || parsed.files.length < 5) {
            fail('Registry "r/tone/json-render.json": expected >= 5 bundled source files');
          }
          for (const f of parsed.files ?? []) {
            if (
              typeof f.path === "string" &&
              (f.path.includes("__tests__") || /\.(?:test|spec)\.[a-z]+$/i.test(f.path))
            ) {
              fail(
                `Registry "r/tone/json-render.json" (${f.path}): must not bundle test files into installable registry item`
              );
            }
            if (
              typeof f.content === "string" &&
              /\.\.\/\.\.\/\.\.\/(?:registry|tokens)\//.test(f.content)
            ) {
              fail(
                `Registry "r/tone/json-render.json" (${f.path ?? ""}): contains unrewritten relative registry/token import`
              );
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/json-render.json": invalid JSON (${String(err)})`);
        }
      }

      const modularJsonRenderSpecs: ReadonlyArray<{
        readonly name: string;
        readonly minFiles: number;
        readonly requireZod?: boolean;
        readonly requireLucide?: boolean;
        readonly requireEmptyDeps?: boolean;
        readonly forbidReact?: boolean;
        readonly forbidLucide?: boolean;
        readonly forbidRegistryDeps?: boolean;
        readonly requiredFilePaths: readonly string[];
        readonly forbiddenPathPrefixes?: readonly string[];
        readonly requiredRegistryDepSuffixes?: readonly string[];
      }> = [
        {
          name: "json-render-core",
          minFiles: 10,
          requireZod: true,
          requireLucide: true,
          requiredFilePaths: [
            "lib/tone-json-render/core/index.ts",
            "lib/tone-json-render/catalog.ts",
            "lib/tone-json-render/catalog-extended.ts",
            "lib/tone-json-render/spec.ts",
            "lib/tone-json-render/registry.tsx",
            "lib/tone-json-render/renderer.tsx",
            "lib/tone-json-render/chat.tsx",
            "lib/tone-json-render/stream.ts",
            "lib/tone-json-render/webmcp.ts",
          ],
          forbiddenPathPrefixes: [
            "lib/tone-json-render/channels/",
            "lib/tone-json-render/devtools/",
            "lib/tone-json-render/a2ui/",
            "lib/tone-json-render/ag-ui/",
            "lib/tone-json-render/openui/",
          ],
        },
        {
          name: "json-render-openui",
          minFiles: 10,
          requireZod: true,
          forbidReact: true,
          forbidLucide: true,
          forbidRegistryDeps: true,
          requiredFilePaths: [
            "lib/tone-json-render/core/index.ts",
            "lib/tone-json-render/catalog.ts",
            "lib/tone-json-render/catalog-extended.ts",
            "lib/tone-json-render/spec.ts",
            "lib/tone-json-render/openui/index.ts",
            "lib/tone-json-render/ag-ui/index.ts",
          ],
        },
        {
          name: "json-render-protocols",
          minFiles: 10,
          requireZod: true,
          forbidReact: true,
          forbidLucide: true,
          forbidRegistryDeps: true,
          requiredFilePaths: [
            "lib/tone-json-render/core/index.ts",
            "lib/tone-json-render/spec.ts",
            "lib/tone-json-render/a2ui/index.ts",
            "lib/tone-json-render/ag-ui/index.ts",
          ],
        },
        {
          name: "json-render-channels",
          minFiles: 15,
          requireEmptyDeps: true,
          forbidReact: true,
          forbidLucide: true,
          forbidRegistryDeps: true,
          requiredFilePaths: [
            "lib/tone-json-render/core/index.ts",
            "lib/tone-json-render/spec.ts",
            "lib/tone-json-render/channels/index.ts",
            "lib/tone-json-render/channels/email-palettes.ts",
          ],
        },
        {
          name: "json-render-devtools",
          minFiles: 3,
          requiredFilePaths: [
            "lib/tone-json-render/devtools/index.ts",
            "lib/tone-json-render/devtools/ToneGenUIDevtools.tsx",
          ],
          requiredRegistryDepSuffixes: ["/r/tone/json-render-core.json"],
        },
      ];
      const reactOrLucideImportRe = /from\s+["'](?:react|react-dom|lucide-react)(?:\/[^"']*)?["']/;
      for (const spec of modularJsonRenderSpecs) {
        const modPath = join(ROOT, `apps/web/public/r/tone/${spec.name}.json`);
        if (!existsSync(modPath)) continue;
        try {
          const parsed = JSON.parse(readFileSync(modPath, "utf-8")) as {
            name?: string;
            type?: string;
            dependencies?: string[];
            registryDependencies?: string[];
            files?: Array<{ path?: string; content?: string }>;
          };
          if (parsed.name !== spec.name || parsed.type !== "registry:lib") {
            fail(
              `Registry "r/tone/${spec.name}.json": expected name="${spec.name}" and type="registry:lib"`
            );
          }
          const deps = Array.isArray(parsed.dependencies) ? parsed.dependencies : [];
          const hasZod = deps.some((d) => d === "zod" || d.startsWith("zod@"));
          const hasLucide = deps.includes("lucide-react");
          if (spec.requireZod && !hasZod) {
            fail(
              `Registry "r/tone/${spec.name}.json": must declare "zod@^4" (or "zod") dependency`
            );
          }
          if (spec.requireLucide && !hasLucide) {
            fail(`Registry "r/tone/${spec.name}.json": must declare "lucide-react" dependency`);
          }
          if (spec.forbidLucide && hasLucide) {
            fail(
              `Registry "r/tone/${spec.name}.json": must remain headless without "lucide-react" dependency`
            );
          }
          if (spec.requireEmptyDeps && deps.length > 0) {
            fail(
              `Registry "r/tone/${spec.name}.json": expected zero npm dependencies (got ${deps.join(", ")})`
            );
          }
          const regDeps = Array.isArray(parsed.registryDependencies)
            ? parsed.registryDependencies
            : [];
          if (spec.forbidRegistryDeps && regDeps.length > 0) {
            fail(
              `Registry "r/tone/${spec.name}.json": must have zero UI registryDependencies (got ${regDeps.length})`
            );
          }
          for (const suffix of spec.requiredRegistryDepSuffixes ?? []) {
            if (!regDeps.some((d) => d.endsWith(suffix))) {
              fail(
                `Registry "r/tone/${spec.name}.json": registryDependencies must include "*${suffix}"`
              );
            }
          }
          const files = Array.isArray(parsed.files) ? parsed.files : [];
          if (files.length < spec.minFiles) {
            fail(
              `Registry "r/tone/${spec.name}.json": expected >= ${spec.minFiles} bundled source files (got ${files.length})`
            );
          }
          const bundledPaths = new Set(
            files.map((f) => f.path).filter((p): p is string => typeof p === "string")
          );
          for (const reqPath of spec.requiredFilePaths) {
            if (!bundledPaths.has(reqPath)) {
              fail(`Registry "r/tone/${spec.name}.json": missing required file "${reqPath}"`);
            }
          }
          for (const f of files) {
            const p = f.path ?? "";
            if (p.includes("__tests__") || /\.(?:test|spec)\.[a-z]+$/i.test(p)) {
              fail(
                `Registry "r/tone/${spec.name}.json" (${p}): must not bundle test files into installable registry item`
              );
            }
            for (const forbiddenPrefix of spec.forbiddenPathPrefixes ?? []) {
              if (p.startsWith(forbiddenPrefix)) {
                fail(
                  `Registry "r/tone/${spec.name}.json" (${p}): must not bundle "${forbiddenPrefix}" in slim package`
                );
              }
            }
            if (
              typeof f.content === "string" &&
              /\.\.\/\.\.\/\.\.\/(?:registry|tokens)\//.test(f.content)
            ) {
              fail(
                `Registry "r/tone/${spec.name}.json" (${p}): contains unrewritten relative registry/token import`
              );
            }
            if (spec.forbidReact) {
              if (p.endsWith(".tsx")) {
                fail(
                  `Registry "r/tone/${spec.name}.json" (${p}): zero-React bundle must not ship .tsx files`
                );
              }
              if (typeof f.content === "string" && reactOrLucideImportRe.test(f.content)) {
                fail(
                  `Registry "r/tone/${spec.name}.json" (${p}): zero-React bundle must not import react/react-dom/lucide-react`
                );
              }
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/${spec.name}.json": invalid JSON (${String(err)})`);
        }
      }
      const jsonRenderCoreRegPath = join(ROOT, "apps/web/public/r/tone/json-render-core.json");
      if (existsSync(jsonRenderRegPath) && existsSync(jsonRenderCoreRegPath)) {
        const fullBytes = readFileSync(jsonRenderRegPath).byteLength;
        const coreBytes = readFileSync(jsonRenderCoreRegPath).byteLength;
        if (coreBytes >= fullBytes) {
          fail(
            `Registry "r/tone/json-render-core.json": slim core bundle (${coreBytes}B) must be smaller than full json-render.json (${fullBytes}B)`
          );
        }
      }

      const catalogJsonPath = join(ROOT, "apps/web/public/r/tone/catalog.json");
      if (existsSync(catalogJsonPath)) {
        try {
          const parsed = JSON.parse(readFileSync(catalogJsonPath, "utf-8")) as {
            version?: string;
            format?: string;
            componentCount?: number;
            schema?: { components?: Record<string, unknown> };
            prompt?: string;
          };
          if (parsed.format !== "tone-json-render-catalog/v1") {
            fail(
              `Registry "r/tone/catalog.json": expected format="tone-json-render-catalog/v1" (got "${String(parsed.format)}")`
            );
          }
          if (typeof parsed.componentCount !== "number" || parsed.componentCount < 50) {
            fail(
              `Registry "r/tone/catalog.json": expected componentCount >= 50 (got ${String(parsed.componentCount)})`
            );
          }
          if (
            !parsed.schema?.components ||
            Object.keys(parsed.schema.components).length !== parsed.componentCount
          ) {
            fail(
              'Registry "r/tone/catalog.json": schema.components count must match componentCount'
            );
          }
          if (typeof parsed.prompt !== "string" || parsed.prompt.trim().length < 200) {
            fail('Registry "r/tone/catalog.json": missing or empty compiled prompt');
          }
        } catch (err) {
          fail(`Registry "r/tone/catalog.json": invalid JSON (${String(err)})`);
        }
      }

      const a2uiCatalogPath = join(ROOT, "apps/web/public/r/tone/a2ui-catalog.json");
      if (existsSync(a2uiCatalogPath)) {
        try {
          const parsed = JSON.parse(readFileSync(a2uiCatalogPath, "utf-8")) as {
            catalogId?: string;
            components?: Record<string, unknown>;
          };
          if (
            !parsed.catalogId ||
            !parsed.components ||
            Object.keys(parsed.components).length < 50
          ) {
            fail(
              'Registry "r/tone/a2ui-catalog.json": expected valid A2UI catalog with catalogId and >= 50 components'
            );
          }
        } catch (err) {
          fail(`Registry "r/tone/a2ui-catalog.json": invalid JSON (${String(err)})`);
        }
      }

      const openuiLibraryPath = join(ROOT, "apps/web/public/r/tone/openui-library.json");
      if (existsSync(openuiLibraryPath)) {
        try {
          const parsed = JSON.parse(readFileSync(openuiLibraryPath, "utf-8")) as {
            id?: string;
            root?: string;
            generatedBy?: string;
            componentCount?: number;
            componentGroups?: Array<{ name?: string; components?: string[] }>;
            rules?: string[];
            components?: Record<string, unknown>;
          };
          if (parsed.id !== "tone-ui" || parsed.generatedBy !== "@tone-ui/json-render/openui") {
            fail(
              'Registry "r/tone/openui-library.json": expected id="tone-ui" and generatedBy="@tone-ui/json-render/openui"'
            );
          }
          if (typeof parsed.componentCount !== "number" || parsed.componentCount < 50) {
            fail(
              `Registry "r/tone/openui-library.json": expected componentCount >= 50 (got ${String(parsed.componentCount)})`
            );
          }
          if (
            !parsed.components ||
            Object.keys(parsed.components).length !== parsed.componentCount
          ) {
            fail(
              'Registry "r/tone/openui-library.json": components map count must match componentCount'
            );
          }
          if (!Array.isArray(parsed.componentGroups) || parsed.componentGroups.length < 6) {
            fail('Registry "r/tone/openui-library.json": expected >= 6 componentGroups');
          }
          if (!Array.isArray(parsed.rules) || parsed.rules.length < 3) {
            fail('Registry "r/tone/openui-library.json": expected >= 3 OpenUI aesthetic rules');
          }
        } catch (err) {
          fail(`Registry "r/tone/openui-library.json": invalid JSON (${String(err)})`);
        }
      }

      // 3c. Recipe `@/` Import Integrity Gate: every `@/...` import in recipes/*.md After blocks must resolve to a real shipped file in /r/tone/*.json
      const shippedImportPaths = new Set<string>();
      for (const fileName of readdirSync(toneRegDir)) {
        if (
          !fileName.endsWith(".json") ||
          fileName === "registry.json" ||
          fileName === "manifest.json" ||
          fileName === "slug-index.json" ||
          fileName === "contracts.json" ||
          fileName === "audit-rules.json" ||
          fileName === "principles.json" ||
          fileName === "retrieval-map.json" ||
          fileName === "catalog.json" ||
          fileName === "a2ui-catalog.json" ||
          fileName === "openui-library.json"
        ) {
          continue;
        }
        try {
          const itemDoc = JSON.parse(readFileSync(join(toneRegDir, fileName), "utf-8")) as {
            files?: Array<{ path?: string; target?: string }>;
          };
          for (const f of itemDoc.files ?? []) {
            if (typeof f.path === "string" && /\.(?:tsx?|mts|cts)$/.test(f.path)) {
              shippedImportPaths.add(f.path.replace(/\.(?:tsx?|mts|cts)$/, ""));
            }
            if (typeof f.target === "string" && /\.(?:tsx?|mts|cts)$/.test(f.target)) {
              shippedImportPaths.add(
                f.target.replace(/^src\//, "").replace(/\.(?:tsx?|mts|cts)$/, "")
              );
            }
          }
        } catch {
          // Individual item JSON errors are reported elsewhere
        }
      }
      for (const recipeSlug of PROGRESSIVE_RECIPE_SLUGS) {
        const recipePath = join(toneRegDir, "recipes", `${recipeSlug}.md`);
        if (!existsSync(recipePath)) continue;
        const recipeText = readFileSync(recipePath, "utf-8");
        const afterBlock = recipeText.split("## ✅ After")[1] ?? "";
        for (const m of afterBlock.matchAll(/from\s+["']@\/([^"']+)["']/g)) {
          const target = m[1]!;
          if (target.startsWith("components/ui/tone-")) {
            fail(
              `Progressive recipe "r/tone/recipes/${recipeSlug}.md": invalid "@/${target}" prefix (official UI files install under @/components/ui/<slug>)`
            );
          } else if (!shippedImportPaths.has(target)) {
            fail(
              `Progressive recipe "r/tone/recipes/${recipeSlug}.md": unresolved import "@/${target}" (no matching file in /r/tone/*.json)`
            );
          }
        }
      }

      // 3d. Registry Index Consistency Gate: every registry.json entry must match its standalone <slug>.json (type, description, files)
      const toneRegistryIndexPath = join(toneRegDir, "registry.json");
      if (existsSync(toneRegistryIndexPath)) {
        try {
          const indexDoc = JSON.parse(readFileSync(toneRegistryIndexPath, "utf-8")) as {
            items?: Array<{
              name?: string;
              type?: string;
              description?: string;
              files?: Array<{ path?: string; type?: string; target?: string }>;
            }>;
          };
          const listedIndexNames = new Set(
            (indexDoc.items ?? [])
              .map((entry) => entry.name)
              .filter((name): name is string => typeof name === "string")
          );
          for (const requiredLibName of [
            "sdk",
            "og-image",
            "json-render",
            "json-render-core",
            "json-render-openui",
            "json-render-protocols",
            "json-render-channels",
            "json-render-devtools",
          ]) {
            if (!listedIndexNames.has(requiredLibName)) {
              fail(
                `Registry "r/tone/registry.json": missing registered registry:lib item "${requiredLibName}"`
              );
            }
          }
          for (const entry of indexDoc.items ?? []) {
            if (!entry.name) continue;
            const itemPath = join(toneRegDir, `${entry.name}.json`);
            if (!existsSync(itemPath)) {
              fail(
                `Registry "r/tone/registry.json": listed item "${entry.name}" is missing "${entry.name}.json"`
              );
              continue;
            }
            const itemDoc = JSON.parse(readFileSync(itemPath, "utf-8")) as {
              type?: string;
              description?: string;
              files?: Array<{ path?: string; type?: string; target?: string }>;
            };
            if (entry.type !== itemDoc.type) {
              fail(
                `Registry drift "${entry.name}": registry.json type ("${entry.type}") !== ${entry.name}.json ("${itemDoc.type}")`
              );
            }
            if (entry.description !== itemDoc.description) {
              fail(
                `Registry drift "${entry.name}": registry.json description differs from ${entry.name}.json`
              );
            }
            if (
              normalizeRegistryFileEntries(entry.files) !==
              normalizeRegistryFileEntries(itemDoc.files)
            ) {
              fail(
                `Registry drift "${entry.name}": registry.json files metadata differs from ${entry.name}.json`
              );
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/registry.json": consistency check failed (${String(err)})`);
        }
      }

      // 4. Verify @tone-ui/css component recipes pass RFC 2119 compliance redlines (with declaredVars -> TONE-017 active)
      const componentsCssPath = join(ROOT, "packages/css/dist/components.css");
      if (existsSync(componentsCssPath)) {
        const compCss = readFileSync(componentsCssPath, "utf-8");
        const cssAudit = auditBrandComplianceRules({
          slug: "tone",
          css: compCss,
          declaredVars: officialToneDeclaredVars.size > 0 ? officialToneDeclaredVars : undefined,
        });
        if (!cssAudit.passed) {
          fail(
            `Pure CSS recipes "packages/css/dist/components.css" failed RFC 2119 compliance: ${cssAudit.violations.map((v) => `${v.ruleId}: ${v.message}`).join("; ")}`
          );
        }
      }
    }

    // =========================================================================
    // Source-Level Zero-Drift Invariants (ALWAYS RUN — independent of public/r/tone)
    // =========================================================================

    // S1. Single-source default Accent verification across tokens, theme-engine, and contracts
    const defaultPreset = TONE_ACCENT_PRESETS.find((p) => p.id === TONE_DEFAULT_ACCENT.id);
    if (
      !defaultPreset ||
      defaultPreset.calibrated.light.accent.toLowerCase() !== TONE_DEFAULT_ACCENT.light ||
      defaultPreset.calibrated.dark.accent.toLowerCase() !== TONE_DEFAULT_ACCENT.dark
    ) {
      fail(
        `Single-source Accent drift: theme-engine ${TONE_DEFAULT_ACCENT.id} preset does not match TONE_DEFAULT_ACCENT (${TONE_DEFAULT_ACCENT.light} / ${TONE_DEFAULT_ACCENT.dark})`
      );
    }

    // S2. Zero React/Vue/Svelte framework leakage in pure core packages (AST-verified: static + dynamic import + require)
    const pureCoreSpecs: ReadonlyArray<{ dir: string; skipRelPaths?: ReadonlySet<string> }> = [
      { dir: join(ROOT, "packages/core/src") },
      { dir: join(ROOT, "packages/tokens/src") },
      { dir: join(ROOT, "packages/vanilla/src") },
      {
        dir: join(ROOT, "packages/sdk/src"),
        skipRelPaths: new Set(["adapters/react.tsx", "adapters/vue.ts", "adapters/solid.ts"]),
      },
      { dir: join(ROOT, "packages/json-render/src/core") },
    ];
    const forbiddenFrameworkSpecRe =
      /^(?:react|react-dom|vue|svelte|solid-js|@base-ui\/react|motion\/react|lucide-react)(?:\/|$)/;
    const walkPureFiles = (
      dir: string,
      skipRelPaths: ReadonlySet<string> = new Set(),
      prefix = ""
    ): string[] => {
      if (!existsSync(dir)) return [];
      const out: string[] = [];
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === "__tests__" || entry.name === "generated") continue;
        const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (skipRelPaths.has(rel)) continue;
        const full = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...walkPureFiles(full, skipRelPaths, rel));
        else if (/\.(?:tsx?|mts|cts|js|mjs)$/.test(entry.name)) out.push(full);
      }
      return out;
    };
    for (const spec of pureCoreSpecs) {
      for (const filePath of walkPureFiles(spec.dir, spec.skipRelPaths)) {
        const src = readFileSync(filePath, "utf-8");
        const refs = collectModuleSpecifiersAst(src, filePath);
        const leaked = refs.find((r) => forbiddenFrameworkSpecRe.test(r.specifier));
        if (leaked) {
          fail(
            `Framework leakage in pure core file "${filePath.slice(ROOT.length + 1)}:${leaked.line}": must not ${leaked.kind} "${leaked.specifier}"`
          );
        }
      }
    }

    // S3. Verify `@tonenote/cli` host targets stay in 1:1 parity with `packages/core/src/hosts.ts`
    const pkgCliHostsPath = join(ROOT, "packages/cli/src/hosts.mjs");
    const pkgCliEntryPath = join(ROOT, "packages/cli/src/cli.mjs");
    if (existsSync(pkgCliHostsPath)) {
      const cliHostsSrc = readFileSync(pkgCliHostsPath, "utf-8");
      const cliTargets = extractExportedStringArrayAst(
        cliHostsSrc,
        "INIT_HOST_TARGETS",
        "hosts.mjs"
      );
      const cliGlobalRoots = extractExportedStringArrayAst(
        cliHostsSrc,
        "GLOBAL_SKILL_HOST_ROOTS",
        "hosts.mjs"
      );
      if (
        !cliTargets ||
        JSON.stringify(cliTargets) !== JSON.stringify([...TONE_INIT_HOST_TARGETS])
      ) {
        fail(
          `Host parity drift: packages/cli/src/hosts.mjs INIT_HOST_TARGETS differs from packages/core/src/hosts.ts`
        );
      }
      if (
        !cliGlobalRoots ||
        JSON.stringify(cliGlobalRoots) !== JSON.stringify([...TONE_GLOBAL_SKILL_HOST_ROOTS])
      ) {
        fail(
          `Host parity drift: packages/cli/src/hosts.mjs GLOBAL_SKILL_HOST_ROOTS differs from packages/core/src/hosts.ts`
        );
      }
      if (existsSync(pkgCliEntryPath)) {
        const cliEntrySrc = readFileSync(pkgCliEntryPath, "utf-8");
        if (
          !cliEntrySrc.includes("INIT_HOST_TARGETS") ||
          !cliEntrySrc.includes("GLOBAL_SKILL_HOST_ROOTS")
        ) {
          fail(
            `Host parity drift: packages/cli/src/cli.mjs must re-export INIT_HOST_TARGETS and GLOBAL_SKILL_HOST_ROOTS from ./hosts.mjs`
          );
        }
      }
    } else {
      fail("Missing packages/cli/src/hosts.mjs for 1:1 host parity check");
    }

    // S4. Top-Level Documentation Retired-Term Blacklist & 10-Locale README Sync Gate
    const localizedReadmes = [
      "README.md",
      "README.zh-CN.md",
      "README.zh-TW.md",
      "README.ja.md",
      "README.ko.md",
      "README.de.md",
      "README.fr.md",
      "README.es.md",
      "README.pt.md",
      "README.ar.md",
    ] as const;
    const localizedReadmeSet = new Set<string>(localizedReadmes);
    const topLevelDocs = [...localizedReadmes, "CONTRIBUTING.md", "CONTRIBUTING.zh-CN.md"] as const;
    const retiredDocTerms: ReadonlyArray<{ label: string; pattern: RegExp }> = [
      { label: "apps/web/worker/", pattern: /apps\/web\/worker\// },
      { label: "Remote MCP", pattern: /\bRemote MCP\b/i },
      { label: "POST /api/audit", pattern: /POST\s+(?:https?:\/\/[^\s]+\/)?api\/audit\b/i },
      { label: "/api/audit/rules", pattern: /\/api\/audit\/rules\b/ },
      { label: "Geist Variable", pattern: /\bGeist Variable\b/ },
      { label: "17-rule", pattern: /\b17-rule\b/i },
      { label: "reka-ui", pattern: /\breka-ui\b/ },
      { label: "motion-v", pattern: /\bmotion-v\b/ },
      { label: "theme.json?accent=", pattern: /theme\.json\?accent=/ },
    ];
    for (const docRel of topLevelDocs) {
      const docAbs = join(ROOT, docRel);
      if (!existsSync(docAbs)) {
        if (localizedReadmeSet.has(docRel)) {
          fail(`Missing localized README "${docRel}"`);
        }
        continue;
      }
      const docText = readFileSync(docAbs, "utf-8");
      for (const term of retiredDocTerms) {
        if (term.pattern.test(docText)) {
          fail(
            `Top-level doc "${docRel}": contains retired term "${term.label}" (keep top-level docs synced with ${TONE_UI_DISPLAY_VERSION} pure-static architecture)`
          );
        }
      }
      if (localizedReadmeSet.has(docRel)) {
        if (!docText.includes(TONE_UI_DISPLAY_VERSION)) {
          fail(
            `Top-level doc "${docRel}": must reference current display version "${TONE_UI_DISPLAY_VERSION}"`
          );
        }
        for (const peer of localizedReadmes) {
          if (peer !== docRel && !docText.includes(`./${peer}`)) {
            fail(`Localized README "${docRel}": missing language link "./${peer}"`);
          }
        }
        for (const assetMatch of docText.matchAll(/\.\/docs\/assets\/[A-Za-z0-9._-]+/g)) {
          const assetRel = assetMatch[0].slice(2);
          if (!existsSync(join(ROOT, assetRel))) {
            fail(`Localized README "${docRel}": broken asset reference "./${assetRel}"`);
          }
        }
      }
    }

    // S5. Single-source token schema invariants & zero-drift sync check
    try {
      validateToneTokenSchema();
    } catch (err) {
      fail(`Token schema validation failed: ${String(err)}`);
    }
    const stylesDir = join(ROOT, "registry/systems/brands/tone/styles");
    const tokenSyncTargets: ReadonlyArray<readonly [string, string]> = [
      ["registry/systems/brands/tone/styles/01-tokens.generated.css", renderGeneratedTokensCss()],
      ["packages/core/src/generated/theme-presets.generated.ts", renderThemePresetsGeneratedTs()],
      [
        "packages/core/src/generated/native-fallbacks.generated.ts",
        renderNativeFallbacksGeneratedTs(),
      ],
      ["registry/systems/brands/tone/tokens.css", assembleLayeredTokensCss(stylesDir)],
    ];
    for (const [relPath, expectedContent] of tokenSyncTargets) {
      const absPath = join(ROOT, relPath);
      if (!existsSync(absPath)) {
        fail(`Missing single-source generated artifact "${relPath}" (run pnpm run build:registry)`);
      } else if (readFileSync(absPath, "utf-8") !== expectedContent) {
        fail(
          `Zero-drift violation: "${relPath}" is out of sync with packages/tokens/src/schema/* or styles/* (run pnpm run build:registry)`
        );
      }
    }

    // S5b. Motion physics zero-drift gate: registry motion-tokens.ts must match schema/motion.ts 1:1
    const motionEasingPairs = [
      ["TONE_EASE_OUT", toneMotionTokens.TONE_EASE_OUT, TONE_MOTION_SCHEMA.easings.out],
      ["TONE_EASE_EXIT", toneMotionTokens.TONE_EASE_EXIT, TONE_MOTION_SCHEMA.easings.exit],
      [
        "TONE_EASE_EXIT_SPATIAL",
        toneMotionTokens.TONE_EASE_EXIT_SPATIAL,
        TONE_MOTION_SCHEMA.easings.exitSpatial,
      ],
      ["TONE_EASE_DRAWER", toneMotionTokens.TONE_EASE_DRAWER, TONE_MOTION_SCHEMA.easings.drawer],
    ] as const;
    for (const [name, actual, expected] of motionEasingPairs) {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        fail(
          `Motion physics drift in registry/systems/brands/tone/modules/motion-tokens.ts: ${name} (${JSON.stringify(actual)}) !== schema (${JSON.stringify(expected)})`
        );
      }
    }
    for (const [key, actualSec] of Object.entries(toneMotionTokens.TONE_DURATIONS) as Array<
      [keyof typeof toneMotionTokens.TONE_DURATIONS, number]
    >) {
      const expectedSec = TONE_MOTION_SCHEMA.durationsMs[key] / 1000;
      if (Math.abs(actualSec - expectedSec) > 1e-9) {
        fail(
          `Motion physics drift in registry/systems/brands/tone/modules/motion-tokens.ts: TONE_DURATIONS.${key} (${actualSec}s) !== schema (${expectedSec}s)`
        );
      }
    }
    for (const key of ["control", "card", "icon"] as const) {
      if (toneMotionTokens.TONE_PRESS[key] !== TONE_MOTION_SCHEMA.pressScale[key]) {
        fail(
          `Motion physics drift in registry/systems/brands/tone/modules/motion-tokens.ts: TONE_PRESS.${key} (${toneMotionTokens.TONE_PRESS[key]}) !== schema (${TONE_MOTION_SCHEMA.pressScale[key]})`
        );
      }
    }
    const motionSpringPairs = [
      [
        "TONE_SPRING_SNAPPY",
        toneMotionTokens.TONE_SPRING_SNAPPY,
        TONE_MOTION_SCHEMA.springs.snappy,
      ],
      [
        "TONE_SPRING_GENTLE",
        toneMotionTokens.TONE_SPRING_GENTLE,
        TONE_MOTION_SCHEMA.springs.gentle,
      ],
      [
        "TONE_SPRING_TACTILE",
        toneMotionTokens.TONE_SPRING_TACTILE,
        TONE_MOTION_SCHEMA.springs.tactile,
      ],
      ["TONE_SPRING_FLUID", toneMotionTokens.TONE_SPRING_FLUID, TONE_MOTION_SCHEMA.springs.fluid],
    ] as const;
    for (const [name, actual, expected] of motionSpringPairs) {
      if (
        actual.stiffness !== expected.stiffness ||
        actual.damping !== expected.damping ||
        actual.mass !== expected.mass
      ) {
        fail(
          `Motion physics drift in registry/systems/brands/tone/modules/motion-tokens.ts: ${name} ({stiffness:${actual.stiffness},damping:${actual.damping},mass:${actual.mass}}) !== schema (${JSON.stringify(expected)})`
        );
      }
    }

    // 6. Anti-Hodgepodge Architectural Guardrails (Lock A · Variant Budget, Lock B · Cross-Layer Parity, Lock C · Dogfood-Only)
    const toneBaseDir = join(SYSTEMS_ROOT, "brands/tone");
    if (existsSync(toneBaseDir)) {
      validateToneVariantBudgetContract(toneBaseDir, toneRegDir);
    }
    validateCrossLayerParityGate();
    validateG2GeometryGate();
    validateOfficialWebsiteDogfoodGate(officialToneDeclaredVars);
    validateAuditRegressionGates();

    if (warnings.length > 0) {
      console.warn(
        `[validate-registry] ${warnings.length} warning(s) (var-drift=${totalVarDrifts} across ${packsWithVarDrift} packs, ci-phrasing=${ciLeakCount}):`
      );
      for (const w of warnings) {
        console.warn("  [WARN]", w);
      }
      if (strictWarnings) {
        fail(`--strict enabled: ${warnings.length} warning(s) treated as errors`);
      }
    }

    if (errors.length === 0) {
      const brandTotal = targets.filter((t) => t.expectedKind === "brand").length;
      const themeTotal = targets.length - brandTotal;
      console.log(
        `[validate-registry] All checks passed across ${targets.length} system packs (${brandTotal} brands + ${themeTotal} themes).`
      );
    }
  }

  if (errors.length > 0) {
    for (const err of errors) {
      console.error("[FAIL]", err);
    }
    process.exit(1);
  }
}

if (isDirectExecution(import.meta.url)) {
  main();
}
