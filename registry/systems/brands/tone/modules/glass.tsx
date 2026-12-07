"use client";

import * as React from "react";
import { toneCn } from "./cn";

export type ToneGlassGlintMode = "press" | "hover" | "both";

/**
 * Zero-rerender optical glint & press-glow handler for Liquid Glass controls.
 * - `"press"` (default, restrained Apple GLOW rule): never chases a resting pointer; fires a
 *   localized luminance burst at the press landing point (`pointerdown` / `Space` / `Enter`) and
 *   fades cleanly on release.
 * - `"hover"`: tracks fine pointers softly on hover.
 * - `"both"`: subtle hover sheen plus full press burst.
 */
export function useToneGlassGlint(
  enabled = true,
  options: { mode?: ToneGlassGlintMode } = {}
) {
  const mode = options.mode ?? "press";
  const allowHover = mode === "hover" || mode === "both";
  const allowPress = mode === "press" || mode === "both";

  const setPoint = React.useCallback((el: HTMLElement, clientX: number, clientY: number) => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.round(((clientX - rect.left) / rect.width) * 1000) / 10;
    const y = Math.round(((clientY - rect.top) / rect.height) * 1000) / 10;
    el.style.setProperty("--tone-glint-x", `${x}%`);
    el.style.setProperty("--tone-glint-y", `${y}%`);
  }, []);

  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !allowHover || e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      setPoint(el, e.clientX, e.clientY);
      el.style.setProperty("--tone-glint-o", "0.55");
    },
    [enabled, allowHover, setPoint]
  );

  const onPointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !allowPress || e.button !== 0) return;
      const el = e.currentTarget;
      setPoint(el, e.clientX, e.clientY);
      el.dataset.toneGlassPress = "true";
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled, allowPress, setPoint]
  );

  const releasePress = React.useCallback(
    (el: HTMLElement) => {
      delete el.dataset.toneGlassPress;
      if (!allowHover) {
        el.style.setProperty("--tone-glint-o", "0");
      }
    },
    [allowHover]
  );

  const onPointerUp = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      releasePress(e.currentTarget);
    },
    [releasePress]
  );

  const onPointerCancel = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      releasePress(e.currentTarget);
    },
    [releasePress]
  );

  const onPointerLeave = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    delete e.currentTarget.dataset.toneGlassPress;
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  const onKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (!enabled || !allowPress || e.repeat) return;
      if (e.key !== " " && e.key !== "Enter") return;
      const el = e.currentTarget;
      el.style.setProperty("--tone-glint-x", "50%");
      el.style.setProperty("--tone-glint-y", "50%");
      el.dataset.toneGlassPress = "true";
      el.style.setProperty("--tone-glint-o", "1");
    },
    [enabled, allowPress]
  );

  const onKeyUp = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key !== " " && e.key !== "Enter") return;
      releasePress(e.currentTarget);
    },
    [releasePress]
  );

  const onBlur = React.useCallback((e: React.FocusEvent<HTMLElement>) => {
    delete e.currentTarget.dataset.toneGlassPress;
    e.currentTarget.style.setProperty("--tone-glint-o", "0");
  }, []);

  return {
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
  };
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
 * Legacy boolean context tracking whether the current subtree is inside an elevated
 * floating Liquid Glass overlay (`ToneDialog`, `ToneSheet`, `TonePopover`, `ToneGlass` floating).
 * Preserved for 100% backward compatibility with all overlay primitives.
 */
export const ToneGlassSurfaceContext = React.createContext<boolean>(false);

export type ToneGlassTier = "substrate" | "vessel" | "lens" | "floating";
export type ToneGlassSurfaceLevel = ToneGlassTier | "none";

/**
 * Tier-aware Liquid Glass context distinguishing structural/container glass
 * (`"substrate"` / `"vessel"`) from focal interactive lenses (`"lens"`) and elevated
 * floating chrome (`"floating"`), so interactive controls inside glass cards never lose
 * their WebGL2 / Snell liquid refraction.
 */
export const ToneGlassTierContext = React.createContext<ToneGlassSurfaceLevel>("none");

export interface ToneGlassContextState {
  tier: ToneGlassSurfaceLevel;
  insideGlass: boolean;
  isInsideContainer: boolean;
  isInsideFloating: boolean;
  isInsideLens: boolean;
}

export function useToneGlassContext(): ToneGlassContextState {
  const legacyFloating = React.useContext(ToneGlassSurfaceContext);
  const tier = React.useContext(ToneGlassTierContext);
  const resolvedTier: ToneGlassSurfaceLevel =
    tier !== "none" ? tier : legacyFloating ? "floating" : "none";
  return {
    tier: resolvedTier,
    insideGlass: resolvedTier !== "none",
    isInsideContainer: resolvedTier === "substrate" || resolvedTier === "vessel",
    isInsideFloating: resolvedTier === "floating",
    isInsideLens: resolvedTier === "lens",
  };
}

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
  // Decoupled smooth refraction field radius (field vs. shape):
  // When a box has tight corners (cr < cb), computing bend direction from a virtual field whose
  // corner radius is at least `cb` eliminates harsh 45° diagonal crease seams inside square cards.
  const fieldR = Math.min(hx, hy, Math.max(cr, cb));
  const fix = hx - fieldR;
  const fiy = hy - fieldR;
  const decoupleField = fieldR > cr + 0.5;

  for (let y = 0; y < ch; y++) {
    const py = y + 0.5 - hy;
    const qy = Math.abs(py) - iy;
    const fqy = Math.abs(py) - fiy;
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
        if (decoupleField) {
          const fqx = Math.abs(px) - fix;
          if (fqx > 0 && fqy > 0) {
            const flen = Math.hypot(fqx, fqy);
            if (flen > 1e-5) {
              nx = (px < 0 ? -1 : 1) * (fqx / flen);
              ny = (py < 0 ? -1 : 1) * (fqy / flen);
            }
          } else if (fqx > fqy) {
            nx = px < 0 ? -1 : 1;
            ny = 0;
          } else {
            nx = 0;
            ny = py < 0 ? -1 : 1;
          }
        }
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
export type ToneGlassOptical = "liquid" | "refraction" | "neutral";
export type ToneGlassPreset = "clear" | "tinted" | "card" | "dialog" | "pill";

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
 * Clean achromatic Snell bezel refraction with subtle physical edge calibration (zero garish RGB haze).
 */
export const TONE_GLASS_CLARITY_STOPS: ReadonlyArray<ToneGlassOptics & { id: ToneGlassClarity }> = [
  { id: "clear", clarity: "clear", frost: 0, blurPx: 4, barBlurPx: 14, svgBlur: 0.5, refractionScale: 24, dispersionPx: 0.12, saturate: 1.5, tintPercent: 18, barTintPercent: 46, sheenPercent: 34 },
  { id: "regular", clarity: "regular", frost: 33, blurPx: 10, barBlurPx: 18, svgBlur: 4, refractionScale: 18, dispersionPx: 0.12, saturate: 1.5, tintPercent: 52, barTintPercent: 72, sheenPercent: 40 },
  { id: "frosted", clarity: "frosted", frost: 67, blurPx: 18, barBlurPx: 24, svgBlur: 8.5, refractionScale: 12, dispersionPx: 0, saturate: 1.48, tintPercent: 72, barTintPercent: 82, sheenPercent: 46 },
  { id: "tinted", clarity: "tinted", frost: 100, blurPx: 28, barBlurPx: 32, svgBlur: 12, refractionScale: 6, dispersionPx: 0, saturate: 1.4, tintPercent: 86, barTintPercent: 90, sheenPercent: 50 },
];

/**
 * Interpolates continuous optical blur, tint opacity, saturation, Snell bezel refraction,
 * and refined prismatic edge dispersion across Tone UI's 4 Liquid Glass clarity stops
 * (Clear -> Regular -> Frosted -> Tinted).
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
    dispersionPx: Number(lerp(lo.dispersionPx, hi.dispersionPx).toFixed(2)),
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
  clear: { scale: 24, blur: 0.5, dispersion: 0.12, sat: "1.5" },
  regular: { scale: 18, blur: 4.5, dispersion: 0.12, sat: "1.5" },
  elevated: { scale: 14, blur: 8.5, dispersion: 0, sat: "1.5" },
};

const TONE_TIER_REFRACTION_SPEC: Record<
  ToneGlassTier,
  { scale: number; blur: number; dispersion: number; sat: string; bezel: number }
> = {
  substrate: { scale: 10, blur: 10, dispersion: 0, sat: "1.4", bezel: 24 },
  vessel: { scale: 16, blur: 3, dispersion: 0, sat: "1.5", bezel: 22 },
  lens: { scale: 24, blur: 0.5, dispersion: 0.12, sat: "1.5", bezel: 20 },
  floating: { scale: 18, blur: 9.5, dispersion: 0, sat: "1.5", bezel: 24 },
};

export function useToneLiquidRefraction(
  ref: React.RefObject<HTMLElement | null>,
  options: {
    enabled?: boolean;
    tier?: ToneGlassTier;
    variant?: ToneGlassVariant;
    optical?: ToneGlassOptical;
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
    tier,
    variant = "regular",
    optical = "refraction",
    bezelWidth,
    strength,
    dispersion,
    blur,
    saturate,
    shapeKey,
  } = options;
  const glassCtx = useToneGlassContext();
  const filterId = `tn-lg-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [box, setBox] = React.useState({ w: 0, h: 0, r: 16, squircle: false });
  const [dispUrl, setDispUrl] = React.useState<string | null>(null);
  const [browserSupported] = React.useState(isChromiumSvgBackdropSupported);
  const [opticsRestricted, setOpticsRestricted] = React.useState(isGlassOpticsRestricted);
  const [surfaceDisabled, setSurfaceDisabled] = React.useState(false);

  const allowNestedLens = tier === "lens";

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
      // Only suppress redundant double SVG refraction when a non-lens glass sits inside a floating chrome overlay.
      // Interactive lenses and elements inside container glass (substrate / vessel) retain full Snell refraction!
      const hasFloatingAncestor =
        !allowNestedLens &&
        Boolean(el.parentElement?.closest('[data-tone-glass-surface="true"]'));
      setSurfaceDisabled(hasSolidOptOut || hasFloatingAncestor);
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
  }, [ref, enabled, allowNestedLens, glassCtx.isInsideFloating]);

  const effectiveEnabled = Boolean(
    enabled &&
      browserSupported &&
      !opticsRestricted &&
      (allowNestedLens || !glassCtx.isInsideFloating) &&
      !surfaceDisabled &&
      canUseToneSvgBackdrop()
  );

  const spec = tier ? TONE_TIER_REFRACTION_SPEC[tier] : TONE_REFRACTION_SPEC[variant];
  const resolvedBezelWidth = bezelWidth ?? (tier ? TONE_TIER_REFRACTION_SPEC[tier].bezel : 24);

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
      setDispUrl(buildToneSnellMap(box.w, box.h, box.r, resolvedBezelWidth, box.squircle));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [effectiveEnabled, box.w, box.h, box.r, box.squircle, resolvedBezelWidth]);

  const active = Boolean(effectiveEnabled && dispUrl && box.w > 0);
  const liquidBoost = optical === "liquid" ? 1.25 : 1;
  const baseScale = strength ?? spec.scale;
  const scale = Number((baseScale * liquidBoost).toFixed(2));
  const resolvedDispersion = Math.max(
    0,
    Number(((dispersion ?? spec.dispersion) * (optical === "liquid" ? 1.3 : 1)).toFixed(2))
  );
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

const GLASS_TIER_CLASS: Record<ToneGlassTier, string> = {
  substrate: "tone-glass-substrate",
  vessel: "tone-glass-vessel",
  lens: "tone-glass-lens",
  floating: "tone-glass-floating",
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
    "--tone-ink-secondary": "#e0e0e6",
    "--tone-ink-muted": "rgba(250, 250, 250, 0.74)",
    "--tone-bg-hover": "rgba(255, 255, 255, 0.1)",
    "--tone-glass-tint-base": "#141518",
    "--tone-glass-bg": "rgba(24, 25, 28, 0.66)",
    "--tone-glass-bg-clear": "rgba(24, 25, 28, 0.34)",
    "--tone-glass-bg-elevated": "rgba(28, 29, 34, 0.78)",
    "--tone-glass-substrate-bg": "rgba(13, 14, 16, 0.86)",
    "--tone-glass-vessel-bg": "rgba(40, 40, 42, 0.64)",
    "--tone-glass-lens-bg": "rgba(28, 29, 34, 0.56)",
    "--tone-glass-floating-bg": "rgba(14, 15, 18, 0.78)",
    "--tone-glass-border": "rgba(255, 255, 255, 0.14)",
    "--tone-glass-specular": "rgba(255, 255, 255, 0.42)",
    "--tone-glass-specular-mid": "rgba(255, 255, 255, 0.08)",
    "--tone-glass-specular-bottom": "rgba(255, 255, 255, 0.2)",
    "--tone-glass-glint": "rgba(255, 255, 255, 0.24)",
    "--tone-glass-press-glow": "rgba(255, 255, 255, 0.36)",
    "--tone-glass-shadow":
      "0 20px 48px -10px rgba(0, 0, 0, 0.62), 0 4px 12px -2px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    "--tone-glass-shadow-sm":
      "0 6px 18px -5px rgba(0, 0, 0, 0.48), 0 1.5px 4px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
    "--tone-bg-popover": "#141519",
  },
  light: {
    "--tone-ink": "#09090b",
    "--tone-ink-secondary": "#3f3f46",
    "--tone-ink-muted": "#52525b",
    "--tone-bg-hover": "rgba(10, 20, 40, 0.05)",
    "--tone-glass-tint-base": "#ffffff",
    "--tone-glass-bg": "rgba(255, 255, 255, 0.72)",
    "--tone-glass-bg-clear": "rgba(255, 255, 255, 0.32)",
    "--tone-glass-bg-elevated": "rgba(255, 255, 255, 0.84)",
    "--tone-glass-substrate-bg": "rgba(255, 255, 255, 0.86)",
    "--tone-glass-vessel-bg": "rgba(255, 255, 255, 0.82)",
    "--tone-glass-lens-bg": "rgba(255, 255, 255, 0.58)",
    "--tone-glass-floating-bg": "rgba(255, 255, 255, 0.78)",
    "--tone-glass-border": "rgba(10, 20, 40, 0.08)",
    "--tone-glass-specular": "rgba(255, 255, 255, 0.92)",
    "--tone-glass-specular-mid": "rgba(255, 255, 255, 0.22)",
    "--tone-glass-specular-bottom": "rgba(255, 255, 255, 0.62)",
    "--tone-glass-glint": "rgba(255, 255, 255, 0.82)",
    "--tone-glass-press-glow": "rgba(255, 255, 255, 0.94)",
    "--tone-glass-shadow":
      "0 16px 36px -8px rgba(0, 0, 0, 0.095), 0 3px 10px -2px rgba(0, 0, 0, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    "--tone-glass-shadow-sm":
      "0 4px 14px -3px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
    "--tone-bg-popover": "#ffffff",
  },
};

const GLASS_PRESET_TO_TIER: Record<ToneGlassPreset, ToneGlassTier> = {
  clear: "lens",
  tinted: "lens",
  card: "vessel",
  dialog: "floating",
  pill: "floating",
};

export interface ToneGlassProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Calibrated optical preset aligned with WebGL2 `ToneLiquidLayer` presets:
   * `"clear" | "tinted" | "card" | "dialog" | "pill"`.
   */
  preset?: ToneGlassPreset;
  /**
   * 4-Tier Liquid Glass hierarchy:
   * - `"substrate"`: Tier 1 calm architectural glass fallback.
   * - `"vessel"`: Tier 2 radial glass card surface (`blur = 3px`, borderless in light mode).
   * - `"lens"`: Tier 3 focal interactive crystal glass (buttons, switches, sliders, pills).
   * - `"floating"`: Tier 4 elevated refractive chrome (dialogs, sheets, popovers, docks).
   * When omitted, preserves backward-compatible `variant` mapping (`floating` chrome semantics).
   */
  tier?: ToneGlassTier;
  variant?: ToneGlassVariant;
  rounded?: ToneGlassRadius;
  interactive?: boolean;
  specularGlint?: boolean;
  /**
   * Glint & press light policy:
   * - `"press"` (default): localized press-point burst only (never chases a resting hover cursor).
   * - `"hover"`: soft fine-pointer hover sheen.
   * - `"both"`: soft hover sheen plus press burst.
   */
  glintMode?: ToneGlassGlintMode;
  /**
   * Optical rendering mode:
   * - `"refraction"` (DEFAULT): Real Snell's Law bezel refraction + subtle prismatic edge dispersion + 45° Fresnel rim.
   * - `"liquid"`: High-energy expressive crystal refraction & enhanced prism edge (for hero pills/docks; full WebGL2 primitives live in `glass-liquid`).
   * - `"neutral"`: Pure CSS `backdrop-filter` + 45° Fresnel specular rim without SVG displacement.
   */
  optical?: ToneGlassOptical;
  /** Legacy boolean toggle for SVG bezel refraction; prefer `optical="refraction" | "neutral" | "liquid"`. */
  refraction?: boolean;
  bezelWidth?: number;
  refractionStrength?: number;
  dispersion?: number;
  frost?: number;
  tone?: "auto" | "light" | "dark";
  as?: "div" | "nav" | "header" | "section" | "aside" | "button";
  type?: "button" | "submit" | "reset";
}

/** Unified 4-tier radical Liquid Glass optical surface with Snell refraction enabled by default. */
export const ToneGlass = React.forwardRef<HTMLElement, ToneGlassProps>(function ToneGlass(
  {
    preset,
    tier,
    variant = "regular",
    rounded = "2xl",
    interactive = false,
    specularGlint = true,
    glintMode = "press",
    optical,
    refraction,
    bezelWidth,
    refractionStrength,
    dispersion,
    frost,
    tone = "auto",
    as = "div",
    className = "",
    style,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
    children,
    ...rest
  },
  forwardedRef
) {
  const glassCtx = useToneGlassContext();
  const explicitSurface = (rest as Record<string, unknown>)["data-tone-surface"];
  const isExplicitSolid = explicitSurface === "solid" || explicitSurface === "crisp";
  const resolvedTierProp = tier ?? (preset ? GLASS_PRESET_TO_TIER[preset] : undefined);
  const effectiveTier: ToneGlassTier = resolvedTierProp ?? "floating";
  const resolvedVariant: ToneGlassVariant =
    preset === "clear" ? "clear" : preset === "dialog" ? "elevated" : variant;
  const isNested = glassCtx.insideGlass;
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

  const resolvedOptical: ToneGlassOptical =
    optical !== undefined
      ? optical
      : refraction !== undefined
        ? refraction
          ? "refraction"
          : "neutral"
        : "refraction";

  const enableRefraction = resolvedOptical === "refraction" || resolvedOptical === "liquid";
  const isActiveGlassSurface = !isExplicitSolid;

  const glint = useToneGlassGlint(
    (interactive || effectiveTier === "lens") && specularGlint && !isExplicitSolid,
    { mode: glintMode }
  );
  const optics = useToneLiquidRefraction(hostRef, {
    enabled: enableRefraction && isActiveGlassSurface,
    tier: resolvedTierProp,
    variant: resolvedVariant,
    optical: resolvedOptical,
    bezelWidth,
    strength: refractionStrength ?? frostOptics?.refractionScale,
    dispersion: dispersion ?? frostOptics?.dispersionPx,
    blur: frostOptics?.svgBlur,
    saturate: frostOptics?.saturate,
    shapeKey: rounded,
  });

  const Comp = as as React.ElementType;
  const resolvedSurfaceAttr = explicitSurface as string | undefined;

  const isBarEdge = (rest as Record<string, unknown>)["data-tone-glass-edge"] === "bar";
  const opticalVars = React.useMemo<React.CSSProperties | undefined>(() => {
    if (!isActiveGlassSurface) return undefined;
    const vars: Record<string, string> = tone !== "auto" ? { ...GLASS_TONE_VARS[tone] } : {};
    if (frostOptics) {
      const baseColor =
        tone === "dark"
          ? "#141518"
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
      const sheenMid = `color-mix(in srgb, ${sheenColor} ${Math.round(frostOptics.sheenPercent * 0.24)}%, transparent)`;
      const sheenBottom = `color-mix(in srgb, ${sheenColor} ${Math.round(frostOptics.sheenPercent * 0.34)}%, transparent)`;
      const fill = `linear-gradient(180deg, ${sheenTop} 0%, ${sheenMid} 42%, transparent 76%, ${sheenBottom} 100%)`;
      vars["--tone-glass-bg"] =
        vars["--tone-glass-bg-clear"] =
        vars["--tone-glass-bg-elevated"] =
        vars["--tone-glass-substrate-bg"] =
        vars["--tone-glass-vessel-bg"] =
        vars["--tone-glass-lens-bg"] =
        vars["--tone-glass-floating-bg"] =
          tint;
      vars["--tone-glass-fill"] =
        vars["--tone-glass-fill-clear"] =
        vars["--tone-glass-fill-elevated"] =
        vars["--tone-glass-substrate-fill"] =
        vars["--tone-glass-vessel-fill"] =
        vars["--tone-glass-lens-fill"] =
        vars["--tone-glass-floating-fill"] =
          fill;
      vars["--tone-glass-blur"] =
        vars["--tone-glass-blur-clear"] =
        vars["--tone-glass-substrate-blur"] =
        vars["--tone-glass-vessel-blur"] =
        vars["--tone-glass-lens-blur"] =
        vars["--tone-glass-floating-blur"] =
          `${blurVal}px`;
      const satStr = `${Math.round(frostOptics.saturate * 100)}%`;
      vars["--tone-glass-saturate"] =
        vars["--tone-glass-substrate-saturate"] =
        vars["--tone-glass-vessel-saturate"] =
        vars["--tone-glass-lens-saturate"] =
        vars["--tone-glass-floating-saturate"] =
          satStr;
    }
    return Object.keys(vars).length > 0 ? (vars as React.CSSProperties) : undefined;
  }, [frostOptics, tone, isActiveGlassSurface, isBarEdge]);

  const mergedStyle: React.CSSProperties | undefined =
    opticalVars || optics.backdropStyle || style
      ? { ...opticalVars, ...optics.backdropStyle, ...style }
      : undefined;

  const surfaceClass = resolvedTierProp
    ? toneCn(
        GLASS_TIER_CLASS[resolvedTierProp],
        (resolvedTierProp === "floating" || preset === "clear") &&
          resolvedVariant === "clear" &&
          "tone-glass-clear"
      )
    : GLASS_VARIANT_CLASS[resolvedVariant];

  const surfaceDataValue = !isActiveGlassSurface
    ? undefined
    : effectiveTier === "floating"
      ? "true"
      : effectiveTier;

  return (
    <Comp
      ref={setRefs}
      style={mergedStyle}
      data-tone-glass-tone={tone !== "auto" ? tone : undefined}
      data-tone-glass-radius={rounded}
      data-tone-glass-tier={isActiveGlassSurface ? effectiveTier : undefined}
      data-tone-glass-preset={isActiveGlassSurface ? preset : undefined}
      data-tone-glass-nested={isActiveGlassSurface && isNested ? "true" : undefined}
      data-tone-glass-optical={isActiveGlassSurface ? resolvedOptical : undefined}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerDown={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerDown(e);
        onPointerDown?.(e);
      }}
      onPointerUp={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerUp(e);
        onPointerUp?.(e);
      }}
      onPointerCancel={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerCancel(e);
        onPointerCancel?.(e);
      }}
      onPointerLeave={(e: React.PointerEvent<HTMLElement>) => {
        glint.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
      onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
        glint.onKeyDown(e);
        onKeyDown?.(e);
      }}
      onKeyUp={(e: React.KeyboardEvent<HTMLElement>) => {
        glint.onKeyUp(e);
        onKeyUp?.(e);
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        glint.onBlur(e);
        onBlur?.(e);
      }}
      className={toneCn(
        "border",
        surfaceClass,
        GLASS_RADIUS_CLASS[rounded],
        (interactive || effectiveTier === "lens") && !isExplicitSolid && "tone-glass-interactive",
        className
      )}
      {...rest}
      data-tone-surface={resolvedSurfaceAttr}
      data-tone-glass-surface={surfaceDataValue}
    >
      {optics.filterNode}
      <ToneGlassTierContext.Provider value={isActiveGlassSurface ? effectiveTier : glassCtx.tier}>
        <ToneGlassSurfaceContext.Provider
          value={
            isActiveGlassSurface
              ? effectiveTier === "floating" || glassCtx.isInsideFloating
              : glassCtx.isInsideFloating
          }
        >
          {children}
        </ToneGlassSurfaceContext.Provider>
      </ToneGlassTierContext.Provider>
    </Comp>
  );
});

export interface ToneGlassPillProps extends React.HTMLAttributes<HTMLDivElement> {
  tier?: ToneGlassTier;
  variant?: "regular" | "clear";
  interactive?: boolean;
  optical?: ToneGlassOptical;
  frost?: number;
  tone?: "auto" | "light" | "dark";
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

/**
 * Floating Liquid Glass crystal capsule pill for status strips, media controls, and compact chrome.
 */
export function ToneGlassPill({
  tier = "lens",
  variant = "regular",
  interactive = true,
  optical = "refraction",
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
      tier={tier}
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
  const glassCtx = useToneGlassContext();
  const explicit = (rest as Record<string, unknown>)["data-tone-surface"];
  const isSolid = glassCtx.isInsideFloating || explicit === "solid" || explicit === "crisp";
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

  const glassCtx = useToneGlassContext();
  const insideFloating = glassCtx.isInsideFloating;

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      data-tone-glass-tier={scrolled ? "floating" : undefined}
      data-tone-glass-surface={scrolled && !insideFloating ? "true" : undefined}
      className={toneCn(
        "tone-scroll-header z-[var(--tone-z-header)] w-full",
        sticky ? "sticky top-0" : progressiveBlur && "relative",
        className
      )}
      {...rest}
    >
      <ToneGlassTierContext.Provider value={scrolled ? "floating" : glassCtx.tier}>
        <ToneGlassSurfaceContext.Provider value={scrolled || insideFloating}>
          {children}
        </ToneGlassSurfaceContext.Provider>
      </ToneGlassTierContext.Provider>
      {progressiveBlur && scrolled && !insideFloating && (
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

/* ==========================================================================
 * ToneGlassSwap & ToneGlassReveal — Micro-Interaction Typography Primitives
 *   Zero-dependency, CJK & Emoji grapheme-safe (Intl.Segmenter), reduced-motion aware
 * ========================================================================== */

let TONE_GRAPHEME_SEGMENTER: { segment: (input: string) => Iterable<{ segment: string }> } | null | undefined;

function splitToneGraphemes(text: string): string[] {
  if (TONE_GRAPHEME_SEGMENTER === undefined) {
    const IntlWithSeg = Intl as unknown as {
      Segmenter?: new (
        locales?: string,
        options?: { granularity: "grapheme" }
      ) => { segment: (input: string) => Iterable<{ segment: string }> };
    };
    TONE_GRAPHEME_SEGMENTER =
      typeof Intl !== "undefined" && typeof IntlWithSeg.Segmenter === "function"
        ? new IntlWithSeg.Segmenter(undefined, { granularity: "grapheme" })
        : null;
  }
  if (TONE_GRAPHEME_SEGMENTER) {
    const out: string[] = [];
    for (const part of TONE_GRAPHEME_SEGMENTER.segment(text)) out.push(part.segment);
    return out;
  }
  return Array.from(text);
}

function sameToneSwapLook(a: React.ReactNode, b: React.ReactNode): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, idx) => sameToneSwapLook(item, b[idx]));
  }
  if (!React.isValidElement(a) || !React.isValidElement(b)) return false;
  if (a.type !== b.type || a.key !== b.key) return false;
  const pa = a.props as Record<string, unknown>;
  const pb = b.props as Record<string, unknown>;
  for (const key of new Set([...Object.keys(pa), ...Object.keys(pb)])) {
    const x = pa[key];
    const y = pb[key];
    if (key === "children") {
      if (!sameToneSwapLook(x as React.ReactNode, y as React.ReactNode)) return false;
    } else if (
      key === "icon" ||
      ((x === null || typeof x !== "object") && typeof x !== "function") ||
      ((y === null || typeof y !== "object") && typeof y !== "function")
    ) {
      if (!Object.is(x, y) && !(typeof x === "function" && typeof y === "function")) return false;
    }
  }
  return true;
}

export interface ToneGlassSwapProps {
  children?: React.ReactNode;
  /** Optional explicit key to force a subtle swap transition. */
  swapKey?: string | number;
  className?: string;
}

/**
 * Restrained label/icon swapper for glass controls.
 * - Initial paint renders static children with zero entrance flicker.
 * - Subsequent plain text changes emerge grapheme-by-grapheme (CJK/Emoji safe via `Intl.Segmenter`)
 *   out of a soft 4px blur; icons and elements rise gently as a single unit.
 * - Collapses automatically to calm 120ms opacity under `prefers-reduced-motion: reduce`.
 */
export function ToneGlassSwap({ children, swapKey, className = "" }: ToneGlassSwapProps) {
  const [state, setState] = React.useState<{
    look: React.ReactNode;
    key: string | number | undefined;
    turn: number;
  }>({ look: children, key: swapKey, turn: 0 });

  const many = Array.isArray(children);
  if (
    !many &&
    ((swapKey !== undefined && !Object.is(state.key, swapKey)) ||
      (swapKey === undefined && !sameToneSwapLook(state.look, children)))
  ) {
    setState({ look: children, key: swapKey, turn: state.turn + 1 });
  }

  if (many) {
    return (
      <>
        {children.map((child, idx) => (
          <ToneGlassSwap key={idx}>{child}</ToneGlassSwap>
        ))}
      </>
    );
  }

  if (
    state.turn === 0 ||
    children === null ||
    children === undefined ||
    typeof children === "boolean"
  ) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  if (typeof children === "string" || typeof children === "number") {
    const text = String(children);
    const graphemes = splitToneGraphemes(text);
    return (
      <span className={toneCn("inline-flex items-baseline", className)}>
        <span key={state.turn} aria-hidden="true" className="inline-flex whitespace-pre">
          {graphemes.map((char, idx) => (
            <span
              key={idx}
              data-tone-glass-swap-char=""
              style={{ "--tone-swap-i": idx } as React.CSSProperties}
            >
              {char}
            </span>
          ))}
        </span>
        <span className="sr-only">{text}</span>
      </span>
    );
  }

  return (
    <span
      key={state.turn}
      data-tone-glass-swap-in=""
      className={toneCn("inline-flex items-center", className)}
    >
      {children}
    </span>
  );
}

export interface ToneGlassRevealProps {
  /** Text label revealed alongside or in place of the icon. */
  label: React.ReactNode;
  /** Whether the text label is currently expanded. */
  shown: boolean;
  /** When `true`, keeps the leading icon visible and opens `label` beside it; otherwise cross-fades. */
  keepIcon?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const useToneGlassLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Smooth width-measuring icon-to-label reveal for compact Liquid Glass toolbar buttons.
 */
export function ToneGlassReveal({
  label,
  shown,
  keepIcon = true,
  children,
  className = "",
}: ToneGlassRevealProps) {
  const textRef = React.useRef<HTMLSpanElement | null>(null);
  const iconRef = React.useRef<HTMLSpanElement | null>(null);
  const [dims, setDims] = React.useState<{ word: number; icon: number } | null>(null);

  useToneGlassLayoutEffect(() => {
    const textEl = textRef.current;
    const iconEl = iconRef.current;
    if (!textEl) return;
    const measure = () => {
      const word = parseFloat(window.getComputedStyle(textEl).width) || textEl.offsetWidth;
      const icon = iconEl
        ? parseFloat(window.getComputedStyle(iconEl).width) || iconEl.offsetWidth
        : 0;
      if (word > 0 && (icon > 0 || !iconEl)) {
        setDims((prev) =>
          prev && Math.abs(prev.word - word) < 0.2 && Math.abs(prev.icon - icon) < 0.2
            ? prev
            : { word, icon }
        );
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(textEl);
    if (iconEl) ro.observe(iconEl);
    return () => ro.disconnect();
  }, [keepIcon, label]);

  if (keepIcon) {
    return (
      <span className={toneCn("inline-flex items-center", className)}>
        {children}
        <span
          aria-hidden={!shown}
          className="block overflow-hidden transition-[width,opacity] duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
          style={
            dims
              ? { width: shown ? dims.word : 0, opacity: shown ? 1 : 0 }
              : { maxWidth: shown ? 320 : 0, opacity: shown ? 1 : 0 }
          }
        >
          <span ref={textRef} className="block w-max ps-1.5 whitespace-nowrap">
            {label}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={toneCn(
        "relative grid items-center overflow-hidden transition-[width] duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] motion-reduce:transition-none",
        className
      )}
      style={{ width: dims ? (shown ? dims.word : dims.icon) : undefined }}
    >
      <span
        aria-hidden={!shown}
        className={toneCn(
          "col-start-1 row-start-1 block transition-opacity duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] motion-reduce:transition-none",
          !dims && !shown && "w-0"
        )}
        style={{ opacity: shown ? 1 : 0 }}
      >
        <span ref={textRef} className="block w-max whitespace-nowrap">
          {label}
        </span>
      </span>
      <span
        ref={iconRef}
        aria-hidden={shown}
        className="col-start-1 row-start-1 flex w-max items-center justify-self-start transition-opacity duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
        style={{ opacity: shown ? 0 : 1 }}
      >
        {children}
      </span>
    </span>
  );
}

export type ToneSpatialAmbient = "none" | "warm" | "cool" | "neutral" | "prism";

export interface ToneSpatialStageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render crisp architectural corner registration brackets (`┌ ┐ └ ┘`, default `true`). */
  frameMarks?: boolean;
  /** Subtle precision coordinate grid behind the focal visual (default `false`). */
  grid?: boolean;
  /** Crisp 40px radial-faded `.tone-optical-grid` refraction grid behind clear WebGL2 glass (default `false`). */
  opticalGrid?: boolean;
  /** Functional stateful radial ambient bloom (e.g. lamp warmth or climate state; default `"none"`). */
  ambient?: ToneSpatialAmbient;
  /** Normalized ambient glow intensity `0..1` (default `0.75`). */
  ambientIntensity?: number;
  /** Focal origin of the ambient radial bloom (default `"center"`). */
  ambientPosition?: "center" | "top";
}

/**
 * Architectural spatial focal stage with corner registration marks, optional crisp optical grid,
 * and coordinate-anchored `ToneSpatialPin` floating Liquid Glass callouts.
 */
export const ToneSpatialStage = React.forwardRef<HTMLDivElement, ToneSpatialStageProps>(
  function ToneSpatialStage(
    {
      frameMarks = true,
      grid = false,
      opticalGrid = false,
      ambient = "none",
      ambientIntensity = 0.75,
      ambientPosition = "center",
      className = "",
      style,
      children,
      ...props
    },
    ref
  ) {
    const clampedIntensity = Math.min(1, Math.max(0, ambientIntensity));
    const ambientOrigin = ambientPosition === "top" ? "50% 24%" : "50% 50%";
    const ambientBg =
      ambient === "warm"
        ? `radial-gradient(circle at ${ambientOrigin}, var(--tone-spectrum-glow-warm) 0%, transparent 66%)`
        : ambient === "cool"
          ? `radial-gradient(circle at ${ambientOrigin}, var(--tone-spectrum-glow-cool) 0%, transparent 66%)`
          : ambient === "neutral" || ambient === "prism"
            ? `radial-gradient(circle at ${ambientOrigin}, var(--tone-bg-hover) 0%, transparent 66%)`
            : null;

    return (
      <div
        ref={ref}
        data-tone-liquid-stage=""
        style={style}
        className={toneCn(
          "relative flex items-center justify-center",
          frameMarks && "tone-stage-frame",
          grid && "tone-precision-grid",
          className
        )}
        {...props}
      >
        {opticalGrid && (
          <div aria-hidden="true" className="tone-optical-grid pointer-events-none absolute inset-0" />
        )}
        {ambientBg && clampedIntensity > 0 && (
          <div
            aria-hidden="true"
            style={{
              opacity: clampedIntensity,
              background: ambientBg,
            }}
            className="tone-stage-ambient pointer-events-none absolute inset-0 transition-opacity duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
          />
        )}
        {children}
      </div>
    );
  }
);

ToneSpatialStage.displayName = "ToneSpatialStage";

export interface ToneSpatialPinProps {
  /** Horizontal coordinate inside `ToneSpatialStage` (e.g. `"50%"`, `"14%"`, `24`). */
  x: number | string;
  /** Vertical coordinate inside `ToneSpatialStage` (e.g. `"12%"`, `"84%"`, `16`). */
  y: number | string;
  /** Optional live status dot preceding the label. */
  dot?: boolean;
  /** Status dot hue (default `"neutral"`). */
  dotTone?: "neutral" | "accent" | "warm" | "success" | "danger";
  glassTone?: "auto" | "light" | "dark";
  interactive?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Coordinate-anchored floating Liquid Glass status callout pill for `ToneSpatialStage`.
 */
export function ToneSpatialPin({
  x,
  y,
  dot = false,
  dotTone = "neutral",
  glassTone = "auto",
  interactive = false,
  onClick,
  ariaLabel,
  className = "",
  children,
}: ToneSpatialPinProps) {
  const left = typeof x === "number" ? `${x}px` : x;
  const top = typeof y === "number" ? `${y}px` : y;
  const dotColor =
    dotTone === "warm"
      ? "bg-[var(--tone-spectrum-warm)]"
      : dotTone === "accent"
        ? "bg-[var(--tone-accent)]"
        : dotTone === "success"
          ? "bg-[var(--tone-success)]"
          : dotTone === "danger"
            ? "bg-[var(--tone-danger)]"
            : "bg-[var(--tone-ink-muted)]";

  const isButton = Boolean(onClick);

  return (
    <div
      style={{ left, top }}
      className={toneCn(
        "absolute z-10 -translate-x-1/2 -translate-y-1/2",
        !isButton && "pointer-events-none",
        className
      )}
    >
      <ToneGlass
        as={isButton ? "button" : "div"}
        type={isButton ? "button" : undefined}
        tier="lens"
        variant="elevated"
        rounded="pill"
        optical="refraction"
        tone={glassTone}
        interactive={interactive || isButton}
        onClick={onClick}
        aria-label={ariaLabel}
        className={toneCn(
          "tone-tabular inline-flex items-center gap-1.5 px-2.5 py-1 text-[length:var(--tone-text-xs)] leading-none font-medium whitespace-nowrap text-[var(--tone-ink)] shadow-[var(--tone-shadow-soft)]",
          isButton && "tone-focus tone-pressable cursor-pointer"
        )}
      >
        {dot && <span aria-hidden="true" className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", dotColor)} />}
        <span>{children}</span>
      </ToneGlass>
    </div>
  );
}
