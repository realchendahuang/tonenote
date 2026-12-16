import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { createWebAliases } from "./scripts/web-aliases.ts";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: createWebAliases({
      webRoot: resolve(import.meta.dirname, "./apps/web"),
      registryRoot: resolve(import.meta.dirname, "./registry"),
    }),
  },
  test: {
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/e2e/**",
      "packages/native-kotlin/**",
      "packages/native-swift/**",
    ],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: [
        "packages/tokens/src/**/*.ts",
        "packages/core/src/**/*.ts",
        "packages/vanilla/src/**/*.ts",
        "packages/vue/src/**/*.ts",
        "packages/sdk/src/**/*.ts",
        "packages/json-render/src/**/*.{ts,tsx}",
        "packages/cli/src/**/*.mjs",
        "registry/systems/brands/tone/modules/**/*.{ts,tsx}",
        "apps/web/src/**/*.{ts,tsx}",
        "scripts/**/*.ts",
      ],
      exclude: ["**/__tests__/**", "**/generated/**", "**/*.d.ts"],
    },
  },
});
