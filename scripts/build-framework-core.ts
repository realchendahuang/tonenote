import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { runInNewContext } from "node:vm";
import * as esbuild from "esbuild";
import { buildToneContractsBundle, TONE_UI_VERSION } from "../packages/core/src/index.ts";
import type { DefaultToneCatalog } from "../packages/json-render/src/catalog.ts";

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
    } else if (entry.isFile() && /\.(?:tsx?|mts|cts)$/.test(entry.name)) {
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

function ensureUseClientDirective(relPath: string, source: string): string {
  if (!relPath.endsWith(".tsx")) return source;
  if (/^["']use client["'];/.test(source.trimStart())) return source;
  return `"use client";\n\n${source}`;
}

function loadToneCatalog(rootDir: string): DefaultToneCatalog {
  const catalogEntry = join(rootDir, "packages/json-render/src/catalog.ts");
  const built = esbuild.buildSync({
    entryPoints: [catalogEntry],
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
  const mod: { exports: { toneCatalog?: DefaultToneCatalog } } = { exports: {} };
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
  if (!mod.exports.toneCatalog) {
    throw new Error("Failed to load toneCatalog from packages/json-render/src/catalog.ts");
  }
  return mod.exports.toneCatalog;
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
    join(opts.rootDir, "packages/vanilla/dist/tone-vanilla.js"),
    join(opts.rootDir, "packages/sdk/dist/tone-sdk.js"),
    join(opts.publicPacksDir, "tone/tone.css"),
    join(opts.publicPacksDir, "tone/tone-vanilla.js"),
    join(opts.publicPacksDir, "tone/tone-sdk.js"),
    join(opts.publicRegistryDir, "tone/contracts.json"),
    join(opts.publicRegistryDir, "tone/sdk.json"),
    join(opts.publicRegistryDir, "tone/json-render.json"),
    join(opts.publicRegistryDir, "tone/catalog.json"),
    join(opts.publicRegistryDir, "tone/a2ui-catalog.json"),
    join(opts.publicRegistryDir, "tone-vue/registry.json"),
    join(opts.publicRegistryDir, "tone-vue/base.json"),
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
  const vanillaDistFile = join(rootDir, "packages/vanilla/dist/tone-vanilla.js");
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

  // 2. Compile @tone-ui/css (`components.css` & full layered `tone.css`)
  const componentChunks: string[] = [];
  for (const file of CSS_COMPONENT_ORDER) {
    const fullPath = join(cssSrcDir, file);
    if (existsSync(fullPath)) {
      componentChunks.push(readFileSync(fullPath, "utf-8").trim());
    }
  }
  const componentsCss = `/* Auto-generated by scripts/build-framework-core.ts — @tone-ui/css v${TONE_UI_VERSION} */\n@layer tone.components {\n${componentChunks.join("\n\n")}\n}\n`;
  writeTextIfChanged(join(cssDistDir, "components.css"), componentsCss);

  const builtTokensCss = readFileSync(join(tonePackDir, "tokens.css"), "utf-8");
  const { imports, properties, rest: tokensBody } = hoistTopLevelRules(builtTokensCss);
  const alreadyLayered = /@layer\s+tone\.tokens\b/.test(tokensBody);
  const normalizedTokensBody = alreadyLayered
    ? tokensBody.replace(/@layer\s+tone\.tokens[^;]*;\s*/g, "").trim()
    : `@layer tone.tokens {\n${tokensBody}\n}`;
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
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");

  writeTextIfChanged(join(cssDistDir, "tone.css"), fullToneCss);
  writeTextIfChanged(join(tonePackDir, "tone.css"), fullToneCss);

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
      "@tonenote/core/navigation": join(rootDir, "packages/core/src/web/navigation.ts"),
      "@tonenote/core/web": join(rootDir, "packages/core/src/web/index.ts"),
      "@tonenote/core": join(rootDir, "packages/core/src/index.ts"),
    },
  });
  const vanillaCode = builtVanilla.outputFiles[0]?.text ?? "";
  writeTextIfChanged(vanillaDistFile, vanillaCode);
  writeTextIfChanged(join(tonePackDir, "tone-vanilla.js"), vanillaCode);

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

  const rawComposables = readFileSync(vueComposablesPath, "utf-8")
    .replace(/from "@tonenote\/core(?:\/[a-z-]+)?";/g, 'from "../lib/tone-core";')
    .replace(/applyToneTheme,\n\s*/g, "")
    .replace(/type ToneThemeConfig,\n\s*/g, "")
    .replace(/\n\s*applyTheme: \(config: ToneThemeConfig\) => applyToneTheme\(config\),/g, "");
  const vueComposablesItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "composables",
    type: "registry:lib",
    title: "Tone UI Vue 3 Composables",
    description:
      "Reactive Vue 3 composables (useToneTheme, useToneMotionMode, useToneSound, useToneViewTransition, useToneVisualViewport).",
    dependencies: [],
    registryDependencies: [`${canonicalOrigin}/r/tone-vue/base.json`],
    files: [
      {
        path: "composables/use-tone.ts",
        type: "registry:lib",
        target: "src/composables/use-tone.ts",
        content: rawComposables,
      },
    ],
  };
  writeTextIfChanged(
    join(vueRegDir, "composables.json"),
    `${JSON.stringify(vueComposablesItem, null, 2)}\n`
  );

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
  const sdkSrcDir = join(rootDir, "packages/sdk/src");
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
  const jsonRenderRegistryFiles = jsonRenderRelFiles.map((rel) => {
    let raw = readFileSync(join(jsonRenderSrcDir, rel), "utf-8");
    if (rel === "registry.tsx") {
      raw = raw
        .replace(
          /from\s+["']\.\.\/\.\.\/\.\.\/registry\/systems\/brands\/tone\/modules\/cn\.ts["']/g,
          () => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/utils.json`);
            return 'from "@/lib/tone-cn"';
          }
        )
        .replace(
          /from\s+["']\.\.\/\.\.\/\.\.\/registry\/systems\/brands\/tone\/modules\/avatar\.tsx["']/g,
          () => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/avatar.json`);
            return 'from "@/components/tone/avatar"';
          }
        )
        .replace(
          /from\s+["']\.\.\/\.\.\/\.\.\/registry\/systems\/brands\/tone\/modules\/ui\/([a-z0-9-]+)\.tsx["']/g,
          (_match, uiName: string) => {
            derivedToneRegDeps.add(`${canonicalOrigin}/r/tone/${uiName}.json`);
            return `from "@/components/ui/${uiName}"`;
          }
        );
    }
    const portable = ensureUseClientDirective(rel, stripRelativeTsExtensions(raw));
    return {
      path: `lib/tone-json-render/${rel}`,
      type: "registry:lib",
      content: portable,
    };
  });
  const jsonRenderRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render",
    type: "registry:lib",
    title: "Tone UI Generative UI Engine (@tone-ui/json-render)",
    description:
      "Constrained 26-component Tone UI Generative UI catalog, RFC 6902 streaming spec engine, Google A2UI 1.0 exporter, and real Tone React renderer.",
    dependencies: ["zod"],
    registryDependencies: [...derivedToneRegDeps].sort((a, b) => a.localeCompare(b)),
    files: jsonRenderRegistryFiles,
    docs: 'Import `toneCatalog`, `toneRegistry`, `ToneSpecRenderer`, and `useToneSpecStream` from "@/lib/tone-json-render". Fetch compiled JSON Schema and Google A2UI 1.0 catalogs at `/r/tone/catalog.json` and `/r/tone/a2ui-catalog.json`.',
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

  // 8. Emit Dual Generative UI Catalogs straight from toneCatalog (zero drift)
  const toneCatalog = loadToneCatalog(rootDir);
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
}
