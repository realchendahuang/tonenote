import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import ts from "typescript";
import { getThemeCluster, type ThemeClusterId } from "../packages/core/src/clusters.ts";
import {
  buildDtcgTokens,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  exportCompose,
  exportMiniProgram,
  exportSwiftUI,
  extractBrandTokens,
  renderTokensCss,
  TONE_UI_VERSION,
  type GallerySystemEntry,
  type SystemKind,
  type SystemManifest,
  type SystemManifestIndexEntry,
  type SystemPack,
  type ToneNoteGalleryIndex,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import {
  assembleToneExtensions,
  assembleTonePrimitives,
  buildToneModularSlicesFromModules,
  buildToneUiComponentItems,
  listToneModuleFiles,
  listToneUiComponentNames,
  type ToneArchitectureLayer,
  type ToneModularSliceName,
} from "./tone-bundler.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const TONE_DIR = join(SYSTEMS_ROOT, "brands/tone");
const TONE_MODULES_DIR = join(TONE_DIR, "modules");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; root: string }> = [
  { kind: "brand", root: join(SYSTEMS_ROOT, "brands") },
  { kind: "theme", root: join(SYSTEMS_ROOT, "themes") },
];
const OUT_DIR = join(ROOT, "packages/core/src/generated");
const PUBLIC_PACKS_DIR = join(ROOT, "apps/web/public/_packs");
const PUBLIC_REGISTRY_DIR = join(ROOT, "apps/web/public/_r");
const HASH_PATH = join(OUT_DIR, ".build-hash");
const SLUG_HASHES_PATH = join(OUT_DIR, ".slug-hashes.json");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const COMPANION_FILES = ["extensions.tsx", "showcase.tsx"] as const;
const TONE_REGISTRY_FILES = [
  "registry.json",
  "base.json",
  "primitives.json",
  "extensions.json",
  "all.json",
  "glass.json",
  "glass-liquid.json",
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
  "manifest.json",
  "llms.txt",
] as const;
const TONE_NATIVE_FILES = ["ToneTokens.swift", "ToneTheme.kt", "tone.wxss"] as const;
const STALE_PACK_FILES = ["brand.json", "bundle.zip", "bundle-cjk.zip"] as const;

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

function writeTextIfChanged(filePath: string, content: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  writeFileSync(filePath, content, "utf-8");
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
    const names = readdirSync(group.root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
      .map((entry) => entry.name)
      .sort((a, b) => {
        const aPath = join(group.root, a, "pack.json");
        const bPath = join(group.root, b, "pack.json");
        if (existsSync(aPath) && existsSync(bPath)) {
          const aId = (JSON.parse(readFileSync(aPath, "utf-8")) as SystemManifest).id;
          const bId = (JSON.parse(readFileSync(bPath, "utf-8")) as SystemManifest).id;
          return aId.localeCompare(bId);
        }
        return a.localeCompare(b);
      });

    for (const slug of names) {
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
    } else if (entry.isFile() && /\.(?:tsx?|mts|cts)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function computeGeneratorHash(): string {
  const hash = createHash("sha256");
  const sourcePaths: string[] = [
    join(ROOT, "scripts/build-registry.ts"),
    join(ROOT, "scripts/tone-bundler.ts"),
    ...collectSourceFilesRecursive(
      join(ROOT, "packages/core/src"),
      new Set(["generated", "__tests__"])
    ),
  ];

  for (const fullPath of sourcePaths) {
    if (!existsSync(fullPath)) continue;
    hash.update(`__src:${fullPath.slice(ROOT.length + 1)}\n`);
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
  for (const libFile of ["utils.json", "portal.json", "format.json", "motion.json"]) {
    if (!existsSync(join(toneRegDir, libFile))) return false;
  }
  for (const uiName of listToneUiComponentNames(TONE_MODULES_DIR)) {
    if (!existsSync(join(toneRegDir, `${uiName}.json`))) return false;
  }
  const toneNativeDir = join(toneRegDir, "native");
  for (const nativeFile of TONE_NATIVE_FILES) {
    if (!existsSync(join(toneNativeDir, nativeFile))) return false;
  }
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
    !toneRegistryOutputsComplete()
  ) {
    return false;
  }

  return true;
}

function compactTypeText(raw: string, maxLen = 96): string {
  const single = raw.replace(/\s+/g, " ").trim();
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

function extractPropsFromTypeMembers(
  members: ts.NodeArray<ts.TypeElement>,
  sf: ts.SourceFile
): ParsedPropSpec[] {
  const props: ParsedPropSpec[] = [];
  for (const member of members) {
    if (!ts.isPropertySignature(member) || !member.name) continue;
    const propName = member.name.getText(sf).replace(/^["']|["']$/g, "");
    if (!propName || propName.startsWith("_")) continue;
    props.push({
      name: propName,
      type: member.type ? compactTypeText(member.type.getText(sf)) : "unknown",
      ...(member.questionToken ? {} : { required: true }),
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
  if (source === "blocks.tsx" || name.endsWith("Block")) {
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
  if (/(MobileHeader|BottomTabBar|ActionSheet|SwipeRow|PullRefresh|DesktopTitlebar)/.test(name)) {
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

  // Pass 1a: collect interface and type alias own prop definitions & named parent references
  for (const stmt of sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      ownPropsMap.set(name, extractPropsFromTypeMembers(stmt.members, sf));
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
        ownPropsMap.set(name, extractPropsFromTypeMembers(stmt.type.members, sf));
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
            own.push(...extractPropsFromTypeMembers(t.members, sf));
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
      return { propsType: ref.name, props: filtered };
    }
    if (ts.isTypeLiteralNode(typeNode)) {
      return { props: extractPropsFromTypeMembers(typeNode.members, sf) };
    }
    if (ts.isIntersectionTypeNode(typeNode)) {
      let propsType: string | undefined;
      const lists: ParsedPropSpec[][] = [];
      for (const t of typeNode.types) {
        if (ts.isTypeLiteralNode(t)) {
          lists.push(extractPropsFromTypeMembers(t.members, sf));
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

        const { kind, category } = classifyExportedSymbol(name, source);
        const { registryItem, installCommand } = resolveItemAndInstall(name);
        let propsType: string | undefined;
        let props: ParsedPropSpec[] = [];

        let init: ts.Expression | undefined = decl.initializer;
        while (init && (ts.isAsExpression(init) || ts.isParenthesizedExpression(init))) {
          init = init.expression;
        }

        if (init) {
          if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) {
            const resolved = resolveParamProps(init.parameters[0]);
            propsType = resolved.propsType;
            props = resolved.props;
          } else if (ts.isCallExpression(init)) {
            const renderArg =
              init.arguments.length > 0 &&
              (ts.isArrowFunction(init.arguments[0]) || ts.isFunctionExpression(init.arguments[0]))
                ? init.arguments[0]
                : undefined;
            const defaults = extractDefaultPropsFromParam(renderArg?.parameters[0], sf);
            const typeArgs = init.typeArguments;
            if (typeArgs && typeArgs.length >= 2) {
              const resolved = resolveTypeNodeProps(typeArgs[1]);
              propsType = resolved.propsType;
              props = enrichPropsWithDefaults(resolved.props, defaults);
            } else if (renderArg) {
              const resolved = resolveParamProps(renderArg.parameters[0]);
              propsType = resolved.propsType;
              props = resolved.props;
            }
          }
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

  return specs;
}

function buildToneLlmsTxt(
  components: ParsedComponentSpec[],
  hasExtensions: boolean,
  stats: { uiComponentCount: number; modularSliceCount: number; blockCount: number }
): string {
  const byCategory = new Map<string, string[]>();
  for (const comp of components) {
    const list = byCategory.get(comp.category) ?? [];
    list.push(comp.name);
    byCategory.set(comp.category, list);
  }

  const categoryOrder = [
    "glass",
    "fluid",
    "shells",
    "mobile",
    "forms",
    "navigation",
    "overlays",
    "feedback",
    "data-display",
    "patterns",
    "charts",
    "ai-workbench",
    "editorial",
    "blocks",
    "motion",
    "theming",
    "icons",
    "utilities",
  ];
  const categoryLines: string[] = [];
  for (const cat of categoryOrder) {
    const items = byCategory.get(cat);
    if (items && items.length > 0) {
      categoryLines.push(`- **${cat}** (${items.length}): ${items.join(", ")}`);
    }
  }
  for (const [cat, items] of byCategory.entries()) {
    if (!categoryOrder.includes(cat) && items.length > 0) {
      categoryLines.push(`- **${cat}** (${items.length}): ${items.join(", ")}`);
    }
  }

  const addAllCmd = hasExtensions
    ? `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/all.json`
    : `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json ${CANONICAL_ORIGIN}/r/tone/primitives.json`;

  const displayVer = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

  return `# Tone UI (TN-BRAND-111 ${displayVer})

> Physical WebGL2 Liquid Glass & Razor-Clean Architectural Neutral Studio design system for React 19 + Tailwind CSS v4 + \`@base-ui/react\` (zero Radix UI). Built on ONE clear principle: **real WebGL2 physical Liquid Glass on interactive controls, floating overlays, and focal media cards — over pure monochrome architectural studio panels** (\`#FBFBFC\` / \`#ECECEE\` Light, \`#08090A\` / \`#121315\` Dark, 1px hairline rails — zero pastel gradient fog, zero fake rainbow CSS borders, zero milky CSS-blur card spam). Powered by an idle-0-rAF singleton WebGL2 optical engine (\`cursorLight\`, \`MIRROR\`, press \`GLOW\`, rubber-band \`PULL\`, opt-in \`COHESION\`, underdamped liquid drop springs, \`0.12\` optical dispersion) with calibrated presets (\`clear\` 0-blur bevels, \`card\` 3px radial bend, \`dialog\` 10px \`frostMix 0.89\`, \`tinted\`, \`pill\`). Ships \`Geist Variable\` + \`Geist Mono Variable\` (\`ss09\` slashed-zero) + metric-calibrated \`Tone CJK Sans\`, 1.5px optical icons, **${stats.uiComponentCount}** standalone atomic UI components, **${stats.modularSliceCount}** modular slices across **5 layers (L0–L4)**, **${stats.blockCount}** data-driven business Blocks, native iOS 26 \`.glassEffect()\` / Android Compose / WeChat Mini Program bridges, and **${components.length}** reusable exports.

## 5 Physical Liquid Glass & Architectural Redlines (Non-Negotiable)
1. **Glass on Controls, Overlays & Focal Media Cards; Plain Architectural Neutral Panels for Layouts**: Page chrome, sidebars, tables, forms, code blocks, and structural containers stay razor-clean monochrome neutral (\`#FBFBFC\` / \`#FFFFFF\` / \`#ECECEE\` Light; \`#08090A\` / \`#0D0E10\` / \`#121315\` Dark; 1px \`--tone-rail\` hairlines). Never smear pastel gradient fog across backgrounds, never add fake RGB rainbow CSS borders, and never coat structural wrappers in milky 20px CSS blur.
2. **Real Singleton WebGL2 Optics (Idle 0-rAF) + Full-Screen Optical Waves**: Mount \`ToneLiquidLayer\` presets directly on controls & floating chrome—\`clear\` (\`blur=0\`, optical bevel bending crisp 40px \`.tone-optical-grid\` lines across \`ToneButton\`, single-body \`ToneButtonGroup\`, \`ToneInput surface="glass"\`, and \`ToneSelect\`), \`tinted\` (\`edgeClear=0.02\` silicon-gloss pills), \`card\` (\`bendMode="radial"\`, \`blur=3\`, zero harsh light outline), \`dialog\` (\`rounded-[38px]\`, \`blur=10.25\`, \`frostMix=0.89\`, \`0.3px\` hairline, \`data-tone-glass-skip=""\` self-snapshot guard, borderless interior + \`ToneDialogAction\`), \`ToneLiquidPopup\` (\`stretch\`/\`morph\` menus), domed WebGL2 \`ToneCheckbox\`, pure-white-to-magnifying-droplet \`ToneSlider\` (12px track, 1.86× droplet) & drag/flick \`ToneSwitch\` (64×28px), \`384×96px\` monochrome \`fill={false}\` \`ToneSlideToConfirm size="hero"\`, plus \`toneSweepPage\` (\`band\` theme wave + \`wave\` navigation) & \`toneGatherPage\` toast ripples. Keep tracks Apple-calibrated soft neutral (\`#C6C5C9\` / \`#34353B\`) + sky-blue accent (\`#3291FF\`), never harsh jet-black slider bars.
3. **Zero Redundant Copy & Zero Candy Badges**: Keep UI copy minimal and direct—no design jargon, parenthetical explanations, or explanatory subtitles. Render table statuses borderless with \`<ToneBadge variant="plain" dot />\`.
4. **Zero Serif, Geist + CJK Engineering & Optical Icons**: Use \`--tone-font-sans\` (\`Geist Variable\` + \`Tone CJK Sans\` 96% size-adjusted CJK stack) + \`.tone-tabular\` for KPI numbers and headings, \`formatToneNumber\` for typographic minus \`−\`, and \`ToneIcon\` (\`TONE_ICON_STROKE = 1.5\` + \`absoluteStrokeWidth\`) across UI icons. Reserve \`--tone-font-mono\` (\`Geist Mono Variable\` with \`ss09\` slashed-zero, zero scaled CJK override for 2ch alignment) for code, IDs, CLI commands, and \`--tone-font-kbd\` for \`<ToneKbd>\`.
5. **Base UI A11y, Expressive Liquid Physics & Idle 0-rAF Discipline**: Never use \`transition-all\`, \`ease-in\`, or hover card lift/scale. Build overlays & form controls on \`@base-ui/react\`, wrap root in \`<ToneMotionRoot>\`, keep WebGL2 strictly idle-0-rAF at rest, keep Web Audio micro-acoustics opt-in (\`ToneSoundProvider\` default off), honor \`prefers-reduced-motion\`, \`prefers-reduced-transparency\`, \`prefers-contrast: more\`, \`forced-colors: active\`, and \`data-tone-surface="solid"\`, guard Enter-to-submit with IME composition checks, and only reference \`var(--tone-*)\` declared in \`tokens.css\`.

## 5-Layer Architecture & 30-Second Installation
- **Complete Suite**: \`${addAllCmd}\`
- **L0 · Foundations & Utilities**: \`base.json\` (architectural monochrome tokens + \`.tone-stage\` / \`.tone-optical-grid\` + achromatic glass fallbacks + Tailwind v4 bridge), \`utils.json\`, \`portal.json\`, \`format.json\`, \`motion.json\`, \`icons.json\` (1.5px \`ToneIcon\` + 24 animated icons)
- **L1 · Atomic Primitives (${stats.uiComponentCount} single-component \`ui/*.json\` + \`avatar.json\` / \`empty-state.json\`)**:
  - Install any primitive individually, e.g. \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/button.json\` (\`switch\`, \`slider\`, \`segmented-control\`, \`card\`, \`dialog\`, \`split-button\`, \`inline-edit\`, \`time-picker\`, \`progress-ring\`, \`tree-select\`, \`lightbox\`, \`mention-input\`, \`color-picker\`, \`callout\`, \`toc\`, \`rating\`, \`carousel\`, and all Base UI primitives; controls using WebGL2 automatically resolve \`glass.json\`)
- **L2 · Physical WebGL2 Liquid Glass, Spatial Chrome, Shells & Fluid**:
  - \`glass.json\` (unified idle-0-rAF singleton WebGL2 optical engine + full-screen optical waves + presets \`clear\`/\`tinted\`/\`card\`/\`dialog\`/\`pill\`: \`ToneLiquidLayer\`, \`ToneLiquidPopup\`, \`ToneLiquidSurface\`, \`ToneLiquidLens\`, \`ToneLiquidCheckbox\` / \`useToneLiquidCap\`, \`ToneLiquidSegmentedControl\`, \`ToneLiquidActionButton\`, \`ToneSlideToConfirm\`, \`ToneLiquidSlider\`, \`ToneLiquidSwitch\`, \`toneSweepPage\`, \`toneGatherPage\`, \`toneLeanPage\`, \`tonePullPage\`, \`getToneLiquidEngine\`, \`ToneGlass\`, \`ToneGlassPill\`, \`ToneProgressiveBlur\`, \`ToneScrollHeader\`, \`ToneGlassSwap\`, \`ToneGlassReveal\`; \`glass-liquid.json\` kept as a lightweight compatibility re-export)
  - \`fluid.json\` (\`ToneFluidTray\`, \`ToneDynamicPill\`, \`ToneSelectionToolbar\`)
  - \`shells.json\` (\`ToneAppShell\`, \`TonePageHeader\`, \`ToneSettingsSection\`)
  - \`mobile.json\` (\`ToneMobileHeader\`, \`ToneBottomTabBar\`, \`ToneFloatingDock\`, \`ToneActionSheet\`, \`ToneSwipeRow\`, \`TonePullRefresh\`, \`ToneDesktopTitlebar\`)
- **L3 · Vertical Domain Kits**:
  - \`patterns.json\` (SaaS workbench: \`ToneSplitPane\`, \`ToneDateRangePicker\`, \`ToneFilterBar\`, \`ToneShortcutRecorder\`, \`TonePropertyInspector\`, \`ToneMasterDetail\`, \`ToneNotificationCenter\`, \`ToneActivityFeed\`, \`ToneKanbanBoard\`, \`TonePermissionMatrix\`, \`ToneApiKeyList\`, \`TonePricingTable\`)
  - \`ai.json\` (AI Agent Studio: \`ToneArtifactCanvas\`, \`ToneChatThread\`, \`ToneToolCallCard\`, \`ToneContextTray\`, \`ToneAgentGraph\`, \`ToneReasoningPanel\`, \`ToneCitationChip\`, \`ToneSourcesBar\`, \`ToneDiffViewer\`, \`ToneAgentTree\`, \`ToneTokenMeter\`, \`ToneAgentPlanCard\`)
  - \`ai-stream.json\` (Streamdown: \`ToneStreamMarkdown\`, \`ToneInlineReview\`)
  - \`charts.json\` (8-step + colorblind-safe SVG charts: \`ToneLineAreaChart\`, \`ToneBarChart\`, \`ToneComboChart\`, \`ToneSparkline\`, \`ToneDonutChart\`, \`ToneHeatmapGrid\`, \`ToneMatrixHeatmap\`, \`ToneFunnelChart\`, \`ToneRadialGauge\`, \`ToneBreakdownBar\`, \`ToneChartSyncProvider\`, \`ToneChartCard\`)
  - \`data-grid.json\` (TanStack Table v9 + Virtual: \`ToneVirtualDataGrid\`)
  - \`editorial.json\` (Brand Portal & Knowledge: \`ToneEditorialHero\`, \`ToneEditorialSection\`, \`ToneIndexedList\`, \`ToneFeatureStage\`, \`ToneDirectoryHeader\`, \`ToneDirectoryBar\`, \`ToneShowcaseCard\`, \`ToneActionTile\`, \`ToneMarquee\`, \`ToneSlashMenu\`, \`ToneAnnotationThread\`, \`ToneDocumentHeader\`, \`ToneBookmarkCard\`)
- **L4 · Production Business Blocks (${stats.blockCount} data-driven templates)**:
  - \`blocks.json\`: \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/blocks.json\`
- **Namespace (\`components.json\`)**: \`{ "registries": { "@tone": "${CANONICAL_ORIGIN}/r/tone/{name}.json" } }\`

## Ergonomic Attributes (Single Architectural Standard)
- \`data-tone-font-size\`: \`13 | 14 | 15 | 16\` (also accepts \`compact | comfortable | large\`; local UI type scale with 10px \`2xs\` floor and 20px \`xl-plus\` rung)
- \`data-tone-density\`: \`compact\` (also \`data-density="compact"\`)
- \`data-tone-surface\`: \`solid\` (accessibility opaque-surface opt-out)
- \`data-tone-motion\`: \`fluid | crisp | instant\`

## Component Inventory (${components.length} Exports)
${categoryLines.join("\n")}

## Native Token & Physical Glass Bridges (Web Component Suite + Native iOS / Android / MiniProgram)
- **SwiftUI (iOS 26 \`.glassEffect()\` + Architectural Studio Palette + \`ToneLiquidPreset\` & \`ToneStageBackground\` + Concentric Radius + \`ToneSFSymbol\` + \`ToneHaptics\` + \`ToneSound\`)**: \`${CANONICAL_ORIGIN}/r/tone/native/ToneTokens.swift\`
- **Jetpack Compose (Material 3 + \`LocalToneColors\` + \`ToneLiquidPreset\` & \`toneStageSurface\` + \`reduceTransparency\` + Android 12+ \`RenderEffect\`/Haze + \`ToneMaterialIcon\` + \`ToneHaptics\`)**: \`${CANONICAL_ORIGIN}/r/tone/native/ToneTheme.kt\`
- **WeChat Mini Program (WXSS + Monochrome Studio Ground + \`.tone-stage\` / \`.tone-optical-grid\` + Achromatic Glass Fallbacks + Concentric Radius + Progressive Edge Blur + \`.tone-prose\`)**: \`${CANONICAL_ORIGIN}/r/tone/native/tone.wxss\`

## AI Coding & Remote MCP Tools (Do NOT Load Full Source Files)
- **Remote MCP Endpoint**: \`${CANONICAL_ORIGIN}/mcp\` (Streamable HTTP JSON-RPC 2.0)
- \`search_components({ slug: "tone", query })\`: Search compact component specs before writing custom UI.
- \`get_component_spec({ slug: "tone", name })\`: Fetch exact props schema, architecture layer, and minimal install command for one component.
- \`get_design_tokens({ slug: "tone", format: "css" | "tailwind-v4" | "shadcn" | "dtcg" | "figma" | "swiftui" | "compose" | "miniprogram" })\`: Fetch web or native design tokens directly over MCP.
- **Machine Manifest**: \`${CANONICAL_ORIGIN}/r/tone/manifest.json\`
- **shadcn Registry Index**: \`${CANONICAL_ORIGIN}/r/tone/registry.json\`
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
  const usesGeistInCss = /Geist Variable/.test(pack.tokensCss);
  if (usesGeistInCss) {
    if (/\bInter Variable\b|\bJetBrains Mono\b/.test(pack.designMd)) {
      warnings.push(
        "DESIGN.md references Inter Variable / JetBrains Mono while tokens.css uses Geist Variable."
      );
    }
    if (/\bInter Variable\b|\bJetBrains Mono\b/.test(pack.skillMd)) {
      warnings.push(
        "SKILL.md references Inter Variable / JetBrains Mono while tokens.css uses Geist Variable."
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
  const summary = `[build-registry:tone] Verified consistency: ui=${stats.uiComponentCount}, slices=${stats.modularSliceCount}, blocks=${stats.blockCount}, exports=${stats.totalExports}, font=${usesGeistInCss ? "Geist Variable" : "custom"}`;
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

function buildToneShadcnRegistry(
  loaded: LoadedSystemPack,
  contentHash: string,
  generatedAt: string
): void {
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

  const baseItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "base",
    type: "registry:style",
    title: "Tone UI Architectural Neutral & Physical Liquid Glass Base Tokens",
    description:
      "Monochrome architectural studio CSS tokens (--tone-*), quiet stage & 40px optical grid utilities (.tone-stage, .tone-optical-grid), Apple-calibrated control tracks, achromatic glass fallbacks, ergonomic attributes, and Tailwind CSS v4 @theme inline bridge.",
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
        accent: extracted.light.secondary,
        "accent-foreground": extracted.light.foreground,
        "brand-accent": extracted.light.accent,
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
        accent: extracted.dark.secondary,
        "accent-foreground": extracted.dark.foreground,
        "brand-accent": extracted.dark.accent,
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
    docs: 'Import "./styles/tone-tokens.css" and "./styles/tone-tailwind.css" after `@import "tailwindcss";` in your global stylesheet, and wrap your app root in `<ToneMotionRoot>`.',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      systemId: pack.manifest.id,
      layer: "L0" as ToneArchitectureLayer,
      contentHash,
    },
  };

  const primitivesItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "primitives",
    type: "registry:ui",
    title: "Tone UI Physical WebGL2 Liquid Glass & Base UI Primitives",
    description:
      "Physical WebGL2 Liquid Glass controls & overlays (clear 0-blur bevels, 3px radial glass cards, 38px sculptural dialogs, white-to-magnifying-droplet Switch/Slider/SegmentedControl/Tabs/SlideToConfirm) paired with razor-clean architectural neutral panels powered by @base-ui/react, ToneProgressiveBlur, opt-in Web Audio micro-acoustics, unified 1.5px optical icons, ToneProse, formatToneNumber, motion/react physics wrappers, multi-snap ToneSheet, 7 empty states, and 24 animated SVG icons.",
    dependencies: ["@base-ui/react", "lucide-react", "motion"],
    registryDependencies: [`${baseUrl}/base.json`],
    files: [
      {
        path: "components/tone/primitives.tsx",
        type: "registry:ui",
        target: "src/components/tone/primitives.tsx",
        content: standalonePrimitivesCode,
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
      "Tone UI Extensions (Fluid Tray/Pill, Editorial & Knowledge Suite, Layout Shells, Mobile/Desktop, 8-Step Charts, AI Studio & SaaS Patterns)",
    description:
      "Fluid single-surface interactions (ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar), brand portal & knowledge editing suite, page layout shells (ToneAppShell, TonePageHeader, ToneSettingsSection), mobile & desktop glass shells, 8-step pure-neutral & colorblind-safe SVG charts, AI Agent Studio components, and SaaS workspace patterns.",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
    files: hasExtensions
      ? [
          {
            path: "components/tone/extensions.tsx",
            type: "registry:component",
            target: "src/components/tone/extensions.tsx",
            content: extensionsCode,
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

  const allItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "all",
    type: "registry:block",
    title: "Tone UI Complete Physical Liquid Glass Design System",
    description:
      "Installs Tone UI architectural monochrome CSS tokens, Tailwind v4 @theme inline bridge, @base-ui/react primitives with built-in idle-0-rAF WebGL2 Liquid Glass physics, progressive blur, 1.5px icons, 24 animated icons, fluid interactions, and production extensions.",
    dependencies: ["@base-ui/react", "lucide-react", "motion"],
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
        target: spec.target,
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
        target: spec.target,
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

  const registryIndex = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "tone",
    homepage: CANONICAL_ORIGIN,
    items: [
      baseItem,
      primitivesItem,
      extensionsItem,
      allItem,
      ...modularItems,
      ...uiComponentItems,
    ].map((item) => ({
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies,
      ...("registryDependencies" in item
        ? { registryDependencies: item.registryDependencies }
        : {}),
      files: item.files.map((f) => ({
        path: f.path,
        type: f.type,
        target: f.target,
      })),
      meta: {
        layer: item.meta.layer,
        ...("modular" in item.meta ? { modular: item.meta.modular } : {}),
        ...("component" in item.meta ? { component: item.meta.component } : {}),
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
  };

  const manifestDoc = {
    schemaVersion: "1.1.0",
    slug: "tone",
    id: pack.manifest.id,
    name: pack.manifest.name,
    version: TONE_UI_VERSION,
    generatedAt,
    contentHash,
    registryUrl: `${baseUrl}/registry.json`,
    llmsUrl: `${baseUrl}/llms.txt`,
    native: nativeUrls,
    architecture: {
      layers: {
        L0: "Monochrome studio ground tokens, 1px hairline rails, optical grid, typography, icons, motion & utilities",
        L1: "Base UI atomic primitives combining physical WebGL2 Liquid Glass controls with crisp neutral panels (individual ui/*.json)",
        L2: "Singleton idle-0-rAF WebGL2 Liquid Glass engine (clear/tinted/card/dialog/pill presets), spatial chrome, shells & fluid interactions",
        L3: "Vertical domain kits (AI Studio, SaaS Patterns, Charts, Data Grid, Editorial) on architectural panels + WebGL2 controls",
        L4: "End-to-end data-driven production business Blocks",
      },
      uiComponentCount,
      modularSliceCount,
      blockCount,
    },
    ergonomicAttributes: {
      fontSize: ["13", "14", "15", "16", "compact", "comfortable", "large"],
      density: ["comfortable", "compact"],
      surface: ["liquid-glass", "solid"],
      motion: ["fluid", "crisp", "instant"],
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
    components: allComponents,
  };

  verifyToneConsistency(pack, {
    uiComponentCount,
    modularSliceCount,
    blockCount,
    totalExports: allComponents.length,
  });

  const llmsTxt = buildToneLlmsTxt(allComponents, hasExtensions, {
    uiComponentCount,
    modularSliceCount,
    blockCount,
  });
  const nativeMeta = { name: pack.manifest.name.en };
  const nativeDir = join(regDir, "native");
  mkdirSync(nativeDir, { recursive: true });

  writeTextIfChanged(join(regDir, "registry.json"), `${JSON.stringify(registryIndex, null, 2)}\n`);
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
  writeTextIfChanged(join(regDir, "manifest.json"), `${JSON.stringify(manifestDoc, null, 2)}\n`);
  writeTextIfChanged(join(regDir, "llms.txt"), llmsTxt);
  writeTextIfChanged(
    join(nativeDir, "ToneTokens.swift"),
    exportSwiftUI(pack.tokensCss, nativeMeta)
  );
  writeTextIfChanged(join(nativeDir, "ToneTheme.kt"), exportCompose(pack.tokensCss, nativeMeta));
  writeTextIfChanged(join(nativeDir, "tone.wxss"), exportMiniProgram(pack.tokensCss, nativeMeta));
}

function writePublicPackFiles(loaded: LoadedSystemPack): void {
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

  writeTextIfChanged(join(slugDir, "pack.json"), `${JSON.stringify(system.manifest, null, 2)}\n`);
  writeTextIfChanged(join(slugDir, "SKILL.md"), system.skillMd);
  writeTextIfChanged(join(slugDir, "DESIGN.md"), system.designMd);
  writeTextIfChanged(join(slugDir, "tokens.css"), renderTokensCss(system, { includeCjk: false }));
  writeTextIfChanged(
    join(slugDir, "tailwind-v4.css"),
    buildTailwindV4ThemeCss(system, { includeCjk: false })
  );
  writeTextIfChanged(
    join(slugDir, "shadcn-theme.css"),
    buildShadcnCssVariables(system, { includeCjk: false })
  );
  writeTextIfChanged(
    join(slugDir, "tokens.json"),
    `${JSON.stringify(buildDtcgTokens(system), null, 2)}\n`
  );
  writeTextIfChanged(
    join(slugDir, "figma-variables.json"),
    `${JSON.stringify(buildFigmaVariables(system), null, 2)}\n`
  );
  writeTextIfChanged(join(slugDir, "primitives.tsx"), system.primitivesCode);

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
}

function main() {
  // 0. Deterministically assemble Tone UI single-file entrypoints from modular sources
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

  // 3. Static pack files in apps/web/public/_packs/<slug>/ (per-slug incremental; no prebuilt ZIPs)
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
    writePublicPackFiles(loaded);
    rebuiltSlugs += 1;
  }

  // 4. shadcn v3 Custom Registry + AI Component Manifest for Tone UI
  const legacyDahuangRegDir = join(PUBLIC_REGISTRY_DIR, "dahuang");
  if (existsSync(legacyDahuangRegDir)) {
    rmSync(legacyDahuangRegDir, { recursive: true, force: true });
  }
  const toneLoaded = loadedSystems.find((item) => item.pack.manifest.slug === "tone");
  if (toneLoaded) {
    buildToneShadcnRegistry(toneLoaded, contentHash, generatedAt);
  }

  writeFileSync(SLUG_HASHES_PATH, `${JSON.stringify(nextSlugHashes, null, 2)}\n`, "utf-8");
  writeFileSync(HASH_PATH, `${contentHash}\n`, "utf-8");

  const brandCount = systems.filter((s) => s.manifest.kind === "brand").length;
  const themeCount = systems.length - brandCount;
  console.log(
    `[build-registry] Built ${systems.length} systems (${brandCount} brands + ${themeCount} themes, rebuilt=${rebuiltSlugs}, cached=${cachedSlugs}, hash=${contentHash}) -> gallery-index.ts, manifest-index.ts, apps/web/public/_packs/, apps/web/public/_r/tone/`
  );
}

main();
