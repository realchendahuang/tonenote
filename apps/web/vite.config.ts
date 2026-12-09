import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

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
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes("node_modules/lucide-react")) {
                return "lucide-icons";
              }
              if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
                return "motion-vendor";
              }
              if (id.includes("node_modules/@base-ui")) {
                return "base-ui-vendor";
              }
              if (id.includes("node_modules/streamdown") || id.includes("node_modules/shiki")) {
                return "markdown-vendor";
              }
              if (id.includes("packages/core/src/generated/gallery-index")) {
                return "gallery-index";
              }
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
      { find: "react-dom", replacement: resolve(import.meta.dirname, "./node_modules/react-dom") },
      { find: "react", replacement: resolve(import.meta.dirname, "./node_modules/react") },
      {
        find: "@react-symbols/icons/utils",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@react-symbols/icons/build/utils/index.mjs"
        ),
      },
      {
        find: "@react-symbols/icons",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@react-symbols/icons/build/index.mjs"
        ),
      },
      {
        find: "lucide-react",
        replacement: resolve(import.meta.dirname, "./node_modules/lucide-react"),
      },
      { find: "motion", replacement: resolve(import.meta.dirname, "./node_modules/motion") },
      {
        find: /^@base-ui\/react\/(.+)$/,
        replacement: `${resolve(import.meta.dirname, "./node_modules/@base-ui/react")}/$1/index.mjs`,
      },
      {
        find: "@base-ui/react",
        replacement: resolve(import.meta.dirname, "./node_modules/@base-ui/react/index.mjs"),
      },
      {
        find: "@tanstack/react-table/legacy",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@tanstack/react-table/dist/legacy.js"
        ),
      },
      {
        find: "@tanstack/react-table/flex-render",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@tanstack/react-table/dist/flex-render.js"
        ),
      },
      {
        find: "@tanstack/react-table",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@tanstack/react-table/dist/index.js"
        ),
      },
      {
        find: "@tanstack/react-virtual",
        replacement: resolve(
          import.meta.dirname,
          "./node_modules/@tanstack/react-virtual/dist/esm/index.js"
        ),
      },
      {
        find: "streamdown/styles.css",
        replacement: resolve(import.meta.dirname, "./node_modules/streamdown/styles.css"),
      },
      {
        find: "streamdown",
        replacement: resolve(import.meta.dirname, "./node_modules/streamdown/dist/index.js"),
      },
    ],
  },
});
