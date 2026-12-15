/* ==========================================================================
 * Tone UI Motion Audit Core — Unified Entry Point
 *
 * Orchestrates full pure-accident motion auditing across:
 *   - Normal mode (static CSS scan + load + scroll flash-replay + auto-audit +
 *     actions + timeline/scroll films + LoAF)
 *   - `prefers-reduced-motion: reduce` mode (zero >0ms spatial motion)
 *   - `data-tone-motion="instant"` mode (zero >0ms animation/transition leak)
 *
 * Reuses Wave 1's shared zero-Playwright CDP infrastructure (`chrome.ts`,
 * `cdp-client.ts`, `static-server.ts`, `workspace.ts`) or attaches directly to
 * an existing `CdpClient` / Playwright `Page + CDPSession`.
 * ========================================================================== */

import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import {
  CdpClient,
  CdpTransportError,
  hasNativeWebSocket,
  sleep,
} from "../skill-cli/cdp-client.ts";
import { createChrome, findChromeOrNull } from "../skill-cli/chrome.ts";
import { startStaticServer, type StaticServerHandle } from "../skill-cli/static-server.ts";
import { atomicWriteFile, ensureToneWorkdirForPath } from "../skill-cli/workspace.ts";
import {
  createMotionSessionFromCdp,
  createMotionSessionFromPlaywright,
  type MotionCdpSession,
  MotionRecorder,
  type MotionRunnerContext,
  parseMotionAction,
  parseTimelineSpec,
  type PlaywrightCdpSessionLike,
  type PlaywrightPageLike,
  runAutoComponentAudit,
  runMotionAction,
  runReducedOrInstantPass,
  runScrollCheck,
  runScrollFilm,
  runStyleScan,
  runTimelineFilm,
} from "./cdp-motion.ts";
import type { SheetHtmlToPngRenderer } from "./contact-sheet.ts";
import {
  type ActionAuditResult,
  type ComponentAuditSummary,
  type FilmAuditResult,
  type InstantMotionCheckSummary,
  judgeMotionReport,
  type MotionAuditRawData,
  type MotionAuditReport,
  type OverlayAuditItem,
  type ReducedMotionCheckSummary,
  type ScrollCheckSummary,
  summarizeLoadAnimations,
} from "./rules.ts";

export * from "./cdp-motion.ts";
export * from "./contact-sheet.ts";
export * from "./dom-probes.ts";
export * from "./rules.ts";
export * from "./style-scan.ts";

export interface MotionAuditOptions {
  target: string;
  outDir?: string;
  root?: string;
  viewport?: { width: number; height: number };
  colorMode?: "light" | "dark";
  slow?: number;
  audit?: boolean;
  actions?: readonly string[];
  timelines?: readonly string[];
  scrollFilms?: readonly string[];
  scrollCheck?: boolean;
  reducedCheck?: boolean;
  instantCheck?: boolean;
  writeSheets?: boolean;
  writeReport?: boolean;
  scopeSelector?: string;
  timeoutScale?: number;
  chromePath?: string;
  /** Optional already-connected CDP client (used by `tone.mjs verify --motion` to reuse Chrome). */
  existingClient?: CdpClient;
}

async function createSheetPngRenderer(client: CdpClient): Promise<SheetHtmlToPngRenderer> {
  return async (html: string, width: number): Promise<Buffer> => {
    const sess = await client.createPageSession({ isolateContext: true, injectWebglHook: false });
    try {
      await sess.setViewport(width, 800, 1);
      await sess.send("Page.navigate", { url: "about:blank" });
      await sleep(60);
      await sess.evaluate(`((docHtml) => {
        document.open();
        document.write(docHtml);
        document.close();
        return true;
      })(${JSON.stringify(html)})`);
      await sess.evaluate(
        `Promise.all([...document.images].map((img) => img.decode().catch(() => {}))).then(() => true)`
      );
      const height = await sess.evaluate<number>(
        `Math.max(200, Math.min(8000, document.documentElement.scrollHeight))`
      );
      await sess.setViewport(width, height, 1);
      const { data } = await sess.send<{ data: string }>("Page.captureScreenshot", {
        format: "png",
      });
      return Buffer.from(data, "base64");
    } finally {
      await sess.close();
    }
  };
}

async function runCoreMotionFlow(params: {
  url: string;
  displayUrl: string;
  viewport: { width: number; height: number };
  colorMode?: "light" | "dark";
  outDir: string;
  slow: number;
  audit: boolean;
  actions: readonly string[];
  timelines: readonly string[];
  scrollFilms: readonly string[];
  scrollCheck: boolean;
  reducedCheck: boolean;
  instantCheck: boolean;
  writeSheets: boolean;
  scopeSelector?: string;
  createSession: () => Promise<MotionCdpSession>;
  renderHtmlToPng?: SheetHtmlToPngRenderer;
}): Promise<MotionAuditReport> {
  const parsedActions = params.actions.map(parseMotionAction);
  const parsedTimelines = params.timelines.map(parseTimelineSpec);

  const ctx: MotionRunnerContext = {
    outDir: params.outDir,
    slow: Math.max(1, params.slow),
    writeSheets: params.writeSheets,
    sheetIndex: 0,
    contactSheets: [],
    renderHtmlToPng: params.renderHtmlToPng,
    scopeSelector: params.scopeSelector,
  };

  const mainSession = await params.createSession();
  const rec = new MotionRecorder(mainSession);
  await rec.attach({ preloadScripts: true });

  const iframeNotes: string[] = [];
  let styles: MotionAuditRawData["styles"];
  let load: MotionAuditRawData["load"];
  let loops: string[] = [];
  let scroll: ScrollCheckSummary | null = null;
  const actionResults: ActionAuditResult[] = [];
  let auditSummary: ComponentAuditSummary | null = null;
  const films: FilmAuditResult[] = [];
  let longFrames: number[] = [];
  let errors: string[] = [];

  try {
    await mainSession.setViewport(params.viewport.width, params.viewport.height);
    if (params.colorMode && mainSession.setColorScheme) {
      await mainSession.setColorScheme(params.colorMode);
    }
    await mainSession.setReducedMotion(false);
    await mainSession.open(params.url, { waitMs: 80, fontWaitMs: 1_200 });
    await rec.ensureRuntimePatches();

    if (params.colorMode) {
      await mainSession.evaluate(`(() => {
        const html = document.documentElement;
        const isDark = ${params.colorMode === "dark"};
        html.classList.toggle("dark", isDark);
        html.setAttribute("data-theme", ${JSON.stringify(params.colorMode)});
        html.setAttribute("data-tone-mode", ${JSON.stringify(params.colorMode)});
        html.setAttribute("data-tn-mode", ${JSON.stringify(params.colorMode)});
        return true;
      })()`);
    }

    await rec.settle(2_500, 220);
    await rec.resolvePending();

    styles = await runStyleScan(mainSession);
    load = summarizeLoadAnimations(rec.animations, params.viewport.height);
    loops = [
      ...new Set(
        rec.animations
          .filter((a) => !a.inIframe && (a.iterations === Infinity || a.iterations === null))
          .map((a) => a.target || a.name)
      ),
    ];

    const iframeLoadCount = rec.animations.filter((a) => a.inIframe).length;
    if (iframeLoadCount > 0) {
      iframeNotes.push(
        `Initial load: ignored ${iframeLoadCount} animation(s) inside same-origin iframe(s)`
      );
    }

    if (params.scrollCheck) {
      scroll = await runScrollCheck(rec);
    }

    if (params.audit) {
      auditSummary = await runAutoComponentAudit(rec, ctx);
    }

    for (const act of parsedActions) {
      const res = await runMotionAction(rec, act, ctx);
      actionResults.push(res);
      if (res.iframeAnimations.length > 0) {
        iframeNotes.push(
          `Action "${act.raw}": ignored ${res.iframeAnimations.length} animation(s) inside same-origin iframe(s)`
        );
      }
    }

    for (const spec of parsedTimelines) {
      films.push(await runTimelineFilm(rec, spec, ctx));
    }

    for (const sel of params.scrollFilms) {
      films.push(await runScrollFilm(rec, sel, ctx));
    }

    const rawLoafs = await mainSession
      .evaluate<number[]>(`(() => {
        const entries = Array.isArray(window.__toneLongFrames) ? window.__toneLongFrames : [];
        const mutes = Array.isArray(window.__toneMotionMuteWindows) ? window.__toneMotionMuteWindows : [];
        return entries
          .filter((e) => {
            if (typeof e === "number") return true;
            if (!e || typeof e.duration !== "number") return false;
            if (typeof e.blocking === "number" && e.blocking <= 0) return false;
            return !mutes.some((w) => Array.isArray(w) && e.end >= w[0] && e.start <= w[1]);
          })
          .map((e) => (typeof e === "number" ? e : e.duration));
      })()`)
      .catch(() => []);
    longFrames = rawLoafs.filter((d) => typeof d === "number" && d > 50);
    errors = rec.errors.slice(0, 8);
  } finally {
    await rec.detach();
    await mainSession.close();
  }

  const discoveredOverlays: OverlayAuditItem[] = (auditSummary?.items ?? []).filter(
    (it): it is OverlayAuditItem => it.kind === "overlay" && it.found
  );

  let reduced: ReducedMotionCheckSummary | null = null;
  if (params.reducedCheck) {
    const reducedSession = await params.createSession();
    try {
      const res = await runReducedOrInstantPass({
        mode: "reduced",
        session: reducedSession,
        url: params.url,
        viewport: params.viewport,
        colorMode: params.colorMode,
        overlayItems: discoveredOverlays,
        actions: parsedActions,
      });
      reduced = {
        moving: res.loadHits,
        overlays: res.overlayHits,
        actions: res.actionHits,
      };
      iframeNotes.push(...res.iframeNotes);
    } finally {
      await reducedSession.close();
    }
  }

  let instant: InstantMotionCheckSummary | null = null;
  if (params.instantCheck) {
    const instantSession = await params.createSession();
    try {
      const res = await runReducedOrInstantPass({
        mode: "instant",
        session: instantSession,
        url: params.url,
        viewport: params.viewport,
        colorMode: params.colorMode,
        overlayItems: discoveredOverlays,
        actions: parsedActions,
      });
      instant = {
        leaking: res.loadHits,
        overlays: res.overlayHits,
        actions: res.actionHits,
      };
      iframeNotes.push(...res.iframeNotes);
    } finally {
      await instantSession.close();
    }
  }

  const raw: MotionAuditRawData = {
    url: params.displayUrl,
    viewport: params.viewport,
    styles,
    load,
    loops,
    scroll,
    actions: actionResults,
    audit: auditSummary,
    films,
    reduced,
    instant,
    longFrames,
    errors,
    contactSheets: ctx.contactSheets,
    iframeNotes,
  };

  return judgeMotionReport(raw);
}

/**
 * Full native Node 22+ zero-Playwright motion audit runner.
 * Can either reuse an existing `CdpClient` (for `tone.mjs verify --motion`)
 * or manage its own Chrome + local static server lifecycle.
 */
export async function runMotionAudit(options: MotionAuditOptions): Promise<MotionAuditReport> {
  const rawTarget = options.target.trim();
  if (!rawTarget) {
    throw new Error("runMotionAudit requires a target URL, HTML file, or static directory.");
  }

  const isHttp = /^https?:\/\//i.test(rawTarget);
  if (!isHttp && !existsSync(path.resolve(process.cwd(), rawTarget))) {
    throw new Error(`Motion audit target not found: ${rawTarget}`);
  }

  const outDir = path.resolve(process.cwd(), options.outDir || ".tone/verify/motion");
  if (options.writeSheets !== false || options.writeReport !== false) {
    await ensureToneWorkdirForPath(outDir);
    mkdirSync(outDir, { recursive: true });
  }

  let staticServer: StaticServerHandle | null = null;
  let resolvedUrl = rawTarget;
  if (!isHttp) {
    staticServer = await startStaticServer({
      targets: [rawTarget],
      explicitRoot: options.root,
    });
    resolvedUrl = staticServer.urlFor(rawTarget);
  }

  const ownsClient = !options.existingClient;
  let browser: ReturnType<typeof createChrome> | null = null;
  let client: CdpClient | null = options.existingClient ?? null;
  let cleaned = false;

  const cleanup = async () => {
    if (!ownsClient || cleaned) return;
    cleaned = true;
    const ws = client?.getWebSocket() ?? null;
    try {
      await browser?.stop(ws);
    } finally {
      client?.close();
    }
  };

  try {
    if (!client) {
      if (!hasNativeWebSocket()) {
        throw new Error("Native CDP motion audit requires Node.js 22 or newer.");
      }
      const chromePath = options.chromePath ?? findChromeOrNull();
      if (!chromePath) {
        throw new Error(
          "Chrome, Chromium, or Microsoft Edge was not found. Install one or set CHROME_PATH."
        );
      }
      const timeoutScale = Math.max(1, options.timeoutScale ?? 1);
      browser = createChrome({
        chromePath,
        timeoutMs: (ms) => Math.min(2_147_483_647, Math.round(ms * timeoutScale)),
        prefix: "tone-motion-",
        label: "tone-motion",
      });
      const wsUrl = await browser.launch().catch((err) => {
        if (err instanceof Error && err.message === "timeout") {
          throw new CdpTransportError("LAUNCH_TIMEOUT", "Chrome launch timed out for motion audit");
        }
        throw err;
      });
      client = await CdpClient.connect(wsUrl, { timeoutScale });
    }

    const activeClient = client;
    const renderHtmlToPng =
      options.writeSheets !== false ? await createSheetPngRenderer(activeClient) : undefined;

    const report = await runCoreMotionFlow({
      url: resolvedUrl,
      displayUrl: isHttp ? new URL(rawTarget).href : rawTarget,
      viewport: options.viewport ?? { width: 1440, height: 900 },
      colorMode: options.colorMode,
      outDir,
      slow: options.slow ?? 10,
      audit: options.audit ?? true,
      actions: options.actions ?? [],
      timelines: options.timelines ?? [],
      scrollFilms: options.scrollFilms ?? [],
      scrollCheck: options.scrollCheck ?? true,
      reducedCheck: options.reducedCheck ?? true,
      instantCheck: options.instantCheck ?? true,
      writeSheets: options.writeSheets ?? true,
      scopeSelector: options.scopeSelector,
      createSession: async () => {
        const sess = await activeClient.createPageSession({
          isolateContext: true,
          injectWebglHook: false,
        });
        return createMotionSessionFromCdp(sess);
      },
      renderHtmlToPng,
    });

    if (options.writeReport !== false) {
      await atomicWriteFile(
        path.join(outDir, "motion-report.json"),
        `${JSON.stringify(report, null, 2)}\n`
      );
    }

    return report;
  } finally {
    await cleanup();
    if (staticServer) {
      await staticServer.close();
    }
  }
}

/**
 * Playwright E2E adapter for ToneNote's own CI gate (`apps/web/e2e/motion-audit.spec.ts`).
 * Shares the exact same `MotionRecorder` + `judgeMotionReport` engine without launching a second browser.
 */
export async function runMotionAuditOnPlaywrightPage(params: {
  page: PlaywrightPageLike;
  cdp: PlaywrightCdpSessionLike;
  url: string;
  viewport?: { width: number; height: number };
  colorMode?: "light" | "dark";
  slow?: number;
  audit?: boolean;
  actions?: readonly string[];
  timelines?: readonly string[];
  scrollFilms?: readonly string[];
  scrollCheck?: boolean;
  reducedCheck?: boolean;
  instantCheck?: boolean;
  scopeSelector?: string;
}): Promise<MotionAuditReport> {
  const session = createMotionSessionFromPlaywright(params.page, params.cdp);

  return await runCoreMotionFlow({
    url: params.url,
    displayUrl: params.url,
    viewport: params.viewport ?? { width: 1440, height: 900 },
    colorMode: params.colorMode,
    outDir: "",
    slow: params.slow ?? 6,
    audit: params.audit ?? true,
    actions: params.actions ?? [],
    timelines: params.timelines ?? [],
    scrollFilms: params.scrollFilms ?? [],
    scrollCheck: params.scrollCheck ?? true,
    reducedCheck: params.reducedCheck ?? true,
    instantCheck: params.instantCheck ?? true,
    writeSheets: false,
    scopeSelector: params.scopeSelector,
    createSession: async () => session,
  });
}
