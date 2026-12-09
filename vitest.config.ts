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
        find: "streamdown/styles.css",
        replacement: resolve(webNodeModules, "streamdown/styles.css"),
      },
      { find: "streamdown", replacement: resolve(webNodeModules, "streamdown/dist/index.js") },
    ],
  },
});
