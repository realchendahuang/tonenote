/**
 * Tone UI — Zero-Dependency WAAPI Motion Kit (`@tonenote/core/motion-kit`)
 *
 * Tree-shakeable (~4.4KB gzip full / ~1.2KB per primitive), framework-free physical motion primitives honoring Tone UI's
 * three-state motion contract (`normal` / `prefers-reduced-motion: reduce` / `data-tone-motion="instant"`):
 * `toneSpring`, `tonePlay`, `tonePress`, `toneEnter`, `toneExit`, `toneStagger`,
 * `toneFlip`, `toneMorphClip`, `toneDrag`, `toneRubberBand`, `computeAspectRatioDelta`.
 */

import {
  resolveToneMotionMode,
  TONE_DURATIONS,
  TONE_EASE_EXIT,
  TONE_EASE_OUT,
  TONE_PRESS,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  TONE_STAGGER,
  toneStaggerDelay,
  type ToneMotionMode,
} from "./motion.ts";

export interface ToneSpringInput {
  preset?: "snappy" | "tactile" | "fluid" | "gentle";
  stiffness?: number;
  damping?: number;
  mass?: number;
  response?: number;
  bounce?: number;
  velocity?: number;
  steps?: number;
}

export interface ToneSpringCurve {
  readonly durationMs: number;
  readonly easing: string;
  readonly values: readonly number[];
  at(tSec: number): number;
}

export interface TonePlayOptions {
  duration?: number;
  delay?: number;
  easing?: string;
  spring?: ToneSpringInput;
  mode?: ToneMotionMode;
  signal?: AbortSignal;
}

export interface TonePlayHandle {
  readonly finished: Promise<void>;
  readonly animations: readonly Animation[];
  cancel(): void;
}

export interface ToneExitOptions {
  cssDriven?: boolean;
  to?: Record<string, string | number>;
  duration?: number;
  easing?: string;
  mode?: ToneMotionMode;
  signal?: AbortSignal;
  onComplete?: () => void;
}

export interface ToneExitHandle {
  readonly finished: Promise<boolean>;
  readonly sync: boolean;
  cancel(): void;
}

export interface ToneFlipOptions {
  duration?: number;
  easing?: string;
  maxAspectDelta?: number;
  forceClip?: boolean;
  mode?: ToneMotionMode;
}

export interface ToneDragOptions {
  axis?: "x" | "y" | "both";
  bounds?: { minX?: number; maxX?: number; minY?: number; maxY?: number };
  elastic?: number;
  snapPoints?: readonly number[];
  spring?: ToneSpringInput;
  onMove?: (state: { x: number; y: number; vx: number; vy: number }) => void;
  onRelease?: (state: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    targetX: number;
    targetY: number;
  }) => void;
}

const EASE_OUT = `cubic-bezier(${TONE_EASE_OUT.join(", ")})`;
const EASE_EXIT = `cubic-bezier(${TONE_EASE_EXIT.join(", ")})`;
const SPATIAL_RE = /^(transform|translate|scale|rotate|clip-path|clipPath)$/i;
const PRESETS = {
  snappy: TONE_SPRING_SNAPPY,
  tactile: TONE_SPRING_TACTILE,
  fluid: TONE_SPRING_FLUID,
  gentle: TONE_SPRING_GENTLE,
} as const;
const NOOP_PLAY: TonePlayHandle = { finished: Promise.resolve(), animations: [], cancel: () => {} };

const activeByEl = new WeakMap<Element, Map<string, Animation>>();
const camel = (p: string) => p.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
const kebab = (p: string) => p.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const nowMs = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
const slowScale = () => {
  const s =
    typeof window !== "undefined" ? (window as unknown as { __toneSlow?: number }).__toneSlow : 1;
  return typeof s === "number" && Number.isFinite(s) && s > 1 ? s : 1;
};
const safeCancel = (a: Animation | undefined) => {
  try {
    a?.cancel();
  } catch {
    // ignore
  }
};
const runningAnims = (el: HTMLElement | null) =>
  el && typeof el.getAnimations === "function"
    ? el.getAnimations().filter((a) => a.playState === "running")
    : [];
const wrapAnim = (anim: Animation): TonePlayHandle => ({
  finished: anim.finished.then(() => undefined).catch(() => undefined),
  animations: [anim],
  cancel: () => safeCancel(anim),
});

function resolveSpring(input: ToneSpringInput = {}): { k: number; c: number; m: number } {
  const base = PRESETS[input.preset ?? "fluid"];
  if (input.stiffness !== undefined || input.damping !== undefined) {
    return {
      k: Math.max(1, input.stiffness ?? base.stiffness ?? 420),
      c: Math.max(0.1, input.damping ?? base.damping ?? 34),
      m: Math.max(0.05, input.mass ?? base.mass ?? 0.85),
    };
  }
  if (input.response !== undefined) {
    const m = Math.max(0.05, input.mass ?? 1);
    const w0 = (2 * Math.PI) / Math.max(0.05, input.response);
    const k = m * w0 * w0;
    const b = Math.max(-0.95, Math.min(0.95, input.bounce ?? 0.1));
    const zeta = b >= 0 ? 1 - b : 1 / (1 + b);
    return { k, c: 2 * zeta * Math.sqrt(k * m), m };
  }
  return { k: base.stiffness ?? 420, c: base.damping ?? 34, m: base.mass ?? 0.85 };
}

/** Analytical damped spring solver (0 -> 1) supporting initial velocity. */
export function toneSpring(input: ToneSpringInput = {}): ToneSpringCurve {
  const { k, c, m } = resolveSpring(input);
  const v0 = input.velocity ?? 0;
  const w0 = Math.sqrt(k / m);
  const z = c / (2 * Math.sqrt(k * m));

  const evalAt = (t: number): [number, number] => {
    if (t <= 0) return [0, v0];
    if (z < 1 - 1e-6) {
      const wd = w0 * Math.sqrt(1 - z * z);
      const e = Math.exp(-z * w0 * t);
      const B = (v0 - z * w0) / wd;
      const cs = Math.cos(wd * t);
      const sn = Math.sin(wd * t);
      return [1 + e * (-cs + B * sn), e * ((z * w0 + wd * B) * cs + (-z * w0 * B + wd) * sn)];
    }
    if (Math.abs(z - 1) <= 1e-6) {
      const e = Math.exp(-w0 * t);
      const B = v0 - w0;
      return [1 + e * (-1 + B * t), e * (B - w0 * (-1 + B * t))];
    }
    const s = w0 * Math.sqrt(z * z - 1);
    const r1 = -z * w0 + s;
    const r2 = -z * w0 - s;
    const c1 = (v0 + r2) / (r1 - r2);
    const c2 = -1 - c1;
    const e1 = Math.exp(r1 * t);
    const e2 = Math.exp(r2 * t);
    return [1 + c1 * e1 + c2 * e2, c1 * r1 * e1 + c2 * r2 * e2];
  };

  let hold = 0;
  let settleMs = 1500;
  for (let ms = 1; ms <= 1500; ms += 1) {
    const [val, vel] = evalAt(ms / 1000);
    if (Math.abs(val - 1) <= 0.005 && Math.abs(vel) / w0 <= 0.0075) {
      if (++hold >= 36) {
        settleMs = ms - 35;
        break;
      }
    } else {
      hold = 0;
    }
  }
  const durationMs = Math.max(80, Math.ceil(settleMs / 10) * 10);
  const steps = Math.max(8, input.steps ?? 24);
  const values: number[] = [0];
  for (let i = 1; i < steps; i += 1) {
    values.push(Math.round(evalAt((i / steps) * (durationMs / 1000))[0] * 10000) / 10000);
  }
  values.push(1);
  return { durationMs, easing: `linear(${values.join(", ")})`, values, at: (t) => evalAt(t)[0] };
}

/** Property-scoped interruptible WAAPI relay honoring Tone UI's three-state motion contract. */
export function tonePlay(
  el: HTMLElement,
  to: Record<string, string | number>,
  opts: TonePlayOptions = {}
): TonePlayHandle {
  const entries = Object.entries(to);
  if (!entries.length) return NOOP_PLAY;
  const mode = opts.mode ?? resolveToneMotionMode();
  let map = activeByEl.get(el);
  if (!map) activeByEl.set(el, (map = new Map()));

  const cancelProp = (p: string) => {
    safeCancel(map!.get(p));
    map!.delete(p);
  };

  if (mode === "instant" || typeof el.animate !== "function") {
    for (const [k, v] of entries) {
      const p = camel(k);
      cancelProp(p);
      el.style.setProperty(kebab(p), String(v));
    }
    return NOOP_PLAY;
  }

  const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
  const fromFrame: Keyframe = {};
  const toFrame: Keyframe = {};
  const props: string[] = [];

  for (const [k, v] of entries) {
    const p = camel(k);
    if (mode === "reduced" && SPATIAL_RE.test(p)) {
      cancelProp(p);
      el.style.setProperty(kebab(p), String(v));
      continue;
    }
    const cur = cs?.getPropertyValue(kebab(p)).trim();
    cancelProp(p);
    fromFrame[p] = cur || (p === "opacity" ? "1" : "none");
    toFrame[p] = String(v);
    props.push(p);
  }
  if (!props.length) return NOOP_PLAY;

  const sp = opts.spring ? toneSpring(opts.spring) : null;
  const anim = el.animate([fromFrame, toFrame], {
    duration:
      mode === "reduced" ? 120 : (opts.duration ?? sp?.durationMs ?? TONE_DURATIONS.control * 1000),
    delay: mode === "reduced" ? 0 : (opts.delay ?? 0),
    easing: mode === "reduced" ? "ease-out" : (opts.easing ?? sp?.easing ?? EASE_OUT),
    fill: "forwards",
  });
  for (const p of props) map.set(p, anim);

  let cancelled = false;
  let cleanupAbort: (() => void) | null = null;
  const clear = () => {
    cleanupAbort?.();
    cleanupAbort = null;
    for (const p of props) if (map!.get(p) === anim) map!.delete(p);
  };
  const cancel = () => {
    if (cancelled) return;
    cancelled = true;
    clear();
    safeCancel(anim);
  };
  if (opts.signal) {
    if (opts.signal.aborted) {
      cancel();
      return { finished: Promise.resolve(), animations: [], cancel };
    }
    const signal = opts.signal;
    signal.addEventListener("abort", cancel, { once: true });
    cleanupAbort = () => signal.removeEventListener("abort", cancel);
  }

  const finished = anim.finished
    .then(() => {
      if (cancelled) return;
      for (const p of props) {
        if (map!.get(p) === anim) el.style.setProperty(kebab(p), String(toFrame[p]));
      }
      clear();
      safeCancel(anim);
    })
    .catch(clear);

  return { finished, animations: [anim], cancel };
}

/** Tactile press feedback (`scale(0.98)`) for pointer + keyboard, disabled in reduced/instant modes. */
export function tonePress(
  el: HTMLElement,
  opts: { scale?: number; durationIn?: number } = {}
): () => void {
  const scale = opts.scale ?? TONE_PRESS.control;
  const durationIn = opts.durationIn ?? 90;
  let downState = false;
  const down = () => {
    if (downState || el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true")
      return;
    downState = true;
    if (resolveToneMotionMode() === "normal") {
      tonePlay(el, { transform: `scale(${scale})` }, { duration: durationIn, easing: EASE_OUT });
    }
  };
  const up = () => {
    if (!downState) return;
    downState = false;
    if (resolveToneMotionMode() !== "normal") {
      el.style.transform = "";
      return;
    }
    void tonePlay(
      el,
      { transform: "scale(1)" },
      { spring: { stiffness: 720, damping: 36, mass: 0.7 } }
    ).finished.then(() => {
      if (!downState) el.style.transform = "";
    });
  };
  const kd = (e: Event) => {
    const k = (e as KeyboardEvent).key;
    if (k === " " || k === "Enter") down();
  };
  const ku = (e: Event) => {
    const k = (e as KeyboardEvent).key;
    if (k === " " || k === "Enter") up();
  };
  const binds: Array<[string, EventListener]> = [
    ["pointerdown", down],
    ["pointerup", up],
    ["pointercancel", up],
    ["pointerleave", up],
    ["keydown", kd],
    ["keyup", ku],
    ["blur", up],
  ];
  for (const [ev, fn] of binds) el.addEventListener(ev, fn);
  return () => {
    for (const [ev, fn] of binds) el.removeEventListener(ev, fn);
  };
}

/** Restrained entrance (`scale >= 0.95` + subtle 4px rise, calm opacity in reduced mode). */
export function toneEnter(
  el: HTMLElement,
  opts: {
    y?: number;
    scale?: number;
    duration?: number;
    easing?: string;
    mode?: ToneMotionMode;
  } = {}
): TonePlayHandle {
  const mode = opts.mode ?? resolveToneMotionMode();
  if (mode === "instant") {
    el.style.opacity = "1";
    el.style.transform = "";
    return NOOP_PLAY;
  }
  el.style.opacity = "0";
  if (mode === "normal") {
    el.style.transform = `translate3d(0, ${opts.y ?? 4}px, 0) scale(${Math.max(0.95, opts.scale ?? 0.97)})`;
  }
  return tonePlay(
    el,
    mode === "normal" ? { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" } : { opacity: 1 },
    {
      duration: opts.duration ?? TONE_DURATIONS.control * 1000,
      easing: opts.easing ?? EASE_OUT,
      mode,
    }
  );
}

function parseCssTimeMs(tok: string): number {
  if (tok.endsWith("ms")) return Number.parseFloat(tok) || 0;
  if (tok.endsWith("s")) return (Number.parseFloat(tok) || 0) * 1000;
  return 0;
}

function cssTransitionMs(el: HTMLElement): number {
  const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
  const rawDur = cs?.transitionDuration || el.style.transitionDuration || "";
  const rawDel = cs?.transitionDelay || el.style.transitionDelay || "";
  const durs = rawDur.split(",").map((s) => s.trim());
  const dels = rawDel.split(",").map((s) => s.trim());
  let max = 0;
  for (let i = 0; i < durs.length; i += 1) {
    const d = parseCssTimeMs(durs[i] ?? "");
    if (d > 0) max = Math.max(max, d + parseCssTimeMs(dels[i] ?? dels[0] ?? ""));
  }
  return max;
}

/** Interruptible exit lifecycle (CSS `transitionend` + slow-motion-safe fallback, or WAAPI exit). */
export function toneExit(el: HTMLElement, opts: ToneExitOptions = {}): ToneExitHandle {
  const mode = opts.mode ?? resolveToneMotionMode();
  if (mode === "instant") {
    if (!opts.cssDriven && opts.to) {
      for (const [k, v] of Object.entries(opts.to)) el.style.setProperty(kebab(k), String(v));
    }
    opts.onComplete?.();
    return { finished: Promise.resolve(true), sync: true, cancel: () => {} };
  }

  if (opts.cssDriven) {
    const anims = runningAnims(el);
    const ms = cssTransitionMs(el);
    if (!anims.length && ms <= 0) {
      opts.onComplete?.();
      return { finished: Promise.resolve(true), sync: true, cancel: () => {} };
    }
    let done = false;
    let cancelled = false;
    let tid: number | null = null;
    let resolveDone!: (ok: boolean) => void;
    const finished = new Promise<boolean>((r) => {
      resolveDone = r;
    });
    const cleanup = () => {
      if (tid !== null && typeof window !== "undefined") {
        window.clearTimeout(tid);
        tid = null;
      }
      el.removeEventListener("transitionend", onEnd);
      el.removeEventListener("transitioncancel", onEnd);
      opts.signal?.removeEventListener("abort", cancel);
    };
    const finish = () => {
      if (done || cancelled) return;
      done = true;
      cleanup();
      opts.onComplete?.();
      resolveDone(true);
    };
    const cancel = () => {
      if (done || cancelled) return;
      cancelled = true;
      cleanup();
      resolveDone(false);
    };
    const onEnd = (e: Event) => {
      if (e.target === el) finish();
    };
    if (opts.signal?.aborted) {
      cancel();
      return { finished, sync: true, cancel };
    }
    opts.signal?.addEventListener("abort", cancel, { once: true });
    el.addEventListener("transitionend", onEnd);
    el.addEventListener("transitioncancel", onEnd);
    if (anims.length) {
      void Promise.allSettled(anims.map((a) => a.finished)).then(() => {
        if (!cancelled) finish();
      });
    }
    if (typeof window !== "undefined") {
      tid = window.setTimeout(
        () => {
          const still = runningAnims(el);
          if (still.length) {
            void Promise.allSettled(still.map((a) => a.finished)).then(() => {
              if (!cancelled) finish();
            });
          } else {
            finish();
          }
        },
        Math.max(ms, 120) * slowScale() + 120
      );
    }
    return { finished, sync: false, cancel };
  }

  const target =
    opts.to ??
    (mode === "normal"
      ? { opacity: 0, transform: "translate3d(0, 4px, 0) scale(0.97)" }
      : { opacity: 0 });
  const h = tonePlay(el, target, {
    duration: opts.duration ?? TONE_DURATIONS.micro * 1000,
    easing: opts.easing ?? EASE_EXIT,
    mode,
    signal: opts.signal,
  });
  let cancelled = false;
  return {
    finished: h.finished.then(() => {
      if (cancelled) return false;
      opts.onComplete?.();
      return true;
    }),
    sync: !h.animations.length,
    cancel: () => {
      cancelled = true;
      h.cancel();
    },
  };
}

/** Bounded stagger runner (`<= 160ms` total wave cap). */
export function toneStagger<T extends HTMLElement>(
  elements: Iterable<T>,
  run: (el: T, delayMs: number, index: number) => void,
  opts: { stepMs?: number; maxTotalMs?: number; mode?: ToneMotionMode } = {}
): void {
  const mode = opts.mode ?? resolveToneMotionMode();
  const step = (opts.stepMs ?? TONE_STAGGER.base * 1000) / 1000;
  const cap = (opts.maxTotalMs ?? TONE_STAGGER.maxTotal * 1000) / 1000;
  let i = 0;
  for (const el of elements) {
    run(el, mode === "normal" ? Math.round(toneStaggerDelay(i, step, cap) * 1000) : 0, i);
    i += 1;
  }
}

/** Aspect-ratio divergence ratio (`>= 1`); values `> 1.25` trigger anti-distort clip morph. */
export function computeAspectRatioDelta(
  from: { width: number; height: number },
  to: { width: number; height: number }
): number {
  const r1 = Math.max(1, from.width) / Math.max(1, from.height);
  const r2 = Math.max(1, to.width) / Math.max(1, to.height);
  return Math.max(r1 / r2, r2 / r1);
}

/** Distortion-free morph via `clip-path: inset(...)` + uniform micro-scale (`0.96 -> 1`). */
export function toneMorphClip(
  el: HTMLElement,
  from: Pick<DOMRect, "left" | "top" | "width" | "height">,
  to: Pick<DOMRect, "left" | "top" | "width" | "height">,
  opts: { duration?: number; easing?: string; radius?: string; mode?: ToneMotionMode } = {}
): TonePlayHandle {
  const mode = opts.mode ?? resolveToneMotionMode();
  if (mode !== "normal" || typeof el.animate !== "function") {
    return tonePlay(el, { opacity: 1 }, { duration: 120, mode });
  }
  const tw = Math.max(1, to.width);
  const th = Math.max(1, to.height);
  const r = opts.radius ?? "var(--tone-radius-xl, 22px)";
  const inset = `${Math.round(Math.max(0, from.top - to.top))}px ${Math.round(Math.max(0, to.left + tw - from.left - from.width))}px ${Math.round(Math.max(0, to.top + th - from.top - from.height))}px ${Math.round(Math.max(0, from.left - to.left))}px`;
  const dx = Math.round((from.left + from.width / 2 - (to.left + tw / 2)) * 0.2);
  const dy = Math.round((from.top + from.height / 2 - (to.top + th / 2)) * 0.2);
  return wrapAnim(
    el.animate(
      [
        {
          clipPath: `inset(${inset} round ${r})`,
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.96)`,
          opacity: 0.72,
        },
        {
          clipPath: `inset(0px 0px 0px 0px round ${r})`,
          transform: "translate3d(0, 0, 0) scale(1)",
          opacity: 1,
        },
      ],
      { duration: opts.duration ?? TONE_DURATIONS.surface * 1000, easing: opts.easing ?? EASE_OUT }
    )
  );
}

/** Layout FLIP with automatic `aspectRatioDelta > 1.25` anti-distort fallback to `toneMorphClip`. */
export function toneFlip(
  elements: HTMLElement | Iterable<HTMLElement>,
  mutate: () => void,
  opts: ToneFlipOptions = {}
): TonePlayHandle[] {
  const list =
    typeof HTMLElement !== "undefined" && elements instanceof HTMLElement
      ? [elements]
      : Array.from(elements as Iterable<HTMLElement>);
  const mode = opts.mode ?? resolveToneMotionMode();
  const maxDelta = opts.maxAspectDelta ?? 1.25;
  const firsts = list.map((el) => [el, el.getBoundingClientRect()] as const);
  mutate();
  if (mode !== "normal") return [];

  const handles: TonePlayHandle[] = [];
  for (const [el, a] of firsts) {
    const b = el.getBoundingClientRect();
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    if (
      Math.abs(dx) < 0.5 &&
      Math.abs(dy) < 0.5 &&
      Math.abs(a.width - b.width) < 0.5 &&
      Math.abs(a.height - b.height) < 0.5
    ) {
      continue;
    }
    if (
      opts.forceClip ||
      (computeAspectRatioDelta(a, b) > maxDelta && Math.max(b.width, b.height) >= 80)
    ) {
      handles.push(toneMorphClip(el, a, b, { duration: opts.duration, easing: opts.easing, mode }));
    } else if (typeof el.animate === "function") {
      handles.push(
        wrapAnim(
          el.animate(
            [
              {
                transformOrigin: "top left",
                transform: `translate3d(${dx}px, ${dy}px, 0) scale(${b.width ? a.width / b.width : 1}, ${b.height ? a.height / b.height : 1})`,
              },
              { transformOrigin: "top left", transform: "translate3d(0, 0, 0) scale(1, 1)" },
            ],
            {
              duration: opts.duration ?? TONE_DURATIONS.surface * 1000,
              easing: opts.easing ?? EASE_OUT,
            }
          )
        )
      );
    }
  }
  return handles;
}

/** Smooth hyperbolic rubber-band resistance past a drag boundary. */
export function toneRubberBand(offset: number, limit: number, elastic = 0.32): number {
  const abs = Math.abs(offset);
  if (abs <= limit) return offset;
  if (elastic <= 0 || limit <= 0) return Math.sign(offset) * Math.min(abs, Math.max(0, limit));
  const over = abs - limit;
  return Math.sign(offset) * (limit + (over * elastic * limit) / (over * elastic + limit));
}

/** Pointer-captured drag with rubber-band bounds, 120ms velocity estimation & spring release. */
export function toneDrag(el: HTMLElement, opts: ToneDragOptions = {}): () => void {
  const axis = opts.axis ?? "both";
  const elastic = opts.elastic ?? 0.32;
  let dragging = false;
  let moved = false;
  let pid: number | null = null;
  let sx = 0,
    sy = 0,
    ox = 0,
    oy = 0,
    cx = 0,
    cy = 0;
  let active: TonePlayHandle | null = null;
  const hist: Array<[number, number, number]> = [];

  const clamp = (v: number, min?: number, max?: number) =>
    min !== undefined && v < min
      ? min - toneRubberBand(min - v, 120, elastic)
      : max !== undefined && v > max
        ? max + toneRubberBand(v - max, 120, elastic)
        : v;

  const velocity = (): [number, number] => {
    const cut = nowMs() - 120;
    while (hist.length > 2 && hist[0]![0] < cut) hist.shift();
    if (hist.length < 2) return [0, 0];
    const [t0, x0, y0] = hist[0]!;
    const [t1, x1, y1] = hist[hist.length - 1]!;
    const dt = Math.max(1, t1 - t0) / 1000;
    return [(x1 - x0) / dt, (y1 - y0) / dt];
  };

  const snap = (v: number, vel: number, min?: number, max?: number) => {
    if (opts.snapPoints?.length) {
      const proj = v + vel * 0.12;
      return opts.snapPoints.reduce(
        (best, p) => (Math.abs(p - proj) < Math.abs(best - proj) ? p : best),
        opts.snapPoints[0]!
      );
    }
    return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
  };

  const onDown = (e: Event) => {
    const pe = e as PointerEvent;
    if (pe.button !== 0) return;
    active?.cancel();
    active = null;
    dragging = true;
    moved = false;
    pid = pe.pointerId;
    sx = pe.clientX;
    sy = pe.clientY;
    ox = cx;
    oy = cy;
    hist.length = 0;
    hist.push([nowMs(), cx, cy]);
    try {
      el.setPointerCapture?.(pe.pointerId);
    } catch {
      // ignore
    }
  };

  const onMove = (e: Event) => {
    const pe = e as PointerEvent;
    if (!dragging || (pid !== null && pe.pointerId !== pid)) return;
    const dx = axis === "y" ? 0 : pe.clientX - sx;
    const dy = axis === "x" ? 0 : pe.clientY - sy;
    if (!moved && Math.hypot(dx, dy) > 4) moved = true;
    cx = clamp(ox + dx, opts.bounds?.minX, opts.bounds?.maxX);
    cy = clamp(oy + dy, opts.bounds?.minY, opts.bounds?.maxY);
    el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    hist.push([nowMs(), cx, cy]);
    const [vx, vy] = velocity();
    opts.onMove?.({ x: cx, y: cy, vx, vy });
  };

  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    if (pid !== null) {
      try {
        el.releasePointerCapture?.(pid);
      } catch {
        // ignore
      }
      pid = null;
    }
    const [vx, vy] = velocity();
    const tx = axis === "y" ? 0 : snap(cx, vx, opts.bounds?.minX, opts.bounds?.maxX);
    const ty = axis === "x" ? 0 : snap(cy, vy, opts.bounds?.minY, opts.bounds?.maxY);
    opts.onRelease?.({ x: cx, y: cy, vx, vy, targetX: tx, targetY: ty });
    const dist = Math.hypot(tx - cx, ty - cy);
    const vNorm =
      dist > 1 ? Math.max(-18, Math.min(18, ((tx - cx) * vx + (ty - cy) * vy) / (dist * dist))) : 0;
    cx = tx;
    cy = ty;
    active = tonePlay(
      el,
      { transform: `translate3d(${tx}px, ${ty}px, 0)` },
      { spring: { preset: opts.spring?.preset ?? "fluid", ...opts.spring, velocity: vNorm } }
    );
  };

  const onClick = (e: Event) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  };

  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);
  el.addEventListener("click", onClick, true);
  return () => {
    active?.cancel();
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerup", onUp);
    el.removeEventListener("pointercancel", onUp);
    el.removeEventListener("click", onClick, true);
  };
}
