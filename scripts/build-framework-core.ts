import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import * as esbuild from "esbuild";
import { TONE_UI_VERSION } from "../packages/core/src/types.ts";
import { buildToneContractsBundle } from "../packages/core/src/web/component-contracts.ts";
import type { DefaultToneCatalog } from "../packages/json-render/src/catalog.ts";
import type { ToneOpenUILibraryManifest } from "../packages/json-render/src/openui/types.ts";

const CSS_COMPONENT_ORDER = [
  "button.css",
  "card.css",
  "badge.css",
  "input.css",
  "alert.css",
  "feedback.css",
  "typography.css",
  "overlays.css",
  "interactive.css",
] as const;

function writeTextIfChanged(filePath: string, content: string): void {
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, content, "utf-8");
}

function collectPackageSourceFiles(
  baseDir: string,
  skipRelPaths: ReadonlySet<string> = new Set(),
  prefix = ""
): string[] {
  if (!existsSync(baseDir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(baseDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "__tests__" || entry.name === "node_modules") {
      continue;
    }
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (skipRelPaths.has(rel)) continue;
    const full = join(baseDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectPackageSourceFiles(full, skipRelPaths, rel));
    } else if (
      entry.isFile() &&
      /\.(?:tsx?|mts|cts)$/.test(entry.name) &&
      !/\.(?:test|spec)\.(?:tsx?|mts|cts)$/.test(entry.name)
    ) {
      results.push(rel);
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function stripRelativeTsExtensions(source: string): string {
  return source
    .replace(/(from\s+["'])(\.\.?\/[^"']+?)\.(?:tsx?|mts|cts)(["'])/g, "$1$2$3")
    .replace(/(import\s+["'])(\.\.?\/[^"']+?)\.(?:tsx?|mts|cts)(["'])/g, "$1$2$3");
}

const TONE_PRIMITIVE_HEADER = "/* @tone-ui-primitive */";

function ensureUseClientDirective(relPath: string, source: string): string {
  if (!relPath.endsWith(".tsx")) return source;
  const trimmed = source.trimStart();
  const hasUseClient = /^["']use client["'];/.test(trimmed);
  const withUseClient = hasUseClient ? trimmed : `"use client";\n\n${trimmed}`;
  if (withUseClient.includes(TONE_PRIMITIVE_HEADER)) return withUseClient;
  return withUseClient.replace(/^(["']use client["'];)(\r?\n)/, `$1$2${TONE_PRIMITIVE_HEADER}$2`);
}

function loadToneCatalogAndOpenUI(rootDir: string): {
  toneCatalog: DefaultToneCatalog;
  exportToneOpenUILibraryManifest: (catalog: DefaultToneCatalog) => ToneOpenUILibraryManifest;
} {
  const jsonRenderSrcDir = join(rootDir, "packages/json-render/src");
  const built = esbuild.buildSync({
    stdin: {
      contents: [
        'export { toneCatalog } from "./catalog.ts";',
        'export { exportToneOpenUILibraryManifest } from "./openui/library-adapter.ts";',
      ].join("\n"),
      resolveDir: jsonRenderSrcDir,
      loader: "ts",
      sourcefile: "tone-catalog-openui-entry.ts",
    },
    bundle: true,
    format: "cjs",
    platform: "node",
    target: ["node22"],
    write: false,
    alias: {
      zod: join(rootDir, "apps/web/node_modules/zod/index.js"),
    },
  });
  const code = built.outputFiles[0]?.text ?? "";
  const mod: {
    exports: {
      toneCatalog?: DefaultToneCatalog;
      exportToneOpenUILibraryManifest?: (catalog: DefaultToneCatalog) => ToneOpenUILibraryManifest;
    };
  } = { exports: {} };
  const localRequire = createRequire(import.meta.url);
  runInNewContext(code, {
    exports: mod.exports,
    require: localRequire,
    module: mod,
    console,
    process,
    URL,
    TextEncoder,
    TextDecoder,
  });
  if (!mod.exports.toneCatalog || !mod.exports.exportToneOpenUILibraryManifest) {
    throw new Error(
      "Failed to load toneCatalog / exportToneOpenUILibraryManifest from packages/json-render/src"
    );
  }
  return {
    toneCatalog: mod.exports.toneCatalog,
    exportToneOpenUILibraryManifest: mod.exports.exportToneOpenUILibraryManifest,
  };
}

function kebabFromVueFile(fileName: string): string {
  const base = fileName.replace(/\.vue$/i, "").replace(/^Tone/, "");
  return base
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/**
 * Extracts `@import ...;` and `@property ... { ... }` blocks from `tokens.css` so
 * `@import` stays at the very top of the stylesheet (CSS spec requirement) and `@property`
 * stays at top-level while the remaining rules are cleanly scoped inside `@layer tone.tokens`.
 */
function hoistTopLevelRules(css: string): { imports: string; properties: string; rest: string } {
  const importLines: string[] = [];
  const propertyBlocks: string[] = [];
  const withoutImports = css.replace(/^[ \t]*@import\s+[^;]+;\s*/gm, (match) => {
    importLines.push(match.trim());
    return "";
  });
  const rest = withoutImports.replace(
    /^[ \t]*@property\s+--[a-zA-Z0-9_-]+\s*\{[\s\S]*?\}\s*/gm,
    (match) => {
      propertyBlocks.push(match.trim());
      return "";
    }
  );
  return {
    imports: importLines.join("\n"),
    properties: propertyBlocks.join("\n\n"),
    rest: rest.trim(),
  };
}

function assertValidCssSyntax(label: string, css: string, minify = false): string {
  const result = esbuild.transformSync(css, {
    loader: "css",
    minify,
    legalComments: minify ? "none" : "inline",
  });
  if (result.warnings.length > 0) {
    const details = result.warnings
      .map((w) => {
        const loc = w.location ? `line ${w.location.line}:${w.location.column}` : "unknown";
        return `  - [${loc}] ${w.text}`;
      })
      .join("\n");
    throw new Error(
      `[build-framework-core] Invalid CSS syntax in ${label} (${result.warnings.length} esbuild warning(s)):\n${details}`
    );
  }
  return result.code;
}

export interface BuildFrameworkCoreOptions {
  rootDir: string;
  publicPacksDir: string;
  publicRegistryDir: string;
  canonicalOrigin: string;
}

export function frameworkCoreOutputsComplete(opts: BuildFrameworkCoreOptions): boolean {
  const requiredPaths = [
    join(opts.rootDir, "packages/tokens/dist/tokens.css"),
    join(opts.rootDir, "packages/css/dist/components.css"),
    join(opts.rootDir, "packages/css/dist/tone.css"),
    join(opts.rootDir, "packages/css/dist/tone.min.css"),
    join(opts.rootDir, "packages/vanilla/dist/tone-vanilla.js"),
    join(opts.rootDir, "packages/vanilla/dist/tone-inspector.js"),
    join(opts.rootDir, "packages/sdk/dist/tone-sdk.js"),
    join(opts.publicPacksDir, "tone/tone.css"),
    join(opts.publicPacksDir, "tone/tone.min.css"),
    join(opts.publicPacksDir, "tone/tone-vanilla.js"),
    join(opts.publicPacksDir, "tone/tone-inspector.js"),
    join(opts.publicPacksDir, "tone/tone-sdk.js"),
    join(opts.publicRegistryDir, "tone/contracts.json"),
    join(opts.publicRegistryDir, "tone/sdk.json"),
    join(opts.publicRegistryDir, "tone/json-render.json"),
    join(opts.publicRegistryDir, "tone/catalog.json"),
    join(opts.publicRegistryDir, "tone/a2ui-catalog.json"),
    join(opts.publicRegistryDir, "tone/openui-library.json"),
    join(opts.publicRegistryDir, "tone-vue/registry.json"),
    join(opts.publicRegistryDir, "tone-vue/base.json"),
    join(opts.publicRegistryDir, "tone-vue/composables.json"),
    join(opts.publicRegistryDir, "tone-vue/sdk.json"),
    join(opts.publicRegistryDir, "tone-vue/button.json"),
  ];
  return requiredPaths.every((p) => existsSync(p));
}

/**
 * Builds all framework-agnostic Web Core artifacts synchronously:
 * 1. Syncs `@tone-ui/tokens/dist/*`
 * 2. Compiles `@tone-ui/css` (`components.css` + layered `tone.css` -> `packages/css/dist` & `packs/tone/tone.css`)
 * 3. Bundles `@tone-ui/vanilla` (`tone-vanilla.js` -> `packages/vanilla/dist` & `packs/tone/tone-vanilla.js`)
 * 4. Emits unified Tone DOM Contract v1 (`/r/tone/contracts.json`)
 * 5. Emits Vue 3 `shadcn-vue` compatible Registry (`/r/tone-vue/registry.json`, `base.json`, `composables.json`, and all SFC items)
 */
export function buildFrameworkAgnosticCore(opts: BuildFrameworkCoreOptions): void {
  const { rootDir, publicPacksDir, publicRegistryDir, canonicalOrigin } = opts;
  const tonePackDir = join(publicPacksDir, "tone");
  const tokensDistDir = join(rootDir, "packages/tokens/dist");
  const cssSrcDir = join(rootDir, "packages/css/src/components");
  const cssDistDir = join(rootDir, "packages/css/dist");
  const vanillaEntry = join(rootDir, "packages/vanilla/src/index.ts");
  const vanillaSrcDir = join(rootDir, "packages/vanilla/src");
  const vanillaDistFile = join(rootDir, "packages/vanilla/dist/tone-vanilla.js");
  const inspectorDistFile = join(rootDir, "packages/vanilla/dist/tone-inspector.js");
  const vueComponentsDir = join(rootDir, "packages/vue/src/components");
  const vueComposablesPath = join(rootDir, "packages/vue/src/composables.ts");
  const vueRegDir = join(publicRegistryDir, "tone-vue");

  // 1. Sync @tone-ui/tokens/dist/* from built public pack
  const tokenFiles = [
    "tokens.css",
    "tailwind-v4.css",
    "shadcn-theme.css",
    "tokens.json",
    "figma-variables.json",
  ] as const;
  for (const file of tokenFiles) {
    const src = join(tonePackDir, file);
    if (existsSync(src)) {
      writeTextIfChanged(join(tokensDistDir, file), readFileSync(src, "utf-8"));
    }
  }

  // 2. Compile @tone-ui/css (`components.css` & full layered `tone.css` including auto-floor.css)
  const componentChunks: string[] = [];
  for (const file of CSS_COMPONENT_ORDER) {
    const fullPath = join(cssSrcDir, file);
    if (existsSync(fullPath)) {
      componentChunks.push(readFileSync(fullPath, "utf-8").trim());
    }
  }
  const autoFloorPath = join(cssSrcDir, "auto-floor.css");
  const autoFloorCss = existsSync(autoFloorPath) ? readFileSync(autoFloorPath, "utf-8").trim() : "";

  const componentsCss = [
    `/* Auto-generated by scripts/build-framework-core.ts — @tone-ui/css v${TONE_UI_VERSION} */`,
    `@layer tone.tokens, tone.base, tone.components, tone.utilities;`,
    `@layer tone.components {\n${componentChunks.join("\n\n")}\n}`,
    autoFloorCss,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
  assertValidCssSyntax("components.css", componentsCss, false);
  writeTextIfChanged(join(cssDistDir, "components.css"), componentsCss);

  const tokensCssSource = existsSync(join(tonePackDir, "tokens.css"))
    ? join(tonePackDir, "tokens.css")
    : join(rootDir, "registry/systems/brands/tone/tokens.css");
  const builtTokensCss = readFileSync(tokensCssSource, "utf-8");
  const { imports, properties, rest: tokensBody } = hoistTopLevelRules(builtTokensCss);
  // Strip only top-level `@layer tone.tokens, ...;` ordering statements (never `@layer tone.tokens {` blocks)
  const withoutLayerOrderStmt = tokensBody
    .replace(/^[ \t]*@layer\s+tone\.tokens[^;{}]*;\s*/gm, "")
    .trim();
  const alreadyLayered = /^[ \t]*@layer\s+tone\.tokens\s*\{/m.test(withoutLayerOrderStmt);
  const normalizedTokensBody = alreadyLayered
    ? withoutLayerOrderStmt
    : `@layer tone.tokens {\n${withoutLayerOrderStmt}\n}`;
  const fullToneCss = [
    imports,
    `/* ==========================================================================`,
    ` * Tone UI v${TONE_UI_VERSION} — Framework-Agnostic Pure CSS Core (tone.css)`,
    ` * Cascade Layers: tone.tokens < tone.base < tone.components < tone.utilities`,
    ` * Works with React, Vue 3, Nuxt, Svelte 5, Angular, Astro, HTMX & plain HTML.`,
    ` * ========================================================================== */`,
    `@layer tone.tokens, tone.base, tone.components, tone.utilities;`,
    properties,
    normalizedTokensBody,
    `@layer tone.components {\n${componentChunks.join("\n\n")}\n}`,
    autoFloorCss,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");

  const minifiedToneCss = assertValidCssSyntax("tone.css", fullToneCss, true);
  writeTextIfChanged(join(cssDistDir, "tone.css"), fullToneCss);
  writeTextIfChanged(join(tonePackDir, "tone.css"), fullToneCss);

  const fullToneMinCss = `/* Tone UI v${TONE_UI_VERSION} — Minified Pure CSS Core (MIT) */\n${minifiedToneCss}`;
  assertValidCssSyntax("tone.min.css", fullToneMinCss, false);
  writeTextIfChanged(join(cssDistDir, "tone.min.css"), fullToneMinCss);
  writeTextIfChanged(join(tonePackDir, "tone.min.css"), fullToneMinCss);

  // 3. Bundle @tone-ui/vanilla (zero-dependency browser ESM + window.ToneUI)
  const builtVanilla = esbuild.buildSync({
    entryPoints: [vanillaEntry],
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
    target: ["es2022"],
    write: false,
    banner: {
      js: `/* Tone UI v${TONE_UI_VERSION} — Framework-Agnostic Vanilla Progressive Enhancement Runtime (MIT) */`,
    },
    alias: {
      "@tonenote/core/dom-state": join(rootDir, "packages/core/src/web/dom-state.ts"),
      "@tonenote/core/format": join(rootDir, "packages/core/src/web/format.ts"),
      "@tonenote/core/sound": join(rootDir, "packages/core/src/web/sound.ts"),
      "@tonenote/core/motion": join(rootDir, "packages/core/src/web/motion.ts"),
      "@tonenote/core/motion-kit": join(rootDir, "packages/core/src/web/motion-kit.ts"),
      "@tonenote/core/navigation": join(rootDir, "packages/core/src/web/navigation.ts"),
      "@tonenote/core/web": join(rootDir, "packages/core/src/web/index.ts"),
      "@tonenote/core": join(rootDir, "packages/core/src/index.ts"),
    },
  });
  const vanillaCode = builtVanilla.outputFiles[0]?.text ?? "";
  writeTextIfChanged(vanillaDistFile, vanillaCode);
  writeTextIfChanged(join(tonePackDir, "tone-vanilla.js"), vanillaCode);

  // 3b. Bundle standalone zero-dependency browser Visual Inspector (IIFE — <script src> & DevTools paste)
  const inspectorBrowserEntry = [
    'import { mountToneInspector } from "./inspector.ts";',
    'if (typeof window !== "undefined" && typeof document !== "undefined") {',
    "  const boot = () => mountToneInspector();",
    '  if (document.readyState === "loading") {',
    '    document.addEventListener("DOMContentLoaded", boot, { once: true });',
    "  } else {",
    "    boot();",
    "  }",
    "}",
  ].join("\n");
  const builtInspector = esbuild.buildSync({
    stdin: {
      contents: inspectorBrowserEntry,
      resolveDir: vanillaSrcDir,
      loader: "ts",
      sourcefile: "tone-inspector-browser-entry.ts",
    },
    bundle: true,
    minify: true,
    format: "iife",
    platform: "browser",
    target: ["es2022"],
    write: false,
    banner: {
      js: `/* Tone UI v${TONE_UI_VERSION} — Zero-Dependency Browser Visual Inspector (window.__toneInspector, MIT) */`,
    },
  });
  const inspectorCode = builtInspector.outputFiles[0]?.text ?? "";
  writeTextIfChanged(inspectorDistFile, inspectorCode);
  writeTextIfChanged(join(tonePackDir, "tone-inspector.js"), inspectorCode);

  // 4. Emit unified Tone DOM Contract v1 (/r/tone/contracts.json)
  const contractsBundle = buildToneContractsBundle(TONE_UI_VERSION);
  writeTextIfChanged(
    join(publicRegistryDir, "tone/contracts.json"),
    `${JSON.stringify(contractsBundle, null, 2)}\n`
  );

  // 5. Emit Vue 3 shadcn-vue compatible Registry (/r/tone-vue/*)
  mkdirSync(vueRegDir, { recursive: true });
  const pureCoreLibContent = [
    readFileSync(join(rootDir, "packages/core/src/web/dom-state.ts"), "utf-8")
      .replace(/^import type .*$/gm, "")
      .trim(),
    readFileSync(join(rootDir, "packages/core/src/web/format.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/sound.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/motion.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/motion-kit.ts"), "utf-8")
      .replace(/^import\s*\{[\s\S]*?\}\s*from\s*["']\.\/motion(?:\.ts)?["'];?\r?\n?/m, "")
      .trim(),
    readFileSync(join(rootDir, "packages/core/src/web/navigation.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/viewport.ts"), "utf-8").trim(),
  ].join("\n\n");

  const vueBaseItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "base",
    type: "registry:style",
    title: "Tone UI Base (Vue 3 / Nuxt)",
    description:
      "Framework-agnostic Tone UI pure CSS recipes (tone.css), Tailwind CSS v4 bridge, and zero-framework core utilities for Vue 3 / Nuxt.",
    dependencies: [],
    files: [
      {
        path: "styles/tone.css",
        type: "registry:file",
        target: "src/styles/tone.css",
        content: fullToneCss,
      },
      {
        path: "lib/tone-core.ts",
        type: "registry:lib",
        target: "src/lib/tone-core.ts",
        content: `${pureCoreLibContent}\n`,
      },
    ],
    docs: 'Import "./styles/tone.css" once in your Vue/Nuxt entry file (e.g. main.ts or nuxt.config.ts css array).',
  };
  writeTextIfChanged(join(vueRegDir, "base.json"), `${JSON.stringify(vueBaseItem, null, 2)}\n`);

  const portableToneColor = readFileSync(join(rootDir, "packages/core/src/color.ts"), "utf-8");
  const portableThemePresets = readFileSync(
    join(rootDir, "packages/core/src/generated/theme-presets.generated.ts"),
    "utf-8"
  );
  const portableThemeEngine = readFileSync(
    join(rootDir, "packages/core/src/theme-engine.ts"),
    "utf-8"
  )
    .replace(/from\s+["']\.\/color(?:\.ts)?["'];/g, 'from "./tone-color";')
    .replace(
      /from\s+["']\.\/generated\/theme-presets\.generated(?:\.ts)?["'];/g,
      'from "./tone-theme-presets";'
    );
  const portableThemeController = readFileSync(
    join(rootDir, "packages/core/src/web/theme-controller.ts"),
    "utf-8"
  )
    .replace(/from\s+["']\.\.\/theme-engine(?:\.ts)?["'];/g, 'from "./tone-theme-engine";')
    .replace(/from\s+["']\.\/dom-state(?:\.ts)?["'];/g, 'from "./tone-core";')
    .concat('\nexport type { ToneThemeConfig } from "./tone-theme-engine";\n');

  const rawComposables = readFileSync(vueComposablesPath, "utf-8")
    .replace(/from "@tonenote\/core(?:\/[a-z-]+)?";/g, 'from "../lib/tone-core";')
    .replace(/\bapplyToneTheme,\n\s*/g, "")
    .replace(/\btype ToneThemeConfig,\n\s*/g, "")
    .replace(
      'import { onMounted, onUnmounted, ref } from "vue";',
      'import { applyToneTheme, type ToneThemeConfig } from "../lib/tone-theme";\nimport { onMounted, onUnmounted, ref } from "vue";'
    );
  const vueComposablesItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "composables",
    type: "registry:lib",
    title: "Tone UI Vue 3 Composables",
    description:
      "Reactive Vue 3 composables (useToneTheme with live OKLCH applyTheme, useToneMotionMode, useToneSound, useToneViewTransition, useToneVisualViewport).",
    dependencies: [],
    registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
    files: [
      {
        path: "composables/use-tone.ts",
        type: "registry:lib",
        target: "src/composables/use-tone.ts",
        content: rawComposables,
      },
      {
        path: "lib/tone-color.ts",
        type: "registry:lib",
        target: "src/lib/tone-color.ts",
        content: portableToneColor,
      },
      {
        path: "lib/tone-theme-presets.ts",
        type: "registry:lib",
        target: "src/lib/tone-theme-presets.ts",
        content: portableThemePresets,
      },
      {
        path: "lib/tone-theme-engine.ts",
        type: "registry:lib",
        target: "src/lib/tone-theme-engine.ts",
        content: portableThemeEngine,
      },
      {
        path: "lib/tone-theme.ts",
        type: "registry:lib",
        target: "src/lib/tone-theme.ts",
        content: portableThemeController,
      },
    ],
  };
  writeTextIfChanged(
    join(vueRegDir, "composables.json"),
    `${JSON.stringify(vueComposablesItem, null, 2)}\n`
  );

  // 5b. Emit Vue 3 SDK Registry Item (/r/tone-vue/sdk.json) with Vue & Vanilla adapters (zero React deps)
  const sdkSrcDir = join(rootDir, "packages/sdk/src");
  const vueSdkRelFiles = collectPackageSourceFiles(sdkSrcDir, new Set(["adapters/react.tsx"]));
  const vueSdkRegistryFiles = vueSdkRelFiles.map((rel) => {
    let raw = readFileSync(join(sdkSrcDir, rel), "utf-8");
    if (rel === "index.ts") {
      raw = raw.replace(
        /export\s*\{[\s\S]*?\}\s*from\s*["']\.\/adapters\/react(?:\.tsx)?["'];\r?\n?/g,
        ""
      );
    }
    return {
      path: `lib/tone-sdk/${rel}`,
      type: "registry:lib",
      target: `src/lib/tone-sdk/${rel}`,
      content: stripRelativeTsExtensions(raw),
    };
  });
  const vueSdkItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "sdk",
    type: "registry:lib",
    title: "Tone UI Runtime SDK (Vue 3 Adapter)",
    description:
      "Framework-agnostic headless behaviors (14), composed primitives (Picker, Dialog, Tabs), Vue 3 & Vanilla DOM adapters, and Runtime Agent + W3C WebMCP bridge.",
    dependencies: [],
    registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
    files: vueSdkRegistryFiles,
    docs: 'Import Vue 3 headless adapters from "@/lib/tone-sdk" (or "@/lib/tone-sdk/adapters/vue").',
    meta: {
      version: TONE_UI_VERSION,
      framework: "vue",
      layer: "L0",
      package: "@tone-ui/sdk",
    },
  };
  writeTextIfChanged(join(vueRegDir, "sdk.json"), `${JSON.stringify(vueSdkItem, null, 2)}\n`);

  const vueFiles = existsSync(vueComponentsDir)
    ? readdirSync(vueComponentsDir)
        .filter((f) => f.endsWith(".vue"))
        .sort()
    : [];

  const registryEntries: Array<{
    name: string;
    type: string;
    title: string;
    description: string;
    registryDependencies?: string[];
  }> = [
    {
      name: "base",
      type: "registry:style",
      title: vueBaseItem.title,
      description: vueBaseItem.description,
    },
    {
      name: "composables",
      type: "registry:lib",
      title: vueComposablesItem.title,
      description: vueComposablesItem.description,
      registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
    },
    {
      name: "sdk",
      type: "registry:lib",
      title: vueSdkItem.title,
      description: vueSdkItem.description,
      registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
    },
  ];

  for (const vueFile of vueFiles) {
    const slugName = kebabFromVueFile(vueFile);
    const componentTitle = vueFile.replace(/\.vue$/i, "");
    const rawSfc = readFileSync(join(vueComponentsDir, vueFile), "utf-8");
    const portableSfc = rawSfc.replace(
      /from "@tonenote\/core(?:\/[a-z-]+)?";/g,
      'from "../../lib/tone-core";'
    );
    const contract = contractsBundle.components[slugName];
    const item = {
      $schema: "https://shadcn-vue.com/schema/registry-item.json",
      name: slugName,
      type: "registry:ui",
      title: componentTitle,
      description: `Tone UI Vue 3 ${componentTitle} adapter implementing Tone DOM Contract v1 (${contract?.rootClass ?? `.tone-${slugName}`}).`,
      dependencies: [],
      registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
      files: [
        {
          path: `components/tone/${vueFile}`,
          type: "registry:ui",
          target: `src/components/tone/${vueFile}`,
          content: portableSfc,
        },
      ],
      meta: {
        framework: "vue",
        contract: contract?.name ?? slugName,
        rootClass: contract?.rootClass ?? `.tone-${slugName}`,
      },
    };
    writeTextIfChanged(join(vueRegDir, `${slugName}.json`), `${JSON.stringify(item, null, 2)}\n`);
    registryEntries.push({
      name: slugName,
      type: "registry:ui",
      title: componentTitle,
      description: item.description,
      registryDependencies: item.registryDependencies,
    });
  }

  const vueRegistryIndex = {
    $schema: "https://shadcn-vue.com/schema/registry.json",
    name: "tone-vue",
    homepage: canonicalOrigin,
    version: TONE_UI_VERSION,
    framework: "vue",
    cssBundleUrl: `${canonicalOrigin}/packs/tone/tone.css`,
    contractsUrl: `${canonicalOrigin}/r/tone/contracts.json`,
    items: registryEntries,
  };
  writeTextIfChanged(
    join(vueRegDir, "registry.json"),
    `${JSON.stringify(vueRegistryIndex, null, 2)}\n`
  );

  // 6. Bundle @tone-ui/sdk zero-build ESM browser runtime (core + 14 behaviors + 3 primitives + vanilla + agent/WebMCP; zero React/Vue)
  const sdkDistFile = join(rootDir, "packages/sdk/dist/tone-sdk.js");
  const sdkBrowserEntry = [
    'export * from "./store.ts";',
    'export * from "./primitive.ts";',
    'export * from "./behaviors/index.ts";',
    'export * from "./primitives/index.ts";',
    'export * from "./adapters/vanilla.ts";',
    'export * from "./agent.ts";',
  ].join("\n");
  const builtSdk = esbuild.buildSync({
    stdin: {
      contents: sdkBrowserEntry,
      resolveDir: sdkSrcDir,
      loader: "ts",
      sourcefile: "tone-sdk-browser-entry.ts",
    },
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
    target: ["es2022"],
    write: false,
    banner: {
      js: `/* Tone UI v${TONE_UI_VERSION} — Framework-Agnostic Headless SDK, Behaviors, Primitives & Agent/WebMCP Runtime (MIT) */`,
    },
  });
  const sdkBundleCode = builtSdk.outputFiles[0]?.text ?? "";
  writeTextIfChanged(sdkDistFile, sdkBundleCode);
  writeTextIfChanged(join(tonePackDir, "tone-sdk.js"), sdkBundleCode);

  // 7. Emit installable shadcn v3 Registry items for @tone-ui/sdk and @tone-ui/json-render
  const toneRegDir = join(publicRegistryDir, "tone");
  const sdkRelFiles = collectPackageSourceFiles(sdkSrcDir, new Set(["adapters/vue.ts"]));
  const sdkRegistryFiles = sdkRelFiles.map((rel) => {
    let raw = readFileSync(join(sdkSrcDir, rel), "utf-8");
    if (rel === "index.ts") {
      raw = raw.replace(
        /export\s*\{[\s\S]*?\}\s*from\s*["']\.\/adapters\/vue(?:\.ts)?["'];\r?\n?/g,
        ""
      );
    }
    const portable = ensureUseClientDirective(rel, stripRelativeTsExtensions(raw));
    return {
      path: `lib/tone-sdk/${rel}`,
      type: "registry:lib",
      content: portable,
    };
  });
  const sdkRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "sdk",
    type: "registry:lib",
    title: "Tone UI Runtime SDK (@tone-ui/sdk)",
    description:
      "Framework-agnostic headless behaviors (14), composed primitives (Picker, Dialog, Tabs), React 19 & Vanilla DOM adapters, and Runtime Agent + W3C WebMCP bridge.",
    dependencies: [],
    files: sdkRegistryFiles,
    docs: 'Import headless primitives and adapters from "@/lib/tone-sdk" (or "@/lib/tone-sdk/adapters/react"). For zero-build browser ESM, import directly from "/packs/tone/tone-sdk.js".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      package: "@tone-ui/sdk",
    },
  };
  writeTextIfChanged(join(toneRegDir, "sdk.json"), `${JSON.stringify(sdkRegistryItem, null, 2)}\n`);

  const jsonRenderSrcDir = join(rootDir, "packages/json-render/src");
  const jsonRenderRelFiles = collectPackageSourceFiles(jsonRenderSrcDir);
  const derivedToneRegDeps = new Set<string>([`${canonicalOrigin}/r/tone/base.json`]);
  let needsEmailPalettes = false;
  const jsonRenderRegistryFiles = jsonRenderRelFiles.map((rel) => {
    let raw = readFileSync(join(jsonRenderSrcDir, rel), "utf-8");
    if (raw.includes("registry/systems/brands/tone/modules/")) {
      raw = raw
        .replace(
          /from\s+["'](?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/cn\.ts["']/g,
          () => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/utils.json`);
            return 'from "@/lib/tone-cn"';
          }
        )
        .replace(
          /from\s+["'](?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/ui\/([a-z0-9-]+)\.tsx["']/g,
          (_match, uiName: string) => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/${uiName}.json`);
            return `from "@/components/ui/${uiName}"`;
          }
        )
        .replace(
          /from\s+["'](?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/([a-z0-9-]+)\.tsx["']/g,
          (_match, sliceName: string) => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/${sliceName}.json`);
            return `from "@/components/tone/${sliceName}"`;
          }
        );
    }
    if (raw.includes("tokens/src/schema/palettes.ts")) {
      needsEmailPalettes = true;
      raw = raw.replace(
        /from\s+["'](?:\.\.\/)+tokens\/src\/schema\/palettes\.ts["']/g,
        'from "./email-palettes"'
      );
    }
    const portable = ensureUseClientDirective(rel, stripRelativeTsExtensions(raw));
    return {
      path: `lib/tone-json-render/${rel}`,
      type: "registry:lib",
      content: portable,
    };
  });
  if (needsEmailPalettes) {
    jsonRenderRegistryFiles.push({
      path: "lib/tone-json-render/channels/email-palettes.ts",
      type: "registry:lib",
      content: readFileSync(join(rootDir, "packages/tokens/src/schema/palettes.ts"), "utf-8"),
    });
  }
  const jsonRenderRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render",
    type: "registry:lib",
    title: "Tone UI Generative UI Engine (@tone-ui/json-render)",
    description:
      "Constrained 58-component Tone UI Generative UI catalog, compact prompt compiler, RFC 6902 streaming parser & self-healing repair stream, Chat/HITL tools, W3C WebMCP bridge, offline DevTools, Google A2UI 1.0 & AG-UI adapters, OpenUI compatibility bridge, 8 IM/Email channel compilers, and real Tone React renderer.",
    dependencies: ["zod@^4", "lucide-react"],
    registryDependencies: [...derivedToneRegDeps].sort((a, b) => a.localeCompare(b)),
    files: jsonRenderRegistryFiles,
    docs: 'Import `toneCatalog`, `toneRegistry`, `ToneSpecRenderer`, and `useToneSpecStream` from "@/lib/tone-json-render". Fetch compiled JSON Schema, Google A2UI 1.0, and OpenUI Library manifests at `/r/tone/catalog.json`, `/r/tone/a2ui-catalog.json`, and `/r/tone/openui-library.json`.',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L3",
      package: "@tone-ui/json-render",
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render.json"),
    `${JSON.stringify(jsonRenderRegistryItem, null, 2)}\n`
  );

  // 8. Emit Triple Generative UI Catalogs straight from toneCatalog (zero drift)
  const { toneCatalog, exportToneOpenUILibraryManifest } = loadToneCatalogAndOpenUI(rootDir);
  const compiledCatalog = {
    version: toneCatalog.version,
    format: "tone-json-render-catalog/v1",
    componentCount: Object.keys(toneCatalog.components).length,
    schema: toneCatalog.toJsonSchema(),
    prompt: toneCatalog.prompt(),
  };
  writeTextIfChanged(
    join(toneRegDir, "catalog.json"),
    `${JSON.stringify(compiledCatalog, null, 2)}\n`
  );

  const a2uiCatalog = toneCatalog.toA2UICatalog();
  writeTextIfChanged(
    join(toneRegDir, "a2ui-catalog.json"),
    `${JSON.stringify(a2uiCatalog, null, 2)}\n`
  );

  const openuiLibrary = exportToneOpenUILibraryManifest(toneCatalog);
  writeTextIfChanged(
    join(toneRegDir, "openui-library.json"),
    `${JSON.stringify(openuiLibrary, null, 2)}\n`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  buildFrameworkAgnosticCore({
    rootDir,
    publicPacksDir: join(rootDir, "apps/web/public/packs"),
    publicRegistryDir: join(rootDir, "apps/web/public/r"),
    canonicalOrigin: "https://tonenote.chendahuang.com",
  });
  console.log(
    "[build-framework-core] Built tone.css, tone.min.css, tone-vanilla.js, tone-inspector.js, tone-sdk.js, and tone-vue/sdk.json"
  );
}
