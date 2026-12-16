/* ==========================================================================
 * Tone UI Skill CLI — Native Node 22+ CDP Client & Isolated Session Pool
 *
 * Shared transport layer designed for both `tone.mjs verify` and Wave 2's
 * `motion-audit-core` (supports Animation/Page/Runtime/Log/Input/Emulation):
 *   - Single WebSocket multiplexed across flattened Target sessions
 *   - Isolated BrowserContext per concurrent worker (zero localStorage bleed)
 *   - Graded timeouts (90s screenshot, 30s default) + navigate retry
 *   - Smart font-wait guard + 5-pass finite-animation fast settle
 *   - Built-in WebGL context failure/loss hook + console/pageerror/HTTP>=400 collector
 * ========================================================================== */

import { AsyncLocalStorage } from "node:async_hooks";

export type CdpErrorCode =
  | "LAUNCH_TIMEOUT"
  | "CONNECT_TIMEOUT"
  | "CDP_TIMEOUT"
  | "NAVIGATION_TIMEOUT"
  | "SCREENSHOT_TIMEOUT"
  | "TRANSPORT_CLOSED";

export class CdpTransportError extends Error {
  readonly code: CdpErrorCode;

  constructor(code: CdpErrorCode, message: string) {
    super(message);
    this.name = "CdpTransportError";
    this.code = code;
  }
}

export interface CdpMessage {
  id?: number;
  method?: string;
  params?: Record<string, unknown>;
  result?: Record<string, unknown>;
  error?: { code?: number; message: string };
  sessionId?: string;
}

/**
 * Merges a CSS media feature override into a per-session feature map and returns
 * the full deterministic `Emulation.setEmulatedMedia` feature array so setting
 * `prefers-reduced-motion` never wipes out `prefers-color-scheme: dark` (and vice versa).
 */
export function mergeEmulatedMediaFeature(
  features: Map<string, string>,
  name: string,
  value: string
): Array<{ name: string; value: string }> {
  features.set(name, value);
  return [...features.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => ({ name: k, value: v }));
}

export type CdpEventListener = (msg: CdpMessage) => void;

export interface CdpClientOptions {
  timeoutScale?: number;
  connectTimeoutMs?: number;
  onTransportError?: (error: CdpTransportError) => void;
}

export interface CreatePageSessionOptions {
  newWindow?: boolean;
  isolateContext?: boolean;
  injectWebglHook?: boolean;
}

export interface OpenPageOptions {
  waitMs?: number;
  fontWaitMs?: number;
  smartWait?: boolean;
  loadTimeoutMs?: number;
}

export interface SettleAnimationsOptions {
  fastFinish?: boolean;
}

export interface CdpPageSession {
  readonly targetId: string;
  readonly browserContextId: string | null;
  readonly sessionId: string;
  readonly problems: string[];
  context: string;
  send<T = Record<string, unknown>>(method: string, params?: Record<string, unknown>): Promise<T>;
  evaluate<T = unknown>(expression: string): Promise<T>;
  on(listener: CdpEventListener): () => void;
  setViewport(width: number, height: number, deviceScaleFactor?: number): Promise<void>;
  setColorScheme(mode: "light" | "dark"): Promise<void>;
  setReducedMotion(reduced: boolean): Promise<void>;
  open(url: string, options?: OpenPageOptions): Promise<void>;
  settleAnimations(limitMs?: number, options?: SettleAnimationsOptions): Promise<number>;
  clearProblems(): void;
  close(): Promise<void>;
}

export const WEBGL_HOOK_SOURCE = `(() => {
  const gl = window.__toneWebgl = { failed: [], ok: [], lost: 0 };
  const origGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = origGetContext.call(this, type, ...rest);
    if (/^(webgl2?|experimental-webgl)$/.test(type)) {
      if (!ctx) gl.failed.push(this);
      else if (!gl.ok.includes(this)) {
        gl.ok.push(this);
        this.addEventListener("webglcontextlost", () => { gl.lost += 1; });
      }
    }
    return ctx;
  };
})()`;

export function hasNativeWebSocket(): boolean {
  return typeof globalThis.WebSocket === "function";
}

export function isAutoFaviconUrl(url: string | undefined): boolean {
  if (!url) return false;
  try {
    return new URL(url).pathname === "/favicon.ico";
  } catch {
    return false;
  }
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface PendingRequest {
  ok: (result: Record<string, unknown>) => void;
  no: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
  context: string;
  method: string;
}

export const cdpSessionStore = new AsyncLocalStorage<CdpPageSession>();

export class CdpClient {
  private readonly ws: WebSocket;
  private readonly timeoutScale: number;
  private readonly pending = new Map<number, PendingRequest>();
  private readonly listeners = new Set<CdpEventListener>();
  private readonly onTransportError?: (error: CdpTransportError) => void;
  private seq = 0;
  private closed = false;
  private transportFailure: CdpTransportError | null = null;
  private globalContext = "CDP";

  private readonly handleMessage: (event: MessageEvent) => void;
  private readonly handleClose: () => void;
  private readonly handleError: () => void;

  private constructor(ws: WebSocket, options: CdpClientOptions) {
    this.ws = ws;
    this.timeoutScale = Math.max(1, options.timeoutScale ?? 1);
    this.onTransportError = options.onTransportError;

    this.handleMessage = (event: MessageEvent) => {
      let msg: CdpMessage;
      try {
        msg = JSON.parse(String(event.data)) as CdpMessage;
      } catch {
        return;
      }
      if (typeof msg.id === "number" && this.pending.has(msg.id)) {
        const req = this.pending.get(msg.id)!;
        this.pending.delete(msg.id);
        clearTimeout(req.timer);
        if (msg.error) {
          req.no(new Error(`${req.context} (${req.method}): ${msg.error.message}`));
        } else {
          req.ok(msg.result ?? {});
        }
      } else if (msg.method) {
        for (const fn of Array.from(this.listeners)) {
          fn(msg);
        }
      }
    };

    const onDisconnect = (reason: string) => {
      if (this.closed || this.transportFailure) return;
      const err = new CdpTransportError(
        "TRANSPORT_CLOSED",
        `${this.currentContext()}: browser connection ${reason}`
      );
      this.failTransport(err);
    };

    this.handleClose = () => onDisconnect("closed unexpectedly");
    this.handleError = () => onDisconnect("errored");

    ws.addEventListener("message", this.handleMessage);
    ws.addEventListener("close", this.handleClose);
    ws.addEventListener("error", this.handleError);
  }

  static async connect(wsUrl: string, options: CdpClientOptions = {}): Promise<CdpClient> {
    if (!hasNativeWebSocket()) {
      throw new Error("Native WebSocket requires Node.js 22 or newer.");
    }
    const scale = Math.max(1, options.timeoutScale ?? 1);
    const connectLimit = Math.min(2_147_483_647, (options.connectTimeoutMs ?? 30_000) * scale);
    const ws = new WebSocket(wsUrl);

    await new Promise<void>((ok, no) => {
      let done = false;
      const finish = (err?: Error) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        ws.removeEventListener("open", onOpen);
        ws.removeEventListener("close", onFail);
        ws.removeEventListener("error", onFail);
        if (err) no(err);
        else ok();
      };
      const timer = setTimeout(() => {
        try {
          ws.close();
        } catch {
          // ignore
        }
        finish(
          new CdpTransportError(
            "CONNECT_TIMEOUT",
            `Connecting to Chrome DevTools timed out after ${Math.round(connectLimit / 1000)}s`
          )
        );
      }, connectLimit);
      const onOpen = () => finish();
      const onFail = () =>
        finish(new CdpTransportError("TRANSPORT_CLOSED", "Failed to connect to Chrome DevTools"));
      ws.addEventListener("open", onOpen, { once: true });
      ws.addEventListener("close", onFail, { once: true });
      ws.addEventListener("error", onFail, { once: true });
    });

    return new CdpClient(ws, options);
  }

  timeoutMs(baseMs: number): number {
    return Math.min(2_147_483_647, Math.round(baseMs * this.timeoutScale));
  }

  currentContext(): string {
    return cdpSessionStore.getStore()?.context || this.globalContext;
  }

  setContext(ctx: string): void {
    const sess = cdpSessionStore.getStore();
    if (sess) sess.context = ctx;
    else this.globalContext = ctx;
  }

  getWebSocket(): WebSocket {
    return this.ws;
  }

  isClosed(): boolean {
    return this.closed || this.transportFailure !== null || this.ws.readyState !== WebSocket.OPEN;
  }

  private failTransport(error: CdpTransportError): void {
    if (this.transportFailure) return;
    this.transportFailure = error;
    for (const req of this.pending.values()) {
      clearTimeout(req.timer);
      req.no(error);
    }
    this.pending.clear();
    this.onTransportError?.(error);
  }

  on(listener: CdpEventListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  send<T = Record<string, unknown>>(
    method: string,
    params: Record<string, unknown> = {},
    sessionId?: string
  ): Promise<T> {
    return new Promise<T>((ok, no) => {
      const context = this.currentContext();
      if (this.transportFailure) {
        no(this.transportFailure);
        return;
      }
      if (this.closed || this.ws.readyState !== WebSocket.OPEN) {
        no(new CdpTransportError("TRANSPORT_CLOSED", `${context}: browser connection is closed.`));
        return;
      }
      const id = ++this.seq;
      const limit = this.timeoutMs(method === "Page.captureScreenshot" ? 90_000 : 30_000);
      const timer = setTimeout(() => {
        this.pending.delete(id);
        const code: CdpErrorCode =
          method === "Page.navigate"
            ? "NAVIGATION_TIMEOUT"
            : method === "Page.captureScreenshot"
              ? "SCREENSHOT_TIMEOUT"
              : "CDP_TIMEOUT";
        const err = new CdpTransportError(
          code,
          `${context}: CDP ${method} timed out after ${Math.round(limit / 1000)}s`
        );
        no(err);
      }, limit);

      this.pending.set(id, {
        ok: (result) => ok(result as T),
        no,
        timer,
        context,
        method,
      });

      try {
        this.ws.send(
          JSON.stringify({
            id,
            method,
            params,
            ...(sessionId ? { sessionId } : {}),
          })
        );
      } catch {
        this.pending.delete(id);
        clearTimeout(timer);
        const err = new CdpTransportError(
          "TRANSPORT_CLOSED",
          `${context}: failed to send CDP ${method} (socket closed)`
        );
        this.failTransport(err);
        no(err);
      }
    });
  }

  async createPageSession(options: CreatePageSessionOptions = {}): Promise<CdpPageSession> {
    let browserContextId: string | null = null;
    let targetId: string | null = null;
    let unsubscribe: (() => void) | null = null;

    try {
      if (options.isolateContext) {
        const ctxRes = await this.send<{ browserContextId: string }>(
          "Target.createBrowserContext",
          { disposeOnDetach: true }
        );
        browserContextId = ctxRes.browserContextId;
      }

      const targetRes = await this.send<{ targetId: string }>("Target.createTarget", {
        url: "about:blank",
        ...(options.newWindow ? { newWindow: true } : {}),
        ...(browserContextId ? { browserContextId } : {}),
      });
      targetId = targetRes.targetId;

      const attachRes = await this.send<{ sessionId: string }>("Target.attachToTarget", {
        targetId,
        flatten: true,
      });
      const sessionId = attachRes.sessionId;
      const problems: string[] = [];

      const sessionListeners = new Set<CdpEventListener>();
      unsubscribe = this.on((msg) => {
        if (msg.sessionId !== sessionId) return;
        if (msg.method === "Runtime.exceptionThrown") {
          const details = msg.params?.exceptionDetails as
            | { text?: string; exception?: { description?: string } }
            | undefined;
          const desc =
            details?.exception?.description?.split("\n")[0] ||
            details?.text ||
            "Unhandled exception";
          problems.push(`pageerror: ${desc.slice(0, 240)}`);
        } else if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
          const args = Array.isArray(msg.params?.args)
            ? (msg.params.args as Array<{ value?: unknown; description?: string }>)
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
          problems.push(`console.error: ${text}`);
        } else if (msg.method === "Log.entryAdded") {
          const entry = msg.params?.entry as
            | { level?: string; text?: string; url?: string }
            | undefined;
          if (entry?.level === "error" && !isAutoFaviconUrl(entry.url)) {
            problems.push(
              `log.error: ${(entry.text ?? "").slice(0, 200)} ${entry.url ?? ""}`.trim()
            );
          }
        } else if (msg.method === "Network.responseReceived") {
          const resp = msg.params?.response as { status?: number; url?: string } | undefined;
          if (
            typeof resp?.status === "number" &&
            resp.status >= 400 &&
            !isAutoFaviconUrl(resp.url)
          ) {
            problems.push(`HTTP ${resp.status}: ${(resp.url ?? "").slice(0, 200)}`);
          }
        }
        for (const fn of Array.from(sessionListeners)) {
          fn(msg);
        }
      });

      const getTimeoutMs = (ms: number): number => this.timeoutMs(ms);
      const isClientClosed = (): boolean => this.isClosed();
      const sendClient = <T = Record<string, unknown>>(
        method: string,
        params: Record<string, unknown> = {}
      ): Promise<T> => this.send<T>(method, params);
      const sendSession = <T = Record<string, unknown>>(
        method: string,
        params: Record<string, unknown> = {}
      ): Promise<T> => this.send<T>(method, params, sessionId);

      const evaluate = async <T = unknown>(expression: string): Promise<T> => {
        const res = await sendSession<{
          result?: { value?: T };
          exceptionDetails?: { text?: string; exception?: { description?: string } };
        }>("Runtime.evaluate", {
          expression,
          awaitPromise: true,
          returnByValue: true,
        });
        if (res.exceptionDetails) {
          throw new Error(
            res.exceptionDetails.exception?.description ||
              res.exceptionDetails.text ||
              "Runtime.evaluate failed"
          );
        }
        return res.result?.value as T;
      };

      await sendSession("Page.enable");
      await sendSession("Runtime.enable");
      await sendSession("Log.enable");
      await sendSession("Network.enable");
      if (options.injectWebglHook !== false) {
        await sendSession("Page.addScriptToEvaluateOnNewDocument", {
          source: WEBGL_HOOK_SOURCE,
        });
      }

      const emulatedMediaFeatures = new Map<string, string>();
      const session: CdpPageSession = {
        targetId,
        browserContextId,
        sessionId,
        problems,
        context: this.globalContext,
        send: sendSession,
        evaluate,
        on(listener: CdpEventListener): () => void {
          sessionListeners.add(listener);
          return () => {
            sessionListeners.delete(listener);
          };
        },
        async setViewport(width: number, height: number, deviceScaleFactor = 1): Promise<void> {
          await sendSession("Emulation.setDeviceMetricsOverride", {
            width,
            height,
            deviceScaleFactor,
            mobile: width < 600,
          });
          await sendSession("Emulation.setTouchEmulationEnabled", { enabled: width < 600 });
        },
        async setColorScheme(mode: "light" | "dark"): Promise<void> {
          await sendSession("Emulation.setEmulatedMedia", {
            features: mergeEmulatedMediaFeature(
              emulatedMediaFeatures,
              "prefers-color-scheme",
              mode
            ),
          });
        },
        async setReducedMotion(reduced: boolean): Promise<void> {
          await sendSession("Emulation.setEmulatedMedia", {
            features: mergeEmulatedMediaFeature(
              emulatedMediaFeatures,
              "prefers-reduced-motion",
              reduced ? "reduce" : "no-preference"
            ),
          });
        },
        async open(url: string, openOpts: OpenPageOptions = {}): Promise<void> {
          const fontWaitMs = openOpts.fontWaitMs ?? 1_200;
          const waitMs = openOpts.waitMs ?? 0;
          const smartWait = openOpts.smartWait ?? false;
          const loadTimeoutMs = getTimeoutMs(openOpts.loadTimeoutMs ?? 15_000);

          let loadFired = false;
          let loadTimer: ReturnType<typeof setTimeout> | undefined;
          let fontGuardTimer: ReturnType<typeof setTimeout> | undefined;
          let unsubLoad: (() => void) | undefined;

          const loaded = new Promise<void>((ok) => {
            const done = () => {
              if (loadFired) return;
              loadFired = true;
              if (fontGuardTimer) clearTimeout(fontGuardTimer);
              ok();
            };

            unsubLoad = session.on((m) => {
              if (m.method === "Page.loadEventFired") {
                done();
                return;
              }
              if (m.method === "Page.domContentEventFired" && fontWaitMs >= 0 && !fontGuardTimer) {
                const checkFontOnly = async () => {
                  if (loadFired || isClientClosed()) return;
                  try {
                    const onlyFontsPending = await evaluate<boolean>(`(() => {
                      const imgsReady = [...document.images].every((img) => img.complete);
                      const fontLoading = Boolean(
                        document.fonts &&
                        (document.fonts.status === "loading" ||
                          [...document.fonts].some((f) => f.status === "loading"))
                      );
                      return imgsReady && fontLoading;
                    })()`);
                    if (onlyFontsPending) {
                      done();
                      return;
                    }
                  } catch {
                    // Navigation may still be settling
                  }
                  if (!loadFired && !isClientClosed()) {
                    fontGuardTimer = setTimeout(() => {
                      void checkFontOnly();
                    }, 100);
                  }
                };
                fontGuardTimer = setTimeout(
                  () => {
                    void checkFontOnly();
                  },
                  Math.max(50, fontWaitMs)
                );
              }
            });

            loadTimer = setTimeout(done, loadTimeoutMs);
          });

          try {
            let nav: { errorText?: string };
            let retried = false;
            try {
              nav = await sendSession<{ errorText?: string }>("Page.navigate", { url });
            } catch (error) {
              if (!(error instanceof CdpTransportError) || error.code !== "NAVIGATION_TIMEOUT") {
                throw error;
              }
              retried = true;
              await sleep(300);
              nav = await sendSession<{ errorText?: string }>("Page.navigate", { url });
            }
            if (!retried && nav.errorText === "net::ERR_ABORTED") {
              await sleep(300);
              nav = await sendSession<{ errorText?: string }>("Page.navigate", { url });
            }
            if (nav.errorText) {
              throw new Error(`Failed to open ${url}: ${nav.errorText}`);
            }

            const fontStart = Date.now();
            await loaded;

            const fontRemaining = Math.max(0, fontWaitMs - (Date.now() - fontStart));
            if (fontRemaining > 0) {
              await evaluate(
                `document.fonts ? Promise.race([document.fonts.ready.then(() => true), new Promise((ok) => setTimeout(() => ok(false), ${fontRemaining}))]) : true`
              );
            }

            if (smartWait) {
              await evaluate(
                `Promise.race([new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok(true)))), new Promise((ok) => setTimeout(() => ok(false), 120))])`
              );
            } else if (waitMs > 0) {
              await sleep(waitMs);
            }
          } finally {
            if (loadTimer) clearTimeout(loadTimer);
            if (fontGuardTimer) clearTimeout(fontGuardTimer);
            unsubLoad?.();
          }
        },
        async settleAnimations(
          limitMs = 2_000,
          settleOpts: SettleAnimationsOptions = {}
        ): Promise<number> {
          if (limitMs <= 0) return 0;
          const fastFinish = Boolean(settleOpts.fastFinish);
          return await evaluate<number>(`(async () => {
            const start = performance.now();
            const limit = ${limitMs};
            const fastFinish = ${fastFinish};
            let waited = false;
            if (fastFinish && document.getAnimations) {
              // Only fast-finish running finite animations within budget; never touch static opacity:0.
              for (let pass = 0; pass < 5; pass++) {
                let finishedAny = false;
                for (const a of document.getAnimations()) {
                  if ((a.playState === "running" || a.pending) && a.effect) {
                    const endTime = a.effect.getComputedTiming().endTime;
                    if (typeof endTime === "number" && Number.isFinite(endTime) && endTime <= limit) {
                      try { a.finish(); finishedAny = true; } catch {}
                    }
                  }
                }
                if (!finishedAny) break;
                await Promise.race([
                  new Promise((ok) => requestAnimationFrame(() => ok(true))),
                  new Promise((ok) => setTimeout(() => ok(false), 60)),
                ]);
              }
              const remaining = document.getAnimations().some((a) => {
                if (!((a.playState === "running" || a.pending) && a.effect)) return false;
                const endTime = a.effect.getComputedTiming().endTime;
                return typeof endTime === "number" && Number.isFinite(endTime);
              });
              if (!remaining) return 0;
            }
            while (document.getAnimations) {
              const animations = document.getAnimations().filter((a) => {
                if (!((a.playState === "running" || a.pending) && a.effect)) return false;
                const endTime = a.effect.getComputedTiming().endTime;
                return typeof endTime === "number" && Number.isFinite(endTime);
              });
              if (!animations.length || performance.now() - start >= limit) break;
              waited = true;
              await Promise.race([
                Promise.all(animations.map((a) => a.finished.catch(() => {}))),
                new Promise((ok) => setTimeout(ok, Math.min(50, Math.max(0, limit - (performance.now() - start))))),
              ]);
            }
            return waited ? Math.min(limit, Math.round(performance.now() - start)) : 0;
          })()`);
        },
        clearProblems(): void {
          problems.length = 0;
        },
        async close(): Promise<void> {
          sessionListeners.clear();
          unsubscribe?.();
          unsubscribe = null;
          if (!isClientClosed()) {
            await sendClient("Target.closeTarget", { targetId: session.targetId }).catch(() => {});
            if (session.browserContextId) {
              await sendClient("Target.disposeBrowserContext", {
                browserContextId: session.browserContextId,
              }).catch(() => {});
            }
          }
        },
      };

      return session;
    } catch (error) {
      unsubscribe?.();
      if (!this.isClosed()) {
        if (targetId) {
          await this.send("Target.closeTarget", { targetId }).catch(() => {});
        }
        if (browserContextId) {
          await this.send("Target.disposeBrowserContext", { browserContextId }).catch(() => {});
        }
      }
      throw error;
    }
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    this.ws.removeEventListener("close", this.handleClose);
    this.ws.removeEventListener("error", this.handleError);
    this.ws.removeEventListener("message", this.handleMessage);
    for (const req of this.pending.values()) {
      clearTimeout(req.timer);
      req.no(new CdpTransportError("TRANSPORT_CLOSED", "CDP client closed"));
    }
    this.pending.clear();
    this.listeners.clear();
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}
