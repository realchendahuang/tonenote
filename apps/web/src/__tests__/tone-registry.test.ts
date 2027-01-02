import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { TONE_UI_VERSION } from "@tonenote/core";
import { compile as compileTailwindV4 } from "tailwindcss";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const REPO_ROOT = resolve(import.meta.dirname, "../../../..");
const TONE_REGISTRY_DIR = join(REPO_ROOT, "apps/web/public/r/tone");
const WEB_NODE_MODULES = join(REPO_ROOT, "apps/web/node_modules");

const EXPECTED_JSON_FILES = [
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
  "shells.json",
  "patterns.json",
  "ai.json",
  "fluid.json",
  "editorial.json",
  "ai-stream.json",
  "data-grid.json",
  "blocks.json",
  "manifest.json",
] as const;

const TSX_REGISTRY_ITEMS = [
  "primitives",
  "extensions",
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
] as const;

const NEW_WAVE1_UI_COMPONENT_ITEMS = [
  "split-button",
  "inline-edit",
  "time-picker",
  "progress-ring",
  "tree-select",
  "lightbox",
  "mention-input",
  "color-picker",
  "callout",
  "toc",
  "rating",
  "carousel",
] as const;

const SINGLE_UI_LIB_ITEMS = [
  "utils",
  "runtime",
  "portal",
  "format",
  "motion",
  "visual-viewport",
] as const;

const MODULAR_SLICE_ITEMS = [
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
] as const;

const SPLIT_CORE_UI_ITEMS = [
  "approval-card",
  "chat-message",
  "data-table",
  "density-toggle",
  "floating-bar",
  "font-size-control",
  "hover-highlight",
  "locale-switcher",
  "mark",
  "model-switcher",
  "morph-card",
  "motion-root",
  "presence",
  "prompt-composer",
  "prose",
  "sidebar-nav",
  "sound",
  "stateful-button",
  "thinking-shimmer",
  "tool-trace",
] as const;

const NATIVE_FILES = [
  "ToneTokens.swift",
  "ToneTheme.kt",
  "ToneTokens.dart",
  "ToneTokens.rn.ts",
  "ToneTokens.ets",
  "tone.wxss",
] as const;

interface RegistryItemFile {
  path: string;
  type: string;
  target?: string;
  content?: string;
}

interface RegistryItemDoc {
  $schema: string;
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryItemFile[];
}

interface RegistryIndexDoc {
  $schema: string;
  name: string;
  homepage: string;
  items: Array<{
    name: string;
    type: string;
    dependencies?: string[];
    registryDependencies?: string[];
    files: Array<{ path: string; type: string; target?: string }>;
  }>;
}

interface ManifestComponentEntry {
  name: string;
  source: string;
  kind: string;
  category: string;
  registryItem: string;
  description: string;
  propsType?: string;
  props: Array<{ name: string; type: string; required?: boolean; defaultValue?: string }>;
  installCommand: string;
}

interface ManifestDoc {
  schemaVersion: string;
  slug: string;
  id: string;
  version: string;
  registryUrl: string;
  llmsUrl: string;
  native: {
    swiftui: string;
    compose: string;
    miniprogram: string;
  };
  items: Record<
    string,
    {
      layer: string;
      repoPath: string;
      docUrl: string;
      githubUrl: string;
      githubRawUrl: string;
    }
  >;
  components: ManifestComponentEntry[];
}

function extractAstExternalDeps(code: string, fileName: string): string[] {
  const sf = ts.createSourceFile(fileName, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const deps = new Set<string>();
  const addSpec = (spec: string) => {
    if (
      spec.startsWith(".") ||
      spec.startsWith("/") ||
      spec.startsWith("@/") ||
      spec.startsWith("node:") ||
      spec === "react" ||
      spec.startsWith("react/") ||
      spec === "react-dom" ||
      spec.startsWith("react-dom/")
    ) {
      return;
    }
    if (spec.startsWith("@")) {
      const parts = spec.split("/");
      deps.add(parts.length >= 2 ? `${parts[0]}/${parts[1]}` : spec);
    } else {
      deps.add(spec.split("/")[0] ?? spec);
    }
  };
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      addSpec(node.moduleSpecifier.text);
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0]!)
    ) {
      addSpec(node.arguments[0]!.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return [...deps].sort((a, b) => a.localeCompare(b));
}

function extractAstAliasImports(code: string, fileName: string): string[] {
  const sf = ts.createSourceFile(fileName, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const specs = new Set<string>();
  for (const stmt of sf.statements) {
    if (
      (ts.isImportDeclaration(stmt) || ts.isExportDeclaration(stmt)) &&
      stmt.moduleSpecifier &&
      ts.isStringLiteral(stmt.moduleSpecifier)
    ) {
      const spec = stmt.moduleSpecifier.text;
      if (spec.startsWith("@/")) {
        specs.add(spec.slice(2));
      }
    }
  }
  return [...specs];
}

function readRegistryText(relPath: string): string {
  const fullPath = join(TONE_REGISTRY_DIR, relPath);
  expect(existsSync(fullPath), `Missing generated registry file: ${relPath}`).toBe(true);
  return readFileSync(fullPath, "utf-8");
}

function readRegistryJson<T>(fileName: string): T {
  return JSON.parse(readRegistryText(fileName)) as T;
}

function getTsxContent(itemName: (typeof TSX_REGISTRY_ITEMS)[number]): string {
  const doc = readRegistryJson<RegistryItemDoc>(`${itemName}.json`);
  const tsxFile = doc.files.find((f) => f.path.endsWith(".tsx"));
  expect(tsxFile, `${itemName}.json must contain a .tsx file`).toBeDefined();
  expect(typeof tsxFile?.content).toBe("string");
  return tsxFile?.content ?? "";
}

describe("Tone UI shadcn registry artifacts", () => {
  it("emits all expected JSON, llms.txt, and native export files under apps/web/public/r/tone/", () => {
    for (const fileName of EXPECTED_JSON_FILES) {
      const raw = readRegistryText(fileName);
      expect(raw.trim().length, `${fileName} must not be empty`).toBeGreaterThan(0);
      expect(() => JSON.parse(raw) as unknown, `${fileName} must be valid JSON`).not.toThrow();
    }

    const llmsTxt = readRegistryText("llms.txt");
    expect(llmsTxt).toContain("Tone UI");
    expect(llmsTxt.length).toBeGreaterThan(200);

    for (const nativeFile of NATIVE_FILES) {
      const content = readRegistryText(join("native", nativeFile));
      expect(content.trim().length, `native/${nativeFile} must not be empty`).toBeGreaterThan(0);
    }

    const allItem = readRegistryJson<RegistryItemDoc>("all.json");
    expect(allItem.dependencies).toEqual([
      "@base-ui/react",
      "@dnd-kit/react",
      "@floating-ui/react",
      "@internationalized/date",
      "@leeoniya/ufuzzy",
      "@number-flow/react",
      "@shikijs/langs",
      "@tanstack/react-form",
      "@tanstack/react-table",
      "@tanstack/react-virtual",
      "@tiptap/extension-placeholder",
      "@tiptap/react",
      "@tiptap/starter-kit",
      "@use-gesture/react",
      "@xyflow/react",
      "clsx",
      "culori",
      "d3-array",
      "d3-delaunay",
      "d3-scale",
      "d3-shape",
      "date-fns",
      "diff",
      "embla-carousel-react",
      "lucide-react",
      "motion",
      "react-dropzone",
      "react-resizable-panels",
      "shiki",
      "tailwind-merge",
      "tinykeys",
    ]);
    expect(allItem.registryDependencies).toEqual(
      expect.arrayContaining([
        expect.stringContaining("/r/tone/base.json"),
        expect.stringContaining("/r/tone/primitives.json"),
        expect.stringContaining("/r/tone/extensions.json"),
      ])
    );
  });

  it('starts every TSX registry item with `"use client";`, matches AST npm deps, and decouples L2–L4 slices from monolith bundles', () => {
    for (const itemName of TSX_REGISTRY_ITEMS) {
      const doc = readRegistryJson<RegistryItemDoc>(`${itemName}.json`);
      const content = getTsxContent(itemName);
      expect(
        content.startsWith('"use client";'),
        `${itemName}.json TSX file must start with "use client";`
      ).toBe(true);
      expect(content, `${itemName}.json must have zero @radix-ui references`).not.toContain(
        "@radix-ui"
      );
      expect(doc.dependencies ?? [], `${itemName}.json dependencies mismatch`).toEqual(
        extractAstExternalDeps(content, `${itemName}.tsx`)
      );
      for (const file of doc.files) {
        if (
          file.type === "registry:ui" ||
          file.type === "registry:lib" ||
          file.type === "registry:component"
        ) {
          expect(
            file.target,
            `${itemName}.json (${file.path}) must not hardcode target: "src/..."`
          ).toBeUndefined();
        }
      }
    }

    // All 14 modular slices must use atomic @/* imports and never depend on primitives.json / extensions.json
    for (const sliceName of MODULAR_SLICE_ITEMS) {
      const sliceDoc = readRegistryJson<RegistryItemDoc>(`${sliceName}.json`);
      const content = getTsxContent(sliceName);
      expect(content, `${sliceName}.json must not import ./primitives`).not.toMatch(
        /from\s+["']\.\/primitives["']/
      );
      expect(content, `${sliceName}.json must not import ./extensions`).not.toMatch(
        /from\s+["']\.\/extensions["']/
      );
      for (const dep of sliceDoc.registryDependencies ?? []) {
        expect(dep, `${sliceName}.json must not depend on primitives.json`).not.toMatch(
          /\/primitives\.json$/
        );
        expect(dep, `${sliceName}.json must not depend on extensions.json`).not.toMatch(
          /\/extensions\.json$/
        );
      }
    }

    // Blocks slice must wire atomic slice registryDependencies directly (zero primitives.json / extensions.json)
    const blocksDoc = readRegistryJson<RegistryItemDoc>("blocks.json");
    expect(blocksDoc.registryDependencies).toEqual(
      expect.arrayContaining([
        expect.stringContaining("/r/tone/base.json"),
        expect.stringContaining("/r/tone/shells.json"),
        expect.stringContaining("/r/tone/patterns.json"),
        expect.stringContaining("/r/tone/ai.json"),
        expect.stringContaining("/r/tone/ai-stream.json"),
        expect.stringContaining("/r/tone/data-grid.json"),
      ])
    );

    // utils.json must install to lib/tone-cn.ts so it never overwrites host lib/utils.ts
    const utilsDoc = readRegistryJson<RegistryItemDoc>("utils.json");
    expect(utilsDoc.files[0]?.path).toBe("lib/tone-cn.ts");
    expect(utilsDoc.files[0]?.target).toBeUndefined();
  });

  it("keeps base.json zero-dependency and maps shadcn --accent to a neutral hover/surface token", () => {
    const baseItem = readRegistryJson<RegistryItemDoc>("base.json");
    expect(baseItem.dependencies).toEqual([]);

    const tailwindFile = baseItem.files.find((f) => f.path.endsWith("tone-tailwind.css"));
    expect(tailwindFile?.content, "base.json must include tone-tailwind.css").toBeTruthy();
    const tailwindCss = tailwindFile?.content ?? "";

    // shadcn --accent must map to a neutral hover/surface variable, NOT functional blue --tone-accent
    expect(tailwindCss).not.toMatch(/--accent:\s*var\(--tone-accent\)/);
    expect(tailwindCss).toMatch(
      /--accent:\s*var\(--tone-(?:bg-hover|secondary|bg-selected|bg-muted)\)/
    );
    expect(tailwindCss).toMatch(/--accent-foreground:\s*var\(--tone-ink\)/);
    // Functional Tone accent must still be exposed for Tailwind consumers
    expect(tailwindCss).toMatch(/--color-tone-accent:\s*var\(--tone-accent\)/);

    const tokensFile = baseItem.files.find((f) => f.path.endsWith("tone-tokens.css"));
    expect(tokensFile?.content, "base.json must include tone-tokens.css").toBeTruthy();
    const tokensCss = tokensFile?.content ?? "";
    expect(tokensCss).toMatch(/@supports\s*\([^)]*backdrop-filter:/);
    expect(tokensCss).toMatch(/\[data-tone-surface="solid"\](?::is\([^)]*)?\.tone-glass-floating/);
    expect(tokensCss).toMatch(
      /\[data-tone-surface="solid"\](?::is\([^)]*)?\.tone-glass-pill-active/
    );
    expect(tokensCss).not.toContain(".tone-glass-vessel");
    expect(tokensCss).not.toContain(".tone-chrome-glass-bar");
  });

  it("enforces quality gates: zero transition-all, zero WebGL2/SVG-displacement bloat, lightweight glass slice, zero v9 ToneThemeKnobs, and canonical homepage", () => {
    for (const itemName of TSX_REGISTRY_ITEMS) {
      const content = getTsxContent(itemName);
      expect(content, `${itemName}.json must not contain transition-all`).not.toMatch(
        /\btransition-all\b/
      );
    }

    const primitivesCode = getTsxContent("primitives");
    const glassCode = getTsxContent("glass");
    const extensionsCode = getTsxContent("extensions");

    // Pure CSS glass architecture: zero WebGL2 shaders, zero SVG feDisplacementMap hacks, lightweight payload
    for (const [label, code] of [
      ["primitives.json", primitivesCode],
      ["glass.json", glassCode],
    ] as const) {
      expect(code, `${label} must not contain CriOS UA hacks`).not.toContain("CriOS");
      expect(code, `${label} must not ship WebGL2 shader engine`).not.toContain("webgl2");
      expect(code, `${label} must not ship SVG feDisplacementMap filters`).not.toContain(
        "feDisplacementMap"
      );
    }
    expect(readRegistryText("glass.json").length).toBeLessThan(60_000);

    // Zero v9 ToneThemeKnobs leftovers in extensions.json and manifest.json
    expect(extensionsCode).not.toContain("ToneThemeKnobs");
    expect(extensionsCode).not.toContain("TONE_ACCENT_PRESETS");

    const manifestRaw = readRegistryText("manifest.json");
    expect(manifestRaw).not.toContain("ToneThemeKnobs");

    const registryIndex = readRegistryJson<RegistryIndexDoc>("registry.json");
    expect(registryIndex.homepage).toBe("https://tonenote.chendahuang.com");
    expect(registryIndex.items.length).toBeGreaterThanOrEqual(100);
  });

  it("assigns modular installCommands in manifest.json for lightweight sub-packages", () => {
    const manifest = readRegistryJson<ManifestDoc>("manifest.json");
    const byName = new Map(manifest.components.map((entry) => [entry.name, entry]));

    const expectedModularMap: ReadonlyArray<[string, string]> = [
      ["ToneGlass", "glass.json"],
      ["ToneProgressiveBlur", "progressive-blur.json"],
      ["ToneSlideToConfirm", "slide-to-confirm.json"],
      ["ToneAvatar", "avatar.json"],
      ["ToneEmptyState", "empty-state.json"],
      ["ToneAnimatedIcon", "animated-icon.json"],
      ["ToneLineAreaChart", "line-area-chart.json"],
      ["ToneBreakdownBar", "breakdown-bar.json"],
      ["ToneComboChart", "combo-chart.json"],
      ["ToneChartCard", "chart-card.json"],
      ["ToneDesktopTitlebar", "desktop-titlebar.json"],
      ["ToneAppShell", "app-shell.json"],
      ["TonePageHeader", "page-header.json"],
      ["ToneSettingsSection", "settings-section.json"],
      ["ToneFilterBar", "filter-bar.json"],
      ["ToneSplitPane", "split-pane.json"],
      ["TonePropertyInspector", "property-inspector.json"],
      ["ToneKanbanBoard", "kanban-board.json"],
      ["ToneDiffViewer", "diff-viewer.json"],
      ["ToneArtifactCanvas", "artifact-canvas.json"],
      ["ToneAgentGraph", "agent-graph.json"],
      ["ToneFluidTray", "fluid-tray.json"],
      ["ToneDynamicPill", "dynamic-pill.json"],
      ["ToneSelectionToolbar", "selection-toolbar.json"],
      ["ToneEditorialHero", "editorial-hero.json"],
      ["ToneEditorialSection", "editorial-section.json"],
      ["ToneIndexedList", "indexed-list.json"],
      ["ToneFeatureStage", "feature-stage.json"],
      ["ToneDirectoryHeader", "directory-header.json"],
      ["ToneDirectoryBar", "directory-bar.json"],
      ["ToneShowcaseCard", "showcase-card.json"],
      ["ToneActionTile", "action-tile.json"],
      ["ToneMarquee", "marquee.json"],
      ["ToneSlashMenu", "slash-menu.json"],
      ["ToneAnnotationThread", "annotation-thread.json"],
      ["ToneStreamMarkdown", "stream-markdown.json"],
      ["ToneInlineReview", "inline-review.json"],
      ["ToneVirtualDataGrid", "virtual-data-grid.json"],
      ["ToneAuthGlassBlock", "auth-glass-block.json"],
      ["ToneSettingsWorkspaceBlock", "settings-workspace-block.json"],
      ["ToneAiWorkspaceBlock", "ai-workspace-block.json"],
      ["ToneAnalyticsDashboardBlock", "analytics-dashboard-block.json"],
      ["ToneEditorialPortalBlock", "editorial-portal-block.json"],
      ["ToneAgentStudioBlock", "agent-studio-block.json"],
      ["ToneIssueWorkspaceBlock", "issue-workspace-block.json"],
      ["ToneBillingTeamBlock", "billing-team-block.json"],
      ["ToneOnboardingWizardBlock", "onboarding-wizard-block.json"],
      ["ToneKnowledgeDocsBlock", "knowledge-docs-block.json"],
      ["ToneSplitButton", "split-button.json"],
      ["ToneInlineEdit", "inline-edit.json"],
      ["ToneTimePicker", "time-picker.json"],
      ["ToneProgressRing", "progress-ring.json"],
      ["ToneTreeSelect", "tree-select.json"],
      ["ToneLightbox", "lightbox.json"],
      ["ToneMentionInput", "mention-input.json"],
      ["ToneColorPicker", "color-picker.json"],
      ["ToneCallout", "callout.json"],
      ["ToneToc", "toc.json"],
      ["ToneRating", "rating.json"],
      ["ToneCarousel", "carousel.json"],
    ];

    expect(manifest.version).toBe(TONE_UI_VERSION);
    expect(manifest.components.length).toBeGreaterThanOrEqual(400);
    // Retired duplicate ToneActionButton / liquid-action-button must stay removed
    expect(byName.get("ToneActionButton")).toBeUndefined();
    expect(manifest.items["liquid-action-button"]).toBeUndefined();

    // Zero dangling "primitives" / "extensions" registryItems and 100% FK integrity with manifest.items + docs/*.md
    for (const comp of manifest.components) {
      expect(
        comp.registryItem,
        `${comp.name} must map to an atomic registryItem, not "${comp.registryItem}"`
      ).not.toBe("primitives");
      expect(
        manifest.items[comp.registryItem],
        `manifest.items missing "${comp.registryItem}" referenced by ${comp.name}`
      ).toBeDefined();
      expect(
        existsSync(join(TONE_REGISTRY_DIR, "docs", `${comp.registryItem}.md`)),
        `Missing AI doc docs/${comp.registryItem}.md for ${comp.name}`
      ).toBe(true);
    }

    // Alias & HTML pass-through AST props extraction (zero empty-props component regressions)
    for (const aliasName of ["Button", "Input", "Card", "Dialog", "RadioGroup", "ModelSwitcher"]) {
      const entry = byName.get(aliasName);
      expect(entry, `manifest.json missing alias ${aliasName}`).toBeDefined();
      expect(
        entry?.props.length ?? 0,
        `${aliasName} must inherit AST props from its target component`
      ).toBeGreaterThan(0);
    }
    const emptyPropComponents = manifest.components.filter(
      (c) => c.kind === "component" && c.props.length === 0
    );
    expect(
      emptyPropComponents.map((c) => c.name),
      "All manifest components should expose extracted AST props"
    ).toEqual([]);

    for (const [componentName, expectedPkgFile] of expectedModularMap) {
      const entry = byName.get(componentName);
      expect(entry, `manifest.json missing component ${componentName}`).toBeDefined();
      expect(
        entry?.installCommand,
        `${componentName} installCommand should reference ${expectedPkgFile}`
      ).toContain(`/r/tone/${expectedPkgFile}`);
    }

    // All 9 previously-primitives catalog components now point to atomic items
    const expectedSplitCoreMap: ReadonlyArray<[string, string]> = [
      ["ToneStatefulButton", "stateful-button.json"],
      ["ToneSidebarNav", "sidebar-nav.json"],
      ["ToneDataTable", "data-table.json"],
      ["ToneProse", "prose.json"],
      ["TonePromptComposer", "prompt-composer.json"],
      ["ToneChatMessage", "chat-message.json"],
      ["ToneToolTrace", "tool-trace.json"],
      ["ToneApprovalCard", "approval-card.json"],
      ["ToneModelSwitcher", "model-switcher.json"],
      ["ToneLocaleSwitcher", "locale-switcher.json"],
      ["ToneMotionRoot", "motion-root.json"],
      ["ToneMark", "mark.json"],
      ["ToneFloatingBar", "floating-bar.json"],
      ["ToneSoundProvider", "sound.json"],
      ["ToneDensityToggle", "density-toggle.json"],
    ];
    for (const [componentName, expectedPkgFile] of expectedSplitCoreMap) {
      const entry = byName.get(componentName);
      expect(entry, `manifest.json missing split component ${componentName}`).toBeDefined();
      expect(entry?.installCommand).toContain(`/r/tone/${expectedPkgFile}`);
    }
  });

  it("exports upgraded v1.0 SwiftUI, Jetpack Compose, and WeChat Mini Program native tokens", () => {
    const swift = readRegistryText("native/ToneTokens.swift");
    expect(swift).toContain("accessibilityReduceTransparency");
    expect(swift).toContain(".glassEffect");
    expect(swift).toContain("public enum ToneGlassTier");
    expect(swift).toContain("public struct ToneStageBackground");
    expect(swift).not.toContain("prismTop");
    expect(swift).toContain("public static let concentricDefault");
    expect(swift).toContain("public static func concentricRadius");
    expect(swift).toContain("public static let blurEdgeLg");
    expect(swift).toContain("public static let onAccent");
    expect(swift).toContain("public static let borderControl");
    expect(swift).toContain("public enum Craft");
    expect(swift).toContain("public enum ToneSound");

    const compose = readRegistryText("native/ToneTheme.kt");
    expect(compose).toContain("LocalToneColors");
    expect(compose).toContain("val onAccent: Color");
    expect(compose).toContain("val borderControl: Color");
    expect(compose).toContain("onTertiary = ToneTokens.LightColors.onAccent");
    expect(compose).toContain("ToneTypography");
    expect(compose).toContain("toneGlassSurface");
    expect(compose).toContain("enum class ToneGlassTier");
    expect(compose).toContain("fun Modifier.toneLiquidCanvas");
    expect(compose).toContain("fun Modifier.toneStageSurface");
    expect(compose).not.toContain("lightPrismTop");
    expect(compose).toContain("val concentricDefault");
    expect(compose).toContain("fun concentricRadius");
    expect(compose).toContain("val blurEdgeLg");
    expect(compose).toContain("object Craft");
    expect(compose).toContain("enum class ToneSoundKind");

    const wxss = readRegistryText("native/tone.wxss");
    expect(wxss).toContain("@supports");
    expect(wxss).toContain("--tone-ink-secondary:");
    expect(wxss).toContain("--tone-ink-faint:");
    expect(wxss).toContain("--tone-ink-on-accent:");
    expect(wxss).toContain("--tone-border-control:");
    expect(wxss).toContain("--tone-success-ink:");
    expect(wxss).toContain("--tone-danger-ink:");
    expect(wxss).toContain("--tone-glass-fill");
    expect(wxss).toContain(".tone-liquid-canvas");
    expect(wxss).toContain(".tone-stage");
    expect(wxss).toContain(".tone-optical-grid");
    expect(wxss).toContain(".tone-glass-bar");
    expect(wxss).toContain(".tone-glass-floating");
    expect(wxss).toContain(".tone-glass-pill-active");
    expect(wxss).not.toContain(".tone-glass-vessel");
    expect(wxss).not.toContain("--tone-glass-prism-top");
    expect(wxss).not.toContain("--tone-canvas-orb-a");
    expect(wxss).toContain("::before");
    expect(wxss).toContain(".tone-concentric-host");
    expect(wxss).toContain(".tone-radius-concentric");
    expect(wxss).toContain(".tone-precision-grid");
    expect(wxss).toContain(".tone-edge-blur-top");
    expect(wxss).toContain(".tone-edge-blur-bottom");
    expect(wxss).not.toContain(".tone-progressive-blur-top");
    expect(wxss).not.toContain(".tone-progressive-blur-bottom");

    const flutter = readRegistryText("native/ToneTokens.dart");
    expect(flutter).toContain("Color(0xFFFFFFFF)");
    expect(flutter).toContain("Color(0xFF0A0A0B)");
    expect(flutter).toContain("ToneColorsExtension");
    expect(flutter).toContain("ContinuousRectangleBorder");

    const rn = readRegistryText("native/ToneTokens.rn.ts");
    expect(rn).toContain('bg: "#ffffff"');
    expect(rn).toContain('bg: "#0a0a0b"');
    expect(rn).toContain("toneNativeWindVars");
    expect(rn).toContain("getToneTheme");
    expect(rn).toContain('borderCurve: "continuous"');

    const ark = readRegistryText("native/ToneTokens.ets");
    expect(ark).toContain("bg: '#FFFFFF'");
    expect(ark).toContain("bg: '#0A0A0B'");
    expect(ark).toContain("ToneRadii");
    expect(ark).toContain("HarmonyOS Sans");
  });

  it("strictly compiles all atomic registry items and modular slices with @/* mapping and verifies per-item transitive dependency closures", () => {
    const tmpDir = realpathSync(mkdtempSync(join(tmpdir(), "tone-registry-tsc-")));
    try {
      symlinkSync(WEB_NODE_MODULES, join(tmpDir, "node_modules"), "dir");

      const registryIndex = readRegistryJson<RegistryIndexDoc>("registry.json");
      const allItemDocs = new Map<string, RegistryItemDoc>();
      const singleUiComponentItems: string[] = [];

      for (const entry of registryIndex.items) {
        const doc = readRegistryJson<RegistryItemDoc>(`${entry.name}.json`);
        allItemDocs.set(entry.name, doc);
        if (
          entry.type === "registry:ui" &&
          entry.files.some((f) => f.path.startsWith("components/ui/"))
        ) {
          singleUiComponentItems.push(entry.name);
        }
      }

      expect(singleUiComponentItems.length).toBeGreaterThanOrEqual(100);
      for (const newItem of [...NEW_WAVE1_UI_COMPONENT_ITEMS, ...SPLIT_CORE_UI_ITEMS]) {
        expect(
          singleUiComponentItems,
          `registry.json missing atomic UI item: ${newItem}`
        ).toContain(newItem);
      }

      // Per-item transitive dependency closure check: every @/* import/re-export in every item
      // must be satisfied strictly by that item's own transitive registryDependencies closure.
      for (const [itemName, doc] of allItemDocs) {
        const closurePaths = new Set<string>();
        const visited = new Set<string>();
        const walk = (name: string) => {
          if (visited.has(name)) return;
          visited.add(name);
          const cur = allItemDocs.get(name);
          if (!cur) return;
          for (const f of cur.files) {
            closurePaths.add(f.path.replace(/\.(?:tsx?|mts|cts)$/, ""));
          }
          for (const dep of cur.registryDependencies ?? []) {
            const m = dep.match(/\/r\/tone\/([a-z0-9_-]+)\.json$/i);
            if (m) walk(m[1]!);
          }
        };
        walk(itemName);

        for (const f of doc.files) {
          if (
            (!f.path.endsWith(".ts") && !f.path.endsWith(".tsx")) ||
            typeof f.content !== "string"
          ) {
            continue;
          }
          for (const aliasTarget of extractAstAliasImports(f.content, f.path)) {
            expect(
              closurePaths.has(aliasTarget),
              `${itemName}.json (${f.path}) imports "@/${aliasTarget}" which is NOT covered by its transitive registryDependencies`
            ).toBe(true);
          }
        }
      }

      // Write all TS/TSX registry items to tmpDir and compile strictly with @/* path mapping
      const entryFiles: string[] = [];
      const singleUiSet = new Set(singleUiComponentItems);
      for (const [itemName, doc] of allItemDocs) {
        for (const file of doc.files) {
          if (typeof file.content !== "string") continue;
          if (singleUiSet.has(itemName)) {
            expect(
              file.content.startsWith('"use client";'),
              `${itemName}.json must start with "use client";`
            ).toBe(true);
            expect(file.content, `${itemName}.json must not contain transition-all`).not.toMatch(
              /\btransition-all\b/
            );
            expect(file.content, `${itemName}.json must not reference @radix-ui`).not.toContain(
              "@radix-ui"
            );
            expect(doc.dependencies ?? [], `${itemName}.json dependencies mismatch`).toEqual(
              extractAstExternalDeps(file.content, file.path)
            );
          }
          if (!file.path.endsWith(".ts") && !file.path.endsWith(".tsx")) continue;
          const outPath = join(tmpDir, file.path);
          mkdirSync(dirname(outPath), { recursive: true });
          writeFileSync(outPath, file.content, "utf-8");
          entryFiles.push(outPath);
        }
      }

      expect(entryFiles.length).toBeGreaterThanOrEqual(
        SINGLE_UI_LIB_ITEMS.length + TSX_REGISTRY_ITEMS.length + singleUiComponentItems.length
      );

      const compilerOptions: ts.CompilerOptions = {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        jsx: ts.JsxEmit.ReactJSX,
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        esModuleInterop: true,
        isolatedModules: true,
        baseUrl: tmpDir,
        paths: {
          "@/*": ["./*"],
        },
        lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
        typeRoots: [join(tmpDir, "node_modules/@types")],
      };

      const program = ts.createProgram(entryFiles, compilerOptions);
      const diagnostics = ts.getPreEmitDiagnostics(program);

      const formatted = diagnostics.map((diag) => {
        const message = ts.flattenDiagnosticMessageText(diag.messageText, "\n");
        if (diag.file && diag.start !== undefined) {
          const { line, character } = diag.file.getLineAndCharacterOfPosition(diag.start);
          const relFile = diag.file.fileName.replace(`${tmpDir}/`, "");
          return `${relFile}:${line + 1}:${character + 1} TS${diag.code}: ${message}`;
        }
        return `TS${diag.code}: ${message}`;
      });

      expect(formatted, `Registry TS diagnostics:\n${formatted.join("\n")}`).toEqual([]);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  }, 90_000);

  it("enforces universal Apple G² corner-shape, zero hardcoded 10–39px radii, and zero rectangular pill regressions", () => {
    const baseItem = readRegistryJson<RegistryItemDoc>("base.json");
    const tokensCss = baseItem.files.find((f) => f.path.endsWith("tone-tokens.css"))?.content ?? "";

    // 1. Scoped Apple G² superellipse(1.75) + optical --tone-g2-scale compensation & capsule rules
    expect(tokensCss).toMatch(/@supports\s*\(corner-shape:\s*squircle\)/);
    expect(tokensCss).toMatch(/--tone-g2-scale:\s*1\.55/);
    expect(tokensCss).toMatch(/--tone-radius-md:\s*calc\(10px\s*\*\s*var\(--tone-g2-scale\)\)/);
    expect(tokensCss).toMatch(
      /--tone-radius-concentric:[\s\S]*?var\(--tone-parent-pad,\s*6px\)\s*\*\s*var\(--tone-g2-scale,\s*1\)/
    );
    expect(tokensCss).toMatch(
      /\[class\*="tone-radius-pill"\][\s\S]*?corner-shape:\s*superellipse\(1\.06\)/
    );
    expect(tokensCss).toMatch(
      /:where\(\[class\*="tone-"\],\s*\[class\*="rounded-"\][^)]*\)[\s\S]*?corner-shape:\s*var\(--tone-corner-shape,\s*superellipse\(1\.75\)\)/
    );
    const cornerSupportStart = tokensCss.indexOf("@supports (corner-shape: squircle)");
    const cornerSupportEnd = tokensCss.indexOf("/* High-Contrast", cornerSupportStart);
    const cornerSupportBlock = tokensCss.slice(
      cornerSupportStart,
      cornerSupportEnd > cornerSupportStart ? cornerSupportEnd : undefined
    );
    // Strictly circular & droplet capsule elements preserve true round arcs; retired .tone-floating-bar stays purged
    expect(cornerSupportBlock).toContain(".tone-glass-pill-active");
    expect(cornerSupportBlock).toContain(".tone-tabs-trigger");
    expect(cornerSupportBlock).toContain(".tone-segmented-item");
    expect(cornerSupportBlock).toContain(".tone-pagination-item");
    expect(cornerSupportBlock).not.toContain(".tone-floating-bar");
    expect(cornerSupportBlock).not.toContain(".tone-glass-vessel");

    // 2. Zero raw Tailwind rectangular radii (rounded-{xs..3xl} or rounded-[Npx|Nrem]) in any shipped TSX registry item
    const rawTailwindRadiusRe =
      /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled|group-hover|peer-checked):)*rounded-(?:(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-)?(?:xs|sm|md|lg|xl|2xl|3xl|\[(?!0(?:px|rem)?\])\d+(?:\.\d+)?(?:px|rem)\])(?=$|[\s"'`,;)])/;
    for (const itemName of TSX_REGISTRY_ITEMS) {
      const content = getTsxContent(itemName);
      expect(
        content,
        `${itemName}.json must use --tone-radius-* tokens instead of raw Tailwind radii`
      ).not.toMatch(rawTailwindRadiusRe);
    }

    // 3. Zero rounded-full or --tone-radius-pill on core rectangular interactive UI items
    const strictRectangularUiItems = [
      "button",
      "button-group",
      "dialog",
      "input",
      "menubar",
      "select",
      "toggle",
      "toggle-group",
      "toolbar",
      "tooltip",
    ];
    for (const uiName of strictRectangularUiItems) {
      const item = readRegistryJson<RegistryItemDoc>(`${uiName}.json`);
      const code = item.files.map((f) => f.content).join("\n");
      expect(code, `${uiName}.json must not use rounded-full`).not.toMatch(
        /\brounded(?:-[trblxy]{1,2})?-full\b/
      );
      expect(code, `${uiName}.json must not use --tone-radius-pill`).not.toContain(
        "--tone-radius-pill"
      );
    }

    // segmented-control locks exclusively to zero-track liquid glass pill capsules (no rectangular or solid backdoors)
    const segCode = readRegistryJson<RegistryItemDoc>("segmented-control.json")
      .files.map((f) => f.content)
      .join("\n");
    expect(segCode).toContain("rounded-[var(--tone-radius-pill)]");
    expect(segCode).toContain("tone-glass-pill-active");
    expect(segCode).not.toContain('appearance?: "glass" | "solid"');
    expect(segCode).not.toContain('rounded?: "default" | "pill"');
    expect(segCode).not.toMatch(/\brounded(?:-[trblxy]{1,2})?-full\b/);

    // Core component family single-aesthetic locks on generated standalone JSONs
    const cardCode = readRegistryJson<RegistryItemDoc>("card.json")
      .files.map((f) => f.content)
      .join("\n");
    expect(cardCode).toContain('data-slot="card"');
    expect(cardCode).toContain("tone-card");
    expect(cardCode).not.toContain("tone-glass-vessel");

    const selectCode = readRegistryJson<RegistryItemDoc>("select.json")
      .files.map((f) => f.content)
      .join("\n");
    expect(selectCode).toContain("tone-field-surface");
    expect(selectCode).not.toContain("tone-glass-lens");

    const badgeCode = readRegistryJson<RegistryItemDoc>("badge.json")
      .files.map((f) => f.content)
      .join("\n");
    expect(badgeCode).toContain('data-slot="badge"');
    expect(badgeCode).not.toContain("ToneBadgeVariant");

    // Also guard split-button against directional rounded-l-full / rounded-r-full
    const splitBtnCode = readRegistryJson<RegistryItemDoc>("split-button.json")
      .files.map((f) => f.content)
      .join("\n");
    expect(splitBtnCode).not.toMatch(/\brounded-[trblxy]{1,2}-full\b/);
  });

  it("keeps runtime.json zero-dependency and decouples button/card from portal & glass bloat", () => {
    const runtimeItem = readRegistryJson<RegistryItemDoc>("runtime.json");
    expect(runtimeItem.dependencies ?? []).toEqual([]);

    const collectTransitive = (start: string) => {
      const items = new Set<string>();
      const npmDeps = new Set<string>();
      const stack = [start];
      while (stack.length > 0) {
        const cur = stack.pop()!;
        if (items.has(cur)) continue;
        items.add(cur);
        const doc = readRegistryJson<RegistryItemDoc>(`${cur}.json`);
        for (const d of doc.dependencies ?? []) npmDeps.add(d);
        for (const rd of doc.registryDependencies ?? []) {
          const m = rd.match(/\/([^/]+)\.json$/);
          if (m?.[1]) stack.push(m[1]);
        }
      }
      return { items, npmDeps };
    };

    const btn = collectTransitive("button");
    expect(btn.items.has("runtime")).toBe(true);
    expect(btn.items.has("portal")).toBe(false);
    expect(btn.items.has("glass")).toBe(false);
    expect(btn.npmDeps.has("@floating-ui/react")).toBe(false);
    expect(btn.npmDeps.has("tinykeys")).toBe(false);
    expect(btn.npmDeps.has("@base-ui/react")).toBe(false);

    const card = collectTransitive("card");
    expect(card.items.has("portal")).toBe(false);
    expect(card.items.has("glass")).toBe(false);
    expect([...card.npmDeps].sort()).toEqual(["clsx", "tailwind-merge"]);

    // AST-extracted standalone kit components never pull full-slice heavy deps
    const diffViewer = collectTransitive("diff-viewer");
    expect(diffViewer.items.has("ai")).toBe(false);
    expect(diffViewer.npmDeps.has("@xyflow/react")).toBe(false);
    expect(diffViewer.npmDeps.has("shiki")).toBe(false);

    const lineChart = collectTransitive("line-area-chart");
    expect(lineChart.items.has("charts")).toBe(false);
    expect(lineChart.npmDeps.has("@number-flow/react")).toBe(false);
  });

  it("compiles all published CSS packs and Vue registry CSS cleanly under Tailwind CSS v4", async () => {
    const cssTargets: Array<{ label: string; content: string }> = [
      "apps/web/public/packs/tone/tokens.css",
      "apps/web/public/packs/tone/tone.css",
      "apps/web/public/packs/tone/tone.min.css",
      "apps/web/public/packs/tone/tailwind-v4.css",
      "apps/web/public/packs/tone/shadcn-theme.css",
      "apps/web/public/packs/tone/bridges/vitepress.css",
      "apps/web/public/packs/tone/bridges/starlight.css",
      "apps/web/public/packs/tone/bridges/fumadocs.css",
      "packages/css/dist/components.css",
      "packages/css/dist/tone.css",
      "packages/css/dist/tone.min.css",
      "packages/css/dist/bridges/vitepress.css",
      "packages/css/dist/bridges/starlight.css",
      "packages/css/dist/bridges/fumadocs.css",
    ].map((rel) => ({
      label: rel,
      content: readFileSync(join(REPO_ROOT, rel), "utf-8"),
    }));

    const vueBase = JSON.parse(
      readFileSync(join(REPO_ROOT, "apps/web/public/r/tone-vue/base.json"), "utf-8")
    ) as { files: Array<{ path: string; content: string }> };
    const vueToneCss = vueBase.files.find((f) => f.path === "styles/tone.css")?.content ?? "";
    const vueTwBridge =
      vueBase.files.find((f) => f.path === "styles/tone-tailwind.css")?.content ?? "";
    expect(vueToneCss.length).toBeGreaterThan(0);
    expect(vueTwBridge.length).toBeGreaterThan(0);
    cssTargets.push({ label: "r/tone-vue/base.json -> styles/tone.css", content: vueToneCss });
    cssTargets.push({
      label: "r/tone-vue/base.json -> styles/tone-tailwind.css",
      content: vueTwBridge,
    });

    for (const rel of [
      "apps/web/public/r/tone/fonts-harmony.json",
      "apps/web/public/r/tone/fonts-oppo.json",
      "apps/web/public/r/tone/fonts-system.json",
      "apps/web/public/r/tone/themes/terracotta.json",
    ]) {
      const doc = JSON.parse(readFileSync(join(REPO_ROOT, rel), "utf-8")) as {
        files: Array<{ path: string; content: string }>;
      };
      const css = doc.files.find((f) => f.path.endsWith(".css"))?.content ?? "";
      expect(css.length).toBeGreaterThan(0);
      cssTargets.push({ label: rel, content: css });
    }

    for (const target of cssTargets) {
      await expect(
        compileTailwindV4(target.content, {
          loadStylesheet: async (id, base) => ({ content: "", base, path: id }),
        }),
        `Tailwind CSS v4 failed to compile ${target.label}`
      ).resolves.toBeDefined();
    }

    // Verify Tailwind CSS v4 layer(components) integration keeps tone.* strictly below @layer utilities
    const twIndexPath = join(WEB_NODE_MODULES, "tailwindcss/index.css");
    const layeredCompiled = await compileTailwindV4(
      `@import "tailwindcss";\n@import "./tone.css" layer(components);\n@import "./tone-tailwind.css";`,
      {
        base: REPO_ROOT,
        loadStylesheet: async (id, base) => {
          if (id === "tailwindcss") {
            return {
              content: readFileSync(twIndexPath, "utf-8"),
              base: dirname(twIndexPath),
              path: "index.css",
            };
          }
          if (id === "./tone.css") return { content: vueToneCss, base, path: id };
          if (id === "./tone-tailwind.css") return { content: vueTwBridge, base, path: id };
          const resolved = resolve(base, id);
          return {
            content: existsSync(resolved) ? readFileSync(resolved, "utf-8") : "",
            base: dirname(resolved),
            path: resolved,
          };
        },
      }
    );
    const builtCss = layeredCompiled.build(["p-4", "rounded-lg", "bg-background"]);
    expect(builtCss).toContain("@layer theme, base, components, utilities;");
    expect(builtCss).toMatch(/@layer components\s*\{\s*@layer tone\.tokens,/);
  });
});
