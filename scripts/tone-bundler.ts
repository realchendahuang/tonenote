import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import ts from "typescript";

export type ToneModularSliceName =
  | "glass"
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
  target?: string;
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

const TONE_PRIMITIVE_HEADER = "/* @tone-ui-primitive */";

function injectTonePrimitiveMarker(source: string): string {
  if (/\/\*\s*@tone-ui-primitive\s*\*\//.test(source)) return source;
  if (source.startsWith('"use client";\r\n')) {
    return `"use client";\r\n${TONE_PRIMITIVE_HEADER}\r\n${source.slice('"use client";\r\n'.length)}`;
  }
  if (source.startsWith('"use client";\n')) {
    return `"use client";\n${TONE_PRIMITIVE_HEADER}\n${source.slice('"use client";\n'.length)}`;
  }
  if (source.startsWith("'use client';\n")) {
    return `'use client';\n${TONE_PRIMITIVE_HEADER}\n${source.slice("'use client';\n".length)}`;
  }
  return `${TONE_PRIMITIVE_HEADER}\n${source}`;
}

const LIQUID_GLASS_VENDOR_DIR = "__removed_liquid_glass__";

const PRIMITIVES_CORE_PREFIX: ReadonlyArray<BundleModuleEntry> = [
  { file: "cn.ts" },
  { file: "format.ts" },
  { file: "motion-tokens.ts" },
  { file: "visual-viewport.ts" },
  { file: "runtime.tsx" },
  { file: "glass.tsx" },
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
  "page-transition",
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
  "rich-text-editor",
  "color-picker",
  "toc",
  "carousel",
  "wheel-picker",
  "mobile-nav-stack",
  "mobile-search-bar",
  "index-bar",
  "infinite-scroll",
  "number-keyboard",
  "list-cell",
  "sticky-action-bar",
];

const PRIMITIVES_CORE_SUFFIX: ReadonlyArray<BundleModuleEntry> = [];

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
    specifier === "./visual-viewport" ||
    specifier === "./runtime" ||
    specifier === "./glass" ||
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

  return [
    ...PRIMITIVES_CORE_PREFIX,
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
    headerComment: options.includeShowcaseDefault ? ASSEMBLED_FILE_BANNER : undefined,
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

interface AtomicSymbolTarget {
  item: string;
  importPath: string;
}

const KNOWN_MODULAR_SLICES = new Set<ToneModularSliceName>([
  "glass",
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

function buildAtomicSymbolMap(modulesDir: string): Map<string, AtomicSymbolTarget> {
  const symbolMap = new Map<string, AtomicSymbolTarget>();
  const registerFile = (relPath: string, item: string, importPath: string) => {
    const fullPath = join(modulesDir, relPath);
    if (!existsSync(fullPath)) return;
    const src = readFileSync(fullPath, "utf-8");
    const kind = relPath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(relPath, src, ts.ScriptTarget.Latest, true, kind);
    for (const stmt of sf.statements) {
      if (
        ts.isExportDeclaration(stmt) &&
        stmt.exportClause &&
        ts.isNamedExports(stmt.exportClause)
      ) {
        for (const el of stmt.exportClause.elements) {
          symbolMap.set(el.name.text, { item, importPath });
        }
        continue;
      }
      const hasExport =
        ts.canHaveModifiers(stmt) &&
        Boolean(ts.getModifiers(stmt)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
      if (!hasExport) continue;
      for (const name of getStatementDeclaredNames(stmt)) {
        symbolMap.set(name, { item, importPath });
      }
    }
  };

  registerFile("cn.ts", "utils", "@/lib/tone-cn");
  registerFile("runtime.tsx", "runtime", "@/lib/tone-runtime");
  registerFile("portal.tsx", "portal", "@/lib/tone-portal");
  registerFile("format.ts", "format", "@/lib/tone-format");
  registerFile("motion-tokens.ts", "motion", "@/lib/tone-motion");
  registerFile("visual-viewport.ts", "visual-viewport", "@/lib/tone-visual-viewport");
  registerFile("glass.tsx", "glass", "@/components/tone/glass");
  registerFile("icons.tsx", "icons", "@/components/tone/icons");
  registerFile("avatar.tsx", "avatar", "@/components/tone/avatar");
  registerFile("empty-state.tsx", "empty-state", "@/components/tone/empty-state");
  for (const uiName of listToneUiComponentNames(modulesDir)) {
    registerFile(`ui/${uiName}.tsx`, uiName, `@/components/ui/${uiName}`);
  }
  return symbolMap;
}

function resolveDirectLocalImportTarget(specifier: string): AtomicSymbolTarget | null {
  if (specifier === "./cn" || specifier === "../cn") {
    return { item: "utils", importPath: "@/lib/tone-cn" };
  }
  if (specifier === "./runtime" || specifier === "../runtime") {
    return { item: "runtime", importPath: "@/lib/tone-runtime" };
  }
  if (specifier === "./portal" || specifier === "../portal") {
    return { item: "portal", importPath: "@/lib/tone-portal" };
  }
  if (specifier === "./format" || specifier === "../format") {
    return { item: "format", importPath: "@/lib/tone-format" };
  }
  if (specifier === "./motion-tokens" || specifier === "../motion-tokens") {
    return { item: "motion", importPath: "@/lib/tone-motion" };
  }
  if (specifier === "./visual-viewport" || specifier === "../visual-viewport") {
    return { item: "visual-viewport", importPath: "@/lib/tone-visual-viewport" };
  }
  if (specifier.startsWith("./ui/")) {
    const uiName = specifier.slice(5).replace(/\.(?:tsx?|mts|cts)$/, "");
    return { item: uiName, importPath: `@/components/ui/${uiName}` };
  }
  if (specifier.startsWith("./")) {
    const sibling = specifier.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "") as ToneModularSliceName;
    if (KNOWN_MODULAR_SLICES.has(sibling)) {
      return { item: sibling, importPath: `@/components/tone/${sibling}` };
    }
  }
  return null;
}

function formatNamedExportGroup(
  importPath: string,
  specs: ReadonlyArray<{ imported: string; exported: string; isTypeOnly: boolean }>
): string {
  const sorted = [...specs].sort((a, b) => a.imported.localeCompare(b.imported, "en"));
  const allType = sorted.every((s) => s.isTypeOnly);
  const formatted = sorted.map((s) => {
    const prefix = !allType && s.isTypeOnly ? "type " : "";
    return s.imported === s.exported
      ? `${prefix}${s.exported}`
      : `${prefix}${s.imported} as ${s.exported}`;
  });
  const lead = allType ? "export type " : "export ";
  const singleLine = `${lead}{ ${formatted.join(", ")} } from "${importPath}";`;
  if (formatted.length <= 3 && singleLine.length <= 100) {
    return singleLine;
  }
  return `${lead}{\n${formatted.map((s) => `  ${s},`).join("\n")}\n} from "${importPath}";`;
}

function transformSliceToAtomic(
  modulesDir: string,
  entryFile: string,
  baseUrl: string,
  symbolMap: ReadonlyMap<string, AtomicSymbolTarget>
): { content: string; dependencies: string[]; registryDependencies: string[] } {
  const fullPath = join(modulesDir, entryFile);
  if (!existsSync(fullPath)) {
    throw new Error(`[tone-bundler] Missing Tone UI slice source module: ${fullPath}`);
  }
  const source = readFileSync(fullPath, "utf-8");
  const sf = ts.createSourceFile(
    entryFile,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const importBuckets = new Map<string, ModuleImportBucket>();
  const regItems = new Set<string>(["base"]);
  const selfItem = entryFile.replace(/\.(?:tsx?|mts|cts)$/, "");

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
      if (rawSpec === "../primitives") {
        const bindings = stmt.importClause?.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings)) {
          throw new Error(
            `[tone-bundler] ${entryFile}: unsupported non-named import from "../primitives"`
          );
        }
        for (const el of bindings.elements) {
          const imported = (el.propertyName ?? el.name).text;
          const local = el.name.text;
          const target = symbolMap.get(imported);
          if (!target) {
            throw new Error(
              `[tone-bundler] ${entryFile}: symbol "${imported}" imported from "../primitives" has no atomic registry owner`
            );
          }
          if (target.item !== selfItem) {
            regItems.add(target.item);
          }
          const bucket = getOrCreateBucket(importBuckets, target.importPath);
          addNamedSpec(bucket, {
            imported,
            local,
            isTypeOnly: stmt.importClause?.isTypeOnly || el.isTypeOnly,
          });
        }
        continue;
      }

      const directTarget = resolveDirectLocalImportTarget(rawSpec);
      const targetSpec = directTarget ? directTarget.importPath : rawSpec;
      if (directTarget && directTarget.item !== selfItem) {
        regItems.add(directTarget.item);
      }

      if (stmt.importClause) {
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

  let body = source.slice(lastHeaderEnd);
  const bodyEdits: Array<{ start: number; end: number; text: string }> = [];

  for (const stmt of bodyStatements) {
    if (
      ts.isExportDeclaration(stmt) &&
      stmt.moduleSpecifier &&
      ts.isStringLiteral(stmt.moduleSpecifier)
    ) {
      const rawSpec = stmt.moduleSpecifier.text;
      if (rawSpec === "../primitives") {
        if (!stmt.exportClause || !ts.isNamedExports(stmt.exportClause)) {
          throw new Error(
            `[tone-bundler] ${entryFile}: unsupported non-named re-export from "../primitives"`
          );
        }
        const grouped = new Map<
          string,
          Array<{ imported: string; exported: string; isTypeOnly: boolean }>
        >();
        for (const el of stmt.exportClause.elements) {
          const imported = (el.propertyName ?? el.name).text;
          const exported = el.name.text;
          const target = symbolMap.get(imported);
          if (!target) {
            throw new Error(
              `[tone-bundler] ${entryFile}: re-exported symbol "${imported}" from "../primitives" has no atomic registry owner`
            );
          }
          if (target.item !== selfItem) {
            regItems.add(target.item);
          }
          const list = grouped.get(target.importPath) ?? [];
          list.push({
            imported,
            exported,
            isTypeOnly: stmt.isTypeOnly || el.isTypeOnly,
          });
          grouped.set(target.importPath, list);
        }
        const replacement = [...grouped.entries()]
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([importPath, specs]) => formatNamedExportGroup(importPath, specs))
          .join("\n\n");
        bodyEdits.push({
          start: stmt.getStart(sf) - lastHeaderEnd,
          end: stmt.getEnd() - lastHeaderEnd,
          text: replacement,
        });
      } else {
        const directTarget = resolveDirectLocalImportTarget(rawSpec);
        if (directTarget) {
          if (directTarget.item !== selfItem) {
            regItems.add(directTarget.item);
          }
          bodyEdits.push({
            start: stmt.moduleSpecifier.getStart(sf) - lastHeaderEnd,
            end: stmt.moduleSpecifier.getEnd() - lastHeaderEnd,
            text: JSON.stringify(directTarget.importPath),
          });
        }
      }
    }
  }

  bodyEdits.sort((a, b) => b.start - a.start);
  for (const edit of bodyEdits) {
    if (edit.start >= 0 && edit.end <= body.length) {
      body = body.slice(0, edit.start) + edit.text + body.slice(edit.end);
    }
  }

  const parts: string[] = ['"use client";', TONE_PRIMITIVE_HEADER];
  const importBlock = formatMergedImports(importBuckets);
  if (importBlock) {
    parts.push(importBlock);
  }
  const trimmedBody = body.trim();
  if (trimmedBody) {
    parts.push(trimmedBody);
  }

  const content = `${parts.join("\n\n")}\n`;
  const dependencies = collectExternalPackageDeps(content, entryFile);
  const registryDependencies = [...regItems]
    .sort((a, b) => (a === "base" ? -1 : b === "base" ? 1 : a.localeCompare(b)))
    .map((item) => `${baseUrl}/${item}.json`);

  return { content, dependencies, registryDependencies };
}

export function buildTonePrimitivesCompatBarrel(
  modulesDir: string,
  canonicalOrigin: string
): { content: string; registryDependencies: string[] } {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const uiNames = listToneUiComponentNames(modulesDir);
  const libExports: ReadonlyArray<{ item: string; importPath: string }> = [
    { item: "utils", importPath: "@/lib/tone-cn" },
    { item: "format", importPath: "@/lib/tone-format" },
    { item: "motion", importPath: "@/lib/tone-motion" },
    { item: "runtime", importPath: "@/lib/tone-runtime" },
    { item: "portal", importPath: "@/lib/tone-portal" },
    { item: "visual-viewport", importPath: "@/lib/tone-visual-viewport" },
    { item: "avatar", importPath: "@/components/tone/avatar" },
    { item: "empty-state", importPath: "@/components/tone/empty-state" },
    { item: "glass", importPath: "@/components/tone/glass" },
    { item: "icons", importPath: "@/components/tone/icons" },
  ];

  const allEntries = [
    ...libExports,
    ...uiNames.map((name) => ({ item: name, importPath: `@/components/ui/${name}` })),
  ];

  const lines = [
    '"use client";',
    TONE_PRIMITIVE_HEADER,
    "",
    "// Tone UI compatibility barrel — re-exports canonical atomic modules (zero Context duplication).",
    ...allEntries.map((entry) => `export * from "${entry.importPath}";`),
    "",
  ];

  const regItems = new Set<string>(["base", ...allEntries.map((entry) => entry.item)]);
  const registryDependencies = [...regItems]
    .sort((a, b) => (a === "base" ? -1 : b === "base" ? 1 : a.localeCompare(b)))
    .map((item) => `${baseUrl}/${item}.json`);

  return {
    content: lines.join("\n"),
    registryDependencies,
  };
}

export function buildToneExtensionsCompatBarrel(canonicalOrigin: string): {
  content: string;
  registryDependencies: string[];
} {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const slices = ["patterns", "charts", "ai", "mobile", "shells", "fluid", "editorial"] as const;
  const lines = [
    '"use client";',
    TONE_PRIMITIVE_HEADER,
    "",
    "// Tone UI extensions compatibility barrel — re-exports canonical atomic slices (zero Context duplication).",
    ...slices.map((slice) => `export * from "@/components/tone/${slice}";`),
    "",
  ];
  const registryDependencies = [
    `${baseUrl}/base.json`,
    ...[...slices].sort((a, b) => a.localeCompare(b)).map((slice) => `${baseUrl}/${slice}.json`),
  ];
  return {
    content: lines.join("\n"),
    registryDependencies,
  };
}

export function buildToneModularSlicesFromModules(
  modulesDir: string,
  canonicalOrigin: string
): Record<ToneModularSliceName, ToneModularSliceArtifact> {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const symbolMap = buildAtomicSymbolMap(modulesDir);

  const glass = transformSliceToAtomic(modulesDir, "glass.tsx", baseUrl, symbolMap);
  const avatar = transformSliceToAtomic(modulesDir, "avatar.tsx", baseUrl, symbolMap);
  const emptyState = transformSliceToAtomic(modulesDir, "empty-state.tsx", baseUrl, symbolMap);
  const icons = transformSliceToAtomic(modulesDir, "icons.tsx", baseUrl, symbolMap);
  const charts = transformSliceToAtomic(modulesDir, "charts.tsx", baseUrl, symbolMap);
  const mobile = transformSliceToAtomic(modulesDir, "mobile.tsx", baseUrl, symbolMap);
  const shells = transformSliceToAtomic(modulesDir, "shells.tsx", baseUrl, symbolMap);
  const patterns = transformSliceToAtomic(modulesDir, "patterns.tsx", baseUrl, symbolMap);
  const ai = transformSliceToAtomic(modulesDir, "ai.tsx", baseUrl, symbolMap);
  const fluid = transformSliceToAtomic(modulesDir, "fluid.tsx", baseUrl, symbolMap);
  const editorial = transformSliceToAtomic(modulesDir, "editorial.tsx", baseUrl, symbolMap);
  const aiStream = transformSliceToAtomic(modulesDir, "ai-stream.tsx", baseUrl, symbolMap);
  const dataGrid = transformSliceToAtomic(modulesDir, "data-grid.tsx", baseUrl, symbolMap);
  const blocks = transformSliceToAtomic(modulesDir, "blocks.tsx", baseUrl, symbolMap);

  return {
    glass: {
      title: "Tone UI Pure CSS Overlay-Only Glass & Tactile Surfaces",
      description:
        "Strict overlay-only pure CSS glass primitives (ToneGlass, ToneGlassPill, ToneProgressiveBlur, ToneScrollHeader, ToneGlassSwap, ToneGlassReveal, ToneSpatialStage, ToneSpatialPin, ToneSlideToConfirm) using .tone-glass-bar and .tone-glass-floating tiers, calibrated 1px specular rims, and global data-tone-surface='solid' fallback.",
      layer: "L2",
      type: "registry:ui",
      path: "components/tone/glass.tsx",
      dependencies: glass.dependencies,
      registryDependencies: glass.registryDependencies,
      atomicRegistryDependencies: glass.registryDependencies,
      content: glass.content,
    },
    avatar: {
      title: "Tone UI Architectural SVG Avatar",
      description:
        "Zero-dependency deterministic soft-tint architectural SVG avatars and ambient discs (ToneAvatar, ToneAvatarGroup) with CJK last-2-char initials and squircle/circle shapes.",
      layer: "L1",
      type: "registry:ui",
      path: "components/tone/avatar.tsx",
      dependencies: avatar.dependencies,
      registryDependencies: avatar.registryDependencies,
      atomicRegistryDependencies: avatar.registryDependencies,
      content: avatar.content,
    },
    "empty-state": {
      title: "Tone UI Empty State Illustrations",
      description:
        "Minimalist pure-SVG empty, search, inbox, error, offline, forbidden, and not-found state illustrations (ToneEmptyIllustration, ToneEmptyState).",
      layer: "L1",
      type: "registry:ui",
      path: "components/tone/empty-state.tsx",
      dependencies: emptyState.dependencies,
      registryDependencies: emptyState.registryDependencies,
      atomicRegistryDependencies: emptyState.registryDependencies,
      content: emptyState.content,
    },
    icons: {
      title: "Tone UI Unified 1.5px Icons & 24 Animated SVG Icons",
      description:
        "Optical 1.5px icon primitives (ToneIcon, ToneStatusIcon, TONE_ICON_STROKE, TONE_ICON_SIZES, TONE_NATIVE_ICON_MAP, TONE_STATUS_ICON_MAP) plus 24 reduced-motion-aware spring SVG icons (ToneAnimatedIcon, TONE_ANIMATED_ICONS, ToneIcon*).",
      layer: "L0",
      type: "registry:ui",
      path: "components/tone/icons.tsx",
      dependencies: icons.dependencies,
      registryDependencies: icons.registryDependencies,
      atomicRegistryDependencies: icons.registryDependencies,
      content: icons.content,
    },
    charts: {
      title: "Tone UI 8-Step Neutral & Colorblind-Safe SVG Charts",
      description:
        "Zero-chart-library SVG data visualizations (ToneLineAreaChart, ToneBarChart, ToneComboChart, ToneSparkline, ToneDonutChart, ToneHeatmapGrid, ToneMatrixHeatmap, ToneFunnelChart, ToneRadialGauge, ToneBreakdownBar, ToneChartSyncProvider, ToneChartCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/charts.tsx",
      dependencies: charts.dependencies,
      registryDependencies: charts.registryDependencies,
      atomicRegistryDependencies: charts.registryDependencies,
      content: charts.content,
    },
    mobile: {
      title: "Tone UI Mobile & Desktop Glass Shells",
      description:
        "Cross-platform navigation and gesture shells (ToneMobileHeader, ToneBottomTabBar, ToneFloatingDock, ToneActionSheet, ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/mobile.tsx",
      dependencies: mobile.dependencies,
      registryDependencies: mobile.registryDependencies,
      atomicRegistryDependencies: mobile.registryDependencies,
      content: mobile.content,
    },
    shells: {
      title: "Tone UI Page Layout Shells",
      description:
        "Responsive desktop/mobile application shells (ToneAppShell with inspector slot and mobile sheet drawer, TonePageHeader, ToneSettingsSection).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/shells.tsx",
      dependencies: shells.dependencies,
      registryDependencies: shells.registryDependencies,
      atomicRegistryDependencies: shells.registryDependencies,
      content: shells.content,
    },
    patterns: {
      title: "Tone UI SaaS Operations & Workspace Patterns",
      description:
        "High-density SaaS workflow patterns (ToneSplitPane, ToneDateRangePicker, ToneFilterBar, ToneShortcutProvider, ToneShortcutSheet, ToneShortcutRecorder, TonePropertyInspector, ToneMasterDetail, ToneNotificationCenter, ToneActivityFeed, ToneKanbanBoard, TonePermissionMatrix, ToneApiKeyList, TonePricingTable).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/patterns.tsx",
      dependencies: patterns.dependencies,
      registryDependencies: patterns.registryDependencies,
      atomicRegistryDependencies: patterns.registryDependencies,
      content: patterns.content,
    },
    ai: {
      title: "Tone UI AI Agent Workbench Suite",
      description:
        "Production AI Agent studio components (ToneReasoningPanel, ToneCitationChip, ToneSourcesBar, ToneDiffViewer, ToneAgentTree, ToneAgentGraph, ToneTokenMeter, ToneContextTray, ToneAgentPlanCard, ToneArtifactCanvas, ToneChatThread, ToneToolCallCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/ai.tsx",
      dependencies: ai.dependencies,
      registryDependencies: ai.registryDependencies,
      atomicRegistryDependencies: ai.registryDependencies,
      content: ai.content,
    },
    fluid: {
      title: "Tone UI Fluid Single-Surface Interactions",
      description:
        "Portal-isolated Family-style single-surface height-morphing tray, Dynamic Island state pill with queue/progress, and floating text selection toolbar (ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar).",
      layer: "L2",
      type: "registry:component",
      path: "components/tone/fluid.tsx",
      dependencies: fluid.dependencies,
      registryDependencies: fluid.registryDependencies,
      atomicRegistryDependencies: fluid.registryDependencies,
      content: fluid.content,
    },
    editorial: {
      title: "Tone UI Brand Portal, Editorial & Knowledge Suite",
      description:
        "Architectural brand portal and knowledge editing primitives (ToneEditorialHero, ToneEditorialSection, ToneIndexedList, ToneFeatureStage, ToneDirectoryHeader, ToneDirectoryBar, ToneShowcaseCard, ToneActionTile, ToneMarquee, ToneSlashMenu, ToneAnnotationThread, ToneDocumentHeader, ToneBookmarkCard).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/editorial.tsx",
      dependencies: editorial.dependencies,
      registryDependencies: editorial.registryDependencies,
      atomicRegistryDependencies: editorial.registryDependencies,
      content: editorial.content,
    },
    "ai-stream": {
      title: "Tone UI AI Streaming Markdown & Inline Review",
      description:
        "Zero-flicker streaming Markdown renderer powered by Streamdown with citation hooks plus inline AI diff review banner (ToneStreamMarkdown, ToneInlineReview).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/ai-stream.tsx",
      dependencies: aiStream.dependencies,
      registryDependencies: aiStream.registryDependencies,
      atomicRegistryDependencies: aiStream.registryDependencies,
      content: aiStream.content,
    },
    "data-grid": {
      title: "Tone UI Virtualized Data Grid",
      description:
        "2,000+ row virtualized data grid powered by @tanstack/react-table v9 and @tanstack/react-virtual with row selection, floating batch actions, column visibility, column filters, expandable rows, sticky pinning, and mobile cards (ToneVirtualDataGrid).",
      layer: "L3",
      type: "registry:component",
      path: "components/tone/data-grid.tsx",
      dependencies: dataGrid.dependencies,
      registryDependencies: dataGrid.registryDependencies,
      atomicRegistryDependencies: dataGrid.registryDependencies,
      content: dataGrid.content,
    },
    blocks: {
      title: "Tone UI Production Business Blocks",
      description:
        "Ten end-to-end data-driven production business templates: Auth Card, Settings Workspace, AI Workspace, Analytics Dashboard, Editorial Portal, Agent Studio, Issue Workspace, Billing & Team, Onboarding Wizard, and Knowledge Docs.",
      layer: "L4",
      type: "registry:block",
      fileType: "registry:component",
      path: "components/tone/blocks.tsx",
      dependencies: blocks.dependencies,
      registryDependencies: blocks.registryDependencies,
      atomicRegistryDependencies: blocks.registryDependencies,
      content: blocks.content,
    },
  };
}

const TONE_UI_COMPONENT_META: Record<string, { title: string; description: string }> = {
  accordion: {
    title: "Tone UI Accordion",
    description:
      "Accessible Base UI accordion primitive (ToneAccordion / Accordion) locked to a single quiet hairline flush layout with spring chevron rotation and zero-reflow collapse.",
  },
  alert: {
    title: "Tone UI Alert",
    description:
      "Inline semantic alert (ToneAlert / Alert) on calm warm-sand neutral paper (.tone-alert-surface: --tone-bg-subtle + 1px --tone-border, zero pastel washes, zero left stripe) with 15px 1.5px optical linear icons across neutral, info, success, warning, destructive, and ai tones.",
  },
  "animated-list": {
    title: "Tone UI Animated List",
    description:
      "popLayout spring list container and item primitives (ToneAnimatedList, ToneAnimatedItem) for smooth layout reflow.",
  },
  "approval-card": {
    title: "Tone UI Approval Card",
    description:
      "Human-in-the-loop AI tool approval card (ToneApprovalCard) with risk badges, structured parameter review, and keyboard-safe confirm/reject actions.",
  },
  "aspect-ratio": {
    title: "Tone UI Aspect Ratio",
    description:
      "Responsive fixed-ratio container primitive (ToneAspectRatio / AspectRatio) powered by native CSS aspect-ratio.",
  },
  badge: {
    title: "Tone UI Badge",
    description:
      "Chromeless 1.5px iconic stroke status indicator and warm-sand neutral metadata chip (ToneBadge / Badge) across 7 pure semantic tones (neutral, accent, info, success, warning, destructive, ai) — zero pastel boxes, zero legacy status dots.",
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
      "Tactile Base UI button primitive (ToneButton / Button) locked to 6 semantic variants (primary, secondary, ghost, destructive, link, accent) with optical bevel, width-locked loading state, and asymmetric press feedback.",
  },
  "button-group": {
    title: "Tone UI Button Group",
    description:
      "Unified opaque button group (ToneButtonGroup / ButtonGroup) with crisp 1px internal hairline dividers, rectangular concentric corners, and liquid-droplet active selection state.",
  },
  calendar: {
    title: "Tone UI Calendar",
    description:
      "Standalone interactive monthly calendar (ToneCalendar / Calendar) with bilingual labels, min/max guards, and keyboard grid navigation.",
  },
  callout: {
    title: "Tone UI Callout",
    description:
      "Semantic notice callout block (ToneCallout / Callout) on calm warm-sand neutral paper (.tone-alert-surface: --tone-bg-subtle + 1px --tone-border, zero pastel washes, zero left stripe) with 15px 1.5px optical linear icons and optional zero-reflow collapse across neutral, info, success, warning, destructive, and ai tones.",
  },
  card: {
    title: "Tone UI Card",
    description:
      "Architectural Sand paper card (ToneCard / Card) locked to default and subtle opaque surfaces with canonical .tone-card styling (16px radius-lg, dark top specular highlight, and automatic nested-card self-healing).",
  },
  carousel: {
    title: "Tone UI Carousel",
    description:
      "Native CSS Scroll Snap carousel (ToneCarousel / Carousel) with floating refined glass navigation arrows, pagination dots, keyboard support, and optional autoplay.",
  },
  "chat-message": {
    title: "Tone UI Chat Message",
    description:
      "Bilingual user/assistant chat message bubble (ToneChatMessage) with copy action, timestamp, and reduced-motion-aware entrance.",
  },
  checkbox: {
    title: "Tone UI Checkbox",
    description:
      "Accessible Base UI checkbox primitive (ToneCheckbox / Checkbox) with spring-drawn checkmark, controlled/uncontrolled state, and indeterminate support.",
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
      "Searchable single and multi-select combobox (ToneCombobox / Combobox) with pure CSS refined glass popup, IME safety, and mobile sheet fallback.",
  },
  "command-dialog": {
    title: "Tone UI Command Dialog",
    description:
      "Keyboard-first ⌘K command palette dialog (ToneCommandDialog / CommandDialog) with pure CSS refined floating glass chrome, focus trap, and grouped instant search.",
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
  "data-table": {
    title: "Tone UI Data Table",
    description:
      "Client-side sortable, filterable, selectable data table (ToneDataTable) with faceted filters, column toggles, pagination, mobile cards, and floating batch bar.",
  },
  "date-picker": {
    title: "Tone UI Date Picker",
    description:
      "Calendar popover date picker (ToneDatePicker / DatePicker) with month slide transitions and mobile sheet fallback.",
  },
  "density-toggle": {
    title: "Tone UI Density Toggle",
    description:
      "Three-tier ergonomic information density selector (ToneDensityToggle) supporting compact, default, and spacious modes.",
  },
  descriptions: {
    title: "Tone UI Descriptions",
    description:
      "Structured key-value metadata grid (ToneDescriptions / Descriptions) with responsive columns and tabular numerals.",
  },
  dialog: {
    title: "Tone UI Dialog",
    description:
      "Sculptural Base UI modal dialog (ToneDialog / Dialog, ToneDialogAction) with pure CSS refined floating glass surface, calibrated 1px specular rim, Cmd+. dismissal, spring entrance, and nested modal stacking.",
  },
  drawer: {
    title: "Tone UI Drawer",
    description:
      "Swipe-to-dismiss mobile bottom drawer (ToneDrawer / Drawer) with drag handle and pure CSS refined glass surface.",
  },
  "dropdown-menu": {
    title: "Tone UI Dropdown Menu",
    description:
      "Accessible Base UI dropdown menu (ToneDropdownMenu / DropdownMenu) with nested submenus, shortcuts, and pure CSS refined glass surface.",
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
  "floating-bar": {
    title: "Tone UI Floating Bar",
    description:
      "Portal-isolated floating batch action bar (ToneFloatingBar) with pure CSS refined glass surface, rolling selection count, and Escape dismissal.",
  },
  "font-size-control": {
    title: "Tone UI Font Size Control",
    description:
      "Ergonomic base typography step selector (ToneFontSizeControl) supporting 13px–16px root reading scales.",
  },
  form: {
    title: "Tone UI Form & Fieldset",
    description:
      "Accessible form and grouped fieldset primitives (ToneForm / Form, ToneFieldset / Fieldset) powered by Base UI.",
  },
  "hover-card": {
    title: "Tone UI Hover Card",
    description:
      "Rich hover preview card (ToneHoverCard / HoverCard) backed by Base UI PreviewCard with refined floating glass surface.",
  },
  "hover-highlight": {
    title: "Tone UI Hover Highlight",
    description:
      "Spring-driven shared-element hover highlight container (ToneHoverHighlight) powered by motion/react LayoutGroup with reduced-motion fallback.",
  },
  input: {
    title: "Tone UI Input",
    description:
      "Architectural text input primitive (ToneInput / Input) on the unified opaque recessed trough surface (.tone-field-surface) with optional ghost inline mode, auto-measured trailing adornments, clear button, password toggle, and validation shake.",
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
      "Portal-isolated full-screen media lightbox (ToneLightbox / Lightbox) with refined glass HUD plus Before/After hairline comparison slider (ToneImageCompare / ImageCompare).",
  },
  mark: {
    title: "Tone UI Brand Mark & Seal Dot",
    description:
      "Official Tone UI continuous-squircle architectural emblem (ToneMark) and 6px semantic status indicator dot (ToneSealDot).",
  },
  "mention-input": {
    title: "Tone UI Mention Input",
    description:
      "Trigger-aware mention and command input (ToneMentionInput / MentionInput) supporting @, #, and / floating refined glass suggestion menus with full IME composition guards.",
  },
  "rich-text-editor": {
    title: "Tone UI Rich Text Editor",
    description:
      "Headless rich-text editor (ToneRichTextEditor / RichTextEditor) powered by Tiptap (ProseMirror) with Tone UI semantic tokens, accessible formatting toolbar, and word-count footer.",
  },
  menubar: {
    title: "Tone UI Menubar",
    description:
      "Desktop application menubar (ToneMenubar / Menubar) powered by Base UI with refined glass dropdown menus and shortcuts.",
  },
  meter: {
    title: "Tone UI Meter",
    description:
      "Accessible scalar measurement gauge (ToneMeter / Meter) backed by Base UI with semantic and threshold-aware fills.",
  },
  "model-switcher": {
    title: "Tone UI Model Switcher",
    description:
      "Searchable AI model and parameter selector popover (ToneModelSwitcher / ModelSwitcher) with temperature, reasoning effort, and capability badges.",
  },
  "morph-card": {
    title: "Tone UI Morph Card",
    description:
      "Shared-layout expanding detail card (ToneMorphCard) with portal-isolated modal sheet, focus trap, and Escape dismissal.",
  },
  "motion-root": {
    title: "Tone UI Motion Root",
    description:
      "Root motion configuration provider (ToneMotionRoot) syncing motion/react MotionConfig with prefers-reduced-motion and data-tone-motion='instant'.",
  },
  "navigation-menu": {
    title: "Tone UI Navigation Menu",
    description:
      "Rich desktop navigation menu (ToneNavigationMenu / NavigationMenu) backed by Base UI with pure CSS refined glass dropdown panels.",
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
      "Accessible Base UI popover (TonePopover / Popover) with pure CSS refined floating glass surface and scoped portal dark-mode sync.",
  },
  presence: {
    title: "Tone UI Presence, Collapse & Reveal Primitives",
    description:
      "Three-state motion-aware presence, zero-reflow grid collapse, and layout primitives (ToneCollapse, TonePresence, ToneSceneReveal, ToneRevealItem, ToneAnimatedBar, ToneTextMorph, usePresence, useSlidingIndicator).",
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
  "prompt-composer": {
    title: "Tone UI Prompt Composer",
    description:
      "Multi-modal AI chat prompt composer (TonePromptComposer) with @ mentions, / slash commands, file attachments, model switcher, visual-viewport keyboard inset tracking, and IME safety.",
  },
  prose: {
    title: "Tone UI Prose",
    description:
      "Bilingual editorial long-form reading container (ToneProse) with calibrated CJK/Latin typography rhythm, tables, code blocks, and callouts.",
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
      "Zero-track airy liquid droplet glass segmented control (ToneSegmentedControl / SegmentedControl) with spring-driven crystal pill, drag-to-scrub physics, pointer specular glint, and global solid degradation.",
  },
  select: {
    title: "Tone UI Select",
    description:
      "Accessible Base UI select control (ToneSelect / Select) pairing the unified opaque recessed trigger (.tone-field-surface) with a floating glass popup menu (.tone-glass-floating) and mobile sheet fallback.",
  },
  separator: {
    title: "Tone UI Separator",
    description: "Hairline horizontal and vertical divider primitive (ToneSeparator / Separator).",
  },
  sheet: {
    title: "Tone UI Sheet",
    description:
      "Multi-side drawer and multi-snap mobile bottom sheet (ToneSheet / Sheet) with background scaling and pure CSS refined glass chrome.",
  },
  "sidebar-nav": {
    title: "Tone UI Sidebar Nav",
    description:
      "Collapsible workspace sidebar navigation (ToneSidebarNav) with grouped sections, spring active indicator, tooltips, and collapsed popover submenus.",
  },
  skeleton: {
    title: "Tone UI Skeleton",
    description: "Shimmer placeholder primitive (ToneSkeleton / Skeleton).",
  },
  slider: {
    title: "Tone UI Slider",
    description:
      "Accessible Base UI range slider (ToneSlider / Slider) on a calibrated soft neutral track with tactile spring thumb and full keyboard navigation.",
  },
  sound: {
    title: "Tone UI Micro-Acoustics Provider",
    description:
      "Opt-in Web Audio tactile micro-acoustics React context provider and hook (ToneSoundProvider, useToneSound) defaulting to muted.",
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
      "Primary action button paired with a hairline-divided refined glass dropdown menu (ToneSplitButton / SplitButton) and mobile bottom-sheet fallback.",
  },
  "stateful-button": {
    title: "Tone UI Stateful Button",
    description:
      "Width-locked async action button (ToneStatefulButton) animating smoothly across idle, loading, success, and error states with text morphing.",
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
      "Accessible Base UI toggle switch (ToneSwitch / Switch) with smooth tactile drag + spring velocity thumb switching and calibrated monochrome track.",
  },
  table: {
    title: "Tone UI Table",
    description:
      "Lightweight semantic HTML table family (ToneTable / Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption).",
  },
  tabs: {
    title: "Tone UI Tabs",
    description:
      "Accessible Base UI tabs (ToneTabs / Tabs) locked to the sole zero-track airy liquid droplet glass active capsule with spring-driven sliding indicator and global solid fallback.",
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
  "thinking-shimmer": {
    title: "Tone UI Thinking Shimmer",
    description:
      "Subtle monochrome shimmer indicator (ToneThinkingShimmer) for live AI reasoning and tool-execution progress labels.",
  },
  timeline: {
    title: "Tone UI Timeline",
    description:
      "Vertical chronological activity timeline (ToneTimeline / Timeline) with semantic status dots and timestamps.",
  },
  "time-picker": {
    title: "Tone UI Time & Date-Time Picker",
    description:
      "Tabular time selector and combined calendar date-time picker (ToneTimePicker / TimePicker, ToneDateTimePicker / DateTimePicker) with refined glass popover and mobile sheet fallback.",
  },
  toc: {
    title: "Tone UI Table of Contents",
    description:
      "ScrollSpy in-page table of contents (ToneToc / Toc) with quiet hairline rail navigation (.tone-nav-item-active), active spring indicator, auto heading scan, and sticky mobile glass drawer trigger.",
  },
  toaster: {
    title: "Tone UI Toaster",
    description:
      "Promise-aware toast notification engine (ToneToaster / Toaster, toneToast, useToneToast) with pure CSS refined floating glass surface, progressive edge expansion, and smooth spring dismissal.",
  },
  "tool-trace": {
    title: "Tone UI Tool Trace",
    description:
      "Collapsible AI agent tool-call execution trace timeline (ToneToolTrace) with step status indicators, durations, and streaming shimmer.",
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
  "page-transition": {
    title: "Tone UI Page Transition",
    description:
      "Router-agnostic spatial page transition container and View Transitions API helpers (TonePageTransition / PageTransition, useToneViewTransition, startToneViewTransition, resolveToneNavDirection).",
  },
  "tree-select": {
    title: "Tone UI Tree Select & Cascader",
    description:
      "Hierarchical tree selector and Finder-style multi-column cascader (ToneTreeSelect / TreeSelect, ToneCascader / Cascader) with pure CSS refined glass popup and mobile sheet drilldown.",
  },
  "tree-view": {
    title: "Tone UI Tree View",
    description:
      "Hierarchical expandable file/folder tree (ToneTreeView / TreeView) with keyboard navigation and animated disclosure.",
  },
  "wheel-picker": {
    title: "Tone UI Wheel Picker",
    description:
      "Native-grade iOS scroll-snap wheel picker (ToneWheelPicker, ToneWheelPickerSheet) supporting single or cascading multi-column selection with optical fade and detent haptics.",
  },
  "mobile-nav-stack": {
    title: "Tone UI Mobile Nav Stack",
    description:
      "Native mobile push/pop navigation stack (ToneMobileNavStack) with parallax transitions and interactive left-edge swipe-back gesture tracking.",
  },
  "mobile-search-bar": {
    title: "Tone UI Mobile Search Bar",
    description:
      "Mobile search bar (ToneMobileSearchBar) with spring Cancel button reveal, 16px iOS zoom-safe input, CJK IME guards, and recent/trending search panel.",
  },
  "index-bar": {
    title: "Tone UI Index Bar",
    description:
      "Native A–Z city/contacts indexed list (ToneIndexBar) with sticky section headers, scrubbable right index rail, detent haptics, and floating glass indicator.",
  },
  "infinite-scroll": {
    title: "Tone UI Infinite Scroll",
    description:
      "IntersectionObserver infinite-scroll sentinel (ToneInfiniteScroll) with in-flight deduplication, inline error retry, and quiet end-of-feed divider.",
  },
  "number-keyboard": {
    title: "Tone UI Number Keyboard",
    description:
      "Custom mobile numeric keypad (ToneNumberKeyboard) for PINs and currency entry with long-press backspace, optional key shuffling, sidebar Confirm CTA, and safe-area insets.",
  },
  "list-cell": {
    title: "Tone UI Inset Grouped List Cell",
    description:
      "iOS Inset Grouped settings/profile list primitives (ToneListGroup, ToneListCell) with 48px touch rows, leading icon slot, tabular value, and trailing disclosure.",
  },
  "sticky-action-bar": {
    title: "Tone UI Sticky Action Bar",
    description:
      "Mobile bottom sticky commerce/detail action bar (ToneStickyActionBar) pairing 44px touch icon actions or summary with width-locked CTA buttons and full safe-area insets.",
  },
};

function normalizeExternalPackageName(specifier: string): string | null {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("@/") ||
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
  const addSpecifier = (spec: string) => {
    const pkg = normalizeExternalPackageName(spec);
    if (pkg) deps.add(pkg);
  };
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      addSpecifier(node.moduleSpecifier.text);
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0]!)
    ) {
      addSpecifier(node.arguments[0]!.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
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
    const cnSource = readFileSync(cnPath, "utf-8");
    items.utils = {
      title: "Tone UI Class Merge Utilities (cn / toneCn)",
      description:
        "Conflict-aware Tailwind CSS v4 class merger powered by clsx + tailwind-merge exporting both shadcn `cn` and `toneCn` (installed to lib/tone-cn.ts to avoid overwriting host lib/utils.ts).",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-cn.ts",
      dependencies: collectExternalPackageDeps(cnSource, "cn.ts"),
      registryDependencies: [],
      content: injectTonePrimitiveMarker(cnSource),
    };
  }

  const runtimePath = join(modulesDir, "runtime.tsx");
  if (existsSync(runtimePath)) {
    const rawRuntimeSource = readFileSync(runtimePath, "utf-8");
    const runtimeSource = rawRuntimeSource.replace(
      /from\s+["']\.\/motion-tokens["']/g,
      'from "@/lib/tone-motion"'
    );
    const runtimeRegDeps: string[] = [];
    if (runtimeSource !== rawRuntimeSource) {
      runtimeRegDeps.push(`${baseUrl}/motion.json`);
    }
    items.runtime = {
      title: "Tone UI Zero-Dependency Runtime Hooks",
      description:
        "Zero-external-dependency locale, breakpoint, container-width, three-state motion (`useToneMotionMode`, `useToneMotionTransition`, `useReducedMotion`), haptic, ref-merging, and CJK IME hooks for Tone UI components.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-runtime.tsx",
      dependencies: collectExternalPackageDeps(runtimeSource, "runtime.tsx"),
      registryDependencies: runtimeRegDeps,
      content: runtimeSource,
    };
  }

  const portalPath = join(modulesDir, "portal.tsx");
  if (existsSync(portalPath)) {
    const rawPortalSource = readFileSync(portalPath, "utf-8");
    const portalSource = rawPortalSource
      .replace(/from\s+["']\.\/motion-tokens["']/g, 'from "@/lib/tone-motion"')
      .replace(/from\s+["']\.\/runtime["']/g, 'from "@/lib/tone-runtime"');
    const portalRegDeps = [`${baseUrl}/base.json`];
    if (portalSource.includes("@/lib/tone-motion")) {
      portalRegDeps.push(`${baseUrl}/motion.json`);
    }
    if (portalSource.includes("@/lib/tone-runtime")) {
      portalRegDeps.push(`${baseUrl}/runtime.json`);
    }
    items.portal = {
      title: "Tone UI Scoped Portal, Floating & Hotkey Helpers",
      description:
        "Shared scope-aware portal, locale/direction provider, Floating UI positioning, dialog accessibility, and hotkey helpers for Tone UI overlay components (re-exports `@/lib/tone-runtime` for compatibility).",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-portal.tsx",
      dependencies: collectExternalPackageDeps(portalSource, "portal.tsx"),
      registryDependencies: portalRegDeps,
      content: portalSource,
    };
  }

  const formatPath = join(modulesDir, "format.ts");
  if (existsSync(formatPath)) {
    const formatSource = readFileSync(formatPath, "utf-8");
    items.format = {
      title: "Tone UI Number Formatter & Micro-Acoustics",
      description:
        "Zero-dependency typographic number formatter (`formatToneNumber`) and opt-in Web Audio cues (`triggerToneSound`).",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-format.ts",
      dependencies: collectExternalPackageDeps(formatSource, "format.ts"),
      registryDependencies: [],
      content: formatSource,
    };
  }

  const motionPath = join(modulesDir, "motion-tokens.ts");
  if (existsSync(motionPath)) {
    const motionSource = readFileSync(motionPath, "utf-8");
    items.motion = {
      title: "Tone UI Spring & Easing Motion Tokens",
      description:
        "Calibrated physics spring constants (`TONE_SPRING_SNAPPY`, `TONE_SPRING_GENTLE`, `TONE_SPRING_TACTILE`, `TONE_SPRING_FLUID`), duration/press/stagger tokens (`TONE_DURATIONS`, `TONE_PRESS`, `TONE_STAGGER`, `toneStaggerDelay`, `TONE_ERROR_SHAKE`), cubic-bezier curves, and three-state `resolveToneTransition`.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-motion.ts",
      dependencies: collectExternalPackageDeps(motionSource, "motion-tokens.ts"),
      registryDependencies: [],
      content: motionSource,
    };
  }

  const visualViewportPath = join(modulesDir, "visual-viewport.ts");
  if (existsSync(visualViewportPath)) {
    const visualViewportSource = readFileSync(visualViewportPath, "utf-8");
    items["visual-viewport"] = {
      title: "Tone UI Visual Viewport Hook",
      description:
        "SSR-safe, ref-counted `window.visualViewport` hook (`useToneVisualViewport`) computing mobile soft-keyboard inset and publishing `--tone-keyboard-inset`.",
      layer: "L0",
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-visual-viewport.ts",
      dependencies: collectExternalPackageDeps(visualViewportSource, "visual-viewport.ts"),
      registryDependencies: [],
      content: visualViewportSource,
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
        rewritten = "@/lib/tone-cn";
        regDeps.add(`${baseUrl}/utils.json`);
      } else if (spec === "../runtime") {
        rewritten = "@/lib/tone-runtime";
        regDeps.add(`${baseUrl}/runtime.json`);
      } else if (spec === "../portal") {
        rewritten = "@/lib/tone-portal";
        regDeps.add(`${baseUrl}/portal.json`);
      } else if (spec === "../format") {
        rewritten = "@/lib/tone-format";
        regDeps.add(`${baseUrl}/format.json`);
      } else if (spec === "../motion-tokens") {
        rewritten = "@/lib/tone-motion";
        regDeps.add(`${baseUrl}/motion.json`);
      } else if (spec === "../visual-viewport") {
        rewritten = "@/lib/tone-visual-viewport";
        regDeps.add(`${baseUrl}/visual-viewport.json`);
      } else if (spec === "../glass") {
        rewritten = "@/components/tone/glass";
        regDeps.add(`${baseUrl}/glass.json`);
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

    content = injectTonePrimitiveMarker(content);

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
      dependencies: [...deps].sort((a, b) => a.localeCompare(b)),
      registryDependencies: [...regDeps].sort((a, b) =>
        a.endsWith("/base.json") ? -1 : b.endsWith("/base.json") ? 1 : a.localeCompare(b)
      ),
      content,
    };
  }

  return items;
}

export interface ToneSubcomponentExtractSpec {
  slug: string;
  title: string;
  exportName: string;
  sourceItem: string;
  layer: ToneArchitectureLayer;
  type: "registry:ui" | "registry:component" | "registry:block";
}

function collectIdentifiersInNode(node: ts.Node, out: Set<string>): void {
  if (ts.isIdentifier(node)) {
    out.add(node.text);
    return;
  }
  if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)) {
    out.add("React");
  }
  ts.forEachChild(node, (child) => collectIdentifiersInNode(child, out));
}

function getRootAssignmentOwner(stmt: ts.Statement): string | null {
  if (!ts.isExpressionStatement(stmt)) return null;
  const expr = stmt.expression;
  if (!ts.isBinaryExpression(expr)) return null;
  let lhs: ts.Expression = expr.left;
  while (ts.isPropertyAccessExpression(lhs)) {
    lhs = lhs.expression;
  }
  return ts.isIdentifier(lhs) ? lhs.text : null;
}

function resolveAnyLocalImportTarget(
  specifier: string,
  fromUiSubdir: boolean
): AtomicSymbolTarget | null {
  if (fromUiSubdir) {
    if (specifier === "../cn") return { item: "utils", importPath: "@/lib/tone-cn" };
    if (specifier === "../runtime") return { item: "runtime", importPath: "@/lib/tone-runtime" };
    if (specifier === "../portal") return { item: "portal", importPath: "@/lib/tone-portal" };
    if (specifier === "../format") return { item: "format", importPath: "@/lib/tone-format" };
    if (specifier === "../motion-tokens")
      return { item: "motion", importPath: "@/lib/tone-motion" };
    if (specifier === "../visual-viewport") {
      return { item: "visual-viewport", importPath: "@/lib/tone-visual-viewport" };
    }
    if (specifier === "../glass") return { item: "glass", importPath: "@/components/tone/glass" };
    if (specifier === "../icons") return { item: "icons", importPath: "@/components/tone/icons" };
    if (specifier === "../avatar")
      return { item: "avatar", importPath: "@/components/tone/avatar" };
    if (specifier === "../empty-state") {
      return { item: "empty-state", importPath: "@/components/tone/empty-state" };
    }
    if (specifier.startsWith("./")) {
      const sibling = specifier.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "");
      return { item: sibling, importPath: `@/components/ui/${sibling}` };
    }
    return null;
  }
  return resolveDirectLocalImportTarget(specifier);
}

/**
 * Extracts standalone per-component atomic registry items from multi-component slices
 * (ai.tsx, patterns.tsx, blocks.tsx, charts.tsx, editorial.tsx, mobile.tsx, glass.tsx, etc.)
 * via fixed-point TypeScript AST symbol closure and dead-import pruning.
 */
export function buildToneSubcomponentItems(
  modulesDir: string,
  canonicalOrigin: string,
  specs: ReadonlyArray<ToneSubcomponentExtractSpec>
): Record<string, ToneModularSliceArtifact & { sourceItem: string; repoPath: string }> {
  const baseUrl = `${canonicalOrigin}/r/tone`;
  const symbolMap = buildAtomicSymbolMap(modulesDir);
  const parsedCache = new Map<
    string,
    {
      source: string;
      sf: ts.SourceFile;
      fromUiSubdir: boolean;
      repoPath: string;
      importStmts: ts.ImportDeclaration[];
      bodyStmts: ts.Statement[];
      stmtDecls: string[][];
      stmtAttachOwner: Array<string | null>;
      stmtIds: Set<string>[];
      declOwners: Map<string, number[]>;
      attachOwners: Map<string, number[]>;
      exportedNames: Set<string>;
    }
  >();

  const loadSource = (sourceItem: string) => {
    const cached = parsedCache.get(sourceItem);
    if (cached) return cached;

    const slicePath = join(modulesDir, `${sourceItem}.tsx`);
    const uiPath = join(modulesDir, "ui", `${sourceItem}.tsx`);
    const fromUiSubdir = !existsSync(slicePath) && existsSync(uiPath);
    const fullPath = fromUiSubdir ? uiPath : slicePath;
    if (!existsSync(fullPath)) {
      throw new Error(
        `[tone-bundler] Cannot extract subcomponent from missing source "${sourceItem}"`
      );
    }
    const repoPath = fromUiSubdir
      ? `registry/systems/brands/tone/modules/ui/${sourceItem}.tsx`
      : `registry/systems/brands/tone/modules/${sourceItem}.tsx`;

    const source = readFileSync(fullPath, "utf-8");
    const sf = ts.createSourceFile(
      `${sourceItem}.tsx`,
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );

    const importStmts: ts.ImportDeclaration[] = [];
    const bodyStmts: ts.Statement[] = [];
    for (const stmt of sf.statements) {
      if (isUseClientDirective(stmt)) continue;
      if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
        importStmts.push(stmt);
        continue;
      }
      bodyStmts.push(stmt);
    }

    const stmtDecls: string[][] = [];
    const stmtAttachOwner: Array<string | null> = [];
    const stmtIds: Set<string>[] = [];
    const declOwners = new Map<string, number[]>();
    const attachOwners = new Map<string, number[]>();
    const exportedNames = new Set<string>();

    bodyStmts.forEach((stmt, idx) => {
      const decls: string[] = [];
      if (ts.isVariableStatement(stmt)) {
        const ids: ts.Identifier[] = [];
        for (const d of stmt.declarationList.declarations) {
          collectBindingIdNodes(d.name, ids);
        }
        for (const id of ids) decls.push(id.text);
      } else {
        decls.push(...getStatementDeclaredNames(stmt));
      }
      if (
        ts.isExportDeclaration(stmt) &&
        !stmt.moduleSpecifier &&
        stmt.exportClause &&
        ts.isNamedExports(stmt.exportClause)
      ) {
        for (const el of stmt.exportClause.elements) {
          decls.push(el.name.text);
          exportedNames.add(el.name.text);
        }
      }

      const hasExport =
        ts.canHaveModifiers(stmt) &&
        Boolean(ts.getModifiers(stmt)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
      if (hasExport) {
        for (const d of decls) exportedNames.add(d);
      }

      stmtDecls.push(decls);
      for (const d of decls) {
        const list = declOwners.get(d) ?? [];
        list.push(idx);
        declOwners.set(d, list);
      }

      const attach = getRootAssignmentOwner(stmt);
      stmtAttachOwner.push(attach);
      if (attach) {
        const list = attachOwners.get(attach) ?? [];
        list.push(idx);
        attachOwners.set(attach, list);
      }

      const ids = new Set<string>();
      collectIdentifiersInNode(stmt, ids);
      stmtIds.push(ids);
    });

    const parsed = {
      source,
      sf,
      fromUiSubdir,
      repoPath,
      importStmts,
      bodyStmts,
      stmtDecls,
      stmtAttachOwner,
      stmtIds,
      declOwners,
      attachOwners,
      exportedNames,
    };
    parsedCache.set(sourceItem, parsed);
    return parsed;
  };

  const items: Record<string, ToneModularSliceArtifact & { sourceItem: string; repoPath: string }> =
    {};

  for (const spec of specs) {
    const parsed = loadSource(spec.sourceItem);
    const {
      source,
      sf,
      fromUiSubdir,
      repoPath,
      importStmts,
      bodyStmts,
      stmtDecls,
      stmtIds,
      declOwners,
      attachOwners,
      exportedNames,
    } = parsed;

    const bareName = spec.exportName.startsWith("Tone")
      ? spec.exportName.slice(4)
      : spec.exportName;
    const seedSymbols = new Set<string>([spec.exportName]);
    if (bareName && declOwners.has(bareName)) {
      seedSymbols.add(bareName);
    }
    // Include exported types/interfaces/sub-helpers prefixed with the component export name (e.g. ToneDiffViewerProps)
    for (const expName of exportedNames) {
      if (
        expName === spec.exportName ||
        expName.startsWith(`${spec.exportName}Props`) ||
        expName.startsWith(`${spec.exportName}Item`) ||
        expName.startsWith(`${spec.exportName}Option`) ||
        expName.startsWith(`${spec.exportName}Ref`) ||
        expName.startsWith(`${spec.exportName}Handle`) ||
        expName.startsWith(`${spec.exportName}Context`) ||
        expName.startsWith(`${spec.exportName}Series`) ||
        expName.startsWith(`${spec.exportName}Point`) ||
        expName.startsWith(`${spec.exportName}Data`) ||
        expName.startsWith(`${spec.exportName}Column`) ||
        expName.startsWith(`${spec.exportName}Section`) ||
        expName.startsWith(`${spec.exportName}Tab`) ||
        expName.startsWith(`${spec.exportName}Step`) ||
        expName.startsWith(`${spec.exportName}Node`) ||
        expName.startsWith(`${spec.exportName}Edge`) ||
        expName.startsWith(`${spec.exportName}Event`) ||
        expName.startsWith(`${spec.exportName}Action`) ||
        expName.startsWith(`${spec.exportName}Line`) ||
        expName.startsWith(`${spec.exportName}Field`) ||
        expName.startsWith(`${spec.exportName}Filter`) ||
        expName.startsWith(`${spec.exportName}Plan`) ||
        expName.startsWith(`${spec.exportName}Tier`) ||
        expName.startsWith(`${spec.exportName}Key`) ||
        expName.startsWith(`${spec.exportName}Role`)
      ) {
        seedSymbols.add(expName);
      }
    }

    const kept = new Set<number>();
    const queue: number[] = [];
    const enqueueStmt = (idx: number) => {
      if (!kept.has(idx)) {
        kept.add(idx);
        queue.push(idx);
      }
    };

    for (const sym of seedSymbols) {
      for (const idx of declOwners.get(sym) ?? []) enqueueStmt(idx);
      for (const idx of attachOwners.get(sym) ?? []) enqueueStmt(idx);
    }
    // Also capture bare local re-export statements referencing any seed symbol (e.g. `export { ToneFoo as Foo }`)
    bodyStmts.forEach((stmt, idx) => {
      if (
        ts.isExportDeclaration(stmt) &&
        !stmt.moduleSpecifier &&
        stmt.exportClause &&
        ts.isNamedExports(stmt.exportClause)
      ) {
        for (const el of stmt.exportClause.elements) {
          const orig = (el.propertyName ?? el.name).text;
          if (seedSymbols.has(orig) || seedSymbols.has(el.name.text)) {
            enqueueStmt(idx);
          }
        }
      }
    });

    if (kept.size === 0) {
      throw new Error(
        `[tone-bundler] Failed to locate export "${spec.exportName}" in "${spec.sourceItem}.tsx" for slug "${spec.slug}"`
      );
    }

    // Fixed-point dependency closure within the source module
    while (queue.length > 0) {
      const idx = queue.shift()!;
      const ids = stmtIds[idx]!;
      for (const decl of stmtDecls[idx]!) {
        for (const attachIdx of attachOwners.get(decl) ?? []) enqueueStmt(attachIdx);
      }
      for (const id of ids) {
        for (const ownerIdx of declOwners.get(id) ?? []) enqueueStmt(ownerIdx);
      }
    }

    const orderedIndices = [...kept].sort((a, b) => a - b);
    const usedIds = new Set<string>();
    const bodyChunks: string[] = [];
    const regItems = new Set<string>(["base"]);
    const importBuckets = new Map<string, ModuleImportBucket>();

    for (const idx of orderedIndices) {
      const stmt = bodyStmts[idx]!;
      for (const id of stmtIds[idx]!) usedIds.add(id);
      // Rewrite re-export declarations if kept
      if (
        ts.isExportDeclaration(stmt) &&
        stmt.moduleSpecifier &&
        ts.isStringLiteral(stmt.moduleSpecifier)
      ) {
        const direct = resolveAnyLocalImportTarget(stmt.moduleSpecifier.text, fromUiSubdir);
        if (direct) {
          regItems.add(direct.item);
          const text = source.slice(stmt.getStart(sf), stmt.getEnd());
          const replaced = text.replace(
            stmt.moduleSpecifier.getText(sf),
            JSON.stringify(direct.importPath)
          );
          bodyChunks.push(replaced);
          continue;
        }
      }
      bodyChunks.push(source.slice(stmt.getStart(sf), stmt.getEnd()));
    }

    // Prune imports to only identifiers actually referenced by the extracted closure
    for (const stmt of importStmts) {
      const rawSpec = (stmt.moduleSpecifier as ts.StringLiteral).text;
      const clause = stmt.importClause;
      if (!clause) continue;

      if (rawSpec === "../primitives") {
        const bindings = clause.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings)) continue;
        for (const el of bindings.elements) {
          const local = el.name.text;
          if (!usedIds.has(local)) continue;
          const imported = (el.propertyName ?? el.name).text;
          const target = symbolMap.get(imported);
          if (!target) continue;
          regItems.add(target.item);
          const bucket = getOrCreateBucket(importBuckets, target.importPath);
          addNamedSpec(bucket, {
            imported,
            local,
            isTypeOnly: clause.isTypeOnly || el.isTypeOnly,
          });
        }
        continue;
      }

      const directTarget = resolveAnyLocalImportTarget(rawSpec, fromUiSubdir);
      const targetSpec = directTarget ? directTarget.importPath : rawSpec;
      let usedAny = false;
      const keptNamed: NamedImportSpec[] = [];
      let keptDefault: string | undefined;
      let keptNs: string | undefined;

      if (clause.name && usedIds.has(clause.name.text)) {
        keptDefault = clause.name.text;
        usedAny = true;
      }
      const bindings = clause.namedBindings;
      if (bindings) {
        if (ts.isNamespaceImport(bindings)) {
          if (usedIds.has(bindings.name.text)) {
            keptNs = bindings.name.text;
            usedAny = true;
          }
        } else if (ts.isNamedImports(bindings)) {
          for (const el of bindings.elements) {
            if (!usedIds.has(el.name.text)) continue;
            usedAny = true;
            keptNamed.push({
              imported: (el.propertyName ?? el.name).text,
              local: el.name.text,
              isTypeOnly: clause.isTypeOnly || el.isTypeOnly,
            });
          }
        }
      }

      if (!usedAny) continue;
      if (directTarget) {
        regItems.add(directTarget.item);
      }
      const bucket = getOrCreateBucket(importBuckets, targetSpec);
      if (keptDefault) bucket.defaultName = keptDefault;
      if (keptNs) bucket.namespaceName = keptNs;
      for (const ns of keptNamed) addNamedSpec(bucket, ns);
    }

    const parts: string[] = ['"use client";', TONE_PRIMITIVE_HEADER];
    const importBlock = formatMergedImports(importBuckets);
    if (importBlock) parts.push(importBlock);
    parts.push(bodyChunks.join("\n\n"));

    const content = `${parts.join("\n\n")}\n`;
    const dependencies = collectExternalPackageDeps(content, `${spec.slug}.tsx`);
    const registryDependencies = [...regItems]
      .sort((a, b) => (a === "base" ? -1 : b === "base" ? 1 : a.localeCompare(b)))
      .map((item) => `${baseUrl}/${item}.json`);

    items[spec.slug] = {
      title: `Tone UI ${spec.title}`,
      description: `Standalone ${spec.exportName} component extracted via AST symbol closure from Tone UI's ${spec.sourceItem} kit (minimal dependencies, zero full-slice bloat).`,
      layer: spec.layer,
      type: spec.type,
      fileType: spec.type === "registry:block" ? "registry:component" : spec.type,
      path: `components/tone/${spec.slug}.tsx`,
      dependencies,
      registryDependencies,
      atomicRegistryDependencies: registryDependencies,
      content,
      sourceItem: spec.sourceItem,
      repoPath,
    };
  }

  return items;
}
