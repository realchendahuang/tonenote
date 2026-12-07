"use client";

import {
  isToneLiquidOpticsRestricted,
  toneLiquidClamp,
  toneLiquidSmooth,
  toneLiquidSurfaceColorOf,
} from "./liquid-engine";
import { drawToneDomSnapshot } from "./liquid-snapshot";

/* ==========================================================================
 * Tone UI Liquid Glass — Full-Viewport Optical Sweep & Gather Wave Engine
 *   - `toneGatherPage` / `toneLeanPage`: one-shot viewport radial pull + chromatic ripple
 *     (Toast arrival ripple, deliberate tactile feedback)
 *   - `tonePullPage`: interactive drag-coupled viewport lean (Hero Slide-to-Explore)
 *   - `toneSweepPage`: single-pass WebGL2 full-viewport optical refraction wave
 *     * `look: "band"` — Light <-> Dark curved/radial luminous crest refracting old page
 *       into the live newly switched theme (never occluded by ViewTransition top-layer!)
 *     * `look: "wave"` — Hero center radial optical refraction wave across route/state swaps
 *   - Strictly SSR-safe, Idle 0-rAF, interruptible on pointerdown/wheel/keydown,
 *     and falls back synchronously on prefers-reduced-motion / missing WebGL2.
 * ========================================================================== */

export type TonePageSweepDirection = "top" | "bottom" | "left" | "right" | "center";
export type TonePageSweepLook = "band" | "wave";

export interface TonePageSweepPalette {
  a: [number, number, number];
  b: [number, number, number];
  c: [number, number, number];
  d: [number, number, number];
}

export const TONE_SWEEP_PALETTES: {
  readonly toDark: TonePageSweepPalette;
  readonly toLight: TonePageSweepPalette;
} = {
  /** Warm amber -> crimson -> violet -> deep indigo crest for Light -> Dark. */
  toDark: {
    a: [0.6845, 0.4668, 0.5485],
    b: [0.3523, 0.3275, 0.4449],
    c: [0.5, 0.5, 0.5],
    d: [0.8777, 0.2144, 0.525],
  },
  /** Cool arctic teal -> cyan -> sky -> cobalt crest for Dark -> Light. */
  toLight: {
    a: [0.2145, 0.5587, 0.8347],
    b: [0.258, 0.2285, 0.173],
    c: [0.5, 0.5, 0.5],
    d: [0.3511, 0.9302, 0.6401],
  },
};

export type ToneSweepPointInput = { x: number; y: number } | HTMLElement | null | undefined;

export interface TonePageGatherOptions {
  /** Focal point in viewport CSS px, or an element whose center is targeted. */
  point?: ToneSweepPointInput;
  /** Peak inward gather pull intensity (0..1, default 0.52). */
  strength?: number;
  /** Total animation duration in ms (default 760). */
  duration?: number;
  /** Emit an expanding colorless/chromatic optical ripple ring (default true). */
  ripple?: boolean;
  /** Chromatic R/B split in CSS px along the ripple edge (default 2.4). */
  rippleSplit?: number;
  /** Outer golden-angle spiral haze radius in CSS px (default 14). */
  haze?: number;
  /** Element kept excluded from viewport snapshot. */
  keep?: HTMLElement | null;
  /** Optional viewport Y clip line; pixels above this Y remain untouched. */
  above?: number;
}

export interface TonePagePullOptions {
  /** Focal point or element being dragged. */
  point?: ToneSweepPointInput;
  /** Element excluded from snapshot (e.g. the slide-to-confirm control itself). */
  keep?: HTMLElement | null;
  /** Peak gather pull at progress = 1 (default 0.22). */
  drag?: number;
  /** Nonlinear power curve on drag progress (default 2.6). */
  dragCurve?: number;
  /** Outer spiral haze radius in CSS px (default 14). */
  haze?: number;
}

export interface TonePagePullHandle {
  /** Update pull progress (0..1) and optional focal coordinates. */
  update: (progress: number, point?: { x: number; y: number }) => void;
  /** Smoothly relax pull back to 0 and tear down overlay. */
  release: (settleMs?: number) => void;
  /** Immediately tear down overlay and free GPU resources. */
  dispose: () => void;
}

export interface TonePageSweepOptions {
  /** Visual choreography mode (`"band"` for Light<->Dark theme sweep, `"wave"` for radial refraction). */
  look?: TonePageSweepLook;
  /** Sweep launch origin (`"top"` default for `"band"`, `"center"` default for `"wave"`). */
  from?: TonePageSweepDirection;
  /** Optional focal point or trigger element (e.g. theme button or hero slide). */
  point?: ToneSweepPointInput;
  /** Optional trigger element excluded from snapshot. */
  keep?: HTMLElement | null;
  /** Polarity hint that selects the calibrated cosine palette when `palette` is omitted. */
  direction?: "toDark" | "toLight";
  /** Override cosine iridescence palette. */
  palette?: TonePageSweepPalette;
  /** Pre-sweep gather buildup in ms (default 160 for band, 0 for wave). */
  gather?: number;
  /** Main sweep travel duration in ms (default 1250 for band, 1000 for wave). */
  run?: number;
  /** Parabolic crest bow curvature for `"band"` (default 0.12). */
  curve?: number;
  /** Band crest opacity multiplier (default 1.05). */
  alpha?: number;
  /** Band crest brightness multiplier (default 1.15). */
  brightness?: number;
  /** Band color-richness exponent (default 1.15). */
  dim?: number;
  /** Optical swell strength along wave front (default 0.16). */
  swell?: number;
  /** Soft dissolve feather half-width multiplier (default 1.2). */
  soft?: number;
  /** Subtle radial vignette dim away from trigger point (default 0.09). */
  dusk?: number;
  /** Optical front crest width in CSS px for `"wave"` (default 34). */
  edge?: number;
  /** Subtle iridescent sheen along `"wave"` front (default 0.16). */
  tones?: number;
  /** Finish in-flight CSS transitions synchronously after `change()` (default true). */
  flushTransitions?: boolean;
  /** Optional callback once the sweep settles or aborts cleanly. */
  onFinish?: () => void;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function resolveSweepPoint(input: ToneSweepPointInput): { x: number; y: number } {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  if (!input) return { x: vw * 0.5, y: vh * 0.5 };
  if ("x" in input && "y" in input && typeof input.x === "number" && typeof input.y === "number") {
    return { x: input.x, y: input.y };
  }
  if (typeof (input as HTMLElement).getBoundingClientRect === "function") {
    const r = (input as HTMLElement).getBoundingClientRect();
    if (r.width > 0 || r.height > 0) {
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
  }
  return { x: vw * 0.5, y: vh * 0.5 };
}

/**
 * Synchronously finishes in-flight `CSSTransition` animations so snapshots and live theme
 * polarity flips never catch half-interpolated mid-gray colors.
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

/* ── Shared WebGL2 Shaders for Gather / Band / Wave Overlays ──────────────── */

const QUAD_VS = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const GATHER_FS = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform vec2 uPoint;
uniform float uGather;
uniform float uHaze;
uniform float uAbove;
uniform vec4 uRipple; // (radiusPx, strength, splitPx, wakePx)
uniform vec4 uKeepRect; // (cx, cy, hx, hy) in device px; z <= 0 disables cutout
uniform vec2 uKeepShape; // (radiusPx, featherPx) in device px
uniform float uAlpha;
out vec4 outColor;

vec3 samplePage(vec2 px, float lod) {
  vec2 uv = clamp(vec2(px.x / uSize.x, 1.0 - px.y / uSize.y), vec2(0.0005), vec2(0.9995));
  return textureLod(uTex, uv, lod).rgb;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  if (uAbove > 0.0 && px.y < uAbove) {
    outColor = vec4(0.0);
    return;
  }

  // Rounded-rect SDF cutout keeping live interactive control (e.g. ToneSlideToConfirm) 100% visible
  float keepMask = 1.0;
  if (uKeepRect.z > 0.5 && uKeepRect.w > 0.5) {
    vec2 q = abs(px - uKeepRect.xy) - uKeepRect.zw + uKeepShape.x;
    float dKeep = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepShape.x;
    keepMask = smoothstep(0.0, max(uKeepShape.y, 1.0), dKeep);
    if (keepMask <= 0.001) {
      outColor = vec4(0.0);
      return;
    }
  }

  vec2 d = px - uPoint;
  float dist = length(d);
  vec2 dir = dist > 1e-3 ? d / dist : vec2(0.0, 1.0);
  float span = max(uSize.x, uSize.y);

  // Inward liquid lens gather
  vec2 gatherMove = d * uGather * 0.16 * exp(-dist / (0.45 * span));

  // Expanding colorless/chromatic ripple ring (crest 22px, trough 8px, wake 14px)
  float rippleDisp = 0.0;
  float split = 0.0;
  float ringGlow = 0.0;
  if (uRipple.y > 1e-4) {
    float delta = dist - uRipple.x;
    float crest = exp(-(delta * delta) / (2.0 * 22.0 * 22.0));
    float trough = exp(-((delta + 24.0) * (delta + 24.0)) / (2.0 * 11.0 * 11.0));
    float wake = exp(-((delta + 44.0) * (delta + 44.0)) / (2.0 * max(uRipple.w, 6.0) * max(uRipple.w, 6.0)));
    rippleDisp = (crest * 22.0 - trough * 8.0 + wake * 4.0) * uRipple.y;
    split = uRipple.z * crest * uRipple.y;
    ringGlow = crest * 0.08 * uRipple.y;
  }

  vec2 target = px + gatherMove - dir * rippleDisp;

  // 16-tap golden-angle spiral haze outside 48px focal ring
  float hazeMix = smoothstep(48.0, 48.0 + 0.22 * span, dist) * clamp(uGather * 1.4, 0.0, 1.0);
  float sigma = uHaze * hazeMix;

  vec3 col;
  if (sigma > 0.45) {
    float lod = max(log2(max(sigma * 0.65, 1.0)), 0.0);
    vec3 sum = vec3(0.0);
    float total = 0.0;
    for (int i = 0; i < 16; i++) {
      float fi = float(i) + 0.5;
      float r = sqrt(fi / 16.0) * 2.1 * sigma;
      float a = fi * 2.39996323;
      float w = exp(-0.5 * r * r / (sigma * sigma));
      sum += samplePage(target + r * vec2(cos(a), sin(a)), lod) * w;
      total += w;
    }
    col = sum / max(total, 1e-4);
  } else if (split > 0.12) {
    col = vec3(
      samplePage(target + dir * split, 0.0).r,
      samplePage(target, 0.0).g,
      samplePage(target - dir * split, 0.0).b
    );
  } else {
    col = samplePage(target, 0.0);
  }

  float finalA = uAlpha * keepMask;
  col = clamp(col + vec3(ringGlow), 0.0, 1.0);
  outColor = vec4(col * finalA, finalA);
}
`;

/**
 * Single-pass Light <-> Dark curved/radial luminous crest shader.
 * Renders the pre-switch old-theme snapshot ahead of the sweeping crest with genuine optical
 * lens bending + subtle chromatic dispersion, paints the iridescent Gaussian light ridge right
 * across the seam, and smoothly feathers alpha -> 0 behind the crest to unveil the live new theme.
 */
const BAND_FS = `#version 300 es
precision highp float;
uniform sampler2D uOldTex;
uniform vec2 uSize;
uniform vec2 uPoint;
uniform float uProgress;   // normalized travel along axis (-0.2 .. 1.32)
uniform float uGather;     // brief pre-sweep inward lens pull (0..1)
uniform float uMode;       // 0=top, 1=bottom, 2=left, 3=right, 4=center
uniform float uCurve;
uniform float uAlpha;
uniform float uBrightness;
uniform float uDim;
uniform float uSwell;
uniform float uSoft;
uniform float uDusk;
uniform float uFade;       // crest glow fade envelope (0..1)
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;
out vec4 outColor;

vec3 sampleOld(vec2 px, float lod) {
  vec2 uv = clamp(vec2(px.x / uSize.x, 1.0 - px.y / uSize.y), vec2(0.0005), vec2(0.9995));
  return textureLod(uOldTex, uv, lod).rgb;
}

vec3 cosinePalette(float t) {
  return clamp(uPalA + uPalB * cos(6.2831853 * (uPalC * t + uPalD)), 0.0, 1.0);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 uv = px / uSize;
  float span = max(uSize.x, uSize.y);

  float distToFront = 0.0;
  float along = 0.5;
  vec2 bendDir = vec2(0.0, 1.0);

  if (uMode < 0.5) {
    float bow = (uv.x - 0.5) * (uv.x - 0.5) * 4.0 * uCurve;
    distToFront = uv.y - (uProgress - bow);
    along = uv.x;
    bendDir = normalize(vec2((uv.x - 0.5) * 2.0 * uCurve, 1.0));
  } else if (uMode < 1.5) {
    float bow = (uv.x - 0.5) * (uv.x - 0.5) * 4.0 * uCurve;
    distToFront = (1.0 - uv.y) - (uProgress - bow);
    along = uv.x;
    bendDir = normalize(vec2((uv.x - 0.5) * 2.0 * uCurve, -1.0));
  } else if (uMode < 2.5) {
    float bow = (uv.y - 0.5) * (uv.y - 0.5) * 4.0 * uCurve;
    distToFront = uv.x - (uProgress - bow);
    along = uv.y;
    bendDir = normalize(vec2(1.0, (uv.y - 0.5) * 2.0 * uCurve));
  } else if (uMode < 3.5) {
    float bow = (uv.y - 0.5) * (uv.y - 0.5) * 4.0 * uCurve;
    distToFront = (1.0 - uv.x) - (uProgress - bow);
    along = uv.y;
    bendDir = normalize(vec2(-1.0, (uv.y - 0.5) * 2.0 * uCurve));
  } else {
    vec2 d = px - uPoint;
    float r = length(d);
    float maxR = length(uSize);
    distToFront = r / max(maxR, 1.0) - uProgress;
    along = fract(atan(d.y, d.x) / 6.2831853 + 0.5);
    bendDir = r > 1e-3 ? d / r : vec2(0.0, 1.0);
  }

  float feather = max(0.055, 0.085 * uSoft);
  float oldMask = smoothstep(-feather, feather * 0.72, distToFront);

  // Parabolic / radial Gaussian optical crest
  float core = exp(-distToFront * distToFront * 120.0);
  float halo = exp(-distToFront * distToFront * 28.0);
  float wide = exp(-distToFront * distToFront * 10.5);

  // Physical liquid refraction on the old page along the sweeping wave crest + pre-sweep gather
  vec2 fromPt = px - uPoint;
  float ptDist = length(fromPt);
  vec2 gatherMove = fromPt * uGather * 0.14 * exp(-ptDist / (0.45 * span));
  float wavePush = halo * span * 0.032 * (1.0 + uSwell * 2.4);
  float split = halo * (2.6 + span * 0.0022);
  float lod = halo * 1.45;
  vec2 sampleAt = px + gatherMove - bendDir * wavePush;

  vec3 oldCol = vec3(
    sampleOld(sampleAt + bendDir * split, lod).r,
    sampleOld(sampleAt, lod).g,
    sampleOld(sampleAt - bendDir * split, lod).b
  );

  // Subtle radial dusk vignette away from toggle button while transitioning
  float duskAmt = clamp(ptDist / max(span, 1.0) * 1.25, 0.0, 1.0) * uDusk * uFade;
  oldCol *= 1.0 - duskAmt;

  // Cosine-palette iridescent specular ridge right on the dissolving seam
  float palT = clamp(along * 0.72 + distToFront * 1.85 + 0.22, 0.0, 1.0);
  vec3 prism = pow(cosinePalette(palT), vec3(uDim));
  vec3 crestCol = mix(prism, vec3(1.0), core * 0.62) * uBrightness;
  float crestAlpha = clamp((wide * 0.28 + halo * 0.54 + core * 0.68) * uAlpha * uFade, 0.0, 0.96);

  // Premultiplied compositing: old page (feathered out behind wave) + glowing crest overlay
  vec3 basePremul = oldCol * oldMask;
  vec3 finalPremul = crestCol * crestAlpha + basePremul * (1.0 - crestAlpha * 0.62);
  float finalAlpha = clamp(crestAlpha + oldMask * (1.0 - crestAlpha * 0.62), 0.0, 1.0);

  outColor = vec4(clamp(finalPremul, 0.0, 1.0), finalAlpha);
}
`;

const WAVE_FS = `#version 300 es
precision highp float;
uniform sampler2D uOldTex;
uniform vec2 uSize;
uniform vec2 uOrigin;
uniform float uRadius;
uniform float uEdge;
uniform float uSwell;
uniform float uTones;
uniform float uFade;
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;
out vec4 outColor;

vec3 sampleOld(vec2 px, float lod) {
  vec2 uv = clamp(vec2(px.x / uSize.x, 1.0 - px.y / uSize.y), vec2(0.0005), vec2(0.9995));
  return textureLod(uOldTex, uv, lod).rgb;
}

vec3 cosinePalette(float t) {
  return clamp(uPalA + uPalB * cos(6.2831853 * (uPalC * t + uPalD)), 0.0, 1.0);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 d = px - uOrigin;
  float dist = length(d);
  vec2 dir = dist > 1e-3 ? d / dist : vec2(0.0, 1.0);

  float edge = max(uEdge, 8.0);
  float delta = dist - uRadius;

  // Behind the expanding optical front: reveal the live new page cleanly
  float oldMask = smoothstep(-edge * 1.35, edge * 0.95, delta);
  float ring = exp(-(delta * delta) / (2.0 * edge * edge * 0.55));
  float rimSharp = exp(-(delta * delta) / (2.0 * edge * edge * 0.14));

  // Optical radial displacement + dispersion across wave crest
  float disp = ring * edge * (1.1 + uSwell * 2.2);
  float split = ring * (2.8 + edge * 0.08);
  float lod = ring * 1.65;
  vec2 bendPt = px - dir * disp;

  vec3 col = vec3(
    sampleOld(bendPt + dir * split, lod).r,
    sampleOld(bendPt, lod).g,
    sampleOld(bendPt - dir * split, lod).b
  );

  // Subtle iridescent luminous crest along refractive rim
  float angleT = fract(atan(d.y, d.x) / 6.2831853 + 0.5);
  vec3 sheen = mix(cosinePalette(angleT * 0.8 + 0.15), vec3(1.0), 0.55);
  col = mix(col, clamp(col + sheen * (0.45 + uTones), 0.0, 1.0), rimSharp * (0.42 + uTones));

  float a = clamp((oldMask + rimSharp * 0.58 * (1.0 - oldMask)) * uFade, 0.0, 1.0);
  outColor = vec4(col * a, a);
}
`;

interface GlOverlay {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  tex: WebGLTexture | null;
  dispose: () => void;
}

function createGlOverlay(
  fragmentSource: string,
  zIndex: number,
  attrName: string
): GlOverlay | null {
  if (typeof document === "undefined" || typeof window === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("data-tone-glass-skip", "");
  canvas.setAttribute(attrName, "true");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: String(zIndex),
  });

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, QUAD_VS);
  const fs = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (program) gl.deleteProgram(program);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(program);

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.max(2, Math.round(window.innerWidth * dpr));
  canvas.height = Math.max(2, Math.round(window.innerHeight * dpr));
  gl.viewport(0, 0, canvas.width, canvas.height);

  let disposed = false;
  let tex: WebGLTexture | null = null;

  const overlay: GlOverlay = {
    canvas,
    gl,
    program,
    get tex() {
      return tex;
    },
    set tex(next: WebGLTexture | null) {
      tex = next;
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      try {
        if (tex) gl.deleteTexture(tex);
        if (buf) gl.deleteBuffer(buf);
        gl.deleteProgram(program);
      } catch {
        // Context may already be lost.
      }
      canvas.remove();
    },
  };
  return overlay;
}

function captureViewportTexture(
  overlay: GlOverlay,
  keep?: HTMLElement | null
): { w: number; h: number; dpr: number } | null {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const cw = Math.max(2, Math.round(vw * dpr));
  const ch = Math.max(2, Math.round(vh * dpr));

  const snap = document.createElement("canvas");
  snap.width = cw;
  snap.height = ch;
  const ctx = snap.getContext("2d");
  if (!ctx) return null;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = toneLiquidSurfaceColorOf(document.body);
  ctx.fillRect(0, 0, vw, vh);

  drawToneDomSnapshot(ctx, document.body, {
    origin: { left: 0, top: 0 },
    region: { left: 0, top: 0, right: vw, bottom: vh },
    pinnedIn: { left: 0, top: 0, right: vw, bottom: vh },
    maxNodes: 2400,
    includeGlassCanvases: true,
    skip: (el) =>
      el === keep ||
      el === overlay.canvas ||
      el.hasAttribute("data-tone-glass-gather") ||
      el.hasAttribute("data-tone-sweep-band"),
  });

  const { gl } = overlay;
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, snap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  overlay.tex = tex;
  return { w: cw, h: ch, dpr };
}

function measureKeepCutout(
  keep: HTMLElement | null | undefined,
  dpr: number
): { cx: number; cy: number; hx: number; hy: number; r: number; feather: number } {
  if (!keep || !keep.isConnected) {
    return { cx: 0, cy: 0, hx: 0, hy: 0, r: 0, feather: 1 };
  }
  const rect = keep.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return { cx: 0, cy: 0, hx: 0, hy: 0, r: 0, feather: 1 };
  }
  const padX = 28;
  const padY = 24;
  const hx = (rect.width * 0.5 + padX) * dpr;
  const hy = (rect.height * 0.5 + padY) * dpr;
  const rawRad = window.getComputedStyle(keep).borderTopLeftRadius;
  const parsed = rawRad.endsWith("%")
    ? (Math.min(rect.width, rect.height) * (parseFloat(rawRad) || 0)) / 100
    : parseFloat(rawRad) || 0;
  const r = Math.min(hx, hy, (parsed + padY) * dpr);
  return {
    cx: (rect.left + rect.width * 0.5) * dpr,
    cy: (rect.top + rect.height * 0.5) * dpr,
    hx,
    hy,
    r,
    feather: 12 * dpr,
  };
}

/* ── Active Session Arbitrators (Never Stack Overlays) ────────────────────── */

let activeGatherAbort: (() => void) | null = null;
let activeSweepAbort: (() => void) | null = null;

/**
 * Emits a brief WebGL2 viewport lens pull + optional expanding chromatic optical ripple
 * radiating from `point` (ideal for Toast arrival ripples or tactile confirmations).
 * Returns a cleanup/abort function (no-op on reduced motion or missing WebGL2).
 */
export function toneGatherPage(options: TonePageGatherOptions = {}): () => void {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    document.hidden ||
    prefersReducedMotion() ||
    isToneLiquidOpticsRestricted()
  ) {
    return () => {};
  }

  activeGatherAbort?.();

  const overlay = createGlOverlay(GATHER_FS, 2147482999, "data-tone-glass-gather");
  if (!overlay) return () => {};

  const cap = captureViewportTexture(overlay, options.keep);
  if (!cap) {
    overlay.dispose();
    return () => {};
  }

  document.body.appendChild(overlay.canvas);
  const { gl, program } = overlay;
  const pt = resolveSweepPoint(options.point);
  const strength = toneLiquidClamp(options.strength ?? 0.45, 0, 1);
  const duration = Math.max(180, options.duration ?? 760);
  const ripple = options.ripple !== false;
  const rippleSplit = Math.max(0, options.rippleSplit ?? 2.4) * cap.dpr;
  const haze = Math.max(0, options.haze ?? 14) * cap.dpr;
  const above = (options.above ?? 0) * cap.dpr;

  const uTex = gl.getUniformLocation(program, "uTex");
  const uSize = gl.getUniformLocation(program, "uSize");
  const uPoint = gl.getUniformLocation(program, "uPoint");
  const uGather = gl.getUniformLocation(program, "uGather");
  const uHaze = gl.getUniformLocation(program, "uHaze");
  const uAbove = gl.getUniformLocation(program, "uAbove");
  const uRipple = gl.getUniformLocation(program, "uRipple");
  const uKeepRect = gl.getUniformLocation(program, "uKeepRect");
  const uKeepShape = gl.getUniformLocation(program, "uKeepShape");
  const uAlpha = gl.getUniformLocation(program, "uAlpha");

  const pxPointX = pt.x * cap.dpr;
  const pxPointY = pt.y * cap.dpr;
  const maxDist =
    Math.hypot(Math.max(pxPointX, cap.w - pxPointX), Math.max(pxPointY, cap.h - pxPointY)) +
    64 * cap.dpr;

  let raf = 0;
  let dead = false;
  const start = performance.now();

  const stop = () => {
    if (dead) return;
    dead = true;
    window.cancelAnimationFrame(raf);
    overlay.dispose();
    if (activeGatherAbort === stop) activeGatherAbort = null;
  };
  activeGatherAbort = stop;

  const tick = (now: number) => {
    if (dead) return;
    const t = toneLiquidClamp((now - start) / duration);
    if (t >= 1) {
      stop();
      return;
    }

    const gatherEnv = Math.sin(Math.pow(t, 0.55) * Math.PI) * (1 - t * 0.45);
    const ripProg = 1 - Math.pow(1 - t, 2.15);
    const ripRadius = ripProg * maxDist;
    const ripStrength = ripple ? Math.sin(t * Math.PI) * (1 - t * 0.35) * 0.95 : 0;
    const alpha = toneLiquidSmooth(0, 0.06, t) * (1 - toneLiquidSmooth(0.76, 1, t));

    const keepCut = measureKeepCutout(options.keep, cap.dpr);
    gl.viewport(0, 0, cap.w, cap.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1i(uTex, 0);
    gl.uniform2f(uSize, cap.w, cap.h);
    gl.uniform2f(uPoint, pxPointX, pxPointY);
    gl.uniform1f(uGather, strength * gatherEnv);
    gl.uniform1f(uHaze, haze);
    gl.uniform1f(uAbove, above);
    gl.uniform4f(uRipple, ripRadius, ripStrength, rippleSplit, 14 * cap.dpr);
    gl.uniform4f(uKeepRect, keepCut.cx, keepCut.cy, keepCut.hx, keepCut.hy);
    gl.uniform2f(uKeepShape, keepCut.r, keepCut.feather);
    gl.uniform1f(uAlpha, alpha);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    raf = window.requestAnimationFrame(tick);
  };

  raf = window.requestAnimationFrame(tick);
  return stop;
}

/** Alias for `toneGatherPage` with ripple disabled by default (pure inward lean). */
export function toneLeanPage(options: TonePageGatherOptions = {}): () => void {
  return toneGatherPage({ ripple: false, ...options });
}

/**
 * Interactive drag-coupled viewport gather handle (e.g. Hero `ToneSlideToConfirm` leaning
 * the surrounding page inward as the user drags toward confirmation).
 */
export function tonePullPage(options: TonePagePullOptions = {}): TonePagePullHandle {
  const noop: TonePagePullHandle = {
    update: () => {},
    release: () => {},
    dispose: () => {},
  };
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    document.hidden ||
    prefersReducedMotion() ||
    isToneLiquidOpticsRestricted()
  ) {
    return noop;
  }

  let overlay: GlOverlay | null = null;
  let cap: { w: number; h: number; dpr: number } | null = null;
  let locs: {
    uTex: WebGLUniformLocation | null;
    uSize: WebGLUniformLocation | null;
    uPoint: WebGLUniformLocation | null;
    uGather: WebGLUniformLocation | null;
    uHaze: WebGLUniformLocation | null;
    uAbove: WebGLUniformLocation | null;
    uRipple: WebGLUniformLocation | null;
    uKeepRect: WebGLUniformLocation | null;
    uKeepShape: WebGLUniformLocation | null;
    uAlpha: WebGLUniformLocation | null;
  } | null = null;

  let current = 0;
  let pt = resolveSweepPoint(options.point);
  let releaseRaf = 0;
  let disposed = false;

  const dragPeak = toneLiquidClamp(options.drag ?? 0.22, 0, 0.85);
  const dragCurve = Math.max(0.5, options.dragCurve ?? 2.6);
  const hazePx = Math.max(0, options.haze ?? 14);

  const ensureMounted = (): boolean => {
    if (disposed) return false;
    if (overlay && cap && locs) return true;
    overlay = createGlOverlay(GATHER_FS, 2147482998, "data-tone-glass-gather");
    if (!overlay) return false;
    cap = captureViewportTexture(overlay, options.keep);
    if (!cap) {
      overlay.dispose();
      overlay = null;
      return false;
    }
    document.body.appendChild(overlay.canvas);
    const { gl, program } = overlay;
    locs = {
      uTex: gl.getUniformLocation(program, "uTex"),
      uSize: gl.getUniformLocation(program, "uSize"),
      uPoint: gl.getUniformLocation(program, "uPoint"),
      uGather: gl.getUniformLocation(program, "uGather"),
      uHaze: gl.getUniformLocation(program, "uHaze"),
      uAbove: gl.getUniformLocation(program, "uAbove"),
      uRipple: gl.getUniformLocation(program, "uRipple"),
      uKeepRect: gl.getUniformLocation(program, "uKeepRect"),
      uKeepShape: gl.getUniformLocation(program, "uKeepShape"),
      uAlpha: gl.getUniformLocation(program, "uAlpha"),
    };
    return true;
  };

  const render = (p: number) => {
    if (!overlay || !cap || !locs) return;
    const { gl } = overlay;
    const curved = Math.pow(toneLiquidClamp(p), dragCurve);
    const gatherAmt = dragPeak * curved;
    const alpha = toneLiquidSmooth(0.01, 0.14, p);
    const keepCut = measureKeepCutout(options.keep, cap.dpr);
    gl.viewport(0, 0, cap.w, cap.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1i(locs.uTex, 0);
    gl.uniform2f(locs.uSize, cap.w, cap.h);
    gl.uniform2f(locs.uPoint, pt.x * cap.dpr, pt.y * cap.dpr);
    gl.uniform1f(locs.uGather, gatherAmt);
    gl.uniform1f(locs.uHaze, hazePx * cap.dpr);
    gl.uniform1f(locs.uAbove, 0);
    gl.uniform4f(locs.uRipple, 0, 0, 0, 0);
    gl.uniform4f(locs.uKeepRect, keepCut.cx, keepCut.cy, keepCut.hx, keepCut.hy);
    gl.uniform2f(locs.uKeepShape, keepCut.r, keepCut.feather);
    gl.uniform1f(locs.uAlpha, alpha);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    window.cancelAnimationFrame(releaseRaf);
    overlay?.dispose();
    overlay = null;
    cap = null;
    locs = null;
  };

  return {
    update: (progress, nextPoint) => {
      if (disposed) return;
      window.cancelAnimationFrame(releaseRaf);
      if (nextPoint) pt = nextPoint;
      else if (options.point instanceof Element) pt = resolveSweepPoint(options.point);
      const clamped = toneLiquidClamp(progress);
      current = clamped;
      if (clamped <= 0.01 && !overlay) return;
      if (!ensureMounted()) return;
      render(clamped);
    },
    release: (settleMs = 280) => {
      if (disposed || !overlay) {
        dispose();
        return;
      }
      const from = current;
      if (from <= 0.01) {
        dispose();
        return;
      }
      const t0 = performance.now();
      const dur = Math.max(80, settleMs);
      const step = (now: number) => {
        if (disposed) return;
        const k = toneLiquidClamp((now - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        const val = from * (1 - eased);
        current = val;
        if (k >= 1 || val <= 0.005) {
          dispose();
          return;
        }
        render(val);
        releaseRaf = window.requestAnimationFrame(step);
      };
      releaseRaf = window.requestAnimationFrame(step);
    },
    dispose,
  };
}

function modeNumberOf(from: TonePageSweepDirection): number {
  switch (from) {
    case "top":
      return 0;
    case "bottom":
      return 1;
    case "left":
      return 2;
    case "right":
      return 3;
    case "center":
      return 4;
  }
}

/**
 * Orchestrates a full-viewport WebGL2 optical sweep around a DOM / theme / route mutation.
 * - `look: "band"`: Curved or radial luminous iridescent crest refracting the old page into
 *   the newly switched theme underneath (calibrated for Light <-> Dark theme toggles).
 * - `look: "wave"`: Radial expanding WebGL2 optical refraction & dispersion front revealing
 *   the newly rendered route or state (calibrated for Hero Slide-to-Explore).
 *
 * Returns `true` when the optical sweep took ownership of calling `change()`, or `false`
 * when degraded (in which case `change()` has already been invoked synchronously).
 */
export function toneSweepPage(
  change: () => void | Promise<void>,
  options: TonePageSweepOptions = {}
): boolean {
  const runSyncFallback = () => {
    void change();
    if (options.flushTransitions !== false) flushToneCssTransitions();
    options.onFinish?.();
    return false;
  };

  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    document.hidden ||
    prefersReducedMotion() ||
    isToneLiquidOpticsRestricted()
  ) {
    return runSyncFallback();
  }

  activeSweepAbort?.();

  const look: TonePageSweepLook = options.look ?? "band";
  const from: TonePageSweepDirection = options.from ?? (look === "wave" ? "center" : "top");
  const pt = resolveSweepPoint(options.point ?? options.keep);
  const keep = options.keep ?? null;
  const palette: TonePageSweepPalette =
    options.palette ??
    (options.direction === "toLight" ? TONE_SWEEP_PALETTES.toLight : TONE_SWEEP_PALETTES.toDark);
  const flushTransitions = options.flushTransitions !== false;

  const fsSource = look === "wave" ? WAVE_FS : BAND_FS;
  const overlay = createGlOverlay(fsSource, 2147483646, "data-tone-sweep-band");
  if (!overlay) return runSyncFallback();

  const cap = captureViewportTexture(overlay, null);
  if (!cap) {
    overlay.dispose();
    return runSyncFallback();
  }

  document.body.appendChild(overlay.canvas);
  document.documentElement.setAttribute("data-tone-sweep", look);
  if (keep) keep.setAttribute("data-tone-sweep-keep", "true");

  const { gl, program } = overlay;
  const ox = pt.x * cap.dpr;
  const oy = pt.y * cap.dpr;
  let raf = 0;
  let dead = false;
  let listening = false;

  const cleanup = () => {
    if (dead) return;
    dead = true;
    window.cancelAnimationFrame(raf);
    if (listening) {
      window.removeEventListener("pointerdown", onInterrupt, true);
      window.removeEventListener("wheel", onInterrupt, true);
      window.removeEventListener("keydown", onInterrupt, true);
      document.removeEventListener("visibilitychange", onVis);
    }
    overlay.dispose();
    document.documentElement.removeAttribute("data-tone-sweep");
    if (keep) keep.removeAttribute("data-tone-sweep-keep");
    if (activeSweepAbort === cleanup) activeSweepAbort = null;
    options.onFinish?.();
  };

  const onInterrupt = () => cleanup();
  const onVis = () => {
    if (document.hidden) cleanup();
  };
  activeSweepAbort = cleanup;

  const attachInterrupts = () => {
    window.setTimeout(() => {
      if (dead) return;
      listening = true;
      window.addEventListener("pointerdown", onInterrupt, { capture: true, passive: true });
      window.addEventListener("wheel", onInterrupt, { capture: true, passive: true });
      window.addEventListener("keydown", onInterrupt, { capture: true, passive: true });
      document.addEventListener("visibilitychange", onVis);
    }, 60);
  };

  if (look === "wave") {
    const uOldTex = gl.getUniformLocation(program, "uOldTex");
    const uSize = gl.getUniformLocation(program, "uSize");
    const uOrigin = gl.getUniformLocation(program, "uOrigin");
    const uRadius = gl.getUniformLocation(program, "uRadius");
    const uEdge = gl.getUniformLocation(program, "uEdge");
    const uSwell = gl.getUniformLocation(program, "uSwell");
    const uTones = gl.getUniformLocation(program, "uTones");
    const uFade = gl.getUniformLocation(program, "uFade");
    const uPalA = gl.getUniformLocation(program, "uPalA");
    const uPalB = gl.getUniformLocation(program, "uPalB");
    const uPalC = gl.getUniformLocation(program, "uPalC");
    const uPalD = gl.getUniformLocation(program, "uPalD");

    const maxR = Math.hypot(Math.max(ox, cap.w - ox), Math.max(oy, cap.h - oy)) + 96 * cap.dpr;
    const edgePx = Math.max(12, options.edge ?? 34) * cap.dpr;
    const swell = options.swell ?? 0.16;
    const tones = options.tones ?? 0.16;
    const runMs = Math.max(360, options.run ?? 1000);

    const renderWave = (radius: number, fade: number) => {
      gl.viewport(0, 0, cap.w, cap.h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1i(uOldTex, 0);
      gl.uniform2f(uSize, cap.w, cap.h);
      gl.uniform2f(uOrigin, ox, oy);
      gl.uniform1f(uRadius, radius);
      gl.uniform1f(uEdge, edgePx);
      gl.uniform1f(uSwell, swell);
      gl.uniform1f(uTones, tones);
      gl.uniform1f(uFade, fade);
      gl.uniform3fv(uPalA, palette.a);
      gl.uniform3fv(uPalB, palette.b);
      gl.uniform3fv(uPalC, palette.c);
      gl.uniform3fv(uPalD, palette.d);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    renderWave(-edgePx * 2, 1);

    const launch = () => {
      if (dead) return;
      if (flushTransitions) flushToneCssTransitions();
      attachInterrupts();
      const t0 = performance.now();
      const tick = (now: number) => {
        if (dead) return;
        const p = toneLiquidClamp((now - t0) / runMs);
        if (p >= 1) {
          cleanup();
          return;
        }
        const eased = 1 - Math.pow(1 - p, 2.35);
        const radius = -edgePx + eased * (maxR + edgePx * 2);
        const fade = 1 - toneLiquidSmooth(0.86, 1, p);
        renderWave(radius, fade);
        raf = window.requestAnimationFrame(tick);
      };
      raf = window.requestAnimationFrame(tick);
    };

    try {
      const res = change();
      if (res && typeof (res as Promise<void>).then === "function") {
        void (res as Promise<void>).then(launch, launch);
      } else {
        window.requestAnimationFrame(launch);
      }
    } catch {
      cleanup();
    }
    return true;
  }

  /* ── Mode B: `look: "band"` — Single-Pass Optical Band Crest + Live Reveal ── */
  const uOldTex = gl.getUniformLocation(program, "uOldTex");
  const uSize = gl.getUniformLocation(program, "uSize");
  const uPoint = gl.getUniformLocation(program, "uPoint");
  const uProgress = gl.getUniformLocation(program, "uProgress");
  const uGather = gl.getUniformLocation(program, "uGather");
  const uMode = gl.getUniformLocation(program, "uMode");
  const uCurve = gl.getUniformLocation(program, "uCurve");
  const uAlpha = gl.getUniformLocation(program, "uAlpha");
  const uBrightness = gl.getUniformLocation(program, "uBrightness");
  const uDim = gl.getUniformLocation(program, "uDim");
  const uSwell = gl.getUniformLocation(program, "uSwell");
  const uSoft = gl.getUniformLocation(program, "uSoft");
  const uDusk = gl.getUniformLocation(program, "uDusk");
  const uFade = gl.getUniformLocation(program, "uFade");
  const uPalA = gl.getUniformLocation(program, "uPalA");
  const uPalB = gl.getUniformLocation(program, "uPalB");
  const uPalC = gl.getUniformLocation(program, "uPalC");
  const uPalD = gl.getUniformLocation(program, "uPalD");

  const gatherMs = Math.max(0, options.gather ?? 160);
  const runMs = Math.max(420, options.run ?? 1250);
  const totalMs = gatherMs + runMs;
  const curve = options.curve ?? 0.12;
  const alpha = options.alpha ?? 1.05;
  const brightness = options.brightness ?? 1.15;
  const dim = options.dim ?? 1.15;
  const swell = options.swell ?? 0.16;
  const soft = options.soft ?? 1.2;
  const dusk = options.dusk ?? 0.09;
  const modeNum = modeNumberOf(from);

  const renderBand = (travel: number, gatherVal: number, glowFade: number) => {
    gl.viewport(0, 0, cap.w, cap.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1i(uOldTex, 0);
    gl.uniform2f(uSize, cap.w, cap.h);
    gl.uniform2f(uPoint, ox, oy);
    gl.uniform1f(uProgress, travel);
    gl.uniform1f(uGather, gatherVal);
    gl.uniform1f(uMode, modeNum);
    gl.uniform1f(uCurve, curve);
    gl.uniform1f(uAlpha, alpha);
    gl.uniform1f(uBrightness, brightness);
    gl.uniform1f(uDim, dim);
    gl.uniform1f(uSwell, swell);
    gl.uniform1f(uSoft, soft);
    gl.uniform1f(uDusk, dusk);
    gl.uniform1f(uFade, glowFade);
    gl.uniform3fv(uPalA, palette.a);
    gl.uniform3fv(uPalB, palette.b);
    gl.uniform3fv(uPalC, palette.c);
    gl.uniform3fv(uPalD, palette.d);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Paint frame 0 (old snapshot intact) before mutating DOM underneath
  renderBand(-0.24, 0, 0);

  const launchBand = () => {
    if (dead) return;
    if (flushTransitions) flushToneCssTransitions();
    attachInterrupts();
    const t0 = performance.now();
    const tick = (now: number) => {
      if (dead) return;
      const elapsed = now - t0;
      if (elapsed >= totalMs) {
        cleanup();
        return;
      }
      if (elapsed < gatherMs) {
        const gp = toneLiquidClamp(elapsed / Math.max(gatherMs, 1));
        const gEased = gp * gp * (3 - 2 * gp);
        renderBand(-0.22, gEased * 0.36, gEased * 0.35);
      } else {
        const sp = toneLiquidClamp((elapsed - gatherMs) / runMs);
        const eased =
          sp < 0.5 ? 2 * sp * sp * (1.25 - 0.5 * sp) : 1 - Math.pow(-2 * sp + 2, 2.2) / 2;
        const travel = -0.18 + eased * (1.42 + curve);
        const gatherDecay = 0.36 * (1 - toneLiquidSmooth(0, 0.25, sp));
        const glowFade = toneLiquidSmooth(0, 0.08, sp) * (1 - toneLiquidSmooth(0.84, 1, sp));
        renderBand(travel, gatherDecay, glowFade);
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
  };

  try {
    const res = change();
    if (res && typeof (res as Promise<void>).then === "function") {
      void (res as Promise<void>).then(launchBand, launchBand);
    } else {
      window.requestAnimationFrame(launchBand);
    }
  } catch {
    cleanup();
  }
  return true;
}
