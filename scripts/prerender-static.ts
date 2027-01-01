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
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";
import { transformSync } from "esbuild";
import { ACTIVE_SITE_LOCALES, getToneLocaleMeta } from "../packages/core/src/index.ts";
import { assertPathInsideDir, isDirectExecution } from "./_shared/fs.ts";
import {
  buildPageJsonLd,
  CANONICAL_PRODUCTION_ORIGIN,
  escapeXml,
  listAllStaticRoutes,
  resolvePageMeta,
  type PageMeta,
  type StaticRouteEntry,
} from "./site-meta.ts";

const ROOT = resolve(import.meta.dirname, "..");
const WEB_ROOT = join(ROOT, "apps/web");
const CLIENT_DIST = join(WEB_ROOT, "dist/client");
const PRERENDER_DIST = join(WEB_ROOT, "dist/prerender");
const PUBLIC_MANIFEST_PATH = join(WEB_ROOT, "public/r/tone/manifest.json");

export const FORBIDDEN_SKELETON_MARKERS = [
  'aria-label="Loading"',
  'aria-label="Loading specification"',
  'aria-label="Loading preview"',
  'aria-label="加载预览中"',
  "Loading block...",
  "加载业务区块...",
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
  const isIndexable = meta.status === 200 && !meta.robots.startsWith("noindex");
  const jsonLd = buildPageJsonLd(meta, CANONICAL_PRODUCTION_ORIGIN);

  const hreflangTags = isIndexable
    ? [
        ...meta.alternates.map(
          (alt) =>
            `    <link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
        ),
        `    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.defaultAlternateUrl)}" />`,
      ].join("\n")
    : "";

  const ogLocaleAlternateTags = isIndexable
    ? meta.alternates
        .filter((alt) => alt.locale !== meta.locale)
        .map(
          (alt) =>
            `    <meta property="og:locale:alternate" content="${escapeXml(getToneLocaleMeta(alt.locale).ogLocale)}" />`
        )
        .join("\n")
    : "";

  const cjkStylesheetTag =
    meta.htmlLang === "zh-CN"
      ? `    <link id="tone-cjk-webfont" rel="stylesheet" href="/fonts/tone-fonts-cjk.css" media="print" data-tone-async-stylesheet="true" />\n    <noscript><link rel="stylesheet" href="/fonts/tone-fonts-cjk.css" /></noscript>`
      : "";

  const canonicalBlock =
    meta.status === 200 && safeCanonical
      ? `<link rel="canonical" href="${safeCanonical}" />${hreflangTags ? `\n${hreflangTags}` : ""}${cjkStylesheetTag ? `\n${cjkStylesheetTag}` : ""}`
      : cjkStylesheetTag.trimStart();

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
    /\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    canonicalBlock ? `\n    ${canonicalBlock}` : ""
  );
  html = replaceTagAttr(
    html,
    /<link\s+rel="alternate"\s+type="text\/markdown"\s+href="[^"]*"\s+title="[^"]*"\s*\/>/,
    `<link rel="alternate" type="text/markdown" href="${safeMarkdownUrl}" title="Tone UI AI Specification (Markdown)" />`
  );
  html = replaceTagAttr(
    html,
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:locale" content="${meta.ogLocale}" />${ogLocaleAlternateTags ? `\n${ogLocaleAlternateTags}` : ""}`
  );
  html = replaceTagAttr(
    html,
    /\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    meta.status === 200 && safeCanonical
      ? `\n    <meta property="og:url" content="${safeCanonical}" />`
      : ""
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
    /\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    jsonLd ? `\n    <script type="application/ld+json">${jsonLd}</script>` : ""
  );
  html = replaceTagAttr(html, /<div\s+id="root"><\/div>/, `<div id="root">${appHtml}</div>`);
  return html;
}

export function minifyPrerenderedHtml(html: string): string {
  const preserved: string[] = [];
  const masked = html.replace(
    /<(pre|code|textarea|script|style)(?=[\s>])[^>]*>[\s\S]*?<\/\1>/gi,
    (match) => {
      const idx = preserved.length;
      preserved.push(match);
      return `<!--__TONE_KEEP_${idx}__-->`;
    }
  );
  const compacted = masked
    .replace(/>\s*\n\s*</g, "><")
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{2,}/g, "\n");
  return compacted.replace(
    /<!--__TONE_KEEP_(\d+)__-->/g,
    (_m, idx) => preserved[Number(idx)] ?? ""
  );
}

const FAST_PRERENDER_CORE_PATHS = new Set<string>([
  "/",
  "/en",
  "/zh",
  "/en/components",
  "/zh/components",
  "/en/patterns",
  "/zh/patterns",
  "/en/guidelines",
  "/zh/guidelines",
  "/en/ai",
  "/zh/ai",
  "/en/showcase",
  "/zh/showcase",
  "/en/about",
  "/zh/about",
  "/en/comparisons",
  "/zh/comparisons",
  "/en/comparisons/genui",
  "/zh/comparisons/genui",
]);

const ALL_LOCALES_HUB_SUFFIXES = [
  "",
  "/components",
  "/patterns",
  "/guidelines",
  "/ai",
  "/showcase",
  "/about",
  "/comparisons",
  "/comparisons/genui",
] as const;

const HYBRID_FULL_SSR_PATHS = new Set<string>([
  "/",
  ...ACTIVE_SITE_LOCALES.flatMap((locale) =>
    ALL_LOCALES_HUB_SUFFIXES.map((suffix) => `/${locale}${suffix}`)
  ),
]);

function shouldPrerenderFullSsr(entry: { routePath: string; isNotFound?: boolean }, fast: boolean) {
  if (entry.isNotFound) return true;
  if (fast) return FAST_PRERENDER_CORE_PATHS.has(entry.routePath);
  if (process.env.TONE_FULL_ALL_LOCALES === "1") return true;
  if (HYBRID_FULL_SSR_PATHS.has(entry.routePath)) return true;
  return (
    entry.routePath.startsWith("/en/") ||
    entry.routePath.startsWith("/zh/") ||
    entry.routePath === "/en" ||
    entry.routePath === "/zh"
  );
}

interface IndexedRoute {
  index: number;
  entry: StaticRouteEntry;
}

interface WorkerPageMessage {
  type: "page";
  index: number;
  appHtml?: string;
  skeletonFailures?: string[];
  error?: string;
}

interface WorkerDoneMessage {
  type: "done";
  loadedPairs: number | null;
}

type WorkerMessage = WorkerPageMessage | WorkerDoneMessage;

function resolvePrerenderWorkerCount(routeCount: number, isFastMode: boolean): number {
  if (isFastMode || routeCount < 200) return 1;
  const rawOverride = process.env.TONE_PRERENDER_WORKERS?.trim();
  if (rawOverride && /^\d+$/.test(rawOverride)) {
    const parsed = Number.parseInt(rawOverride, 10);
    if (parsed >= 1) {
      return Math.min(ACTIVE_SITE_LOCALES.length, parsed);
    }
  }
  return Math.min(5, Math.max(1, availableParallelism()));
}

function shardRoutesByLocale(
  routes: readonly StaticRouteEntry[],
  maxWorkers: number
): IndexedRoute[][] {
  const activeLocaleSet = new Set<string>(ACTIVE_SITE_LOCALES);
  const defaultLocale = ACTIVE_SITE_LOCALES[0];
  const buckets = new Map<string, IndexedRoute[]>();

  for (let index = 0; index < routes.length; index++) {
    const entry = routes[index]!;
    const firstSegment = entry.routePath.split("/")[1] ?? "";
    // Keep non-prefixed routes (`/`, `/404`) with the default locale so each locale loads in exactly one worker.
    const bucketKey = activeLocaleSet.has(firstSegment) ? firstSegment : defaultLocale;
    const list = buckets.get(bucketKey);
    if (list) {
      list.push({ index, entry });
    } else {
      buckets.set(bucketKey, [{ index, entry }]);
    }
  }

  const orderedBuckets = [...buckets.entries()].sort(
    (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])
  );
  const shardCount = Math.min(maxWorkers, orderedBuckets.length);
  const shards: IndexedRoute[][] = Array.from({ length: shardCount }, () => []);
  const shardSizes = Array.from({ length: shardCount }, () => 0);

  for (const [, bucket] of orderedBuckets) {
    let targetIdx = 0;
    for (let i = 1; i < shardSizes.length; i++) {
      if (shardSizes[i]! < shardSizes[targetIdx]!) {
        targetIdx = i;
      }
    }
    shards[targetIdx]!.push(...bucket);
    shardSizes[targetIdx]! += bucket.length;
  }

  return shards.filter((shard) => shard.length > 0);
}

const SUSPENSE_ABORT_MARKER = "does not support Suspense";
const LAZY_SUSPENSE_MAX_RETRIES = 20;
const LAZY_SUSPENSE_RETRY_MS = 50;

async function renderRouteSettled(
  mod: PrerenderModule,
  routePath: string,
  isNotFound: boolean
): Promise<string> {
  let appHtml = await mod.renderStaticRoute(routePath);
  for (let attempt = 0; attempt < LAZY_SUSPENSE_MAX_RETRIES; attempt++) {
    if (isNotFound || !appHtml.includes(SUSPENSE_ABORT_MARKER)) break;
    await new Promise((done) => setTimeout(done, LAZY_SUSPENSE_RETRY_MS));
    appHtml = await mod.renderStaticRoute(routePath);
  }
  return appHtml;
}

function validateRenderedHtml(entry: StaticRouteEntry, appHtml: string): string[] {
  if (entry.isNotFound) return [];
  const failures: string[] = [];
  for (const marker of FORBIDDEN_SKELETON_MARKERS) {
    if (appHtml.includes(marker)) {
      failures.push(`${entry.routePath} matched forbidden skeleton marker ${marker}`);
      break;
    }
  }
  if (appHtml.includes(SUSPENSE_ABORT_MARKER)) {
    failures.push(`${entry.routePath} aborted SSR on an unresolved React.lazy Suspense boundary`);
  }
  if (appHtml.trim().length < 500) {
    failures.push(`${entry.routePath} produced suspiciously short HTML (${appHtml.length} chars)`);
  }
  return failures;
}

function writePrerenderedRoute(
  entry: StaticRouteEntry,
  appHtml: string,
  templateHtml: string
): boolean {
  const meta = resolvePageMeta(
    new URL(entry.routePath, CANONICAL_PRODUCTION_ORIGIN),
    CANONICAL_PRODUCTION_ORIGIN
  );
  const finalHtml = minifyPrerenderedHtml(injectPageMetaAndHtml(templateHtml, meta, appHtml));
  const outPath = assertPathInsideDir(CLIENT_DIST, entry.outputRelPath, "prerender output");
  if (existsSync(outPath) && readFileSync(outPath, "utf-8") === finalHtml) {
    return false;
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, finalHtml, "utf-8");
  return true;
}

const PRERENDER_WORKER_SOURCE = `
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";

const { entryJsPath, manifestPath, items, forbiddenMarkers, suspenseAbortMarker } = workerData;
const mod = await import(pathToFileURL(entryJsPath).href);
const manifestJson = JSON.parse(readFileSync(manifestPath, "utf-8"));
mod.seedPrerenderManifest(manifestJson);

for (const item of items) {
  try {
    let appHtml = await mod.renderStaticRoute(item.routePath);
    for (let attempt = 0; attempt < ${LAZY_SUSPENSE_MAX_RETRIES}; attempt++) {
      if (item.isNotFound || !appHtml.includes(suspenseAbortMarker)) break;
      await new Promise((done) => setTimeout(done, ${LAZY_SUSPENSE_RETRY_MS}));
      appHtml = await mod.renderStaticRoute(item.routePath);
    }
    const skeletonFailures = [];
    if (!item.isNotFound) {
      for (const marker of forbiddenMarkers) {
        if (appHtml.includes(marker)) {
          skeletonFailures.push(\`\${item.routePath} matched forbidden skeleton marker \${marker}\`);
          break;
        }
      }
      if (appHtml.includes(suspenseAbortMarker)) {
        skeletonFailures.push(
          \`\${item.routePath} aborted SSR on an unresolved React.lazy Suspense boundary\`
        );
      }
      if (appHtml.trim().length < 500) {
        skeletonFailures.push(
          \`\${item.routePath} produced suspiciously short HTML (\${appHtml.length} chars)\`
        );
      }
    }
    parentPort.postMessage({
      type: "page",
      index: item.index,
      appHtml,
      skeletonFailures,
    });
  } catch (err) {
    parentPort.postMessage({
      type: "page",
      index: item.index,
      error: \`\${item.routePath}: \${err instanceof Error ? (err.stack ?? err.message) : String(err)}\`,
    });
  }
}

const stats = mod.getPrerenderContentStats?.();
parentPort.postMessage({
  type: "done",
  loadedPairs: stats ? stats.loadedPairs : null,
});
`;

async function renderRoutesInWorkers(params: {
  entryJsPath: string;
  manifestPath: string;
  routes: readonly StaticRouteEntry[];
  shards: IndexedRoute[][];
  templateHtml: string;
}): Promise<{
  fullSsrCount: number;
  writtenCount: number;
  skippedCount: number;
  skeletonFailures: string[];
  renderFailures: string[];
  loadedPairs: number | null;
}> {
  const workerScriptPath = join(PRERENDER_DIST, "_worker.mjs");
  writeFileSync(workerScriptPath, PRERENDER_WORKER_SOURCE, "utf-8");

  const skeletonFailures: string[] = [];
  const renderFailures: string[] = [];
  let fullSsrCount = 0;
  let writtenCount = 0;
  let skippedCount = 0;
  let loadedPairsTotal = 0;
  let hasLoadedPairs = true;

  const activeWorkers: Worker[] = [];
  try {
    await Promise.all(
      params.shards.map(
        (shard) =>
          new Promise<void>((resolveShard, rejectShard) => {
            const worker = new Worker(workerScriptPath, {
              workerData: {
                entryJsPath: params.entryJsPath,
                manifestPath: params.manifestPath,
                items: shard.map(({ index, entry }) => ({
                  index,
                  routePath: entry.routePath,
                  isNotFound: Boolean(entry.isNotFound),
                })),
                forbiddenMarkers: FORBIDDEN_SKELETON_MARKERS,
                suspenseAbortMarker: SUSPENSE_ABORT_MARKER,
              },
            });
            activeWorkers.push(worker);
            let sawDone = false;
            let settled = false;

            const fail = (err: unknown) => {
              if (settled) return;
              settled = true;
              rejectShard(err instanceof Error ? err : new Error(String(err)));
            };

            worker.on("message", (msg: WorkerMessage) => {
              try {
                if (msg.type === "done") {
                  sawDone = true;
                  if (msg.loadedPairs === null) {
                    hasLoadedPairs = false;
                  } else {
                    loadedPairsTotal += msg.loadedPairs;
                  }
                  return;
                }
                const entry = params.routes[msg.index]!;
                if (msg.error) {
                  renderFailures.push(msg.error);
                  return;
                }
                fullSsrCount++;
                if (msg.skeletonFailures && msg.skeletonFailures.length > 0) {
                  skeletonFailures.push(...msg.skeletonFailures);
                }
                if (writePrerenderedRoute(entry, msg.appHtml ?? "", params.templateHtml)) {
                  writtenCount++;
                } else {
                  skippedCount++;
                }
              } catch (err) {
                const entry = msg.type === "page" ? params.routes[msg.index] : undefined;
                if (entry) {
                  renderFailures.push(
                    `${entry.routePath}: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`
                  );
                } else {
                  fail(err);
                }
              }
            });

            worker.on("error", fail);
            worker.on("exit", (code) => {
              if (settled) return;
              if (code !== 0) {
                fail(new Error(`Prerender worker exited with code ${code}`));
                return;
              }
              if (!sawDone) {
                fail(new Error("Prerender worker exited before sending completion message"));
                return;
              }
              settled = true;
              resolveShard();
            });
          })
      )
    );
  } finally {
    await Promise.allSettled(activeWorkers.map((worker) => worker.terminate()));
  }

  return {
    fullSsrCount,
    writtenCount,
    skippedCount,
    skeletonFailures,
    renderFailures,
    loadedPairs: hasLoadedPairs ? loadedPairsTotal : null,
  };
}

async function main() {
  const startedAt = Date.now();
  const isFastMode = process.argv.includes("--fast");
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
    const ssrBuildSec = ((Date.now() - startedAt) / 1000).toFixed(2);
    const entryJsPath = existsSync(join(PRERENDER_DIST, "entry-prerender.js"))
      ? join(PRERENDER_DIST, "entry-prerender.js")
      : join(PRERENDER_DIST, "entry-prerender.mjs");
    if (!existsSync(entryJsPath)) {
      throw new Error(`Expected prerender bundle at ${entryJsPath}`);
    }

    // 2. Verify manifest.json exists before rendering so every component page prerenders full AST Props tables
    if (!existsSync(PUBLIC_MANIFEST_PATH)) {
      throw new Error(
        `Missing required manifest "${PUBLIC_MANIFEST_PATH}". Run "pnpm run build:registry" before prerendering.`
      );
    }

    // 3. Prerender all static routes (full SSR shards locales across worker_threads;
    //    meta-complete SEO shells are written directly in the main thread in <100ms).
    const routes = listAllStaticRoutes();
    const fullSsrRoutes: StaticRouteEntry[] = [];
    const shellRoutes: StaticRouteEntry[] = [];
    for (const entry of routes) {
      if (shouldPrerenderFullSsr(entry, isFastMode)) {
        fullSsrRoutes.push(entry);
      } else {
        shellRoutes.push(entry);
      }
    }

    const maxWorkers = resolvePrerenderWorkerCount(fullSsrRoutes.length, isFastMode);
    const shards = maxWorkers > 1 ? shardRoutesByLocale(fullSsrRoutes, maxWorkers) : [];
    const activeWorkerCount = shards.length > 1 ? shards.length : 1;

    let skeletonFailures: string[] = [];
    let renderFailures: string[] = [];
    let fullSsrCount = 0;
    let writtenCount = 0;
    let skippedCount = 0;
    let loadedPairs: number | null = null;

    for (const entry of shellRoutes) {
      if (writePrerenderedRoute(entry, "", templateHtml)) {
        writtenCount++;
      } else {
        skippedCount++;
      }
    }

    if (activeWorkerCount > 1) {
      const result = await renderRoutesInWorkers({
        entryJsPath,
        manifestPath: PUBLIC_MANIFEST_PATH,
        routes: fullSsrRoutes,
        shards,
        templateHtml,
      });
      fullSsrCount = result.fullSsrCount;
      writtenCount += result.writtenCount;
      skippedCount += result.skippedCount;
      skeletonFailures = result.skeletonFailures;
      renderFailures = result.renderFailures;
      loadedPairs = result.loadedPairs;
    } else {
      const mod = (await import(pathToFileURL(entryJsPath).href)) as PrerenderModule;
      const manifestJson = JSON.parse(readFileSync(PUBLIC_MANIFEST_PATH, "utf-8")) as unknown;
      mod.seedPrerenderManifest(manifestJson);

      for (const entry of fullSsrRoutes) {
        try {
          const appHtml = await renderRouteSettled(mod, entry.routePath, Boolean(entry.isNotFound));
          fullSsrCount++;
          skeletonFailures.push(...validateRenderedHtml(entry, appHtml));
          if (writePrerenderedRoute(entry, appHtml, templateHtml)) {
            writtenCount++;
          } else {
            skippedCount++;
          }
        } catch (err) {
          renderFailures.push(
            `${entry.routePath}: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`
          );
        }
      }
      const contentStats = mod.getPrerenderContentStats?.();
      loadedPairs = contentStats ? contentStats.loadedPairs : null;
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
    const contentNote = loadedPairs !== null ? `, ${loadedPairs} localized content chunks` : "";
    const modeLabel = isFastMode
      ? "fast mode"
      : process.env.TONE_FULL_ALL_LOCALES === "1"
        ? "full 10-locale SSR"
        : "hybrid SSR";
    const modeNote = `, ${modeLabel}: ${fullSsrCount} full SSR + ${routes.length - fullSsrCount} meta shells`;
    const workerNote = `, workers=${activeWorkerCount}, bundle=${ssrBuildSec}s`;
    const writeNote = `, ${writtenCount} written / ${skippedCount} unchanged`;
    console.log(
      `[prerender-static] Prerendered ${routes.length} pure-static HTML pages into apps/web/dist/client/ in ${elapsedSec}s (0 errors, 0 skeletons${contentNote}${modeNote}${workerNote}${writeNote}).`
    );
  } finally {
    // 4. Clean temporary server prerender bundle so dist/ holds ONLY pure-static client assets
    rmSync(PRERENDER_DIST, { recursive: true, force: true });
  }
}

if (isDirectExecution(import.meta.url)) {
  void main();
}
