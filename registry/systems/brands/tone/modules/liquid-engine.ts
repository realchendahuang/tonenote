// Tone UI Liquid Glass — Unified Singleton WebGL2 Optical & Physics Engine
// Single shared WebGL2 context that powers Tone UI's full-system radical Liquid Glass controls
// and blits each frame to its host's own 2D <canvas> — zero WebGL context exhaustion, unified
// across buttons, pills, tabs, segmented controls, sliders, switches, and slide-to-confirm controls.
//
// Performance guarantees:
// - Idle 0-rAF: loop stops completely when all springs, glows, and pulls settle.
// - Full uniform & texture diffing: identical frames submit zero GPU calls.
// - FROST_PASS + BACK_SKIP: large frosted lenses downsample background & pre-blur into a small FBO.
// - partOf + shownOf: texSubImage2D partial uploads + gl.scissor tight bounds.
// - Expressive damped liquid physics + press-point GLOW/LIGHT + active MIRROR color reflection +
//   refined prismatic edge dispersion, with automatic degradation on prefers-reduced-motion /
//   prefers-reduced-transparency / contrast / forced-colors / contextlost.

export type ToneLiquidRgb = [number, number, number];
export type ToneLiquidRgba = [number, number, number, number];

export type ToneLiquidSpring = { x: number; v: number };

export type ToneLiquidBendMode = "edge" | "radial" | "bezel";

export type ToneLiquidOptics = {
  /** Override tint color (CSS color string). Defaults to white on light surfaces, obsidian on dark. */
  tintColor?: string;
  /** Subtle inner rim stroke (opacity 0..1, width in CSS px). */
  borderColor?: string;
  borderAlpha?: number;
  borderWidth?: number;
  /** Crisp outer hairline outline on dark glass (opacity 0..1, width in CSS px). */
  outlineColor?: string;
  outlineAlpha?: number;
  outlineWidth?: number;
  /** Blend between sharp bent image and Gaussian frost (0..1, default 1). */
  frostMix?: number;
  /** Multiplier on frost blur near the bevel rim (default 1). */
  frostEdge?: number;
  /** Backdrop saturation multiplier (default 1.45 for natural crystal vibrancy). */
  saturation?: number;
  /** Clear glass mip-level softness in center and rim (default 0.35 and 2.2). */
  clearBlur?: number;
  clearBlurEdge?: number;
  /** Edge bend strength multiplier (default 1). */
  refraction?: number;
  /** Optical bend geometry: `edge` (pills/buttons), `radial` (frosted cards), `bezel` (lens dome). */
  bendMode?: ToneLiquidBendMode;
  /** Multiplier on how far inward the optical bend reaches (default 1). */
  bendDepth?: number;
  /** Exponential falloff curve from rim inward (default 1.6). */
  bendCurve?: number;
  /** Chromatic edge dispersion (default 0.12 on clear lenses for subtle physical optical split; 0 = none). */
  dispersion?: number;
  /** Subtle center magnification (default 0; Tabs/Slider/Switch lenses use ~0.12..0.22). */
  magnify?: number;
  /** Zoom factor in `bezel` mode (default 1). */
  zoom?: number;
  /** Optional 1.22px dual-arc 45° rim shine (0..1; default 0 except bezel mode). */
  rimShine?: number;
  /** Rim light leans subtly (40%) toward pointer while pointer moves (default true on interactive lenses). */
  cursorLight?: boolean;
  /** Overall studio lighting intensity (default 1). */
  light?: number;
  /** Rim light and line width multipliers (default 1). */
  rim?: number;
  rimWidth?: number;
  /** Bevel width multiplier (default 1). */
  bevel?: number;
  /** Specular fresnel, inner shading, top reflection, warm caustic multipliers. */
  fresnel?: number;
  inner?: number;
  reflection?: number;
  caustic?: number;
  /** Surrounding-color edge reflection strength (MIRROR, default 1; 0 disables). */
  mirror?: number;
  /** Drop shadow strength, softness, and offset multipliers. */
  shadow?: number;
  shadowSoftness?: number;
  shadowOffset?: number;
  shadowFlush?: boolean;
  /** Dark-mode overrides. */
  dark?: {
    tint?: number;
    tintColor?: string;
    borderColor?: string;
    borderAlpha?: number;
    outlineColor?: string;
    outlineAlpha?: number;
  };
};

export type ToneLiquidLensFrame = {
  left: number;
  top: number;
  width: number;
  height: number;
  unit: number;
  cx: number;
  cy: number;
  hx: number;
  hy: number;
  radius: number;
  corners?: [number, number, number, number];
  bodyX: number;
  droplet?: { x: number; r: number; k: number };
  /** Secondary SDF blob merged via smooth-min liquid neck (used by ToneLiquidPopup). */
  blob?: { x: number; y: number; hx: number; hy: number; r: number; neck: number; fade: number };
  /** Optional subtle edge tint blended across bevel depth when frosted (`frost > 0`). */
  frostEdgeColor?: ToneLiquidRgb;
  bevel: number;
  band?: number;
  shadow: number;
  shadowSoftness: number;
  shadowOffset: number;
  shadowFlush?: boolean;
  strength: number;
  color: ToneLiquidRgb;
  surface: ToneLiquidRgb;
  edgeClear: number;
  /** Optional 1.22px dual-arc 45° rim shine (0..1, default 0 unless bezel mode sets shine). */
  rimShine?: number;
  /** Gentle 40% rim light lean toward fine pointer (default true; strictly Idle 0-rAF when pointer stops). */
  cursorLight?: boolean;
  border?: ToneLiquidRgb;
  borderAlpha?: number;
  borderWidth?: number;
  outline?: { color: ToneLiquidRgb; alpha: number; width: number };
  refraction?: {
    paint: (back: CanvasRenderingContext2D, front: CanvasRenderingContext2D) => void | boolean;
    refract: number;
    magnify: number;
    dispersion: number;
    blurCenter: number;
    blurEdge: number;
    frost: number;
    blur?: number;
    blurMix?: number;
    radial?: number;
    bezel?: { depth: number; bend: number; zoom?: number; split?: number; shine?: number };
    /** Velocity-driven horizontal refraction focal lag in design units. */
    shiftX?: number;
    part?: boolean;
  };
  reflection?: {
    paint: (around: CanvasRenderingContext2D, reach: number) => void;
    height: number;
    live?: boolean;
  };
  tune?: {
    rim?: number;
    rimWidth?: number;
    fresnel?: number;
    inner?: number;
    reflection?: number;
    caustic?: number;
    mirror?: number;
    bendCurve?: number;
    bendDepth?: number;
    saturation?: number;
    frostEdge?: number;
  };
  glow?: {
    x: number;
    y: number;
    r: number;
    amount: number;
    halo?: { amount: number };
  };
  pointerLight?: boolean;
  screenX: number;
  screenY: number;
  scale?: number;
};

export type ToneLiquidView = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  dirty: boolean;
  repaint?: boolean;
  visible: boolean;
  step: (dt: number, reducedMotion: boolean) => boolean;
  lens: (refresh: boolean) => ToneLiquidLensFrame | null;
  drawn?: () => void;
  lost: () => void;
  /** Enable restrained rubber-band pull deformation on held pointer drag. */
  pull?: boolean;
  held?: boolean;
  /** Host scale controlled by the view (engine multiplies with pull stretch). */
  grow?: number;
  /** True for interactive buttons (press GLOW burst); false/undefined for surfaces (soft LIGHT). */
  button?: boolean;
  /** Explicit opt-in for adjacent button SDF bridge fusion (COHESION; default false). */
  cohesion?: boolean;
  pressArea?: Element;
  pulled?: { x: number; y: number; sx: number; sy: number };
  near?: Element[];
};

export type ToneLiquidEngineStats = {
  draws: number;
  skipped: number;
  uploads: number;
  activeViews: number;
  running: boolean;
};

export type ToneLiquidEngine = {
  add: (view: ToneLiquidView) => void;
  remove: (view: ToneLiquidView) => void;
  wake: () => void;
  drive: (step: (dt: number) => boolean) => () => void;
  light: (view: ToneLiquidView, how?: { on?: HTMLElement; press?: boolean; brief?: boolean }) => void;
  lit: (view: ToneLiquidView) => boolean;
  resolveColor: (css: string) => ToneLiquidRgba;
  getStats: () => ToneLiquidEngineStats;
};

/* ── Expressive Physical Liquid Glass Constants ───────────────────────────── */

export const TONE_LIQUID_DESIGN_HEIGHT = 120;

/**
 * Expressive underdamped liquid drop springs — out-of-phase hover X/Y wobble, bouncy press,
 * velvety lens slide, and crisp settling straight back to Idle 0-rAF.
 */
export const TONE_LIQUID_SPRINGS = {
  press: { omega: 16, zeta: 0.6 },
  hoverX: { omega: 17, zeta: 0.42 },
  hoverY: { omega: 12, zeta: 0.34 },
  dropletOut: { omega: 6, zeta: 0.72 },
  dropletIn: { omega: 14, zeta: 0.72 },
  slide: { omega: 16, zeta: 0.75 },
  drag: { omega: 42, zeta: 0.999 },
} as const;

export const TONE_LIQUID_GLOW = {
  amount: 3.45,
  stack: 3,
  select: 0.46,
  selectReach: 1.6,
  selectSpread: 1.2,
  reach: 1.65,
  spread: 3,
  hold: 0.18,
  riseSpeed: 60,
  fadeSpeed: 5.8,
  spreadSpeed: 5.2,
  halo: 0.35,
} as const;

export const TONE_LIQUID_GLOW_SMALL = {
  ...TONE_LIQUID_GLOW,
  reach: 0.74,
  spread: 0.74,
  riseSpeed: 26,
} as const;

export const TONE_LIQUID_GLOW_BRIEF = {
  hold: 0.05,
  riseSpeed: 90,
  fadeSpeed: 11,
  spreadSpeed: 10,
} as const;

export const TONE_LIQUID_LIGHT = {
  on: true,
  strength: 0.3,
  strengthDark: 0.18,
  press: 1,
  size: 0.9,
  sizeMin: 36,
  sizeMax: 180,
  rise: 0.22,
  riseBounce: 0.16,
  fade: 0.38,
} as const;

export const TONE_LIQUID_MIRROR = {
  line: 1,
  band: 0.72,
  depth: 0.58,
  fall: 1.0,
  soft: 1.0,
  gain: 1.85,
  dim: 0.62,
  under: 0.08,
  underFull: 0.24,
  reach: 0.55,
  reachMin: 24,
  reachMax: 96,
  near: 0.25,
  mid: 0.35,
  far: 0.4,
  bounce: 0.62,
  tint: 1.0,
} as const;

export const TONE_LIQUID_PULL = {
  on: true,
  smallUntil: 72,
  smallReach: 4,
  smallReachPerPx: 0.14,
  reach: 3,
  reachPerPx: 0.04,
  reachMax: 10,
  resistance: 0.55,
  follow: 0.17,
  followPerPx: 5e-4,
  release: 0.48,
  /** Elastic gel snapback on release. */
  releaseBounce: 0.4,
  stretch: 0.48,
  stretchPerSpeed: 6.5e-5,
  stretchPerDrift: 5e-5,
  smallStretchMax: 0.19,
  stretchMax: 0.12,
  driftIn: 12,
  driftOut: 10,
} as const;

export const TONE_LIQUID_COHESION = {
  reach: 1.1,
  reachMin: 2,
  reachMax: 6,
  light: 0.07,
  lightFade: 1,
} as const;

export function toneCohesionSoftness(height: number): number {
  return Math.min(
    Math.max(TONE_LIQUID_COHESION.reach * height, TONE_LIQUID_COHESION.reachMin),
    TONE_LIQUID_COHESION.reachMax
  );
}

export function stepToneSpring(
  s: ToneLiquidSpring,
  target: number,
  { omega, zeta }: { omega: number; zeta: number },
  dt: number
): boolean {
  const d = s.x - target;
  if (zeta > 0.9995) {
    const b = s.v + omega * d;
    const e = Math.exp(-omega * dt);
    s.x = target + (d + b * dt) * e;
    s.v = (s.v - omega * b * dt) * e;
  } else {
    const wd = omega * Math.sqrt(1 - zeta * zeta);
    const b = (s.v + zeta * omega * d) / wd;
    const e = Math.exp(-zeta * omega * dt);
    const cos = Math.cos(wd * dt);
    const sin = Math.sin(wd * dt);
    const x = (d * cos + b * sin) * e;
    s.x = target + x;
    s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
  }
  const scale = Math.max(1, Math.abs(target));
  const settled = Math.abs(s.x - target) < 5e-4 * scale && Math.abs(s.v) < 0.005 * scale;
  if (settled) {
    s.x = target;
    s.v = 0;
  }
  return !settled;
}

export const toneLiquidLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const toneLiquidClamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const toneLiquidSmooth = (a: number, b: number, v: number) => {
  const t = toneLiquidClamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const toneLiquidMixRgb = (a: ToneLiquidRgb, b: ToneLiquidRgb, t: number): ToneLiquidRgb => [
  toneLiquidLerp(a[0], b[0], t),
  toneLiquidLerp(a[1], b[1], t),
  toneLiquidLerp(a[2], b[2], t),
];
export const toneLiquidRgbCss = (c: ToneLiquidRgb) =>
  `rgb(${Math.round(c[0] * 255)} ${Math.round(c[1] * 255)} ${Math.round(c[2] * 255)})`;

export function toneLiquidRubberBand(offset: number, limit: number, resistance = 0.55): number {
  if (!(limit > 0)) return 0;
  return Math.sign(offset) * limit * (1 - 1 / ((Math.abs(offset) * resistance) / limit + 1));
}

function parseLiquidColorAlpha(c: string): number {
  const trimmed = c.trim();
  if (!trimmed || trimmed === "transparent") return 0;
  const legacy = /^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+%?)\s*\)$/i.exec(trimmed);
  if (legacy) {
    const raw = legacy[1];
    return raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw);
  }
  const modern = /\/\s*([\d.]+%?)\s*\)$/.exec(trimmed);
  if (modern) {
    const raw = modern[1];
    return raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw);
  }
  return 1;
}

const isLiquidOpaqueSurface = (c: string) =>
  Boolean(c) && c !== "transparent" && parseLiquidColorAlpha(c) >= 0.85;

/**
 * Resolves the underlying opaque canvas/backdrop surface color beneath `el`, deliberately
 * skipping semi-transparent glass vessel/substrate tints (alpha < 0.85) so dark-mode controls
 * mounted inside frosted/nested glass cards never misread a translucent white sheen as a bright
 * white light-mode backdrop.
 */
export function toneLiquidSurfaceColorOf(el: Element | null): string {
  for (let a = el; a; a = a.parentElement) {
    const c = window.getComputedStyle(a).backgroundColor;
    if (isLiquidOpaqueSurface(c)) return c;
  }
  const modeScope = el?.closest("[data-tn-mode], [data-tone-mode], [data-theme], .dark, .light");
  if (modeScope) {
    const attr =
      modeScope.getAttribute("data-tn-mode") ??
      modeScope.getAttribute("data-tone-mode") ??
      modeScope.getAttribute("data-theme");
    if (attr === "light") return "#fbfbfc";
    if (attr === "dark") return "#08090a";
    if (modeScope.classList.contains("light") && !modeScope.classList.contains("dark")) {
      return "#fbfbfc";
    }
    if (modeScope.classList.contains("dark")) return "#08090a";
  }
  const isDark =
    document.documentElement.classList.contains("dark") ||
    document.documentElement.getAttribute("data-theme") === "dark" ||
    document.documentElement.getAttribute("data-tone-mode") === "dark" ||
    document.documentElement.getAttribute("data-tn-mode") === "dark" ||
    window.getComputedStyle(document.documentElement).colorScheme.includes("dark");
  return isDark ? "#08090a" : "#fbfbfc";
}

export function isToneLiquidOpticsRestricted(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return Boolean(
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches ||
      window.matchMedia("(prefers-contrast: more)").matches ||
      window.matchMedia("(forced-colors: active)").matches
  );
}

/* ── GLSL 300 es Shaders ──────────────────────────────────────────────────── */

const TONE_LIQUID_VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const TONE_LIQUID_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
uniform vec4 uBlob, uBlobNeck, uFrostTint;
uniform float uShiftX;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift;
uniform float uFrost, uFrostBlur, uFrostMix, uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform vec4 uLight;
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}

vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}

vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}

vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}

vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  if (split <= 1e-4) {
    return backdrop(toUv(p + bend), lod);
  }
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b
  );
}

float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}

float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}

float selfShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    body = melt(d, body, max(uDrop.z, 1e-3));
  }
  if (uBlobNeck.w > 0.5 && uBlobNeck.z > 0.001) {
    float b = roundRect(p - uBlob.xy, uBlob.zw * uBlobNeck.z, uBlobNeck.x * uBlobNeck.z);
    body = melt(b, body, max(uBlobNeck.y * uBlobNeck.z, 1e-3));
  }
  return body;
}

float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}

float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}

float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}

float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }

float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}

float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}

vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}

vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}

float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}

vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;

  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Soft elevation shadow
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float nearS = 1.0 - smoothstep(-6.0 * scale, shadowSoft, shape(local - vec2(0.0, shadowOffset)));
  float farS = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, shape(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((nearS + farS) * shadowAmount * vFade * outside, 0.0, 0.82) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float coverH = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * coverH, coverH + outsideCol.a * (1.0 - coverH));
    }
  }

  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // Bevel height field & surface normal
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * uEdgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, uFrostBlur).r, frosted(base, uFrostBlur).g, frosted(base - spread * 0.7778, uFrostBlur).b)
          : frosted(base, uFrostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) { outColor = vec4(frost, 1.0); return; }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5
      );
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) { outColor = vec4(frost, 1.0); return; }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, uBendCurve);
    float split = uDisp * 0.35;
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified + vec2(uShiftX, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, uFrostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) { outColor = vec4(frost, 1.0); return; }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top studio reflection
  float top = (1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.78) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  vec3 frostCol = uFrostTint.a > 0.5 ? mix(uColor, uFrostTint.rgb, pow(depth, 1.6)) : uColor;
  glass = mix(glass, frostCol, uFrost * step(0.5, uTextured));

  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner optical depth shading
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * uInner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * uInner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * uInner * 1.5);

  // Studio rim light + Fresnel (leans subtly 40% toward fine pointer when cursorLight is enabled)
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, uLightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);

  // Surrounding-color edge mirroring (MIRROR)
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));

  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim));

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float bandM = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirrorAmt = min(max(rimLine * uMirror.x, bandM), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirrorAmt * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirrorAmt;

  // Hue-preserving luminance press burst (GLOW)
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt;
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  if (glowHere > 1e-4) {
    glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;
  }

  // Soft surface press light (LIGHT)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Subtle warm bottom caustic
  glass += vec3(1.0, 0.94, 0.88) * smoothstep(0.72, 0.98, depth) * down * uCaustic;

  // Inner rim line & dark outer hairline
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) {
    glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  }
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) {
      glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
    }
  }

  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;

/* ── Singleton WebGL2 Engine Factory ──────────────────────────────────────── */

function createToneLiquidEngine(): ToneLiquidEngine | null {
  const glCanvas = document.createElement("canvas");
  const gl = glCanvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    return shader;
  };
  const vs = compile(gl.VERTEX_SHADER, TONE_LIQUID_VERTEX);
  const fs = compile(gl.FRAGMENT_SHADER, TONE_LIQUID_FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    for (const s of [vs, fs]) {
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("[tone-liquid-glass] shader compile failed:", gl.getShaderInfoLog(s));
      }
    }
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

  const stats = { draws: 0, skipped: 0, uploads: 0 };

  const makeLayer = () => {
    const canvas = document.createElement("canvas");
    return { canvas, ctx: canvas.getContext("2d") };
  };
  const setFilters = (mipmapped: boolean) => {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      mipmapped ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
    );
  };
  const makeTexture = (mipmapped: boolean) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    setFilters(mipmapped);
    if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  };

  type Picture = { tex: WebGLTexture | null; w: number; h: number };
  type Part = { x: number; y: number; w: number; h: number };
  const strip = makeLayer();

  const upload = (
    to: Picture,
    from: HTMLCanvasElement,
    mipmapped: boolean,
    part?: Part | null
  ): Part | null => {
    const w = from.width;
    const h = from.height;
    if (!to.tex || to.w !== w || to.h !== h) {
      if (to.tex) gl.deleteTexture(to.tex);
      to.tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, to.tex);
      setFilters(mipmapped);
      gl.texStorage2D(
        gl.TEXTURE_2D,
        mipmapped ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1,
        gl.RGBA8,
        w,
        h
      );
      to.w = w;
      to.h = h;
      part = null;
    } else {
      gl.bindTexture(gl.TEXTURE_2D, to.tex);
    }
    stats.uploads++;
    if (part && strip.ctx) {
      const sw = Math.min(w, Math.max(strip.canvas.width, part.w));
      const sh = Math.min(h, Math.max(strip.canvas.height, part.h));
      if (strip.canvas.width !== sw || strip.canvas.height !== sh) {
        strip.canvas.width = sw;
        strip.canvas.height = sh;
      }
      part = { x: Math.min(part.x, w - sw), y: Math.min(part.y, h - sh), w: sw, h: sh };
      const c = strip.ctx;
      c.globalCompositeOperation = "copy";
      c.imageSmoothingEnabled = false;
      c.drawImage(from, part.x, part.y, part.w, part.h, 0, 0, part.w, part.h);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        part.x,
        h - part.y - part.h,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        strip.canvas
      );
    } else {
      part = null;
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, from);
    }
    if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
    return part ?? null;
  };

  const fallbackFront = makeLayer();
  const aroundLayer = makeLayer();
  if (!fallbackFront.ctx || !aroundLayer.ctx) return null;

  type Layer = ReturnType<typeof makeLayer>;
  type Layers = { back: Layer; front: Layer | null; used: number };
  const LAYER_SIZES = 10;
  const layersOf = new Map<string, Layers>();
  let layerUse = 0;

  const sizedLayer = (w: number, h: number) => {
    const l = makeLayer();
    l.canvas.width = w;
    l.canvas.height = h;
    return l;
  };

  const layersFor = (w: number, h: number, fw: number, fh: number) => {
    const key = `${w}x${h}|${fw}x${fh}`;
    let l = layersOf.get(key);
    if (!l) {
      if (layersOf.size >= LAYER_SIZES) {
        let oldest = "";
        let least = Infinity;
        for (const [k, o] of layersOf) {
          if (o.used < least) {
            oldest = k;
            least = o.used;
          }
        }
        const gone = layersOf.get(oldest);
        for (const o of gone ? [gone.back, gone.front] : []) {
          if (o) o.canvas.width = o.canvas.height = 0;
        }
        layersOf.delete(oldest);
      }
      l = { back: sizedLayer(w, h), front: null, used: 0 };
      layersOf.set(key, l);
    }
    if (fw && !l.front) l.front = sizedLayer(fw, fh);
    l.used = ++layerUse;
    return l;
  };

  const BACK_SKIP_MOST = 2;
  const backSkipOf = (m: ToneLiquidLensFrame, dpr: number) => {
    const r = m.refraction;
    if (!r || toneLiquidClamp(r.blurMix ?? 1) < 1) return 0;
    const soft =
      Math.max(0, r.blur ?? 0) * Math.min(1, Math.max(0.05, m.tune?.frostEdge ?? 1)) * dpr;
    return soft > 0
      ? toneLiquidClamp(Math.floor(Math.log2(soft * 0.8) - 0.5), 0, BACK_SKIP_MOST)
      : 0;
  };

  type Painted = {
    back: Picture;
    front: Picture;
    w: number;
    h: number;
    skip: number;
    at: number;
    held: Part | null;
  };
  const painted = new Map<ToneLiquidView, Painted>();

  type Mirrored = {
    pic: Picture;
    w: number;
    h: number;
    at: number;
    left: number;
    top: number;
    reach: number;
    due: boolean;
    timer: number;
    busy: boolean;
  };
  const mirrored = new Map<ToneLiquidView, Mirrored>();
  const pictured: Mirrored[] = [];
  const AROUND_SCALE = 0.5;
  const AROUND_EVERY = 400;
  const AROUND_WAIT = 2000;
  const REPAINT_EVERY = 120;
  let busy = false;
  let ranLast = false;

  const blank = { back: makeTexture(true), front: makeTexture(false) };
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_2D, blank.front);
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.uniform1i(gl.getUniformLocation(program, "uBack"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "uFront"), 1);
  gl.uniform1i(gl.getUniformLocation(program, "uAround"), 2);
  gl.uniform1i(gl.getUniformLocation(program, "uFrostPic"), 3);

  const FROST_PASS = { area: 150_000, sigma: 5, texel: 2.5, most: 3 };
  const frostPassAt = gl.getUniformLocation(program, "uFrostPass");
  let frostPassHeld = 0;
  const frostPic = {
    tex: null as WebGLTexture | null,
    fbo: null as WebGLFramebuffer | null,
    w: 0,
    h: 0,
    broken: false,
  };

  const frostRoom = (w: number, h: number) => {
    if (frostPic.broken) return false;
    if (frostPic.tex && frostPic.w >= w && frostPic.h >= h) return true;
    const tw = Math.max(frostPic.w, w);
    const th = Math.max(frostPic.h, h);
    if (frostPic.tex) gl.deleteTexture(frostPic.tex);
    frostPic.tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, frostPic.tex);
    setFilters(false);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, tw, th);
    frostPic.fbo ??= gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frostPic.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, frostPic.tex, 0);
    frostPic.broken = gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    frostPic.w = tw;
    frostPic.h = th;
    return !frostPic.broken;
  };

  const locations = new Map<string, WebGLUniformLocation | null>();
  const loc = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name) ?? null;
  };

  const sent: number[] = [];
  const names: string[] = [];
  const sizes: number[] = [];
  const set = (name: string, a: number, b?: number, c?: number, d?: number) => {
    names.push(name);
    sizes.push(b === undefined ? 1 : c === undefined ? 2 : d === undefined ? 3 : 4);
    sent.push(a, b ?? 0, c ?? 0, d ?? 0);
  };
  const held = new Map<string, [number, number, number, number]>();
  const send = () => {
    for (let i = 0; i < names.length; i++) {
      const at = i * 4;
      const a = sent[at];
      const b = sent[at + 1];
      const c = sent[at + 2];
      const d = sent[at + 3];
      let h = held.get(names[i]);
      if (h && h[0] === a && h[1] === b && h[2] === c && h[3] === d) continue;
      if (!h) held.set(names[i], (h = [a, b, c, d]));
      else [h[0], h[1], h[2], h[3]] = [a, b, c, d];
      const to = loc(names[i]);
      if (sizes[i] === 1) gl.uniform1f(to, a);
      else if (sizes[i] === 2) gl.uniform2f(to, a, b);
      else if (sizes[i] === 3) gl.uniform3f(to, a, b, c);
      else gl.uniform4f(to, a, b, c, d);
    }
  };

  const shown = new WeakMap<ToneLiquidView, { sent: number[]; box: string }>();
  const views = new Set<ToneLiquidView>();
  const cursorViews = new WeakSet<ToneLiquidView>();
  const cursor = { x: 0, y: 0, active: false, moved: false };
  let cursorMix = 0;
  const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dead = false;

  // Color resolver with fast-path parser + 1x1 canvas cache (avoids DOM mutations for common CSS colors)
  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = probeCanvas.height = 1;
  const probeCtx = probeCanvas.getContext("2d", { willReadFrequently: true });
  const colorCache = new Map<string, ToneLiquidRgba>();

  const resolveColor = (css: string): ToneLiquidRgba => {
    const trimmed = css.trim();
    if (!trimmed) return [1, 1, 1, 1];
    const hit = colorCache.get(trimmed);
    if (hit) return [hit[0], hit[1], hit[2], hit[3]];
    if (!probeCtx) return [1, 1, 1, 1];

    let target = trimmed;
    if (trimmed.includes("var(") || /currentcolor/i.test(trimmed)) {
      const span = document.createElement("span");
      span.style.color = trimmed;
      document.body.appendChild(span);
      target = window.getComputedStyle(span).color;
      span.remove();
    }
    probeCtx.clearRect(0, 0, 1, 1);
    probeCtx.fillStyle = "rgba(0,0,0,0)";
    probeCtx.fillStyle = target;
    probeCtx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probeCtx.getImageData(0, 0, 1, 1).data;
    const rgba: ToneLiquidRgba = [r / 255, g / 255, b / 255, a / 255];
    if (!trimmed.includes("var(") && !/currentcolor/i.test(trimmed)) {
      if (colorCache.size > 300) colorCache.clear();
      colorCache.set(trimmed, rgba);
    }
    return rgba;
  };

  const hostOf = (v: ToneLiquidView) => v.canvas.parentElement;

  /* ── Surface press LIGHT ────────────────────────────────────────────────── */

  const beam = { x: 0, y: 0, over: null as EventTarget | null, id: -1 };
  type Lit = {
    glow: ToneLiquidSpring;
    x: number;
    y: number;
    press: boolean;
    key: boolean;
    free: boolean;
    sx: number;
    sy: number;
    hx: number;
    hy: number;
    bodyX: number;
  };
  const lights = new Map<ToneLiquidView, Lit>();
  let relit = false;

  const isUnder = (v: ToneLiquidView, s: Lit) => {
    if (Math.abs(beam.x - s.sx) > s.hx || Math.abs(beam.y - s.sy) > s.hy) return false;
    if (s.free) return true;
    const host = hostOf(v);
    return (
      Boolean(host) &&
      beam.over instanceof Node &&
      host!.contains(beam.over) &&
      !host!.matches(':disabled, [data-disabled], [aria-disabled="true"]')
    );
  };

  const isInnermost = (v: ToneLiquidView) => {
    const host = hostOf(v);
    for (const [other, s] of lights) {
      const inner = hostOf(other);
      if (
        other !== v &&
        !s.free &&
        other.visible &&
        host &&
        inner &&
        inner !== host &&
        host.contains(inner) &&
        isUnder(other, s)
      ) {
        return false;
      }
    }
    return true;
  };

  const stepLight = (v: ToneLiquidView, dt: number, still: boolean) => {
    const s = lights.get(v);
    if (!s) return false;
    const isHeld = s.press || s.key;
    const target = TONE_LIQUID_LIGHT.on && isHeld ? TONE_LIQUID_LIGHT.press : 0;
    if (still) {
      const changed = s.glow.x !== target;
      s.glow.x = target;
      s.glow.v = 0;
      return changed;
    }
    return stepToneSpring(
      s.glow,
      target,
      isHeld
        ? {
            omega: (2 * Math.PI) / Math.max(TONE_LIQUID_LIGHT.rise, 0.01),
            zeta: toneLiquidClamp(1 - TONE_LIQUID_LIGHT.riseBounce, 0.2, 1),
          }
        : { omega: (2 * Math.PI) / Math.max(TONE_LIQUID_LIGHT.fade, 0.01), zeta: 1 },
      dt
    );
  };

  const shineOf = (lit: Lit, m: ToneLiquidLensFrame): [number, number, number, number] | null => {
    const shine = TONE_LIQUID_LIGHT.on && m.pointerLight !== false ? toneLiquidClamp(lit.glow.x) : 0;
    if (shine <= 0) return null;
    const pageL = 0.2126 * m.surface[0] + 0.7152 * m.surface[1] + 0.0722 * m.surface[2];
    const side = Math.max(m.hx, m.hy);
    const span = toneLiquidClamp(
      TONE_LIQUID_LIGHT.size * 2 * side,
      TONE_LIQUID_LIGHT.sizeMin,
      TONE_LIQUID_LIGHT.sizeMax
    );
    return [
      lit.x,
      lit.y,
      span,
      shine *
        toneLiquidClamp(
          toneLiquidLerp(
            TONE_LIQUID_LIGHT.strengthDark,
            TONE_LIQUID_LIGHT.strength,
            toneLiquidSmooth(0.25, 0.6, pageL)
          )
        ),
    ];
  };

  /* ── Button press GLOW ──────────────────────────────────────────────────── */

  type Flash = {
    glow: ToneLiquidSpring;
    spread: ToneLiquidSpring;
    x: number;
    y: number;
    hold: number;
    level: number;
    small: number;
    height: number;
    by: number;
    key: boolean;
    choice: boolean;
    halo: boolean;
    brief: boolean;
  };
  const flashes = new Map<ToneLiquidView, Flash>();

  const flashTune = (small: number, brief = false) => {
    const base =
      small <= 0
        ? TONE_LIQUID_GLOW
        : small >= 1
          ? TONE_LIQUID_GLOW_SMALL
          : {
              ...TONE_LIQUID_GLOW,
              reach: toneLiquidLerp(TONE_LIQUID_GLOW.reach, TONE_LIQUID_GLOW_SMALL.reach, small),
              spread: toneLiquidLerp(TONE_LIQUID_GLOW.spread, TONE_LIQUID_GLOW_SMALL.spread, small),
              riseSpeed: toneLiquidLerp(
                TONE_LIQUID_GLOW.riseSpeed,
                TONE_LIQUID_GLOW_SMALL.riseSpeed,
                small
              ),
            };
    return brief ? { ...base, ...TONE_LIQUID_GLOW_BRIEF } : base;
  };

  const triggerFlash = (
    v: ToneLiquidView,
    x?: number,
    y?: number,
    choice?: HTMLElement,
    on?: HTMLElement,
    halo = false,
    brief = false
  ) => {
    const host = hostOf(v);
    if (!host) return null;
    let f = flashes.get(v);
    if (!f) {
      f = {
        glow: { x: 0, v: 0 },
        spread: { x: 0, v: 0 },
        x: 0,
        y: 0,
        hold: 0,
        level: 0,
        small: 0,
        height: 0,
        by: -1,
        key: false,
        choice: false,
        halo: false,
        brief: false,
      };
      flashes.set(v, f);
    }
    const r = host.getBoundingClientRect();
    if (f.glow.x < 0.08) f.spread.x = f.spread.v = 0;
    f.x = x === undefined ? 0 : toneLiquidClamp(x - (r.left + r.width / 2), -r.width / 2, r.width / 2);
    f.y = y === undefined ? 0 : toneLiquidClamp(y - (r.top + r.height / 2), -r.height / 2, r.height / 2);
    f.choice = Boolean(choice);
    f.halo = halo;
    f.brief = brief;
    f.height = (choice ?? on ?? host).offsetHeight || 40;
    f.small = choice
      ? 0
      : 1 - toneLiquidSmooth(2, 2.4, ((on ?? host).offsetWidth || 40) / Math.max(f.height, 1));
    const tune = flashTune(f.small, f.brief);
    f.level = Math.min(Math.max(f.glow.x, 0) + (choice ? tune.select : 1), tune.stack);
    f.hold = tune.hold;
    wake();
    return f;
  };

  const stepFlash = (v: ToneLiquidView, dt: number, still: boolean) => {
    const f = flashes.get(v);
    if (!f) return false;
    if (still) {
      const changed = f.glow.x !== 0;
      f.glow.x = f.glow.v = f.spread.x = f.spread.v = f.hold = 0;
      return changed;
    }
    const active = f.by !== -1 || f.key || f.hold > 0;
    const holding = f.hold > 0;
    f.hold = Math.max(0, f.hold - dt);
    const tune = flashTune(f.small, f.brief);
    const a = stepToneSpring(
      f.glow,
      active ? f.level : 0,
      { omega: active ? tune.riseSpeed : tune.fadeSpeed, zeta: 1 },
      dt
    );
    const b = stepToneSpring(
      f.spread,
      active || f.glow.x > 0.004 ? 1 : 0,
      { omega: tune.spreadSpeed, zeta: 1 },
      dt
    );
    return holding || a || (b && f.glow.x > 0.004);
  };

  const flashOf = (v: ToneLiquidView): ToneLiquidLensFrame["glow"] => {
    const f = flashes.get(v);
    if (!f || f.glow.x <= 0.004) return undefined;
    const tune = flashTune(f.small, f.brief);
    const k = Math.max(0.5, v.grow ?? 1);
    const far = toneLiquidClamp(f.spread.x);
    const reach = f.choice
      ? tune.selectReach + tune.selectSpread * far
      : tune.reach + tune.spread * far;
    return {
      x: f.x / k,
      y: f.y / k,
      r: f.height * reach,
      amount: Math.max(0, f.glow.x) * tune.amount,
      halo: f.halo ? { amount: tune.halo } : undefined,
    };
  };

  /* ── Restrained Rubber-Band PULL ────────────────────────────────────────── */

  type Pulled = {
    x: ToneLiquidSpring;
    y: ToneLiquidSpring;
    by: {
      id: number;
      x: number;
      y: number;
      nowX: number;
      nowY: number;
      cx: number;
      cy: number;
      lastX: number;
      lastY: number;
      size: number;
    } | null;
    driftX: number;
    driftY: number;
    own: string[] | null;
    moved: string;
    scaled: string;
  };
  const pulls = new Map<ToneLiquidView, Pulled>();
  const pulledOf = (v: ToneLiquidView) => {
    let p = pulls.get(v);
    if (!p) {
      p = {
        x: { x: 0, v: 0 },
        y: { x: 0, v: 0 },
        by: null,
        driftX: 0,
        driftY: 0,
        own: null,
        moved: "",
        scaled: "",
      };
      pulls.set(v, p);
    }
    return p;
  };
  const restOf = (host: HTMLElement, p: Pulled) => {
    const r = host.getBoundingClientRect();
    return { x: r.left + r.width / 2 - p.x.x, y: r.top + r.height / 2 - p.y.x };
  };
  const letGoPull = (v: ToneLiquidView, p: Pulled) => {
    p.by = null;
    v.held = false;
  };

  const stepPull = (v: ToneLiquidView, dt: number, still: boolean) => {
    const p = pulls.get(v);
    if (!p && v.grow === undefined) return false;
    const host = hostOf(v);
    if (!host) return false;
    const s = p ?? pulledOf(v);
    if (s.by && (v.pull !== true || !TONE_LIQUID_PULL.on)) letGoPull(v, s);
    let sx = 1;
    let sy = 1;
    let moving = false;
    if (still) {
      s.x.x = s.x.v = s.y.x = s.y.v = s.driftX = s.driftY = 0;
    } else if (
      s.by ||
      s.x.x !== 0 ||
      s.y.x !== 0 ||
      s.x.v !== 0 ||
      s.y.v !== 0 ||
      s.driftX !== 0 ||
      s.driftY !== 0
    ) {
      const w = Math.max(host.offsetWidth, 1);
      const h = Math.max(host.offsetHeight, 1);
      const size = Math.max(w, h);
      const small = size <= TONE_LIQUID_PULL.smallUntil;
      let tx = 0;
      let ty = 0;
      const by = s.by;
      if (by) {
        const at = restOf(host, s);
        const dx = small
          ? by.nowX - by.x - (at.x - by.cx)
          : by.nowX - toneLiquidClamp(by.nowX, at.x - w / 2, at.x + w / 2);
        const dy = small
          ? by.nowY - by.y - (at.y - by.cy)
          : by.nowY - toneLiquidClamp(by.nowY, at.y - h / 2, at.y + h / 2);
        const limit = small
          ? TONE_LIQUID_PULL.smallReach + TONE_LIQUID_PULL.smallReachPerPx * size
          : Math.min(
              TONE_LIQUID_PULL.reachMax,
              TONE_LIQUID_PULL.reach + TONE_LIQUID_PULL.reachPerPx * size
            );
        tx = toneLiquidRubberBand(dx, limit, TONE_LIQUID_PULL.resistance);
        ty = toneLiquidRubberBand(dy, limit, TONE_LIQUID_PULL.resistance);
        if (dt > 0) {
          s.driftX += ((at.x - by.lastX) / dt - s.driftX) * Math.min(1, dt * TONE_LIQUID_PULL.driftIn);
          s.driftY += ((at.y - by.lastY) / dt - s.driftY) * Math.min(1, dt * TONE_LIQUID_PULL.driftIn);
        }
        by.lastX = at.x;
        by.lastY = at.y;
      } else {
        s.driftX = Math.abs(s.driftX) < 1 ? 0 : s.driftX * Math.exp(-dt * TONE_LIQUID_PULL.driftOut);
        s.driftY = Math.abs(s.driftY) < 1 ? 0 : s.driftY * Math.exp(-dt * TONE_LIQUID_PULL.driftOut);
      }
      const spring = by
        ? {
            omega: (2 * Math.PI) / (TONE_LIQUID_PULL.follow + TONE_LIQUID_PULL.followPerPx * by.size),
            zeta: 1,
          }
        : {
            omega: (2 * Math.PI) / TONE_LIQUID_PULL.release,
            zeta: 1 - TONE_LIQUID_PULL.releaseBounce,
          };
      const mx = stepToneSpring(s.x, tx, spring, dt);
      const my = stepToneSpring(s.y, ty, spring, dt);
      const most = small ? TONE_LIQUID_PULL.smallStretchMax : TONE_LIQUID_PULL.stretchMax;
      const along = (pullS: ToneLiquidSpring, length: number, drift: number) =>
        Math.min(
          most,
          (TONE_LIQUID_PULL.stretch * Math.abs(pullS.x)) / length +
            TONE_LIQUID_PULL.stretchPerSpeed * Math.abs(pullS.v) +
            TONE_LIQUID_PULL.stretchPerDrift * Math.abs(drift)
        );
      const kx = along(s.x, w, s.driftX);
      const ky = along(s.y, h, s.driftY);
      sx = (1 + kx) / Math.sqrt(1 + ky);
      sy = (1 + ky) / Math.sqrt(1 + kx);
      moving = Boolean(by) || mx || my || s.driftX !== 0 || s.driftY !== 0;
    }
    const on = Math.abs(s.x.x) > 0.01 || Math.abs(s.y.x) > 0.01;
    const px = `${s.x.x.toFixed(3)}px`;
    const py = `${s.y.x.toFixed(3)}px`;
    const moved = !on
      ? ""
      : s.own
        ? `calc(${s.own[0]} + ${px}) calc(${s.own[1] ?? "0px"} + ${py})`
        : `${px} ${py}`;
    const grow = v.grow ?? 1;
    const even = Math.abs(sx - 1) < 1e-4 && Math.abs(sy - 1) < 1e-4;
    const scaled = even
      ? grow === 1
        ? ""
        : grow.toFixed(4)
      : `${(grow * sx).toFixed(5)} ${(grow * sy).toFixed(5)}`;
    if (moved !== s.moved || scaled !== s.scaled) moving = true;
    if (moved !== s.moved) host.style.translate = s.moved = moved;
    if (scaled !== s.scaled) host.style.scale = s.scaled = scaled;
    const at = v.pulled ?? (v.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    at.x = on ? s.x.x : 0;
    at.y = on ? s.y.x : 0;
    at.sx = even ? 1 : sx;
    at.sy = even ? 1 : sy;
    return moving;
  };

  /* ── Opt-in COHESION (adjacent button SDF melting) ──────────────────────── */

  type Melt = {
    v: ToneLiquidView;
    m: ToneLiquidLensFrame;
    host: Element;
    g: number;
    sx: number;
    sy: number;
    x: number;
    y: number;
    hx: number;
    hy: number;
    r: number;
    fr: number;
    rest: number;
    du: number;
  };
  const NEAR_MAX = 4;
  const NEAR_NAMES = Array.from({ length: NEAR_MAX }, (_, i) =>
    [
      "uNear",
      "uNearShape",
      "uNearTint",
      "uNearLine",
      "uNearLook",
      "uNearShade",
      "uNearMirror",
      "uNearGlow",
      "uNearLight",
    ].map((name) => `${name}[${i}]`)
  );
  const NEAR_PAIR = Array.from({ length: NEAR_MAX }, (_, i) => `uNearPair[${i}]`);
  const NEAR_VALUES = NEAR_NAMES[0].length * 4 + 2;

  const mirrorOf = (m: ToneLiquidLensFrame) =>
    m.refraction
      ? m.strength *
        Math.max(0, m.tune?.mirror ?? 1) *
        toneLiquidClamp((1 - m.refraction.frost) / 0.4)
      : 0;

  const mirrorShapeOf = (m: ToneLiquidLensFrame) => {
    const reached = m.reflection
      ? toneLiquidClamp(
          m.reflection.height * TONE_LIQUID_MIRROR.reach,
          TONE_LIQUID_MIRROR.reachMin,
          TONE_LIQUID_MIRROR.reachMax
        )
      : 0;
    const deep =
      Math.max(0.01, TONE_LIQUID_MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity));
    return {
      deep,
      reach: mirrorOf(m) > 0 && m.reflection ? reached : 0,
      soft: Math.max(0, TONE_LIQUID_MIRROR.soft) * reached,
    };
  };

  const nears = new Map<ToneLiquidView, number[]>();
  let shownCohesive = new Set<ToneLiquidView>();
  let meltsChanged = false;

  const measureMelt = (v: ToneLiquidView, m: ToneLiquidLensFrame | null | undefined): Melt | null => {
    const host = hostOf(v);
    if (!host || !m || m.width < 2 || m.height < 2) return null;
    const g = m.scale && m.scale > 0 ? m.scale : 1;
    const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5));
    const band = m.refraction ? (m.band ?? 0) * m.unit : 0;
    return {
      v,
      m,
      host,
      g,
      sx: m.screenX,
      sy: m.screenY,
      x: m.screenX + m.bodyX * g,
      y: m.screenY,
      hx: Math.max(m.hx, 0.5 * m.unit) * g,
      hy: Math.max(m.hy, 0.5 * m.unit) * g,
      r: radius * g,
      fr: Math.min(Math.max(radius, band), Math.max(0, Math.min(m.hx, m.hy) - 0.5)) * g,
      rest: TONE_LIQUID_DESIGN_HEIGHT * m.unit * g,
      du: m.unit * g,
    };
  };

  const pushNearValues = (a: Melt, b: Melt, k: number, join: number, out: number[]) => {
    const to = 1 / a.du;
    const m = b.m;
    const r = m.refraction;
    const width = m.border ? Math.max(0, m.borderWidth ?? 1) : 0;
    const line = m.border ?? m.color;
    out.push((b.x - a.sx) * to, (b.y - a.sy) * to, b.hx * to, b.hy * to);
    out.push(b.r * to, b.fr * to, Math.max(k * to, 1e-3), Math.max(m.bevel, 2) * b.du * to);
    out.push(m.color[0], m.color[1], m.color[2], r ? toneLiquidClamp(r.frost) : 0);
    out.push(line[0], line[1], line[2], width > 0 ? toneLiquidClamp(m.borderAlpha ?? 1) : 0);
    out.push((r?.refract ?? 0) * b.du * to, r ? 1 : 0, width * b.g * to, 0);
    out.push(
      m.shadow * m.strength,
      m.shadowSoftness * b.du * to,
      m.shadowOffset * b.du * to,
      b.du * to
    );
    const shapeB = mirrorShapeOf(m);
    const mine = mirrorOf(a.m);
    out.push(
      shapeB.deep * b.g * to,
      shapeB.reach * b.g * to,
      shapeB.soft * b.g * to,
      mine > 0 ? mirrorOf(m) / mine : 0
    );
    const glow = m.glow ?? flashOf(b.v);
    if (glow) {
      out.push(
        (b.sx + glow.x * b.g - a.sx) * to,
        (b.sy + glow.y * b.g - a.sy) * to,
        glow.r * b.g * to,
        Math.max(0, glow.amount)
      );
    } else {
      out.push(0, 0, 1, 0);
    }
    const lit = lights.get(b.v);
    const light = lit ? shineOf(lit, m) : null;
    if (light) {
      out.push(
        (b.sx + light[0] * b.g - a.sx) * to,
        (b.sy + light[1] * b.g - a.sy) * to,
        light[2] * b.g * to,
        light[3]
      );
    } else {
      out.push(0, 0, 1, 0);
    }
    out.push(
      a.host.compareDocumentPosition(b.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0,
      join
    );
  };

  const cohere = (lensOf: Map<ToneLiquidView, ToneLiquidLensFrame | null>) => {
    const pool: Melt[] = [];
    const showing = new Set<ToneLiquidView>();
    for (const v of views) {
      if (v.cohesion !== true || !v.visible) continue;
      showing.add(v);
      let m = lensOf.get(v);
      if (m === undefined) lensOf.set(v, (m = v.lens(false)));
      const at = measureMelt(v, m);
      if (at) pool.push(at);
    }
    shownCohesive = showing;
    const changed = new Set<ToneLiquidView>();
    const regrouped = new Set<ToneLiquidView>();
    const melted = new Set<ToneLiquidView>();
    for (const a of pool) {
      const found: { b: Melt; gap: number; k: number; join: number }[] = [];
      for (const b of pool) {
        if (b === a || a.host.contains(b.host) || b.host.contains(a.host)) continue;
        const soft = toneCohesionSoftness(Math.min(a.rest, b.rest));
        if (soft <= 0) continue;
        const gap = Math.max(
          Math.abs(b.x - a.x) - a.hx - b.hx,
          Math.abs(b.y - a.y) - a.hy - b.hy
        );
        const k = soft * (1 - toneLiquidSmooth(0.5, 1, gap / soft));
        if (k > 0.05) {
          found.push({
            b,
            gap,
            k,
            join:
              (1 - toneLiquidSmooth(soft / 4, soft / 2, gap)) *
              toneLiquidClamp(TONE_LIQUID_COHESION.light),
          });
        }
      }
      found.sort((p, q) => p.gap - q.gap);
      const values: number[] = [];
      const hosts: Element[] = [];
      for (const { b, k, join } of found.slice(0, NEAR_MAX)) {
        pushNearValues(a, b, k, join, values);
        hosts.push(b.host);
      }
      const was = nears.get(a.v);
      if ((was?.length ?? 0) !== values.length || values.some((x, i) => x !== was![i])) {
        changed.add(a.v);
      }
      if (values.length) {
        nears.set(a.v, values);
        melted.add(a.v);
      } else {
        nears.delete(a.v);
      }
      const before = a.v.near ?? [];
      if (before.length !== hosts.length || hosts.some((h) => !before.includes(h))) {
        a.v.near = hosts.length ? hosts : undefined;
        regrouped.add(a.v);
      }
    }
    for (const v of [...nears.keys()]) {
      if (melted.has(v)) continue;
      nears.delete(v);
      changed.add(v);
    }
    return { changed, regrouped };
  };

  /* ── Partial texture upload & scissor tight bounds ──────────────────────── */

  const PART = { grain: 32, most: 0.85 };
  const partOf = (
    v: ToneLiquidView,
    m: ToneLiquidLensFrame,
    dpr: number,
    devW: number,
    devH: number,
    skip: number
  ): Part | null => {
    const r = m.refraction;
    if (
      !r?.part ||
      skip ||
      (r.blur ?? 0) > 0 ||
      (r.radial ?? 0) > 0 ||
      (r.bezel && r.bezel.depth > 0) ||
      r.magnify <= -1
    ) {
      return null;
    }
    if (m.droplet && m.droplet.r > 0) return null;
    if (m.blob && m.blob.fade > 0.001) return null;
    if (v.cohesion && nears.get(v)?.length) return null;
    const unit = m.unit;
    const s = r.magnify >= 0 ? 1 : 1 / (1 + r.magnify);
    const hx = Math.max(m.hx, unit / 2) + 2;
    const hy = Math.max(m.hy, unit / 2) + 2;
    const push = Math.abs(r.refract) * (1 + 0.35 * Math.abs(r.dispersion)) * unit;
    const lod = Math.max(r.blurCenter, r.blurEdge) + Math.log2(Math.max((unit * dpr) / 2.27, 1e-3));
    const reach = 2 ** (Math.ceil(Math.max(lod, 0)) + 2) + 4;
    const span = (lo: number, hi: number, size: number) => {
      const from = Math.max(0, Math.floor(toneLiquidClamp(lo * dpr, 0, size) - reach));
      const to = Math.min(size, Math.ceil(toneLiquidClamp(hi * dpr, 0, size) + reach));
      const length = Math.min(size, Math.ceil((to - from) / PART.grain) * PART.grain);
      return [Math.max(0, Math.min(from, size - length)), length];
    };
    const [x, w] = span(
      m.cx + Math.min(0, s * (m.bodyX - hx)) - push,
      m.cx + Math.max(0, s * (m.bodyX + hx)) + push,
      devW
    );
    const [y, h] = span(m.cy - s * hy - push, m.cy + s * hy + push, devH);
    return w * h < PART.most * devW * devH ? { x, y, w, h } : null;
  };

  const holdsPart = (heldP: Part | null, part: Part | null) =>
    !heldP ||
    (Boolean(part) &&
      heldP.x <= part!.x &&
      heldP.y <= part!.y &&
      heldP.x + heldP.w >= part!.x + part!.w &&
      heldP.y + heldP.h >= part!.y + part!.h);

  const SHOWN = { pad: 2, most: 0.9 };
  const shownOf = (
    m: ToneLiquidLensFrame,
    dpr: number,
    devW: number,
    devH: number,
    nearCount: number,
    hasHalo: boolean
  ): Part | null => {
    if (nearCount > 0 || hasHalo || (m.droplet && m.droplet.r > 0) || (m.blob && m.blob.fade > 0.001)) {
      return null;
    }
    const unit = m.unit;
    const k = unit * dpr;
    const cast = m.shadow * m.strength > 1e-4;
    const padS = cast ? Math.max(0, m.shadowSoftness) * 1.5 : 0;
    const offY = cast ? Math.max(0, m.shadowOffset) * 1.6 : 0;
    const hx = Math.max(m.hx / unit, 0.5);
    const hy = Math.max(m.hy / unit, 0.5);
    const side = hx + Math.max(2 / k, padS);
    const up = hy + Math.max(2 / k, padS);
    const down = hy + Math.max(2 / k, offY + padS);
    const cx = (m.cx + m.bodyX) / unit;
    const cy = m.cy / unit;
    const x0 = Math.max(0, Math.floor((cx - side) * k) - SHOWN.pad);
    const x1 = Math.min(devW, Math.ceil((cx + side) * k) + SHOWN.pad);
    const y0 = Math.max(0, Math.floor((cy - up) * k) - SHOWN.pad);
    const y1 = Math.min(devH, Math.ceil((cy + down) * k) + SHOWN.pad);
    if (!(x1 > x0 && y1 > y0)) return null;
    return (x1 - x0) * (y1 - y0) < SHOWN.most * devW * devH
      ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
      : null;
  };

  /* ── Single-View Draw ───────────────────────────────────────────────────── */

  const draw = (
    v: ToneLiquidView,
    refresh: boolean,
    repaint: boolean,
    preRead?: ToneLiquidLensFrame | null
  ) => {
    const m = preRead !== undefined ? preRead : v.lens(refresh);
    let on = shown.get(v);
    if (!on) shown.set(v, (on = { sent: [], box: "" }));
    if (!m || m.width < 2 || m.height < 2) {
      v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
      on.sent.length = 0;
      return;
    }

    const box = `${m.left}|${m.top}|${m.width}|${m.height}`;
    if (box !== on.box) {
      on.box = box;
      const st = v.canvas.style;
      st.left = `${m.left}px`;
      st.top = `${m.top}px`;
      st.width = `${m.width}px`;
      st.height = `${m.height}px`;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const devW = Math.max(2, Math.round(m.width * dpr));
    const devH = Math.max(2, Math.round(m.height * dpr));
    if (v.canvas.width !== devW || v.canvas.height !== devH) {
      v.canvas.width = devW;
      v.canvas.height = devH;
      on.sent.length = 0;
    }

    const unit = m.unit;
    const r = m.refraction;
    let fresh = true;
    let p: Painted | undefined;
    let layers: Layers | undefined;
    const fronted = Boolean(r) && r!.paint.length > 1;
    const skip = backSkipOf(m, dpr);
    const part = r?.part ? partOf(v, m, dpr, devW, devH, skip) : null;

    if (r) {
      p = painted.get(v);
      if (!p) {
        p = {
          back: { tex: null, w: 0, h: 0 },
          front: { tex: null, w: 0, h: 0 },
          w: 0,
          h: 0,
          skip: 0,
          at: 0,
          held: null,
        };
        painted.set(v, p);
      }
      const now = performance.now();
      const sized = p.w === devW && p.h === devH && p.skip === skip;
      const heldP = holdsPart(p.held, part);
      fresh = !repaint && sized && heldP && now - p.at < REPAINT_EVERY;
      if (!fresh) {
        const bw = skip ? Math.max(2, Math.ceil(devW / 2 ** skip)) : devW;
        const bh = skip ? Math.max(2, Math.ceil(devH / 2 ** skip)) : devH;
        const l = layersFor(bw, bh, fronted ? devW : 0, fronted ? devH : 0);
        l.back.ctx!.setTransform(1, 0, 0, 1, 0, 0);
        l.back.ctx!.clearRect(0, 0, bw, bh);
        if (skip) l.back.ctx!.setTransform(bw / m.width, 0, 0, bh / m.height, 0, 0);
        else l.back.ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (fronted && l.front) {
          l.front.ctx!.setTransform(1, 0, 0, 1, 0, 0);
          l.front.ctx!.clearRect(0, 0, devW, devH);
          l.front.ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        fresh = r.paint(l.back.ctx!, (l.front ?? fallbackFront).ctx!) === false && sized && heldP;
        if (!fresh) {
          layers = l;
          p.w = devW;
          p.h = devH;
          p.skip = skip;
          p.at = now;
        }
      }
    }

    sent.length = names.length = sizes.length = 0;

    // Surrounding environment mirror capture (MIRROR)
    const clearAmt = r ? toneLiquidClamp((1 - r.frost) / 0.4) : 0;
    const mirror = m.strength * Math.max(0, m.tune?.mirror ?? 1) * clearAmt;
    const refl = mirror > 1e-3 ? m.reflection : undefined;
    if (refresh && m.reflection && !refl) {
      const idle = mirrored.get(v);
      if (idle) idle.due = true;
    }
    let picture: Mirrored | undefined;
    if (refl) {
      let a = mirrored.get(v);
      if (!a) {
        a = {
          pic: { tex: null, w: 0, h: 0 },
          w: 0,
          h: 0,
          at: 0,
          left: 0,
          top: 0,
          reach: 0,
          due: true,
          timer: 0,
          busy: false,
        };
        mirrored.set(v, a);
      }
      const taken = a;
      const reach = toneLiquidClamp(
        refl.height * TONE_LIQUID_MIRROR.reach,
        TONE_LIQUID_MIRROR.reachMin,
        TONE_LIQUID_MIRROR.reachMax
      );
      const aw = Math.max(2, Math.ceil((m.width + 2 * reach) * AROUND_SCALE));
      const ah = Math.max(2, Math.ceil((m.height + 2 * reach) * AROUND_SCALE));
      const now = performance.now();
      if (refresh || (refl.live && repaint) || a.w !== aw || a.h !== ah || a.reach !== reach) {
        a.due = true;
      }
      if (a.due && a.w && busy && !refl.live && now - a.at < AROUND_WAIT) {
        a.busy = true;
      } else if (a.due && a.w && now - a.at < AROUND_EVERY) {
        if (!a.timer) {
          a.timer = window.setTimeout(() => {
            taken.timer = 0;
            if (mirrored.get(v) !== taken) return;
            v.repaint = true;
            wake();
          }, AROUND_EVERY - (now - a.at));
        }
      } else if (a.due) {
        a.due = false;
        if (aroundLayer.canvas.width !== aw || aroundLayer.canvas.height !== ah) {
          aroundLayer.canvas.width = aw;
          aroundLayer.canvas.height = ah;
        }
        const c = aroundLayer.ctx!;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, aw, ah);
        c.setTransform(AROUND_SCALE, 0, 0, AROUND_SCALE, reach * AROUND_SCALE, reach * AROUND_SCALE);
        refl.paint(c, reach);
        picture = a;
        a.w = aw;
        a.h = ah;
        a.at = now;
        a.left = m.left;
        a.top = m.top;
        a.reach = reach;
        pictured.push(a);
        fresh = false;
      }
      set(
        "uAroundBox",
        (a.left - m.left - a.reach) / unit,
        (a.top - m.top - a.reach) / unit,
        a.w / AROUND_SCALE / unit,
        a.h / AROUND_SCALE / unit
      );
      set("uAroundScale", AROUND_SCALE * unit);
      set("uReach", reach / unit);
    } else {
      set("uAroundBox", 0, 0, 1, 1);
      set("uAroundScale", 1);
      set("uReach", 0);
    }

    set("uTextured", r ? 1 : 0);
    set("uRefract", r?.refract ?? 0);
    set("uMag", r?.magnify ?? 0);
    set("uDisp", r?.dispersion ?? 0);
    set("uBlurCenter", r?.blurCenter ?? 0);
    set("uBlurEdge", r?.blurEdge ?? 0);
    set("uBlurShift", Math.log2(Math.max((unit * dpr) / 2.27, 1e-3)));
    set("uFrost", r?.frost ?? 0);
    set("uBackSkip", skip);
    set("uFrostBlur", Math.max(0, r?.blur ?? 0) / unit);
    set("uFrostMix", toneLiquidClamp(r?.blurMix ?? 1));
    const radial = Math.max(0, r?.radial ?? 0);
    set("uRadial", (radial * window.innerWidth) / unit, (radial * window.innerHeight) / unit);
    const bezel = r?.bezel && r.bezel.depth > 0 ? r.bezel : undefined;
    set(
      "uBezel",
      bezel ? bezel.depth / unit : 0,
      bezel ? bezel.bend / unit : 0,
      bezel ? toneLiquidClamp(bezel.zoom ?? 1, 0.25, 8) : 1,
      bezel ? Math.max(0, bezel.split ?? 0) : 0
    );
    set("uBezelShine", toneLiquidClamp(bezel ? (bezel.shine ?? 0.68) : (m.rimShine ?? 0)));
    set("uCssPx", 1 / unit);
    set("uSize", devW, devH);
    set("uUnit", unit * dpr);
    set("uDevicePx", 1 / (unit * dpr));
    set("uCenter", m.cx / unit, m.cy / unit);
    set("uHalf", Math.max(m.hx / unit, 0.5), Math.max(m.hy / unit, 0.5));
    const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5) / unit);
    set("uRadius", radius);
    const band = r ? (bezel ? bezel.depth / unit : (m.band ?? 0)) : 0;
    set("uBand", band);
    const fieldOf = (corner: number) =>
      Math.min(Math.max(corner, band), Math.max(0, (Math.min(m.hx, m.hy) - 0.5) / unit));
    set("uFieldRadius", fieldOf(radius));
    const [tl, tr, br, bl] = m.corners
      ? m.corners.map((corner) => Math.max(0, Math.min(corner, m.hx - 0.5, m.hy - 0.5) / unit))
      : [radius, radius, radius, radius];
    set("uCorners", tl, tr, br, bl);
    set("uFieldCorners", fieldOf(tl), fieldOf(tr), fieldOf(br), fieldOf(bl));
    set("uBodyX", m.bodyX / unit);
    set("uDrop", (m.droplet?.x ?? 0) / unit, (m.droplet?.r ?? 0) / unit, (m.droplet?.k ?? 0) / unit);
    if (m.blob && m.blob.fade > 0.001) {
      set("uBlob", m.blob.x / unit, m.blob.y / unit, Math.max(m.blob.hx / unit, 0.5), Math.max(m.blob.hy / unit, 0.5));
      set("uBlobNeck", Math.max(m.blob.r / unit, 0), Math.max(m.blob.neck / unit, 0.01), toneLiquidClamp(m.blob.fade), 1);
    } else {
      set("uBlob", 0, 0, 1, 1);
      set("uBlobNeck", 0, 1, 0, 0);
    }
    if (m.frostEdgeColor) {
      set("uFrostTint", m.frostEdgeColor[0], m.frostEdgeColor[1], m.frostEdgeColor[2], 1);
    } else {
      set("uFrostTint", 0, 0, 0, 0);
    }
    set("uShiftX", r?.shiftX ?? 0);
    set("uBevel", Math.max(m.bevel, 2));

    const k = m.tune ?? {};
    set("uRim", 0.58 * m.strength * (k.rim ?? 1));
    set("uCaustic", 0.08 * m.strength * (k.caustic ?? 1));
    set("uInner", 0.105 * m.strength * (k.inner ?? 1));
    set("uTopRefl", 0.3 * m.strength * (k.reflection ?? 1));
    set("uTopBase", 0.02 * m.strength * (k.reflection ?? 1));
    set("uRimWidth", Math.max(0.05, k.rimWidth ?? 1));
    set("uFresnel", 0.04 * (k.fresnel ?? 1));
    const wantsCursor = m.cursorLight !== false && m.strength > 0.01;
    if (wantsCursor) cursorViews.add(v);
    else cursorViews.delete(v);
    const useCursor = wantsCursor && !reducedMotionMq.matches && cursorMix > 0.002;
    let ldx = 0;
    let ldy = -1;
    if (useCursor) {
      const dx = cursor.x - m.screenX;
      const dy = cursor.y - m.screenY;
      if (Math.hypot(dx, dy) > 1) {
        const angle = Math.round(Math.atan2(dy, dx) * 90) / 90;
        ldx = Math.cos(angle);
        ldy = Math.sin(angle);
      }
    }
    set("uLightDir", ldx, ldy);
    set("uLightMix", useCursor ? Number(cursorMix.toFixed(3)) : 0);

    const reached = m.reflection
      ? toneLiquidClamp(
          m.reflection.height * TONE_LIQUID_MIRROR.reach,
          TONE_LIQUID_MIRROR.reachMin,
          TONE_LIQUID_MIRROR.reachMax
        )
      : 0;
    const deep =
      (Math.max(0.01, TONE_LIQUID_MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity))) /
      unit;
    set(
      "uMirror",
      toneLiquidClamp(TONE_LIQUID_MIRROR.line) * mirror,
      TONE_LIQUID_MIRROR.band * mirror,
      deep,
      toneLiquidClamp(TONE_LIQUID_MIRROR.dim)
    );
    set("uSoft", (Math.max(0, TONE_LIQUID_MIRROR.soft) * reached) / unit);
    const shares = Math.max(
      TONE_LIQUID_MIRROR.near + TONE_LIQUID_MIRROR.mid + TONE_LIQUID_MIRROR.far,
      1e-3
    );
    set(
      "uSeen",
      TONE_LIQUID_MIRROR.near / shares,
      TONE_LIQUID_MIRROR.mid / shares,
      TONE_LIQUID_MIRROR.far / shares,
      Math.max(0, TONE_LIQUID_MIRROR.gain)
    );
    set("uBounce", Math.max(0, TONE_LIQUID_MIRROR.bounce), toneLiquidClamp(TONE_LIQUID_MIRROR.tint) * clearAmt);
    set("uFall", Math.max(0.05, TONE_LIQUID_MIRROR.fall));
    set(
      "uUnder",
      Math.max(0, TONE_LIQUID_MIRROR.under),
      Math.max(TONE_LIQUID_MIRROR.under + 1e-3, TONE_LIQUID_MIRROR.underFull)
    );
    set("uBendCurve", Math.max(0.05, k.bendCurve ?? 1.6));
    set("uEdgeBand", 0.35 * Math.max(0.05, k.bendDepth ?? 1));
    set("uSaturation", Math.max(0, k.saturation ?? 1.45));
    set("uFrostEdge", Math.max(0.05, k.frostEdge ?? 1));
    set("uShadow", m.shadow * m.strength);
    set("uShadowSoft", m.shadowSoftness);
    set("uShadowOffset", m.shadowOffset);
    set("uShadowFlush", m.shadowFlush ? 1 : 0);
    set("uSurface", ...m.surface);
    set("uColor", ...m.color);
    set("uEdgeClear", m.edgeClear);
    set("uBorder", ...(m.border ?? m.color));
    const outlined = m.outline && m.outline.alpha > 0 ? Math.max(0, m.outline.width) : 0;
    set("uBorderWidth", m.border ? (Math.max(0, m.borderWidth ?? 1) + outlined) / unit : 0);
    set("uOutline", ...(m.outline?.color ?? m.color), outlined ? toneLiquidClamp(m.outline!.alpha) : 0);
    set("uOutlineWidth", outlined / unit);
    set("uBorderAlpha", toneLiquidClamp(m.borderAlpha ?? 1));

    const glow = m.glow ?? flashOf(v);
    set("uGlow", (glow?.x ?? 0) / unit, (glow?.y ?? 0) / unit, (glow?.r ?? 0) / unit, Math.max(0, glow?.amount ?? 0));
    set("uGlowHalo", glow?.halo ? 1 : 0, toneLiquidClamp(glow?.halo?.amount ?? 0));

    let lit = lights.get(v);
    if (TONE_LIQUID_LIGHT.on && m.pointerLight !== false) {
      if (!lit) {
        const host = hostOf(v);
        lit = {
          glow: { x: 0, v: 0 },
          x: 0,
          y: 0,
          press: false,
          key: false,
          free: Boolean(host) && window.getComputedStyle(host!).pointerEvents === "none",
          sx: 0,
          sy: 0,
          hx: 0,
          hy: 0,
          bodyX: 0,
        };
        lights.set(v, lit);
      }
      lit.sx = m.screenX + m.bodyX;
      lit.sy = m.screenY;
      lit.hx = m.hx;
      lit.hy = m.hy;
      lit.bodyX = m.bodyX;
      const press = lit.press || (beam.id !== -1 && isUnder(v, lit) && isInnermost(v));
      if (press !== lit.press) {
        relit = true;
        if (press) {
          lit.x = beam.x - m.screenX;
          lit.y = beam.y - m.screenY;
        }
      }
      lit.press = press;
    }
    const light = lit ? shineOf(lit, m) : null;
    if (light) set("uLight", light[0] / unit, light[1] / unit, light[2] / unit, light[3]);
    else set("uLight", 0, 0, 1, 0);

    const near = v.cohesion === true ? nears.get(v) : undefined;
    const nearCount = near ? Math.min(NEAR_MAX, near.length / NEAR_VALUES) : 0;
    set("uNearCount", nearCount);
    if (nearCount) set("uNearFade", Math.max(0.01, TONE_LIQUID_COHESION.lightFade));
    for (let i = 0; i < nearCount; i++) {
      const grp = NEAR_NAMES[i];
      for (let j = 0; j < grp.length; j++) {
        const at = i * NEAR_VALUES + j * 4;
        set(grp[j], near![at], near![at + 1], near![at + 2], near![at + 3]);
      }
      set(NEAR_PAIR[i], near![i * NEAR_VALUES + NEAR_VALUES - 2], near![i * NEAR_VALUES + NEAR_VALUES - 1]);
    }

    // Identical frame short-circuit — zero GPU calls
    if (fresh && on.sent.length === sent.length && sent.every((val, idx) => val === on!.sent[idx])) {
      stats.skipped++;
      return;
    }
    on.sent = sent.slice();

    if (glCanvas.width < devW || glCanvas.height < devH) {
      glCanvas.width = Math.max(glCanvas.width, devW);
      glCanvas.height = Math.max(glCanvas.height, devH);
    }
    gl.viewport(0, 0, devW, devH);

    gl.activeTexture(gl.TEXTURE0);
    if (p && layers) p.held = upload(p.back, layers.back.canvas, true, part);
    else gl.bindTexture(gl.TEXTURE_2D, p?.back.tex ?? blank.back);

    gl.activeTexture(gl.TEXTURE1);
    if (p && layers?.front && fronted) upload(p.front, layers.front.canvas, false);
    else gl.bindTexture(gl.TEXTURE_2D, (fronted && p?.front.tex) || blank.front);

    gl.activeTexture(gl.TEXTURE2);
    if (picture) upload(picture.pic, aroundLayer.canvas, true);
    else gl.bindTexture(gl.TEXTURE_2D, (refl && mirrored.get(v)?.pic.tex) || blank.back);

    send();

    const sigma = r
      ? Math.max(0, r.blur ?? 0) * Math.min(1, Math.max(0.05, k.frostEdge ?? 1)) * dpr
      : 0;
    const texel =
      sigma >= FROST_PASS.sigma && 4 * m.hx * m.hy * dpr * dpr >= FROST_PASS.area
        ? Math.min(FROST_PASS.most, Math.floor(sigma / FROST_PASS.texel))
        : 0;
    const fw = texel >= 2 ? Math.ceil(devW / texel) + 1 : 0;
    const fh = texel >= 2 ? Math.ceil(devH / texel) + 1 : 0;

    if (texel >= 2 && frostRoom(fw, fh)) {
      const sx = 1 / (texel * frostPic.w);
      const sy = 1 / (texel * frostPic.h);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, blank.front);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frostPic.fbo);
      gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.COLOR_ATTACHMENT0]);
      gl.viewport(0, 0, fw, fh);
      gl.uniform4f(frostPassAt, 1, texel, sx, sy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, devW, devH);
      gl.bindTexture(gl.TEXTURE_2D, frostPic.tex);
      gl.uniform4f(frostPassAt, 2, texel, sx, sy);
      frostPassHeld = 2;
    } else if (frostPassHeld) {
      gl.uniform4f(frostPassAt, 0, 1, 0, 0);
      frostPassHeld = 0;
    }

    const only = shownOf(m, dpr, devW, devH, nearCount, Boolean(glow?.halo));
    if (only) {
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(only.x, devH - only.y - only.h, only.w, only.h);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    stats.draws++;
    v.ctx.clearRect(0, 0, devW, devH);
    if (only) {
      gl.disable(gl.SCISSOR_TEST);
      v.ctx.drawImage(
        glCanvas,
        only.x,
        glCanvas.height - devH + only.y,
        only.w,
        only.h,
        only.x,
        only.y,
        only.w,
        only.h
      );
    } else {
      v.ctx.drawImage(glCanvas, 0, glCanvas.height - devH, devW, devH, 0, 0, devW, devH);
    }
    v.drawn?.();
  };

  /* ── Frame Loop (Idle 0-rAF) ────────────────────────────────────────────── */

  const drivers = new Set<(dt: number) => boolean>();
  const stepDrivers = (dt: number) => {
    let moving = false;
    for (const step of [...drivers]) {
      if (step(dt)) moving = true;
      else drivers.delete(step);
    }
    return moving;
  };

  let raf = 0;
  let last = 0;

  const frame = (now: number) => {
    raf = 0;
    if (dead) return;
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    const still = reducedMotionMq.matches;
    let running = false;
    busy = ranLast;

    if (stepDrivers(dt)) running = busy = true;

    // Gentle cursorLight mix (strict Idle 0-rAF once mix settles and pointer stops)
    const cursorGoal = cursor.active && !still ? 1 : 0;
    const prevCursorMix = cursorMix;
    if (still) {
      cursorMix = 0;
    } else if (cursorMix !== cursorGoal) {
      cursorMix += (cursorGoal - cursorMix) * Math.min(1, dt * 11);
      if (Math.abs(cursorMix - cursorGoal) < 0.004) cursorMix = cursorGoal;
      else running = true;
    }
    const cursorAimDirty = cursor.moved || cursorMix !== prevCursorMix;
    cursor.moved = false;

    const due: { v: ToneLiquidView; refresh: boolean; repaint: boolean }[] = [];
    let regroup = meltsChanged;
    meltsChanged = false;

    for (const v of views) {
      const stepped = v.step(dt, still);
      const pulled = stepPull(v, dt, still);
      const moving = stepped || pulled;
      const lit = stepLight(v, dt, still);
      const flashing = stepFlash(v, dt, still);
      const glowing = lit || flashing;
      if (moving || glowing) running = busy = true;
      const melts = v.cohesion === true;
      if (melts && v.visible !== shownCohesive.has(v)) regroup = true;
      if (!v.visible) continue;
      const again = v.repaint === true;
      const aimed = cursorAimDirty && cursorViews.has(v);
      if (moving || glowing || v.dirty || again || aimed) {
        const refresh = v.dirty;
        v.dirty = false;
        v.repaint = false;
        const needRepaint = moving || refresh || again;
        if (melts) due.push({ v, refresh, repaint: needRepaint });
        else draw(v, refresh, needRepaint);
      }
    }

    if (due.length || regroup) {
      const lensOf = new Map<ToneLiquidView, ToneLiquidLensFrame | null>();
      for (const d of due) lensOf.set(d.v, d.v.lens(d.refresh));
      const { changed, regrouped } = cohere(lensOf);
      for (const d of due) {
        draw(d.v, d.refresh, d.repaint || regrouped.has(d.v), lensOf.get(d.v));
      }
      for (const v of changed) {
        if (v.visible && !due.some((d) => d.v === v)) {
          draw(v, false, regrouped.has(v), lensOf.get(v));
        }
      }
    }

    if (relit) running = true;
    relit = false;
    if (running) for (const a of pictured) a.busy = true;
    pictured.length = 0;
    ranLast = running;

    if (running) {
      wake();
    } else {
      if (!raf) last = 0;
      let again = false;
      for (const [v, a] of mirrored) {
        if (!a.busy) continue;
        a.busy = false;
        a.due = true;
        a.at = 0;
        v.repaint = true;
        again = true;
      }
      if (again) wake();
    }
  };

  const wake = () => {
    if (!raf && !dead) raf = window.requestAnimationFrame(frame);
  };

  const invalidateAll = () => {
    colorCache.clear();
    for (const v of views) {
      v.dirty = true;
      v.repaint = true;
    }
    for (const a of mirrored.values()) {
      a.due = true;
      a.at = 0;
    }
    wake();
  };

  // Ref-counted observers for scoped theme containers (e.g. BrandPreviewFrame [data-tn-brand][data-tn-mode]/.dark)
  const THEME_SCOPE_SELECTOR =
    "[data-tn-mode], [data-tone-mode], [data-theme], [data-tn-brand], [data-tone-surface], .dark, .light";
  const THEME_SCOPE_ATTRS = [
    "class",
    "data-theme",
    "data-tone-mode",
    "data-tn-mode",
    "data-tn-brand",
    "data-tone-surface",
    "style",
  ];
  const scopeObservers = new Map<Element, { count: number; obs: MutationObserver }>();
  const viewScopes = new WeakMap<ToneLiquidView, Element[]>();

  const watchScopesFor = (v: ToneLiquidView) => {
    const host = hostOf(v);
    if (!host) return;
    const scopes: Element[] = [];
    for (let el = host.parentElement; el && el !== document.documentElement; el = el.parentElement) {
      if (el.matches(THEME_SCOPE_SELECTOR)) scopes.push(el);
    }
    if (!scopes.length) return;
    viewScopes.set(v, scopes);
    for (const el of scopes) {
      const entry = scopeObservers.get(el);
      if (entry) {
        entry.count++;
      } else {
        const obs = new MutationObserver(invalidateAll);
        obs.observe(el, { attributes: true, attributeFilter: THEME_SCOPE_ATTRS });
        scopeObservers.set(el, { count: 1, obs });
      }
    }
  };

  const unwatchScopesFor = (v: ToneLiquidView) => {
    const scopes = viewScopes.get(v);
    if (!scopes) return;
    viewScopes.delete(v);
    for (const el of scopes) {
      const entry = scopeObservers.get(el);
      if (!entry) continue;
      entry.count--;
      if (entry.count <= 0) {
        entry.obs.disconnect();
        scopeObservers.delete(el);
      }
    }
  };

  /* ── Global Pointer / Keyboard Press & Pull Arbitrators ─────────────────── */

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0 || !(e.target instanceof Node)) return;

      // Surface LIGHT
      if (TONE_LIQUID_LIGHT.on) {
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        beam.id = e.pointerId;
        wake();
      }

      // Button GLOW
      let hit: ToneLiquidView | null = null;
      let hitHost: HTMLElement | null = null;
      for (const v of views) {
        const host = hostOf(v);
        if (!host || host.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
        if (v.button !== true || !(v.pressArea ?? host).contains(e.target)) continue;
        if (!hitHost || hitHost.contains(host)) {
          hit = v;
          hitHost = host;
        }
      }
      if (hit) {
        const f = triggerFlash(hit, e.clientX, e.clientY);
        if (f) f.by = e.pointerId;
      } else if (e.target instanceof Element) {
        // Surface item / dialog action lighting (GLOW.select = 0.46)
        const pickEl = e.target.closest<HTMLElement>("[data-tone-glass-item], [data-tone-glass-pick]");
        if (pickEl && !pickEl.matches(':disabled, [data-disabled], [aria-disabled="true"]')) {
          let parentV: ToneLiquidView | null = null;
          let parentHost: HTMLElement | null = null;
          for (const v of views) {
            const host = hostOf(v);
            if (!host || !v.visible || v.button === true || !host.contains(pickEl)) continue;
            if (!parentHost || parentHost.contains(host)) {
              parentV = v;
              parentHost = host;
            }
          }
          if (parentV) {
            const f = triggerFlash(parentV, e.clientX, e.clientY, pickEl);
            if (f) f.by = e.pointerId;
          }
        }
      }

      // Rubber-band PULL
      if (!TONE_LIQUID_PULL.on || reducedMotionMq.matches) return;
      let heldV: ToneLiquidView | null = null;
      let heldHost: HTMLElement | null = null;
      for (const v of views) {
        const host = hostOf(v);
        if (
          v.pull !== true ||
          !host ||
          !host.contains(e.target) ||
          host.matches(':disabled, [data-disabled], [aria-disabled="true"]')
        ) {
          continue;
        }
        if (pulls.get(v)?.by) return;
        if (!heldHost || heldHost.contains(host)) {
          heldV = v;
          heldHost = host;
        }
      }
      if (!heldV || !heldHost) return;
      const p = pulledOf(heldV);
      if (!p.moved) {
        const own = window.getComputedStyle(heldHost).translate;
        p.own = !own || own === "none" ? null : own.split(" ");
      }
      const at = restOf(heldHost, p);
      p.by = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        nowX: e.clientX,
        nowY: e.clientY,
        cx: at.x,
        cy: at.y,
        lastX: at.x,
        lastY: at.y,
        size: Math.max(heldHost.offsetWidth, heldHost.offsetHeight),
      };
      p.driftX = p.driftY = 0;
      heldV.held = true;
      wake();
    },
    { passive: true, capture: true }
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "touch" && !reducedMotionMq.matches) {
        if (cursor.x !== e.clientX || cursor.y !== e.clientY || !cursor.active) {
          cursor.x = e.clientX;
          cursor.y = e.clientY;
          cursor.active = true;
          cursor.moved = true;
          for (const v of views) {
            if (v.visible && cursorViews.has(v)) {
              wake();
              break;
            }
          }
        }
      }
      if (TONE_LIQUID_LIGHT.on && e.pointerId === beam.id) {
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        wake();
      }
      for (const p of pulls.values()) {
        if (p.by?.id !== e.pointerId) continue;
        p.by.nowX = e.clientX;
        p.by.nowY = e.clientY;
        wake();
      }
    },
    { passive: true, capture: true }
  );

  const onCursorLeave = () => {
    if (!cursor.active && cursorMix === 0) return;
    cursor.active = false;
    cursor.moved = true;
    wake();
  };
  document.documentElement.addEventListener("pointerleave", onCursorLeave, { passive: true });
  window.addEventListener("blur", onCursorLeave, { passive: true });

  const onPointerEnd = (e: PointerEvent) => {
    if (e.pointerId === beam.id) {
      beam.id = -1;
      for (const s of lights.values()) s.press = false;
      wake();
    }
    for (const f of flashes.values()) {
      if (f.by === e.pointerId) {
        f.by = -1;
        wake();
      }
    }
    for (const [v, p] of pulls) {
      if (p.by?.id === e.pointerId) {
        letGoPull(v, p);
        wake();
      }
    }
  };
  window.addEventListener("pointerup", onPointerEnd, { passive: true, capture: true });
  window.addEventListener("pointercancel", onPointerEnd, { passive: true, capture: true });

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== " " && e.key !== "Enter") return;
    const down = e.type === "keydown";
    if (down && e.repeat) return;
    if (!down) {
      for (const f of flashes.values()) f.key = false;
      for (const s of lights.values()) s.key = false;
      wake();
      return;
    }
    const focused = document.activeElement;
    if (!focused) return;
    for (const v of views) {
      const host = hostOf(v);
      if (!host || host.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
      if (v.button === true && focused.contains(v.canvas)) {
        const f = triggerFlash(v);
        if (f) f.key = true;
      } else if (
        v.button !== true &&
        v.visible &&
        focused instanceof HTMLElement &&
        focused.matches("[data-tone-glass-item], [data-tone-glass-pick]") &&
        host.contains(focused)
      ) {
        const f = triggerFlash(v, undefined, undefined, focused);
        if (f) f.key = true;
      }
    }
    for (const [v, s] of lights) {
      const isHeld = !s.free && focused.contains(v.canvas);
      if (isHeld && !s.key && !s.press) {
        s.x = s.bodyX;
        s.y = 0;
      }
      s.key = isHeld;
    }
    wake();
  };
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("keyup", onKey, true);
  window.addEventListener(
    "focusout",
    () => {
      for (const f of flashes.values()) f.key = false;
      for (const s of lights.values()) s.key = false;
      wake();
    },
    true
  );

  // Sync root & scoped theme polarity & viewport changes
  const rootThemeObserver = new MutationObserver(invalidateAll);
  rootThemeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "data-tone-mode", "data-tn-mode", "style"],
  });
  // Lightweight subtree observer watching ONLY explicit theme/surface attributes (never class/style)
  const scopedAttrObserver = new MutationObserver(invalidateAll);
  if (document.body) {
    scopedAttrObserver.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-theme", "data-tone-mode", "data-tn-mode", "data-tone-surface"],
    });
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", invalidateAll);
  window.addEventListener("resize", invalidateAll, { passive: true });

  glCanvas.addEventListener("webglcontextlost", () => {
    dead = true;
    rootThemeObserver.disconnect();
    scopedAttrObserver.disconnect();
    for (const entry of scopeObservers.values()) entry.obs.disconnect();
    scopeObservers.clear();
    for (const v of views) {
      v.lost();
      v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
    }
    for (const [v, p] of pulls) {
      const host = hostOf(v);
      v.held = false;
      if (host && p.moved) host.style.translate = "";
      if (host && p.scaled) host.style.scale = "";
    }
    pulls.clear();
    setGlobalToneLiquidEngine(undefined);
  });

  return {
    add: (v) => {
      views.add(v);
      watchScopesFor(v);
      meltsChanged = true;
      wake();
    },
    remove: (v) => {
      views.delete(v);
      unwatchScopesFor(v);
      lights.delete(v);
      flashes.delete(v);
      if (v.cohesion) {
        meltsChanged = true;
        wake();
      }
      nears.delete(v);
      shownCohesive.delete(v);
      v.near = undefined;
      const pulled = pulls.get(v);
      if (pulled) {
        pulls.delete(v);
        v.held = false;
        const host = hostOf(v);
        if (host && pulled.moved) host.style.translate = "";
        if (host && pulled.scaled) host.style.scale = "";
      }
      const a = mirrored.get(v);
      if (a) {
        mirrored.delete(v);
        window.clearTimeout(a.timer);
        gl.deleteTexture(a.pic.tex);
      }
      const p = painted.get(v);
      if (!p) return;
      painted.delete(v);
      gl.deleteTexture(p.back.tex);
      gl.deleteTexture(p.front.tex);
    },
    wake,
    light: (v, how) => {
      if (v.button === true || how?.press) {
        triggerFlash(
          v,
          undefined,
          undefined,
          undefined,
          how?.on,
          how?.press === true && v.button !== true,
          how?.brief
        );
      } else {
        triggerFlash(v, undefined, undefined, how?.on ?? hostOf(v) ?? undefined, undefined, false, how?.brief);
      }
    },
    lit: (v) => (flashes.get(v)?.glow.x ?? 0) > 0.004 || (lights.get(v)?.glow.x ?? 0) > 0.004,
    drive: (step) => {
      drivers.add(step);
      wake();
      return () => {
        drivers.delete(step);
      };
    },
    resolveColor,
    getStats: () => ({
      draws: stats.draws,
      skipped: stats.skipped,
      uploads: stats.uploads,
      activeViews: views.size,
      running: raf !== 0,
    }),
  };
}

const TONE_LIQUID_ENGINE_GLOBAL_KEY = "__toneLiquidEngineV2__";

function getGlobalToneLiquidEngine(): ToneLiquidEngine | null | undefined {
  return (globalThis as unknown as Record<string, ToneLiquidEngine | null | undefined>)[
    TONE_LIQUID_ENGINE_GLOBAL_KEY
  ];
}

function setGlobalToneLiquidEngine(engine: ToneLiquidEngine | null | undefined): void {
  (globalThis as unknown as Record<string, ToneLiquidEngine | null | undefined>)[
    TONE_LIQUID_ENGINE_GLOBAL_KEY
  ] = engine;
}

export function getToneLiquidEngine(): ToneLiquidEngine | null {
  if (typeof window === "undefined") return null;
  if (isToneLiquidOpticsRestricted()) return null;
  let singleton = getGlobalToneLiquidEngine();
  if (singleton === undefined) {
    singleton = createToneLiquidEngine();
    setGlobalToneLiquidEngine(singleton);
  }
  return singleton;
}
