import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { deflateRawSync } from "node:zlib";
import ts from "typescript";
import {
  buildShadcnCssVariables,
  buildSystemSummary,
  buildSystemZipBytes,
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  buildDtcgTokens,
  buildFigmaVariables,
  buildGalleryEntry,
  createZipArchive,
  exportCompose,
  exportMiniProgram,
  exportSwiftUI,
  extractBrandTokens,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  type CatalogSystemEntry,
  type GallerySystemEntry,
  type SystemKind,
  type SystemManifest,
  type SystemManifestIndexEntry,
  type SystemPack,
  type ToneNoteCatalog,
  type ToneNoteGalleryIndex,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; root: string }> = [
  { kind: "brand", root: join(SYSTEMS_ROOT, "brands") },
  { kind: "theme", root: join(SYSTEMS_ROOT, "themes") },
];
const OUT_DIR = join(ROOT, "packages/core/src/generated");
const PUBLIC_PACKS_DIR = join(ROOT, "apps/web/public/_packs");
const PUBLIC_REGISTRY_DIR = join(ROOT, "apps/web/public/_r");
const HASH_PATH = join(OUT_DIR, ".build-hash");
const CANONICAL_ORIGIN = "https://tonenote.cherrybook.cc";
const COMPANION_FILES = ["extensions.tsx", "showcase.tsx"] as const;
const TONE_REGISTRY_FILES = [
  "registry.json",
  "base.json",
  "primitives.json",
  "extensions.json",
  "all.json",
  "glass.json",
  "avatar.json",
  "empty-state.json",
  "icons.json",
  "charts.json",
  "mobile.json",
  "ai.json",
  "manifest.json",
  "llms.txt",
] as const;
const TONE_NATIVE_FILES = ["ToneTokens.swift", "ToneTheme.kt", "tone.wxss"] as const;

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

type ToneModularSliceName =
  | "glass"
  | "avatar"
  | "empty-state"
  | "icons"
  | "charts"
  | "mobile"
  | "ai";
type ToneRegistryItemName = "primitives" | "extensions" | ToneModularSliceName;

const MAX_PROPS_PER_COMPONENT = 32;

interface ParsedComponentSpec {
  name: string;
  source: "primitives.tsx" | "extensions.tsx";
  kind: "component" | "icon" | "hook" | "provider" | "motion" | "constant" | "utility";
  category: string;
  registryItem: ToneRegistryItemName;
  description: string;
  propsType?: string;
  props: ParsedPropSpec[];
  installCommand: string;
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

function computeContentHash(loadedSystems: LoadedSystemPack[]): string {
  const hash = createHash("sha256");
  // Include generator source files so changes to pack/dtcg/zip logic trigger rebuilds
  for (const rel of [
    "scripts/build-registry.ts",
    "packages/core/src/pack.ts",
    "packages/core/src/dtcg.ts",
    "packages/core/src/exporters.ts",
    "packages/core/src/zip.ts",
    "packages/core/src/types.ts",
  ]) {
    const p = join(ROOT, rel);
    if (existsSync(p)) {
      hash.update(`__src:${rel}\n`);
      hash.update(readFileSync(p));
    }
  }

  for (const { pack: system, companions } of loadedSystems) {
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
  }

  return hash.digest("hex").slice(0, 16);
}

function writeTextIfChanged(filePath: string, content: string) {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  writeFileSync(filePath, content, "utf-8");
}

function writeBytesIfChanged(filePath: string, bytes: Uint8Array) {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath)) {
    const existing = readFileSync(filePath);
    if (existing.byteLength === bytes.byteLength && existing.equals(bytes)) {
      return;
    }
  }
  writeFileSync(filePath, bytes);
}

function outputsComplete(loadedSystems: LoadedSystemPack[]): boolean {
  const requiredGenerated = [
    join(OUT_DIR, "catalog.ts"),
    join(OUT_DIR, "gallery-index.ts"),
    join(OUT_DIR, "manifest-index.ts"),
  ];
  if (requiredGenerated.some((p) => !existsSync(p))) return false;
  if (loadedSystems.length === 0) return true;

  for (const { pack: system, companions } of loadedSystems) {
    const slugDir = join(PUBLIC_PACKS_DIR, system.manifest.slug);
    for (const file of [
      "pack.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "tailwind-v4.css",
      "shadcn-theme.css",
      "tokens.json",
      "figma-variables.json",
      "primitives.tsx",
      "bundle.zip",
      "bundle-cjk.zip",
      ...Object.keys(companions),
    ]) {
      if (!existsSync(join(slugDir, file))) return false;
    }
  }

  if (loadedSystems.some((s) => s.pack.manifest.slug === "tone")) {
    const toneRegDir = join(PUBLIC_REGISTRY_DIR, "tone");
    for (const regFile of TONE_REGISTRY_FILES) {
      if (!existsSync(join(toneRegDir, regFile))) return false;
    }
    const toneNativeDir = join(toneRegDir, "native");
    for (const nativeFile of TONE_NATIVE_FILES) {
      if (!existsSync(join(toneNativeDir, nativeFile))) return false;
    }
  }

  return true;
}

function deflateRawNode(data: Uint8Array): Uint8Array {
  const buf = deflateRawSync(data, { level: 9 });
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

function buildSystemZipWithCompanions(
  loaded: LoadedSystemPack,
  options: { origin: string; includeCjk: boolean }
): Uint8Array {
  const companionEntries = Object.entries(loaded.companions).sort(([a], [b]) => a.localeCompare(b));
  if (companionEntries.length === 0) {
    return buildSystemZipBytes(loaded.pack, {
      origin: options.origin,
      includeCjk: options.includeCjk,
      compress: deflateRawNode,
    });
  }

  const { pack } = loaded;
  const prefix = pack.manifest.slug;
  const files: Array<{ name: string; content: string }> = [
    { name: `${prefix}/pack.json`, content: `${JSON.stringify(pack.manifest, null, 2)}\n` },
    { name: `${prefix}/SKILL.md`, content: renderSkillMd(pack, options) },
    { name: `${prefix}/DESIGN.md`, content: renderDesignMd(pack, options) },
    {
      name: `${prefix}/tokens.css`,
      content: renderTokensCss(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/tailwind-v4.css`,
      content: buildTailwindV4ThemeCss(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/shadcn-theme.css`,
      content: buildShadcnCssVariables(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/tokens.json`,
      content: `${JSON.stringify(buildDtcgTokens(pack), null, 2)}\n`,
    },
    {
      name: `${prefix}/figma-variables.json`,
      content: `${JSON.stringify(buildFigmaVariables(pack), null, 2)}\n`,
    },
    { name: `${prefix}/primitives.tsx`, content: pack.primitivesCode },
  ];

  for (const [fileName, content] of companionEntries) {
    files.push({ name: `${prefix}/${fileName}`, content });
  }

  for (const scene of pack.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const code = pack.examples[scene.id];
    if (code) {
      files.push({ name: `${prefix}/${scene.file}`, content: code });
    }
  }

  return createZipArchive(files, { compress: deflateRawNode });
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
  source: "primitives.tsx" | "extensions.tsx"
): { kind: ParsedComponentSpec["kind"]; category: string } {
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
    if (/MediaQuery|IsMobile/.test(name)) return { kind: "hook", category: "mobile" };
    if (/Glass/.test(name)) return { kind: "hook", category: "glass" };
    if (/Shortcut/.test(name)) return { kind: "hook", category: "utilities" };
    if (/Dialog|Modal|Floating|Portal/.test(name)) return { kind: "hook", category: "overlays" };
    if (/Presence|Motion|Sliding|Reduced/.test(name)) return { kind: "hook", category: "motion" };
    return { kind: "hook", category: "utilities" };
  }
  if (name.startsWith("TONE_") || name.startsWith("DEFAULT_TONE_")) {
    if (/SPRING|EASE|DUR|MOTION|PRESET_MOTION/.test(name)) {
      return { kind: "motion", category: "motion" };
    }
    if (/ACCENT|RADIUS|DENSITY|SURFACE|THEME|KNOB|RECIPE/.test(name)) {
      return { kind: "constant", category: "theming" };
    }
    return { kind: "constant", category: "utilities" };
  }
  if (
    /^(toneCn|toneToast|getToneTheme|buildToneTheme|buildToneRegistry|formatTone|triggerTone)/.test(
      name
    )
  ) {
    if (name === "toneToast") return { kind: "utility", category: "feedback" };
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
  if (/(Glass|FloatingDock|ScrollHeader)/.test(name)) {
    return { kind: "component", category: "glass" };
  }
  if (/(MobileHeader|BottomTabBar|ActionSheet|SwipeRow|PullRefresh|DesktopTitlebar)/.test(name)) {
    return { kind: "component", category: "mobile" };
  }
  if (/(Chart|Sparkline|Heatmap)/.test(name)) {
    return { kind: "component", category: "charts" };
  }
  if (
    /(Prompt|Chat|ToolTrace|Thinking|Approval|Reasoning|Citation|SourcesBar|DiffViewer|AgentTree|TokenMeter|AgentPlan)/.test(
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
    /(Dialog|Sheet|Drawer|Dropdown|Popover|Tooltip|HoverCard|ContextMenu|Portal|FloatingBar|Command)/.test(
      name
    )
  ) {
    return { kind: "component", category: "overlays" };
  }
  if (
    /(Button|Input|Textarea|Select|Combobox|Checkbox|Switch|Radio|Slider|Otp|TagInput|DatePicker|DateRange|FileDropzone|Field|FilterBar)/.test(
      name
    )
  ) {
    return { kind: "component", category: "forms" };
  }
  if (
    /(Tabs|Segmented|SidebarNav|Breadcrumb|Pagination|Stepper|Accordion|Collapsible|TreeView|SplitPane|ShortcutSheet)/.test(
      name
    )
  ) {
    return { kind: "component", category: "navigation" };
  }
  if (/(AppShell|PageHeader|SettingsSection)/.test(name)) {
    return { kind: "component", category: "patterns" };
  }
  if (/(Alert|Badge|Progress|Skeleton|EmptyState|EmptyIllustration|StatusView)/.test(name)) {
    return { kind: "component", category: "feedback" };
  }
  if (
    /(Card|Kpi|DataTable|Avatar|Timeline|CodeBlock|Kbd|Separator|Mark|SealDot|Prose)/.test(name)
  ) {
    return { kind: "component", category: "data-display" };
  }
  return {
    kind: /^[A-Z]/.test(name) ? "component" : "utility",
    category: source === "extensions.tsx" ? "patterns" : "data-display",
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
  source: "primitives.tsx" | "extensions.tsx",
  defaultRegistryItem: "primitives" | "extensions",
  modularExportMap?: ReadonlyMap<string, ToneModularSliceName>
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
    return {
      registryItem: defaultRegistryItem,
      installCommand:
        defaultRegistryItem === "primitives"
          ? `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json ${CANONICAL_ORIGIN}/r/tone/primitives.json`
          : `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json ${CANONICAL_ORIGIN}/r/tone/primitives.json ${CANONICAL_ORIGIN}/r/tone/extensions.json`,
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
            // e.g. React.forwardRef<HTMLButtonElement, ToneButtonProps>((props, ref) => ...)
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

function stripShowcaseDefaultExport(primitivesCode: string): string {
  // Remove ToneNote gallery lazy showcase stub so standalone shadcn consumers don't need ./showcase
  return primitivesCode
    .replace(
      /\n*const\s+LazyToneShowcase\s*=\s*React\.lazy\([\s\S]*?\);\s*\nexport\s+default\s+function\s+TonePrimitives[\s\S]*$/,
      "\n"
    )
    .trimEnd()
    .concat("\n");
}

function buildToneLlmsTxt(components: ParsedComponentSpec[], hasExtensions: boolean): string {
  const byCategory = new Map<string, string[]>();
  for (const comp of components) {
    const list = byCategory.get(comp.category) ?? [];
    list.push(comp.name);
    byCategory.set(comp.category, list);
  }

  const categoryOrder = [
    "glass",
    "forms",
    "navigation",
    "overlays",
    "mobile",
    "feedback",
    "data-display",
    "charts",
    "ai-workbench",
    "motion",
    "theming",
    "icons",
    "utilities",
    "patterns",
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

  return `# Tone UI (TN-BRAND-111 v11.0)

> One unified, opinionated cross-platform design standard: opaque pure \`#FFFFFF\` / \`#09090B\` content planes paired with zero-config Apple Liquid Glass floating chrome, Inter Variable + CJK micro-typography, unified 1.5px optical icons (\`ToneIcon\` + 24 animated icons + native SF/Material symbol mapping), \`ToneProse\`, \`motion/react\` springs, tactile haptics, soft-tint architectural SVG avatars, 7 minimalist SVG empty states, 8-step neutral-harmonious SVG charts (\`ToneLineAreaChart\`, \`ToneBarChart\`, \`ToneDonutChart\`, \`ToneHeatmapGrid\`), responsive layout/mobile/desktop shells (\`ToneAppShell\`, \`TonePageHeader\`, \`ToneSettingsSection\`), native iOS 26 \`.glassEffect()\` / Android / MiniProgram tokens, and ${components.length} reusable exports.

## 5 Aesthetic & Liquid Glass Redlines (Non-Negotiable)
1. **Zero-Config Liquid Glass Chrome vs. Opaque Content**: Content canvas, cards, tables, inputs, and prose remain 100% opaque pure \`#FFFFFF\` (light) / \`#09090B\` & \`#111113\` (dark). Floating chrome (\`ToneScrollHeader\`, \`ToneGlass\`, \`ToneFloatingDock\`, \`ToneBottomTabBar\`, popovers, \`⌘K\`, dialogs, sheets, toasts) renders Apple Liquid Glass out of the box with zero extra attributes (opt out via \`data-tone-surface="solid"\`). Never stack glass on glass.
2. **Inverted Monochrome Primary CTA**: Primary buttons and active segmented pills stay solid \`#09090B\` (light) / \`#FAFAFA\` (dark). Reserve \`--tone-accent\` (\`#0B7FFF\` / \`#4099FF\`) strictly for links, focus rings, unread dots, and chart highlights—never tint primary CTAs or add neon/rainbow glass glow.
3. **Zero Redundant Copy & Zero Candy Badges**: Keep UI copy minimal and direct—no design jargon, parenthetical explanations, or explanatory subtitles. Render table statuses borderless with \`<ToneBadge variant="plain" dot />\`.
4. **Zero Serif, Precision Typography & Optical Icons**: Use \`--tone-font-sans\` (Inter Variable + local CJK sans) + \`.tone-tabular\` for KPI numbers and headings, \`formatToneNumber\` for typographic minus \`−\`, and \`ToneIcon\` (\`TONE_ICON_STROKE = 1.5\` + \`absoluteStrokeWidth\`) across UI icons. Reserve \`--tone-font-mono\` strictly for code, IDs, CLI commands, and \`<ToneKbd>\`. Never fall back to Songti.
5. **Physics Motion, Z-Index Tokens & Accessibility Discipline**: Never use \`transition-all\`, \`ease-in\`, or hover card lift/scale. Wrap root in \`<ToneMotionRoot>\`, honor \`prefers-reduced-motion\`, \`prefers-reduced-transparency\`, \`prefers-contrast: more\`, and \`forced-colors: active\`, align overlays to \`--tone-z-*\`, enforce \`useDialogA11y\` Focus Trap, and only reference \`var(--tone-*)\` declared in \`tokens.css\`.

## 30-Second Installation
- **Complete Suite**: \`${addAllCmd}\`
- **Base Tokens + Tailwind v4 Bridge**: \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/base.json\`
- **Modular On-Demand Packages (Lightweight)**:
  - Liquid Glass + Scroll Header (\`glass.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/glass.json\`
  - Soft-Tint Architectural SVG Avatars (\`avatar.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/avatar.json\`
  - 7 Minimal Empty Illustrations (\`empty-state.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/empty-state.json\`
  - Unified 1.5px Icons + 24 Animated SVG Icons (\`icons.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/icons.json\`
  - 8-Step Neutral SVG Charts incl. \`ToneBarChart\` (\`charts.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/charts.json\`
  - Mobile & Desktop Shells (\`mobile.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/mobile.json\`
  - AI Agent Workbench (\`ai.tsx\`): \`npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/ai.json\`
- **ToneNote CLI (full pack + source)**: \`npx @tonenote/cli pull tone --cjk\`
- **Namespace (\`components.json\`)**: \`{ "registries": { "@tone": "${CANONICAL_ORIGIN}/r/tone/{name}.json" } }\`

## Ergonomic Attributes
- \`data-tone-font-size\`: \`13 | 14 | 15 | 16\` (relative UI type scale without mutating root \`rem\`)
- \`data-tone-density="compact"\` / \`data-density="compact"\`: compact data-table density
- \`data-tone-surface="solid"\`: explicit opaque-chrome opt-out (Liquid Glass is enabled by default)

## Component Inventory (${components.length} Exports)
${categoryLines.join("\n")}

## Cross-Platform Native Tokens (with Liquid Glass, Icons & Haptics)
- **SwiftUI (iOS 26 \`.glassEffect()\` + \`ToneSFSymbol\` + \`ToneHaptics\` + Spacing/Z-Index/Icon/8-Chart)**: \`${CANONICAL_ORIGIN}/r/tone/native/ToneTokens.swift\`
- **Jetpack Compose (Material 3 + Glass + \`ToneMaterialIcon\` + \`ToneHaptics\` + Spacing/Z-Index/Icon/8-Chart)**: \`${CANONICAL_ORIGIN}/r/tone/native/ToneTheme.kt\`
- **WeChat Mini Program (WXSS + \`.tone-glass\` + \`.tone-prose\` + \`.tone-scrollbar\` + \`@media print\`/\`prefers-contrast\`)**: \`${CANONICAL_ORIGIN}/r/tone/native/tone.wxss\`

## AI Coding & Remote MCP Tools (Do NOT Load Full 350 KB Source Files)
- **Remote MCP Endpoint**: \`${CANONICAL_ORIGIN}/mcp\` (Streamable HTTP JSON-RPC 2.0)
- \`search_components({ slug: "tone", query })\`: Search compact component specs before writing custom UI.
- \`get_component_spec({ slug: "tone", name })\`: Fetch exact props schema & modular install command for one component.
- \`get_design_tokens({ slug: "tone", format: "css" | "tailwind-v4" | "shadcn" | "dtcg" | "figma" | "swiftui" | "compose" | "miniprogram" })\`: Fetch web or native design tokens directly over MCP.
- **Machine Manifest**: \`${CANONICAL_ORIGIN}/r/tone/manifest.json\`
- **shadcn Registry Index**: \`${CANONICAL_ORIGIN}/r/tone/registry.json\`
`;
}

function ensureUseClientDirective(code: string): string {
  const trimmed = code.trimStart();
  if (/^["']use client["'];?/.test(trimmed)) {
    return code;
  }
  return `"use client";\n\n${code}`;
}

function extractToneCnHelper(primitivesCode: string): string {
  const sf = ts.createSourceFile(
    "primitives.tsx",
    primitivesCode,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const chunks: string[] = [];
  let foundToneCn = false;

  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt) || ts.isExpressionStatement(stmt)) {
      continue;
    }
    if (ts.isFunctionDeclaration(stmt) && stmt.name?.text === "toneCn") {
      chunks.push(stmt.getText(sf).replace(/^export\s+/, ""));
      foundToneCn = true;
      break;
    }
    if (!hasExportModifier(stmt)) {
      chunks.push(stmt.getText(sf));
    }
  }

  if (!foundToneCn) {
    throw new Error('[build-registry] Could not locate "export function toneCn" in primitives.tsx');
  }
  return chunks.join("\n\n");
}

const STANDALONE_MOTION_NAMES = new Set([
  "TONE_EASE_OUT",
  "TONE_SPRING_SNAPPY",
  "TONE_SPRING_GENTLE",
  "TONE_SPRING_TACTILE",
]);

function extractStandaloneMotionConstants(primitivesCode: string): string {
  const sf = ts.createSourceFile(
    "primitives.tsx",
    primitivesCode,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const extracted = new Map<string, string>();
  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (ts.isIdentifier(decl.name) && STANDALONE_MOTION_NAMES.has(decl.name.text)) {
        extracted.set(decl.name.text, stmt.getText(sf).replace(/^export\s+/, ""));
      }
    }
  }
  const ordered = [
    "TONE_EASE_OUT",
    "TONE_SPRING_SNAPPY",
    "TONE_SPRING_GENTLE",
    "TONE_SPRING_TACTILE",
  ] as const;
  for (const name of ordered) {
    if (!extracted.has(name)) {
      throw new Error(`[build-registry] Missing motion constant "${name}" in primitives.tsx`);
    }
  }
  return ordered.map((name) => extracted.get(name)!).join("\n\n");
}

function extractDeclarationsByNames(
  code: string,
  filename: string,
  targetNames: ReadonlySet<string>,
  stripExport = false
): string {
  const sf = ts.createSourceFile(filename, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const chunks: string[] = [];

  for (const stmt of sf.statements) {
    let matched = false;
    if (
      (ts.isFunctionDeclaration(stmt) ||
        ts.isInterfaceDeclaration(stmt) ||
        ts.isTypeAliasDeclaration(stmt)) &&
      stmt.name &&
      targetNames.has(stmt.name.text)
    ) {
      matched = true;
    } else if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && targetNames.has(decl.name.text)) {
          matched = true;
          break;
        }
      }
    }
    if (!matched) continue;
    const text = stmt.getText(sf);
    chunks.push(stripExport ? text.replace(/^export\s+/, "") : text);
  }

  return chunks.join("\n\n");
}

function collectReferencedIdentifiers(code: string, filename: string): Set<string> {
  const sf = ts.createSourceFile(filename, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const refs = new Set<string>();

  function visit(node: ts.Node): void {
    if (ts.isIdentifier(node)) {
      const parent = node.parent;
      const isMemberName =
        parent &&
        ((ts.isPropertyAccessExpression(parent) && parent.name === node) ||
          (ts.isPropertyAssignment(parent) && parent.name === node) ||
          (ts.isPropertySignature(parent) && parent.name === node) ||
          (ts.isMethodDeclaration(parent) && parent.name === node) ||
          (ts.isMethodSignature(parent) && parent.name === node));
      if (!isMemberName) {
        refs.add(node.text);
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return refs;
}

function collectUsedNamedImports(
  sourceCode: string,
  sliceCode: string,
  moduleSpecifier: string,
  sliceFilename: string
): string {
  if (!sourceCode || !sliceCode) return "";
  const sourceSf = ts.createSourceFile(
    "extensions.tsx",
    sourceCode,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const referenced = collectReferencedIdentifiers(sliceCode, sliceFilename);
  const usedSpecs: string[] = [];
  const seen = new Set<string>();

  for (const stmt of sourceSf.statements) {
    if (!ts.isImportDeclaration(stmt)) continue;
    if (!ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    if (stmt.moduleSpecifier.text !== moduleSpecifier) continue;
    const importClause = stmt.importClause;
    const bindings = importClause?.namedBindings;
    if (!importClause || !bindings || !ts.isNamedImports(bindings)) continue;
    const clauseTypeOnly = importClause.isTypeOnly;

    for (const el of bindings.elements) {
      const localName = el.name.text;
      if (!referenced.has(localName) || seen.has(localName)) continue;
      seen.add(localName);
      const typePrefix = clauseTypeOnly || el.isTypeOnly ? "type " : "";
      const specText = el.propertyName
        ? `${typePrefix}${el.propertyName.text} as ${localName}`
        : `${typePrefix}${localName}`;
      usedSpecs.push(specText);
    }
  }

  if (usedSpecs.length === 0) return "";
  usedSpecs.sort((a, b) => a.replace(/^type\s+/, "").localeCompare(b.replace(/^type\s+/, "")));
  if (usedSpecs.length <= 3) {
    return `import { ${usedSpecs.join(", ")} } from "${moduleSpecifier}";`;
  }
  return `import {\n${usedSpecs.map((s) => `  ${s},`).join("\n")}\n} from "${moduleSpecifier}";`;
}

function sliceSourceBetween(
  source: string,
  startMarker: string,
  endMarker: string | null,
  label: string
): string {
  const start = source.indexOf(startMarker);
  if (start < 0) {
    throw new Error(
      `[build-registry] Missing start marker for tone slice "${label}": ${startMarker}`
    );
  }
  const end = endMarker === null ? source.length : source.indexOf(endMarker, start);
  if (end < 0) {
    throw new Error(`[build-registry] Missing end marker for tone slice "${label}": ${endMarker}`);
  }
  return source.slice(start, end).trim();
}

function buildToneModularSlices(
  primitivesCode: string,
  extensionsCode: string | undefined
): Record<
  ToneModularSliceName,
  {
    title: string;
    description: string;
    type: "registry:ui" | "registry:component";
    target: string;
    path: string;
    dependencies: string[];
    registryDependencies: string[];
    content: string;
  }
> {
  const baseUrl = `${CANONICAL_ORIGIN}/r/tone`;
  const standaloneCnHelper = extractToneCnHelper(primitivesCode);
  const standaloneMotionConstants = extractStandaloneMotionConstants(primitivesCode);

  const glassBody = sliceSourceBetween(
    primitivesCode,
    "export function useToneGlassGlint(",
    "/**\n * Floating bottom selection/action dock",
    "glass"
  );
  const avatarBody = sliceSourceBetween(
    primitivesCode,
    "interface ToneAvatarOrbPalette {",
    "export function ToneProgress(",
    "avatar"
  );
  const emptyBody = sliceSourceBetween(
    primitivesCode,
    "export type ToneEmptyIllustrationVariant =",
    "export function ToneKbd(",
    "empty-state"
  );
  const iconsSliceBody = sliceSourceBetween(
    primitivesCode,
    "export interface ToneAnimatedIconProps {",
    "/* ==========================================================================\n * 1. Form & Input Components",
    "icons"
  );
  const existingIconSymbols = extractExportedSymbolNames(iconsSliceBody, "icons.tsx");
  const missingIconRuntime = [
    "TONE_ICON_STROKE",
    "TONE_ICON_SIZES",
    "TONE_NATIVE_ICON_MAP",
    "ToneIcon",
  ].filter((name) => !existingIconSymbols.has(name));
  const extraIconSystemCode =
    missingIconRuntime.length > 0
      ? extractDeclarationsByNames(
          primitivesCode,
          "primitives.tsx",
          new Set([
            ...missingIconRuntime,
            "ToneIconSize",
            "ToneIconWeight",
            "ToneNativeIconEntry",
            "ToneNativeIconKey",
            "ToneIconProps",
          ]),
          false
        )
      : "";
  const iconsBody = extraIconSystemCode
    ? `${extraIconSystemCode}\n\n${iconsSliceBody}`
    : iconsSliceBody;

  const chartsBody = extensionsCode
    ? sliceSourceBetween(
        extensionsCode,
        "/* ==========================================================================\n * 3. Pure-Neutral Data Visualization",
        "/* ==========================================================================\n * 4. AI-Native",
        "charts"
      )
    : "";

  const chartReferenced = collectReferencedIdentifiers(chartsBody, "charts.tsx");
  const chartExtraPrimitives = new Set<string>();
  if (chartReferenced.has("formatToneNumber")) {
    chartExtraPrimitives.add("ToneLocale");
    chartExtraPrimitives.add("FormatToneNumberOptions");
    chartExtraPrimitives.add("ToneNumberFormatOptions");
    chartExtraPrimitives.add("resolveCurrencySymbol");
    chartExtraPrimitives.add("formatToneNumber");
  }
  if (chartReferenced.has("TONE_ICON_STROKE")) {
    chartExtraPrimitives.add("TONE_ICON_STROKE");
  }
  const chartStandaloneHelpers: string[] = [];
  if (chartReferenced.has("toneCn")) {
    chartStandaloneHelpers.push(standaloneCnHelper);
  }
  if (chartExtraPrimitives.size > 0) {
    const extractedChartHelpers = extractDeclarationsByNames(
      primitivesCode,
      "primitives.tsx",
      chartExtraPrimitives,
      true
    );
    if (extractedChartHelpers) {
      chartStandaloneHelpers.push(extractedChartHelpers);
    }
  }

  const aiBody = extensionsCode
    ? sliceSourceBetween(
        extensionsCode,
        "/* ==========================================================================\n * 4. AI-Native",
        "/* ==========================================================================\n * 5. Mobile",
        "ai"
      )
    : "";

  const mobileBody = extensionsCode
    ? sliceSourceBetween(
        extensionsCode,
        "/* ==========================================================================\n * 5. Mobile",
        "/* Re-export lightweight helper icons",
        "mobile"
      )
    : "";

  const mobileImports = [
    collectUsedNamedImports(extensionsCode ?? "", mobileBody, "lucide-react", "mobile.tsx"),
    collectUsedNamedImports(extensionsCode ?? "", mobileBody, "motion/react", "mobile.tsx"),
    'import * as React from "react";',
    collectUsedNamedImports(extensionsCode ?? "", mobileBody, "./primitives", "mobile.tsx"),
  ]
    .filter(Boolean)
    .join("\n");

  const aiImports = [
    collectUsedNamedImports(extensionsCode ?? "", aiBody, "lucide-react", "ai.tsx"),
    collectUsedNamedImports(extensionsCode ?? "", aiBody, "motion/react", "ai.tsx"),
    'import * as React from "react";',
    collectUsedNamedImports(extensionsCode ?? "", aiBody, "./primitives", "ai.tsx"),
  ]
    .filter(Boolean)
    .join("\n");

  return {
    glass: {
      title: "Tone UI Liquid Glass & Scroll Header",
      description:
        "Lightweight standalone Apple Liquid Glass surface primitives (ToneGlass, ToneGlassPill, ToneScrollHeader, useToneGlassGlint, useToneLiquidRefraction).",
      type: "registry:ui",
      path: "components/tone/glass.tsx",
      target: "src/components/tone/glass.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      content: ensureUseClientDirective(
        `import * as React from "react";\n\n${standaloneCnHelper}\n\n${glassBody}\n`
      ),
    },
    avatar: {
      title: "Tone UI Architectural SVG Avatar",
      description:
        "Zero-dependency deterministic soft-tint architectural SVG avatars and ambient discs (ToneAvatar, ToneAvatarGroup) with CJK last-2-char initials.",
      type: "registry:ui",
      path: "components/tone/avatar.tsx",
      target: "src/components/tone/avatar.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      content: ensureUseClientDirective(
        `import * as React from "react";\n\n${standaloneCnHelper}\n\n${avatarBody}\n`
      ),
    },
    "empty-state": {
      title: "Tone UI Empty State Illustrations",
      description:
        "Minimalist pure-SVG empty, search, inbox, error, offline, forbidden, and not-found state illustrations (ToneEmptyIllustration, ToneEmptyState).",
      type: "registry:ui",
      path: "components/tone/empty-state.tsx",
      target: "src/components/tone/empty-state.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      content: ensureUseClientDirective(
        `import * as React from "react";\n\n${standaloneCnHelper}\n\n${emptyBody}\n`
      ),
    },
    icons: {
      title: "Tone UI Unified 1.5px Icons & 24 Animated SVG Icons",
      description:
        "Optical 1.5px icon primitives (ToneIcon, TONE_ICON_STROKE, TONE_ICON_SIZES, TONE_NATIVE_ICON_MAP) plus 24 spring-driven micro-interaction SVG icons (ToneAnimatedIcon, TONE_ANIMATED_ICONS, ToneIcon*).",
      type: "registry:ui",
      path: "components/tone/icons.tsx",
      target: "src/components/tone/icons.tsx",
      dependencies: ["motion"],
      registryDependencies: [`${baseUrl}/base.json`],
      content: ensureUseClientDirective(
        `import { AnimatePresence, motion, type Transition } from "motion/react";\nimport * as React from "react";\n\n${standaloneCnHelper}\n\n${standaloneMotionConstants}\n\n${iconsBody}\n`
      ),
    },
    charts: {
      title: "Tone UI 8-Step Neutral SVG Charts",
      description:
        "Zero-chart-library SVG data visualizations (ToneLineAreaChart, ToneBarChart, ToneSparkline, ToneDonutChart, ToneHeatmapGrid) driven by --tone-chart-1..8.",
      type: "registry:component",
      path: "components/tone/charts.tsx",
      target: "src/components/tone/charts.tsx",
      dependencies: ["motion"],
      registryDependencies: [`${baseUrl}/base.json`],
      content: ensureUseClientDirective(
        `import { AnimatePresence, motion, type Transition, useReducedMotion as useMotionReducedMotion } from "motion/react";\nimport * as React from "react";\n\n${standaloneMotionConstants}${chartStandaloneHelpers.length > 0 ? `\n\n${chartStandaloneHelpers.join("\n\n")}` : ""}\n\nfunction useReducedMotion(): boolean {\n  return Boolean(useMotionReducedMotion());\n}\n\nfunction useToneLocale(locale?: "zh" | "en"): "zh" | "en" {\n  return locale ?? "zh";\n}\n\n${chartsBody}\n`
      ),
    },
    mobile: {
      title: "Tone UI Mobile & Desktop Glass Shells",
      description:
        "Cross-platform navigation and gesture shells (ToneMobileHeader, ToneBottomTabBar, ToneFloatingDock, ToneActionSheet, ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar).",
      type: "registry:component",
      path: "components/tone/mobile.tsx",
      target: "src/components/tone/mobile.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: ensureUseClientDirective(`${mobileImports}\n\n${mobileBody}\n`),
    },
    ai: {
      title: "Tone UI AI Agent Workbench Suite",
      description:
        "Production AI workbench blocks (ToneReasoningPanel, ToneCitationChip, ToneSourcesBar, ToneDiffViewer, ToneAgentTree, ToneTokenMeter, ToneAgentPlanCard).",
      type: "registry:component",
      path: "components/tone/ai.tsx",
      target: "src/components/tone/ai.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: ensureUseClientDirective(`${aiImports}\n\n${aiBody}\n`),
    },
  };
}

function buildToneShadcnRegistry(
  loaded: LoadedSystemPack,
  contentHash: string,
  generatedAt: string
): void {
  const { pack, companions } = loaded;
  const regDir = join(PUBLIC_REGISTRY_DIR, "tone");
  mkdirSync(regDir, { recursive: true });

  const baseUrl = `${CANONICAL_ORIGIN}/r/tone`;
  const tokensCss = renderTokensCss(pack, { includeCjk: false });
  const tailwindBridgeCss = buildToneTailwindBridgeCss(pack.tokensCss);
  const extracted = extractBrandTokens(pack, { includeCjk: false });
  const extensionsCode = companions["extensions.tsx"]
    ? ensureUseClientDirective(companions["extensions.tsx"])
    : undefined;
  const hasExtensions = Boolean(extensionsCode);
  const standalonePrimitivesCode = ensureUseClientDirective(
    stripShowcaseDefaultExport(pack.primitivesCode)
  );

  const baseItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "base",
    type: "registry:style",
    title: "Tone UI Base Tokens & Tailwind v4 Bridge",
    description:
      "Pure-white / deep-obsidian monochrome CSS tokens (--tone-*), zero-config Apple Liquid Glass chrome, ergonomic font-size/density/surface attributes, and Tailwind CSS v4 @theme inline bridge.",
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
      version: "11.0.0",
      slug: "tone",
      systemId: pack.manifest.id,
      contentHash,
    },
  };

  const primitivesItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "primitives",
    type: "registry:ui",
    title: "Tone UI Core Primitives, Unified 1.5px Icons & 24 Animated Icons",
    description:
      "Production pure-neutral UI primitives, unified 1.5px optical icons (ToneIcon + native symbol map), ToneProse, formatToneNumber, triggerToneHaptic, motion/react physics wrappers, Portal-backed overlays, responsive mobile fallbacks, 7 empty-state illustrations, and 24 animated SVG icons.",
    dependencies: ["lucide-react", "motion"],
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
      version: "11.0.0",
      slug: "tone",
      contentHash,
    },
  };

  const extensionsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "extensions",
    type: "registry:block",
    title: "Tone UI Extensions (Layout Shells, Mobile/Desktop, 8-Step Charts, AI Suite & Patterns)",
    description:
      "Standard page layout shells (ToneAppShell, TonePageHeader, ToneSettingsSection), mobile & desktop glass shells, 8-step pure-neutral SVG charts (incl. ToneBarChart), AI Agent workbench components, ToneField, ToneSplitPane, ToneFilterBar, ToneDateRangePicker, ToneShortcutSheet, and ToneStatusView.",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
    files: hasExtensions
      ? [
          {
            path: "components/tone/extensions.tsx",
            type: "registry:component",
            target: "src/components/tone/extensions.tsx",
            content: extensionsCode!,
          },
        ]
      : [],
    meta: {
      version: "11.0.0",
      slug: "tone",
      available: hasExtensions,
      contentHash,
    },
  };

  const allItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "all",
    type: "registry:block",
    title: "Tone UI Complete Design System",
    description:
      "Installs Tone UI base CSS tokens, Tailwind v4 @theme inline bridge, core primitives, unified 1.5px icons, 24 animated icons, and production extensions.",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [
      `${baseUrl}/base.json`,
      `${baseUrl}/primitives.json`,
      ...(hasExtensions ? [`${baseUrl}/extensions.json`] : []),
    ],
    files: [],
    meta: {
      version: "11.0.0",
      slug: "tone",
      contentHash,
    },
  };

  const modularSlices = buildToneModularSlices(standalonePrimitivesCode, extensionsCode);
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
        type: spec.type,
        target: spec.target,
        content: spec.content,
      },
    ],
    meta: {
      version: "11.0.0",
      slug: "tone",
      modular: true,
      contentHash,
    },
  }));

  const registryIndex = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "tone",
    homepage: `${CANONICAL_ORIGIN}/zh/brands/tone?scene=primitives`,
    items: [baseItem, primitivesItem, extensionsItem, allItem, ...modularItems].map((item) => ({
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
    })),
  };

  const modularExportMap = new Map<string, ToneModularSliceName>();
  for (const [sliceName, sliceSpec] of Object.entries(modularSlices) as Array<
    [ToneModularSliceName, (typeof modularSlices)[ToneModularSliceName]]
  >) {
    for (const sym of extractExportedSymbolNames(sliceSpec.content, sliceSpec.path)) {
      modularExportMap.set(sym, sliceName);
    }
  }

  const primitiveSpecs = extractComponentsFromSource(
    pack.primitivesCode,
    "primitives.tsx",
    "primitives",
    modularExportMap
  );
  const extensionSpecs = hasExtensions
    ? extractComponentsFromSource(extensionsCode!, "extensions.tsx", "extensions", modularExportMap)
    : [];
  const allComponents = [...primitiveSpecs, ...extensionSpecs];

  const categoryCounts: Record<string, number> = {};
  for (const comp of allComponents) {
    categoryCounts[comp.category] = (categoryCounts[comp.category] ?? 0) + 1;
  }

  const nativeUrls = {
    swiftui: `${baseUrl}/native/ToneTokens.swift`,
    compose: `${baseUrl}/native/ToneTheme.kt`,
    miniprogram: `${baseUrl}/native/tone.wxss`,
  };

  const manifestDoc = {
    schemaVersion: "1.0.0",
    slug: "tone",
    id: pack.manifest.id,
    name: pack.manifest.name,
    version: "11.0.0",
    generatedAt,
    contentHash,
    registryUrl: `${baseUrl}/registry.json`,
    llmsUrl: `${baseUrl}/llms.txt`,
    native: nativeUrls,
    ergonomicAttributes: {
      fontSize: ["13", "14", "15", "16"],
      density: ["comfortable", "compact"],
      surface: ["liquid-glass", "solid"],
    },
    summary: {
      totalExports: allComponents.length,
      primitivesExports: primitiveSpecs.length,
      extensionsExports: extensionSpecs.length,
      categories: categoryCounts,
    },
    components: allComponents,
  };

  const llmsTxt = buildToneLlmsTxt(allComponents, hasExtensions);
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
  writeTextIfChanged(join(regDir, "manifest.json"), `${JSON.stringify(manifestDoc, null, 2)}\n`);
  writeTextIfChanged(join(regDir, "llms.txt"), llmsTxt);
  writeTextIfChanged(
    join(nativeDir, "ToneTokens.swift"),
    exportSwiftUI(pack.tokensCss, nativeMeta)
  );
  writeTextIfChanged(join(nativeDir, "ToneTheme.kt"), exportCompose(pack.tokensCss, nativeMeta));
  writeTextIfChanged(join(nativeDir, "tone.wxss"), exportMiniProgram(pack.tokensCss, nativeMeta));
}

function main() {
  const loadedSystems = listSystemDirs().map(readSystemPack);
  const systems = loadedSystems.map((item) => item.pack);
  const contentHash = computeContentHash(loadedSystems);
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

  // 1. Slim catalog
  const catalogEntries: CatalogSystemEntry[] = systems.map(({ manifest: m }) =>
    buildSystemSummary(m)
  );

  const catalog: ToneNoteCatalog = {
    generatedAt,
    contentHash,
    systems: catalogEntries,
  };

  // 2. Slim manifest index for Worker routes, SEO, /llms.txt, /api/systems, /mcp
  const manifestEntries: SystemManifestIndexEntry[] = systems.map(({ manifest: m }) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    tagline: m.tagline,
    ...(m.shortTag ? { shortTag: m.shortTag } : {}),
    ...(m.tags && m.tags.length > 0 ? { tags: m.tags } : {}),
    kind: m.kind,
    category: m.category,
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
  }));

  const manifestIndex: ToneNoteManifestIndex = {
    generatedAt,
    contentHash,
    systems: manifestEntries,
  };

  // 3. Ultra-slim gallery index for browser SPA cards, search, filters, Compare/Playground pickers
  const galleryEntries: GallerySystemEntry[] = systems.map(({ manifest: m }) =>
    buildGalleryEntry(m)
  );

  const galleryIndex: ToneNoteGalleryIndex = {
    generatedAt,
    contentHash,
    systems: galleryEntries,
  };

  mkdirSync(OUT_DIR, { recursive: true });
  writeTextIfChanged(
    join(OUT_DIR, "catalog.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteCatalog } from "../types.ts";\n\nexport const tonenoteCatalog: ToneNoteCatalog = ${JSON.stringify(catalog)};\n`
  );
  writeTextIfChanged(
    join(OUT_DIR, "gallery-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteGalleryIndex } from "../types.ts";\n\nexport const tonenoteGalleryIndex: ToneNoteGalleryIndex = ${JSON.stringify(galleryIndex)};\n`
  );
  writeTextIfChanged(
    join(OUT_DIR, "manifest-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteManifestIndex } from "../types.ts";\n\nexport const tonenoteManifestIndex: ToneNoteManifestIndex = ${JSON.stringify(manifestIndex)};\n`
  );
  // Remove legacy 15MB+ bundle.ts if present on disk
  const legacyBundlePath = join(OUT_DIR, "bundle.ts");
  if (existsSync(legacyBundlePath)) {
    rmSync(legacyBundlePath, { force: true });
  }

  // 4. Static pack files in apps/web/public/_packs/<slug>/ for edge ASSETS & on-demand client fetch
  mkdirSync(PUBLIC_PACKS_DIR, { recursive: true });
  const activeSlugs = new Set(systems.map((s) => s.manifest.slug));
  for (const existing of readdirSync(PUBLIC_PACKS_DIR, { withFileTypes: true })) {
    if (existing.isDirectory() && !activeSlugs.has(existing.name)) {
      rmSync(join(PUBLIC_PACKS_DIR, existing.name), { recursive: true, force: true });
    }
  }

  let totalZipBytes = 0;
  for (const loaded of loadedSystems) {
    const system = loaded.pack;
    const slug = system.manifest.slug;
    const slugDir = join(PUBLIC_PACKS_DIR, slug);
    mkdirSync(slugDir, { recursive: true });

    // Remove legacy brand.json if present from previous builds
    const legacyManifest = join(slugDir, "brand.json");
    if (existsSync(legacyManifest)) {
      rmSync(legacyManifest, { force: true });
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

    const zipBytes = buildSystemZipWithCompanions(loaded, {
      origin: CANONICAL_ORIGIN,
      includeCjk: false,
    });
    const zipCjkBytes = buildSystemZipWithCompanions(loaded, {
      origin: CANONICAL_ORIGIN,
      includeCjk: true,
    });
    totalZipBytes += zipBytes.byteLength;
    writeBytesIfChanged(join(slugDir, "bundle.zip"), zipBytes);
    writeBytesIfChanged(join(slugDir, "bundle-cjk.zip"), zipCjkBytes);
  }

  // 5. shadcn v3 Custom Registry + AI Component Manifest for Tone UI
  const legacyDahuangRegDir = join(PUBLIC_REGISTRY_DIR, "dahuang");
  if (existsSync(legacyDahuangRegDir)) {
    rmSync(legacyDahuangRegDir, { recursive: true, force: true });
  }
  const toneLoaded = loadedSystems.find((item) => item.pack.manifest.slug === "tone");
  if (toneLoaded) {
    buildToneShadcnRegistry(toneLoaded, contentHash, generatedAt);
  }

  writeFileSync(HASH_PATH, `${contentHash}\n`, "utf-8");

  const brandCount = systems.filter((s) => s.manifest.kind === "brand").length;
  const themeCount = systems.length - brandCount;
  const avgZipKiB = systems.length > 0 ? (totalZipBytes / systems.length / 1024).toFixed(1) : "0.0";
  console.log(
    `[build-registry] Built ${systems.length} systems (${brandCount} brands + ${themeCount} themes, hash=${contentHash}, avg DEFLATE zip=${avgZipKiB} KiB) -> catalog.ts, gallery-index.ts, manifest-index.ts, apps/web/public/_packs/, apps/web/public/_r/tone/`
  );
}

main();
