"use client";

// Assembled deterministically from ./modules/* by scripts/build-registry.ts.
// Edit source files under registry/systems/brands/tone/modules/ and run `pnpm run build:registry`.

import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CornerDownLeft,
  Eye,
  EyeOff,
  FileCode2,
  FileText,
  Info,
  Loader2,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  Terminal,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  MotionConfig,
  type Transition,
  useDragControls,
} from "motion/react";
import * as React from "react";
import { createPortal } from "react-dom";

/* ==========================================================================
 * 0. Core Infrastructure Primitives (Class Merge, SSR Layout, Portal, Stack, Floating)
 * ========================================================================== */

const DISPLAY_TOKENS = new Set([
  "hidden",
  "block",
  "inline-block",
  "inline",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "table",
  "table-row",
  "table-cell",
  "inline-table",
  "contents",
  "flow-root",
]);

const POSITION_TOKENS = new Set(["static", "fixed", "absolute", "relative", "sticky"]);

const TEXT_SIZE_TOKENS = new Set([
  "text-2xs",
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const TEXT_ALIGN_TOKENS = new Set([
  "text-left",
  "text-center",
  "text-right",
  "text-justify",
  "text-start",
  "text-end",
]);

const TEXT_WRAP_TOKENS = new Set(["text-wrap", "text-nowrap", "text-balance", "text-pretty"]);

const TEXT_OVERFLOW_TOKENS = new Set(["text-ellipsis", "text-clip"]);

const BG_SIZE_TOKENS = new Set(["bg-auto", "bg-cover", "bg-contain"]);

const BG_POSITION_TOKENS = new Set([
  "bg-center",
  "bg-top",
  "bg-bottom",
  "bg-left",
  "bg-right",
  "bg-left-bottom",
  "bg-left-top",
  "bg-right-bottom",
  "bg-right-top",
]);

const BG_ATTACHMENT_TOKENS = new Set(["bg-fixed", "bg-local", "bg-scroll"]);

const FLEX_DIRECTION_TOKENS = new Set([
  "flex-row",
  "flex-row-reverse",
  "flex-col",
  "flex-col-reverse",
]);

const FLEX_WRAP_TOKENS = new Set(["flex-wrap", "flex-wrap-reverse", "flex-nowrap"]);

const FONT_WEIGHT_TOKENS = new Set([
  "font-thin",
  "font-extralight",
  "font-light",
  "font-normal",
  "font-medium",
  "font-semibold",
  "font-bold",
  "font-extrabold",
  "font-black",
]);

const FONT_FAMILY_TOKENS = new Set(["font-sans", "font-serif", "font-mono"]);

const BORDER_STYLE_TOKENS = new Set([
  "border-solid",
  "border-dashed",
  "border-dotted",
  "border-double",
  "border-hidden",
  "border-none",
]);

function splitClassModifiers(token: string): { prefix: string; base: string } {
  let depth = 0;
  let lastColon = -1;
  for (let i = 0; i < token.length; i += 1) {
    const ch = token[i];
    if (ch === "[") depth += 1;
    else if (ch === "]") depth = Math.max(0, depth - 1);
    else if (ch === ":" && depth === 0) lastColon = i;
  }
  if (lastColon === -1) return { prefix: "", base: token };
  return {
    prefix: token.slice(0, lastColon + 1),
    base: token.slice(lastColon + 1),
  };
}

function getConflictGroups(base: string): { group: string; clears?: string[] } | null {
  const clean = base.startsWith("!") ? base.slice(1) : base;
  if (DISPLAY_TOKENS.has(clean)) return { group: "display" };
  if (POSITION_TOKENS.has(clean)) return { group: "position" };
  if (TEXT_ALIGN_TOKENS.has(clean)) return { group: "text-align" };
  if (TEXT_WRAP_TOKENS.has(clean)) return { group: "text-wrap" };
  if (TEXT_OVERFLOW_TOKENS.has(clean)) return { group: "text-overflow" };
  if (FLEX_DIRECTION_TOKENS.has(clean)) return { group: "flex-direction" };
  if (FLEX_WRAP_TOKENS.has(clean)) return { group: "flex-wrap" };
  if (FONT_WEIGHT_TOKENS.has(clean)) return { group: "font-weight" };
  if (FONT_FAMILY_TOKENS.has(clean)) return { group: "font-family" };
  if (BORDER_STYLE_TOKENS.has(clean)) return { group: "border-style" };

  if (clean === "shrink" || /^shrink-/.test(clean)) return { group: "shrink" };
  if (clean === "grow" || /^grow-/.test(clean)) return { group: "grow" };
  if (/^opacity-/.test(clean)) return { group: "opacity" };
  if (/^leading-/.test(clean)) return { group: "leading" };
  if (/^tracking-/.test(clean)) return { group: "tracking" };

  if (clean === "border-collapse" || clean === "border-separate") {
    return { group: "border-collapse" };
  }
  if (/^border-spacing-/.test(clean)) return { group: "border-spacing" };
  if (clean === "border" || /^border-(0|2|4|8)$/.test(clean) || /^border-\[(length:|\d)/.test(clean)) {
    return {
      group: "border-width",
      clears: [
        "border-x-width",
        "border-y-width",
        "border-t-width",
        "border-r-width",
        "border-b-width",
        "border-l-width",
      ],
    };
  }
  if (/^border-x(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) {
    return { group: "border-x-width", clears: ["border-l-width", "border-r-width"] };
  }
  if (/^border-y(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) {
    return { group: "border-y-width", clears: ["border-t-width", "border-b-width"] };
  }
  if (/^border-t(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-t-width" };
  if (/^border-r(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-r-width" };
  if (/^border-b(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-b-width" };
  if (/^border-l(-(0|2|4|8|\[(length:|\d).*\]))?$/.test(clean)) return { group: "border-l-width" };
  if (/^border-/.test(clean) && !/^border-(t|r|b|l|x|y|s|e)-/.test(clean)) {
    return { group: "border-color" };
  }

  if (TEXT_SIZE_TOKENS.has(clean) || /^text-\[(length:|\d)/.test(clean)) {
    return { group: "text-size" };
  }
  if (/^text-shadow(-|$)/.test(clean)) return { group: "text-shadow" };
  if (/^text-/.test(clean)) return { group: "text-color" };

  if (/^p-/.test(clean)) return { group: "p", clears: ["px", "py", "pt", "pr", "pb", "pl"] };
  if (/^px-/.test(clean)) return { group: "px", clears: ["pl", "pr"] };
  if (/^py-/.test(clean)) return { group: "py", clears: ["pt", "pb"] };
  if (/^pt-/.test(clean)) return { group: "pt" };
  if (/^pr-/.test(clean)) return { group: "pr" };
  if (/^pb-/.test(clean)) return { group: "pb" };
  if (/^pl-/.test(clean)) return { group: "pl" };

  if (/^-?m-/.test(clean)) return { group: "m", clears: ["mx", "my", "mt", "mr", "mb", "ml"] };
  if (/^-?mx-/.test(clean)) return { group: "mx", clears: ["ml", "mr"] };
  if (/^-?my-/.test(clean)) return { group: "my", clears: ["mt", "mb"] };
  if (/^-?mt-/.test(clean)) return { group: "mt" };
  if (/^-?mr-/.test(clean)) return { group: "mr" };
  if (/^-?mb-/.test(clean)) return { group: "mb" };
  if (/^-?ml-/.test(clean)) return { group: "ml" };

  if (/^w-/.test(clean)) return { group: "w" };
  if (/^min-w-/.test(clean)) return { group: "min-w" };
  if (/^max-w-/.test(clean)) return { group: "max-w" };
  if (/^h-/.test(clean)) return { group: "h" };
  if (/^min-h-/.test(clean)) return { group: "min-h" };
  if (/^max-h-/.test(clean)) return { group: "max-h" };

  if (/^gap-x-/.test(clean)) return { group: "gap-x" };
  if (/^gap-y-/.test(clean)) return { group: "gap-y" };
  if (/^gap-/.test(clean)) return { group: "gap", clears: ["gap-x", "gap-y"] };

  if (/^overflow-x-/.test(clean)) return { group: "overflow-x" };
  if (/^overflow-y-/.test(clean)) return { group: "overflow-y" };
  if (/^overflow-/.test(clean)) return { group: "overflow", clears: ["overflow-x", "overflow-y"] };

  if (/^rounded(-|$)/.test(clean) && !/^rounded-(t|r|b|l|tl|tr|br|bl|s|e)-/.test(clean)) {
    return { group: "rounded" };
  }
  if (BG_SIZE_TOKENS.has(clean) || /^bg-\[length:/.test(clean)) return { group: "bg-size" };
  if (BG_POSITION_TOKENS.has(clean) || /^bg-\[position:/.test(clean)) {
    return { group: "bg-position" };
  }
  if (/^bg-(no-repeat|repeat(-x|-y|-round|-space)?)$/.test(clean)) return { group: "bg-repeat" };
  if (BG_ATTACHMENT_TOKENS.has(clean)) return { group: "bg-attachment" };
  if (/^bg-clip-/.test(clean)) return { group: "bg-clip" };
  if (/^bg-origin-/.test(clean)) return { group: "bg-origin" };
  if (/^bg-blend-/.test(clean)) return { group: "bg-blend" };
  if (
    clean === "bg-none" ||
    /^bg-(gradient|linear|radial|conic)-/.test(clean) ||
    /^bg-\[(url|image):/.test(clean) ||
    /^bg-\[url\(/.test(clean)
  ) {
    return { group: "bg-image" };
  }
  if (/^bg-/.test(clean)) return { group: "bg-color" };
  if (/^z-/.test(clean)) return { group: "z" };
  if (/^justify-/.test(clean)) return { group: "justify" };
  if (/^items-/.test(clean)) return { group: "items" };
  if (/^cursor-/.test(clean)) return { group: "cursor" };
  if (/^shadow(-|$)/.test(clean)) return { group: "shadow" };

  return null;
}

/**
 * Lightweight conflict-aware Tailwind class merger (zero external dependencies).
 * Correctly resolves `hidden` vs `flex/inline-flex/block/grid`, spacing, sizing, typography,
 * overflow, positioning and surface overrides per responsive/state modifier prefix.
 */
export function toneCn(...inputs: ReadonlyArray<string | false | null | undefined>): string {
  const tokens: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    const parts = input.trim().split(/\s+/);
    for (const part of parts) {
      if (part) tokens.push(part);
    }
  }
  if (tokens.length <= 1) return tokens[0] ?? "";

  const result: Array<string | null> = [];
  const groupIndex = new Map<string, number>();

  for (const token of tokens) {
    const { prefix, base } = splitClassModifiers(token);
    const conflict = getConflictGroups(base);
    if (conflict) {
      const key = `${prefix}${conflict.group}`;
      const prevIdx = groupIndex.get(key);
      if (prevIdx !== undefined) {
        result[prevIdx] = null;
      }
      if (conflict.clears) {
        for (const sub of conflict.clears) {
          const subKey = `${prefix}${sub}`;
          const subIdx = groupIndex.get(subKey);
          if (subIdx !== undefined) {
            result[subIdx] = null;
            groupIndex.delete(subKey);
          }
        }
      }
      groupIndex.set(key, result.length);
    }
    result.push(token);
  }

  return result.filter(Boolean).join(" ");
}

export type ToneLocale = "zh" | "en";

export interface ToneNumberFormatOptions {
  locale?: ToneLocale;
  compact?: boolean;
  decimals?: number;
  currency?: string;
  percent?: boolean;
  fallback?: string;
  asciiMinus?: boolean;
}

function resolveCurrencySymbol(intlLocale: string, currency: string): string {
  try {
    const part = new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    })
      .formatToParts(0)
      .find((p) => p.type === "currency");
    return part?.value ?? currency;
  } catch {
    return `${currency} `;
  }
}

/**
 * Precision tabular number formatter:
 * - Emits true typographic minus `−` (`\u2212`) by default (opt into ASCII `-` via `asciiMinus: true`)
 * - Deterministic localized compact notation (`万`/`亿` in zh, `K`/`M`/`B` in en)
 * - Safe em-dash `—` fallback for `null`, `undefined`, `NaN`, or `±Infinity`
 */
export function formatToneNumber(
  value: number | null | undefined,
  options?: ToneNumberFormatOptions
): string {
  const fallback = options?.fallback ?? "—";
  if (value === null || value === undefined || typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }

  const locale = options?.locale ?? "zh";
  const intlLocale = locale === "zh" ? "zh-CN" : "en-US";
  const isNegative = value < 0;
  const abs = Math.abs(value);
  const minus = options?.asciiMinus ? "-" : "\u2212";
  const decimals = options?.decimals;

  let formatted: string;

  if (options?.percent) {
    const pctOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { style: "percent", minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { style: "percent", maximumFractionDigits: 2 };
    formatted = new Intl.NumberFormat(intlLocale, pctOpts).format(abs);
  } else if (options?.compact) {
    let scaled = abs;
    let suffix = "";
    if (locale === "zh") {
      if (abs >= 1e8) {
        scaled = abs / 1e8;
        suffix = "亿";
      } else if (abs >= 1e4) {
        scaled = abs / 1e4;
        suffix = "万";
      }
    } else {
      if (abs >= 1e9) {
        scaled = abs / 1e9;
        suffix = "B";
      } else if (abs >= 1e6) {
        scaled = abs / 1e6;
        suffix = "M";
      } else if (abs >= 1e3) {
        scaled = abs / 1e3;
        suffix = "K";
      }
    }

    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : suffix
          ? { maximumFractionDigits: scaled >= 100 ? 0 : 1 }
          : { maximumFractionDigits: 2 };
    const body = `${new Intl.NumberFormat(intlLocale, numOpts).format(scaled)}${suffix}`;
    formatted = options.currency ? `${resolveCurrencySymbol(intlLocale, options.currency)}${body}` : body;
  } else if (options?.currency) {
    try {
      const curOpts: Intl.NumberFormatOptions = {
        style: "currency",
        currency: options.currency,
        currencyDisplay: "narrowSymbol",
        ...(decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : {}),
      };
      formatted = new Intl.NumberFormat(intlLocale, curOpts).format(abs);
    } catch {
      const numOpts: Intl.NumberFormatOptions =
        decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : { maximumFractionDigits: 2 };
      formatted = `${options.currency} ${new Intl.NumberFormat(intlLocale, numOpts).format(abs)}`;
    }
  } else {
    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { maximumFractionDigits: 3 };
    formatted = new Intl.NumberFormat(intlLocale, numOpts).format(abs);
  }

  return isNegative && /[1-9]/.test(formatted) ? `${minus}${formatted}` : formatted;
}

export const TONE_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const TONE_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const TONE_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
};

export const TONE_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 1,
};

export const TONE_SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 24,
  mass: 0.75,
};

export const TONE_ENTER_TRANSITION: Transition = {
  duration: 0.2,
  ease: TONE_EASE_OUT,
};

export const TONE_EXIT_TRANSITION: Transition = {
  duration: 0.13,
  ease: TONE_EASE_OUT,
};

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

/* Zero-dependency Snell's Law convex bezel displacement map (Chromium native backdrop refraction) */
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

function canUseToneSvgBackdrop(): boolean {
  if (!isChromiumSvgBackdropSupported()) return false;
  if (window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches) return false;
  return true;
}

function buildToneSnellMap(w: number, h: number, r: number, bezel: number): string | null {
  if (typeof document === "undefined" || w < 18 || h < 18) return null;
  const s = Math.min(1, 160 / Math.max(w, h));
  const cw = Math.max(20, Math.round(w * s));
  const ch = Math.max(20, Math.round(h * s));
  const cr = Math.min(cw / 2, ch / 2, Math.max(2, r * s));
  const cb = Math.max(3, Math.min(cw / 2, ch / 2, bezel * s));
  const key = `${cw}x${ch}:${Math.round(cr)}:${Math.round(cb)}`;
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
        const len = Math.hypot(qx, qy);
        sdf = len - cr;
        if (len > 1e-5) {
          nx = (px < 0 ? -1 : 1) * (qx / len);
          ny = (py < 0 ? -1 : 1) * (qy / len);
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

export interface ToneGlassOptics {
  /** Normalized frost intensity from 0 (Clear) to 100 (Tinted). */
  frost: number;
  /** Closest semantic Apple Liquid Glass preset. */
  clarity: ToneGlassClarity;
  /** CSS backdrop-filter blur radius in px. */
  blurPx: number;
  /** Sticky bar & scroll header blur radius in px. */
  barBlurPx: number;
  /** Chromium SVG feGaussianBlur stdDeviation. */
  svgBlur: number;
  /** Chromium SVG Snell bezel displacement scale in px. */
  refractionScale: number;
  /** Chromium SVG RGB chromatic aberration split delta in px (3.2px Clear -> 0px Tinted). */
  dispersionPx: number;
  /** Backdrop color saturation multiplier (e.g. 1.85 -> 185%). */
  saturate: number;
  /** Adaptive glass tint mix percentage (24% Clear -> 88% Tinted). */
  tintPercent: number;
  /** Sticky header & chrome bar tint mix percentage (38% Clear -> 92% Tinted). */
  barTintPercent: number;
  /** Top specular sheen strength percentage. */
  sheenPercent: number;
}

export const TONE_GLASS_CLARITY_STOPS: ReadonlyArray<{
  id: ToneGlassClarity;
  frost: number;
  blurPx: number;
  barBlurPx: number;
  svgBlur: number;
  refractionScale: number;
  dispersionPx: number;
  saturate: number;
  tintPercent: number;
  barTintPercent: number;
  sheenPercent: number;
}> = [
  { id: "clear", frost: 0, blurPx: 6, barBlurPx: 10, svgBlur: 0.7, refractionScale: 28, dispersionPx: 3.2, saturate: 2.05, tintPercent: 24, barTintPercent: 38, sheenPercent: 40 },
  { id: "regular", frost: 33, blurPx: 16, barBlurPx: 20, svgBlur: 2.8, refractionScale: 20, dispersionPx: 2.0, saturate: 1.85, tintPercent: 58, barTintPercent: 72, sheenPercent: 56 },
  { id: "frosted", frost: 67, blurPx: 26, barBlurPx: 30, svgBlur: 6.0, refractionScale: 11, dispersionPx: 0.8, saturate: 1.6, tintPercent: 76, barTintPercent: 84, sheenPercent: 68 },
  { id: "tinted", frost: 100, blurPx: 36, barBlurPx: 40, svgBlur: 10, refractionScale: 4, dispersionPx: 0, saturate: 1.35, tintPercent: 88, barTintPercent: 92, sheenPercent: 78 },
];

/**
 * Interpolates continuous optical blur, tint opacity, saturation, RGB dispersion, and Snell bezel
 * refraction across Apple's 4 Liquid Glass clarity stops (Clear -> Regular -> Frosted -> Tinted).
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
  clear: { scale: 24, blur: 1.2, dispersion: 1.0, sat: "1.85" },
  regular: { scale: 18, blur: 3.5, dispersion: 0, sat: "1.8" },
  elevated: { scale: 12, blur: 5.5, dispersion: 0, sat: "1.65" },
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
  } = options;
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const filterId = `tn-lg-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [box, setBox] = React.useState({ w: 0, h: 0, r: 16 });
  const [dispUrl, setDispUrl] = React.useState<string | null>(null);
  const [browserSupported] = React.useState(isChromiumSvgBackdropSupported);
  const [reducedTransparency, setReducedTransparency] = React.useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches)
      : false
  );
  const [surfaceDisabled, setSurfaceDisabled] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const sync = () => setReducedTransparency(mq.matches);
    sync();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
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
      !reducedTransparency &&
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
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      const pr = parseFloat(window.getComputedStyle(el).borderTopLeftRadius) || 16;
      const r = Math.min(w / 2, h / 2, Math.round(pr));
      setBox((p) => (p.w === w && p.h === h && p.r === r ? p : { w, h, r }));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [effectiveEnabled, ref]);

  React.useEffect(() => {
    if (!effectiveEnabled || box.w < 18 || box.h < 18) {
      setDispUrl(null);
      return;
    }
    setDispUrl(buildToneSnellMap(box.w, box.h, box.r, bezelWidth));
  }, [effectiveEnabled, box.w, box.h, box.r, bezelWidth]);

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
                <feDisplacementMap in="SourceGraphic" in2="map" scale={rScale} xChannelSelector="R" yChannelSelector="G" result="dR" />
                <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="cR" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="dG" />
                <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="cG" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={bScale} xChannelSelector="R" yChannelSelector="G" result="dB" />
                <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="cB" />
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
            <feGaussianBlur in="sat" stdDeviation={resolvedBlur} edgeMode="duplicate" />
          </filter>
        </defs>
      </svg>
    ) : null;

  return { backdropStyle, filterNode, active };
}

export interface ToneGlassProps extends React.HTMLAttributes<HTMLElement> {
  variant?: ToneGlassVariant;
  rounded?: ToneGlassRadius;
  interactive?: boolean;
  specularGlint?: boolean;
  /** Enables real Snell's Law convex bezel optical refraction in Chromium (default true). */
  refraction?: boolean;
  /** Bezel thickness in px for convex edge refraction (default 22). */
  bezelWidth?: number;
  /** Displacement strength in px (defaults by variant: clear 26, regular 20, elevated 14). */
  refractionStrength?: number;
  /** Subtle RGB chromatic dispersion delta in px at curved bevel edges (0 disables split). */
  dispersion?: number;
  /** Continuous frost/opacity calibration from 0 (Clear) to 100 (Tinted), mirroring Apple Liquid Glass settings. */
  frost?: number;
  /** Adaptive contrast surface override over dark media/foliage ("dark") or bright light media ("light"). */
  tone?: "auto" | "light" | "dark";
  as?: "div" | "nav" | "header" | "section" | "aside";
}

/**
 * Optical Liquid Glass surface for floating navigation, controls, and overlays.
 * Pairs Snell's Law convex edge refraction & RGB dispersion (Chromium) with dual-arc Fresnel CSS optics.
 * Never apply to primary content cards, tables, or prose blocks.
 */
export const ToneGlass = React.forwardRef<HTMLElement, ToneGlassProps>(function ToneGlass(
  {
    variant = "regular",
    rounded = "2xl",
    interactive = false,
    specularGlint = true,
    refraction = true,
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

  const glint = useToneGlassGlint(interactive && specularGlint && !insideGlass && !isExplicitSolid);
  const optics = useToneLiquidRefraction(hostRef, {
    enabled: refraction && !insideGlass && !isExplicitSolid,
    variant,
    bezelWidth,
    strength: refractionStrength ?? frostOptics?.refractionScale,
    dispersion: dispersion ?? frostOptics?.dispersionPx,
    blur: frostOptics?.svgBlur,
    saturate: frostOptics?.saturate,
  });

  const variantClass: Record<ToneGlassVariant, string> = {
    regular: "tone-glass",
    clear: "tone-glass-clear",
    elevated: "tone-glass-elevated",
  };

  const radiusClass: Record<ToneGlassRadius, string> = {
    md: "rounded-[var(--tone-radius-md)]",
    lg: "rounded-[var(--tone-radius-lg)]",
    xl: "rounded-[var(--tone-radius-xl)]",
    "2xl": "rounded-[var(--tone-radius-2xl)]",
    pill: "rounded-[var(--tone-radius-pill)]",
  };

  const Comp = as as React.ElementType;
  const resolvedSurfaceAttr = insideGlass ? "solid" : (explicitSurface as string | undefined);
  const isActiveGlassSurface = !insideGlass && !isExplicitSolid;

  const opticalVars = React.useMemo<React.CSSProperties | undefined>(() => {
    if (!isActiveGlassSurface) return undefined;
    const vars: Record<string, string> = {};
    if (tone === "dark") {
      vars["--tone-ink"] = "#fafafa";
      vars["--tone-ink-secondary"] = "#e4e4e7";
      vars["--tone-ink-muted"] = "rgba(250, 250, 250, 0.78)";
      vars["--tone-bg-hover"] = "rgba(255, 255, 255, 0.14)";
      vars["--tone-glass-border"] = "rgba(255, 255, 255, 0.22)";
      vars["--tone-glass-specular"] = "rgba(255, 255, 255, 0.56)";
      vars["--tone-glass-specular-bottom"] = "rgba(255, 255, 255, 0.26)";
      vars["--tone-bg-popover"] = "#18181b";
    } else if (tone === "light") {
      vars["--tone-ink"] = "#09090b";
      vars["--tone-ink-secondary"] = "#3f3f46";
      vars["--tone-ink-muted"] = "#52525b";
      vars["--tone-bg-hover"] = "rgba(9, 9, 11, 0.06)";
      vars["--tone-glass-border"] = "rgba(9, 9, 11, 0.09)";
      vars["--tone-glass-specular"] = "rgba(255, 255, 255, 0.96)";
      vars["--tone-glass-specular-bottom"] = "rgba(255, 255, 255, 0.72)";
      vars["--tone-bg-popover"] = "#ffffff";
    }
    if (frostOptics) {
      const baseColor =
        tone === "dark" ? "#18181b" : tone === "light" ? "#ffffff" : "var(--tone-bg-popover)";
      const sheenColor =
        tone === "dark"
          ? "rgba(255, 255, 255, 0.16)"
          : tone === "light"
            ? "rgba(255, 255, 255, 0.92)"
            : "var(--tone-glass-sheen, rgba(255, 255, 255, 0.18))";
      const tint = `color-mix(in srgb, ${baseColor} ${frostOptics.tintPercent}%, transparent)`;
      const sheenTop = `color-mix(in srgb, ${sheenColor} ${frostOptics.sheenPercent}%, transparent)`;
      const sheenMid = `color-mix(in srgb, ${sheenColor} ${Math.round(frostOptics.sheenPercent * 0.24)}%, transparent)`;
      vars["--tone-glass-bg"] = tint;
      vars["--tone-glass-bg-clear"] = tint;
      vars["--tone-glass-bg-elevated"] = tint;
      vars["--tone-glass-fill"] = `linear-gradient(180deg, ${sheenTop} 0%, ${sheenMid} 44%, transparent 100%)`;
      vars["--tone-glass-fill-clear"] = vars["--tone-glass-fill"];
      vars["--tone-glass-fill-elevated"] = vars["--tone-glass-fill"];
      vars["--tone-glass-blur"] = `${frostOptics.blurPx}px`;
      vars["--tone-glass-blur-clear"] = `${frostOptics.blurPx}px`;
      vars["--tone-glass-saturate"] = `${Math.round(frostOptics.saturate * 100)}%`;
    }
    return Object.keys(vars).length > 0 ? (vars as React.CSSProperties) : undefined;
  }, [frostOptics, tone, isActiveGlassSurface]);

  const mergedStyle: React.CSSProperties | undefined =
    opticalVars || optics.backdropStyle || style
      ? { ...opticalVars, ...optics.backdropStyle, ...style }
      : undefined;

  return (
    <Comp
      ref={setRefs}
      style={mergedStyle}
      data-tone-glass-tone={tone !== "auto" ? tone : undefined}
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
        variantClass[variant],
        radiusClass[rounded],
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
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

/**
 * Floating Liquid Glass capsule pill for status strips, media controls, and compact chrome.
 */
export function ToneGlassPill({
  variant = "regular",
  interactive = true,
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

export interface ToneScrollHeaderProps extends React.HTMLAttributes<HTMLElement> {
  threshold?: number;
  scrollTargetRef?: React.RefObject<HTMLElement | null>;
  sticky?: boolean;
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
      className={toneCn("tone-scroll-header z-[var(--tone-z-header)] w-full", sticky && "sticky top-0", className)}
      {...rest}
    >
      <ToneGlassSurfaceContext.Provider value={scrolled || insideGlass}>
        {children}
      </ToneGlassSurfaceContext.Provider>
    </header>
  );
}

/* ==========================================================================
 * 0.2 Animated SVG Icon Suite (24 lucide-animated-grade Micro-Interaction Icons)
 * ========================================================================== */

export interface ToneAnimatedIconProps {
  size?: number;
  strokeWidth?: number;
  absoluteStrokeWidth?: boolean;
  active?: boolean;
  hovered?: boolean;
  className?: string;
}

export const TONE_ICON_STROKE = 1.5;

export const TONE_ICON_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
} as const;

export type ToneIconSize = keyof typeof TONE_ICON_SIZES;
export type ToneIconWeight = "outline" | "duotone" | "filled";

export interface ToneNativeIconEntry {
  web: string;
  sfSymbol: string;
  materialSymbol: string;
}

export const TONE_NATIVE_ICON_MAP = {
  search: { web: "Search", sfSymbol: "magnifyingglass", materialSymbol: "search" },
  bell: { web: "Bell", sfSymbol: "bell", materialSymbol: "notifications" },
  trash: { web: "Trash2", sfSymbol: "trash", materialSymbol: "delete" },
  send: { web: "Send", sfSymbol: "paperplane", materialSymbol: "send" },
  settings: { web: "Settings", sfSymbol: "gearshape", materialSymbol: "settings" },
  refresh: { web: "RefreshCw", sfSymbol: "arrow.clockwise", materialSymbol: "refresh" },
  check: { web: "Check", sfSymbol: "checkmark", materialSymbol: "check" },
  copy: { web: "Copy", sfSymbol: "doc.on.doc", materialSymbol: "content_copy" },
  sparkles: { web: "Sparkles", sfSymbol: "sparkles", materialSymbol: "auto_awesome" },
  "sun-moon": { web: "SunMoon", sfSymbol: "circle.lefthalf.filled", materialSymbol: "contrast" },
  lock: { web: "Lock", sfSymbol: "lock", materialSymbol: "lock" },
  menu: { web: "Menu", sfSymbol: "line.3.horizontal", materialSymbol: "menu" },
  heart: { web: "Heart", sfSymbol: "heart", materialSymbol: "favorite" },
  bookmark: { web: "Bookmark", sfSymbol: "bookmark", materialSymbol: "bookmark" },
  folder: { web: "Folder", sfSymbol: "folder", materialSymbol: "folder" },
  terminal: { web: "Terminal", sfSymbol: "terminal", materialSymbol: "terminal" },
  download: { web: "Download", sfSymbol: "arrow.down.to.line", materialSymbol: "download" },
  upload: { web: "Upload", sfSymbol: "arrow.up.to.line", materialSymbol: "upload" },
  eye: { web: "Eye", sfSymbol: "eye", materialSymbol: "visibility" },
  zap: { web: "Zap", sfSymbol: "bolt", materialSymbol: "bolt" },
  shield: { web: "ShieldCheck", sfSymbol: "checkmark.shield", materialSymbol: "verified_user" },
  plus: { web: "Plus", sfSymbol: "plus", materialSymbol: "add" },
  "arrow-right": { web: "ArrowRight", sfSymbol: "arrow.right", materialSymbol: "arrow_forward" },
  layers: { web: "Layers", sfSymbol: "square.3.layers.3d", materialSymbol: "layers" },
  close: { web: "X", sfSymbol: "xmark", materialSymbol: "close" },
  "chevron-down": { web: "ChevronDown", sfSymbol: "chevron.down", materialSymbol: "expand_more" },
  "chevron-right": { web: "ChevronRight", sfSymbol: "chevron.right", materialSymbol: "chevron_right" },
  info: { web: "Info", sfSymbol: "info.circle", materialSymbol: "info" },
  warning: { web: "AlertTriangle", sfSymbol: "exclamationmark.triangle", materialSymbol: "warning" },
  error: { web: "AlertCircle", sfSymbol: "xmark.circle", materialSymbol: "error" },
  success: { web: "CheckCircle2", sfSymbol: "checkmark.circle", materialSymbol: "check_circle" },
  calendar: { web: "Calendar", sfSymbol: "calendar", materialSymbol: "calendar_today" },
} as const satisfies Record<string, ToneNativeIconEntry>;

export type ToneNativeIconKey = keyof typeof TONE_NATIVE_ICON_MAP;

export interface ToneIconProps {
  icon: React.ComponentType<any>;
  size?: ToneIconSize | number;
  strokeWidth?: number;
  weight?: ToneIconWeight;
  absoluteStrokeWidth?: boolean;
  className?: string;
  "aria-hidden"?: boolean;
  label?: string;
}

/**
 * Unified precision icon wrapper: normalizes optical 1.5px strokes (`absoluteStrokeWidth`),
 * standardized size tokens (`xs`..`xl`), and subtle monochrome `duotone`/`filled` active states.
 */
export function ToneIcon({
  icon: Icon,
  size = "md",
  strokeWidth = TONE_ICON_STROKE,
  weight = "outline",
  absoluteStrokeWidth = true,
  className = "",
  "aria-hidden": ariaHidden,
  label,
}: ToneIconProps) {
  const px = typeof size === "number" ? size : TONE_ICON_SIZES[size];
  const fillProps =
    weight === "filled"
      ? { fill: "currentColor" }
      : weight === "duotone"
        ? { fill: "currentColor", fillOpacity: 0.14 }
        : { fill: "none" };
  return (
    <Icon
      size={px}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth={absoluteStrokeWidth}
      {...fillProps}
      aria-label={label}
      role={label ? "img" : undefined}
      aria-hidden={label ? ariaHidden : (ariaHidden ?? true)}
      data-tone-icon-weight={weight !== "outline" ? weight : undefined}
      className={toneCn("shrink-0", className)}
    />
  );
}

function iconSw(size: number, sw: number, abs?: boolean): number {
  return abs && size > 0 ? Number(((sw * 24) / size).toFixed(2)) : sw;
}

function useIconActive(hovered?: boolean, active?: boolean) {
  const [selfHover, setSelfHover] = React.useState(false);
  return {
    isOn: Boolean(active || hovered || selfHover),
    handlers: {
      onMouseEnter: () => setSelfHover(true),
      onMouseLeave: () => setSelfHover(false),
    },
  };
}

export function ToneIconBell({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={isOn ? { rotate: [0, -14, 12, -8, 4, 0] } : { rotate: 0 }} transition={{ duration: 0.55, ease: TONE_EASE_OUT }} style={{ originX: "50%", originY: "15%" }} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" fill="currentColor" fillOpacity={active ? 0.18 : isOn ? 0.08 : 0} />
      <motion.path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" animate={isOn ? { x: [0, 1.4, -1.2, 0.8, 0] } : { x: 0 }} transition={{ duration: 0.55, ease: TONE_EASE_OUT }} />
    </motion.svg>
  );
}

export function ToneIconTrash({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.g animate={isOn ? { y: -1.6, rotate: -10 } : { y: 0, rotate: 0 }} transition={TONE_SPRING_TACTILE} style={{ originX: "12px", originY: "6px", transformBox: "view-box" }}>
        <path d="M3 6h18" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </motion.g>
      <motion.g animate={isOn ? { y: 0.6 } : { y: 0 }} transition={TONE_SPRING_TACTILE}>
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <line x1="10" x2="10" y1="11" y2="17" />
        <line x1="14" x2="14" y1="11" y2="17" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconSend({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 overflow-visible ${className}`} aria-hidden="true">
      <motion.g animate={isOn ? { x: [0, 2.5, 1.2], y: [0, -2.5, -1.2], scale: [1, 1.04, 1] } : { x: 0, y: 0, scale: 1 }} transition={TONE_SPRING_TACTILE}>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconSearch({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={isOn ? { x: [0, -1, 1.5, 0], y: [0, -1.2, 0.5, 0], scale: 1.06 } : { x: 0, y: 0, scale: 1 }} transition={{ duration: 0.45, ease: TONE_EASE_OUT }} className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </motion.svg>
  );
}

export function ToneIconSettings({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: isOn ? 90 : 0 }} transition={TONE_SPRING_GENTLE} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </motion.svg>
  );
}

export function ToneIconRefresh({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: isOn ? 180 : 0 }} transition={TONE_SPRING_GENTLE} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </motion.svg>
  );
}

export function ToneIconCheck({ size = 16, strokeWidth = 1.85, absoluteStrokeWidth: abs, active = true, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.path d="M4 12.5 9.5 18 20 6.5" initial={{ pathLength: active ? 0 : 1, opacity: active ? 0 : 1 }} animate={{ pathLength: isOn ? 1 : 0.85, opacity: 1 }} transition={{ duration: 0.28, ease: TONE_EASE_OUT }} />
    </motion.svg>
  );
}

export function ToneIconCopy({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, false);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, active ? 2 : strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={toneCn("shrink-0", active && "text-[var(--tone-success)]", className)} aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <motion.g key="checked" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.16, ease: TONE_EASE_OUT }} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }}>
            <motion.path d="M4 12.5 9.5 18 20 6.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.24, ease: TONE_EASE_OUT }} />
          </motion.g>
        ) : (
          <motion.g key="copy" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.14, ease: TONE_EASE_OUT }} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }}>
            <motion.rect width="14" height="14" x="8" y="8" rx="2" ry="2" animate={isOn ? { x: -1.5, y: -1.5 } : { x: 0, y: 0 }} transition={TONE_SPRING_TACTILE} />
            <motion.path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" animate={isOn ? { x: 1.2, y: 1.2 } : { x: 0, y: 0 }} transition={TONE_SPRING_TACTILE} />
          </motion.g>
        )}
      </AnimatePresence>
    </motion.svg>
  );
}

export function ToneIconSparkles({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" fill="currentColor" fillOpacity={active ? 0.2 : isOn ? 0.1 : 0} animate={isOn ? { scale: [1, 1.1, 1], rotate: [0, 12, 0] } : { scale: 1, rotate: 0 }} transition={{ duration: 0.45, ease: TONE_EASE_OUT }} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }} />
      <motion.path d="M20 3v4M22 5h-4" animate={isOn ? { scale: [1, 1.35, 1], opacity: [1, 0.5, 1] } : { scale: 1, opacity: 1 }} transition={{ duration: 0.45, delay: 0.06 }} style={{ originX: "20px", originY: "5px", transformBox: "view-box" }} />
    </motion.svg>
  );
}

export function ToneIconSunMoon({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: isOn ? 45 : 0 }} transition={TONE_SPRING_GENTLE} className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <motion.g animate={{ opacity: isOn ? 0.55 : 1, scale: isOn ? 0.88 : 1 }} transition={TONE_SPRING_SNAPPY} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }}>
        <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconLock({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <motion.path d="M7 11V7a5 5 0 0 1 10 0v4" animate={isOn ? { y: -2.2 } : { y: 0 }} transition={TONE_SPRING_TACTILE} />
    </motion.svg>
  );
}

export function ToneIconMenu({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.path d="M4 6 L20 6" animate={{ d: isOn ? "M6 6 L18 18" : "M4 6 L20 6" }} transition={TONE_SPRING_SNAPPY} />
      <motion.path d="M4 12 L20 12" animate={isOn ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.14 }} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }} />
      <motion.path d="M4 18 L20 18" animate={{ d: isOn ? "M6 18 L18 6" : "M4 18 L20 18" }} transition={TONE_SPRING_SNAPPY} />
    </motion.svg>
  );
}

export function ToneIconHeart({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={isOn ? { scale: [1, 1.2, 0.94, 1.06, 1] } : { scale: 1 }} transition={{ duration: 0.42, ease: TONE_EASE_OUT }} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="currentColor" fillOpacity={active ? 1 : isOn ? 0.14 : 0} />
    </motion.svg>
  );
}

export function ToneIconBookmark({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={isOn ? { scaleY: [1, 1.16, 0.95, 1], y: [0, -1, 0] } : { scaleY: 1, y: 0 }} transition={{ duration: 0.36, ease: TONE_EASE_OUT }} style={{ originY: "0%" }} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" fill="currentColor" fillOpacity={active ? 1 : isOn ? 0.14 : 0} />
    </motion.svg>
  );
}

export function ToneIconFolder({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" fill="currentColor" fillOpacity={active ? 0.14 : isOn ? 0.07 : 0} />
      <motion.path d="M2 10h20" animate={isOn ? { y: 1.5, opacity: 0.85 } : { y: 0, opacity: 0.35 }} transition={TONE_SPRING_TACTILE} />
    </motion.svg>
  );
}

export function ToneIconTerminal({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.polyline points="4 17 10 11 4 5" animate={isOn ? { x: [0, 2, 0] } : { x: 0 }} transition={{ duration: 0.35, ease: TONE_EASE_OUT }} />
      <motion.line x1="12" x2="20" y1="19" y2="19" animate={isOn ? { opacity: [1, 0.2, 1] } : { opacity: 1 }} transition={{ duration: 0.5 }} />
    </motion.svg>
  );
}

export function ToneIconDownload({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.g animate={isOn ? { y: 2.2 } : { y: 0 }} transition={TONE_SPRING_TACTILE}>
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconUpload({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.g animate={isOn ? { y: -2.4 } : { y: 0 }} transition={TONE_SPRING_TACTILE}>
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" x2="12" y1="3" y2="15" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconEye({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" animate={isOn ? { scaleY: [1, 0.25, 1] } : { scaleY: 1 }} transition={{ duration: 0.34, ease: TONE_EASE_OUT }} style={{ originX: "12px", originY: "12px", transformBox: "view-box" }} />
      <motion.circle cx="12" cy="12" r="3" animate={isOn ? { scale: [1, 0.5, 1] } : { scale: 1 }} transition={{ duration: 0.34, ease: TONE_EASE_OUT }} />
    </motion.svg>
  );
}

export function ToneIconZap({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={isOn ? { scale: [1, 1.15, 0.96, 1], rotate: [0, -6, 3, 0] } : { scale: 1, rotate: 0 }} transition={{ duration: 0.38, ease: TONE_EASE_OUT }} className={`shrink-0 ${className}`} aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" fillOpacity={active ? 1 : isOn ? 0.14 : 0} />
    </motion.svg>
  );
}

export function ToneIconShield({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" fill="currentColor" fillOpacity={active ? 0.16 : isOn ? 0.08 : 0} />
      <motion.path d="m9 12 2 2 4-4" animate={isOn ? { pathLength: [0, 1], opacity: [0.3, 1] } : { pathLength: 1, opacity: 1 }} transition={{ duration: 0.34, ease: TONE_EASE_OUT }} />
    </motion.svg>
  );
}

export function ToneIconPlus({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: active ? 45 : isOn ? 90 : 0 }} transition={TONE_SPRING_SNAPPY} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </motion.svg>
  );
}

export function ToneIconArrowRight({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.g animate={isOn ? { x: 2.5 } : { x: 0 }} transition={TONE_SPRING_TACTILE}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </motion.g>
    </motion.svg>
  );
}

export function ToneIconLayers({ size = 16, strokeWidth = TONE_ICON_STROKE, absoluteStrokeWidth: abs, active, hovered, className = "" }: ToneAnimatedIconProps) {
  const { isOn, handlers } = useIconActive(hovered, active);
  return (
    <motion.svg {...handlers} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconSw(size, strokeWidth, abs)} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <motion.polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fillOpacity={active ? 0.18 : isOn ? 0.09 : 0} animate={isOn ? { y: -1.4 } : { y: 0 }} transition={TONE_SPRING_TACTILE} />
      <polyline points="2 12 12 17 22 12" />
      <motion.polyline points="2 17 12 22 22 17" animate={isOn ? { y: 1.4 } : { y: 0 }} transition={TONE_SPRING_TACTILE} />
    </motion.svg>
  );
}

export type ToneAnimatedIconName =
  | "bell"
  | "trash"
  | "send"
  | "search"
  | "settings"
  | "refresh"
  | "copy"
  | "check"
  | "sparkles"
  | "sun-moon"
  | "lock"
  | "menu"
  | "heart"
  | "bookmark"
  | "folder"
  | "terminal"
  | "download"
  | "upload"
  | "eye"
  | "zap"
  | "shield"
  | "plus"
  | "arrow-right"
  | "layers";

export const TONE_ANIMATED_ICONS: ReadonlyArray<{
  name: ToneAnimatedIconName;
  labelZh: string;
  labelEn: string;
  component: React.ComponentType<ToneAnimatedIconProps>;
}> = [
  { name: "bell", labelZh: "通知摇铃", labelEn: "Bell", component: ToneIconBell },
  { name: "send", labelZh: "纸飞机发送", labelEn: "Send", component: ToneIconSend },
  { name: "search", labelZh: "放大镜探索", labelEn: "Search", component: ToneIconSearch },
  { name: "settings", labelZh: "阻尼齿轮", labelEn: "Settings", component: ToneIconSettings },
  { name: "refresh", labelZh: "弹簧刷新", labelEn: "Refresh", component: ToneIconRefresh },
  { name: "copy", labelZh: "复制画勾", labelEn: "Copy", component: ToneIconCopy },
  { name: "check", labelZh: "路径画勾", labelEn: "Check", component: ToneIconCheck },
  { name: "trash", labelZh: "掀盖删除", labelEn: "Trash", component: ToneIconTrash },
  { name: "sparkles", labelZh: "AI 星光", labelEn: "Sparkles", component: ToneIconSparkles },
  { name: "sun-moon", labelZh: "明暗切换", labelEn: "SunMoon", component: ToneIconSunMoon },
  { name: "lock", labelZh: "弹开锁扣", labelEn: "Lock", component: ToneIconLock },
  { name: "menu", labelZh: "菜单变形", labelEn: "Menu", component: ToneIconMenu },
  { name: "heart", labelZh: "心动收藏", labelEn: "Heart", component: ToneIconHeart },
  { name: "bookmark", labelZh: "书签弹落", labelEn: "Bookmark", component: ToneIconBookmark },
  { name: "folder", labelZh: "目录翻页", labelEn: "Folder", component: ToneIconFolder },
  { name: "terminal", labelZh: "终端命令", labelEn: "Terminal", component: ToneIconTerminal },
  { name: "download", labelZh: "落盘下载", labelEn: "Download", component: ToneIconDownload },
  { name: "upload", labelZh: "轻升上传", labelEn: "Upload", component: ToneIconUpload },
  { name: "eye", labelZh: "轻眨可见", labelEn: "Eye", component: ToneIconEye },
  { name: "zap", labelZh: "疾速闪电", labelEn: "Zap", component: ToneIconZap },
  { name: "shield", labelZh: "安全护盾", labelEn: "Shield", component: ToneIconShield },
  { name: "plus", labelZh: "旋转加号", labelEn: "Plus", component: ToneIconPlus },
  { name: "arrow-right", labelZh: "轻推前行", labelEn: "ArrowRight", component: ToneIconArrowRight },
  { name: "layers", labelZh: "图层呼吸", labelEn: "Layers", component: ToneIconLayers },
];

export function ToneAnimatedIcon({
  name,
  ...props
}: ToneAnimatedIconProps & { name: ToneAnimatedIconName }) {
  const found = TONE_ANIMATED_ICONS.find((i) => i.name === name);
  const Comp = found?.component ?? ToneIconSparkles;
  return <Comp {...props} />;
}

interface ToneAvatarOrbPalette {
  hue: string;
  accent: string;
}

const TONE_AVATAR_ORBS: readonly ToneAvatarOrbPalette[] = [
  // 0 · Graphite Stone (中性石墨)
  { hue: "#52525B", accent: "#A1A1AA" },
  // 1 · Cobalt Studio (功能钴蓝)
  { hue: "#0B7FFF", accent: "#60AAFF" },
  // 2 · Glacier Pine (青松石)
  { hue: "#0D9488", accent: "#2DD4BF" },
  // 3 · Indigo Ink (暮靛蓝)
  { hue: "#4F46E5", accent: "#818CF8" },
  // 4 · Nordic Moss (冷杉绿)
  { hue: "#16A34A", accent: "#4ADE80" },
  // 5 · Warm Ochre (暖砂珀)
  { hue: "#D97706", accent: "#FBBF24" },
  // 6 · Claret Dust (绛灰粉)
  { hue: "#E11D48", accent: "#FB7185" },
  // 7 · Slate Mist (岩灰蓝)
  { hue: "#475569", accent: "#94A3B8" },
] as const;

function hashToneAvatarSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function resolveToneAvatarPalette(seed: string): {
  palette: ToneAvatarOrbPalette;
  angle: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
} {
  const h = hashToneAvatarSeed(seed || "tone");
  const mix = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0;
  return {
    palette: TONE_AVATAR_ORBS[h % TONE_AVATAR_ORBS.length]!,
    angle: 135 + (h % 45),
    cx1: 22 + (mix % 18),
    cy1: 20 + ((mix >>> 5) % 18),
    cx2: 68 + ((mix >>> 10) % 16),
    cy2: 66 + ((mix >>> 15) % 18),
  };
}

function extractToneAvatarInitials(name: string, compact: boolean): string {
  const trimmed = name.trim();
  if (!trimmed) return "";

  if (/[\u4e00-\u9fff]/.test(trimmed)) {
    const clean = trimmed.replace(/\s+/g, "");
    if (compact) return clean.slice(-1);
    return clean.length >= 3 ? clean.slice(-2) : clean;
  }

  const parts = trimmed.split(/[\s._-]+/).filter(Boolean);
  if (compact) {
    return (parts[0]?.[0] ?? trimmed[0] ?? "").toUpperCase();
  }
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
  }

  const single = parts[0] ?? trimmed;
  const camelCaps = single.match(/[A-Z]/g);
  if (camelCaps && camelCaps.length >= 2) {
    return `${camelCaps[0]}${camelCaps[1]}`;
  }
  return single.slice(0, 2).toUpperCase();
}

function ToneAvatarAmbientDisc({ seed }: { seed: string }) {
  const rawId = React.useId();
  const uid = React.useMemo(() => `tone-orb-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [rawId]);
  const { palette, cx1, cy1, cx2, cy2 } = React.useMemo(() => resolveToneAvatarPalette(seed), [seed]);

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="pointer-events-none block h-full w-full"
    >
      <defs>
        <radialGradient id={`${uid}-a`} cx={`${cx1}%`} cy={`${cy1}%`} r="72%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.42" />
          <stop offset="62%" stopColor={palette.hue} stopOpacity="0.14" />
          <stop offset="100%" stopColor={palette.hue} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-b`} cx={`${cx2}%`} cy={`${cy2}%`} r="68%">
          <stop offset="0%" stopColor={palette.hue} stopOpacity="0.34" />
          <stop offset="100%" stopColor={palette.hue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${uid}-a)`} />
      <circle cx="32" cy="32" r="32" fill={`url(#${uid}-b)`} />
      <circle
        cx="32"
        cy="32"
        r="19"
        fill="none"
        stroke={palette.hue}
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <circle
        cx={Math.round(cx1 * 0.64)}
        cy={Math.round(cy1 * 0.64)}
        r="2.2"
        fill={palette.hue}
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function ToneAvatar({
  name,
  src,
  seed,
  size = "md",
  status,
  showInitials = true,
  compactInitials,
  className = "",
}: {
  name: string;
  src?: string;
  seed?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  status?: "online" | "busy" | "away" | "offline";
  showInitials?: boolean;
  compactInitials?: boolean;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  React.useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const sizeConfig = {
    xs: { box: "h-6 w-6", text: "text-[10.5px]", dot: "h-1.5 w-1.5 bottom-0 right-0" },
    sm: { box: "h-7 w-7", text: "text-[11px]", dot: "h-2 w-2 bottom-0 right-0" },
    md: { box: "h-8 w-8", text: "text-[11px] tracking-[-0.02em]", dot: "h-2 w-2 bottom-0 right-0" },
    lg: {
      box: "h-10 w-10",
      text: "text-[13px] tracking-[-0.02em]",
      dot: "h-2.5 w-2.5 bottom-[1px] right-[1px]",
    },
    xl: {
      box: "h-12 w-12",
      text: "text-[15px] tracking-[-0.02em]",
      dot: "h-3 w-3 bottom-0.5 right-0.5",
    },
  }[size];

  const isCompact = compactInitials ?? (size === "xs" || size === "sm");
  const initials = React.useMemo(
    () => (showInitials ? extractToneAvatarInitials(name, isCompact) : ""),
    [name, showInitials, isCompact]
  );

  const resolvedSeed = (seed ?? name).trim().toLowerCase();
  const { palette, angle } = React.useMemo(
    () => resolveToneAvatarPalette(resolvedSeed),
    [resolvedSeed]
  );

  const statusColor = status
    ? {
        online: "var(--tone-success)",
        busy: "var(--tone-danger)",
        away: "var(--tone-warning)",
        offline: "var(--tone-ink-faint)",
      }[status]
    : null;

  return (
    <span className={toneCn("relative inline-flex shrink-0", className)}>
      {src && !imgFailed ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgFailed(true)}
          className={`rounded-full border border-[var(--tone-border)] object-cover ${sizeConfig.box}`}
        />
      ) : (
        <span
          role="img"
          aria-label={name}
          style={{
            background: initials
              ? `linear-gradient(${angle}deg, color-mix(in srgb, ${palette.hue} 9%, var(--tone-bg-surface)) 0%, color-mix(in srgb, ${palette.hue} 16%, var(--tone-bg-subtle)) 100%)`
              : `linear-gradient(${angle}deg, color-mix(in srgb, ${palette.hue} 11%, var(--tone-bg-surface)) 0%, color-mix(in srgb, ${palette.hue} 18%, var(--tone-bg-muted)) 100%)`,
            borderColor: `color-mix(in srgb, ${palette.hue} 20%, var(--tone-border))`,
          }}
          className={`relative inline-flex items-center justify-center overflow-hidden rounded-full border select-none ${sizeConfig.box}`}
        >
          {!initials && <ToneAvatarAmbientDisc seed={resolvedSeed} />}
          {initials && (
            <span
              style={{
                fontFamily: "var(--tone-font-sans)",
                color: `color-mix(in srgb, ${palette.hue} 52%, var(--tone-ink))`,
              }}
              className={`pointer-events-none relative flex items-center justify-center leading-none font-medium ${sizeConfig.text}`}
            >
              {initials}
            </span>
          )}
        </span>
      )}
      {statusColor && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: statusColor }}
          className={`absolute rounded-full ring-[1.5px] ring-[var(--tone-bg-card)] ${sizeConfig.dot}`}
        />
      )}
    </span>
  );
}

export function ToneAvatarGroup({
  items,
  max = 4,
  size = "sm",
  showInitials = true,
  className = "",
}: {
  items: ReadonlyArray<{ name: string; src?: string; seed?: string; showInitials?: boolean }>;
  max?: number;
  size?: "xs" | "sm" | "md" | "lg";
  showInitials?: boolean;
  className?: string;
}) {
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;
  const sizeClass = {
    xs: "h-6 w-6 text-[10px]",
    sm: "h-7 w-7 text-[10.5px]",
    md: "h-8 w-8 text-[11px]",
    lg: "h-10 w-10 text-xs",
  }[size];

  return (
    <div className={toneCn("inline-flex items-center -space-x-1.5", className)}>
      {shown.map((item, idx) => (
        <ToneAvatar
          key={`${item.name}-${idx}`}
          name={item.name}
          src={item.src}
          seed={item.seed}
          size={size}
          compactInitials
          showInitials={item.showInitials ?? showInitials}
          className="rounded-full ring-2 ring-[var(--tone-bg-surface)]"
        />
      ))}
      {extra > 0 && (
        <span
          className={`tone-tabular inline-flex items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-muted)] font-medium text-[var(--tone-ink-secondary)] ring-2 ring-[var(--tone-bg-surface)] ${sizeClass}`}
        >
          +{extra}
        </span>
      )}
    </div>
  );
}

export type ToneEmptyIllustrationVariant = "empty" | "search" | "error" | "inbox" | "offline" | "forbidden" | "not-found";

/**
 * Minimalist architectural SVG illustrations for empty, search, error, inbox, offline, forbidden, and not-found states.
 * Uses pure --tone-* semantic tokens for automatic Light/Dark parity and zero external assets.
 */
export function ToneEmptyIllustration({
  variant = "empty",
  className = "",
}: {
  variant?: ToneEmptyIllustrationVariant;
  className?: string;
}) {
  const rawId = React.useId();
  const uid = React.useMemo(() => `tone-empty-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [rawId]);

  if (variant === "offline") {
    return (
      <svg viewBox="0 0 96 64" fill="none" aria-hidden="true" className={toneCn("h-16 w-24 shrink-0", className)}>
        <rect x="18" y="10" width="60" height="44" rx="10" fill="var(--tone-bg-muted)" stroke="var(--tone-border)" strokeDasharray="3 3" />
        <path d="M32 30.5a22 22 0 0 1 32 0" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M37.5 36.2a14.5 14.5 0 0 1 21 0" stroke="var(--tone-ink-muted)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M43 41.5a7.5 7.5 0 0 1 10 0" stroke="var(--tone-ink)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="48" cy="46" r="2" fill="var(--tone-ink)" />
        <line x1="33" y1="47" x2="63" y2="17" stroke="var(--tone-bg-muted)" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="33" y1="47" x2="63" y2="17" stroke="var(--tone-warning)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="67" cy="20" r="3.5" fill="var(--tone-warning-soft)" stroke="var(--tone-warning)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (variant === "forbidden") {
    return (
      <svg viewBox="0 0 96 64" fill="none" aria-hidden="true" className={toneCn("h-16 w-24 shrink-0", className)}>
        <rect x="16" y="11" width="64" height="42" rx="9" fill="var(--tone-bg-surface)" stroke="var(--tone-border-strong)" />
        <line x1="24" y1="20" x2="40" y2="20" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="26" x2="34" y2="26" stroke="var(--tone-border)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="69" cy="20" r="4.5" fill="var(--tone-danger-soft)" stroke="var(--tone-danger)" strokeWidth="1.2" />
        <line x1="66.8" y1="20" x2="71.2" y2="20" stroke="var(--tone-danger)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M43 32v-3.5a5 5 0 0 1 10 0V32" stroke="var(--tone-ink)" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="38.5" y="32" width="19" height="14" rx="4" fill="var(--tone-bg-muted)" stroke="var(--tone-ink)" strokeWidth="1.5" />
        <circle cx="48" cy="38.5" r="1.6" fill="var(--tone-ink)" />
        <line x1="48" y1="40.1" x2="48" y2="42.2" stroke="var(--tone-ink)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "not-found") {
    return (
      <svg viewBox="0 0 96 64" fill="none" aria-hidden="true" className={toneCn("h-16 w-24 shrink-0", className)}>
        <rect x="16" y="15" width="38" height="36" rx="7" fill="var(--tone-bg-muted)" stroke="var(--tone-border)" strokeDasharray="3 3" />
        <rect x="34" y="10" width="44" height="44" rx="8" fill="var(--tone-bg-surface)" stroke="var(--tone-border-strong)" />
        <line x1="42" y1="19" x2="58" y2="19" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="42" y1="24.5" x2="52" y2="24.5" stroke="var(--tone-border)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="70" cy="19" r="2" fill="var(--tone-border-strong)" />
        <circle cx="56" cy="38" r="9.5" fill="var(--tone-accent-soft)" stroke="var(--tone-ink)" strokeWidth="1.4" />
        <path d="M53.6 35.6a2.5 2.5 0 0 1 4.7 1.1c0 1.5-2.3 1.8-2.3 3.2" stroke="var(--tone-accent)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="56" cy="42.4" r="1" fill="var(--tone-accent)" />
      </svg>
    );
  }

  if (variant === "search") {
    return (
      <svg
        viewBox="0 0 96 64"
        fill="none"
        aria-hidden="true"
        className={toneCn("h-16 w-24 shrink-0", className)}
      >
        <defs>
          <pattern id={`${uid}-grid`} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="var(--tone-border-strong)" fillOpacity="0.6" />
          </pattern>
        </defs>
        <rect x="8" y="6" width="80" height="52" rx="10" fill={`url(#${uid}-grid)`} opacity="0.45" />
        <rect
          x="14"
          y="12"
          width="48"
          height="34"
          rx="8"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border-strong)"
        />
        <line x1="22" y1="22" x2="40" y2="22" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="29" x2="34" y2="29" stroke="var(--tone-border)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="36" x2="30" y2="36" stroke="var(--tone-border)" strokeWidth="1.5" strokeLinecap="round" />
        <circle
          cx="58"
          cy="34"
          r="12"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-ink)"
          strokeWidth="1.5"
        />
        <circle cx="58" cy="34" r="7" fill="var(--tone-accent-soft)" />
        <circle cx="58" cy="34" r="2.2" fill="var(--tone-accent)" />
        <line
          x1="67"
          y1="43"
          x2="76"
          y2="52"
          stroke="var(--tone-ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "error") {
    return (
      <svg
        viewBox="0 0 96 64"
        fill="none"
        aria-hidden="true"
        className={toneCn("h-16 w-24 shrink-0", className)}
      >
        <line x1="12" y1="32" x2="84" y2="32" stroke="var(--tone-border)" strokeDasharray="3 3" />
        <rect
          x="14"
          y="21"
          width="26"
          height="22"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border-strong)"
        />
        <rect
          x="56"
          y="21"
          width="26"
          height="22"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border-strong)"
        />
        <line x1="21" y1="29" x2="33" y2="29" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="21" y1="35" x2="29" y2="35" stroke="var(--tone-border)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="63" y1="29" x2="75" y2="29" stroke="var(--tone-border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="72" cy="36" r="2.2" fill="var(--tone-danger)" />
        <circle cx="48" cy="32" r="7.5" fill="var(--tone-bg-surface)" stroke="var(--tone-danger)" strokeWidth="1.4" />
        <line x1="50.5" y1="29.5" x2="45.5" y2="34.5" stroke="var(--tone-danger)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="45.5" y1="29.5" x2="50.5" y2="34.5" stroke="var(--tone-danger)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "inbox") {
    return (
      <svg
        viewBox="0 0 96 64"
        fill="none"
        aria-hidden="true"
        className={toneCn("h-16 w-24 shrink-0", className)}
      >
        <rect
          x="22"
          y="10"
          width="52"
          height="16"
          rx="6"
          fill="var(--tone-bg-muted)"
          stroke="var(--tone-border)"
        />
        <path
          d="M18 33L25 18H71L78 33V46C78 48.7614 75.7614 51 73 51H23C20.2386 51 18 48.7614 18 46V33Z"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border-strong)"
          strokeLinejoin="round"
        />
        <path
          d="M18 33H35C36.6 36.8 40.5 39 48 39C55.5 39 59.4 36.8 61 33H78"
          stroke="var(--tone-ink-muted)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="25" r="7" fill="var(--tone-success-soft)" stroke="var(--tone-success)" strokeWidth="1.2" />
        <path
          d="M45 25.2L47.1 27.3L51.2 23"
          stroke="var(--tone-success-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className={toneCn("h-16 w-24 shrink-0", className)}
    >
      <rect
        x="22"
        y="9"
        width="52"
        height="34"
        rx="8"
        fill="var(--tone-bg-muted)"
        stroke="var(--tone-border)"
        strokeDasharray="3 3"
      />
      <rect
        x="15"
        y="18"
        width="66"
        height="36"
        rx="9"
        fill="var(--tone-bg-surface)"
        stroke="var(--tone-border-strong)"
      />
      <rect x="24" y="28" width="22" height="4" rx="2" fill="var(--tone-border-strong)" />
      <rect x="24" y="37" width="38" height="3.5" rx="1.75" fill="var(--tone-border)" />
      <rect x="24" y="44" width="24" height="3" rx="1.5" fill="var(--tone-border-subtle)" />
      <circle cx="69" cy="30" r="3.5" fill="var(--tone-accent-soft)" stroke="var(--tone-accent)" strokeWidth="1.2" />
    </svg>
  );
}

export function ToneEmptyState({
  icon,
  illustration = "empty",
  title,
  description,
  action,
  className = "",
}: {
  icon?: React.ReactNode;
  illustration?: ToneEmptyIllustrationVariant;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={toneCn(
        "flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-5 py-8 text-center",
        className
      )}
    >
      {icon ? (
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
          {icon}
        </div>
      ) : (
        <div className="mb-3">
          <ToneEmptyIllustration variant={illustration} />
        </div>
      )}
      <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
        {title}
      </div>
      {description && (
        <div className="mt-1 max-w-xs text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          {description}
        </div>
      )}
      {action && <div className="mt-3.5">{action}</div>}
    </div>
  );
}

const ToneLocaleContext = React.createContext<ToneLocale>("zh");

/**
 * Provides default UI locale (`"zh"` or `"en"`) to all Tone UI primitives.
 * Explicit component `locale` props always take precedence over this provider.
 */
export function ToneLocaleProvider({
  locale = "zh",
  children,
}: {
  locale?: ToneLocale;
  children: React.ReactNode;
}) {
  return <ToneLocaleContext.Provider value={locale}>{children}</ToneLocaleContext.Provider>;
}

/**
 * Reads the active Tone UI locale from `ToneLocaleProvider` (defaults to `"zh"`),
 * with optional explicit prop override.
 */
export function useToneLocale(override?: ToneLocale): ToneLocale {
  const ctx = React.useContext(ToneLocaleContext);
  return override ?? ctx;
}

/**
 * SSR-safe isomorphic layout effect (eliminates Next.js useLayoutEffect warnings).
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * SSR-safe CSS media query observer. Returns `false` on the server and syncs on mount.
 */
export function useToneMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, [query]);

  return matches;
}

/**
 * Viewport mobile breakpoint hook. Defaults to `< 768px` (`(max-width: 767px)`).
 */
export function useToneIsMobile(breakpointPx = 768): boolean {
  const maxWidth = Math.max(0, Math.floor(breakpointPx) - 1);
  return useToneMediaQuery(`(max-width: ${maxWidth}px)`);
}

export type ToneHapticKind =
  | "selection"
  | "impact-light"
  | "impact-medium"
  | "success"
  | "warning"
  | "error";

const TONE_HAPTIC_PATTERNS: Record<ToneHapticKind, number | number[]> = {
  selection: 6,
  "impact-light": 10,
  "impact-medium": 18,
  success: [10, 40, 14],
  warning: [16, 45, 16],
  error: [22, 40, 22, 40, 28],
};

/**
 * Tactile haptic feedback helper for touch devices.
 * SSR-safe, respects `prefers-reduced-motion: reduce`, and silently no-ops when unsupported.
 */
export function triggerToneHaptic(kind: ToneHapticKind = "selection"): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  if (typeof navigator.vibrate !== "function") return;
  try {
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    navigator.vibrate(TONE_HAPTIC_PATTERNS[kind] ?? TONE_HAPTIC_PATTERNS.selection);
  } catch {
    // Ignore browser autoplay/permission restrictions on vibration API
  }
}

/**
 * CJK IME composition guard: prevents committing forms/commands while confirming IME candidates.
 */
function isImeComposing(
  e: React.KeyboardEvent<unknown> | KeyboardEvent
): boolean {
  const native = "nativeEvent" in e ? e.nativeEvent : e;
  return Boolean(native.isComposing || e.keyCode === 229);
}

const TONE_INHERITED_DATA_ATTRS = [
  "data-tone-font-size",
  "data-density",
  "data-tone-density",
  "data-tone-accent",
  "data-tone-radius",
  "data-tone-surface",
  "data-tone-motion",
] as const;

function collectInheritedThemeState(source: HTMLElement | null): {
  attrs: Record<string, string>;
  inlineVars: Record<string, string>;
} {
  const attrs: Record<string, string> = {};
  const inlineVars: Record<string, string> = {};
  if (!source) return { attrs, inlineVars };

  let el: HTMLElement | null = source;
  while (el && el !== document.documentElement) {
    for (const attr of TONE_INHERITED_DATA_ATTRS) {
      if (!(attr in attrs)) {
        const val = el.getAttribute(attr);
        if (val !== null) attrs[attr] = val;
      }
    }
    if (el.style && el.style.length > 0) {
      for (let i = 0; i < el.style.length; i += 1) {
        const prop = el.style[i];
        if (prop && prop.startsWith("--tone-") && !(prop in inlineVars)) {
          inlineVars[prop] = el.style.getPropertyValue(prop);
        }
      }
    }
    if (el.hasAttribute("data-tn-brand")) break;
    el = el.parentElement;
  }
  return { attrs, inlineVars };
}

function resolvePortalContainer(
  explicit?: HTMLElement | null,
  ctx?: HTMLElement | null,
  anchor?: HTMLElement | null
): HTMLElement | null {
  if (typeof document === "undefined") return null;
  if (explicit) return explicit;
  if (ctx) return ctx;
  if (anchor) {
    const customRoot = anchor.closest<HTMLElement>("[data-tone-portal-root]");
    if (customRoot) return customRoot;
    const brandRoot = anchor.closest<HTMLElement>("[data-tn-brand]");
    if (brandRoot) return brandRoot;
  }
  return document.body;
}

const TonePortalContext = React.createContext<HTMLElement | null>(null);
const TonePortalOriginContext = React.createContext<React.RefObject<HTMLSpanElement | null> | null>(
  null
);

/**
 * Optional portal root provider for custom shadow roots, micro-frontends or ToneNote previews.
 */
export function TonePortalProvider({
  container = null,
  children,
}: {
  container?: HTMLElement | null;
  children: React.ReactNode;
}) {
  return <TonePortalContext.Provider value={container}>{children}</TonePortalContext.Provider>;
}

/**
 * Scope-aware portal primitive: mounts into `container ?? TonePortalProvider ?? closest('[data-tn-brand]') ?? document.body`,
 * preserves active Tone UI density/font-size/accent theme attributes via `display: contents`,
 * and provides a fixed origin calibration probe for `contain: layout paint` preview frames.
 */
export function TonePortal({
  children,
  anchorRef,
  container,
}: {
  children: React.ReactNode;
  anchorRef?: React.RefObject<HTMLElement | null>;
  container?: HTMLElement | null;
}) {
  const ctxContainer = React.useContext(TonePortalContext);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const originProbeRef = React.useRef<HTMLSpanElement | null>(null);
  const [resolved, setResolved] = React.useState<{
    target: HTMLElement | null;
    attrs: Record<string, string>;
    inlineVars: Record<string, string>;
  }>({ target: null, attrs: {}, inlineVars: {} });

  useIsomorphicLayoutEffect(() => {
    const source = anchorRef?.current ?? probeRef.current;
    const sync = () => {
      const target = resolvePortalContainer(container, ctxContainer, source);
      const inherited = collectInheritedThemeState(source);
      setResolved({ target, attrs: inherited.attrs, inlineVars: inherited.inlineVars });
    };
    sync();

    if (typeof MutationObserver === "undefined" || !source) return;
    const observed: HTMLElement[] = [];
    let el: HTMLElement | null = source;
    while (el && el !== document.documentElement) {
      observed.push(el);
      if (el.hasAttribute("data-tn-brand")) break;
      el = el.parentElement;
    }
    observed.push(document.documentElement);

    const observer = new MutationObserver(sync);
    const attrFilter = [...TONE_INHERITED_DATA_ATTRS, "style"];
    for (const node of observed) {
      observer.observe(node, { attributes: true, attributeFilter: attrFilter });
    }
    return () => observer.disconnect();
  }, [container, ctxContainer, anchorRef]);

  return (
    <>
      <span ref={probeRef} style={{ display: "none" }} aria-hidden="true" />
      {resolved.target
        ? createPortal(
            <TonePortalOriginContext.Provider value={originProbeRef}>
              <div
                data-tone-portal-layer="true"
                {...resolved.attrs}
                style={{
                  display: "contents",
                  ...(resolved.inlineVars as React.CSSProperties),
                }}
              >
                <span
                  ref={originProbeRef}
                  data-tone-origin-probe="true"
                  aria-hidden="true"
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: 0,
                    height: 0,
                    pointerEvents: "none",
                  }}
                />
                {children}
              </div>
            </TonePortalOriginContext.Provider>,
            resolved.target
          )
        : null}
    </>
  );
}

/* --- Global Overlay / Modal Stack Arbitration & Ref-Counted Scroll Lock --- */

interface ToneStackEntry {
  id: string;
  kind: "modal" | "floating";
  onEscape?: () => void;
}

const toneOverlayStack: ToneStackEntry[] = [];
const toneStackListeners = new Set<() => void>();
let toneGlobalKeyListenerBound = false;
let toneScrollLockCount = 0;
let toneSavedBodyOverflow = "";
let toneSavedBodyPaddingRight = "";

function emitStackChange() {
  toneStackListeners.forEach((fn) => fn());
}

function handleGlobalStackKeyDown(e: KeyboardEvent) {
  if (e.key !== "Escape") return;
  if (toneOverlayStack.length === 0) return;
  const top = toneOverlayStack[toneOverlayStack.length - 1];
  if (!top) return;
  if (top.onEscape) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    top.onEscape();
  }
}

function ensureGlobalStackListener() {
  if (typeof window === "undefined" || toneGlobalKeyListenerBound) return;
  window.addEventListener("keydown", handleGlobalStackKeyDown, true);
  toneGlobalKeyListenerBound = true;
}

function pushOverlayStack(entry: ToneStackEntry) {
  ensureGlobalStackListener();
  const idx = toneOverlayStack.findIndex((item) => item.id === entry.id);
  if (idx >= 0) toneOverlayStack.splice(idx, 1);
  toneOverlayStack.push(entry);
  emitStackChange();
}

function updateOverlayStackHandler(id: string, onEscape?: () => void) {
  const found = toneOverlayStack.find((item) => item.id === id);
  if (found) found.onEscape = onEscape;
}

function removeOverlayStack(id: string) {
  const idx = toneOverlayStack.findIndex((item) => item.id === id);
  if (idx >= 0) {
    toneOverlayStack.splice(idx, 1);
    emitStackChange();
  }
}

function getStackPosition(id: string): { isTop: boolean; index: number } {
  const idx = toneOverlayStack.findIndex((item) => item.id === id);
  return {
    isTop: idx >= 0 && idx === toneOverlayStack.length - 1,
    index: idx,
  };
}

function acquireBodyScrollLock() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (toneScrollLockCount === 0) {
    toneSavedBodyOverflow = document.body.style.overflow;
    toneSavedBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarW > 0) {
      const currentPad = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPad + scrollbarW}px`;
    }
  }
  toneScrollLockCount += 1;
}

function releaseBodyScrollLock() {
  if (typeof document === "undefined") return;
  toneScrollLockCount = Math.max(0, toneScrollLockCount - 1);
  if (toneScrollLockCount === 0) {
    document.body.style.overflow = toneSavedBodyOverflow;
    document.body.style.paddingRight = toneSavedBodyPaddingRight;
  }
}

/** Base z-indices aligned with `--tone-z-modal` (50) and `--tone-z-popover` (60). */
const TONE_Z_MODAL_BASE = 50;
const TONE_Z_POPOVER_BASE = 60;

function resolveToneStackBaseZ(kind: "modal" | "floating"): number {
  const fallback = kind === "floating" ? TONE_Z_POPOVER_BASE : TONE_Z_MODAL_BASE;
  if (typeof window === "undefined" || typeof document === "undefined") return fallback;
  const token = kind === "floating" ? "--tone-z-popover" : "--tone-z-modal";
  const raw = window.getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Top-of-stack Escape arbitration & deterministic z-index layering across nested modals & popovers.
 * Prevents cascading closes and prevents Escape from bleeding through to host preview shells.
 */
export function useModalStack(
  open: boolean,
  onEscape?: () => void,
  kind: "modal" | "floating" = "modal"
): { id: string; isTop: boolean; zIndex: number } {
  const id = React.useId();
  const onEscapeRef = React.useRef(onEscape);
  onEscapeRef.current = onEscape;

  const [, forceTick] = React.useState(0);

  useIsomorphicLayoutEffect(() => {
    const sub = () => forceTick((n) => n + 1);
    toneStackListeners.add(sub);
    return () => {
      toneStackListeners.delete(sub);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    pushOverlayStack({
      id,
      kind,
      onEscape: () => onEscapeRef.current?.(),
    });
    return () => {
      removeOverlayStack(id);
    };
  }, [open, id, kind]);

  React.useEffect(() => {
    if (open) {
      updateOverlayStackHandler(id, () => onEscapeRef.current?.());
    }
  }, [open, id]);

  const pos = getStackPosition(id);
  const baseZ = React.useMemo(
    () => (open ? resolveToneStackBaseZ(kind) : kind === "floating" ? TONE_Z_POPOVER_BASE : TONE_Z_MODAL_BASE),
    [open, kind]
  );
  const zIndex = pos.index >= 0 ? baseZ + pos.index * 2 : baseZ;

  return { id, isTop: pos.isTop, zIndex };
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return nodes.filter((el) => {
    if (el.getAttribute("aria-hidden") === "true") return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return true;
  });
}

/**
 * Unified modal accessibility kernel:
 * - Saves & restores trigger focus on close
 * - Auto-focuses inside panel without overriding explicit `autoFocus`
 * - Enforces `Tab` / `Shift+Tab` focus trap on top-of-stack dialog
 * - Ref-counted body scroll lock with scrollbar-width compensation
 * - Top-of-stack Escape interception via `useModalStack`
 */
export function useDialogA11y(
  open: boolean,
  panelRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
  options?: { lockScroll?: boolean; restoreFocus?: boolean; closeOnEscape?: boolean }
): { id: string; isTop: boolean; zIndex: number } {
  const lockScroll = options?.lockScroll ?? true;
  const restoreFocus = options?.restoreFocus ?? true;
  const closeOnEscape = options?.closeOnEscape ?? true;
  const handleEscape = React.useCallback(() => {
    if (closeOnEscape) onClose();
  }, [closeOnEscape, onClose]);
  const stack = useModalStack(open, handleEscape, "modal");
  const prevFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;

    if (lockScroll) acquireBodyScrollLock();

    const rafId = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const active = document.activeElement;
      if (active && panel.contains(active)) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length > 0) {
        focusables[0]?.focus({ preventScroll: true });
      } else {
        if (!panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "-1");
        panel.focus({ preventScroll: true });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (lockScroll) releaseBodyScrollLock();
      if (restoreFocus) {
        const prev = prevFocusRef.current;
        if (prev && prev.isConnected && typeof prev.focus === "function") {
          window.requestAnimationFrame(() => {
            prev.focus({ preventScroll: true });
          });
        }
      }
    };
  }, [open, panelRef, lockScroll, restoreFocus]);

  React.useEffect(() => {
    if (!open || !stack.isTop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length === 0) {
        e.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (!active || active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const panel = panelRef.current;
      const target = e.target as HTMLElement | null;
      if (!panel || !target) return;
      if (panel.contains(target)) return;
      // Permit focus inside nested portals (e.g. ToneSelect / TonePopover opened inside a Dialog)
      if (target.closest('[data-tone-portal-layer="true"]')) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length > 0) {
        focusables[0]?.focus({ preventScroll: true });
      } else {
        panel.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocusIn, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocusIn, true);
    };
  }, [open, stack.isTop, panelRef]);

  return stack;
}

export interface ToneFloatingOptions {
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  offset?: number;
  matchWidth?: boolean;
  padding?: number;
}

/**
 * Viewport-safe floating positioning hook with automatic flip, shift clamping, scroll/resize sync,
 * and fixed-origin calibration for `contain: layout paint` preview frames.
 */
export function useFloatingPosition(
  triggerRef: React.RefObject<HTMLElement | null>,
  open: boolean,
  options?: ToneFloatingOptions
): {
  floatingRef: React.RefObject<HTMLDivElement | null>;
  style: React.CSSProperties;
  actualPlacement: "top" | "bottom" | "left" | "right";
  ready: boolean;
  update: () => void;
} {
  const placement = options?.placement ?? "bottom";
  const align = options?.align ?? "start";
  const offset = options?.offset ?? 6;
  const matchWidth = options?.matchWidth ?? false;
  const padding = options?.padding ?? 8;

  const floatingRef = React.useRef<HTMLDivElement | null>(null);
  const originProbeRef = React.useContext(TonePortalOriginContext);
  const [pos, setPos] = React.useState<{
    left: number;
    top: number;
    width?: number;
    actualPlacement: "top" | "bottom" | "left" | "right";
    ready: boolean;
  }>({ left: 0, top: 0, actualPlacement: placement, ready: false });

  const update = React.useCallback(() => {
    const trigger = triggerRef.current;
    const floating = floatingRef.current;
    if (!trigger || !floating || typeof window === "undefined") return;

    const tr = trigger.getBoundingClientRect();
    const fr = floating.getBoundingClientRect();
    const floatW = matchWidth ? Math.max(tr.width, fr.width || tr.width) : fr.width || 180;
    const floatH = fr.height || 160;

    // Calibrate fixed coordinate origin (handles ToneNote `contain: layout paint` preview boxes seamlessly)
    let originLeft = 0;
    let originTop = 0;
    let boundLeft = 0;
    let boundTop = 0;
    let boundRight = window.innerWidth;
    let boundBottom = window.innerHeight;

    const originProbe =
      originProbeRef?.current ??
      floating
        .closest<HTMLElement>("[data-tone-portal-layer]")
        ?.querySelector<HTMLElement>("[data-tone-origin-probe]") ??
      null;
    if (originProbe) {
      const or = originProbe.getBoundingClientRect();
      originLeft = or.left;
      originTop = or.top;
      if (Math.abs(originLeft) > 0.5 || Math.abs(originTop) > 0.5) {
        const host = originProbe.closest<HTMLElement>("[data-tn-brand]") ?? originProbe.parentElement;
        if (host) {
          const hr = host.getBoundingClientRect();
          boundLeft = Math.max(0, hr.left);
          boundTop = Math.max(0, hr.top);
          boundRight = Math.min(window.innerWidth, hr.right);
          boundBottom = Math.min(window.innerHeight, hr.bottom);
        }
      }
    }

    let resolvedPlacement: "top" | "bottom" | "left" | "right" = placement;
    const spaceBelow = boundBottom - tr.bottom - padding;
    const spaceAbove = tr.top - boundTop - padding;
    const spaceRight = boundRight - tr.right - padding;
    const spaceLeft = tr.left - boundLeft - padding;

    if (placement === "bottom" && floatH + offset > spaceBelow && spaceAbove > spaceBelow) {
      resolvedPlacement = "top";
    } else if (placement === "top" && floatH + offset > spaceAbove && spaceBelow > spaceAbove) {
      resolvedPlacement = "bottom";
    } else if (placement === "right" && floatW + offset > spaceRight && spaceLeft > spaceRight) {
      resolvedPlacement = "left";
    } else if (placement === "left" && floatW + offset > spaceLeft && spaceRight > spaceLeft) {
      resolvedPlacement = "right";
    }

    let vpLeft = tr.left;
    let vpTop = tr.bottom + offset;

    if (resolvedPlacement === "bottom" || resolvedPlacement === "top") {
      vpTop = resolvedPlacement === "bottom" ? tr.bottom + offset : tr.top - floatH - offset;
      if (align === "end") vpLeft = tr.right - floatW;
      else if (align === "center") vpLeft = tr.left + tr.width / 2 - floatW / 2;
      else vpLeft = tr.left;
    } else {
      vpLeft = resolvedPlacement === "right" ? tr.right + offset : tr.left - floatW - offset;
      if (align === "end") vpTop = tr.bottom - floatH;
      else if (align === "center") vpTop = tr.top + tr.height / 2 - floatH / 2;
      else vpTop = tr.top;
    }

    const minLeft = boundLeft + padding;
    const maxLeft = Math.max(minLeft, boundRight - padding - floatW);
    const minTop = boundTop + padding;
    const maxTop = Math.max(minTop, boundBottom - padding - floatH);

    vpLeft = Math.min(Math.max(vpLeft, minLeft), maxLeft);
    vpTop = Math.min(Math.max(vpTop, minTop), maxTop);

    const nextLeft = Math.round((vpLeft - originLeft) * 10) / 10;
    const nextTop = Math.round((vpTop - originTop) * 10) / 10;
    const nextWidth = matchWidth ? Math.round(tr.width * 10) / 10 : undefined;

    setPos((prev) =>
      prev.ready &&
      prev.left === nextLeft &&
      prev.top === nextTop &&
      prev.width === nextWidth &&
      prev.actualPlacement === resolvedPlacement
        ? prev
        : {
            left: nextLeft,
            top: nextTop,
            width: nextWidth,
            actualPlacement: resolvedPlacement,
            ready: true,
          }
    );
  }, [triggerRef, originProbeRef, placement, align, offset, matchWidth, padding]);

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      setPos((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    update();
    const raf1 = window.requestAnimationFrame(update);
    const onRelayout = () => update();
    window.addEventListener("scroll", onRelayout, true);
    window.addEventListener("resize", onRelayout);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onRelayout) : null;
    if (triggerRef.current) ro?.observe(triggerRef.current);
    if (floatingRef.current) ro?.observe(floatingRef.current);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.removeEventListener("scroll", onRelayout, true);
      window.removeEventListener("resize", onRelayout);
      ro?.disconnect();
    };
  }, [open, update, triggerRef]);

  const style: React.CSSProperties = {
    position: "fixed",
    left: pos.left,
    top: pos.top,
    minWidth: pos.width,
    visibility: pos.ready ? "visible" : "hidden",
  };

  return {
    floatingRef,
    style,
    actualPlacement: pos.actualPlacement,
    ready: pos.ready,
    update,
  };
}

function mergeRefs<T>(
  ...refs: ReadonlyArray<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") ref(node);
      else (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

/**
 * Eliminates `div[role="button"] > button` double-focus traps by injecting trigger props directly
 * onto valid React elements via `React.cloneElement`, while keeping a neutral non-interactive span
 * anchor only when needed to locate the trigger DOM rect.
 */
function renderAnchoredTrigger({
  trigger,
  anchorRef,
  onToggle,
  ariaExpanded,
  ariaHaspopup,
  ariaControls,
  ariaDescribedby,
}: {
  trigger: React.ReactNode;
  anchorRef: React.RefObject<HTMLElement | null>;
  onToggle?: () => void;
  ariaExpanded?: boolean;
  ariaHaspopup?: React.AriaAttributes["aria-haspopup"];
  ariaControls?: string;
  ariaDescribedby?: string;
}): React.ReactNode {
  if (React.isValidElement<Record<string, unknown>>(trigger)) {
    const existingOnClick = trigger.props.onClick as
      | ((e: React.MouseEvent<HTMLElement>) => void)
      | undefined;
    const existingRef = (trigger.props.ref ?? (trigger as unknown as { ref?: React.Ref<HTMLElement> }).ref) as
      | React.Ref<HTMLElement>
      | undefined;
    const isDomEl = typeof trigger.type === "string";
    const canAttachRef =
      isDomEl ||
      trigger.type === ToneButton ||
      (typeof trigger.type === "object" && trigger.type !== null && "$$typeof" in trigger.type);

    const injectedProps: Record<string, unknown> = {
      "aria-expanded": ariaExpanded,
      "aria-haspopup": ariaHaspopup,
      "aria-controls": ariaControls,
      "aria-describedby": ariaDescribedby ?? trigger.props["aria-describedby"],
    };

    if (onToggle) {
      injectedProps.onClick = (e: React.MouseEvent<HTMLElement>) => {
        existingOnClick?.(e);
        if (!e.defaultPrevented) onToggle();
      };
    }

    if (canAttachRef) {
      injectedProps.ref = mergeRefs(anchorRef, existingRef);
      return React.cloneElement(trigger, injectedProps);
    }

    return (
      <span ref={anchorRef as React.RefObject<HTMLSpanElement | null>} className="inline-flex">
        {React.cloneElement(trigger, injectedProps)}
      </span>
    );
  }

  return (
    <button
      ref={anchorRef as React.RefObject<HTMLButtonElement | null>}
      type="button"
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHaspopup}
      aria-controls={ariaControls}
      aria-describedby={ariaDescribedby}
      onClick={onToggle}
      className="tone-focus inline-flex cursor-pointer items-center"
    >
      {trigger}
    </button>
  );
}

/* ==========================================================================
 * 0.1 Brand Marks, Motion Physics Engine & Silky Presence Primitives
 * ========================================================================== */

export function ToneMotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Geometric monochrome T. emblem matching ToneNote & cover.tsx 1:1.
 */
export function ToneMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7.5" fill="var(--tone-primary)" />
      <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="var(--tone-ink-on-primary)" />
      <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="var(--tone-ink-on-primary)" />
      <circle cx="22.1" cy="21.1" r="2.4" fill="var(--tone-ink-on-primary)" />
    </svg>
  );
}

/**
 * 6px functional status / accent indicator dot.
 */
export function ToneSealDot({
  tone = "accent",
  className = "",
}: {
  tone?: "accent" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}) {
  const bgMap = {
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
    neutral: "var(--tone-ink-muted)",
  }[tone];

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: bgMap }}
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${className}`}
    />
  );
}

/**
 * SSR-safe prefers-reduced-motion observer.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export type TonePresenceState = "entering" | "open" | "exiting";

/**
 * Interruptible bidirectional mount/exit state machine for overlays.
 */
export function usePresence(
  open: boolean,
  exitMs = 180
): { present: boolean; state: TonePresenceState } {
  const reduced = useReducedMotion();
  const [present, setPresent] = React.useState(open);
  const [state, setState] = React.useState<TonePresenceState>(open ? "open" : "exiting");
  const timerRef = React.useRef<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (open) {
      setPresent(true);
      if (reduced) {
        setState("open");
        return;
      }
      setState("entering");
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setState("open");
        });
      });
    } else if (present) {
      setState("exiting");
      const delay = reduced ? 0 : exitMs;
      if (delay <= 0) {
        setPresent(false);
      } else {
        timerRef.current = window.setTimeout(() => {
          setPresent(false);
        }, delay);
      }
    }

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [open, exitMs, reduced, present]);

  return { present, state };
}

/**
 * Measures active tab/segment geometry via offsetLeft/offsetWidth + ResizeObserver.
 * Suppresses first-frame transition via `ready` flag to avoid mount slide flash.
 */
export function useSlidingIndicator(
  containerRef: React.RefObject<HTMLElement | null>,
  activeKey: string
): { left: number; width: number; right: number; ready: boolean } {
  const [metrics, setMetrics] = React.useState({ left: 0, width: 0, right: 0 });
  const [ready, setReady] = React.useState(false);
  const hasMeasuredRef = React.useRef(false);

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const escaped = activeKey.replace(/["\\]/g, "\\$&");
    const activeEl = container.querySelector<HTMLElement>(`[data-tone-indicator-key="${escaped}"]`);
    if (!activeEl) return;
    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    const right = Math.max(0, container.clientWidth - left - width);
    setMetrics((prev) =>
      prev.left === left && prev.width === width && prev.right === right
        ? prev
        : { left, width, right }
    );
    if (!hasMeasuredRef.current) {
      hasMeasuredRef.current = true;
      window.requestAnimationFrame(() => setReady(true));
    }
  }, [containerRef, activeKey]);

  useIsomorphicLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(container);
    window.addEventListener("resize", measure);
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (active) measure();
      });
    }
    return () => {
      active = false;
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, containerRef]);

  return { ...metrics, ready };
}

/* ==========================================================================
 * 0.2 Silky Presence, Morphing & Layout Motion Primitives (motion/react)
 * ========================================================================== */

export type TonePresenceVariant = "blur-scale" | "slide-up" | "slide-down" | "collapse" | "pop";

const TONE_REDUCED_TRANSITION: Transition = { duration: 0.12, ease: "easeOut" };

/**
 * Unified enter/exit presence wrapper: unmistakable blur+scale/slide/collapse/pop spring physics.
 * Clears inline `filter` to `"none"` on animation completion and degrades to calm 120ms opacity under reduced motion.
 */
export function TonePresence({
  show,
  variant = "blur-scale",
  triggerKey,
  className = "",
  children,
}: {
  show: boolean;
  variant?: TonePresenceVariant;
  triggerKey?: string | number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  const states = reduced
    ? {
        initial: variant === "collapse" ? { opacity: 0, height: 0 } : { opacity: 0 },
        animate: variant === "collapse" ? { opacity: 1, height: "auto" } : { opacity: 1 },
        exit:
          variant === "collapse"
            ? { opacity: 0, height: 0, transition: TONE_REDUCED_TRANSITION }
            : { opacity: 0, transition: TONE_REDUCED_TRANSITION },
        transition: TONE_REDUCED_TRANSITION,
      }
    : {
        "blur-scale": {
          initial: { opacity: 0, scale: 0.92, y: 12, filter: "blur(6px)" },
          animate: {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
            transitionEnd: { filter: "none" },
          },
          exit: {
            opacity: 0,
            scale: 0.94,
            y: -6,
            filter: "blur(4px)",
            transition: { duration: 0.15, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-up": {
          initial: { opacity: 0, y: 24, filter: "blur(4px)" },
          animate: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transitionEnd: { filter: "none" },
          },
          exit: {
            opacity: 0,
            y: -14,
            filter: "blur(3px)",
            transition: { duration: 0.15, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-down": {
          initial: { opacity: 0, y: -22, filter: "blur(4px)" },
          animate: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transitionEnd: { filter: "none" },
          },
          exit: {
            opacity: 0,
            y: 14,
            filter: "blur(3px)",
            transition: { duration: 0.15, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        collapse: {
          initial: { opacity: 0, height: 0, y: -8, filter: "blur(3px)" },
          animate: {
            opacity: 1,
            height: "auto",
            y: 0,
            filter: "blur(0px)",
            transitionEnd: { filter: "none" },
          },
          exit: {
            opacity: 0,
            height: 0,
            y: -6,
            filter: "blur(3px)",
            transition: { duration: 0.2, ease: TONE_EASE_DRAWER },
          },
          transition: { duration: 0.3, ease: TONE_EASE_DRAWER },
        },
        pop: {
          initial: { opacity: 0, scale: 0.84, filter: "blur(4px)" },
          animate: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transitionEnd: { filter: "none" },
          },
          exit: {
            opacity: 0,
            scale: 0.88,
            filter: "blur(3px)",
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_TACTILE,
        },
      }[variant];

  return (
    <AnimatePresence mode="wait" initial={false}>
      {show && (
        <motion.div
          key={triggerKey ?? "tone-presence"}
          initial={states.initial}
          animate={states.animate}
          exit={states.exit}
          transition={states.transition}
          className={variant === "collapse" ? toneCn("overflow-hidden", className) : className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Silky scene mount reveal: pure opacity + subtle y lift (never applies CSS filter on root wrapper,
 * preventing containing-block lockouts for descendants).
 */
export function ToneSceneReveal({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.28, ease: TONE_EASE_OUT }}
      onAnimationComplete={() => {
        if (ref.current) {
          ref.current.style.transform = "";
          ref.current.style.filter = "";
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered entrance element for hero copy, KPI cards, activity rows, chat turns, and settings panels.
 * Set `viewportTrigger` for below-the-fold sections to trigger smoothly via `whileInView`.
 */
export function ToneRevealItem({
  delay = 0,
  y = 16,
  x = 0,
  viewportTrigger = false,
  className = "",
  children,
}: {
  delay?: number;
  y?: number;
  x?: number;
  viewportTrigger?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  const initialState = reduced
    ? { opacity: 0 }
    : { opacity: 0, x, y, scale: 0.985, filter: "blur(4px)" };

  const visibleState = reduced
    ? { opacity: 1 }
    : {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transitionEnd: { filter: "none" },
      };

  const transition: Transition = reduced
    ? TONE_REDUCED_TRANSITION
    : { ...TONE_SPRING_GENTLE, delay };

  if (viewportTrigger) {
    return (
      <motion.div
        initial={initialState}
        whileInView={visibleState}
        viewport={{ once: true, amount: 0.16 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      animate={visibleState}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Spring-growing monochrome bar for charts: rises cleanly from 0px on mount and glides on data updates.
 */
export function ToneAnimatedBar({
  heightPx,
  delay = 0,
  className = "",
}: {
  heightPx: number;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { height: heightPx, opacity: 0.88 } : { height: 0, opacity: 0.35 }}
      animate={{ height: heightPx, opacity: 0.88 }}
      whileHover={reduced ? { opacity: 1 } : { opacity: 1, scaleY: 1.03 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { ...TONE_SPRING_GENTLE, delay }}
      style={{ originY: 1 }}
      className={toneCn("w-full rounded-t-[4px] bg-[var(--tone-primary)]", className)}
    />
  );
}

/**
 * Family Drawer / Motion Primitives style height-morphing view transition panel.
 * Applies `overflow-hidden` strictly during active transition and restores `overflow-visible` at rest.
 */
export function ToneTransitionPanel({
  activeKey,
  direction = 1,
  className = "",
  children,
}: {
  activeKey: string | number;
  direction?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const innerRef = React.useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = React.useState<number | "auto">("auto");
  const [isAnimating, setIsAnimating] = React.useState(false);
  const prevKeyRef = React.useRef(activeKey);

  useIsomorphicLayoutEffect(() => {
    if (prevKeyRef.current !== activeKey) {
      prevKeyRef.current = activeKey;
      if (!reduced) setIsAnimating(true);
    }
  }, [activeKey, reduced]);

  useIsomorphicLayoutEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.borderBoxSize?.[0]?.blockSize ?? el.getBoundingClientRect().height;
      if (h > 0) setHeight(Math.round(h * 10) / 10);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeKey]);

  const offset = direction >= 0 ? 24 : -24;

  return (
    <motion.div
      animate={{ height: reduced ? "auto" : height }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.32, ease: TONE_EASE_DRAWER }}
      className={toneCn("relative", isAnimating ? "overflow-hidden" : "overflow-visible", className)}
    >
      <div ref={innerRef}>
        <AnimatePresence
          mode="popLayout"
          initial={false}
          onExitComplete={() => setIsAnimating(false)}
        >
          <motion.div
            key={activeKey}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, x: offset, scale: 0.985, filter: "blur(5px)" }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    transitionEnd: { filter: "none" },
                  }
            }
            exit={
              reduced
                ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                : {
                    opacity: 0,
                    x: -offset * 0.65,
                    scale: 0.985,
                    filter: "blur(4px)",
                    transition: { duration: 0.15, ease: TONE_EASE_OUT },
                  }
            }
            transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
            onAnimationComplete={() => setIsAnimating(false)}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/**
 * popLayout spring list container: siblings glide seamlessly into place when items enter or exit.
 */
export function ToneAnimatedList({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <AnimatePresence mode="popLayout" initial={false}>
        {children}
      </AnimatePresence>
    </div>
  );
}

export const ToneAnimatedItem = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    className?: string;
    layoutId?: string;
  }
>(function ToneAnimatedItem({ children, className = "", layoutId }, ref) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      layout={!reduced}
      layoutId={layoutId}
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6, filter: "blur(3px)" }}
      animate={
        reduced
          ? { opacity: 1 }
          : {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)",
              transitionEnd: { filter: "none" },
            }
      }
      exit={
        reduced
          ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
          : {
              opacity: 0,
              scale: 0.95,
              y: -4,
              filter: "blur(3px)",
              transition: { duration: 0.14, ease: TONE_EASE_OUT },
            }
      }
      transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
      className={className}
    >
      {children}
    </motion.div>
  );
});

/**
 * Linear / Vercel style shared layoutId gliding hover background across lists, menus & navs.
 */
export function ToneHoverHighlight({
  items,
  activeId,
  onSelect,
  orientation = "vertical",
  className = "",
}: {
  items: ReadonlyArray<{
    id: string;
    label: React.ReactNode;
    meta?: React.ReactNode;
    icon?: React.ReactNode;
  }>;
  activeId?: string;
  onSelect?: (id: string) => void;
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const groupId = React.useId();
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <LayoutGroup id={groupId}>
      <div
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          orientation === "horizontal" ? "inline-flex items-center gap-0.5" : "flex flex-col gap-0.5",
          className
        )}
      >
        {items.map((item) => {
          const isHovered = hoveredId === item.id;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId((curr) => (curr === item.id ? null : curr))}
              onClick={() => onSelect?.(item.id)}
              className={toneCn(
                "tone-focus relative flex cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] transition-colors",
                isActive
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={`${groupId}-active`}
                  transition={TONE_SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                />
              )}
              {isHovered && !isActive && (
                <motion.span
                  layoutId={`${groupId}-hover`}
                  transition={TONE_SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                />
              )}
              <span className="relative z-10 flex min-w-0 items-center gap-2">
                {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="relative z-10 shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/**
 * Smooth text morphing when labels/status copy change (Motion Primitives style).
 */
export function ToneTextMorph({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <span className={toneCn("relative inline-flex items-center overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(3px)" }}
          animate={
            reduced
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }
          }
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(3px)" }}
          transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.16, ease: TONE_EASE_OUT }}
          className="inline-block whitespace-nowrap"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export type ToneStatefulButtonStatus = "idle" | "loading" | "success" | "error";

/**
 * Width-morphing stateful button (idle -> loading -> success stroke draw -> idle).
 */
export function ToneStatefulButton({
  status = "idle",
  idleLabel,
  loadingLabel,
  successLabel,
  errorLabel,
  onClick,
  variant = "primary",
  size = "md",
  locale: localeProp,
  className = "",
}: {
  status?: ToneStatefulButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "secondary";
  size?: "sm" | "md";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const label =
    status === "loading"
      ? (loadingLabel ?? idleLabel)
      : status === "success"
        ? (successLabel ?? (isZh ? "已完成" : "Done"))
        : status === "error"
          ? (errorLabel ?? (isZh ? "重试" : "Retry"))
          : idleLabel;

  const variantCls = {
    primary:
      status === "error"
        ? "border border-[var(--tone-danger-solid)] bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]"
        : "border border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]",
    outline:
      "border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
    secondary:
      "border border-[var(--tone-border)] bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] hover:bg-[var(--tone-secondary-hover)]",
  }[variant];

  const sizeCls =
    size === "sm"
      ? "h-[calc(var(--tone-control-h)-4px)] px-3 text-[length:var(--tone-text-sm)]"
      : "h-[var(--tone-control-h)] px-4 text-[length:var(--tone-text-caption)]";

  return (
    <motion.button
      type="button"
      layout
      whileTap={status === "idle" ? { scale: 0.97 } : undefined}
      animate={status === "error" ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
      transition={TONE_SPRING_SNAPPY}
      disabled={status === "loading"}
      onClick={onClick}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "tone-focus inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[var(--tone-radius-md)] font-medium transition-colors disabled:cursor-wait",
        variantCls,
        sizeCls,
        className
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {status === "loading" && (
          <motion.span
            key="spin"
            initial={{ opacity: 0, scale: 0.6, width: 0 }}
            animate={{ opacity: 1, scale: 1, width: 14 }}
            exit={{ opacity: 0, scale: 0.6, width: 0 }}
            transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <Loader2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="tone-spinner" />
          </motion.span>
        )}
        {status === "success" && (
          <motion.span
            key="ok"
            initial={{ opacity: 0, scale: 0.6, width: 0 }}
            animate={{ opacity: 1, scale: 1, width: 14 }}
            exit={{ opacity: 0, scale: 0.6, width: 0 }}
            transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <ToneIconCheck size={14} active />
          </motion.span>
        )}
        {status === "error" && (
          <motion.span
            key="err"
            initial={{ opacity: 0, scale: 0.6, width: 0 }}
            animate={{ opacity: 1, scale: 1, width: 14 }}
            exit={{ opacity: 0, scale: 0.6, width: 0 }}
            transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </motion.span>
        )}
      </AnimatePresence>
      <ToneTextMorph text={label} />
    </motion.button>
  );
}

/**
 * Shared-element Morphing Card (Motion Primitives MorphingDialog pattern).
 * Uses a scoped `<LayoutGroup>`, renders a layout placeholder while open to avoid dual `layoutId` mounts,
 * and portals its modal layer with unified `useDialogA11y` (focus trap, scroll lock, stack Escape).
 */
export function ToneMorphCard({
  id,
  title,
  meta,
  summary,
  detail,
  badge,
  locale: localeProp,
  className = "",
}: {
  id: string;
  title: string;
  meta?: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
  badge?: React.ReactNode;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const scope = React.useId();
  const reduced = useReducedMotion();
  const triggerRef = React.useRef<HTMLDivElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const handleClose = React.useCallback(() => setOpen(false), []);
  const { zIndex } = useDialogA11y(open, panelRef, handleClose);

  const cardInner = (withLayoutId: boolean) => (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {withLayoutId ? (
            <motion.div
              layoutId={`${scope}-${id}-title`}
              className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]"
            >
              {title}
            </motion.div>
          ) : (
            <div className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
              {title}
            </div>
          )}
          {meta &&
            (withLayoutId ? (
              <motion.div
                layoutId={`${scope}-${id}-meta`}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]"
              >
                {meta}
              </motion.div>
            ) : (
              <div
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]"
              >
                {meta}
              </div>
            ))}
        </div>
        {badge}
      </div>
      <div className="mt-2.5 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
        {summary}
      </div>
    </>
  );

  return (
    <LayoutGroup id={scope}>
      <div ref={triggerRef} className="min-w-0">
        {open ? (
          <div
            aria-hidden="true"
            className={toneCn(
              "tone-card pointer-events-none invisible p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(false)}
          </div>
        ) : (
          <motion.div
            layoutId={reduced ? undefined : `${scope}-${id}-card`}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
            whileTap={reduced ? undefined : { scale: 0.99 }}
            transition={TONE_SPRING_GENTLE}
            className={toneCn(
              "tone-card tone-hover-card tone-focus cursor-pointer p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(!reduced)}
          </motion.div>
        )}
      </div>

      <TonePortal anchorRef={triggerRef}>
        <AnimatePresence>
          {open && (
            <motion.div
              key="morph-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT }}
              onClick={handleClose}
              style={{
                backgroundColor: "var(--tone-scrim)",
                fontFamily: "var(--tone-font-sans)",
                zIndex,
              }}
              className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4"
            >
              <motion.div
                ref={panelRef}
                tabIndex={-1}
                data-tone-glass-surface="true"
                layoutId={reduced ? undefined : `${scope}-${id}-card`}
                onClick={(e) => e.stopPropagation()}
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
                className="tone-chrome-glass-elevated w-full max-w-md overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none"
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-4">
                    <div className="min-w-0">
                      <motion.div
                        layoutId={reduced ? undefined : `${scope}-${id}-title`}
                        className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]"
                      >
                        {title}
                      </motion.div>
                      {meta && (
                        <motion.div
                          layoutId={reduced ? undefined : `${scope}-${id}-meta`}
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
                        >
                          {meta}
                        </motion.div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {badge}
                      <button
                        type="button"
                        aria-label={isZh ? "关闭" : "Close"}
                        onClick={handleClose}
                        className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </button>
                    </div>
                  </div>
                  <motion.div
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(3px)" }}
                    animate={
                      reduced
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            transitionEnd: { filter: "none" },
                          }
                    }
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={
                      reduced ? TONE_REDUCED_TRANSITION : { duration: 0.2, ease: TONE_EASE_OUT, delay: 0.04 }
                    }
                    className="px-5 py-4 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
                  >
                    {detail}
                  </motion.div>
                </ToneGlassSurfaceContext.Provider>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </TonePortal>
    </LayoutGroup>
  );
}

/**
 * Floating bottom selection/action dock (Raycast / Linear / Apple Liquid Glass style).
 */
export function ToneFloatingBar({
  open,
  count,
  label,
  onClear,
  children,
  position = "inline",
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  count?: number;
  label?: string;
  onClear?: () => void;
  children?: React.ReactNode;
  position?: "fixed" | "inline";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const barNode = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tone-floating-bar"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.95, filter: "blur(4px)" }}
          animate={
            reduced
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transitionEnd: { filter: "none" },
                }
          }
          exit={
            reduced
              ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
              : {
                  opacity: 0,
                  y: 10,
                  scale: 0.96,
                  filter: "blur(3px)",
                  transition: { duration: 0.14, ease: TONE_EASE_OUT },
                }
          }
          transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
          className={toneCn(
            position === "fixed"
              ? "fixed bottom-[calc(5rem+var(--tone-safe-bottom))] left-1/2 z-[var(--tone-z-dock)] -translate-x-1/2"
              : "inline-flex",
            className
          )}
        >
          <ToneGlass
            variant="regular"
            rounded="pill"
            interactive={!reduced}
            className="tone-floating-bar inline-flex flex-wrap items-center gap-2 px-3 py-1.5 text-[length:var(--tone-text-sm)]"
          >
            {count !== undefined && (
              <span className="inline-flex items-center gap-1.5 pr-1 font-medium text-[var(--tone-ink)]">
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--tone-primary)] px-1.5 text-[11px] font-semibold text-[var(--tone-ink-on-primary)]">
                  <ToneRollingNumber value={count} />
                </span>
                {label && <span>{label}</span>}
              </span>
            )}
            {children}
            {onClear && (
              <button
                type="button"
                aria-label={isZh ? "清除选择" : "Clear selection"}
                onClick={onClear}
                className="tone-pressable tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            )}
          </ToneGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (position === "fixed") {
    return <TonePortal>{barNode}</TonePortal>;
  }
  return barNode;
}

/* ==========================================================================
 * 1. Form & Input Components (12 Exports)
 * ========================================================================== */

export type ToneButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "danger"
  | "link"
  | "seal"
  | "glass";
export type ToneButtonSize = "sm" | "md" | "lg" | "icon";

export interface ToneButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ToneButtonVariant;
  size?: ToneButtonSize;
  loading?: boolean;
}

export const ToneButton = React.forwardRef<HTMLButtonElement, ToneButtonProps>(function ToneButton(
  {
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    className = "",
    style,
    onPointerMove,
    onPointerLeave,
    children,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  const resolvedVariant =
    variant === "seal" ? "primary" : variant === "danger" ? "destructive" : variant;
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const isGlass = resolvedVariant === "glass" && !insideGlass;
  const glint = useToneGlassGlint(isGlass && !isDisabled);

  const sizeClass: Record<ToneButtonSize, string> = {
    sm: "h-[calc(var(--tone-control-h)-4px)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[calc(var(--tone-control-h)+6px)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[calc(var(--tone-control-h)-4px)] w-[calc(var(--tone-control-h)-4px)] p-0 rounded-[var(--tone-radius-md)]",
  };

  const variantClass: Record<
    "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "glass",
    string
  > = {
    primary:
      "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] border-transparent shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)]",
    secondary:
      "bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] border-transparent hover:bg-[var(--tone-secondary-hover)]",
    outline:
      "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)] hover:border-[var(--tone-border-hover)]",
    ghost:
      "bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
    destructive:
      "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] border-transparent shadow-[var(--tone-shadow-xs)] hover:opacity-90",
    link: "bg-transparent text-[var(--tone-accent-ink)] border-transparent underline-offset-4 hover:underline px-1",
    glass: insideGlass ? "tone-glass-btn" : "tone-glass-btn tone-glass-interactive",
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onPointerMove={(e) => {
        if (isGlass) glint.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        if (isGlass) glint.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
      style={{
        fontFamily: "var(--tone-font-sans)",
        ...style,
      }}
      className={toneCn(
        "tone-pressable tone-focus inline-flex items-center justify-center border font-medium whitespace-nowrap select-none",
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        sizeClass[size],
        variantClass[resolvedVariant],
        className
      )}
      {...rest}
    >
      {loading && <Loader2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="tone-spinner shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
});

export function ToneCopyButton({
  value,
  label,
  copiedLabel,
  variant = "outline",
  size = "sm",
  onCopied,
  locale: localeProp,
  className = "",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  variant?: ToneButtonVariant;
  size?: ToneButtonSize;
  onCopied?: () => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(true);
    onCopied?.();
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const [hovered, setHovered] = React.useState(false);

  return (
    <ToneButton
      variant={variant}
      size={size}
      onClick={handleCopy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={
        copied
          ? (copiedLabel ?? (isZh ? "已复制" : "Copied"))
          : (label ?? (isZh ? "复制" : "Copy"))
      }
      className={className}
    >
      <ToneIconCopy size={14} active={copied} hovered={hovered} />
      {(label || copiedLabel) && <ToneTextMorph text={copied ? (copiedLabel ?? label ?? "") : (label ?? "")} />}
    </ToneButton>
  );
}

export interface ToneSegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function ToneSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = "sm",
  surface = "default",
  haptic = true,
  ariaLabel = "Segmented control",
  className = "",
}: {
  options: ReadonlyArray<ToneSegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  surface?: "default" | "glass";
  haptic?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const segId = React.useId();
  const isGlass = surface === "glass";
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const selectValue = (nextVal: T) => {
    if (nextVal !== value && haptic) {
      triggerToneHaptic("selection");
    }
    onChange(nextVal);
  };
  const padClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h)-8px)] px-2.5 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h)-4px)] px-3 text-[length:var(--tone-text-caption)]";

  const enabledIndices = options
    .map((o, i) => (o.disabled ? -1 : i))
    .filter((i) => i >= 0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (enabledIndices.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? null;
    } else if (e.key === "Home") {
      nextIdx = enabledIndices[0] ?? null;
    } else if (e.key === "End") {
      nextIdx = enabledIndices[enabledIndices.length - 1] ?? null;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = options[nextIdx];
      if (target && !target.disabled) {
        selectValue(target.value);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  const hasActive = options.some((o) => o.value === value && !o.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

  return (
    <LayoutGroup id={segId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoveredVal(null)}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-no-scrollbar relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto border p-[3px]",
          isGlass
            ? "tone-glass rounded-[var(--tone-radius-pill)]"
            : "rounded-[var(--tone-radius-lg)] border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
          className
        )}
      >
        {options.map((opt, idx) => {
          const active = opt.value === value;
          const hovered = hoveredVal === opt.value && !active && !opt.disabled;
          const isFocusable = active || (!hasActive && idx === firstEnabledIdx);
          return (
            <button
              key={opt.value}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              tabIndex={opt.disabled ? -1 : isFocusable ? 0 : -1}
              disabled={opt.disabled}
              aria-selected={active}
              onMouseEnter={() => {
                if (!opt.disabled) setHoveredVal(opt.value);
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                if (!opt.disabled) selectValue(opt.value);
              }}
              className={toneCn(
                "tone-focus relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                isGlass ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]",
                active
                  ? isGlass
                    ? "text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-on-primary)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                padClass
              )}
            >
              {hovered && (
                <motion.span
                  layoutId={`${segId}-hover`}
                  transition={TONE_SPRING_SNAPPY}
                  className={toneCn(
                    "pointer-events-none absolute inset-0 bg-[var(--tone-bg-hover)]",
                    isGlass ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
                  )}
                />
              )}
              {active && (
                <motion.span
                  layoutId={`${segId}-pill`}
                  transition={TONE_SPRING_SNAPPY}
                  className={toneCn(
                    "pointer-events-none absolute inset-0",
                    isGlass
                      ? "tone-glass-pill-active rounded-[var(--tone-radius-pill)]"
                      : "rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                  )}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {opt.icon}
                <span>{opt.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export interface ToneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
  trailing?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  togglePassword?: boolean;
  error?: string | boolean | null;
  locale?: ToneLocale;
  wrapperClassName?: string;
}

export const ToneInput = React.forwardRef<HTMLInputElement, ToneInputProps>(function ToneInput(
  {
    leadingIcon,
    trailing,
    clearable = false,
    onClear,
    togglePassword = false,
    error,
    locale: localeProp,
    wrapperClassName = "",
    className = "",
    style,
    type = "text",
    value,
    defaultValue,
    onChange,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    ...rest
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [showPwd, setShowPwd] = React.useState(false);
  const [uncontrolledText, setUncontrolledText] = React.useState(
    defaultValue !== undefined ? String(defaultValue) : ""
  );
  const innerRef = React.useRef<HTMLInputElement | null>(null);
  const errorId = React.useId();

  const isControlled = value !== undefined;
  const currentValueStr = isControlled ? String(value) : uncontrolledText;
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const effectiveType = togglePassword ? (showPwd ? "text" : "password") : type;
  const canClear =
    clearable && !rest.disabled && currentValueStr.length > 0 && (Boolean(onClear) || !isControlled);

  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setUncontrolledText(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (!isControlled && innerRef.current) {
      innerRef.current.value = "";
      setUncontrolledText("");
    }
    onClear?.();
    innerRef.current?.focus();
  };

  const trailingSlotCount =
    (canClear ? 1 : 0) + (togglePassword ? 1 : 0) + (trailing ? 1 : 0);

  return (
    <div className={toneCn("min-w-0 space-y-1", wrapperClassName)}>
      <div className="relative flex items-center">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 inline-flex items-center text-[var(--tone-ink-faint)]"
          >
            {leadingIcon}
          </span>
        )}
        <input
          ref={mergeRefs(innerRef, ref)}
          type={effectiveType}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={describedBy}
          style={{
            fontFamily: "var(--tone-font-sans)",
            ...style,
          }}
          className={toneCn(
            "tone-focus h-[var(--tone-control-h)] w-full min-w-0 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-[16px] sm:text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
            "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
            leadingIcon ? "pl-8" : "px-3",
            trailingSlotCount >= 2 ? "pr-14" : trailingSlotCount === 1 ? "pr-8" : leadingIcon ? "pr-3" : "",
            className
          )}
          {...rest}
        />
        {trailingSlotCount > 0 && (
          <span className="absolute right-2 inline-flex items-center gap-1">
            {canClear && (
              <button
                type="button"
                onClick={handleClear}
                aria-label={isZh ? "清除" : "Clear"}
                className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            )}
            {togglePassword && (
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={
                  showPwd
                    ? isZh
                      ? "隐藏密码"
                      : "Hide password"
                    : isZh
                      ? "显示密码"
                      : "Show password"
                }
                className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {showPwd ? (
                  <EyeOff size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                ) : (
                  <Eye size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </button>
            )}
            {trailing}
          </span>
        )}
      </div>
      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
});

export interface ToneTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  showCount?: boolean;
  error?: string | boolean | null;
}

export const ToneTextarea = React.forwardRef<HTMLTextAreaElement, ToneTextareaProps>(function ToneTextarea(
  {
    showCount = false,
    error,
    maxLength,
    value,
    defaultValue,
    onChange,
    style,
    className = "",
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    ...rest
  },
  ref
) {
  const [uncontrolledLen, setUncontrolledLen] = React.useState(
    defaultValue !== undefined ? String(defaultValue).length : 0
  );
  const errorId = React.useId();
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const length = value !== undefined ? String(value).length : uncontrolledLen;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1">
      <textarea
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={describedBy}
        onChange={(e) => {
          if (value === undefined) setUncontrolledLen(e.target.value.length);
          onChange?.(e);
        }}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-focus min-h-[84px] w-full min-w-0 resize-y rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-3 py-2 text-[16px] sm:text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
          "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
          className
        )}
        {...rest}
      />
      {(showCount || errorMessage) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {errorMessage ? (
            <span id={errorId} role="alert" className="font-medium text-[var(--tone-danger-ink)]">
              {errorMessage}
            </span>
          ) : (
            <span />
          )}
          {showCount && (
            <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
              {length}
              {maxLength ? ` / ${maxLength}` : ""}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

export interface ToneSelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

export interface ToneSelectProps {
  value: string;
  onValueChange: (val: string) => void;
  options: ReadonlyArray<ToneSelectOption>;
  placeholder?: string;
  disabled?: boolean;
  size?: "sm" | "md";
  ariaLabel?: string;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  id?: string;
  name?: string;
  required?: boolean;
  error?: string | boolean | null;
  locale?: ToneLocale;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

export const ToneSelect = React.forwardRef<HTMLButtonElement, ToneSelectProps>(function ToneSelect(
  {
    value,
    onValueChange,
    options,
    placeholder,
    disabled = false,
    size = "md",
    ariaLabel,
    mobileSheet = true,
    mobileTitle,
    forceMobileSheet = false,
    id,
    name,
    required,
    error,
    locale: localeProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    "aria-required": ariaRequiredProp,
    className = "",
  },
  forwardedRef
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedPlaceholder = placeholder ?? (isZh ? "请选择..." : "Select...");
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "选择选项" : "Select option");
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const [open, setOpen] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState(-1);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const listboxId = React.useId();
  const errorId = React.useId();
  const reduced = useReducedMotion();
  const isMobile = useToneIsMobile();
  const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const { zIndex } = useModalStack(open && !useSheet, closeMenu, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerRef,
    open && !useSheet,
    { placement: "bottom", align: "start", offset: 6, matchWidth: true }
  );

  const selected = options.find((o) => o.value === value);

  const findNextEnabled = React.useCallback(
    (start: number, step: 1 | -1) => {
      if (options.length === 0) return -1;
      for (let count = 0; count < options.length; count += 1) {
        const idx = (start + step * (count + 1) + options.length) % options.length;
        if (!options[idx]?.disabled) return idx;
      }
      return -1;
    },
    [options]
  );

  const findEdgeEnabled = React.useCallback(
    (fromEnd: boolean) => {
      if (fromEnd) {
        for (let i = options.length - 1; i >= 0; i -= 1) {
          if (!options[i]?.disabled) return i;
        }
      } else {
        for (let i = 0; i < options.length; i += 1) {
          if (!options[i]?.disabled) return i;
        }
      }
      return -1;
    },
    [options]
  );

  React.useEffect(() => {
    if (!open || useSheet) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        floatingRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (i < 0 ? findEdgeEnabled(false) : findNextEnabled(i, 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => (i < 0 ? findEdgeEnabled(true) : findNextEnabled(i, -1)));
      } else if (e.key === "Home") {
        e.preventDefault();
        setActiveIdx(findEdgeEnabled(false));
      } else if (e.key === "End") {
        e.preventDefault();
        setActiveIdx(findEdgeEnabled(true));
      } else if ((e.key === "Enter" || e.key === " ") && activeIdx >= 0) {
        e.preventDefault();
        const opt = options[activeIdx];
        if (opt && !opt.disabled) {
          onValueChange(opt.value);
          setOpen(false);
          triggerRef.current?.focus();
        }
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, useSheet, options, activeIdx, onValueChange, findNextEnabled, findEdgeEnabled, floatingRef]);

  const groups = React.useMemo(() => {
    const map = new Map<string, ToneSelectOption[]>();
    for (const opt of options) {
      const g = opt.group ?? "";
      const list = map.get(g) ?? [];
      list.push(opt);
      map.set(g, list);
    }
    return Array.from(map.entries());
  }, [options]);

  const activeOptId = activeIdx >= 0 ? `${listboxId}-opt-${activeIdx}` : undefined;
  const sheetTitle = mobileTitle ?? ariaLabel ?? resolvedPlaceholder;

  return (
    <div className={toneCn("relative inline-block w-full min-w-0", errorMessage && "space-y-1", className)}>
      {name && (
        <input
          type="hidden"
          name={name}
          value={value}
          disabled={disabled}
          required={required}
        />
      )}
      <button
        ref={mergeRefs(triggerRef, forwardedRef)}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup={useSheet ? "dialog" : "listbox"}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open && !useSheet ? activeOptId : undefined}
        aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : resolvedAriaLabel}
        aria-labelledby={ariaLabelledbyProp}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-required={required || ariaRequiredProp || undefined}
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          setOpen((v) => {
            const next = !v;
            if (next) {
              const selIdx = options.findIndex((o) => o.value === value && !o.disabled);
              setActiveIdx(selIdx >= 0 ? selIdx : findEdgeEnabled(false));
            }
            return next;
          });
        }}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            if (!disabled) {
              const selIdx = options.findIndex((o) => o.value === value && !o.disabled);
              setActiveIdx(selIdx >= 0 ? selIdx : findEdgeEnabled(e.key === "ArrowUp"));
              setOpen(true);
            }
          }
        }}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-3 text-[length:var(--tone-text-caption)] shadow-[var(--tone-shadow-xs)] transition-colors",
          hasError
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-strong)]",
          size === "sm" ? "h-[calc(var(--tone-control-h)-4px)]" : "h-[var(--tone-control-h)]",
          disabled
            ? "cursor-not-allowed opacity-50"
            : hasError
              ? "cursor-pointer"
              : "cursor-pointer hover:border-[var(--tone-border-hover)]"
        )}
      >
        <span
          className={
            selected ? "truncate text-[var(--tone-ink)]" : "truncate text-[var(--tone-ink-faint)]"
          }
        >
          {selected ? selected.label : resolvedPlaceholder}
        </span>
        <ChevronDown
          size={14}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className={`shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}

      {useSheet ? (
        <ToneSheet open={open} onClose={closeMenu} side="bottom" title={sheetTitle} locale={locale}>
          <div id={listboxId} role="listbox" aria-label={sheetTitle} className="space-y-2">
            {groups.map(([groupName, groupOpts]) => (
              <div key={groupName || "__default"} className="space-y-1">
                {groupName && (
                  <div className="px-2 pt-1 pb-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                    {groupName}
                  </div>
                )}
                {groupOpts.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      onClick={() => {
                        if (opt.disabled) return;
                        onValueChange(opt.value);
                        setOpen(false);
                      }}
                      className={toneCn(
                        "tone-focus flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3.5 py-2.5 text-left text-[length:var(--tone-text-base)] transition-colors",
                        isSelected
                          ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] active:bg-[var(--tone-bg-hover)]",
                        opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                      )}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && (
                        <Check
                          size={16}
                          className="shrink-0 text-[var(--tone-ink)]"
                          strokeWidth={2}
                          absoluteStrokeWidth
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </ToneSheet>
      ) : (
        <TonePortal anchorRef={triggerRef}>
          <AnimatePresence>
            {open && (
              <div
                ref={floatingRef}
                style={{ ...floatingStyle, zIndex }}
              >
                <motion.div
                  id={listboxId}
                  role="listbox"
                  data-side={actualPlacement}
                  data-tone-surface={insideGlass ? "solid" : undefined}
                  data-tone-glass-surface={!insideGlass ? "true" : undefined}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.96,
                          y: actualPlacement === "top" ? 6 : -6,
                          filter: "blur(4px)",
                        }
                  }
                  animate={
                    reduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          filter: "blur(0px)",
                          transitionEnd: { filter: "none" },
                        }
                  }
                  exit={
                    reduced
                      ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          opacity: 0,
                          scale: 0.97,
                          y: actualPlacement === "top" ? 4 : -4,
                          filter: "blur(3px)",
                          transition: { duration: 0.12, ease: TONE_EASE_OUT },
                        }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  style={{
                    fontFamily: "var(--tone-font-sans)",
                    transformOrigin: actualPlacement === "top" ? "bottom center" : "top center",
                  }}
                  className="tone-chrome-glass tone-scrollbar max-h-60 min-w-[160px] overflow-y-auto rounded-[var(--tone-radius-lg)] border p-1"
                >
                  <ToneGlassSurfaceContext.Provider value={true}>
                  {groups.map(([groupName, groupOpts]) => (
                    <div key={groupName || "__default"} className="mb-1 last:mb-0">
                      {groupName && (
                        <div className="px-2 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                          {groupName}
                        </div>
                      )}
                      {groupOpts.map((opt) => {
                        const isSelected = opt.value === value;
                        const flatIdx = options.indexOf(opt);
                        const isHighlighted = flatIdx === activeIdx;
                        return (
                          <button
                            key={opt.value}
                            id={`${listboxId}-opt-${flatIdx}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            disabled={opt.disabled}
                            onMouseEnter={() => {
                              if (!opt.disabled) setActiveIdx(flatIdx);
                            }}
                            onClick={() => {
                              if (opt.disabled) return;
                              onValueChange(opt.value);
                              setOpen(false);
                              triggerRef.current?.focus();
                            }}
                            className={toneCn(
                              "tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] transition-colors",
                              isHighlighted && !opt.disabled ? "bg-[var(--tone-bg-hover)]" : "",
                              isSelected
                                ? "font-medium text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-secondary)]",
                              opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                            )}
                          >
                            <span className="truncate">{opt.label}</span>
                            {isSelected && (
                              <Check
                                size={13}
                                className="shrink-0 text-[var(--tone-ink)]"
                                strokeWidth={2}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                  </ToneGlassSurfaceContext.Provider>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </TonePortal>
      )}
    </div>
  );
});

export interface ToneComboboxOption {
  value: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface ToneComboboxProps {
  options: ReadonlyArray<ToneComboboxOption>;
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  triggerVariant?: "input" | "dashed";
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  label?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  locale?: ToneLocale;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

export const ToneCombobox = React.forwardRef<HTMLButtonElement, ToneComboboxProps>(function ToneCombobox(
  {
    options,
    value,
    onChange,
    multiple = false,
    placeholder,
    searchPlaceholder,
    emptyLabel,
    triggerVariant = "input",
    mobileSheet = true,
    mobileTitle,
    forceMobileSheet = false,
    label,
    id,
    name,
    disabled = false,
    required,
    error,
    locale: localeProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    "aria-required": ariaRequiredProp,
    className = "",
  },
  forwardedRef
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedPlaceholder = placeholder ?? (isZh ? "请选择..." : "Select...");
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "筛选..." : "Filter...");
  const resolvedEmptyLabel = emptyLabel ?? (isZh ? "无匹配项" : "No matches");
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const triggerAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const listboxId = React.useId();
  const reduced = useReducedMotion();
  const isMobile = useToneIsMobile();
  const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
  const sheetTitle = mobileTitle ?? label ?? resolvedPlaceholder;

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const { zIndex } = useModalStack(open && !useSheet, closeMenu, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerAnchorRef,
    open && !useSheet,
    { placement: "bottom", align: "start", offset: 6 }
  );

  const selectedValues = React.useMemo(
    () => (Array.isArray(value) ? value : value ? [value] : []),
    [value]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return options.filter((o) => !q || o.label.toLowerCase().includes(q));
  }, [options, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    if (useSheet) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerAnchorRef.current?.contains(target) ||
        floatingRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open, useSheet, floatingRef]);

  const toggleVal = (val: string) => {
    if (disabled) return;
    if (multiple) {
      const next = selectedValues.includes(val)
        ? selectedValues.filter((v) => v !== val)
        : [...selectedValues, val];
      onChange(next);
    } else {
      onChange(val);
      setOpen(false);
      triggerBtnRef.current?.focus();
    }
  };

  const selectedOptions = options.filter((o) => selectedValues.includes(o.value));
  const safeActiveIdx = filtered.length > 0 ? Math.min(activeIdx, filtered.length - 1) : -1;

  return (
    <div ref={triggerAnchorRef} className={toneCn("relative inline-block min-w-0", className)}>
      {name &&
        (multiple ? (
          selectedValues.map((v) => (
            <input key={v} type="hidden" name={name} value={v} disabled={disabled} />
          ))
        ) : (
          <input
            type="hidden"
            name={name}
            value={selectedValues[0] ?? ""}
            disabled={disabled}
            required={required}
          />
        ))}
      {triggerVariant === "dashed" ? (
        <button
          ref={mergeRefs(triggerBtnRef, forwardedRef)}
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listboxId : undefined}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={ariaDescribedbyProp}
          aria-labelledby={ariaLabelledbyProp}
          aria-required={required || ariaRequiredProp || undefined}
          onClick={() => {
            if (!disabled) setOpen((v) => !v);
          }}
          className={toneCn(
            "tone-pressable tone-focus inline-flex h-[calc(var(--tone-control-h)-4px)] items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-dashed bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
            hasError ? "border-[var(--tone-danger)]" : "border-[var(--tone-border-strong)]",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
          <span>{label ?? resolvedPlaceholder}</span>
          {selectedOptions.length > 0 && (
            <>
              <span className="mx-0.5 h-3.5 w-px bg-[var(--tone-border-strong)]" />
              {selectedOptions.length > 2 ? (
                <ToneBadge tone="secondary">{selectedOptions.length}</ToneBadge>
              ) : (
                <span className="inline-flex items-center gap-1">
                  {selectedOptions.map((opt) => (
                    <ToneBadge key={opt.value} tone="secondary">
                      {opt.label}
                    </ToneBadge>
                  ))}
                </span>
              )}
            </>
          )}
        </button>
      ) : (
        <div
          style={{ minHeight: "var(--tone-control-h)" }}
          className={toneCn(
            "flex w-full flex-wrap items-center justify-between gap-1.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 py-1 text-left text-[length:var(--tone-text-caption)] shadow-[var(--tone-shadow-xs)] transition-colors",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)] focus-within:border-[var(--tone-border-hover)]",
            disabled && "opacity-50"
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {multiple &&
              selectedOptions.map((opt) => (
                <span
                  key={opt.value}
                  className="inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                >
                  <span>{opt.label}</span>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={isZh ? `移除 ${opt.label}` : `Remove ${opt.label}`}
                    onClick={() => toggleVal(opt.value)}
                    className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </span>
              ))}
            <button
              ref={mergeRefs(triggerBtnRef, forwardedRef)}
              id={id}
              type="button"
              role="combobox"
              disabled={disabled}
              aria-expanded={open}
              aria-haspopup="listbox"
              aria-controls={open ? listboxId : undefined}
              aria-label={ariaLabelledbyProp && !label ? undefined : (label ?? resolvedPlaceholder)}
              aria-labelledby={ariaLabelledbyProp}
              aria-describedby={ariaDescribedbyProp}
              aria-invalid={hasError ? true : ariaInvalidProp}
              aria-required={required || ariaRequiredProp || undefined}
              onClick={() => {
                if (!disabled) setOpen((v) => !v);
              }}
              className={toneCn(
                "tone-focus flex min-w-[64px] flex-1 items-center justify-between gap-1.5 rounded-[var(--tone-radius-xs)] py-0.5 text-left",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {selectedOptions.length === 0 ? (
                <span className="truncate px-0.5 text-[var(--tone-ink-faint)]">
                  {resolvedPlaceholder}
                </span>
              ) : multiple ? (
                <span className="sr-only">{label ?? resolvedPlaceholder}</span>
              ) : (
                <span className="truncate px-0.5 text-[var(--tone-ink)]">
                  {selectedOptions[0]?.label}
                </span>
              )}
              <ChevronDown
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className={`ml-auto shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {useSheet ? (
        <ToneSheet open={open} onClose={closeMenu} side="bottom" title={sheetTitle} locale={locale}>
          <div className="space-y-2">
            <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-3 py-2">
              <Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (isImeComposing(e)) return;
                  if (filtered.length === 0) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => (i + 1) % filtered.length);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
                  } else if (e.key === "Enter" && safeActiveIdx >= 0) {
                    e.preventDefault();
                    const chosen = filtered[safeActiveIdx];
                    if (chosen) toggleVal(chosen.value);
                  }
                }}
                placeholder={resolvedSearchPlaceholder}
                aria-controls={listboxId}
                aria-activedescendant={
                  safeActiveIdx >= 0 ? `${listboxId}-opt-${safeActiveIdx}` : undefined
                }
                className="w-full min-w-0 bg-transparent text-[16px] sm:text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
              />
            </div>
            <div
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              className="tone-scrollbar max-h-[45vh] overflow-y-auto space-y-0.5 py-0.5"
            >
              {filtered.length === 0 ? (
                <div className="py-6 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                  {resolvedEmptyLabel}
                </div>
              ) : (
                filtered.map((opt, idx) => {
                  const active = selectedValues.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      id={`${listboxId}-opt-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => toggleVal(opt.value)}
                      className={toneCn(
                        "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-[length:var(--tone-text-base)] text-[var(--tone-ink)] transition-colors",
                        active ? "bg-[var(--tone-bg-selected)] font-semibold" : "active:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={[
                            "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                            active
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border-strong)] bg-transparent",
                          ].join(" ")}
                        >
                          {active && <Check size={11} strokeWidth={2.2} />}
                        </span>
                        {opt.icon}
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {opt.count !== undefined && (
                        <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                          {opt.count}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
            {multiple && selectedValues.length > 0 && (
              <div className="border-t border-[var(--tone-border)] pt-1.5">
                <button
                  type="button"
                  onClick={() => onChange([])}
                  className="tone-focus min-h-[44px] w-full cursor-pointer rounded-[var(--tone-radius-md)] py-2 text-center text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink-muted)] active:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {isZh ? "清除" : "Clear"}
                </button>
              </div>
            )}
          </div>
        </ToneSheet>
      ) : (
        <TonePortal anchorRef={triggerAnchorRef}>
          <AnimatePresence>
            {open && (
              <div ref={floatingRef} style={{ ...floatingStyle, zIndex }}>
                <motion.div
                  data-side={actualPlacement}
                  data-tone-surface={insideGlass ? "solid" : undefined}
                  data-tone-glass-surface={!insideGlass ? "true" : undefined}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.96,
                          y: actualPlacement === "top" ? 6 : -6,
                          filter: "blur(4px)",
                        }
                  }
                  animate={
                    reduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          filter: "blur(0px)",
                          transitionEnd: { filter: "none" },
                        }
                  }
                  exit={
                    reduced
                      ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          opacity: 0,
                          scale: 0.97,
                          y: actualPlacement === "top" ? 4 : -4,
                          filter: "blur(3px)",
                          transition: { duration: 0.12, ease: TONE_EASE_OUT },
                        }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  style={{
                    fontFamily: "var(--tone-font-sans)",
                    transformOrigin: actualPlacement === "top" ? "bottom left" : "top left",
                  }}
                  className="tone-chrome-glass w-56 overflow-hidden rounded-[var(--tone-radius-lg)] border"
                >
                  <ToneGlassSurfaceContext.Provider value={true}>
                    <div className="flex items-center gap-2 border-b border-[var(--tone-border)] px-2.5 py-2">
                      <Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e)) return;
                          if (filtered.length === 0) return;
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            setActiveIdx((i) => (i + 1) % filtered.length);
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
                          } else if (e.key === "Home") {
                            e.preventDefault();
                            setActiveIdx(0);
                          } else if (e.key === "End") {
                            e.preventDefault();
                            setActiveIdx(filtered.length - 1);
                          } else if (e.key === "Enter" && safeActiveIdx >= 0) {
                            e.preventDefault();
                            const chosen = filtered[safeActiveIdx];
                            if (chosen) toggleVal(chosen.value);
                          }
                        }}
                        placeholder={resolvedSearchPlaceholder}
                        autoFocus
                        aria-controls={listboxId}
                        aria-activedescendant={
                          safeActiveIdx >= 0 ? `${listboxId}-opt-${safeActiveIdx}` : undefined
                        }
                        className="w-full min-w-0 bg-transparent text-[16px] sm:text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
                      />
                    </div>
                    <div
                      id={listboxId}
                      role="listbox"
                      aria-multiselectable={multiple || undefined}
                      className="tone-scrollbar max-h-52 overflow-y-auto p-1"
                    >
                      {filtered.length === 0 ? (
                        <div className="py-5 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                          {resolvedEmptyLabel}
                        </div>
                      ) : (
                        filtered.map((opt, idx) => {
                          const active = selectedValues.includes(opt.value);
                          const highlighted = idx === safeActiveIdx;
                          return (
                            <button
                              key={opt.value}
                              id={`${listboxId}-opt-${idx}`}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onMouseEnter={() => setActiveIdx(idx)}
                              onClick={() => toggleVal(opt.value)}
                              className={toneCn(
                                "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] transition-colors",
                                highlighted ? "bg-[var(--tone-bg-hover)]" : "hover:bg-[var(--tone-bg-hover)]"
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span
                                  className={[
                                    "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                                    active
                                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                                      : "border-[var(--tone-border-strong)] bg-transparent",
                                  ].join(" ")}
                                >
                                  {active && <Check size={10} strokeWidth={2.2} />}
                                </span>
                                {opt.icon}
                                <span className="truncate">{opt.label}</span>
                              </span>
                              {opt.count !== undefined && (
                                <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                                  {opt.count}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                    {multiple && selectedValues.length > 0 && (
                      <div className="border-t border-[var(--tone-border)] p-1">
                        <button
                          type="button"
                          onClick={() => onChange([])}
                          className="tone-focus w-full cursor-pointer rounded-[var(--tone-radius-sm)] py-1 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          {isZh ? "清除" : "Clear"}
                        </button>
                      </div>
                    )}
                  </ToneGlassSurfaceContext.Provider>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </TonePortal>
      )}
    </div>
  );
});

export interface ToneCheckboxProps {
  checked: boolean | "indeterminate";
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  ariaLabel?: string;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneCheckbox = React.forwardRef<HTMLButtonElement, ToneCheckboxProps>(function ToneCheckbox(
  {
    checked,
    onCheckedChange,
    label,
    disabled = false,
    ariaLabel,
    id: idProp,
    name,
    value,
    required,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const isChecked = checked === true;
  const isIndeterminate = checked === "indeterminate";
  const isActive = isChecked || isIndeterminate;

  const box = (
    <button
      ref={forwardedRef}
      id={id}
      type="button"
      role="checkbox"
      aria-checked={isIndeterminate ? "mixed" : isChecked}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Checkbox")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      aria-required={required || undefined}
      disabled={disabled}
      onClick={() => {
        if (!disabled) onCheckedChange(!isChecked);
      }}
      className={toneCn(
        "tone-pressable tone-focus tone-touch-target inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-[var(--tone-dur-micro)]",
        isActive
          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] hover:border-[var(--tone-border-hover)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
        <path
          d="M3.5 8.5L6.5 11.5L12.5 4.5"
          pathLength={1}
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-checked={isChecked ? "true" : "false"}
          className="tone-checkbox-path"
        />
        <path
          d="M4 8H12"
          pathLength={1}
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          data-checked={isIndeterminate ? "true" : "false"}
          className="tone-checkbox-path"
        />
      </svg>
    </button>
  );

  const hiddenInput =
    name && isChecked ? (
      <input type="hidden" name={name} value={value ?? "on"} disabled={disabled} />
    ) : null;

  if (!label) {
    if (!hiddenInput) return box;
    return (
      <>
        {hiddenInput}
        {box}
      </>
    );
  }

  return (
    <div className={toneCn("inline-flex min-w-0 items-center gap-2", className)}>
      {hiddenInput}
      {box}
      <label
        htmlFor={id}
        className={`truncate text-[length:var(--tone-text-caption)] font-medium select-none ${
          disabled
            ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
            : "cursor-pointer text-[var(--tone-ink)]"
        }`}
      >
        {label}
      </label>
    </div>
  );
});

export interface ToneRadioOption<T extends string> {
  value: T;
  label: string;
  meta?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function ToneRadioGroup<T extends string>({
  value,
  onValueChange,
  options,
  variant = "list",
  orientation = "vertical",
  ariaLabel = "Radio group",
  className = "",
}: {
  value: T;
  onValueChange: (val: T) => void;
  options: ReadonlyArray<ToneRadioOption<T>>;
  variant?: "list" | "cards";
  orientation?: "vertical" | "horizontal";
  ariaLabel?: string;
  className?: string;
}) {
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIndices = options
    .map((o, i) => (o.disabled ? -1 : i))
    .filter((i) => i >= 0);
  const hasChecked = options.some((o) => o.value === value && !o.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (enabledIndices.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? null;
    } else if (e.key === "Home") {
      nextIdx = enabledIndices[0] ?? null;
    } else if (e.key === "End") {
      nextIdx = enabledIndices[enabledIndices.length - 1] ?? null;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = options[nextIdx];
      if (target && !target.disabled) {
        onValueChange(target.value);
        itemRefs.current[nextIdx]?.focus();
      }
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={toneCn(
        variant === "cards"
          ? orientation === "horizontal"
            ? "grid grid-cols-1 gap-2 sm:grid-cols-3"
            : "space-y-2"
          : orientation === "horizontal"
            ? "flex flex-wrap items-center gap-4"
            : "space-y-2",
        className
      )}
    >
      {options.map((opt, idx) => {
        const checked = opt.value === value;
        const isFocusable = checked || (!hasChecked && idx === firstEnabledIdx);
        if (variant === "cards") {
          return (
            <button
              key={opt.value}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              tabIndex={opt.disabled ? -1 : isFocusable ? 0 : -1}
              aria-checked={checked}
              disabled={opt.disabled}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                if (!opt.disabled) onValueChange(opt.value);
              }}
              className={toneCn(
                "tone-pressable tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3 py-[var(--tone-row-py)] text-left transition-colors",
                checked
                  ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
              )}
            >
              <span className="flex min-w-0 items-center gap-2">
                {opt.icon && (
                  <span className="shrink-0 text-[var(--tone-ink-muted)]">{opt.icon}</span>
                )}
                <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                  {opt.label}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                {opt.meta && (
                  <span className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                    {opt.meta}
                  </span>
                )}
                <span
                  className={[
                    "inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                    checked
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                      : "border-[var(--tone-border-strong)]",
                  ].join(" ")}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)] ${
                      checked ? "scale-100" : "scale-0"
                    }`}
                  />
                </span>
              </span>
            </button>
          );
        }

        return (
          <button
            key={opt.value}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            tabIndex={opt.disabled ? -1 : isFocusable ? 0 : -1}
            aria-checked={checked}
            disabled={opt.disabled}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => {
              if (!opt.disabled) onValueChange(opt.value);
            }}
            className={toneCn(
              "tone-focus inline-flex items-center gap-2 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] font-medium",
              opt.disabled
                ? "cursor-not-allowed text-[var(--tone-ink-faint)] opacity-50"
                : "cursor-pointer text-[var(--tone-ink)]"
            )}
          >
            <span
              className={[
                "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                checked
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                  : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]",
              ].join(" ")}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)] ${
                  checked ? "scale-100" : "scale-0"
                }`}
              />
            </span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface ToneSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  haptic?: boolean;
  ariaLabel?: string;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneSwitch = React.forwardRef<HTMLButtonElement, ToneSwitchProps>(function ToneSwitch(
  {
    checked,
    onCheckedChange,
    label,
    disabled = false,
    haptic = true,
    ariaLabel,
    id: idProp,
    name,
    value,
    required,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const autoId = React.useId();
  const switchId = idProp ?? autoId;

  const toggleButton = (
    <button
      ref={forwardedRef}
      id={switchId}
      type="button"
      role="switch"
      aria-checked={checked}
      data-checked={checked ? "true" : "false"}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Toggle")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      aria-required={required || undefined}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        if (haptic) triggerToneHaptic("selection");
        onCheckedChange(!checked);
      }}
      className={toneCn(
        "tone-switch tone-focus tone-touch-target shrink-0 border",
        checked
          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
          : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-muted)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <span
        aria-hidden="true"
        className={`tone-switch-thumb ${
          checked ? "bg-[var(--tone-ink-on-primary)]" : "bg-[var(--tone-ink-secondary)]"
        }`}
      />
    </button>
  );

  const hiddenInput =
    name && checked ? (
      <input type="hidden" name={name} value={value ?? "on"} disabled={disabled} />
    ) : null;

  if (!label) {
    if (!hiddenInput) return toggleButton;
    return (
      <>
        {hiddenInput}
        {toggleButton}
      </>
    );
  }

  return (
    <div className={toneCn("inline-flex min-w-0 items-center gap-2.5", className)}>
      {hiddenInput}
      {toggleButton}
      <label
        htmlFor={switchId}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={`truncate text-[length:var(--tone-text-caption)] font-medium select-none ${
          disabled
            ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
            : "cursor-pointer text-[var(--tone-ink)]"
        }`}
      >
        {label}
      </label>
    </div>
  );
});

export interface ToneSliderProps {
  value: number;
  onValueChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  formatValue?: (v: number) => string;
  showValue?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneSlider = React.forwardRef<HTMLInputElement, ToneSliderProps>(function ToneSlider(
  {
    value,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    label,
    formatValue,
    showValue = true,
    disabled = false,
    id: idProp,
    name,
    "aria-label": ariaLabelProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const [dragging, setDragging] = React.useState(false);
  const pct = max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;

  return (
    <div className={toneCn("w-full min-w-0 space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {label ? (
            <label htmlFor={id} className="font-medium text-[var(--tone-ink)]">
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {formatValue ? formatValue(value) : value}
            </span>
          )}
        </div>
      )}
      <div className="relative flex h-5 items-center">
        <input
          ref={forwardedRef}
          id={id}
          name={name}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-label={ariaLabelProp}
          aria-describedby={ariaDescribedbyProp}
          aria-labelledby={ariaLabelledbyProp}
          onPointerDown={() => {
            if (!disabled) setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          onChange={(e) => onValueChange(Number(e.target.value))}
          className="tone-slider-input peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
        <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
          <div
            style={{ width: `${pct}%` }}
            className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
          />
        </div>
        <div
          aria-hidden="true"
          data-dragging={dragging ? "true" : undefined}
          style={{ left: `calc(${pct}% - 8px)` }}
          className="tone-slider-thumb pointer-events-none absolute h-4 w-4 rounded-full border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)] peer-focus-visible:scale-110 peer-focus-visible:border-[var(--tone-accent)] peer-focus-visible:shadow-[var(--tone-shadow-focus)]"
        />
      </div>
    </div>
  );
});

export function ToneOtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled = false,
  error = false,
  className = "",
}: {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  onComplete?: (val: string) => void;
  disabled?: boolean;
  error?: boolean;
  className?: string;
}) {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);
  const chars = Array.from({ length }, (_, idx) => value[idx] ?? "");

  const updateAt = (index: number, raw: string, fromPaste = false) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = chars.map((c, i) => (i === index ? "" : c)).join("");
      onChange(next);
      return;
    }

    // Overwriting an existing single cell: take the newly typed digit instead of shifting adjacent cells
    const existing = chars[index];
    if (!fromPaste && existing && clean.length === 2) {
      const nextDigit =
        clean[0] === existing ? clean[1]! : clean[1] === existing ? clean[0]! : clean.slice(-1);
      const nextChars = [...chars];
      nextChars[index] = nextDigit;
      const joined = nextChars.join("").slice(0, length);
      onChange(joined);
      const focusIdx = Math.min(length - 1, index + 1);
      inputRefs.current[focusIdx]?.focus();
      if (joined.length === length) onComplete?.(joined);
      return;
    }

    if (!fromPaste && clean.length > 1 && clean.length <= 2) {
      const nextDigit = clean.slice(-1);
      const nextChars = [...chars];
      nextChars[index] = nextDigit;
      const joined = nextChars.join("").slice(0, length);
      onChange(joined);
      const focusIdx = Math.min(length - 1, index + 1);
      inputRefs.current[focusIdx]?.focus();
      if (joined.length === length) onComplete?.(joined);
      return;
    }

    const nextChars = [...chars];
    for (let k = 0; k < clean.length && index + k < length; k += 1) {
      nextChars[index + k] = clean[k] ?? "";
    }
    const joined = nextChars.join("").slice(0, length);
    onChange(joined);
    const focusIdx = Math.min(length - 1, index + clean.length);
    inputRefs.current[focusIdx]?.focus();
    if (joined.length === length) onComplete?.(joined);
  };

  return (
    <div className={toneCn("inline-flex items-center gap-1.5", className)}>
      {chars.map((char, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputRefs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={length}
          disabled={disabled}
          aria-label={`Digit ${idx + 1}`}
          value={char}
          onChange={(e) => updateAt(idx, e.target.value, false)}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !char && idx > 0) {
              e.preventDefault();
              const next = chars.map((c, i) => (i === idx - 1 ? "" : c)).join("");
              onChange(next);
              inputRefs.current[idx - 1]?.focus();
            } else if (e.key === "ArrowLeft" && idx > 0) {
              e.preventDefault();
              inputRefs.current[idx - 1]?.focus();
            } else if (e.key === "ArrowRight" && idx < length - 1) {
              e.preventDefault();
              inputRefs.current[idx + 1]?.focus();
            }
          }}
          onPaste={(e) => {
            e.preventDefault();
            updateAt(idx, e.clipboardData.getData("text"), true);
          }}
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className={toneCn(
            "tone-focus tone-tabular h-10 w-9 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-center text-sm font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors",
            error
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
            disabled && "cursor-not-allowed opacity-45"
          )}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
 * 2. Navigation & Switching Components (8 Exports)
 * ========================================================================== */

export interface ToneTabItem<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export function ToneTabs<T extends string>({
  items,
  value,
  onChange,
  variant = "segmented",
  size = "sm",
  ariaLabel = "Tabs",
  className = "",
}: {
  items: ReadonlyArray<ToneTabItem<T>>;
  value: T;
  onChange: (val: T) => void;
  variant?: "segmented" | "underline";
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}) {
  const tabId = React.useId();
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const enabledIndices = items
    .map((item, i) => (item.disabled ? -1 : i))
    .filter((i) => i >= 0);
  const hasActive = items.some((item) => item.value === value && !item.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

  const handleUnderlineKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (enabledIndices.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? null;
    } else if (e.key === "Home") {
      nextIdx = enabledIndices[0] ?? null;
    } else if (e.key === "End") {
      nextIdx = enabledIndices[enabledIndices.length - 1] ?? null;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = items[nextIdx];
      if (target && !target.disabled) {
        onChange(target.value);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  if (variant === "underline") {
    return (
      <LayoutGroup id={tabId}>
        <div
          role="tablist"
          aria-label={ariaLabel}
          onMouseLeave={() => setHoveredVal(null)}
          className={toneCn(
            "tone-no-scrollbar relative flex items-center gap-1 overflow-x-auto border-b border-[var(--tone-border)]",
            className
          )}
        >
          {items.map((item, idx) => {
            const active = item.value === value;
            const hovered = hoveredVal === item.value && !item.disabled;
            const isFocusable = active || (!hasActive && idx === firstEnabledIdx);
            return (
              <button
                key={item.value}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                disabled={item.disabled}
                aria-selected={active}
                onMouseEnter={() => {
                  if (!item.disabled) setHoveredVal(item.value);
                }}
                onKeyDown={(e) => handleUnderlineKeyDown(e, idx)}
                onClick={() => {
                  if (!item.disabled) onChange(item.value);
                }}
                className={toneCn(
                  "tone-focus relative inline-flex items-center gap-1.5 px-3 py-2 font-medium whitespace-nowrap transition-colors",
                  size === "sm"
                    ? "text-[length:var(--tone-text-sm)]"
                    : "text-[length:var(--tone-text-caption)]",
                  active
                    ? "font-semibold text-[var(--tone-ink)]"
                    : "font-normal text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                  item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                {hovered && (
                  <motion.span
                    layoutId={`${tabId}-hover`}
                    transition={TONE_SPRING_SNAPPY}
                    className="pointer-events-none absolute inset-x-0.5 inset-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="tone-tabular rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                      {item.badge}
                    </span>
                  )}
                </span>
                {active && (
                  <motion.span
                    layoutId={`${tabId}-underline`}
                    transition={TONE_SPRING_SNAPPY}
                    className="pointer-events-none absolute right-1 bottom-0 left-1 h-[2px] rounded-full bg-[var(--tone-primary)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    );
  }

  return (
    <ToneSegmentedControl
      ariaLabel={ariaLabel}
      size={size}
      value={value}
      onChange={onChange}
      className={className}
      options={items.map((item) => ({
        value: item.value,
        icon: item.icon,
        disabled: item.disabled,
        label:
          item.badge !== undefined ? (
            <span className="inline-flex items-center gap-1.5">
              <span>{item.label}</span>
              <span className="tone-tabular text-[length:var(--tone-text-xs)] opacity-65">
                {item.badge}
              </span>
            </span>
          ) : (
            item.label
          ),
      }))}
    />
  );
}

export function ToneBreadcrumb({
  items,
  className = "",
}: {
  items: ReadonlyArray<{ label: string; href?: string; onClick?: () => void }>;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={toneCn("flex flex-wrap items-center gap-1 text-[length:var(--tone-text-sm)]", className)}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 text-[var(--tone-ink-faint)]"
              />
            )}
            {isLast ? (
              <span aria-current="page" className="font-medium text-[var(--tone-ink)]">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                onClick={item.onClick}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {item.label}
              </a>
            ) : item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {item.label}
              </button>
            ) : (
              <span className="text-[var(--tone-ink-muted)]">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function TonePagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  totalItems,
  locale: localeProp,
  className = "",
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: ReadonlyArray<number>;
  onPageSizeChange?: (size: number) => void;
  totalItems?: number;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--tone-ink-muted)] ${className}`}
    >
      <div className="flex items-center gap-2">
        {totalItems !== undefined && (
          <span className="tone-tabular">{isZh ? `共 ${totalItems} 条` : `${totalItems} rows`}</span>
        )}
        {pageSize !== undefined && pageSizeOptions && onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span>{isZh ? "每页" : "Rows"}</span>
            <div className="w-[68px]">
              <ToneSelect
                size="sm"
                ariaLabel={isZh ? "每页条数" : "Rows per page"}
                value={String(pageSize)}
                onValueChange={(v) => onPageSizeChange(Number(v))}
                options={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <span className="tone-tabular px-1.5 font-medium text-[var(--tone-ink)]">
          {safePage} / {safeCount}
        </span>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage <= 1}
          aria-label={isZh ? "首页" : "First page"}
          onClick={() => onPageChange(1)}
        >
          <ChevronsLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage <= 1}
          aria-label={isZh ? "上一页" : "Previous page"}
          onClick={() => onPageChange(safePage - 1)}
        >
          <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "下一页" : "Next page"}
          onClick={() => onPageChange(safePage + 1)}
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "末页" : "Last page"}
          onClick={() => onPageChange(safeCount)}
        >
          <ChevronsRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
      </div>
    </div>
  );
}

export function ToneCollapsible({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  trigger,
  children,
  className = "",
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;
  const reduced = useReducedMotion();

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={toggle}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="min-w-0 flex-1">{trigger}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--tone-ink-muted)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="collapsible-content"
            initial={reduced ? { height: 0, opacity: 0 } : { height: 0, opacity: 0, filter: "blur(2px)" }}
            animate={
              reduced
                ? { height: "auto", opacity: 1 }
                : { height: "auto", opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }
            }
            exit={
              reduced
                ? { height: 0, opacity: 0, transition: TONE_REDUCED_TRANSITION }
                : {
                    height: 0,
                    opacity: 0,
                    filter: "blur(2px)",
                    transition: { duration: 0.16, ease: TONE_EASE_OUT },
                  }
            }
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.24, ease: TONE_EASE_DRAWER }}
            className="overflow-hidden"
          >
            <div className="px-2.5 pt-1 pb-2.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface ToneAccordionItem {
  id: string;
  title: React.ReactNode;
  meta?: React.ReactNode;
  content: React.ReactNode;
}

export function ToneAccordion({
  items,
  type = "single",
  defaultValue = [],
  className = "",
}: {
  items: ReadonlyArray<ToneAccordionItem>;
  type?: "single" | "multiple";
  defaultValue?: ReadonlyArray<string>;
  className?: string;
}) {
  const [openIds, setOpenIds] = React.useState<string[]>([...defaultValue]);
  const reduced = useReducedMotion();

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (type === "single") return exists ? [] : [id];
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <div className={toneCn("divide-y divide-[var(--tone-border)]", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 py-[var(--tone-row-py)] text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span className="min-w-0 flex-1">{item.title}</span>
              <span className="flex shrink-0 items-center gap-2">
                {item.meta && (
                  <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                    {item.meta}
                  </span>
                )}
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={TONE_SPRING_SNAPPY}
                  className="inline-flex text-[var(--tone-ink-muted)]"
                >
                  <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </motion.span>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="acc-panel"
                  initial={reduced ? { height: 0, opacity: 0 } : { height: 0, opacity: 0, filter: "blur(2px)" }}
                  animate={
                    reduced
                      ? { height: "auto", opacity: 1 }
                      : {
                          height: "auto",
                          opacity: 1,
                          filter: "blur(0px)",
                          transitionEnd: { filter: "none" },
                        }
                  }
                  exit={
                    reduced
                      ? { height: 0, opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          height: 0,
                          opacity: 0,
                          filter: "blur(2px)",
                          transition: { duration: 0.16, ease: TONE_EASE_OUT },
                        }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.24, ease: TONE_EASE_DRAWER }}
                  className="overflow-hidden"
                >
                  <div className="pb-3.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export interface ToneSidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  children?: ReadonlyArray<{ id: string; label: string; badge?: string | number }>;
}

export interface ToneSidebarNavGroup {
  label?: string;
  items: ReadonlyArray<ToneSidebarNavItem>;
}

export function ToneSidebarNav({
  groups,
  activeId,
  onSelect,
  collapsed = false,
  className = "",
}: {
  groups: ReadonlyArray<ToneSidebarNavGroup>;
  activeId: string;
  onSelect: (id: string) => void;
  collapsed?: boolean;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const navId = React.useId();

  return (
    <LayoutGroup id={navId}>
      <nav
        aria-label="Sidebar navigation"
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn("space-y-4", className)}
      >
        {groups.map((grp, gIdx) => (
          <div key={grp.label ?? gIdx} className="space-y-1">
            {grp.label && !collapsed && (
              <div className="px-2.5 pb-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                {grp.label}
              </div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = Boolean(expanded[item.id]);
                const isActive =
                  item.id === activeId ||
                  Boolean(item.children?.some((child) => child.id === activeId));
                const isHovered = hoveredId === item.id;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      title={collapsed ? item.label : undefined}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onClick={() => {
                        if (hasChildren && !collapsed) {
                          setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                        } else {
                          onSelect(item.id);
                        }
                      }}
                      className={toneCn(
                        "tone-focus relative flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] text-[length:var(--tone-text-caption)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        collapsed
                          ? "h-[calc(var(--tone-control-h)-4px)] justify-center px-0"
                          : "justify-between gap-2 px-2.5 py-[calc(var(--tone-row-py)*0.65)]",
                        isActive
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`${navId}-active`}
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                        />
                      )}
                      {isHovered && !isActive && (
                        <motion.span
                          layoutId={`${navId}-hover`}
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                        />
                      )}
                      <span className="relative z-10 flex min-w-0 items-center gap-2">
                        {item.icon && (
                          <span
                            className={`shrink-0 ${isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"}`}
                          >
                            {item.icon}
                          </span>
                        )}
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </span>
                      {!collapsed && (
                        <span className="relative z-10 flex shrink-0 items-center gap-1.5">
                          {item.badge !== undefined && (
                            <span className="tone-tabular rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                              {item.badge}
                            </span>
                          )}
                          {hasChildren && (
                            <motion.span
                              animate={{ rotate: isOpen ? 90 : 0 }}
                              transition={TONE_SPRING_SNAPPY}
                              className="inline-flex text-[var(--tone-ink-faint)]"
                            >
                              <ChevronRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            </motion.span>
                          )}
                        </span>
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {hasChildren && !collapsed && isOpen && (
                        <motion.div
                          key={`${item.id}-children`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: { duration: 0.15, ease: TONE_EASE_OUT },
                          }}
                          transition={{ duration: 0.22, ease: TONE_EASE_DRAWER }}
                          className="overflow-hidden"
                        >
                          <div className="mt-0.5 ml-4 space-y-0.5 border-l border-[var(--tone-border)] pl-2.5">
                            {item.children!.map((sub) => {
                              const subActive = sub.id === activeId;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => onSelect(sub.id)}
                                  className={toneCn(
                                    "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-[calc(var(--tone-row-py)*0.45)] text-left text-[length:var(--tone-text-sm)] transition-colors",
                                    subActive
                                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                  )}
                                >
                                  <span className="truncate">{sub.label}</span>
                                  {sub.badge !== undefined && (
                                    <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                                      {sub.badge}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </LayoutGroup>
  );
}

export function ToneDensityToggle({
  density,
  onChange,
  locale: localeProp,
  className = "",
}: {
  density: "comfortable" | "compact";
  onChange: (d: "comfortable" | "compact") => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const toggleId = React.useId();
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const options = [
    { value: "comfortable" as const, label: isZh ? "舒展" : "Comfort" },
    { value: "compact" as const, label: isZh ? "紧凑" : "Compact" },
  ];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % options.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + options.length) % options.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = options.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = options[nextIdx];
      if (target) {
        onChange(target.value);
        btnRefs.current[nextIdx]?.focus();
      }
    }
  };

  return (
    <LayoutGroup id={toggleId}>
      <div
        role="radiogroup"
        aria-label={isZh ? "界面密度" : "Interface density"}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "relative grid grid-cols-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[2px]",
          className
        )}
      >
        {options.map((opt, idx) => {
          const active = density === opt.value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              tabIndex={active ? 0 : -1}
              aria-checked={active}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => onChange(opt.value)}
              className={toneCn(
                "tone-focus tone-touch-target relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                active
                  ? "text-[var(--tone-ink-on-primary)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${toggleId}-pill`}
                  transition={TONE_SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export type ToneFontSizeStep = 13 | 14 | 15 | 16;

export function ToneFontSizeControl({
  size,
  onChange,
  locale: localeProp,
  className = "",
}: {
  size: ToneFontSizeStep;
  onChange: (size: ToneFontSizeStep) => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  return (
    <ToneSegmentedControl
      ariaLabel={isZh ? "界面字号" : "UI font size"}
      size="sm"
      value={String(size)}
      onChange={(v) => onChange(Number(v) as ToneFontSizeStep)}
      className={className}
      options={([13, 14, 15, 16] as const).map((n) => ({
        value: String(n),
        label: <span className="tone-tabular">{n}px</span>,
      }))}
    />
  );
}

/* ==========================================================================
 * 3. Feedback & Overlay Components (11 Exports)
 * ========================================================================== */

export function ToneDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = "md",
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  closeDisabled = false,
  ariaDescribedby,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg";
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  closeDisabled?: boolean;
  ariaDescribedby?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const dialogId = React.useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = description ? `${dialogId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedby, descriptionId].filter(Boolean).join(" ") || undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, { closeOnEscape });

  const widthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  }[maxWidth];

  return (
    <TonePortal>
      <AnimatePresence>
        {open && (
          <motion.div
            key="tone-dialog-backdrop"
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={resolvedDescribedBy}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: reduced ? TONE_REDUCED_TRANSITION : TONE_EXIT_TRANSITION }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT }}
            onClick={closeOnBackdropClick ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4 antialiased"
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 8, filter: "blur(4px)" }
              }
              animate={
                reduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transitionEnd: { filter: "none" },
                    }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : {
                      opacity: 0,
                      scale: 0.96,
                      y: 4,
                      filter: "blur(3px)",
                      transition: { duration: 0.13, ease: TONE_EASE_OUT },
                    }
              }
              transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_GENTLE}
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                widthClass,
                className
              )}
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-4">
                  <div className="min-w-0 space-y-1">
                    <h2
                      id={titleId}
                      className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
                    >
                      {title}
                    </h2>
                    {description && (
                      <p
                        id={descriptionId}
                        className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
                      >
                        {description}
                      </p>
                    )}
                  </div>
                  <ToneButton
                    variant="ghost"
                    size="icon"
                    disabled={closeDisabled}
                    onClick={onClose}
                    aria-label={isZh ? "关闭对话框" : "Close dialog"}
                  >
                    <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                </div>
                <div className="tone-scrollbar max-h-[min(75vh,640px)] overflow-y-auto px-5 py-4">{children}</div>
                {footer && (
                  <div className="tone-chrome-glass-footer flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3">
                    {footer}
                  </div>
                )}
              </ToneGlassSurfaceContext.Provider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

export function ToneConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  loading = false,
  locale: localeProp,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  locale?: ToneLocale;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const messageId = React.useId();

  return (
    <ToneDialog
      open={open}
      onClose={onClose}
      title={title}
      role="alertdialog"
      ariaDescribedby={message ? messageId : undefined}
      closeOnBackdropClick={!loading}
      closeOnEscape={!loading}
      closeDisabled={loading}
      locale={locale}
      maxWidth="sm"
      footer={
        <>
          <ToneButton variant="outline" size="sm" disabled={loading} onClick={onClose}>
            {cancelLabel ?? (isZh ? "取消" : "Cancel")}
          </ToneButton>
          <ToneButton
            variant={destructive ? "destructive" : "primary"}
            size="sm"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel ?? (isZh ? "确认" : "Confirm")}
          </ToneButton>
        </>
      }
    >
      {message && (
        <p
          id={messageId}
          className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {message}
        </p>
      )}
    </ToneDialog>
  );
}

export function ToneSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  side = "right",
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  ariaDescribedby,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  side?: "right" | "left" | "bottom";
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  ariaDescribedby?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const dragControls = useDragControls();
  const reduced = useReducedMotion();
  const sheetId = React.useId();
  const titleId = title ? `${sheetId}-title` : undefined;
  const subtitleId = subtitle ? `${sheetId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedby, subtitleId].filter(Boolean).join(" ") || undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, { closeOnEscape });
  const isBottom = side === "bottom";

  const initialMotion = reduced
    ? { opacity: 0 }
    : isBottom
      ? { y: "100%", opacity: 0.92 }
      : side === "left"
        ? { x: "-100%" }
        : { x: "100%" };

  const animateMotion = reduced
    ? { opacity: 1 }
    : isBottom
      ? { y: 0, opacity: 1 }
      : { x: 0 };

  const exitMotion = reduced
    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
    : isBottom
      ? { y: "100%", opacity: 0.85, transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
      : side === "left"
        ? { x: "-100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
        : { x: "100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } };

  const layoutClass = isBottom
    ? "items-end justify-center"
    : side === "left"
      ? "justify-start"
      : "justify-end";

  const panelShapeClass = isBottom
    ? "max-h-[85vh] w-full max-w-2xl rounded-t-[var(--tone-radius-2xl)] border-t border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
    : side === "left"
      ? "h-full w-full max-w-md border-r border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
      : "h-full w-full max-w-md border-l border-[var(--tone-border)] shadow-[var(--tone-shadow-sheet)]";

  const hasHeader = Boolean(title || subtitle);

  return (
    <TonePortal>
      <AnimatePresence>
        {open && (
          <motion.div
            key="tone-sheet-backdrop"
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-label={titleId ? undefined : isZh ? "抽屉" : "Sheet"}
            aria-describedby={resolvedDescribedBy}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT },
            }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
            onClick={closeOnBackdropClick ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className={`tone-modal-scrim fixed inset-0 flex antialiased ${layoutClass}`}
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              initial={initialMotion}
              animate={animateMotion}
              exit={exitMotion}
              transition={
                reduced ? TONE_REDUCED_TRANSITION : { duration: 0.32, ease: TONE_EASE_DRAWER }
              }
              drag={isBottom && !reduced && closeOnBackdropClick ? "y" : false}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.45 }}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (isBottom && closeOnBackdropClick && (info.offset.y > 90 || info.velocity.y > 400)) {
                  onClose();
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated flex flex-col text-[var(--tone-ink)] outline-none",
                panelShapeClass,
                className
              )}
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                {isBottom && (
                  <div
                    onPointerDown={(e) => {
                      if (!reduced && closeOnBackdropClick) dragControls.start(e);
                    }}
                    className="flex shrink-0 cursor-grab touch-none justify-center pt-2.5 pb-1 active:cursor-grabbing"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-9 rounded-full bg-[var(--tone-border-strong)]"
                    />
                  </div>
                )}
                {hasHeader && (
                  <div
                    onPointerDown={
                      isBottom
                        ? (e) => {
                            if (
                              !reduced &&
                              closeOnBackdropClick &&
                              !(e.target as HTMLElement).closest("button")
                            ) {
                              dragControls.start(e);
                            }
                          }
                        : undefined
                    }
                    className={toneCn(
                      "flex shrink-0 items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5",
                      isBottom ? "cursor-grab touch-none pt-2 pb-3 active:cursor-grabbing" : "py-4"
                    )}
                  >
                    <div className="min-w-0 space-y-0.5">
                      {title && (
                        <h2
                          id={titleId}
                          className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
                        >
                          {title}
                        </h2>
                      )}
                      {subtitle && (
                        <p
                          id={subtitleId}
                          className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
                        >
                          {subtitle}
                        </p>
                      )}
                    </div>
                    <ToneButton
                      variant="ghost"
                      size="icon"
                      onClick={onClose}
                      aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                    >
                      <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                )}
                <div
                  className={toneCn(
                    "tone-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4",
                    isBottom && !footer && "pb-[max(16px,var(--tone-safe-bottom))]"
                  )}
                >
                  {children}
                </div>
                {footer && (
                  <div
                    className={toneCn(
                      "tone-chrome-glass-footer flex shrink-0 flex-wrap items-center justify-end gap-2 border-t px-5 pt-3",
                      isBottom
                        ? "pb-[max(16px,var(--tone-safe-bottom))]"
                        : "pb-[calc(0.75rem+var(--tone-safe-bottom))]"
                    )}
                  >
                    {footer}
                  </div>
                )}
              </ToneGlassSurfaceContext.Provider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

export interface ToneCommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  shortcut?: string;
  onSelect?: () => void;
}

export function ToneCommandDialog({
  open,
  onClose,
  items,
  locale: localeProp,
  triggerSource = "pointer",
  placeholder,
}: {
  open: boolean;
  onClose: () => void;
  items: ToneCommandItem[];
  locale?: ToneLocale;
  triggerSource?: "keyboard" | "pointer";
  placeholder?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isInstant = triggerSource === "keyboard";
  const reduced = useReducedMotion();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const { isTop, zIndex } = useDialogA11y(open, panelRef, onClose);

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = items.filter(
      (item) =>
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
    const map = new Map<string, ToneCommandItem[]>();
    for (const item of matched) {
      const bucket = map.get(item.group) ?? [];
      bucket.push(item);
      map.set(item.group, bucket);
    }
    const entries = Array.from(map.entries()).map(([group, groupItems]) => ({
      group,
      items: groupItems,
    }));
    const flat = entries.flatMap((entry) => entry.items);
    return { entries, flat };
  }, [items, query]);

  const safeIndex = grouped.flat.length > 0 ? Math.min(activeIndex, grouped.flat.length - 1) : -1;

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  React.useEffect(() => {
    if (!open || !isTop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isImeComposing(e)) return;
      if (grouped.flat.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((idx) => (idx + 1) % grouped.flat.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((idx) => (idx - 1 + grouped.flat.length) % grouped.flat.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = grouped.flat[safeIndex];
        if (chosen) {
          chosen.onSelect?.();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isTop, onClose, grouped.flat, safeIndex]);

  const cmdId = React.useId();
  const indexMap = new Map<string, number>();
  grouped.flat.forEach((item, idx) => indexMap.set(item.id, idx));

  return (
    <TonePortal>
      <AnimatePresence>
        {open && (
          <motion.div
            key="tone-cmd-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={isZh ? "指令面板" : "Command palette"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.11, ease: TONE_EASE_OUT },
            }}
            transition={
              reduced ? TONE_REDUCED_TRANSITION : { duration: isInstant ? 0.08 : 0.16, ease: TONE_EASE_OUT }
            }
            onClick={onClose}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-start justify-center p-4 pt-16 antialiased sm:pt-24"
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              initial={
                reduced
                  ? { opacity: 0 }
                  : isInstant
                    ? { opacity: 0, scale: 0.99 }
                    : { opacity: 0, y: -8, scale: 0.97, filter: "blur(4px)" }
              }
              animate={
                reduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      filter: "blur(0px)",
                      transitionEnd: { filter: "none" },
                    }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : {
                      opacity: 0,
                      y: -4,
                      scale: 0.975,
                      filter: "blur(3px)",
                      transition: { duration: 0.11, ease: TONE_EASE_OUT },
                    }
              }
              transition={reduced ? TONE_REDUCED_TRANSITION : isInstant ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
              onClick={(e) => e.stopPropagation()}
              className="tone-chrome-glass-elevated w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none"
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                <div className="flex items-center gap-2.5 border-b border-[var(--tone-border)] px-3.5 py-2.5">
                  <ToneIconSearch
                    size={15}
                    active={query.length > 0}
                    className="text-[var(--tone-ink-muted)]"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder ?? (isZh ? "搜索指令..." : "Search commands...")}
                    autoFocus
                    className="w-full min-w-0 bg-transparent text-[16px] sm:text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
                  />
                  <ToneKbd>ESC</ToneKbd>
                </div>

                <LayoutGroup id={cmdId}>
                  <div className="tone-scrollbar max-h-72 overflow-y-auto p-1.5">
                    {grouped.entries.length === 0 ? (
                      <div className="py-10 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {isZh ? "未找到匹配的指令" : "No matching commands"}
                      </div>
                    ) : (
                      grouped.entries.map((entry) => (
                        <div key={entry.group} className="mb-1.5 last:mb-0">
                          <div className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                            {entry.group}
                          </div>
                          {entry.items.map((item) => {
                            const flatIdx = indexMap.get(item.id) ?? -1;
                            const active = flatIdx === safeIndex;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => {
                                  if (flatIdx >= 0) setActiveIndex(flatIdx);
                                }}
                                onClick={() => {
                                  item.onSelect?.();
                                  onClose();
                                }}
                                className={toneCn(
                                  "tone-focus relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[length:var(--tone-text-caption)] transition-colors",
                                  active ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]"
                                )}
                              >
                                {active && (
                                  <motion.span
                                    layoutId={`${cmdId}-active`}
                                    transition={TONE_SPRING_SNAPPY}
                                    className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                                  />
                                )}
                                <span className="relative z-10 truncate font-medium">{item.label}</span>
                                <span className="relative z-10 flex shrink-0 items-center gap-2">
                                  {item.hint && (
                                    <span
                                      style={{ fontFamily: "var(--tone-font-mono)" }}
                                      className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]"
                                    >
                                      {item.hint}
                                    </span>
                                  )}
                                  {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ))
                    )}
                  </div>
                </LayoutGroup>

                <div className="tone-chrome-glass-footer flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      <ToneKbd>↑↓</ToneKbd>
                      <span>{isZh ? "选择" : "Move"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ToneKbd>
                        <CornerDownLeft size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </ToneKbd>
                      <span>{isZh ? "执行" : "Run"}</span>
                    </span>
                  </span>
                  <span className="tone-tabular text-[length:var(--tone-text-xs)]">
                    {grouped.flat.length} {isZh ? "项" : "items"}
                  </span>
                </div>
              </ToneGlassSurfaceContext.Provider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

export interface ToneDropdownMenuItem {
  type?: "item" | "separator" | "label";
  id?: string;
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export function ToneDropdownMenu({
  trigger,
  items,
  align = "end",
  side = "bottom",
  className = "",
}: {
  trigger: React.ReactNode;
  items: ReadonlyArray<ToneDropdownMenuItem>;
  align?: "start" | "end";
  side?: "bottom" | "top";
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const itemRefs = React.useRef<Record<number, HTMLButtonElement | null>>({});
  const menuId = React.useId();
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const { zIndex } = useModalStack(open, closeMenu, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerRef,
    open,
    { placement: side, align, offset: 6 }
  );

  const actionableIndices = React.useMemo(
    () =>
      items
        .map((item, idx) =>
          item.type !== "separator" && item.type !== "label" && !item.disabled ? idx : -1
        )
        .filter((idx) => idx >= 0),
    [items]
  );

  React.useEffect(() => {
    if (!open) {
      setHoveredIdx(null);
      return;
    }
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || floatingRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (actionableIndices.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHoveredIdx((curr) => {
          const pos = curr !== null ? actionableIndices.indexOf(curr) : -1;
          const next = actionableIndices[(pos + 1) % actionableIndices.length]!;
          itemRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHoveredIdx((curr) => {
          const pos = curr !== null ? actionableIndices.indexOf(curr) : 0;
          const next =
            actionableIndices[(pos - 1 + actionableIndices.length) % actionableIndices.length]!;
          itemRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "Home") {
        e.preventDefault();
        const first = actionableIndices[0]!;
        setHoveredIdx(first);
        itemRefs.current[first]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        const last = actionableIndices[actionableIndices.length - 1]!;
        setHoveredIdx(last);
        itemRefs.current[last]?.focus();
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, actionableIndices, floatingRef]);

  return (
    <span className={toneCn("inline-flex", className)}>
      {renderAnchoredTrigger({
        trigger,
        anchorRef: triggerRef,
        onToggle: () => setOpen((v) => !v),
        ariaExpanded: open,
        ariaHaspopup: "menu",
        ariaControls: open ? menuId : undefined,
      })}
      <TonePortal anchorRef={triggerRef}>
        <AnimatePresence>
          {open && (
            <div ref={floatingRef} style={{ ...floatingStyle, zIndex }}>
              <motion.div
                id={menuId}
                key="tone-dropdown-menu"
                role="menu"
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        y: actualPlacement === "top" ? 6 : -6,
                        filter: "blur(4px)",
                      }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }
                }
                exit={
                  reduced
                    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        y: actualPlacement === "top" ? 4 : -4,
                        filter: "blur(3px)",
                        transition: { duration: 0.12, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  fontFamily: "var(--tone-font-sans)",
                  transformOrigin: `${actualPlacement === "top" ? "bottom" : "top"} ${
                    align === "end" ? "right" : "left"
                  }`,
                }}
                className="tone-chrome-glass min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1"
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                <LayoutGroup id={menuId}>
                  {items.map((item, idx) => {
                    if (item.type === "separator") {
                      return (
                        <div
                          key={`sep-${idx}`}
                          role="separator"
                          className="my-1 h-px bg-[var(--tone-border)]"
                        />
                      );
                    }
                    if (item.type === "label") {
                      return (
                        <div
                          key={`lbl-${idx}`}
                          className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
                        >
                          {item.label}
                        </div>
                      );
                    }
                    const hovered = hoveredIdx === idx && !item.disabled;
                    return (
                      <button
                        key={item.id ?? `item-${idx}`}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => {
                          if (item.disabled) return;
                          item.onSelect?.();
                          setOpen(false);
                          triggerRef.current?.focus();
                        }}
                        className={toneCn(
                          "tone-focus relative flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] transition-colors",
                          item.destructive ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-ink)]",
                          item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                        )}
                      >
                        {hovered && (
                          <motion.span
                            layoutId={`${menuId}-hover`}
                            transition={TONE_SPRING_SNAPPY}
                            className={`pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] ${
                              item.destructive
                                ? "bg-[var(--tone-danger-soft)]"
                                : "bg-[var(--tone-bg-hover)]"
                            }`}
                          />
                        )}
                        <span className="relative z-10 flex min-w-0 items-center gap-2">
                          {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.shortcut && (
                          <span className="relative z-10">
                            <ToneKbd>{item.shortcut}</ToneKbd>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </LayoutGroup>
                </ToneGlassSurfaceContext.Provider>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>
    </span>
  );
}

export function TonePopover({
  trigger,
  children,
  open: controlledOpen,
  onOpenChange,
  side = "bottom",
  align = "start",
  className = "",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  className?: string;
}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  const triggerRef = React.useRef<HTMLElement | null>(null);
  const popoverId = React.useId();
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const closePopover = React.useCallback(() => setOpen(false), [setOpen]);
  const { zIndex } = useModalStack(isOpen, closePopover, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerRef,
    isOpen,
    { placement: side, align, offset: 6 }
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || floatingRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
    };
  }, [isOpen, setOpen, floatingRef]);

  return (
    <span className="inline-flex">
      {renderAnchoredTrigger({
        trigger,
        anchorRef: triggerRef,
        onToggle: () => setOpen(!isOpen),
        ariaExpanded: isOpen,
        ariaHaspopup: "dialog",
        ariaControls: isOpen ? popoverId : undefined,
      })}
      <TonePortal anchorRef={triggerRef}>
        <AnimatePresence>
          {isOpen && (
            <div ref={floatingRef} style={{ ...floatingStyle, zIndex }}>
              <motion.div
                id={popoverId}
                key="tone-popover-panel"
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        x: actualPlacement === "left" ? 6 : actualPlacement === "right" ? -6 : 0,
                        y: actualPlacement === "top" ? 6 : actualPlacement === "bottom" ? -6 : 0,
                        filter: "blur(4px)",
                      }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        y: 0,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }
                }
                exit={
                  reduced
                    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        x: actualPlacement === "left" ? 4 : actualPlacement === "right" ? -4 : 0,
                        y: actualPlacement === "top" ? 4 : actualPlacement === "bottom" ? -4 : 0,
                        filter: "blur(3px)",
                        transition: { duration: 0.12, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-chrome-glass min-w-[220px] rounded-[var(--tone-radius-lg)] border p-3.5 text-[var(--tone-ink)]",
                  className
                )}
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {children}
                </ToneGlassSurfaceContext.Provider>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>
    </span>
  );
}

interface TooltipGroupCtxValue {
  isWarm: () => boolean;
  markOpen: (id: string) => void;
  markClosed: (id: string) => void;
}

const TooltipGroupCtx = React.createContext<TooltipGroupCtxValue | null>(null);

export function ToneTooltipProvider({ children }: { children: React.ReactNode }) {
  const openIdRef = React.useRef<string | null>(null);
  const lastClosedAtRef = React.useRef<number>(0);

  const isWarm = React.useCallback(() => {
    return openIdRef.current !== null || Date.now() - lastClosedAtRef.current < 400;
  }, []);

  const markOpen = React.useCallback((id: string) => {
    openIdRef.current = id;
  }, []);

  const markClosed = React.useCallback((id: string) => {
    if (openIdRef.current === id) openIdRef.current = null;
    lastClosedAtRef.current = Date.now();
  }, []);

  const ctxValue = React.useMemo(
    () => ({ isWarm, markOpen, markClosed }),
    [isWarm, markOpen, markClosed]
  );
  return <TooltipGroupCtx.Provider value={ctxValue}>{children}</TooltipGroupCtx.Provider>;
}

export function ToneTooltip({
  content,
  shortcut,
  side = "top",
  children,
}: {
  content: React.ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
}) {
  const id = React.useId();
  const group = React.useContext(TooltipGroupCtx);
  const reduced = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const [instant, setInstant] = React.useState(false);
  const openTimerRef = React.useRef<number | null>(null);
  const closeTimerRef = React.useRef<number | null>(null);
  const triggerWrapRef = React.useRef<HTMLSpanElement | null>(null);

  const clearTimers = React.useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeImmediately = React.useCallback(() => {
    clearTimers();
    group?.markClosed(id);
    setOpen(false);
  }, [clearTimers, group, id]);

  const { zIndex } = useModalStack(open, closeImmediately, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerWrapRef,
    open,
    { placement: side, align: "center", offset: 6 }
  );

  const handleEnter = () => {
    clearTimers();
    const warm = Boolean(group && group.isWarm());
    if (warm) {
      setInstant(true);
      setOpen(true);
      group?.markOpen(id);
    } else {
      setInstant(false);
      openTimerRef.current = window.setTimeout(() => {
        setOpen(true);
        group?.markOpen(id);
      }, 280);
    }
  };

  const handleLeave = () => {
    clearTimers();
    // WCAG 1.4.13 hoverable grace window so pointer can move onto tooltip without dismissing it
    closeTimerRef.current = window.setTimeout(() => {
      group?.markClosed(id);
      setOpen(false);
    }, 100);
  };

  React.useEffect(() => clearTimers, [clearTimers]);

  const triggerChild = React.isValidElement<Record<string, unknown>>(children)
    ? React.cloneElement(children, {
        "aria-describedby": open
          ? [children.props["aria-describedby"], id].filter(Boolean).join(" ")
          : children.props["aria-describedby"],
      })
    : children;

  return (
    <span
      ref={triggerWrapRef}
      className="inline-flex"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      {triggerChild}
      <TonePortal anchorRef={triggerWrapRef}>
        <AnimatePresence>
          {open && (
            <div
              ref={floatingRef}
              style={{ ...floatingStyle, zIndex }}
              onMouseEnter={clearTimers}
              onMouseLeave={handleLeave}
            >
              <motion.span
                id={id}
                key="tone-tooltip-panel"
                role="tooltip"
                initial={
                  instant || reduced
                    ? { opacity: 0.9 }
                    : {
                        opacity: 0,
                        scale: 0.94,
                        x: actualPlacement === "left" ? 4 : actualPlacement === "right" ? -4 : 0,
                        y: actualPlacement === "top" ? 4 : actualPlacement === "bottom" ? -4 : 0,
                        filter: "blur(2px)",
                      }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        y: 0,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }
                }
                exit={{
                  opacity: 0,
                  scale: reduced ? 1 : 0.96,
                  transition: { duration: instant ? 0 : 0.09, ease: TONE_EASE_OUT },
                }}
                transition={
                  instant
                    ? { duration: 0 }
                    : reduced
                      ? TONE_REDUCED_TRANSITION
                      : { duration: 0.14, ease: TONE_EASE_OUT }
                }
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
              >
                <span>{content}</span>
                {shortcut && (
                  <kbd
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="rounded-[3px] border border-current/25 px-1 text-[10px] opacity-85"
                  >
                    {shortcut}
                  </kbd>
                )}
              </motion.span>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>
    </span>
  );
}

export type ToneAlertTone = "neutral" | "info" | "success" | "warning" | "destructive";

export function ToneAlert({
  tone = "neutral",
  title,
  children,
  action,
  dismissible = false,
  onDismiss,
  locale: localeProp,
  className = "",
}: {
  tone?: ToneAlertTone;
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const toneMap = {
    neutral: {
      titleInk: "var(--tone-ink)",
      icon: <Info size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-ink-muted)]" />,
    },
    info: {
      titleInk: "var(--tone-ink)",
      icon: <Info size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-info)]" />,
    },
    success: {
      titleInk: "var(--tone-ink)",
      icon: <CheckCircle2 size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-success)]" />,
    },
    warning: {
      titleInk: "var(--tone-ink)",
      icon: <AlertTriangle size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-warning)]" />,
    },
    destructive: {
      titleInk: "var(--tone-danger-ink)",
      icon: <AlertCircle size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-danger)]" />,
    },
  }[tone];

  return (
    <div
      role={tone === "destructive" ? "alert" : "status"}
      className={toneCn(
        "flex items-start justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]",
        className
      )}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        {toneMap.icon}
        <div className="min-w-0 space-y-0.5">
          {title && (
            <div style={{ color: toneMap.titleInk }} className="font-semibold">
              {title}
            </div>
          )}
          {children && <div className="leading-relaxed">{children}</div>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {action}
        {dismissible && onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={isZh ? "关闭提示" : "Dismiss"}
            className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
          >
            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        )}
      </div>
    </div>
  );
}

export interface ToneToastItem {
  id: string;
  title: string;
  tone?: "neutral" | "info" | "success" | "warning" | "destructive";
  action?: { label: string; onClick: () => void };
  duration?: number;
  loading?: boolean;
}

export interface ToneToastPromiseMessages<T = unknown> {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((err: unknown) => string);
}

interface InternalToast extends ToneToastItem {
  mounted: boolean;
  removing: boolean;
}

interface ToastTimerEntry {
  timeoutId: number | null;
  remaining: number;
  startedAt: number;
}

function createToneToastStore() {
  let toasts: InternalToast[] = [];
  let paused = false;
  const listeners = new Set<() => void>();
  const timers = new Map<string, ToastTimerEntry>();
  const removeTimers = new Map<string, number>();

  const emit = () => {
    listeners.forEach((fn) => fn());
  };

  const clearTimer = (id: string) => {
    const entry = timers.get(id);
    if (entry?.timeoutId != null && typeof window !== "undefined") {
      window.clearTimeout(entry.timeoutId);
    }
    timers.delete(id);
  };

  const dismiss = (id?: string) => {
    if (id === undefined) {
      for (const t of toasts) clearTimer(t.id);
      if (typeof window !== "undefined") {
        removeTimers.forEach((rt) => window.clearTimeout(rt));
      }
      removeTimers.clear();
      toasts = [];
      emit();
      return;
    }
    clearTimer(id);
    toasts = toasts.map((t) => (t.id === id ? { ...t, removing: true } : t));
    emit();
    if (typeof window === "undefined") {
      toasts = toasts.filter((t) => t.id !== id);
      emit();
      return;
    }
    const prevRemove = removeTimers.get(id);
    if (prevRemove !== undefined) window.clearTimeout(prevRemove);
    const rt = window.setTimeout(() => {
      removeTimers.delete(id);
      toasts = toasts.filter((t) => t.id !== id);
      emit();
    }, 180);
    removeTimers.set(id, rt);
  };

  const scheduleDismiss = (id: string, ms: number) => {
    clearTimer(id);
    if (ms <= 0 || typeof window === "undefined") return;
    if (paused) {
      timers.set(id, { timeoutId: null, remaining: ms, startedAt: Date.now() });
      return;
    }
    const timeoutId = window.setTimeout(() => dismiss(id), ms);
    timers.set(id, { timeoutId, remaining: ms, startedAt: Date.now() });
  };

  const add = (item: Omit<ToneToastItem, "id">): string => {
    const id = `tone-t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    toasts = [{ ...item, id, mounted: false, removing: false }, ...toasts].slice(0, 6);
    emit();
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          toasts = toasts.map((t) => (t.id === id ? { ...t, mounted: true } : t));
          emit();
        });
      });
    } else {
      toasts = toasts.map((t) => (t.id === id ? { ...t, mounted: true } : t));
    }
    const dur = item.duration ?? (item.loading ? 0 : 4200);
    if (dur > 0) scheduleDismiss(id, dur);
    return id;
  };

  const update = (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => {
    let found = false;
    toasts = toasts.map((t) => {
      if (t.id !== id) return t;
      found = true;
      return { ...t, ...patch, removing: false };
    });
    if (!found) return;
    emit();
    if (patch.duration !== undefined) {
      scheduleDismiss(id, patch.duration);
    } else if (patch.loading === false) {
      scheduleDismiss(id, 4200);
    }
  };

  const pauseAll = () => {
    if (paused || typeof window === "undefined") return;
    paused = true;
    const now = Date.now();
    timers.forEach((entry) => {
      if (entry.timeoutId !== null) {
        window.clearTimeout(entry.timeoutId);
        entry.timeoutId = null;
        entry.remaining = Math.max(0, entry.remaining - (now - entry.startedAt));
      }
    });
  };

  const resumeAll = () => {
    if (!paused || typeof window === "undefined") return;
    paused = false;
    const now = Date.now();
    timers.forEach((entry, id) => {
      if (entry.timeoutId === null && entry.remaining > 0) {
        const nextDelay = Math.max(600, entry.remaining);
        entry.startedAt = now;
        entry.remaining = nextDelay;
        entry.timeoutId = window.setTimeout(() => dismiss(id), nextDelay);
      }
    });
  };

  const cleanup = () => {
    if (typeof window !== "undefined") {
      timers.forEach((e) => {
        if (e.timeoutId !== null) window.clearTimeout(e.timeoutId);
      });
      removeTimers.forEach((rt) => window.clearTimeout(rt));
    }
    timers.clear();
    removeTimers.clear();
  };

  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => toasts,
    add,
    update,
    dismiss,
    pauseAll,
    resumeAll,
    cleanup,
  };
}

const globalToastStore = createToneToastStore();
const EMPTY_TOASTS: InternalToast[] = [];

type ToneToastCallable = ((item: Omit<ToneToastItem, "id"> | string) => string) & {
  success: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  error: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  info: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  warning: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  loading: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "loading">) => string;
  update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => void;
  dismiss: (id?: string) => void;
  promise: <T>(
    promiseOrFactory: Promise<T> | (() => Promise<T>),
    messages: ToneToastPromiseMessages<T>
  ) => Promise<T>;
};

/**
 * Imperative toast API backed by module-level external store (`useSyncExternalStore`).
 * Works both inside and outside React components alongside `<ToneToaster />`.
 */
export const toneToast: ToneToastCallable = Object.assign(
  (item: Omit<ToneToastItem, "id"> | string) =>
    globalToastStore.add(typeof item === "string" ? { title: item } : item),
  {
    success: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "success" }),
    error: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "destructive" }),
    info: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "info" }),
    warning: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "warning" }),
    loading: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "loading">) =>
      globalToastStore.add({ duration: 0, ...opts, title, loading: true }),
    update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) =>
      globalToastStore.update(id, patch),
    dismiss: (id?: string) => globalToastStore.dismiss(id),
    promise: <T,>(
      promiseOrFactory: Promise<T> | (() => Promise<T>),
      messages: ToneToastPromiseMessages<T>
    ): Promise<T> => {
      const id = globalToastStore.add({
        title: messages.loading,
        tone: "info",
        loading: true,
        duration: 0,
      });
      const p = typeof promiseOrFactory === "function" ? promiseOrFactory() : promiseOrFactory;
      p.then(
        (data) => {
          const title =
            typeof messages.success === "function" ? messages.success(data) : messages.success;
          globalToastStore.update(id, {
            title,
            tone: "success",
            loading: false,
            duration: 4200,
          });
        },
        (err) => {
          const title =
            typeof messages.error === "function" ? messages.error(err) : messages.error;
          globalToastStore.update(id, {
            title,
            tone: "destructive",
            loading: false,
            duration: 5000,
          });
        }
      );
      return p;
    },
  }
);

interface ToastContextValue {
  toasts: InternalToast[];
  toast: (item: Omit<ToneToastItem, "id">) => string;
  dismiss: (id: string) => void;
  update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToneToast() {
  const ctx = React.useContext(ToastContext);
  const globalToasts = React.useSyncExternalStore(
    globalToastStore.subscribe,
    globalToastStore.getSnapshot,
    () => EMPTY_TOASTS
  );
  if (ctx) return ctx;
  return {
    toasts: globalToasts,
    toast: (item: Omit<ToneToastItem, "id">) => globalToastStore.add(item),
    dismiss: (id: string) => globalToastStore.dismiss(id),
    update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) =>
      globalToastStore.update(id, patch),
  };
}

function ToneToastRow({
  item,
  index,
  offset,
  expanded,
  onMeasure,
  onDismiss,
}: {
  item: InternalToast;
  index: number;
  offset: number;
  expanded: boolean;
  onMeasure: (id: string, height: number) => void;
  onDismiss: (id: string) => void;
}) {
  const isZh = useToneLocale() === "zh";
  const ref = React.useRef<HTMLDivElement | null>(null);
  const dragRef = React.useRef<{ startX: number; startTime: number; active: boolean }>({
    startX: 0,
    startTime: 0,
    active: false,
  });

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (el) onMeasure(item.id, el.offsetHeight);
  }, [item.id, item.title, onMeasure]);

  const resetDrag = () => {
    dragRef.current.active = false;
    if (ref.current) {
      ref.current.style.transition = "";
      ref.current.style.transform = "";
    }
  };

  const toneDot = {
    neutral: "var(--tone-ink)",
    info: "var(--tone-info)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    destructive: "var(--tone-danger)",
  }[item.tone ?? "neutral"];

  const visible = index < 3;

  return (
    <div
      ref={ref}
      role="status"
      data-mounted={item.mounted ? "true" : "false"}
      data-expanded={expanded ? "true" : "false"}
      data-visible={visible ? "true" : "false"}
      data-removing={item.removing ? "true" : "false"}
      style={
        {
          "--tone-toast-index": index,
          "--tone-toast-offset": `${offset}px`,
          zIndex: 40 - index,
        } as React.CSSProperties
      }
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        dragRef.current = { startX: e.clientX, startTime: performance.now(), active: true };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active || !ref.current) return;
        const dx = Math.max(-24, e.clientX - dragRef.current.startX);
        ref.current.style.transition = "none";
        ref.current.style.transform = `translate3d(${dx}px, ${expanded ? -offset : index * -10}px, 0)`;
      }}
      onPointerUp={(e) => {
        if (!dragRef.current.active || !ref.current) return;
        const dx = e.clientX - dragRef.current.startX;
        const dt = Math.max(1, performance.now() - dragRef.current.startTime);
        const velocity = Math.abs(dx) / dt;
        resetDrag();
        if (Math.abs(dx) > 72 || velocity > 0.11) {
          onDismiss(item.id);
        }
      }}
      onPointerCancel={resetDrag}
      className="tone-toast touch-pan-y select-none rounded-[var(--tone-radius-xl)] border px-3.5 py-2.5 text-[var(--tone-ink)]"
    >
      <div
        className={`flex items-center justify-between gap-2.5 transition-opacity duration-[var(--tone-dur-micro)] ${
          !expanded && index > 0 ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          {item.loading ? (
            <Loader2
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="tone-spinner shrink-0 text-[var(--tone-ink-muted)]"
            />
          ) : (
            <span
              aria-hidden="true"
              style={{ backgroundColor: toneDot }}
              className="h-2 w-2 shrink-0 rounded-full"
            />
          )}
          <span className="truncate text-[length:var(--tone-text-caption)] font-medium">
            {item.title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {item.action && (
            <button
              type="button"
              onClick={() => {
                item.action?.onClick();
                onDismiss(item.id);
              }}
              className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] bg-[var(--tone-secondary)] px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-secondary-hover)]"
            >
              {item.action.label}
            </button>
          )}
          <button
            type="button"
            aria-label={isZh ? "关闭通知" : "Dismiss toast"}
            onClick={() => onDismiss(item.id)}
            className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToneToaster({
  children,
  position = "bottom-right",
}: {
  children?: React.ReactNode;
  position?: "bottom-right" | "inline";
}) {
  const localStoreRef = React.useRef<ReturnType<typeof createToneToastStore> | null>(null);
  if (position === "inline" && !localStoreRef.current) {
    localStoreRef.current = createToneToastStore();
  }
  const store = position === "inline" ? localStoreRef.current! : globalToastStore;

  const toasts = React.useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    () => EMPTY_TOASTS
  );
  const [expanded, setExpanded] = React.useState(false);
  const [heights, setHeights] = React.useState<Record<string, number>>({});

  React.useEffect(() => {
    if (position !== "inline") return;
    return () => {
      localStoreRef.current?.cleanup();
    };
  }, [position]);

  const dismiss = React.useCallback((id: string) => store.dismiss(id), [store]);
  const toast = React.useCallback((item: Omit<ToneToastItem, "id">) => store.add(item), [store]);
  const update = React.useCallback(
    (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => store.update(id, patch),
    [store]
  );

  const handleMeasure = React.useCallback((id: string, height: number) => {
    setHeights((prev) => (prev[id] === height ? prev : { ...prev, [id]: height }));
  }, []);

  const offsets = React.useMemo(() => {
    const map: Record<string, number> = {};
    let acc = 0;
    for (const item of toasts) {
      map[item.id] = acc;
      acc += (heights[item.id] ?? 44) + 10;
    }
    return map;
  }, [toasts, heights]);

  const ctxValue = React.useMemo(
    () => ({ toasts, toast, dismiss, update }),
    [toasts, toast, dismiss, update]
  );

  const handleEnter = () => {
    setExpanded(true);
    store.pauseAll();
  };

  const handleLeave = () => {
    setExpanded(false);
    store.resumeAll();
  };

  const stackEl = (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          handleLeave();
        }
      }}
      className={
        position === "inline" ? "tone-toast-stack h-16 w-full max-w-sm" : "tone-toast-stack h-14 w-full"
      }
    >
      {toasts.map((item, idx) => (
        <ToneToastRow
          key={item.id}
          item={item}
          index={idx}
          offset={offsets[item.id] ?? 0}
          expanded={expanded}
          onMeasure={handleMeasure}
          onDismiss={dismiss}
        />
      ))}
    </div>
  );

  return (
    <ToastContext.Provider value={ctxValue}>
      {children}
      {toasts.length > 0 &&
        (position === "inline" ? (
          stackEl
        ) : (
          <TonePortal>
            <div className="fixed right-4 bottom-[calc(5rem+var(--tone-safe-bottom))] z-[var(--tone-z-toast)] w-[min(340px,calc(100vw-2rem))]">
              {stackEl}
            </div>
          </TonePortal>
        ))}
    </ToastContext.Provider>
  );
}

/* ==========================================================================
 * 4. Data Display Components (11 Exports)
 * ========================================================================== */

export const ToneCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    elevated?: boolean;
    interactive?: boolean;
  }
>(function ToneCard(
  { elevated = false, interactive = false, className = "", children, style, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      style={{
        backgroundColor: elevated ? "var(--tone-bg-elevated)" : "var(--tone-bg-card)",
        borderRadius: "var(--tone-radius-xl)",
        boxShadow: elevated
          ? "var(--tone-specular-top), var(--tone-shadow-md)"
          : "var(--tone-specular-top), var(--tone-shadow-xs)",
        ...style,
      }}
      className={toneCn(
        "min-w-0 border border-[var(--tone-border)] text-[var(--tone-ink)]",
        interactive && "tone-hover-card cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

export function ToneCardHeader({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "flex items-start justify-between gap-3 px-[var(--tone-card-p)] pt-[calc(var(--tone-card-p)*0.8)] pb-[calc(var(--tone-card-p)*0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ToneCardTitle({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      className={toneCn(
        "text-[length:var(--tone-text-base)] font-semibold tracking-[-0.01em]",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function ToneCardContent({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "px-[var(--tone-card-p)] pb-[calc(var(--tone-card-p)*0.85)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ToneCardFooter({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] px-[var(--tone-card-p)] py-[calc(var(--tone-card-p)*0.6)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ToneKpiCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  delta,
  deltaTone = "success",
  icon,
  animateNumber = true,
  className = "",
}: {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaTone?: "success" | "danger" | "neutral";
  icon?: React.ReactNode;
  animateNumber?: boolean;
  className?: string;
}) {
  const deltaColor =
    deltaTone === "success"
      ? "text-[var(--tone-success-ink)]"
      : deltaTone === "danger"
        ? "text-[var(--tone-danger-ink)]"
        : "text-[var(--tone-ink-muted)]";

  return (
    <ToneCard className={toneCn("p-[var(--tone-card-p)]", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
          {label}
        </span>
        {icon && <span className="shrink-0 text-[var(--tone-ink-faint)]">{icon}</span>}
      </div>
      <div
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="tone-tabular mt-2 flex items-baseline justify-between gap-2"
      >
        <span className="text-[length:var(--tone-text-2xl)] font-bold tracking-[-0.025em] text-[var(--tone-ink)]">
          {animateNumber ? (
            <ToneRollingNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          ) : (
            `${prefix ?? ""}${value}${suffix ?? ""}`
          )}
        </span>
        {delta && (
          <span className={`tone-tabular text-[length:var(--tone-text-sm)] font-medium ${deltaColor}`}>
            {delta}
          </span>
        )}
      </div>
    </ToneCard>
  );
}

export type ToneBadgeTone =
  | "neutral"
  | "default"
  | "secondary"
  | "outline"
  | "seal"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

const BADGE_STYLE_MAP: Record<
  ToneBadgeTone,
  { bg: string; ink: string; border: string; dot: string }
> = {
  default: {
    bg: "var(--tone-primary)",
    ink: "var(--tone-ink-on-primary)",
    border: "transparent",
    dot: "var(--tone-ink-on-primary)",
  },
  neutral: {
    bg: "var(--tone-bg-subtle)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-ink-muted)",
  },
  secondary: {
    bg: "var(--tone-secondary)",
    ink: "var(--tone-ink-secondary)",
    border: "transparent",
    dot: "var(--tone-ink-muted)",
  },
  outline: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink)",
    border: "var(--tone-border-strong)",
    dot: "var(--tone-ink-muted)",
  },
  seal: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-accent)",
  },
  info: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-info)",
  },
  success: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-success)",
  },
  warning: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-warning)",
  },
  danger: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-danger)",
  },
  destructive: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-danger)",
  },
  ai: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-ai)",
  },
};

export function ToneBadge({
  tone = "neutral",
  variant = "pill",
  dot = false,
  className = "",
  children,
}: {
  tone?: ToneBadgeTone;
  variant?: "pill" | "plain";
  dot?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const pal = BADGE_STYLE_MAP[tone];
  const isDangerText = !dot && (tone === "danger" || tone === "destructive");

  if (variant === "plain") {
    return (
      <span
        style={{
          color: isDangerText ? "var(--tone-danger-ink)" : "var(--tone-ink)",
          fontFamily: "var(--tone-font-sans)",
        }}
        className={`tone-tabular inline-flex items-center gap-2 text-[length:var(--tone-text-caption)] leading-4 font-medium whitespace-nowrap ${className}`}
      >
        {dot && (
          <span
            aria-hidden="true"
            style={{ backgroundColor: pal.dot }}
            className="h-1.5 w-1.5 shrink-0 rounded-full"
          />
        )}
        {children}
      </span>
    );
  }

  return (
    <span
      style={{
        backgroundColor: pal.bg,
        color: isDangerText ? "var(--tone-danger-ink)" : pal.ink,
        borderColor: pal.border,
        fontFamily: "var(--tone-font-sans)",
      }}
      className={`tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap ${className}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: pal.dot }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
      )}
      {children}
    </span>
  );
}

export function ToneProgress({
  value,
  max = 100,
  tone = "primary",
  size = "sm",
  label,
  showValue = false,
  className = "",
}: {
  value: number;
  max?: number;
  tone?: "primary" | "accent" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  label?: string;
  showValue?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const fill = {
    primary: "var(--tone-primary)",
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
  }[tone];

  return (
    <div className={toneCn("w-full min-w-0 space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          <span className="truncate font-medium text-[var(--tone-ink-secondary)]">{label}</span>
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] ${
          size === "md" ? "h-2.5" : "h-1.5"
        }`}
      >
        <motion.div
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: pct / 100 }}
          transition={reduced ? { duration: 0 } : { duration: 0.55, ease: TONE_EASE_DRAWER }}
          style={{
            backgroundColor: fill,
            transformOrigin: "left center",
          }}
          className="h-full w-full rounded-[var(--tone-radius-pill)]"
        />
      </div>
    </div>
  );
}

export function ToneSkeleton({
  className = "h-4 w-full",
  rounded = "md",
}: {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}) {
  const rClass = {
    sm: "rounded-[var(--tone-radius-xs)]",
    md: "rounded-[var(--tone-radius-sm)]",
    lg: "rounded-[var(--tone-radius-lg)]",
    full: "rounded-full",
  }[rounded];

  return <div aria-hidden="true" className={`tone-skeleton ${rClass} ${className}`} />;
}

/**
 * NumberFlow-inspired vertical digit cylinder with edge feathering.
 * Strictly renders in current font (default sans + tabular-nums); rolls only on real value changes.
 */
export function ToneRollingNumber({
  value,
  prefix = "",
  suffix = "",
  decimals,
  className = "",
}: {
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const formatted = React.useMemo(() => {
    if (typeof value === "string") return `${prefix}${value}${suffix}`;
    const str =
      decimals !== undefined
        ? value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : value.toLocaleString("en-US");
    return `${prefix}${str}${suffix}`;
  }, [value, prefix, suffix, decimals]);

  const chars = React.useMemo(() => Array.from(formatted), [formatted]);

  return (
    <span className={`tone-tabular inline-flex items-baseline ${className}`} aria-label={formatted}>
      {chars.map((ch, idx) => {
        const isDigit = ch >= "0" && ch <= "9";
        if (!isDigit) {
          return (
            <span key={`s-${idx}-${ch}`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        const digit = Number(ch);
        const keyFromRight = chars.length - idx;
        return (
          <span key={`d-${keyFromRight}`} className="tone-digit-window" aria-hidden="true">
            <span className="tone-digit-track" style={{ "--tone-digit": digit } as React.CSSProperties}>
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}

export interface ToneDataTableColumn<T> {
  id: string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  hideBelowMd?: boolean;
  sortValue?: (row: T) => string | number;
  cell: (row: T) => React.ReactNode;
}

export interface ToneDataTableFacet<T> {
  id: string;
  label: string;
  getValue: (row: T) => string;
  options: ReadonlyArray<{ value: string; label: string }>;
}

export interface ToneDataTableSort {
  id: string;
  dir: "asc" | "desc";
}

export interface ToneDataTableProps<T> {
  data: ReadonlyArray<T>;
  columns: ReadonlyArray<ToneDataTableColumn<T>>;
  getRowId: (row: T) => string;
  searchKeys?: ReadonlyArray<keyof T>;
  searchPlaceholder?: string;
  facets?: ReadonlyArray<ToneDataTableFacet<T>>;
  selectable?: boolean;
  pageSize?: number;
  onRowClick?: (row: T) => void;
  bulkActions?: (selectedIds: string[], clear: () => void) => React.ReactNode;
  emptyTitle?: string;
  locale?: ToneLocale;
  mobileView?: "cards" | "scroll";
  forceMobileView?: boolean;
  manual?: boolean;
  totalCount?: number;
  page?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  sort?: ToneDataTableSort | null;
  onSortChange?: (next: ToneDataTableSort | null) => void;
  searchValue?: string;
  onSearchChange?: (q: string) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  loading?: boolean;
  enableColumnVisibility?: boolean;
  className?: string;
}

export function ToneDataTable<T>({
  data,
  columns,
  getRowId,
  searchKeys,
  searchPlaceholder,
  facets = [],
  selectable = false,
  pageSize: initialPageSize = 5,
  onRowClick,
  bulkActions,
  emptyTitle,
  locale: localeProp,
  mobileView = "cards",
  forceMobileView = false,
  manual = false,
  totalCount,
  page: controlledPage,
  onPageChange,
  onPageSizeChange,
  sort: controlledSort,
  onSortChange,
  searchValue: controlledSearchValue,
  onSearchChange,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  loading = false,
  enableColumnVisibility = false,
  className = "",
}: ToneDataTableProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isMobile = useToneIsMobile();
  const renderCards = Boolean((forceMobileView || isMobile) && mobileView === "cards");

  const [internalQuery, setInternalQuery] = React.useState("");
  const [facetValues, setFacetValues] = React.useState<Record<string, string[]>>({});
  const [internalSort, setInternalSort] = React.useState<ToneDataTableSort | null>(null);
  const [internalSelectedIds, setInternalSelectedIds] = React.useState<string[]>([]);
  const [internalPage, setInternalPage] = React.useState(1);
  const [internalPageSize, setInternalPageSize] = React.useState(initialPageSize);
  const [hiddenColIds, setHiddenColIds] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setInternalPageSize(initialPageSize);
  }, [initialPageSize]);

  const isSearchControlled = controlledSearchValue !== undefined;
  const query = isSearchControlled ? controlledSearchValue : internalQuery;

  const isSortControlled = controlledSort !== undefined;
  const sort = isSortControlled ? controlledSort : internalSort;

  const isPageControlled = controlledPage !== undefined;
  const page = isPageControlled ? controlledPage : internalPage;
  const activePageSize = onPageSizeChange ? initialPageSize : internalPageSize;

  const isSelectionControlled = controlledSelectedIds !== undefined;
  const rawSelectedIds = isSelectionControlled ? controlledSelectedIds : internalSelectedIds;

  const handlePageChange = React.useCallback(
    (nextPage: number) => {
      if (!isPageControlled) setInternalPage(nextPage);
      onPageChange?.(nextPage);
    },
    [isPageControlled, onPageChange]
  );

  const handlePageSizeChange = React.useCallback(
    (nextSize: number) => {
      if (!onPageSizeChange) setInternalPageSize(nextSize);
      onPageSizeChange?.(nextSize);
      handlePageChange(1);
    },
    [onPageSizeChange, handlePageChange]
  );

  const handleQueryChange = React.useCallback(
    (nextQuery: string) => {
      if (!isSearchControlled) setInternalQuery(nextQuery);
      onSearchChange?.(nextQuery);
      handlePageChange(1);
    },
    [isSearchControlled, onSearchChange, handlePageChange]
  );

  const activeDataIds = React.useMemo(() => new Set(data.map(getRowId)), [data, getRowId]);
  const validSelectedIds = React.useMemo(
    () => (manual ? rawSelectedIds : rawSelectedIds.filter((id) => activeDataIds.has(id))),
    [manual, rawSelectedIds, activeDataIds]
  );

  const updateSelectedIds = React.useCallback(
    (updater: (prev: string[]) => string[]) => {
      const next = updater(validSelectedIds);
      if (!isSelectionControlled) setInternalSelectedIds(next);
      onSelectionChange?.(next);
    },
    [validSelectedIds, isSelectionControlled, onSelectionChange]
  );

  const clearSelection = React.useCallback(() => {
    updateSelectedIds(() => []);
  }, [updateSelectedIds]);

  const facetCounts = React.useMemo(() => {
    const result: Record<string, Record<string, number>> = {};
    for (const facet of facets) {
      const counts: Record<string, number> = {};
      for (const row of data) {
        const val = facet.getValue(row);
        counts[val] = (counts[val] ?? 0) + 1;
      }
      result[facet.id] = counts;
    }
    return result;
  }, [data, facets]);

  const filtered = React.useMemo(() => {
    if (manual) return data;
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      if (q && searchKeys && searchKeys.length > 0) {
        const match = searchKeys.some((k) =>
          String(row[k] ?? "")
            .toLowerCase()
            .includes(q)
        );
        if (!match) return false;
      }
      for (const facet of facets) {
        const activeVals = facetValues[facet.id];
        if (activeVals && activeVals.length > 0) {
          if (!activeVals.includes(facet.getValue(row))) return false;
        }
      }
      return true;
    });
  }, [manual, data, query, searchKeys, facets, facetValues]);

  const sorted = React.useMemo(() => {
    if (manual || !sort) return filtered;
    const col = columns.find((c) => c.id === sort.id);
    if (!col?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const va = col.sortValue!(a);
      const vb = col.sortValue!(b);
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [manual, filtered, sort, columns]);

  const totalItems = totalCount ?? sorted.length;
  const safePageSize = Math.max(1, activePageSize);
  const pageCount = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const pageRows = manual
    ? data
    : sorted.slice((currentPage - 1) * safePageSize, currentPage * safePageSize);

  const hasFilters =
    query.trim().length > 0 || Object.values(facetValues).some((arr) => arr.length > 0);
  const showSearch = Boolean(
    (searchKeys && searchKeys.length > 0) || isSearchControlled || onSearchChange
  );

  const toggleableColumns = React.useMemo(
    () => columns.filter((col) => col.header.trim().length > 0),
    [columns]
  );

  const visibleColumns = React.useMemo(() => {
    const visible = columns.filter((col) => !hiddenColIds[col.id]);
    return visible.length > 0 ? visible : columns.slice(0, 1);
  }, [columns, hiddenColIds]);

  const hiddenCount = React.useMemo(
    () => toggleableColumns.filter((col) => hiddenColIds[col.id]).length,
    [toggleableColumns, hiddenColIds]
  );

  const allOnPageSelected =
    pageRows.length > 0 && pageRows.every((r) => validSelectedIds.includes(getRowId(r)));
  const someOnPageSelected =
    !allOnPageSelected && pageRows.some((r) => validSelectedIds.includes(getRowId(r)));

  const toggleSort = (colId: string) => {
    const next: ToneDataTableSort | null =
      !sort || sort.id !== colId
        ? { id: colId, dir: "asc" }
        : sort.dir === "asc"
          ? { id: colId, dir: "desc" }
          : null;
    if (!isSortControlled) setInternalSort(next);
    onSortChange?.(next);
  };

  const titleCol = visibleColumns[0];
  const restCols = visibleColumns.slice(1);
  const actionCols = restCols.filter(
    (col) => !col.header.trim() || col.id === "actions" || col.id === "action"
  );
  const detailCols = restCols.filter(
    (col) => col.header.trim().length > 0 && col.id !== "actions" && col.id !== "action"
  );

  const skeletonRowCount = Math.max(1, Math.min(safePageSize, 5));
  const pageSizeOptions = React.useMemo(
    () => Array.from(new Set([initialPageSize, safePageSize, 5, 10, 20])).sort((a, b) => a - b),
    [initialPageSize, safePageSize]
  );
  const showPagination = manual
    ? totalItems > safePageSize || pageCount > 1 || currentPage > 1 || Boolean(onPageSizeChange)
    : totalItems > Math.min(initialPageSize, safePageSize) || pageCount > 1;

  return (
    <div className={toneCn("min-w-0 space-y-3", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {showSearch && (
            <ToneInput
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              clearable
              onClear={() => handleQueryChange("")}
              locale={locale}
              leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              placeholder={searchPlaceholder ?? (isZh ? "筛选..." : "Filter...")}
              className="h-[calc(var(--tone-control-h)-4px)]"
              wrapperClassName={renderCards ? "w-full sm:w-56" : "w-44 sm:w-56"}
            />
          )}
          {facets.map((facet) => (
            <ToneCombobox
              key={facet.id}
              multiple
              triggerVariant="dashed"
              label={facet.label}
              locale={locale}
              value={facetValues[facet.id] ?? []}
              onChange={(next) => {
                setFacetValues((prev) => ({
                  ...prev,
                  [facet.id]: Array.isArray(next) ? next : [next],
                }));
                handlePageChange(1);
              }}
              options={facet.options.map((opt) => ({
                ...opt,
                count: facetCounts[facet.id]?.[opt.value] ?? 0,
              }))}
            />
          ))}
          {hasFilters && (
            <ToneButton
              variant="ghost"
              size="sm"
              onClick={() => {
                if (!isSearchControlled) setInternalQuery("");
                onSearchChange?.("");
                setFacetValues({});
                handlePageChange(1);
              }}
            >
              <span>{isZh ? "重置" : "Reset"}</span>
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </ToneButton>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {enableColumnVisibility && toggleableColumns.length > 0 && (
            <TonePopover
              side="bottom"
              align="end"
              className="w-52 p-2"
              trigger={
                <ToneButton
                  variant="outline"
                  size="sm"
                  aria-label={isZh ? "列显示设置" : "Toggle columns"}
                >
                  <SlidersHorizontal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "列" : "Columns"}</span>
                  {hiddenCount > 0 && (
                    <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                      {toggleableColumns.length - hiddenCount}/{toggleableColumns.length}
                    </span>
                  )}
                </ToneButton>
              }
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  <span>{isZh ? "显示列" : "Visible columns"}</span>
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setHiddenColIds({})}
                      className="tone-focus cursor-pointer text-[var(--tone-ink)] hover:underline"
                    >
                      {isZh ? "重置" : "Reset"}
                    </button>
                  )}
                </div>
                <div className="space-y-1">
                  {toggleableColumns.map((col) => {
                    const isVisible = !hiddenColIds[col.id];
                    const isLastVisible =
                      isVisible && visibleColumns.filter((c) => c.header.trim().length > 0).length <= 1;
                    return (
                      <div
                        key={col.id}
                        className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                      >
                        <ToneCheckbox
                          label={col.header}
                          checked={isVisible}
                          disabled={isLastVisible}
                          onCheckedChange={(checked) => {
                            setHiddenColIds((prev) => ({
                              ...prev,
                              [col.id]: !checked,
                            }));
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </TonePopover>
          )}

          <ToneFloatingBar
            open={selectable && validSelectedIds.length > 0}
            count={validSelectedIds.length}
            label={isZh ? "项已选" : "selected"}
            locale={locale}
            onClear={clearSelection}
          >
            {bulkActions?.(validSelectedIds, clearSelection)}
          </ToneFloatingBar>
        </div>
      </div>

      {/* Cards (Mobile Adaptive) vs Table (Desktop / Scroll) */}
      {renderCards ? (
        <div className="space-y-2.5" aria-busy={loading || undefined}>
          {selectable && !loading && pageRows.length > 0 && (
            <div className="flex items-center justify-between px-1">
              <ToneCheckbox
                label={isZh ? "全选本页" : "Select page"}
                checked={
                  allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false
                }
                onCheckedChange={(checked) => {
                  const ids = pageRows.map(getRowId);
                  updateSelectedIds((prev) =>
                    checked
                      ? Array.from(new Set([...prev, ...ids]))
                      : prev.filter((id) => !ids.includes(id))
                  );
                }}
              />
              <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {totalItems} {isZh ? "项" : "items"}
              </span>
            </div>
          )}

          {loading ? (
            Array.from({ length: skeletonRowCount }).map((_, idx) => (
              <div
                key={`card-skel-${idx}`}
                data-tone-loading="true"
                className="tone-card min-w-0 space-y-3 rounded-[var(--tone-radius-lg)] p-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <ToneSkeleton className="h-4 w-2/5" />
                  <ToneSkeleton className="h-4 w-16" />
                </div>
                <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-16" />
                    <ToneSkeleton className="h-3.5 w-24" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-20" />
                    <ToneSkeleton className="h-3.5 w-20" />
                  </div>
                </div>
              </div>
            ))
          ) : pageRows.length === 0 ? (
            <ToneEmptyState title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")} />
          ) : (
            pageRows.map((row) => {
              const rowId = getRowId(row);
              const isSelected = validSelectedIds.includes(rowId);
              return (
                <div
                  key={rowId}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          onRowClick(row);
                        }
                      : undefined
                  }
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(row);
                          }
                        }
                      : undefined
                  }
                  className={toneCn(
                    "tone-card min-w-0 rounded-[var(--tone-radius-lg)] p-3.5 text-[var(--tone-ink)] transition-colors",
                    isSelected && "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]",
                    onRowClick && "tone-hover-card tone-focus cursor-pointer"
                  )}
                >
                  {/* Card Title Row */}
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      {selectable && (
                        <div
                          className="pt-0.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ToneCheckbox
                            ariaLabel={`Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </div>
                      )}
                      {titleCol && (
                        <div className="min-w-0 flex-1 text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                          {titleCol.cell(row)}
                        </div>
                      )}
                    </div>
                    {actionCols.length > 0 && (
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {actionCols.map((col) => (
                          <React.Fragment key={col.id}>{col.cell(row)}</React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Key-Value Details */}
                  {detailCols.length > 0 && (
                    <dl className="mt-2.5 divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1.5">
                      {detailCols.map((col) => (
                        <div
                          key={col.id}
                          className="flex items-center justify-between gap-3 py-1.5 text-[length:var(--tone-text-sm)]"
                        >
                          <dt className="shrink-0 text-[var(--tone-ink-muted)]">{col.header}</dt>
                          <dd className="min-w-0 truncate text-right font-medium text-[var(--tone-ink)]">
                            {col.cell(row)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <table className="w-full border-collapse text-left text-[length:var(--tone-text-caption)]">
            <thead>
              <tr className="h-9 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                {selectable && (
                  <th className="w-9 px-3">
                    <ToneCheckbox
                      ariaLabel={isZh ? "全选本页" : "Select all"}
                      disabled={loading}
                      checked={
                        allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false
                      }
                      onCheckedChange={(checked) => {
                        const ids = pageRows.map(getRowId);
                        updateSelectedIds((prev) =>
                          checked
                            ? Array.from(new Set([...prev, ...ids]))
                            : prev.filter((id) => !ids.includes(id))
                        );
                      }}
                    />
                  </th>
                )}
                {visibleColumns.map((col) => {
                  const isSortable = Boolean(col.sortable && (manual || col.sortValue));
                  const ariaSort: React.AriaAttributes["aria-sort"] = isSortable
                    ? sort?.id === col.id
                      ? sort.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                    : undefined;

                  return (
                    <th
                      key={col.id}
                      aria-sort={ariaSort}
                      className={[
                        "px-3 font-medium whitespace-nowrap",
                        col.align === "right" ? "text-right" : "text-left",
                        col.hideBelowMd ? "hidden md:table-cell" : "",
                      ].join(" ")}
                    >
                      {isSortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(col.id)}
                          className={`tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-1 py-0.5 hover:text-[var(--tone-ink)] ${
                            col.align === "right" ? "flex-row-reverse" : ""
                          }`}
                        >
                          <span>{col.header}</span>
                          {sort?.id === col.id ? (
                            sort.dir === "asc" ? (
                              <ArrowUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            ) : (
                              <ArrowDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            )
                          ) : (
                            <ArrowUpDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="opacity-45" />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody
              aria-busy={loading || undefined}
              className="divide-y divide-[var(--tone-border-subtle)]"
            >
              {loading ? (
                Array.from({ length: skeletonRowCount }).map((_, rowIdx) => (
                  <tr key={`row-skel-${rowIdx}`} data-tone-loading="true">
                    {selectable && (
                      <td
                        className="w-9 px-3"
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                      >
                        <ToneSkeleton className="h-4 w-4 rounded-[5px]" />
                      </td>
                    )}
                    {visibleColumns.map((col, colIdx) => (
                      <td
                        key={col.id}
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                        className={[
                          "px-3 whitespace-nowrap",
                          col.align === "right" ? "text-right" : "text-left",
                          col.hideBelowMd ? "hidden md:table-cell" : "",
                        ].join(" ")}
                      >
                        <ToneSkeleton
                          className={toneCn(
                            "h-4",
                            colIdx === 0 ? "w-32" : col.align === "right" ? "ml-auto w-16" : "w-24"
                          )}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              ) : pageRows.length === 0 ? (
                <tr>
                  <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="p-6">
                    <ToneEmptyState title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")} />
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => {
                  const rowId = getRowId(row);
                  const isSelected = validSelectedIds.includes(rowId);
                  return (
                    <tr
                      key={rowId}
                      tabIndex={onRowClick ? 0 : undefined}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      onKeyDown={
                        onRowClick
                          ? (e) => {
                              const target = e.target as HTMLElement;
                              if (
                                target !== e.currentTarget &&
                                target.closest("button, a, input, select, textarea")
                              ) {
                                return;
                              }
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onRowClick(row);
                              }
                            }
                          : undefined
                      }
                      className={[
                        "transition-colors duration-[var(--tone-dur-instant)]",
                        isSelected ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-hover)]",
                        onRowClick ? "tone-focus cursor-pointer" : "",
                      ].join(" ")}
                    >
                      {selectable && (
                        <td
                          className="w-9 px-3"
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ToneCheckbox
                            ariaLabel={`Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </td>
                      )}
                      {visibleColumns.map((col) => (
                        <td
                          key={col.id}
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          className={[
                            "px-3 whitespace-nowrap",
                            col.align === "right" ? "text-right" : "text-left",
                            col.hideBelowMd ? "hidden md:table-cell" : "",
                          ].join(" ")}
                        >
                          {col.cell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {showPagination && (
        <TonePagination
          page={currentPage}
          pageCount={pageCount}
          onPageChange={handlePageChange}
          pageSize={safePageSize}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={handlePageSizeChange}
          totalItems={totalItems}
          locale={locale}
        />
      )}
    </div>
  );
}

export function ToneKbd({
  children,
  inverted = false,
  className = "",
}: {
  children: React.ReactNode;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <kbd
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className={toneCn(
        "tone-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--tone-radius-xs)] border px-1.5 text-[length:var(--tone-text-xs)] leading-none font-medium whitespace-nowrap",
        inverted
          ? "border-current/25 bg-current/12 text-current"
          : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}

export function ToneSeparator({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={
        orientation === "vertical"
          ? `h-full min-h-[16px] w-px shrink-0 bg-[var(--tone-border)] ${className}`
          : `h-px w-full shrink-0 bg-[var(--tone-border)] ${className}`
      }
    />
  );
}

export interface ToneProseProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: "sm" | "base" | "lg";
  measure?: boolean;
  className?: string;
}

/**
 * Long-form Markdown & AI response typography container.
 * Applies `.tone-prose` rhythm, CJK phrase wrapping (`.tone-wrap-phrase`),
 * and optional `var(--tone-measure-prose)` measure constraint.
 */
export function ToneProse({
  children,
  size = "base",
  measure = true,
  className = "",
  style,
  ...rest
}: ToneProseProps) {
  const sizeClass =
    size === "sm"
      ? "text-[length:var(--tone-text-caption)] leading-[1.65]"
      : size === "lg"
        ? "text-[length:var(--tone-text-lg)] leading-[1.72]"
        : "text-[length:var(--tone-text-base)] leading-[1.7]";

  return (
    <div
      data-tone-prose-size={size}
      style={{
        fontFamily: "var(--tone-font-sans)",
        maxWidth: measure ? "var(--tone-measure-prose)" : "none",
        ...style,
      }}
      className={toneCn("tone-prose tone-wrap-phrase text-[var(--tone-ink)]", sizeClass, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * 5. AI Workbench Components (5 Exports — ZCode-Inspired)
 * ========================================================================== */

export function ToneThinkingShimmer({ text, className = "" }: { text: string; className?: string }) {
  return <span className={`tone-shimmer-text text-[13px] font-medium ${className}`}>{text}</span>;
}

export interface ToneMentionChip {
  id: string;
  label: string;
  kind: "file" | "skill" | "command" | "plugin";
}

export function TonePromptComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  streaming = false,
  placeholder,
  mentions = [],
  onRemoveMention,
  models,
  model,
  onModelChange,
  contextPercent = 34,
  locale: localeProp,
  className = "",
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  streaming?: boolean;
  placeholder?: string;
  mentions?: ReadonlyArray<ToneMentionChip>;
  onRemoveMention?: (id: string) => void;
  models?: ReadonlyArray<{ value: string; label: string }>;
  model?: string;
  onModelChange?: (m: string) => void;
  contextPercent?: number;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const clampedCtx = Math.min(100, Math.max(0, contextPercent));
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedCtx / 100);

  useIsomorphicLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 44), 200)}px`;
  }, [value]);

  const chipDotColor = (kind: ToneMentionChip["kind"]) => {
    switch (kind) {
      case "file":
        return "var(--tone-info)";
      case "skill":
        return "var(--tone-ai)";
      case "plugin":
        return "var(--tone-warning)";
      default:
        return "var(--tone-ink-faint)";
    }
  };

  return (
    <div
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      style={{ boxShadow: "var(--tone-shadow-composer)" }}
      className={toneCn(
        "tone-chrome-glass-elevated rounded-[var(--tone-radius-2xl)] border p-3 transition-[border-color] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-border-hover)]",
        className
      )}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
      <AnimatePresence initial={false}>
        {mentions.length > 0 && (
          <motion.div
            key="mentions-wrap"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: TONE_EASE_OUT }}
            className="mb-2 flex flex-wrap items-center gap-1.5 overflow-hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {mentions.map((m) => (
                <motion.span
                  key={m.id}
                  layout={!reduced}
                  initial={
                    reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88, filter: "blur(3px)" }
                  }
                  animate={
                    reduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          filter: "blur(0px)",
                          transitionEnd: { filter: "none" },
                        }
                  }
                  exit={
                    reduced ? { opacity: 0 } : { opacity: 0, scale: 0.86, filter: "blur(3px)" }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: chipDotColor(m.kind) }}
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span>{m.label}</span>
                  {onRemoveMention && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除 ${m.label}` : `Remove ${m.label}`}
                      onClick={() => onRemoveMention(m.id)}
                      className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded opacity-70 transition-opacity hover:opacity-100"
                    >
                      <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <textarea
        ref={textareaRef}
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (isImeComposing(e)) return;
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (!streaming && value.trim()) onSubmit();
          }
        }}
        placeholder={
          placeholder ?? (isZh ? "输入任务或 @ 引用文件..." : "Ask or @mention a file...")
        }
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="tone-scrollbar max-h-[200px] min-h-[44px] w-full resize-none overflow-y-auto bg-transparent text-[16px] sm:text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          {models && model && onModelChange && (
            <div className="w-36">
              <ToneSelect
                size="sm"
                ariaLabel={isZh ? "选择模型" : "Select model"}
                value={model}
                onValueChange={onModelChange}
                options={models}
              />
            </div>
          )}
          <span
            title={isZh ? `上下文 ${clampedCtx}%` : `Context ${clampedCtx}%`}
            className="tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]"
          >
            <svg viewBox="0 0 18 18" className="h-4 w-4 -rotate-90" aria-hidden="true">
              <circle
                cx="9"
                cy="9"
                r={radius}
                fill="none"
                stroke="var(--tone-border-strong)"
                strokeWidth="2"
              />
              <circle
                cx="9"
                cy="9"
                r={radius}
                fill="none"
                stroke={clampedCtx > 80 ? "var(--tone-warning)" : "var(--tone-accent)"}
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span>{clampedCtx}%</span>
          </span>
        </div>

        <button
          type="button"
          onClick={streaming ? onStop : onSubmit}
          disabled={!streaming && !value.trim()}
          aria-label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
          className={[
            "tone-pressable tone-focus inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
            !streaming && !value.trim()
              ? "cursor-not-allowed opacity-35"
              : "cursor-pointer hover:bg-[var(--tone-primary-hover)]",
          ].join(" ")}
        >
          {streaming ? <Square size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth fill="currentColor" /> : <ToneIconSend size={14} />}
        </button>
      </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );
}

export function ToneChatMessage({
  role,
  content,
  timestamp,
  streaming = false,
  actions,
  copyText,
  className = "",
}: {
  role: "user" | "assistant";
  content: React.ReactNode;
  timestamp?: string;
  streaming?: boolean;
  actions?: React.ReactNode;
  copyText?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (role === "user") {
    return (
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98, filter: "blur(3px)" }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transitionEnd: { filter: "none" },
              }
        }
        transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
        className={toneCn("flex justify-end", className)}
      >
        <div className="tone-wrap-phrase max-w-xl rounded-[var(--tone-radius-xl)] rounded-tr-[4px] bg-[var(--tone-bg-bubble)] px-4 py-2.5 text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)]">
          {content}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(3px)" }}
      animate={
        reduced
          ? { opacity: 1 }
          : { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }
      }
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.24, ease: TONE_EASE_OUT }}
      className={toneCn("space-y-2", className)}
    >
      <div className="tone-wrap-phrase text-[length:var(--tone-text-base)] leading-[1.7] text-[var(--tone-ink)]">
        {content}
        {streaming && <span aria-hidden="true" className="tone-stream-caret ml-1" />}
      </div>
      {(copyText || actions || timestamp) && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
          {copyText && <ToneCopyButton value={copyText} variant="ghost" size="sm" />}
          {actions}
          {timestamp && (
            <span className="tone-tabular ml-auto text-[length:var(--tone-text-xs)]">{timestamp}</span>
          )}
        </div>
      )}
    </motion.div>
  );
}

export interface ToneToolTraceStep {
  id: string;
  tool: string;
  label: string;
  status: "running" | "done" | "error";
  durationMs?: number;
  diff?: ReadonlyArray<{ kind: "add" | "del" | "ctx"; line: string }>;
}

export function ToneToolTrace({
  steps,
  title,
  defaultOpen = true,
  locale: localeProp,
  className = "",
}: {
  steps: ReadonlyArray<ToneToolTraceStep>;
  title?: string;
  defaultOpen?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [open, setOpen] = React.useState(defaultOpen);
  const reduced = useReducedMotion();
  const runningStep = steps.find((s) => s.status === "running");

  return (
    <div className={toneCn("text-[length:var(--tone-text-caption)]", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="group tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-1.5 py-1 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Terminal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-muted)]" />
          {runningStep ? (
            <ToneThinkingShimmer text={runningStep.label} />
          ) : (
            <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
              {title ?? (isZh ? `${steps.length} 个步骤` : `${steps.length} steps`)}
            </span>
          )}
        </span>
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--tone-ink-faint)] opacity-70 group-hover:opacity-100"
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="trace-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.16, ease: TONE_EASE_OUT } }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.28, ease: TONE_EASE_DRAWER }}
            className="overflow-hidden"
          >
            <div className="mt-1 ml-2 space-y-2 border-l border-[var(--tone-border)] pl-4">
              {steps.map((step, sIdx) => (
                <motion.div
                  key={step.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: -10, filter: "blur(3px)" }}
                  animate={
                    reduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          x: 0,
                          filter: "blur(0px)",
                          transitionEnd: { filter: "none" },
                        }
                  }
                  transition={
                    reduced ? TONE_REDUCED_TRANSITION : { ...TONE_SPRING_GENTLE, delay: sIdx * 0.06 }
                  }
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                        {step.status === "running" ? (
                          <FileCode2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
                        ) : step.status === "error" ? (
                          <AlertCircle size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-danger-ink)]" />
                        ) : (
                          <ToneIconCheck
                            size={13}
                            strokeWidth={2.2}
                            active
                            className="text-[var(--tone-success-ink)]"
                          />
                        )}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="shrink-0 text-[11.5px] font-medium text-[var(--tone-ink-muted)]"
                      >
                        {step.tool}
                      </span>
                      {step.status === "running" ? (
                        <ToneThinkingShimmer text={step.label} className="truncate text-xs" />
                      ) : (
                        <span className="truncate text-xs text-[var(--tone-ink-secondary)]">
                          {step.label}
                        </span>
                      )}
                    </span>
                    {step.durationMs !== undefined && (
                      <span className="tone-tabular shrink-0 text-[11px] text-[var(--tone-ink-faint)]">
                        {step.durationMs}ms
                      </span>
                    )}
                  </div>

                  {step.diff && step.diff.length > 0 && (
                    <pre
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 text-[11.5px] leading-5"
                    >
                      {step.diff.map((d, idx) => (
                        <div
                          key={idx}
                          className={
                            d.kind === "add"
                              ? "bg-[var(--tone-success-soft)] px-1.5 text-[var(--tone-success-ink)]"
                              : d.kind === "del"
                                ? "bg-[var(--tone-danger-soft)] px-1.5 text-[var(--tone-danger-ink)]"
                                : "px-1.5 text-[var(--tone-ink-muted)]"
                          }
                        >
                          {d.kind === "add" ? "+ " : d.kind === "del" ? "- " : "  "}
                          {d.line}
                        </div>
                      ))}
                    </pre>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ToneApprovalCard({
  title,
  scope = [],
  status = "pending",
  onApprove,
  onReject,
  approveLabel,
  rejectLabel,
  locale: localeProp,
  className = "",
}: {
  title: string;
  scope?: ReadonlyArray<string>;
  status?: "pending" | "approved" | "rejected";
  onApprove?: () => void;
  onReject?: () => void;
  approveLabel?: string;
  rejectLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";

  return (
    <div
      style={{ boxShadow: "var(--tone-shadow-xs)" }}
      className={`space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-4 text-[var(--tone-ink)] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <ShieldCheck
            size={16}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={
              status === "rejected"
                ? "shrink-0 text-[var(--tone-ink-muted)]"
                : "shrink-0 text-[var(--tone-success)]"
            }
          />
          <span className="truncate text-[13.5px] font-semibold">{title}</span>
        </div>
        {status !== "pending" && (
          <ToneBadge variant="plain" tone={status === "approved" ? "success" : "neutral"} dot>
            {status === "approved" ? (isZh ? "已批准" : "Approved") : isZh ? "已拒绝" : "Declined"}
          </ToneBadge>
        )}
      </div>

      {scope.length > 0 && (
        <ul
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="space-y-1 text-[11.5px] text-[var(--tone-ink-secondary)]"
        >
          {scope.map((line, i) => (
            <li key={i} className="truncate">
              · {line}
            </li>
          ))}
        </ul>
      )}

      {status === "pending" && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <ToneButton variant="primary" size="sm" onClick={onApprove}>
            <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{approveLabel ?? (isZh ? "允许执行" : "Approve")}</span>
          </ToneButton>
          <ToneButton variant="outline" size="sm" onClick={onReject}>
            <span>{rejectLabel ?? (isZh ? "暂缓" : "Decline")}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * 5.5 Rich Product & Motion Components (10 New High-Craft Exports)
 * ========================================================================== */

/**
 * 1. ToneTagInput — Origin UI / Linear style tag chip input with popLayout spring reflow.
 */
export function ToneTagInput({
  value,
  onChange,
  placeholder,
  maxTags = 12,
  locale: localeProp,
  className = "",
}: {
  value: ReadonlyArray<string>;
  onChange: (next: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const [draft, setDraft] = React.useState("");
  const [armLast, setArmLast] = React.useState(false);

  const commit = (raw: string) => {
    const clean = raw.trim().replace(/^#/, "");
    if (!clean || value.length >= maxTags || value.includes(clean)) {
      setDraft("");
      return;
    }
    onChange([...value, clean]);
    setDraft("");
    setArmLast(false);
  };

  return (
    <div
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "flex min-h-[var(--tone-control-h)] flex-wrap items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-2.5 py-1.5 transition-colors focus-within:border-[var(--tone-border-hover)]",
        className
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {value.map((tag, idx) => {
          const isArmed = armLast && idx === value.length - 1;
          return (
            <motion.span
              key={tag}
              layout={!reduced}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.86, filter: "blur(3px)" }}
              animate={
                reduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                      transitionEnd: { filter: "none" },
                    }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : {
                      opacity: 0,
                      scale: 0.85,
                      filter: "blur(3px)",
                      transition: { duration: 0.13, ease: TONE_EASE_OUT },
                    }
              }
              transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
              className={[
                "inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium transition-colors",
                isArmed
                  ? "border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <span>{tag}</span>
              <button
                type="button"
                aria-label={isZh ? `移除 ${tag}` : `Remove ${tag}`}
                onClick={() => onChange(value.filter((t) => t !== tag))}
                className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded-xs opacity-60 transition-opacity hover:opacity-100"
              >
                <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </motion.span>
          );
        })}
      </AnimatePresence>
      <input
        type="text"
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          setArmLast(false);
        }}
        onKeyDown={(e) => {
          if (isImeComposing(e)) return;
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            commit(draft);
          } else if (e.key === "Backspace" && !draft && value.length > 0) {
            if (armLast) {
              onChange(value.slice(0, -1));
              setArmLast(false);
            } else {
              setArmLast(true);
            }
          }
        }}
        placeholder={
          value.length === 0
            ? (placeholder ?? (isZh ? "输入标签后回车..." : "Type tag and press Enter..."))
            : value.length >= maxTags
              ? ""
              : (isZh ? "添加..." : "Add...")
        }
        className="min-w-[88px] flex-1 bg-transparent text-[16px] sm:text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
      />
    </div>
  );
}

/**
 * 2. ToneDatePicker — Pure white calendar popover with ToneTransitionPanel month slide & layoutId selected day.
 */
export interface ToneDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
  locale?: ToneLocale;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

export const ToneDatePicker = React.forwardRef<HTMLButtonElement, ToneDatePickerProps>(
  function ToneDatePicker(
    {
      value,
      onChange,
      locale: localeProp,
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      id,
      name,
      disabled = false,
      required,
      error,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const reduced = useReducedMotion();
    const isMobile = useToneIsMobile();
    const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
    const sheetTitle = mobileTitle ?? (isZh ? "选择日期" : "Select date");
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;

    const parsed = React.useMemo(() => {
      const today = new Date();
      const parts = value ? value.split("-").map(Number) : [];
      const y = parts[0];
      const m = parts[1];
      const d = parts[2];
      const valid =
        parts.length === 3 &&
        Number.isFinite(y) &&
        Number.isFinite(m) &&
        Number.isFinite(d) &&
        (y ?? 0) >= 1900 &&
        (m ?? 0) >= 1 &&
        (m ?? 0) <= 12 &&
        (d ?? 0) >= 1 &&
        (d ?? 0) <= 31;
      return {
        year: valid ? y! : today.getFullYear(),
        month: valid ? m! - 1 : today.getMonth(),
        day: valid ? d! : today.getDate(),
        valid,
      };
    }, [value]);

    const [open, setOpen] = React.useState(false);
    const [view, setView] = React.useState({ year: parsed.year, month: parsed.month });
    const [dir, setDir] = React.useState(1);
    const closeTimerRef = React.useRef<number | null>(null);
    const calId = React.useId();

    React.useEffect(() => {
      if (!parsed.valid) return;
      setView((prev) =>
        prev.year === parsed.year && prev.month === parsed.month
          ? prev
          : { year: parsed.year, month: parsed.month }
      );
    }, [parsed.valid, parsed.year, parsed.month]);

    React.useEffect(() => {
      return () => {
        if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      };
    }, []);

    const shiftMonth = (delta: number) => {
      setDir(delta);
      setView((prev) => {
        const dt = new Date(prev.year, prev.month + delta, 1);
        return { year: dt.getFullYear(), month: dt.getMonth() };
      });
    };

    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
    const firstDow = new Date(view.year, view.month, 1).getDay();
    const weekdays = isZh
      ? ["日", "一", "二", "三", "四", "五", "六"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const pad2 = (n: number) => String(n).padStart(2, "0");
    const monthLabel = isZh
      ? `${view.year} 年 ${view.month + 1} 月`
      : `${monthNames[view.month]} ${view.year}`;

    const displayLabel = value || (isZh ? "选择日期" : "Select date");

    const triggerButton = (
      <ToneButton
        ref={forwardedRef}
        id={id}
        disabled={disabled}
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={ariaDescribedbyProp}
        aria-labelledby={ariaLabelledbyProp}
        aria-required={required || ariaRequiredProp || undefined}
        onClick={
          useSheet
            ? () => {
                if (!disabled) setOpen((v) => !v);
              }
            : undefined
        }
        variant="outline"
        size="md"
        className={toneCn(
          "w-full justify-between gap-2 font-normal",
          hasError && "border-[var(--tone-danger)]"
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Calendar size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
          <span
            className={toneCn(
              "tone-tabular text-[length:var(--tone-text-caption)]",
              value ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
            )}
          >
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className={`text-[var(--tone-ink-muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </ToneButton>
    );

    const calendarBody = (
      <div className={toneCn("space-y-2.5", useSheet && "mx-auto w-full max-w-[320px]")}>
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label={isZh ? "上个月" : "Previous month"}
            onClick={() => shiftMonth(-1)}
            className={toneCn(
              "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
              useSheet ? "h-9 w-9" : "h-7 w-7"
            )}
          >
            <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
          <span className="tone-tabular text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
            {monthLabel}
          </span>
          <button
            type="button"
            aria-label={isZh ? "下个月" : "Next month"}
            onClick={() => shiftMonth(1)}
            className={toneCn(
              "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
              useSheet ? "h-9 w-9" : "h-7 w-7"
            )}
          >
            <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-0.5 text-center text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
          {weekdays.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <ToneTransitionPanel activeKey={`${view.year}-${view.month}`} direction={dir}>
          <LayoutGroup id={`${calId}-${view.year}-${view.month}`}>
            <div className="grid grid-cols-7 gap-0.5">
              {Array.from({ length: firstDow }).map((_, i) => (
                <div key={`blank-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                const iso = `${view.year}-${pad2(view.month + 1)}-${pad2(day)}`;
                const selected = iso === value;
                return (
                  <button
                    key={iso}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onChange(iso);
                      if (closeTimerRef.current !== null) {
                        window.clearTimeout(closeTimerRef.current);
                      }
                      if (reduced) {
                        setOpen(false);
                      } else {
                        closeTimerRef.current = window.setTimeout(() => setOpen(false), 90);
                      }
                    }}
                    className={[
                      "tone-focus tone-tabular relative flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] font-medium transition-colors",
                      useSheet
                        ? "h-10 w-full text-[length:var(--tone-text-base)]"
                        : "h-8 w-8 text-[length:var(--tone-text-sm)]",
                      selected
                        ? "text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${calId}-sel`}
                        transition={TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)]"
                      />
                    )}
                    <span className="relative z-10">{day}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </ToneTransitionPanel>
      </div>
    );

    return (
      <>
        {name && (
          <input
            type="hidden"
            name={name}
            value={value}
            disabled={disabled}
            required={required}
          />
        )}
        {useSheet ? (
          <>
            {triggerButton}
            <ToneSheet
              open={disabled ? false : open}
              onClose={() => setOpen(false)}
              side="bottom"
              title={sheetTitle}
              locale={locale}
            >
              {calendarBody}
            </ToneSheet>
          </>
        ) : (
          <TonePopover
            open={disabled ? false : open}
            onOpenChange={(next) => {
              if (!disabled) setOpen(next);
            }}
            side="bottom"
            align="start"
            className={toneCn("w-[272px] p-3", className)}
            trigger={triggerButton}
          >
            {calendarBody}
          </TonePopover>
        )}
      </>
    );
  }
);

/**
 * 3. ToneStepper — Animated progress rail + stroke-draw checkmark steps.
 */
export interface ToneStepperStep {
  id: string;
  label: string;
  meta?: string;
}

export function ToneStepper({
  steps,
  currentIndex,
  onStepClick,
  className = "",
}: {
  steps: ReadonlyArray<ToneStepperStep>;
  currentIndex: number;
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={toneCn("flex items-center", className)}>
      {steps.map((step, idx) => {
        const done = idx < currentIndex;
        const active = idx === currentIndex;
        const clickable = Boolean(onStepClick);
        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!clickable}
              aria-current={active ? "step" : undefined}
              onClick={() => onStepClick?.(idx)}
              className={`tone-focus group flex items-center gap-2 rounded-[var(--tone-radius-md)] text-left ${
                clickable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <motion.span
                layout={!reduced}
                animate={reduced ? undefined : { scale: active ? 1.04 : 1 }}
                transition={TONE_SPRING_SNAPPY}
                className={[
                  "tone-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors",
                  done || active
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]",
                ].join(" ")}
              >
                {done ? <ToneIconCheck size={12} strokeWidth={2.4} active /> : idx + 1}
              </motion.span>
              <span className="min-w-0">
                <span
                  className={`block truncate text-[length:var(--tone-text-sm)] font-medium ${
                    active || done ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {step.label}
                </span>
                {step.meta && (
                  <span className="block truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                    {step.meta}
                  </span>
                )}
              </span>
            </button>
            {idx < steps.length - 1 && (
              <div className="mx-2.5 h-[1.5px] min-w-[20px] flex-1 overflow-hidden rounded-full bg-[var(--tone-border)]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: idx < currentIndex ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: TONE_EASE_DRAWER }}
                  style={{ originX: 0 }}
                  className="h-full w-full bg-[var(--tone-primary)]"
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/**
 * 4. ToneTimeline — Clean vertical event stream with staggered spring entrance.
 * Static vertical rail is mounted outside `<ToneAnimatedList>` so `AnimatePresence popLayout`
 * measures only keyed list items cleanly.
 */
export interface ToneTimelineItem {
  id: string;
  title: string;
  time: string;
  detail?: string;
  tone?: "neutral" | "success" | "info" | "warning" | "danger";
}

export function ToneTimeline({
  items,
  className = "",
}: {
  items: ReadonlyArray<ToneTimelineItem>;
  className?: string;
}) {
  const dotColor = (tone: ToneTimelineItem["tone"]) => {
    switch (tone) {
      case "success":
        return "var(--tone-success)";
      case "info":
        return "var(--tone-info)";
      case "warning":
        return "var(--tone-warning)";
      case "danger":
        return "var(--tone-danger)";
      default:
        return "var(--tone-primary)";
    }
  };

  return (
    <div className={toneCn("relative pl-5", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px bg-[var(--tone-border)]"
      />
      <ToneAnimatedList className="space-y-3">
        {items.map((item) => (
          <ToneAnimatedItem key={item.id} className="relative">
            <span
              aria-hidden="true"
              style={{ backgroundColor: dotColor(item.tone) }}
              className="absolute top-1.5 -left-[16.5px] h-2 w-2 rounded-full ring-4 ring-[var(--tone-bg-surface)]"
            />
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {item.title}
              </span>
              <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                {item.time}
              </span>
            </div>
            {item.detail && (
              <p className="mt-0.5 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                {item.detail}
              </p>
            )}
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

/**
 * 5. ToneFileDropzone — Drag-over spring frame + popLayout upload queue with File[] delivery & dragCounter.
 */
export interface ToneUploadFile {
  id: string;
  name: string;
  size: string;
  progress: number;
}

function fileMatchesAccept(file: File, accept?: string): boolean {
  if (!accept || !accept.trim()) return true;
  const rules = accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const lowerName = file.name.toLowerCase();
  const lowerType = (file.type || "").toLowerCase();
  return rules.some((rule) => {
    if (rule === "*" || rule === "*/*") return true;
    if (rule.startsWith(".")) return lowerName.endsWith(rule);
    if (rule.endsWith("/*")) return lowerType.startsWith(rule.slice(0, -1));
    return lowerType === rule;
  });
}

function formatMaxBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${Math.round((bytes / (1024 * 1024)) * 10) / 10} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export function ToneFileDropzone({
  files,
  onAddFiles,
  onFiles,
  onFilesSelected,
  onRemoveFile,
  accept,
  maxSizeBytes,
  hint,
  locale: localeProp,
  className = "",
}: {
  files: ReadonlyArray<ToneUploadFile>;
  onAddFiles?: (names: string[]) => void;
  onFiles?: (names: string[]) => void;
  onFilesSelected?: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  accept?: string;
  maxSizeBytes?: number;
  hint?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [dragging, setDragging] = React.useState(false);
  const dragCounterRef = React.useRef(0);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const dispatchFiles = (rawList: File[]) => {
    const valid = rawList.filter((file) => {
      if (!fileMatchesAccept(file, accept)) return false;
      if (maxSizeBytes !== undefined && file.size > maxSizeBytes) return false;
      return true;
    });
    if (valid.length === 0) return;
    onFilesSelected?.(valid);
    const names = valid.map((f) => f.name);
    onAddFiles?.(names);
    onFiles?.(names);
  };

  const resolvedHint =
    hint ??
    (accept || maxSizeBytes
      ? [
          accept ? accept.replace(/\./g, "").toUpperCase() : null,
          maxSizeBytes
            ? isZh
              ? `最大 ${formatMaxBytes(maxSizeBytes)}`
              : `max ${formatMaxBytes(maxSizeBytes)}`
            : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : isZh
        ? "PNG, SVG, JSON, TSX · 最大 20 MB"
        : "PNG, SVG, JSON, TSX · max 20 MB");

  return (
    <div className={toneCn("space-y-2.5", className)}>
      <motion.div
        role="button"
        tabIndex={0}
        data-dragging={dragging ? "true" : "false"}
        animate={{ scale: dragging ? 1.01 : 1 }}
        transition={TONE_SPRING_SNAPPY}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          dragCounterRef.current += 1;
          setDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
          if (dragCounterRef.current === 0) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          dragCounterRef.current = 0;
          setDragging(false);
          dispatchFiles(Array.from(e.dataTransfer.files));
        }}
        className="tone-dropzone tone-focus flex cursor-pointer flex-col items-center justify-center gap-1.5 px-4 py-5 text-center"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          className="hidden"
          onChange={(e) => {
            dispatchFiles(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
          <ToneIconUpload size={16} hovered={dragging} />
        </span>
        <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
          {dragging
            ? isZh
              ? "松开即可上传"
              : "Release to upload"
            : isZh
              ? "拖拽文件到此处，或点击选择"
              : "Drop files here or click to browse"}
        </div>
        <div className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
          {resolvedHint}
        </div>
      </motion.div>

      <ToneAnimatedList className="space-y-1.5">
        {files.map((file) => (
          <ToneAnimatedItem
            key={file.id}
            className="flex items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2"
          >
            <FileText size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-muted)]" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
                <span className="truncate font-medium text-[var(--tone-ink)]">{file.name}</span>
                <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {file.progress < 100 ? `${file.progress}%` : file.size}
                </span>
              </div>
              {file.progress < 100 && <ToneProgress value={file.progress} size="sm" />}
            </div>
            <button
              type="button"
              aria-label={isZh ? `移除 ${file.name}` : `Remove ${file.name}`}
              onClick={() => onRemoveFile(file.id)}
              className="tone-pressable tone-focus tone-touch-target cursor-pointer rounded p-1 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ToneIconTrash size={13} />
            </button>
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

/**
 * 6. ToneTreeView — ZCode / IDE file tree with animated folder morph, WAI-ARIA treeitem semantics & keyboard navigation.
 */
export interface ToneTreeNode {
  id: string;
  label: string;
  kind: "folder" | "file";
  badge?: string;
  children?: ReadonlyArray<ToneTreeNode>;
}

export function ToneTreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className = "",
}: {
  nodes: ReadonlyArray<ToneTreeNode>;
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: ReadonlyArray<string>;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(defaultExpanded.map((id) => [id, true]))
  );
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const itemRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const treeId = React.useId();

  const visibleEntries = React.useMemo(() => {
    const out: Array<{ node: ToneTreeNode; parentId: string | null }> = [];
    const walk = (list: ReadonlyArray<ToneTreeNode>, parentId: string | null) => {
      for (const node of list) {
        out.push({ node, parentId });
        if (node.kind === "folder" && expanded[node.id] && node.children?.length) {
          walk(node.children, node.id);
        }
      }
    };
    walk(nodes, null);
    return out;
  }, [nodes, expanded]);

  const handleTreeKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    node: ToneTreeNode,
    parentId: string | null
  ) => {
    const idx = visibleEntries.findIndex((entry) => entry.node.id === node.id);
    if (idx < 0) return;

    const focusNode = (id: string) => {
      itemRefs.current[id]?.focus();
    };

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = visibleEntries[Math.min(visibleEntries.length - 1, idx + 1)];
      if (next) focusNode(next.node.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = visibleEntries[Math.max(0, idx - 1)];
      if (prev) focusNode(prev.node.id);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = visibleEntries[0];
      if (first) focusNode(first.node.id);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = visibleEntries[visibleEntries.length - 1];
      if (last) focusNode(last.node.id);
    } else if (e.key === "ArrowRight") {
      if (node.kind === "folder") {
        e.preventDefault();
        if (!expanded[node.id]) {
          setExpanded((prev) => ({ ...prev, [node.id]: true }));
        } else if (node.children && node.children.length > 0) {
          focusNode(node.children[0]!.id);
        }
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (node.kind === "folder" && expanded[node.id]) {
        setExpanded((prev) => ({ ...prev, [node.id]: false }));
      } else if (parentId) {
        focusNode(parentId);
      }
    }
  };

  const renderNodes = (
    list: ReadonlyArray<ToneTreeNode>,
    depth: number,
    parentId: string | null
  ) =>
    list.map((node) => {
      const isFolder = node.kind === "folder";
      const isOpen = Boolean(expanded[node.id]);
      const isSelected = selectedId === node.id;
      const isHovered = hoveredId === node.id;

      return (
        <div
          key={node.id}
          role="treeitem"
          aria-expanded={isFolder ? isOpen : undefined}
          aria-selected={isSelected}
          aria-level={depth + 1}
        >
          <button
            ref={(el) => {
              itemRefs.current[node.id] = el;
            }}
            type="button"
            onMouseEnter={() => setHoveredId(node.id)}
            onKeyDown={(e) => handleTreeKeyDown(e, node, parentId)}
            onClick={() => {
              if (isFolder) {
                setExpanded((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
              }
              onSelect?.(node.id);
            }}
            style={{ paddingLeft: `${depth * 14 + 8}px` }}
            className={toneCn(
              "tone-focus relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] py-1.5 pr-2.5 text-left text-[12.5px] transition-colors",
              isSelected
                ? "font-medium text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            )}
          >
            {isSelected && (
              <motion.span
                layoutId={`${treeId}-sel`}
                transition={TONE_SPRING_SNAPPY}
                className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
              />
            )}
            {isHovered && !isSelected && (
              <motion.span
                layoutId={`${treeId}-hover`}
                transition={TONE_SPRING_SNAPPY}
                className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
              />
            )}
            <span className="relative z-10 flex min-w-0 items-center gap-1.5">
              {isFolder ? (
                <>
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={TONE_SPRING_SNAPPY}
                    className="inline-flex text-[var(--tone-ink-faint)]"
                  >
                    <ChevronRight size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </motion.span>
                  <ToneIconFolder size={14} active={isOpen} className="text-[var(--tone-ink-muted)]" />
                </>
              ) : (
                <>
                  <span className="inline-block w-3" />
                  <FileCode2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
                </>
              )}
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-[12px]"
              >
                {node.label}
              </span>
            </span>
            {node.badge && (
              <span className="relative z-10 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-muted)]">
                {node.badge}
              </span>
            )}
          </button>

          <AnimatePresence initial={false}>
            {isFolder && isOpen && node.children && node.children.length > 0 && (
              <motion.div
                key={`${node.id}-branch`}
                role="group"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.14, ease: TONE_EASE_OUT },
                }}
                transition={{ duration: 0.22, ease: TONE_EASE_DRAWER }}
                className="overflow-hidden"
              >
                {renderNodes(node.children, depth + 1, node.id)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });

  return (
    <LayoutGroup id={treeId}>
      <div
        role="tree"
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          "space-y-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5",
          className
        )}
      >
        {renderNodes(nodes, 0, null)}
      </div>
    </LayoutGroup>
  );
}

/**
 * 7. ToneCodeBlock — Multi-tab crisp code viewer with tabular line numbers & animated copy.
 */
export interface ToneCodeTab {
  id: string;
  label: string;
  code: string;
}

export function ToneCodeBlock({
  tabs,
  showLineNumbers = true,
  locale: localeProp,
  className = "",
}: {
  tabs: ReadonlyArray<ToneCodeTab>;
  showLineNumbers?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(tabs[0]?.id ?? "");
  const tabId = React.useId();
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const lines = (current?.code ?? "").split("\n");

  return (
    <div className={toneCn("tone-code-surface overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <LayoutGroup id={tabId}>
          <div className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const active = tab.id === current?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={toneCn(
                    "tone-focus relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-pill`}
                      transition={TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        {current && (
          <ToneCopyButton
            value={current.code}
            label={isZh ? "复制" : "Copy"}
            copiedLabel={isZh ? "已复制" : "Copied"}
            variant="ghost"
            size="sm"
          />
        )}
      </div>

      <ToneTransitionPanel activeKey={current?.id ?? "empty"} direction={1}>
        <pre className="tone-scrollbar overflow-x-auto px-3.5 py-3 text-[12px] leading-[1.65] text-[var(--tone-ink)]">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                {showLineNumbers && (
                  <span className="tone-tabular mr-4 inline-block w-5 shrink-0 select-none text-right text-[11px] text-[var(--tone-ink-faint)]">
                    {i + 1}
                  </span>
                )}
                <span className="flex-1 whitespace-pre">{line || " "}</span>
              </div>
            ))}
          </code>
        </pre>
      </ToneTransitionPanel>
    </div>
  );
}

/**
 * 8. ToneDrawer — Vaul-style bottom drag-to-dismiss drawer with handle-only drag controls,
 * flex-col scroll layout (never clips footer), TonePortal & useDialogA11y.
 */
export function ToneDrawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const dragControls = useDragControls();
  const reduced = useReducedMotion();
  const drawerId = React.useId();
  const titleId = `${drawerId}-title`;
  const descriptionId = description ? `${drawerId}-desc` : undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, { closeOnEscape });

  return (
    <TonePortal>
      <AnimatePresence>
        {open && (
          <motion.div
            key="tone-vaul-backdrop"
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT },
            }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
            onClick={closeOnBackdropClick ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-end justify-center antialiased"
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              initial={reduced ? { opacity: 0 } : { y: "100%" }}
              animate={reduced ? { opacity: 1 } : { y: 0 }}
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : { y: "100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
              }
              transition={
                reduced ? TONE_REDUCED_TRANSITION : { duration: 0.34, ease: TONE_EASE_DRAWER }
              }
              drag={reduced || !closeOnBackdropClick ? false : "y"}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.06, bottom: 0.5 }}
              onDragEnd={(_, info) => {
                if (closeOnBackdropClick && (info.offset.y > 90 || info.velocity.y > 420)) {
                  onClose();
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated flex max-h-[84vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[var(--tone-radius-2xl)] border-x border-t text-[var(--tone-ink)] outline-none",
                className
              )}
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                <div
                  onPointerDown={(e) => {
                    if (!reduced && closeOnBackdropClick) dragControls.start(e);
                  }}
                  className="flex shrink-0 cursor-grab touch-none justify-center pt-3 pb-1.5 active:cursor-grabbing"
                >
                  <span className="tone-drawer-handle" aria-hidden="true" />
                </div>
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-3">
                  <div className="min-w-0">
                    <h2 id={titleId} className="truncate text-[length:var(--tone-text-base)] font-semibold">
                      {title}
                    </h2>
                    {description && (
                      <p id={descriptionId} className="mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {description}
                      </p>
                    )}
                  </div>
                  <ToneButton
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                  >
                    <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                </div>
                <div className="tone-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
                {footer && (
                  <div className="tone-chrome-glass-footer flex shrink-0 items-center justify-end gap-2 border-t px-5 py-3 pb-[calc(0.75rem+var(--tone-safe-bottom))]">
                    {footer}
                  </div>
                )}
              </ToneGlassSurfaceContext.Provider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

/**
 * 9. ToneHoverCard — Rich hover preview card rendered via TonePortal + useFloatingPosition
 * (never nests block `<div>` inside inline `<span>`).
 */
export function ToneHoverCard({
  trigger,
  children,
  side = "bottom",
  align = "start",
  className = "",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "end";
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const triggerRef = React.useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const closeImmediately = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(false);
  }, []);

  const { zIndex } = useModalStack(open, closeImmediately, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerRef,
    open,
    { placement: side, align, offset: 8 }
  );

  const openSoon = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(true), 160);
  };

  const closeSoon = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(false), 140);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <span
      ref={triggerRef}
      className="inline-flex"
      onMouseEnter={openSoon}
      onMouseLeave={closeSoon}
      onFocus={openSoon}
      onBlur={closeSoon}
    >
      {trigger}
      <TonePortal anchorRef={triggerRef}>
        <AnimatePresence>
          {open && (
            <div
              ref={floatingRef}
              style={{ ...floatingStyle, zIndex }}
              onMouseEnter={() => {
                if (timerRef.current !== null) window.clearTimeout(timerRef.current);
              }}
              onMouseLeave={closeSoon}
            >
              <motion.div
                key="tone-hover-card"
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        y: actualPlacement === "top" ? 6 : -6,
                        filter: "blur(4px)",
                      }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }
                }
                exit={
                  reduced
                    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        y: actualPlacement === "top" ? 4 : -4,
                        filter: "blur(3px)",
                        transition: { duration: 0.12, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-chrome-glass w-64 rounded-[var(--tone-radius-xl)] border p-3.5 text-[var(--tone-ink)]",
                  className
                )}
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {children}
                </ToneGlassSurfaceContext.Provider>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>
    </span>
  );
}

/**
 * 10. ToneContextMenu — Right-click cursor-anchored Portal menu with viewport clamping,
 * group labels, keyboard arrow navigation & layoutId gliding hover highlight.
 */
export function ToneContextMenu({
  items,
  children,
  className = "",
}: {
  items: ReadonlyArray<ToneDropdownMenuItem>;
  children: React.ReactNode;
  className?: string;
}) {
  const [cursor, setCursor] = React.useState<{ x: number; y: number } | null>(null);
  const [clampedPos, setClampedPos] = React.useState<{
    left: number;
    top: number;
    ready: boolean;
  }>({ left: 0, top: 0, ready: false });
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const areaRef = React.useRef<HTMLDivElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Record<number, HTMLButtonElement | null>>({});
  const ctxId = React.useId();
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const isOpen = cursor !== null;
  const closeMenu = React.useCallback(() => setCursor(null), []);
  const { zIndex } = useModalStack(isOpen, closeMenu, "floating");

  const actionableIndices = React.useMemo(
    () =>
      items
        .map((item, idx) =>
          item.type !== "separator" && item.type !== "label" && !item.disabled ? idx : -1
        )
        .filter((idx) => idx >= 0),
    [items]
  );

  useIsomorphicLayoutEffect(() => {
    if (!cursor) {
      setClampedPos((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    const updatePosition = () => {
      const menuEl = menuRef.current;
      if (!menuEl || typeof window === "undefined") return;
      const mr = menuEl.getBoundingClientRect();
      const menuW = mr.width || 196;
      const menuH = mr.height || 180;
      const pad = 8;

      let originLeft = 0;
      let originTop = 0;
      let boundLeft = 0;
      let boundTop = 0;
      let boundRight = window.innerWidth;
      let boundBottom = window.innerHeight;

      const probe = menuEl
        .closest<HTMLElement>("[data-tone-portal-layer]")
        ?.querySelector<HTMLElement>("[data-tone-origin-probe]");
      if (probe) {
        const pr = probe.getBoundingClientRect();
        originLeft = pr.left;
        originTop = pr.top;
        if (Math.abs(originLeft) > 0.5 || Math.abs(originTop) > 0.5) {
          const host = probe.closest<HTMLElement>("[data-tn-brand]") ?? probe.parentElement;
          if (host) {
            const hr = host.getBoundingClientRect();
            boundLeft = Math.max(0, hr.left);
            boundTop = Math.max(0, hr.top);
            boundRight = Math.min(window.innerWidth, hr.right);
            boundBottom = Math.min(window.innerHeight, hr.bottom);
          }
        }
      }

      let vpLeft = cursor.x;
      let vpTop = cursor.y;
      if (vpLeft + menuW > boundRight - pad) vpLeft = Math.max(boundLeft + pad, cursor.x - menuW);
      if (vpTop + menuH > boundBottom - pad) vpTop = Math.max(boundTop + pad, cursor.y - menuH);
      vpLeft = Math.min(Math.max(vpLeft, boundLeft + pad), Math.max(boundLeft + pad, boundRight - pad - menuW));
      vpTop = Math.min(Math.max(vpTop, boundTop + pad), Math.max(boundTop + pad, boundBottom - pad - menuH));

      setClampedPos({
        left: Math.round((vpLeft - originLeft) * 10) / 10,
        top: Math.round((vpTop - originTop) * 10) / 10,
        ready: true,
      });
    };

    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    return () => window.cancelAnimationFrame(raf);
  }, [cursor]);

  React.useEffect(() => {
    if (!isOpen) {
      setHoveredIdx(null);
      return;
    }
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current?.contains(e.target as Node)) return;
      setCursor(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (actionableIndices.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHoveredIdx((curr) => {
          const pos = curr !== null ? actionableIndices.indexOf(curr) : -1;
          const next = actionableIndices[(pos + 1) % actionableIndices.length]!;
          itemRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHoveredIdx((curr) => {
          const pos = curr !== null ? actionableIndices.indexOf(curr) : 0;
          const next =
            actionableIndices[(pos - 1 + actionableIndices.length) % actionableIndices.length]!;
          itemRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "Home") {
        e.preventDefault();
        const first = actionableIndices[0]!;
        setHoveredIdx(first);
        itemRefs.current[first]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        const last = actionableIndices[actionableIndices.length - 1]!;
        setHoveredIdx(last);
        itemRefs.current[last]?.focus();
      }
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("scroll", closeMenu, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("scroll", closeMenu, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, actionableIndices, closeMenu]);

  return (
    <div
      ref={areaRef}
      onContextMenu={(e) => {
        e.preventDefault();
        setCursor({ x: e.clientX, y: e.clientY });
      }}
      className={toneCn("relative", className)}
    >
      {children}
      <TonePortal anchorRef={areaRef}>
        <AnimatePresence>
          {isOpen && (
            <div
              ref={menuRef}
              style={{
                position: "fixed",
                left: clampedPos.left,
                top: clampedPos.top,
                visibility: clampedPos.ready ? "visible" : "hidden",
                zIndex,
              }}
            >
              <motion.div
                key="tone-ctx-menu"
                role="menu"
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: "blur(4px)" }}
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }
                }
                exit={
                  reduced
                    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        filter: "blur(3px)",
                        transition: { duration: 0.11, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                onMouseDown={(e) => e.stopPropagation()}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ fontFamily: "var(--tone-font-sans)", transformOrigin: "top left" }}
                className="tone-chrome-glass min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1"
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                <LayoutGroup id={ctxId}>
                  {items.map((item, idx) => {
                    if (item.type === "separator") {
                      return (
                        <div
                          key={`sep-${idx}`}
                          role="separator"
                          className="my-1 h-px bg-[var(--tone-border)]"
                        />
                      );
                    }
                    if (item.type === "label") {
                      return (
                        <div
                          key={`lbl-${idx}`}
                          className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
                        >
                          {item.label}
                        </div>
                      );
                    }
                    const hovered = hoveredIdx === idx && !item.disabled;
                    return (
                      <button
                        key={item.id ?? `c-${idx}`}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => {
                          if (item.disabled) return;
                          item.onSelect?.();
                          setCursor(null);
                        }}
                        className={toneCn(
                          "tone-focus relative flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)]",
                          item.destructive ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-ink)]",
                          item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                        )}
                      >
                        {hovered && (
                          <motion.span
                            layoutId={`${ctxId}-hover`}
                            transition={TONE_SPRING_SNAPPY}
                            className={`pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] ${
                              item.destructive
                                ? "bg-[var(--tone-danger-soft)]"
                                : "bg-[var(--tone-bg-hover)]"
                            }`}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
                          <span>{item.label}</span>
                        </span>
                        {item.shortcut && (
                          <span className="relative z-10">
                            <ToneKbd>{item.shortcut}</ToneKbd>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </LayoutGroup>
                </ToneGlassSurfaceContext.Provider>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>
    </div>
  );
}

/* ==========================================================================
 * 6. Default Export: Lazy Component Workbench (Extracted to ./showcase.tsx)
 * ========================================================================== */

const LazyToneShowcase = React.lazy(() => import("./showcase"));

export default function TonePrimitives(props: { locale?: "zh" | "en" }) {
  return (
    <React.Suspense
      fallback={
        <div
          className="min-h-dvh p-8 text-sm"
          style={{ backgroundColor: "var(--tone-bg)", color: "var(--tone-ink-muted)" }}
        >
          加载 Tone UI 组件库...
        </div>
      }
    >
      <LazyToneShowcase {...props} />
    </React.Suspense>
  );
}
