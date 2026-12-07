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
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const REPO_ROOT = resolve(import.meta.dirname, "../../../..");
const TONE_REGISTRY_DIR = join(REPO_ROOT, "apps/web/public/_r/tone");
const WEB_NODE_MODULES = join(REPO_ROOT, "apps/web/node_modules");

const EXPECTED_JSON_FILES = [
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
] as const;

const TSX_REGISTRY_ITEMS = [
  "primitives",
  "extensions",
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

const SINGLE_UI_LIB_ITEMS = ["utils", "portal", "format", "motion"] as const;

const NATIVE_FILES = ["ToneTokens.swift", "ToneTheme.kt", "tone.wxss"] as const;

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
  components: ManifestComponentEntry[];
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

describe("Tone UI v12 shadcn registry artifacts", () => {
  it("emits all expected JSON, llms.txt, and native export files under apps/web/public/_r/tone/", () => {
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
    expect(allItem.dependencies).toEqual(["@base-ui/react", "lucide-react", "motion"]);
    expect(allItem.registryDependencies).toEqual(
      expect.arrayContaining([
        expect.stringContaining("/r/tone/base.json"),
        expect.stringContaining("/r/tone/primitives.json"),
        expect.stringContaining("/r/tone/extensions.json"),
      ])
    );
  });

  it('starts every TSX registry item with `"use client";` and declares accurate dependencies', () => {
    const expectedDeps: Record<(typeof TSX_REGISTRY_ITEMS)[number], string[]> = {
      primitives: ["@base-ui/react", "lucide-react", "motion"],
      extensions: ["lucide-react", "motion"],
      glass: ["@base-ui/react"],
      "glass-liquid": [],
      avatar: [],
      "empty-state": [],
      icons: ["motion"],
      charts: ["motion"],
      mobile: ["lucide-react", "motion"],
      shells: ["lucide-react"],
      patterns: ["lucide-react", "motion"],
      ai: ["lucide-react", "motion"],
      fluid: ["lucide-react", "motion"],
      editorial: ["lucide-react"],
      "ai-stream": ["lucide-react", "motion", "streamdown"],
      "data-grid": ["@tanstack/react-table", "@tanstack/react-virtual", "lucide-react"],
      blocks: ["lucide-react"],
    };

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
        expectedDeps[itemName]
      );
    }

    // Blocks slice must wire registryDependencies across base, primitives, extensions, ai-stream, data-grid
    const blocksDoc = readRegistryJson<RegistryItemDoc>("blocks.json");
    expect(blocksDoc.registryDependencies).toEqual(
      expect.arrayContaining([
        expect.stringContaining("/r/tone/base.json"),
        expect.stringContaining("/r/tone/primitives.json"),
        expect.stringContaining("/r/tone/extensions.json"),
        expect.stringContaining("/r/tone/ai-stream.json"),
        expect.stringContaining("/r/tone/data-grid.json"),
      ])
    );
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
    expect(tokensCss).toContain('[data-tone-surface="solid"].tone-glass');
  });

  it("enforces v12 quality gates: zero transition-all, safe SVG backdrop UA/a11y check, zero v9 ToneThemeKnobs, and canonical homepage", () => {
    for (const itemName of TSX_REGISTRY_ITEMS) {
      const content = getTsxContent(itemName);
      expect(content, `${itemName}.json must not contain transition-all`).not.toMatch(
        /\btransition-all\b/
      );
    }

    const primitivesCode = getTsxContent("primitives");
    const glassCode = getTsxContent("glass");
    const extensionsCode = getTsxContent("extensions");

    // Zero CriOS in SVG backdrop UA detection (iOS Chrome is WebKit, never Chromium)
    for (const [label, code] of [
      ["primitives.json", primitivesCode],
      ["glass.json", glassCode],
    ] as const) {
      expect(code, `${label} must not contain CriOS in SVG backdrop UA detection`).not.toContain(
        "CriOS"
      );
      const helperMatch = code.match(
        /function isChromiumSvgBackdropSupported\(\): boolean \{[\s\S]*?\n\}/
      );
      const restrictedMatch = code.match(
        /function isGlassOpticsRestricted\(\): boolean \{[\s\S]*?\n\}/
      );
      const fnMatch = code.match(/function canUseToneSvgBackdrop\(\): boolean \{[\s\S]*?\n\}/);
      expect(fnMatch, `${label} must define canUseToneSvgBackdrop()`).not.toBeNull();
      const combinedTs = [helperMatch?.[0] ?? "", restrictedMatch?.[0] ?? "", fnMatch?.[0] ?? ""]
        .filter(Boolean)
        .join("\n");

      // Behaviorally evaluate the extracted UA detector against iOS Chrome vs Desktop Chrome
      const jsFnSource = ts.transpileModule(combinedTs, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None },
      }).outputText;
      const runWithUa = (
        userAgent: string,
        opts: {
          reducedTransparency?: boolean;
          prefersContrast?: boolean;
          forcedColors?: boolean;
          platform?: string;
          maxTouchPoints?: number;
        } = {}
      ): boolean =>
        Boolean(
          runInNewContext(`${jsFnSource}\ncanUseToneSvgBackdrop();`, {
            window: {
              matchMedia: (query: string) => ({
                matches:
                  (query.includes("prefers-reduced-transparency") &&
                    Boolean(opts.reducedTransparency)) ||
                  (query.includes("prefers-contrast") && Boolean(opts.prefersContrast)) ||
                  (query.includes("forced-colors") && Boolean(opts.forcedColors)),
              }),
            },
            navigator: {
              userAgent,
              platform: opts.platform ?? "MacIntel",
              maxTouchPoints: opts.maxTouchPoints ?? 0,
            },
          })
        );

      expect(
        runWithUa(
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.0.0 Mobile/15E148 Safari/604.1",
          { platform: "iPhone", maxTouchPoints: 5 }
        ),
        `${label} must disable SVG backdrop on iOS Chrome (CriOS)`
      ).toBe(false);
      expect(
        runWithUa(
          "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.0.0 Mobile/15E148 Safari/604.1",
          { platform: "iPad", maxTouchPoints: 5 }
        ),
        `${label} must disable SVG backdrop on iPadOS CriOS`
      ).toBe(false);
      expect(
        runWithUa(
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          { platform: "MacIntel", maxTouchPoints: 5 }
        ),
        `${label} must disable SVG backdrop on iPadOS desktop-mode WebKit`
      ).toBe(false);
      expect(
        runWithUa(
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        ),
        `${label} must allow SVG backdrop on desktop Chromium`
      ).toBe(true);
      expect(
        runWithUa(
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          { reducedTransparency: true }
        ),
        `${label} must respect prefers-reduced-transparency`
      ).toBe(false);
      expect(
        runWithUa(
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          { prefersContrast: true }
        ),
        `${label} must respect prefers-contrast: more`
      ).toBe(false);
      expect(
        runWithUa(
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          { forcedColors: true }
        ),
        `${label} must respect forced-colors: active`
      ).toBe(false);
    }

    // Zero v9 ToneThemeKnobs leftovers in extensions.json and manifest.json
    expect(extensionsCode).not.toContain("ToneThemeKnobs");
    expect(extensionsCode).not.toContain("TONE_ACCENT_PRESETS");

    const manifestRaw = readRegistryText("manifest.json");
    expect(manifestRaw).not.toContain("ToneThemeKnobs");

    const registryIndex = readRegistryJson<RegistryIndexDoc>("registry.json");
    expect(registryIndex.homepage).toBe("https://tonenote.chendahuang.com");
    expect(registryIndex.items.length).toBeGreaterThanOrEqual(101);
  });

  it("assigns modular installCommands in manifest.json for lightweight sub-packages", () => {
    const manifest = readRegistryJson<ManifestDoc>("manifest.json");
    const byName = new Map(manifest.components.map((entry) => [entry.name, entry]));

    const expectedModularMap: ReadonlyArray<[string, string]> = [
      ["ToneGlass", "glass.json"],
      ["ToneProgressiveBlur", "glass.json"],
      ["ToneLiquidLayer", "glass.json"],
      ["ToneLiquidLens", "glass.json"],
      ["ToneLiquidSurface", "glass.json"],
      ["ToneLiquidActionButton", "glass.json"],
      ["ToneSlideToConfirm", "glass.json"],
      ["ToneAvatar", "avatar.json"],
      ["ToneEmptyState", "empty-state.json"],
      ["ToneAnimatedIcon", "icons.json"],
      ["ToneLineAreaChart", "charts.json"],
      ["ToneBreakdownBar", "charts.json"],
      ["ToneComboChart", "charts.json"],
      ["ToneChartCard", "charts.json"],
      ["ToneDesktopTitlebar", "mobile.json"],
      ["ToneAppShell", "shells.json"],
      ["TonePageHeader", "shells.json"],
      ["ToneSettingsSection", "shells.json"],
      ["ToneFilterBar", "patterns.json"],
      ["ToneSplitPane", "patterns.json"],
      ["TonePropertyInspector", "patterns.json"],
      ["ToneKanbanBoard", "patterns.json"],
      ["ToneDiffViewer", "ai.json"],
      ["ToneArtifactCanvas", "ai.json"],
      ["ToneAgentGraph", "ai.json"],
      ["ToneFluidTray", "fluid.json"],
      ["ToneDynamicPill", "fluid.json"],
      ["ToneSelectionToolbar", "fluid.json"],
      ["ToneEditorialHero", "editorial.json"],
      ["ToneEditorialSection", "editorial.json"],
      ["ToneIndexedList", "editorial.json"],
      ["ToneFeatureStage", "editorial.json"],
      ["ToneDirectoryHeader", "editorial.json"],
      ["ToneDirectoryBar", "editorial.json"],
      ["ToneShowcaseCard", "editorial.json"],
      ["ToneActionTile", "editorial.json"],
      ["ToneMarquee", "editorial.json"],
      ["ToneSlashMenu", "editorial.json"],
      ["ToneAnnotationThread", "editorial.json"],
      ["ToneStreamMarkdown", "ai-stream.json"],
      ["ToneInlineReview", "ai-stream.json"],
      ["ToneVirtualDataGrid", "data-grid.json"],
      ["ToneAuthGlassBlock", "blocks.json"],
      ["ToneSettingsWorkspaceBlock", "blocks.json"],
      ["ToneAiWorkspaceBlock", "blocks.json"],
      ["ToneAnalyticsDashboardBlock", "blocks.json"],
      ["ToneEditorialPortalBlock", "blocks.json"],
      ["ToneAgentStudioBlock", "blocks.json"],
      ["ToneIssueWorkspaceBlock", "blocks.json"],
      ["ToneBillingTeamBlock", "blocks.json"],
      ["ToneOnboardingWizardBlock", "blocks.json"],
      ["ToneKnowledgeDocsBlock", "blocks.json"],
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

    expect(manifest.version).toBe("12.0.0");
    expect(manifest.components.length).toBeGreaterThanOrEqual(400);

    for (const [componentName, expectedPkgFile] of expectedModularMap) {
      const entry = byName.get(componentName);
      expect(entry, `manifest.json missing component ${componentName}`).toBeDefined();
      expect(
        entry?.installCommand,
        `${componentName} installCommand should reference ${expectedPkgFile}`
      ).toContain(`/r/tone/${expectedPkgFile}`);
    }
  });

  it("exports upgraded v12.0 SwiftUI, Jetpack Compose, and WeChat Mini Program native tokens", () => {
    const swift = readRegistryText("native/ToneTokens.swift");
    expect(swift).toContain("accessibilityReduceTransparency");
    expect(swift).toContain(".glassEffect");
    expect(swift).toContain("public enum ToneLiquidPreset");
    expect(swift).toContain("public enum ToneGlassTier");
    expect(swift).toContain("public struct ToneLiquidCanvasBackground");
    expect(swift).toContain("public struct ToneStageBackground");
    expect(swift).not.toContain("prismTop");
    expect(swift).toContain("public static let concentricDefault");
    expect(swift).toContain("public static func concentricRadius");
    expect(swift).toContain("public static let blurEdgeLg");
    expect(swift).toContain("public enum Craft");
    expect(swift).toContain("public enum ToneSound");

    const compose = readRegistryText("native/ToneTheme.kt");
    expect(compose).toContain("LocalToneColors");
    expect(compose).toContain("ToneTypography");
    expect(compose).toContain("toneGlassSurface");
    expect(compose).toContain("enum class ToneLiquidPreset");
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
    expect(wxss).toContain("--tone-glass-fill");
    expect(wxss).toContain(".tone-liquid-canvas");
    expect(wxss).toContain(".tone-stage");
    expect(wxss).toContain(".tone-optical-grid");
    expect(wxss).toContain(".tone-glass-substrate");
    expect(wxss).toContain(".tone-glass-vessel");
    expect(wxss).toContain(".tone-glass-lens");
    expect(wxss).toContain(".tone-glass-floating");
    expect(wxss).not.toContain("--tone-glass-prism-top");
    expect(wxss).not.toContain("--tone-canvas-orb-a");
    expect(wxss).toContain("::before");
    expect(wxss).toContain(".tone-concentric-host");
    expect(wxss).toContain(".tone-radius-concentric");
    expect(wxss).toContain(".tone-precision-grid");
    expect(wxss).toContain(".tone-progressive-blur-top");
    expect(wxss).toContain(".tone-progressive-blur-bottom");
  });

  it("strictly compiles all 17 extracted TSX registry items via TypeScript with 0 diagnostics", () => {
    const tmpDir = realpathSync(mkdtempSync(join(tmpdir(), "tone-registry-tsc-")));
    try {
      symlinkSync(WEB_NODE_MODULES, join(tmpDir, "node_modules"), "dir");

      const entryFiles: string[] = [];
      for (const itemName of TSX_REGISTRY_ITEMS) {
        const doc = readRegistryJson<RegistryItemDoc>(`${itemName}.json`);
        for (const file of doc.files) {
          if (!file.path.endsWith(".tsx") || typeof file.content !== "string") continue;
          const outPath = join(tmpDir, file.path);
          mkdirSync(dirname(outPath), { recursive: true });
          writeFileSync(outPath, file.content, "utf-8");
          entryFiles.push(outPath);
        }
      }

      expect(entryFiles).toHaveLength(TSX_REGISTRY_ITEMS.length);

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

      expect(formatted, `TypeScript diagnostics:\n${formatted.join("\n")}`).toEqual([]);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  }, 30_000);

  it("emits all 79+ single-component UI JSON items and strictly compiles them with @/* path mapping", () => {
    const tmpDir = realpathSync(mkdtempSync(join(tmpdir(), "tone-single-ui-tsc-")));
    try {
      symlinkSync(WEB_NODE_MODULES, join(tmpDir, "node_modules"), "dir");

      const registryIndex = readRegistryJson<RegistryIndexDoc>("registry.json");
      const modularUiPrereqs = ["glass", "icons", "avatar", "empty-state"] as const;
      const singleUiComponentItems = registryIndex.items
        .filter(
          (item) =>
            item.type === "registry:ui" &&
            item.files.some((f) => f.path.startsWith("components/ui/"))
        )
        .map((item) => item.name);

      expect(singleUiComponentItems.length).toBeGreaterThanOrEqual(79);
      for (const newItem of NEW_WAVE1_UI_COMPONENT_ITEMS) {
        expect(
          singleUiComponentItems,
          `registry.json missing new Wave 1 atomic UI item: ${newItem}`
        ).toContain(newItem);
      }

      const entryFiles: string[] = [];
      const allSingleItems = [
        ...SINGLE_UI_LIB_ITEMS,
        ...modularUiPrereqs,
        ...singleUiComponentItems,
      ];
      const singleUiSet = new Set(singleUiComponentItems);

      for (const itemName of allSingleItems) {
        const raw = readRegistryText(`${itemName}.json`);
        expect(raw.trim().length, `${itemName}.json must not be empty`).toBeGreaterThan(0);
        const doc = JSON.parse(raw) as RegistryItemDoc;
        expect(doc.name).toBe(itemName);
        expect(doc.files.length, `${itemName}.json must contain at least one file`).toBeGreaterThan(
          0
        );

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
          }
          if (!file.path.endsWith(".ts") && !file.path.endsWith(".tsx")) continue;
          const outPath = join(tmpDir, file.path);
          mkdirSync(dirname(outPath), { recursive: true });
          writeFileSync(outPath, file.content, "utf-8");
          entryFiles.push(outPath);
        }
      }

      expect(entryFiles.length).toBeGreaterThanOrEqual(allSingleItems.length);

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

      expect(formatted, `Single-component TS diagnostics:\n${formatted.join("\n")}`).toEqual([]);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  }, 30_000);
});
