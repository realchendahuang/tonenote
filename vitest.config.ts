import { resolve } from "node:path";
import { defineConfig } from "vitest/config";
import { createWebAliases } from "./scripts/web-aliases.ts";

export default defineConfig({
  resolve: {
    alias: createWebAliases({
      webRoot: resolve(import.meta.dirname, "./apps/web"),
      registryRoot: resolve(import.meta.dirname, "./registry"),
    }),
  },
  test: {
    exclude: ["**/node_modules/**", "**/dist/**", "**/e2e/**"],
  },
});
