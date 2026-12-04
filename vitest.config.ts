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
      { find: "lucide-react", replacement: resolve(webNodeModules, "lucide-react") },
      { find: "motion/react", replacement: resolve(webNodeModules, "motion/dist/es/react.mjs") },
      { find: "motion", replacement: resolve(webNodeModules, "motion") },
    ],
  },
});
