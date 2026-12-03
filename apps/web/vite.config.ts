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
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
      "@registry": resolve(import.meta.dirname, "../../registry"),
      react: resolve(import.meta.dirname, "./node_modules/react"),
      "react-dom": resolve(import.meta.dirname, "./node_modules/react-dom"),
      "lucide-react": resolve(import.meta.dirname, "./node_modules/lucide-react"),
      motion: resolve(import.meta.dirname, "./node_modules/motion"),
    },
  },
});
