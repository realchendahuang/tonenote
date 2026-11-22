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
