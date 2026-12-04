import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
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
  | "ai-stream"
  | "data-grid"
  | "blocks";

export interface ToneModularSliceArtifact {
  title: string;
  description: string;
  type: "registry:ui" | "registry:component" | "registry:block";
  fileType?: "registry:ui" | "registry:component";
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
  { file: "primitives-core.tsx" },
];

const EXTENSIONS_MODULE_ORDER: ReadonlyArray<BundleModuleEntry> = [
  { file: "patterns.tsx" },
  { file: "charts.tsx" },
  { file: "ai.tsx" },
  { file: "mobile.tsx" },
  { file: "shells.tsx" },
  { file: "fluid.tsx" },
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

export function listToneModuleFiles(modulesDir: string): string[] {
  if (!existsSync(modulesDir)) return [];
  return readdirSync(modulesDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:tsx?|mts|cts)$/.test(entry.name))
    .map((entry) => entry.name)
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

function resolveLocalModuleStem(specifier: string): string | null {
  if (!specifier.startsWith("./")) return null;
  return specifier.slice(2).replace(/\.(?:tsx?|mts|cts)$/, "");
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
          const localStem = resolveLocalModuleStem(rawSpec);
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
        "Zero-chart-library SVG data visualizations (ToneLineAreaChart, ToneBarChart, ToneSparkline, ToneDonutChart, ToneHeatmapGrid) driven by --tone-chart-1..8.",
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
        "Four end-to-end production business templates: Liquid Glass auth flow, ergonomic settings workspace, AI streaming workspace, and virtualized analytics dashboard (ToneAuthGlassBlock, ToneSettingsWorkspaceBlock, ToneAiWorkspaceBlock, ToneAnalyticsDashboardBlock).",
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
