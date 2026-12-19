import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { createWebAliases } from "../../scripts/web-aliases.ts";

function handleRolldownWarning(
  warning: { code?: string; id?: string; message?: string },
  defaultHandler: (warning: { code?: string; id?: string; message?: string }) => void
): void {
  // `@xyflow/react` bundles `react-compiler-runtime`, whose published dist carries a
  // compile-time `"use no memo"` directive that Rolldown strips safely at bundle time.
  if (
    warning.code === "MODULE_LEVEL_DIRECTIVE" &&
    warning.id?.includes("react-compiler-runtime") &&
    warning.message?.includes("use no memo")
  ) {
    return;
  }
  defaultHandler(warning);
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? {
        outDir: "dist/prerender",
        ssr: true,
        minify: false,
        rolldownOptions: {
          onwarn: handleRolldownWarning,
          output: {
            // Single temporary Node bundle for static SSG prerendering — avoids
            // ineffective dynamic-import notices where `entry-prerender.tsx`
            // eagerly loads routes that `route-loaders.ts` splits for the browser.
            codeSplitting: false,
          },
        },
      }
    : {
        outDir: "dist/client",
        // Keep entry shell stable (`/app/index.js` + `/app/style.css` with ETag revalidation)
        // and omit volatile per-chunk `<link rel="modulepreload">` lists from prerendered HTML
        // so editing one route never invalidates all 2,372 static HTML pages on Cloudflare deploy.
        modulePreload: false,
        rolldownOptions: {
          onwarn: handleRolldownWarning,
          output: {
            entryFileNames: "app/[name].js",
            chunkFileNames: "assets/[name]-[hash].js",
            assetFileNames: (assetInfo) => {
              const names = assetInfo.names ?? (assetInfo.name ? [assetInfo.name] : []);
              if (names.some((name) => name === "index.css" || name.endsWith("/index.css"))) {
                return "app/style.css";
              }
              return "assets/[name]-[hash][extname]";
            },
            codeSplitting: {
              groups: [
                {
                  name: "vite-preload",
                  test: /vite[\\/]preload-helper/,
                  priority: 50,
                },
                {
                  // Keep React runtime & ultra-small shared utilities isolated at high priority
                  // so lazy vendor chunks (`tiptap`, `streamdown`, `shiki`) never pull them into entry preload.
                  name: "react-core",
                  test: /node_modules[\\/](?:react|react-dom|scheduler|use-sync-external-store|clsx|tailwind-merge)[\\/]/,
                  priority: 45,
                },
                {
                  name: "tanstack-router",
                  test: /node_modules[\\/]@tanstack[\\/](?:react-router|router-core|history|store|react-store)/,
                  priority: 35,
                },
                {
                  name: "lucide-icons",
                  test: /node_modules[\\/]lucide-react/,
                  priority: 30,
                },
                {
                  name: "motion-vendor",
                  test: /node_modules[\\/](?:motion|framer-motion)/,
                  priority: 30,
                },
                {
                  name: "floating-ui-vendor",
                  test: /node_modules[\\/]@floating-ui/,
                  priority: 28,
                },
                {
                  name: "d3-vendor",
                  test: /node_modules[\\/](?:d3-scale|d3-shape|d3-array|d3-delaunay|delaunator|d3-interpolate|d3-color|d3-format|d3-time|d3-path|d3-selection|d3-drag|d3-zoom|d3-transition|d3-dispatch|d3-timer|d3-ease|internmap|robust-predicates)/,
                  priority: 27,
                },
                {
                  name: "shiki-vendor",
                  test: /node_modules[\\/](?:shiki|@shikijs[\\/]core|@shikijs[\\/]engine-javascript|@shikijs[\\/]types)/,
                  priority: 26,
                },
                {
                  name: "html-parser-vendor",
                  test: /node_modules[\\/](?:parse5|hast-[^\\/]+|rehype-[^\\/]+|property-information|html-url-attributes|decode-named-character-reference|character-entities|comma-separated-tokens|space-separated-tokens|web-namespaces|zwitch)[\\/]/,
                  priority: 26,
                },
                {
                  name: "markdown-parser-vendor",
                  test: /node_modules[\\/](?:micromark(?:-[^\\/]+)?|mdast-[^\\/]+|remark-[^\\/]+|unified|unist-[^\\/]+|vfile(?:-[^\\/]+)?|marked|remend|bail|trough|is-plain-obj|devlop|ccount|escape-string-regexp|markdown-table|longest-streak|trim-lines)[\\/]/,
                  priority: 26,
                },
                {
                  name: "streamdown-vendor",
                  test: /node_modules[\\/]streamdown/,
                  priority: 25,
                },
                {
                  name: "xyflow-vendor",
                  test: /node_modules[\\/]@xyflow[\\/]/,
                  priority: 25,
                },
                {
                  name: "tiptap-vendor",
                  test: /node_modules[\\/](?:@tiptap|prosemirror)/,
                  priority: 24,
                },
              ],
            },
          },
        },
      },
  ssr: {
    noExternal: [
      /^@tonenote\//,
      /^@tone-ui\//,
      /^@base-ui\//,
      /^@tanstack\//,
      /^motion/,
      /^lucide-react/,
      /^@number-flow\//,
      /^@xyflow\//,
      /^@tiptap\//,
      /^streamdown/,
      /^@dnd-kit\//,
      /^embla-carousel/,
      /^react-resizable-panels/,
      /^react-dropzone/,
    ],
  },
  resolve: {
    alias: createWebAliases({
      webRoot: import.meta.dirname,
      registryRoot: resolve(import.meta.dirname, "../../registry"),
    }),
  },
}));
