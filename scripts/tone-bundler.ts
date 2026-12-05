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
  { file: "ui/field.tsx" },
  { file: "ui/button.tsx" },
  { file: "ui/badge.tsx" },
  { file: "ui/card.tsx" },
  { file: "ui/input.tsx" },
  { file: "ui/textarea.tsx" },
  { file: "ui/separator.tsx" },
  { file: "ui/kbd.tsx" },
  { file: "ui/skeleton.tsx" },
  { file: "ui/spinner.tsx" },
  { file: "ui/label.tsx" },
  { file: "ui/alert.tsx" },
  { file: "ui/banner.tsx" },
  { file: "ui/progress.tsx" },
  { file: "ui/meter.tsx" },
  { file: "ui/checkbox.tsx" },
  { file: "ui/checkbox-group.tsx" },
  { file: "ui/radio-group.tsx" },
  { file: "ui/switch.tsx" },
  { file: "ui/slider.tsx" },
  { file: "ui/toggle.tsx" },
  { file: "ui/toggle-group.tsx" },
  { file: "ui/toolbar.tsx" },
  { file: "ui/tabs.tsx" },
  { file: "ui/segmented-control.tsx" },
  { file: "ui/dialog.tsx" },
  { file: "ui/confirm-dialog.tsx" },
  { file: "ui/sheet.tsx" },
  { file: "ui/drawer.tsx" },
  { file: "ui/select.tsx" },
  { file: "ui/combobox.tsx" },
  { file: "ui/popover.tsx" },
  { file: "ui/tooltip.tsx" },
  { file: "ui/hover-card.tsx" },
  { file: "ui/dropdown-menu.tsx" },
  { file: "ui/context-menu.tsx" },
  { file: "ui/menubar.tsx" },
  { file: "ui/navigation-menu.tsx" },
  { file: "ui/command-dialog.tsx" },
  { file: "ui/toaster.tsx" },
  { file: "ui/copy-button.tsx" },
  { file: "ui/transition-panel.tsx" },
  { file: "ui/animated-list.tsx" },
  { file: "ui/rolling-number.tsx" },
  { file: "ui/kpi-card.tsx" },
  { file: "ui/otp-input.tsx" },
  { file: "ui/tag-input.tsx" },
  { file: "ui/number-field.tsx" },
  { file: "ui/input-group.tsx" },
  { file: "ui/button-group.tsx" },
  { file: "ui/form.tsx" },
  { file: "ui/calendar.tsx" },
  { file: "ui/date-picker.tsx" },
  { file: "ui/breadcrumb.tsx" },
  { file: "ui/pagination.tsx" },
  { file: "ui/collapsible.tsx" },
  { file: "ui/accordion.tsx" },
  { file: "ui/stepper.tsx" },
  { file: "ui/timeline.tsx" },
  { file: "ui/file-dropzone.tsx" },
  { file: "ui/tree-view.tsx" },
  { file: "ui/code-block.tsx" },
  { file: "ui/status-view.tsx" },
  { file: "ui/table.tsx" },
  { file: "ui/descriptions.tsx" },
  { file: "ui/scroll-area.tsx" },
  { file: "ui/aspect-ratio.tsx" },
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
      if (options.rewriteImport) {
        const exportReps: Array<{ start: number; end: number; text: string }> = [];
        for (const stmt of bodyStatements) {
          if (
            ts.isExportDeclaration(stmt) &&
            stmt.moduleSpecifier &&
            ts.isStringLiteral(stmt.moduleSpecifier)
          ) {
            const rewritten = options.rewriteImport(stmt.moduleSpecifier.text);
            if (typeof rewritten === "string") {
              exportReps.push({
                start: stmt.moduleSpecifier.getStart(sf) - lastHeaderEnd,
                end: stmt.moduleSpecifier.getEnd() - lastHeaderEnd,
                text: JSON.stringify(rewritten),
              });
            }
          }
        }
        exportReps.sort((a, b) => b.start - a.start);
        for (const rep of exportReps) {
          if (rep.start >= 0 && rep.end <= body.length) {
            body = body.slice(0, rep.start) + rep.text + body.slice(rep.end);
          }
        }
      }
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
      "Monochrome inverted primary, secondary, outline, ghost, destructive, link, and Liquid Glass button (ToneButton / Button).",
  },
  "button-group": {
    title: "Tone UI Button Group",
    description:
      "Joined horizontal or vertical button group (ToneButtonGroup / ButtonGroup) with fused radii and collapsed hairline borders.",
  },
  calendar: {
    title: "Tone UI Calendar",
    description:
      "Standalone interactive monthly calendar (ToneCalendar / Calendar) with bilingual labels, min/max guards, and keyboard grid navigation.",
  },
  card: {
    title: "Tone UI Card",
    description:
      "Opaque neutral surface card family (ToneCard / Card, CardHeader, CardTitle, CardContent, CardFooter).",
  },
  checkbox: {
    title: "Tone UI Checkbox",
    description:
      "Accessible Base UI checkbox primitive (ToneCheckbox / Checkbox) with controlled/uncontrolled and indeterminate state support.",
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
  combobox: {
    title: "Tone UI Combobox",
    description:
      "Searchable single and multi-select combobox (ToneCombobox / Combobox) with Liquid Glass popup, IME safety, and mobile sheet fallback.",
  },
  "command-dialog": {
    title: "Tone UI Command Dialog",
    description:
      "Keyboard-first ⌘K command palette dialog (ToneCommandDialog / CommandDialog) with grouped search and Liquid Glass chrome.",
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
      "Accessible Base UI modal dialog (ToneDialog / Dialog) with alertdialog semantics, Liquid Glass chrome, and scoped dark-mode portal sync.",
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
      "Text input primitive (ToneInput / Input) with auto-measured trailing adornments, clear button, password toggle, and validation state.",
  },
  "input-group": {
    title: "Tone UI Input Group",
    description:
      "Composite prefix/suffix input wrapper (ToneInputGroup / InputGroup, ToneInputGroupAddon, ToneInputGroupText).",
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
      "Reduced-motion-aware progress bar (ToneProgress / Progress) powered by motion/react and semantic tones.",
  },
  "radio-group": {
    title: "Tone UI Radio Group",
    description:
      "Accessible Base UI radio group (ToneRadioGroup / RadioGroup) with list/cards variants, forwardRef, name, disabled, and error state.",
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
      "Spring-sliding segmented radio control (ToneSegmentedControl / SegmentedControl) with monochrome inverted active pill.",
  },
  select: {
    title: "Tone UI Select",
    description:
      "Accessible Base UI select control (ToneSelect / Select) with controlled/uncontrolled API, Liquid Glass popup, and mobile sheet support.",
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
      "Accessible Base UI range slider (ToneSlider / Slider) with optional live tabular value readout and marks.",
  },
  spinner: {
    title: "Tone UI Spinner",
    description:
      "Precision SVG loading indicator (ToneSpinner / Spinner) with optical stroke calibration and bilingual status semantics.",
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
      "Accessible Base UI toggle switch (ToneSwitch / Switch) with controlled/uncontrolled API, haptics, and opt-in micro-acoustic cues.",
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
  toaster: {
    title: "Tone UI Toaster",
    description:
      "Promise-aware toast notification engine (ToneToaster / Toaster, toneToast, useToneToast) with pause-on-hover and Liquid Glass surface.",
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

  const motionPath = join(modulesDir, "motion-tokens.ts");
  if (existsSync(motionPath)) {
    items.motion = {
      title: "Tone UI Spring & Easing Motion Tokens",
      description:
        "Calibrated physics spring constants (`TONE_SPRING_SNAPPY`, `TONE_SPRING_GENTLE`, `TONE_SPRING_TACTILE`, `TONE_SPRING_FLUID`) and cubic-bezier curves.",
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
