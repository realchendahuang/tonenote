"use client";

/**
 * Tone UI names for the vendored page-turn effects.
 *
 * `liquid-glass/glass-sweep.ts`, `glass-gather.ts`, `glass-wave-model.ts` and
 * `glass-wave-renderer.ts` are vendored from bilalgursen/liquid-glass (MIT, see
 * `liquid-glass/LICENSE`; the wave carries its own MIT notice for Jakub Antalik's Distortion
 * Waves). This file keeps the Tone UI call signatures the site and the toaster use and forwards
 * them to upstream, which owns every number.
 */

import { getGlassEngine } from "./liquid-glass/engine";
import { gatherPage, leanPage } from "./liquid-glass/glass-gather";
import { sweepPage, type SWEEP } from "./liquid-glass/glass-sweep";

export {
  SWEEP as TONE_SWEEP_DEFAULTS,
  pullPage as toneUpstreamPullPage,
  sweepFrom as toneSweepFrom,
  sweepPage as toneUpstreamSweepPage,
} from "./liquid-glass/glass-sweep";
export type { SweepFrom as ToneSweepFrom } from "./liquid-glass/glass-sweep";

export type TonePageSweepDirection = "top" | "bottom" | "left" | "right" | "center";
export type TonePageSweepLook = "wave" | "band";
export type TonePageSweepPalette = {
  a: [number, number, number];
  b: [number, number, number];
  c: [number, number, number];
  d: [number, number, number];
};

/** Cosine palettes for a theme turn: warm for Light -> Dark, cool for Dark -> Light. */
export const TONE_SWEEP_PALETTES: {
  readonly toDark: TonePageSweepPalette;
  readonly toLight: TonePageSweepPalette;
} = {
  toDark: {
    a: [0.6845, 0.4668, 0.5485],
    b: [0.3523, 0.3275, 0.4449],
    c: [0.5, 0.5, 0.5],
    d: [0.8777, 0.2144, 0.525],
  },
  toLight: {
    a: [0.2145, 0.5587, 0.8347],
    b: [0.258, 0.2285, 0.173],
    c: [0.5, 0.5, 0.5],
    d: [0.3511, 0.9302, 0.6401],
  },
};

export type ToneSweepPointInput = { x: number; y: number } | HTMLElement | null | undefined;

export interface TonePageSweepOptions {
  /** `wave` (default upstream): the page turns behind a refraction wave. `band`: glimm's band. */
  look?: TonePageSweepLook;
  /** Where the band comes from: a side of the screen, or `center`, a ring out of `point`. */
  from?: TonePageSweepDirection;
  /** Focal point in viewport CSS px, or an element whose centre is used. Defaults to the centre. */
  point?: ToneSweepPointInput;
  /** The element that was pressed: left as it is while the page leans in around it. */
  keep?: HTMLElement | null;
  /** Polarity hint that picks one of `TONE_SWEEP_PALETTES` when `palette` is omitted. */
  direction?: "toDark" | "toLight";
  /** Four colours of your own, as upstream takes them (hex), in place of the palette. */
  colors?: readonly string[] | null;
  /** Override the palette with cosine colours (0..1), as upstream's `SWEEP.palette` takes them. */
  palette?: TonePageSweepPalette;
  /** Any of upstream's `SWEEP` numbers for this turn alone. */
  tune?: Partial<typeof SWEEP>;
  /** Optional async work promise awaited while the page leans in before turning. */
  work?: Promise<unknown>;
  /** Called once the turn has settled, whether it played or not. */
  onFinish?: () => void;
}

export interface TonePageGatherOptions {
  /** Focal point in viewport CSS px, or an element whose centre is used. */
  point?: ToneSweepPointInput;
  /** Element left as it is, live, with the page leaning in around it. */
  keep?: HTMLElement | null;
  /** A line of the viewport the field does not reach above (CSS px from its top). */
  above?: number;
  /** Blur of the ring around the point, in CSS px. */
  haze?: number;
  /** Deprecated compatibility options retained so existing callers keep compiling. */
  strength?: number;
  duration?: number;
  ripple?: boolean;
  rippleSplit?: number;
}

export interface TonePagePullOptions extends TonePageGatherOptions {
  /** Peak lean at progress = 1 (0..2; 1 is as far as a gather takes the page). */
  drag?: number;
  /** Nonlinear power curve on drag progress. */
  dragCurve?: number;
}

export interface TonePagePullHandle {
  /** Update pull progress (0..1). */
  update: (progress: number) => void;
  /** Relax the lean back to 0 and take the field away. */
  release: (settleMs?: number) => void;
  /** Take the field away at once. */
  dispose: () => void;
}

function resolvePoint(input: ToneSweepPointInput): { x: number; y: number } {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  if (!input) return { x: vw * 0.5, y: vh * 0.5 };
  if ("x" in input && "y" in input && typeof input.x === "number" && typeof input.y === "number") {
    return { x: input.x, y: input.y };
  }
  const el = input as HTMLElement;
  if (typeof el.getBoundingClientRect === "function") {
    const r = el.getBoundingClientRect();
    if (r.width > 0 || r.height > 0) return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  }
  return { x: vw * 0.5, y: vh * 0.5 };
}

/**
 * Synchronously finishes in-flight `CSSTransition` animations so snapshots and live theme
 * polarity flips never catch half-interpolated mid-gray colours.
 */
export function flushToneCssTransitions(): void {
  if (typeof document === "undefined") return;
  try {
    if (typeof document.getAnimations === "function") {
      const Ctor = typeof CSSTransition !== "undefined" ? CSSTransition : null;
      for (const anim of document.getAnimations()) {
        if (Ctor ? anim instanceof Ctor : anim.constructor?.name === "CSSTransition") {
          try {
            anim.finish();
          } catch {
            // Ignore animations that cannot be finished synchronously.
          }
        }
      }
    }
    void document.documentElement.offsetHeight;
  } catch {
    // Ignore restricted environments.
  }
}

/**
 * Turns the page behind a band or a wave while `change` runs. Returns `false` when nothing could
 * play (no WebGL2, no view transitions, reduced motion, a hidden page, a turn already on screen);
 * `change` still runs then, so the caller never loses the navigation or the state update.
 */
export function toneSweepPage(
  change: () => void | Promise<void>,
  options: TonePageSweepOptions = {}
): boolean {
  const finish = () => {
    try {
      options.onFinish?.();
    } catch {
      // A listener must not break the turn.
    }
  };
  if (typeof document === "undefined" || typeof window === "undefined") {
    void change();
    finish();
    return false;
  }
  const palette = options.palette ?? (options.direction ? TONE_SWEEP_PALETTES[options.direction] : undefined);
  const played = sweepPage({
    at: resolvePoint(options.point),
    keep: options.keep ?? undefined,
    from: options.from,
    colors: options.colors,
    work: options.work ?? Promise.resolve(),
    tune: {
      ...options.tune,
      ...(options.look ? { look: options.look } : {}),
      ...(palette ? { palette } : {}),
    },
    change: () => change(),
  });
  if (!played) void change();
  finish();
  return played;
}

/** The page leans in towards a point and lets go again. Returns the release. */
export function toneGatherPage(options: TonePageGatherOptions = {}): () => void {
  if (typeof document === "undefined") return () => {};
  const field = gatherPage(resolvePoint(options.point), {
    keep: options.keep ?? undefined,
    above: options.above,
    haze: options.haze,
  });
  return field ?? (() => {});
}

/** The page leans in towards a point and stays there until the returned function ends it. */
export function toneLeanPage(options: TonePageGatherOptions = {}): () => void {
  if (typeof document === "undefined") return () => {};
  const field = leanPage(resolvePoint(options.point), {
    keep: options.keep ?? undefined,
    above: options.above,
    haze: options.haze,
  });
  return () => field?.end();
}

/** The page leans in while something is dragged; `update` drives it, `release` lets it go. */
export function tonePullPage(options: TonePagePullOptions = {}): TonePagePullHandle {
  const idle: TonePagePullHandle = { update: () => {}, release: () => {}, dispose: () => {} };
  if (typeof document === "undefined") return idle;
  const field = leanPage(resolvePoint(options.point), {
    keep: options.keep ?? undefined,
    above: options.above,
    haze: options.haze,
  });
  if (!field) return idle;
  const drag = options.drag ?? 0.22;
  const curve = options.dragCurve ?? 2.6;
  let value = 0;
  let stop: (() => void) | null = null;
  const apply = (progress: number) => {
    value = Math.min(1, Math.max(0, progress));
    field.lean(Math.pow(value, curve) * drag, options.haze);
  };
  return {
    update: apply,
    release: (settleMs = 260) => {
      stop?.();
      if (settleMs <= 0 || value <= 0) {
        field.end();
        return;
      }
      const engine = getGlassEngine();
      const from = value;
      const started = typeof performance !== "undefined" ? performance.now() : 0;
      const done = () => {
        stop?.();
        stop = null;
        field.end();
      };
      if (!engine) {
        done();
        return;
      }
      // The lean runs on the engine's frame, so the glass follows it on the same frame.
      stop = engine.drive(() => {
        const now = typeof performance !== "undefined" ? performance.now() : started + settleMs;
        const t = Math.min(1, (now - started) / settleMs);
        apply(from * (1 - t));
        if (t >= 1) {
          done();
          return false;
        }
        return true;
      });
    },
    dispose: () => {
      stop?.();
      stop = null;
      field.end();
    },
  };
}
