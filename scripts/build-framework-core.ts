import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import * as esbuild from "esbuild";
import { buildToneTailwindBridgeCss } from "../packages/core/src/export-tailwind.ts";
import { TONE_ACCENT_PRESETS } from "../packages/core/src/theme-engine.ts";
import { TONE_UI_VERSION } from "../packages/core/src/types.ts";
import { buildToneContractsBundle } from "../packages/core/src/web/component-contracts.ts";
import type { DefaultToneCatalog } from "../packages/json-render/src/catalog.ts";
import type { ToneOpenUILibraryManifest } from "../packages/json-render/src/openui/types.ts";
import { TONE_CANVAS_PRESETS_SCHEMA } from "../packages/tokens/src/schema/palettes.ts";
import { hoistTopLevelCssRules, stripCssComments } from "./_shared/css.ts";
import { isDirectExecution, pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";
import {
  insertAfterImportAst,
  rewriteModuleSpecifiersAst,
  stripNamedImportsAst,
} from "./_shared/ts-ast.ts";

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
  "color-picker.css",
] as const;

const CSS_BRIDGE_FILES = ["vitepress.css", "starlight.css", "fumadocs.css"] as const;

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

export function rewriteSdkIndexForToneRegistry(rawSource: string): string {
  return rewriteModuleSpecifiersAst(rawSource, "index.ts", (spec, ctx) =>
    ctx.kind === "export" && /^\.\/adapters\/vue(?:\.ts)?$/.test(spec) ? null : undefined
  );
}

export function stripRelativeTsExtensions(source: string, fileName = "module.ts"): string {
  if (fileName.toLowerCase().endsWith(".vue")) {
    return rewriteVueSfcScripts(source, fileName, (scriptCode, scriptName) =>
      stripRelativeTsExtensions(scriptCode, scriptName)
    );
  }
  return rewriteModuleSpecifiersAst(source, fileName, (spec) => {
    if (/^\.\.?\//.test(spec) && /\.(?:tsx?|mts|cts)$/.test(spec)) {
      return spec.replace(/\.(?:tsx?|mts|cts)$/, "");
    }
    return undefined;
  });
}

function rewriteVueSfcScripts(
  sfcSource: string,
  fileName: string,
  transformScript: (scriptContent: string, virtualFileName: string) => string
): string {
  return sfcSource.replace(
    /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
    (_full, openTag: string, body: string, closeTag: string) => {
      const langTs = /\blang\s*=\s*["']tsx?["']/i.test(openTag);
      const ext = /\blang\s*=\s*["']tsx["']/i.test(openTag) ? ".tsx" : langTs ? ".ts" : ".js";
      const nextBody = transformScript(body, `${fileName}${ext}`);
      return `${openTag}${nextBody}${closeTag}`;
    }
  );
}

export function rewriteVueComposablesForRegistry(rawSource: string): string {
  let code = rewriteModuleSpecifiersAst(rawSource, "composables.ts", (spec) => {
    if (spec === "@tonenote/core" || spec.startsWith("@tonenote/core/")) {
      return "../lib/tone-core";
    }
    return undefined;
  });
  code = stripNamedImportsAst(
    code,
    "composables.ts",
    (spec) => spec === "../lib/tone-core",
    new Set(["applyToneTheme", "ToneThemeConfig"])
  );
  code = insertAfterImportAst(
    code,
    "composables.ts",
    (spec) => spec === "vue",
    ['import { applyToneTheme, type ToneThemeConfig } from "../lib/tone-theme";'],
    'import from "vue"'
  );
  return code;
}

export function rewriteVueSfcForRegistry(rawSfc: string, fileName: string): string {
  return rewriteVueSfcScripts(rawSfc, fileName, (scriptCode, virtualName) =>
    rewriteModuleSpecifiersAst(scriptCode, virtualName, (spec) => {
      if (spec === "@tonenote/core" || spec.startsWith("@tonenote/core/")) {
        return "../../lib/tone-core";
      }
      if (/^\.\.\/composables\/useToneOverlayStack(?:\.ts)?$/.test(spec)) {
        return "../../composables/useToneOverlayStack";
      }
      return undefined;
    })
  );
}

function rewriteVueGenuiScript(code: string, virtualName: string): string {
  return rewriteModuleSpecifiersAst(code, virtualName, (spec) => {
    if (
      spec === "@tone-ui/json-render/core" ||
      /^\.\.\/\.\.\/\.\.\/json-render\/src\/core\/index(?:\.ts)?$/.test(spec)
    ) {
      return "./core/index";
    }
    const compMatch = /^\.\.\/components\/(Tone[A-Za-z0-9]+\.vue)$/.exec(spec);
    if (compMatch) {
      return `../../components/tone/${compMatch[1]}`;
    }
    if (/^\.\.?\//.test(spec) && /\.(?:tsx?|mts|cts)$/.test(spec)) {
      return spec.replace(/\.(?:tsx?|mts|cts)$/, "");
    }
    return undefined;
  });
}

export function rewriteVueGenuiSourceForRegistry(rawSource: string, fileName: string): string {
  return fileName.toLowerCase().endsWith(".vue")
    ? rewriteVueSfcScripts(rawSource, fileName, rewriteVueGenuiScript)
    : rewriteVueGenuiScript(rawSource, fileName);
}

export function rewriteJsonRenderSourceForRegistry(
  rawSource: string,
  relPath: string,
  canonicalOrigin: string
): { code: string; derivedDeps: string[]; needsEmailPalettes: boolean } {
  const derivedDeps = new Set<string>();
  let needsEmailPalettes = false;
  const fromDir = posix.dirname(`lib/tone-json-render/${relPath.replace(/\\/g, "/")}`);
  const paletteRel = posix.relative(fromDir, "lib/tone-json-render/channels/email-palettes");
  const normalizedPaletteSpec = paletteRel.startsWith(".") ? paletteRel : `./${paletteRel}`;

  const rewritten = rewriteModuleSpecifiersAst(rawSource, relPath, (spec) => {
    const cnMatch =
      /^(?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/cn(?:\.tsx?|\.mts|\.cts)?$/.exec(spec);
    if (cnMatch) {
      derivedDeps.add(`${canonicalOrigin}/r/tone/utils.json`);
      return "@/lib/tone-cn";
    }
    const uiMatch =
      /^(?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/ui\/([a-z0-9-]+)(?:\.tsx?|\.mts|\.cts)?$/.exec(
        spec
      );
    if (uiMatch) {
      derivedDeps.add(`${canonicalOrigin}/r/tone/${uiMatch[1]}.json`);
      return `@/components/ui/${uiMatch[1]}`;
    }
    const sliceMatch =
      /^(?:\.\.\/)+registry\/systems\/brands\/tone\/modules\/([a-z0-9-]+)(?:\.tsx?|\.mts|\.cts)?$/.exec(
        spec
      );
    if (sliceMatch) {
      derivedDeps.add(`${canonicalOrigin}/r/tone/${sliceMatch[1]}.json`);
      return `@/components/tone/${sliceMatch[1]}`;
    }
    if (
      spec === "@tone-ui/tokens" ||
      spec === "@tone-ui/tokens/schema/palettes" ||
      /^(?:\.\.\/)+tokens\/src\/schema\/palettes(?:\.ts)?$/.test(spec)
    ) {
      needsEmailPalettes = true;
      return normalizedPaletteSpec;
    }
    if (/^\.\.?\//.test(spec) && /\.(?:tsx?|mts|cts)$/.test(spec)) {
      return spec.replace(/\.(?:tsx?|mts|cts)$/, "");
    }
    return undefined;
  });

  return {
    code: rewritten,
    derivedDeps: [...derivedDeps].sort((a, b) => a.localeCompare(b)),
    needsEmailPalettes,
  };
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
      "@tone-ui/tokens": join(rootDir, "packages/tokens/src/index.ts"),
      "@tone-ui/json-render/core": join(rootDir, "packages/json-render/src/core/index.ts"),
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

export function kebabFromVueFile(fileName: string): string {
  const base = fileName.replace(/\.vue$/i, "").replace(/^Tone/, "");
  return base
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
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

function buildToneOgPaletteData() {
  const sand = TONE_CANVAS_PRESETS_SCHEMA.find((c) => c.id === "sand");
  if (!sand) {
    throw new Error('[build-framework-core] Missing "sand" canvas preset in palettes.ts');
  }
  const surfaces = {
    dark: {
      bg: sand.dark.bg,
      surface: sand.dark.surface,
      stage: sand.dark.stage,
      border: sand.dark.border,
      borderStrong: sand.dark.borderStrong,
      ink: sand.dark.ink,
      inkMuted: sand.dark.inkMuted,
      inkFaint: sand.dark.inkFaint,
    },
    light: {
      bg: sand.light.bg,
      surface: sand.light.surface,
      stage: sand.light.stage,
      border: sand.light.border,
      borderStrong: sand.light.borderStrong,
      ink: sand.light.ink,
      inkMuted: sand.light.inkMuted,
      inkFaint: sand.light.inkFaint,
    },
  };
  const accents: Record<string, { light: string; dark: string; onLight: string; onDark: string }> =
    {};
  for (const preset of TONE_ACCENT_PRESETS) {
    accents[preset.id] = {
      light: preset.calibrated.light.accent,
      dark: preset.calibrated.dark.accent,
      onLight: preset.calibrated.light.onAccent,
      onDark: preset.calibrated.dark.onAccent,
    };
  }
  const accentIdUnion = TONE_ACCENT_PRESETS.map((p) => `"${p.id}"`).join(" | ");
  return { surfaces, accents, accentIdUnion };
}

function buildToneTakumiOgCardSfc(): string {
  const { surfaces, accents, accentIdUnion } = buildToneOgPaletteData();

  return `<script setup lang="ts">
import { computed, type CSSProperties } from "vue";

export type ToneOgTheme = "dark" | "light";
export type ToneOgAccentPreset = ${accentIdUnion};

const SURFACES = ${JSON.stringify(surfaces, null, 2)} as const;

const ACCENTS: Record<
  ToneOgAccentPreset,
  { readonly light: string; readonly dark: string; readonly onLight: string; readonly onDark: string }
> = ${JSON.stringify(accents, null, 2)} as const;

const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    eyebrow?: string;
    siteName?: string;
    siteUrl?: string;
    theme?: ToneOgTheme;
    accent?: ToneOgAccentPreset;
    fontFamily?: string;
    monoFontFamily?: string;
  }>(),
  {
    description: "",
    eyebrow: "",
    siteName: "Tone UI",
    siteUrl: "",
    theme: "dark",
    accent: "obsidian",
    fontFamily:
      "'Instrument Sans', 'Inter', 'Tone CJK OG', 'Noto Sans SC', 'MiSans VF', sans-serif",
    monoFontFamily: "'IBM Plex Mono', 'Tone CJK OG', 'Noto Sans SC', ui-monospace, monospace",
  }
);

const palette = computed(() => (props.theme === "light" ? SURFACES.light : SURFACES.dark));
const activeAccent = computed(() => {
  const entry = ACCENTS[props.accent as ToneOgAccentPreset] ?? ACCENTS.obsidian;
  return props.theme === "light" ? entry.light : entry.dark;
});

const titleSizePx = computed(() => {
  const len = props.title.trim().length;
  if (len > 42) return "44px";
  if (len > 26) return "50px";
  return "56px";
});

const rootStyle = computed<CSSProperties>(() => ({
  width: "1200px",
  height: "630px",
  display: "flex",
  flexDirection: "column",
  padding: "40px",
  backgroundColor: palette.value.bg,
  color: palette.value.ink,
  fontFamily: props.fontFamily,
  boxSizing: "border-box",
}));

const frameStyle = computed<CSSProperties>(() => ({
  flex: "1",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "48px 56px",
  backgroundColor: palette.value.surface,
  border: \`1px solid \${palette.value.border}\`,
  borderRadius: "24px",
  boxSizing: "border-box",
}));
</script>

<template>
  <!-- Tone UI Official Takumi OG Image Card (1200x630 · Pure Neutral · Zero-Drift Tokens) -->
  <div :style="rootStyle">
    <div :style="frameStyle">
      <div
        style="
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        "
      >
        <div style="display: flex; flex-direction: row; align-items: center; gap: 14px">
          <div
            :style="{
              width: '12px',
              height: '12px',
              borderRadius: '9999px',
              backgroundColor: activeAccent,
            }"
          />
          <span
            :style="{
              fontSize: '22px',
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: palette.ink,
            }"
          >
            {{ siteName }}
          </span>
        </div>

        <div
          v-if="eyebrow"
          :style="{
            display: 'flex',
            alignItems: 'center',
            padding: '8px 16px',
            borderRadius: '9999px',
            backgroundColor: palette.stage,
            border: \`1px solid \${palette.border}\`,
            fontSize: '18px',
            fontWeight: 500,
            color: palette.inkMuted,
          }"
        >
          {{ eyebrow }}
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 20px; max-width: 960px">
        <h1
          :style="{
            margin: '0',
            fontSize: titleSizePx,
            fontWeight: 600,
            lineHeight: '1.22',
            letterSpacing: '-0.025em',
            color: palette.ink,
            wordBreak: 'break-word',
          }"
        >
          {{ title }}
        </h1>
        <p
          v-if="description"
          :style="{
            margin: '0',
            fontSize: '24px',
            fontWeight: 400,
            lineHeight: '1.55',
            color: palette.inkMuted,
            wordBreak: 'break-word',
          }"
        >
          {{ description }}
        </p>
      </div>

      <div
        :style="{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '24px',
          borderTop: \`1px solid \${palette.border}\`,
          width: '100%',
        }"
      >
        <span
          :style="{
            fontFamily: monoFontFamily,
            fontSize: '18px',
            fontWeight: 400,
            color: palette.inkFaint,
          }"
        >
          {{ siteUrl || siteName }}
        </span>

        <div style="display: flex; flex-direction: row; align-items: center; gap: 8px">
          <div
            :style="{
              width: '18px',
              height: '8px',
              borderRadius: '9999px',
              backgroundColor: palette.borderStrong,
            }"
          />
          <div
            :style="{
              width: '32px',
              height: '8px',
              borderRadius: '9999px',
              backgroundColor: activeAccent,
            }"
          />
        </div>
      </div>
    </div>
  </div>
</template>
`;
}

function buildToneNextOgCardTsx(): string {
  const { surfaces, accents, accentIdUnion } = buildToneOgPaletteData();

  return `// Tone UI Official Next.js (next/og · Satori) OG Image Card (1200x630 · Pure Neutral · Zero-Drift Tokens)
// Server/Edge only — do NOT add "use client" (Next.js ImageResponse executes on Server/Edge).
import type { CSSProperties } from "react";

export type ToneOgTheme = "dark" | "light";
export type ToneOgAccentPreset = ${accentIdUnion};

export const TONE_OG_DIMENSIONS = {
  width: 1200,
  height: 630,
} as const;

export const TONE_OG_SURFACES = ${JSON.stringify(surfaces, null, 2)} as const;

export const TONE_OG_ACCENTS: Record<
  ToneOgAccentPreset,
  { readonly light: string; readonly dark: string; readonly onLight: string; readonly onDark: string }
> = ${JSON.stringify(accents, null, 2)} as const;

export interface ToneOgCardProps {
  title: string;
  description?: string;
  eyebrow?: string;
  siteName?: string;
  siteUrl?: string;
  theme?: ToneOgTheme;
  accent?: ToneOgAccentPreset;
  fontFamily?: string;
  monoFontFamily?: string;
}

export function ToneOgCard({
  title,
  description = "",
  eyebrow = "",
  siteName = "Tone UI",
  siteUrl = "",
  theme = "dark",
  accent = "obsidian",
  fontFamily = "'Instrument Sans', 'Inter', 'Tone CJK OG', 'Noto Sans SC', sans-serif",
  monoFontFamily = "'IBM Plex Mono', 'Tone CJK OG', 'Noto Sans SC', monospace",
}: ToneOgCardProps) {
  const palette = theme === "light" ? TONE_OG_SURFACES.light : TONE_OG_SURFACES.dark;
  const accentEntry = TONE_OG_ACCENTS[accent] ?? TONE_OG_ACCENTS.obsidian;
  const activeAccent = theme === "light" ? accentEntry.light : accentEntry.dark;

  const trimmedLen = title.trim().length;
  const titleFontSize = trimmedLen > 42 ? 44 : trimmedLen > 26 ? 50 : 56;

  const rootStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    padding: 40,
    backgroundColor: palette.bg,
    color: palette.ink,
    fontFamily,
  };

  const frameStyle: CSSProperties = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "48px 56px",
    backgroundColor: palette.surface,
    border: \`1px solid \${palette.border}\`,
    borderRadius: 24,
  };

  return (
    <div style={rootStyle}>
      <div style={frameStyle}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: activeAccent,
              }}
            />
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "-0.015em",
                color: palette.ink,
              }}
            >
              {siteName}
            </span>
          </div>

          {eyebrow ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 16px",
                borderRadius: 9999,
                backgroundColor: palette.stage,
                border: \`1px solid \${palette.border}\`,
                fontSize: 18,
                fontWeight: 500,
                color: palette.inkMuted,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div
            style={{
              display: "flex",
              fontSize: titleFontSize,
              fontWeight: 600,
              lineHeight: 1.22,
              letterSpacing: "-0.025em",
              color: palette.ink,
            }}
          >
            {title}
          </div>
          {description ? (
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 400,
                lineHeight: 1.55,
                color: palette.inkMuted,
              }}
            >
              {description}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: \`1px solid \${palette.border}\`,
            width: "100%",
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 400,
              color: palette.inkFaint,
            }}
          >
            {siteUrl || siteName}
          </span>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 18,
                height: 8,
                borderRadius: 9999,
                backgroundColor: palette.borderStrong,
              }}
            />
            <div
              style={{
                width: 32,
                height: 8,
                borderRadius: 9999,
                backgroundColor: activeAccent,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
`;
}

export interface BuildFrameworkCoreOptions {
  rootDir: string;
  publicPacksDir: string;
  publicRegistryDir: string;
  canonicalOrigin: string;
  /**
   * When `false`, skips reading/rewriting `/r/tone/registry.json` on disk and
   * returns the framework `registryIndexEntries` for the caller to merge once in memory.
   */
  mergeIntoRegistryIndex?: boolean;
}

export interface FrameworkRegistryIndexEntry {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies?: string[];
  files: Array<{ path: string; type: string }>;
  meta: {
    layer: string;
    modular?: boolean;
  };
}

export function frameworkCoreOutputsComplete(opts: BuildFrameworkCoreOptions): boolean {
  const vueComponentsDir = join(opts.rootDir, "packages/vue/src/components");
  const vueSlugs = existsSync(vueComponentsDir)
    ? readdirSync(vueComponentsDir)
        .filter((f) => f.endsWith(".vue"))
        .map((f) => kebabFromVueFile(f))
    : ["button"];

  const requiredPaths = [
    join(opts.rootDir, "packages/tokens/dist/tokens.css"),
    join(opts.rootDir, "packages/tokens/dist/tailwind-v4.css"),
    join(opts.rootDir, "packages/tokens/dist/shadcn-theme.css"),
    join(opts.rootDir, "packages/tokens/dist/tokens.json"),
    join(opts.rootDir, "packages/tokens/dist/figma-variables.json"),
    join(opts.rootDir, "packages/css/dist/components.css"),
    join(opts.rootDir, "packages/css/dist/tone.css"),
    join(opts.rootDir, "packages/css/dist/tone.min.css"),
    ...CSS_BRIDGE_FILES.map((file) => join(opts.rootDir, "packages/css/dist/bridges", file)),
    join(opts.rootDir, "packages/vanilla/dist/tone-vanilla.js"),
    join(opts.rootDir, "packages/vanilla/dist/tone-inspector.js"),
    join(opts.rootDir, "packages/sdk/dist/tone-sdk.js"),
    join(opts.publicPacksDir, "tone/tone.css"),
    join(opts.publicPacksDir, "tone/tone.min.css"),
    ...CSS_BRIDGE_FILES.map((file) => join(opts.publicPacksDir, "tone/bridges", file)),
    join(opts.publicPacksDir, "tone/tone-vanilla.js"),
    join(opts.publicPacksDir, "tone/tone-inspector.js"),
    join(opts.publicPacksDir, "tone/tone-sdk.js"),
    join(opts.publicRegistryDir, "tone/contracts.json"),
    join(opts.publicRegistryDir, "tone/sdk.json"),
    join(opts.publicRegistryDir, "tone/og-image.json"),
    join(opts.publicRegistryDir, "tone/json-render.json"),
    join(opts.publicRegistryDir, "tone/json-render-core.json"),
    join(opts.publicRegistryDir, "tone/json-render-openui.json"),
    join(opts.publicRegistryDir, "tone/json-render-protocols.json"),
    join(opts.publicRegistryDir, "tone/json-render-channels.json"),
    join(opts.publicRegistryDir, "tone/json-render-devtools.json"),
    join(opts.publicRegistryDir, "tone/catalog.json"),
    join(opts.publicRegistryDir, "tone/a2ui-catalog.json"),
    join(opts.publicRegistryDir, "tone/openui-library.json"),
    join(opts.publicRegistryDir, "tone-vue/registry.json"),
    join(opts.publicRegistryDir, "tone-vue/base.json"),
    join(opts.publicRegistryDir, "tone-vue/composables.json"),
    join(opts.publicRegistryDir, "tone-vue/sdk.json"),
    join(opts.publicRegistryDir, "tone-vue/genui.json"),
    join(opts.publicRegistryDir, "tone-vue/og-image.json"),
    ...vueSlugs.map((slug) => join(opts.publicRegistryDir, `tone-vue/${slug}.json`)),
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
export function buildFrameworkAgnosticCore(opts: BuildFrameworkCoreOptions): {
  frameworkRegistryEntries: FrameworkRegistryIndexEntry[];
} {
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
  const { imports, properties, rest: tokensBody } = hoistTopLevelCssRules(builtTokensCss);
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

  // 2b. Validate & emit docs-site pure CSS theme bridges (VitePress, Astro Starlight, Fumadocs)
  const cssBridgesSrcDir = join(rootDir, "packages/css/src/bridges");
  for (const bridgeFile of CSS_BRIDGE_FILES) {
    const srcPath = join(cssBridgesSrcDir, bridgeFile);
    if (!existsSync(srcPath)) {
      throw new Error(`[build-framework-core] Missing CSS bridge source: ${srcPath}`);
    }
    const bridgeCss = readFileSync(srcPath, "utf-8");
    if (/#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(/i.test(stripCssComments(bridgeCss))) {
      throw new Error(
        `[build-framework-core] CSS bridge "${bridgeFile}" must consume semantic --tone-* tokens exclusively (found hardcoded hex/rgb)`
      );
    }
    assertValidCssSyntax(`bridges/${bridgeFile}`, bridgeCss, false);
    writeTextIfChanged(join(cssDistDir, "bridges", bridgeFile), bridgeCss);
    writeTextIfChanged(join(tonePackDir, "bridges", bridgeFile), bridgeCss);
  }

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
      "@tone-ui/json-render/core": join(rootDir, "packages/json-render/src/core/index.ts"),
      "@tone-ui/tokens": join(rootDir, "packages/tokens/src/index.ts"),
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
    rewriteModuleSpecifiersAst(
      readFileSync(join(rootDir, "packages/core/src/web/dom-state.ts"), "utf-8"),
      "dom-state.ts",
      (_spec, ctx) => (ctx.kind === "import" && ctx.isTypeOnly ? null : undefined)
    ).trim(),
    readFileSync(join(rootDir, "packages/core/src/web/format.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/sound.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/motion.ts"), "utf-8").trim(),
    rewriteModuleSpecifiersAst(
      readFileSync(join(rootDir, "packages/core/src/web/motion-kit.ts"), "utf-8"),
      "motion-kit.ts",
      (spec, ctx) =>
        ctx.kind === "import" && /^\.\/motion(?:\.ts)?$/.test(spec) ? null : undefined
    ).trim(),
    readFileSync(join(rootDir, "packages/core/src/web/navigation.ts"), "utf-8").trim(),
    readFileSync(join(rootDir, "packages/core/src/web/viewport.ts"), "utf-8").trim(),
  ].join("\n\n");

  const vueOverlayStackPath = join(rootDir, "packages/vue/src/composables/useToneOverlayStack.ts");
  const vueBaseFiles: Array<{ path: string; type: string; target: string; content: string }> = [
    {
      path: "styles/tone.css",
      type: "registry:file",
      target: "src/styles/tone.css",
      content: fullToneCss,
    },
    {
      path: "styles/tone-tailwind.css",
      type: "registry:file",
      target: "src/styles/tone-tailwind.css",
      content: buildToneTailwindBridgeCss(builtTokensCss),
    },
    {
      path: "lib/tone-core.ts",
      type: "registry:lib",
      target: "src/lib/tone-core.ts",
      content: `${pureCoreLibContent}\n`,
    },
  ];
  assertValidCssSyntax("tone-vue/tone-tailwind.css", vueBaseFiles[1]!.content, false);
  if (existsSync(vueOverlayStackPath)) {
    const rawOverlayStack = readFileSync(vueOverlayStackPath, "utf-8");
    const portableOverlayStack = rewriteModuleSpecifiersAst(
      rawOverlayStack,
      "useToneOverlayStack.ts",
      (spec) => {
        if (spec === "@tonenote/core" || spec.startsWith("@tonenote/core/")) {
          return "../lib/tone-core";
        }
        if (/^\.\.?\//.test(spec) && /\.(?:tsx?|mts|cts)$/.test(spec)) {
          return spec.replace(/\.(?:tsx?|mts|cts)$/, "");
        }
        return undefined;
      }
    );
    vueBaseFiles.push({
      path: "composables/useToneOverlayStack.ts",
      type: "registry:lib",
      target: "src/composables/useToneOverlayStack.ts",
      content: portableOverlayStack,
    });
  }

  const vueBaseItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "base",
    type: "registry:style",
    title: "Tone UI Base (Vue 3 / Nuxt)",
    description:
      "Framework-agnostic Tone UI pure CSS recipes (tone.css), Tailwind CSS v4 @theme bridge (tone-tailwind.css), and zero-framework core utilities for Vue 3 / Nuxt.",
    dependencies: [],
    files: vueBaseFiles,
    docs: 'Tailwind CSS v4 (Vue / Nuxt): import inside your main Tailwind CSS file right after `@import "tailwindcss";` as `@import "./styles/tone.css" layer(components);` followed by `@import "./styles/tone-tailwind.css";` (do not put `tone.css` in a separate `nuxt.config.ts` `css: []` entry when using Tailwind v4, or `tone.*` layers will override `@layer utilities`). Non-Tailwind projects: import `./styles/tone.css` once in `main.ts` or `nuxt.config.ts`.',
  };
  writeTextIfChanged(join(vueRegDir, "base.json"), `${JSON.stringify(vueBaseItem, null, 2)}\n`);

  const portableToneColor = readFileSync(join(rootDir, "packages/core/src/color.ts"), "utf-8");
  const portableThemePresets = readFileSync(
    join(rootDir, "packages/core/src/generated/theme-presets.generated.ts"),
    "utf-8"
  );
  const portableThemeEngine = rewriteModuleSpecifiersAst(
    readFileSync(join(rootDir, "packages/core/src/theme-engine.ts"), "utf-8"),
    "theme-engine.ts",
    (spec) => {
      if (/^\.\/color(?:\.ts)?$/.test(spec)) return "./tone-color";
      if (/^\.\/generated\/theme-presets\.generated(?:\.ts)?$/.test(spec)) {
        return "./tone-theme-presets";
      }
      return undefined;
    }
  );
  const portableThemeController = rewriteModuleSpecifiersAst(
    readFileSync(join(rootDir, "packages/core/src/web/theme-controller.ts"), "utf-8"),
    "theme-controller.ts",
    (spec) => {
      if (/^\.\.\/theme-engine(?:\.ts)?$/.test(spec)) return "./tone-theme-engine";
      if (/^\.\/dom-state(?:\.ts)?$/.test(spec)) return "./tone-core";
      return undefined;
    }
  ).concat('\nexport type { ToneThemeConfig } from "./tone-theme-engine";\n');

  const rawComposables = rewriteVueComposablesForRegistry(
    readFileSync(vueComposablesPath, "utf-8")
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
      raw = rewriteModuleSpecifiersAst(raw, rel, (spec, ctx) =>
        ctx.kind === "export" && /^\.\/adapters\/react(?:\.tsx)?$/.test(spec) ? null : undefined
      );
    }
    return {
      path: `lib/tone-sdk/${rel}`,
      type: "registry:lib",
      target: `src/lib/tone-sdk/${rel}`,
      content: stripRelativeTsExtensions(raw, rel),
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
    const portableSfc = rewriteVueSfcForRegistry(rawSfc, vueFile);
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

  // 5c. Emit Vue 3 Generative UI Runtime Registry Item (/r/tone-vue/genui.json)
  const vueGenuiSrcDir = join(rootDir, "packages/vue/src/genui");
  const jsonRenderCoreSrcDir = join(rootDir, "packages/json-render/src/core");
  const vueGenuiRegistryFiles: Array<{
    path: string;
    type: string;
    target: string;
    content: string;
  }> = [];
  for (const rel of collectPackageSourceFiles(jsonRenderCoreSrcDir)) {
    const raw = readFileSync(join(jsonRenderCoreSrcDir, rel), "utf-8");
    vueGenuiRegistryFiles.push({
      path: `lib/tone-vue-genui/core/${rel}`,
      type: "registry:lib",
      target: `src/lib/tone-vue-genui/core/${rel}`,
      content: stripRelativeTsExtensions(raw, rel),
    });
  }
  const vueGenuiEntries = existsSync(vueGenuiSrcDir)
    ? readdirSync(vueGenuiSrcDir)
        .filter((f) => /\.(?:ts|vue)$/.test(f) && !/\.(?:test|spec)\./.test(f))
        .sort()
    : [];
  for (const entryName of vueGenuiEntries) {
    const raw = readFileSync(join(vueGenuiSrcDir, entryName), "utf-8");
    vueGenuiRegistryFiles.push({
      path: `lib/tone-vue-genui/${entryName}`,
      type: entryName.endsWith(".vue") ? "registry:ui" : "registry:lib",
      target: `src/lib/tone-vue-genui/${entryName}`,
      content: rewriteVueGenuiSourceForRegistry(raw, entryName),
    });
  }
  const vueGenuiDeps = [
    `${canonicalOrigin}/r/tone-vue/base.json`,
    ...vueFiles.map((vf) => `${canonicalOrigin}/r/tone-vue/${kebabFromVueFile(vf)}.json`),
  ];
  const vueGenuiItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "genui",
    type: "registry:lib",
    title: "Tone UI Generative UI Runtime (Vue 3 / Nuxt)",
    description:
      "Zero-React Vue 3 Generative UI renderer (ToneSpecRenderer, ToneSpecNode, useToneSpecRuntime, and 59-component Tone Vue registry backed by all 38 Tone Vue SFCs).",
    dependencies: [],
    registryDependencies: vueGenuiDeps,
    files: vueGenuiRegistryFiles,
    docs: 'Import `ToneSpecRenderer`, `useToneSpecRuntime`, and `defaultToneVueRegistry` from "@/lib/tone-vue-genui". Pair with `/r/tone/catalog.json` or `/r/tone/openui-library.json`.',
    meta: {
      version: TONE_UI_VERSION,
      framework: "vue",
      layer: "L0",
      package: "@tone-ui/vue",
    },
  };
  writeTextIfChanged(join(vueRegDir, "genui.json"), `${JSON.stringify(vueGenuiItem, null, 2)}\n`);
  registryEntries.push({
    name: "genui",
    type: "registry:lib",
    title: vueGenuiItem.title,
    description: vueGenuiItem.description,
    registryDependencies: vueGenuiItem.registryDependencies,
  });

  // 5d. Emit Official Nuxt OG Image (Takumi) Card Registry Item (/r/tone-vue/og-image.json)
  const takumiOgCardSfc = buildToneTakumiOgCardSfc();
  const vueOgImageItem = {
    $schema: "https://shadcn-vue.com/schema/registry-item.json",
    name: "og-image",
    type: "registry:ui",
    title: "Tone UI OG Image Card (Nuxt OG Image / Takumi)",
    description:
      "Official 1200x630 Pure Neutral (Dark & Light) OG image card template for nuxt-og-image Takumi (.takumi.vue) with zero-drift Tone UI palette tokens, 6 curated accents, and bilingual CJK font stack.",
    dependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "components/OgImage/ToneOgCard.takumi.vue",
        type: "registry:ui",
        target: "components/OgImage/ToneOgCard.takumi.vue",
        content: takumiOgCardSfc,
      },
    ],
    docs: 'Nuxt 3 uses `components/OgImage/ToneOgCard.takumi.vue` (move to `app/components/OgImage/` in Nuxt 4). Register CJK fonts with `global: true` in `nuxt.config.ts` via `@nuxt/fonts` (and use `nuxt-og-image >= 6.3.3` for multi-range CJK fallback, or drop a compact `.woff2` CJK subset in `public/fonts/og/`). Render with `defineOgImageComponent("ToneOgCard", { title, description, theme: "dark" })`.',
    meta: {
      version: TONE_UI_VERSION,
      framework: "vue",
      renderer: "takumi",
      dimensions: "1200x630",
    },
  };
  writeTextIfChanged(
    join(vueRegDir, "og-image.json"),
    `${JSON.stringify(vueOgImageItem, null, 2)}\n`
  );
  registryEntries.push({
    name: "og-image",
    type: "registry:ui",
    title: vueOgImageItem.title,
    description: vueOgImageItem.description,
  });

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
  pruneStaleFiles(
    vueRegDir,
    new Set(["registry.json", ...registryEntries.map((entry) => `${entry.name}.json`)]),
    (name) => name.endsWith(".json")
  );

  // 6. Bundle @tone-ui/sdk zero-build ESM browser runtime (core + 14 behaviors + 3 primitives + vanilla + solid + agent/WebMCP; zero React/Vue)
  const sdkDistFile = join(rootDir, "packages/sdk/dist/tone-sdk.js");
  const sdkBrowserEntry = [
    'export * from "./store.ts";',
    'export * from "./primitive.ts";',
    'export * from "./behaviors/index.ts";',
    'export * from "./primitives/index.ts";',
    'export * from "./adapters/vanilla.ts";',
    'export * from "./adapters/solid.ts";',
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
      raw = rewriteSdkIndexForToneRegistry(raw);
    }
    const portable = ensureUseClientDirective(rel, stripRelativeTsExtensions(raw, rel));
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
      "Framework-agnostic headless behaviors (14), composed primitives (Picker, Dialog, Tabs), React 19, SolidJS & Vanilla DOM adapters, and Runtime Agent + W3C WebMCP bridge.",
    dependencies: [],
    files: sdkRegistryFiles,
    docs: 'Import headless primitives and adapters from "@/lib/tone-sdk" (or "@/lib/tone-sdk/adapters/react", "@/lib/tone-sdk/adapters/solid"). For zero-build browser ESM, import directly from "/packs/tone/tone-sdk.js".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      package: "@tone-ui/sdk",
    },
  };
  writeTextIfChanged(join(toneRegDir, "sdk.json"), `${JSON.stringify(sdkRegistryItem, null, 2)}\n`);

  // 7a. Emit Official Next.js (next/og · Satori) OG Image Card Registry Item (/r/tone/og-image.json)
  const nextOgCardTsx = buildToneNextOgCardTsx();
  const ogImageRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "og-image",
    type: "registry:component",
    title: "Tone UI OG Image Card (Next.js next/og · Satori)",
    description:
      "Official 1200x630 Pure Neutral (Dark & Light) Satori JSX OG card for Next.js `next/og` (`ImageResponse`) and `@vercel/og`, with zero-drift Tone UI palette tokens, 6 curated accents, and bilingual CJK font stack.",
    dependencies: [],
    files: [
      {
        path: "components/tone/og-card.tsx",
        type: "registry:component",
        content: nextOgCardTsx,
      },
    ],
    docs: 'Server/Edge only (no `"use client"`). Render inside `app/opengraph-image.tsx` or `app/api/og/route.tsx` with `new ImageResponse(<ToneOgCard title="..." description="..." theme="dark" />, { ...TONE_OG_DIMENSIONS, fonts })`. Pass a local `.ttf`/`.otf` CJK subset buffer via `fonts` for Chinese/Japanese glyphs in Satori.',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L2",
      renderer: "satori",
      dimensions: "1200x630",
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "og-image.json"),
    `${JSON.stringify(ogImageRegistryItem, null, 2)}\n`
  );

  const jsonRenderSrcDir = join(rootDir, "packages/json-render/src");
  const jsonRenderRelFiles = collectPackageSourceFiles(jsonRenderSrcDir);
  const packageJsonRenderFiles = (
    relFiles: readonly string[],
    pkgOpts: { readonly includeBaseDep?: boolean } = {}
  ): {
    files: Array<{ path: string; type: "registry:lib"; content: string }>;
    registryDependencies: string[];
  } => {
    const derivedDeps = new Set<string>(
      pkgOpts.includeBaseDep ? [`${canonicalOrigin}/r/tone/base.json`] : []
    );
    let needsEmailPalettes = false;
    const files: Array<{ path: string; type: "registry:lib"; content: string }> = relFiles.map(
      (rel) => {
        const raw = readFileSync(join(jsonRenderSrcDir, rel), "utf-8");
        const rewritten = rewriteJsonRenderSourceForRegistry(raw, rel, canonicalOrigin);
        for (const dep of rewritten.derivedDeps) {
          derivedDeps.add(dep);
        }
        if (rewritten.needsEmailPalettes) {
          needsEmailPalettes = true;
        }
        const portable = ensureUseClientDirective(rel, rewritten.code);
        return {
          path: `lib/tone-json-render/${rel}`,
          type: "registry:lib" as const,
          content: portable,
        };
      }
    );
    if (needsEmailPalettes) {
      files.push({
        path: "lib/tone-json-render/channels/email-palettes.ts",
        type: "registry:lib",
        content: readFileSync(join(rootDir, "packages/tokens/src/schema/palettes.ts"), "utf-8"),
      });
    }
    return {
      files,
      registryDependencies: [...derivedDeps].sort((a, b) => a.localeCompare(b)),
    };
  };

  // Full backward-compatible @tone-ui/json-render bundle (/r/tone/json-render.json)
  const fullJsonRenderPkg = packageJsonRenderFiles(jsonRenderRelFiles, { includeBaseDep: true });
  const jsonRenderRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render",
    type: "registry:lib",
    title: "Tone UI Generative UI Engine (@tone-ui/json-render)",
    description:
      "Constrained 59-component Tone UI Generative UI catalog, compact prompt compiler, RFC 6902 streaming parser & self-healing repair stream, Chat/HITL tools, W3C WebMCP bridge, offline DevTools, Google A2UI 1.0 & AG-UI adapters, OpenUI compatibility bridge, 8 IM/Email channel compilers, and real Tone React renderer.",
    dependencies: ["zod@^4", "lucide-react"],
    registryDependencies: fullJsonRenderPkg.registryDependencies,
    files: fullJsonRenderPkg.files,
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

  // 7b. Modular on-demand @tone-ui/json-render-* registry items
  const coreTopLevelFiles = new Set([
    "catalog.ts",
    "catalog-extended.ts",
    "spec.ts",
    "registry.tsx",
    "renderer.tsx",
    "chat.tsx",
    "stream.ts",
    "webmcp.ts",
  ]);
  const jsonRenderCorePkg = packageJsonRenderFiles(
    jsonRenderRelFiles.filter((rel) => rel.startsWith("core/") || coreTopLevelFiles.has(rel)),
    { includeBaseDep: true }
  );
  const jsonRenderCoreItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render-core",
    type: "registry:lib",
    title: "Tone UI Generative UI Core (@tone-ui/json-render core)",
    description:
      "Slim core Tone UI Generative UI runtime: 59-component catalog, compact prompt compiler, RFC 6902 streaming parser & repair stream, Chat/HITL tools, W3C WebMCP bridge, and real Tone React renderer (excludes channels, devtools, A2UI, AG-UI, and OpenUI adapters).",
    dependencies: ["zod@^4", "lucide-react"],
    registryDependencies: jsonRenderCorePkg.registryDependencies,
    files: jsonRenderCorePkg.files,
    docs: 'Slim core entrypoints: import from "@/lib/tone-json-render/catalog", "@/lib/tone-json-render/registry", "@/lib/tone-json-render/renderer", "@/lib/tone-json-render/chat", "@/lib/tone-json-render/stream", "@/lib/tone-json-render/webmcp", or "@/lib/tone-json-render/core". Add optional modules on demand (`json-render-openui`, `json-render-protocols`, `json-render-channels`, `json-render-devtools`).',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L3",
      package: "@tone-ui/json-render",
      modular: true,
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render-core.json"),
    `${JSON.stringify(jsonRenderCoreItem, null, 2)}\n`
  );

  const jsonRenderOpenuiPkg = packageJsonRenderFiles(
    jsonRenderRelFiles.filter(
      (rel) =>
        rel.startsWith("core/") ||
        rel === "catalog.ts" ||
        rel === "catalog-extended.ts" ||
        rel === "spec.ts" ||
        rel.startsWith("openui/") ||
        rel.startsWith("ag-ui/")
    )
  );
  const jsonRenderOpenuiItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render-openui",
    type: "registry:lib",
    title: "Tone UI OpenUI & AG-UI Bridge (@tone-ui/json-render/openui)",
    description:
      "Zero-React OpenUI & AG-UI compatibility bundle: 59-component Tone catalog, 4-layer OpenUI DI adapter (React 59 / Vue 38+), zero-prompt-change OpenUI ParseResult-to-ToneSpec compat bridge, and zero-dependency AG-UI SSE adapter (requires only zod@^4).",
    dependencies: ["zod@^4"],
    files: jsonRenderOpenuiPkg.files,
    docs: 'Zero-React OpenUI & AG-UI bundle (no UI component dependencies). Import from "@/lib/tone-json-render/openui", "@/lib/tone-json-render/ag-ui", "@/lib/tone-json-render/catalog", and "@/lib/tone-json-render/core".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      package: "@tone-ui/json-render",
      modular: true,
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render-openui.json"),
    `${JSON.stringify(jsonRenderOpenuiItem, null, 2)}\n`
  );

  const jsonRenderProtocolsPkg = packageJsonRenderFiles(
    jsonRenderRelFiles.filter(
      (rel) =>
        rel.startsWith("core/") ||
        rel === "spec.ts" ||
        rel.startsWith("a2ui/") ||
        rel.startsWith("ag-ui/")
    )
  );
  const jsonRenderProtocolsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render-protocols",
    type: "registry:lib",
    title: "Tone UI Agent Protocol Adapters (Google A2UI 1.0 & AG-UI)",
    description:
      "Zero-React agent protocol adapter bundle pairing the Tone GenUI core runtime with bidirectional Google A2UI 1.0 and zero-dependency AG-UI SSE adapters (requires only zod@^4).",
    dependencies: ["zod@^4"],
    files: jsonRenderProtocolsPkg.files,
    docs: 'Zero-React A2UI 1.0 & AG-UI protocol adapters. Import from "@/lib/tone-json-render/a2ui", "@/lib/tone-json-render/ag-ui", and "@/lib/tone-json-render/core".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      package: "@tone-ui/json-render",
      modular: true,
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render-protocols.json"),
    `${JSON.stringify(jsonRenderProtocolsItem, null, 2)}\n`
  );

  const jsonRenderChannelsPkg = packageJsonRenderFiles(
    jsonRenderRelFiles.filter(
      (rel) => rel.startsWith("core/") || rel === "spec.ts" || rel.startsWith("channels/")
    )
  );
  const jsonRenderChannelsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render-channels",
    type: "registry:lib",
    title: "Tone UI Multi-Channel Compilers (8 IM & Email Targets)",
    description:
      "Zero-React, zero-dependency Anti-LCD channel compilers targeting Feishu, DingTalk, WeCom, Slack, Discord, Microsoft Teams, Telegram, and inline-CSS Email with single-source Pure Neutral palettes.",
    dependencies: [],
    files: jsonRenderChannelsPkg.files,
    docs: 'Zero-React 8-channel IM & Email compilers. Import from "@/lib/tone-json-render/channels" and "@/lib/tone-json-render/core".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      package: "@tone-ui/json-render",
      modular: true,
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render-channels.json"),
    `${JSON.stringify(jsonRenderChannelsItem, null, 2)}\n`
  );

  const jsonRenderDevtoolsPkg = packageJsonRenderFiles(
    jsonRenderRelFiles.filter((rel) => rel.startsWith("devtools/"))
  );
  const jsonRenderDevtoolsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "json-render-devtools",
    type: "registry:lib",
    title: "Tone UI Offline Generative UI DevTools",
    description:
      "100% pure-static, zero-telemetry ToneGenUIDevtools workbench with deterministic stream chunker convergence verifier, live tree/validation inspector, compact prompt budget calculator, and proxy mock action sandbox.",
    dependencies: [],
    registryDependencies: [
      `${canonicalOrigin}/r/tone/base.json`,
      `${canonicalOrigin}/r/tone/json-render-core.json`,
    ],
    files: jsonRenderDevtoolsPkg.files,
    docs: 'Offline zero-telemetry DevTools workbench. Import `ToneGenUIDevtools`, `verifyStreamConvergence`, and `createMockActionHandler` from "@/lib/tone-json-render/devtools".',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L3",
      package: "@tone-ui/json-render",
      modular: true,
    },
  };
  writeTextIfChanged(
    join(toneRegDir, "json-render-devtools.json"),
    `${JSON.stringify(jsonRenderDevtoolsItem, null, 2)}\n`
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

  // 9. Build framework `registry:lib` entries (`sdk`, `og-image`, `json-render*`) and optionally merge into `/r/tone/registry.json`
  const frameworkLibItems = [
    sdkRegistryItem,
    ogImageRegistryItem,
    jsonRenderRegistryItem,
    jsonRenderCoreItem,
    jsonRenderOpenuiItem,
    jsonRenderProtocolsItem,
    jsonRenderChannelsItem,
    jsonRenderDevtoolsItem,
  ];
  const frameworkRegistryEntries: FrameworkRegistryIndexEntry[] = frameworkLibItems.map((item) => ({
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies,
    ...("registryDependencies" in item &&
    Array.isArray(item.registryDependencies) &&
    item.registryDependencies.length > 0
      ? { registryDependencies: item.registryDependencies }
      : {}),
    files: item.files.map(({ path, type }) => ({ path, type })),
    meta: {
      layer: item.meta.layer,
      ...("modular" in item.meta ? { modular: item.meta.modular } : {}),
    },
  }));

  const toneRegistryIndexPath = join(toneRegDir, "registry.json");
  if (opts.mergeIntoRegistryIndex !== false && existsSync(toneRegistryIndexPath)) {
    const registryIndex = JSON.parse(readFileSync(toneRegistryIndexPath, "utf-8")) as {
      $schema?: string;
      name?: string;
      homepage?: string;
      items?: Array<{
        name: string;
        type: string;
        title?: string;
        description?: string;
        dependencies?: string[];
        registryDependencies?: string[];
        files?: Array<{ path: string; type: string; target?: string }>;
        meta?: Record<string, unknown>;
      }>;
    };
    const frameworkLibNames = new Set(frameworkRegistryEntries.map((item) => item.name));
    const existingItems = (registryIndex.items ?? []).filter(
      (entry) => !frameworkLibNames.has(entry.name)
    );
    registryIndex.items = [...existingItems, ...frameworkRegistryEntries];
    writeTextIfChanged(toneRegistryIndexPath, `${JSON.stringify(registryIndex, null, 2)}\n`);
  }

  return { frameworkRegistryEntries };
}

if (isDirectExecution(import.meta.url)) {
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
