/* ==========================================================================
 * Tone UI Single-Scene Clip Recorder (`pnpm clip <target>`)
 *
 * Records a clean, X-ready H.264 MP4 (and optional GIF) directly from any live
 * Tone UI homepage card or `/guidelines/<topic>#<section>`
 * anchor using the local static build (`apps/web/dist/client`) + Playwright + ffmpeg.
 *
 * Examples:
 *   pnpm clip geometry --locale zh
 *   pnpm clip guidelines/shape#nested-radii --locale zh --duration 10
 *   pnpm clip guidelines/shape#nested-radii --locale en --dark --gif
 * ========================================================================== */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const CLIENT_DIST = path.join(ROOT, "apps/web/dist/client");
const PRODUCTION_ORIGIN = "https://tonenote.chendahuang.com";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

interface ClipOptions {
  target: string;
  locale: string;
  mode: "light" | "dark";
  durationSec: number;
  width: number;
  height: number;
  outDir: string;
  originUrl?: string;
  gif: boolean;
}

function printUsage(): void {
  console.log(`Tone UI X Clip Recorder

Usage:
  pnpm clip <target> [options]

Targets:
  geometry                      Homepage card anchor (#geometry)
  guidelines/shape              Guidelines spec page (/guidelines/shape)
  guidelines/shape#nested-radii Exact section anchor inside a guidelines spec page

Options:
  --locale <zh|en>              Page locale (default: zh)
  --mode <light|dark>           Color mode (default: light)
  --dark                        Shorthand for --mode dark
  --duration <sec>              Recording duration in seconds (default: 10)
  --viewport <WxH>              Browser viewport (default: 1440x900)
  --url <origin>                Record against a remote/dev URL instead of local dist
  --out <dir>                   Output directory (default: .tone/clips)
  --gif                         Also generate a palette-optimized .gif
  -h, --help                    Show this help message
`);
}

function parseArgs(argv: string[]): ClipOptions | null {
  let target = "";
  let locale = "zh";
  let mode: "light" | "dark" = "light";
  let durationSec = 10;
  let width = 1440;
  let height = 900;
  let outDir = path.join(ROOT, ".tone/clips");
  let originUrl: string | undefined;
  let gif = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? "";
    if (arg === "-h" || arg === "--help") {
      printUsage();
      return null;
    }
    if (arg === "--dark") {
      mode = "dark";
      continue;
    }
    if (arg === "--gif") {
      gif = true;
      continue;
    }
    if (arg === "--locale") {
      locale = argv[++i] ?? locale;
      continue;
    }
    if (arg === "--mode") {
      const next = argv[++i];
      if (next === "dark" || next === "light") mode = next;
      continue;
    }
    if (arg === "--duration") {
      const next = Number(argv[++i]);
      if (Number.isFinite(next) && next > 0) durationSec = next;
      continue;
    }
    if (arg === "--viewport") {
      const raw = argv[++i] ?? "";
      const [w, h] = raw.split("x").map(Number);
      if (Number.isFinite(w) && Number.isFinite(h) && w >= 360 && h >= 360) {
        width = Math.round(w);
        height = Math.round(h);
      }
      continue;
    }
    if (arg === "--out") {
      const next = argv[++i];
      if (next) outDir = path.resolve(ROOT, next);
      continue;
    }
    if (arg === "--url") {
      originUrl = argv[++i]?.replace(/\/+$/, "");
      continue;
    }
    if (!arg.startsWith("-") && !target) {
      target = arg;
    }
  }

  if (!target) {
    printUsage();
    throw new Error("Missing <target>. Example: pnpm clip geometry --locale zh");
  }

  return { target, locale, mode, durationSec, width, height, outDir, originUrl, gif };
}

function resolveTargetRoute(
  target: string,
  locale: string
): {
  routePath: string;
  anchorId: string | null;
  fileSlug: string;
} {
  const cleaned = target.trim().replace(/^\/+/, "");
  const [rawPath, rawHash] = cleaned.split("#");
  const pathPart = (rawPath ?? "").replace(/\/+$/, "");
  const hashPart = rawHash?.trim() || null;

  if (!pathPart && hashPart) {
    return {
      routePath: `/${locale}`,
      anchorId: hashPart,
      fileSlug: hashPart,
    };
  }

  // Homepage shorthand (e.g. "geometry", "color", "dark-density")
  if (
    !pathPart.includes("/") &&
    !pathPart.startsWith("guidelines") &&
    !pathPart.startsWith("components") &&
    !pathPart.startsWith("patterns")
  ) {
    return {
      routePath: `/${locale}`,
      anchorId: hashPart ?? pathPart,
      fileSlug: hashPart ?? pathPart,
    };
  }

  // Already locale-prefixed or site route ("guidelines/shape#nested-radii" or "zh/guidelines/shape")
  const hasLocalePrefix = /^(zh|en|ja|ko|de|fr|es|pt|zh-tw)(\/|$)/.test(pathPart);
  const routePath = hasLocalePrefix ? `/${pathPart}` : `/${locale}/${pathPart}`;
  const slugBase = `${pathPart}${hashPart ? `-${hashPart}` : ""}`
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return {
    routePath,
    anchorId: hashPart,
    fileSlug: slugBase || "clip",
  };
}

function resolveStaticFile(distDir: string, reqPath: string): string | null {
  const decoded = decodeURIComponent(reqPath.split("?")[0] ?? "/");
  const safePath = path.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  const candidates = [
    path.join(distDir, safePath),
    path.join(distDir, safePath, "index.html"),
    path.join(distDir, `${safePath}.html`),
    path.join(distDir, "index.html"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

async function startStaticServer(
  distDir: string
): Promise<{ origin: string; close: () => Promise<void> }> {
  if (!existsSync(path.join(distDir, "index.html"))) {
    throw new Error(`Missing built site at "${distDir}". Run "pnpm run build" first.`);
  }
  const server = http.createServer((req, res) => {
    const filePath = resolveStaticFile(distDir, req.url ?? "/");
    if (!filePath) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream" });
    res.end(readFileSync(filePath));
  });

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as AddressInfo;
  return {
    origin: `http://127.0.0.1:${addr.port}`,
    close: () =>
      new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve()))
      ),
  };
}

function makeEven(n: number): number {
  const rounded = Math.max(2, Math.round(n));
  return rounded % 2 === 0 ? rounded : rounded - 1;
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts) return;

  const { routePath, anchorId, fileSlug } = resolveTargetRoute(opts.target, opts.locale);
  const query = new URLSearchParams({ demo: "play", mode: opts.mode });
  const hashSuffix = anchorId ? `#${anchorId}` : "";
  const localServer = opts.originUrl ? null : await startStaticServer(CLIENT_DIST);
  const origin = opts.originUrl ?? localServer!.origin;
  const targetUrl = `${origin}${routePath}?${query.toString()}${hashSuffix}`;
  const liveDirectUrl = `${PRODUCTION_ORIGIN}${routePath}${opts.mode === "dark" ? "?mode=dark" : ""}${hashSuffix}`;

  mkdirSync(opts.outDir, { recursive: true });
  const rawVideoDir = path.join(opts.outDir, ".raw-tmp");
  mkdirSync(rawVideoDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  let rawVideoPath = "";
  let cropBox: { x: number; y: number; width: number; height: number } | null = null;
  let trimStartSec = 1.4;

  try {
    const context = await browser.newContext({
      viewport: { width: opts.width, height: opts.height },
      colorScheme: opts.mode,
      recordVideo: {
        dir: rawVideoDir,
        size: { width: opts.width, height: opts.height },
      },
    });
    const page = await context.newPage();

    await page.addInitScript(
      ({ m, loc }) => {
        window.localStorage.setItem("tone-ui-color-mode", m);
        window.localStorage.setItem("tonenote-locale", loc);
      },
      { m: opts.mode, loc: opts.locale }
    );

    const startedAt = Date.now();
    await page.goto(targetUrl, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    if (anchorId) {
      const escapedId = anchorId.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      await page.waitForSelector(`[id="${escapedId}"]`, { timeout: 10000 }).catch(() => {});
    }
    await page.waitForTimeout(700);

    // Frame the target card cleanly in the viewport and capture exact crop coordinates.
    cropBox = await page.evaluate(
      ({ id, vw, vh }) => {
        const el = id ? document.getElementById(id) : document.querySelector("article, main");
        if (!el) return null;
        el.scrollIntoView({ behavior: "auto", block: "center" });
        const rect = el.getBoundingClientRect();
        let top = rect.top;
        let left = rect.left;
        let right = rect.right;
        let bottom = rect.bottom;
        const prev = el.previousElementSibling;
        if (prev?.hasAttribute("data-system-control-bar")) {
          const prevRect = prev.getBoundingClientRect();
          top = Math.min(top, prevRect.top);
          left = Math.min(left, prevRect.left);
          right = Math.max(right, prevRect.right);
        }
        const padX = 28;
        const padY = 24;
        const x = Math.max(0, Math.floor(left - padX));
        const y = Math.max(0, Math.floor(top - padY));
        const clampedRight = Math.min(vw, Math.ceil(right + padX));
        const clampedBottom = Math.min(vh, Math.ceil(bottom + padY));
        if (clampedRight - x < 120 || clampedBottom - y < 120) return null;
        return { x, y, width: clampedRight - x, height: clampedBottom - y };
      },
      { id: anchorId, vw: opts.width, vh: opts.height }
    );

    // Clear brief anchor outline before recording the clean demo loop.
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("[data-tone-anchor-target]")) {
        el.removeAttribute("data-tone-anchor-target");
      }
    });

    trimStartSec = Math.max(0.6, (Date.now() - startedAt) / 1000 + 0.15);
    await page.waitForTimeout(Math.round(opts.durationSec * 1000));

    const video = page.video();
    await context.close();
    rawVideoPath = video ? await video.path() : "";
  } finally {
    await browser.close();
    await localServer?.close();
  }

  if (!rawVideoPath || !existsSync(rawVideoPath)) {
    throw new Error("Playwright failed to emit a recorded video file.");
  }

  const baseName = `${fileSlug}-${opts.locale}-${opts.mode}`;
  const mp4Path = path.join(opts.outDir, `${baseName}.mp4`);
  const vfParts: string[] = [];
  if (cropBox) {
    const cw = makeEven(cropBox.width);
    const ch = makeEven(cropBox.height);
    const cx = Math.min(opts.width - cw, Math.max(0, Math.round(cropBox.x)));
    const cy = Math.min(opts.height - ch, Math.max(0, Math.round(cropBox.y)));
    vfParts.push(`crop=${cw}:${ch}:${cx}:${cy}`);
  }
  vfParts.push("scale=trunc(iw/2)*2:trunc(ih/2)*2");

  const mp4Args = [
    "-y",
    "-ss",
    trimStartSec.toFixed(2),
    "-i",
    rawVideoPath,
    "-t",
    opts.durationSec.toFixed(2),
    "-vf",
    vfParts.join(","),
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "18",
    "-preset",
    "medium",
    "-r",
    "30",
    "-movflags",
    "+faststart",
    mp4Path,
  ];

  const mp4Res = spawnSync("ffmpeg", mp4Args, { stdio: "pipe", encoding: "utf-8" });
  if (mp4Res.status !== 0) {
    throw new Error(`ffmpeg MP4 encode failed:\n${mp4Res.stderr}`);
  }

  let gifPath: string | null = null;
  if (opts.gif) {
    gifPath = path.join(opts.outDir, `${baseName}.gif`);
    const gifFilter = `${vfParts.join(",")},fps=20,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer`;
    const gifRes = spawnSync(
      "ffmpeg",
      [
        "-y",
        "-ss",
        trimStartSec.toFixed(2),
        "-i",
        rawVideoPath,
        "-t",
        opts.durationSec.toFixed(2),
        "-vf",
        gifFilter,
        gifPath,
      ],
      { stdio: "pipe", encoding: "utf-8" }
    );
    if (gifRes.status !== 0) {
      throw new Error(`ffmpeg GIF encode failed:\n${gifRes.stderr}`);
    }
  }

  rmSync(rawVideoDir, { recursive: true, force: true });

  console.log(`\n✓ Recorded X-ready clip:`);
  console.log(`  MP4:  ${mp4Path}`);
  if (gifPath) {
    console.log(`  GIF:  ${gifPath}`);
  }
  console.log(`  Link: ${liveDirectUrl}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
