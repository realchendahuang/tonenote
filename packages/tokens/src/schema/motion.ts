/**
 * Tone UI — Single-Source Motion Physics Schema & Analytical Spring Solver
 *
 * Sole source of truth for CSS `--tone-dur-*` / `--tone-ease-*` / `linear()` physics curves,
 * Web/React/Vue/Vanilla motion presets, and SwiftUI / Jetpack Compose native spring exports.
 *
 * Design discipline:
 * - Click / hover / popover / dialog entrances prefer exponential ease-out (`--tone-ease-out`,
 *   `--tone-ease-dialog-spring`) so frame 1 (16ms) advances ~30–42% with zero perceived lag.
 * - Zero-velocity springs (`snappy`, `tactile`, `fluid`, `gentle`) are reserved for shared-element
 *   handoffs, interruptible continuous states, and gesture releases with initial velocity.
 * - Exits are 30–40% shorter than entrances and accelerate out via `--tone-ease-exit` /
 *   `--tone-ease-exit-spatial` (never decelerating tail springs).
 * - Never derive Motion (`motion/react`) springs via `visualDuration` (Motion internally scales
 *   `period = visualDuration * 1.2`, creating a 20% cross-platform speed drift vs CSS/SwiftUI/Compose).
 *   Always emit explicit `{ stiffness, damping, mass }` or `(response, dampingFraction)`.
 */

export type ToneCubicBezier = readonly [number, number, number, number];

export interface ToneSpringSpec {
  readonly stiffness: number;
  readonly damping: number;
  readonly mass: number;
}

export type ToneSpringPresetId = "snappy" | "tactile" | "fluid" | "gentle" | "pressRelease";

export interface ToneSpringMetrics {
  readonly stiffness: number;
  readonly damping: number;
  readonly mass: number;
  /** Undamped angular frequency ω₀ = sqrt(k / m) (rad/s). */
  readonly omega0: number;
  /** Damping ratio ζ = c / (2 * sqrt(k * m)). */
  readonly dampingRatio: number;
  /** Apple SwiftUI response period = 2π / ω₀ (seconds). */
  readonly response: number;
  /** Apple SwiftUI bounce parameter (1 - ζ for underdamped/critically damped). */
  readonly bounce: number;
  /** Analytical peak overshoot percentage above target (0 for ζ >= 1). */
  readonly overshootPct: number;
  /** Exact 0.5% settle time (ms) without dead flat tail. */
  readonly settleMs: number;
  /** 10ms-quantized CSS duration matched to the `linear()` sampling window. */
  readonly roundedSettleMs: number;
  /** Exact SwiftUI `.spring(response:dampingFraction:)` parameters. */
  readonly swiftui: {
    readonly response: number;
    readonly dampingFraction: number;
  };
  /** Exact Jetpack Compose `spring(dampingRatio, stiffness)` parameters (mass-normalized `k / m`). */
  readonly compose: {
    readonly dampingRatio: number;
    readonly stiffness: number;
  };
}

function roundTo(n: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(n * factor) / factor;
}

/**
 * Analytically evaluates a damped harmonic oscillator moving from `0 -> 1` at time `tSec`,
 * with optional normalized initial velocity `initialVelocity` (units of `distance^-1 * s^-1`).
 */
export function solveSpringAt(
  spec: ToneSpringSpec,
  tSec: number,
  initialVelocity = 0
): { value: number; velocity: number } {
  if (tSec <= 0) {
    return { value: 0, velocity: initialVelocity };
  }
  const { stiffness: k, damping: c, mass: m } = spec;
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  const y0 = -1; // displacement relative to equilibrium x = 1
  const v0 = initialVelocity;

  if (zeta < 1 - 1e-6) {
    // Underdamped
    const wd = omega0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * omega0 * tSec);
    const A = y0;
    const B = (v0 + zeta * omega0 * y0) / wd;
    const cos = Math.cos(wd * tSec);
    const sin = Math.sin(wd * tSec);
    const y = decay * (A * cos + B * sin);
    const dy = decay * ((-zeta * omega0 * A + wd * B) * cos + (-zeta * omega0 * B - wd * A) * sin);
    return { value: 1 + y, velocity: dy };
  }

  if (Math.abs(zeta - 1) <= 1e-6) {
    // Critically damped
    const decay = Math.exp(-omega0 * tSec);
    const A = y0;
    const B = v0 + omega0 * y0;
    const y = decay * (A + B * tSec);
    const dy = decay * (B - omega0 * (A + B * tSec));
    return { value: 1 + y, velocity: dy };
  }

  // Overdamped
  const s = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * omega0 + s;
  const r2 = -zeta * omega0 - s;
  const c1 = (v0 - r2 * y0) / (r1 - r2);
  const c2 = y0 - c1;
  const e1 = Math.exp(r1 * tSec);
  const e2 = Math.exp(r2 * tSec);
  const y = c1 * e1 + c2 * e2;
  const dy = c1 * r1 * e1 + c2 * r2 * e2;
  return { value: 1 + y, velocity: dy };
}

/**
 * Converts Apple `(response, bounce)` parameters into physical `{ stiffness, damping, mass }`.
 */
export function fromResponseBounce(response: number, bounce = 0, mass = 1): ToneSpringSpec {
  const safeResponse = Math.max(0.05, response);
  const clampedBounce = Math.max(-0.95, Math.min(0.95, bounce));
  const omega0 = (2 * Math.PI) / safeResponse;
  const stiffness = roundTo(mass * omega0 * omega0, 3);
  const zeta = clampedBounce >= 0 ? 1 - clampedBounce : 1 / (1 + clampedBounce);
  const damping = roundTo(2 * zeta * Math.sqrt(stiffness * mass), 3);
  return { stiffness, damping, mass };
}

/**
 * Computes exact physical metrics, settle time (without dead flat tail), and cross-platform
 * SwiftUI / Jetpack Compose equivalents for any spring specification.
 */
export function computeSpringMetrics(
  spec: ToneSpringSpec,
  threshold = 0.005,
  initialVelocity = 0
): ToneSpringMetrics {
  const { stiffness: k, damping: c, mass: m } = spec;
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  const response = (2 * Math.PI) / omega0;
  const bounce = zeta <= 1 ? 1 - zeta : -(1 - 1 / zeta);

  let overshootPct = 0;
  if (zeta < 1) {
    overshootPct = Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta)) * 100;
  }

  // Scan at 1ms precision; require both displacement & normalized velocity to stay within
  // threshold across a 40ms lookahead window so zero-crossings during oscillation never cut early.
  const maxScanMs = 2000;
  const holdWindowMs = 40;
  let consecutiveSettled = 0;
  let settleMs = maxScanMs;

  for (let ms = 1; ms <= maxScanMs; ms += 1) {
    const { value, velocity } = solveSpringAt(spec, ms / 1000, initialVelocity);
    const dispErr = Math.abs(value - 1);
    const velErr = Math.abs(velocity) / omega0;
    if (dispErr <= threshold && velErr <= threshold * 1.5) {
      consecutiveSettled += 1;
      if (consecutiveSettled >= holdWindowMs) {
        settleMs = ms - holdWindowMs + 1;
        break;
      }
    } else {
      consecutiveSettled = 0;
    }
  }

  const roundedSettleMs = Math.max(80, Math.ceil(settleMs / 10) * 10);

  return {
    stiffness: k,
    damping: c,
    mass: m,
    omega0: roundTo(omega0, 4),
    dampingRatio: roundTo(zeta, 4),
    response: roundTo(response, 4),
    bounce: roundTo(bounce, 4),
    overshootPct: roundTo(overshootPct, 2),
    settleMs,
    roundedSettleMs,
    swiftui: {
      response: roundTo(response, 3),
      dampingFraction: roundTo(zeta, 3),
    },
    compose: {
      dampingRatio: roundTo(zeta, 3),
      stiffness: roundTo(k / m, 1),
    },
  };
}

/**
 * Generates a CSS `linear(...)` timing function sampled analytically across `[0, durationMs]`.
 * Defaults `durationMs` to the spring's exact `roundedSettleMs` to eliminate dead tails.
 */
export function sampleSpringLinear(
  spec: ToneSpringSpec,
  steps = 24,
  durationMs?: number,
  initialVelocity = 0
): string {
  const resolvedMs =
    durationMs ?? computeSpringMetrics(spec, 0.005, initialVelocity).roundedSettleMs;
  const totalSec = resolvedMs / 1000;
  const points: string[] = ["0"];
  for (let i = 1; i < steps; i += 1) {
    const t = (i / steps) * totalSec;
    const { value } = solveSpringAt(spec, t, initialVelocity);
    points.push(String(roundTo(value, 4)));
  }
  points.push("1");
  return `linear(${points.join(", ")})`;
}

/** Formats a cubic-bezier 4-tuple into CSS `cubic-bezier(x1, y1, x2, y2)`. */
export function formatCubicBezier(bezier: ToneCubicBezier): string {
  return `cubic-bezier(${bezier[0]}, ${bezier[1]}, ${bezier[2]}, ${bezier[3]})`;
}

/** Evaluates a CSS cubic-bezier curve at normalized time `u ∈ [0, 1]` via Newton-Raphson. */
export function evaluateCubicBezier(bezier: ToneCubicBezier, u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const [x1, y1, x2, y2] = bezier;
  const ax = 3 * x1 - 3 * x2 + 1;
  const bx = 3 * x2 - 6 * x1;
  const cx = 3 * x1;
  const ay = 3 * y1 - 3 * y2 + 1;
  const by = 3 * y2 - 6 * y1;
  const cy = 3 * y1;

  let t = u;
  for (let i = 0; i < 8; i += 1) {
    const x = ((ax * t + bx) * t + cx) * t - u;
    if (Math.abs(x) < 1e-6) break;
    const dx = (3 * ax * t + 2 * bx) * t + cx;
    if (Math.abs(dx) < 1e-6) break;
    t = Math.max(0, Math.min(1, t - x / dx));
  }
  return ((ay * t + by) * t + cy) * t;
}

const SPRINGS_SCHEMA = {
  snappy: { stiffness: 520, damping: 38, mass: 0.9 },
  tactile: { stiffness: 500, damping: 30, mass: 0.8 },
  fluid: { stiffness: 420, damping: 34, mass: 0.85 },
  gentle: { stiffness: 320, damping: 34, mass: 1.0 },
  pressRelease: { stiffness: 720, damping: 36, mass: 0.7 },
} as const satisfies Record<ToneSpringPresetId, ToneSpringSpec>;

const SPRING_METRICS_RESOLVED = {
  snappy: computeSpringMetrics(SPRINGS_SCHEMA.snappy),
  tactile: computeSpringMetrics(SPRINGS_SCHEMA.tactile),
  fluid: computeSpringMetrics(SPRINGS_SCHEMA.fluid),
  gentle: computeSpringMetrics(SPRINGS_SCHEMA.gentle),
  pressRelease: computeSpringMetrics(SPRINGS_SCHEMA.pressRelease),
} as const;

export const TONE_MOTION_SCHEMA = {
  durationsMs: {
    instant: 75,
    pressIn: 90,
    micro: 110,
    control: 160,
    pressOut: SPRING_METRICS_RESOLVED.pressRelease.roundedSettleMs,
    surface: 220,
    panel: 220,
    sheet: 300,
    spring: SPRING_METRICS_RESOLVED.fluid.roundedSettleMs,
    springSnappy: SPRING_METRICS_RESOLVED.snappy.roundedSettleMs,
    springTactile: SPRING_METRICS_RESOLVED.tactile.roundedSettleMs,
    springFluid: SPRING_METRICS_RESOLVED.fluid.roundedSettleMs,
    springGentle: SPRING_METRICS_RESOLVED.gentle.roundedSettleMs,
    roll: 440,
    pageExit: 120,
    pageEnter: 180,
    skeleton: 1600,
  },
  marqueeDurationSec: 34,
  pageTravelPx: 14,
  pressScale: {
    control: 0.98,
    icon: 0.95,
    card: 0.99,
  },
  easings: {
    /** Fast-out deceleration for entrances & state switches (~40% done by 16ms at 160ms). */
    out: [0.23, 1, 0.32, 1] as ToneCubicBezier,
    /** Accelerating exit curve for dialogs, popovers, collapses & page exits (zero lingering tail). */
    exit: [0.4, 0, 1, 1] as ToneCubicBezier,
    /** Crisp spatial exit curve for sliding drawers, sheets & dismissed toasts. */
    exitSpatial: [0.55, 0, 1, 0.45] as ToneCubicBezier,
    inOut: [0.77, 0, 0.175, 1] as ToneCubicBezier,
    drawer: [0.32, 0.72, 0, 1] as ToneCubicBezier,
    dialogSpring: [0.16, 1, 0.3, 1] as ToneCubicBezier,
    pressReleaseFallback: [0.22, 1.04, 0.36, 1] as ToneCubicBezier,
    springFallback: [0.16, 1, 0.3, 1] as ToneCubicBezier,
    springSnappyFallback: [0.22, 1.03, 0.36, 1] as ToneCubicBezier,
    springTactileFallback: [0.22, 1.08, 0.36, 1] as ToneCubicBezier,
    springSoftFallback: [0.19, 1, 0.22, 1] as ToneCubicBezier,
    /** Smooth ambient shimmer sweep curve for loading skeletons. */
    skeleton: [0.4, 0, 0.2, 1] as ToneCubicBezier,
  },
  springs: SPRINGS_SCHEMA,
} as const;

export const TONE_MOTION_RESOLVED = {
  metrics: SPRING_METRICS_RESOLVED,
  cssLinear: {
    spring: sampleSpringLinear(
      SPRINGS_SCHEMA.fluid,
      24,
      SPRING_METRICS_RESOLVED.fluid.roundedSettleMs
    ),
    springSnappy: sampleSpringLinear(
      SPRINGS_SCHEMA.snappy,
      24,
      SPRING_METRICS_RESOLVED.snappy.roundedSettleMs
    ),
    springTactile: sampleSpringLinear(
      SPRINGS_SCHEMA.tactile,
      24,
      SPRING_METRICS_RESOLVED.tactile.roundedSettleMs
    ),
    springSoft: sampleSpringLinear(
      SPRINGS_SCHEMA.gentle,
      24,
      SPRING_METRICS_RESOLVED.gentle.roundedSettleMs
    ),
    pressRelease: sampleSpringLinear(
      SPRINGS_SCHEMA.pressRelease,
      18,
      SPRING_METRICS_RESOLVED.pressRelease.roundedSettleMs
    ),
  },
} as const;
