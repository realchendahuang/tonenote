import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

const webNodeModules = resolve(import.meta.dirname, "./apps/web/node_modules");

export default defineConfig({
  resolve: {
    alias: [
      { find: "@", replacement: resolve(import.meta.dirname, "./apps/web/src") },
      { find: "@registry", replacement: resolve(import.meta.dirname, "./registry") },
      { find: "react-dom", replacement: resolve(webNodeModules, "react-dom") },
      { find: "react", replacement: resolve(webNodeModules, "react") },
      { find: "clsx", replacement: resolve(webNodeModules, "clsx/dist/clsx.mjs") },
      {
        find: "tailwind-merge",
        replacement: resolve(webNodeModules, "tailwind-merge/dist/bundle-mjs.mjs"),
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
        find: /^date-fns\/(.+)$/,
        replacement: `${resolve(webNodeModules, "date-fns")}/$1.js`,
      },
      { find: "date-fns", replacement: resolve(webNodeModules, "date-fns/index.js") },
      {
        find: "react-resizable-panels",
        replacement: resolve(
          webNodeModules,
          "react-resizable-panels/dist/react-resizable-panels.js"
        ),
      },
      {
        find: /^@dnd-kit\/react\/(.+)$/,
        replacement: `${resolve(webNodeModules, "@dnd-kit/react")}/$1.js`,
      },
      { find: "@dnd-kit/react", replacement: resolve(webNodeModules, "@dnd-kit/react/index.js") },
      {
        find: "embla-carousel-react",
        replacement: resolve(
          webNodeModules,
          "embla-carousel-react/esm/embla-carousel-react.esm.js"
        ),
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
    ],
  },
});
