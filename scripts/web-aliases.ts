import { resolve } from "node:path";

export interface WebAliasEntry {
  find: string | RegExp;
  replacement: string;
}

/**
 * Single source of truth for Vite & Vitest module aliases so `registry/` sources
 * (outside the `@tonenote/web` package boundary) resolve deterministically against
 * `apps/web/node_modules` with zero config drift between build and test runners.
 */
export function createWebAliases(options: {
  webRoot: string;
  registryRoot: string;
}): WebAliasEntry[] {
  const { webRoot, registryRoot } = options;
  const webNodeModules = resolve(webRoot, "./node_modules");
  const packagesRoot = resolve(registryRoot, "../packages");

  return [
    { find: "@", replacement: resolve(webRoot, "./src") },
    { find: "@registry", replacement: registryRoot },
    { find: "@tone-ui/tokens", replacement: resolve(packagesRoot, "tokens/src/index.ts") },
    {
      find: "@tone-ui/sdk/behaviors",
      replacement: resolve(packagesRoot, "sdk/src/behaviors/index.ts"),
    },
    {
      find: "@tone-ui/sdk/primitives",
      replacement: resolve(packagesRoot, "sdk/src/primitives/index.ts"),
    },
    {
      find: "@tone-ui/sdk/react",
      replacement: resolve(packagesRoot, "sdk/src/adapters/react.tsx"),
    },
    { find: "@tone-ui/sdk/vue", replacement: resolve(packagesRoot, "sdk/src/adapters/vue.ts") },
    {
      find: "@tone-ui/sdk/solid",
      replacement: resolve(packagesRoot, "sdk/src/adapters/solid.ts"),
    },
    {
      find: "@tone-ui/sdk/vanilla",
      replacement: resolve(packagesRoot, "sdk/src/adapters/vanilla.ts"),
    },
    { find: "@tone-ui/sdk/agent", replacement: resolve(packagesRoot, "sdk/src/agent.ts") },
    { find: "@tone-ui/sdk", replacement: resolve(packagesRoot, "sdk/src/index.ts") },
    {
      find: "@tone-ui/vue/genui",
      replacement: resolve(packagesRoot, "vue/src/genui/index.ts"),
    },
    {
      find: "@tone-ui/vue/composables",
      replacement: resolve(packagesRoot, "vue/src/composables.ts"),
    },
    {
      find: "@tone-ui/vue",
      replacement: resolve(packagesRoot, "vue/src/index.ts"),
    },
    {
      find: "@tone-ui/json-render/catalog",
      replacement: resolve(packagesRoot, "json-render/src/catalog.ts"),
    },
    {
      find: "@tone-ui/json-render/spec",
      replacement: resolve(packagesRoot, "json-render/src/spec.ts"),
    },
    {
      find: "@tone-ui/json-render/registry",
      replacement: resolve(packagesRoot, "json-render/src/registry.tsx"),
    },
    {
      find: "@tone-ui/json-render/renderer",
      replacement: resolve(packagesRoot, "json-render/src/renderer.tsx"),
    },
    {
      find: "@tone-ui/json-render/core",
      replacement: resolve(packagesRoot, "json-render/src/core/index.ts"),
    },
    {
      find: "@tone-ui/json-render/stream",
      replacement: resolve(packagesRoot, "json-render/src/stream.ts"),
    },
    {
      find: "@tone-ui/json-render/chat",
      replacement: resolve(packagesRoot, "json-render/src/chat.tsx"),
    },
    {
      find: "@tone-ui/json-render/webmcp",
      replacement: resolve(packagesRoot, "json-render/src/webmcp.ts"),
    },
    {
      find: "@tone-ui/json-render/devtools",
      replacement: resolve(packagesRoot, "json-render/src/devtools/index.ts"),
    },
    {
      find: "@tone-ui/json-render/a2ui",
      replacement: resolve(packagesRoot, "json-render/src/a2ui/index.ts"),
    },
    {
      find: "@tone-ui/json-render/channels",
      replacement: resolve(packagesRoot, "json-render/src/channels/index.ts"),
    },
    {
      find: "@tone-ui/json-render/openui",
      replacement: resolve(packagesRoot, "json-render/src/openui/index.ts"),
    },
    {
      find: "@tone-ui/json-render/ag-ui",
      replacement: resolve(packagesRoot, "json-render/src/ag-ui/index.ts"),
    },
    {
      find: "@tone-ui/json-render",
      replacement: resolve(packagesRoot, "json-render/src/index.ts"),
    },
    { find: "react-dom", replacement: resolve(webNodeModules, "react-dom") },
    { find: "react", replacement: resolve(webNodeModules, "react") },
    { find: "clsx", replacement: resolve(webNodeModules, "clsx/dist/clsx.mjs") },
    {
      find: "tailwind-merge",
      replacement: resolve(webNodeModules, "tailwind-merge/dist/bundle-mjs.mjs"),
    },
    {
      find: "@floating-ui/react/utils",
      replacement: resolve(webNodeModules, "@floating-ui/react/dist/floating-ui.react.utils.mjs"),
    },
    {
      find: "@floating-ui/react",
      replacement: resolve(webNodeModules, "@floating-ui/react/dist/floating-ui.react.mjs"),
    },
    {
      find: "@react-symbols/icons/utils",
      replacement: resolve(webNodeModules, "@react-symbols/icons/build/utils/index.mjs"),
    },
    {
      find: "@react-symbols/icons",
      replacement: resolve(webNodeModules, "@react-symbols/icons/build/index.mjs"),
    },
    { find: "lucide-react", replacement: resolve(webNodeModules, "lucide-react") },
    { find: "motion/react", replacement: resolve(webNodeModules, "motion/dist/es/react.mjs") },
    { find: "motion", replacement: resolve(webNodeModules, "motion") },
    {
      find: /^@base-ui\/react\/(.+)$/,
      replacement: `${resolve(webNodeModules, "@base-ui/react")}/$1/index.mjs`,
    },
    { find: "@base-ui/react", replacement: resolve(webNodeModules, "@base-ui/react/index.mjs") },
    {
      find: "@tanstack/react-table/legacy",
      replacement: resolve(webNodeModules, "@tanstack/react-table/dist/legacy.js"),
    },
    {
      find: "@tanstack/react-table/flex-render",
      replacement: resolve(webNodeModules, "@tanstack/react-table/dist/flex-render.js"),
    },
    {
      find: "@tanstack/react-table",
      replacement: resolve(webNodeModules, "@tanstack/react-table/dist/index.js"),
    },
    {
      find: "@tanstack/react-virtual",
      replacement: resolve(webNodeModules, "@tanstack/react-virtual/dist/esm/index.js"),
    },
    {
      find: "@tanstack/react-form",
      replacement: resolve(webNodeModules, "@tanstack/react-form/dist/esm/index.js"),
    },
    {
      find: "streamdown/styles.css",
      replacement: resolve(webNodeModules, "streamdown/styles.css"),
    },
    { find: "streamdown", replacement: resolve(webNodeModules, "streamdown/dist/index.js") },
    {
      find: "shiki/core",
      replacement: resolve(webNodeModules, "shiki/dist/core.mjs"),
    },
    {
      find: "shiki/engine/javascript",
      replacement: resolve(webNodeModules, "shiki/dist/engine-javascript.mjs"),
    },
    {
      find: "shiki",
      replacement: resolve(webNodeModules, "shiki/dist/index.mjs"),
    },
    {
      find: /^@shikijs\/langs\/(.+)$/,
      replacement: `${resolve(webNodeModules, "@shikijs/langs/dist")}/$1.mjs`,
    },
    { find: "diff", replacement: resolve(webNodeModules, "diff/libesm/index.js") },
    { find: "d3-scale", replacement: resolve(webNodeModules, "d3-scale/dist/d3-scale.mjs") },
    { find: "d3-shape", replacement: resolve(webNodeModules, "d3-shape/dist/d3-shape.mjs") },
    { find: "d3-array", replacement: resolve(webNodeModules, "d3-array/dist/d3-array.mjs") },
    {
      find: "d3-delaunay",
      replacement: resolve(webNodeModules, "d3-delaunay/dist/d3-delaunay.mjs"),
    },
    {
      find: /^date-fns\/(.+)$/,
      replacement: `${resolve(webNodeModules, "date-fns")}/$1.js`,
    },
    { find: "date-fns", replacement: resolve(webNodeModules, "date-fns/index.js") },
    {
      find: "react-resizable-panels",
      replacement: resolve(webNodeModules, "react-resizable-panels/dist/react-resizable-panels.js"),
    },
    {
      find: /^@dnd-kit\/react\/(.+)$/,
      replacement: `${resolve(webNodeModules, "@dnd-kit/react")}/$1.js`,
    },
    { find: "@dnd-kit/react", replacement: resolve(webNodeModules, "@dnd-kit/react/index.js") },
    {
      find: "embla-carousel-react",
      replacement: resolve(webNodeModules, "embla-carousel-react/esm/embla-carousel-react.esm.js"),
    },
    {
      find: "@number-flow/react",
      replacement: resolve(webNodeModules, "@number-flow/react/dist/index.mjs"),
    },
    { find: "culori", replacement: resolve(webNodeModules, "culori/src/index.js") },
    {
      find: "@leeoniya/ufuzzy",
      replacement: resolve(webNodeModules, "@leeoniya/ufuzzy/dist/uFuzzy.mjs"),
    },
    {
      find: "@xyflow/react/dist/style.css",
      replacement: resolve(webNodeModules, "@xyflow/react/dist/style.css"),
    },
    {
      find: "@xyflow/react/dist/base.css",
      replacement: resolve(webNodeModules, "@xyflow/react/dist/base.css"),
    },
    {
      find: "@xyflow/react",
      replacement: resolve(webNodeModules, "@xyflow/react/dist/index.js"),
    },
    {
      find: "@use-gesture/react",
      replacement: resolve(webNodeModules, "@use-gesture/react/dist/use-gesture-react.esm.js"),
    },
    {
      find: "@internationalized/date",
      replacement: resolve(webNodeModules, "@internationalized/date/dist/index.js"),
    },
    {
      find: "tinykeys",
      replacement: resolve(webNodeModules, "tinykeys/dist/tinykeys.mjs"),
    },
    {
      find: "react-dropzone",
      replacement: resolve(webNodeModules, "react-dropzone/dist/index.js"),
    },
    {
      find: /^zod$/,
      replacement: resolve(webNodeModules, "zod/index.js"),
    },
    {
      find: "@tiptap/react",
      replacement: resolve(webNodeModules, "@tiptap/react/dist/index.js"),
    },
    {
      find: "@tiptap/starter-kit",
      replacement: resolve(webNodeModules, "@tiptap/starter-kit/dist/index.js"),
    },
    {
      find: "@tiptap/extension-placeholder",
      replacement: resolve(webNodeModules, "@tiptap/extension-placeholder/dist/index.js"),
    },
    {
      find: "@ai-sdk/react",
      replacement: resolve(webNodeModules, "@ai-sdk/react/dist/index.js"),
    },
    {
      find: "ai",
      replacement: resolve(webNodeModules, "ai/dist/index.js"),
    },
  ];
}
