import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { auditBrandComplianceRules } from "../packages/core/src/audit.ts";
import { THEME_CLUSTER_GROUPS } from "../packages/core/src/clusters.ts";
import {
  buildShadcnCssVariables,
  computeWcagContrast,
  normalizeHexOrNull,
} from "../packages/core/src/exporters.ts";
import { TONE_ACCENT_PRESETS } from "../packages/core/src/theme-engine.ts";
import type { SystemKind, SystemManifest } from "../packages/core/src/types.ts";
import { TONE_DEFAULT_ACCENT } from "../packages/core/src/web/contracts.ts";
import { validateToneTokenSchema } from "../packages/tokens/src/index.ts";
import {
  assembleLayeredTokensCss,
  renderGeneratedTokensCss,
  renderNativeFallbacksGeneratedTs,
  renderThemePresetsGeneratedTs,
} from "./build-tokens.ts";
import {
  assembleToneExtensions,
  assembleTonePrimitives,
  listToneModuleFiles,
} from "./tone-bundler.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; dirName: string; root: string }> = [
  { kind: "brand", dirName: "brands", root: join(SYSTEMS_ROOT, "brands") },
];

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
const VALID_CLUSTERS = new Set(Object.keys(THEME_CLUSTER_GROUPS));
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

/**
 * Runtime CSS custom properties written on individual DOM nodes by the vendored liquid-glass kit
 * (bilalgursen/liquid-glass, MIT) while it animates — not design tokens, so they are never declared
 * on `:root`: `--glass-gap` alone is a length in one rule and a unitless number in another.
 */
const TONE_LIQUID_RUNTIME_CSS_VARS = new Set([
  "--glass-at",
  "--glass-base",
  "--glass-bend",
  "--glass-c",
  "--glass-clip",
  "--glass-fade",
  "--glass-gap",
  "--glass-i",
  "--glass-in",
  "--glass-items",
  "--glass-label",
  "--glass-label-blur",
  "--glass-letter-ease",
  "--glass-letter-time",
  "--glass-list-lit",
  "--glass-lit",
  "--glass-marquee-duration",
  "--glass-open",
  "--glass-out",
  "--glass-ride-x",
  "--glass-ride-y",
  "--glass-slide-ink",
  "--glass-soft",
  "--glass-swap-ease",
  "--glass-swap-time",
  "--glass-sway-sx",
  "--glass-sway-sy",
  "--glass-sway-y",
  "--glass-zoom",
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
  // Static TSX var(--...) drift gate against tokens.css
  if (definedVars.size > 0) {
    const missingTsxVars = new Set<string>();
    for (const m of src.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*[,)]/g)) {
      if (
        !definedVars.has(m[1]) &&
        !BASE_UI_RUNTIME_CSS_VARS.has(m[1]) &&
        !TONE_LIQUID_RUNTIME_CSS_VARS.has(m[1])
      ) {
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

function extractThemeVar(block: string, varName: string): string {
  const match = block.match(new RegExp(`^\\s*--${varName}:\\s*([^;]+);`, "m"));
  return match?.[1]?.trim() ?? "";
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
    } else if (typeof m.cluster !== "string" || !VALID_CLUSTERS.has(m.cluster)) {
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

function main() {
  const strictWarnings = process.argv.includes("--strict");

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
    const allSlugs = new Set<string>();
    const themeSlugs = new Set<string>();
    const declaredThemeClusters = new Map<string, string>();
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
      allSlugs.add(manifest.slug);
      if (manifest.kind === "theme") {
        themeSlugs.add(manifest.slug);
        const declaredCluster = (manifest as SystemManifest & { cluster?: string }).cluster;
        if (typeof declaredCluster === "string") {
          declaredThemeClusters.set(manifest.slug, declaredCluster);
        }
      }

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
        if (design.trim().length <= 1500) {
          fail(`System "${label}": DESIGN.md must be > 1500 characters`);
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
        definedVars = new Set([...css.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));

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
        if (requiresDark && !/color-scheme\s*:\s*dark\b/i.test(css)) {
          fail(`System "${label}": tokens.css must declare explicit "color-scheme: dark"`);
        }
        if (/@import\s+url\s*\(/i.test(css)) {
          fail(
            `System "${label}": tokens.css must not contain redundant @import url(...) (fonts are auto-injected from pack.json fontImportUrls)`
          );
        }
        if (!CJK_FONT_FALLBACK_RE.test(css)) {
          fail(
            `System "${label}": tokens.css should include a CJK fallback font family (e.g. Noto Sans SC / PingFang SC)`
          );
        }

        // Security gate: disallow style breakout / unsafe CSS protocols
        if (/<\/style/i.test(css)) {
          fail(`System "${label}": tokens.css contains unsafe "</style" sequence`);
        }
        if (/javascript\s*:/i.test(css) || /expression\s*\(/i.test(css)) {
          fail(
            `System "${label}": tokens.css contains prohibited javascript:/expression() pattern`
          );
        }

        // Keyframe namespace uniqueness across registry
        for (const m of css.matchAll(/@(?:-\w+-)?keyframes\s+([a-zA-Z0-9_-]+)/gi)) {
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
        const rootBlock = shadcnCss.match(/:root \{([\s\S]*?)\n\}/)?.[1] ?? "";
        const darkBlock = shadcnCss.match(/\.dark \{([\s\S]*?)\n\}/)?.[1] ?? "";
        const modeChecks: Array<readonly [string, string]> = requiresDark
          ? [
              ["light", rootBlock],
              ["dark", darkBlock],
            ]
          : [["light", rootBlock]];

        for (const [modeLabel, block] of modeChecks) {
          const bg = extractThemeVar(block, "background");
          const fg = extractThemeVar(block, "foreground");
          const card = extractThemeVar(block, "card");
          const cardFg = extractThemeVar(block, "card-foreground");
          const mutedFg = extractThemeVar(block, "muted-foreground");
          const primary = extractThemeVar(block, "primary");
          const primaryFg = extractThemeVar(block, "primary-foreground");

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

        if (requiresDark) {
          const lightBg = extractThemeVar(rootBlock, "background");
          const darkBg = extractThemeVar(darkBlock, "background");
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
          if (!/@supports\s*\([^)]*backdrop-filter\s*:/i.test(css)) {
            fail(
              `System "${label}/tokens.css": must include @supports backdrop-filter fallback for overlay glass utilities`
            );
          }
          const missingSelfVars = new Set<string>();
          for (const m of css.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*[,)]/g)) {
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

      // Cross-pack Anthropic hardcoding leak gate
      if (dir !== "claude") {
        const combined = `${css}\n${skill}\n${design}`;
        if (/--font-anthropic-serif|Anthropic's live/i.test(combined)) {
          fail(
            `System "${label}": leaked Anthropic-specific font/copy reference outside claude pack`
          );
        }
      }

      // Internal CI/repository phrasing leak check (non-blocking WARN, or FAIL with --strict)
      const ciLeakPattern =
        /validate-registry|build-registry|pnpm run validate|core\.test\.ts|locale\s*===\s*["']en["']|@tonenote\/(?!cli\b)|@registry\//i;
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
          for (const m of text.matchAll(/`(--[a-zA-Z0-9_-]+)`/g)) {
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
          if (/\btransition-all\b/.test(modSrc)) {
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
            if (/\btransition-all\b/.test(modSrc)) {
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

    // Cross-check THEME_CLUSTER_GROUPS against registry
    const clusteredThemes = new Map<string, string>();
    for (const [clusterId, slugs] of Object.entries(THEME_CLUSTER_GROUPS)) {
      for (const slug of slugs) {
        if (clusteredThemes.has(slug)) {
          fail(
            `packages/core/src/clusters.ts: theme "${slug}" is duplicated across clusters "${clusteredThemes.get(slug)}" and "${clusterId}"`
          );
        } else {
          clusteredThemes.set(slug, clusterId);
        }
        if (!allSlugs.has(slug)) {
          fail(
            `packages/core/src/clusters.ts: THEME_CLUSTER_GROUPS["${clusterId}"] references unknown slug "${slug}"`
          );
        } else if (!themeSlugs.has(slug)) {
          fail(
            `packages/core/src/clusters.ts: THEME_CLUSTER_GROUPS["${clusterId}"] lists "${slug}" which is not kind="theme"`
          );
        }
      }
    }
    const orphanThemes = [...themeSlugs].filter((slug) => !clusteredThemes.has(slug));
    if (orphanThemes.length > 0) {
      fail(
        `packages/core/src/clusters.ts: ${orphanThemes.length} theme pack(s) missing from THEME_CLUSTER_GROUPS (${orphanThemes.join(", ")})`
      );
    }
    for (const [slug, declaredCluster] of declaredThemeClusters) {
      const expectedCluster = clusteredThemes.get(slug);
      if (expectedCluster && expectedCluster !== declaredCluster) {
        fail(
          `System "theme/${slug}": pack.json cluster "${declaredCluster}" does not match THEME_CLUSTER_GROUPS "${expectedCluster}"`
        );
      }
    }

    // Tone UI generated shadcn Registry hard quality gates (when public/r/tone exists)
    const toneRegDir = join(ROOT, "apps/web/public/r/tone");
    if (existsSync(toneRegDir)) {
      const skippedMetaFiles = new Set([
        "registry.json",
        "manifest.json",
        "base.json",
        "fonts.json",
        "fonts-misans.json",
        "fonts-harmony.json",
        "fonts-oppo.json",
        "fonts-system.json",
        "all.json",
        "audit-rules.json",
        "theme.json",
        "contracts.json",
        "catalog.json",
        "a2ui-catalog.json",
      ]);
      const modularSliceFiles = new Set([
        "glass.json",
        "avatar.json",
        "empty-state.json",
        "icons.json",
        "charts.json",
        "mobile.json",
        "shells.json",
        "patterns.json",
        "ai.json",
        "fluid.json",
        "editorial.json",
        "ai-stream.json",
        "data-grid.json",
        "blocks.json",
      ]);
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
            if (!/^["']use client["'];/.test(file.content.trimStart())) {
              fail(
                `Registry "r/tone/${itemFile}" (${file.path}): must start with "use client"; directive`
              );
            }
            if (/\btransition-all\b/.test(file.content)) {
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
            if (!llmsText.includes(`/r/tone/docs/${itemName}.md`)) {
              fail(
                `Registry "r/tone/llms.txt": missing doc link for "${itemName}" (/r/tone/docs/${itemName}.md)`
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

          // Catalog slug completeness gate: every documented component slug must resolve to its own single-component JSON + docs/<slug>.md (zero 404s)
          const catalogDir = join(ROOT, "apps/web/src/components/docs/catalog");
          if (existsSync(catalogDir)) {
            const missingCatalogDocs: string[] = [];
            for (const f of readdirSync(catalogDir)) {
              if (!f.endsWith("-entries.tsx")) continue;
              const src = readFileSync(join(catalogDir, f), "utf-8");
              for (const m of src.matchAll(/\n  \{\n    slug:\s*"([^"]+)"/g)) {
                const catSlug = m[1]!;
                if (
                  !existsSync(join(toneRegDir, `${catSlug}.json`)) ||
                  !existsSync(join(toneDocsDir, `${catSlug}.md`))
                ) {
                  missingCatalogDocs.push(catSlug);
                }
              }
            }
            if (missingCatalogDocs.length > 0) {
              fail(
                `Registry "r/tone": ${missingCatalogDocs.length} catalog slug(s) missing standalone JSON/doc (${missingCatalogDocs.slice(0, 8).join(", ")}${missingCatalogDocs.length > 8 ? ", ..." : ""})`
              );
            }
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

      const toneSkillPath = join(ROOT, "registry/systems/brands/tone/SKILL.md");
      if (existsSync(toneSkillPath)) {
        const skillText = readFileSync(toneSkillPath, "utf-8");
        if (/Remote MCP|\/mcp\b/i.test(skillText)) {
          fail(
            'System "brand/tone/SKILL.md": contains deprecated Remote MCP reference (keep SKILL.md focused on Skills + llms.txt + docs/*.md)'
          );
        }
      }

      // Framework-agnostic core gates:
      // 1. Single-source default Accent verification across tokens.css, theme-engine.ts, shadcn-theme.css, pack.json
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

      // 2. Zero React/Vue framework leakage in pure core packages
      const pureCoreDirs = [
        join(ROOT, "packages/core/src"),
        join(ROOT, "packages/tokens/src"),
        join(ROOT, "packages/vanilla/src"),
      ];
      const forbiddenFwRe =
        /from\s+["'](?:react|react-dom|vue|svelte|@base-ui\/react|motion\/react|lucide-react)["']/;
      const walkPureFiles = (dir: string): string[] => {
        if (!existsSync(dir)) return [];
        const out: string[] = [];
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          if (entry.name === "__tests__" || entry.name === "generated") continue;
          const full = join(dir, entry.name);
          if (entry.isDirectory()) out.push(...walkPureFiles(full));
          else if (/\.(?:ts|mts|js|mjs)$/.test(entry.name)) out.push(full);
        }
        return out;
      };
      for (const dir of pureCoreDirs) {
        for (const filePath of walkPureFiles(dir)) {
          const src = readFileSync(filePath, "utf-8");
          if (forbiddenFwRe.test(src)) {
            fail(
              `Framework leakage in pure core file "${filePath.slice(ROOT.length + 1)}": must not import React/Vue/Svelte runtime`
            );
          }
        }
      }

      // 3. Verify compiled framework-agnostic core artifacts, SDK/Generative UI artifacts & Vue 3 registry
      const requiredFrameworkArtifacts = [
        "apps/web/public/packs/tone/tone.css",
        "apps/web/public/packs/tone/tone-vanilla.js",
        "apps/web/public/packs/tone/tone-sdk.js",
        "apps/web/public/packs/tone/bundle.zip",
        "apps/web/public/packs/tone/native/ToneTokens.swift",
        "apps/web/public/packs/tone/native/ToneTheme.kt",
        "apps/web/public/packs/tone/native/tone.wxss",
        "packages/sdk/dist/tone-sdk.js",
        "apps/web/public/r/tone/contracts.json",
        "apps/web/public/r/tone/sdk.json",
        "apps/web/public/r/tone/json-render.json",
        "apps/web/public/r/tone/catalog.json",
        "apps/web/public/r/tone/a2ui-catalog.json",
        "apps/web/public/r/tone/audit-rules.json",
        "apps/web/public/r/tone/theme.json",
        "apps/web/public/r/tone/themes/terracotta.json",
        "apps/web/public/r/tone/themes/obsidian.json",
        "apps/web/public/r/tone/fonts.json",
        "apps/web/public/r/tone/fonts-misans.json",
        "apps/web/public/r/tone/fonts-harmony.json",
        "apps/web/public/r/tone/fonts-oppo.json",
        "apps/web/public/r/tone/fonts-system.json",
        "apps/web/public/r/tone-vue/registry.json",
        "apps/web/public/r/tone-vue/base.json",
        "apps/web/public/r/tone-vue/button.json",
        "apps/web/public/.well-known/skills/index.json",
        "apps/web/public/.well-known/skills/tone-ui/SKILL.md",
        "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs",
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
      }
      const installShPath = join(ROOT, "apps/web/public/skill/install.sh");
      if (existsSync(installShPath)) {
        try {
          execFileSync("sh", ["-n", installShPath], { stdio: "pipe" });
        } catch (err) {
          fail(`Static "skill/install.sh": shell syntax check failed (${String(err)})`);
        }
      }
      const auditRulesPath = join(ROOT, "apps/web/public/r/tone/audit-rules.json");
      if (existsSync(auditRulesPath)) {
        try {
          const parsed = JSON.parse(readFileSync(auditRulesPath, "utf-8")) as {
            rules?: Array<{ ruleId?: string }>;
          };
          if (!Array.isArray(parsed.rules) || parsed.rules.length !== 17) {
            fail(
              `Registry "r/tone/audit-rules.json": expected 17 RFC 2119 rules (got ${String(parsed.rules?.length)})`
            );
          }
        } catch (err) {
          fail(`Registry "r/tone/audit-rules.json": invalid JSON (${String(err)})`);
        }
      }

      // 3b. Validate @tone-ui/sdk zero-build ESM bundle & registry items + dual Generative UI catalogs
      const publicSdkBundlePath = join(ROOT, "apps/web/public/packs/tone/tone-sdk.js");
      const distSdkBundlePath = join(ROOT, "packages/sdk/dist/tone-sdk.js");
      if (existsSync(publicSdkBundlePath) && existsSync(distSdkBundlePath)) {
        const publicSdkJs = readFileSync(publicSdkBundlePath, "utf-8");
        const distSdkJs = readFileSync(distSdkBundlePath, "utf-8");
        if (publicSdkJs !== distSdkJs) {
          fail(
            'SDK bundle drift: "apps/web/public/packs/tone/tone-sdk.js" differs from "packages/sdk/dist/tone-sdk.js" (run pnpm run build:registry)'
          );
        }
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
          if (!Array.isArray(parsed.dependencies) || !parsed.dependencies.includes("zod")) {
            fail('Registry "r/tone/json-render.json": must declare "zod" dependency');
          }
          if (!Array.isArray(parsed.files) || parsed.files.length < 5) {
            fail('Registry "r/tone/json-render.json": expected >= 5 bundled source files');
          }
          for (const f of parsed.files ?? []) {
            if (typeof f.content === "string" && /\.\.\/\.\.\/\.\.\/registry\//.test(f.content)) {
              fail(
                `Registry "r/tone/json-render.json" (${f.path ?? ""}): contains unrewritten relative registry import`
              );
            }
          }
        } catch (err) {
          fail(`Registry "r/tone/json-render.json": invalid JSON (${String(err)})`);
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
          if (typeof parsed.componentCount !== "number" || parsed.componentCount < 20) {
            fail(
              `Registry "r/tone/catalog.json": expected componentCount >= 20 (got ${String(parsed.componentCount)})`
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
            Object.keys(parsed.components).length < 20
          ) {
            fail(
              'Registry "r/tone/a2ui-catalog.json": expected valid A2UI catalog with catalogId and >= 20 components'
            );
          }
        } catch (err) {
          fail(`Registry "r/tone/a2ui-catalog.json": invalid JSON (${String(err)})`);
        }
      }

      // 4. Verify @tone-ui/css component recipes pass RFC 2119 compliance redlines
      const componentsCssPath = join(ROOT, "packages/css/dist/components.css");
      if (existsSync(componentsCssPath)) {
        const compCss = readFileSync(componentsCssPath, "utf-8");
        const cssAudit = auditBrandComplianceRules({ slug: "tone", css: compCss });
        if (!cssAudit.passed) {
          fail(
            `Pure CSS recipes "packages/css/dist/components.css" failed RFC 2119 compliance: ${cssAudit.violations.map((v) => `${v.ruleId}: ${v.message}`).join("; ")}`
          );
        }
      }

      // 5. Single-source token schema invariants & zero-drift sync check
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
          fail(
            `Missing single-source generated artifact "${relPath}" (run pnpm run build:registry)`
          );
        } else if (readFileSync(absPath, "utf-8") !== expectedContent) {
          fail(
            `Zero-drift violation: "${relPath}" is out of sync with packages/tokens/src/schema/* or styles/* (run pnpm run build:registry)`
          );
        }
      }
    }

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

main();
