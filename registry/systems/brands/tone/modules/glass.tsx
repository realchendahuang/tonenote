"use client";

import * as React from "react";
import { toneCn } from "./cn";

/**
 * Zero-rerender pointer specular glint handler for Liquid Glass controls.
 * Writes `--tone-glint-x`, `--tone-glint-y`, `--tone-glint-o` directly to element style on fine pointers.
 */
export function useToneGlassGlint(enabled = true) {
  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
      el.style.setProperty("--tone-glint-x", `${x}%`);
      el.style.setProperty("--tone-glint-y", `${y}%`);
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled]
  );

  const onPointerLeave = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  return { onPointerMove, onPointerLeave };
}

/* Zero-dependency Snell's Law convex bezel displacement map (opt-in Chromium native backdrop refraction) */
const TONE_SNELL_CACHE = new Map<string, string>();
let TONE_SNELL_LUT: Float32Array | null = null;

function getToneSnellLut(): Float32Array {
  if (TONE_SNELL_LUT) return TONE_SNELL_LUT;
  const n = 64;
  const lut = new Float32Array(n);
  let maxM = 1e-4;
  for (let i = 0; i < n; i++) {
    const inv = 1 - (i + 0.5) / n;
    const base = Math.max(1e-4, 1 - inv ** 4);
    const t1 = Math.atan(Math.min(12, inv ** 3 / base ** 0.75));
    const t2 = Math.asin(Math.max(-0.999, Math.min(0.999, Math.sin(t1) / 1.52)));
    lut[i] = Math.tan(t1 - t2);
    if (Math.abs(lut[i]) > maxM) maxM = Math.abs(lut[i]);
  }
  for (let i = 0; i < n; i++) lut[i] /= maxM;
  TONE_SNELL_LUT = lut;
  return lut;
}

/**
 * Tracks whether the current subtree is already mounted inside a Liquid Glass surface
 * (`ToneGlass`, `ToneDialog`, `ToneSheet`, `ToneDrawer`, `ToneCommandDialog`, `ToneMorphCard`).
 * Nested glass surfaces automatically degrade to `data-tone-surface="solid"` to prevent glass-on-glass stacking.
 */
export const ToneGlassSurfaceContext = React.createContext<boolean>(false);

function isChromiumSvgBackdropSupported(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isAppleMobileWebKit =
    /iPhone|iPad|iPod|FxiOS|EdgiOS/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isAppleMobileWebKit) return false;
  return /(?:Chrome|Chromium|Edg)\//.test(ua) && !/Firefox/i.test(ua);
}

function isGlassOpticsRestricted(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return Boolean(
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches ||
      window.matchMedia("(prefers-contrast: more)").matches ||
      window.matchMedia("(forced-colors: active)").matches
  );
}

function canUseToneSvgBackdrop(): boolean {
  if (!isChromiumSvgBackdropSupported()) return false;
  if (isGlassOpticsRestricted()) return false;
  return true;
}

function buildToneSnellMap(
  w: number,
  h: number,
  r: number,
  bezel: number,
  squircle = false
): string | null {
  if (typeof document === "undefined" || w < 18 || h < 18) return null;
  const s = Math.min(1, 160 / Math.max(w, h));
  const cw = Math.max(20, Math.round(w * s));
  const ch = Math.max(20, Math.round(h * s));
  const cr = Math.min(cw / 2, ch / 2, Math.max(2, r * s));
  const cb = Math.max(3, Math.min(cw / 2, ch / 2, bezel * s));
  const useSquircle = squircle && cr < Math.min(cw, ch) / 2 - 1;
  const key = `${cw}x${ch}:${Math.round(cr)}:${Math.round(cb)}:${useSquircle ? "sq" : "rd"}`;
  const hit = TONE_SNELL_CACHE.get(key);
  if (hit) return hit;

  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const lut = getToneSnellLut();
  const img = ctx.createImageData(cw, ch);
  const d = img.data;
  const hx = cw / 2;
  const hy = ch / 2;
  const ix = hx - cr;
  const iy = hy - cr;

  for (let y = 0; y < ch; y++) {
    const py = y + 0.5 - hy;
    const qy = Math.abs(py) - iy;
    for (let x = 0; x < cw; x++) {
      const px = x + 0.5 - hx;
      const qx = Math.abs(px) - ix;
      let sdf: number;
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        if (useSquircle) {
          const qx2 = qx * qx;
          const qy2 = qy * qy;
          const g = Math.pow(qx2 * qx2 + qy2 * qy2, 0.25);
          if (g > 1e-5) {
            const g3 = g * g * g;
            const gx = (qx * qx2) / g3;
            const gy = (qy * qy2) / g3;
            const gradLen = Math.hypot(gx, gy) || 1;
            sdf = (g - cr) / gradLen;
            nx = (px < 0 ? -1 : 1) * (gx / gradLen);
            ny = (py < 0 ? -1 : 1) * (gy / gradLen);
          } else {
            sdf = -cr;
          }
        } else {
          const len = Math.hypot(qx, qy);
          sdf = len - cr;
          if (len > 1e-5) {
            nx = (px < 0 ? -1 : 1) * (qx / len);
            ny = (py < 0 ? -1 : 1) * (qy / len);
          }
        }
      } else if (qx > qy) {
        sdf = qx - cr;
        nx = px < 0 ? -1 : 1;
      } else {
        sdf = qy - cr;
        ny = py < 0 ? -1 : 1;
      }
      const distIn = -sdf;
      let rv = 128;
      let gv = 128;
      if (distIn > 0 && distIn < cb) {
        const mag = lut[Math.min(lut.length - 1, Math.floor((distIn / cb) * lut.length))];
        rv = Math.max(0, Math.min(255, Math.round(128 - nx * mag * 127)));
        gv = Math.max(0, Math.min(255, Math.round(128 - ny * mag * 127)));
      }
      const o = (y * cw + x) * 4;
      d[o] = rv;
      d[o + 1] = gv;
      d[o + 2] = 128;
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/png");
  if (TONE_SNELL_CACHE.size > 40) {
    const first = TONE_SNELL_CACHE.keys().next().value;
    if (first) TONE_SNELL_CACHE.delete(first);
  }
  TONE_SNELL_CACHE.set(key, url);
  return url;
}

export type ToneGlassVariant = "regular" | "clear" | "elevated";
export type ToneGlassRadius = "md" | "lg" | "xl" | "2xl" | "pill";
export type ToneGlassClarity = "clear" | "regular" | "frosted" | "tinted";
export type ToneGlassOptical = "neutral" | "refraction";

export interface ToneGlassOptics {
  frost: number;
  clarity: ToneGlassClarity;
  blurPx: number;
  barBlurPx: number;
  svgBlur: number;
  refractionScale: number;
  dispersionPx: number;
  saturate: number;
  tintPercent: number;
  barTintPercent: number;
  sheenPercent: number;
}

/**
 * Single-source optical clarity curve — 1:1 aligned with `tokens.css` `[data-tone-glass-clarity]`.
 * Neutral optical defaults (`dispersionPx: 0`) keep floating chrome pure and cross-browser consistent;
 * `svgBlur` is calibrated at ~0.5x `blurPx` so opt-in `optical="refraction"` matches CSS `backdrop-filter`.
 */
export const TONE_GLASS_CLARITY_STOPS: ReadonlyArray<ToneGlassOptics & { id: ToneGlassClarity }> = [
  { id: "clear", clarity: "clear", frost: 0, blurPx: 6, barBlurPx: 14, svgBlur: 3, refractionScale: 24, dispersionPx: 0, saturate: 2.0, tintPercent: 22, barTintPercent: 48, sheenPercent: 34 },
  { id: "regular", clarity: "regular", frost: 33, blurPx: 14, barBlurPx: 22, svgBlur: 7, refractionScale: 18, dispersionPx: 0, saturate: 1.95, tintPercent: 44, barTintPercent: 74, sheenPercent: 44 },
  { id: "frosted", clarity: "frosted", frost: 67, blurPx: 24, barBlurPx: 28, svgBlur: 12, refractionScale: 10, dispersionPx: 0, saturate: 1.65, tintPercent: 68, barTintPercent: 84, sheenPercent: 54 },
  { id: "tinted", clarity: "tinted", frost: 100, blurPx: 34, barBlurPx: 38, svgBlur: 17, refractionScale: 4, dispersionPx: 0, saturate: 1.35, tintPercent: 86, barTintPercent: 92, sheenPercent: 64 },
];

/**
 * Interpolates continuous optical blur, tint opacity, saturation, and opt-in Snell bezel refraction
 * across Apple's 4 Liquid Glass clarity stops (Clear -> Regular -> Frosted -> Tinted).
 * RGB chromatic dispersion defaults to `0` (pure neutral optics).
 */
export function resolveToneGlassOptics(frostInput: number): ToneGlassOptics {
  const frost = Math.max(0, Math.min(100, Number.isFinite(frostInput) ? frostInput : 33));
  let lo = TONE_GLASS_CLARITY_STOPS[0];
  let hi = TONE_GLASS_CLARITY_STOPS[TONE_GLASS_CLARITY_STOPS.length - 1];
  for (let i = 0; i < TONE_GLASS_CLARITY_STOPS.length - 1; i++) {
    const a = TONE_GLASS_CLARITY_STOPS[i];
    const b = TONE_GLASS_CLARITY_STOPS[i + 1];
    if (frost >= a.frost && frost <= b.frost) {
      lo = a;
      hi = b;
      break;
    }
  }
  const span = Math.max(1, hi.frost - lo.frost);
  const t = (frost - lo.frost) / span;
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const clarity: ToneGlassClarity =
    frost < 17 ? "clear" : frost < 50 ? "regular" : frost < 84 ? "frosted" : "tinted";

  return {
    frost: Math.round(frost),
    clarity,
    blurPx: Math.round(lerp(lo.blurPx, hi.blurPx)),
    barBlurPx: Math.round(lerp(lo.barBlurPx, hi.barBlurPx)),
    svgBlur: Number(lerp(lo.svgBlur, hi.svgBlur).toFixed(2)),
    refractionScale: Math.round(lerp(lo.refractionScale, hi.refractionScale)),
    dispersionPx: Number(lerp(lo.dispersionPx, hi.dispersionPx).toFixed(1)),
    saturate: Number(lerp(lo.saturate, hi.saturate).toFixed(2)),
    tintPercent: Math.round(lerp(lo.tintPercent, hi.tintPercent)),
    barTintPercent: Math.round(lerp(lo.barTintPercent, hi.barTintPercent)),
    sheenPercent: Math.round(lerp(lo.sheenPercent, hi.sheenPercent)),
  };
}

const TONE_REFRACTION_SPEC: Record<
  ToneGlassVariant,
  { scale: number; blur: number; dispersion: number; sat: string }
> = {
  clear: { scale: 24, blur: 3, dispersion: 0, sat: "2" },
  regular: { scale: 18, blur: 7, dispersion: 0, sat: "1.95" },
  elevated: { scale: 12, blur: 10, dispersion: 0, sat: "1.7" },
};

export function useToneLiquidRefraction(
  ref: React.RefObject<HTMLElement | null>,
  options: {
    enabled?: boolean;
    variant?: ToneGlassVariant;
    bezelWidth?: number;
    strength?: number;
    dispersion?: number;
    blur?: number;
    saturate?: number;
    shapeKey?: string;
  } = {}
) {
  const {
    enabled = true,
    variant = "regular",
    bezelWidth = 26,
    strength,
    dispersion,
    blur,
    saturate,
    shapeKey,
  } = options;
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const filterId = `tn-lg-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [box, setBox] = React.useState({ w: 0, h: 0, r: 16, squircle: false });
  const [dispUrl, setDispUrl] = React.useState<string | null>(null);
  const [browserSupported] = React.useState(isChromiumSvgBackdropSupported);
  const [opticsRestricted, setOpticsRestricted] = React.useState(isGlassOpticsRestricted);
  const [surfaceDisabled, setSurfaceDisabled] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const queries = [
      window.matchMedia("(prefers-reduced-transparency: reduce)"),
      window.matchMedia("(prefers-contrast: more)"),
      window.matchMedia("(forced-colors: active)"),
    ];
    const sync = () => setOpticsRestricted(queries.some((mq) => mq.matches));
    sync();
    for (const mq of queries) {
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", sync);
      else mq.addListener(sync);
    }
    return () => {
      for (const mq of queries) {
        if (typeof mq.removeEventListener === "function") mq.removeEventListener("change", sync);
        else mq.removeListener(sync);
      }
    };
  }, []);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof document === "undefined") {
      setSurfaceDisabled(false);
      return;
    }

    const checkSurface = () => {
      const hasSolidOptOut = Boolean(
        el.closest('[data-tone-surface="solid"], [data-tone-surface="crisp"]')
      );
      const hasGlassAncestor = Boolean(
        el.parentElement?.closest('[data-tone-glass-surface="true"]')
      );
      setSurfaceDisabled(hasSolidOptOut || hasGlassAncestor);
    };

    checkSurface();
    if (typeof MutationObserver === "undefined") return;

    const observed: HTMLElement[] = [];
    let node: HTMLElement | null = el;
    while (node) {
      observed.push(node);
      if (node === document.documentElement) break;
      node = node.parentElement;
    }

    const observer = new MutationObserver(checkSurface);
    for (const target of observed) {
      observer.observe(target, {
        attributes: true,
        attributeFilter: ["data-tone-surface", "data-tone-glass-surface"],
      });
    }
    return () => observer.disconnect();
  }, [ref, enabled, insideGlass]);

  const effectiveEnabled = Boolean(
    enabled &&
      browserSupported &&
      !opticsRestricted &&
      !insideGlass &&
      !surfaceDisabled &&
      canUseToneSvgBackdrop()
  );

  React.useEffect(() => {
    if (!effectiveEnabled) {
      setDispUrl(null);
      return;
    }
    const el = ref.current;
    if (!el) {
      setDispUrl(null);
      return;
    }
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const w = Math.round(el.offsetWidth || rect.width);
      const h = Math.round(el.offsetHeight || rect.height);
      const cs = window.getComputedStyle(el);
      const pr = parseFloat(cs.borderTopLeftRadius) || 16;
      const maxR = Math.min(w, h) / 2;
      const r = Math.min(maxR, Math.round(pr));
      const cornerShape = cs.getPropertyValue("corner-shape").trim();
      const squircle =
        r < maxR - 1 && (cornerShape.includes("squircle") || cornerShape.includes("superellipse(2)"));
      setBox((p) =>
        p.w === w && p.h === h && p.r === r && p.squircle === squircle ? p : { w, h, r, squircle }
      );
    };
    const scheduleMeasure = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    ro?.observe(el);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [effectiveEnabled, ref, shapeKey]);

  React.useEffect(() => {
    if (!effectiveEnabled || box.w < 18 || box.h < 18) {
      setDispUrl(null);
      return;
    }
    let rafId = 0;
    rafId = window.requestAnimationFrame(() => {
      setDispUrl(buildToneSnellMap(box.w, box.h, box.r, bezelWidth, box.squircle));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [effectiveEnabled, box.w, box.h, box.r, box.squircle, bezelWidth]);

  const active = Boolean(effectiveEnabled && dispUrl && box.w > 0);
  const spec = TONE_REFRACTION_SPEC[variant];
  const scale = strength ?? spec.scale;
  const resolvedDispersion = Math.max(0, dispersion ?? spec.dispersion);
  const resolvedBlur = blur ?? spec.blur;
  const resolvedSat = saturate !== undefined ? String(saturate) : spec.sat;
  const useRgbDispersion = resolvedDispersion >= 0.4 && scale > 0;
  const rScale = Math.max(0, Number((scale - resolvedDispersion).toFixed(2)));
  const bScale = Number((scale + resolvedDispersion).toFixed(2));

  const backdropStyle: React.CSSProperties | undefined = active
    ? { backdropFilter: `url(#${filterId})`, WebkitBackdropFilter: `url(#${filterId})` }
    : undefined;

  const filterNode =
    active && dispUrl ? (
      <svg
        data-tone-glass-layer="true"
        width="0"
        height="0"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage
              href={dispUrl}
              x="0"
              y="0"
              width={box.w}
              height={box.h}
              preserveAspectRatio="none"
              result="map"
            />
            {useRgbDispersion ? (
              <>
                {(
                  [
                    ["R", rScale, "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"],
                    ["G", scale, "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"],
                    ["B", bScale, "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"],
                  ] as const
                ).map(([ch, sc, mat]) => (
                  <React.Fragment key={ch}>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale={sc}
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result={`d${ch}`}
                    />
                    <feColorMatrix in={`d${ch}`} type="matrix" values={mat} result={`c${ch}`} />
                  </React.Fragment>
                ))}
                <feBlend in="cR" in2="cG" mode="screen" result="cRG" />
                <feBlend in="cRG" in2="cB" mode="screen" result="disp" />
              </>
            ) : (
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
                result="disp"
              />
            )}
            <feColorMatrix in="disp" type="saturate" values={resolvedSat} result="sat" />
            <feGaussianBlur
              in="sat"
              stdDeviation={Math.max(0.01, resolvedBlur)}
              edgeMode="duplicate"
            />
          </filter>
        </defs>
      </svg>
    ) : null;

  return { backdropStyle, filterNode, active };
}

const GLASS_VARIANT_CLASS: Record<ToneGlassVariant, string> = {
  regular: "tone-glass",
  clear: "tone-glass-clear",
  elevated: "tone-glass-elevated",
};

const GLASS_RADIUS_CLASS: Record<ToneGlassRadius, string> = {
  md: "rounded-[var(--tone-radius-md)]",
  lg: "rounded-[var(--tone-radius-lg)]",
  xl: "rounded-[var(--tone-radius-xl)]",
  "2xl": "rounded-[var(--tone-radius-2xl)]",
  pill: "rounded-[var(--tone-radius-pill)]",
};

const GLASS_TONE_VARS: Record<"dark" | "light", Record<string, string>> = {
  dark: {
    "--tone-ink": "#fafafa",
    "--tone-ink-secondary": "#e4e4e7",
    "--tone-ink-muted": "rgba(250, 250, 250, 0.78)",
    "--tone-bg-hover": "rgba(255, 255, 255, 0.14)",
    "--tone-glass-tint-base": "#0e0e12",
    "--tone-glass-bg": "rgba(14, 14, 18, 0.5)",
    "--tone-glass-bg-clear": "rgba(14, 14, 18, 0.28)",
    "--tone-glass-bg-elevated": "rgba(14, 14, 18, 0.76)",
    "--tone-glass-border": "rgba(255, 255, 255, 0.11)",
    "--tone-glass-specular": "rgba(255, 255, 255, 0.34)",
    "--tone-glass-specular-mid": "rgba(255, 255, 255, 0.035)",
    "--tone-glass-specular-bottom": "rgba(255, 255, 255, 0.16)",
    "--tone-glass-glint": "rgba(255, 255, 255, 0.24)",
    "--tone-glass-shadow":
      "0 16px 40px -10px rgba(0, 0, 0, 0.64), 0 4px 12px -2px rgba(0, 0, 0, 0.36), inset 0 1px 0.5px rgba(255, 255, 255, 0.16), inset 0 -0.5px 1px rgba(255, 255, 255, 0.05)",
    "--tone-glass-shadow-sm":
      "0 6px 20px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28), inset 0 0.75px 0.5px rgba(255, 255, 255, 0.14), inset 0 -0.5px 0.5px rgba(255, 255, 255, 0.04)",
    "--tone-bg-popover": "#1d1d22",
  },
  light: {
    "--tone-ink": "#09090b",
    "--tone-ink-secondary": "#3f3f46",
    "--tone-ink-muted": "#52525b",
    "--tone-bg-hover": "rgba(9, 9, 11, 0.06)",
    "--tone-glass-tint-base": "#ffffff",
    "--tone-glass-bg": "rgba(255, 255, 255, 0.44)",
    "--tone-glass-bg-clear": "rgba(255, 255, 255, 0.22)",
    "--tone-glass-bg-elevated": "rgba(255, 255, 255, 0.74)",
    "--tone-glass-border": "rgba(9, 9, 11, 0.12)",
    "--tone-glass-specular": "rgba(255, 255, 255, 0.96)",
    "--tone-glass-specular-mid": "rgba(255, 255, 255, 0.2)",
    "--tone-glass-specular-bottom": "rgba(255, 255, 255, 0.72)",
    "--tone-glass-glint": "rgba(255, 255, 255, 0.78)",
    "--tone-glass-shadow":
      "0 12px 32px -10px rgba(9, 9, 11, 0.12), 0 2px 8px -2px rgba(9, 9, 11, 0.065), 0 0 0 0.5px rgba(9, 9, 11, 0.045), inset 0 1px 1.5px rgba(255, 255, 255, 0.92), inset 0 -1px 2px rgba(9, 9, 11, 0.06), inset 1px 0 1px rgba(255, 255, 255, 0.4)",
    "--tone-glass-shadow-sm":
      "0 4px 14px -4px rgba(9, 9, 11, 0.09), 0 1px 3px rgba(9, 9, 11, 0.055), 0 0 0 0.5px rgba(9, 9, 11, 0.04), inset 0 1px 1px rgba(255, 255, 255, 0.88), inset 0 -0.5px 1px rgba(9, 9, 11, 0.05)",
    "--tone-bg-popover": "#ffffff",
  },
};

export interface ToneGlassProps extends React.HTMLAttributes<HTMLElement> {
  variant?: ToneGlassVariant;
  rounded?: ToneGlassRadius;
  interactive?: boolean;
  specularGlint?: boolean;
  /**
   * Optical rendering mode:
   * - `"neutral"` (default): Cross-browser consistent CSS `backdrop-filter` + 45° Fresnel specular rim.
   * - `"refraction"`: Opt-in Chromium Snell's Law bezel refraction filter (for standalone pills/hero optics).
   */
  optical?: ToneGlassOptical;
  /** Legacy boolean opt-in for SVG bezel refraction; prefer `optical="refraction"`. */
  refraction?: boolean;
  bezelWidth?: number;
  refractionStrength?: number;
  dispersion?: number;
  frost?: number;
  tone?: "auto" | "light" | "dark";
  as?: "div" | "nav" | "header" | "section" | "aside";
}

/** Optical Liquid Glass surface for floating navigation, controls, and overlays. */
export const ToneGlass = React.forwardRef<HTMLElement, ToneGlassProps>(function ToneGlass(
  {
    variant = "regular",
    rounded = "2xl",
    interactive = false,
    specularGlint = true,
    optical,
    refraction,
    bezelWidth = 22,
    refractionStrength,
    dispersion,
    frost,
    tone = "auto",
    as = "div",
    className = "",
    style,
    onPointerMove,
    onPointerLeave,
    children,
    ...rest
  },
  forwardedRef
) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const explicitSurface = (rest as Record<string, unknown>)["data-tone-surface"];
  const isExplicitSolid = explicitSurface === "solid" || explicitSurface === "crisp";
  const hostRef = React.useRef<HTMLElement | null>(null);
  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      hostRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const frostOptics = React.useMemo(
    () => (frost !== undefined ? resolveToneGlassOptics(frost) : null),
    [frost]
  );

  const enableRefraction =
    optical !== undefined ? optical === "refraction" : Boolean(refraction);

  const glint = useToneGlassGlint(interactive && specularGlint && !insideGlass && !isExplicitSolid);
  const optics = useToneLiquidRefraction(hostRef, {
    enabled: enableRefraction && !insideGlass && !isExplicitSolid,
    variant,
    bezelWidth,
    strength: refractionStrength ?? frostOptics?.refractionScale,
    dispersion: dispersion ?? frostOptics?.dispersionPx,
    blur: frostOptics?.svgBlur,
    saturate: frostOptics?.saturate,
    shapeKey: rounded,
  });

  const Comp = as as React.ElementType;
  const resolvedSurfaceAttr = insideGlass ? "solid" : (explicitSurface as string | undefined);
  const isActiveGlassSurface = !insideGlass && !isExplicitSolid;

  const isBarEdge = (rest as Record<string, unknown>)["data-tone-glass-edge"] === "bar";
  const opticalVars = React.useMemo<React.CSSProperties | undefined>(() => {
    if (!isActiveGlassSurface) return undefined;
    const vars: Record<string, string> = tone !== "auto" ? { ...GLASS_TONE_VARS[tone] } : {};
    if (frostOptics) {
      const baseColor =
        tone === "dark"
          ? "#0e0e12"
          : tone === "light"
            ? "#ffffff"
            : "var(--tone-glass-tint-base)";
      const sheenColor =
        tone === "dark"
          ? "rgba(255, 255, 255, 0.16)"
          : tone === "light"
            ? "rgba(255, 255, 255, 0.88)"
            : "var(--tone-glass-sheen, rgba(255, 255, 255, 0.16))";
      const tintPct = isBarEdge ? frostOptics.barTintPercent : frostOptics.tintPercent;
      const blurVal = isBarEdge ? frostOptics.barBlurPx : frostOptics.blurPx;
      const tint = `color-mix(in srgb, ${baseColor} ${tintPct}%, transparent)`;
      const sheenTop = `color-mix(in srgb, ${sheenColor} ${frostOptics.sheenPercent}%, transparent)`;
      const sheenMid = `color-mix(in srgb, ${sheenColor} ${Math.round(frostOptics.sheenPercent * 0.22)}%, transparent)`;
      const sheenBottom = `color-mix(in srgb, ${sheenColor} ${Math.round(frostOptics.sheenPercent * 0.28)}%, transparent)`;
      const fill = `linear-gradient(176deg, ${sheenTop} 0%, ${sheenMid} 38%, transparent 74%, ${sheenBottom} 100%)`;
      vars["--tone-glass-bg"] = vars["--tone-glass-bg-clear"] = vars["--tone-glass-bg-elevated"] = tint;
      vars["--tone-glass-fill"] = vars["--tone-glass-fill-clear"] = vars["--tone-glass-fill-elevated"] = fill;
      vars["--tone-glass-blur"] = vars["--tone-glass-blur-clear"] = `${blurVal}px`;
      vars["--tone-glass-saturate"] = `${Math.round(frostOptics.saturate * 100)}%`;
    }
    return Object.keys(vars).length > 0 ? (vars as React.CSSProperties) : undefined;
  }, [frostOptics, tone, isActiveGlassSurface, isBarEdge]);

  const mergedStyle: React.CSSProperties | undefined =
    opticalVars || optics.backdropStyle || style
      ? { ...opticalVars, ...optics.backdropStyle, ...style }
      : undefined;

  return (
    <Comp
      ref={setRefs}
      style={mergedStyle}
      data-tone-glass-tone={tone !== "auto" ? tone : undefined}
      data-tone-glass-radius={rounded}
      data-tone-glass-optical={enableRefraction && isActiveGlassSurface ? "refraction" : undefined}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
      className={toneCn(
        "border",
        GLASS_VARIANT_CLASS[variant],
        GLASS_RADIUS_CLASS[rounded],
        interactive && !insideGlass && !isExplicitSolid && "tone-glass-interactive",
        className
      )}
      {...rest}
      data-tone-surface={resolvedSurfaceAttr}
      data-tone-glass-surface={isActiveGlassSurface ? "true" : undefined}
    >
      {optics.filterNode}
      <ToneGlassSurfaceContext.Provider value={insideGlass || isActiveGlassSurface}>
        {children}
      </ToneGlassSurfaceContext.Provider>
    </Comp>
  );
});

export interface ToneGlassPillProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "regular" | "clear";
  interactive?: boolean;
  optical?: ToneGlassOptical;
  frost?: number;
  tone?: "auto" | "light" | "dark";
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

/**
 * Floating Liquid Glass capsule pill for status strips, media controls, and compact chrome.
 */
export function ToneGlassPill({
  variant = "regular",
  interactive = true,
  optical,
  frost,
  tone = "auto",
  icon,
  badge,
  className = "",
  children,
  ...rest
}: ToneGlassPillProps) {
  return (
    <ToneGlass
      variant={variant}
      rounded="pill"
      interactive={interactive}
      optical={optical}
      frost={frost}
      tone={tone}
      className={toneCn(
        "inline-flex items-center gap-2 px-3.5 py-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]",
        className
      )}
      {...rest}
    >
      {icon && <span className="shrink-0 text-[var(--tone-ink-secondary)]">{icon}</span>}
      <span className="inline-flex min-w-0 items-center gap-1.5">{children}</span>
      {badge && <span className="shrink-0">{badge}</span>}
    </ToneGlass>
  );
}

export type ToneProgressiveBlurEdge = "top" | "bottom" | "left" | "right";
export type ToneProgressiveBlurIntensity = "subtle" | "regular" | "strong";

export interface ToneProgressiveBlurProps extends React.HTMLAttributes<HTMLDivElement> {
  edge?: ToneProgressiveBlurEdge;
  height?: number | string;
  intensity?: ToneProgressiveBlurIntensity;
  layers?: number;
}

const BLUR_DIR: Record<ToneProgressiveBlurEdge, string> = {
  top: "to bottom",
  bottom: "to top",
  left: "to right",
  right: "to left",
};
const BLUR_MAX: Record<ToneProgressiveBlurIntensity, number> = { subtle: 8, regular: 16, strong: 28 };

/** Multi-layer progressive edge blur with canvas-fade fallback under nested glass or solid/reduced-transparency modes. */
export function ToneProgressiveBlur({
  edge = "top",
  height = 48,
  intensity = "regular",
  layers = 4,
  className = "",
  style,
  ...rest
}: ToneProgressiveBlurProps) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const explicit = (rest as Record<string, unknown>)["data-tone-surface"];
  const isSolid = insideGlass || explicit === "solid" || explicit === "crisp";
  const n = Math.max(2, Math.min(6, Math.round(layers)));
  const dir = BLUR_DIR[edge];
  const size = typeof height === "number" ? `${height}px` : height;
  const maxBlur = BLUR_MAX[intensity];
  const zeroBg = "color-mix(in srgb, var(--tone-bg) 0%, transparent)";
  const fadeBg = `linear-gradient(${dir}, var(--tone-bg) 0%, ${zeroBg} 100%)`;
  const veilBg = `linear-gradient(${dir}, color-mix(in srgb, var(--tone-bg) 52%, transparent) 0%, ${zeroBg} 100%)`;

  return (
    <div
      aria-hidden="true"
      data-tone-progressive-blur={edge}
      data-tone-surface={isSolid ? "solid" : undefined}
      className={toneCn("relative pointer-events-none select-none overflow-hidden", className)}
      style={{
        ...(edge === "top" || edge === "bottom" ? { height: size } : { width: size }),
        ...(isSolid ? { backgroundImage: fadeBg } : {}),
        ...style,
      }}
      {...rest}
    >
      {!isSolid &&
        Array.from({ length: n }, (_, i) => {
          const end = Math.round(((n - i) / n) * 100);
          const hold = Math.max(0, Math.round(((n - i - 1) / n) * 100));
          const filter = `blur(${Number((maxBlur * ((i + 1) / n) ** 1.65 * 0.62).toFixed(1))}px)`;
          const mask = hold > 0
            ? `linear-gradient(${dir}, #000 0%, #000 ${hold}%, transparent ${end}%)`
            : `linear-gradient(${dir}, #000 0%, transparent ${end}%)`;
          return (
            <div
              key={i}
              data-tone-progressive-blur-layer="true"
              className="absolute inset-0"
              style={{ backdropFilter: filter, WebkitBackdropFilter: filter, maskImage: mask, WebkitMaskImage: mask }}
            />
          );
        })}
      {!isSolid && (
        <div
          data-tone-progressive-blur-layer="true"
          className="absolute inset-0"
          style={{ backgroundImage: veilBg }}
        />
      )}
    </div>
  );
}

export interface ToneScrollHeaderProps extends React.HTMLAttributes<HTMLElement> {
  threshold?: number;
  scrollTargetRef?: React.RefObject<HTMLElement | null>;
  sticky?: boolean;
  /** Appends a restrained progressive blur edge beneath the header once scrolled (default `false`). */
  progressiveBlur?: boolean;
  children: React.ReactNode;
}

/**
 * Scroll-aware header: flush and borderless against the canvas at rest,
 * smoothly floating into Apple Liquid Glass once scrolled past `threshold`.
 */
export function ToneScrollHeader({
  threshold = 8,
  scrollTargetRef,
  sticky = true,
  progressiveBlur = false,
  className = "",
  children,
  ...rest
}: ToneScrollHeaderProps) {
  const headerRef = React.useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const computeScrolled = (): boolean => {
      const explicit = scrollTargetRef?.current;
      if (explicit) return explicit.scrollTop > threshold;
      if (typeof window !== "undefined" && window.scrollY > threshold) return true;
      let el = headerRef.current?.parentElement ?? null;
      while (el && el !== document.documentElement) {
        if (el.scrollTop > threshold) return true;
        el = el.parentElement;
      }
      return false;
    };

    const sync = () => {
      const next = computeScrolled();
      setScrolled((prev) => (prev === next ? prev : next));
    };

    sync();
    const explicit = scrollTargetRef?.current;
    if (explicit) {
      explicit.addEventListener("scroll", sync, { passive: true });
      return () => explicit.removeEventListener("scroll", sync);
    }

    const onCaptureScroll = (e: Event) => {
      const target = e.target;
      if (
        target === document ||
        target === document.documentElement ||
        target === document.body ||
        target === window ||
        (target instanceof HTMLElement &&
          headerRef.current !== null &&
          target.contains(headerRef.current))
      ) {
        sync();
      }
    };

    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("scroll", onCaptureScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      document.removeEventListener("scroll", onCaptureScroll, { capture: true });
    };
  }, [threshold, scrollTargetRef]);

  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={scrolled && !insideGlass ? "true" : undefined}
      className={toneCn(
        "tone-scroll-header z-[var(--tone-z-header)] w-full",
        sticky ? "sticky top-0" : progressiveBlur && "relative",
        className
      )}
      {...rest}
    >
      <ToneGlassSurfaceContext.Provider value={scrolled || insideGlass}>
        {children}
      </ToneGlassSurfaceContext.Provider>
      {progressiveBlur && scrolled && !insideGlass && (
        <ToneProgressiveBlur
          edge="top"
          height={24}
          intensity="subtle"
          className="absolute inset-x-0 top-full"
        />
      )}
    </header>
  );
}
