import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const webNodeModules = resolve(import.meta.dirname, "./node_modules");

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cloudflare({
      configPath: "./wrangler.jsonc",
    }),
  ],
  environments: {
    tonenote: {
      build: {
        minify: true,
      },
    },
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: "vite-preload",
                  test: /vite\/preload-helper/,
                  priority: 50,
                },
                {
                  name: "lucide-icons",
                  test: /node_modules\/lucide-react/,
                  priority: 30,
                },
                {
                  name: "motion-vendor",
                  test: /node_modules\/(?:motion|framer-motion)/,
                  priority: 30,
                },
                {
                  name: "base-ui-vendor",
                  test: /node_modules\/(?:@base-ui|@floating-ui)/,
                  priority: 30,
                },
                {
                  name: "markdown-vendor",
                  test: /node_modules\/(?:streamdown|shiki|@shikijs)/,
                  priority: 25,
                },
                {
                  name: "xyflow-vendor",
                  test: /node_modules\/(?:@xyflow|d3-zoom|d3-drag|d3-selection)/,
                  priority: 25,
                },
                {
                  name: "d3-vendor",
                  test: /node_modules\/(?:d3-scale|d3-shape|d3-array|d3-interpolate|d3-color|d3-format|d3-time|d3-path)/,
                  priority: 22,
                },
                {
                  name: "gallery-index",
                  test: /packages\/core\/src\/generated\/gallery-index/,
                  priority: 20,
                },
              ],
            },
          },
        },
      },
    },
  },
  resolve: {
    alias: [
      { find: "@", replacement: resolve(import.meta.dirname, "./src") },
      { find: "@registry", replacement: resolve(import.meta.dirname, "../../registry") },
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
