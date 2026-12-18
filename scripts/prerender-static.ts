/* ==========================================================================
 * Tone UI · Pure-Static SSG Prerender Pipeline (All Localized Routes)
 *
 * 1. Compiles `apps/web/src/entry-prerender.tsx` into temporary `dist/prerender/`
 * 2. Seeds `/r/tone/manifest.json` so every component detail page prerenders full API tables
 * 3. Renders all static routes (`/`, `/en/*`, `/zh/*`, `404.html`) into `dist/client/`
 *    with per-page `<html lang>`, `<title>`, `<meta>`, `canonical`, `hreflang`, `JSON-LD`,
 *    `<link rel="alternate" type="text/markdown">`, and complete prerendered HTML markup
 * 4. Hard-asserts zero unresolved loading skeletons across all non-404 routes
 * 5. Removes temporary `dist/prerender/` so zero server artifacts remain in `dist/`
 * ========================================================================== */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { transformSync } from "esbuild";
import { assertPathInsideDir, isDirectExecution } from "./_shared/fs.ts";
import {
  buildWebSiteJsonLd,
  CANONICAL_PRODUCTION_ORIGIN,
  escapeXml,
  listAllStaticRoutes,
  resolvePageMeta,
  type PageMeta,
} from "./site-meta.ts";

const ROOT = resolve(import.meta.dirname, "..");
const WEB_ROOT = join(ROOT, "apps/web");
const CLIENT_DIST = join(WEB_ROOT, "dist/client");
const PRERENDER_DIST = join(WEB_ROOT, "dist/prerender");
const PUBLIC_MANIFEST_PATH = join(WEB_ROOT, "public/r/tone/manifest.json");

const FORBIDDEN_SKELETON_MARKERS = [
  'aria-label="Loading"',
  'aria-label="Loading specification"',
  'aria-label="Loading preview"',
  'aria-label="加载预览中"',
] as const;

interface PrerenderModule {
  seedPrerenderManifest: (manifest: unknown) => void;
  renderStaticRoute: (pathname: string) => Promise<string>;
  getPrerenderContentStats?: () => { loadedPairs: number };
}

export function replaceTagAttr(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) {
    throw new Error(`Template missing expected meta pattern: ${pattern}`);
  }
  // Functional replacement prevents `$&`, `$$`, `$'`, `` $` `` in rendered HTML/JSON from being interpolated
  return html.replace(pattern, () => replacement);
}

export function injectPageMetaAndHtml(
  templateHtml: string,
  meta: PageMeta,
  appHtml: string
): string {
  const safeTitle = escapeXml(meta.title);
  const safeDesc = escapeXml(meta.description);
  const safeCanonical = escapeXml(meta.canonicalUrl);
  const safeOgImage = escapeXml(meta.ogImageUrl);
  const safeRobots = escapeXml(meta.robots);
  const safeMarkdownUrl = escapeXml(meta.markdownAlternateUrl);
  const jsonLd = buildWebSiteJsonLd(meta, CANONICAL_PRODUCTION_ORIGIN);

  const hreflangTags =
    meta.status === 200
      ? [
          ...meta.alternates.map(
            (alt) =>
              `    <link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
          ),
          `    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.defaultAlternateUrl)}" />`,
        ].join("\n")
      : "";

  const cjkStylesheetTag =
    meta.htmlLang === "zh-CN"
      ? `    <link id="tone-cjk-webfont" rel="stylesheet" href="/fonts/tone-fonts-cjk.css" media="print" data-tone-async-stylesheet="true" />\n    <noscript><link rel="stylesheet" href="/fonts/tone-fonts-cjk.css" /></noscript>`
      : "";

  let html = templateHtml;
  html = replaceTagAttr(
    html,
    /<html\s+lang="[^"]*"(?:\s+dir="[^"]*")?/,
    `<html lang="${meta.htmlLang}" dir="${meta.dir}"`
  );
  html = replaceTagAttr(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = replaceTagAttr(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${safeRobots}" />`
  );
  html = replaceTagAttr(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />${hreflangTags ? `\n${hreflangTags}` : ""}${cjkStylesheetTag ? `\n${cjkStylesheetTag}` : ""}`
  );
  html = replaceTagAttr(
    html,
    /<link\s+rel="alternate"\s+type="text\/markdown"\s+href="[^"]*"\s+title="[^"]*"\s*\/>/,
    `<link rel="alternate" type="text/markdown" href="${safeMarkdownUrl}" title="Tone UI AI Specification (Markdown)" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:locale" content="${meta.ogLocale}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );
  html = replaceTagAttr(
    html,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonLd}</script>`
  );
  html = replaceTagAttr(html, /<div\s+id="root"><\/div>/, `<div id="root">${appHtml}</div>`);
  return html;
}

async function main() {
  const startedAt = Date.now();
  const templatePath = join(CLIENT_DIST, "index.html");
  const templateCachePath = join(WEB_ROOT, "dist", ".prerender-template.html");
  if (!existsSync(templatePath)) {
    throw new Error(
      `Missing client build template "${templatePath}". Run "pnpm --filter @tonenote/web build" first.`
    );
  }
  let templateHtml = readFileSync(templatePath, "utf-8");
  const EMPTY_ROOT_RE = /<div\s+id="root"><\/div>/;
  if (EMPTY_ROOT_RE.test(templateHtml)) {
    // Persist the pristine Vite client shell outside dist/client/ so re-running prerender-static is idempotent.
    writeFileSync(templateCachePath, templateHtml, "utf-8");
  } else if (existsSync(templateCachePath)) {
    const cachedTemplate = readFileSync(templateCachePath, "utf-8");
    if (EMPTY_ROOT_RE.test(cachedTemplate)) {
      templateHtml = cachedTemplate;
    }
  }

  // 1. Build temporary Node prerender bundle via Vite SSR mode (Windows-safe Node CLI resolution)
  rmSync(PRERENDER_DIST, { recursive: true, force: true });
  const webRequire = createRequire(join(WEB_ROOT, "package.json"));
  const vitePkgPath = webRequire.resolve("vite/package.json");
  const vitePkg = JSON.parse(readFileSync(vitePkgPath, "utf-8")) as {
    bin?: string | { vite?: string };
  };
  const viteBinRel =
    typeof vitePkg.bin === "string" ? vitePkg.bin : (vitePkg.bin?.vite ?? "bin/vite.js");
  const viteCliJs = resolve(dirname(vitePkgPath), viteBinRel);
  execFileSync(
    process.execPath,
    [
      viteCliJs,
      "build",
      "--ssr",
      "src/entry-prerender.tsx",
      "--outDir",
      "dist/prerender",
      "--logLevel",
      "warn",
    ],
    {
      cwd: WEB_ROOT,
      stdio: "inherit",
    }
  );

  try {
    const entryJsPath = existsSync(join(PRERENDER_DIST, "entry-prerender.js"))
      ? join(PRERENDER_DIST, "entry-prerender.js")
      : join(PRERENDER_DIST, "entry-prerender.mjs");
    if (!existsSync(entryJsPath)) {
      throw new Error(`Expected prerender bundle at ${entryJsPath}`);
    }

    const mod = (await import(pathToFileURL(entryJsPath).href)) as PrerenderModule;

    // 2. Seed manifest.json synchronously so every component page prerenders full AST Props tables
    if (!existsSync(PUBLIC_MANIFEST_PATH)) {
      throw new Error(
        `Missing required manifest "${PUBLIC_MANIFEST_PATH}". Run "pnpm run build:registry" before prerendering.`
      );
    }
    const manifestJson = JSON.parse(readFileSync(PUBLIC_MANIFEST_PATH, "utf-8")) as unknown;
    mod.seedPrerenderManifest(manifestJson);

    // 3. Prerender all static routes
    const routes = listAllStaticRoutes();
    const skeletonFailures: string[] = [];
    const renderFailures: string[] = [];

    for (const entry of routes) {
      try {
        const appHtml = await mod.renderStaticRoute(entry.routePath);
        if (!entry.isNotFound) {
          for (const marker of FORBIDDEN_SKELETON_MARKERS) {
            if (appHtml.includes(marker)) {
              skeletonFailures.push(
                `${entry.routePath} matched forbidden skeleton marker ${marker}`
              );
              break;
            }
          }
          if (appHtml.trim().length < 500) {
            skeletonFailures.push(
              `${entry.routePath} produced suspiciously short HTML (${appHtml.length} chars)`
            );
          }
        }
        const meta = resolvePageMeta(
          new URL(entry.routePath, CANONICAL_PRODUCTION_ORIGIN),
          CANONICAL_PRODUCTION_ORIGIN
        );
        const finalHtml = injectPageMetaAndHtml(templateHtml, meta, appHtml);
        const outPath = assertPathInsideDir(CLIENT_DIST, entry.outputRelPath, "prerender output");
        mkdirSync(dirname(outPath), { recursive: true });
        writeFileSync(outPath, finalHtml, "utf-8");
      } catch (err) {
        renderFailures.push(
          `${entry.routePath}: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`
        );
      }
    }

    if (renderFailures.length > 0) {
      console.error(
        `[prerender-static] ${renderFailures.length} route(s) threw during prerender:\n${renderFailures.slice(0, 10).join("\n\n")}`
      );
      process.exitCode = 1;
      return;
    }

    if (skeletonFailures.length > 0) {
      console.error(
        `[prerender-static] ${skeletonFailures.length} route(s) leaked loading skeletons:\n${skeletonFailures.slice(0, 15).join("\n")}`
      );
      process.exitCode = 1;
      return;
    }

    // Minify built copy of render-blocking theme-init.js (leaving public/theme-init.js readable for tests)
    const builtThemeInitPath = join(CLIENT_DIST, "theme-init.js");
    if (existsSync(builtThemeInitPath)) {
      const rawThemeInit = readFileSync(builtThemeInitPath, "utf-8");
      const minified = transformSync(rawThemeInit, {
        loader: "js",
        minify: true,
        target: "es2020",
      }).code;
      writeFileSync(builtThemeInitPath, minified, "utf-8");
    }

    const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(2);
    const contentStats = mod.getPrerenderContentStats?.();
    const contentNote = contentStats
      ? `, ${contentStats.loadedPairs} localized content chunks`
      : "";
    console.log(
      `[prerender-static] Prerendered ${routes.length} pure-static HTML pages into apps/web/dist/client/ in ${elapsedSec}s (0 errors, 0 skeletons${contentNote}).`
    );
  } finally {
    // 4. Clean temporary server prerender bundle so dist/ holds ONLY pure-static client assets
    rmSync(PRERENDER_DIST, { recursive: true, force: true });
  }
}

if (isDirectExecution(import.meta.url)) {
  void main();
}
