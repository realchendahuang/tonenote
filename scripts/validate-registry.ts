import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  CURATED_COMPARE_PAIRS,
  MOVEMENT_CLUSTER_GROUPS,
} from "../apps/web/src/lib/style-discovery.ts";
import { buildShadcnCssVariables } from "../packages/core/src/exporters.ts";
import type { BrandManifest } from "../packages/core/src/types.ts";

const ROOT = resolve(import.meta.dirname, "..");
const BRANDS_ROOT = join(ROOT, "registry/brands");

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
  "aesthetic-movement",
]);

const VALID_KINDS = new Set(["brand", "movement"]);
const VALID_MODES = new Set(["light", "dark"]);
const VALID_PROVENANCE = new Set(["official", "experimental", "extrapolated", "unsupported"]);
const VALID_SURFACES = new Set([
  "design-system",
  "product-app",
  "marketing",
  "editorial",
  "movement",
]);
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

function parseHexRgb(hex: string): [number, number, number] | null {
  const match = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) return null;
  let digits = match[1];
  if (digits.length === 3) {
    digits = digits
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  return [
    Number.parseInt(digits.slice(0, 2), 16),
    Number.parseInt(digits.slice(2, 4), 16),
    Number.parseInt(digits.slice(4, 6), 16),
  ];
}

function linearizeChannel(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  return 0.2126 * linearizeChannel(r) + 0.7152 * linearizeChannel(g) + 0.0722 * linearizeChannel(b);
}

function contrastRatio(hexA: string, hexB: string): number | null {
  const rgbA = parseHexRgb(hexA);
  const rgbB = parseHexRgb(hexB);
  if (!rgbA || !rgbB) return null;
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function extractThemeVar(block: string, varName: string): string {
  const match = block.match(new RegExp(`^\\s*--${varName}:\\s*([^;]+);`, "m"));
  return match?.[1]?.trim() ?? "";
}

function validateManifestSchema(dir: string, raw: unknown): raw is BrandManifest {
  if (!raw || typeof raw !== "object") {
    fail(`Brand "${dir}": brand.json must be a JSON object`);
    return false;
  }
  const m = raw as Record<string, unknown>;

  if (typeof m.id !== "string" || !/^TN-BRAND-[0-9]{3}$/.test(m.id)) {
    fail(`Brand "${dir}": invalid id "${formatVal(m.id)}" (expected TN-BRAND-001)`);
  }
  if (typeof m.slug !== "string" || !/^[a-z0-9-]+$/.test(m.slug) || m.slug !== dir) {
    fail(
      `Brand "${dir}": manifest.slug "${formatVal(m.slug)}" must be kebab-case and match directory name`
    );
  }

  for (const field of ["name", "tagline"] as const) {
    const loc = m[field] as Record<string, unknown> | undefined;
    if (!loc || !isNonEmptyString(loc.zh) || !isNonEmptyString(loc.en)) {
      fail(`Brand "${dir}": "${field}" must have non-empty zh and en strings`);
    }
  }

  const shortTag = m.shortTag as Record<string, unknown> | undefined;
  if (!shortTag || !isNonEmptyString(shortTag.zh) || !isNonEmptyString(shortTag.en)) {
    fail(`Brand "${dir}": "shortTag" is required and must have non-empty zh and en strings`);
  }

  if (
    !Array.isArray(m.tags) ||
    m.tags.length < 4 ||
    !m.tags.every((tag) => isNonEmptyString(tag))
  ) {
    fail(`Brand "${dir}": "tags" is required and must contain at least 4 non-empty strings`);
  } else if (new Set(m.tags).size !== m.tags.length) {
    fail(`Brand "${dir}": "tags" must not contain duplicate entries`);
  }

  if (typeof m.kind !== "string" || !VALID_KINDS.has(m.kind)) {
    fail(`Brand "${dir}": invalid or missing kind "${formatVal(m.kind)}"`);
  }
  if (typeof m.category !== "string" || !VALID_CATEGORIES.has(m.category)) {
    fail(`Brand "${dir}": invalid category "${formatVal(m.category)}"`);
  }
  if (typeof m.defaultMode !== "string" || !VALID_MODES.has(m.defaultMode)) {
    fail(`Brand "${dir}": invalid defaultMode "${formatVal(m.defaultMode)}"`);
  }
  if (
    !Array.isArray(m.supportsModes) ||
    m.supportsModes.length < 1 ||
    !m.supportsModes.every((mode) => typeof mode === "string" && VALID_MODES.has(mode))
  ) {
    fail(`Brand "${dir}": supportsModes must be a non-empty array of "light" | "dark"`);
  } else if (typeof m.defaultMode === "string" && !m.supportsModes.includes(m.defaultMode)) {
    fail(`Brand "${dir}": defaultMode "${m.defaultMode}" must be listed in supportsModes`);
  }

  if (m.modeProvenance !== undefined) {
    if (
      !m.modeProvenance ||
      typeof m.modeProvenance !== "object" ||
      Array.isArray(m.modeProvenance)
    ) {
      fail(`Brand "${dir}": modeProvenance must be an object`);
    } else {
      for (const [k, v] of Object.entries(m.modeProvenance as Record<string, unknown>)) {
        if (k !== "light" && k !== "dark") {
          fail(`Brand "${dir}": unknown modeProvenance key "${k}"`);
        }
        if (typeof v !== "string" || !VALID_PROVENANCE.has(v)) {
          fail(`Brand "${dir}": invalid modeProvenance.${k}="${formatVal(v)}"`);
        }
      }
    }
  }

  if (
    m.sourceSurface !== undefined &&
    (typeof m.sourceSurface !== "string" || !VALID_SURFACES.has(m.sourceSurface))
  ) {
    fail(`Brand "${dir}": invalid sourceSurface "${formatVal(m.sourceSurface)}"`);
  }

  const traits = m.signatureTraits as Record<string, unknown> | undefined;
  if (
    !traits ||
    !Array.isArray(traits.zh) ||
    traits.zh.length < 3 ||
    !Array.isArray(traits.en) ||
    traits.en.length < 3
  ) {
    fail(`Brand "${dir}": signatureTraits must provide >= 3 entries for both zh and en`);
  }

  if (!Array.isArray(m.swatches) || m.swatches.length < 3) {
    fail(`Brand "${dir}": swatches must have at least 3 entries`);
  } else {
    for (const sw of m.swatches as Array<Record<string, unknown>>) {
      if (!isNonEmptyString(sw?.label)) {
        fail(`Brand "${dir}": swatch entry missing label`);
      }
      if (typeof sw?.hex !== "string" || !/^#[0-9a-fA-F]{3,8}$/.test(sw.hex)) {
        fail(`Brand "${dir}": swatch "${String(sw?.label)}" has invalid hex "${String(sw?.hex)}"`);
      }
    }
  }

  if (!Array.isArray(m.fontImportUrls) || !m.fontImportUrls.every((u) => isValidUrl(u))) {
    fail(`Brand "${dir}": fontImportUrls must be an array of valid http(s) URLs`);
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
      fail(`Brand "${dir}": iconStrategy has invalid or missing required fields`);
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
      fail(`Brand "${dir}": motionSignature has invalid or missing required fields`);
    }
  }

  const attr = m.attribution as Record<string, unknown> | undefined;
  if (!attr || typeof attr !== "object") {
    fail(`Brand "${dir}": missing attribution object`);
  } else {
    if (!isNonEmptyString(attr.inspiredBy)) {
      fail(`Brand "${dir}": attribution.inspiredBy is required`);
    }
    if (
      !Array.isArray(attr.referenceUrls) ||
      attr.referenceUrls.length < 1 ||
      !attr.referenceUrls.every((u) => isValidUrl(u))
    ) {
      fail(`Brand "${dir}": attribution.referenceUrls must contain >= 1 valid URL`);
    }
    if (typeof attr.disclaimer !== "string" || attr.disclaimer.length < 20) {
      fail(`Brand "${dir}": missing or too short attribution.disclaimer (>= 20 chars)`);
    }
    if (!Array.isArray(attr.fontStrategy) || attr.fontStrategy.length < 1) {
      fail(`Brand "${dir}": attribution.fontStrategy must have at least 1 entry`);
    }
  }

  if (m.openSource !== undefined) {
    if (!m.openSource || typeof m.openSource !== "object" || Array.isArray(m.openSource)) {
      fail(`Brand "${dir}": openSource must be a JSON object when provided`);
    } else {
      const os = m.openSource as Record<string, unknown>;
      for (const key of Object.keys(os)) {
        if (!VALID_OPEN_SOURCE_KEYS.has(key)) {
          fail(`Brand "${dir}": unknown openSource property "${key}"`);
        }
      }
      if (!isValidHttpsUrl(os.repoUrl) || !OPEN_SOURCE_REPO_URL_RE.test(os.repoUrl)) {
        fail(
          `Brand "${dir}": openSource.repoUrl must be a valid https:// GitHub, GitLab, or Bitbucket repository URL`
        );
      }
      if (os.docsUrl !== undefined && !isValidHttpsUrl(os.docsUrl)) {
        fail(`Brand "${dir}": openSource.docsUrl must be a valid https:// URL when provided`);
      }
      if (!isNonEmptyString(os.spdx)) {
        fail(`Brand "${dir}": openSource.spdx must be a non-empty SPDX license string`);
      }
      if (
        typeof os.relationship !== "string" ||
        !VALID_OPEN_SOURCE_RELATIONSHIPS.has(os.relationship)
      ) {
        fail(`Brand "${dir}": invalid openSource.relationship "${formatVal(os.relationship)}"`);
      }
      if (
        os.tokenSource !== undefined &&
        (typeof os.tokenSource !== "string" || !VALID_OPEN_SOURCE_TOKEN_SOURCES.has(os.tokenSource))
      ) {
        fail(`Brand "${dir}": invalid openSource.tokenSource "${formatVal(os.tokenSource)}"`);
      }
      if (os.assetRestrictions !== undefined && !isNonEmptyString(os.assetRestrictions)) {
        fail(
          `Brand "${dir}": openSource.assetRestrictions must be a non-empty string when provided`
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
            `Brand "${dir}": openSource.note must have non-empty zh and en strings when provided`
          );
        }
      }
    }
  }

  if (m.references !== undefined) {
    if (!Array.isArray(m.references)) {
      fail(`Brand "${dir}": references must be an array when provided`);
    } else {
      for (let idx = 0; idx < m.references.length; idx++) {
        const entry = m.references[idx];
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
          fail(`Brand "${dir}": references[${idx}] must be an object`);
          continue;
        }
        const ref = entry as Record<string, unknown>;
        for (const key of Object.keys(ref)) {
          if (!VALID_REFERENCE_KEYS.has(key)) {
            fail(`Brand "${dir}": unknown references[${idx}] property "${key}"`);
          }
        }
        if (!isNonEmptyString(ref.label)) {
          fail(`Brand "${dir}": references[${idx}].label must be a non-empty string`);
        }
        if (!isValidHttpsUrl(ref.url)) {
          fail(`Brand "${dir}": references[${idx}].url must be a valid https:// URL`);
        }
        if (typeof ref.kind !== "string" || !VALID_REFERENCE_KINDS.has(ref.kind)) {
          fail(`Brand "${dir}": invalid references[${idx}].kind "${formatVal(ref.kind)}"`);
        }
        if (ref.spdx !== undefined && !isNonEmptyString(ref.spdx)) {
          fail(`Brand "${dir}": references[${idx}].spdx must be a non-empty string when provided`);
        }
        if (ref.note !== undefined && !isNonEmptyString(ref.note)) {
          fail(`Brand "${dir}": references[${idx}].note must be a non-empty string when provided`);
        }
      }
    }
  }

  if (!Array.isArray(m.scenes) || m.scenes.length < 1) {
    fail(`Brand "${dir}": manifest.scenes must declare all 5 required scenes`);
  } else {
    const seenSceneIds = new Set<string>();
    for (const scene of m.scenes as Array<Record<string, unknown>>) {
      if (typeof scene?.id !== "string" || !VALID_SCENE_IDS.has(scene.id)) {
        fail(`Brand "${dir}": invalid scene.id "${String(scene?.id)}"`);
      } else if (seenSceneIds.has(scene.id)) {
        fail(`Brand "${dir}": duplicate scene.id "${scene.id}"`);
      } else {
        seenSceneIds.add(scene.id);
      }
      if (!isNonEmptyString(scene?.file)) {
        fail(`Brand "${dir}": scene "${String(scene?.id)}" missing file path`);
      }
      if (typeof scene?.role !== "string" || !VALID_SCENE_ROLES.has(scene.role)) {
        fail(
          `Brand "${dir}": scene "${formatVal(scene?.id)}" requires a valid role (got "${formatVal(scene?.role)}")`
        );
      }
      if (!isNonEmptyString(scene?.archetype)) {
        fail(`Brand "${dir}": scene "${String(scene?.id)}" requires a non-empty archetype`);
      }
    }
    const missingSceneIds = REQUIRED_SCENE_IDS.filter((id) => !seenSceneIds.has(id));
    if (missingSceneIds.length > 0) {
      fail(`Brand "${dir}": missing required scene(s): ${missingSceneIds.join(", ")}`);
    }
  }

  if (m.license !== "MIT") {
    fail(`Brand "${dir}": license must be "MIT"`);
  }
  if (m.status !== "published" && m.status !== "draft") {
    fail(`Brand "${dir}": invalid status "${String(m.status)}"`);
  }

  return true;
}

function main() {
  const strictWarnings = process.argv.includes("--strict");

  if (!existsSync(BRANDS_ROOT)) {
    fail("registry/brands directory is missing");
  } else {
    const fontFiles = findBinaryFontFiles(BRANDS_ROOT);
    if (fontFiles.length > 0) {
      fail(
        `Proprietary/binary font files are prohibited in registry/brands: ${fontFiles.join(", ")}`
      );
    }

    const dirs = readdirSync(BRANDS_ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
      .map((d) => d.name)
      .sort();

    if (dirs.length === 0) {
      fail("No brand directories found under registry/brands");
    }

    const requiredFiles = [
      "brand.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "primitives.tsx",
      "cover.tsx",
    ];
    const seenIds = new Map<string, string>();
    const seenKeyframes = new Map<string, string>();
    const allSlugs = new Set<string>();
    const movementSlugs = new Set<string>();
    let totalVarDrifts = 0;
    let brandsWithVarDrift = 0;
    let ciLeakCount = 0;

    for (const dir of dirs) {
      const base = join(BRANDS_ROOT, dir);
      for (const req of requiredFiles) {
        if (!existsSync(join(base, req))) {
          fail(`Brand "${dir}": missing required file ${req}`);
        }
      }
      if (!existsSync(join(base, "brand.json"))) continue;

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(readFileSync(join(base, "brand.json"), "utf-8"));
      } catch (err) {
        fail(`Brand "${dir}": invalid brand.json (${String(err)})`);
        continue;
      }

      if (!validateManifestSchema(dir, parsedJson)) continue;
      const manifest = parsedJson;
      allSlugs.add(manifest.slug);
      if (manifest.kind === "movement") {
        movementSlugs.add(manifest.slug);
      }

      if (seenIds.has(manifest.id)) {
        fail(
          `Brand "${dir}": duplicate id "${manifest.id}" (already used by "${seenIds.get(manifest.id)}")`
        );
      } else {
        seenIds.set(manifest.id, dir);
      }

      let skill = "";
      let design = "";
      let css = "";

      if (existsSync(join(base, "SKILL.md"))) {
        skill = readFileSync(join(base, "SKILL.md"), "utf-8");
        if (skill.trim().length <= 400) {
          fail(`Brand "${dir}": SKILL.md must be > 400 characters`);
        }
      }
      if (existsSync(join(base, "DESIGN.md"))) {
        design = readFileSync(join(base, "DESIGN.md"), "utf-8");
        if (design.trim().length <= 1500) {
          fail(`Brand "${dir}": DESIGN.md must be > 1500 characters`);
        }
        if (!MARKDOWN_TABLE_RE.test(design)) {
          fail(`Brand "${dir}": DESIGN.md must include a markdown design-token table`);
        }
        if (!WCAG_MENTION_RE.test(design)) {
          fail(`Brand "${dir}": DESIGN.md must document WCAG/contrast requirements`);
        }
        if (!ANTI_SLOP_RE.test(design)) {
          fail(`Brand "${dir}": DESIGN.md must include Anti-Slop Redlines guidance`);
        }
      }

      let definedVars = new Set<string>();
      if (existsSync(join(base, "tokens.css"))) {
        css = readFileSync(join(base, "tokens.css"), "utf-8");
        definedVars = new Set([...css.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));

        if (!css.includes(":root")) {
          fail(`Brand "${dir}": tokens.css must define :root scope`);
        }
        if (!/color-scheme\s*:\s*light\b/i.test(css)) {
          fail(`Brand "${dir}": tokens.css must declare explicit "color-scheme: light"`);
        }
        const requiresDark =
          Array.isArray(manifest.supportsModes) && manifest.supportsModes.includes("dark");
        const hasDarkScope =
          css.includes(".dark") ||
          css.includes('[data-theme="dark"]') ||
          css.includes('[data-tn-mode="dark"]');
        if (requiresDark && !hasDarkScope) {
          fail(
            `Brand "${dir}": supportsModes includes "dark" so tokens.css must define a .dark scope`
          );
        }
        if (requiresDark && !/color-scheme\s*:\s*dark\b/i.test(css)) {
          fail(`Brand "${dir}": tokens.css must declare explicit "color-scheme: dark"`);
        }
        if (/@import\s+url\s*\(/i.test(css)) {
          fail(
            `Brand "${dir}": tokens.css must not contain redundant @import url(...) (fonts are auto-injected from brand.json fontImportUrls)`
          );
        }
        if (!CJK_FONT_FALLBACK_RE.test(css)) {
          fail(
            `Brand "${dir}": tokens.css should include a CJK fallback font family (e.g. Noto Sans SC / PingFang SC)`
          );
        }

        // Security gate: disallow style breakout / unsafe CSS protocols
        if (/<\/style/i.test(css)) {
          fail(`Brand "${dir}": tokens.css contains unsafe "</style" sequence`);
        }
        if (/javascript\s*:/i.test(css) || /expression\s*\(/i.test(css)) {
          fail(`Brand "${dir}": tokens.css contains prohibited javascript:/expression() pattern`);
        }

        // Keyframe namespace uniqueness across registry
        for (const m of css.matchAll(/@(?:-\w+-)?keyframes\s+([a-zA-Z0-9_-]+)/gi)) {
          const kfName = m[1];
          const prevOwner = seenKeyframes.get(kfName);
          if (prevOwner && prevOwner !== dir) {
            fail(
              `Brand "${dir}": @keyframes "${kfName}" collides with "${prevOwner}" (use a unique brand prefix)`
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

          const bgFgRatio = contrastRatio(bg, fg);
          if (bgFgRatio !== null && bgFgRatio < 4.5) {
            fail(
              `Brand "${dir}" (${modeLabel}): background/foreground contrast ${bgFgRatio.toFixed(2)}:1 < 4.5:1 (${fg} on ${bg})`
            );
          }
          const cardFgRatio = contrastRatio(card, cardFg);
          if (cardFgRatio !== null && cardFgRatio < 4.5) {
            fail(
              `Brand "${dir}" (${modeLabel}): surface/foreground contrast ${cardFgRatio.toFixed(2)}:1 < 4.5:1 (${cardFg} on ${card})`
            );
          }
          const mutedRatio = contrastRatio(bg, mutedFg);
          if (mutedRatio !== null && mutedRatio < 4.5) {
            fail(
              `Brand "${dir}" (${modeLabel}): muted-foreground/background contrast ${mutedRatio.toFixed(2)}:1 < 4.5:1 (${mutedFg} on ${bg})`
            );
          }
          const primaryRatio = contrastRatio(primary, primaryFg);
          if (primaryRatio !== null && primaryRatio < 3.0) {
            fail(
              `Brand "${dir}" (${modeLabel}): primary/primary-foreground contrast ${primaryRatio.toFixed(2)}:1 < 3.0:1 (${primaryFg} on ${primary})`
            );
          }
        }

        if (requiresDark) {
          const lightBg = extractThemeVar(rootBlock, "background");
          const darkBg = extractThemeVar(darkBlock, "background");
          const lightRgb = parseHexRgb(lightBg);
          const darkRgb = parseHexRgb(darkBg);
          if (lightRgb && darkRgb) {
            const lightLum = relativeLuminance(lightRgb);
            const darkLum = relativeLuminance(darkRgb);
            if (lightLum <= darkLum || lightLum - darkLum < 0.2) {
              fail(
                `Brand "${dir}": light/dark background luminance separation too small or inverted (light=${lightBg} L=${lightLum.toFixed(3)}, dark=${darkBg} L=${darkLum.toFixed(3)})`
              );
            }
          }
        }
      }

      // Cross-brand Anthropic hardcoding leak gate
      if (dir !== "claude") {
        const combined = `${css}\n${skill}\n${design}`;
        if (/--font-anthropic-serif|Anthropic's live/i.test(combined)) {
          fail(`Brand "${dir}": leaked Anthropic-specific font/copy reference outside claude pack`);
        }
      }

      // Internal CI/repository phrasing leak check (non-blocking WARN, or FAIL with --strict)
      const ciLeakPattern =
        /validate-registry|build-registry|pnpm run validate|core\.test\.ts|locale\s*===\s*["']en["']|@tonenote\/|@registry\//i;
      for (const [fileName, docText] of [
        ["SKILL.md", skill],
        ["DESIGN.md", design],
      ] as const) {
        const leakMatch = docText.match(ciLeakPattern);
        if (leakMatch) {
          ciLeakCount++;
          warn(`Brand "${dir}/${fileName}": contains internal repo/CI phrasing "${leakMatch[0]}"`);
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
          brandsWithVarDrift++;
          totalVarDrifts += missingVars.length;
          warn(
            `Brand "${dir}": ${missingVars.length} backticked CSS var(s) in SKILL.md/DESIGN.md missing from tokens.css (${missingVars.slice(0, 5).join(", ")}${missingVars.length > 5 ? ", ..." : ""})`
          );
        }
      }

      for (const scene of manifest.scenes ?? []) {
        const filePath = join(base, scene.file);
        if (!existsSync(filePath)) {
          fail(`Brand "${dir}": declared scene "${scene.id}" file "${scene.file}" does not exist`);
          continue;
        }
        const src = readFileSync(filePath, "utf-8");
        if (/@\/|@tonenote\/|@registry\//.test(src)) {
          fail(
            `Brand "${dir}/${scene.file}": must be self-contained and must not import @/, @tonenote/, or @registry/`
          );
        }
        // Static TSX var(--...) drift gate against tokens.css
        if (definedVars.size > 0) {
          const missingTsxVars = new Set<string>();
          for (const m of src.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*[,)]/g)) {
            if (!definedVars.has(m[1])) {
              missingTsxVars.add(m[1]);
            }
          }
          if (missingTsxVars.size > 0) {
            fail(
              `Brand "${dir}/${scene.file}": references undefined CSS variable(s) not declared in tokens.css (${[...missingTsxVars].join(", ")})`
            );
          }
        }
      }

      const coverPath = join(base, "cover.tsx");
      if (existsSync(coverPath)) {
        const coverSrc = readFileSync(coverPath, "utf-8");
        if (/@\/|@tonenote\/|@registry\//.test(coverSrc)) {
          fail(
            `Brand "${dir}/cover.tsx": must be self-contained and must not import @/, @tonenote/, or @registry/`
          );
        }
        if (/\bvar\(\s*--/.test(coverSrc)) {
          fail(
            `Brand "${dir}/cover.tsx": must not reference CSS custom properties var(--...) because covers render outside brand scope`
          );
        }
      }
    }

    // Cross-check MOVEMENT_CLUSTER_GROUPS & CURATED_COMPARE_PAIRS against registry
    const clusteredMovements = new Map<string, string>();
    for (const [clusterId, slugs] of Object.entries(MOVEMENT_CLUSTER_GROUPS)) {
      for (const slug of slugs) {
        if (clusteredMovements.has(slug)) {
          fail(
            `style-discovery.ts: movement "${slug}" is duplicated across clusters "${clusteredMovements.get(slug)}" and "${clusterId}"`
          );
        } else {
          clusteredMovements.set(slug, clusterId);
        }
        if (!allSlugs.has(slug)) {
          fail(
            `style-discovery.ts: MOVEMENT_CLUSTER_GROUPS["${clusterId}"] references unknown slug "${slug}"`
          );
        } else if (!movementSlugs.has(slug)) {
          fail(
            `style-discovery.ts: MOVEMENT_CLUSTER_GROUPS["${clusterId}"] lists "${slug}" which is not kind="movement"`
          );
        }
      }
    }
    const orphanMovements = [...movementSlugs].filter((slug) => !clusteredMovements.has(slug));
    if (orphanMovements.length > 0) {
      fail(
        `style-discovery.ts: ${orphanMovements.length} movement pack(s) missing from MOVEMENT_CLUSTER_GROUPS (${orphanMovements.join(", ")})`
      );
    }

    for (const pair of CURATED_COMPARE_PAIRS) {
      if (!allSlugs.has(pair.a)) {
        fail(`style-discovery.ts: CURATED_COMPARE_PAIRS references unknown slug "${pair.a}"`);
      }
      if (!allSlugs.has(pair.b)) {
        fail(`style-discovery.ts: CURATED_COMPARE_PAIRS references unknown slug "${pair.b}"`);
      }
      if (pair.a === pair.b) {
        fail(`style-discovery.ts: CURATED_COMPARE_PAIRS has self-pair "${pair.a}"`);
      }
    }

    if (warnings.length > 0) {
      console.warn(
        `[validate-registry] ${warnings.length} warning(s) (var-drift=${totalVarDrifts} across ${brandsWithVarDrift} brands, ci-phrasing=${ciLeakCount}):`
      );
      for (const w of warnings) {
        console.warn("  [WARN]", w);
      }
      if (strictWarnings) {
        fail(`--strict enabled: ${warnings.length} warning(s) treated as errors`);
      }
    }

    if (errors.length === 0) {
      console.log(
        `[validate-registry] All checks passed across ${dirs.length} brand packs (${dirs.join(", ")}).`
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
