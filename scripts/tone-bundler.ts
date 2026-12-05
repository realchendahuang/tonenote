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
  | "ai"
  | "fluid"
  | "editorial"
  | "ai-stream"
  | "data-grid"
  | "blocks";

export interface ToneModularSliceArtifact {
  title: string;
  description: string;
  type: "registry:ui" | "registry:component" | "registry:block" | "registry:lib";
  fileType?: "registry:ui" | "registry:component" | "registry:lib";
  target: string;
  path: string;
  dependencies: string[];
  registryDependencies: string[];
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

const PRIMITIVES_MODULE_ORDER: ReadonlyArray<BundleModuleEntry> = [
  { file: "cn.ts" },
  { file: "format.ts" },
  { file: "motion-tokens.ts" },
  { file: "glass.tsx" },
  { file: "icons.tsx" },
  { file: "avatar.tsx" },
  { file: "empty-state.tsx" },
  { file: "portal.tsx" },
  { file: "ui/button.tsx" },
  { file: "ui/badge.tsx" },
  { file: "ui/card.tsx" },
  { file: "ui/input.tsx" },
  { file: "ui/textarea.tsx" },
  { file: "ui/separator.tsx" },
  { file: "ui/kbd.tsx" },
  { file: "ui/skeleton.tsx" },
  { file: "ui/alert.tsx" },
  { file: "ui/progress.tsx" },
  { file: "ui/checkbox.tsx" },
  { file: "ui/radio-group.tsx" },
  { file: "ui/switch.tsx" },
  { file: "ui/slider.tsx" },
  { file: "ui/tabs.tsx" },
  { file: "ui/dialog.tsx" },
  { file: "ui/select.tsx" },
  { file: "ui/popover.tsx" },
  { file: "ui/tooltip.tsx" },
  { file: "ui/dropdown-menu.tsx" },
  { file: "primitives-core.tsx" },
];

const EXTENSIONS_MODULE_ORDER: ReadonlyArray<BundleModuleEntry> = [
  { file: "patterns.tsx" },
  { file: "charts.tsx" },
  { file: "ai.tsx" },
  { file: "mobile.tsx" },
  { file: "shells.tsx" },
  { file: "fluid.tsx" },
  { file: "editorial.tsx" },
];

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

function bundleToneModules(options: BundleOptions): string {
  const includedStems = new Set(
    options.entries.map((entry) => entry.file.replace(/\.(?:tsx?|mts|cts)$/, ""))
  );
  const importBuckets = new Map<string, ModuleImportBucket>();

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

  for (const entry of options.entries) {
    const fullPath = join(options.modulesDir, entry.file);
    if (!existsSync(fullPath)) {
      throw new Error(`[tone-bundler] Missing Tone UI source module: ${fullPath}`);
    }
    const source = readFileSync(fullPath, "utf-8");
    const scriptKind = entry.file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(entry.file, source, ts.ScriptTarget.Latest, true, scriptKind);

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
        const custom = options.rewriteImport?.(rawSpec);
        let targetSpec: string | null;
        if (custom !== undefined) {
          targetSpec = custom;
        } else {
          const localStem = resolveLocalModuleStem(entry.file, rawSpec);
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
      if (entry.stripExports) {
        body = stripExportKeywords(body, lastHeaderEnd, bodyStatements, sf);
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
    entries: PRIMITIVES_MODULE_ORDER,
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
      if (
        specifier === "../primitives" ||
        specifier === "./cn" ||
        specifier === "./format" ||
        specifier === "./motion-tokens"
      ) {
        return "./primitives";
      }
      return undefined;
    },
  });
}

export function buildToneModularSlicesFromModules(
  modulesDir: string,
  canonicalOrigin: string
): Record<ToneModularSliceName, ToneModularSliceArtifact> {
  const baseUrl = `${canonicalOrigin}/r/tone`;

  const glassContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "cn.ts", stripExports: true }, { file: "glass.tsx" }],
  });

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
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const aiContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "ai.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const fluidContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "fluid.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const editorialContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "editorial.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const aiStreamContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "ai-stream.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const dataGridContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "data-grid.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
      return undefined;
    },
  });

  const blocksContent = bundleToneModules({
    modulesDir,
    entries: [{ file: "blocks.tsx" }],
    rewriteImport(specifier) {
      if (specifier === "../primitives") return "./primitives";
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

  return {
    glass: {
      title: "Tone UI Liquid Glass, Progressive Blur & Scroll Header",
      description:
        "Lightweight standalone Apple Liquid Glass & progressive edge blur primitives (ToneGlass, ToneGlassPill, ToneProgressiveBlur, ToneScrollHeader, useToneGlassGlint, useToneLiquidRefraction).",
      type: "registry:ui",
      path: "components/tone/glass.tsx",
      target: "src/components/tone/glass.tsx",
      dependencies: [],
      registryDependencies: [`${baseUrl}/base.json`],
      content: glassContent,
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
      content: avatarContent,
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
      content: emptyStateContent,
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
      content: iconsContent,
    },
    charts: {
      title: "Tone UI 8-Step Neutral SVG Charts",
      description:
        "Zero-chart-library SVG data visualizations (ToneLineAreaChart, ToneBarChart, ToneSparkline, ToneDonutChart, ToneHeatmapGrid, ToneBreakdownBar) driven by --tone-chart-1..8.",
      type: "registry:component",
      path: "components/tone/charts.tsx",
      target: "src/components/tone/charts.tsx",
      dependencies: ["motion"],
      registryDependencies: [`${baseUrl}/base.json`],
      content: chartsContent,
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
      content: mobileContent,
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
      content: aiContent,
    },
    fluid: {
      title: "Tone UI Fluid Single-Surface Interactions",
      description:
        "Family-style single-surface height-morphing tray, Dynamic Island state pill, and floating text selection toolbar (ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar).",
      type: "registry:component",
      path: "components/tone/fluid.tsx",
      target: "src/components/tone/fluid.tsx",
      dependencies: ["lucide-react", "motion"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: fluidContent,
    },
    editorial: {
      title: "Tone UI Brand, Portal & Editorial Showcase Primitives",
      description:
        "Architectural brand website and community portal primitives (ToneEditorialHero, ToneEditorialSection, ToneIndexedList, ToneFeatureStage, ToneDirectoryHeader, ToneDirectoryBar, ToneShowcaseCard, ToneActionTile, ToneMarquee) powered by fluid Display typography tokens.",
      type: "registry:component",
      path: "components/tone/editorial.tsx",
      target: "src/components/tone/editorial.tsx",
      dependencies: ["lucide-react"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: editorialContent,
    },
    "ai-stream": {
      title: "Tone UI AI Streaming Markdown & Inline Review",
      description:
        "Zero-flicker streaming Markdown renderer powered by Streamdown plus inline AI diff review banner (ToneStreamMarkdown, ToneInlineReview).",
      type: "registry:component",
      path: "components/tone/ai-stream.tsx",
      target: "src/components/tone/ai-stream.tsx",
      dependencies: ["lucide-react", "motion", "streamdown"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: aiStreamContent,
    },
    "data-grid": {
      title: "Tone UI Virtualized Data Grid",
      description:
        "2,000+ row virtualized data grid powered by @tanstack/react-table v9 and @tanstack/react-virtual with sorting, global filter, column resizing, sticky pinning, and mobile cards (ToneVirtualDataGrid).",
      type: "registry:component",
      path: "components/tone/data-grid.tsx",
      target: "src/components/tone/data-grid.tsx",
      dependencies: ["@tanstack/react-table", "@tanstack/react-virtual", "lucide-react"],
      registryDependencies: [`${baseUrl}/base.json`, `${baseUrl}/primitives.json`],
      content: dataGridContent,
    },
    blocks: {
      title: "Tone UI Production Business Blocks",
      description:
        "Five end-to-end production business templates: Liquid Glass auth flow, ergonomic settings workspace, AI streaming workspace, virtualized analytics dashboard, and brand editorial portal (ToneAuthGlassBlock, ToneSettingsWorkspaceBlock, ToneAiWorkspaceBlock, ToneAnalyticsDashboardBlock, ToneEditorialPortalBlock).",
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
      content: blocksContent,
    },
  };
}

const TONE_UI_COMPONENT_META: Record<string, { title: string; description: string }> = {
  alert: {
    title: "Tone UI Alert",
    description:
      "Inline semantic alert banner (ToneAlert / Alert) with neutral, info, success, warning, and destructive tones.",
  },
  badge: {
    title: "Tone UI Badge",
    description:
      "Zero-candy status and metadata badge (ToneBadge / Badge) with borderless plain dot mode and semantic tones.",
  },
  button: {
    title: "Tone UI Button",
    description:
      "Monochrome inverted primary, secondary, outline, ghost, danger, and Liquid Glass button (ToneButton / Button).",
  },
  card: {
    title: "Tone UI Card",
    description:
      "Opaque neutral surface card family (ToneCard / Card, CardHeader, CardTitle, CardContent, CardFooter).",
  },
  checkbox: {
    title: "Tone UI Checkbox",
    description:
      "Accessible Base UI checkbox primitive (ToneCheckbox / Checkbox) with indeterminate state and label support.",
  },
  dialog: {
    title: "Tone UI Dialog",
    description:
      "Accessible Base UI modal dialog (ToneDialog / Dialog) with Liquid Glass chrome and scoped portal support.",
  },
  "dropdown-menu": {
    title: "Tone UI Dropdown Menu",
    description:
      "Accessible Base UI dropdown menu (ToneDropdownMenu / DropdownMenu) with nested submenus, shortcuts, and Liquid Glass surface.",
  },
  input: {
    title: "Tone UI Input",
    description:
      "Text input primitive (ToneInput / Input) with leading/trailing icons, clear button, password toggle, and validation state.",
  },
  kbd: {
    title: "Tone UI Kbd",
    description: "Monospace keyboard shortcut keycap primitive (ToneKbd / Kbd).",
  },
  popover: {
    title: "Tone UI Popover",
    description:
      "Accessible Base UI popover (TonePopover / Popover) with Liquid Glass surface and scoped portal support.",
  },
  progress: {
    title: "Tone UI Progress",
    description:
      "Reduced-motion-aware progress bar (ToneProgress / Progress) powered by motion/react and semantic tones.",
  },
  "radio-group": {
    title: "Tone UI Radio Group",
    description:
      "Accessible Base UI radio group (ToneRadioGroup / RadioGroup) supporting vertical and horizontal layouts.",
  },
  select: {
    title: "Tone UI Select",
    description:
      "Accessible Base UI select control (ToneSelect / Select) with Liquid Glass popup and responsive mobile sheet support.",
  },
  separator: {
    title: "Tone UI Separator",
    description: "Hairline horizontal and vertical divider primitive (ToneSeparator / Separator).",
  },
  skeleton: {
    title: "Tone UI Skeleton",
    description: "Shimmer placeholder primitive (ToneSkeleton / Skeleton).",
  },
  slider: {
    title: "Tone UI Slider",
    description:
      "Accessible Base UI range slider (ToneSlider / Slider) with optional live tabular value readout.",
  },
  switch: {
    title: "Tone UI Switch",
    description:
      "Accessible Base UI toggle switch (ToneSwitch / Switch) with tactile haptics and opt-in micro-acoustic cues.",
  },
  tabs: {
    title: "Tone UI Tabs",
    description:
      "Accessible Base UI tabs (ToneTabs / Tabs) with spring-driven sliding active indicator.",
  },
  textarea: {
    title: "Tone UI Textarea",
    description:
      "Multi-line textarea primitive (ToneTextarea / Textarea) with optional character counter and validation state.",
  },
  tooltip: {
    title: "Tone UI Tooltip",
    description:
      "Accessible Base UI tooltip and provider (ToneTooltip / Tooltip, ToneTooltipProvider / TooltipProvider).",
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
      type: "registry:lib",
      fileType: "registry:lib",
      path: "lib/tone-format.ts",
      target: "src/lib/tone-format.ts",
      dependencies: [],
      registryDependencies: [],
      content: readFileSync(formatPath, "utf-8"),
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
      } else if (spec === "../glass") {
        rewritten = "@/components/tone/glass";
        regDeps.add(`${baseUrl}/glass.json`);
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
