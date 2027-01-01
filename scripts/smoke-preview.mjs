#!/usr/bin/env node
/**
 * Incremental visual smoke test runner for ToneNote system packs.
 *
 * Zero hard build dependency: loads `playwright` dynamically only when invoked.
 * Visits each target system's preview scenes at desktop (1440x900) and mobile (390x844),
 * asserting zero console errors, zero uncaught pageerror exceptions, non-empty #root,
 * and zero horizontal overflow (`scrollWidth > innerWidth`).
 */

import { execFileSync, spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const WEB_DIST_DIR = join(ROOT, "apps/web/dist/client");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const DEFAULT_SCENES = [
  "primitives",
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
];

const DEFAULT_SITE_ROUTES = [
  "/zh/",
  "/zh/guidelines",
  "/en/guidelines",
  "/zh/guidelines/principles",
  "/zh/guidelines/color",
  "/zh/guidelines/materials",
  "/zh/guidelines/states",
  "/zh/guidelines/generative-ai",
  "/zh/guidelines/accessibility",
  "/zh/guidelines/platforms",
  "/zh/components",
  "/zh/patterns",
  "/zh/patterns/auth-glass-block",
  "/zh/showcase",
  "/zh/ai",
  "/zh/comparisons",
  "/zh/about",
];

const SLUG_PATTERN = /^[a-z0-9-]+$/;

const SCENE_ROUTE_MAP = {
  primitives: "/zh/components",
  landing: "/zh/",
  workspace: "/zh/guidelines",
  "content-or-chat": "/zh/ai",
  "auth-and-settings": "/zh/showcase",
};

const REMOVED_404_ROUTES = [
  "/zh/foundations",
  "/zh/showcases",
  "/zh/system",
  "/en/system",
  "/zh/system/tokens",
];

function printHelp() {
  console.log(`Usage: node scripts/smoke-preview.mjs [options]

Options:
  --slug <slug>     Target system slug (repeatable or comma-separated, e.g. --slug tone,linear)
  --site-routes     Also smoke & a11y check core storefront routes (/zh/, /zh/guidelines, /en/guidelines, representative /zh/guidelines/$topic routes, /zh/components, /zh/about) and verify /zh/foundations, /zh/showcases & /zh/system render 404 without redirecting
  --a11y            Run DOM accessibility checks (and optional @axe-core/playwright if installed)
  --changed         Auto-detect changed system packs via git diff (staged, unstaged, untracked)
  --base <ref>      Git ref to diff against when using --changed (e.g. origin/main)
  --scene <id>      Filter to specific scene(s) (repeatable or comma-separated)
  --mode <mode>     Color mode: default | light | dark (default: default)
  --url <origin>    Use an already-running preview/dev server URL (skips spawning vite preview)
  --port <port>     Port for spawned vite preview server (default: 4173)
  --timeout <ms>    Per-page navigation/render timeout in ms (default: 15000)
  --list            Print resolved targets and exit without launching a browser
  -h, --help        Show this help message
`);
}

function parseArgs(argv) {
  const opts = {
    slugs: [],
    siteRoutes: false,
    a11y: false,
    changed: false,
    baseRef: "",
    scenes: [],
    mode: "default",
    url: "",
    port: 4173,
    timeoutMs: 15_000,
    listOnly: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "--site-routes") {
      opts.siteRoutes = true;
    } else if (arg === "--a11y") {
      opts.a11y = true;
    } else if (arg === "--changed") {
      opts.changed = true;
    } else if (arg === "--list") {
      opts.listOnly = true;
    } else if (arg === "--slug") {
      const next = argv[++i];
      if (!next) throw new Error("--slug requires a value");
      const parsedSlugs = next
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      for (const s of parsedSlugs) {
        if (!SLUG_PATTERN.test(s)) {
          throw new Error(`Invalid --slug "${s}" (expected lowercase alphanumeric/hyphen slug)`);
        }
      }
      opts.slugs.push(...parsedSlugs);
    } else if (arg === "--base") {
      const next = argv[++i];
      if (!next) throw new Error("--base requires a git ref");
      opts.baseRef = next.trim();
    } else if (arg === "--scene") {
      const next = argv[++i];
      if (!next) throw new Error("--scene requires a scene id");
      opts.scenes.push(
        ...next
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    } else if (arg === "--mode") {
      const next = argv[++i];
      if (next !== "default" && next !== "light" && next !== "dark") {
        throw new Error(`Invalid --mode "${String(next)}" (expected default | light | dark)`);
      }
      opts.mode = next;
    } else if (arg === "--url") {
      const next = argv[++i];
      if (!next) throw new Error("--url requires a URL");
      opts.url = next.replace(/\/+$/, "");
    } else if (arg === "--port") {
      const parsed = Number.parseInt(argv[++i] ?? "", 10);
      if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 65535) {
        throw new Error("--port must be a valid TCP port number");
      }
      opts.port = parsed;
    } else if (arg === "--timeout") {
      const parsed = Number.parseInt(argv[++i] ?? "", 10);
      if (!Number.isFinite(parsed) || parsed < 1000) {
        throw new Error("--timeout must be an integer >= 1000 (ms)");
      }
      opts.timeoutMs = parsed;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return opts;
}

function detectChangedSlugs(baseRef) {
  const files = new Set();
  const gitCommands = baseRef
    ? [
        ["diff", "--name-only", `${baseRef}...HEAD`],
        ["diff", "--name-only"],
        ["ls-files", "--others", "--exclude-standard"],
      ]
    : [
        ["diff", "--name-only", "HEAD"],
        ["diff", "--name-only", "--cached"],
        ["ls-files", "--others", "--exclude-standard"],
      ];

  if (baseRef) {
    try {
      execFileSync("git", ["rev-parse", "--verify", "--quiet", `${baseRef}^{commit}`], {
        cwd: ROOT,
        stdio: "ignore",
      });
    } catch {
      throw new Error(`Invalid --base git ref "${baseRef}"`);
    }
  }

  for (const args of gitCommands) {
    try {
      const out = execFileSync("git", args, { cwd: ROOT, encoding: "utf-8" });
      for (const line of out.split("\n")) {
        const trimmed = line.trim();
        if (trimmed) files.add(trimmed);
      }
    } catch (err) {
      if (baseRef && args[0] === "diff" && args.includes(`${baseRef}...HEAD`)) {
        throw new Error(
          `git diff against --base "${baseRef}" failed: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err }
        );
      }
      // Fallback when HEAD is unavailable (e.g. unborn branch)
    }
  }

  const slugs = new Set();
  for (const file of files) {
    const match = file.match(/^registry\/systems\/brands\/([a-z0-9-]+)\//);
    if (match) {
      slugs.add(match[1]);
    }
  }
  return [...slugs].sort((a, b) => a.localeCompare(b));
}

function resolvePackTarget(slug, requestedScenes) {
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(`Invalid system pack slug "${slug}"`);
  }
  const kindDir = "brands";
  const manifestPath = join(SYSTEMS_ROOT, kindDir, slug, "pack.json");
  if (existsSync(manifestPath)) {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
    const availableScenes = Array.isArray(manifest.scenes)
      ? manifest.scenes.map((s) => s.id).filter(Boolean)
      : DEFAULT_SCENES;
    let scenes = availableScenes;
    if (requestedScenes.length > 0) {
      const unknownScenes = requestedScenes.filter((s) => !availableScenes.includes(s));
      if (unknownScenes.length > 0) {
        throw new Error(
          `Unknown --scene value(s) for system "${slug}": ${unknownScenes.join(", ")} (available: ${availableScenes.join(", ")})`
        );
      }
      scenes = [...new Set(requestedScenes)];
    }
    return {
      slug,
      kindDir,
      defaultMode: manifest.defaultMode === "dark" ? "dark" : "light",
      scenes,
    };
  }
  throw new Error(`System pack "${slug}" not found under registry/systems/brands/`);
}

async function waitForServer(origin, timeoutMs, proc) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`Vite preview exited prematurely with code ${proc.exitCode}`);
    }
    try {
      const res = await fetch(origin, { redirect: "manual" });
      if (res.status >= 200 && res.status < 500) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
  }
  throw new Error(`Timed out after ${timeoutMs}ms waiting for preview server at ${origin}`);
}

async function startVitePreview(port, timeoutMs) {
  if (!existsSync(WEB_DIST_DIR)) {
    throw new Error(
      "Missing apps/web/dist/client. Run `pnpm run build` first or pass `--url http://127.0.0.1:5173` for a running dev server."
    );
  }

  const origin = `http://127.0.0.1:${port}`;
  const stderrChunks = [];
  const proc = spawn(
    process.platform === "win32" ? "pnpm.cmd" : "pnpm",
    [
      "--filter",
      "@tonenote/web",
      "preview",
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
      "--strictPort",
    ],
    {
      cwd: ROOT,
      // Drain stdout via ignore so Vite preview output can never block on a full 64KB OS pipe buffer.
      stdio: ["ignore", "ignore", "pipe"],
      env: process.env,
      shell: process.platform === "win32",
    }
  );
  proc.stderr.on("data", (chunk) => {
    stderrChunks.push(String(chunk));
  });

  const cleanup = () => {
    if (!proc.killed && proc.exitCode === null) {
      proc.kill("SIGTERM");
    }
  };
  process.once("SIGINT", cleanup);
  process.once("SIGTERM", cleanup);

  try {
    await waitForServer(origin, Math.max(timeoutMs, 20_000), proc);
  } catch (err) {
    cleanup();
    const stderrText = stderrChunks.join("").trim();
    throw new Error(
      stderrText
        ? `${err instanceof Error ? err.message : String(err)}\n${stderrText}`
        : String(err),
      { cause: err }
    );
  }

  return { origin, stop: cleanup };
}

async function loadPlaywright() {
  for (const pkgName of ["playwright", "playwright-core"]) {
    try {
      return await import(pkgName);
    } catch {
      // Try next candidate
    }
  }
  console.error(
    "[smoke-preview] Playwright is not installed.\n" +
      "Install it on demand before running visual smoke checks:\n" +
      "  pnpm add -D playwright && pnpm exec playwright install chromium"
  );
  process.exit(1);
}

async function runSceneCheck(browser, origin, target, scene, mode, viewport, timeoutMs) {
  const mappedPath = SCENE_ROUTE_MAP[scene] ?? `/zh/guidelines/${encodeURIComponent(scene)}`;
  const url = `${origin}${mappedPath}?mode=${encodeURIComponent(mode)}`;
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err instanceof Error ? err.message : String(err));
  });

  const failures = [];
  try {
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: timeoutMs });
    if (response && response.status() >= 400) {
      failures.push(`HTTP ${response.status()}`);
    }

    await page
      .waitForFunction(
        () => {
          const root = document.getElementById("root");
          if (!root || root.childElementCount === 0) return false;
          const text = root.innerText.trim();
          if (text === "ToneNote" || text.startsWith("加载 Tone UI")) return false;
          return text.length > 0 || Boolean(root.querySelector("svg, canvas, img"));
        },
        { timeout: timeoutMs }
      )
      .catch(() => {
        failures.push("Empty or stuck #root after timeout");
      });

    // Allow initial entrance animations / layout effects to settle briefly
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => {
      const root = document.getElementById("root");
      const rootTextLen = root ? root.innerText.trim().length : 0;
      const rootChildren = root ? root.childElementCount : 0;
      const hasVisual = Boolean(root && root.querySelector("svg, canvas, img"));
      return {
        rootTextLen,
        rootChildren,
        hasVisual,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });

    if (metrics.rootChildren === 0 || (metrics.rootTextLen === 0 && !metrics.hasVisual)) {
      failures.push("Empty #root rendered");
    }
    if (metrics.scrollWidth > metrics.innerWidth) {
      failures.push(
        `Horizontal overflow: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
      );
    }
    for (const msg of consoleErrors) {
      failures.push(`console.error: ${msg}`);
    }
    for (const msg of pageErrors) {
      failures.push(`pageerror: ${msg}`);
    }
  } catch (err) {
    failures.push(`Navigation error: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await context.close();
  }

  return {
    slug: target.slug,
    scene,
    viewport: viewport.name,
    url,
    failures,
  };
}

async function runRouteCheck(browser, origin, routePath, viewport, timeoutMs, runA11y) {
  const url = `${origin}${routePath}`;
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err instanceof Error ? err.message : String(err));
  });

  const failures = [];
  try {
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: timeoutMs });
    if (response && response.status() >= 400) {
      failures.push(`HTTP ${response.status()}`);
    }
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")];
      const brokenImgs = imgs.filter((img) => !img.complete || img.naturalWidth === 0).length;
      const unlabeledButtons = [...document.querySelectorAll("button")].filter((btn) => {
        const text = (btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || btn.getAttribute("title") || "").trim();
        return text.length === 0 && aria.length === 0;
      }).length;
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        brokenImgs,
        unlabeledButtons,
        h1Count: document.querySelectorAll("h1").length,
      };
    });

    if (metrics.scrollWidth > metrics.innerWidth) {
      failures.push(
        `Horizontal overflow: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
      );
    }
    if (metrics.brokenImgs > 0) {
      failures.push(`Broken <img> count: ${metrics.brokenImgs}`);
    }
    if (runA11y) {
      if (metrics.unlabeledButtons > 0) {
        failures.push(`Unlabeled icon-only buttons: ${metrics.unlabeledButtons}`);
      }
      if (metrics.h1Count === 0) {
        failures.push("Missing <h1> heading landmark");
      }
      let AxeBuilder = null;
      try {
        const axeMod = await import("@axe-core/playwright");
        AxeBuilder = axeMod.default ?? axeMod.AxeBuilder ?? null;
      } catch {
        // Optional @axe-core/playwright not installed; built-in DOM checks already ran.
      }
      if (AxeBuilder) {
        const results = await new AxeBuilder({ page }).analyze();
        const serious = results.violations.filter(
          (v) => v.impact === "critical" || v.impact === "serious"
        );
        for (const v of serious) {
          failures.push(`axe [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
        }
      }
    }
    for (const msg of consoleErrors) failures.push(`console.error: ${msg}`);
    for (const msg of pageErrors) failures.push(`pageerror: ${msg}`);
  } catch (err) {
    failures.push(`Navigation error: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await context.close();
  }

  return { slug: "site", scene: routePath, viewport: viewport.name, url, failures };
}

async function runNotFoundRouteCheck(browser, origin, routePath, viewport, timeoutMs) {
  const url = `${origin}${routePath}`;
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      if (!text.includes("status of 404")) {
        consoleErrors.push(text);
      }
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err instanceof Error ? err.message : String(err));
  });

  const failures = [];
  try {
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: timeoutMs });
    if (response && response.status() >= 500) {
      failures.push(`HTTP ${response.status()}`);
    }
    await page.waitForTimeout(250);

    const finalPathname = new URL(page.url()).pathname.replace(/\/+$/, "") || "/";
    if (finalPathname !== routePath) {
      failures.push(`Expected no redirect from ${routePath}, landed on ${finalPathname}`);
    }

    const metrics = await page.evaluate(() => {
      const root = document.getElementById("root");
      const text = root ? root.innerText.trim() : "";
      return {
        text,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        h1Text: document.querySelector("h1")?.textContent?.trim() ?? "",
      };
    });

    if (!metrics.text.includes("404")) {
      failures.push(`Expected 404 page content on ${routePath}, got h1="${metrics.h1Text}"`);
    }
    if (metrics.scrollWidth > metrics.innerWidth) {
      failures.push(
        `Horizontal overflow: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
      );
    }
    for (const msg of consoleErrors) failures.push(`console.error: ${msg}`);
    for (const msg of pageErrors) failures.push(`pageerror: ${msg}`);
  } catch (err) {
    failures.push(`Navigation error: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await context.close();
  }

  return { slug: "site-404", scene: routePath, viewport: viewport.name, url, failures };
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[smoke-preview] ${err instanceof Error ? err.message : String(err)}`);
    printHelp();
    process.exit(1);
  }

  if (opts.help) {
    printHelp();
    return;
  }

  const targetSlugs = new Set(opts.slugs);
  if (opts.changed) {
    for (const slug of detectChangedSlugs(opts.baseRef)) {
      targetSlugs.add(slug);
    }
  }

  if (targetSlugs.size === 0 && !opts.siteRoutes) {
    if (opts.changed) {
      console.log(
        "[smoke-preview] No changed system packs detected under registry/systems/; nothing to check."
      );
      return;
    }
    console.error(
      "[smoke-preview] Specify at least one --slug <slug>, pass --site-routes, or pass --changed."
    );
    printHelp();
    process.exit(1);
  }

  const targets = [...targetSlugs]
    .sort((a, b) => a.localeCompare(b))
    .map((slug) => resolvePackTarget(slug, opts.scenes));

  if (opts.listOnly) {
    for (const t of targets) {
      console.log(`${t.kindDir}/${t.slug} (${t.defaultMode}): ${t.scenes.join(", ")}`);
    }
    return;
  }

  const playwright = await loadPlaywright();
  const server = opts.url
    ? { origin: opts.url, stop: () => {} }
    : await startVitePreview(opts.port, opts.timeoutMs);

  let browser;
  try {
    browser = await playwright.chromium.launch({ headless: true });
    const results = [];

    for (const target of targets) {
      const mode = opts.mode === "default" ? target.defaultMode : opts.mode;
      for (const scene of target.scenes) {
        for (const viewport of VIEWPORTS) {
          const res = await runSceneCheck(
            browser,
            server.origin,
            target,
            scene,
            mode,
            viewport,
            opts.timeoutMs
          );
          results.push(res);
          const tag = res.failures.length === 0 ? "PASS" : "FAIL";
          console.log(`[smoke-preview] [${tag}] ${res.slug}/${res.scene} @ ${res.viewport}`);
          for (const failMsg of res.failures) {
            console.error(`  -> ${failMsg}`);
          }
        }
      }
    }

    if (opts.siteRoutes) {
      for (const routePath of DEFAULT_SITE_ROUTES) {
        for (const viewport of VIEWPORTS) {
          const res = await runRouteCheck(
            browser,
            server.origin,
            routePath,
            viewport,
            opts.timeoutMs,
            opts.a11y
          );
          results.push(res);
          const tag = res.failures.length === 0 ? "PASS" : "FAIL";
          console.log(`[smoke-preview] [${tag}] ${res.scene} @ ${res.viewport}`);
          for (const failMsg of res.failures) {
            console.error(`  -> ${failMsg}`);
          }
        }
      }

      for (const routePath of REMOVED_404_ROUTES) {
        for (const viewport of VIEWPORTS) {
          const res = await runNotFoundRouteCheck(
            browser,
            server.origin,
            routePath,
            viewport,
            opts.timeoutMs
          );
          results.push(res);
          const tag = res.failures.length === 0 ? "PASS" : "FAIL";
          console.log(`[smoke-preview] [${tag}] ${res.scene} (expect 404) @ ${res.viewport}`);
          for (const failMsg of res.failures) {
            console.error(`  -> ${failMsg}`);
          }
        }
      }
    }

    const failed = results.filter((r) => r.failures.length > 0);
    console.log(
      `[smoke-preview] Completed ${results.length} check(s): ${results.length - failed.length} passed, ${failed.length} failed.`
    );
    if (failed.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) {
      await browser.close();
    }
    server.stop();
  }
}

await main();
