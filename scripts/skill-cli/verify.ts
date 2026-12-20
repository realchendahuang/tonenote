/* ==========================================================================
 * Tone UI Skill CLI — Real-Browser Visual Verification (`tone.mjs verify`)
 *
 * Zero-Playwright native Node 22+ CDP engine (with Playwright fallback for
 * older Node runtimes and DevTools snippet fallback when no browser exists):
 *   - Supports HTTP(S) URLs, local `.html` files, and static directories
 *   - Injects build-time inlined `__TONE_INSPECTOR_CORE__` (no HUD clutter,
 *     100% offline, bypasses target page CSP) + collects runtime console/page/
 *     HTTP>=400/broken-image/WebGL errors
 *   - Supports `--modes light,dark`, `--size desktop,desktop:full,mobile`,
 *     `--review-pack` (WebP <= 1600px), `--sheet`, `--compare <ref.png>`,
 *     `--steps`, `--selector`, `--mark`, `--mask`, `--font-wait`, `--wait`,
 *     `--concurrency`, `--timeout-scale`, `--dry-run`, `--json`
 *   - Automatically protects `.tone/.gitignore` when writing inside `.tone/`
 * ========================================================================== */

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import {
  formatMotionMarkdownSection,
  type MotionAuditReport,
  parseMotionAction,
  parseTimelineSpec,
  runMotionAudit,
} from "../motion-audit-core/index.ts";
import {
  CdpClient,
  type CdpPageSession,
  cdpSessionStore,
  CdpTransportError,
  hasNativeWebSocket,
  sleep,
} from "./cdp-client.ts";
import { createChrome, findChromeOrNull } from "./chrome.ts";
import { startStaticServer, type StaticServerHandle } from "./static-server.ts";
import {
  assignUniqueGroupIds,
  BROWSER_FINDER_BUNDLE,
  locateElement,
  type ParsedSelector,
  parseSelector,
  parseSteps,
  runSteps,
  splitOutside,
  type StepGroup,
} from "./steps-engine.ts";
import { decodeInlinePayload } from "./token-slices.ts";
import {
  atomicWriteFile,
  ensureToneWorkdirForPath,
  safeFileStem,
  shellQuote,
} from "./workspace.ts";

declare const __TONE_INSPECTOR_CORE__: string;

export type VerifyEngineChoice = "auto" | "cdp" | "playwright";
export type VerifyColorMode = "light" | "dark";

export interface VerifySizeSpec {
  w: number;
  h: number;
  full: boolean;
}

export interface VerifyOptions {
  target: string;
  origin: string;
  out?: string;
  root?: string;
  modes?: string;
  size?: string;
  full?: boolean;
  zoom?: number;
  reviewPack?: boolean;
  sheet?: boolean;
  compare?: string;
  steps?: string[];
  selector?: string;
  mark?: string;
  mask?: boolean;
  fontWaitMs?: number;
  waitMs?: number;
  concurrency?: number;
  timeoutScale?: number;
  engine?: VerifyEngineChoice;
  strict?: boolean;
  dryRun?: boolean;
  json?: boolean;
  inspectorCoreOverride?: string;
  motion?: boolean;
  motionAudit?: boolean;
  motionActions?: string[];
  motionTimelines?: string[];
  motionScrollFilms?: string[];
  motionSlow?: number;
  scriptPath?: string;
}

export interface InspectorIssueSummary {
  id: string;
  ruleId: string;
  severity: "error" | "warning";
  message: string;
  suggestion: string;
  selector: string;
  measured?: string;
  expected?: string;
}

export interface InspectorSummary {
  version: string;
  mode: VerifyColorMode;
  viewport: { width: number; height: number };
  score: number;
  grade: "aligned" | "polish" | "off-system";
  errorCount: number;
  warningCount: number;
  tokens: {
    bg: string;
    surface: string;
    ink: string;
    resolved: boolean;
    missing: string[];
  };
  issues: InspectorIssueSummary[];
}

export interface ReviewPackInfo {
  file: string;
  format: "webp";
  width: number;
  height: number;
  bytes: number;
}

export interface CompareDiffInfo {
  file: string;
  overall: number;
  cells: Record<string, number>;
  message: string;
}

export interface VerifyViewportCheck {
  name: string;
  mode: VerifyColorMode;
  viewport: { width: number; height: number };
  full: boolean;
  group?: string;
  screenshot: string;
  reviewPack?: ReviewPackInfo;
  maskedScreenshot?: string;
  markedScreenshot?: string;
  compare?: CompareDiffInfo;
  passed: boolean;
  failed?: boolean;
  animationWaitMs: number;
  toneBg: string;
  toneBgSurface: string;
  toneBgElevated: string;
  toneInk: string;
  fontFamily: string;
  hasSerifFallback: boolean;
  contrastRatio: number | null;
  contrastPassed: boolean;
  darkElevationPassed: boolean;
  horizontalOverflowPx: number;
  overflowPassed: boolean;
  inspector?: InspectorSummary;
  runtimeIssues: string[];
  issues: string[];
  note?: string;
}

export interface VerifyReport {
  status: "verified" | "browser-unavailable" | "dry-run";
  engine: "cdp" | "playwright" | "none";
  url: string;
  outDir: string;
  passed: boolean;
  checks: VerifyViewportCheck[];
  sheet?: string;
  sheetReview?: ReviewPackInfo;
  motion?: MotionAuditReport;
  notices?: string[];
  inspectorUrl?: string;
  consoleSnippet?: string;
  message?: string;
  handoffCommand?: string;
  nextCommand?: string | null;
}

export function buildVerifyHandoffCommand(outDir: string, scriptPath?: string): string {
  const scriptRef = scriptPath ? shellQuote(scriptPath) : "tone.mjs";
  const safeOut = /\s/.test(outDir) ? shellQuote(outDir) : outDir;
  return `node ${scriptRef} handoff --to reviewer --review-pack ${safeOut}`;
}

const MAX_REVIEW_EDGE = 1_600;
const COMPARE_CELLS = ["TL", "TC", "TR", "ML", "MC", "MR", "BL", "BC", "BR"] as const;
const IMAGE_MIME: Readonly<Record<string, string>> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

const MASK_CSS = `*,*::before,*::after{text-shadow:none!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important}
::placeholder{color:transparent!important}svg text,svg tspan{fill:transparent!important;stroke:transparent!important}`;

const SIZE_ALIASES: Readonly<Record<string, string>> = {
  desktop: "1440x900",
  mobile: "390x844",
  phone: "390x844",
};

export function parseVerifySizes(raw: string | undefined, globalFull = false): VerifySizeSpec[] {
  const input = (raw && raw.trim()) || "desktop,mobile";
  const seen = new Set<string>();
  const out: VerifySizeSpec[] = [];
  for (const part of input.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const hasFullSuffix = /:full$/i.test(trimmed);
    const base = hasFullSuffix ? trimmed.slice(0, -5).trim() : trimmed;
    const normalized = SIZE_ALIASES[base.toLowerCase()] ?? base;
    const match = /^(\d+)x(\d+)$/i.exec(normalized);
    if (!match) {
      throw new Error(`Invalid --size value "${trimmed}"; e.g. --size desktop,desktop:full,mobile`);
    }
    const w = Number(match[1]);
    const h = Number(match[2]);
    if (w < 1 || h < 1) {
      throw new Error(`--size dimensions must be positive: "${trimmed}"`);
    }
    const full = hasFullSuffix || globalFull;
    const key = `${w}x${h}${full ? ":full" : ""}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push({ w, h, full });
    }
  }
  if (out.length === 0) {
    throw new Error("At least one valid --size viewport is required.");
  }
  return out;
}

export function parseVerifyModes(raw: string | undefined): VerifyColorMode[] {
  const input = (raw && raw.trim()) || "light,dark";
  const seen = new Set<VerifyColorMode>();
  for (const part of input.split(",")) {
    const mode = part.trim().toLowerCase();
    if (!mode) continue;
    if (mode !== "light" && mode !== "dark") {
      throw new Error(`Invalid --modes value "${part}"; expected light, dark, or light,dark.`);
    }
    seen.add(mode);
  }
  if (seen.size === 0) {
    throw new Error("At least one mode (light or dark) is required.");
  }
  return [...seen];
}

interface SizeGroup {
  w: number;
  h: number;
  hasViewport: boolean;
  hasFull: boolean;
}

function groupSizes(specs: readonly VerifySizeSpec[]): SizeGroup[] {
  const map = new Map<string, SizeGroup>();
  for (const s of specs) {
    const key = `${s.w}x${s.h}`;
    let entry = map.get(key);
    if (!entry) {
      entry = { w: s.w, h: s.h, hasViewport: false, hasFull: false };
      map.set(key, entry);
    }
    if (s.full) entry.hasFull = true;
    else entry.hasViewport = true;
  }
  return [...map.values()];
}

function sizeLabel(w: number, h: number): string {
  if (w === 1440 && h === 900) return "desktop";
  if (w === 390 && h === 844) return "mobile";
  return `${w}x${h}`;
}

interface PlaywrightPageLike {
  goto(url: string, opts?: { waitUntil?: string; timeout?: number }): Promise<unknown>;
  evaluate<T, A = void>(fn: ((arg: A) => T | Promise<T>) | string, arg?: A): Promise<T>;
  screenshot(opts: { path: string; fullPage?: boolean }): Promise<unknown>;
  on?(event: string, handler: (...args: unknown[]) => void): void;
}

interface PlaywrightContextLike {
  newPage(): Promise<PlaywrightPageLike>;
  close(): Promise<void>;
}

interface PlaywrightBrowserLike {
  newContext(opts: {
    viewport: { width: number; height: number };
    colorScheme: "light" | "dark";
  }): Promise<PlaywrightContextLike>;
  close(): Promise<void>;
}

interface PlaywrightModuleLike {
  chromium: {
    launch(opts?: { headless?: boolean }): Promise<PlaywrightBrowserLike>;
    executablePath?: () => string;
  };
}

async function tryLoadPlaywright(): Promise<PlaywrightModuleLike | null> {
  if (process.env.TONE_CLI_DISABLE_PLAYWRIGHT === "1") {
    return null;
  }
  const candidates = ["playwright", "playwright-core", "@playwright/test"];
  const cwdPkg = path.join(process.cwd(), "package.json");

  for (const pkgName of candidates) {
    try {
      const req = createRequire(cwdPkg);
      const resolved = req.resolve(pkgName);
      const mod = (await import(pathToFileURL(resolved).href)) as Record<string, unknown>;
      const pw = (mod.default as Record<string, unknown> | undefined) ?? mod;
      if (
        pw &&
        typeof (pw as { chromium?: { launch?: unknown } }).chromium?.launch === "function"
      ) {
        return pw as unknown as PlaywrightModuleLike;
      }
    } catch {
      // Try default ESM resolution below
    }
    try {
      const runtimeSpec: string = pkgName;
      const mod = (await import(runtimeSpec)) as Record<string, unknown>;
      const pw = (mod.default as Record<string, unknown> | undefined) ?? mod;
      if (
        pw &&
        typeof (pw as { chromium?: { launch?: unknown } }).chromium?.launch === "function"
      ) {
        return pw as unknown as PlaywrightModuleLike;
      }
    } catch {
      // Optional dependency not installed
    }
  }
  return null;
}

let cachedInspectorCoreSource: string | null = null;

function getInspectorCoreSource(override?: string): string {
  if (override) return override;
  if (typeof __TONE_INSPECTOR_CORE__ === "string" && __TONE_INSPECTOR_CORE__.length > 0) {
    if (cachedInspectorCoreSource === null) {
      cachedInspectorCoreSource = decodeInlinePayload(__TONE_INSPECTOR_CORE__);
    }
    return cachedInspectorCoreSource;
  }
  return "";
}

const FALLBACK_METRICS_SCRIPT = String.raw`function(modeArg) {
  const root = document.documentElement;
  const isDark = modeArg === "dark";
  const rootStyle = getComputedStyle(root);
  const bodyStyle = getComputedStyle(document.body);
  const toneBg = rootStyle.getPropertyValue("--tone-bg").trim();
  const toneBgSurface = rootStyle.getPropertyValue("--tone-bg-surface").trim();
  const toneBgElevated = rootStyle.getPropertyValue("--tone-bg-elevated").trim();
  const toneInk = rootStyle.getPropertyValue("--tone-ink").trim();
  const fontFamily = bodyStyle.fontFamily || rootStyle.fontFamily || "";

  const canvas = document.createElement("canvas");
  canvas.width = 1; canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const toLum = (cssColor) => {
    if (!cssColor || !ctx) return null;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#010203";
    ctx.fillStyle = cssColor;
    if (ctx.fillStyle === "#010203") {
      ctx.fillStyle = "#040506";
      ctx.fillStyle = cssColor;
      if (ctx.fillStyle === "#040506") return null;
    }
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    const ch = [d[0], d[1], d[2]].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };

  const bgLum = toLum(toneBg || bodyStyle.backgroundColor);
  const inkLum = toLum(toneInk || bodyStyle.color);
  const surfLum = toLum(toneBgSurface);
  const elevLum = toLum(toneBgElevated);

  let contrastRatio = null;
  if (bgLum !== null && inkLum !== null) {
    const hi = Math.max(bgLum, inkLum);
    const lo = Math.min(bgLum, inkLum);
    contrastRatio = Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
  }

  let darkElevationPassed = true;
  if (isDark && bgLum !== null && surfLum !== null) {
    const effElev = elevLum !== null ? elevLum : surfLum;
    darkElevationPassed = surfLum + 1e-4 >= bgLum && effElev + 1e-4 >= surfLum;
  }

  const hasSerifFallback = /\b(?:times new roman|times|georgia|simsun|songti|serif)\b/i.test(
    fontFamily.split(",")[0] || ""
  );
  const horizontalOverflowPx = Math.max(0, Math.round(root.scrollWidth - window.innerWidth));

  const runtimeChecks = [];
  for (const img of document.images) {
    if (img.complete && img.naturalWidth === 0) {
      runtimeChecks.push("broken image: " + (img.getAttribute("src") || "(empty)").slice(0, 140));
    }
  }
  const gl = window.__toneWebgl;
  if (gl) {
    const blank = new Set(gl.failed.filter((c) => !gl.ok.includes(c))).size;
    if (blank > 0) runtimeChecks.push("WebGL: " + blank + " canvas failed to create context");
    if (gl.lost > 0) runtimeChecks.push("WebGL: context lost " + gl.lost + " time(s)");
  }

  return {
    toneBg,
    toneBgSurface,
    toneBgElevated,
    toneInk,
    fontFamily,
    hasSerifFallback,
    contrastRatio,
    darkElevationPassed,
    horizontalOverflowPx,
    runtimeChecks,
  };
}`;

const SHEET_COMPOSE_SCRIPT = String.raw`function(items, cols, wantReview, maxReviewEdge) {
  return (async () => {
    const imgs = await Promise.all(items.map((it) => new Promise((ok, no) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = () => no(new Error("Sheet image decode failed"));
      img.src = it.data;
    })));
    const margin = 24, gap = 20, labelH = 28;
    const cell = Math.min(680, Math.max(240, ...imgs.map((i) => i.naturalWidth)));
    const dims = imgs.map((img) => {
      const fit = Math.min(1, cell / img.naturalWidth);
      return { w: Math.max(1, Math.round(img.naturalWidth * fit)), h: Math.max(1, Math.round(img.naturalHeight * fit)) };
    });
    const rowHeights = [];
    dims.forEach((d, idx) => {
      const row = Math.floor(idx / cols);
      rowHeights[row] = Math.max(rowHeights[row] || 0, d.h + labelH);
    });
    const canvas = document.createElement("canvas");
    canvas.width = cols * cell + (cols - 1) * gap + margin * 2;
    canvas.height = rowHeights.reduce((a, b) => a + b, 0) + (rowHeights.length - 1) * gap + margin * 2;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f2f2ef";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '500 14px -apple-system,BlinkMacSystemFont,"Inter","PingFang SC",sans-serif';
    ctx.textBaseline = "top";
    let top = margin;
    dims.forEach((d, idx) => {
      const row = Math.floor(idx / cols), col = idx % cols;
      if (idx && !col) top += rowHeights[row - 1] + gap;
      const x = margin + col * (cell + gap) + Math.floor((cell - d.w) / 2);
      ctx.drawImage(imgs[idx], x, top, d.w, d.h);
      ctx.fillStyle = "#1a1a17";
      ctx.fillText(items[idx].label, margin + col * (cell + gap), top + d.h + 8);
    });
    const png = canvas.toDataURL("image/png").split(",")[1];
    let webp, reviewW, reviewH;
    if (wantReview) {
      const scale = Math.min(1, maxReviewEdge / Math.max(canvas.width, canvas.height));
      const rc = document.createElement("canvas");
      rc.width = Math.max(1, Math.round(canvas.width * scale));
      rc.height = Math.max(1, Math.round(canvas.height * scale));
      const rctx = rc.getContext("2d");
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(canvas, 0, 0, rc.width, rc.height);
      const url = rc.toDataURL("image/webp", 0.82);
      if (url.startsWith("data:image/webp;")) {
        webp = url.split(",")[1];
        reviewW = rc.width;
        reviewH = rc.height;
      }
    }
    return { png, webp, width: canvas.width, height: canvas.height, reviewW, reviewH };
  })();
}`;

const COMPARE_DIFF_SCRIPT = String.raw`function(refSrc, buildSrc) {
  return (async () => {
    const load = (src) => new Promise((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => no(new Error("Reference or build image decode failed"));
      i.src = src;
    });
    const [ref, build] = await Promise.all([load(refSrc), load(buildSrc)]);
    const W = build.naturalWidth;
    const refH = Math.round((ref.naturalHeight * W) / ref.naturalWidth);
    const H = Math.min(refH, build.naturalHeight);
    const sw = 480;
    const sh = Math.max(1, Math.round((H * sw) / W));
    const sample = (img) => {
      const c = document.createElement("canvas");
      c.width = sw; c.height = sh;
      const x = c.getContext("2d", { willReadFrequently: true });
      const k = img.naturalWidth / W;
      x.drawImage(img, 0, 0, img.naturalWidth, H * k, 0, 0, sw, sh);
      return x.getImageData(0, 0, sw, sh).data;
    };
    const a = sample(ref), b = sample(build);
    const lum = (d, i) => (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
    const heat = new ImageData(sw, sh);
    const sums = Array(9).fill(0), counts = Array(9).fill(0);
    let total = 0;
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const i = (y * sw + x) * 4;
        const diff = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])) / 255;
        const cell = Math.min(2, Math.floor((y * 3) / sh)) * 3 + Math.min(2, Math.floor((x * 3) / sw));
        const hit = diff > 0.1 ? 1 : 0;
        total += hit; sums[cell] += hit; counts[cell]++;
        const g = lum(b, i) * 255 * 0.35 + 150;
        heat.data[i] = hit ? 225 : g;
        heat.data[i + 1] = hit ? 40 : g;
        heat.data[i + 2] = hit ? 60 : g;
        heat.data[i + 3] = 255;
      }
    }
    const heatSmall = document.createElement("canvas");
    heatSmall.width = sw; heatSmall.height = sh;
    heatSmall.getContext("2d").putImageData(heat, 0, 0);
    const cells = sums.map((s, idx) => Number(((100 * s) / Math.max(1, counts[idx])).toFixed(1)));

    const pad = 24, gap = 20, labelH = 26;
    const cellW = Math.min(680, W);
    const cellH = Math.max(1, Math.round((H * cellW) / W));
    const out = document.createElement("canvas");
    out.width = cellW * 2 + gap + pad * 2;
    out.height = (cellH + labelH) * 2 + gap + pad * 2;
    const ctx = out.getContext("2d");
    ctx.fillStyle = "#f2f2ef";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.font = '500 13px -apple-system,BlinkMacSystemFont,"Inter",sans-serif';
    ctx.textBaseline = "top";

    const drawTile = (col, row, title, paintFn) => {
      const tx = pad + col * (cellW + gap);
      const ty = pad + row * (cellH + labelH + gap);
      ctx.save();
      ctx.beginPath();
      ctx.rect(tx, ty, cellW, cellH);
      ctx.clip();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(tx, ty, cellW, cellH);
      paintFn(tx, ty);
      ctx.restore();
      ctx.fillStyle = "#1a1a17";
      ctx.fillText(title, tx, ty + cellH + 6);
    };

    drawTile(0, 0, "Reference", (tx, ty) => ctx.drawImage(ref, 0, 0, ref.naturalWidth, H * (ref.naturalWidth / W), tx, ty, cellW, cellH));
    drawTile(1, 0, "Current", (tx, ty) => ctx.drawImage(build, 0, 0, W, H, tx, ty, cellW, cellH));
    drawTile(0, 1, "Overlay (50%)", (tx, ty) => {
      ctx.drawImage(ref, 0, 0, ref.naturalWidth, H * (ref.naturalWidth / W), tx, ty, cellW, cellH);
      ctx.globalAlpha = 0.5;
      ctx.drawImage(build, 0, 0, W, H, tx, ty, cellW, cellH);
      ctx.globalAlpha = 1;
    });
    drawTile(1, 1, "Diff Heatmap", (tx, ty) => {
      ctx.drawImage(heatSmall, tx, ty, cellW, cellH);
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#111110";
      ctx.font = '600 16px -apple-system,sans-serif';
      for (let idx = 0; idx < 9; idx++) {
        const cx = tx + (idx % 3) * (cellW / 3);
        const cy = ty + Math.floor(idx / 3) * (cellH / 3);
        ctx.strokeRect(cx, cy, cellW / 3, cellH / 3);
        ctx.fillText(cells[idx] + "%", cx + 6, cy + 6);
      }
    });

    return {
      png: out.toDataURL("image/png").split(",")[1],
      overall: Number(((100 * total) / (sw * sh)).toFixed(1)),
      cells,
      refHeight: refH,
      buildHeight: build.naturalHeight,
    };
  })();
}`;

interface CorePageMetrics {
  toneBg: string;
  toneBgSurface: string;
  toneBgElevated: string;
  toneInk: string;
  fontFamily: string;
  hasSerifFallback: boolean;
  contrastRatio: number | null;
  darkElevationPassed: boolean;
  horizontalOverflowPx: number;
  runtimeChecks: string[];
}

async function applyThemeModeOnPage(
  evaluate: <T>(expr: string) => Promise<T>,
  mode: VerifyColorMode
): Promise<void> {
  await evaluate(`(async () => {
    const html = document.documentElement;
    const isDark = ${mode === "dark"};
    html.classList.toggle("dark", isDark);
    html.setAttribute("data-theme", ${JSON.stringify(mode)});
    html.setAttribute("data-tone-mode", ${JSON.stringify(mode)});
    html.setAttribute("data-tn-mode", ${JSON.stringify(mode)});
    void html.offsetHeight;
    await Promise.race([
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
      new Promise((r) => setTimeout(r, 120)),
    ]);
    return true;
  })()`);
}

async function runInlinedInspector(
  evaluate: <T>(expr: string) => Promise<T>,
  inspectorCoreSource: string
): Promise<InspectorSummary | undefined> {
  if (!inspectorCoreSource) return undefined;
  const result = await evaluate<InspectorSummary | { report?: InspectorSummary } | null>(`(() => {
    if (typeof globalThis.__toneVerifyInspect !== "function") {
      ${inspectorCoreSource}
    }
    if (typeof globalThis.__toneVerifyInspect === "function") {
      return globalThis.__toneVerifyInspect({ maxElements: 1500, includeElementRefs: false });
    }
    return null;
  })()`);
  if (!result || typeof result !== "object") return undefined;
  if ("report" in result && result.report && typeof result.report.score === "number") {
    return result.report;
  }
  if ("score" in result && typeof result.score === "number") {
    return result;
  }
  return undefined;
}

async function detectFullPageNote(session: CdpPageSession): Promise<string> {
  const kind = await session.evaluate<string>(`(() => {
    const root = document.scrollingElement || document.documentElement;
    if (root.scrollHeight <= innerHeight + 2) {
      for (const el of document.body.querySelectorAll("*")) {
        if (/auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 40 && el.clientHeight >= innerHeight * 0.4) {
          return "inner";
        }
      }
      return "";
    }
    for (const el of document.body.querySelectorAll("*")) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      if (/fixed|sticky/.test(s.position) && r.height >= innerHeight * 0.6 && r.width >= 40 && r.width < innerWidth * 0.9 && s.visibility !== "hidden" && s.display !== "none") {
        return "shell";
      }
    }
    return "";
  })()`);
  if (kind === "inner") {
    return "--full: content scrolls inside an inner container rather than document root; viewport capture is preferred.";
  }
  if (kind === "shell") {
    return "--full: page uses a fixed/sticky full-height sidebar shell; viewport capture is preferred.";
  }
  return "";
}

async function computeSelectorClip(
  session: CdpPageSession,
  selector: ParsedSelector
): Promise<{ x: number; y: number; width: number; height: number; scale: number }> {
  await locateElement(session, selector, "--selector", { scroll: false, action: "screenshot" });
  const box = await session.evaluate<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(
    `(async () => {
      const { findElements } = ${BROWSER_FINDER_BUNDLE};
      const el = findElements(${JSON.stringify(selector)}, false)[0];
      if (!el) return null;
      const r0 = el.getBoundingClientRect();
      const hasTopBar = [...document.body.querySelectorAll("*")].slice(0, 1000).some((n) => {
        if (n === el || n.contains(el) || el.contains(n)) return false;
        const pos = getComputedStyle(n).position;
        if (pos !== "fixed" && pos !== "sticky") return false;
        const nr = n.getBoundingClientRect();
        return nr.width > innerWidth * 0.3 && nr.height > 0 && nr.height <= 160 && nr.top <= 24 && nr.bottom > 0;
      });
      if (r0.height > innerHeight * 0.65 || hasTopBar) {
        el.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
        const r1 = el.getBoundingClientRect();
        window.scrollTo({ top: Math.max(0, r1.top + scrollY - 72), left: scrollX, behavior: "instant" });
      } else {
        el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
      }
      await Promise.race([
        new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))),
        new Promise((ok) => setTimeout(ok, 120)),
      ]);
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height };
    })()`
  );
  if (!box || box.width <= 0 || box.height <= 0) {
    throw new Error("--selector target has zero dimensions or disappeared.");
  }
  return { ...box, scale: 1 };
}

async function capturePng(
  session: CdpPageSession,
  filePath: string,
  full: boolean,
  clipOverride: { x: number; y: number; width: number; height: number; scale: number } | null
): Promise<{ contentSize: { width: number; height: number } | null }> {
  let clip = clipOverride;
  let contentSize: { width: number; height: number } | null = null;
  if (full) {
    const metrics = await session.send<{ contentSize: { width: number; height: number } }>(
      "Page.getLayoutMetrics"
    );
    contentSize = metrics.contentSize;
    clip = {
      x: 0,
      y: 0,
      width: Math.ceil(contentSize.width),
      height: Math.ceil(contentSize.height),
      scale: 1,
    };
  }
  let data: string;
  const baseParams: Record<string, unknown> = {
    format: "png",
    captureBeyondViewport: Boolean(full || clip),
    ...(clip ? { clip } : {}),
  };
  try {
    ({ data } = await session.send<{ data: string }>("Page.captureScreenshot", {
      ...baseParams,
      optimizeForSpeed: true,
    }));
  } catch (err) {
    if (!/optimizeForSpeed|unknown|invalid|unsupported/i.test(String(err))) {
      throw err;
    }
    ({ data } = await session.send<{ data: string }>("Page.captureScreenshot", baseParams));
  }
  writeFileSync(filePath, Buffer.from(data, "base64"));
  return { contentSize };
}

async function captureReviewWebp(
  session: CdpPageSession,
  filePath: string,
  opts: {
    full: boolean;
    clipOverride: { x: number; y: number; width: number; height: number; scale: number } | null;
    w: number;
    h: number;
    zoom: number;
    contentSize: { width: number; height: number } | null;
  }
): Promise<ReviewPackInfo> {
  const cs = opts.full
    ? (opts.contentSize ??
      (
        await session.send<{ contentSize: { width: number; height: number } }>(
          "Page.getLayoutMetrics"
        )
      ).contentSize)
    : null;
  const box = opts.full
    ? { x: 0, y: 0, width: Math.ceil(cs!.width), height: Math.ceil(cs!.height) }
    : opts.clipOverride
      ? {
          x: opts.clipOverride.x,
          y: opts.clipOverride.y,
          width: opts.clipOverride.width,
          height: opts.clipOverride.height,
        }
      : null;

  const rawW = (box ? box.width : opts.w) * opts.zoom;
  const rawH = (box ? box.height : opts.h) * opts.zoom;
  const maxEdge = Math.max(rawW, rawH);
  const cdpScale = maxEdge > MAX_REVIEW_EDGE ? MAX_REVIEW_EDGE / maxEdge : 1;

  let clip: { x: number; y: number; width: number; height: number; scale: number } | null = box
    ? { ...box, scale: cdpScale }
    : null;
  if (!clip && cdpScale < 1) {
    const pos = await session.evaluate<{ x: number; y: number }>("({ x: scrollX, y: scrollY })");
    clip = { x: pos.x, y: pos.y, width: opts.w, height: opts.h, scale: cdpScale };
  }

  const { data } = await session.send<{ data: string }>("Page.captureScreenshot", {
    format: "webp",
    quality: 82,
    ...(opts.full || opts.clipOverride ? { captureBeyondViewport: true } : {}),
    ...(clip ? { clip } : {}),
  });
  const buf = Buffer.from(data, "base64");
  writeFileSync(filePath, buf);
  return {
    file: path.relative(process.cwd(), filePath) || filePath,
    format: "webp",
    width: Math.max(1, Math.round(rawW * cdpScale)),
    height: Math.max(1, Math.round(rawH * cdpScale)),
    bytes: buf.length,
  };
}

async function applyMarks(
  session: CdpPageSession,
  marks: ReadonlyArray<{ label: string; selector: ParsedSelector }>
): Promise<void> {
  for (const m of marks) {
    await locateElement(session, m.selector, "--mark", { scroll: false, action: "mark" });
  }
  const missing = await session.evaluate<string[]>(`((selectors) => {
    const { findElements: find } = ${BROWSER_FINDER_BUNDLE};
    const layer = document.createElement("div");
    layer.id = "tone-verify-mark";
    layer.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none";
    const color = "#e8175d";
    const errs = [];
    selectors.forEach(({ label, selector }) => {
      let found = [];
      try { found = find(selector, false); } catch { errs.push(selector.value); return; }
      const boxes = found.map((el) => el.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
      if (!boxes.length) { errs.push(selector.value); return; }
      boxes.forEach((r, j) => {
        const box = document.createElement("div");
        box.style.cssText = "position:absolute;box-sizing:border-box;border:2px solid " + color + ";border-radius:4px;" +
          "left:" + (r.left + scrollX - 4) + "px;top:" + (r.top + scrollY - 4) + "px;width:" + (r.width + 8) + "px;height:" + (r.height + 8) + "px";
        if (j === 0) {
          const small = r.width < 48 || r.height < 28;
          const pos = !small ? "left:-12px;top:-12px" : r.left + scrollX - 34 >= 0 ? "left:-30px;top:" + (r.height / 2 - 7) + "px" : "right:-30px;top:" + (r.height / 2 - 7) + "px";
          const tag = document.createElement("span");
          tag.textContent = label;
          tag.style.cssText = "position:absolute;" + pos + ";min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;" +
            "background:" + color + ";color:#fff;font:600 12px/22px -apple-system,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff";
          box.append(tag);
        }
        layer.append(box);
      });
    });
    document.body.append(layer);
    return errs;
  })(${JSON.stringify(marks)})`);
  if (missing.length > 0) {
    throw new Error(`--mark could not locate: ${missing.join(", ")}`);
  }
}

async function renderSheetImage(
  session: CdpPageSession,
  items: ReadonlyArray<{ path: string; label: string }>,
  outPath: string,
  reviewOutPath: string | null
): Promise<{ file: string; review?: ReviewPackInfo }> {
  const inputs = items.map((item) => ({
    label: item.label,
    data: `data:image/png;base64,${readFileSync(item.path).toString("base64")}`,
  }));
  await session.open(
    "data:text/html,<meta charset=utf-8><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data:; style-src 'unsafe-inline'\">",
    { waitMs: 0, fontWaitMs: 0 }
  );
  const columns = Math.min(2, inputs.length);
  const res = await session.evaluate<{
    png: string;
    webp?: string;
    width: number;
    height: number;
    reviewW?: number;
    reviewH?: number;
  }>(
    `(${SHEET_COMPOSE_SCRIPT})(${JSON.stringify(inputs)}, ${columns}, ${Boolean(reviewOutPath)}, ${MAX_REVIEW_EDGE})`
  );

  writeFileSync(outPath, Buffer.from(res.png, "base64"));
  let review: ReviewPackInfo | undefined;
  if (reviewOutPath && res.webp) {
    const buf = Buffer.from(res.webp, "base64");
    writeFileSync(reviewOutPath, buf);
    review = {
      file: path.relative(process.cwd(), reviewOutPath) || reviewOutPath,
      format: "webp",
      width: res.reviewW ?? res.width,
      height: res.reviewH ?? res.height,
      bytes: buf.length,
    };
  }
  return { file: path.relative(process.cwd(), outPath) || outPath, review };
}

async function renderCompareDiff(
  session: CdpPageSession,
  buildPath: string,
  refPath: string,
  outPath: string
): Promise<CompareDiffInfo> {
  const refMime = IMAGE_MIME[path.extname(refPath).toLowerCase()] ?? "image/png";
  const refData = `data:${refMime};base64,${readFileSync(refPath).toString("base64")}`;
  const buildData = `data:image/png;base64,${readFileSync(buildPath).toString("base64")}`;

  await session.open(
    "data:text/html,<meta charset=utf-8><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data:; style-src 'unsafe-inline'\">",
    { waitMs: 0, fontWaitMs: 0 }
  );

  const computed = await session.evaluate<{
    png: string;
    overall: number;
    cells: number[];
    refHeight: number;
    buildHeight: number;
  }>(`(${COMPARE_DIFF_SCRIPT})(${JSON.stringify(refData)}, ${JSON.stringify(buildData)})`);

  writeFileSync(outPath, Buffer.from(computed.png, "base64"));
  const cellMap = Object.fromEntries(COMPARE_CELLS.map((k, idx) => [k, computed.cells[idx] ?? 0]));
  const worst = computed.cells
    .map((v, i) => ({ v, k: COMPARE_CELLS[i]! }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 3)
    .map((x) => `${x.k} ${x.v}%`)
    .join(", ");
  const heightNote =
    Math.abs(computed.refHeight - computed.buildHeight) / Math.max(1, computed.buildHeight) > 0.05
      ? ` (height mismatch: ref=${computed.refHeight}px vs current=${computed.buildHeight}px; compared overlap)`
      : "";
  return {
    file: path.relative(process.cwd(), outPath) || outPath,
    overall: computed.overall,
    cells: cellMap,
    message: `${path.basename(outPath)}: ${computed.overall}% differing pixels (top cells: ${worst})${heightNote}`,
  };
}

function buildCheckIssues(
  mode: VerifyColorMode,
  metrics: CorePageMetrics,
  inspector: InspectorSummary | undefined,
  runtimeIssues: readonly string[]
): {
  issues: string[];
  contrastPassed: boolean;
  overflowPassed: boolean;
  passed: boolean;
} {
  const issues: string[] = [];
  if (!metrics.toneBg || !metrics.toneInk) {
    issues.push("Missing computed --tone-bg or --tone-ink CSS custom properties");
  }
  if (metrics.hasSerifFallback) {
    issues.push(`Primary font stack fell back to serif (${metrics.fontFamily})`);
  }
  const contrastPassed = metrics.contrastRatio !== null && metrics.contrastRatio >= 4.5;
  if (!contrastPassed) {
    issues.push(
      `WCAG AA contrast failure between --tone-ink and --tone-bg (ratio=${metrics.contrastRatio ?? "unknown"})`
    );
  }
  if (mode === "dark" && !metrics.darkElevationPassed) {
    issues.push(
      "Dark elevation ladder is not monotonic (--tone-bg <= --tone-bg-surface <= --tone-bg-elevated)"
    );
  }
  const overflowPassed = metrics.horizontalOverflowPx <= 1;
  if (!overflowPassed) {
    issues.push(`Horizontal overflow detected (+${metrics.horizontalOverflowPx}px)`);
  }
  for (const r of runtimeIssues) {
    issues.push(r);
  }
  if (inspector) {
    for (const item of inspector.issues) {
      if (item.severity === "error") {
        const line = `[${item.ruleId}] ${item.selector}: ${item.message}`;
        if (!issues.includes(line)) issues.push(line);
      }
    }
  }
  const passed = issues.length === 0;
  return { issues, contrastPassed, overflowPassed, passed };
}

function formatVerifyMarkdown(report: VerifyReport): string {
  const lines: string[] = [
    "# Tone UI Visual Verification Report",
    "",
    `- **Verdict**: ${report.passed ? "PASS" : "FAIL"} (\`engine=${report.engine}\`)`,
    `- **Target**: ${report.url}`,
    `- **Artifacts**: \`${report.outDir}\``,
    ...(report.sheet ? [`- **Matrix Sheet**: \`${report.sheet}\``] : []),
    ...(report.handoffCommand ? [`- **Blind Review Handoff**: \`${report.handoffCommand}\``] : []),
    "",
    "## Checks",
    "",
  ];
  for (const c of report.checks) {
    const scorePart = c.inspector
      ? ` · inspector=${c.inspector.score}/100 (${c.inspector.grade})`
      : "";
    const reviewPart = c.reviewPack
      ? ` · review=\`${c.reviewPack.file}\` (${Math.round(c.reviewPack.bytes / 1024)} KB)`
      : "";
    lines.push(
      `### [${c.passed ? "PASS" : "FAIL"}] ${c.name} (${c.viewport.width}×${c.viewport.height}${c.full ? " full" : ""})`
    );
    lines.push(
      `- contrast=${c.contrastRatio ?? "?"}:1 · overflow=${c.horizontalOverflowPx}px${scorePart} · shot=\`${c.screenshot}\`${reviewPart}`
    );
    if (c.compare) {
      lines.push(`- compare: ${c.compare.message}`);
    }
    if (c.issues.length > 0) {
      for (const issue of c.issues) {
        lines.push(`  - ${issue}`);
      }
    }
    lines.push("");
  }
  if (report.motion) {
    lines.push(formatMotionMarkdownSection(report.motion).trimEnd());
    lines.push("");
  }
  return `${lines.join("\n").trimEnd()}\n`;
}

interface CaptureJob {
  index: number;
  mode: VerifyColorMode;
  w: number;
  h: number;
  hasViewport: boolean;
  hasFull: boolean;
  group: StepGroup;
  stem: string;
}

export interface PlaywrightFallbackOptionFlags {
  hasSteps: boolean;
  hasCompare: boolean;
  hasSelector: boolean;
  enableMotion: boolean;
  hasMarks: boolean;
  mask: boolean;
  sheet: boolean;
  reviewPack: boolean;
}

/**
 * Guards the Playwright compatibility fallback against silent false-green passes:
 * - Throws on options that change what is verified (`--steps`, `--compare`, `--selector`).
 * - Returns explicit degradation notices for unsupported auxiliary artifact flags.
 */
export function validatePlaywrightFallbackOptions(flags: PlaywrightFallbackOptionFlags): string[] {
  const unsupportedFatal: string[] = [];
  if (flags.hasSteps) unsupportedFatal.push("--steps");
  if (flags.hasCompare) unsupportedFatal.push("--compare");
  if (flags.hasSelector) unsupportedFatal.push("--selector");
  if (unsupportedFatal.length > 0) {
    throw new Error(
      `Playwright fallback does not support ${unsupportedFatal.join(", ")} (requires native CDP on Node.js 22+ with Chrome/Chromium/Edge). Refusing to continue to avoid a false-green verification report.`
    );
  }

  const skippedFlags: string[] = [];
  if (flags.enableMotion) skippedFlags.push("--motion");
  if (flags.hasMarks) skippedFlags.push("--mark");
  if (flags.mask) skippedFlags.push("--mask");
  if (flags.sheet) skippedFlags.push("--sheet");
  if (flags.reviewPack) skippedFlags.push("--review-pack");

  return skippedFlags.map(
    (flag) =>
      `${flag} requires native CDP (Node.js 22+ with Chrome/Chromium/Edge); skipped under --engine playwright fallback.`
  );
}

export async function runVerify(
  options: VerifyOptions
): Promise<{ report: VerifyReport; exitCode: number }> {
  const rawTarget = options.target.trim();
  if (!rawTarget) {
    throw new Error("Usage: tone.mjs verify <url-or-html-or-dir> [options]");
  }

  const isHttp = /^https?:\/\//i.test(rawTarget);
  if (isHttp) {
    const parsed = new URL(rawTarget);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error(`Unsupported URL protocol "${parsed.protocol}". Use http:// or https://.`);
    }
  } else {
    const resolvedTarget = path.resolve(process.cwd(), rawTarget);
    if (!existsSync(resolvedTarget)) {
      throw new Error(`Local target not found: ${rawTarget}`);
    }
  }

  const modes = parseVerifyModes(options.modes);
  const sizeSpecs = parseVerifySizes(options.size, Boolean(options.full));
  const sizeGroups = groupSizes(sizeSpecs);
  const zoom = options.zoom && options.zoom > 0 ? options.zoom : 1;
  const concurrency = Math.max(1, Math.min(8, Math.floor(options.concurrency ?? 4)));
  const fontWaitMs = Math.max(0, Math.min(30_000, Math.floor(options.fontWaitMs ?? 1_200)));
  const explicitWait = options.waitMs !== undefined;
  const waitMs = explicitWait ? Math.max(0, Math.floor(options.waitMs!)) : 0;
  const timeoutScale = Math.max(1, options.timeoutScale ?? 1);
  const selector = options.selector ? parseSelector(options.selector) : null;
  if (selector && sizeSpecs.some((s) => s.full)) {
    throw new Error("--selector cannot be combined with --full or :full viewports.");
  }

  const marks: Array<{ label: string; selector: ParsedSelector }> = (
    options.mark ? splitOutside(options.mark) : []
  ).map((rawMark, i) => {
    const m = /^(\d+)\s*=\s*(.+)$/.exec(rawMark);
    return {
      label: m ? m[1]! : String(i + 1),
      selector: parseSelector(m ? m[2]! : rawMark),
    };
  });

  const groups: StepGroup[] =
    options.steps && options.steps.length > 0
      ? assignUniqueGroupIds(options.steps.map(parseSteps))
      : [{ name: null, reportName: "", id: "", steps: [] }];

  let compareRefPath: string | null = null;
  if (options.compare) {
    compareRefPath = path.resolve(process.cwd(), options.compare);
    if (!existsSync(compareRefPath) || !statSync(compareRefPath).isFile()) {
      throw new Error(`--compare reference image not found: ${options.compare}`);
    }
    if (!/\.(?:png|jpe?g|webp)$/i.test(compareRefPath)) {
      throw new Error("--compare only supports PNG, JPEG, or WebP reference images.");
    }
  }

  const outDir = path.resolve(process.cwd(), options.out || ".tone/verify");
  const engineChoice: VerifyEngineChoice = options.engine ?? "auto";
  const inspectorUrl = `${options.origin}/packs/tone/tone-inspector.js`;
  const consoleSnippet = `(() => { const s = document.createElement("script"); s.src = "${inspectorUrl}"; document.head.appendChild(s); })();`;

  const jobs: CaptureJob[] = [];
  const usedStems = new Set<string>();
  for (const mode of modes) {
    for (const sg of sizeGroups) {
      for (const group of groups) {
        const baseStem = [mode, sizeLabel(sg.w, sg.h), group.id].filter(Boolean).join("-");
        let stem = safeFileStem(baseStem, "shot");
        let n = 2;
        while (usedStems.has(stem.toLowerCase())) {
          stem = `${safeFileStem(baseStem, "shot")}-${n++}`;
        }
        usedStems.add(stem.toLowerCase());
        jobs.push({
          index: jobs.length,
          mode,
          w: sg.w,
          h: sg.h,
          hasViewport: sg.hasViewport,
          hasFull: sg.hasFull,
          group,
          stem,
        });
      }
    }
  }

  const motionActions = options.motionActions ?? [];
  const motionTimelines = options.motionTimelines ?? [];
  const motionScrollFilms = options.motionScrollFilms ?? [];
  const enableMotion =
    Boolean(options.motion) ||
    Boolean(options.motionAudit) ||
    motionActions.length > 0 ||
    motionTimelines.length > 0 ||
    motionScrollFilms.length > 0;
  const motionSlow =
    options.motionSlow !== undefined && Number.isFinite(options.motionSlow)
      ? Math.max(1, Math.min(20, Math.round(options.motionSlow)))
      : 10;
  // Validate motion DSL flags upfront so syntax errors fail fast even in --dry-run
  if (enableMotion) {
    for (const act of motionActions) parseMotionAction(act);
    for (const tl of motionTimelines) parseTimelineSpec(tl);
  }
  const motionAuditAuto = enableMotion
    ? (options.motionAudit ??
      (motionActions.length === 0 &&
        motionTimelines.length === 0 &&
        motionScrollFilms.length === 0))
    : false;

  if (options.dryRun) {
    const displayOutDir = path.relative(process.cwd(), outDir) || outDir;
    const handoffCommand = options.reviewPack
      ? buildVerifyHandoffCommand(displayOutDir, options.scriptPath)
      : undefined;
    return {
      report: {
        status: "dry-run",
        engine: "none",
        url: rawTarget,
        outDir: displayOutDir,
        passed: true,
        checks: [],
        notices: [
          `Planned ${jobs.length} capture job(s) across modes=${modes.join(",")} sizes=${sizeSpecs.map((s) => `${s.w}x${s.h}${s.full ? ":full" : ""}`).join(",")}`,
          ...(enableMotion
            ? [
                `Planned motion safety audit (autoAudit=${motionAuditAuto}, slow=${motionSlow}x, actions=${motionActions.length}, timelines=${motionTimelines.length}, scrollFilms=${motionScrollFilms.length})`,
              ]
            : []),
        ],
        ...(handoffCommand ? { handoffCommand } : {}),
        nextCommand: handoffCommand ?? null,
      },
      exitCode: 0,
    };
  }

  const playwrightFallbackFlags: PlaywrightFallbackOptionFlags = {
    hasSteps: Boolean(options.steps && options.steps.length > 0),
    hasCompare: compareRefPath !== null,
    hasSelector: selector !== null,
    enableMotion,
    hasMarks: marks.length > 0,
    mask: Boolean(options.mask),
    sheet: Boolean(options.sheet),
    reviewPack: Boolean(options.reviewPack),
  };

  if (engineChoice === "playwright") {
    validatePlaywrightFallbackOptions(playwrightFallbackFlags);
  }

  // Resolve browser engine: auto prefers native Node 22+ CDP -> Playwright fallback -> snippet fallback
  const canUseCdp =
    engineChoice !== "playwright" &&
    hasNativeWebSocket() &&
    process.env.TONE_CLI_DISABLE_CDP !== "1";

  let chromePath = canUseCdp ? findChromeOrNull() : null;
  let playwrightMod: PlaywrightModuleLike | null = null;

  if (!chromePath && engineChoice !== "cdp") {
    playwrightMod = await tryLoadPlaywright();
    // If Playwright is installed AND Node 22+ WebSocket is available in auto mode,
    // reuse Playwright's downloaded Chromium binary with native zero-overhead CDP.
    if (canUseCdp && playwrightMod?.chromium.executablePath) {
      try {
        const pwBin = playwrightMod.chromium.executablePath();
        if (pwBin && existsSync(pwBin)) {
          chromePath = pwBin;
        }
      } catch {
        // Fall back to Playwright API
      }
    }
  }

  if (engineChoice === "cdp" && !chromePath) {
    throw new Error(
      hasNativeWebSocket()
        ? "CDP engine requested, but Chrome/Chromium/Edge was not found. Install one or set CHROME_PATH."
        : "CDP engine requires Node.js 22+ (native WebSocket)."
    );
  }

  if (!chromePath && !playwrightMod) {
    const unavailableReport: VerifyReport = {
      status: "browser-unavailable",
      engine: "none",
      url: rawTarget,
      outDir: path.relative(process.cwd(), outDir) || outDir,
      passed: !options.strict,
      checks: [],
      inspectorUrl,
      consoleSnippet,
      message:
        "No local Chrome/Chromium/Edge or Playwright installation was found. Install Chrome/Edge (or set CHROME_PATH) for zero-dependency CDP verification, or paste the 1-line Tone UI browser inspector in DevTools Console.",
      nextCommand: null,
    };
    return { report: unavailableReport, exitCode: options.strict ? 2 : 0 };
  }

  const notices: string[] = [];
  const workdirInfo = await ensureToneWorkdirForPath(outDir);
  if (workdirInfo?.warning) {
    notices.push(workdirInfo.warning);
  }
  mkdirSync(outDir, { recursive: true });

  let staticServer: StaticServerHandle | null = null;
  let targetUrl = rawTarget;
  if (!isHttp) {
    staticServer = await startStaticServer({
      targets: [rawTarget],
      explicitRoot: options.root,
    });
    targetUrl = staticServer.urlFor(rawTarget);
  }

  const inspectorCore = getInspectorCoreSource(options.inspectorCoreOverride);

  try {
    if (chromePath && engineChoice !== "playwright") {
      const firstSize = sizeGroups[0] ?? { w: 1440, h: 900 };
      const checks = await runWithCdp({
        chromePath,
        targetUrl,
        displayUrl: isHttp ? new URL(rawTarget).href : rawTarget,
        outDir,
        jobs,
        zoom,
        concurrency,
        fontWaitMs,
        explicitWait,
        waitMs,
        timeoutScale,
        reviewPack: Boolean(options.reviewPack),
        sheet: Boolean(options.sheet),
        compareRefPath,
        selector,
        marks,
        mask: Boolean(options.mask),
        inspectorCore,
        notices,
        motionConfig: enableMotion
          ? {
              viewport: { width: firstSize.w, height: firstSize.h },
              colorMode: modes[0] ?? "light",
              slow: motionSlow,
              audit: motionAuditAuto,
              actions: motionActions,
              timelines: motionTimelines,
              scrollFilms: motionScrollFilms,
            }
          : null,
      });

      const visualPassed = checks.checks.every((c) => c.passed);
      const motionPassed = checks.motion ? checks.motion.passed : true;
      const passed = visualPassed && motionPassed;
      const displayOutDir = path.relative(process.cwd(), outDir) || outDir;
      const handoffCommand = options.reviewPack
        ? buildVerifyHandoffCommand(displayOutDir, options.scriptPath)
        : undefined;
      const nextCommand =
        handoffCommand ??
        (passed
          ? null
          : `node ${options.scriptPath ? shellQuote(options.scriptPath) : "tone.mjs"} verify ${/\s/.test(rawTarget) ? shellQuote(rawTarget) : rawTarget} --review-pack --motion`);
      const report: VerifyReport = {
        status: "verified",
        engine: "cdp",
        url: isHttp ? new URL(rawTarget).href : rawTarget,
        outDir: displayOutDir,
        passed,
        checks: checks.checks,
        ...(checks.sheet ? { sheet: checks.sheet } : {}),
        ...(checks.sheetReview ? { sheetReview: checks.sheetReview } : {}),
        ...(checks.motion ? { motion: checks.motion } : {}),
        ...(notices.length > 0 ? { notices } : {}),
        ...(handoffCommand ? { handoffCommand } : {}),
        nextCommand,
      };

      await atomicWriteFile(
        path.join(outDir, "report.json"),
        `${JSON.stringify(report, null, 2)}\n`
      );
      await atomicWriteFile(path.join(outDir, "report.md"), formatVerifyMarkdown(report));
      return { report, exitCode: passed ? 0 : 1 };
    }

    // Playwright compatibility path (for Node 18-21 or explicit --engine playwright)
    notices.push(...validatePlaywrightFallbackOptions(playwrightFallbackFlags));
    const pwChecks = await runWithPlaywright({
      playwright: playwrightMod!,
      targetUrl,
      outDir,
      jobs,
      inspectorCore,
    });
    const passed = pwChecks.every((c) => c.passed);
    const displayOutDir = path.relative(process.cwd(), outDir) || outDir;
    const handoffCommand = options.reviewPack
      ? buildVerifyHandoffCommand(displayOutDir, options.scriptPath)
      : undefined;
    const report: VerifyReport = {
      status: "verified",
      engine: "playwright",
      url: isHttp ? new URL(rawTarget).href : rawTarget,
      outDir: displayOutDir,
      passed,
      checks: pwChecks,
      ...(notices.length > 0 ? { notices } : {}),
      ...(handoffCommand ? { handoffCommand } : {}),
      nextCommand: handoffCommand ?? null,
    };
    await atomicWriteFile(path.join(outDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
    await atomicWriteFile(path.join(outDir, "report.md"), formatVerifyMarkdown(report));
    return { report, exitCode: passed ? 0 : 1 };
  } finally {
    if (staticServer) {
      await staticServer.close();
    }
  }
}

interface VerifyMotionConfig {
  viewport: { width: number; height: number };
  colorMode: VerifyColorMode;
  slow: number;
  audit: boolean;
  actions: string[];
  timelines: string[];
  scrollFilms: string[];
}

async function runWithCdp(ctx: {
  chromePath: string;
  targetUrl: string;
  displayUrl: string;
  outDir: string;
  jobs: CaptureJob[];
  zoom: number;
  concurrency: number;
  fontWaitMs: number;
  explicitWait: boolean;
  waitMs: number;
  timeoutScale: number;
  reviewPack: boolean;
  sheet: boolean;
  compareRefPath: string | null;
  selector: ParsedSelector | null;
  marks: ReadonlyArray<{ label: string; selector: ParsedSelector }>;
  mask: boolean;
  inspectorCore: string;
  notices: string[];
  motionConfig: VerifyMotionConfig | null;
}): Promise<{
  checks: VerifyViewportCheck[];
  sheet?: string;
  sheetReview?: ReviewPackInfo;
  motion?: MotionAuditReport;
}> {
  // Retry once with doubled timeout scale on transient browser launch/connect/transport timeout.
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    const effectiveScale = attempt === 0 ? ctx.timeoutScale : ctx.timeoutScale * 2;
    const effectiveConcurrency = attempt === 0 ? Math.min(ctx.concurrency, ctx.jobs.length) : 1;
    try {
      return await runCdpAttempt({
        ...ctx,
        timeoutScale: effectiveScale,
        concurrency: Math.max(1, effectiveConcurrency),
      });
    } catch (error) {
      lastError = error;
      const isRetryable =
        attempt === 0 &&
        ((error instanceof CdpTransportError &&
          (error.code === "LAUNCH_TIMEOUT" ||
            error.code === "CONNECT_TIMEOUT" ||
            error.code === "CDP_TIMEOUT" ||
            error.code === "SCREENSHOT_TIMEOUT")) ||
          (error instanceof Error && error.message === "timeout"));
      if (!isRetryable) throw error;
      ctx.notices.push(
        `CDP transport timed out on attempt 1; retrying once with --timeout-scale ${effectiveScale * 2} and concurrency=1.`
      );
    }
  }
  throw lastError;
}

async function runCdpAttempt(ctx: {
  chromePath: string;
  targetUrl: string;
  displayUrl: string;
  outDir: string;
  jobs: CaptureJob[];
  zoom: number;
  concurrency: number;
  fontWaitMs: number;
  explicitWait: boolean;
  waitMs: number;
  timeoutScale: number;
  reviewPack: boolean;
  sheet: boolean;
  compareRefPath: string | null;
  selector: ParsedSelector | null;
  marks: ReadonlyArray<{ label: string; selector: ParsedSelector }>;
  mask: boolean;
  inspectorCore: string;
  notices: string[];
  motionConfig: VerifyMotionConfig | null;
}): Promise<{
  checks: VerifyViewportCheck[];
  sheet?: string;
  sheetReview?: ReviewPackInfo;
  motion?: MotionAuditReport;
}> {
  const browser = createChrome({
    chromePath: ctx.chromePath,
    timeoutMs: (ms) => Math.min(2_147_483_647, Math.round(ms * ctx.timeoutScale)),
    prefix: "tone-verify-",
    label: "tone-verify",
  });
  let client: CdpClient | null = null;
  let cleaned = false;

  const cleanup = async () => {
    if (cleaned) return;
    cleaned = true;
    const ws = client?.getWebSocket() ?? null;
    try {
      await browser.stop(ws);
    } finally {
      client?.close();
    }
  };

  const onExit = () => browser.dispose();
  const onSigInt = () => {
    void cleanup().finally(() => process.exit(130));
  };
  const onSigTerm = () => {
    void cleanup().finally(() => process.exit(143));
  };

  process.on("exit", onExit);
  process.on("SIGINT", onSigInt);
  process.on("SIGTERM", onSigTerm);

  try {
    const wsUrl = await browser.launch().catch((err) => {
      if (err instanceof Error && err.message === "timeout") {
        throw new CdpTransportError("LAUNCH_TIMEOUT", "Chrome launch timed out");
      }
      throw err;
    });
    client = await CdpClient.connect(wsUrl, { timeoutScale: ctx.timeoutScale });
    const mainSession = await client.createPageSession({ isolateContext: false });
    const extraSessions: CdpPageSession[] = [];
    const results: VerifyViewportCheck[][] = Array.from({ length: ctx.jobs.length }, () => []);
    const sheetEntries: Array<{ index: number; path: string; label: string }> = [];

    const executeJob = async (session: CdpPageSession, job: CaptureJob): Promise<void> => {
      await cdpSessionStore.run(session, async () => {
        const jobChecks: VerifyViewportCheck[] = [];
        session.context = job.stem;
        session.clearProblems();
        await session.setViewport(job.w, job.h, ctx.zoom);
        await session.setColorScheme(job.mode);
        const fastStatic = !ctx.explicitWait;
        await session.open(ctx.targetUrl, {
          waitMs: ctx.waitMs,
          fontWaitMs: ctx.fontWaitMs,
          smartWait: fastStatic,
        });
        await applyThemeModeOnPage((expr) => session.evaluate(expr), job.mode);
        let animWait = await session.settleAnimations(2_000, { fastFinish: fastStatic });
        if (job.group.steps.length > 0) {
          await runSteps(session, job.group.steps, { timeoutScale: ctx.timeoutScale });
          animWait += await session.settleAnimations(Math.max(0, 2_000 - animWait), {
            fastFinish: fastStatic,
          });
        }

        const primaryIsFull = !job.hasViewport && job.hasFull;
        const hasExtraFull = job.hasViewport && job.hasFull;
        const primaryStem =
          primaryIsFull && !ctx.jobs.every((j) => !j.hasViewport) ? `${job.stem}-full` : job.stem;
        const primaryPath = path.join(ctx.outDir, `${primaryStem}.png`);
        const clip = ctx.selector ? await computeSelectorClip(session, ctx.selector) : null;
        const fullNote = primaryIsFull && !ctx.selector ? await detectFullPageNote(session) : "";
        if (fullNote && !ctx.notices.includes(fullNote)) ctx.notices.push(fullNote);

        const shotRes = await capturePng(session, primaryPath, primaryIsFull, clip);
        const reviewPack = ctx.reviewPack
          ? await captureReviewWebp(session, path.join(ctx.outDir, `${primaryStem}-review.webp`), {
              full: primaryIsFull,
              clipOverride: clip,
              w: job.w,
              h: job.h,
              zoom: ctx.zoom,
              contentSize: shotRes.contentSize,
            })
          : undefined;

        const coreMetrics = await session.evaluate<CorePageMetrics>(
          `(${FALLBACK_METRICS_SCRIPT})(${JSON.stringify(job.mode)})`
        );
        const inspector = await runInlinedInspector(
          (expr) => session.evaluate(expr),
          ctx.inspectorCore
        );
        const runtimeIssues = [...session.problems, ...coreMetrics.runtimeChecks];
        const evaluated = buildCheckIssues(job.mode, coreMetrics, inspector, runtimeIssues);

        let maskedScreenshot: string | undefined;
        if (ctx.mask) {
          const maskPath = path.join(ctx.outDir, `${primaryStem}-masked.png`);
          await session.evaluate(
            `(() => { const s = document.createElement("style"); s.id = "tone-verify-mask"; s.textContent = ${JSON.stringify(MASK_CSS)}; document.head.append(s); return true; })()`
          );
          await sleep(60);
          try {
            await capturePng(session, maskPath, primaryIsFull, clip);
            maskedScreenshot = path.relative(process.cwd(), maskPath) || maskPath;
          } finally {
            await session
              .evaluate(`(document.getElementById("tone-verify-mask")?.remove(), true)`)
              .catch(() => {});
          }
        }

        let markedScreenshot: string | undefined;
        if (ctx.marks.length > 0) {
          const markPath = path.join(ctx.outDir, `${primaryStem}-marked.png`);
          try {
            await applyMarks(session, ctx.marks);
            await capturePng(session, markPath, primaryIsFull, clip);
            markedScreenshot = path.relative(process.cwd(), markPath) || markPath;
          } finally {
            await session
              .evaluate(`(document.getElementById("tone-verify-mark")?.remove(), true)`)
              .catch(() => {});
          }
        }

        const primaryCheck: VerifyViewportCheck = {
          name: primaryStem,
          mode: job.mode,
          viewport: { width: job.w, height: job.h },
          full: primaryIsFull,
          ...(job.group.reportName ? { group: job.group.reportName } : {}),
          screenshot: path.relative(process.cwd(), primaryPath) || primaryPath,
          ...(reviewPack ? { reviewPack } : {}),
          ...(maskedScreenshot ? { maskedScreenshot } : {}),
          ...(markedScreenshot ? { markedScreenshot } : {}),
          passed: evaluated.passed,
          animationWaitMs: animWait,
          toneBg: coreMetrics.toneBg,
          toneBgSurface: coreMetrics.toneBgSurface,
          toneBgElevated: coreMetrics.toneBgElevated,
          toneInk: coreMetrics.toneInk,
          fontFamily: coreMetrics.fontFamily,
          hasSerifFallback: coreMetrics.hasSerifFallback,
          contrastRatio: coreMetrics.contrastRatio,
          contrastPassed: evaluated.contrastPassed,
          darkElevationPassed: coreMetrics.darkElevationPassed,
          horizontalOverflowPx: coreMetrics.horizontalOverflowPx,
          overflowPassed: evaluated.overflowPassed,
          ...(inspector ? { inspector } : {}),
          runtimeIssues,
          issues: evaluated.issues,
          ...(fullNote ? { note: fullNote } : {}),
        };
        jobChecks.push(primaryCheck);
        sheetEntries.push({
          index: job.index * 2,
          path: primaryPath,
          label: `${primaryStem} (${job.w}×${job.h}${inspector ? ` · ${inspector.score}/100` : ""})`,
        });

        // Capture extra :full shot in the same page load without reloading
        if (hasExtraFull) {
          const fullStem = `${job.stem}-full`;
          const fullPath = path.join(ctx.outDir, `${fullStem}.png`);
          const extraNote = !ctx.selector ? await detectFullPageNote(session) : "";
          if (extraNote && !ctx.notices.includes(extraNote)) ctx.notices.push(extraNote);
          const fullShot = await capturePng(session, fullPath, true, null);
          const fullReview = ctx.reviewPack
            ? await captureReviewWebp(session, path.join(ctx.outDir, `${fullStem}-review.webp`), {
                full: true,
                clipOverride: null,
                w: job.w,
                h: job.h,
                zoom: ctx.zoom,
                contentSize: fullShot.contentSize,
              })
            : undefined;
          jobChecks.push({
            ...primaryCheck,
            name: fullStem,
            full: true,
            screenshot: path.relative(process.cwd(), fullPath) || fullPath,
            ...(fullReview ? { reviewPack: fullReview } : { reviewPack: undefined }),
            maskedScreenshot: undefined,
            markedScreenshot: undefined,
            ...(extraNote ? { note: extraNote } : {}),
          });
        }

        // Compare against reference image using a clean navigation after capturing
        if (ctx.compareRefPath) {
          const comparePath = path.join(ctx.outDir, `${primaryStem}-compare.png`);
          primaryCheck.compare = await renderCompareDiff(
            session,
            primaryPath,
            ctx.compareRefPath,
            comparePath
          );
        }

        results[job.index] = jobChecks;
      });
    };

    try {
      if (ctx.concurrency <= 1 || ctx.jobs.length <= 1) {
        for (const job of ctx.jobs) {
          await executeJob(mainSession, job);
        }
      } else {
        for (let i = 1; i < ctx.concurrency; i++) {
          extraSessions.push(
            await client.createPageSession({ newWindow: true, isolateContext: true })
          );
        }
        let cursor = 0;
        const sessions = [mainSession, ...extraSessions];
        await Promise.all(
          sessions.map(async (sess) => {
            while (cursor < ctx.jobs.length) {
              const job = ctx.jobs[cursor++]!;
              await executeJob(sess, job);
            }
          })
        );
      }

      const orderedChecks = results.flat().filter(Boolean);
      let sheet: string | undefined;
      let sheetReview: ReviewPackInfo | undefined;
      if (ctx.sheet && sheetEntries.length > 1) {
        sheetEntries.sort((a, b) => a.index - b.index);
        const sheetRes = await renderSheetImage(
          mainSession,
          sheetEntries,
          path.join(ctx.outDir, "sheet.png"),
          ctx.reviewPack ? path.join(ctx.outDir, "sheet-review.webp") : null
        );
        sheet = sheetRes.file;
        sheetReview = sheetRes.review;
      }

      let motion: MotionAuditReport | undefined;
      if (ctx.motionConfig) {
        motion = await runMotionAudit({
          target: ctx.targetUrl,
          outDir: path.join(ctx.outDir, "motion"),
          viewport: ctx.motionConfig.viewport,
          colorMode: ctx.motionConfig.colorMode,
          slow: ctx.motionConfig.slow,
          audit: ctx.motionConfig.audit,
          actions: ctx.motionConfig.actions,
          timelines: ctx.motionConfig.timelines,
          scrollFilms: ctx.motionConfig.scrollFilms,
          scrollCheck: true,
          reducedCheck: true,
          instantCheck: true,
          writeSheets: true,
          writeReport: true,
          existingClient: client,
        });
        // Preserve display URL instead of loopback server URL in joint report
        motion = { ...motion, url: ctx.displayUrl };
      }

      return { checks: orderedChecks, sheet, sheetReview, motion };
    } finally {
      await Promise.all(extraSessions.map((s) => s.close().catch(() => {})));
      await mainSession.close().catch(() => {});
    }
  } finally {
    process.off("exit", onExit);
    process.off("SIGINT", onSigInt);
    process.off("SIGTERM", onSigTerm);
    await cleanup();
  }
}

async function runWithPlaywright(ctx: {
  playwright: PlaywrightModuleLike;
  targetUrl: string;
  outDir: string;
  jobs: CaptureJob[];
  inspectorCore: string;
}): Promise<VerifyViewportCheck[]> {
  const browser = await ctx.playwright.chromium.launch({ headless: true });
  const checks: VerifyViewportCheck[] = [];
  try {
    for (const job of ctx.jobs) {
      const context = await browser.newContext({
        viewport: { width: job.w, height: job.h },
        colorScheme: job.mode,
      });
      try {
        const page = await context.newPage();
        const runtimeProblems: string[] = [];
        page.on?.("pageerror", (err: unknown) => {
          runtimeProblems.push(`pageerror: ${err instanceof Error ? err.message : String(err)}`);
        });
        page.on?.("console", (msg: unknown) => {
          const m = msg as { type?: () => string; text?: () => string };
          if (m.type?.() === "error") {
            runtimeProblems.push(`console.error: ${(m.text?.() ?? "").slice(0, 240)}`);
          }
        });
        try {
          await page.goto(ctx.targetUrl, { waitUntil: "networkidle", timeout: 25_000 });
        } catch {
          await page.goto(ctx.targetUrl, { waitUntil: "load", timeout: 25_000 });
        }

        const evalExpr = <T>(expr: string): Promise<T> => page.evaluate<T>(expr);
        await applyThemeModeOnPage(evalExpr, job.mode);
        const coreMetrics = await evalExpr<CorePageMetrics>(
          `(${FALLBACK_METRICS_SCRIPT})(${JSON.stringify(job.mode)})`
        );
        const inspector = await runInlinedInspector(evalExpr, ctx.inspectorCore);
        const full = job.hasFull;
        const shotPath = path.join(ctx.outDir, `${job.stem}.png`);
        await page.screenshot({ path: shotPath, fullPage: full });

        const runtimeIssues = [...runtimeProblems, ...coreMetrics.runtimeChecks];
        const evaluated = buildCheckIssues(job.mode, coreMetrics, inspector, runtimeIssues);
        checks.push({
          name: job.stem,
          mode: job.mode,
          viewport: { width: job.w, height: job.h },
          full,
          screenshot: path.relative(process.cwd(), shotPath) || shotPath,
          passed: evaluated.passed,
          animationWaitMs: 0,
          toneBg: coreMetrics.toneBg,
          toneBgSurface: coreMetrics.toneBgSurface,
          toneBgElevated: coreMetrics.toneBgElevated,
          toneInk: coreMetrics.toneInk,
          fontFamily: coreMetrics.fontFamily,
          hasSerifFallback: coreMetrics.hasSerifFallback,
          contrastRatio: coreMetrics.contrastRatio,
          contrastPassed: evaluated.contrastPassed,
          darkElevationPassed: coreMetrics.darkElevationPassed,
          horizontalOverflowPx: coreMetrics.horizontalOverflowPx,
          overflowPassed: evaluated.overflowPassed,
          ...(inspector ? { inspector } : {}),
          runtimeIssues,
          issues: evaluated.issues,
        });
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
  return checks;
}
