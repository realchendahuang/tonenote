import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";
import { COMPONENT_CATALOG_INDEX } from "../apps/web/src/components/docs/catalog-index.ts";
import { SYSTEM_TOPICS } from "../apps/web/src/components/system/system-topics.ts";
import {
  TONE_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
} from "../packages/core/src/audit.ts";
import { getThemeCluster, type ThemeClusterId } from "../packages/core/src/clusters.ts";
import {
  buildDtcgTokens,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  exportArkUI,
  exportCompose,
  exportFlutter,
  exportMiniProgram,
  exportReactNative,
  exportSwiftUI,
  extractBrandTokens,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  TONE_UI_DISPLAY_VERSION,
  TONE_UI_VERSION,
  type GallerySystemEntry,
  type SystemKind,
  type SystemManifest,
  type SystemManifestIndexEntry,
  type SystemPack,
  type ToneNoteGalleryIndex,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import { TONE_PRINCIPLES, TONE_PRINCIPLES_CHARTER } from "../packages/core/src/principles.ts";
import { TONE_FONT_PRESETS } from "../packages/core/src/theme-engine.ts";
import { isDirectExecution, pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";
import { escapeMdCell } from "./_shared/markdown.ts";
import {
  buildFrameworkAgnosticCore,
  frameworkCoreOutputsComplete,
} from "./build-framework-core.ts";
import {
  buildEmbeddedOfflineDocsSnapshot,
  buildProgressiveDocs,
  classifyProgressiveIndexCategory,
  PROGRESSIVE_GUIDE_SLUGS,
  progressiveDocsOutputsComplete,
} from "./build-progressive-docs.ts";
import {
  buildFontPresetItem,
  buildStaticSiteAssets,
  deriveDistributionSkillMd,
  staticSiteAssetsComplete,
} from "./build-static-site-assets.ts";
import {
  buildSingleSourceTokens,
  emitToneModularSlices,
  TONE_STYLE_SLICE_SPECS,
  TONE_TOKEN_SLICE_IDS,
} from "./build-tokens.ts";
import {
  assembleToneExtensions,
  assembleTonePrimitives,
  buildToneExtensionsCompatBarrel,
  buildToneModularSlicesFromModules,
  buildTonePrimitivesCompatBarrel,
  buildToneSubcomponentItems,
  buildToneUiComponentItems,
  listToneModuleFiles,
  listToneUiComponentNames,
  TONE_CORE_MODULES,
  type ToneArchitectureLayer,
  type ToneModularSliceName,
  type ToneSubcomponentExtractSpec,
} from "./tone-bundler.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const TONE_DIR = join(SYSTEMS_ROOT, "brands/tone");
const TONE_MODULES_DIR = join(TONE_DIR, "modules");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; root: string }> = [
  { kind: "brand", root: join(SYSTEMS_ROOT, "brands") },
];
const OUT_DIR = join(ROOT, "packages/core/src/generated");
const PUBLIC_DIR = join(ROOT, "apps/web/public");
const PUBLIC_PACKS_DIR = join(PUBLIC_DIR, "packs");
const PUBLIC_REGISTRY_DIR = join(PUBLIC_DIR, "r");
const LEGACY_PRIVATE_PACKS_DIR = join(PUBLIC_DIR, "_packs");
const LEGACY_PRIVATE_REGISTRY_DIR = join(PUBLIC_DIR, "_r");
const HASH_PATH = join(OUT_DIR, ".build-hash");
const SLUG_HASHES_PATH = join(OUT_DIR, ".slug-hashes.json");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const COMPANION_FILES = ["extensions.tsx", "showcase.tsx"] as const;
const TONE_REGISTRY_FILES = [
  "registry.json",
  "base.json",
  "fonts.json",
  "primitives.json",
  "extensions.json",
  "all.json",
  "glass.json",
  "avatar.json",
  "empty-state.json",
  "citation-chip.json",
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
  "manifest.json",
  "slug-index.json",
  "llms.txt",
] as const;
const TONE_NATIVE_FILES = [
  "ToneTokens.swift",
  "ToneTheme.kt",
  "tone.wxss",
  "ToneTokens.dart",
  "ToneTokens.rn.ts",
  "ToneTokens.ets",
] as const;
const STALE_PACK_FILES = ["brand.json", "bundle-cjk.zip"] as const;

interface SystemDirRef {
  dirPath: string;
  slug: string;
  expectedKind: SystemKind;
}

interface LoadedSystemPack {
  pack: SystemPack;
  companions: Record<string, string>;
}

interface ParsedPropSpec {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  description?: string;
}

type ToneRegistryItemName = "primitives" | "extensions" | ToneModularSliceName | (string & {});

type ToneManifestSourceFile =
  | "primitives.tsx"
  | "extensions.tsx"
  | "ai-stream.tsx"
  | "data-grid.tsx"
  | "blocks.tsx";

const MAX_PROPS_PER_COMPONENT = 32;

interface ParsedComponentSpec {
  name: string;
  source: ToneManifestSourceFile;
  kind: "component" | "icon" | "hook" | "provider" | "motion" | "constant" | "utility";
  category: string;
  layer: ToneArchitectureLayer;
  registryItem: ToneRegistryItemName;
  description: string;
  propsType?: string;
  props: ParsedPropSpec[];
  installCommand: string;
}

function resolveArchitectureLayer(
  category: string,
  source: ToneManifestSourceFile
): ToneArchitectureLayer {
  if (category === "blocks" || source === "blocks.tsx") return "L4";
  if (
    category === "ai-workbench" ||
    category === "charts" ||
    category === "editorial" ||
    category === "patterns" ||
    source === "ai-stream.tsx" ||
    source === "data-grid.tsx"
  ) {
    return "L3";
  }
  if (
    category === "glass" ||
    category === "fluid" ||
    category === "mobile" ||
    category === "shells"
  ) {
    return "L2";
  }
  if (
    category === "utilities" ||
    category === "theming" ||
    category === "icons" ||
    category === "motion"
  ) {
    return "L0";
  }
  return "L1";
}

function resolveThemeCluster(manifest: SystemManifest): ThemeClusterId | undefined {
  if (manifest.kind !== "theme") return undefined;
  return manifest.cluster ?? getThemeCluster(manifest.slug);
}

function syncToneAssembledEntrypoints(): void {
  if (!existsSync(TONE_MODULES_DIR)) return;
  const primitivesSource = assembleTonePrimitives(TONE_MODULES_DIR, {
    includeShowcaseDefault: true,
  });
  const extensionsSource = assembleToneExtensions(TONE_MODULES_DIR, {
    includeBanner: true,
  });
  writeTextIfChanged(join(TONE_DIR, "primitives.tsx"), primitivesSource);
  writeTextIfChanged(join(TONE_DIR, "extensions.tsx"), extensionsSource);
}

function listSystemDirs(): SystemDirRef[] {
  const collected: SystemDirRef[] = [];

  for (const group of SYSTEM_GROUPS) {
    if (!existsSync(group.root)) continue;
    const entries = readdirSync(group.root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
      .map((entry) => {
        const packPath = join(group.root, entry.name, "pack.json");
        let manifestId: string | null = null;
        if (existsSync(packPath)) {
          try {
            const parsed = JSON.parse(readFileSync(packPath, "utf-8")) as Partial<SystemManifest>;
            if (typeof parsed.id === "string" && parsed.id.trim()) {
              manifestId = parsed.id;
            }
          } catch {
            // Fall back to directory slug ordering if pack.json is malformed
          }
        }
        return {
          slug: entry.name,
          manifestId,
        };
      })
      .sort((a, b) => {
        if (a.manifestId !== null && b.manifestId !== null) {
          const byId = a.manifestId.localeCompare(b.manifestId);
          if (byId !== 0) return byId;
        } else if (a.manifestId !== null) {
          return -1;
        } else if (b.manifestId !== null) {
          return 1;
        }
        return a.slug.localeCompare(b.slug);
      });

    for (const { slug } of entries) {
      collected.push({
        dirPath: join(group.root, slug),
        slug,
        expectedKind: group.kind,
      });
    }
  }

  return collected;
}

function readSystemPack(ref: SystemDirRef): LoadedSystemPack {
  const base = ref.dirPath;
  const manifest = JSON.parse(readFileSync(join(base, "pack.json"), "utf-8")) as SystemManifest;
  const skillMd = readFileSync(join(base, "SKILL.md"), "utf-8");
  const designMd = readFileSync(join(base, "DESIGN.md"), "utf-8");
  const tokensCss = readFileSync(join(base, "tokens.css"), "utf-8");
  const primitivesCode = readFileSync(join(base, "primitives.tsx"), "utf-8");

  const examples: Record<string, string> = {};
  for (const scene of manifest.scenes) {
    if (scene.id === "primitives") continue;
    const scenePath = join(base, scene.file);
    if (existsSync(scenePath)) {
      examples[scene.id] = readFileSync(scenePath, "utf-8");
    }
  }

  const companions: Record<string, string> = {};
  for (const fileName of COMPANION_FILES) {
    const companionPath = join(base, fileName);
    if (existsSync(companionPath)) {
      companions[fileName] = readFileSync(companionPath, "utf-8");
    }
  }

  return {
    pack: {
      manifest,
      skillMd,
      designMd,
      tokensCss,
      primitivesCode,
      examples,
    },
    companions,
  };
}

function collectSourceFilesRecursive(dir: string, skipDirNames: ReadonlySet<string>): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || skipDirNames.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFilesRecursive(full, skipDirNames));
    } else if (
      entry.isFile() &&
      /\.(?:tsx?|mts|cts|mjs|cjs|js|css|vue|html|json|md)$/.test(entry.name)
    ) {
      results.push(full);
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function computeGeneratorHash(): string {
  const hash = createHash("sha256");
  const sourcePaths: string[] = [
    join(ROOT, "scripts/build-registry.ts"),
    join(ROOT, "scripts/build-tokens.ts"),
    join(ROOT, "scripts/build-framework-core.ts"),
    join(ROOT, "scripts/build-progressive-docs.ts"),
    join(ROOT, "scripts/build-static-site-assets.ts"),
    join(ROOT, "scripts/site-meta.ts"),
    join(ROOT, "scripts/sync-fonts.ts"),
    ...collectSourceFilesRecursive(join(ROOT, "scripts/_shared"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "scripts/skill-cli"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "scripts/motion-audit-core"), new Set(["__tests__"])),
    join(ROOT, "scripts/tone-bundler.ts"),
    ...collectSourceFilesRecursive(join(ROOT, "docs/comparisons"), new Set()),
    join(ROOT, "apps/web/src/components/docs/catalog-index.ts"),
    ...collectSourceFilesRecursive(join(ROOT, "apps/web/src/components/docs/catalog"), new Set()),
    ...collectSourceFilesRecursive(
      join(ROOT, "packages/core/src"),
      new Set(["generated", "__tests__"])
    ),
    ...collectSourceFilesRecursive(join(ROOT, "packages/tokens/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "packages/css/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "packages/vanilla/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "packages/vue/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "packages/sdk/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(ROOT, "packages/json-render/src"), new Set(["__tests__"])),
    ...collectSourceFilesRecursive(join(TONE_DIR, "styles"), new Set()),
  ];

  for (const fullPath of sourcePaths) {
    if (!existsSync(fullPath)) continue;
    hash.update(`__src:${relative(ROOT, fullPath).replace(/\\/g, "/")}\n`);
    hash.update(readFileSync(fullPath));
  }

  return hash.digest("hex").slice(0, 16);
}

function computeSlugHash(generatorHash: string, loaded: LoadedSystemPack): string {
  const { pack: system, companions } = loaded;
  const hash = createHash("sha256");
  hash.update(`__gen:${generatorHash}\n`);
  hash.update(`__system:${system.manifest.kind}:${system.manifest.slug}\n`);
  hash.update(JSON.stringify(system.manifest));
  hash.update(system.skillMd);
  hash.update(system.designMd);
  hash.update(system.tokensCss);
  hash.update(system.primitivesCode);

  for (const key of Object.keys(system.examples).sort()) {
    hash.update(`__ex:${key}\n`);
    hash.update(system.examples[key]);
  }
  for (const fileName of Object.keys(companions).sort()) {
    hash.update(`__companion:${fileName}\n`);
    hash.update(companions[fileName]);
  }
  if (system.manifest.slug === "tone" && existsSync(TONE_MODULES_DIR)) {
    for (const modFile of listToneModuleFiles(TONE_MODULES_DIR)) {
      hash.update(`__tone_module:${modFile}\n`);
      hash.update(readFileSync(join(TONE_MODULES_DIR, modFile)));
    }
  }

  return hash.digest("hex").slice(0, 16);
}

function computeGlobalHash(generatorHash: string, slugHashes: Record<string, string>): string {
  const hash = createHash("sha256");
  hash.update(`__gen:${generatorHash}\n`);
  for (const slug of Object.keys(slugHashes).sort()) {
    hash.update(`${slug}:${slugHashes[slug]}\n`);
  }
  return hash.digest("hex").slice(0, 16);
}

function readPreviousSlugHashes(): Record<string, string> {
  if (!existsSync(SLUG_HASHES_PATH)) return {};
  try {
    const parsed = JSON.parse(readFileSync(SLUG_HASHES_PATH, "utf-8")) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // Corrupted manifest falls back to full rebuild
  }
  return {};
}

function slugOutputsComplete(loaded: LoadedSystemPack): boolean {
  const { pack: system, companions } = loaded;
  const slugDir = join(PUBLIC_PACKS_DIR, system.manifest.slug);
  const requiredFiles = [
    "pack.json",
    "SKILL.md",
    "DESIGN.md",
    "tokens.css",
    "tailwind-v4.css",
    "shadcn-theme.css",
    "tokens.json",
    "figma-variables.json",
    "primitives.tsx",
    ...Object.keys(companions),
  ];

  for (const file of requiredFiles) {
    if (!existsSync(join(slugDir, file))) return false;
  }
  if (system.manifest.slug === "tone") {
    if (!existsSync(join(slugDir, "tokens/index.json"))) return false;
    for (const sliceId of TONE_TOKEN_SLICE_IDS) {
      if (
        !existsSync(join(slugDir, `tokens/${sliceId}.css`)) ||
        !existsSync(join(slugDir, `tokens/${sliceId}.json`))
      ) {
        return false;
      }
    }
    if (!existsSync(join(slugDir, "styles/index.json"))) return false;
    for (const styleSpec of TONE_STYLE_SLICE_SPECS) {
      if (!existsSync(join(slugDir, `styles/${styleSpec.file}`))) return false;
    }
  }
  for (const scene of system.manifest.scenes) {
    if (scene.id === "primitives") continue;
    if (system.examples[scene.id] && !existsSync(join(slugDir, scene.file))) {
      return false;
    }
  }
  for (const staleFile of STALE_PACK_FILES) {
    if (existsSync(join(slugDir, staleFile))) return false;
  }

  return true;
}

function toneRegistryOutputsComplete(): boolean {
  const toneRegDir = join(PUBLIC_REGISTRY_DIR, "tone");
  for (const regFile of TONE_REGISTRY_FILES) {
    if (!existsSync(join(toneRegDir, regFile))) return false;
  }
  for (const libFile of [
    ...TONE_CORE_MODULES.filter((m) => m.isLib).map((m) => `${m.item}.json`),
    "slug-index.json",
  ]) {
    if (!existsSync(join(toneRegDir, libFile))) return false;
  }
  const toneDocsDir = join(toneRegDir, "docs");
  if (!existsSync(join(toneDocsDir, "base.md"))) return false;
  for (const uiName of listToneUiComponentNames(TONE_MODULES_DIR)) {
    if (!existsSync(join(toneRegDir, `${uiName}.json`))) return false;
    if (!existsSync(join(toneDocsDir, `${uiName}.md`))) return false;
  }
  const toneNativeDir = join(toneRegDir, "native");
  for (const nativeFile of TONE_NATIVE_FILES) {
    if (!existsSync(join(toneNativeDir, nativeFile))) return false;
  }
  let manifestSlugs: string[] = listToneUiComponentNames(TONE_MODULES_DIR);
  const manifestPath = join(toneRegDir, "manifest.json");
  if (!existsSync(manifestPath)) return false;
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf-8")) as {
      items?: Record<string, unknown>;
    };
    if (parsed.items && typeof parsed.items === "object") {
      manifestSlugs = Object.keys(parsed.items);
      for (const slug of manifestSlugs) {
        if (!existsSync(join(toneRegDir, `${slug}.json`))) return false;
        if (!existsSync(join(toneDocsDir, `${slug}.md`))) return false;
      }
    }
  } catch {
    return false;
  }
  if (!progressiveDocsOutputsComplete(toneRegDir, manifestSlugs)) return false;
  return true;
}

function outputsComplete(loadedSystems: LoadedSystemPack[]): boolean {
  const requiredGenerated = [join(OUT_DIR, "gallery-index.ts"), join(OUT_DIR, "manifest-index.ts")];
  if (requiredGenerated.some((p) => !existsSync(p))) return false;
  if (existsSync(join(OUT_DIR, "catalog.ts"))) return false;
  if (loadedSystems.length === 0) return true;

  for (const loaded of loadedSystems) {
    if (!slugOutputsComplete(loaded)) return false;
  }

  if (
    loadedSystems.some((s) => s.pack.manifest.slug === "tone") &&
    (!toneRegistryOutputsComplete() ||
      !frameworkCoreOutputsComplete({
        rootDir: ROOT,
        publicPacksDir: PUBLIC_PACKS_DIR,
        publicRegistryDir: PUBLIC_REGISTRY_DIR,
        canonicalOrigin: CANONICAL_ORIGIN,
      }) ||
      !staticSiteAssetsComplete({
        rootDir: ROOT,
        publicDir: PUBLIC_DIR,
        publicPacksDir: PUBLIC_PACKS_DIR,
        publicRegistryDir: PUBLIC_REGISTRY_DIR,
      }))
  ) {
    return false;
  }

  return true;
}

function compactTypeText(raw: string, maxLen = 96): string {
  const single = raw.replace(/\s+/g, " ").trim();
  // Preserve complete string-literal union enums (e.g. Button variants, icon names, code languages).
  if (/^["'][^"']+["']\s*\|/.test(single)) {
    return single;
  }
  if (single.length <= maxLen) return single;
  return `${single.slice(0, maxLen - 1).trimEnd()}…`;
}

function extractLeadingJsDoc(node: ts.Node, sf: ts.SourceFile): string {
  const fullText = sf.getFullText();
  const ranges = ts.getLeadingCommentRanges(fullText, node.getFullStart());
  if (!ranges || ranges.length === 0) return "";
  const last = ranges[ranges.length - 1];
  const raw = fullText.slice(last.pos, last.end);
  if (!raw.startsWith("/**")) return "";
  const lines = raw
    .replace(/^\/\*\*/, "")
    .replace(/\*\/$/, "")
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, "").trim())
    .filter((line) => line && !line.startsWith("@"));
  return lines.join(" ").slice(0, 180);
}

function hasExportModifier(node: ts.Node): boolean {
  if (!ts.canHaveModifiers(node)) return false;
  const mods = ts.getModifiers(node);
  return Boolean(mods?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
}

function hasDefaultModifier(node: ts.Node): boolean {
  if (!ts.canHaveModifiers(node)) return false;
  const mods = ts.getModifiers(node);
  return Boolean(mods?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword));
}

const COMMON_PROP_DESCRIPTIONS: Readonly<Record<string, string>> = {
  className: "Optional extra CSS classes merged last via toneCn.",
  rootClassName: "Optional CSS classes applied to the outermost wrapper element.",
  style: "Optional inline CSS styles forwarded to the root element.",
  children: "Child elements or render content.",
  ref: "Forwarded React ref to the underlying DOM node.",
  id: "Unique HTML id attribute for accessibility and label binding.",
  name: "Form field name attribute submitted with form data.",
  variant: "Visual surface or emphasis variant constrained by Tone UI charter.",
  size: "Control or display size step aligned with Tone UI density.",
  tone: "Semantic color tone (neutral, accent, info, success, warning, destructive, ai).",
  disabled: "Disables interaction and applies non-interactive styling.",
  loading: "Displays width-locked loading indicator and prevents duplicate triggers.",
  open: "Controlled open state.",
  defaultOpen: "Initial uncontrolled open state.",
  onOpenChange: "Callback invoked when open state changes.",
  onClose: "Callback invoked when the overlay is dismissed.",
  value: "Controlled active value.",
  defaultValue: "Initial uncontrolled value.",
  onChange: "Callback invoked when the value changes.",
  onValueChange: "Callback invoked with the next selected value.",
  checked: "Controlled checked state.",
  defaultChecked: "Initial uncontrolled checked state.",
  onCheckedChange: "Callback invoked when checked state toggles.",
  indeterminate: "Renders the mixed/indeterminate checkbox state.",
  placeholder: "Placeholder text shown when the input is empty.",
  label: "Accessible visible label text or element.",
  description: "Concise supporting description text.",
  hint: "Optional short formatting or field hint.",
  error: "Validation error message or invalid boolean state.",
  invalid: "Marks the control as aria-invalid with error styling.",
  required: "Marks the field as required for form validation.",
  optionalLabel: "Custom label shown next to non-required fields.",
  readOnly: "Prevents editing while keeping the value selectable and focusable.",
  locale: 'Display language locale ("zh" | "en").',
  sound: "Enables opt-in Web Audio tactile micro-acoustic feedback when audio is active.",
  haptic: "Enables subtle vibration feedback on supported touch devices.",
  render: "Base UI polymorphic render element (replaces legacy Radix asChild).",
  ariaLabel: "Accessible aria-label string for assistive technologies.",
  "aria-label": "Accessible aria-label string for assistive technologies.",
  "aria-invalid": "ARIA invalid state propagated to assistive technologies.",
  "aria-describedby": "ID reference(s) describing this control for screen readers.",
  title: "Primary heading or dialog/card title.",
  subtitle: "Optional concise secondary heading.",
  header: "Custom header slot content.",
  footer: "Custom footer slot content (e.g. dialog actions).",
  actions: "Action controls rendered in the header or toolbar slot.",
  action: "Primary call-to-action element.",
  icon: "Optional 1.5px optical linear icon element.",
  leadingIcon: "Icon rendered before the primary label or input value.",
  trailing: "Trailing element or adornment inside the control.",
  startAdornment: "Leading prefix slot inside the input container.",
  endAdornment: "Trailing suffix slot inside the input container.",
  clearable: "Shows an inline clear button when the field has a value.",
  onClear: "Callback invoked when the clear button is triggered.",
  togglePassword: "Adds a show/hide visibility toggle for password inputs.",
  showCount: "Displays a live tabular character counter.",
  items: "Collection of structured items rendered by the component.",
  options: "Selectable option descriptors.",
  groups: "Grouped navigation or option sections.",
  data: "Row records rendered by the table or chart.",
  columns: "Column definitions for header, sorting, and cell rendering.",
  getRowId: "Returns a stable unique string ID for each row.",
  orientation: 'Layout axis ("horizontal" | "vertical").',
  align: "Cross-axis alignment relative to the anchor or container.",
  side: "Preferred popup placement side relative to its trigger.",
  placement: "Preferred overlay placement relative to its anchor.",
  sideOffset: "Pixel gap between the anchor element and floating popup.",
  alignOffset: "Pixel offset along the alignment axis.",
  maxWidth: "Maximum container width preset.",
  mobileSheet: "Automatically adapts the popup into a bottom sheet on mobile viewports.",
  forceMobileSheet: "Forces bottom sheet presentation regardless of viewport width.",
  mobileTitle: "Header title displayed when rendered as a mobile bottom sheet.",
  closeOnEscape: "Closes the overlay when pressing Escape.",
  closeOnBackdropClick: "Closes the modal when clicking the backdrop.",
  onConfirm: "Callback invoked when the user confirms the action.",
  onCancel: "Callback invoked when the user cancels.",
  onSelect: "Callback invoked when an item is selected.",
  onClick: "Click event handler.",
  onDismiss: "Callback invoked when the notice or banner is dismissed.",
  dismissible: "Displays a close button to dismiss the notice.",
  href: "Destination URL when rendered as a link.",
  target: "Browsing context target for links (e.g. _blank).",
  rel: "Link relationship attribute (e.g. noopener noreferrer).",
  bordered: "Toggles the hairline border separator.",
  collapsed: "Controlled collapsed state.",
  defaultCollapsed: "Initial uncontrolled collapsed state.",
  collapsible: "Allows the section or panel to expand and collapse.",
  keepMounted: "Keeps hidden tab or disclosure content mounted in the DOM.",
  min: "Minimum numeric or date boundary.",
  max: "Maximum numeric or date boundary.",
  step: "Numeric increment step.",
  count: "Numeric count displayed by the indicator.",
  status: "Current lifecycle or semantic state.",
  badge: "Optional compact metadata badge or counter.",
  emptyTitle: "Primary heading shown when no items match.",
  emptyDescription: "Concise factual line shown in the empty state.",
  selectable: "Enables row or item selection.",
  pageSize: "Number of rows displayed per page.",
  page: "Controlled 1-based current page index.",
  totalCount: "Total record count for server-side pagination.",
  onPageChange: "Callback invoked when navigating to another page.",
  searchKeys: "Row fields searched by the built-in filter input.",
  searchPlaceholder: "Placeholder text for the built-in search field.",
  destructive: "Applies destructive semantic styling for irreversible actions.",
  confirmLabel: "Label for the confirmation action button.",
  cancelLabel: "Label for the cancel button.",
  message: "Primary body message explaining the prompt or impact.",
  prefix: "Text or symbol prepended before the formatted value.",
  suffix: "Text or unit appended after the formatted value.",
  decimals: "Number of decimal places formatted with tabular numerals.",
  delta: "Formatted trend delta string (e.g. +12.4%).",
  deltaTone: "Semantic tone for the trend delta indicator.",
  sparkline: "Numeric series rendered as an inline sparkline.",
  tier: 'Overlay glass tier ("bar" | "floating").',
  surface: "Surface rendering mode.",
  radius: "Apple G² continuous corner radius step.",
  interactive: "Enables hover/press tactile elevation response.",
  role: "WAI-ARIA role attribute.",
  htmlFor: "Associates the label with a specific control id.",
  controlId: "Explicit id passed to the nested form control.",
  src: "Image or media source URL.",
  alt: "Alternative text describing the image.",
  fallback: "Fallback initials or element shown when media is unavailable.",
  activeId: "ID of the currently active navigation item.",
  breadcrumb: "Optional breadcrumb trail rendered above the page title.",
  meta: "Inline metadata slot rendered beside the title.",
  sidebar: "Sidebar navigation slot content.",
  inspector: "Optional right-hand inspector drawer/panel content.",
  sticky: "Pins the bar or header to the viewport edge while scrolling.",
  delay: "Delay in milliseconds before opening.",
  colSpan: "Number of table columns spanned by the cell.",
  rowSpan: "Number of table rows spanned by the cell.",
  htmlSize: "Native HTML size attribute forwarded to the underlying input.",
  swapKey: "Key that triggers a crisp cross-fade swap transition when changed.",
  multiple: "Allows selecting multiple values or files.",
  accept: "Accepted MIME types or file extensions.",
  maxSize: "Maximum allowed file size in bytes.",
  maxFiles: "Maximum number of files allowed.",
  ratio: "Aspect ratio (width / height, e.g. 16 / 9).",
};

function extractTrailingLineComment(node: ts.Node, sf: ts.SourceFile): string {
  const fullText = sf.getFullText();
  const ranges = ts.getTrailingCommentRanges(fullText, node.getEnd());
  if (!ranges || ranges.length === 0) return "";
  const raw = fullText.slice(ranges[0]!.pos, ranges[0]!.end);
  if (raw.startsWith("//")) {
    return raw
      .replace(/^\/\/\s*/, "")
      .trim()
      .slice(0, 140);
  }
  if (raw.startsWith("/*")) {
    return raw
      .replace(/^\/\*\*?/, "")
      .replace(/\*\/$/, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 140);
  }
  return "";
}

function isSimpleLiteralUnionNode(
  node: ts.TypeNode,
  aliasNodes: ReadonlyMap<string, ts.TypeNode>,
  visiting = new Set<string>()
): boolean {
  if (ts.isParenthesizedTypeNode(node)) {
    return isSimpleLiteralUnionNode(node.type, aliasNodes, visiting);
  }
  if (ts.isLiteralTypeNode(node)) {
    return (
      ts.isStringLiteral(node.literal) ||
      ts.isNumericLiteral(node.literal) ||
      node.literal.kind === ts.SyntaxKind.TrueKeyword ||
      node.literal.kind === ts.SyntaxKind.FalseKeyword
    );
  }
  if (ts.isUnionTypeNode(node)) {
    return node.types.every((t) => isSimpleLiteralUnionNode(t, aliasNodes, visiting));
  }
  if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
    const name = node.typeName.getText();
    if (visiting.has(name)) return false;
    const target = aliasNodes.get(name);
    if (!target) return false;
    const next = new Set(visiting);
    next.add(name);
    return isSimpleLiteralUnionNode(target, aliasNodes, next);
  }
  return false;
}

function expandLiteralUnionText(
  node: ts.TypeNode,
  sf: ts.SourceFile,
  aliasNodes: ReadonlyMap<string, ts.TypeNode>,
  visiting = new Set<string>()
): string {
  if (ts.isParenthesizedTypeNode(node)) {
    return expandLiteralUnionText(node.type, sf, aliasNodes, visiting);
  }
  if (ts.isUnionTypeNode(node)) {
    return node.types.map((t) => expandLiteralUnionText(t, sf, aliasNodes, visiting)).join(" | ");
  }
  if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
    const name = node.typeName.getText(sf);
    if (!visiting.has(name)) {
      const target = aliasNodes.get(name);
      if (target && isSimpleLiteralUnionNode(target, aliasNodes, visiting)) {
        const next = new Set(visiting);
        next.add(name);
        return expandLiteralUnionText(target, sf, aliasNodes, next);
      }
    }
  }
  return node.getText(sf);
}

function resolvePropTypeText(
  typeNode: ts.TypeNode | undefined,
  sf: ts.SourceFile,
  literalUnionMap?: ReadonlyMap<string, string>
): string {
  if (!typeNode) return "unknown";
  const raw = compactTypeText(typeNode.getText(sf), 120);
  if (!literalUnionMap || literalUnionMap.size === 0) return raw;
  if (ts.isTypeReferenceNode(typeNode) && !typeNode.typeArguments) {
    const expanded = literalUnionMap.get(typeNode.typeName.getText(sf));
    if (expanded) return compactTypeText(expanded, 120);
  }
  if (ts.isUnionTypeNode(typeNode)) {
    let changed = false;
    const parts = typeNode.types.map((part) => {
      if (ts.isTypeReferenceNode(part) && !part.typeArguments) {
        const expanded = literalUnionMap.get(part.typeName.getText(sf));
        if (expanded) {
          changed = true;
          return expanded;
        }
      }
      return part.getText(sf);
    });
    if (changed) return compactTypeText(parts.join(" | "), 120);
  }
  return raw;
}

function extractPropsFromTypeMembers(
  members: ts.NodeArray<ts.TypeElement>,
  sf: ts.SourceFile,
  literalUnionMap?: ReadonlyMap<string, string>
): ParsedPropSpec[] {
  const props: ParsedPropSpec[] = [];
  for (const member of members) {
    if (!ts.isPropertySignature(member) || !member.name) continue;
    const propName = member.name.getText(sf).replace(/^["']|["']$/g, "");
    if (!propName || propName.startsWith("_")) continue;
    const jsDoc =
      extractLeadingJsDoc(member, sf) ||
      extractTrailingLineComment(member, sf) ||
      COMMON_PROP_DESCRIPTIONS[propName] ||
      "";
    props.push({
      name: propName,
      type: resolvePropTypeText(member.type, sf, literalUnionMap),
      ...(member.questionToken ? {} : { required: true }),
      ...(jsDoc ? { description: jsDoc } : {}),
    });
    if (props.length >= MAX_PROPS_PER_COMPONENT) break;
  }
  return props;
}

interface ParentTypeRef {
  name: string;
  omitKeys?: Set<string>;
}

function extractStringLiteralKeys(typeNode: ts.TypeNode | undefined): Set<string> {
  const keys = new Set<string>();
  if (!typeNode) return keys;
  if (ts.isLiteralTypeNode(typeNode) && ts.isStringLiteral(typeNode.literal)) {
    keys.add(typeNode.literal.text);
  } else if (ts.isUnionTypeNode(typeNode)) {
    for (const item of typeNode.types) {
      if (ts.isLiteralTypeNode(item) && ts.isStringLiteral(item.literal)) {
        keys.add(item.literal.text);
      }
    }
  }
  return keys;
}

function extractParentRefFromTypeNode(
  typeNode: ts.TypeNode,
  sf: ts.SourceFile
): ParentTypeRef | null {
  if (!ts.isTypeReferenceNode(typeNode)) return null;
  const name = typeNode.typeName.getText(sf);
  if (name === "Omit" && typeNode.typeArguments && typeNode.typeArguments.length >= 2) {
    const baseArg = typeNode.typeArguments[0];
    if (ts.isTypeReferenceNode(baseArg)) {
      return {
        name: baseArg.typeName.getText(sf),
        omitKeys: extractStringLiteralKeys(typeNode.typeArguments[1]),
      };
    }
    return null;
  }
  return { name };
}

function extractParentRefFromExpr(
  expr: ts.ExpressionWithTypeArguments,
  sf: ts.SourceFile
): ParentTypeRef | null {
  const name = expr.expression.getText(sf);
  if (name === "Omit" && expr.typeArguments && expr.typeArguments.length >= 2) {
    const baseArg = expr.typeArguments[0];
    if (ts.isTypeReferenceNode(baseArg)) {
      return {
        name: baseArg.typeName.getText(sf),
        omitKeys: extractStringLiteralKeys(expr.typeArguments[1]),
      };
    }
    return null;
  }
  return { name };
}

function mergePropsUnique(lists: ReadonlyArray<ReadonlyArray<ParsedPropSpec>>): ParsedPropSpec[] {
  const merged: ParsedPropSpec[] = [];
  const seen = new Set<string>();
  for (const list of lists) {
    for (const prop of list) {
      if (seen.has(prop.name)) continue;
      seen.add(prop.name);
      merged.push(prop);
      if (merged.length >= MAX_PROPS_PER_COMPONENT) return merged;
    }
  }
  return merged;
}

function extractDefaultPropsFromParam(
  param: ts.ParameterDeclaration | undefined,
  sf: ts.SourceFile
): Map<string, string> {
  const defaults = new Map<string, string>();
  if (!param || !ts.isObjectBindingPattern(param.name)) return defaults;
  for (const el of param.name.elements) {
    if (!el.initializer) continue;
    const key = (el.propertyName ?? el.name).getText(sf);
    const val = compactTypeText(el.initializer.getText(sf), 40);
    defaults.set(key, val);
  }
  return defaults;
}

function classifyExportedSymbol(
  name: string,
  source: ToneManifestSourceFile
): { kind: ParsedComponentSpec["kind"]; category: string } {
  if (source === "blocks.tsx") {
    return { kind: "component", category: "blocks" };
  }
  if (name === "ToneIcon" || /^ToneIcon[A-Z]/.test(name) || name === "ToneAnimatedIcon") {
    return { kind: "icon", category: "icons" };
  }
  if (
    name === "TONE_ANIMATED_ICONS" ||
    name === "TONE_ICON_STROKE" ||
    name === "TONE_ICON_SIZES" ||
    name === "TONE_NATIVE_ICON_MAP"
  ) {
    return { kind: "constant", category: "icons" };
  }
  if (/^use[A-Z]/.test(name)) {
    if (/Toast/.test(name)) return { kind: "hook", category: "feedback" };
    if (/Field/.test(name)) return { kind: "hook", category: "forms" };
    if (/MediaQuery|IsMobile|VisualViewport/.test(name))
      return { kind: "hook", category: "mobile" };
    if (/Glass|Liquid/.test(name)) return { kind: "hook", category: "glass" };
    if (/Shortcut|Sound/.test(name)) return { kind: "hook", category: "utilities" };
    if (/Dialog|Modal|Floating|Portal/.test(name)) return { kind: "hook", category: "overlays" };
    if (/Presence|Motion|Sliding|Reduced/.test(name)) return { kind: "hook", category: "motion" };
    return { kind: "hook", category: "utilities" };
  }
  if (name.startsWith("TONE_") || name.startsWith("DEFAULT_TONE_")) {
    if (/SPRING|EASE|DUR|MOTION|PRESET_MOTION/.test(name)) {
      return { kind: "motion", category: "motion" };
    }
    if (/GLASS|LIQUID/.test(name)) {
      return { kind: "constant", category: "glass" };
    }
    if (/ACCENT|RADIUS|DENSITY|SURFACE|THEME|KNOB|RECIPE/.test(name)) {
      return { kind: "constant", category: "theming" };
    }
    return { kind: "constant", category: "utilities" };
  }
  if (
    name === "cn" ||
    /^(toneCn|toneToast|toneGatherPage|toneLeanPage|tonePullPage|toneSweepPage|getToneLiquidEngine|isToneLiquidOpticsRestricted|stepToneSpring|getToneTheme|buildToneTheme|buildToneRegistry|formatTone|triggerTone|isToneSound|setToneSound|resolveToneGlass)/.test(
      name
    )
  ) {
    if (name === "toneToast") return { kind: "utility", category: "feedback" };
    if (/Glass|Liquid|Sweep|Gather|Lean|Pull|Spring/.test(name))
      return { kind: "utility", category: "glass" };
    if (/Theme|Registry/.test(name)) return { kind: "utility", category: "theming" };
    return { kind: "utility", category: "utilities" };
  }
  if (/^[a-z]/.test(name)) {
    if (/Form|Field/.test(name)) return { kind: "utility", category: "forms" };
    if (/Menu|Portal|Dialog|Overlay/.test(name)) return { kind: "utility", category: "overlays" };
    if (/Motion|Transition|Nav/.test(name)) return { kind: "utility", category: "motion" };
    return { kind: "utility", category: "utilities" };
  }
  if (name.endsWith("Context")) {
    return { kind: "constant", category: name.includes("Glass") ? "glass" : "utilities" };
  }
  if (/Provider$|MotionRoot$|Toaster$/.test(name)) {
    if (/Motion/.test(name)) return { kind: "provider", category: "motion" };
    if (/Portal|Tooltip/.test(name)) return { kind: "provider", category: "overlays" };
    if (/Toaster/.test(name)) return { kind: "provider", category: "feedback" };
    return { kind: "provider", category: "utilities" };
  }
  if (/(Glass|Liquid|SlideToConfirm|FloatingDock|ScrollHeader|ProgressiveBlur)/.test(name)) {
    return { kind: "component", category: "glass" };
  }
  if (/(FluidTray|DynamicPill|SelectionToolbar)/.test(name)) {
    return { kind: "component", category: "fluid" };
  }
  if (
    /(EditorialHero|EditorialSection|IndexedList|FeatureStage|DirectoryHeader|DirectoryBar|ShowcaseCard|ActionTile|Marquee|SlashMenu|AnnotationThread|DocumentHeader|BookmarkCard)/.test(
      name
    )
  ) {
    return { kind: "component", category: "editorial" };
  }
  if (
    /(MobileHeader|BottomTabBar|ActionSheet|SwipeRow|PullRefresh|DesktopTitlebar|WheelPicker|MobileNavStack|MobileSearchBar|IndexBar|InfiniteScroll|NumberKeyboard|ListGroup|ListCell|StickyActionBar)/.test(
      name
    )
  ) {
    return { kind: "component", category: "mobile" };
  }
  if (/(AppShell|PageHeader|SettingsSection)/.test(name)) {
    return { kind: "component", category: "shells" };
  }
  if (/(Chart|Sparkline|Heatmap|BreakdownBar|Funnel|RadialGauge|ChartSync|ChartCard)/.test(name)) {
    return { kind: "component", category: "charts" };
  }
  if (
    /(Prompt|Chat|ToolTrace|ToolCall|Thinking|Approval|Reasoning|Citation|SourcesBar|DiffViewer|AgentTree|AgentGraph|TokenMeter|ContextTray|AgentPlan|ArtifactCanvas|ModelSwitcher|StreamMarkdown|InlineReview)/.test(
      name
    )
  ) {
    return { kind: "component", category: "ai-workbench" };
  }
  if (/(ThemeKnob|DensityToggle|FontSizeControl)/.test(name)) {
    return { kind: "component", category: "theming" };
  }
  if (
    /(Presence|Reveal|TransitionPanel|AnimatedBar|AnimatedList|AnimatedItem|HoverHighlight|MorphCard|TextMorph|RollingNumber)/.test(
      name
    )
  ) {
    return { kind: "motion", category: "motion" };
  }
  if (
    /(PropertyInspector|MasterDetail|NotificationCenter|ActivityFeed|KanbanBoard|PermissionMatrix|ApiKeyList|PricingTable)/.test(
      name
    )
  ) {
    return { kind: "component", category: "patterns" };
  }
  if (
    /(Dialog|Sheet|Drawer|Dropdown|Popover|Tooltip|HoverCard|ContextMenu|Portal|FloatingBar|Command)/.test(
      name
    )
  ) {
    return { kind: "component", category: "overlays" };
  }
  if (
    /(Button|SplitButton|Input|InlineEdit|Textarea|Select|TreeSelect|Cascader|Combobox|Checkbox|Switch|Radio|Slider|Otp|TagInput|DatePicker|DateRange|TimePicker|DateTimePicker|MentionInput|ColorPicker|Rating|ShortcutRecorder|FileDropzone|Field|FilterBar|Label|Form|Fieldset|NumberField|Toggle|Calendar)/.test(
      name
    )
  ) {
    return { kind: "component", category: "forms" };
  }
  if (
    /(Tabs|Segmented|SidebarNav|Breadcrumb|Pagination|Stepper|Accordion|Collapsible|TreeView|SplitPane|ShortcutSheet|NavigationMenu|Menubar|Toolbar|Toc)/.test(
      name
    )
  ) {
    return { kind: "component", category: "navigation" };
  }
  if (
    /(Alert|Badge|Progress|ProgressRing|Skeleton|EmptyState|EmptyIllustration|StatusView|Spinner|Meter|Banner|Callout)/.test(
      name
    )
  ) {
    return { kind: "component", category: "feedback" };
  }
  if (
    /(Card|Kpi|DataTable|VirtualDataGrid|Table|Descriptions|ScrollArea|AspectRatio|Avatar|Timeline|CodeBlock|Kbd|Separator|Mark|SealDot|Prose|Lightbox|ImageCompare|Carousel)/.test(
      name
    )
  ) {
    return { kind: "component", category: "data-display" };
  }
  return {
    kind: /^[A-Z]/.test(name) ? "component" : "utility",
    category:
      source === "extensions.tsx"
        ? "patterns"
        : source === "ai-stream.tsx"
          ? "ai-workbench"
          : "data-display",
  };
}

function extractExportedSymbolNames(code: string, filename: string): Set<string> {
  const sf = ts.createSourceFile(filename, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = new Set<string>();
  for (const stmt of sf.statements) {
    if (!hasExportModifier(stmt) || hasDefaultModifier(stmt)) continue;
    if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      names.add(stmt.name.text);
    } else if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) names.add(decl.name.text);
      }
    }
  }
  return names;
}

function extractComponentsFromSource(
  code: string,
  source: ToneManifestSourceFile,
  defaultRegistryItem: ToneRegistryItemName,
  modularExportMap?: ReadonlyMap<string, ToneRegistryItemName>
): ParsedComponentSpec[] {
  const sf = ts.createSourceFile(source, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const ownPropsMap = new Map<string, ParsedPropSpec[]>();
  const parentRefsMap = new Map<string, ParentTypeRef[]>();
  const rawTypeAliasNodes = new Map<string, ts.TypeNode>();
  for (const stmt of sf.statements) {
    if (ts.isTypeAliasDeclaration(stmt) && !stmt.typeParameters) {
      rawTypeAliasNodes.set(stmt.name.text, stmt.type);
    }
  }
  const literalUnionMap = new Map<string, string>();
  for (const [aliasName, typeNode] of rawTypeAliasNodes) {
    if (isSimpleLiteralUnionNode(typeNode, rawTypeAliasNodes)) {
      const expanded = compactTypeText(
        expandLiteralUnionText(typeNode, sf, rawTypeAliasNodes),
        120
      );
      if (expanded && expanded !== aliasName) {
        literalUnionMap.set(aliasName, expanded);
      }
    }
  }

  // Pass 1a: collect interface and type alias own prop definitions & named parent references
  for (const stmt of sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      ownPropsMap.set(name, extractPropsFromTypeMembers(stmt.members, sf, literalUnionMap));
      const parents: ParentTypeRef[] = [];
      for (const clause of stmt.heritageClauses ?? []) {
        if (clause.token !== ts.SyntaxKind.ExtendsKeyword) continue;
        for (const expr of clause.types) {
          const ref = extractParentRefFromExpr(expr, sf);
          if (ref) parents.push(ref);
        }
      }
      if (parents.length > 0) {
        parentRefsMap.set(name, parents);
      }
    } else if (ts.isTypeAliasDeclaration(stmt)) {
      const name = stmt.name.text;
      if (ts.isTypeLiteralNode(stmt.type)) {
        ownPropsMap.set(name, extractPropsFromTypeMembers(stmt.type.members, sf, literalUnionMap));
      } else if (ts.isTypeReferenceNode(stmt.type)) {
        const ref = extractParentRefFromTypeNode(stmt.type, sf);
        if (ref) {
          ownPropsMap.set(name, []);
          parentRefsMap.set(name, [ref]);
        }
      } else if (ts.isIntersectionTypeNode(stmt.type)) {
        const own: ParsedPropSpec[] = [];
        const parents: ParentTypeRef[] = [];
        for (const t of stmt.type.types) {
          if (ts.isTypeLiteralNode(t)) {
            own.push(...extractPropsFromTypeMembers(t.members, sf, literalUnionMap));
          } else if (ts.isTypeReferenceNode(t)) {
            const ref = extractParentRefFromTypeNode(t, sf);
            if (ref) parents.push(ref);
          }
        }
        if (own.length > 0 || parents.length > 0) {
          ownPropsMap.set(name, own.slice(0, MAX_PROPS_PER_COMPONENT));
          if (parents.length > 0) parentRefsMap.set(name, parents);
        }
      }
    }
  }

  // Pass 1b: recursively resolve named extends / intersection parent interfaces
  const resolvedPropsCache = new Map<string, ParsedPropSpec[]>();
  const resolveNamedTypeProps = (
    typeName: string,
    visiting = new Set<string>()
  ): ParsedPropSpec[] => {
    const cached = resolvedPropsCache.get(typeName);
    if (cached) return cached;
    if (visiting.has(typeName)) return [];
    if (!ownPropsMap.has(typeName) && !parentRefsMap.has(typeName)) return [];

    const nextVisiting = new Set(visiting);
    nextVisiting.add(typeName);

    const own = ownPropsMap.get(typeName) ?? [];
    const inheritedLists: ParsedPropSpec[][] = [];
    for (const parent of parentRefsMap.get(typeName) ?? []) {
      const parentProps = resolveNamedTypeProps(parent.name, nextVisiting);
      if (parentProps.length > 0) {
        inheritedLists.push(
          parent.omitKeys && parent.omitKeys.size > 0
            ? parentProps.filter((p) => !parent.omitKeys!.has(p.name))
            : parentProps
        );
      }
    }

    const resolved = mergePropsUnique([own, ...inheritedLists]);
    resolvedPropsCache.set(typeName, resolved);
    return resolved;
  };

  const resolveHtmlPassThroughProps = (
    typeName: string | undefined,
    visiting = new Set<string>()
  ): ParsedPropSpec[] => {
    if (!typeName || visiting.has(typeName)) return [];
    const nextVisiting = new Set(visiting);
    nextVisiting.add(typeName);

    const baseHtmlProps: ParsedPropSpec[] = [
      { name: "className", type: "string", description: COMMON_PROP_DESCRIPTIONS.className },
      { name: "style", type: "React.CSSProperties", description: COMMON_PROP_DESCRIPTIONS.style },
      { name: "children", type: "React.ReactNode", description: COMMON_PROP_DESCRIPTIONS.children },
    ];
    if (typeName === "React.AnchorHTMLAttributes" || typeName === "AnchorHTMLAttributes") {
      return [
        { name: "href", type: "string", description: COMMON_PROP_DESCRIPTIONS.href },
        { name: "target", type: "string", description: COMMON_PROP_DESCRIPTIONS.target },
        { name: "rel", type: "string", description: COMMON_PROP_DESCRIPTIONS.rel },
        ...baseHtmlProps,
      ];
    }
    if (
      typeName === "React.TdHTMLAttributes" ||
      typeName === "TdHTMLAttributes" ||
      typeName === "React.ThHTMLAttributes" ||
      typeName === "ThHTMLAttributes"
    ) {
      return [
        { name: "colSpan", type: "number", description: COMMON_PROP_DESCRIPTIONS.colSpan },
        { name: "rowSpan", type: "number", description: COMMON_PROP_DESCRIPTIONS.rowSpan },
        ...baseHtmlProps,
      ];
    }
    if (
      /^(?:React\.)?(?:HTMLAttributes|TableHTMLAttributes|ButtonHTMLAttributes|InputHTMLAttributes|TextareaHTMLAttributes|LabelHTMLAttributes|FormHTMLAttributes|FieldsetHTMLAttributes)$/.test(
        typeName
      )
    ) {
      return baseHtmlProps;
    }
    for (const parent of parentRefsMap.get(typeName) ?? []) {
      const inherited = resolveHtmlPassThroughProps(parent.name, nextVisiting);
      if (inherited.length > 0) {
        return parent.omitKeys && parent.omitKeys.size > 0
          ? inherited.filter((p) => !parent.omitKeys!.has(p.name))
          : inherited;
      }
    }
    return [];
  };

  // Pass 1c: index local (non-exported) function declarations so `React.forwardRef(InnerFn)` can inherit defaults/props
  const localFnMap = new Map<string, ts.FunctionDeclaration>();
  for (const stmt of sf.statements) {
    if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      localFnMap.set(stmt.name.text, stmt);
    }
  }

  const resolveTypeNodeProps = (
    typeNode: ts.TypeNode
  ): { propsType?: string; props: ParsedPropSpec[] } => {
    if (ts.isTypeReferenceNode(typeNode)) {
      const ref = extractParentRefFromTypeNode(typeNode, sf);
      if (!ref) return { props: [] };
      const baseProps = resolveNamedTypeProps(ref.name);
      const filtered =
        ref.omitKeys && ref.omitKeys.size > 0
          ? baseProps.filter((p) => !ref.omitKeys!.has(p.name))
          : baseProps;
      if (filtered.length > 0) {
        return { propsType: ref.name, props: filtered };
      }
      const htmlFallback = resolveHtmlPassThroughProps(ref.name);
      const filteredHtml =
        ref.omitKeys && ref.omitKeys.size > 0
          ? htmlFallback.filter((p) => !ref.omitKeys!.has(p.name))
          : htmlFallback;
      return { propsType: ref.name, props: filteredHtml };
    }
    if (ts.isTypeLiteralNode(typeNode)) {
      return { props: extractPropsFromTypeMembers(typeNode.members, sf, literalUnionMap) };
    }
    if (ts.isIntersectionTypeNode(typeNode)) {
      let propsType: string | undefined;
      const lists: ParsedPropSpec[][] = [];
      for (const t of typeNode.types) {
        if (ts.isTypeLiteralNode(t)) {
          lists.push(extractPropsFromTypeMembers(t.members, sf, literalUnionMap));
        } else if (ts.isTypeReferenceNode(t)) {
          const resolved = resolveTypeNodeProps(t);
          if (resolved.propsType) propsType ??= resolved.propsType;
          if (resolved.props.length > 0) lists.push(resolved.props);
        }
      }
      return { propsType, props: mergePropsUnique(lists) };
    }
    return { props: [] };
  };

  const enrichPropsWithDefaults = (
    rawProps: ReadonlyArray<ParsedPropSpec>,
    defaults: ReadonlyMap<string, string>
  ): ParsedPropSpec[] =>
    rawProps.slice(0, MAX_PROPS_PER_COMPONENT).map((p) => {
      const defVal = defaults.get(p.name);
      return defVal !== undefined ? { ...p, defaultValue: defVal } : p;
    });

  const resolveParamProps = (
    param: ts.ParameterDeclaration | undefined
  ): { propsType?: string; props: ParsedPropSpec[] } => {
    if (!param) return { props: [] };
    const defaults = extractDefaultPropsFromParam(param, sf);
    const resolved = param.type ? resolveTypeNodeProps(param.type) : { props: [] };
    return {
      propsType: resolved.propsType,
      props: enrichPropsWithDefaults(resolved.props, defaults),
    };
  };

  const resolveItemAndInstall = (
    symbolName: string
  ): { registryItem: ToneRegistryItemName; installCommand: string } => {
    const modularItem = modularExportMap?.get(symbolName);
    if (modularItem) {
      return {
        registryItem: modularItem,
        installCommand: `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/${modularItem}.json`,
      };
    }
    if (defaultRegistryItem === "primitives") {
      return {
        registryItem: "primitives",
        installCommand: `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json ${CANONICAL_ORIGIN}/r/tone/primitives.json`,
      };
    }
    if (defaultRegistryItem === "extensions") {
      return {
        registryItem: "extensions",
        installCommand: `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json ${CANONICAL_ORIGIN}/r/tone/primitives.json ${CANONICAL_ORIGIN}/r/tone/extensions.json`,
      };
    }
    return {
      registryItem: defaultRegistryItem,
      installCommand: `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/${defaultRegistryItem}.json`,
    };
  };

  const specs: ParsedComponentSpec[] = [];
  const seen = new Set<string>();
  const aliasTargets = new Map<string, string>();
  const explicitDocs = new Set<string>();

  for (const stmt of sf.statements) {
    if (!hasExportModifier(stmt) || hasDefaultModifier(stmt)) continue;

    if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      const name = stmt.name.text;
      if (seen.has(name) || name === "TonePrimitives") continue;
      seen.add(name);
      const { kind, category } = classifyExportedSymbol(name, source);
      const { propsType, props } = resolveParamProps(stmt.parameters[0]);
      const { registryItem, installCommand } = resolveItemAndInstall(name);
      const doc = extractLeadingJsDoc(stmt, sf);
      if (doc) explicitDocs.add(name);
      specs.push({
        name,
        source,
        kind,
        category,
        layer: resolveArchitectureLayer(category, source),
        registryItem,
        description: doc || `Tone UI ${category} ${kind}: ${name}`,
        ...(propsType ? { propsType } : {}),
        props,
        installCommand,
      });
    } else if (ts.isVariableStatement(stmt)) {
      const doc = extractLeadingJsDoc(stmt, sf);
      for (const decl of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name)) continue;
        const name = decl.name.text;
        if (seen.has(name) || name === "LazyToneShowcase") continue;
        seen.add(name);
        if (doc) explicitDocs.add(name);

        const { kind, category } = classifyExportedSymbol(name, source);
        const { registryItem, installCommand } = resolveItemAndInstall(name);
        let propsType: string | undefined;
        let props: ParsedPropSpec[] = [];

        // Inspect outer `as <T>(props: SomeProps<T>) => ReactElement` assertion before unwrapping
        let assertedFnType: ts.FunctionTypeNode | undefined;
        let init: ts.Expression | undefined = decl.initializer;
        while (init && (ts.isAsExpression(init) || ts.isParenthesizedExpression(init))) {
          if (ts.isAsExpression(init) && ts.isFunctionTypeNode(init.type)) {
            assertedFnType ??= init.type;
          }
          init = init.expression;
        }

        if (init) {
          if (ts.isIdentifier(init)) {
            aliasTargets.set(name, init.text);
          } else if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) {
            const resolved = resolveParamProps(init.parameters[0]);
            propsType = resolved.propsType;
            props = resolved.props;
          } else if (ts.isCallExpression(init)) {
            const firstArg = init.arguments[0];
            const renderFn:
              | ts.ArrowFunction
              | ts.FunctionExpression
              | ts.FunctionDeclaration
              | undefined =
              firstArg && (ts.isArrowFunction(firstArg) || ts.isFunctionExpression(firstArg))
                ? firstArg
                : firstArg && ts.isIdentifier(firstArg)
                  ? localFnMap.get(firstArg.text)
                  : undefined;
            const defaults = extractDefaultPropsFromParam(renderFn?.parameters[0], sf);
            const typeArgs = init.typeArguments;
            if (typeArgs && typeArgs.length >= 2) {
              const resolved = resolveTypeNodeProps(typeArgs[1]);
              propsType = resolved.propsType;
              props = enrichPropsWithDefaults(resolved.props, defaults);
            } else if (renderFn) {
              const resolved = resolveParamProps(renderFn.parameters[0]);
              propsType = resolved.propsType;
              props = resolved.props;
            }
          }
        }

        if (props.length === 0 && assertedFnType?.parameters[0]?.type) {
          const resolved = resolveTypeNodeProps(assertedFnType.parameters[0].type);
          propsType ??= resolved.propsType;
          props = resolved.props;
        }

        specs.push({
          name,
          source,
          kind,
          category,
          layer: resolveArchitectureLayer(category, source),
          registryItem,
          description: doc || `Tone UI ${category} ${kind}: ${name}`,
          ...(propsType ? { propsType } : {}),
          props,
          installCommand,
        });
      }
    }
  }

  // Pass 3: propagate props, propsType, and descriptions along identifier aliases (e.g. Button = ToneButton)
  const specByName = new Map<string, ParsedComponentSpec>();
  for (const spec of specs) {
    specByName.set(spec.name, spec);
  }
  const resolveAliasTargetSpec = (
    name: string,
    visiting = new Set<string>()
  ): ParsedComponentSpec | undefined => {
    const targetName = aliasTargets.get(name);
    if (!targetName || visiting.has(targetName)) return undefined;
    const nextVisiting = new Set(visiting);
    nextVisiting.add(targetName);
    const chained = resolveAliasTargetSpec(targetName, nextVisiting);
    return chained ?? specByName.get(targetName);
  };
  for (const [aliasName] of aliasTargets) {
    const aliasSpec = specByName.get(aliasName);
    const targetSpec = resolveAliasTargetSpec(aliasName);
    if (!aliasSpec || !targetSpec) continue;
    if (aliasSpec.props.length === 0 && targetSpec.props.length > 0) {
      aliasSpec.props = targetSpec.props.map((p) => ({ ...p }));
    }
    if (!aliasSpec.propsType && targetSpec.propsType) {
      aliasSpec.propsType = targetSpec.propsType;
    }
    if (!explicitDocs.has(aliasName) && targetSpec.description) {
      aliasSpec.description = targetSpec.description;
    }
  }

  return specs;
}

const GITHUB_REPO_BASE = "https://github.com/realchendahuang/tonenote/blob/main";
const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/realchendahuang/tonenote/main";

interface ToneDocItemInput {
  name: string;
  type?: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies?: string[];
  files: Array<{ path: string; target?: string; content: string }>;
  meta: { layer: string };
}

function resolveGitHubRepoRelPath(itemName: string, overrideRepoPath?: string): string {
  if (overrideRepoPath) return overrideRepoPath;
  if (itemName === "base") return "registry/systems/brands/tone/tokens.css";
  if (itemName === "fonts") return "scripts/sync-fonts.ts";
  if (existsSync(join(TONE_MODULES_DIR, "ui", `${itemName}.tsx`))) {
    return `registry/systems/brands/tone/modules/ui/${itemName}.tsx`;
  }
  const coreEntry = TONE_CORE_MODULES.find((m) => m.item === itemName);
  if (coreEntry) {
    return `registry/systems/brands/tone/modules/${coreEntry.file}`;
  }
  if (existsSync(join(TONE_MODULES_DIR, `${itemName}.tsx`))) {
    return `registry/systems/brands/tone/modules/${itemName}.tsx`;
  }
  if (existsSync(join(TONE_MODULES_DIR, `${itemName}.ts`))) {
    return `registry/systems/brands/tone/modules/${itemName}.ts`;
  }
  return "registry/systems/brands/tone/primitives.tsx";
}

function buildComponentDocMarkdown(
  item: ToneDocItemInput & { repoPath?: string },
  matchedSpecs: ParsedComponentSpec[],
  contentHash: string
): string {
  const displayVer = TONE_UI_DISPLAY_VERSION;
  const repoRelPath = resolveGitHubRepoRelPath(item.name, item.repoPath);
  const githubBlobUrl = `${GITHUB_REPO_BASE}/${repoRelPath}`;
  const githubRawUrl = `${GITHUB_RAW_BASE}/${repoRelPath}`;
  const docUrl = `${CANONICAL_ORIGIN}/r/tone/docs/${item.name}.md`;

  const lines: string[] = [
    `# ${item.title} (\`${item.name}\`)`,
    "",
    `> ${item.description}`,
    "",
    `- **System**: Tone UI (${displayVer}) · **Layer**: ${item.meta.layer} · **Hash**: \`${contentHash}\``,
    `- **AI Doc**: ${docUrl}`,
    `- **GitHub Source**: ${githubBlobUrl}`,
    `- **GitHub Raw**: ${githubRawUrl}`,
    `- **Design Skill**: ${CANONICAL_ORIGIN}/packs/tone/SKILL.md`,
    `- **Design Tokens CSS**: ${CANONICAL_ORIGIN}/packs/tone/tokens.css`,
  ];

  if (item.dependencies.length > 0) {
    lines.push(`- **npm Dependencies**: ${item.dependencies.map((d) => `\`${d}\``).join(", ")}`);
  }

  const internalDeps = (item.registryDependencies ?? [])
    .map((dep) => {
      const m = dep.match(/\/r\/tone\/([a-z0-9_-]+)\.json$/i);
      return m ? m[1] : null;
    })
    .filter((v): v is string => Boolean(v));

  if (internalDeps.length > 0) {
    lines.push(
      `- **Tone Dependencies**: ${internalDeps
        .map((dep) => `[\`${dep}\`](${CANONICAL_ORIGIN}/r/tone/docs/${dep}.md)`)
        .join(", ")}`
    );
  }

  if (matchedSpecs.length > 0) {
    lines.push("", "## Exports & Props", "");
    for (const spec of matchedSpecs) {
      lines.push(`### \`${spec.name}\` (${spec.kind})`);
      if (spec.props.length > 0) {
        lines.push("", "| Prop | Type | Default |", "| :--- | :--- | :--- |");
        for (const prop of spec.props) {
          const propName = prop.required ? `\`${prop.name}*\`` : `\`${prop.name}\``;
          const propType = `\`${escapeMdCell(prop.type)}\``;
          const propDef = prop.defaultValue ? `\`${escapeMdCell(prop.defaultValue)}\`` : "—";
          lines.push(`| ${propName} | ${propType} | ${propDef} |`);
        }
      }
      lines.push("");
    }
  }

  lines.push("## Source Code", "");
  for (const file of item.files) {
    const ext = file.path.endsWith(".css") ? "css" : file.path.endsWith(".ts") ? "ts" : "tsx";
    const targetPath = file.target ?? file.path;
    lines.push(`### \`${targetPath}\``, "", `\`\`\`${ext}`, file.content.trimEnd(), "```", "");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

const RETIRED_CATALOG_SLUGS = new Set<string>(["liquid-action-button"]);

function discoverCatalogSubcomponentSpecs(
  existingNames: ReadonlySet<string>,
  sliceLayerMap: ReadonlyMap<
    string,
    { layer: ToneArchitectureLayer; type: "registry:ui" | "registry:component" | "registry:block" }
  >
): ToneSubcomponentExtractSpec[] {
  const specs: ToneSubcomponentExtractSpec[] = [];
  const seenSlugs = new Set<string>();

  for (const entry of COMPONENT_CATALOG_INDEX) {
    const { slug, name, exportName, registryItem } = entry;
    if (!slug || !name || !exportName || !registryItem) continue;
    if (RETIRED_CATALOG_SLUGS.has(slug)) continue;
    if (existingNames.has(slug) || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    const sourceMeta = sliceLayerMap.get(registryItem) ?? {
      layer: "L2" as ToneArchitectureLayer,
      type: "registry:component" as const,
    };
    specs.push({
      slug,
      title: name,
      exportName,
      sourceItem: registryItem,
      layer: sourceMeta.layer,
      type: sourceMeta.type,
    });
  }
  return specs;
}

function buildToneLlmsTxt(
  components: ParsedComponentSpec[],
  docItems: {
    base: ToneDocItemInput;
    modular: ToneDocItemInput[];
    ui: ToneDocItemInput[];
    subcomponents: Array<ToneDocItemInput & { sourceItem: string }>;
  },
  stats: { uiComponentCount: number; modularSliceCount: number; blockCount: number }
): string {
  const displayVer = TONE_UI_DISPLAY_VERSION;
  const l0LibDocs = docItems.ui
    .filter((item) => item.type === "registry:lib")
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (item) =>
        `- [${item.name}](${CANONICAL_ORIGIN}/r/tone/api/${item.name}.md) (${item.meta.layer}): ${item.description}`
    );
  const uiDocLines = docItems.ui
    .filter((item) => item.type !== "registry:lib")
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (item) =>
        `- [${item.name}](${CANONICAL_ORIGIN}/r/tone/api/${item.name}.md): ${item.description}`
    );
  const modularDocLines = [docItems.base, ...docItems.modular].map(
    (item) =>
      `- [${item.name}](${CANONICAL_ORIGIN}/r/tone/api/${item.name}.md) (${item.meta.layer}): ${item.description}`
  );
  const subByKit = new Map<string, Array<ToneDocItemInput & { sourceItem: string }>>();
  for (const sub of docItems.subcomponents) {
    const list = subByKit.get(sub.sourceItem) ?? [];
    list.push(sub);
    subByKit.set(sub.sourceItem, list);
  }
  const subcomponentDocLines = [...subByKit.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([kit, list]) => {
      const links = list
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((item) => `[${item.name}](${CANONICAL_ORIGIN}/r/tone/api/${item.name}.md)`)
        .join(" · ");
      return `- **${kit}** (${list.length}): ${links}`;
    });

  const auditRuleCount = TONE_AUDIT_RULES_CATALOG.length;
  const lastAuditRuleId =
    TONE_AUDIT_RULES_CATALOG[auditRuleCount - 1]?.id ??
    `TONE-${String(auditRuleCount).padStart(3, "0")}`;

  return `# Tone UI (${displayVer})

> [!IMPORTANT] **STOP — ~47 KB L3 Full Directory.** Do **NOT** ingest this entire file into an agent context window by default.
> Web-only & coding agents: start at **L0** [start.md](${CANONICAL_ORIGIN}/r/tone/start.md) (<= 2 KB router) + [retrieval-map.json](${CANONICAL_ORIGIN}/r/tone/retrieval-map.json) + [intents.md](${CANONICAL_ORIGIN}/r/tone/index/intents.md), then pull <= 4 slim L2 API cards at \`${CANONICAL_ORIGIN}/r/tone/api/<slug>.md\` (<= 3.5 KB each).

> Pure-Static, Progressive-Disclosure-First AI-Native **Brand House Design System** (Pure Web Core \`@tone-ui/tokens\` + \`@tone-ui/css\` + \`@tonenote/core\` + \`Tone DOM Contract v1\`, with **React 19 Full** \`@base-ui/react\`, **Vue 3 Core** 38 SFCs, **Vanilla Core Runtime**, **Svelte 5 CSS & Contract Blueprint**, headless runtime \`@tone-ui/sdk\`, constrained Generative UI \`@tone-ui/json-render\`, plus native **SwiftUI / Jetpack Compose / WeChat Mini Program** bridges): **Pure Architectural Neutral** canvas (\`#ffffff\` Light / \`#0a0a0b\` Dark default — optional \`sand\` / \`slate\` / \`paper\`) with crisp white surface cards + **Pure Ink Monochrome** default accent (\`#09090b\` Light / \`#fafafa\` Dark, AAA >= 18:1, with static presets under \`/r/tone/themes/*.json\`) + WCAG 1.4.11 \`>= 3:1\` tactile control borders + 4-tier WCAG/APCA ink ladder + **Apple G² continuous squircle geometry** (\`--tone-corner-shape: superellipse(1.75)\` rects, \`--tone-radius-pill\` \`superellipse(1.06)\` capsules, \`rounded-full\` 1:1 circles only) + curated flagship bilingual typography (\`Instrument Sans\` + \`Inter v4.1 opsz\` + **MiSans VF** default / switchable **HarmonyOS Sans**, **OPPO Sans 4.0**, **System Native** via \`/r/tone/fonts-{misans,harmony,oppo,system}.json\` + \`IBM Plex Mono\`). Ships **${stats.uiComponentCount}** atomic UI primitives, **${docItems.subcomponents.length}** standalone AST-extracted kit components/blocks, **${l0LibDocs.length}** L0 runtime helpers, **${stats.modularSliceCount}** full modular kits across **L0–L4**, and **${components.length}** typed exports.

## AI Agent Workflow (Progressive Disclosure · L0 -> L1 -> L2 -> L3)
1. **Start Small at L0 (Read First)**: Fetch [start.md](${CANONICAL_ORIGIN}/r/tone/start.md) (<= 2 KB router), [retrieval-map.json](${CANONICAL_ORIGIN}/r/tone/retrieval-map.json), or [lite.md](${CANONICAL_ORIGIN}/r/tone/lite.md) (<= 4 KB Golden-15 floor), or install the offline+CDP ${TONE_TOTAL_AUDIT_RULE_COUNT}-rule Skill CLI via \`curl -fsSL ${CANONICAL_ORIGIN}/skill/install.sh | sh\`.
2. **Base Tokens, Sliced CSS & Self-Hosted Fonts**: Prefer 2–10 KB semantic slices at [tokens/index.json](${CANONICAL_ORIGIN}/packs/tone/tokens/index.json) (\`colors|geometry|typography|elevation|glass|motion\`) or modular layers at [styles/index.json](${CANONICAL_ORIGIN}/packs/tone/styles/index.json); full bundles stay at [tone.css](${CANONICAL_ORIGIN}/packs/tone/tone.css) (or minified [tone.min.css](${CANONICAL_ORIGIN}/packs/tone/tone.min.css)) and [tokens.css](${CANONICAL_ORIGIN}/packs/tone/tokens.css) + [tailwind-v4.css](${CANONICAL_ORIGIN}/packs/tone/tailwind-v4.css). For Vue 3 / Svelte 5 / Vanilla, inspect [contracts.json](${CANONICAL_ORIGIN}/r/tone/contracts.json) and [tone-vue/registry.json](${CANONICAL_ORIGIN}/r/tone-vue/registry.json). Install self-hosted fonts via [fonts](${CANONICAL_ORIGIN}/r/tone/api/fonts.md) — **NEVER** hotlink \`${CANONICAL_ORIGIN}/fonts/*\`.
3. **Pull Slim L2 Component APIs & Golden Recipes (Zero Full-Source Bloat)**: Pick the exact component below and fetch \`${CANONICAL_ORIGIN}/r/tone/api/<name>.md\` (<= 3.5 KB with canonical import path, complete union enums & Props; CLI hard cap: <= 4 APIs / 10 KB per turn) or copy complete screens from [recipes/index.md](${CANONICAL_ORIGIN}/r/tone/recipes/index.md). Install via \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/<name>.json\`. Load L3 full TSX source at \`/r/tone/docs/<name>.md\` **only** when editing component internals (\`tone.mjs doc <slug> --internals\`). For fast machine search, query [slug-index.json](${CANONICAL_ORIGIN}/r/tone/slug-index.json) (~25 KB compact; full AST at [manifest.json](${CANONICAL_ORIGIN}/r/tone/manifest.json)).
4. **Offline Gate & AI-to-AI Collaboration**: Run \`node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt\` until 0 MUST violations (\`TONE-001\`–\`${lastAuditRuleId}\`) and \`tone.mjs verify <url> --review-pack --motion\`. For sanitized Blind Critic, UX Walkthrough, or Parallel Multi-Agent UI handoffs, see [review-dispatch.md](${CANONICAL_ORIGIN}/r/tone/guides/review-dispatch.md) and [multi-agent.md](${CANONICAL_ORIGIN}/r/tone/guides/multi-agent.md) (\`tone.mjs handoff --to reviewer|ux|worker\` + \`--validate-verdict\`, max 2 review rounds). Repository: https://github.com/realchendahuang/tonenote (source root: \`registry/systems/brands/tone/\`).

## System Specifications (${SYSTEM_TOPICS.length} Interactive Docs · 6 Groups)
${SYSTEM_TOPICS.map((topic) => `- [${topic.titleEn}](${CANONICAL_ORIGIN}/en/system/${topic.slug}) (\`${topic.group}\`)`).join("\n")}

## ${TONE_PRINCIPLES.length} Core Design Principles (${TONE_PRINCIPLES_CHARTER.zh} · SSOT: ${CANONICAL_ORIGIN}/r/tone/principles.json)
${TONE_PRINCIPLES.map((p) => `${p.index + 1}. **${p.code} ${p.enName} (${p.zhName})**: ${p.enRule}`).join("\n")}

## Foundations & Full Domain Kits (${modularDocLines.length} Docs)
${modularDocLines.join("\n")}

## L0 Utilities & Runtime Helpers (${l0LibDocs.length} Docs)
${l0LibDocs.join("\n")}

## Standalone Atomic Kit Components & Blocks (${docItems.subcomponents.length} Single-Component Docs)
${subcomponentDocLines.join("\n")}

## Atomic UI Components (${uiDocLines.length} Docs)
${uiDocLines.join("\n")}
`;
}

function verifyToneConsistency(
  pack: SystemPack,
  stats: {
    uiComponentCount: number;
    modularSliceCount: number;
    blockCount: number;
    totalExports: number;
  }
): void {
  const warnings: string[] = [];
  const usesBuiltInStack =
    /"Tone Display"/.test(pack.tokensCss) &&
    /"Tone Sans"/.test(pack.tokensCss) &&
    /"Tone Mono"/.test(pack.tokensCss);
  if (usesBuiltInStack) {
    if (/\bGeist Variable\b|\bGeist Mono\b/.test(pack.designMd)) {
      warnings.push(
        "DESIGN.md references legacy Geist fonts while tokens.css uses Tone built-in SIL OFL 1.1 stack."
      );
    }
    if (/\bGeist Variable\b|\bGeist Mono\b/.test(pack.skillMd)) {
      warnings.push(
        "SKILL.md references legacy Geist fonts while tokens.css uses Tone built-in SIL OFL 1.1 stack."
      );
    }
  }
  if (
    /tonenote\.cherrybook\.cc/.test(pack.designMd) ||
    /tonenote\.cherrybook\.cc/.test(pack.skillMd)
  ) {
    warnings.push("DESIGN.md or SKILL.md contains legacy domain tonenote.cherrybook.cc.");
  }
  if (/\b--dh-/.test(pack.designMd) || /\b--dh-/.test(pack.skillMd)) {
    warnings.push("DESIGN.md or SKILL.md contains legacy --dh-* token prefix.");
  }
  const summary = `[build-registry:tone] Verified consistency: ui=${stats.uiComponentCount}, slices=${stats.modularSliceCount}, blocks=${stats.blockCount}, exports=${stats.totalExports}, font=${usesBuiltInStack ? "Tone Curated (Instrument Sans + Inter v4.1 + MiSans VF / HarmonyOS / OPPO Sans + IBM Plex Mono)" : "custom"}`;
  if (warnings.length > 0) {
    console.warn(`${summary} (${warnings.length} drift warning(s))`);
    for (const w of warnings) {
      console.warn(`  ⚠ ${w}`);
    }
    if (process.argv.includes("--strict-drift")) {
      throw new Error(
        `[build-registry:tone] Consistency drift detected:\n- ${warnings.join("\n- ")}`
      );
    }
  } else {
    console.log(`${summary} (0 drift warnings)`);
  }
}

function verifyOfflineParity(label: string, diskPath: string, embedded: string): void {
  const onDisk = readFileSync(diskPath, "utf-8");
  if (onDisk !== embedded) {
    throw new Error(
      `[build-registry:tone] Offline snapshot drift detected for ${label}: embedded SSOT does not match ${diskPath}`
    );
  }
}

function buildToneShadcnRegistry(
  loaded: LoadedSystemPack,
  contentHash: string,
  generatedAt: string
): {
  regDir: string;
  registryIndex: {
    $schema: string;
    name: string;
    homepage: string;
    items: Array<Record<string, unknown>>;
  };
} {
  const { pack } = loaded;
  const regDir = join(PUBLIC_REGISTRY_DIR, "tone");
  mkdirSync(regDir, { recursive: true });

  const baseUrl = `${CANONICAL_ORIGIN}/r/tone`;
  // Keep tone-tokens.css free of render-blocking remote Google Fonts `@import` statements
  const tokensCss = pack.tokensCss;
  const tailwindBridgeCss = buildToneTailwindBridgeCss(pack.tokensCss);
  const extracted = extractBrandTokens(pack, { includeCjk: false });

  const standalonePrimitivesCode = assembleTonePrimitives(TONE_MODULES_DIR, {
    includeShowcaseDefault: false,
  });
  const extensionsCode = assembleToneExtensions(TONE_MODULES_DIR, { includeBanner: false });
  const hasExtensions = Boolean(extensionsCode);
  const primitivesCompatBarrel = buildTonePrimitivesCompatBarrel(
    TONE_MODULES_DIR,
    CANONICAL_ORIGIN
  );
  const extensionsCompatBarrel = buildToneExtensionsCompatBarrel(CANONICAL_ORIGIN);

  const baseItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "base",
    type: "registry:style",
    title: "Tone UI Architectural Neutral & Pure CSS Glass Base Tokens",
    description:
      "Monochrome architectural studio CSS tokens (--tone-*), quiet stage & 40px optical grid utilities (.tone-stage, .tone-optical-grid), Apple-calibrated control tracks, pure CSS refined glass & solid fallbacks, ergonomic attributes, and Tailwind CSS v4 @theme inline bridge.",
    dependencies: [],
    cssVars: {
      light: {
        background: extracted.light.background,
        foreground: extracted.light.foreground,
        card: extracted.light.card,
        "card-foreground": extracted.light.cardForeground,
        popover: extracted.light.popover,
        "popover-foreground": extracted.light.popoverForeground,
        primary: extracted.light.primary,
        "primary-foreground": extracted.light.primaryForeground,
        secondary: extracted.light.secondary,
        "secondary-foreground": extracted.light.secondaryForeground,
        muted: extracted.light.muted,
        "muted-foreground": extracted.light.mutedForeground,
        accent: extracted.light.accent,
        "accent-foreground": extracted.light.accentForeground,
        "brand-accent": extracted.light.brandAccent ?? extracted.light.primary,
        "brand-accent-foreground":
          extracted.light.brandAccentForeground ?? extracted.light.primaryForeground,
        destructive: extracted.light.destructive,
        "destructive-foreground": extracted.light.destructiveForeground,
        border: extracted.light.border,
        input: extracted.light.input,
        ring: extracted.light.ring,
        radius: extracted.radii.base,
      },
      dark: {
        background: extracted.dark.background,
        foreground: extracted.dark.foreground,
        card: extracted.dark.card,
        "card-foreground": extracted.dark.cardForeground,
        popover: extracted.dark.popover,
        "popover-foreground": extracted.dark.popoverForeground,
        primary: extracted.dark.primary,
        "primary-foreground": extracted.dark.primaryForeground,
        secondary: extracted.dark.secondary,
        "secondary-foreground": extracted.dark.secondaryForeground,
        muted: extracted.dark.muted,
        "muted-foreground": extracted.dark.mutedForeground,
        accent: extracted.dark.accent,
        "accent-foreground": extracted.dark.accentForeground,
        "brand-accent": extracted.dark.brandAccent ?? extracted.dark.primary,
        "brand-accent-foreground":
          extracted.dark.brandAccentForeground ?? extracted.dark.primaryForeground,
        destructive: extracted.dark.destructive,
        "destructive-foreground": extracted.dark.destructiveForeground,
        border: extracted.dark.border,
        input: extracted.dark.input,
        ring: extracted.dark.ring,
      },
    },
    files: [
      {
        path: "styles/tone-tokens.css",
        type: "registry:file",
        target: "src/styles/tone-tokens.css",
        content: tokensCss,
      },
      {
        path: "styles/tone-tailwind.css",
        type: "registry:file",
        target: "src/styles/tone-tailwind.css",
        content: tailwindBridgeCss,
      },
    ],
    docs: 'Import `@import "./styles/tone-tokens.css" layer(components);` followed by `@import "./styles/tone-tailwind.css";` (written to src/styles/; adjust path if your app does not use src/) after `@import "tailwindcss";` in your global stylesheet. To use `<ToneMotionRoot>`, also install `motion.json` (included transitively by `button.json` and animated components).',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      systemId: pack.manifest.id,
      layer: "L0" as ToneArchitectureLayer,
      contentHash,
    },
  };

  // Single source of truth for fonts.json (shared with build-static-site-assets.ts)
  const fontsItem = buildFontPresetItem(CANONICAL_ORIGIN, "misans", contentHash);

  const primitivesItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "primitives",
    type: "registry:ui",
    title: "Tone UI Complete Primitives Compatibility Barrel",
    description:
      "Compatibility re-export barrel installing and re-exporting all canonical atomic Tone UI L0 helpers, pure CSS refined glass primitives, icons, and Base UI atomic components without duplicating React Contexts.",
    dependencies: [] as string[],
    registryDependencies: primitivesCompatBarrel.registryDependencies,
    files: [
      {
        path: "components/tone/primitives.tsx",
        type: "registry:ui",
        content: primitivesCompatBarrel.content,
      },
    ],
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L1" as ToneArchitectureLayer,
      contentHash,
    },
  };

  const extensionsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "extensions",
    type: "registry:block",
    title:
      "Tone UI Extensions Compatibility Barrel (Fluid, Editorial, Shells, Mobile, Charts, AI Studio & Patterns)",
    description:
      "Compatibility re-export barrel installing and re-exporting canonical atomic L2–L3 Tone UI extension slices (fluid, editorial, shells, mobile, charts, ai, patterns) without duplicating modules or React Contexts.",
    dependencies: [] as string[],
    registryDependencies: extensionsCompatBarrel.registryDependencies,
    files: hasExtensions
      ? [
          {
            path: "components/tone/extensions.tsx",
            type: "registry:component",
            content: extensionsCompatBarrel.content,
          },
        ]
      : [],
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L3" as ToneArchitectureLayer,
      available: hasExtensions,
      contentHash,
    },
  };

  const modularSlices = buildToneModularSlicesFromModules(TONE_MODULES_DIR, CANONICAL_ORIGIN);
  const modularItems = Object.entries(modularSlices).map(([name, spec]) => ({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: spec.type,
    title: spec.title,
    description: spec.description,
    dependencies: spec.dependencies,
    registryDependencies: spec.registryDependencies,
    files: [
      {
        path: spec.path,
        type: spec.fileType ?? (spec.type === "registry:block" ? "registry:component" : spec.type),
        ...(spec.target ? { target: spec.target } : {}),
        content: spec.content,
      },
    ],
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: spec.layer,
      modular: true,
      ...(spec.atomicRegistryDependencies
        ? { atomicRegistryDependencies: spec.atomicRegistryDependencies }
        : {}),
      contentHash,
    },
  }));

  const uiComponentSlices = buildToneUiComponentItems(TONE_MODULES_DIR, CANONICAL_ORIGIN);
  const uiComponentItems = Object.entries(uiComponentSlices).map(([name, spec]) => ({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: spec.type,
    title: spec.title,
    description: spec.description,
    dependencies: spec.dependencies,
    registryDependencies: spec.registryDependencies,
    files: [
      {
        path: spec.path,
        type: spec.fileType ?? spec.type,
        ...(spec.target ? { target: spec.target } : {}),
        content: spec.content,
      },
    ],
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: spec.layer,
      component: spec.type === "registry:ui",
      contentHash,
    },
  }));

  const existingItemNames = new Set<string>([
    "base",
    "fonts",
    "primitives",
    "extensions",
    "all",
    ...modularItems.map((i) => i.name),
    ...uiComponentItems.map((i) => i.name),
  ]);
  const sliceLayerMap = new Map<
    string,
    { layer: ToneArchitectureLayer; type: "registry:ui" | "registry:component" | "registry:block" }
  >();
  for (const [name, spec] of Object.entries(modularSlices)) {
    sliceLayerMap.set(name, {
      layer: spec.layer,
      type: spec.type === "registry:lib" ? "registry:component" : spec.type,
    });
  }
  for (const [name, spec] of Object.entries(uiComponentSlices)) {
    sliceLayerMap.set(name, {
      layer: spec.layer,
      type: spec.type === "registry:lib" ? "registry:ui" : spec.type,
    });
  }
  const subcomponentSpecs = discoverCatalogSubcomponentSpecs(existingItemNames, sliceLayerMap);
  const subcomponentSlices = buildToneSubcomponentItems(
    TONE_MODULES_DIR,
    CANONICAL_ORIGIN,
    subcomponentSpecs
  );
  const subcomponentItems = Object.entries(subcomponentSlices).map(([name, spec]) => ({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: spec.type,
    title: spec.title,
    description: spec.description,
    dependencies: spec.dependencies,
    registryDependencies: spec.registryDependencies,
    files: [
      {
        path: spec.path,
        type: spec.fileType ?? (spec.type === "registry:block" ? "registry:component" : spec.type),
        ...(spec.target ? { target: spec.target } : {}),
        content: spec.content,
      },
    ],
    sourceItem: spec.sourceItem,
    repoPath: spec.repoPath,
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: spec.layer,
      extractedFrom: spec.sourceItem,
      atomic: true,
      contentHash,
    },
  }));

  const allLookup = new Map<string, { dependencies: string[]; registryDependencies?: string[] }>([
    ["base", baseItem],
    ["primitives", primitivesItem],
    ["extensions", extensionsItem],
    ...modularItems.map(
      (i) => [i.name, i] as [string, { dependencies: string[]; registryDependencies?: string[] }]
    ),
    ...uiComponentItems.map(
      (i) => [i.name, i] as [string, { dependencies: string[]; registryDependencies?: string[] }]
    ),
    ...subcomponentItems.map(
      (i) => [i.name, i] as [string, { dependencies: string[]; registryDependencies?: string[] }]
    ),
  ]);
  const allVisited = new Set<string>();
  const allDeps = new Set<string>();
  const allQueue: string[] = ["base", "primitives", ...(hasExtensions ? ["extensions"] : [])];
  while (allQueue.length > 0) {
    const current = allQueue.shift()!;
    if (allVisited.has(current)) continue;
    allVisited.add(current);
    const node = allLookup.get(current);
    if (!node) continue;
    for (const dep of node.dependencies) allDeps.add(dep);
    for (const regDep of node.registryDependencies ?? []) {
      const m = /\/([^/]+)\.json$/.exec(regDep);
      if (m?.[1] && !allVisited.has(m[1])) allQueue.push(m[1]);
    }
  }

  const allItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "all",
    type: "registry:block",
    title: "Tone UI Complete Architectural Design System",
    description:
      "Installs Tone UI architectural warm-neutral CSS tokens, Tailwind v4 @theme inline bridge, all atomic @base-ui/react primitives, pure CSS refined floating glass, 1.5px icons, 24 animated icons, fluid interactions, and production domain kits.",
    dependencies: [...allDeps].sort((a, b) => a.localeCompare(b)),
    registryDependencies: [
      `${baseUrl}/base.json`,
      `${baseUrl}/primitives.json`,
      ...(hasExtensions ? [`${baseUrl}/extensions.json`] : []),
    ],
    files: [],
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L4" as ToneArchitectureLayer,
      contentHash,
    },
  };

  const registryIndex = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "tone",
    homepage: CANONICAL_ORIGIN,
    items: [
      baseItem,
      fontsItem,
      primitivesItem,
      extensionsItem,
      allItem,
      ...modularItems,
      ...uiComponentItems,
      ...subcomponentItems,
    ].map((item) => ({
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies,
      ...("registryDependencies" in item
        ? { registryDependencies: item.registryDependencies }
        : {}),
      files: item.files.map((f: { path: string; type: string; target?: string }) => ({
        path: f.path,
        type: f.type,
        ...(f.target ? { target: f.target } : {}),
      })),
      meta: {
        layer: item.meta.layer,
        ...("modular" in item.meta ? { modular: item.meta.modular } : {}),
        ...("component" in item.meta ? { component: item.meta.component } : {}),
        ...("extractedFrom" in item.meta ? { extractedFrom: item.meta.extractedFrom } : {}),
        ...("atomic" in item.meta ? { atomic: item.meta.atomic } : {}),
        ...("atomicRegistryDependencies" in item.meta && item.meta.atomicRegistryDependencies
          ? { atomicRegistryDependencies: item.meta.atomicRegistryDependencies }
          : {}),
      },
    })),
  };

  const modularExportMap = new Map<string, ToneRegistryItemName>();
  for (const [uiName, uiSpec] of Object.entries(uiComponentSlices)) {
    for (const sym of extractExportedSymbolNames(uiSpec.content, uiSpec.path)) {
      modularExportMap.set(sym, uiName);
    }
  }
  for (const [sliceName, sliceSpec] of Object.entries(modularSlices) as Array<
    [ToneModularSliceName, (typeof modularSlices)[ToneModularSliceName]]
  >) {
    for (const sym of extractExportedSymbolNames(sliceSpec.content, sliceSpec.path)) {
      modularExportMap.set(sym, sliceName);
    }
  }
  // Map primary exports of AST-extracted standalone kit subcomponents to their exact single-component item
  for (const spec of subcomponentSpecs) {
    modularExportMap.set(spec.exportName, spec.slug);
    const bare = spec.exportName.startsWith("Tone") ? spec.exportName.slice(4) : "";
    if (bare && modularExportMap.get(bare) === spec.sourceItem) {
      modularExportMap.set(bare, spec.slug);
    }
  }

  const primitiveSpecs = extractComponentsFromSource(
    standalonePrimitivesCode,
    "primitives.tsx",
    "primitives",
    modularExportMap
  );
  const extensionSpecs = hasExtensions
    ? extractComponentsFromSource(extensionsCode, "extensions.tsx", "extensions", modularExportMap)
    : [];
  const ecosystemSpecs = [
    ...extractComponentsFromSource(
      modularSlices["ai-stream"].content,
      "ai-stream.tsx",
      "ai-stream",
      modularExportMap
    ),
    ...extractComponentsFromSource(
      modularSlices["data-grid"].content,
      "data-grid.tsx",
      "data-grid",
      modularExportMap
    ),
    ...extractComponentsFromSource(
      modularSlices.blocks.content,
      "blocks.tsx",
      "blocks",
      modularExportMap
    ),
  ];
  const allComponents = [...primitiveSpecs, ...extensionSpecs, ...ecosystemSpecs];

  const categoryCounts: Record<string, number> = {};
  const layerCounts: Record<ToneArchitectureLayer, number> = { L0: 0, L1: 0, L2: 0, L3: 0, L4: 0 };
  for (const comp of allComponents) {
    categoryCounts[comp.category] = (categoryCounts[comp.category] ?? 0) + 1;
    layerCounts[comp.layer] += 1;
  }

  const uiComponentCount = listToneUiComponentNames(TONE_MODULES_DIR).length;
  const modularSliceCount = Object.keys(modularSlices).length;
  const blockCount = allComponents.filter(
    (c) => c.category === "blocks" && c.name.endsWith("Block")
  ).length;

  const nativeUrls = {
    swiftui: `${baseUrl}/native/ToneTokens.swift`,
    compose: `${baseUrl}/native/ToneTheme.kt`,
    miniprogram: `${baseUrl}/native/tone.wxss`,
    flutter: `${baseUrl}/native/ToneTokens.dart`,
    reactNative: `${baseUrl}/native/ToneTokens.rn.ts`,
    arkui: `${baseUrl}/native/ToneTokens.ets`,
  };

  const docItemsList: Array<ToneDocItemInput & { repoPath?: string }> = [
    baseItem,
    fontsItem,
    ...modularItems,
    ...uiComponentItems,
    ...subcomponentItems,
  ];
  const manifestItems: Record<
    string,
    {
      layer: string;
      repoPath: string;
      docUrl: string;
      githubUrl: string;
      githubRawUrl: string;
      extractedFrom?: string;
    }
  > = {};
  for (const docItem of docItemsList) {
    const repoPath = resolveGitHubRepoRelPath(docItem.name, docItem.repoPath);
    const extractedFrom =
      "extractedFrom" in docItem.meta && typeof docItem.meta.extractedFrom === "string"
        ? docItem.meta.extractedFrom
        : undefined;
    manifestItems[docItem.name] = {
      layer: docItem.meta.layer,
      repoPath,
      docUrl: `${baseUrl}/docs/${docItem.name}.md`,
      githubUrl: `${GITHUB_REPO_BASE}/${repoPath}`,
      githubRawUrl: `${GITHUB_RAW_BASE}/${repoPath}`,
      ...(extractedFrom ? { extractedFrom } : {}),
    };
  }

  const manifestDoc = {
    schemaVersion: "1.2.0",
    slug: "tone",
    id: pack.manifest.id,
    name: pack.manifest.name,
    version: TONE_UI_VERSION,
    generatedAt,
    contentHash,
    registryUrl: `${baseUrl}/registry.json`,
    llmsUrl: `${baseUrl}/llms.txt`,
    startUrl: `${baseUrl}/start.md`,
    liteUrl: `${baseUrl}/lite.md`,
    apiBaseUrl: `${baseUrl}/api`,
    retrievalMapUrl: `${baseUrl}/retrieval-map.json`,
    docsBaseUrl: `${baseUrl}/docs`,
    tokenSlicesIndexUrl: `${CANONICAL_ORIGIN}/packs/tone/tokens/index.json`,
    styleSlicesIndexUrl: `${CANONICAL_ORIGIN}/packs/tone/styles/index.json`,
    githubBaseUrl: GITHUB_REPO_BASE,
    native: nativeUrls,
    architecture: {
      layers: {
        L0: "Architectural neutral canvas tokens, OKLCH theme variables, typography, icons, motion & utilities",
        L1: "Lightweight Base UI atomic primitives with tactile spring physics (individual ui/*.json)",
        L2: "Pure CSS refined floating glass (ToneGlass), tactile controls, shells, mobile & fluid chrome",
        L3: "Vertical domain kits (AI Studio, SaaS Patterns, Charts, Data Grid, Editorial)",
        L4: "End-to-end data-driven production business Blocks",
      },
      uiComponentCount,
      modularSliceCount,
      blockCount,
    },
    themeDimensions: {
      accent: ["terracotta", "obsidian", "cobalt", "forest", "indigo", "crimson"],
      mode: ["light", "dark"],
      lockedRadiusScale: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "22px",
        pill: "9999px",
        cornerShape: "superellipse(1.75)",
        pillCornerShape: "superellipse(1.06)",
        circleCornerShape: "round",
      },
    },
    summary: {
      totalExports: allComponents.length,
      primitivesExports: primitiveSpecs.length,
      extensionsExports: extensionSpecs.length,
      ecosystemExports: ecosystemSpecs.length,
      uiComponents: uiComponentCount,
      modularSlices: modularSliceCount,
      blocks: blockCount,
      layers: layerCounts,
      categories: categoryCounts,
    },
    items: manifestItems,
    components: allComponents,
  };

  verifyToneConsistency(pack, {
    uiComponentCount,
    modularSliceCount,
    blockCount,
    totalExports: allComponents.length,
  });

  const llmsTxt = buildToneLlmsTxt(
    allComponents,
    {
      base: baseItem,
      modular: [fontsItem, ...modularItems],
      ui: uiComponentItems,
      subcomponents: subcomponentItems,
    },
    {
      uiComponentCount,
      modularSliceCount,
      blockCount,
    }
  );
  const nativeMeta = { name: pack.manifest.name.en };
  const nativeDir = join(regDir, "native");
  const docsDir = join(regDir, "docs");
  mkdirSync(nativeDir, { recursive: true });
  mkdirSync(docsDir, { recursive: true });

  for (const retiredSlug of RETIRED_CATALOG_SLUGS) {
    for (const stalePath of [
      join(regDir, `${retiredSlug}.json`),
      join(docsDir, `${retiredSlug}.md`),
      join(regDir, "api", `${retiredSlug}.md`),
    ]) {
      if (existsSync(stalePath)) {
        rmSync(stalePath, { force: true });
      }
    }
  }

  const specsByRegistryItem = new Map<string, ParsedComponentSpec[]>();
  for (const spec of allComponents) {
    const list = specsByRegistryItem.get(spec.registryItem) ?? [];
    list.push(spec);
    specsByRegistryItem.set(spec.registryItem, list);
  }

  for (const docItem of docItemsList) {
    const matchedSpecs = specsByRegistryItem.get(docItem.name) ?? [];
    writeTextIfChanged(
      join(docsDir, `${docItem.name}.md`),
      buildComponentDocMarkdown(docItem, matchedSpecs, contentHash)
    );
  }
  pruneStaleFiles(docsDir, new Set(docItemsList.map((docItem) => `${docItem.name}.md`)), (name) =>
    name.endsWith(".md")
  );

  // `registry.json` is written once after `buildFrameworkAgnosticCore()` returns its `registry:lib` entries
  // and `fonts.json` is written once by `buildStaticSiteAssets()` (zero double-writes or hidden order mutation).
  writeTextIfChanged(join(regDir, "base.json"), `${JSON.stringify(baseItem, null, 2)}\n`);
  writeTextIfChanged(
    join(regDir, "primitives.json"),
    `${JSON.stringify(primitivesItem, null, 2)}\n`
  );
  writeTextIfChanged(
    join(regDir, "extensions.json"),
    `${JSON.stringify(extensionsItem, null, 2)}\n`
  );
  writeTextIfChanged(join(regDir, "all.json"), `${JSON.stringify(allItem, null, 2)}\n`);
  for (const modItem of modularItems) {
    writeTextIfChanged(
      join(regDir, `${modItem.name}.json`),
      `${JSON.stringify(modItem, null, 2)}\n`
    );
  }
  for (const uiItem of uiComponentItems) {
    writeTextIfChanged(join(regDir, `${uiItem.name}.json`), `${JSON.stringify(uiItem, null, 2)}\n`);
  }
  for (const subItem of subcomponentItems) {
    const { sourceItem: _src, repoPath: _rp, ...publicSubItem } = subItem;
    writeTextIfChanged(
      join(regDir, `${subItem.name}.json`),
      `${JSON.stringify(publicSubItem, null, 2)}\n`
    );
  }
  writeTextIfChanged(join(regDir, "manifest.json"), `${JSON.stringify(manifestDoc)}\n`);
  writeTextIfChanged(join(regDir, "llms.txt"), llmsTxt);
  writeTextIfChanged(
    join(nativeDir, "ToneTokens.swift"),
    exportSwiftUI(pack.tokensCss, nativeMeta)
  );
  writeTextIfChanged(join(nativeDir, "ToneTheme.kt"), exportCompose(pack.tokensCss, nativeMeta));
  writeTextIfChanged(join(nativeDir, "tone.wxss"), exportMiniProgram(pack.tokensCss, nativeMeta));
  writeTextIfChanged(join(nativeDir, "ToneTokens.dart"), exportFlutter(pack.tokensCss, nativeMeta));
  writeTextIfChanged(
    join(nativeDir, "ToneTokens.rn.ts"),
    exportReactNative(pack.tokensCss, nativeMeta)
  );
  writeTextIfChanged(join(nativeDir, "ToneTokens.ets"), exportArkUI(pack.tokensCss, nativeMeta));

  const progressiveItems = docItemsList.map((docItem) => {
    const meta = manifestItems[docItem.name]!;
    const primaryTsFile = docItem.files.find((f) => /\.(?:tsx?|mts|cts)$/.test(f.path));
    const importPath = primaryTsFile
      ? `@/${primaryTsFile.path.replace(/\.(?:tsx?|mts|cts)$/, "")}`
      : undefined;
    return {
      name: docItem.name,
      type: docItem.type,
      title: docItem.title,
      description: docItem.description,
      dependencies: docItem.dependencies,
      registryDependencies: docItem.registryDependencies,
      layer: meta.layer,
      repoPath: meta.repoPath,
      ...(importPath ? { importPath } : {}),
      extractedFrom: meta.extractedFrom,
    };
  });

  // Emit slim machine-readable slug-index.json (<= 26 KB compact) so tone.mjs sync/api/search/add
  // avoid downloading the full 1 MB manifest.json on every lookup.
  const rawExportsBySlug = new Map<string, string[]>();
  const exportToSlug = new Map<string, string>();
  for (const comp of allComponents) {
    if (comp.name && comp.registryItem) {
      exportToSlug.set(comp.name, comp.registryItem);
    }
  }
  for (const [expName, slug] of exportToSlug) {
    // Omit redundant bare alias when `Tone<Name>` maps to the same slug (CLI resolves both).
    if (!expName.startsWith("Tone") && exportToSlug.get(`Tone${expName}`) === slug) {
      continue;
    }
    const list = rawExportsBySlug.get(slug) ?? [];
    list.push(expName);
    rawExportsBySlug.set(slug, list);
  }
  const slugIndexItems: Record<string, string[]> = {};
  for (const item of progressiveItems) {
    const cat = classifyProgressiveIndexCategory(item, specsByRegistryItem.get(item.name) ?? []);
    const shortDesc = item.description
      .replace(/^Tone UI\s+/i, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 48);
    const exportsForSlug = (rawExportsBySlug.get(item.name) ?? []).sort();
    slugIndexItems[item.name] = [item.layer, cat, shortDesc, ...exportsForSlug];
  }
  const slugIndexDoc = {
    schemaVersion: "2.0.0",
    version: TONE_UI_VERSION,
    contentHash,
    componentCount: allComponents.length,
    itemFormat: ["layer", "category", "description", "...exports"],
    items: slugIndexItems,
  };
  writeTextIfChanged(join(regDir, "slug-index.json"), `${JSON.stringify(slugIndexDoc)}\n`);

  const retrievalMap = buildProgressiveDocs({
    toneRegistryDir: regDir,
    tokensCss,
    items: progressiveItems,
    components: allComponents,
    contentHash,
    version: TONE_UI_VERSION,
    origin: CANONICAL_ORIGIN,
    githubRepoBase: GITHUB_REPO_BASE,
  });

  // Zero-drift parity check: verify embedded offline L0/L1 snapshot matches emitted files byte-for-byte
  const offlineSnapshot = buildEmbeddedOfflineDocsSnapshot(CANONICAL_ORIGIN, TONE_UI_VERSION);
  verifyOfflineParity("start.md", join(regDir, "start.md"), offlineSnapshot.start);
  verifyOfflineParity("lite.md", join(regDir, "lite.md"), offlineSnapshot.lite);
  for (const guideSlug of PROGRESSIVE_GUIDE_SLUGS) {
    verifyOfflineParity(
      `guides/${guideSlug}.md`,
      join(regDir, "guides", `${guideSlug}.md`),
      offlineSnapshot.guides[guideSlug]
    );
  }
  const embeddedRecipes =
    "recipes" in offlineSnapshot &&
    offlineSnapshot.recipes &&
    typeof offlineSnapshot.recipes === "object"
      ? (offlineSnapshot.recipes as Record<string, string>)
      : null;
  if (embeddedRecipes) {
    for (const [recipeSlug, recipeContent] of Object.entries(embeddedRecipes)) {
      verifyOfflineParity(
        `recipes/${recipeSlug}.md`,
        join(regDir, "recipes", `${recipeSlug}.md`),
        recipeContent
      );
    }
  }

  console.log(
    `[build-registry:tone] Progressive disclosure tree: start=${retrievalMap.levels.L0.start.bytes}B, lite=${retrievalMap.levels.L0.lite.bytes}B, api=${retrievalMap.levels.L2.apiCount} cards (max=${retrievalMap.levels.L2.apiMaxObservedBytes}B, avg=${Math.round(retrievalMap.levels.L2.apiTotalBytes / Math.max(1, retrievalMap.levels.L2.apiCount))}B)`
  );
  return { regDir, registryIndex };
}

function writePublicPackFiles(loaded: LoadedSystemPack, contentHash: string): void {
  const system = loaded.pack;
  const slug = system.manifest.slug;
  const slugDir = join(PUBLIC_PACKS_DIR, slug);
  mkdirSync(slugDir, { recursive: true });

  for (const staleFile of STALE_PACK_FILES) {
    const stalePath = join(slugDir, staleFile);
    if (existsSync(stalePath)) {
      rmSync(stalePath, { force: true });
    }
  }

  // Tone UI natively embeds CJK typography in SKILL.md, DESIGN.md, and tokens.css;
  // omit legacy `?cjk=1` query params and `.tn-prose-cjk` appends on the pure-static site.
  const appendLegacyCjk = slug !== "tone";

  writeTextIfChanged(join(slugDir, "pack.json"), `${JSON.stringify(system.manifest, null, 2)}\n`);
  writeTextIfChanged(
    join(slugDir, "SKILL.md"),
    slug === "tone"
      ? deriveDistributionSkillMd(system.skillMd, CANONICAL_ORIGIN, contentHash)
      : renderSkillMd(
          { skillMd: system.skillMd, manifest: system.manifest },
          { origin: CANONICAL_ORIGIN, includeCjk: appendLegacyCjk }
        )
  );
  writeTextIfChanged(
    join(slugDir, "DESIGN.md"),
    renderDesignMd({ designMd: system.designMd }, { includeCjk: appendLegacyCjk })
  );
  writeTextIfChanged(
    join(slugDir, "tokens.css"),
    renderTokensCss(system, { includeCjk: appendLegacyCjk })
  );
  writeTextIfChanged(
    join(slugDir, "tailwind-v4.css"),
    buildTailwindV4ThemeCss(system, { includeCjk: appendLegacyCjk })
  );
  writeTextIfChanged(
    join(slugDir, "shadcn-theme.css"),
    buildShadcnCssVariables(system, { includeCjk: appendLegacyCjk })
  );
  writeTextIfChanged(
    join(slugDir, "tokens.json"),
    `${JSON.stringify(buildDtcgTokens(system), null, 2)}\n`
  );
  writeTextIfChanged(
    join(slugDir, "figma-variables.json"),
    `${JSON.stringify(buildFigmaVariables(system), null, 2)}\n`
  );
  const publishedPrimitivesCode =
    slug === "tone" && existsSync(TONE_MODULES_DIR)
      ? assembleTonePrimitives(TONE_MODULES_DIR, { includeShowcaseDefault: false })
      : system.primitivesCode;
  writeTextIfChanged(join(slugDir, "primitives.tsx"), publishedPrimitivesCode);

  for (const fileName of COMPANION_FILES) {
    const companionPath = join(slugDir, fileName);
    const companionCode = loaded.companions[fileName];
    if (companionCode !== undefined) {
      writeTextIfChanged(companionPath, companionCode);
    } else if (existsSync(companionPath)) {
      rmSync(companionPath, { force: true });
    }
  }

  for (const scene of system.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const code = system.examples[scene.id];
    if (code) {
      writeTextIfChanged(join(slugDir, scene.file), code);
    }
  }

  if (slug === "tone") {
    emitToneModularSlices(slugDir, join(TONE_DIR, "styles"));
  }
}

function main() {
  // 0a. Compile & validate single-source tokens (skipped when already orchestrated by build:registry)
  if (!process.argv.includes("--skip-tokens")) {
    buildSingleSourceTokens(ROOT);
  }

  // 0b. Deterministically assemble Tone UI single-file entrypoints from modular sources
  syncToneAssembledEntrypoints();

  const loadedSystems = listSystemDirs().map(readSystemPack);
  const systems = loadedSystems.map((item) => item.pack);
  const generatorHash = computeGeneratorHash();
  const nextSlugHashes: Record<string, string> = {};
  for (const loaded of loadedSystems) {
    nextSlugHashes[loaded.pack.manifest.slug] = computeSlugHash(generatorHash, loaded);
  }
  const contentHash = computeGlobalHash(generatorHash, nextSlugHashes);
  const forceRebuild = process.argv.includes("--force");

  if (
    !forceRebuild &&
    existsSync(HASH_PATH) &&
    readFileSync(HASH_PATH, "utf-8").trim() === contentHash &&
    outputsComplete(loadedSystems)
  ) {
    console.log(
      `[build-registry] Up-to-date (${systems.length} systems, hash=${contentHash}); skipping rewrite.`
    );
    return;
  }

  const generatedAt = new Date().toISOString();
  const prevSlugHashes = forceRebuild ? {} : readPreviousSlugHashes();

  // 1. Slim manifest index for Worker routes, SEO, /llms.txt, /api/systems, /mcp
  const manifestEntries: SystemManifestIndexEntry[] = systems.map(({ manifest: m }) => {
    const cluster = resolveThemeCluster(m);
    return {
      id: m.id,
      slug: m.slug,
      name: m.name,
      tagline: m.tagline,
      ...(m.shortTag ? { shortTag: m.shortTag } : {}),
      ...(m.tags && m.tags.length > 0 ? { tags: m.tags } : {}),
      kind: m.kind,
      category: m.category,
      ...(cluster ? { cluster } : {}),
      defaultMode: m.defaultMode,
      supportsModes: m.supportsModes,
      ...(m.modeProvenance ? { modeProvenance: m.modeProvenance } : {}),
      ...(m.sourceSurface ? { sourceSurface: m.sourceSurface } : {}),
      ...(m.openSource ? { openSource: m.openSource } : {}),
      ...(m.references && m.references.length > 0 ? { references: m.references } : {}),
      swatches: m.swatches,
      signatureTraits: m.signatureTraits,
      fontImportUrls: m.fontImportUrls,
      scenes: m.scenes.map((s) => ({
        id: s.id,
        file: s.file,
        title: s.title,
        ...(s.role ? { role: s.role } : {}),
        ...(s.archetype ? { archetype: s.archetype } : {}),
      })),
    };
  });

  const manifestIndex: ToneNoteManifestIndex = {
    generatedAt,
    contentHash,
    systems: manifestEntries,
  };

  // 2. Ultra-slim gallery index for browser SPA cards, search, filters, Quick Compare pickers
  const galleryEntries: GallerySystemEntry[] = systems.map(({ manifest: m }) => {
    const cluster = resolveThemeCluster(m);
    return {
      ...buildGalleryEntry(m),
      ...(cluster ? { cluster } : {}),
    };
  });

  const galleryIndex: ToneNoteGalleryIndex = {
    generatedAt,
    contentHash,
    systems: galleryEntries,
  };

  mkdirSync(OUT_DIR, { recursive: true });
  writeTextIfChanged(
    join(OUT_DIR, "gallery-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteGalleryIndex } from "../types.ts";\n\nexport const tonenoteGalleryIndex: ToneNoteGalleryIndex = ${JSON.stringify(galleryIndex)} as ToneNoteGalleryIndex;\n`
  );
  writeTextIfChanged(
    join(OUT_DIR, "manifest-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteManifestIndex } from "../types.ts";\n\nexport const tonenoteManifestIndex: ToneNoteManifestIndex = ${JSON.stringify(manifestIndex)} as ToneNoteManifestIndex;\n`
  );

  // Remove deprecated/legacy generated artifacts if present on disk
  for (const legacyFile of ["catalog.ts", "bundle.ts"] as const) {
    const legacyPath = join(OUT_DIR, legacyFile);
    if (existsSync(legacyPath)) {
      rmSync(legacyPath, { force: true });
    }
  }

  // 3. Pure-static public pack files in apps/web/public/packs/<slug>/
  for (const legacyDir of [LEGACY_PRIVATE_PACKS_DIR, LEGACY_PRIVATE_REGISTRY_DIR]) {
    if (existsSync(legacyDir)) {
      rmSync(legacyDir, { recursive: true, force: true });
    }
  }
  mkdirSync(PUBLIC_PACKS_DIR, { recursive: true });
  const activeSlugs = new Set(systems.map((s) => s.manifest.slug));
  for (const existing of readdirSync(PUBLIC_PACKS_DIR, { withFileTypes: true })) {
    if (existing.isDirectory() && !activeSlugs.has(existing.name)) {
      rmSync(join(PUBLIC_PACKS_DIR, existing.name), { recursive: true, force: true });
    }
  }

  let rebuiltSlugs = 0;
  let cachedSlugs = 0;
  for (const loaded of loadedSystems) {
    const slug = loaded.pack.manifest.slug;
    const isUnchanged =
      !forceRebuild && prevSlugHashes[slug] === nextSlugHashes[slug] && slugOutputsComplete(loaded);
    if (isUnchanged) {
      cachedSlugs += 1;
      continue;
    }
    writePublicPackFiles(loaded, contentHash);
    rebuiltSlugs += 1;
  }

  // 4. shadcn v3 Custom Registry + AI Component Manifest + Pure-Static Site Assets for Tone UI
  const legacyDahuangRegDir = join(PUBLIC_REGISTRY_DIR, "dahuang");
  if (existsSync(legacyDahuangRegDir)) {
    rmSync(legacyDahuangRegDir, { recursive: true, force: true });
  }
  const toneLoaded = loadedSystems.find((item) => item.pack.manifest.slug === "tone");
  if (toneLoaded) {
    const { regDir, registryIndex } = buildToneShadcnRegistry(toneLoaded, contentHash, generatedAt);
    const { frameworkRegistryEntries } = buildFrameworkAgnosticCore({
      rootDir: ROOT,
      publicPacksDir: PUBLIC_PACKS_DIR,
      publicRegistryDir: PUBLIC_REGISTRY_DIR,
      canonicalOrigin: CANONICAL_ORIGIN,
      mergeIntoRegistryIndex: false,
    });
    const frameworkLibNames = new Set(frameworkRegistryEntries.map((entry) => entry.name));
    const mergedRegistryIndex = {
      ...registryIndex,
      items: [
        ...registryIndex.items.filter(
          (entry) => typeof entry.name !== "string" || !frameworkLibNames.has(entry.name)
        ),
        ...frameworkRegistryEntries,
      ],
    };
    writeTextIfChanged(
      join(regDir, "registry.json"),
      `${JSON.stringify(mergedRegistryIndex, null, 2)}\n`
    );
    buildStaticSiteAssets({
      rootDir: ROOT,
      publicDir: PUBLIC_DIR,
      publicPacksDir: PUBLIC_PACKS_DIR,
      publicRegistryDir: PUBLIC_REGISTRY_DIR,
      manifestIndex,
      tonePack: toneLoaded.pack,
      origin: CANONICAL_ORIGIN,
    });
    const keepToneRootJson = new Set<string>([
      "registry.json",
      "manifest.json",
      "slug-index.json",
      "retrieval-map.json",
      "contracts.json",
      "catalog.json",
      "a2ui-catalog.json",
      "openui-library.json",
      "audit-rules.json",
      "principles.json",
      "theme.json",
      "fonts.json",
      ...TONE_FONT_PRESETS.map((preset) => `fonts-${preset.id}.json`),
      ...mergedRegistryIndex.items
        .map((entry) => entry.name)
        .filter((name): name is string => typeof name === "string")
        .map((name) => `${name}.json`),
    ]);
    pruneStaleFiles(regDir, keepToneRootJson, (name) => name.endsWith(".json"));
    writeAiSiteStats();
  }

  writeFileSync(SLUG_HASHES_PATH, `${JSON.stringify(nextSlugHashes, null, 2)}\n`, "utf-8");
  writeFileSync(HASH_PATH, `${contentHash}\n`, "utf-8");

  const brandCount = systems.filter((s) => s.manifest.kind === "brand").length;
  const themeCount = systems.length - brandCount;
  console.log(
    `[build-registry] Built ${systems.length} systems (${brandCount} brands + ${themeCount} themes, rebuilt=${rebuiltSlugs}, cached=${cachedSlugs}, hash=${contentHash}) -> gallery-index.ts, manifest-index.ts, apps/web/public/packs/, apps/web/public/r/tone/, static site assets & offline tone.mjs`
  );
}

function writeAiSiteStats(): void {
  const aiPaths = [
    "/packs/tone/SKILL.md",
    "/r/tone/start.md",
    "/llms.txt",
    "/.well-known/skills/tone-ui/scripts/tone.mjs",
    "/packs/tone/tone.css",
    "/r/tone/registry.json",
    "/r/tone/audit-rules.json",
    "/r/tone/lite.md",
    "/r/tone/index/intents.md",
    "/r/tone/tokens/core.md",
    "/packs/tone/tokens/index.json",
    "/packs/tone/styles/index.json",
    "/r/tone/recipes/index.md",
    "/r/tone/retrieval-map.json",
    "/r/tone/slug-index.json",
    "/r/tone/api/button.md",
    "/.well-known/skills/index.json",
    "/r/tone/guides/align.md",
    "/r/tone/guides/workdir.md",
    "/r/tone/guides/multi-agent.md",
    "/r/tone/guides/review-dispatch.md",
    "/r/tone/guides/critic.md",
    "/r/tone/guides/ux-walkthrough.md",
    "/skill/review.md",
    "/r/tone/principles.json",
    "/packs/tone/tone-inspector.js",
    "/r/tone/contracts.json",
    "/packs/tone/tokens.css",
    "/packs/tone/DESIGN.md",
    "/r/tone/llms.txt",
    "/r/tone/manifest.json",
    "/llms-full.txt",
    "/packs/tone/tone-vanilla.js",
    "/r/tone-vue/registry.json",
    "/r/tone/guides/genui.md",
    "/packs/tone/tone-sdk.js",
    "/r/tone/sdk.json",
    "/r/tone/json-render.json",
    "/r/tone/json-render-core.json",
    "/r/tone/json-render-openui.json",
    "/r/tone/json-render-protocols.json",
    "/r/tone/json-render-channels.json",
    "/r/tone/catalog.json",
    "/r/tone/a2ui-catalog.json",
    "/r/tone/openui-library.json",
    "/r/tone/native/ToneTokens.swift",
    "/r/tone/native/ToneTheme.kt",
    "/r/tone/native/ToneTokens.dart",
    "/r/tone/native/ToneTokens.rn.ts",
    "/r/tone/native/ToneTokens.ets",
    "/r/tone/native/tone.wxss",
  ] as const;

  const endpointBytes: Record<string, number> = {};
  for (const relPath of aiPaths) {
    const absPath = join(PUBLIC_DIR, relPath.slice(1));
    if (existsSync(absPath)) {
      endpointBytes[relPath] = statSync(absPath).size;
    }
  }

  const onDemandBytes =
    (endpointBytes["/packs/tone/SKILL.md"] ?? 0) +
    (endpointBytes["/r/tone/start.md"] ?? 0) +
    (endpointBytes["/r/tone/api/button.md"] ?? 0);
  const fullDumpBytes =
    (endpointBytes["/packs/tone/tokens.css"] ?? 0) +
    (endpointBytes["/r/tone/llms.txt"] ?? 0) +
    (endpointBytes["/packs/tone/DESIGN.md"] ?? 0);

  let reactCatalogCount = 0;
  const catalogGroups: Record<string, number> = {
    layout: 0,
    feedback: 0,
    input: 0,
    navigation: 0,
    data: 0,
    charts: 0,
    overlay: 0,
    ai: 0,
  };
  const openuiLibPath = join(PUBLIC_DIR, "r/tone/openui-library.json");
  if (existsSync(openuiLibPath)) {
    const openuiLib = JSON.parse(readFileSync(openuiLibPath, "utf-8")) as {
      componentCount?: number;
      componentGroups?: Array<{ name?: string; components?: unknown[] }>;
    };
    reactCatalogCount = openuiLib.componentCount ?? 0;
    const groupKeyMap: Record<string, string> = {
      Layout: "layout",
      Feedback: "feedback",
      Inputs: "input",
      Navigation: "navigation",
      Data: "data",
      Charts: "charts",
      Overlays: "overlay",
      AI: "ai",
    };
    for (const group of openuiLib.componentGroups ?? []) {
      const mapped = group.name ? groupKeyMap[group.name] : undefined;
      if (mapped && Array.isArray(group.components)) {
        catalogGroups[mapped] = group.components.length;
      }
    }
  }

  const vueCompDir = join(ROOT, "packages/vue/src/components");
  const vueComponentCount = existsSync(vueCompDir)
    ? readdirSync(vueCompDir).filter((name) => name.endsWith(".vue")).length
    : 0;

  const outPath = join(ROOT, "apps/web/src/data/ai-site-stats.generated.ts");
  const catalogGroupLines = Object.entries(catalogGroups).map(
    ([key, value]) => `    ${key}: ${value},`
  );
  const endpointByteLines = Object.entries(endpointBytes).map(
    ([key, value]) => `    ${JSON.stringify(key)}: ${value},`
  );
  const source = [
    "// AUTO-GENERATED by scripts/build-registry.ts — DO NOT EDIT.",
    "export interface AiSiteStats {",
    "  readonly onDemandBytes: number;",
    "  readonly fullDumpBytes: number;",
    "  readonly reactCatalogCount: number;",
    "  readonly vueComponentCount: number;",
    "  readonly catalogGroups: Readonly<{",
    "    readonly layout: number;",
    "    readonly feedback: number;",
    "    readonly input: number;",
    "    readonly navigation: number;",
    "    readonly data: number;",
    "    readonly charts: number;",
    "    readonly overlay: number;",
    "    readonly ai: number;",
    "  }>;",
    "  readonly endpointBytes: Readonly<Record<string, number>>;",
    "}",
    "",
    "export const AI_SITE_STATS: AiSiteStats = {",
    `  onDemandBytes: ${onDemandBytes},`,
    `  fullDumpBytes: ${fullDumpBytes},`,
    `  reactCatalogCount: ${reactCatalogCount},`,
    `  vueComponentCount: ${vueComponentCount},`,
    "  catalogGroups: {",
    ...catalogGroupLines,
    "  },",
    "  endpointBytes: {",
    ...endpointByteLines,
    "  },",
    "};",
    "",
  ].join("\n");
  writeTextIfChanged(outPath, source);
}

if (isDirectExecution(import.meta.url)) {
  main();
}
