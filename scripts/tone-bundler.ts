import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import ts from "typescript";

export type ToneModularSliceName =
  | "glass"
  | "glass-liquid"
  | "avatar"
  | "empty-state"
  | "icons"
  | "charts"
  | "mobile"
  | "shells"
  | "patterns"
  | "ai"
  | "fluid"
  | "editorial"
  | "ai-stream"
  | "data-grid"
  | "blocks";

export type ToneArchitectureLayer = "L0" | "L1" | "L2" | "L3" | "L4";

export interface ToneModularSliceArtifact {
  title: string;
  description: string;
  layer: ToneArchitectureLayer;
  type: "registry:ui" | "registry:component" | "registry:block" | "registry:lib";
  fileType?: "registry:ui" | "registry:component" | "registry:lib";
  target: string;
  path: string;
  dependencies: string[];
  registryDependencies: string[];
  /** Minimal atomic registry items (base + lib/* + ui/*) inferred via AST for lightweight installs */
  atomicRegistryDependencies?: string[];
  content: string;
}

interface NamedImportSpec {
  imported: string;
  local: string;
  isTypeOnly: boolean;
}

interface ModuleImportBucket {
  defaultName?: string;
  namespaceName?: string;
  named: Map<string, NamedImportSpec>;
}

interface BundleModuleEntry {
  file: string;
  stripExports?: boolean;
  /** Optional allowlist of top-level symbol declarations to keep from this module */
  onlySymbols?: ReadonlySet<string>;
}

interface BundleOptions {
  modulesDir: string;
  entries: ReadonlyArray<BundleModuleEntry>;
  rewriteImport?: (specifier: string) => string | null | undefined;
  extraImports?: ReadonlyArray<{
    module: string;
    named?: ReadonlyArray<{ imported: string; local?: string; isTypeOnly?: boolean }>;
  }>;
  headerComment?: string;
  /** Code inserted between stripped helper modules and public slice modules */
  helperSuffix?: string;
  /** Code appended at the very end of the bundled file */
  trailer?: string;
}

/** Directory (under `modules/`) holding the kit vendored from bilalgursen/liquid-glass. */
const LIQUID_GLASS_VENDOR_DIR = "liquid-glass";

/**
 * The MIT notice of the vendored kit. It travels with every bundle that inlines the kit
 * (`primitives.tsx` and `glass.json`), because the per-file headers do not survive bundling.
 */
const LIQUID_GLASS_ATTRIBUTION = `/* ==========================================================================
 * Includes code vendored from bilalgursen/liquid-glass (MIT License).
 * Upstream: https://github.com/bilalgursen/liquid-glass
 *
 * MIT License
 *
 * Copyright (c) 2026 Bilal Abdullah Gürşen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * ========================================================================== */`;

function resolveModuleFile(modulesDir: string, stem: string): string | null {
  for (const ext of [".ts", ".tsx", ".mts", ".cts"]) {
    if (existsSync(join(modulesDir, `${stem}${ext}`))) return `${stem}${ext}`;
  }
  return null;
}

/**
 * Every `liquid-glass/**` module reachable from the Tone adapters, dependencies first.
 * The kit is inlined into a single scope, so the order has to respect the imports, and a
 * file nobody imports stays out of the bundle.
 */
function resolveVendoredLiquidGlassEntries(modulesDir: string): BundleModuleEntry[] {
  const roots = [
    "liquid-engine.ts",
    "liquid-snapshot.ts",
    "liquid-sweep.ts",
    "glass-controls.tsx",
    "glass.tsx",
    "glass-liquid.tsx",
  ].filter((file) => existsSync(join(modulesDir, file)));

  const depsOf = new Map<string, string[]>();
  const visit = (relFile: string): void => {
    if (depsOf.has(relFile)) return;
    depsOf.set(relFile, []);
    const source = readFileSync(join(modulesDir, relFile), "utf-8");
    const sf = ts.createSourceFile(
      relFile,
      source,
      ts.ScriptTarget.Latest,
      true,
      relFile.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
    const collectDynamicImports = (node: ts.Node) => {
      if (
        ts.isCallExpression(node) &&
        node.expression.kind === ts.SyntaxKind.ImportKeyword &&
        node.arguments.length === 1 &&
        ts.isStringLiteral(node.arguments[0]!)
      ) {
        const spec = node.arguments[0]!.text;
        if (spec.startsWith(".")) {
          const stem = resolveLocalModuleStem(relFile, spec);
          if (stem && stem.startsWith(`${LIQUID_GLASS_VENDOR_DIR}/`)) {
            const target = resolveModuleFile(modulesDir, stem);
            if (target) {
              depsOf.get(relFile)?.push(target);
              visit(target);
            }
          }
        }
      }
      ts.forEachChild(node, collectDynamicImports);
    };
    for (const stmt of sf.statements) {
      const spec =
        ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)
          ? stmt.moduleSpecifier.text
          : ts.isExportDeclaration(stmt) &&
              stmt.moduleSpecifier &&
              ts.isStringLiteral(stmt.moduleSpecifier)
            ? stmt.moduleSpecifier.text
            : null;
      if (spec && spec.startsWith(".")) {
        const stem = resolveLocalModuleStem(relFile, spec);
        if (stem && stem.startsWith(`${LIQUID_GLASS_VENDOR_DIR}/`)) {
          const target = resolveModuleFile(modulesDir, stem);
          if (!target) {
            throw new Error(
              `[tone-bundler] ${relFile} imports "${spec}", which does not exist under modules/${LIQUID_GLASS_VENDOR_DIR}`
            );
          }
          depsOf.get(relFile)?.push(target);
          visit(target);
        }
      }
      collectDynamicImports(stmt);
    }
  };
  for (const root of roots) visit(root);

  const ordered: string[] = [];
  const state = new Map<string, "visiting" | "done">();
  const emit = (file: string, stack: string[]): void => {
    const seen = state.get(file);
    if (seen === "done") return;
    if (seen === "visiting") {
      throw new Error(
        `[tone-bundler] circular import inside the vendored kit: ${[...stack, file].join(" -> ")}`
      );
    }
    state.set(file, "visiting");
    for (const dep of depsOf.get(file) ?? []) emit(dep, [...stack, file]);
    state.set(file, "done");
    if (file.startsWith(`${LIQUID_GLASS_VENDOR_DIR}/`)) ordered.push(file);
  };
  for (const root of roots) emit(root, []);

  return ordered.map((file) => ({ file, stripExports: true }));
}

const PRIMITIVES_CORE_PREFIX: ReadonlyArray<BundleModuleEntry> = [
  { file: "cn.ts" },
  { file: "format.ts" },
  { file: "motion-tokens.ts" },
  { file: "liquid-snapshot.ts", stripExports: true },
  { file: "liquid-engine.ts", stripExports: true },
  { file: "glass.tsx" },
  { file: "glass-liquid.tsx" },
  { file: "icons.tsx" },
  { file: "avatar.tsx" },
  { file: "empty-state.tsx" },
  { file: "portal.tsx" },
];

const PRIMITIVES_UI_PRIORITY_ORDER: ReadonlyArray<string> = [
  "field",
  "button",
  "badge",
  "card",
  "input",
  "textarea",
  "separator",
  "kbd",
  "skeleton",
  "spinner",
  "label",
  "alert",
  "banner",
  "callout",
  "progress",
  "progress-ring",
  "meter",
  "rating",
  "checkbox",
  "checkbox-group",
  "radio-group",
  "switch",
  "slider",
  "arc-slider",
  "preset-tile",
  "toggle",
  "toggle-group",
  "toolbar",
  "tabs",
  "segmented-control",
  "dialog",
  "confirm-dialog",
  "sheet",
  "drawer",
  "select",
  "combobox",
  "popover",
  "tooltip",
  "hover-card",
  "dropdown-menu",
  "context-menu",
  "menubar",
  "navigation-menu",
  "command-dialog",
  "toaster",
  "copy-button",
  "transition-panel",
  "animated-list",
  "rolling-number",
  "kpi-card",
  "otp-input",
  "tag-input",
  "number-field",
  "input-group",
  "button-group",
  "split-button",
  "inline-edit",
  "form",
  "calendar",
  "date-picker",
  "time-picker",
  "breadcrumb",
  "pagination",
  "collapsible",
  "accordion",
  "stepper",
  "timeline",
  "file-dropzone",
  "tree-view",
  "tree-select",
  "code-block",
  "status-view",
  "table",
  "descriptions",
  "scroll-area",
  "aspect-ratio",
  "lightbox",
  "mention-input",
  "color-picker",
  "toc",
  "carousel",
];

const PRIMITIVES_CORE_SUFFIX: ReadonlyArray<BundleModuleEntry> = [{ file: "primitives-core.tsx" }];

const EXTENSIONS_MODULE_ORDER: ReadonlyArray<BundleModuleEntry> = [
  { file: "patterns.tsx" },
  { file: "charts.tsx" },
  { file: "ai.tsx" },
  { file: "mobile.tsx" },
  { file: "shells.tsx" },
  { file: "fluid.tsx" },
  { file: "editorial.tsx" },
];

function isPrimitiveSubmoduleImport(specifier: string): boolean {
  return (
    specifier === "../primitives" ||
    specifier === "./cn" ||
    specifier === "./format" ||
    specifier === "./motion-tokens" ||
    specifier === "./glass" ||
    specifier === "./glass-liquid" ||
    specifier === "./liquid-engine" ||
    specifier === "./liquid-snapshot" ||
    specifier === "./liquid-sweep" ||
    specifier === "./glass-controls" ||
    specifier.startsWith("./liquid-glass/") ||
    specifier === "./icons" ||
    specifier === "./avatar" ||
    specifier === "./empty-state" ||
    specifier === "./portal" ||
    specifier.startsWith("./ui/")
  );
}

function resolvePrimitivesModuleEntries(modulesDir: string): BundleModuleEntry[] {
  const discovered = listToneUiComponentNames(modulesDir);
  const discoveredSet = new Set(discovered);
  const priorityIndex = new Map<string, number>();
  PRIMITIVES_UI_PRIORITY_ORDER.forEach((name, idx) => priorityIndex.set(name, idx));

  const uiNames = [...discovered].sort((a, b) => {
    const ai = priorityIndex.get(a);
    const bi = priorityIndex.get(b);
    if (ai !== undefined && bi !== undefined) return ai - bi;
    if (ai !== undefined) return -1;
    if (bi !== undefined) return 1;
    return a.localeCompare(b);
  });

  // Topological sort on sibling `./*` imports within modules/ui so every UI primitive
  // is emitted after the siblings it depends on (works for all 79+ current and future UI files).
  const siblingDeps = new Map<string, string[]>();
  for (const name of uiNames) {
    const src = readFileSync(join(modulesDir, "ui", `${name}.tsx`), "utf-8");
    const sf = ts.createSourceFile(
      `${name}.tsx`,
      src,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );
    const deps: string[] = [];
    for (const stmt of sf.statements) {
      if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
      const spec = stmt.moduleSpecifier.text;
      if (spec.startsWith("./")) {
        const sibling = spec.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "");
        if (discoveredSet.has(sibling) && sibling !== name) {
          deps.push(sibling);
        }
      }
    }
    siblingDeps.set(name, deps);
  }

  const orderedUiNames: string[] = [];
  const state = new Map<string, "visiting" | "done">();
  const visit = (name: string) => {
    const s = state.get(name);
    if (s === "done" || s === "visiting") return;
    state.set(name, "visiting");
    for (const dep of siblingDeps.get(name) ?? []) {
      visit(dep);
    }
    state.set(name, "done");
    orderedUiNames.push(name);
  };
  for (const name of uiNames) {
    visit(name);
  }

  const corePrefix: BundleModuleEntry[] = [];
  for (const entry of PRIMITIVES_CORE_PREFIX) {
    if (entry.file === "liquid-snapshot.ts") {
      corePrefix.push(...resolveVendoredLiquidGlassEntries(modulesDir));
    }
    corePrefix.push(entry);
    if (entry.file === "liquid-engine.ts") {
      if (existsSync(join(modulesDir, "liquid-sweep.ts"))) {
        corePrefix.push({ file: "liquid-sweep.ts", stripExports: true });
      }
      if (existsSync(join(modulesDir, "glass-controls.tsx"))) {
        corePrefix.push({ file: "glass-controls.tsx" });
      }
    }
  }

  return [
    ...corePrefix,
    ...orderedUiNames.map((name) => ({ file: `ui/${name}.tsx` })),
    ...PRIMITIVES_CORE_SUFFIX,
  ];
}

const SHOWCASE_DEFAULT_EXPORT_TRAILER = `/* ==========================================================================
 * 6. Default Export: Lazy Component Workbench (Extracted to ./showcase.tsx)
 * ========================================================================== */

const LazyToneShowcase = React.lazy(() => import("./showcase"));

export default function TonePrimitives(props: { locale?: "zh" | "en" }) {
  return (
    <React.Suspense
      fallback={
        <div
          className="min-h-dvh p-8 text-sm"
          style={{ backgroundColor: "var(--tone-bg)", color: "var(--tone-ink-muted)" }}
        >
          加载 Tone UI 组件库...
        </div>
      }
    >
      <LazyToneShowcase {...props} />
    </React.Suspense>
  );
}`;

const ASSEMBLED_FILE_BANNER =
  "// Assembled deterministically from ./modules/* by scripts/build-registry.ts.\n// Edit source files under registry/systems/brands/tone/modules/ and run `pnpm run build:registry`.";

export function listToneModuleFiles(modulesDir: string, prefix = ""): string[] {
  if (!existsSync(modulesDir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(modulesDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...listToneModuleFiles(join(modulesDir, entry.name), rel));
    } else if (entry.isFile() && /\.(?:tsx?|mts|cts)$/.test(entry.name)) {
      results.push(rel);
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

export function listToneUiComponentNames(modulesDir: string): string[] {
  const uiDir = join(modulesDir, "ui");
  if (!existsSync(uiDir)) return [];
  return readdirSync(uiDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
    .map((entry) => entry.name.slice(0, -4))
    .sort((a, b) => a.localeCompare(b));
}

function getOrCreateBucket(
  buckets: Map<string, ModuleImportBucket>,
  specifier: string
): ModuleImportBucket {
  let bucket = buckets.get(specifier);
  if (!bucket) {
    bucket = { named: new Map() };
    buckets.set(specifier, bucket);
  }
  return bucket;
}

function addNamedSpec(bucket: ModuleImportBucket, spec: NamedImportSpec): void {
  const key = `${spec.imported}::${spec.local}`;
  const existing = bucket.named.get(key);
  if (!existing) {
    bucket.named.set(key, { ...spec });
  } else if (existing.isTypeOnly && !spec.isTypeOnly) {
    existing.isTypeOnly = false;
  }
}

function formatMergedImports(buckets: Map<string, ModuleImportBucket>): string {
  const specifiers = [...buckets.keys()].sort((a, b) => {
    const aRel = a.startsWith(".");
    const bRel = b.startsWith(".");
    if (aRel !== bRel) return aRel ? 1 : -1;
    return a.localeCompare(b);
  });

  const lines: string[] = [];
  for (const specifier of specifiers) {
    const bucket = buckets.get(specifier)!;
    const namedList = [...bucket.named.values()].sort((a, b) =>
      a.imported.localeCompare(b.imported, "en")
    );

    if (bucket.namespaceName) {
      lines.push(`import * as ${bucket.namespaceName} from "${specifier}";`);
    }

    if (bucket.defaultName && namedList.length === 0) {
      lines.push(`import ${bucket.defaultName} from "${specifier}";`);
      continue;
    }

    if (namedList.length === 0) continue;

    const allTypeOnly = !bucket.defaultName && namedList.every((s) => s.isTypeOnly);
    const formattedSpecs = namedList.map((s) => {
      const prefix = !allTypeOnly && s.isTypeOnly ? "type " : "";
      return s.imported === s.local
        ? `${prefix}${s.local}`
        : `${prefix}${s.imported} as ${s.local}`;
    });

    const lead = bucket.defaultName
      ? `import ${bucket.defaultName}, `
      : allTypeOnly
        ? "import type "
        : "import ";
    const singleLine = `${lead}{ ${formattedSpecs.join(", ")} } from "${specifier}";`;

    if (formattedSpecs.length <= 3 && singleLine.length <= 100) {
      lines.push(singleLine);
    } else {
      lines.push(
        `${lead}{\n${formattedSpecs.map((s) => `  ${s},`).join("\n")}\n} from "${specifier}";`
      );
    }
  }

  return lines.join("\n");
}

function isUseClientDirective(stmt: ts.Statement): boolean {
  return (
    ts.isExpressionStatement(stmt) &&
    ts.isStringLiteral(stmt.expression) &&
    stmt.expression.text === "use client"
  );
}

function stripExportKeywords(
  body: string,
  bodyStart: number,
  statements: ReadonlyArray<ts.Statement>,
  sf: ts.SourceFile
): string {
  const removals: Array<{ start: number; end: number }> = [];
  for (const stmt of statements) {
    if (!ts.canHaveModifiers(stmt)) continue;
    const exportMod = ts.getModifiers(stmt)?.find((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!exportMod) continue;
    const relStart = exportMod.getStart(sf) - bodyStart;
    let relEnd = exportMod.getEnd() - bodyStart;
    if (relStart < 0 || relEnd > body.length) continue;
    if (body[relEnd] === " " || body[relEnd] === "\t") {
      relEnd += 1;
    }
    removals.push({ start: relStart, end: relEnd });
  }

  if (removals.length === 0) return body;
  removals.sort((a, b) => b.start - a.start);
  let out = body;
  for (const r of removals) {
    out = out.slice(0, r.start) + out.slice(r.end);
  }
  return out;
}

function getStatementDeclaredNames(stmt: ts.Statement): string[] {
  if (
    (ts.isFunctionDeclaration(stmt) ||
      ts.isInterfaceDeclaration(stmt) ||
      ts.isTypeAliasDeclaration(stmt) ||
      ts.isEnumDeclaration(stmt) ||
      ts.isClassDeclaration(stmt)) &&
    stmt.name
  ) {
    return [stmt.name.text];
  }
  if (ts.isVariableStatement(stmt)) {
    const names: string[] = [];
    for (const decl of stmt.declarationList.declarations) {
      if (ts.isIdentifier(decl.name)) names.push(decl.name.text);
    }
    return names;
  }
  return [];
}

function renderFilteredStatements(
  source: string,
  statements: ReadonlyArray<ts.Statement>,
  onlySymbols: ReadonlySet<string>,
  stripExports: boolean,
  sf: ts.SourceFile
): string {
  const chunks: string[] = [];
  for (const stmt of statements) {
    const names = getStatementDeclaredNames(stmt);
    if (!names.some((name) => onlySymbols.has(name))) continue;
    const rawStart = stmt.getFullStart();
    let snippet = source.slice(rawStart, stmt.getEnd());
    if (stripExports) {
      snippet = stripExportKeywords(snippet, rawStart, [stmt], sf);
    }
    const trimmed = snippet.trim();
    if (trimmed) chunks.push(trimmed);
  }
  return chunks.join("\n\n");
}

function resolveLocalModuleStem(entryFile: string, specifier: string): string | null {
  if (!specifier.startsWith("./") && !specifier.startsWith("../")) return null;
  const baseDir = posix.dirname(entryFile);
  const resolved = posix.normalize(posix.join(baseDir, specifier));
  if (resolved.startsWith("..")) return null;
  return resolved.replace(/\.(?:tsx?|mts|cts)$/, "");
}

function collectBindingIdNodes(name: ts.BindingName, out: ts.Identifier[]): void {
  if (ts.isIdentifier(name)) {
    out.push(name);
    return;
  }
  for (const el of name.elements) {
    if (ts.isBindingElement(el)) {
      collectBindingIdNodes(el.name, out);
    }
  }
}

interface IsolatedModuleMeta {
  prefix: string;
  declared: Map<string, "type" | "value">;
  declaredIdNodes: Set<ts.Identifier>;
  exported: Map<string, { prefixed: string; kind: "type" | "value" }>;
}

function buildIsolatedPrefix(_stem: string, index: number): string {
  return `_lg${index}_`;
}

function analyzeIsolatedModule(
  stem: string,
  index: number,
  sf: ts.SourceFile,
  priorMeta: Map<string, IsolatedModuleMeta>
): IsolatedModuleMeta {
  const prefix = buildIsolatedPrefix(stem, index);
  const declared = new Map<string, "type" | "value">();
  const declaredIdNodes = new Set<ts.Identifier>();
  const exported = new Map<string, { prefixed: string; kind: "type" | "value" }>();

  for (const stmt of sf.statements) {
    const mods = ts.canHaveModifiers(stmt) ? ts.getModifiers(stmt) : undefined;
    const isExp = Boolean(mods?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
    const isDef = Boolean(mods?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword));

    if (ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) {
      const name = stmt.name.text;
      declared.set(name, "type");
      declaredIdNodes.add(stmt.name);
      if (isExp) {
        exported.set(name, { prefixed: `${prefix}${name}`, kind: "type" });
        if (isDef) exported.set("default", { prefixed: `${prefix}${name}`, kind: "type" });
      }
    } else if (
      (ts.isFunctionDeclaration(stmt) ||
        ts.isClassDeclaration(stmt) ||
        ts.isEnumDeclaration(stmt)) &&
      stmt.name
    ) {
      const name = stmt.name.text;
      declared.set(name, "value");
      declaredIdNodes.add(stmt.name);
      if (isExp) {
        exported.set(name, { prefixed: `${prefix}${name}`, kind: "value" });
        if (isDef) exported.set("default", { prefixed: `${prefix}${name}`, kind: "value" });
      }
    } else if (ts.isVariableStatement(stmt)) {
      const ids: ts.Identifier[] = [];
      for (const decl of stmt.declarationList.declarations) {
        collectBindingIdNodes(decl.name, ids);
      }
      for (const id of ids) {
        declared.set(id.text, "value");
        declaredIdNodes.add(id);
        if (isExp) {
          exported.set(id.text, { prefixed: `${prefix}${id.text}`, kind: "value" });
        }
      }
    } else if (ts.isExportAssignment(stmt) && ts.isIdentifier(stmt.expression)) {
      const local = stmt.expression.text;
      const kind = declared.get(local) ?? "value";
      exported.set("default", { prefixed: `${prefix}${local}`, kind });
    } else if (
      ts.isExportDeclaration(stmt) &&
      stmt.exportClause &&
      ts.isNamedExports(stmt.exportClause)
    ) {
      if (stmt.moduleSpecifier && ts.isStringLiteral(stmt.moduleSpecifier)) {
        const targetStem = resolveLocalModuleStem(`${stem}.ts`, stmt.moduleSpecifier.text);
        const targetMeta = targetStem ? priorMeta.get(targetStem) : undefined;
        if (targetMeta) {
          for (const el of stmt.exportClause.elements) {
            const imp = (el.propertyName ?? el.name).text;
            const exp = el.name.text;
            const hit = targetMeta.exported.get(imp);
            if (hit) {
              const kind = stmt.isTypeOnly || el.isTypeOnly ? "type" : hit.kind;
              exported.set(exp, { prefixed: hit.prefixed, kind });
            }
          }
        }
      } else {
        for (const el of stmt.exportClause.elements) {
          const local = (el.propertyName ?? el.name).text;
          const exp = el.name.text;
          const kind = stmt.isTypeOnly || el.isTypeOnly ? "type" : (declared.get(local) ?? "value");
          exported.set(exp, { prefixed: `${prefix}${local}`, kind });
        }
      }
    }
  }

  return { prefix, declared, declaredIdNodes, exported };
}

function addNamesFromStatement(stmt: ts.Statement, scope: Set<string>): void {
  if (
    (ts.isFunctionDeclaration(stmt) ||
      ts.isClassDeclaration(stmt) ||
      ts.isInterfaceDeclaration(stmt) ||
      ts.isTypeAliasDeclaration(stmt) ||
      ts.isEnumDeclaration(stmt)) &&
    stmt.name
  ) {
    scope.add(stmt.name.text);
  } else if (ts.isVariableStatement(stmt)) {
    const ids: ts.Identifier[] = [];
    for (const decl of stmt.declarationList.declarations) {
      collectBindingIdNodes(decl.name, ids);
    }
    for (const id of ids) scope.add(id.text);
  }
}

function collectScopedRenameEdits(
  sf: ts.SourceFile,
  entryFile: string,
  bodyStatements: ReadonlyArray<ts.Statement>,
  renameMap: ReadonlyMap<string, string>,
  declaredIdNodes: ReadonlySet<ts.Identifier>,
  isolatedMetaMap: ReadonlyMap<string, IsolatedModuleMeta>,
  bodyStart: number
): Array<{ start: number; end: number; text: string }> {
  const edits: Array<{ start: number; end: number; text: string }> = [];
  const shadowStack: Set<string>[] = [];

  const isShadowed = (name: string): boolean => {
    for (let i = shadowStack.length - 1; i >= 0; i--) {
      if (shadowStack[i]!.has(name)) return true;
    }
    return false;
  };

  const visitBindingInitializers = (binding: ts.BindingName): void => {
    if (ts.isIdentifier(binding)) return;
    for (const el of binding.elements) {
      if (ts.isBindingElement(el)) {
        if (el.initializer) visit(el.initializer);
        visitBindingInitializers(el.name);
      }
    }
  };

  const addFunctionScopeNames = (
    node:
      | ts.FunctionDeclaration
      | ts.FunctionExpression
      | ts.ArrowFunction
      | ts.MethodDeclaration
      | ts.GetAccessorDeclaration
      | ts.SetAccessorDeclaration
      | ts.ConstructorDeclaration,
    scope: Set<string>
  ) => {
    if ((ts.isFunctionExpression(node) || ts.isFunctionDeclaration(node)) && node.name) {
      if (!declaredIdNodes.has(node.name)) scope.add(node.name.text);
    }
    if (node.typeParameters) {
      for (const tp of node.typeParameters) scope.add(tp.name.text);
    }
    for (const p of node.parameters) {
      const ids: ts.Identifier[] = [];
      collectBindingIdNodes(p.name, ids);
      for (const id of ids) scope.add(id.text);
    }
  };

  const visit = (node: ts.Node): void => {
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0]!)
    ) {
      const localStem = resolveLocalModuleStem(entryFile, node.arguments[0]!.text);
      const targetMeta = localStem ? isolatedMetaMap.get(localStem) : undefined;
      if (targetMeta) {
        const props = [...targetMeta.exported.entries()]
          .filter(([, meta]) => meta.kind === "value")
          .map(([exp, meta]) => `${exp}: ${meta.prefixed}`);
        edits.push({
          start: node.getStart(sf) - bodyStart,
          end: node.getEnd() - bodyStart,
          text: `Promise.resolve({ ${props.join(", ")} })`,
        });
        return;
      }
    }

    if (ts.isIdentifier(node)) {
      const mapped = renameMap.get(node.text);
      if (!mapped) return;

      if (declaredIdNodes.has(node)) {
        const p = node.parent;
        if (ts.isBindingElement(p) && p.name === node && !p.propertyName) {
          edits.push({
            start: node.getStart(sf) - bodyStart,
            end: node.getEnd() - bodyStart,
            text: `${node.text}: ${mapped}`,
          });
        } else {
          edits.push({
            start: node.getStart(sf) - bodyStart,
            end: node.getEnd() - bodyStart,
            text: mapped,
          });
        }
        return;
      }

      const p = node.parent;
      if (ts.isShorthandPropertyAssignment(p) && p.name === node) {
        if (!isShadowed(node.text)) {
          edits.push({
            start: node.getStart(sf) - bodyStart,
            end: node.getEnd() - bodyStart,
            text: `${node.text}: ${mapped}`,
          });
        }
        return;
      }

      // Skip non-reference identifier positions
      if (
        (ts.isPropertyAccessExpression(p) && p.name === node) ||
        (ts.isQualifiedName(p) && p.right === node) ||
        ((ts.isPropertyAssignment(p) ||
          ts.isPropertySignature(p) ||
          ts.isPropertyDeclaration(p) ||
          ts.isMethodDeclaration(p) ||
          ts.isMethodSignature(p) ||
          ts.isGetAccessorDeclaration(p) ||
          ts.isSetAccessorDeclaration(p) ||
          ts.isEnumMember(p)) &&
          p.name === node) ||
        (ts.isBindingElement(p) && (p.propertyName === node || p.name === node)) ||
        (ts.isVariableDeclaration(p) && p.name === node) ||
        ((ts.isFunctionDeclaration(p) ||
          ts.isFunctionExpression(p) ||
          ts.isClassDeclaration(p) ||
          ts.isClassExpression(p) ||
          ts.isInterfaceDeclaration(p) ||
          ts.isTypeAliasDeclaration(p) ||
          ts.isEnumDeclaration(p) ||
          ts.isTypeParameterDeclaration(p) ||
          ts.isParameter(p)) &&
          p.name === node) ||
        (ts.isJsxAttribute(p) && p.name === node) ||
        ((ts.isLabeledStatement(p) || ts.isBreakStatement(p) || ts.isContinueStatement(p)) &&
          p.label === node) ||
        ((ts.isJsxOpeningElement(p) ||
          ts.isJsxClosingElement(p) ||
          ts.isJsxSelfClosingElement(p)) &&
          p.tagName === node &&
          /^[a-z]/.test(node.text))
      ) {
        return;
      }

      if (!isShadowed(node.text)) {
        edits.push({
          start: node.getStart(sf) - bodyStart,
          end: node.getEnd() - bodyStart,
          text: mapped,
        });
      }
      return;
    }

    if (
      ts.isFunctionDeclaration(node) ||
      ts.isFunctionExpression(node) ||
      ts.isArrowFunction(node) ||
      ts.isMethodDeclaration(node) ||
      ts.isGetAccessorDeclaration(node) ||
      ts.isSetAccessorDeclaration(node) ||
      ts.isConstructorDeclaration(node)
    ) {
      if (
        (ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node)) &&
        node.name &&
        declaredIdNodes.has(node.name)
      ) {
        visit(node.name);
      }
      const scope = new Set<string>();
      addFunctionScopeNames(node, scope);
      shadowStack.push(scope);
      if (node.typeParameters) {
        for (const tp of node.typeParameters) {
          if (tp.constraint) visit(tp.constraint);
          if (tp.default) visit(tp.default);
        }
      }
      for (const p of node.parameters) {
        if (p.type) visit(p.type);
        visitBindingInitializers(p.name);
        if (p.initializer) visit(p.initializer);
      }
      if (node.type) visit(node.type);
      if (node.body) visit(node.body);
      shadowStack.pop();
      return;
    }

    if (ts.isBlock(node)) {
      const scope = new Set<string>();
      for (const s of node.statements) addNamesFromStatement(s, scope);
      shadowStack.push(scope);
      for (const s of node.statements) visit(s);
      shadowStack.pop();
      return;
    }

    if (ts.isCaseBlock(node)) {
      const scope = new Set<string>();
      for (const cl of node.clauses) {
        for (const s of cl.statements) addNamesFromStatement(s, scope);
      }
      shadowStack.push(scope);
      for (const cl of node.clauses) visit(cl);
      shadowStack.pop();
      return;
    }

    if (ts.isForStatement(node) || ts.isForInStatement(node) || ts.isForOfStatement(node)) {
      const scope = new Set<string>();
      if (node.initializer && ts.isVariableDeclarationList(node.initializer)) {
        const ids: ts.Identifier[] = [];
        for (const decl of node.initializer.declarations) collectBindingIdNodes(decl.name, ids);
        for (const id of ids) scope.add(id.text);
      }
      shadowStack.push(scope);
      ts.forEachChild(node, visit);
      shadowStack.pop();
      return;
    }

    if (ts.isCatchClause(node)) {
      const scope = new Set<string>();
      if (node.variableDeclaration) {
        const ids: ts.Identifier[] = [];
        collectBindingIdNodes(node.variableDeclaration.name, ids);
        for (const id of ids) scope.add(id.text);
      }
      shadowStack.push(scope);
      ts.forEachChild(node, visit);
      shadowStack.pop();
      return;
    }

    if (
      ts.isTypeAliasDeclaration(node) ||
      ts.isInterfaceDeclaration(node) ||
      ts.isClassDeclaration(node) ||
      ts.isClassExpression(node) ||
      ts.isCallSignatureDeclaration(node) ||
      ts.isConstructSignatureDeclaration(node) ||
      ts.isMethodSignature(node) ||
      ts.isFunctionTypeNode(node) ||
      ts.isConstructorTypeNode(node) ||
      ts.isMappedTypeNode(node)
    ) {
      if (
        (ts.isTypeAliasDeclaration(node) ||
          ts.isInterfaceDeclaration(node) ||
          ts.isClassDeclaration(node)) &&
        node.name &&
        declaredIdNodes.has(node.name)
      ) {
        visit(node.name);
      }
      const scope = new Set<string>();
      if ("typeParameters" in node && node.typeParameters) {
        for (const tp of node.typeParameters) scope.add(tp.name.text);
      }
      if (ts.isMappedTypeNode(node)) {
        scope.add(node.typeParameter.name.text);
      }
      if (ts.isClassExpression(node) && node.name) {
        scope.add(node.name.text);
      }
      shadowStack.push(scope);
      ts.forEachChild(node, (child) => {
        if (
          "name" in node &&
          child === node.name &&
          ts.isIdentifier(child) &&
          declaredIdNodes.has(child)
        ) {
          return;
        }
        visit(child);
      });
      shadowStack.pop();
      return;
    }

    ts.forEachChild(node, visit);
  };

  for (const stmt of bodyStatements) {
    if (ts.isExportDeclaration(stmt)) continue;
    if (ts.isExportAssignment(stmt)) continue;
    visit(stmt);
  }

  return edits;
}

function bundleToneModules(options: BundleOptions): string {
  const includedStems = new Set(
    options.entries.map((entry) => entry.file.replace(/\.(?:tsx?|mts|cts)$/, ""))
  );
  const strippedStems = new Set(
    options.entries
      .filter((entry) => Boolean(entry.stripExports))
      .map((entry) => entry.file.replace(/\.(?:tsx?|mts|cts)$/, ""))
  );
  const importBuckets = new Map<string, ModuleImportBucket>();
  const isolatedMetaMap = new Map<string, IsolatedModuleMeta>();

  for (const extra of options.extraImports ?? []) {
    const bucket = getOrCreateBucket(importBuckets, extra.module);
    for (const item of extra.named ?? []) {
      addNamedSpec(bucket, {
        imported: item.imported,
        local: item.local ?? item.imported,
        isTypeOnly: Boolean(item.isTypeOnly),
      });
    }
  }

  const helperBodies: string[] = [];
  const publicBodies: string[] = [];

  let isolatedIndex = 0;

  for (const entry of options.entries) {
    const fullPath = join(options.modulesDir, entry.file);
    if (!existsSync(fullPath)) {
      throw new Error(`[tone-bundler] Missing Tone UI source module: ${fullPath}`);
    }
    const source = readFileSync(fullPath, "utf-8");
    const scriptKind = entry.file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(entry.file, source, ts.ScriptTarget.Latest, true, scriptKind);
    const entryStem = entry.file.replace(/\.(?:tsx?|mts|cts)$/, "");
    const isIsolated = entryStem.startsWith(`${LIQUID_GLASS_VENDOR_DIR}/`);
    const selfMeta = isIsolated
      ? analyzeIsolatedModule(entryStem, isolatedIndex++, sf, isolatedMetaMap)
      : null;
    if (selfMeta) {
      isolatedMetaMap.set(entryStem, selfMeta);
    }

    const renameMap = new Map<string, string>();
    if (selfMeta) {
      for (const name of selfMeta.declared.keys()) {
        renameMap.set(name, `${selfMeta.prefix}${name}`);
      }
    }

    let lastHeaderEnd = 0;
    const bodyStatements: ts.Statement[] = [];

    for (const stmt of sf.statements) {
      if (isUseClientDirective(stmt)) {
        lastHeaderEnd = Math.max(lastHeaderEnd, stmt.getEnd());
        continue;
      }
      if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
        lastHeaderEnd = Math.max(lastHeaderEnd, stmt.getEnd());
        const rawSpec = stmt.moduleSpecifier.text;
        const localStem = resolveLocalModuleStem(entry.file, rawSpec);
        const isolatedTarget = localStem ? isolatedMetaMap.get(localStem) : undefined;
        if (isolatedTarget && stmt.importClause) {
          if (stmt.importClause.name) {
            const def = isolatedTarget.exported.get("default");
            if (def) renameMap.set(stmt.importClause.name.text, def.prefixed);
          }
          const bindings = stmt.importClause.namedBindings;
          if (bindings && ts.isNamedImports(bindings)) {
            for (const el of bindings.elements) {
              const imp = (el.propertyName ?? el.name).text;
              const hit = isolatedTarget.exported.get(imp);
              if (hit) renameMap.set(el.name.text, hit.prefixed);
            }
          }
          continue;
        }

        const custom = options.rewriteImport?.(rawSpec);
        let targetSpec: string | null;
        if (custom !== undefined) {
          targetSpec = custom;
        } else {
          targetSpec = localStem && includedStems.has(localStem) ? null : rawSpec;
        }

        if (targetSpec !== null && stmt.importClause) {
          const bucket = getOrCreateBucket(importBuckets, targetSpec);
          if (stmt.importClause.name) {
            bucket.defaultName = stmt.importClause.name.text;
          }
          const bindings = stmt.importClause.namedBindings;
          if (bindings) {
            if (ts.isNamespaceImport(bindings)) {
              bucket.namespaceName = bindings.name.text;
            } else if (ts.isNamedImports(bindings)) {
              for (const el of bindings.elements) {
                addNamedSpec(bucket, {
                  imported: (el.propertyName ?? el.name).text,
                  local: el.name.text,
                  isTypeOnly: stmt.importClause.isTypeOnly || el.isTypeOnly,
                });
              }
            }
          }
        }
        continue;
      }
      bodyStatements.push(stmt);
    }

    let body: string;
    if (entry.onlySymbols) {
      body = renderFilteredStatements(
        source,
        bodyStatements,
        entry.onlySymbols,
        Boolean(entry.stripExports),
        sf
      );
    } else {
      body = source.slice(lastHeaderEnd);
      const bodyEdits: Array<{ start: number; end: number; text: string }> = [];
      for (const stmt of bodyStatements) {
        if (
          ts.isExportDeclaration(stmt) &&
          stmt.moduleSpecifier &&
          ts.isStringLiteral(stmt.moduleSpecifier)
        ) {
          const rawSpec = stmt.moduleSpecifier.text;
          const localStem = resolveLocalModuleStem(entry.file, rawSpec);
          const isolatedTarget = localStem ? isolatedMetaMap.get(localStem) : undefined;
          if (isolatedTarget && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
            if (isIsolated) {
              // Already tracked in `selfMeta.exported`; nothing to emit at runtime.
              bodyEdits.push({
                start: stmt.getStart(sf) - lastHeaderEnd,
                end: stmt.getEnd() - lastHeaderEnd,
                text: "",
              });
            } else {
              const lines: string[] = [];
              const expPrefix = entry.stripExports ? "" : "export ";
              for (const el of stmt.exportClause.elements) {
                const imp = (el.propertyName ?? el.name).text;
                const exp = el.name.text;
                const hit = isolatedTarget.exported.get(imp);
                if (!hit) continue;
                const isType = stmt.isTypeOnly || el.isTypeOnly || hit.kind === "type";
                if (isType) {
                  lines.push(`${expPrefix}type ${exp} = ${hit.prefixed};`);
                } else {
                  lines.push(`${expPrefix}const ${exp} = ${hit.prefixed};`);
                }
              }
              bodyEdits.push({
                start: stmt.getStart(sf) - lastHeaderEnd,
                end: stmt.getEnd() - lastHeaderEnd,
                text: lines.join("\n"),
              });
            }
            continue;
          }

          const custom = options.rewriteImport?.(rawSpec);
          if (typeof custom === "string") {
            bodyEdits.push({
              start: stmt.moduleSpecifier.getStart(sf) - lastHeaderEnd,
              end: stmt.moduleSpecifier.getEnd() - lastHeaderEnd,
              text: JSON.stringify(custom),
            });
          } else {
            if (
              localStem &&
              strippedStems.has(localStem) &&
              stmt.exportClause &&
              ts.isNamedExports(stmt.exportClause)
            ) {
              if (entry.stripExports) {
                const lines: string[] = [];
                for (const el of stmt.exportClause.elements) {
                  const imp = (el.propertyName ?? el.name).text;
                  const exp = el.name.text;
                  if (imp === exp) continue;
                  if (stmt.isTypeOnly || el.isTypeOnly) {
                    lines.push(`type ${exp} = ${imp};`);
                  } else {
                    lines.push(`const ${exp} = ${imp};`);
                  }
                }
                bodyEdits.push({
                  start: stmt.getStart(sf) - lastHeaderEnd,
                  end: stmt.getEnd() - lastHeaderEnd,
                  text: lines.join("\n"),
                });
              } else {
                const prefix = stmt.isTypeOnly ? "export type" : "export";
                bodyEdits.push({
                  start: stmt.getStart(sf) - lastHeaderEnd,
                  end: stmt.getEnd() - lastHeaderEnd,
                  text: `${prefix} ${stmt.exportClause.getText(sf)};`,
                });
              }
            } else if (custom === null || (localStem && includedStems.has(localStem))) {
              bodyEdits.push({
                start: stmt.getStart(sf) - lastHeaderEnd,
                end: stmt.getEnd() - lastHeaderEnd,
                text: "",
              });
            }
          }
          continue;
        }
        // A stripped module is inlined into the bundle's single scope, where one `export default`
        // already exists: `export default X` goes, and `export default function X` loses both keywords.
        if (entry.stripExports && ts.isExportAssignment(stmt)) {
          bodyEdits.push({
            start: stmt.getStart(sf) - lastHeaderEnd,
            end: stmt.getEnd() - lastHeaderEnd,
            text: "",
          });
          continue;
        }
        if (entry.stripExports && ts.isExportDeclaration(stmt) && !stmt.moduleSpecifier) {
          bodyEdits.push({
            start: stmt.getStart(sf) - lastHeaderEnd,
            end: stmt.getEnd() - lastHeaderEnd,
            text: "",
          });
          continue;
        }
        if (entry.stripExports && ts.canHaveModifiers(stmt)) {
          const toRemove = (ts.getModifiers(stmt) ?? []).filter(
            (m) => m.kind === ts.SyntaxKind.ExportKeyword || m.kind === ts.SyntaxKind.DefaultKeyword
          );
          for (const mod of toRemove) {
            const relStart = mod.getStart(sf) - lastHeaderEnd;
            let relEnd = mod.getEnd() - lastHeaderEnd;
            if (relStart >= 0 && relEnd <= body.length) {
              if (body[relEnd] === " " || body[relEnd] === "\t") {
                relEnd += 1;
              }
              bodyEdits.push({ start: relStart, end: relEnd, text: "" });
            }
          }
        }
      }

      const renameEdits = collectScopedRenameEdits(
        sf,
        entry.file,
        bodyStatements,
        renameMap,
        selfMeta?.declaredIdNodes ?? new Set(),
        isolatedMetaMap,
        lastHeaderEnd
      );
      bodyEdits.push(...renameEdits);

      bodyEdits.sort((a, b) => b.start - a.start);
      for (const rep of bodyEdits) {
        if (rep.start >= 0 && rep.end <= body.length) {
          body = body.slice(0, rep.start) + rep.text + body.slice(rep.end);
        }
      }
    }
    const trimmed = body.trim();
    if (!trimmed) continue;

    if (entry.stripExports) {
      helperBodies.push(trimmed);
    } else {
      publicBodies.push(trimmed);
    }
  }

  const parts: string[] = ['"use client";'];
  if (options.headerComment) {
    parts.push(options.headerComment);
  }
  const importBlock = formatMergedImports(importBuckets);
  if (importBlock) {
    parts.push(importBlock);
  }
  parts.push(...helperBodies);
  if (options.helperSuffix) {
    parts.push(options.helperSuffix.trim());
  }
  parts.push(...publicBodies);
  if (options.trailer) {
    parts.push(options.trailer.trim());
  }

  return `${parts.join("\n\n")}\n`;
}

export function assembleTonePrimitives(
  modulesDir: string,
  options: { includeShowcaseDefault: boolean }
): string {
  return bundleToneModules({
    modulesDir,
    entries: resolvePrimitivesModuleEntries(modulesDir),
    headerComment: [
      options.includeShowcaseDefault ? ASSEMBLED_FILE_BANNER : undefined,
      LIQUID_GLASS_ATTRIBUTION,
    ]
      .filter(Boolean)
      .join("\n"),
    trailer: options.includeShowcaseDefault ? SHOWCASE_DEFAULT_EXPORT_TRAILER : undefined,
  });
}

export function assembleToneExtensions(
  modulesDir: string,
  options: { includeBanner?: boolean } = {}
): string {
  return bundleToneModules({
    modulesDir,
    entries: EXTENSIONS_MODULE_ORDER,
    headerComment: options.includeBanner ? ASSEMBLED_FILE_BANNER : undefined,
    rewriteImport(specifier) {
      if (isPrimitiveSubmoduleImport(specifier)) {
        return "./primitives";
      }
      return undefined;
    },
  });
}

function buildPrimitiveSymbolToRegistryItemMap(modulesDir: string): Map<string, string> {
  const symbolMap = new Map<string, string>();
  const registerFile = (relPath: string, itemName: string) => {
    const fullPath = join(modulesDir, relPath);
    if (!existsSync(fullPath)) return;
    const src = readFileSync(fullPath, "utf-8");
    const kind = relPath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(relPath, src, ts.ScriptTarget.Latest, true, kind);
    for (const stmt of sf.statements) {
      const hasExport =
        ts.canHaveModifiers(stmt) &&
        Boolean(ts.getModifiers(stmt)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
      if (!hasExport) continue;
      for (const name of getStatementDeclaredNames(stmt)) {
        symbolMap.set(name, itemName);
      }
    }
  };

  registerFile("cn.ts", "utils");
  registerFile("portal.tsx", "portal");
  registerFile("format.ts", "format");
  registerFile("motion-tokens.ts", "motion");
  registerFile("glass.tsx", "glass");
  registerFile("liquid-snapshot.ts", "glass");
  registerFile("liquid-engine.ts", "glass");
  registerFile("liquid-sweep.ts", "glass");
  registerFile("glass-controls.tsx", "glass");
  registerFile("glass-liquid.tsx", "glass");
  registerFile("icons.tsx", "icons");
  registerFile("avatar.tsx", "avatar");
  registerFile("empty-state.tsx", "empty-state");
  for (const uiName of listToneUiComponentNames(modulesDir)) {
    registerFile(`ui/${uiName}.tsx`, uiName);
  }
  return symbolMap;
}

function collectSliceAtomicDependencies(
  modulesDir: string,
  entryFile: string,
  baseUrl: string,
  symbolMap: ReadonlyMap<string, string>,
  extraSliceDeps: ReadonlyArray<string> = []
): { atomicDeps: string[]; hasMonolithFallback: boolean; siblingSlices: string[] } {
  const fullPath = join(modulesDir, entryFile);
  if (!existsSync(fullPath)) {
    return { atomicDeps: [`${baseUrl}/base.json`], hasMonolithFallback: false, siblingSlices: [] };
  }
  const src = readFileSync(fullPath, "utf-8");
  const sf = ts.createSourceFile(entryFile, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const atomicItems = new Set<string>(["base", ...extraSliceDeps]);
  const siblingSlices = new Set<string>();
  let hasMonolithFallback = false;

  const knownSlices = new Set<string>([
    "glass",
    "glass-liquid",
    "avatar",
    "empty-state",
    "icons",
    "charts",
    "mobile",
    "shells",
    "patterns",
    "ai",
    "fluid",
    "editorial",
    "ai-stream",
    "data-grid",
    "blocks",
  ]);

  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    const spec = stmt.moduleSpecifier.text;
    if (spec === "../primitives") {
      const bindings = stmt.importClause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings)) {
        for (const el of bindings.elements) {
          const sym = (el.propertyName ?? el.name).text;
          const mapped = symbolMap.get(sym);
          if (mapped) {
            atomicItems.add(mapped);
          } else {
            hasMonolithFallback = true;
          }
        }
      }
    } else if (spec === "./cn") {
      atomicItems.add("utils");
    } else if (spec === "./portal") {
      atomicItems.add("portal");
    } else if (spec === "./format") {
      atomicItems.add("format");
    } else if (spec === "./motion-tokens") {
      atomicItems.add("motion");
    } else if (
      spec === "./glass" ||
      spec === "./glass-liquid" ||
      spec === "./liquid-engine" ||
      spec === "./liquid-snapshot" ||
      spec === "./liquid-sweep" ||
      spec === "./glass-controls" ||
      spec.startsWith("./liquid-glass/")
    ) {
      atomicItems.add("glass");
    } else if (spec.startsWith("./ui/")) {
      const uiName = spec.slice(5).replace(/\.(?:tsx?|mts|cts)$/, "");
      atomicItems.add(uiName);
    } else if (spec.startsWith("./")) {
      const sibling = spec.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "");
      if (knownSlices.has(sibling)) {
        siblingSlices.add(sibling);
        atomicItems.add(sibling);
      }
    }
  }

  if (hasMonolithFallback) {
    atomicItems.add("primitives");
  }

  const atomicDeps = [...atomicItems]
    .sort((a, b) => (a === "base" ? -1 : b === "base" ? 1 : a.localeCompare(b)))
    .map((item) => `${baseUrl}/${item}.json`);

  return {
    atomicDeps,
    hasMonolithFallback,
    siblingSlices: [...siblingSlices].sort((a, b) => a.localeCompare(b)),
  };
}

function rewritePrimitivesOnly(specifier: string): string | undefined {
  return isPrimitiveSubmoduleImport(specifier) ? "./primitives" : undefined;
}

export function buildToneModularSlicesFromModules(
  modulesDir: string,
  canonicalOrigin: string
): Record<ToneModularSliceName, ToneModularSliceArtifact> {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const symbolMap = buildPrimitiveSymbolToRegistryItemMap(modulesDir);

  const glassEntries: BundleModuleEntry[] = [
    { file: "cn.ts", stripExports: true },
    ...resolveVendoredLiquidGlassEntries(modulesDir),
    { file: "liquid-snapshot.ts", stripExports: true },
    { file: "liquid-engine.ts", stripExports: true },
  ];
  if (existsSync(join(modulesDir, "liquid-sweep.ts"))) {
    glassEntries.push({ file: "liquid-sweep.ts", stripExports: true });
  }
  if (existsSync(join(modulesDir, "glass-controls.tsx"))) {
    glassEntries.push({ file: "glass-controls.tsx" });
  }
  glassEntries.push({ file: "glass.tsx" }, { file: "glass-liquid.tsx" });

  const glassContent = bundleToneModules({
    modulesDir,
    entries: glassEntries,
    headerComment: LIQUID_GLASS_ATTRIBUTION,
    rewriteImport(specifier) {
      if (
        specifier === "./cn" ||
        specifier === "./liquid-snapshot" ||
        specifier === "./liquid-engine" ||
        specifier === "./liquid-sweep" ||
        specifier === "./glass-controls" ||
        specifier === "./glass" ||
        specifier === "./glass-liquid"
      ) {
        return null;
      }
      return undefined;
    },
  });
  const glassDependencies = collectExternalPackageDeps(glassContent, "glass.tsx");

  const glassLiquidContent =
    '"use client";\n\n// Compatibility re-export: Tone UI unifies CSS + WebGL2 Liquid Glass inside ./glass.\nexport * from "./glass";\n';

  const avatarContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "cn.ts", stripExports: true }, { file: "avatar.tsx" }],
  });

  const emptyStateContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "cn.ts", stripExports: true }, { file: "empty-state.tsx" }],
  });

  const iconsContent = bundleToneModules({
    modulesDir,
    entries: [
      { file: "cn.ts", stripExports: true },
      { file: "motion-tokens.ts", stripExports: true },
      { file: "icons.tsx" },
    ],
  });

  const chartsContent = bundleToneModules({
    modulesDir,
    entries: [
      { file: "motion-tokens.ts", stripExports: true },
      {
        file: "format.ts",
        stripExports: true,
        onlySymbols: new Set([
          "ToneLocale",
          "ToneNumberFormatOptions",
          "resolveCurrencySymbol",
          "formatToneNumber",
        ]),
      },
      { file: "charts.tsx" },
    ],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return null;
      return undefined;
    },
    extraImports: [
      {
        module: "motion/react",
        named: [{ imported: "useReducedMotion", local: "useMotionReducedMotion" }],
      },
    ],
    helperSuffix: `function useReducedMotion(): boolean {
  return Boolean(useMotionReducedMotion());
}

function useToneLocale(locale?: ToneLocale): ToneLocale {
  return locale ?? "zh";
}`,
  });

  const mobileContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "mobile.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const shellsContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "shells.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const patternsContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "patterns.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const aiContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "ai.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const fluidContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "fluid.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const editorialContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "editorial.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const aiStreamContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "ai-stream.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const dataGridContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "data-grid.tsx" }],
    rewriteImport: rewritePrimitivesOnly,
  });

  const blocksContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "blocks.tsx" }],
    rewriteImport(specifier) {
      if (isPrimitiveSubmoduleImport(specifier)) return "./primitives";
      if (
        specifier === "./ai" ||
        specifier === "./charts" ||
        specifier === "./editorial" ||
        specifier === "./fluid" ||
        specifier === "./mobile" ||
        specifier === "./patterns" ||
        specifier === "./shells"
      ) {
        return "./extensions";
      }
      return undefined;
    },
  });

  const mobileAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "mobile.tsx",
    baseUrl,
    symbolMap
  );
  const shellsAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "shells.tsx",
    baseUrl,
    symbolMap
  );
  const patternsAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "patterns.tsx",
    baseUrl,
    symbolMap
  );
  const aiAnalysis = collectSliceAtomicDependencies(modulesDir, "ai.tsx", baseUrl, symbolMap);
  const fluidAnalysis = collectSliceAtomicDependencies(modulesDir, "fluid.tsx", baseUrl, symbolMap);
  const editorialAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "editorial.tsx",
    baseUrl,
    symbolMap
  );
  const aiStreamAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "ai-stream.tsx",
    baseUrl,
    symbolMap
  );
  const dataGridAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "data-grid.tsx",
    baseUrl,
    symbolMap
  );
  const blocksAnalysis = collectSliceAtomicDependencies(
    modulesDir,
    "blocks.tsx",
    baseUrl,
    symbolMap,
    ["ai-stream", "data-grid"]
  );

  const mergeRegDeps = (baseDeps: string[], siblingSlices: string[]): string[] => {
    const out = new Set<string>(baseDeps);
    for (const s of siblingSlices) {
      out.add(`${baseUrl}/${s}.json`);
    }
    return [...out];
  };

  return {
    glass: {
      title: "Tone UI Physical WebGL2 Liquid Glass Optical Engine",
      description:
        "Unified cross-browser singleton WebGL2 Liquid Glass engine (Idle 0-rAF, subtle cursorLight, MIRROR edge color reflection, press GLOW, rubber-band PULL, opt-in COHESION, underdamped liquid springs, 0.12 optical dispersion) with calibrated presets (clear 0-blur bevels, card 3px radial bend, dialog 10px frostMix 0.89, tinted, pill), full-screen optical sweep & page gather waves (toneSweepPage, toneGatherPage, toneLeanPage, tonePullPage), ToneLiquidPopup, domed WebGL2 ToneLiquidCheckbox / useToneLiquidCap, ToneSlideToConfirm (incl. 384x96 monochrome fill=false hero), ToneLiquidActionButton, ToneLiquidSlider, ToneLiquidSwitch, ToneLiquidLens, and ToneGlass.",
      layer: "L2",
      type: "registry:ui",
      path: "components/tone/glass.tsx",
      target: "src/components/tone/glass.tsx",
      dependencies: glassDependencies,
      registryDependencies: [`${baseUrl}/base.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`],
      content: glassContent,
    },
    "glass-liquid": {
      title: "Tone UI Liquid Glass Compatibility Re-Export",
      description:
        "Lightweight compatibility re-export pointing to the unified Tone UI Liquid Glass foundation (glass.json), keeping legacy glass-liquid.json installs seamless without duplicating the WebGL2 engine.",
      layer: "L2",
      type: "registry:ui",
      path: "components/tone/glass-liquid.tsx",
      target: "src/components/tone/glass-liquid.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/glass.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/glass.json`],
      content: glassLiquidContent,
    },
    avatar: {
      title: "Tone UI Architectural SVG Avatar",
      description:
        "Zero-dependency deterministic soft-tint architectural SVG avatars and ambient discs (ToneAvatar, ToneAvatarGroup) with CJK last-2-char initials and squircle/circle shapes.",
      layer: "L1",
      type: "registry:ui",
      path: "components/tone/avatar.tsx",
      target: "src/components/tone/avatar.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`],
      content: avatarContent,
    },
    "empty-state": {
      title: "Tone UI Empty State Illustrations",
      description:
        "Minimalist pure-SVG empty, search, inbox, error, offline, forbidden, and not-found state illustrations (ToneEmptyIllustration, ToneEmptyState).",
      layer: "L1",
      type: "registry:ui",
      path: "components/tone/empty-state.tsx",
      target: "src/components/tone/empty-state.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`],
      content: emptyStateContent,
    },
    icons: {
      title: "Tone UI Unified 1.5px Icons & 24 Animated SVG Icons",
      description:
        "Optical 1.5px icon primitives (ToneIcon, TONE_ICON_STROKE, TONE_ICON_SIZES, TONE_NATIVE_ICON_MAP) plus 24 reduced-motion-aware spring SVG icons (ToneAnimatedIcon, TONE_ANIMATED_ICONS, ToneIcon*).",
      layer: "L0",
      type: "registry:ui",
      path: "components/tone/icons.tsx",
      target: "src/components/tone/icons.tsx",
      dependencies: ["motion"],
      registryDependencies: [`${baseUrl}/base.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`],
      content: iconsContent,
    },
    charts: {
      title: "Tone UI 8-Step Neutral & Colorblind-Safe SVG Charts",
      description:
        "Zero-chart-library SVG data visualizations (ToneLineAreaChart, ToneBarChart, ToneComboChart, ToneSparkline, ToneDonutChart, ToneHeatmapGrid, ToneMatrixHeatmap, ToneFunnelChart, ToneRadialGauge, ToneBreakdownBar, ToneChartSyncProvider, ToneChartCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/charts.tsx",
      target: "src/components/tone/charts.tsx",
      dependencies: ["motion"],
      registryDependencies: [`${baseUrl}/base.json`],
      atomicRegistryDependencies: [`${baseUrl}/base.json`],
      content: chartsContent,
    },
    mobile: {
      title: "Tone UI Mobile & Desktop Glass Shells",
      description:
        "Cross-platform navigation and gesture shells (ToneMobileHeader, ToneBottomTabBar, ToneFloatingDock, ToneActionSheet, ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/mobile.tsx",
      target: "src/components/tone/mobile.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        mobileAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: mobileAnalysis.atomicDeps,
      content: mobileContent,
    },
    shells: {
      title: "Tone UI Page Layout Shells",
      description:
        "Responsive desktop/mobile application shells (ToneAppShell with inspector slot and mobile sheet drawer, TonePageHeader, ToneSettingsSection).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/shells.tsx",
      target: "src/components/tone/shells.tsx",
      dependencies: ["lucide-react"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`, `${baseUrl}/mobile.json`],
        shellsAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: shellsAnalysis.atomicDeps,
      content: shellsContent,
    },
    patterns: {
      title: "Tone UI SaaS Operations & Workspace Patterns",
      description:
        "High-density SaaS workflow patterns (ToneSplitPane, ToneDateRangePicker, ToneFilterBar, ToneShortcutProvider, ToneShortcutSheet, ToneShortcutRecorder, TonePropertyInspector, ToneMasterDetail, ToneNotificationCenter, ToneActivityFeed, ToneKanbanBoard, TonePermissionMatrix, ToneApiKeyList, TonePricingTable).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/patterns.tsx",
      target: "src/components/tone/patterns.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        patternsAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: patternsAnalysis.atomicDeps,
      content: patternsContent,
    },
    ai: {
      title: "Tone UI AI Agent Workbench Suite",
      description:
        "Production AI Agent studio components (ToneReasoningPanel, ToneCitationChip, ToneSourcesBar, ToneDiffViewer, ToneAgentTree, ToneAgentGraph, ToneTokenMeter, ToneContextTray, ToneAgentPlanCard, ToneArtifactCanvas, ToneChatThread, ToneToolCallCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/ai.tsx",
      target: "src/components/tone/ai.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        aiAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: aiAnalysis.atomicDeps,
      content: aiContent,
    },
    fluid: {
      title: "Tone UI Fluid Single-Surface Interactions",
      description:
        "Portal-isolated Family-style single-surface height-morphing tray, Dynamic Island state pill with queue/progress, and floating text selection toolbar (ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/fluid.tsx",
      target: "src/components/tone/fluid.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        fluidAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: fluidAnalysis.atomicDeps,
      content: fluidContent,
    },
    editorial: {
      title: "Tone UI Brand Portal, Editorial & Knowledge Suite",
      description:
        "Architectural brand portal and knowledge editing primitives (ToneEditorialHero, ToneEditorialSection, ToneIndexedList, ToneFeatureStage, ToneDirectoryHeader, ToneDirectoryBar, ToneShowcaseCard, ToneActionTile, ToneMarquee, ToneSlashMenu, ToneAnnotationThread, ToneDocumentHeader, ToneBookmarkCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/editorial.tsx",
      target: "src/components/tone/editorial.tsx",
      dependencies: ["lucide-react"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        editorialAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: editorialAnalysis.atomicDeps,
      content: editorialContent,
    },
    "ai-stream": {
      title: "Tone UI AI Streaming Markdown & Inline Review",
      description:
        "Zero-flicker streaming Markdown renderer powered by Streamdown with citation hooks plus inline AI diff review banner (ToneStreamMarkdown, ToneInlineReview).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/ai-stream.tsx",
      target: "src/components/tone/ai-stream.tsx",
      dependencies: ["lucide-react", "motion", "streamdown"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        aiStreamAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: aiStreamAnalysis.atomicDeps,
      content: aiStreamContent,
    },
    "data-grid": {
      title: "Tone UI Virtualized Data Grid",
      description:
        "2,000+ row virtualized data grid powered by @tanstack/react-table v9 and @tanstack/react-virtual with row selection, floating batch actions, column visibility, column filters, expandable rows, sticky pinning, and mobile cards (ToneVirtualDataGrid).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/data-grid.tsx",
      target: "src/components/tone/data-grid.tsx",
      dependencies: ["@tanstack/react-table", "@tanstack/react-virtual", "lucide-react"],
      registryDependencies: mergeRegDeps(
        [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
        dataGridAnalysis.siblingSlices
      ),
      atomicRegistryDependencies: dataGridAnalysis.atomicDeps,
      content: dataGridContent,
    },
    blocks: {
      title: "Tone UI Production Business Blocks",
      description:
        "Ten end-to-end data-driven production business templates: Auth Glass, Settings Workspace, AI Workspace, Analytics Dashboard, Editorial Portal, Agent Studio, Issue Workspace, Billing & Team, Onboarding Wizard, and Knowledge Docs.",
      layer: "L4",
      type: "registry:block",
      fileType: "registry:component",
      path: "components/tone/blocks.tsx",
      target: "src/components/tone/blocks.tsx",
      dependencies: ["lucide-react"],
      registryDependencies: [
        `${baseUrl}/base.json`,
        `${baseUrl}/primitives.json`,
        `${baseUrl}/extensions.json`,
        `${baseUrl}/ai-stream.json`,
        `${baseUrl}/data-grid.json`,
      ],
      atomicRegistryDependencies: blocksAnalysis.atomicDeps,
      content: blocksContent,
    },
  };
}

const TONE_UI_COMPONENT_META: Record<string, { title: string; description: string }> = {
  accordion: {
    title: "Tone UI Accordion",
    description:
      "Accessible Base UI accordion primitive (ToneAccordion / Accordion) with spring chevron rotation and smooth panel height animation.",
  },
  alert: {
    title: "Tone UI Alert",
    description:
      "Inline semantic alert banner (ToneAlert / Alert) with restrained neutral, info, success, warning, destructive, and ai tints.",
  },
  "animated-list": {
    title: "Tone UI Animated List",
    description:
      "popLayout spring list container and item primitives (ToneAnimatedList, ToneAnimatedItem) for smooth layout reflow.",
  },
  "aspect-ratio": {
    title: "Tone UI Aspect Ratio",
    description:
      "Responsive fixed-ratio container primitive (ToneAspectRatio / AspectRatio) powered by native CSS aspect-ratio.",
  },
  badge: {
    title: "Tone UI Badge",
    description:
      "Zero-candy status and metadata badge (ToneBadge / Badge) with borderless plain dot mode and calibrated semantic tones.",
  },
  banner: {
    title: "Tone UI Banner",
    description:
      "Full-width page announcement banner (ToneBanner / Banner) with semantic tones, sticky mode, action slot, and dismissible state.",
  },
  breadcrumb: {
    title: "Tone UI Breadcrumb",
    description:
      "Hierarchical path breadcrumb navigation primitive (ToneBreadcrumb / Breadcrumb) with optical 1.5px separators.",
  },
  button: {
    title: "Tone UI Button",
    description:
      "Physical WebGL2 Liquid Glass button (ToneButton / Button): clear 0-blur refractive glass (glass/outline/secondary), glossy tinted WebGL2 pills (primary/destructive), and clean ghost/link actions with cursorLight, press GLOW, and rubber-band PULL.",
  },
  "button-group": {
    title: "Tone UI Button Group",
    description:
      "Unified single-body WebGL2 Liquid Glass button group (ToneButtonGroup / ButtonGroup) with continuous refractive capsule shell, crisp internal hairline dividers, and translucent active selection.",
  },
  calendar: {
    title: "Tone UI Calendar",
    description:
      "Standalone interactive monthly calendar (ToneCalendar / Calendar) with bilingual labels, min/max guards, and keyboard grid navigation.",
  },
  callout: {
    title: "Tone UI Callout",
    description:
      "Semantic knowledge-base callout block (ToneCallout / Callout) supporting note, tip, important, warning, caution, and quote tones with optional collapsible disclosure.",
  },
  card: {
    title: "Tone UI Card",
    description:
      'Razor-clean architectural neutral panel card by default plus real WebGL2 radial frosted Liquid Glass variant="glass" (3px blur, live color edge bend, zero harsh light hairline) with concentric radius host support (ToneCard / Card).',
  },
  carousel: {
    title: "Tone UI Carousel",
    description:
      "Native CSS Scroll Snap carousel (ToneCarousel / Carousel) with floating Liquid Glass navigation arrows, pagination dots, keyboard support, and optional autoplay.",
  },
  checkbox: {
    title: "Tone UI Checkbox",
    description:
      "Accessible Base UI checkbox primitive (ToneCheckbox / Checkbox) topped with a domed 0-frost WebGL2 crystal glass cap and spring-drawn checkmark with controlled/uncontrolled and indeterminate state support.",
  },
  "checkbox-group": {
    title: "Tone UI Checkbox Group",
    description:
      "Accessible Base UI multi-select checkbox group (ToneCheckboxGroup / CheckboxGroup) with list and card layouts.",
  },
  "code-block": {
    title: "Tone UI Code Block",
    description:
      "Tabbed monospace code container (ToneCodeBlock / CodeBlock) with line numbers and animated copy button.",
  },
  collapsible: {
    title: "Tone UI Collapsible",
    description:
      "Accessible Base UI collapsible disclosure panel (ToneCollapsible / Collapsible) with height-morphing transition.",
  },
  "color-picker": {
    title: "Tone UI Color Picker",
    description:
      "Wide-gamut color picker (ToneColorPicker / ColorPicker) with checkered opacity preview, 2D canvas, hue/alpha sliders, HEX/RGB/OKLCH readout, swatches, and EyeDropper support.",
  },
  combobox: {
    title: "Tone UI Combobox",
    description:
      "Searchable single and multi-select combobox (ToneCombobox / Combobox) with Liquid Glass popup, IME safety, and mobile sheet fallback.",
  },
  "command-dialog": {
    title: "Tone UI Command Dialog",
    description:
      "Keyboard-first ⌘K command palette dialog (ToneCommandDialog / CommandDialog) powered by WebGL2 dialog Liquid Glass (30px sculptural radius, data-tone-glass-skip self-snapshot guard) with grouped search.",
  },
  "confirm-dialog": {
    title: "Tone UI Confirm Dialog",
    description:
      "Accessible alertdialog confirmation prompt (ToneConfirmDialog / ConfirmDialog) with destructive variant and loading lockout.",
  },
  "context-menu": {
    title: "Tone UI Context Menu",
    description:
      "Cursor-anchored right-click context menu (ToneContextMenu / ContextMenu) backed by Base UI with nested submenus.",
  },
  "copy-button": {
    title: "Tone UI Copy Button",
    description:
      "Clipboard copy button (ToneCopyButton / CopyButton) with spring-animated copy icon and bilingual status label.",
  },
  "date-picker": {
    title: "Tone UI Date Picker",
    description:
      "Calendar popover date picker (ToneDatePicker / DatePicker) with month slide transitions and mobile sheet fallback.",
  },
  descriptions: {
    title: "Tone UI Descriptions",
    description:
      "Structured key-value metadata grid (ToneDescriptions / Descriptions) with responsive columns and tabular numerals.",
  },
  dialog: {
    title: "Tone UI Dialog",
    description:
      "Sculptural 38px-radius Base UI modal dialog (ToneDialog / Dialog, ToneDialogAction) powered by WebGL2 dialog Liquid Glass (10px blur, frostMix 0.89, 0.3px hairline, data-tone-glass-skip self-snapshot guard, Cmd+. dismissal, linear() spring entrance) with borderless iOS 26 interior spacing and glass-illuminating action pills.",
  },
  drawer: {
    title: "Tone UI Drawer",
    description:
      "Swipe-to-dismiss mobile bottom drawer (ToneDrawer / Drawer) with drag handle and Liquid Glass surface.",
  },
  "dropdown-menu": {
    title: "Tone UI Dropdown Menu",
    description:
      "Accessible Base UI dropdown menu (ToneDropdownMenu / DropdownMenu) with nested submenus, shortcuts, and Liquid Glass surface.",
  },
  field: {
    title: "Tone UI Field",
    description:
      "Accessible form field primitive family (ToneField / Field, ToneFieldLabel, ToneFieldDescription, ToneFieldError) powered by Base UI Field and synced with ToneForm errors.",
  },
  "file-dropzone": {
    title: "Tone UI File Dropzone",
    description:
      "Drag-and-drop file uploader (ToneFileDropzone / FileDropzone) with MIME/size validation and per-file progress bars.",
  },
  form: {
    title: "Tone UI Form & Fieldset",
    description:
      "Accessible form and grouped fieldset primitives (ToneForm / Form, ToneFieldset / Fieldset) powered by Base UI.",
  },
  "hover-card": {
    title: "Tone UI Hover Card",
    description:
      "Rich hover preview card (ToneHoverCard / HoverCard) backed by Base UI PreviewCard with Liquid Glass surface.",
  },
  input: {
    title: "Tone UI Input",
    description:
      'Sculptural pill text input primitive (ToneInput / Input) with crisp neutral default plus opt-in surface="glass" 0-blur WebGL2 refraction over grids, auto-measured trailing adornments, clear button, password toggle, and validation shake.',
  },
  "input-group": {
    title: "Tone UI Input Group",
    description:
      "Composite prefix/suffix input wrapper (ToneInputGroup / InputGroup, ToneInputGroupAddon, ToneInputGroupText).",
  },
  "inline-edit": {
    title: "Tone UI Inline Edit",
    description:
      "Click-to-edit inline text primitive (ToneInlineEdit / InlineEdit) with clean neutral architectural rest state, IME composition safety, Enter/Escape handling, and single/multiline modes.",
  },
  kbd: {
    title: "Tone UI Kbd",
    description: "Monospace keyboard shortcut keycap primitive (ToneKbd / Kbd).",
  },
  "kpi-card": {
    title: "Tone UI KPI Card",
    description:
      "Metric KPI summary card (ToneKpiCard / KpiCard) with rolling tabular numerals, trend delta, and sparkline slot.",
  },
  label: {
    title: "Tone UI Label",
    description:
      "Accessible form label primitive (ToneLabel / Label) with required asterisk, optional hint, and disabled state.",
  },
  lightbox: {
    title: "Tone UI Lightbox & Image Compare",
    description:
      "Portal-isolated full-screen media lightbox (ToneLightbox / Lightbox) with Liquid Glass HUD plus Before/After hairline comparison slider (ToneImageCompare / ImageCompare).",
  },
  "mention-input": {
    title: "Tone UI Mention Input",
    description:
      "Trigger-aware mention and command input (ToneMentionInput / MentionInput) supporting @, #, and / floating Liquid Glass suggestion menus with full IME composition guards.",
  },
  menubar: {
    title: "Tone UI Menubar",
    description:
      "Desktop application menubar (ToneMenubar / Menubar) powered by Base UI with Liquid Glass dropdown menus and shortcuts.",
  },
  meter: {
    title: "Tone UI Meter",
    description:
      "Accessible scalar measurement gauge (ToneMeter / Meter) backed by Base UI with semantic and threshold-aware fills.",
  },
  "navigation-menu": {
    title: "Tone UI Navigation Menu",
    description:
      "Rich desktop navigation menu (ToneNavigationMenu / NavigationMenu) backed by Base UI with Liquid Glass dropdown panels.",
  },
  "number-field": {
    title: "Tone UI Number Field",
    description:
      "Accessible numeric stepper input (ToneNumberField / NumberField) backed by Base UI with tabular numerals and prefix/suffix slots.",
  },
  "otp-input": {
    title: "Tone UI OTP Input",
    description:
      "Segmented verification code input (ToneOtpInput / OtpInput) with paste support, keyboard navigation, and tactile feedback.",
  },
  pagination: {
    title: "Tone UI Pagination",
    description:
      "Ellipsis-aware pagination bar (TonePagination / Pagination) with optional page size selector and bilingual labels.",
  },
  popover: {
    title: "Tone UI Popover",
    description:
      "Accessible Base UI popover (TonePopover / Popover) with Liquid Glass surface and scoped portal dark-mode sync.",
  },
  progress: {
    title: "Tone UI Progress",
    description:
      "Reduced-motion-aware progress bar (ToneProgress / Progress) powered by motion/react with indeterminate mode and semantic tones.",
  },
  "progress-ring": {
    title: "Tone UI Progress Ring",
    description:
      "Calibrated 1.5px optical circular progress ring (ToneProgressRing / ProgressRing) with xs–lg sizes, indeterminate spin, semantic tones, and centered tabular readout.",
  },
  "radio-group": {
    title: "Tone UI Radio Group",
    description:
      "Accessible Base UI radio group (ToneRadioGroup / RadioGroup) with list/cards variants, forwardRef, name, disabled, and error state.",
  },
  rating: {
    title: "Tone UI Rating",
    description:
      "Monochrome 1.5px geometric rating control (ToneRating / Rating) with half-step precision, radiogroup keyboard navigation, and tactile haptic cues.",
  },
  "rolling-number": {
    title: "Tone UI Rolling Number",
    description:
      "Per-digit spring-animated tabular numeral drum (ToneRollingNumber / RollingNumber) with typographic minus sign.",
  },
  "scroll-area": {
    title: "Tone UI Scroll Area",
    description:
      "Cross-platform thin custom scrollbar container (ToneScrollArea / ScrollArea) backed by Base UI.",
  },
  "segmented-control": {
    title: "Tone UI Segmented Control",
    description:
      "Sculptural pill segmented radio control (ToneSegmentedControl / SegmentedControl) with crisp white resting pill melting into a travelling 0-frost magnifying WebGL2 glass lens while switching tabs.",
  },
  select: {
    title: "Tone UI Select",
    description:
      "Accessible Base UI select control (ToneSelect / Select) with clear 0-blur WebGL2 glass trigger, spring-morphed ToneLiquidPopup menu with data-tone-glass-skip/item illumination, and mobile sheet fallback.",
  },
  separator: {
    title: "Tone UI Separator",
    description: "Hairline horizontal and vertical divider primitive (ToneSeparator / Separator).",
  },
  sheet: {
    title: "Tone UI Sheet",
    description:
      "Multi-side drawer and multi-snap mobile bottom sheet (ToneSheet / Sheet) with background scaling and Liquid Glass chrome.",
  },
  skeleton: {
    title: "Tone UI Skeleton",
    description: "Shimmer placeholder primitive (ToneSkeleton / Skeleton).",
  },
  slider: {
    title: "Tone UI Slider",
    description:
      "Accessible Base UI range slider (ToneSlider / Slider) on a 12px Apple-calibrated soft neutral & sky-blue track with pure luminous white rest pill that swells 1.86x into a 0-frost magnifying WebGL2 water-droplet lens (PRESS_LEAD bevel refraction, zero pointer focus ring) while held.",
  },
  "arc-slider": {
    title: "Tone UI Arc Slider",
    description:
      "Tactile curved arc slider (ToneArcSlider / ArcSlider) with radial precision ticks, pointer drag, full WAI-ARIA keyboard control, and monochrome/accent/warm tones.",
  },
  "preset-tile": {
    title: "Tone UI Preset Tile",
    description:
      "Tactile squircle preset tile and keyboard-roving tile grid (TonePresetTile / TonePresetTileGroup) for scenes, modes, and hardware quick controls.",
  },
  spinner: {
    title: "Tone UI Spinner",
    description:
      "Precision SVG loading indicator (ToneSpinner / Spinner) with optical stroke calibration and bilingual status semantics.",
  },
  "split-button": {
    title: "Tone UI Split Button",
    description:
      "Primary action button paired with a hairline-divided Liquid Glass dropdown menu (ToneSplitButton / SplitButton) and mobile bottom-sheet fallback.",
  },
  "status-view": {
    title: "Tone UI Status View",
    description:
      "Full-panel state view (ToneStatusView / StatusView) for empty, 404, 403, 500, offline, and rate-limited states with Trace ID copy.",
  },
  stepper: {
    title: "Tone UI Stepper",
    description:
      "Multi-step workflow progress indicator (ToneStepper / Stepper) supporting horizontal and vertical layouts.",
  },
  switch: {
    title: "Tone UI Switch",
    description:
      "Accessible Base UI toggle switch (ToneSwitch / Switch) on a 64x28px soft neutral & sky-blue track with drag + flick velocity switching and pure white resting pill that melts into a 1.55x 0-frost magnifying WebGL2 crystal droplet.",
  },
  table: {
    title: "Tone UI Table",
    description:
      "Lightweight semantic HTML table family (ToneTable / Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption).",
  },
  tabs: {
    title: "Tone UI Tabs",
    description:
      "Accessible Base UI tabs (ToneTabs / Tabs) with zero-jitter underline layout and spring-driven sliding active indicator.",
  },
  "tag-input": {
    title: "Tone UI Tag Input",
    description:
      "Tokenized multi-tag input (ToneTagInput / TagInput) with IME composition safety, max tag guard, and keyboard removal.",
  },
  textarea: {
    title: "Tone UI Textarea",
    description:
      "Multi-line textarea primitive (ToneTextarea / Textarea) with optional character counter and validation state.",
  },
  timeline: {
    title: "Tone UI Timeline",
    description:
      "Vertical chronological activity timeline (ToneTimeline / Timeline) with semantic status dots and timestamps.",
  },
  "time-picker": {
    title: "Tone UI Time & Date-Time Picker",
    description:
      "Tabular time selector and combined calendar date-time picker (ToneTimePicker / TimePicker, ToneDateTimePicker / DateTimePicker) with Liquid Glass popover and mobile sheet fallback.",
  },
  toc: {
    title: "Tone UI Table of Contents",
    description:
      "ScrollSpy in-page table of contents (ToneToc / Toc) with rail and floating variants, active spring indicator, auto heading scan, and sticky mobile glass drawer trigger.",
  },
  toaster: {
    title: "Tone UI Toaster",
    description:
      "Promise-aware toast notification engine (ToneToaster / Toaster, toneToast, useToneToast) with WebGL2 dialog Liquid Glass, subtle page arrival ripple (toneGatherPage), progressive edge blur expansion, and blur-dissolve dismiss.",
  },
  toggle: {
    title: "Tone UI Toggle",
    description:
      "Two-state pressable toggle button (ToneToggle / Toggle) backed by Base UI with monochrome active styling.",
  },
  "toggle-group": {
    title: "Tone UI Toggle Group",
    description:
      "Single or multi-selection toggle group (ToneToggleGroup / ToggleGroup) backed by Base UI.",
  },
  toolbar: {
    title: "Tone UI Toolbar",
    description:
      "Keyboard-roving action toolbar (ToneToolbar / Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator, ToolbarLink) backed by Base UI.",
  },
  tooltip: {
    title: "Tone UI Tooltip",
    description:
      "Accessible Base UI tooltip and provider (ToneTooltip / Tooltip, ToneTooltipProvider / TooltipProvider) respecting provider delay.",
  },
  "transition-panel": {
    title: "Tone UI Transition Panel",
    description:
      "Height-morphing view transition panel (ToneTransitionPanel / TransitionPanel) with directional slide motion.",
  },
  "tree-select": {
    title: "Tone UI Tree Select & Cascader",
    description:
      "Hierarchical tree selector and Finder-style multi-column cascader (ToneTreeSelect / TreeSelect, ToneCascader / Cascader) with Liquid Glass popup and mobile sheet drilldown.",
  },
  "tree-view": {
    title: "Tone UI Tree View",
    description:
      "Hierarchical expandable file/folder tree (ToneTreeView / TreeView) with keyboard navigation and animated disclosure.",
  },
};

function normalizeExternalPackageName(specifier: string): string | null {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("node:") ||
    specifier === "react" ||
    specifier.startsWith("react/") ||
    specifier === "react-dom" ||
    specifier.startsWith("react-dom/")
  ) {
    return null;
  }
  if (specifier.startsWith("@")) {
    const parts = specifier.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : specifier;
  }
  return specifier.split("/")[0] ?? specifier;
}

function collectExternalPackageDeps(source: string, fileName = "slice.tsx"): string[] {
  const sf = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const deps = new Set<string>();
  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    const pkg = normalizeExternalPackageName(stmt.moduleSpecifier.text);
    if (pkg) deps.add(pkg);
  }
  return [...deps].sort((a, b) => a.localeCompare(b));
}

function formatComponentTitle(name: string): string {
  const words = name
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
  return `Tone UI ${words}`;
}

export function buildToneUiComponentItems(
  modulesDir: string,
  canonicalOrigin: string
): Record<string, ToneModularSliceArtifact> {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const items: Record<string, ToneModularSliceArtifact> = {};

  const cnPath = join(modulesDir, "cn.ts");
  if (existsSync(cnPath)) {
    items.utils = {
      title: "Tone UI Class Merge Utilities (cn / toneCn)",
      description:
        "Zero-dependency conflict-aware Tailwind class merger exporting both shadcn `cn` and `toneCn`.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/utils.ts",
      target: "src/lib/utils.ts",
      dependencies: [],
      registryDependencies: [],
      content: readFileSync(cnPath, "utf-8"),
    };
  }

  const portalPath = join(modulesDir, "portal.tsx");
  if (existsSync(portalPath)) {
    items.portal = {
      title: "Tone UI Scoped Portal, Locale & A11y Helpers",
      description:
        "Shared scope-aware portal, locale provider, reduced-motion, haptic, and dialog accessibility hooks for Tone UI components.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-portal.tsx",
      target: "src/lib/tone-portal.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      content: readFileSync(portalPath, "utf-8"),
    };
  }

  const formatPath = join(modulesDir, "format.ts");
  if (existsSync(formatPath)) {
    items.format = {
      title: "Tone UI Number Formatter & Micro-Acoustics",
      description:
        "Zero-dependency typographic number formatter (`formatToneNumber`) and opt-in Web Audio cues (`triggerToneSound`).",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-format.ts",
      target: "src/lib/tone-format.ts",
      dependencies: [],
      registryDependencies: [],
      content: readFileSync(formatPath, "utf-8"),
    };
  }

  const motionPath = join(modulesDir, "motion-tokens.ts");
  if (existsSync(motionPath)) {
    items.motion = {
      title: "Tone UI Spring & Easing Motion Tokens",
      description:
        "Calibrated physics spring constants (`TONE_SPRING_SNAPPY`, `TONE_SPRING_GENTLE`, `TONE_SPRING_TACTILE`, `TONE_SPRING_FLUID`) and cubic-bezier curves.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-motion.ts",
      target: "src/lib/tone-motion.ts",
      dependencies: ["motion"],
      registryDependencies: [],
      content: readFileSync(motionPath, "utf-8"),
    };
  }

  for (const name of listToneUiComponentNames(modulesDir)) {
    const filePath = join(modulesDir, "ui", `${name}.tsx`);
    const rawSource = readFileSync(filePath, "utf-8");
    const sf = ts.createSourceFile(
      `${name}.tsx`,
      rawSource,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );

    const deps = new Set<string>();
    const regDeps = new Set<string>([`${baseUrl}/base.json`]);
    const replacements: Array<{ start: number; end: number; text: string }> = [];

    for (const stmt of sf.statements) {
      if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
      const spec = stmt.moduleSpecifier.text;
      let rewritten: string | null = null;

      if (spec === "../cn") {
        rewritten = "@/lib/utils";
        regDeps.add(`${baseUrl}/utils.json`);
      } else if (spec === "../portal") {
        rewritten = "@/lib/tone-portal";
        regDeps.add(`${baseUrl}/portal.json`);
      } else if (spec === "../format") {
        rewritten = "@/lib/tone-format";
        regDeps.add(`${baseUrl}/format.json`);
      } else if (spec === "../motion-tokens") {
        rewritten = "@/lib/tone-motion";
        regDeps.add(`${baseUrl}/motion.json`);
      } else if (
        spec === "../glass" ||
        spec === "../glass-liquid" ||
        spec === "../liquid-engine" ||
        spec === "../liquid-snapshot" ||
        spec === "../liquid-sweep" ||
        spec === "../glass-controls"
      ) {
        rewritten = "@/components/tone/glass";
        regDeps.add(`${baseUrl}/glass.json`);
      } else if (spec.startsWith("../liquid-glass/")) {
        throw new Error(
          `[tone-bundler] modules/ui/${name}.tsx must not import "${spec}": a ui/* registry item may only reach the vendored kit through ../glass-controls, which is bundled into glass.json.`
        );
      } else if (spec === "../icons") {
        rewritten = "@/components/tone/icons";
        regDeps.add(`${baseUrl}/icons.json`);
      } else if (spec === "../empty-state") {
        rewritten = "@/components/tone/empty-state";
        regDeps.add(`${baseUrl}/empty-state.json`);
      } else if (spec === "../avatar") {
        rewritten = "@/components/tone/avatar";
        regDeps.add(`${baseUrl}/avatar.json`);
      } else if (spec.startsWith("./")) {
        const sibling = spec.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "");
        rewritten = `@/components/ui/${sibling}`;
        regDeps.add(`${baseUrl}/${sibling}.json`);
      } else {
        const pkg = normalizeExternalPackageName(spec);
        if (pkg) deps.add(pkg);
      }

      if (rewritten) {
        replacements.push({
          start: stmt.moduleSpecifier.getStart(sf),
          end: stmt.moduleSpecifier.getEnd(),
          text: JSON.stringify(rewritten),
        });
      }
    }

    let content = rawSource;
    replacements.sort((a, b) => b.start - a.start);
    for (const rep of replacements) {
      content = content.slice(0, rep.start) + rep.text + content.slice(rep.end);
    }

    const meta = TONE_UI_COMPONENT_META[name] ?? {
      title: formatComponentTitle(name),
      description: `Standalone Tone UI ${name} component.`,
    };

    items[name] = {
      title: meta.title,
      description: meta.description,
      layer: "L1",
      type: "registry:ui",
      fileType: "registry:ui",
      path: `components/ui/${name}.tsx`,
      target: `src/components/ui/${name}.tsx`,
      dependencies: [...deps].sort((a, b) => a.localeCompare(b)),
      registryDependencies: [...regDeps].sort((a, b) => a.localeCompare(b)),
      content,
    };
  }

  return items;
}
