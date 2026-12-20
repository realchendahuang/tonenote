/* ==========================================================================
 * Tone UI Motion Audit Core — CDP Motion Recorder & Interaction Runner
 *
 * Dual-channel CDP abstraction shared by:
 *   1. Native Node 22+ CDP (`scripts/skill-cli/cdp-client.ts`) for `tone.mjs verify --motion`
 *   2. Playwright `CDPSession` (`apps/web/e2e/motion-audit.spec.ts`) via duck-typed adapter
 *      (zero Playwright runtime import so `tone.mjs` stays 100% dependency-free).
 * ========================================================================== */

import { type CdpPageSession, sleep } from "../skill-cli/cdp-client.ts";
import { CDP_VIRTUAL_KEY_CODES } from "../skill-cli/steps-engine.ts";
import {
  type RecordedFrame,
  type SheetHtmlToPngRenderer,
  writeContactSheet,
} from "./contact-sheet.ts";
import {
  DESCRIBE_ANIMATION_SCRIPT,
  DESCRIBE_NODE_SCRIPT,
  DISCOVER_COMPONENTS_SCRIPT,
  LOAF_OBSERVER_SCRIPT,
  MARK_SCROLL_VISIBLE_SCRIPT,
  OVERLAY_API_SCRIPT,
  OVERLAY_INFO_SCRIPT,
  RAF_CLOCK_SCRIPT,
  SNAPSHOT_STYLE_SCRIPT,
} from "./dom-probes.ts";
import {
  type ActionAuditResult,
  type AnimationRecord,
  type ComponentAuditItem,
  type ComponentAuditSummary,
  type DiscoveredComponent,
  type FilmAuditResult,
  finiteEndMs,
  isAnyTimedAnimation,
  isMovingAnimation,
  layoutTargetsOf,
  nonUniformTargetsOf,
  type OverlayAuditItem,
  type OverlayPhaseSnapshot,
  type PressAuditItem,
  type SkippedAuditItem,
  type StyleAuditSummary,
  type ToggleAuditItem,
} from "./rules.ts";
import { AUDIT_STYLES_SCRIPT } from "./style-scan.ts";

export interface MotionCdpEvent {
  method?: string;
  params?: Record<string, unknown>;
}

/**
 * Minimal CDP session interface satisfied by both native `CdpPageSession`
 * and Playwright `Page + CDPSession` adapter.
 */
export interface MotionCdpSession {
  send<T = Record<string, unknown>>(method: string, params?: Record<string, unknown>): Promise<T>;
  on(listener: (event: MotionCdpEvent) => void): () => void;
  evaluate<T = unknown>(expression: string): Promise<T>;
  open(url: string, opts?: { waitMs?: number; fontWaitMs?: number }): Promise<void>;
  setViewport(width: number, height: number): Promise<void>;
  setReducedMotion(reduced: boolean): Promise<void>;
  setColorScheme?(mode: "light" | "dark"): Promise<void>;
  close(): Promise<void>;
}

export interface PlaywrightCdpSessionLike {
  send(method: string, params?: Record<string, unknown>): Promise<unknown>;
  on(event: string, listener: (params: Record<string, unknown>) => void): void;
  off?(event: string, listener: (params: Record<string, unknown>) => void): void;
  removeListener?(event: string, listener: (params: Record<string, unknown>) => void): void;
}

export interface PlaywrightPageLike {
  goto(
    url: string,
    opts?: { waitUntil?: "load" | "domcontentloaded" | "networkidle" }
  ): Promise<unknown>;
  evaluate<T>(expr: string): Promise<T>;
  setViewportSize(size: { width: number; height: number }): Promise<void>;
  emulateMedia(media: {
    colorScheme?: "light" | "dark" | null;
    reducedMotion?: "reduce" | "no-preference" | null;
  }): Promise<void>;
  addInitScript(script: string): Promise<void>;
}

export function createMotionSessionFromCdp(session: CdpPageSession): MotionCdpSession {
  return {
    send: <T = Record<string, unknown>>(method: string, params?: Record<string, unknown>) =>
      session.send<T>(method, params),
    on(listener) {
      return session.on((msg) => listener({ method: msg.method, params: msg.params }));
    },
    evaluate: <T = unknown>(expression: string) => session.evaluate<T>(expression),
    open: (url, opts) =>
      session.open(url, {
        waitMs: opts?.waitMs ?? 0,
        fontWaitMs: opts?.fontWaitMs ?? 1_000,
        smartWait: false,
      }),
    setViewport: (width, height) => session.setViewport(width, height, 1),
    setReducedMotion: (reduced) => session.setReducedMotion(reduced),
    setColorScheme: (mode) => session.setColorScheme(mode),
    close: () => session.close(),
  };
}

export function createMotionSessionFromPlaywright(
  page: PlaywrightPageLike,
  cdp: PlaywrightCdpSessionLike
): MotionCdpSession {
  const subscribedEvents = [
    "Animation.animationStarted",
    "Runtime.exceptionThrown",
    "Runtime.consoleAPICalled",
  ] as const;

  return {
    send: <T = Record<string, unknown>>(method: string, params?: Record<string, unknown>) =>
      cdp.send(method, params) as Promise<T>,
    on(listener) {
      const handlers = subscribedEvents.map((evt) => {
        const fn = (params: Record<string, unknown>) => listener({ method: evt, params });
        cdp.on(evt, fn);
        return { evt, fn };
      });
      return () => {
        for (const { evt, fn } of handlers) {
          if (cdp.off) cdp.off(evt, fn);
          else cdp.removeListener?.(evt, fn);
        }
      };
    },
    async evaluate<T = unknown>(expression: string): Promise<T> {
      const res = (await cdp.send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })) as {
        result?: { value?: T };
        exceptionDetails?: { text?: string; exception?: { description?: string } };
      };
      if (res.exceptionDetails) {
        throw new Error(
          res.exceptionDetails.exception?.description ||
            res.exceptionDetails.text ||
            "Runtime.evaluate failed"
        );
      }
      return res.result?.value as T;
    },
    async open(url, opts) {
      await page.goto(url, { waitUntil: "networkidle" }).catch(async () => {
        await page.goto(url, { waitUntil: "load" });
      });
      if (opts?.waitMs && opts.waitMs > 0) {
        await sleep(opts.waitMs);
      }
    },
    setViewport: (width, height) => page.setViewportSize({ width, height }),
    setReducedMotion: (reduced) =>
      page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" }),
    setColorScheme: (mode) => page.emulateMedia({ colorScheme: mode }),
    async close() {
      // Playwright test runner owns the page lifecycle
    },
  };
}

export type MotionActionType = "click" | "hover" | "unhover" | "spam" | "key" | "scroll" | "wait";

export interface ParsedMotionAction {
  raw: string;
  type: MotionActionType;
  arg: string;
}

export interface TimelineSpec {
  ms: number;
  focus: string;
}

export function parseMotionAction(raw: string): ParsedMotionAction {
  const trimmed = raw.trim();
  const idx = trimmed.indexOf(":");
  const type = (idx < 0 ? trimmed : trimmed.slice(0, idx)).trim();
  const arg = (idx < 0 ? "" : trimmed.slice(idx + 1)).trim();
  if (!["click", "hover", "unhover", "spam", "key", "scroll", "wait"].includes(type)) {
    throw new Error(
      `Unsupported motion action "${raw}". Expected click:<sel>, hover:<sel>, unhover, spam:<sel>, key:<key>, scroll:<px>, or wait:<ms>.`
    );
  }
  return { raw: trimmed, type: type as MotionActionType, arg };
}

export function parseTimelineSpec(raw: string): TimelineSpec {
  const trimmed = raw.trim();
  const at = trimmed.indexOf("@");
  const msPart = at < 0 ? trimmed : trimmed.slice(0, at);
  const focus = at < 0 ? "" : trimmed.slice(at + 1).trim();
  const ms = Number(msPart);
  if (!Number.isFinite(ms) || ms <= 0 || ms > 30_000) {
    throw new Error(
      `Invalid --motion-timeline value "${raw}". Expected <ms> or <ms>@<selector> (1..30000).`
    );
  }
  return { ms: Math.round(ms), focus };
}

interface RecordingLoop {
  on: boolean;
  done: Promise<void>;
}

export async function applyDocumentColorMode(
  session: MotionCdpSession,
  colorMode: "light" | "dark"
): Promise<void> {
  await session.evaluate(`(() => {
    const html = document.documentElement;
    const isDark = ${colorMode === "dark"};
    html.classList.toggle("dark", isDark);
    html.setAttribute("data-theme", ${JSON.stringify(colorMode)});
    html.setAttribute("data-tone-mode", ${JSON.stringify(colorMode)});
    html.setAttribute("data-tn-mode", ${JSON.stringify(colorMode)});
    return true;
  })()`);
}

async function openMuteWindow(session: MotionCdpSession): Promise<void> {
  await session
    .evaluate(
      `(window.__toneMotionMuteWindows = window.__toneMotionMuteWindows || [], window.__toneMotionMuteWindows.push([performance.now() - 20, Infinity]), true)`
    )
    .catch(() => {});
}

async function closeMuteWindow(session: MotionCdpSession): Promise<void> {
  await session
    .evaluate(`(() => {
      const list = window.__toneMotionMuteWindows;
      if (Array.isArray(list) && list.length > 0) {
        const last = list[list.length - 1];
        if (last && last[1] === Infinity) last[1] = performance.now() + 120;
      }
      return true;
    })()`)
    .catch(() => {});
}

export class MotionRecorder {
  readonly session: MotionCdpSession;
  readonly animations: AnimationRecord[] = [];
  readonly errors: string[] = [];
  frames: RecordedFrame[] = [];
  private recording: RecordingLoop | null = null;
  private resolveQueue: Promise<void> = Promise.resolve();
  private unsubscribe: (() => void) | null = null;
  private preloadScriptIds: string[] = [];
  private detached = false;

  constructor(session: MotionCdpSession) {
    this.session = session;
  }

  async attach(options: { preloadScripts?: boolean; instantMode?: boolean } = {}): Promise<void> {
    this.detached = false;
    this.unsubscribe = this.session.on((msg) => {
      const p = msg.params ?? {};
      if (msg.method === "Runtime.exceptionThrown") {
        const details = p.exceptionDetails as
          | { text?: string; exception?: { description?: string } }
          | undefined;
        const text =
          details?.exception?.description?.split("\n")[0] || details?.text || "Unhandled exception";
        this.errors.push(`pageerror: ${text.slice(0, 240)}`);
      } else if (msg.method === "Runtime.consoleAPICalled" && p.type === "error") {
        const args = Array.isArray(p.args)
          ? (p.args as Array<{ value?: unknown; description?: string }>)
          : [];
        const text = args
          .map((a) => {
            if (a.value !== undefined) {
              return typeof a.value === "object" && a.value !== null
                ? JSON.stringify(a.value)
                : String(a.value as string | number | boolean | bigint | symbol);
            }
            return a.description ?? "";
          })
          .join(" ")
          .slice(0, 240);
        this.errors.push(`console.error: ${text}`);
      } else if (msg.method === "Page.javascriptDialogOpening") {
        const dialogType = typeof p.type === "string" ? p.type : "dialog";
        const dialogMsg = typeof p.message === "string" ? p.message.slice(0, 120) : "";
        this.errors.push(`native-dialog(${dialogType}): ${dialogMsg}`);
        void this.session.send("Page.handleJavaScriptDialog", { accept: false }).catch(() => {});
      } else if (msg.method === "Animation.animationStarted") {
        const anim = p.animation as
          | {
              id?: string;
              type?: string;
              name?: string;
              source?: {
                duration?: number;
                delay?: number;
                iterations?: number;
                easing?: string;
                backendNodeId?: number;
              };
            }
          | undefined;
        if (!anim?.id) return;
        const record: AnimationRecord = {
          at: Date.now(),
          type: anim.type ?? "unknown",
          name: anim.name ?? "",
          duration: anim.source?.duration ?? 0,
          delay: anim.source?.delay ?? 0,
          iterations: anim.source
            ? anim.source.iterations === undefined
              ? Infinity
              : anim.source.iterations
            : 1,
          easing: anim.source?.easing ?? "",
          backendNodeId: anim.source?.backendNodeId,
          target: null,
          props: [],
          minScale: null,
          hasOriginTranslate: false,
          nonUniform: null,
          flashReplay: false,
          inEscOverlay: false,
          area: 0,
          inIframe: false,
          fixedOrSticky: false,
          isCore: false,
        };
        this.animations.push(record);

        // Chrome clears previous remoteObjects in the "animation" objectGroup when
        // Animation.resolveAnimation runs; resolving strictly serially prevents invalidation.
        const animId = anim.id;
        this.resolveQueue = this.resolveQueue.then(async () => {
          if (this.detached) return;
          try {
            const resolved = await this.session.send<{ remoteObject?: { objectId?: string } }>(
              "Animation.resolveAnimation",
              { animationId: animId }
            );
            if (this.detached) return;
            const objectId = resolved.remoteObject?.objectId;
            if (!objectId) return;
            const described = await this.session.send<{
              result?: { value?: Partial<AnimationRecord> };
            }>("Runtime.callFunctionOn", {
              objectId,
              returnByValue: true,
              functionDeclaration: DESCRIBE_ANIMATION_SCRIPT,
            });
            if (described.result?.value) {
              Object.assign(record, described.result.value);
            }
          } catch {
            // Will be resolved lazily by resolvePending() via backendNodeId if still connected.
          }
        });
      }
    });

    for (const domain of ["Page.enable", "Runtime.enable", "Animation.enable", "DOM.enable"]) {
      await this.session.send(domain).catch(() => {});
    }

    if (options.preloadScripts !== false) {
      const registerPreload = async (source: string) => {
        const added = await this.session
          .send<{ identifier?: string }>("Page.addScriptToEvaluateOnNewDocument", { source })
          .catch(() => ({ identifier: undefined }));
        if (added.identifier) {
          this.preloadScriptIds.push(added.identifier);
        }
      };
      await registerPreload(LOAF_OBSERVER_SCRIPT);
      await registerPreload(RAF_CLOCK_SCRIPT);
      if (options.instantMode) {
        await registerPreload(`(() => {
          const apply = () => {
            if (document.documentElement) {
              document.documentElement.setAttribute("data-tone-motion", "instant");
              return true;
            }
            return false;
          };
          if (!apply() && typeof MutationObserver === "function") {
            const mo = new MutationObserver(() => {
              if (apply()) mo.disconnect();
            });
            mo.observe(document, { childList: true });
          }
          document.addEventListener("DOMContentLoaded", apply, { once: true });
        })()`);
      }
    }
  }

  async ensureRuntimePatches(): Promise<void> {
    await this.session.evaluate(LOAF_OBSERVER_SCRIPT).catch(() => {});
    await this.session.evaluate(RAF_CLOCK_SCRIPT).catch(() => {});
  }

  async detach(): Promise<void> {
    this.detached = true;
    await this.stopRecording().catch(() => {});
    this.unsubscribe?.();
    this.unsubscribe = null;
    const ids = this.preloadScriptIds.splice(0);
    for (const id of ids) {
      await this.session
        .send("Page.removeScriptToEvaluateOnNewDocument", { identifier: id })
        .catch(() => {});
    }
  }

  async resolvePending(): Promise<void> {
    await Promise.race([this.resolveQueue, sleep(2_000)]);
    await this.session.send("DOM.getDocument", { depth: 0 }).catch(() => {});
    for (const record of this.animations) {
      if (record.target || !record.backendNodeId || record.resolveTried) continue;
      record.resolveTried = true;
      try {
        const resolved = await this.session.send<{ object?: { objectId?: string } }>(
          "DOM.resolveNode",
          { backendNodeId: record.backendNodeId }
        );
        const objectId = resolved.object?.objectId;
        if (!objectId) continue;
        const described = await this.session.send<{
          result?: { value?: Partial<AnimationRecord> };
        }>("Runtime.callFunctionOn", {
          objectId,
          returnByValue: true,
          functionDeclaration: DESCRIBE_NODE_SCRIPT,
          arguments: [{ value: record.name }, { value: record.type }],
        });
        if (described.result?.value) {
          Object.assign(record, described.result.value);
        }
      } catch {
        // Node already detached after animation completed.
      }
    }
  }

  async settle(maxMs = 3_000, quietMs = 250): Promise<void> {
    const start = Date.now();
    let quietSince: number | null = null;
    while (Date.now() - start < maxMs) {
      const running = await this.session
        .evaluate<number>(
          `document.getAnimations ? document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations !== Infinity).length : 0`
        )
        .catch(() => 0);
      if (running === 0) {
        quietSince ??= Date.now();
        if (Date.now() - quietSince >= quietMs) return;
      } else {
        quietSince = null;
      }
      await sleep(50);
    }
  }

  async startRecording(
    clip: { x: number; y: number; width: number; height: number; scale: number } | null = null
  ): Promise<void> {
    this.frames = [];
    await openMuteWindow(this.session);
    const loop: RecordingLoop = {
      on: true,
      done: Promise.resolve(),
    };
    loop.done = (async () => {
      while (loop.on) {
        try {
          const shot = await Promise.race([
            this.session.send<{ data?: string }>("Page.captureScreenshot", {
              format: "jpeg",
              quality: 60,
              ...(clip ? { clip, captureBeyondViewport: false } : {}),
            }),
            sleep(2_000).then(() => ({ data: undefined })),
          ]);
          if (shot.data) {
            this.frames.push({ data: shot.data, t: Date.now() / 1000 });
          }
        } catch {
          await sleep(30);
        }
        if (this.frames.length >= 240) break;
      }
    })();
    this.recording = loop;
  }

  async stopRecording(): Promise<void> {
    if (!this.recording) return;
    this.recording.on = false;
    await Promise.race([this.recording.done, sleep(3_000)]);
    this.recording = null;
    await closeMuteWindow(this.session);
  }
}

export interface MotionRunnerContext {
  outDir: string;
  slow: number;
  writeSheets: boolean;
  sheetIndex: number;
  contactSheets: string[];
  renderHtmlToPng?: SheetHtmlToPngRenderer;
  scopeSelector?: string;
}

async function dispatchMouse(
  session: MotionCdpSession,
  type: "mouseMoved" | "mousePressed" | "mouseReleased",
  x: number,
  y: number
): Promise<void> {
  await session.send("Input.dispatchMouseEvent", {
    type,
    x,
    y,
    button: "left",
    clickCount: 1,
  });
}

async function dispatchKey(session: MotionCdpSession, rawKey: string): Promise<void> {
  const key = rawKey === "Space" ? " " : rawKey;
  const code =
    rawKey === "Space" || rawKey === " "
      ? "Space"
      : rawKey.length === 1 && /[a-zA-Z]/.test(rawKey)
        ? `Key${rawKey.toUpperCase()}`
        : rawKey;
  const vk =
    CDP_VIRTUAL_KEY_CODES[rawKey] ??
    CDP_VIRTUAL_KEY_CODES[key] ??
    (rawKey.length === 1 ? rawKey.toUpperCase().charCodeAt(0) : undefined);
  const extra = vk !== undefined ? { windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk } : {};
  await session.send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key,
    code,
    ...(key.length === 1 ? { text: key } : {}),
    ...extra,
  });
  await session.send("Input.dispatchKeyEvent", { type: "keyUp", key, code, ...extra });
}

async function elementCenter(
  session: MotionCdpSession,
  selector: string
): Promise<{ x: number; y: number }> {
  const box = await session.evaluate<{ x: number; y: number } | null>(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  })()`);
  if (!box) {
    throw new Error(`Element not found or invisible: ${selector}`);
  }
  return box;
}

export async function runStyleScan(session: MotionCdpSession): Promise<StyleAuditSummary> {
  return await session.evaluate<StyleAuditSummary>(AUDIT_STYLES_SCRIPT);
}

export async function runMotionAction(
  rec: MotionRecorder,
  action: ParsedMotionAction,
  ctx: MotionRunnerContext
): Promise<ActionAuditResult> {
  const before = rec.animations.length;

  if (action.type === "wait") {
    await sleep(Number(action.arg) || 500);
    return {
      action: action.raw,
      animations: [],
      iframeAnimations: [],
      nonUniform: [],
      layout: [],
      pressFeedback: null,
      sheet: null,
    };
  }

  if (action.type === "scroll") {
    const y = Number(action.arg) || 0;
    await rec.session.evaluate(
      `(window.scrollTo({ top: ${y}, left: 0, behavior: "instant" }), true)`
    );
    await rec.settle();
    await rec.resolvePending();
    const slice = rec.animations.slice(before);
    const host = slice.filter((a) => !a.inIframe);
    return {
      action: action.raw,
      animations: host,
      iframeAnimations: slice.filter((a) => a.inIframe),
      nonUniform: nonUniformTargetsOf(host),
      layout: layoutTargetsOf(host),
      pressFeedback: null,
      sheet: null,
    };
  }

  if (action.type === "spam") {
    const pt = await elementCenter(rec.session, action.arg);
    for (let i = 0; i < 5; i++) {
      await dispatchMouse(rec.session, "mousePressed", pt.x, pt.y);
      await dispatchMouse(rec.session, "mouseReleased", pt.x, pt.y);
      await sleep(40);
    }
    await rec.settle();
    await rec.resolvePending();
    const slice = rec.animations.slice(before);
    const host = slice.filter((a) => !a.inIframe);
    const restarts = new Map<string, number>();
    for (const a of host) {
      if (a.type === "CSSAnimation" && a.target) {
        restarts.set(a.target, (restarts.get(a.target) ?? 0) + 1);
      }
    }
    const restarted = [...restarts.entries()].filter(([, n]) => n >= 3).map(([t]) => t);
    return {
      action: action.raw,
      animations: host,
      iframeAnimations: slice.filter((a) => a.inIframe),
      nonUniform: nonUniformTargetsOf(host),
      layout: layoutTargetsOf(host),
      pressFeedback: null,
      restarted,
      sheet: null,
    };
  }

  // Isolate underlying hover animations when pressing Escape to dismiss an overlay
  let escTargetCount = 0;
  if (action.type === "key" && action.arg === "Escape") {
    await dispatchMouse(rec.session, "mouseMoved", 1, 1);
    escTargetCount = await rec.session.evaluate<number>(`(() => {
      document.querySelectorAll("[data-tone-mc-esc-target]").forEach((el) => delete el.dataset.toneMcEscTarget);
      const ovSel = "dialog[open], [role=dialog], [role=alertdialog], [aria-modal=true], [role=menu], [role=listbox], [popover]:popover-open, [data-slot=dialog-content], [data-slot=sheet-content], [data-slot=drawer-content], [data-slot=popover-content], [class*=modal], [class*=drawer], [class*=sheet], [class*=popover], [class*=dropdown], [class*=dialog], [data-tone-mc-overlay]";
      const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0.02 && r.width > 8 && r.height > 8; };
      let count = 0;
      for (const el of document.querySelectorAll(ovSel)) {
        if (!vis(el)) continue;
        el.dataset.toneMcEscTarget = "1";
        count++;
      }
      for (const el of document.body.querySelectorAll("*")) {
        if (el.dataset.toneMcEscTarget) continue;
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        if (s.position === "fixed" && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9 && vis(el)) {
          el.dataset.toneMcEscTarget = "1";
          count++;
        }
      }
      return count;
    })()`);
  }

  let pressFeedback: boolean | null = null;
  const slow = Math.max(1, ctx.slow);
  await rec.session.send("Animation.setPlaybackRate", { playbackRate: 1 / slow });
  if (ctx.writeSheets) await rec.startRecording();
  await sleep(ctx.writeSheets ? 100 : 20);
  const t0 = Date.now() / 1000;

  try {
    if (action.type === "hover" || action.type === "click") {
      const pt = await elementCenter(rec.session, action.arg);
      await dispatchMouse(rec.session, "mouseMoved", pt.x, pt.y);
      if (action.type === "click") {
        const baseline = await rec.session.evaluate<string>(
          `(${SNAPSHOT_STYLE_SCRIPT})(${JSON.stringify(action.arg)})`
        );
        const startCount = rec.animations.length;
        await dispatchMouse(rec.session, "mousePressed", pt.x, pt.y);
        await sleep(Math.min(180, 15 * slow));
        const pressed = await rec.session.evaluate<string>(
          `(${SNAPSHOT_STYLE_SCRIPT})(${JSON.stringify(action.arg)})`
        );
        pressFeedback = pressed !== baseline || rec.animations.length > startCount;
        await sleep(Math.min(350, 45 * slow));
        await dispatchMouse(rec.session, "mouseReleased", pt.x, pt.y);
      }
    } else if (action.type === "unhover") {
      await dispatchMouse(rec.session, "mouseMoved", 1, 1);
    } else if (action.type === "key") {
      await dispatchKey(rec.session, action.arg);
    }

    await sleep(120);
    await rec.settle(1_200 * slow, 250);
    if (ctx.writeSheets) await sleep(120);
  } finally {
    if (ctx.writeSheets) await rec.stopRecording();
    await rec.session.send("Animation.setPlaybackRate", { playbackRate: 1 }).catch(() => {});
  }

  await rec.resolvePending();
  if (escTargetCount > 0) {
    await rec.session
      .evaluate(
        `(document.querySelectorAll("[data-tone-mc-esc-target]").forEach((el) => delete el.dataset.toneMcEscTarget), true)`
      )
      .catch(() => {});
  }

  const slice = rec.animations.slice(before);
  const hostAll = slice.filter((a) => !a.inIframe);
  const animations = escTargetCount > 0 ? hostAll.filter((a) => a.inEscOverlay) : hostAll;
  let sheet: string | null = null;
  if (ctx.writeSheets && rec.frames.length > 0) {
    sheet = await writeContactSheet({
      outDir: ctx.outDir,
      index: ++ctx.sheetIndex,
      label: action.raw,
      frames: rec.frames,
      t0,
      slow,
      renderHtmlToPng: ctx.renderHtmlToPng,
    });
    if (sheet) ctx.contactSheets.push(sheet);
  }

  return {
    action: action.raw,
    animations,
    iframeAnimations: slice.filter((a) => a.inIframe),
    nonUniform: nonUniformTargetsOf(animations),
    layout: layoutTargetsOf(animations),
    pressFeedback,
    sheet,
  };
}

async function auditSingleOverlay(
  rec: MotionRecorder,
  comp: DiscoveredComponent,
  ctx: MotionRunnerContext
): Promise<OverlayAuditItem> {
  const result: OverlayAuditItem = { kind: "overlay", ...comp, found: false };

  await rec.session.evaluate(`(() => {
    window.__toneMcOverlay = ${OVERLAY_API_SCRIPT};
    document.querySelectorAll("[data-tone-mc-overlay],[data-tone-mc-seen]").forEach((el) => {
      delete el.dataset.toneMcOverlay;
      delete el.dataset.toneMcSeen;
    });
    window.__toneMcOverlay.mark();
    return true;
  })()`);

  let point: { x: number; y: number };
  try {
    point = await elementCenter(rec.session, comp.selector);
  } catch {
    return { ...result, error: "Trigger element not found or invisible" };
  }

  const slow = Math.max(1, ctx.slow);
  await sleep(Math.min(240, 24 * slow));
  await rec.session.evaluate(`(() => {
    window.__toneMcOverlay.noise();
    window.__toneMcOverlay.mark();
    window.__toneMcOverlay.watch(() => window.__toneMcOverlay.find());
    return true;
  })()`);

  await rec.session.send("Animation.setPlaybackRate", { playbackRate: 1 / slow });
  let attempt: {
    close: OverlayPhaseSnapshot | null;
    after: OverlayPhaseSnapshot | null;
    timerDesync: boolean;
  };
  let t1 = Date.now() / 1000;
  try {
    const t0 = Date.now() / 1000;
    if (ctx.writeSheets) await rec.startRecording();

    await dispatchMouse(rec.session, "mouseMoved", point.x, point.y);
    await dispatchMouse(rec.session, "mousePressed", point.x, point.y);
    await dispatchMouse(rec.session, "mouseReleased", point.x, point.y);
    await sleep(Math.min(350, 30 * slow));

    const open = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
      `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "open")`
    );
    await rec.settle(1_200 * slow, 250);
    if (ctx.writeSheets) await rec.stopRecording();

    if (!open) {
      return result;
    }

    result.found = true;
    result.open = open;
    if (ctx.writeSheets && rec.frames.length > 0) {
      result.sheetOpen = await writeContactSheet({
        outDir: ctx.outDir,
        index: ++ctx.sheetIndex,
        label: `open-${comp.label || comp.selector}`,
        frames: rec.frames,
        t0,
        slow,
        renderHtmlToPng: ctx.renderHtmlToPng,
      });
      if (result.sheetOpen) ctx.contactSheets.push(result.sheetOpen);
    }

    const settled = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
      `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "settled")`
    );
    if (settled?.js && (!open.js || settled.js.changes > open.js.changes)) {
      open.js = settled.js;
    }
    result.locked = settled?.locked ?? null;
    result.focusInside = settled?.focusInside ?? null;

    // Close probe: 30ms early snapshot + 30*slow late snapshot + settle duration comparison
    // distinguishes real missing exit (overlay-no-exit) from premature setTimeout cutoff (overlay-timer-desync).
    const probeClose = async (triggerFn: () => Promise<void>) => {
      await rec.session.evaluate(
        `(window.__toneMcOverlay.watch(() => [document.querySelector("[data-tone-mc-overlay]")]), true)`
      );
      const startAt = Date.now();
      await triggerFn();
      await sleep(30);
      const early = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
        `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "close")`
      );
      const rest = Math.max(0, 30 * slow - 30);
      if (rest > 0) await sleep(rest);
      const late = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
        `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "close")`
      );
      await rec.settle(1_200 * slow, 250);
      const settleEndAt = Date.now();
      const after = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
        `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "after")`
      );

      const picked =
        late && late.animations > 0
          ? late
          : early && early.animations > 0
            ? early
            : (late ?? early);
      const expectedSlowMs = (picked?.maxMs ?? 0) * slow;
      const actualRunMs = Math.max(0, settleEndAt - startAt - 250);
      const cutBeforeLate =
        slow > 1 &&
        Boolean(
          early &&
          early.animations > 0 &&
          early.maxMs >= 80 &&
          (!late || !late.visible || late.animations === 0) &&
          30 * slow < early.maxMs * slow * 0.8
        );
      const cutDuringSettle =
        slow > 1 &&
        Boolean(
          picked &&
          picked.animations > 0 &&
          picked.maxMs >= 80 &&
          (!after || !after.visible) &&
          actualRunMs < expectedSlowMs * 0.65
        );

      return { close: picked, after, timerDesync: cutBeforeLate || cutDuringSettle };
    };

    t1 = Date.now() / 1000;
    if (ctx.writeSheets) await rec.startRecording();
    await dispatchMouse(rec.session, "mouseMoved", 1, 1);

    attempt = await probeClose(async () => {
      await dispatchKey(rec.session, "Escape");
    });
    result.escCloses = !attempt.after || !attempt.after.visible;

    if (!result.escCloses) {
      attempt = await probeClose(async () => {
        await dispatchMouse(rec.session, "mousePressed", 6, 6);
        await dispatchMouse(rec.session, "mouseReleased", 6, 6);
      });
    }
  } finally {
    if (ctx.writeSheets) await rec.stopRecording().catch(() => {});
    await rec.session.send("Animation.setPlaybackRate", { playbackRate: 1 }).catch(() => {});
  }

  result.closed = !attempt.after || !attempt.after.visible;
  result.close = attempt.close;
  result.timerDesync = result.closed && attempt.timerDesync;

  const closeJs = await rec.session.evaluate<{ changes: number; ms: number } | null>(
    `window.__toneMcOverlay ? window.__toneMcOverlay.motionOf(null) : null`
  );
  if (result.close && closeJs) result.close.js = closeJs;
  else if (closeJs) result.closeJs = closeJs;

  result.focusReturned =
    attempt.after?.focusOnTrigger ??
    (await rec.session.evaluate<boolean>(
      `document.activeElement === document.querySelector(${JSON.stringify(comp.selector)})`
    ));

  if (ctx.writeSheets && rec.frames.length > 0) {
    result.sheetClose = await writeContactSheet({
      outDir: ctx.outDir,
      index: ++ctx.sheetIndex,
      label: `close-${comp.label || comp.selector}`,
      frames: rec.frames,
      t0: t1,
      slow,
      renderHtmlToPng: ctx.renderHtmlToPng,
    });
    if (result.sheetClose) ctx.contactSheets.push(result.sheetClose);
  }

  // Rapid 60ms open/close interruption test (must never stay stuck open)
  if (result.closed) {
    await dispatchMouse(rec.session, "mousePressed", point.x, point.y);
    await dispatchMouse(rec.session, "mouseReleased", point.x, point.y);
    await sleep(60);
    await dispatchKey(rec.session, "Escape");
    if (!result.escCloses) {
      await dispatchMouse(rec.session, "mousePressed", 6, 6);
      await dispatchMouse(rec.session, "mouseReleased", 6, 6);
    }
    await rec.settle(2_000, 220);
    const finalSnap = await rec.session.evaluate<OverlayPhaseSnapshot | null>(
      `(${OVERLAY_INFO_SCRIPT})(${JSON.stringify(comp.selector)}, "after")`
    );
    result.rapidStuck = Boolean(finalSnap && finalSnap.visible);
    if (result.rapidStuck) {
      await dispatchKey(rec.session, "Escape");
      await sleep(450);
    }
  }

  return result;
}

async function auditToggle(
  rec: MotionRecorder,
  comp: DiscoveredComponent,
  kind: "tabs" | "accordion",
  ctx: MotionRunnerContext
): Promise<ToggleAuditItem> {
  const before = rec.animations.length;
  // Measure document-relative trigger top before clicking so P1-09 vertical-centering jumps (> 1px)
  // are caught reliably (skip accordion items that have an expanded sibling above them in the same accordion).
  const beforeMeasure = await rec.session
    .evaluate<{ top: number; eligible: boolean } | null>(`(() => {
      const el = document.querySelector(${JSON.stringify(comp.selector)});
      if (!el) return null;
      let eligible = ${kind === "tabs"};
      if (!eligible) {
        let acc = el.closest('[data-slot="accordion"], .tone-accordion');
        if (!acc) {
          let cur = el.parentElement;
          while (cur && cur.tagName !== "MAIN" && cur !== document.body) {
            if (
              cur.getAttribute("data-orientation") === "vertical" &&
              cur.querySelectorAll("button[aria-expanded]").length >= 2
            ) {
              acc = cur;
              break;
            }
            cur = cur.parentElement;
          }
        }
        if (!acc) {
          eligible = true;
        } else {
          const triggers = [...acc.querySelectorAll('button[aria-expanded], [data-slot="accordion-trigger"]')];
          const idx = triggers.indexOf(el);
          eligible = idx <= 0 || !triggers.slice(0, idx).some((t) => t.getAttribute("aria-expanded") === "true");
        }
      }
      const r = el.getBoundingClientRect();
      return { top: r.top + window.scrollY, eligible };
    })()`)
    .catch(() => null);

  const res = await runMotionAction(rec, parseMotionAction(`click:${comp.selector}`), ctx);

  let triggerTopShiftPx: number | null = null;
  if (beforeMeasure?.eligible) {
    const afterTop = await rec.session
      .evaluate<number | null>(`(() => {
        const el = document.querySelector(${JSON.stringify(comp.selector)});
        if (!el) return null;
        return el.getBoundingClientRect().top + window.scrollY;
      })()`)
      .catch(() => null);
    if (typeof afterTop === "number" && Number.isFinite(afterTop)) {
      triggerTopShiftPx = Math.round(Math.abs(afterTop - beforeMeasure.top) * 10) / 10;
    }
  }

  return {
    kind,
    ...comp,
    animations: res.animations.length,
    endMs: finiteEndMs(res.animations),
    pressFeedback: res.pressFeedback,
    layout: layoutTargetsOf(rec.animations.slice(before)),
    triggerTopShiftPx,
    sheet: res.sheet,
  };
}

async function auditButtonPress(
  rec: MotionRecorder,
  comp: DiscoveredComponent
): Promise<PressAuditItem> {
  const pt = await elementCenter(rec.session, comp.selector);
  const baseline = await rec.session.evaluate<string>(
    `(${SNAPSHOT_STYLE_SCRIPT})(${JSON.stringify(comp.selector)})`
  );
  await dispatchMouse(rec.session, "mouseMoved", pt.x, pt.y);
  await dispatchMouse(rec.session, "mousePressed", pt.x, pt.y);
  await sleep(110);
  const pressed = await rec.session.evaluate<string>(
    `(${SNAPSHOT_STYLE_SCRIPT})(${JSON.stringify(comp.selector)})`
  );
  await dispatchMouse(rec.session, "mouseReleased", 2, 2);
  await sleep(140);
  return { kind: "button", ...comp, pressFeedback: pressed !== baseline };
}

export async function runAutoComponentAudit(
  rec: MotionRecorder,
  ctx: MotionRunnerContext
): Promise<ComponentAuditSummary> {
  const discovered = await rec.session.evaluate<{
    overlays: DiscoveredComponent[];
    tabs: DiscoveredComponent[];
    accordions: DiscoveredComponent[];
    buttons: DiscoveredComponent[];
  }>(`(${DISCOVER_COMPONENTS_SCRIPT})(${JSON.stringify(ctx.scopeSelector ?? null)})`);

  const items: ComponentAuditItem[] = [];
  const skipped: SkippedAuditItem[] = [];

  for (const comp of discovered.overlays) {
    try {
      const res = await auditSingleOverlay(rec, comp, ctx);
      if (res.error) skipped.push({ ...comp, reason: res.error });
      else if (res.found) items.push(res);
    } catch (err) {
      skipped.push({
        ...comp,
        reason: String(err instanceof Error ? err.message : err).slice(0, 120),
      });
    }
  }

  for (const comp of discovered.tabs) {
    try {
      items.push(await auditToggle(rec, comp, "tabs", ctx));
    } catch (err) {
      skipped.push({
        ...comp,
        reason: String(err instanceof Error ? err.message : err).slice(0, 120),
      });
    }
  }

  for (const comp of discovered.accordions) {
    try {
      items.push(await auditToggle(rec, comp, "accordion", ctx));
    } catch (err) {
      skipped.push({
        ...comp,
        reason: String(err instanceof Error ? err.message : err).slice(0, 120),
      });
    }
  }

  for (const comp of discovered.buttons) {
    try {
      items.push(await auditButtonPress(rec, comp));
    } catch {
      // Ignore non-interactive buttons shifted away by earlier checks
    }
  }

  return {
    discovered: {
      overlays: discovered.overlays.length,
      tabs: discovered.tabs.length,
      accordions: discovered.accordions.length,
      buttons: discovered.buttons.length,
    },
    items,
    skipped,
  };
}

export async function runScrollCheck(rec: MotionRecorder): Promise<{
  revealed: string[];
  steps: number;
  flashReplays: string[];
  total: number;
}> {
  const dims = await rec.session.evaluate<{ height: number; view: number }>(
    `({ height: document.documentElement.scrollHeight, view: innerHeight })`
  );
  await rec.session.evaluate(MARK_SCROLL_VISIBLE_SCRIPT);

  const before = rec.animations.length;
  const triggered = new Map<string, number>();
  const flashReplays = new Set<string>();

  for (let y = dims.view * 0.5, i = 0; y < dims.height && i < 32; y += dims.view * 0.5, i++) {
    const mark = rec.animations.length;
    await rec.session.evaluate(
      `(window.scrollTo({ top: ${Math.round(y)}, left: 0, behavior: "instant" }), true)`
    );
    await sleep(240);
    await rec.resolvePending();
    for (const a of rec.animations.slice(mark)) {
      if (a.inIframe || a.fixedOrSticky) continue;
      if (a.flashReplay && a.iterations !== Infinity && a.target) {
        flashReplays.add(a.target);
      }
      const reveal =
        a.props.some((p) => p === "opacity") &&
        a.props.some((p) => /transform|translate|scale|filter|clip/i.test(p));
      const revealTrans = a.type === "CSSTransition" && /opacity|transform|translate/i.test(a.name);
      if ((reveal || revealTrans) && a.target) {
        triggered.set(a.target, i);
      }
    }
  }

  await rec.session.evaluate(
    `(delete window.__toneMotionWasVisible, window.scrollTo({ top: 0, left: 0, behavior: "instant" }), true)`
  );
  await sleep(180);

  return {
    revealed: [...triggered.keys()],
    steps: new Set(triggered.values()).size,
    flashReplays: [...flashReplays],
    total: rec.animations.slice(before).filter((a) => !a.inIframe && !a.fixedOrSticky).length,
  };
}

function distinctFrameCount(frames: readonly RecordedFrame[]): number {
  return new Set(frames.map((f) => f.data)).size;
}

export async function runTimelineFilm(
  rec: MotionRecorder,
  spec: TimelineSpec,
  ctx: MotionRunnerContext
): Promise<FilmAuditResult> {
  let clip: { x: number; y: number; width: number; height: number; scale: number } | null = null;
  if (spec.focus) {
    const box = await rec.session.evaluate<{
      x: number;
      y: number;
      width: number;
      height: number;
    } | null>(`(() => {
      const el = document.querySelector(${JSON.stringify(spec.focus)});
      if (!el) return null;
      el.scrollIntoView({ block: "center", behavior: "instant" });
      const b = el.getBoundingClientRect();
      return {
        x: Math.max(0, b.left) + scrollX,
        y: Math.max(0, b.top) + scrollY,
        width: Math.max(1, Math.min(innerWidth, b.right) - Math.max(0, b.left)),
        height: Math.max(1, Math.min(innerHeight, b.bottom) - Math.max(0, b.top)),
      };
    })()`);
    if (!box) throw new Error(`--motion-timeline element not found: ${spec.focus}`);
    await sleep(220);
    clip = { ...box, scale: 1 };
  }

  const before = rec.animations.length;
  const t0 = Date.now() / 1000;
  await rec.startRecording(clip);
  await sleep(spec.ms);
  await rec.stopRecording();
  await rec.resolvePending();

  const frames = rec.frames;
  const sheet = ctx.writeSheets
    ? await writeContactSheet({
        outDir: ctx.outDir,
        index: ++ctx.sheetIndex,
        label: `timeline-${spec.focus || "viewport"}`,
        frames,
        t0,
        slow: 1,
        maxFrames: 16,
        renderHtmlToPng: ctx.renderHtmlToPng,
      })
    : null;
  if (sheet) ctx.contactSheets.push(sheet);

  return {
    type: "timeline",
    target: spec.focus || null,
    ms: spec.ms,
    frames: frames.length,
    distinct: distinctFrameCount(frames),
    animations: rec.animations.slice(before).filter((a) => !a.inIframe).length,
    sheet,
  };
}

/**
 * Scroll-film capture: 0% -> 100% (12 frames) + rewind to 50% (frame 13)
 * verifying reversible scroll-driven choreography.
 */
export async function runScrollFilm(
  rec: MotionRecorder,
  selector: string,
  ctx: MotionRunnerContext
): Promise<FilmAuditResult> {
  const span = await rec.session.evaluate<{ from: number; to: number } | null>(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    const top = el.getBoundingClientRect().top + scrollY;
    const range = el.offsetHeight - innerHeight;
    return range > 40
      ? { from: top, to: top + range }
      : { from: Math.max(0, top - innerHeight * 0.8), to: top + el.offsetHeight - innerHeight * 0.2 };
  })()`);
  if (!span) throw new Error(`--motion-scroll-film element not found: ${selector}`);

  const frames: RecordedFrame[] = [];
  const shoot = async (progress: number, label: string) => {
    const y = Math.max(0, Math.round(span.from + (span.to - span.from) * progress));
    await rec.session.evaluate(
      `(window.scrollTo({ top: ${y}, left: 0, behavior: "instant" }), true)`
    );
    await sleep(320);
    await openMuteWindow(rec.session);
    try {
      const { data } = await rec.session.send<{ data: string }>("Page.captureScreenshot", {
        format: "jpeg",
        quality: 60,
      });
      frames.push({ data, t: Date.now() / 1000, label });
    } finally {
      await closeMuteWindow(rec.session);
    }
  };

  for (let i = 0; i <= 11; i++) {
    await shoot(i / 11, `${Math.round((i / 11) * 100)}%`);
  }
  await shoot(0.5, "Return 50%");

  const sheet = ctx.writeSheets
    ? await writeContactSheet({
        outDir: ctx.outDir,
        index: ++ctx.sheetIndex,
        label: `scroll-${selector}`,
        frames,
        t0: 0,
        slow: 1,
        maxFrames: 13,
        keepAll: true,
        caption: (f) => f.label ?? "",
        renderHtmlToPng: ctx.renderHtmlToPng,
      })
    : null;
  if (sheet) ctx.contactSheets.push(sheet);

  return {
    type: "scroll",
    target: selector,
    frames: frames.length,
    distinct: distinctFrameCount(frames.slice(0, 12)),
    sheet,
  };
}

export async function runReducedOrInstantPass(options: {
  mode: "reduced" | "instant";
  session: MotionCdpSession;
  url: string;
  viewport: { width: number; height: number };
  colorMode?: "light" | "dark";
  overlayItems: readonly OverlayAuditItem[];
  actions: readonly ParsedMotionAction[];
}): Promise<{
  loadHits: string[];
  overlayHits: string[];
  actionHits: string[];
  iframeNotes: string[];
}> {
  const { mode, session, url, viewport, colorMode, overlayItems, actions } = options;
  // Reset reused sessions (e.g. Playwright Page) to about:blank BEFORE attaching
  // Animation listeners and instant-mode preload scripts so prior-document animations never bleed in.
  await session.open("about:blank", { waitMs: 0, fontWaitMs: 0 }).catch(() => {});

  const rec = new MotionRecorder(session);

  try {
    await rec.attach({ preloadScripts: true, instantMode: mode === "instant" });
    await session.setViewport(viewport.width, viewport.height);
    if (colorMode && session.setColorScheme) {
      await session.setColorScheme(colorMode);
    }
    await session.setReducedMotion(mode === "reduced");
    rec.animations.length = 0;
    await session.open(url, { waitMs: 60, fontWaitMs: 1_000 });
    await rec.ensureRuntimePatches();
    if (colorMode) {
      await applyDocumentColorMode(session, colorMode);
    }
    if (mode === "instant") {
      await session.evaluate(
        `(document.documentElement.setAttribute("data-tone-motion", "instant"), void document.documentElement.offsetHeight, true)`
      );
    }
    await rec.settle(2_000, 200);
    await rec.resolvePending();

    const predicate = mode === "reduced" ? isMovingAnimation : isAnyTimedAnimation;
    const loadHits = [
      ...new Set(rec.animations.filter((a) => predicate(a)).map((a) => a.target || a.name)),
    ];
    const iframeNotes: string[] = [];
    const iframeMoving = rec.animations.filter(
      (a) => a.inIframe && predicate(a, { includeIframe: true })
    );
    if (iframeMoving.length > 0) {
      iframeNotes.push(
        `${mode} mode: ignored ${iframeMoving.length} animation(s) inside same-origin iframe(s)`
      );
    }

    const overlayHits: string[] = [];
    for (const ov of overlayItems) {
      await session
        .evaluate(`(() => {
          window.__toneMcOverlay = ${OVERLAY_API_SCRIPT};
          document.querySelectorAll("[data-tone-mc-overlay],[data-tone-mc-seen]").forEach((el) => {
            delete el.dataset.toneMcOverlay;
            delete el.dataset.toneMcSeen;
          });
          window.__toneMcOverlay.mark();
          return true;
        })()`)
        .catch(() => {});
      let pt: { x: number; y: number };
      try {
        pt = await elementCenter(session, ov.selector);
      } catch {
        continue;
      }
      const beforeOv = rec.animations.length;
      await dispatchMouse(session, "mousePressed", pt.x, pt.y);
      await dispatchMouse(session, "mouseReleased", pt.x, pt.y);
      await sleep(50);

      const activeHit = await session
        .evaluate<boolean>(
          mode === "reduced"
            ? `(() => {
                const ov = window.__toneMcOverlay?.find()[0];
                if (!ov) return false;
                return document.getAnimations()
                  .filter((a) => a.effect?.target && (a.effect.target === ov || ov.contains(a.effect.target)))
                  .some((a) => {
                    const dur = Number(a.effect.getTiming().duration) || 0;
                    if (dur <= 0) return false;
                    return a.effect.getKeyframes().some((f) =>
                      (f.transform && f.transform !== "none") ||
                      (f.translate && f.translate !== "none") ||
                      (f.scale && f.scale !== "none" && f.scale !== "1") ||
                      (f.rotate && f.rotate !== "none" && f.rotate !== "0deg")
                    );
                  });
              })()`
            : `(() => {
                const ov = window.__toneMcOverlay?.find()[0];
                if (!ov) return false;
                return document.getAnimations()
                  .filter((a) => a.effect?.target && (a.effect.target === ov || ov.contains(a.effect.target)))
                  .some((a) => (Number(a.effect.getTiming().duration) || 0) > 0);
              })()`
        )
        .catch(() => false);

      await rec.resolvePending();
      const recordedHit = rec.animations.slice(beforeOv).some((a) => predicate(a));
      if (activeHit || recordedHit) {
        overlayHits.push(ov.label || ov.selector);
      }

      await dispatchKey(session, "Escape");
      await dispatchMouse(session, "mousePressed", 6, 6);
      await dispatchMouse(session, "mouseReleased", 6, 6);
      await sleep(220);
    }

    const actionHits: string[] = [];
    const quietCtx: MotionRunnerContext = {
      outDir: "",
      slow: 1,
      writeSheets: false,
      sheetIndex: 0,
      contactSheets: [],
    };
    for (const act of actions) {
      if (act.type === "wait") continue;
      const beforeAct = rec.animations.length;
      try {
        await runMotionAction(rec, act, quietCtx);
      } catch {
        continue;
      }
      await rec.resolvePending();
      const hits = rec.animations.slice(beforeAct).filter((a) => predicate(a));
      if (hits.length > 0) {
        actionHits.push(
          `${act.raw} -> ${[...new Set(hits.map((a) => a.target || a.name))].slice(0, 2).join(", ")}`
        );
      }
    }

    return { loadHits, overlayHits, actionHits, iframeNotes };
  } finally {
    if (mode === "reduced") {
      await session.setReducedMotion(false).catch(() => {});
    } else {
      await session
        .evaluate(`(document.documentElement.removeAttribute("data-tone-motion"), true)`)
        .catch(() => {});
    }
    await rec.detach();
  }
}
