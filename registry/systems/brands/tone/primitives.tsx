"use client";

// Assembled deterministically from ./modules/* by scripts/build-registry.ts.
// Edit source files under registry/systems/brands/tone/modules/ and run `pnpm run build:registry`.

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Field as BaseField } from "@base-ui/react/field";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { Form as BaseForm } from "@base-ui/react/form";
import { Menu, Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Copy,
  CornerDownLeft,
  Eye,
  EyeOff,
  FileCode2,
  FileQuestion,
  FileText,
  Inbox,
  Info,
  Loader2,
  Minus,
  MoreHorizontal,
  MoveHorizontal,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Square,
  Terminal,
  WifiOff,
  WrapText,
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

/** Standard shadcn/ui alias for `toneCn`. */
export const cn = toneCn;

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

export type ToneSoundKind = "tick" | "toggle-on" | "toggle-off" | "confirm" | "error" | "pop";

export interface ToneSoundOptions {
  /** Override global opt-in flag for an explicit user-triggered preview. */
  force?: boolean;
  /** Scalar volume multiplier (0..1, default 1; peak gain stays softly clamped). */
  volume?: number;
}

let toneSoundEnabled = false;
let toneAudioCtx: AudioContext | null = null;

/** Returns whether optional Tone UI Web Audio micro-acoustics are enabled (default `false`). */
export function isToneSoundEnabled(): boolean {
  return toneSoundEnabled;
}

/** Globally toggles Tone UI Web Audio micro-acoustics (strict opt-in; default `false`). */
export function setToneSoundEnabled(enabled: boolean): void {
  toneSoundEnabled = Boolean(enabled);
}

const TONE_SOUND_PROFILES: Record<
  ToneSoundKind,
  readonly [startHz: number, endHz: number, durSec: number, gain: number, wave: OscillatorType]
> = {
  tick: [1200, 620, 0.009, 0.032, "sine"],
  "toggle-on": [680, 1040, 0.014, 0.036, "sine"],
  "toggle-off": [880, 540, 0.014, 0.032, "sine"],
  confirm: [740, 1110, 0.022, 0.038, "triangle"],
  error: [260, 165, 0.024, 0.042, "triangle"],
  pop: [480, 780, 0.012, 0.034, "sine"],
};

/**
 * Zero-asset Web Audio micro-acoustic cue (8–24ms low-saturation synthesis).
 * SSR-safe, silent by default until `setToneSoundEnabled(true)`, and respects `prefers-reduced-motion`.
 */
export function triggerToneSound(
  kind: ToneSoundKind = "tick",
  options?: ToneSoundOptions
): boolean {
  if (!options?.force && !toneSoundEnabled) return false;
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;

  const vol = Math.max(0, Math.min(1, options?.volume ?? 1));
  if (vol <= 0) return false;

  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return false;

    if (!toneAudioCtx || toneAudioCtx.state === "closed") {
      toneAudioCtx = new AudioCtor();
    }
    const ctx = toneAudioCtx;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const [startHz, endHz, dur, baseGain, wave] = TONE_SOUND_PROFILES[kind];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const peak = Math.min(0.08, baseGain * vol);

    osc.type = wave;
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), now + dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.004);
    return true;
  } catch {
    return false;
  }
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

/** Damped fluid spring calibrated for ToneFluidTray height morphs and ToneDynamicPill capsules. */
export const TONE_SPRING_FLUID: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const TONE_ENTER_TRANSITION: Transition = {
  duration: 0.2,
  ease: TONE_EASE_OUT,
};

export const TONE_EXIT_TRANSITION: Transition = {
  duration: 0.13,
  ease: TONE_EASE_OUT,
};

export const TONE_REDUCED_TRANSITION: Transition = {
  duration: 0.12,
  ease: "easeOut",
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

export const TONE_GLASS_CLARITY_STOPS: ReadonlyArray<ToneGlassOptics & { id: ToneGlassClarity }> = [
  { id: "clear", clarity: "clear", frost: 0, blurPx: 6, barBlurPx: 14, svgBlur: 0.5, refractionScale: 24, dispersionPx: 2.2, saturate: 2.0, tintPercent: 22, barTintPercent: 48, sheenPercent: 34 },
  { id: "regular", clarity: "regular", frost: 33, blurPx: 14, barBlurPx: 22, svgBlur: 1.5, refractionScale: 18, dispersionPx: 1.3, saturate: 1.88, tintPercent: 44, barTintPercent: 74, sheenPercent: 44 },
  { id: "frosted", clarity: "frosted", frost: 67, blurPx: 24, barBlurPx: 28, svgBlur: 4.0, refractionScale: 10, dispersionPx: 0.5, saturate: 1.65, tintPercent: 68, barTintPercent: 84, sheenPercent: 54 },
  { id: "tinted", clarity: "tinted", frost: 100, blurPx: 34, barBlurPx: 38, svgBlur: 7.2, refractionScale: 4, dispersionPx: 0, saturate: 1.35, tintPercent: 86, barTintPercent: 92, sheenPercent: 64 },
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
  clear: { scale: 24, blur: 0.6, dispersion: 2.4, sat: "1.95" },
  regular: { scale: 18, blur: 1.6, dispersion: 1.4, sat: "1.88" },
  elevated: { scale: 12, blur: 2.6, dispersion: 0.5, sat: "1.7" },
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
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [effectiveEnabled, ref, shapeKey]);

  React.useEffect(() => {
    if (!effectiveEnabled || box.w < 18 || box.h < 18) {
      setDispUrl(null);
      return;
    }
    setDispUrl(buildToneSnellMap(box.w, box.h, box.r, bezelWidth, box.squircle));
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
    "--tone-bg-popover": "#141418",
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
    xs: { box: "h-6 w-6", text: "text-[length:var(--tone-text-2xs)]", dot: "h-1.5 w-1.5 bottom-0 right-0" },
    sm: { box: "h-7 w-7", text: "text-[length:var(--tone-text-xs)]", dot: "h-2 w-2 bottom-0 right-0" },
    md: { box: "h-8 w-8", text: "text-[length:var(--tone-text-xs)] tracking-[-0.02em]", dot: "h-2 w-2 bottom-0 right-0" },
    lg: {
      box: "h-10 w-10",
      text: "text-[length:var(--tone-text-caption)] tracking-[-0.02em]",
      dot: "h-2.5 w-2.5 bottom-[1px] right-[1px]",
    },
    xl: {
      box: "h-12 w-12",
      text: "text-[length:var(--tone-text-base)] tracking-[-0.02em]",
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
    xs: "h-6 w-6 text-[length:var(--tone-text-2xs)]",
    sm: "h-7 w-7 text-[length:var(--tone-text-xs)]",
    md: "h-8 w-8 text-[length:var(--tone-text-xs)]",
    lg: "h-10 w-10 text-[length:var(--tone-text-sm)]",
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

const ToneLocaleContext = React.createContext<"zh" | "en">("zh");

/**
 * Provides default UI locale (`"zh"` or `"en"`) to all Tone UI primitives.
 * Explicit component `locale` props always take precedence over this provider.
 */
export function ToneLocaleProvider({
  locale = "zh",
  children,
}: {
  locale?: "zh" | "en";
  children: React.ReactNode;
}) {
  return <ToneLocaleContext.Provider value={locale}>{children}</ToneLocaleContext.Provider>;
}

/**
 * Reads the active Tone UI locale from `ToneLocaleProvider` (defaults to `"zh"`),
 * with optional explicit prop override.
 */
export function useToneLocale(override?: "zh" | "en"): "zh" | "en" {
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

const TONE_INHERITED_DATA_ATTRS = [
  "data-tone-font-size",
  "data-density",
  "data-tone-density",
  "data-tone-accent",
  "data-tone-radius",
  "data-tone-surface",
  "data-tone-glass-clarity",
  "data-tone-motion",
  "data-tone-mode",
] as const;

const TONE_SCOPE_ROOT_DATA_ATTRS = [
  "data-tn-brand",
  "data-tn-mode",
  "data-theme",
  "data-mode",
  "data-tone-mode",
] as const;

const TONE_SCOPE_ROOT_CLASSES = ["dark", "tn-prose-cjk"] as const;

interface ToneInheritedThemeState {
  attrs: Record<string, string>;
  inlineVars: Record<string, string>;
  scopeAttrs: Record<string, string>;
  scopeClassName: string;
}

function isSameStringRecord(a: Record<string, string>, b: Record<string, string>): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (a[key] !== b[key]) return false;
  }
  return true;
}

function collectInheritedThemeState(
  source: HTMLElement | null,
  target?: HTMLElement | null
): ToneInheritedThemeState {
  const attrs: Record<string, string> = {};
  const inlineVars: Record<string, string> = {};
  const scopeAttrs: Record<string, string> = {};
  const scopeClasses = new Set<string>();
  if (!source) return { attrs, inlineVars, scopeAttrs, scopeClassName: "" };

  let el: HTMLElement | null = source;
  let explicitLightScope = false;
  while (el && el !== document.body && el !== document.documentElement) {
    for (const attr of TONE_INHERITED_DATA_ATTRS) {
      if (!(attr in attrs)) {
        const val = el.getAttribute(attr);
        if (val !== null) attrs[attr] = val;
      }
    }
    if (!target || !el.contains(target)) {
      for (const attr of TONE_SCOPE_ROOT_DATA_ATTRS) {
        if (!(attr in scopeAttrs)) {
          const val = el.getAttribute(attr);
          if (val !== null) {
            scopeAttrs[attr] = val;
            if (
              (attr === "data-theme" || attr === "data-tone-mode" || attr === "data-tn-mode") &&
              val === "light"
            ) {
              explicitLightScope = true;
            }
          }
        }
      }
      for (const cls of TONE_SCOPE_ROOT_CLASSES) {
        if (cls === "dark" && explicitLightScope) continue;
        if (el.classList.contains(cls)) scopeClasses.add(cls);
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
  return {
    attrs,
    inlineVars,
    scopeAttrs,
    scopeClassName: Array.from(scopeClasses).join(" "),
  };
}

function resolvePortalContainer(
  explicit?: HTMLElement | null,
  ctx?: HTMLElement | null,
  anchor?: HTMLElement | null,
  viewport = false
): HTMLElement | null {
  if (typeof document === "undefined") return null;
  if (explicit) return explicit;
  if (ctx) return ctx;
  if (viewport) return document.body;
  if (anchor) {
    const customRoot = anchor.closest<HTMLElement>("[data-tone-portal-root]");
    if (customRoot) return customRoot;
    const brandRoot = anchor.closest<HTMLElement>("[data-tn-brand]");
    if (brandRoot) return brandRoot;
  }
  return document.body;
}

export const TonePortalContext = React.createContext<HTMLElement | null>(null);
const TonePortalInlineContext = React.createContext<boolean>(false);
export const TonePortalOriginContext =
  React.createContext<React.RefObject<HTMLSpanElement | null> | null>(null);

/**
 * Optional portal root provider for custom shadow roots, micro-frontends, SSR tests, or ToneNote previews.
 */
export function TonePortalProvider({
  container = null,
  inline = false,
  children,
}: {
  container?: HTMLElement | null;
  inline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <TonePortalContext.Provider value={container}>
      <TonePortalInlineContext.Provider value={inline}>
        {children}
      </TonePortalInlineContext.Provider>
    </TonePortalContext.Provider>
  );
}

/**
 * Resolves Base UI portal container (`TonePortalProvider ?? closest('[data-tone-portal-root]') ?? closest('[data-tn-brand]') ?? document.body`)
 * and captures inherited Tone theme attributes/variables for scoped previews.
 */
export function useToneBasePortal(anchorRef?: React.RefObject<HTMLElement | null>) {
  const ctxContainer = React.useContext(TonePortalContext);
  const inlineCtx = React.useContext(TonePortalInlineContext);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const [resolved, setResolved] = React.useState<{
    container: HTMLElement | null;
    attrs: Record<string, string>;
    inlineVars: Record<string, string>;
    className: string;
  }>({ container: null, attrs: {}, inlineVars: {}, className: "" });

  useIsomorphicLayoutEffect(() => {
    const source = anchorRef?.current ?? probeRef.current;
    const sync = () => {
      const container = resolvePortalContainer(undefined, ctxContainer, source);
      const inherited = collectInheritedThemeState(source, container);
      const mergedAttrs: Record<string, string> = {
        ...inherited.scopeAttrs,
        ...inherited.attrs,
      };
      setResolved((prev) =>
        prev.container === container &&
        prev.className === inherited.scopeClassName &&
        isSameStringRecord(prev.attrs, mergedAttrs) &&
        isSameStringRecord(prev.inlineVars, inherited.inlineVars)
          ? prev
          : {
              container,
              attrs: mergedAttrs,
              inlineVars: inherited.inlineVars,
              className: inherited.scopeClassName,
            }
      );
    };
    sync();

    if (typeof MutationObserver === "undefined" || !source) return;
    const observed: HTMLElement[] = [];
    let el: HTMLElement | null = source;
    while (el && el !== document.body && el !== document.documentElement) {
      observed.push(el);
      if (el.hasAttribute("data-tn-brand")) break;
      el = el.parentElement;
    }
    observed.push(document.body, document.documentElement);

    const observer = new MutationObserver(sync);
    const attrFilter = [
      ...TONE_INHERITED_DATA_ATTRS,
      ...TONE_SCOPE_ROOT_DATA_ATTRS,
      "class",
      "style",
    ];
    for (const node of observed) {
      observer.observe(node, { attributes: true, attributeFilter: attrFilter });
    }
    return () => observer.disconnect();
  }, [ctxContainer, anchorRef]);

  return {
    probeRef,
    container: resolved.container,
    attrs: resolved.attrs,
    inlineVars: resolved.inlineVars,
    className: resolved.className,
    isInline: typeof document === "undefined" || inlineCtx,
  };
}

export function resolveBaseUiButtonTrigger(node: React.ReactNode): {
  render: React.ReactElement;
  nativeButton: boolean;
  children?: React.ReactNode;
} {
  if (React.isValidElement(node)) {
    const isNativeBtn =
      node.type === "button" ||
      (typeof node.type === "object" &&
        node.type !== null &&
        (node.type as { displayName?: string }).displayName === "ToneButton");
    return { render: node, nativeButton: isNativeBtn };
  }
  return { render: <span className="inline-flex" />, nativeButton: false, children: node };
}

/**
 * Scope-aware portal primitive: mounts into `container ?? TonePortalProvider ?? closest('[data-tn-brand]') ?? document.body`
 * (or directly onto `document.body` when `viewport` is true so full-viewport fixed overlays escape
 * ancestor `transform` / `contain` containing blocks while mirroring `[data-tn-brand]`, `[data-tn-mode]`,
 * `.dark`, and `[data-tone-*]` scope state via nested `display: contents` wrappers).
 */
export function TonePortal({
  children,
  anchorRef,
  container,
  viewport = false,
}: {
  children: React.ReactNode;
  anchorRef?: React.RefObject<HTMLElement | null>;
  container?: HTMLElement | null;
  viewport?: boolean;
}) {
  const ctxContainer = React.useContext(TonePortalContext);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const originProbeRef = React.useRef<HTMLSpanElement | null>(null);
  const [resolved, setResolved] = React.useState<{
    target: HTMLElement | null;
    attrs: Record<string, string>;
    inlineVars: Record<string, string>;
    scopeAttrs: Record<string, string>;
    scopeClassName: string;
  }>({ target: null, attrs: {}, inlineVars: {}, scopeAttrs: {}, scopeClassName: "" });

  useIsomorphicLayoutEffect(() => {
    const source = anchorRef?.current ?? probeRef.current;
    const sync = () => {
      const target = resolvePortalContainer(container, ctxContainer, source, viewport);
      const inherited = collectInheritedThemeState(source, target);
      setResolved((prev) =>
        prev.target === target &&
        prev.scopeClassName === inherited.scopeClassName &&
        isSameStringRecord(prev.attrs, inherited.attrs) &&
        isSameStringRecord(prev.inlineVars, inherited.inlineVars) &&
        isSameStringRecord(prev.scopeAttrs, inherited.scopeAttrs)
          ? prev
          : {
              target,
              attrs: inherited.attrs,
              inlineVars: inherited.inlineVars,
              scopeAttrs: inherited.scopeAttrs,
              scopeClassName: inherited.scopeClassName,
            }
      );
    };
    sync();

    if (typeof MutationObserver === "undefined" || !source) return;
    const observed: HTMLElement[] = [];
    let el: HTMLElement | null = source;
    while (el && el !== document.body && el !== document.documentElement) {
      observed.push(el);
      if (el.hasAttribute("data-tn-brand")) break;
      el = el.parentElement;
    }
    observed.push(document.body, document.documentElement);

    const observer = new MutationObserver(sync);
    const attrFilter = [
      ...TONE_INHERITED_DATA_ATTRS,
      ...TONE_SCOPE_ROOT_DATA_ATTRS,
      "class",
      "style",
    ];
    for (const node of observed) {
      observer.observe(node, { attributes: true, attributeFilter: attrFilter });
    }
    return () => observer.disconnect();
  }, [container, ctxContainer, anchorRef, viewport]);

  const hasScopeMirror =
    Object.keys(resolved.scopeAttrs).length > 0 || resolved.scopeClassName.length > 0;

  const layerNode = (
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
    </TonePortalOriginContext.Provider>
  );

  return (
    <>
      <span ref={probeRef} style={{ display: "none" }} aria-hidden="true" />
      {resolved.target
        ? createPortal(
            hasScopeMirror ? (
              <div
                data-tone-portal-scope="true"
                {...resolved.scopeAttrs}
                className={resolved.scopeClassName || undefined}
                style={{ display: "contents" }}
              >
                {layerNode}
              </div>
            ) : (
              layerNode
            ),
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
export const TONE_Z_MODAL_BASE = 50;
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

export function mergeRefs<T>(
  ...refs: ReadonlyArray<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

/**
 * Checks whether a keyboard event is part of an active IME composition session (CJK input safety).
 */
export function isImeComposing(
  e: React.KeyboardEvent<unknown> | KeyboardEvent
): boolean {
  const native = "nativeEvent" in e ? e.nativeEvent : e;
  return Boolean(native.isComposing || e.keyCode === 229);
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

export type ToneFormErrorsMap = Record<string, string | string[] | undefined>;

/**
 * Shared validation error map propagated from `ToneForm` down to `ToneField`, `ToneInput`, and `ToneTextarea`.
 */
export const ToneFormErrorsContext = React.createContext<ToneFormErrorsMap | undefined>(undefined);

export interface ToneFieldContextValue {
  id: string;
  controlId: string;
  name?: string;
  descriptionId?: string;
  errorId?: string;
  describedBy?: string;
  errorMessage: React.ReactNode | null;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
}

export const ToneFieldContext = React.createContext<ToneFieldContextValue | null>(null);

export function useToneFieldContext(): ToneFieldContextValue | null {
  return React.useContext(ToneFieldContext);
}

export function resolveToneFormError(
  errors: ToneFormErrorsMap | undefined,
  name?: string
): string | null {
  if (!errors || !name) return null;
  const entry = errors[name];
  if (typeof entry === "string" && entry.length > 0) return entry;
  if (Array.isArray(entry)) {
    const first = entry.find((item) => typeof item === "string" && item.length > 0);
    return first ?? null;
  }
  return null;
}

export function useToneFormError(name?: string): string | null {
  const errors = React.useContext(ToneFormErrorsContext);
  return resolveToneFormError(errors, name);
}

export interface ToneFieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optionalLabel?: string;
}

/**
 * Accessible form field label wired to `@base-ui/react/field` and `ToneFieldContext`.
 */
export const ToneFieldLabel = React.forwardRef<HTMLLabelElement, ToneFieldLabelProps>(
  function ToneFieldLabel(
    { required: requiredProp, optionalLabel, htmlFor, className = "", style, children, ...rest },
    ref
  ) {
    const field = useToneFieldContext();
    const isRequired = requiredProp ?? field?.required ?? false;
    const isDisabled = field?.disabled ?? false;

    return (
      <BaseField.Label
        ref={ref}
        htmlFor={htmlFor ?? field?.controlId}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "inline-flex items-center gap-1 text-[length:var(--tone-text-caption)] leading-snug font-medium text-[var(--tone-ink)] select-none",
          isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
        {...rest}
      >
        <span>{children}</span>
        {isRequired && (
          <span aria-hidden="true" className="text-[var(--tone-danger)]">
            *
          </span>
        )}
        {!isRequired && optionalLabel && (
          <span className="text-[length:var(--tone-text-xs)] font-normal text-[var(--tone-ink-faint)]">
            {optionalLabel}
          </span>
        )}
      </BaseField.Label>
    );
  }
);

ToneFieldLabel.displayName = "ToneFieldLabel";

export interface ToneFieldDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

/**
 * Concise helper description tied to a field control via `aria-describedby`.
 */
export const ToneFieldDescription = React.forwardRef<
  HTMLParagraphElement,
  ToneFieldDescriptionProps
>(function ToneFieldDescription({ id, className = "", style, children, ...rest }, ref) {
  const field = useToneFieldContext();
  return (
    <BaseField.Description
      ref={ref}
      id={id ?? field?.descriptionId}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]",
        className
      )}
      {...rest}
    >
      {children}
    </BaseField.Description>
  );
});

ToneFieldDescription.displayName = "ToneFieldDescription";

export interface ToneFieldErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Explicit error text; falls back to the nearest `ToneField` or `ToneForm` error for this field name. */
  message?: React.ReactNode | null;
  forceShow?: boolean;
}

/**
 * Accessible field validation alert wired to `@base-ui/react/field` and `ToneForm` errors.
 */
export const ToneFieldError = React.forwardRef<HTMLDivElement, ToneFieldErrorProps>(
  function ToneFieldError(
    { id, message, forceShow, className = "", style, children, ...rest },
    ref
  ) {
    const field = useToneFieldContext();
    const resolvedMessage = children ?? message ?? field?.errorMessage ?? null;
    const shouldForceShow = forceShow ?? Boolean(resolvedMessage);

    if (!resolvedMessage && !forceShow) {
      return (
        <BaseField.Error
          ref={ref}
          id={id ?? field?.errorId}
          role="alert"
          style={{ fontFamily: "var(--tone-font-sans)", ...style }}
          className={toneCn(
            "flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]",
            className
          )}
          {...rest}
        />
      );
    }

    return (
      <BaseField.Error
        ref={ref}
        id={id ?? field?.errorId}
        match={shouldForceShow}
        role="alert"
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]",
          className
        )}
        {...rest}
      >
        <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
        <span>{resolvedMessage}</span>
      </BaseField.Error>
    );
  }
);

ToneFieldError.displayName = "ToneFieldError";

export interface ToneFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name?: string;
  htmlFor?: string;
  controlId?: string;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode | boolean | null;
  required?: boolean;
  optionalLabel?: string;
  disabled?: boolean;
  invalid?: boolean;
  orientation?: "vertical" | "horizontal";
  children?: React.ReactNode;
}

/**
 * Accessible form field wrapper powered by `@base-ui/react/field`, binding labels, hints,
 * descriptions, and `ToneForm` validation errors cleanly to any nested Tone control.
 */
export const ToneField = React.forwardRef<HTMLDivElement, ToneFieldProps>(function ToneField(
  {
    name,
    htmlFor,
    controlId: controlIdProp,
    label,
    hint,
    description,
    error,
    required = false,
    optionalLabel,
    disabled = false,
    invalid: invalidProp,
    orientation = "vertical",
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  const autoId = React.useId();
  const childExplicitId =
    React.isValidElement(children) &&
    children.type !== React.Fragment &&
    typeof (children.props as Record<string, unknown>).id === "string"
      ? ((children.props as Record<string, unknown>).id as string)
      : undefined;
  const controlId = controlIdProp ?? htmlFor ?? childExplicitId ?? `tone-field-${autoId}`;
  const formError = useToneFormError(name);

  const explicitError =
    error !== undefined && error !== null && typeof error !== "boolean" ? error : null;
  const resolvedError = explicitError ?? (error === false ? null : formError);
  const isInvalid = Boolean(invalidProp ?? (Boolean(error) || Boolean(resolvedError)));

  const descriptionId = description ? `${controlId}-desc` : undefined;
  const errorId = resolvedError ? `${controlId}-err` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  const ctxValue = React.useMemo<ToneFieldContextValue>(
    () => ({
      id: controlId,
      controlId,
      name,
      descriptionId,
      errorId,
      describedBy,
      errorMessage: resolvedError,
      invalid: isInvalid,
      disabled,
      required,
    }),
    [controlId, name, descriptionId, errorId, describedBy, resolvedError, isInvalid, disabled, required]
  );

  // Enhance a single direct child control (e.g. ToneSelect, ToneCombobox, ToneDatePicker) with
  // id and ARIA links while letting composable multi-child fields (ToneFieldLabel + ToneInput + ToneFieldError) pass through untouched.
  const enhancedChildren = React.useMemo(() => {
    if (!React.isValidElement(children) || children.type === React.Fragment) return children;
    const childProps = children.props as Record<string, unknown>;
    const nextProps: Record<string, unknown> = {};
    if (childProps.id === undefined) nextProps.id = controlId;
    if (describedBy) {
      const existing =
        typeof childProps["aria-describedby"] === "string"
          ? childProps["aria-describedby"].trim()
          : "";
      if (!existing) {
        nextProps["aria-describedby"] = describedBy;
      } else {
        const merged = Array.from(
          new Set([...existing.split(/\s+/), ...describedBy.split(/\s+/)])
        ).join(" ");
        if (merged !== existing) nextProps["aria-describedby"] = merged;
      }
    }
    if (isInvalid && childProps["aria-invalid"] === undefined) {
      nextProps["aria-invalid"] = true;
    }
    if (required && childProps["aria-required"] === undefined) {
      nextProps["aria-required"] = true;
    }
    return Object.keys(nextProps).length > 0 ? React.cloneElement(children, nextProps) : children;
  }, [children, controlId, describedBy, isInvalid, required]);

  const showShorthandHeader =
    (label !== undefined && label !== null) || (hint !== undefined && hint !== null);
  const showShorthandError = Boolean(resolvedError) && (label !== undefined || explicitError !== null);

  return (
    <ToneFieldContext.Provider value={ctxValue}>
      <BaseField.Root
        ref={ref}
        name={name}
        disabled={disabled}
        invalid={isInvalid}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          orientation === "horizontal"
            ? "grid grid-cols-1 items-start gap-2 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-4"
            : "flex min-w-0 flex-col gap-1.5",
          className
        )}
        {...rest}
      >
        {showShorthandHeader && (
          <div
            className={toneCn(
              "flex items-baseline justify-between gap-2",
              orientation === "horizontal" && "sm:pt-2"
            )}
          >
            {label !== undefined && label !== null ? (
              <ToneFieldLabel required={required} optionalLabel={optionalLabel}>
                {label}
              </ToneFieldLabel>
            ) : (
              <span />
            )}
            {hint !== undefined && hint !== null && (
              <span className="shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                {hint}
              </span>
            )}
          </div>
        )}

        {orientation === "horizontal" ? (
          <div className="flex min-w-0 flex-col gap-1.5">
            {enhancedChildren}
            {description !== undefined && description !== null && (
              <ToneFieldDescription>{description}</ToneFieldDescription>
            )}
            {showShorthandError && <ToneFieldError message={resolvedError} />}
          </div>
        ) : (
          <>
            {enhancedChildren}
            {description !== undefined && description !== null && (
              <ToneFieldDescription>{description}</ToneFieldDescription>
            )}
            {showShorthandError && <ToneFieldError message={resolvedError} />}
          </>
        )}
      </BaseField.Root>
    </ToneFieldContext.Provider>
  );
});

ToneField.displayName = "ToneField";

export const Field = ToneField;
export const FieldLabel = ToneFieldLabel;
export const FieldDescription = ToneFieldDescription;
export const FieldError = ToneFieldError;
export type FieldProps = ToneFieldProps;
export type FieldLabelProps = ToneFieldLabelProps;
export type FieldDescriptionProps = ToneFieldDescriptionProps;
export type FieldErrorProps = ToneFieldErrorProps;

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
export type ToneButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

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
    sm: "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h-md)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-sm)]",
  };

  const variantClass: Record<
    "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "glass",
    string
  > = {
    primary:
      "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] border-transparent shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] hover:shadow-[var(--tone-shadow-sm)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
    secondary:
      "bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] border-transparent hover:bg-[var(--tone-secondary-hover)]",
    outline:
      "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] border-[var(--tone-border-control)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)] hover:border-[var(--tone-border-hover)]",
    ghost:
      "bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
    destructive:
      "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] border-transparent shadow-[var(--tone-shadow-xs)] hover:bg-[color-mix(in_srgb,var(--tone-danger-solid)_88%,black)] active:bg-[color-mix(in_srgb,var(--tone-danger-solid)_78%,black)]",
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
      {loading && <Loader2 size={14} strokeWidth={1.5} absoluteStrokeWidth className="tone-spinner shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
});


ToneButton.displayName = "ToneButton";

export const Button = ToneButton;
export type ButtonVariant = ToneButtonVariant;
export type ButtonSize = ToneButtonSize;
export type ButtonProps = ToneButtonProps;

export type ToneBadgeTone =
  | "neutral"
  | "default"
  | "secondary"
  | "outline"
  | "accent"
  | "seal"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

export type ToneBadgeVariant = "pill" | "plain" | "soft" | "outline" | "solid";

export interface ToneBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ToneBadgeTone;
  variant?: ToneBadgeVariant;
  dot?: boolean;
}

const BADGE_CLASS_MAP: Record<
  ToneBadgeTone,
  {
    soft: string;
    solid: string;
    outline: string;
    dot: string;
    solidDot: string;
    outlineDot: string;
  }
> = {
  default: {
    soft: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink)]",
    dot: "bg-[var(--tone-ink-on-primary)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  neutral: {
    soft: "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink-secondary)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  secondary: {
    soft: "border-transparent bg-[var(--tone-secondary)] text-[var(--tone-ink-secondary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink-secondary)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  outline: {
    soft: "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  accent: {
    soft: "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
    solid: "border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]",
    outline: "border-[var(--tone-accent-border)] bg-transparent text-[var(--tone-accent-ink)]",
    dot: "bg-[var(--tone-accent)]",
    solidDot: "bg-[var(--tone-ink-on-accent)]",
    outlineDot: "bg-[var(--tone-accent)]",
  },
  seal: {
    soft: "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
    solid: "border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]",
    outline: "border-[var(--tone-accent-border)] bg-transparent text-[var(--tone-accent-ink)]",
    dot: "bg-[var(--tone-accent)]",
    solidDot: "bg-[var(--tone-ink-on-accent)]",
    outlineDot: "bg-[var(--tone-accent)]",
  },
  info: {
    soft: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] text-[var(--tone-info-ink)]",
    solid: "border-transparent bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
    outline: "border-[var(--tone-info-border)] bg-transparent text-[var(--tone-info-ink)]",
    dot: "bg-[var(--tone-info)]",
    solidDot: "bg-[var(--tone-ink-on-info)]",
    outlineDot: "bg-[var(--tone-info)]",
  },
  success: {
    soft: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
    solid: "border-transparent bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
    outline: "border-[var(--tone-success-border)] bg-transparent text-[var(--tone-success-ink)]",
    dot: "bg-[var(--tone-success)]",
    solidDot: "bg-[var(--tone-ink-on-success)]",
    outlineDot: "bg-[var(--tone-success)]",
  },
  warning: {
    soft: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]",
    solid: "border-transparent bg-[var(--tone-warning-solid)] text-[var(--tone-ink-on-warning)]",
    outline: "border-[var(--tone-warning-border)] bg-transparent text-[var(--tone-warning-ink)]",
    dot: "bg-[var(--tone-warning)]",
    solidDot: "bg-[var(--tone-ink-on-warning)]",
    outlineDot: "bg-[var(--tone-warning)]",
  },
  danger: {
    soft: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
    solid: "border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    outline: "border-[var(--tone-danger-border)] bg-transparent text-[var(--tone-danger-ink)]",
    dot: "bg-[var(--tone-danger)]",
    solidDot: "bg-[var(--tone-ink-on-danger)]",
    outlineDot: "bg-[var(--tone-danger)]",
  },
  destructive: {
    soft: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
    solid: "border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    outline: "border-[var(--tone-danger-border)] bg-transparent text-[var(--tone-danger-ink)]",
    dot: "bg-[var(--tone-danger)]",
    solidDot: "bg-[var(--tone-ink-on-danger)]",
    outlineDot: "bg-[var(--tone-danger)]",
  },
  ai: {
    soft: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)] text-[var(--tone-ai-ink)]",
    solid: "border-transparent bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]",
    outline: "border-[var(--tone-ai-border)] bg-transparent text-[var(--tone-ai-ink)]",
    dot: "bg-[var(--tone-ai)]",
    solidDot: "bg-[var(--tone-ink-on-ai)]",
    outlineDot: "bg-[var(--tone-ai)]",
  },
};

export const ToneBadge = React.forwardRef<HTMLSpanElement, ToneBadgeProps>(function ToneBadge(
  {
    tone = "neutral",
    variant = "pill",
    dot = false,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  const pal = BADGE_CLASS_MAP[tone] ?? BADGE_CLASS_MAP.neutral;
  const isDangerText = !dot && (tone === "danger" || tone === "destructive");

  if (variant === "plain") {
    return (
      <span
        ref={ref}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-tabular inline-flex items-center gap-2 text-[length:var(--tone-text-caption)] leading-4 font-medium whitespace-nowrap",
          isDangerText ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-ink)]",
          className
        )}
        {...rest}
      >
        {dot && (
          <span
            aria-hidden="true"
            className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", pal.dot)}
          />
        )}
        {children}
      </span>
    );
  }

  const surfaceClass =
    variant === "solid" ? pal.solid : variant === "outline" ? pal.outline : pal.soft;
  const dotClass =
    variant === "solid" ? pal.solidDot : variant === "outline" ? pal.outlineDot : pal.dot;
  const radiusClass =
    variant === "pill" ? "rounded-full px-2.5" : "rounded-[var(--tone-radius-sm)] px-2";

  return (
    <span
      ref={ref}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "tone-tabular inline-flex items-center gap-1.5 border py-0.5 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap",
        radiusClass,
        surfaceClass,
        className
      )}
      {...rest}
    >
      {dot && (
        <span aria-hidden="true" className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", dotClass)} />
      )}
      {children}
    </span>
  );
});

ToneBadge.displayName = "ToneBadge";

export const Badge = ToneBadge;
export type BadgeTone = ToneBadgeTone;
export type BadgeVariant = ToneBadgeVariant;
export type BadgeProps = ToneBadgeProps;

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
      style={style}
      className={toneCn(
        "min-w-0 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] text-[var(--tone-ink)]",
        elevated
          ? "bg-[var(--tone-bg-elevated)] shadow-[var(--tone-specular-top),var(--tone-shadow-md)]"
          : "bg-[var(--tone-bg-card)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]",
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

export const Card = ToneCard;
export const CardHeader = ToneCardHeader;
export const CardTitle = ToneCardTitle;
export const CardContent = ToneCardContent;
export const CardFooter = ToneCardFooter;

export interface ToneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
  startAdornment?: React.ReactNode;
  trailing?: React.ReactNode;
  endAdornment?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  togglePassword?: boolean;
  error?: string | boolean | null;
  locale?: "zh" | "en";
  wrapperClassName?: string;
}

export const ToneInput = React.forwardRef<HTMLInputElement, ToneInputProps>(function ToneInput(
  {
    leadingIcon,
    startAdornment,
    trailing,
    endAdornment,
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
  const fieldCtx = useToneFieldContext();
  const resolvedName = rest.name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const [showPwd, setShowPwd] = React.useState(false);
  const [uncontrolledText, setUncontrolledText] = React.useState(
    defaultValue !== undefined ? String(defaultValue) : ""
  );
  const innerRef = React.useRef<HTMLInputElement | null>(null);
  const trailingRef = React.useRef<HTMLSpanElement | null>(null);
  const [measuredTrailingPx, setMeasuredTrailingPx] = React.useState<number | null>(null);
  const errorId = React.useId();

  const resolvedLeading = leadingIcon ?? startAdornment;
  const resolvedTrailing = trailing ?? endAdornment;
  const isControlled = value !== undefined;
  const currentValueStr = isControlled ? String(value) : uncontrolledText;
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const effectiveDisabled = Boolean(rest.disabled ?? fieldCtx?.disabled);
  const effectiveRequired = Boolean(rest.required ?? fieldCtx?.required);
  const effectiveId = rest.id ?? fieldCtx?.controlId;
  const inheritedError = fieldCtx ? null : formError;
  const hasError =
    Boolean(error) ||
    isAriaInvalid ||
    Boolean(fieldCtx?.invalid) ||
    Boolean(inheritedError);
  const errorMessage =
    typeof error === "string" && error.length > 0
      ? error
      : error === false
        ? null
        : inheritedError;
  const effectiveType = togglePassword ? (showPwd ? "text" : "password") : type;
  const canClear =
    clearable && !effectiveDisabled && currentValueStr.length > 0 && (Boolean(onClear) || !isControlled);

  const describedBy =
    [
      ariaDescribedbyProp,
      fieldCtx?.descriptionId,
      fieldCtx?.errorId,
      errorMessage ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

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
    (canClear ? 1 : 0) + (togglePassword ? 1 : 0) + (resolvedTrailing ? 1 : 0);

  useIsomorphicLayoutEffect(() => {
    const el = trailingRef.current;
    if (!el || trailingSlotCount === 0) {
      setMeasuredTrailingPx(null);
      return;
    }
    const update = () => {
      const width = Math.ceil(el.getBoundingClientRect().width);
      setMeasuredTrailingPx(width > 0 ? width + 16 : null);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [trailingSlotCount, canClear, togglePassword, Boolean(resolvedTrailing)]);

  const fallbackPaddingRightClass =
    trailingSlotCount === 0
      ? resolvedLeading
        ? "pr-3"
        : ""
      : resolvedTrailing && (canClear || togglePassword)
        ? "pr-24"
        : trailingSlotCount >= 2
          ? "pr-16"
          : resolvedTrailing
            ? "pr-14"
            : "pr-9";

  return (
    <div data-tone-input-root="" className={toneCn("w-full min-w-0 space-y-1", wrapperClassName)}>
      <div className="relative flex h-full items-center">
        {resolvedLeading && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 inline-flex items-center text-[var(--tone-ink-faint)]"
          >
            {resolvedLeading}
          </span>
        )}
        <input
          {...rest}
          ref={mergeRefs(innerRef, ref)}
          id={effectiveId}
          name={resolvedName}
          disabled={effectiveDisabled}
          required={effectiveRequired}
          type={effectiveType}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={describedBy}
          style={{
            fontFamily: "var(--tone-font-sans)",
            ...(measuredTrailingPx !== null ? { paddingRight: `${measuredTrailingPx}px` } : {}),
            ...style,
          }}
          className={toneCn(
            "tone-focus h-[var(--tone-control-h-md)] w-full min-w-0 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-[16px] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] sm:text-[length:var(--tone-text-caption)]",
            "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
            resolvedLeading ? "pl-8" : "px-3",
            fallbackPaddingRightClass,
            className
          )}
        />
        {trailingSlotCount > 0 && (
          <span
            ref={trailingRef}
            className="absolute right-2 inline-flex shrink-0 items-center gap-1.5"
          >
            {canClear && (
              <button
                type="button"
                onClick={handleClear}
                aria-label={isZh ? "清除" : "Clear"}
                className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={13} strokeWidth={1.5} absoluteStrokeWidth />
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
                  <EyeOff size={13} strokeWidth={1.5} absoluteStrokeWidth />
                ) : (
                  <Eye size={13} strokeWidth={1.5} absoluteStrokeWidth />
                )}
              </button>
            )}
            {resolvedTrailing}
          </span>
        )}
      </div>
      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
});

export const Input = ToneInput;
export type InputProps = ToneInputProps;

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
  const fieldCtx = useToneFieldContext();
  const resolvedName = rest.name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const [uncontrolledLen, setUncontrolledLen] = React.useState(
    defaultValue !== undefined ? String(defaultValue).length : 0
  );
  const errorId = React.useId();
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const effectiveDisabled = Boolean(rest.disabled ?? fieldCtx?.disabled);
  const effectiveRequired = Boolean(rest.required ?? fieldCtx?.required);
  const effectiveId = rest.id ?? fieldCtx?.controlId;
  const inheritedError = fieldCtx ? null : formError;
  const hasError =
    Boolean(error) ||
    isAriaInvalid ||
    Boolean(fieldCtx?.invalid) ||
    Boolean(inheritedError);
  const errorMessage =
    typeof error === "string" && error.length > 0
      ? error
      : error === false
        ? null
        : inheritedError;
  const length = value !== undefined ? String(value).length : uncontrolledLen;
  const describedBy =
    [
      ariaDescribedbyProp,
      fieldCtx?.descriptionId,
      fieldCtx?.errorId,
      errorMessage ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="w-full min-w-0 space-y-1">
      <textarea
        {...rest}
        ref={ref}
        id={effectiveId}
        name={resolvedName}
        disabled={effectiveDisabled}
        required={effectiveRequired}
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
          "tone-focus tone-field-autosize min-h-[84px] w-full min-w-0 resize-y rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-3 py-2 text-[16px] sm:text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
          "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
          className
        )}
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

export const Textarea = ToneTextarea;
export type TextareaProps = ToneTextareaProps;

export interface ToneSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  label?: React.ReactNode;
  decorative?: boolean;
}

export const ToneSeparator = React.forwardRef<HTMLDivElement, ToneSeparatorProps>(
  function ToneSeparator(
    { orientation = "horizontal", label, decorative = false, className = "", ...rest },
    ref
  ) {
    if (orientation === "horizontal" && label !== undefined) {
      return (
        <div
          ref={ref}
          role={decorative ? "none" : "separator"}
          aria-orientation={decorative ? undefined : "horizontal"}
          className={toneCn("flex w-full items-center gap-3", className)}
          {...rest}
        >
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border)]" />
          <span className="shrink-0 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
            {label}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border)]" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role={decorative ? "none" : "separator"}
        aria-orientation={decorative ? undefined : orientation}
        className={toneCn(
          orientation === "vertical"
            ? "h-full min-h-[16px] w-px shrink-0 bg-[var(--tone-border)]"
            : "h-px w-full shrink-0 bg-[var(--tone-border)]",
          className
        )}
        {...rest}
      />
    );
  }
);

ToneSeparator.displayName = "ToneSeparator";

export const Separator = ToneSeparator;
export type SeparatorProps = ToneSeparatorProps;

export interface ToneKbdProps extends React.HTMLAttributes<HTMLElement> {
  inverted?: boolean;
}

export const ToneKbd = React.forwardRef<HTMLElement, ToneKbdProps>(function ToneKbd(
  { children, inverted = false, className = "", style, ...rest },
  ref
) {
  return (
    <kbd
      ref={ref}
      style={{ fontFamily: "var(--tone-font-mono)", ...style }}
      className={toneCn(
        "tone-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--tone-radius-xs)] border px-1.5 text-[length:var(--tone-text-xs)] leading-none font-medium whitespace-nowrap select-none",
        inverted
          ? "border-current/25 bg-current/12 text-current"
          : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[inset_0_-1px_0_var(--tone-border-strong),var(--tone-shadow-xs)]",
        className
      )}
      {...rest}
    >
      {children}
    </kbd>
  );
});

ToneKbd.displayName = "ToneKbd";

export const Kbd = ToneKbd;
export type KbdProps = ToneKbdProps;

export interface ToneSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: "sm" | "md" | "lg" | "full";
  variant?: "default" | "text" | "circle" | "card";
  lines?: number;
}

export const ToneSkeleton = React.forwardRef<HTMLDivElement, ToneSkeletonProps>(
  function ToneSkeleton(
    { className = "", rounded = "md", variant = "default", lines = 3, ...rest },
    ref
  ) {
    const rClass = {
      sm: "rounded-[var(--tone-radius-xs)]",
      md: "rounded-[var(--tone-radius-sm)]",
      lg: "rounded-[var(--tone-radius-lg)]",
      full: "rounded-full",
    }[rounded];

    if (variant === "text") {
      const count = Math.max(1, Math.min(8, Math.round(lines)));
      return (
        <div ref={ref} aria-hidden="true" className={toneCn("w-full space-y-2", className)} {...rest}>
          {Array.from({ length: count }, (_, idx) => (
            <div
              key={idx}
              className={toneCn(
                "tone-skeleton h-3.5",
                rClass,
                idx === count - 1 && count > 1 ? "w-3/4" : "w-full"
              )}
            />
          ))}
        </div>
      );
    }

    if (variant === "circle") {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={toneCn("tone-skeleton h-10 w-10 shrink-0 rounded-full", className)}
          {...rest}
        />
      );
    }

    if (variant === "card") {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={toneCn(
            "space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4",
            className
          )}
          {...rest}
        >
          <div className="flex items-center gap-3">
            <div className="tone-skeleton h-9 w-9 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="tone-skeleton h-3.5 w-2/5 rounded-[var(--tone-radius-xs)]" />
              <div className="tone-skeleton h-3 w-1/4 rounded-[var(--tone-radius-xs)]" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="tone-skeleton h-3 w-full rounded-[var(--tone-radius-xs)]" />
            <div className="tone-skeleton h-3 w-4/5 rounded-[var(--tone-radius-xs)]" />
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={toneCn("tone-skeleton", rClass, className || "h-4 w-full")}
        {...rest}
      />
    );
  }
);

ToneSkeleton.displayName = "ToneSkeleton";

export const Skeleton = ToneSkeleton;
export type SkeletonProps = ToneSkeletonProps;

export type ToneSpinnerSize = "xs" | "sm" | "md" | "lg";

export interface ToneSpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: ToneSpinnerSize;
  label?: string;
  locale?: "zh" | "en";
}

const SPINNER_PX: Record<ToneSpinnerSize, number> = {
  xs: 12,
  sm: 14,
  md: 18,
  lg: 24,
};

/**
 * Lightweight precision SVG loading spinner with optical stroke calibration and bilingual status semantics.
 */
export const ToneSpinner = React.forwardRef<HTMLSpanElement, ToneSpinnerProps>(function ToneSpinner(
  { size = "md", label, locale: localeProp, className = "", style, ...rest },
  ref
) {
  const isZh = useToneLocale(localeProp) === "zh";
  const px = SPINNER_PX[size];
  const srText = label ?? (isZh ? "加载中..." : "Loading...");

  return (
    <span
      ref={ref}
      role="status"
      aria-live="polite"
      aria-label={!label ? srText : undefined}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn("inline-flex items-center gap-2 text-[var(--tone-ink-muted)]", className)}
      {...rest}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="tone-spinner shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.2"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {label ? (
        <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
          {label}
        </span>
      ) : (
        <span className="sr-only">{srText}</span>
      )}
    </span>
  );
});

ToneSpinner.displayName = "ToneSpinner";

export const Spinner = ToneSpinner;
export type SpinnerProps = ToneSpinnerProps;
export type SpinnerSize = ToneSpinnerSize;

export interface ToneLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optionalLabel?: string;
  disabled?: boolean;
}

/**
 * Accessible form label primitive with optional required marker, muted optional tag, and disabled styling.
 */
export const ToneLabel = React.forwardRef<HTMLLabelElement, ToneLabelProps>(function ToneLabel(
  {
    required = false,
    optionalLabel,
    disabled = false,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  return (
    <label
      ref={ref}
      data-disabled={disabled ? "true" : undefined}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "inline-flex items-center gap-1 text-[length:var(--tone-text-caption)] leading-snug font-medium text-[var(--tone-ink)] select-none",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
      {...rest}
    >
      <span>{children}</span>
      {required && (
        <span aria-hidden="true" className="text-[var(--tone-danger)]">
          *
        </span>
      )}
      {!required && optionalLabel && (
        <span className="text-[length:var(--tone-text-xs)] font-normal text-[var(--tone-ink-faint)]">
          {optionalLabel}
        </span>
      )}
    </label>
  );
});

ToneLabel.displayName = "ToneLabel";

export const Label = ToneLabel;
export type LabelProps = ToneLabelProps;

export type ToneAlertTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

export interface ToneAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: ToneAlertTone;
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  locale?: "zh" | "en";
}

export function ToneAlert({
  tone = "neutral",
  title,
  children,
  action,
  dismissible = false,
  onDismiss,
  locale: localeProp,
  className = "",
  style,
  ...rest
}: ToneAlertProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const resolvedTone = tone === "danger" ? "destructive" : tone;
  const toneMap = {
    neutral: {
      surfaceClass: "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
      titleInk: "var(--tone-ink)",
      icon: (
        <Info
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-ink-muted)]"
        />
      ),
    },
    info: {
      surfaceClass: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)]",
      titleInk: "var(--tone-info-ink)",
      icon: (
        <Info
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-info)]"
        />
      ),
    },
    success: {
      surfaceClass: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)]",
      titleInk: "var(--tone-success-ink)",
      icon: (
        <CheckCircle2
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-success)]"
        />
      ),
    },
    warning: {
      surfaceClass: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)]",
      titleInk: "var(--tone-warning-ink)",
      icon: (
        <AlertTriangle
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-warning)]"
        />
      ),
    },
    destructive: {
      surfaceClass: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)]",
      titleInk: "var(--tone-danger-ink)",
      icon: (
        <AlertCircle
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-danger)]"
        />
      ),
    },
    ai: {
      surfaceClass: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)]",
      titleInk: "var(--tone-ai-ink)",
      icon: (
        <Sparkles
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="mt-0.5 shrink-0 text-[var(--tone-ai)]"
        />
      ),
    },
  }[resolvedTone];

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      role={resolvedTone === "destructive" ? "alert" : "status"}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "flex items-start justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3.5 py-2.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)]",
        toneMap.surfaceClass,
        className
      )}
      {...rest}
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
      {(action || dismissible) && (
        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          {dismissible && (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={isZh ? "关闭提示" : "Dismiss"}
              className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 text-[var(--tone-ink-muted)] opacity-75 transition-opacity hover:opacity-100"
            >
              <X size={14} strokeWidth={1.5} absoluteStrokeWidth />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export const Alert = ToneAlert;
export type AlertTone = ToneAlertTone;
export type AlertProps = ToneAlertProps;

export type ToneBannerTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

export interface ToneBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: ToneBannerTone;
  title?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  sticky?: boolean;
  locale?: "zh" | "en";
}

/**
 * Full-width page-level announcement banner with restrained semantic fills, action slot, and dismissible state.
 */
export const ToneBanner = React.forwardRef<HTMLDivElement, ToneBannerProps>(function ToneBanner(
  {
    tone = "neutral",
    title,
    children,
    icon,
    action,
    dismissible = false,
    onDismiss,
    sticky = false,
    locale: localeProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const resolvedTone = tone === "danger" ? "destructive" : tone;
  const palette = {
    neutral: {
      surface: "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-ink)",
      defaultIcon: (
        <Info
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-ink-muted)]"
        />
      ),
    },
    info: {
      surface: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-info-ink)",
      defaultIcon: (
        <Info
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-info)]"
        />
      ),
    },
    success: {
      surface: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-success-ink)",
      defaultIcon: (
        <CheckCircle2
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-success)]"
        />
      ),
    },
    warning: {
      surface: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-warning-ink)",
      defaultIcon: (
        <AlertTriangle
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-warning)]"
        />
      ),
    },
    destructive: {
      surface: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-danger-ink)",
      defaultIcon: (
        <AlertCircle
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-danger)]"
        />
      ),
    },
    ai: {
      surface: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)] text-[var(--tone-ink-secondary)]",
      titleColor: "var(--tone-ai-ink)",
      defaultIcon: (
        <Sparkles
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-ai)]"
        />
      ),
    },
  }[resolvedTone];

  return (
    <div
      ref={ref}
      role={resolvedTone === "destructive" ? "alert" : "region"}
      aria-label={title ?? (isZh ? "系统通知横幅" : "Announcement banner")}
      style={{
        fontFamily: "var(--tone-font-sans)",
        ...(sticky ? { zIndex: "var(--tone-z-sticky, 20)" } : {}),
        ...style,
      }}
      className={toneCn(
        "flex w-full min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y px-4 py-2.5 text-[length:var(--tone-text-caption)]",
        sticky && "sticky top-0",
        palette.surface,
        className
      )}
      {...rest}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {icon ?? palette.defaultIcon}
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {title && (
            <span style={{ color: palette.titleColor }} className="font-semibold">
              {title}
            </span>
          )}
          {children && <span className="leading-snug">{children}</span>}
        </div>
      </div>

      {(action || dismissible) && (
        <div className="flex shrink-0 items-center gap-2">
          {action}
          {dismissible && (
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                onDismiss?.();
              }}
              aria-label={isZh ? "关闭横幅" : "Dismiss banner"}
              className="tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
        </div>
      )}
    </div>
  );
});

ToneBanner.displayName = "ToneBanner";

export const Banner = ToneBanner;
export type BannerProps = ToneBannerProps;
export type BannerTone = ToneBannerTone;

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
          transition={reduced ? { duration: 0 } : { duration: 0.55, ease: [0.32, 0.72, 0, 1] as const }}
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

export const Progress = ToneProgress;

export type ToneMeterTone = "neutral" | "accent" | "success" | "warning" | "danger" | "auto";

export interface ToneMeterProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  format?: Intl.NumberFormatOptions;
  formatValue?: (value: number, percent: number) => string;
  tone?: ToneMeterTone;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}

/**
 * Accessible scalar measurement gauge backed by `@base-ui/react/meter` with semantic or threshold-aware fills.
 */
export const ToneMeter = React.forwardRef<HTMLDivElement, ToneMeterProps>(function ToneMeter(
  {
    value,
    min = 0,
    max = 100,
    label,
    showValue = true,
    format,
    formatValue,
    tone = "neutral",
    size = "md",
    ariaLabel,
    className = "",
  },
  ref
) {
  const safeSpan = max > min ? max - min : 100;
  const clamped = Math.min(max, Math.max(min, value));
  const pct = Math.round(((clamped - min) / safeSpan) * 100);

  const resolvedTone: Exclude<ToneMeterTone, "auto"> =
    tone === "auto"
      ? pct >= 90
        ? "danger"
        : pct >= 70
          ? "warning"
          : "success"
      : tone;

  const fillVar: Record<Exclude<ToneMeterTone, "auto">, string> = {
    neutral: "var(--tone-primary)",
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
  };

  const trackHeight = size === "sm" ? "h-1.5" : "h-2";

  return (
    <BaseMeter.Root
      ref={ref}
      value={clamped}
      min={min}
      max={max}
      format={format}
      aria-label={!label ? (ariaLabel ?? "Meter") : undefined}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn("w-full min-w-0 space-y-1.5", className)}
    >
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {label ? (
            <BaseMeter.Label className="truncate font-medium text-[var(--tone-ink)]">
              {label}
            </BaseMeter.Label>
          ) : (
            <span />
          )}
          {showValue &&
            (formatValue ? (
              <span className="tone-tabular shrink-0 font-medium text-[var(--tone-ink-muted)]">
                {formatValue(clamped, pct)}
              </span>
            ) : (
              <BaseMeter.Value className="tone-tabular shrink-0 font-medium text-[var(--tone-ink-muted)]" />
            ))}
        </div>
      )}
      <BaseMeter.Track
        className={toneCn(
          "relative w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]",
          trackHeight
        )}
      >
        <BaseMeter.Indicator
          style={{ backgroundColor: fillVar[resolvedTone] }}
          className="h-full rounded-[var(--tone-radius-pill)] transition-[width,background-color] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
});

ToneMeter.displayName = "ToneMeter";

export const Meter = ToneMeter;
export type MeterProps = ToneMeterProps;
export type MeterTone = ToneMeterTone;

export interface ToneCheckboxProps {
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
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
    checked: controlledChecked,
    defaultChecked = false,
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
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean | "indeterminate">(
    defaultChecked
  );
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;
  const isChecked = checked === true;
  const isIndeterminate = checked === "indeterminate";
  const isActive = isChecked || isIndeterminate;

  const box = (
    <BaseCheckbox.Root
      ref={forwardedRef as React.Ref<HTMLElement>}
      render={<button type="button" />}
      nativeButton={true}
      id={id}
      checked={isChecked}
      indeterminate={isIndeterminate}
      disabled={disabled}
      required={required}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Checkbox")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      onCheckedChange={(next) => {
        if (disabled) return;
        const nextBool = Boolean(next);
        if (!isControlled) setUncontrolledChecked(nextBool);
        onCheckedChange?.(nextBool);
      }}
      className={toneCn(
        "tone-pressable tone-focus tone-touch-target inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-[var(--tone-dur-micro)]",
        isActive
          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          : "border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] hover:border-[var(--tone-border-hover)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <BaseCheckbox.Indicator keepMounted className="inline-flex items-center justify-center">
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
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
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

export const Checkbox = ToneCheckbox;
export type CheckboxProps = ToneCheckboxProps;

export interface ToneCheckboxGroupOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ToneCheckboxGroupProps {
  options: ReadonlyArray<ToneCheckboxGroupOption>;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  label?: string;
  orientation?: "vertical" | "horizontal";
  variant?: "list" | "cards";
  disabled?: boolean;
  name?: string;
  error?: string | boolean | null;
  ariaLabel?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

/**
 * Accessible multi-select checkbox group powered by `@base-ui/react/checkbox-group` with list and card layouts.
 */
export const ToneCheckboxGroup = React.forwardRef<HTMLDivElement, ToneCheckboxGroupProps>(
  function ToneCheckboxGroup(
    {
      options,
      value: controlledValue,
      defaultValue = [],
      onValueChange,
      label,
      orientation = "vertical",
      variant = "list",
      disabled = false,
      name,
      error,
      ariaLabel,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    ref
  ) {
    const groupId = React.useId();
    const labelId = label ? `${groupId}-label` : undefined;
    const errorId = `${groupId}-error`;
    const [uncontrolled, setUncontrolled] = React.useState<string[]>(() => [...defaultValue]);
    const isControlled = controlledValue !== undefined;
    const activeValues = isControlled ? controlledValue : uncontrolled;
    const allValues = React.useMemo(() => options.map((o) => o.value), [options]);

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;
    const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
    const describedBy =
      [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className={toneCn("min-w-0 space-y-2", className)}>
        {label && (
          <div
            id={labelId}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
          >
            {label}
          </div>
        )}
        <BaseCheckboxGroup
          ref={ref}
          value={activeValues}
          allValues={allValues}
          disabled={disabled}
          aria-label={ariaLabelledbyProp || labelId ? undefined : (ariaLabel ?? "Checkbox group")}
          aria-labelledby={ariaLabelledbyProp ?? labelId}
          aria-describedby={describedBy}
          aria-invalid={hasError ? true : ariaInvalidProp}
          onValueChange={(next) => {
            triggerToneHaptic("selection");
            if (!isControlled) setUncontrolled(next);
            onValueChange?.(next);
          }}
          className={toneCn(
            variant === "cards"
              ? orientation === "horizontal"
                ? "grid grid-cols-1 gap-2 sm:grid-cols-2"
                : "space-y-2"
              : orientation === "horizontal"
                ? "flex flex-wrap items-center gap-x-5 gap-y-2"
                : "space-y-2"
          )}
        >
          {options.map((opt) => {
            const checked = activeValues.includes(opt.value);
            const itemDisabled = Boolean(disabled || opt.disabled);
            const itemId = `${groupId}-${opt.value}`;

            const checkboxBox = (
              <BaseCheckbox.Root
                id={itemId}
                name={name}
                value={opt.value}
                disabled={itemDisabled}
                render={<button type="button" />}
                nativeButton={true}
                className={toneCn(
                  "tone-pressable tone-focus tone-touch-target inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-[var(--tone-dur-micro)]",
                  checked
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-input)]"
                      : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] hover:border-[var(--tone-border-hover)]",
                  itemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <BaseCheckbox.Indicator keepMounted className="inline-flex items-center justify-center">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      data-checked={checked ? "true" : "false"}
                      className="tone-checkbox-path"
                    />
                  </svg>
                </BaseCheckbox.Indicator>
              </BaseCheckbox.Root>
            );

            if (variant === "cards") {
              return (
                <label
                  key={opt.value}
                  htmlFor={itemId}
                  className={toneCn(
                    "flex items-start gap-2.5 rounded-[var(--tone-radius-lg)] border px-3 py-2.5 transition-colors select-none",
                    hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : checked
                        ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                    itemDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                  )}
                >
                  <span className="mt-0.5 inline-flex">{checkboxBox}</span>
                  <span className="min-w-0 space-y-0.5">
                    <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
                        {opt.description}
                      </span>
                    )}
                  </span>
                </label>
              );
            }

            return (
              <div key={opt.value} className="inline-flex min-w-0 items-start gap-2">
                <span className="mt-0.5 inline-flex">{checkboxBox}</span>
                <label
                  htmlFor={itemId}
                  className={toneCn(
                    "min-w-0 select-none",
                    itemDisabled
                      ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
                      : "cursor-pointer text-[var(--tone-ink)]"
                  )}
                >
                  <span className="block text-[length:var(--tone-text-caption)] font-medium">
                    {opt.label}
                  </span>
                  {opt.description && (
                    <span className="block text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                      {opt.description}
                    </span>
                  )}
                </label>
              </div>
            );
          })}
        </BaseCheckboxGroup>
        {errorMessage && (
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    );
  }
);

ToneCheckboxGroup.displayName = "ToneCheckboxGroup";

export const CheckboxGroup = ToneCheckboxGroup;
export type CheckboxGroupOption = ToneCheckboxGroupOption;
export type CheckboxGroupProps = ToneCheckboxGroupProps;

export interface ToneRadioOption<T extends string = string> {
  value: T;
  label: string;
  meta?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToneRadioGroupProps<T extends string = string> {
  value?: T;
  defaultValue?: T;
  onValueChange?: (val: T) => void;
  options: ReadonlyArray<ToneRadioOption<T>>;
  variant?: "list" | "cards";
  orientation?: "vertical" | "horizontal";
  ariaLabel?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

function ToneRadioGroupInner<T extends string = string>(
  {
    value: controlledValue,
    defaultValue,
    onValueChange,
    options,
    variant = "list",
    orientation = "vertical",
    ariaLabel = "Radio group",
    id,
    name,
    disabled = false,
    required,
    error,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  }: ToneRadioGroupProps<T>,
  forwardedRef: React.ForwardedRef<HTMLDivElement>
) {
  const errorId = React.useId();
  const [uncontrolledValue, setUncontrolledValue] = React.useState<T | undefined>(
    () => defaultValue
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className={toneCn("min-w-0", errorMessage && "space-y-1.5", className)}>
      <BaseRadioGroup
        ref={forwardedRef}
        id={id}
        name={name}
        value={value}
        disabled={disabled}
        required={required}
        onValueChange={(next) => {
          if (typeof next === "string") {
            if (!isControlled) setUncontrolledValue(next as T);
            onValueChange?.(next as T);
          }
        }}
        aria-label={ariaLabelledbyProp ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledbyProp}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalidProp}
        className={toneCn(
          variant === "cards"
            ? orientation === "horizontal"
              ? "grid grid-cols-1 gap-2 sm:grid-cols-3"
              : "space-y-2"
            : orientation === "horizontal"
              ? "flex flex-wrap items-center gap-4"
              : "space-y-2"
        )}
      >
        {options.map((opt) => {
          const checked = opt.value === value;
          const itemDisabled = Boolean(disabled || opt.disabled);
          if (variant === "cards") {
            return (
              <Radio.Root
                key={opt.value}
                value={opt.value}
                disabled={itemDisabled}
                render={<button type="button" />}
                nativeButton={true}
                className={toneCn(
                  "tone-pressable tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3 py-[var(--tone-row-py)] text-left transition-colors",
                  hasError
                    ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                    : checked
                      ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                  itemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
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
                    className={toneCn(
                      "inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                      checked
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                        : hasError
                          ? "border-[var(--tone-danger)]"
                          : "border-[var(--tone-border-strong)]"
                    )}
                  >
                    <Radio.Indicator
                      keepMounted
                      className={toneCn(
                        "h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)]",
                        checked ? "scale-100" : "scale-0"
                      )}
                    />
                  </span>
                </span>
              </Radio.Root>
            );
          }

          return (
            <Radio.Root
              key={opt.value}
              value={opt.value}
              disabled={itemDisabled}
              render={<button type="button" />}
              nativeButton={true}
              className={toneCn(
                "tone-focus inline-flex items-center gap-2 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] font-medium",
                itemDisabled
                  ? "cursor-not-allowed text-[var(--tone-ink-faint)] opacity-50"
                  : "cursor-pointer text-[var(--tone-ink)]"
              )}
            >
              <span
                className={toneCn(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  checked
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                    : hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-input)]"
                      : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]"
                )}
              >
                <Radio.Indicator
                  keepMounted
                  className={toneCn(
                    "h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)]",
                    checked ? "scale-100" : "scale-0"
                  )}
                />
              </span>
              <span>{opt.label}</span>
            </Radio.Root>
          );
        })}
      </BaseRadioGroup>
      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
}

export const ToneRadioGroup = React.forwardRef(ToneRadioGroupInner) as <T extends string = string>(
  props: ToneRadioGroupProps<T> & { ref?: React.Ref<HTMLDivElement> }
) => React.ReactElement;

export const RadioGroup = ToneRadioGroup;
export type RadioOption<T extends string = string> = ToneRadioOption<T>;
export type RadioGroupProps<T extends string = string> = ToneRadioGroupProps<T>;

export interface ToneSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  tone?: "primary" | "accent";
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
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
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    label,
    tone = "primary",
    disabled = false,
    haptic = true,
    sound = true,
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
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean>(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;

  const toggleButton = (
    <BaseSwitch.Root
      ref={forwardedRef as React.Ref<HTMLElement>}
      render={<button type="button" />}
      nativeButton={true}
      id={switchId}
      data-tone={tone}
      checked={checked}
      disabled={disabled}
      required={required}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Toggle")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      onCheckedChange={(next) => {
        if (disabled) return;
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
        if (!isControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
      }}
      className={toneCn(
        "tone-switch tone-focus tone-touch-target shrink-0 border",
        checked
          ? tone === "accent"
            ? "border-[var(--tone-accent)] bg-[var(--tone-accent)]"
            : "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
          : "border-[var(--tone-border)] bg-[var(--tone-switch-track)] shadow-[inset_0_1px_2px_rgba(9,9,11,0.08)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <BaseSwitch.Thumb aria-hidden="true" className="tone-switch-thumb" />
    </BaseSwitch.Root>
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

export const Switch = ToneSwitch;
export type SwitchProps = ToneSwitchProps;

export interface ToneSliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: ReadonlyArray<number | { value: number; label?: string }>;
  tone?: "primary" | "accent";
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
    value: controlledValue,
    defaultValue,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    marks,
    tone = "primary",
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
  const labelId = `${id}-label`;
  const [dragging, setDragging] = React.useState(false);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<number>(
    () => defaultValue ?? min
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const normalizedMarks = React.useMemo(() => {
    if (!marks || marks.length === 0 || max <= min) return [];
    return marks
      .map((m) => (typeof m === "number" ? { value: m, label: undefined } : m))
      .filter((m) => Number.isFinite(m.value) && m.value >= min && m.value <= max)
      .map((m) => ({
        ...m,
        pct: ((m.value - min) / (max - min)) * 100,
      }));
  }, [marks, min, max]);

  const hasMarkLabels = normalizedMarks.some((m) => m.label !== undefined);

  return (
    <div className={toneCn("w-full min-w-0 space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {label ? (
            <label id={labelId} htmlFor={id} className="font-medium text-[var(--tone-ink)]">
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
      <BaseSlider.Root
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        name={name}
        onValueChange={(next) => {
          const v = Array.isArray(next) ? next[0] : next;
          if (typeof v === "number" && Number.isFinite(v)) {
            if (!isControlled) setUncontrolledValue(v);
            onValueChange?.(v);
          }
        }}
        className="w-full"
      >
        <BaseSlider.Control
          onPointerDown={() => {
            if (!disabled) setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className={toneCn(
            "tone-slider-input relative flex h-5 w-full touch-none items-center select-none",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          <BaseSlider.Track className="relative h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] shadow-[inset_0_1px_1px_rgba(9,9,11,0.06)]">
            <BaseSlider.Indicator
              className={toneCn(
                "h-full rounded-[var(--tone-radius-pill)]",
                tone === "accent" ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]"
              )}
            />
          </BaseSlider.Track>
          <BaseSlider.Thumb
            id={id}
            inputRef={forwardedRef}
            aria-label={ariaLabelProp}
            aria-describedby={ariaDescribedbyProp}
            aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
            data-dragging={dragging ? "true" : undefined}
            data-tone={tone}
            onBlur={() => setDragging(false)}
            className="tone-slider-thumb tone-focus h-[18px] w-[18px] origin-center rounded-full outline-none"
          />
        </BaseSlider.Control>
      </BaseSlider.Root>
      {normalizedMarks.length > 0 && (
        <div
          aria-hidden="true"
          className={toneCn("relative w-full select-none", hasMarkLabels ? "h-5" : "h-2")}
        >
          {normalizedMarks.map((mark) => {
            const passed = value >= mark.value;
            return (
              <div
                key={mark.value}
                style={{ left: `${mark.pct}%` }}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-0.5"
              >
                <span
                  className={toneCn(
                    "block h-1.5 w-px transition-colors duration-[var(--tone-dur-micro)]",
                    passed ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border-strong)]"
                  )}
                />
                {mark.label !== undefined && (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={toneCn(
                      "tone-tabular text-[length:var(--tone-text-2xs)] leading-none whitespace-nowrap",
                      passed ? "font-medium text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                    )}
                  >
                    {mark.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});

export const Slider = ToneSlider;
export type SliderProps = ToneSliderProps;

export type ToneToggleVariant = "default" | "outline" | "ghost";
export type ToneToggleSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

export interface ToneToggleProps {
  value?: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToneToggleVariant;
  appearance?: "surface" | "solid";
  size?: ToneToggleSize;
  disabled?: boolean;
  haptic?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Two-state pressable toggle button backed by `@base-ui/react/toggle` with restrained surface or solid active styling.
 */
export const ToneToggle = React.forwardRef<HTMLButtonElement, ToneToggleProps>(function ToneToggle(
  {
    value,
    pressed,
    defaultPressed = false,
    onPressedChange,
    variant = "outline",
    appearance = "surface",
    size = "md",
    disabled = false,
    haptic = true,
    ariaLabel,
    "aria-label": ariaLabelProp,
    title,
    className = "",
    style,
    children,
  },
  ref
) {
  const isSolid = appearance === "solid";
  const sizeClass: Record<ToneToggleSize, string> = {
    sm: "h-[var(--tone-control-h-sm)] px-2.5 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h-md)] px-3 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-4 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-sm)]",
  };

  const variantClass: Record<ToneToggleVariant, string> = {
    default:
      "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
    outline: isSolid
      ? "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-primary)] data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-border-hover)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
    ghost: isSolid
      ? "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
  };

  return (
    <BaseToggle
      ref={ref}
      value={value}
      pressed={pressed}
      defaultPressed={defaultPressed}
      disabled={disabled}
      title={title}
      aria-label={ariaLabelProp ?? ariaLabel}
      onPressedChange={(next) => {
        if (haptic) triggerToneHaptic("selection");
        onPressedChange?.(next);
      }}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "tone-pressable tone-focus inline-flex items-center justify-center border font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        sizeClass[size],
        variantClass[variant],
        className
      )}
    >
      {children}
    </BaseToggle>
  );
});

ToneToggle.displayName = "ToneToggle";

export const Toggle = ToneToggle;
export type ToggleProps = ToneToggleProps;
export type ToggleVariant = ToneToggleVariant;
export type ToggleSize = ToneToggleSize;

export interface ToneToggleGroupOption<T extends string = string> {
  value: T;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToneToggleGroupProps<T extends string = string> {
  items?: ReadonlyArray<ToneToggleGroupOption<T>>;
  value?: ReadonlyArray<T>;
  defaultValue?: ReadonlyArray<T>;
  onValueChange?: (value: T[]) => void;
  multiple?: boolean;
  orientation?: "horizontal" | "vertical";
  appearance?: "surface" | "solid";
  size?: "sm" | "md";
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Single or multi-selection toggle button group powered by `@base-ui/react/toggle-group`.
 */
export function ToneToggleGroup<T extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  orientation = "horizontal",
  appearance = "surface",
  size = "sm",
  disabled = false,
  ariaLabel = "Toggle group",
  className = "",
  children,
}: ToneToggleGroupProps<T>) {
  const isSolid = appearance === "solid";
  const itemSizeClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-xs)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  return (
    <BaseToggleGroup
      value={value}
      defaultValue={defaultValue}
      multiple={multiple}
      orientation={orientation}
      disabled={disabled}
      aria-label={ariaLabel}
      onValueChange={(next) => {
        triggerToneHaptic("selection");
        onValueChange?.(next as T[]);
      }}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "inline-flex items-center gap-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-[3px]",
        isSolid ? "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]" : "bg-[var(--tone-bg-recessed)]",
        orientation === "vertical" ? "flex-col items-stretch" : "flex-row",
        disabled && "opacity-50",
        className
      )}
    >
      {items
        ? items.map((item) => (
            <BaseToggle
              key={item.value}
              value={item.value}
              disabled={Boolean(disabled || item.disabled)}
              aria-label={item.ariaLabel}
              className={toneCn(
                "tone-pressable tone-focus inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-transparent font-medium whitespace-nowrap text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] select-none",
                isSolid
                  ? "data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)] data-[pressed]:shadow-[var(--tone-shadow-xs)]"
                  : "data-[pressed]:border-[var(--tone-border)] data-[pressed]:bg-[var(--tone-bg-elevated)] data-[pressed]:text-[var(--tone-ink)] data-[pressed]:shadow-[var(--tone-shadow-xs)]",
                item.disabled || disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                itemSizeClass
              )}
            >
              {item.icon && <span className="inline-flex shrink-0">{item.icon}</span>}
              {item.label !== undefined && <span>{item.label}</span>}
            </BaseToggle>
          ))
        : children}
    </BaseToggleGroup>
  );
}

export const ToggleGroup = ToneToggleGroup;
export type ToggleGroupOption<T extends string = string> = ToneToggleGroupOption<T>;
export type ToggleGroupProps<T extends string = string> = ToneToggleGroupProps<T>;

export interface ToneToolbarProps {
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  loopFocus?: boolean;
  ariaLabel?: string;
  surface?: "solid" | "glass";
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Keyboard-roving action toolbar backed by `@base-ui/react/toolbar` with solid or optical Liquid Glass chrome.
 */
export const ToneToolbar = React.forwardRef<HTMLDivElement, ToneToolbarProps>(function ToneToolbar(
  {
    orientation = "horizontal",
    disabled = false,
    loopFocus = true,
    ariaLabel = "Toolbar",
    surface = "solid",
    frost,
    glassTone = "auto",
    className = "",
    style,
    children,
  },
  ref
) {
  if (surface === "glass") {
    return (
      <ToneGlass
        variant="regular"
        rounded="lg"
        interactive={!disabled}
        frost={frost}
        tone={glassTone}
        style={style}
        className={toneCn("inline-flex p-[3px]", disabled && "opacity-50", className)}
      >
        <BaseToolbar.Root
          ref={ref}
          orientation={orientation}
          disabled={disabled}
          loopFocus={loopFocus}
          aria-label={ariaLabel}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "inline-flex items-center gap-1",
            orientation === "vertical" ? "flex-col items-stretch" : "flex-row flex-wrap"
          )}
        >
          {children}
        </BaseToolbar.Root>
      </ToneGlass>
    );
  }

  return (
    <BaseToolbar.Root
      ref={ref}
      orientation={orientation}
      disabled={disabled}
      loopFocus={loopFocus}
      aria-label={ariaLabel}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "inline-flex items-center gap-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px] shadow-[var(--tone-shadow-xs)]",
        orientation === "vertical" ? "flex-col items-stretch" : "flex-row flex-wrap",
        disabled && "opacity-50",
        className
      )}
    >
      {children}
    </BaseToolbar.Root>
  );
});

ToneToolbar.displayName = "ToneToolbar";

export interface ToneToolbarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  appearance?: "surface" | "solid";
  size?: "sm" | "md" | "icon";
}

export const ToneToolbarButton = React.forwardRef<HTMLButtonElement, ToneToolbarButtonProps>(
  function ToneToolbarButton(
    {
      active = false,
      appearance = "surface",
      size = "sm",
      disabled = false,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const isSolid = appearance === "solid";
    const sizeClass =
      size === "icon"
        ? "h-[calc(var(--tone-control-h-md)-8px)] w-[calc(var(--tone-control-h-md)-8px)] p-0"
        : size === "md"
          ? "h-[calc(var(--tone-control-h-md)-8px)] px-2.5 text-[length:var(--tone-text-caption)]"
          : "h-[calc(var(--tone-control-h-sm)-8px)] px-2 text-[length:var(--tone-text-xs)]";

    return (
      <BaseToolbar.Button
        ref={ref}
        disabled={disabled}
        data-active={active ? "true" : undefined}
        className={toneCn(
          "tone-pressable tone-focus inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none",
          active
            ? isSolid
              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
              : "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
            : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
          sizeClass,
          className
        )}
        {...rest}
      >
        {children}
      </BaseToolbar.Button>
    );
  }
);

ToneToolbarButton.displayName = "ToneToolbarButton";

export interface ToneToolbarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

export const ToneToolbarGroup = React.forwardRef<HTMLDivElement, ToneToolbarGroupProps>(
  function ToneToolbarGroup({ disabled = false, className = "", children, ...rest }, ref) {
    return (
      <BaseToolbar.Group
        ref={ref}
        disabled={disabled}
        className={toneCn("inline-flex items-center gap-0.5", className)}
        {...rest}
      >
        {children}
      </BaseToolbar.Group>
    );
  }
);

ToneToolbarGroup.displayName = "ToneToolbarGroup";

export const ToneToolbarSeparator = React.forwardRef<
  HTMLDivElement,
  { orientation?: "horizontal" | "vertical"; className?: string }
>(function ToneToolbarSeparator({ orientation = "vertical", className = "" }, ref) {
  return (
    <BaseToolbar.Separator
      ref={ref}
      orientation={orientation}
      className={toneCn(
        "shrink-0 bg-[var(--tone-border)]",
        orientation === "vertical" ? "mx-1 h-4 w-px" : "my-1 h-px w-full",
        className
      )}
    />
  );
});

ToneToolbarSeparator.displayName = "ToneToolbarSeparator";

export const ToneToolbarLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(function ToneToolbarLink({ className = "", children, ...rest }, ref) {
  return (
    <BaseToolbar.Link
      ref={ref}
      className={toneCn(
        "tone-focus inline-flex h-[calc(var(--tone-control-h-sm)-8px)] items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        className
      )}
      {...rest}
    >
      {children}
    </BaseToolbar.Link>
  );
});

ToneToolbarLink.displayName = "ToneToolbarLink";

export const Toolbar = ToneToolbar;
export const ToolbarButton = ToneToolbarButton;
export const ToolbarGroup = ToneToolbarGroup;
export const ToolbarSeparator = ToneToolbarSeparator;
export const ToolbarLink = ToneToolbarLink;
export type ToolbarProps = ToneToolbarProps;

export interface ToneTabItem<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export function ToneTabs<T extends string>({
  items,
  value: controlledValue,
  defaultValue,
  onChange,
  variant = "segmented",
  appearance = "surface",
  size = "sm",
  ariaLabel = "Tabs",
  className = "",
}: {
  items: ReadonlyArray<ToneTabItem<T>>;
  value?: T;
  defaultValue?: T;
  onChange?: (val: T) => void;
  variant?: "segmented" | "underline" | "pill";
  appearance?: "surface" | "solid";
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}) {
  const tabId = React.useId();
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<T | undefined>(
    () => defaultValue ?? items[0]?.value
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : (uncontrolledValue ?? items[0]?.value);

  const handleSelect = (next: T) => {
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  if (variant === "underline") {
    return (
      <LayoutGroup id={tabId}>
        <BaseTabs.Root
          value={value}
          onValueChange={(next) => {
            if (typeof next === "string") handleSelect(next as T);
          }}
        >
          <BaseTabs.List
            aria-label={ariaLabel}
            onMouseLeave={() => setHoveredVal(null)}
            className={toneCn(
              "tone-no-scrollbar relative flex items-center gap-1 overflow-x-auto border-b border-[var(--tone-border)]",
              className
            )}
          >
            {items.map((item) => {
              const active = item.value === value;
              const hovered = hoveredVal === item.value && !item.disabled;
              return (
                <BaseTabs.Tab
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                  onMouseEnter={() => {
                    if (!item.disabled) setHoveredVal(item.value);
                  }}
                  className={toneCn(
                    "tone-focus relative inline-flex items-center gap-1.5 px-3 py-2 font-medium whitespace-nowrap transition-colors",
                    size === "sm"
                      ? "text-[length:var(--tone-text-sm)]"
                      : "text-[length:var(--tone-text-caption)]",
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                    item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                  )}
                >
                  {hovered && (
                    <motion.span
                      layoutId={`${tabId}-hover`}
                      transition={{
                        type: "spring" as const,
                        stiffness: 520,
                        damping: 32,
                        mass: 0.85,
                      }}
                      className="pointer-events-none absolute inset-x-0.5 inset-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.icon}
                    <span className="inline-grid">
                      <span
                        aria-hidden="true"
                        className="invisible col-start-1 row-start-1 font-semibold select-none"
                      >
                        {item.label}
                      </span>
                      <span
                        className={toneCn(
                          "col-start-1 row-start-1",
                          active ? "font-semibold" : "font-medium"
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="tone-tabular rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-underline`}
                      transition={{
                        type: "spring" as const,
                        stiffness: 520,
                        damping: 32,
                        mass: 0.85,
                      }}
                      className="pointer-events-none absolute right-1 bottom-0 left-1 h-[2px] rounded-full bg-[var(--tone-primary)]"
                    />
                  )}
                </BaseTabs.Tab>
              );
            })}
          </BaseTabs.List>
        </BaseTabs.Root>
      </LayoutGroup>
    );
  }

  const isPill = variant === "pill";
  const isSolid = appearance === "solid";
  const padClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  return (
    <LayoutGroup id={tabId}>
      <BaseTabs.Root
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") {
            if (next !== value) triggerToneHaptic("selection");
            handleSelect(next as T);
          }
        }}
      >
        <BaseTabs.List
          aria-label={ariaLabel}
          onMouseLeave={() => setHoveredVal(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "tone-no-scrollbar relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto border border-[var(--tone-border)] p-[3px]",
            isSolid ? "bg-[var(--tone-bg-surface)]" : "bg-[var(--tone-bg-recessed)]",
            isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-lg)]",
            className
          )}
        >
          {items.map((item) => {
            const active = item.value === value;
            const hovered = hoveredVal === item.value && !active && !item.disabled;
            return (
              <BaseTabs.Tab
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                onMouseEnter={() => {
                  if (!item.disabled) setHoveredVal(item.value);
                }}
                className={toneCn(
                  "tone-pressable tone-focus relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                  isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]",
                  active
                    ? isSolid
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                  padClass
                )}
              >
                {hovered && (
                  <motion.span
                    layoutId={`${tabId}-seg-hover`}
                    transition={{
                      type: "spring" as const,
                      stiffness: 520,
                      damping: 32,
                      mass: 0.85,
                    }}
                    className={toneCn(
                      "pointer-events-none absolute inset-0 bg-[var(--tone-bg-hover)]",
                      isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
                    )}
                  />
                )}
                {active && (
                  <motion.span
                    layoutId={`${tabId}-seg-active`}
                    transition={{
                      type: "spring" as const,
                      stiffness: 520,
                      damping: 32,
                      mass: 0.85,
                    }}
                    className={toneCn(
                      "pointer-events-none absolute inset-0 shadow-[var(--tone-shadow-xs)]",
                      isSolid
                        ? "bg-[var(--tone-primary)]"
                        : "border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)]",
                      isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
                    )}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="tone-tabular text-[length:var(--tone-text-xs)] opacity-65">
                      {item.badge}
                    </span>
                  )}
                </span>
              </BaseTabs.Tab>
            );
          })}
        </BaseTabs.List>
      </BaseTabs.Root>
    </LayoutGroup>
  );
}

export const Tabs = ToneTabs;
export type TabItem<T extends string> = ToneTabItem<T>;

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
  appearance = "surface",
  frost,
  glassTone = "auto",
  haptic = true,
  ariaLabel = "Segmented control",
  className = "",
}: {
  options: ReadonlyArray<ToneSegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  surface?: "default" | "glass";
  appearance?: "surface" | "solid";
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  haptic?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const segId = React.useId();
  const isGlass = surface === "glass";
  const isSolid = !isGlass && appearance === "solid";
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
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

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

  const tabButtons = options.map((opt, idx) => {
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
          "tone-pressable tone-focus relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
          isGlass ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]",
          active
            ? isSolid
              ? "text-[var(--tone-ink-on-primary)]"
              : "text-[var(--tone-ink)]"
            : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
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
                : isSolid
                  ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
                  : "rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-xs)]"
            )}
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-1.5">
          {opt.icon}
          <span>{opt.label}</span>
        </span>
      </button>
    );
  });

  if (isGlass) {
    return (
      <LayoutGroup id={segId}>
        <ToneGlass
          variant="regular"
          rounded="pill"
          interactive
          frost={frost}
          tone={glassTone}
          role="tablist"
          aria-label={ariaLabel}
          onMouseLeave={() => setHoveredVal(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "tone-no-scrollbar relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto p-[3px]",
            className
          )}
        >
          {tabButtons}
        </ToneGlass>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup id={segId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoveredVal(null)}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-no-scrollbar relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-[3px]",
          isSolid ? "bg-[var(--tone-bg-surface)]" : "bg-[var(--tone-bg-recessed)]",
          className
        )}
      >
        {tabButtons}
      </div>
    </LayoutGroup>
  );
}

export const SegmentedControl = ToneSegmentedControl;
export type SegmentedOption<T extends string> = ToneSegmentedOption<T>;

export function ToneDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = "md",
  role = "dialog",
  closeOnBackdropClick: closeOnBackdropClickProp,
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
  children?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg";
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  closeDisabled?: boolean;
  ariaDescribedby?: string;
  locale?: "zh" | "en";
  className?: string;
}) {
  const closeOnBackdropClick = closeOnBackdropClickProp ?? role !== "alertdialog";
  const hasBody =
    children !== null &&
    children !== undefined &&
    children !== false &&
    (!Array.isArray(children) || children.some((c) => c !== null && c !== undefined && c !== false));
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const portal = useToneBasePortal();
  const dialogId = React.useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = description ? `${dialogId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedby, descriptionId].filter(Boolean).join(" ") || undefined;

  const widthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  }[maxWidth];

  const handleOpenChange = React.useCallback(
    (
      nextOpen: boolean,
      details: { reason: string; cancel: () => void }
    ) => {
      if (nextOpen) return;
      if (closeDisabled) {
        details.cancel();
        return;
      }
      if (details.reason === "escape-key" && !closeOnEscape) {
        details.cancel();
        return;
      }
      if (details.reason === "outside-press" && !closeOnBackdropClick) {
        details.cancel();
        return;
      }
      onClose();
    },
    [closeDisabled, closeOnEscape, closeOnBackdropClick, onClose]
  );

  const panelBody = (
    <ToneGlassSurfaceContext.Provider value={true}>
      <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-4">
        <div className="min-w-0 space-y-1">
          {portal.isInline ? (
            <h2
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </h2>
          ) : role === "alertdialog" ? (
            <AlertDialog.Title
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </AlertDialog.Title>
          ) : (
            <BaseDialog.Title
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </BaseDialog.Title>
          )}
          {description &&
            (portal.isInline ? (
              <p
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </p>
            ) : role === "alertdialog" ? (
              <AlertDialog.Description
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </AlertDialog.Description>
            ) : (
              <BaseDialog.Description
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </BaseDialog.Description>
            ))}
        </div>
        {portal.isInline ? (
          <ToneButton
            variant="ghost"
            size="icon-sm"
            disabled={closeDisabled}
            onClick={onClose}
            aria-label={isZh ? "关闭对话框" : "Close dialog"}
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </ToneButton>
        ) : role === "alertdialog" ? (
          <AlertDialog.Close
            disabled={closeDisabled}
            render={
              <ToneButton
                variant="ghost"
                size="icon-sm"
                disabled={closeDisabled}
                aria-label={isZh ? "关闭对话框" : "Close dialog"}
              />
            }
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </AlertDialog.Close>
        ) : (
          <BaseDialog.Close
            disabled={closeDisabled}
            render={
              <ToneButton
                variant="ghost"
                size="icon-sm"
                disabled={closeDisabled}
                aria-label={isZh ? "关闭对话框" : "Close dialog"}
              />
            }
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </BaseDialog.Close>
        )}
      </div>
      {hasBody && (
        <div className="tone-scrollbar max-h-[min(75vh,640px)] overflow-y-auto px-5 py-4">
          {children}
        </div>
      )}
      {footer && (
        <div className="tone-chrome-glass-footer flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3">
          {footer}
        </div>
      )}
    </ToneGlassSurfaceContext.Provider>
  );

  // SSR / inline test mode fallback: preserves semantic dialog markup when Portal cannot mount.
  if (portal.isInline) {
    return (
      <TonePortal>
        {open && (
          <div
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={resolvedDescribedBy}
            onClick={closeOnBackdropClick && !closeDisabled ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex: TONE_Z_MODAL_BASE,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4 antialiased"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                widthClass,
                className
              )}
            >
              {panelBody}
            </div>
          </div>
        )}
      </TonePortal>
    );
  }

  if (role === "alertdialog") {
    return (
      <>
        <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
        <AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
          <AlertDialog.Portal container={portal.container}>
            <div
              data-tone-portal-layer="true"
              {...portal.attrs}
              className={portal.className || undefined}
              style={{
                display: "contents",
                ...(portal.inlineVars as React.CSSProperties),
              }}
            >
              <AlertDialog.Backdrop
                onClick={closeOnBackdropClick && !closeDisabled ? onClose : undefined}
                style={{
                  backgroundColor: "var(--tone-scrim)",
                  zIndex: "var(--tone-z-modal, 50)",
                }}
                className="tone-modal-scrim tone-popup-motion fixed inset-0"
              />
              <AlertDialog.Viewport
                style={{
                  fontFamily: "var(--tone-font-sans)",
                  zIndex: "var(--tone-z-modal, 50)",
                }}
                className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 antialiased"
              >
                <AlertDialog.Popup
                  ref={panelRef}
                  aria-labelledby={titleId}
                  aria-describedby={resolvedDescribedBy}
                  data-tone-glass-surface="true"
                  className={toneCn(
                    "tone-chrome-glass-elevated tone-popup-motion pointer-events-auto w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                    widthClass,
                    className
                  )}
                >
                  {panelBody}
                </AlertDialog.Popup>
              </AlertDialog.Viewport>
            </div>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </>
    );
  }

  return (
    <>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseDialog.Root
        open={open}
        modal={true}
        disablePointerDismissal={!closeOnBackdropClick || closeDisabled}
        onOpenChange={handleOpenChange}
      >
        <BaseDialog.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseDialog.Backdrop
              style={{
                backgroundColor: "var(--tone-scrim)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className="tone-modal-scrim tone-popup-motion fixed inset-0"
            />
            <BaseDialog.Viewport
              style={{
                fontFamily: "var(--tone-font-sans)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 antialiased"
            >
              <BaseDialog.Popup
                ref={panelRef}
                aria-labelledby={titleId}
                aria-describedby={resolvedDescribedBy}
                data-tone-glass-surface="true"
                className={toneCn(
                  "tone-chrome-glass-elevated tone-popup-motion pointer-events-auto w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                  widthClass,
                  className
                )}
              >
                {panelBody}
              </BaseDialog.Popup>
            </BaseDialog.Viewport>
          </div>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    </>
  );
}

export const Dialog = ToneDialog;

/* ==========================================================================
 * 3. Feedback & Overlay Components (11 Exports)
 * ========================================================================== */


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

export const ConfirmDialog = ToneConfirmDialog;

let toneScaleBgCount = 0;

let toneScaleBgTarget: HTMLElement | null = null;

let toneScaleBgSaved: {
  transform: string;
  borderRadius: string;
  transformOrigin: string;
  transition: string;
  overflow: string;
} | null = null;

function acquireToneScaleBackground(protectedNode?: HTMLElement | null): boolean {
  if (typeof document === "undefined") return false;
  if (toneScaleBgCount === 0) {
    const candidate =
      document.querySelector<HTMLElement>("[data-tone-scale-root]") ??
      document.getElementById("root") ??
      (Array.from(document.body.children).find(
        (el) =>
          el instanceof HTMLElement &&
          !el.hasAttribute("data-tone-portal-layer") &&
          !el.hasAttribute("data-tone-portal-scope")
      ) as HTMLElement | undefined) ??
      null;
    if (!candidate) return false;
    // CSS Transforms §2: transforming an ancestor makes it the containing block for descendant
    // `position: fixed` overlays. Never scale an ancestor containing this sheet or any active modal.
    const containsProtected =
      Boolean(protectedNode && candidate.contains(protectedNode)) ||
      Boolean(
        candidate.querySelector(
          '[data-tone-portal-layer="true"] [aria-modal="true"], [data-tone-portal-layer="true"] [role="dialog"], [data-tone-portal-layer="true"] [role="alertdialog"]'
        )
      );
    if (containsProtected) return false;

    toneScaleBgTarget = candidate;
    toneScaleBgSaved = {
      transform: candidate.style.transform,
      borderRadius: candidate.style.borderRadius,
      transformOrigin: candidate.style.transformOrigin,
      transition: candidate.style.transition,
      overflow: candidate.style.overflow,
    };
    const scrollY = typeof window !== "undefined" ? Math.max(0, Math.round(window.scrollY)) : 0;
    candidate.style.transformOrigin = scrollY > 0 ? `center ${scrollY}px` : "center top";
    candidate.style.transition =
      "transform 320ms var(--tone-ease-drawer, cubic-bezier(0.32, 0.72, 0, 1)), border-radius 320ms var(--tone-ease-drawer, cubic-bezier(0.32, 0.72, 0, 1))";
    candidate.style.borderRadius = "var(--tone-radius-xl, 12px)";
    candidate.style.overflow = "clip";
    candidate.style.transform = "scale(0.97) translate3d(0, 8px, 0)";
  } else if (toneScaleBgTarget && protectedNode && toneScaleBgTarget.contains(protectedNode)) {
    return false;
  }
  toneScaleBgCount += 1;
  return true;
}

function releaseToneScaleBackground() {
  if (typeof document === "undefined") return;
  toneScaleBgCount = Math.max(0, toneScaleBgCount - 1);
  if (toneScaleBgCount === 0 && toneScaleBgTarget && toneScaleBgSaved) {
    const el = toneScaleBgTarget;
    const saved = toneScaleBgSaved;
    el.style.transform = saved.transform;
    el.style.borderRadius = saved.borderRadius;
    el.style.overflow = saved.overflow;
    el.style.transformOrigin = saved.transformOrigin;
    el.style.transition = saved.transition;
    toneScaleBgTarget = null;
    toneScaleBgSaved = null;
  }
}

export function ToneSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  side = "right",
  snapPoints,
  defaultSnapPoint,
  activeSnapPoint,
  onSnapPointChange,
  scaleBackground = false,
  contained = false,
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
  snapPoints?: ReadonlyArray<number>;
  defaultSnapPoint?: number;
  activeSnapPoint?: number;
  onSnapPointChange?: (snap: number) => void;
  scaleBackground?: boolean;
  /** Render inside the nearest `relative` container instead of portaling to `document.body`. */
  contained?: boolean;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  ariaDescribedby?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const portalCtxContainer = React.useContext(TonePortalContext);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = React.useRef<HTMLDivElement | null>(null);
  const bodyTouchStartYRef = React.useRef<number | null>(null);
  const bodyDragHandedOffRef = React.useRef<boolean>(false);
  const dragControls = useDragControls();
  const reduced = useReducedMotion();
  const sheetId = React.useId();
  const titleId = title ? `${sheetId}-title` : undefined;
  const subtitleId = subtitle ? `${sheetId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedby, subtitleId].filter(Boolean).join(" ") || undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, {
    closeOnEscape,
    lockScroll: !contained,
  });
  const isBottom = side === "bottom";

  const sortedSnaps = React.useMemo(() => {
    if (!isBottom || !snapPoints || snapPoints.length === 0) return [] as number[];
    return [...snapPoints]
      .filter((n) => Number.isFinite(n) && n > 0)
      .map((n) => Math.min(0.96, Math.max(0.2, n > 1 ? n / 100 : n)))
      .sort((a, b) => a - b);
  }, [isBottom, snapPoints]);

  const resolveSnapIdx = React.useCallback(
    (target: number | undefined): number => {
      if (sortedSnaps.length === 0) return 0;
      if (target === undefined) return 0;
      const exactIdx = sortedSnaps.findIndex((s) => Math.abs(s - target) < 0.005);
      if (exactIdx >= 0) return exactIdx;
      if (Number.isInteger(target) && target >= 0 && target < sortedSnaps.length) {
        return target;
      }
      let best = 0;
      let bestDist = Infinity;
      sortedSnaps.forEach((s, i) => {
        const d = Math.abs(s - target);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    },
    [sortedSnaps]
  );

  const [internalSnapIdx, setInternalSnapIdx] = React.useState<number>(() =>
    resolveSnapIdx(defaultSnapPoint)
  );

  React.useEffect(() => {
    if (open && sortedSnaps.length > 0 && activeSnapPoint === undefined) {
      setInternalSnapIdx(resolveSnapIdx(defaultSnapPoint));
    }
  }, [open, sortedSnaps.length, defaultSnapPoint, activeSnapPoint, resolveSnapIdx]);

  const snapIdx =
    activeSnapPoint !== undefined
      ? resolveSnapIdx(activeSnapPoint)
      : Math.min(internalSnapIdx, Math.max(0, sortedSnaps.length - 1));
  const activeSnapFraction = sortedSnaps.length > 0 ? sortedSnaps[snapIdx] : undefined;

  const commitSnapIdx = React.useCallback(
    (nextIdx: number) => {
      if (sortedSnaps.length === 0) return;
      const clamped = Math.max(0, Math.min(sortedSnaps.length - 1, nextIdx));
      if (clamped !== snapIdx) {
        triggerToneHaptic("selection");
        triggerToneSound("tick");
      }
      if (activeSnapPoint === undefined) setInternalSnapIdx(clamped);
      onSnapPointChange?.(sortedSnaps[clamped]!);
    },
    [sortedSnaps, snapIdx, activeSnapPoint, onSnapPointChange]
  );

  React.useEffect(() => {
    if (!open || !scaleBackground || reduced || contained) return;
    const acquired = acquireToneScaleBackground(panelRef.current ?? portalCtxContainer);
    if (!acquired) return;
    return () => {
      releaseToneScaleBackground();
    };
  }, [open, scaleBackground, reduced, contained, portalCtxContainer]);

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
      ? {
          y: 0,
          opacity: 1,
          ...(activeSnapFraction !== undefined
            ? { height: `${Math.round(activeSnapFraction * 100)}dvh` }
            : {}),
        }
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
    ? contained
      ? "max-h-[86%] w-full rounded-t-[var(--tone-radius-2xl)] border-t border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
      : sortedSnaps.length > 0
        ? "max-h-[96dvh] w-full max-w-2xl rounded-t-[var(--tone-radius-2xl)] border-t border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
        : "max-h-[85vh] w-full max-w-2xl rounded-t-[var(--tone-radius-2xl)] border-t border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
    : side === "left"
      ? "h-full w-full max-w-md border-r border-[var(--tone-border)] shadow-[var(--tone-shadow-lg)]"
      : "h-full w-full max-w-md border-l border-[var(--tone-border)] shadow-[var(--tone-shadow-sheet)]";

  const hasHeader = Boolean(title || subtitle);

  const sheetLayer = (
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
            zIndex: contained ? 40 : zIndex,
          }}
          className={`tone-modal-scrim ${contained ? "absolute" : "fixed"} inset-0 flex antialiased ${layoutClass}`}
        >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              data-snap-point={activeSnapFraction !== undefined ? String(activeSnapFraction) : undefined}
              initial={initialMotion}
              animate={animateMotion}
              exit={exitMotion}
              transition={
                reduced
                  ? TONE_REDUCED_TRANSITION
                  : sortedSnaps.length > 0
                    ? TONE_SPRING_FLUID
                    : { duration: 0.32, ease: TONE_EASE_DRAWER }
              }
              drag={isBottom && !reduced && (closeOnBackdropClick || sortedSnaps.length > 1) ? "y" : false}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={sortedSnaps.length > 1 ? { top: -240, bottom: 0 } : { top: 0 }}
              dragElastic={{ top: sortedSnaps.length > 1 ? 0.2 : 0.05, bottom: 0.45 }}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (!isBottom) return;
                if (sortedSnaps.length > 0) {
                  const vh = typeof window !== "undefined" ? Math.max(320, window.innerHeight) : 800;
                  const currentFrac = activeSnapFraction ?? sortedSnaps[0]!;
                  const projectedDeltaY = info.offset.y + info.velocity.y * 0.16;
                  const dismissRequested =
                    closeOnBackdropClick &&
                    ((snapIdx === 0 && (info.offset.y > 90 || info.velocity.y > 420)) ||
                      info.velocity.y > 950 ||
                      currentFrac - projectedDeltaY / vh < sortedSnaps[0]! * 0.55);
                  if (dismissRequested) {
                    onClose();
                    return;
                  }
                  const targetFrac = currentFrac - projectedDeltaY / vh;
                  let bestIdx = snapIdx;
                  let bestDist = Infinity;
                  sortedSnaps.forEach((s, i) => {
                    const d = Math.abs(s - targetFrac);
                    if (d < bestDist) {
                      bestDist = d;
                      bestIdx = i;
                    }
                  });
                  commitSnapIdx(bestIdx);
                  return;
                }
                if (closeOnBackdropClick && (info.offset.y > 90 || info.velocity.y > 400)) {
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
                      if (!reduced && (closeOnBackdropClick || sortedSnaps.length > 1)) {
                        dragControls.start(e);
                      }
                    }}
                    onDoubleClick={() => {
                      if (sortedSnaps.length > 1) {
                        commitSnapIdx((snapIdx + 1) % sortedSnaps.length);
                      }
                    }}
                    className="flex shrink-0 cursor-grab touch-none flex-col items-center gap-1.5 pt-2.5 pb-1 active:cursor-grabbing"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-9 rounded-full bg-[var(--tone-border-strong)]"
                    />
                    {sortedSnaps.length > 1 && (
                      <div className="flex items-center gap-1" role="group" aria-label={isZh ? "抽屉高度档位" : "Sheet snap points"}>
                        {sortedSnaps.map((snap, idx) => (
                          <button
                            key={snap}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              commitSnapIdx(idx);
                            }}
                            aria-label={`${Math.round(snap * 100)}%`}
                            aria-pressed={idx === snapIdx}
                            className={toneCn(
                              "tone-focus h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-[var(--tone-dur-micro)]",
                              idx === snapIdx
                                ? "w-4 bg-[var(--tone-ink)]"
                                : "w-1.5 bg-[var(--tone-border-strong)] hover:bg-[var(--tone-ink-muted)]"
                            )}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {hasHeader && (
                  <div
                    onPointerDown={
                      isBottom
                        ? (e) => {
                            if (
                              !reduced &&
                              (closeOnBackdropClick || sortedSnaps.length > 1) &&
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
                      size="icon-sm"
                      onClick={onClose}
                      aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                    >
                      <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                )}
                <div
                  ref={scrollBodyRef}
                  onPointerDown={
                    isBottom
                      ? (e) => {
                          bodyTouchStartYRef.current = e.clientY;
                          bodyDragHandedOffRef.current = false;
                        }
                      : undefined
                  }
                  onPointerMove={
                    isBottom
                      ? (e) => {
                          if (
                            reduced ||
                            bodyDragHandedOffRef.current ||
                            bodyTouchStartYRef.current === null ||
                            (!closeOnBackdropClick && sortedSnaps.length <= 1)
                          ) {
                            return;
                          }
                          const body = scrollBodyRef.current;
                          const dy = e.clientY - bodyTouchStartYRef.current;
                          if (body && body.scrollTop <= 0 && dy > 6) {
                            bodyDragHandedOffRef.current = true;
                            dragControls.start(e);
                          }
                        }
                      : undefined
                  }
                  onPointerUp={() => {
                    bodyTouchStartYRef.current = null;
                    bodyDragHandedOffRef.current = false;
                  }}
                  onPointerCancel={() => {
                    bodyTouchStartYRef.current = null;
                    bodyDragHandedOffRef.current = false;
                  }}
                  className={toneCn(
                    "tone-scrollbar tone-overscroll-contain min-h-0 flex-1 overflow-y-auto px-5 py-4",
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
  );

  if (contained) {
    return sheetLayer;
  }

  return <TonePortal viewport>{sheetLayer}</TonePortal>;
}

export const Sheet = ToneSheet;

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
    <TonePortal viewport>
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
                    size="icon-sm"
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

export const Drawer = ToneDrawer;

export interface ToneSelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

export interface ToneSelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (val: string) => void;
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
  locale?: "zh" | "en";
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

export const ToneSelect = React.forwardRef<HTMLButtonElement, ToneSelectProps>(function ToneSelect(
  {
    value: controlledValue,
    defaultValue = "",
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

  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;
  const handleSelectValue = React.useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolledValue(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const listboxId = React.useId();
  const errorId = React.useId();
  const isMobile = useToneIsMobile();
  const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
  const portal = useToneBasePortal(triggerRef);

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const selected = options.find((o) => o.value === value);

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

  const sheetTitle = mobileTitle ?? ariaLabel ?? resolvedPlaceholder;
  const triggerClassName = toneCn(
    "tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-3 text-[length:var(--tone-text-caption)] shadow-[var(--tone-shadow-xs)] transition-colors",
    hasError ? "border-[var(--tone-danger)]" : "border-[var(--tone-border-control)]",
    size === "sm"
      ? "h-[var(--tone-control-h-sm)] rounded-[var(--tone-radius-sm)]"
      : "h-[var(--tone-control-h-md)] rounded-[var(--tone-radius-md)]",
    disabled
      ? "cursor-not-allowed opacity-50"
      : hasError
        ? "cursor-pointer"
        : "cursor-pointer hover:border-[var(--tone-border-hover)]"
  );

  const triggerInner = (
    <>
      <span
        className={
          selected ? "truncate text-[var(--tone-ink)]" : "truncate text-[var(--tone-ink-faint)]"
        }
      >
        {selected ? selected.label : resolvedPlaceholder}
      </span>
      <ChevronDown
        size={14}
        strokeWidth={1.5}
        absoluteStrokeWidth
        className={`shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ${
          open ? "rotate-180" : ""
        }`}
      />
    </>
  );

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

      {useSheet ? (
        <>
          <button
            ref={mergeRefs(triggerRef, forwardedRef)}
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-controls={open ? listboxId : undefined}
            aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : resolvedAriaLabel}
            aria-labelledby={ariaLabelledbyProp}
            aria-describedby={describedBy}
            aria-invalid={hasError ? true : ariaInvalidProp}
            aria-required={required || ariaRequiredProp || undefined}
            disabled={disabled}
            onClick={() => {
              if (!disabled) setOpen((v) => !v);
            }}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className={triggerClassName}
          >
            {triggerInner}
          </button>

          <ToneDialog open={open} onClose={closeMenu} title={sheetTitle} locale={locale}>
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
                          handleSelectValue(opt.value);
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
          </ToneDialog>
        </>
      ) : (
        <>
          <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
          <BaseSelect.Root
            value={value || null}
            onValueChange={(next) => {
              if (typeof next === "string") handleSelectValue(next);
            }}
            open={open}
            onOpenChange={(next) => setOpen(next)}
            disabled={disabled}
            modal={false}
          >
            <BaseSelect.Trigger
              ref={mergeRefs(triggerRef, forwardedRef)}
              id={id}
              aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : resolvedAriaLabel}
              aria-labelledby={ariaLabelledbyProp}
              aria-describedby={describedBy}
              aria-invalid={hasError ? true : ariaInvalidProp}
              aria-required={required || ariaRequiredProp || undefined}
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className={triggerClassName}
            >
              {triggerInner}
            </BaseSelect.Trigger>
            <BaseSelect.Portal container={portal.container}>
              <div
                data-tone-portal-layer="true"
                {...portal.attrs}
                className={portal.className || undefined}
                style={{
                  display: "contents",
                  ...(portal.inlineVars as React.CSSProperties),
                }}
              >
                <BaseSelect.Positioner
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  alignItemWithTrigger={false}
                  collisionPadding={8}
                  style={{ zIndex: "var(--tone-z-popover, 60)" }}
                >
                  <BaseSelect.Popup
                    id={listboxId}
                    data-tone-surface={insideGlass ? "solid" : undefined}
                    data-tone-glass-surface={!insideGlass ? "true" : undefined}
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      minWidth: "var(--anchor-width, 160px)",
                    }}
                    className="tone-chrome-glass tone-scrollbar tone-popup-motion max-h-60 min-w-[160px] overflow-y-auto rounded-[var(--tone-radius-lg)] border p-1 outline-none"
                  >
                    <ToneGlassSurfaceContext.Provider value={true}>
                      <BaseSelect.List>
                        {groups.map(([groupName, groupOpts]) => (
                          <BaseSelect.Group key={groupName || "__default"} className="mb-1 last:mb-0">
                            {groupName && (
                              <BaseSelect.GroupLabel className="px-2 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
                                {groupName}
                              </BaseSelect.GroupLabel>
                            )}
                            {groupOpts.map((opt) => (
                              <BaseSelect.Item
                                key={opt.value}
                                value={opt.value}
                                disabled={opt.disabled}
                                className={toneCn(
                                  "tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)] data-[selected]:font-medium data-[selected]:text-[var(--tone-ink)]",
                                  opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                                )}
                              >
                                <BaseSelect.ItemText className="truncate">{opt.label}</BaseSelect.ItemText>
                                <BaseSelect.ItemIndicator className="inline-flex shrink-0 text-[var(--tone-ink)]">
                                  <Check size={13} strokeWidth={2} />
                                </BaseSelect.ItemIndicator>
                              </BaseSelect.Item>
                            ))}
                          </BaseSelect.Group>
                        ))}
                      </BaseSelect.List>
                    </ToneGlassSurfaceContext.Provider>
                  </BaseSelect.Popup>
                </BaseSelect.Positioner>
              </div>
            </BaseSelect.Portal>
          </BaseSelect.Root>
        </>
      )}

      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
});

export const Select = ToneSelect;
export type SelectOption = ToneSelectOption;
export type SelectProps = ToneSelectProps;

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
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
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

  React.useEffect(() => {
    if (!open || useSheet || safeActiveIdx < 0) return;
    const el = optionRefs.current[safeActiveIdx];
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [open, useSheet, safeActiveIdx]);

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
            "tone-pressable tone-focus inline-flex h-[var(--tone-control-h-sm)] items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-dashed bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
            hasError ? "border-[var(--tone-danger)]" : "border-[var(--tone-border-control)]",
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
          style={{ minHeight: "var(--tone-control-h-md)" }}
          className={toneCn(
            "flex w-full flex-wrap items-center justify-between gap-1.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 py-1 text-left text-[length:var(--tone-text-caption)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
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
                        }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          opacity: 0,
                          scale: 0.97,
                          y: actualPlacement === "top" ? 4 : -4,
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
                              ref={(el) => {
                                optionRefs.current[idx] = el;
                              }}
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

export const Combobox = ToneCombobox;
export type ComboboxOption = ToneComboboxOption;
export type ComboboxProps = ToneComboboxProps;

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
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();
  const triggerSpec = resolveBaseUiButtonTrigger(trigger);

  return (
    <span className="inline-flex">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BasePopover.Root
        open={controlledOpen}
        onOpenChange={(next) => onOpenChange?.(next)}
      >
        <BasePopover.Trigger render={triggerSpec.render} nativeButton={triggerSpec.nativeButton}>
          {triggerSpec.children}
        </BasePopover.Trigger>
        <BasePopover.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BasePopover.Positioner
              side={side}
              align={align}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BasePopover.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-chrome-glass tone-popup-motion min-w-[220px] rounded-[var(--tone-radius-lg)] border p-3.5 text-[var(--tone-ink)] outline-none",
                  className
                )}
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {children}
                </ToneGlassSurfaceContext.Provider>
              </BasePopover.Popup>
            </BasePopover.Positioner>
          </div>
        </BasePopover.Portal>
      </BasePopover.Root>
    </span>
  );
}

export const Popover = TonePopover;

export function ToneTooltipProvider({
  delay = 280,
  closeDelay = 80,
  timeout = 400,
  children,
}: {
  delay?: number;
  closeDelay?: number;
  timeout?: number;
  children: React.ReactNode;
}) {
  return (
    <BaseTooltip.Provider delay={delay} closeDelay={closeDelay} timeout={timeout}>
      {children}
    </BaseTooltip.Provider>
  );
}

export function ToneTooltip({
  content,
  shortcut,
  side = "top",
  delay,
  closeDelay,
  children,
}: {
  content: React.ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
  delay?: number;
  closeDelay?: number;
  children: React.ReactNode;
}) {
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(children) ? children : null;

  return (
    <span className="inline-flex">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseTooltip.Root>
        {triggerEl ? (
          <BaseTooltip.Trigger delay={delay} closeDelay={closeDelay} render={triggerEl} />
        ) : (
          <BaseTooltip.Trigger
            delay={delay}
            closeDelay={closeDelay}
            render={<span className="inline-flex" />}
          >
            {children}
          </BaseTooltip.Trigger>
        )}
        <BaseTooltip.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseTooltip.Positioner
              side={side}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-tooltip, 80)" }}
            >
              <BaseTooltip.Popup
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-popup-motion inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)] outline-none"
              >
                <span>{content}</span>
                {shortcut && (
                  <kbd
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="rounded-[3px] border border-current/25 px-1 text-[length:var(--tone-text-2xs)] opacity-85"
                  >
                    {shortcut}
                  </kbd>
                )}
              </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </div>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </span>
  );
}

export const TooltipProvider = ToneTooltipProvider;
export const Tooltip = ToneTooltip;

/**
 * 9. ToneHoverCard — Rich hover preview card backed by `@base-ui/react/preview-card`.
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
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(trigger) ? trigger : null;

  return (
    <span className="inline-flex">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BasePreviewCard.Root>
        {triggerEl ? (
          <BasePreviewCard.Trigger delay={160} closeDelay={140} render={triggerEl} />
        ) : (
          <BasePreviewCard.Trigger
            delay={160}
            closeDelay={140}
            render={<span className="inline-flex" />}
          >
            {trigger}
          </BasePreviewCard.Trigger>
        )}
        <BasePreviewCard.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
              className={portal.className || undefined}
              style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BasePreviewCard.Positioner
              side={side}
              align={align}
              sideOffset={8}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BasePreviewCard.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-chrome-glass tone-popup-motion w-64 rounded-[var(--tone-radius-xl)] border p-3.5 text-[var(--tone-ink)] outline-none",
                  className
                )}
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {children}
                </ToneGlassSurfaceContext.Provider>
              </BasePreviewCard.Popup>
            </BasePreviewCard.Positioner>
          </div>
        </BasePreviewCard.Portal>
      </BasePreviewCard.Root>
    </span>
  );
}

export const HoverCard = ToneHoverCard;

export interface ToneDropdownMenuRadioOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
}

export interface ToneDropdownMenuItem {
  type?: "item" | "separator" | "label" | "submenu" | "checkbox" | "radio-group";
  id?: string;
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  /** For `type: "checkbox"` items. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** For `type: "radio-group"` items. */
  value?: string;
  onValueChange?: (value: string) => void;
  options?: ReadonlyArray<ToneDropdownMenuRadioOption>;
  onSelect?: () => void;
  children?: ReadonlyArray<ToneDropdownMenuItem>;
}

export function renderToneBaseMenuItems(
  items: ReadonlyArray<ToneDropdownMenuItem>,
  portal: ReturnType<typeof useToneBasePortal>,
  insideGlass: boolean
): React.ReactNode {
  return items.map((item, idx) => {
    if (item.type === "separator") {
      return (
        <Menu.Separator
          key={item.id ?? `sep-${idx}`}
          className="my-1 h-px bg-[var(--tone-border)]"
        />
      );
    }
    if (item.type === "label") {
      return (
        <div
          key={item.id ?? `lbl-${idx}`}
          className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
        >
          {item.label}
        </div>
      );
    }
    if (item.type === "checkbox") {
      return (
        <Menu.CheckboxItem
          key={item.id ?? `chk-${idx}`}
          checked={Boolean(item.checked)}
          disabled={item.disabled}
          onCheckedChange={(next) => {
            if (item.disabled) return;
            item.onCheckedChange?.(next);
            item.onSelect?.();
          }}
          className={toneCn(
            "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)]",
            item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]">
              <Menu.CheckboxItemIndicator className="inline-flex items-center justify-center">
                <Check size={11} strokeWidth={2.2} absoluteStrokeWidth />
              </Menu.CheckboxItemIndicator>
            </span>
            {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </span>
          {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
        </Menu.CheckboxItem>
      );
    }
    if (item.type === "radio-group" && item.options && item.options.length > 0) {
      return (
        <Menu.Group key={item.id ?? `rg-${idx}`}>
          {item.label && (
            <Menu.GroupLabel className="px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
              {item.label}
            </Menu.GroupLabel>
          )}
          <Menu.RadioGroup
            value={item.value}
            onValueChange={(next) => {
              if (typeof next === "string") item.onValueChange?.(next);
            }}
          >
            {item.options.map((opt) => (
              <Menu.RadioItem
                key={opt.value}
                value={opt.value}
                disabled={Boolean(item.disabled || opt.disabled)}
                className={toneCn(
                  "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)]",
                  item.disabled || opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border-strong)]">
                    <Menu.RadioItemIndicator className="h-1.5 w-1.5 rounded-full bg-[var(--tone-ink)]" />
                  </span>
                  {opt.icon && <span className="shrink-0 opacity-75">{opt.icon}</span>}
                  <span className="truncate">{opt.label}</span>
                </span>
                {opt.shortcut && <ToneKbd>{opt.shortcut}</ToneKbd>}
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
      );
    }
    if (item.children && item.children.length > 0) {
      return (
        <Menu.SubmenuRoot key={item.id ?? `sub-${idx}`}>
          <Menu.SubmenuTrigger
            disabled={item.disabled}
            className={toneCn(
              "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none transition-colors data-[highlighted]:bg-[var(--tone-bg-hover)] data-[popup-open]:bg-[var(--tone-bg-hover)]",
              item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
              <span className="truncate">{item.label}</span>
            </span>
            <ChevronRight
              size={13}
              strokeWidth={1.5}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-faint)]"
            />
          </Menu.SubmenuTrigger>
          <Menu.Portal container={portal.container}>
            <div
              data-tone-portal-layer="true"
              {...portal.attrs}
              className={portal.className || undefined}
              style={{
                display: "contents",
                ...(portal.inlineVars as React.CSSProperties),
              }}
            >
              <Menu.Positioner
                sideOffset={4}
                alignOffset={-4}
                collisionPadding={8}
                style={{ zIndex: "var(--tone-z-popover, 60)" }}
              >
                <Menu.Popup
                  data-tone-surface={insideGlass ? "solid" : undefined}
                  data-tone-glass-surface={!insideGlass ? "true" : undefined}
                  style={{ fontFamily: "var(--tone-font-sans)" }}
                  className="tone-chrome-glass tone-popup-motion min-w-[176px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
                >
                  <ToneGlassSurfaceContext.Provider value={true}>
                    {renderToneBaseMenuItems(item.children, portal, insideGlass)}
                  </ToneGlassSurfaceContext.Provider>
                </Menu.Popup>
              </Menu.Positioner>
            </div>
          </Menu.Portal>
        </Menu.SubmenuRoot>
      );
    }
    return (
      <Menu.Item
        key={item.id ?? `item-${idx}`}
        disabled={item.disabled}
        onClick={() => {
          if (item.disabled) return;
          item.onSelect?.();
        }}
        className={toneCn(
          "tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-caption)] outline-none transition-colors",
          item.destructive
            ? "text-[var(--tone-danger-ink)] data-[highlighted]:bg-[var(--tone-danger-soft)]"
            : "text-[var(--tone-ink)] data-[highlighted]:bg-[var(--tone-bg-hover)]",
          item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
          <span className="truncate">{item.label}</span>
        </span>
        {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
      </Menu.Item>
    );
  });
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
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();
  const triggerSpec = resolveBaseUiButtonTrigger(trigger);

  return (
    <span className={toneCn("inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <Menu.Root modal={false}>
        <Menu.Trigger render={triggerSpec.render} nativeButton={triggerSpec.nativeButton}>
          {triggerSpec.children}
        </Menu.Trigger>
        <Menu.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <Menu.Positioner
              side={side}
              align={align}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <Menu.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-chrome-glass tone-popup-motion min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {renderToneBaseMenuItems(items, portal, insideGlass)}
                </ToneGlassSurfaceContext.Provider>
              </Menu.Popup>
            </Menu.Positioner>
          </div>
        </Menu.Portal>
      </Menu.Root>
    </span>
  );
}

export const DropdownMenu = ToneDropdownMenu;
export type DropdownMenuItem = ToneDropdownMenuItem;

/**
 * 10. ToneContextMenu — Right-click cursor-anchored menu backed by `@base-ui/react/context-menu`,
 * with safe-triangle submenus, keyboard typeahead, roving tabindex, and viewport clamping.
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
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();

  return (
    <BaseContextMenu.Root>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseContextMenu.Trigger className={toneCn("relative", className)}>
        {children}
      </BaseContextMenu.Trigger>
      <BaseContextMenu.Portal container={portal.container}>
        <div
          data-tone-portal-layer="true"
          {...portal.attrs}
              className={portal.className || undefined}
              style={{
            display: "contents",
            ...(portal.inlineVars as React.CSSProperties),
          }}
        >
          <BaseContextMenu.Positioner
            collisionPadding={8}
            style={{ zIndex: "var(--tone-z-popover, 60)" }}
          >
            <BaseContextMenu.Popup
              data-tone-surface={insideGlass ? "solid" : undefined}
              data-tone-glass-surface={!insideGlass ? "true" : undefined}
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-chrome-glass tone-popup-motion min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                {renderToneBaseMenuItems(items, portal, insideGlass)}
              </ToneGlassSurfaceContext.Provider>
            </BaseContextMenu.Popup>
          </BaseContextMenu.Positioner>
        </div>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}

export const ContextMenu = ToneContextMenu;

export interface ToneMenubarMenu {
  id: string;
  label: string;
  disabled?: boolean;
  items: ReadonlyArray<ToneDropdownMenuItem>;
}

export interface ToneMenubarProps {
  menus: ReadonlyArray<ToneMenubarMenu>;
  disabled?: boolean;
  loopFocus?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Desktop application menubar powered by `@base-ui/react/menubar` and `@base-ui/react/menu`.
 */
export function ToneMenubar({
  menus,
  disabled = false,
  loopFocus = true,
  ariaLabel = "Menubar",
  className = "",
}: ToneMenubarProps) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();

  return (
    <div className={toneCn("inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseMenubar
        disabled={disabled}
        loopFocus={loopFocus}
        aria-label={ariaLabel}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px] shadow-[var(--tone-shadow-xs)]"
      >
        {menus.map((menu) => (
          <BaseMenu.Root key={menu.id} disabled={Boolean(disabled || menu.disabled)}>
            <BaseMenu.Trigger
              disabled={Boolean(disabled || menu.disabled)}
              className={toneCn(
                "tone-pressable tone-focus inline-flex h-[calc(var(--tone-control-h-md)-8px)] items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-selected)] data-[popup-open]:text-[var(--tone-ink)] select-none",
                disabled || menu.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
              )}
            >
              {menu.label}
            </BaseMenu.Trigger>
            <BaseMenu.Portal container={portal.container}>
              <div
                data-tone-portal-layer="true"
                {...portal.attrs}
                className={portal.className || undefined}
                style={{
                  display: "contents",
                  ...(portal.inlineVars as React.CSSProperties),
                }}
              >
                <BaseMenu.Positioner
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  collisionPadding={8}
                  style={{ zIndex: "var(--tone-z-popover, 60)" }}
                >
                  <BaseMenu.Popup
                    data-tone-surface={insideGlass ? "solid" : undefined}
                    data-tone-glass-surface={!insideGlass ? "true" : undefined}
                    style={{ fontFamily: "var(--tone-font-sans)" }}
                    className="tone-chrome-glass tone-popup-motion min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
                  >
                    <ToneGlassSurfaceContext.Provider value={true}>
                      {renderToneBaseMenuItems(menu.items, portal, insideGlass)}
                    </ToneGlassSurfaceContext.Provider>
                  </BaseMenu.Popup>
                </BaseMenu.Positioner>
              </div>
            </BaseMenu.Portal>
          </BaseMenu.Root>
        ))}
      </BaseMenubar>
    </div>
  );
}

export const Menubar = ToneMenubar;
export type MenubarMenu = ToneMenubarMenu;
export type MenubarProps = ToneMenubarProps;

export interface ToneNavigationLinkItem {
  title: string;
  href?: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  onSelect?: () => void;
}

export interface ToneNavigationMenuItem {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
  links?: ReadonlyArray<ToneNavigationLinkItem>;
  content?: React.ReactNode;
  columns?: 1 | 2;
}

export interface ToneNavigationMenuProps {
  items: ReadonlyArray<ToneNavigationMenuItem>;
  ariaLabel?: string;
  className?: string;
}

/**
 * Rich desktop navigation menu powered by `@base-ui/react/navigation-menu` with Liquid Glass dropdown panels.
 */
export function ToneNavigationMenu({
  items,
  ariaLabel = "Main navigation",
  className = "",
}: ToneNavigationMenuProps) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();

  return (
    <div className={toneCn("relative inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseNavigationMenu.Root
        aria-label={ariaLabel}
        style={{ fontFamily: "var(--tone-font-sans)" }}
      >
        <BaseNavigationMenu.List className="m-0 flex list-none items-center gap-1 p-0">
          {items.map((item) => {
            const hasPanel = Boolean((item.links && item.links.length > 0) || item.content);
            if (!hasPanel) {
              return (
                <BaseNavigationMenu.Item key={item.id}>
                  <BaseNavigationMenu.Link
                    href={item.href ?? "#"}
                    onClick={(e) => {
                      if (item.onSelect) {
                        if (!item.href || item.href === "#") e.preventDefault();
                        item.onSelect();
                      }
                    }}
                    className="tone-pressable tone-focus inline-flex h-[var(--tone-control-h-sm)] items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {item.label}
                  </BaseNavigationMenu.Link>
                </BaseNavigationMenu.Item>
              );
            }

            return (
              <BaseNavigationMenu.Item key={item.id} value={item.id}>
                <BaseNavigationMenu.Trigger className="tone-pressable tone-focus group inline-flex h-[var(--tone-control-h-sm)] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-hover)] data-[popup-open]:text-[var(--tone-ink)]">
                  <span>{item.label}</span>
                  <BaseNavigationMenu.Icon className="inline-flex text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] group-data-[popup-open]:rotate-180">
                    <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </BaseNavigationMenu.Icon>
                </BaseNavigationMenu.Trigger>
                <BaseNavigationMenu.Content className="tone-nav-content p-2">
                  {item.content ?? (
                    <ul
                      className={toneCn(
                        "m-0 grid list-none gap-1 p-0",
                        item.columns === 2 || (item.links && item.links.length > 3)
                          ? "w-[min(460px,calc(100vw-32px))] grid-cols-1 sm:grid-cols-2"
                          : "w-[min(280px,calc(100vw-32px))] grid-cols-1"
                      )}
                    >
                      {item.links?.map((link) => (
                        <li key={link.title}>
                          <BaseNavigationMenu.Link
                            href={link.href ?? "#"}
                            onClick={(e) => {
                              if (link.onSelect) {
                                if (!link.href || link.href === "#") e.preventDefault();
                                link.onSelect();
                              }
                            }}
                            className="tone-focus flex items-start gap-2.5 rounded-[var(--tone-radius-md)] p-2.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                          >
                            {link.icon && (
                              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                                {link.icon}
                              </span>
                            )}
                            <span className="min-w-0 flex-1 space-y-0.5">
                              <span className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                                <span className="truncate">{link.title}</span>
                                {link.badge && (
                                  <span className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
                                    {link.badge}
                                  </span>
                                )}
                              </span>
                              {link.description && (
                                <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
                                  {link.description}
                                </span>
                              )}
                            </span>
                          </BaseNavigationMenu.Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </BaseNavigationMenu.Content>
              </BaseNavigationMenu.Item>
            );
          })}
        </BaseNavigationMenu.List>

        <BaseNavigationMenu.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseNavigationMenu.Positioner
              side="bottom"
              align="start"
              sideOffset={10}
              collisionPadding={12}
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BaseNavigationMenu.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-chrome-glass tone-popup-motion tone-nav-popup relative overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none"
              >
                <BaseNavigationMenu.Arrow className="flex transition-[left,transform] duration-200 ease-[var(--tone-ease-out)] data-[side=bottom]:top-[-7px] data-[side=top]:bottom-[-7px] data-[side=top]:rotate-180">
                  <svg width="16" height="8" viewBox="0 0 16 8" fill="none" aria-hidden="true">
                    <path
                      d="M1 8L7.29 1.71C7.68 1.32 8.32 1.32 8.71 1.71L15 8"
                      fill="var(--tone-bg-popover)"
                      stroke="var(--tone-border)"
                      strokeWidth="1"
                    />
                  </svg>
                </BaseNavigationMenu.Arrow>
                <ToneGlassSurfaceContext.Provider value={true}>
                  <BaseNavigationMenu.Viewport className="relative overflow-hidden rounded-[inherit]" />
                </ToneGlassSurfaceContext.Provider>
              </BaseNavigationMenu.Popup>
            </BaseNavigationMenu.Positioner>
          </div>
        </BaseNavigationMenu.Portal>
      </BaseNavigationMenu.Root>
    </div>
  );
}

export const NavigationMenu = ToneNavigationMenu;
export type NavigationMenuItem = ToneNavigationMenuItem;
export type NavigationLinkItem = ToneNavigationLinkItem;
export type NavigationMenuProps = ToneNavigationMenuProps;

export interface ToneCommandItem {
  id: string;
  group: string;
  label: string;
  icon?: React.ReactNode;
  hint?: string;
  /** Additional search-only keywords (never rendered visibly in the row). */
  keywords?: string | ReadonlyArray<string>;
  shortcut?: string;
  onSelect?: () => void;
}

function renderCommandLabelMatch(label: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return label;
  const idx = label.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return label;
  return (
    <>
      {label.slice(0, idx)}
      <mark className="rounded-[2px] bg-[var(--tone-accent-soft)] px-0.5 text-[var(--tone-accent-ink)]">
        {label.slice(idx, idx + q.length)}
      </mark>
      {label.slice(idx + q.length)}
    </>
  );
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
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const portal = useToneBasePortal();

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = items.filter((item) => {
      if (!q) return true;
      const kwText =
        typeof item.keywords === "string"
          ? item.keywords
          : (item.keywords?.join(" ") ?? "");
      return (
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false) ||
        kwText.toLowerCase().includes(q)
      );
    });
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
    if (!open || safeIndex < 0) return;
    const node = itemRefs.current[safeIndex];
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ block: "nearest" });
    }
  }, [open, safeIndex]);

  React.useEffect(() => {
    if (!open) return;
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
  }, [open, onClose, grouped.flat, safeIndex]);

  const cmdId = React.useId();
  const indexMap = new Map<string, number>();
  grouped.flat.forEach((item, idx) => indexMap.set(item.id, idx));

  const commandBody = (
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
                      ref={(el) => {
                        if (flatIdx >= 0) itemRefs.current[flatIdx] = el;
                      }}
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
                      <span className="relative z-10 flex min-w-0 flex-1 items-center gap-2">
                        {item.icon && (
                          <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                            {item.icon}
                          </span>
                        )}
                        <span className="truncate font-medium">
                          {renderCommandLabelMatch(item.label, query)}
                        </span>
                      </span>
                      <span className="relative z-10 flex min-w-0 shrink items-center gap-2">
                        {item.hint && (
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular max-w-[180px] truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]"
                          >
                            {item.hint}
                          </span>
                        )}
                        {item.shortcut && (
                          <span className="shrink-0">
                            <ToneKbd>{item.shortcut}</ToneKbd>
                          </span>
                        )}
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
  );

  if (portal.isInline) {
    return (
      <TonePortal>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isZh ? "指令面板" : "Command palette"}
            onClick={onClose}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex: TONE_Z_MODAL_BASE,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-start justify-center p-4 pt-16 antialiased sm:pt-24"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              onClick={(e) => e.stopPropagation()}
              className="tone-chrome-glass-elevated w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none"
            >
              {commandBody}
            </div>
          </div>
        )}
      </TonePortal>
    );
  }

  return (
    <>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseDialog.Root
        open={open}
        modal={true}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) onClose();
        }}
      >
        <BaseDialog.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
              className={portal.className || undefined}
              style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseDialog.Backdrop
              style={{
                backgroundColor: "var(--tone-scrim)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className={toneCn(
                "tone-modal-scrim fixed inset-0",
                !isInstant && "tone-popup-motion"
              )}
            />
            <BaseDialog.Viewport
              style={{
                fontFamily: "var(--tone-font-sans)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className="pointer-events-none fixed inset-0 flex items-start justify-center p-4 pt-16 antialiased sm:pt-24"
            >
              <BaseDialog.Popup
                ref={panelRef}
                data-tone-glass-surface="true"
                className={toneCn(
                  "tone-chrome-glass-elevated pointer-events-auto w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                  !isInstant && "tone-popup-motion"
                )}
              >
                <BaseDialog.Title className="sr-only">
                  {isZh ? "指令面板" : "Command palette"}
                </BaseDialog.Title>
                {commandBody}
              </BaseDialog.Popup>
            </BaseDialog.Viewport>
          </div>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    </>
  );
}

export const CommandDialog = ToneCommandDialog;
export type CommandItem = ToneCommandItem;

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

export const Toaster = ToneToaster;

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
  const reduced = useReducedMotion();
  const [copied, setCopied] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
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

  const displayLabel = copied ? (copiedLabel ?? label ?? "") : (label ?? "");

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
      {(label || copiedLabel) && (
        <span className="relative inline-flex items-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={displayLabel}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={
                reduced ? TONE_REDUCED_TRANSITION : { duration: 0.16, ease: TONE_EASE_OUT }
              }
              className="inline-block whitespace-nowrap"
            >
              {displayLabel}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </ToneButton>
  );
}

export const CopyButton = ToneCopyButton;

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

  const offset = direction >= 0 ? 20 : -20;

  return (
    <motion.div
      animate={{ height: reduced ? "auto" : height }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.3, ease: TONE_EASE_DRAWER }}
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
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                : {
                    opacity: 0,
                    x: -offset * 0.65,
                    transition: { duration: 0.14, ease: TONE_EASE_OUT },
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

export const TransitionPanel = ToneTransitionPanel;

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
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
          : {
              opacity: 0,
              scale: 0.98,
              y: -4,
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

ToneAnimatedItem.displayName = "ToneAnimatedItem";

export const AnimatedList = ToneAnimatedList;
export const AnimatedItem = ToneAnimatedItem;

interface ToneRollingToken {
  key: string;
  char: string;
  digit?: number;
}

function tokenizeRollingNumber(rawNumeric: string, asciiMinus: boolean): ToneRollingToken[] {
  const tokens: ToneRollingToken[] = [];
  let body = rawNumeric;

  if (body.startsWith("-") || body.startsWith("\u2212")) {
    tokens.push({ key: "sign", char: asciiMinus ? "-" : "\u2212" });
    body = body.slice(1);
  } else if (body.startsWith("+")) {
    tokens.push({ key: "sign", char: "+" });
    body = body.slice(1);
  }

  const dotIdx = body.indexOf(".");
  const intPart = dotIdx >= 0 ? body.slice(0, dotIdx) : body;
  const fracPart = dotIdx >= 0 ? body.slice(dotIdx + 1) : "";

  // Key integer digits & group separators right-to-left from the decimal boundary
  // so 99 -> 100 or 999 -> 1,000 smoothly inserts new leading columns without disturbing lower places.
  let intDigitPos = 0;
  const intTokens: ToneRollingToken[] = [];
  for (let i = intPart.length - 1; i >= 0; i -= 1) {
    const ch = intPart[i]!;
    if (ch >= "0" && ch <= "9") {
      intTokens.push({ key: `int-${intDigitPos}`, char: ch, digit: Number(ch) });
      intDigitPos += 1;
    } else {
      intTokens.push({ key: `sep-${intDigitPos}-${ch}`, char: ch });
    }
  }
  intTokens.reverse();
  tokens.push(...intTokens);

  if (dotIdx >= 0) {
    tokens.push({ key: "dec", char: "." });
    for (let i = 0; i < fracPart.length; i += 1) {
      const ch = fracPart[i]!;
      if (ch >= "0" && ch <= "9") {
        tokens.push({ key: `frac-${i}`, char: ch, digit: Number(ch) });
      } else {
        tokens.push({ key: `frac-s-${i}-${ch}`, char: ch });
      }
    }
  }

  return tokens;
}

const ROLLING_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

/**
 * NumberFlow-grade per-digit vertical drum cylinder with smooth column-width interpolation,
 * typographic minus `−` (`\u2212`), decimal & thousand-separator anchoring, and tabular-nums parity.
 */
export function ToneRollingNumber({
  value,
  prefix = "",
  suffix = "",
  decimals,
  asciiMinus = false,
  className = "",
}: {
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  asciiMinus?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();

  const { formatted, signToken, bodyTokens } = React.useMemo(() => {
    let rawNumeric: string;
    if (typeof value === "string") {
      rawNumeric = value;
    } else if (!Number.isFinite(value)) {
      rawNumeric = "—";
    } else {
      const abs = Math.abs(value);
      const body =
        decimals !== undefined
          ? abs.toLocaleString("en-US", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })
          : abs.toLocaleString("en-US");
      const neg = value < 0 && /[1-9]/.test(body);
      rawNumeric = neg ? `${asciiMinus ? "-" : "\u2212"}${body}` : body;
    }

    const numTokens = tokenizeRollingNumber(rawNumeric, asciiMinus);
    const hasSign = numTokens[0]?.key === "sign";
    const sTok = hasSign ? numTokens[0]! : null;
    const restToks = hasSign ? numTokens.slice(1) : numTokens;
    const displayBody = restToks.map((t) => t.char).join("");
    return {
      formatted: `${sTok ? sTok.char : ""}${prefix}${displayBody}${suffix}`,
      signToken: sTok,
      bodyTokens: restToks,
    };
  }, [value, prefix, suffix, decimals, asciiMinus]);

  const springTransition = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_FLUID;

  return (
    <span
      className={toneCn("tone-tabular inline-flex items-baseline", className)}
      aria-label={formatted}
    >
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {signToken && (
            <motion.span
              key="sign"
              layout={!reduced ? "position" : false}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={springTransition}
              className="inline-block"
            >
              {signToken.char}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <span className="inline-flex items-baseline" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {bodyTokens.map((tok) => {
            if (tok.digit === undefined) {
              return (
                <motion.span
                  key={tok.key}
                  layout={!reduced ? "position" : false}
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={springTransition}
                  className="inline-block"
                >
                  {tok.char}
                </motion.span>
              );
            }
            const digit = tok.digit;
            return (
              <motion.span
                key={tok.key}
                layout={!reduced ? "position" : false}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={springTransition}
                className="tone-digit-window inline-flex h-[1em] overflow-hidden align-baseline leading-none"
              >
                <motion.span
                  initial={false}
                  animate={{ y: `${-digit * 10}%` }}
                  transition={springTransition}
                  className="flex flex-col items-center leading-none"
                  style={{ height: "1000%" }}
                >
                  {ROLLING_DIGITS.map((d) => (
                    <span
                      key={d}
                      className="flex h-[10%] items-center justify-center leading-none"
                    >
                      {d}
                    </span>
                  ))}
                </motion.span>
              </motion.span>
            );
          })}
        </AnimatePresence>
      </span>
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

export const RollingNumber = ToneRollingNumber;

export interface ToneKpiCardProps {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaTone?: "success" | "danger" | "neutral";
  /** Optional concise comparison subtitle (e.g. `"vs last 30d"`). */
  comparison?: string;
  /** Optional mini trend values rendered as a precision SVG sparkline. */
  sparkline?: ReadonlyArray<number>;
  icon?: React.ReactNode;
  animateNumber?: boolean;
  loading?: boolean;
  className?: string;
}

export function ToneKpiCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  delta,
  deltaTone = "success",
  comparison,
  sparkline,
  icon,
  animateNumber = true,
  loading = false,
  className = "",
}: ToneKpiCardProps) {
  const sparkId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const deltaBadgeClass =
    deltaTone === "success"
      ? "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
      : deltaTone === "danger"
        ? "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
        : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]";

  const sparkStroke =
    deltaTone === "success"
      ? "var(--tone-success)"
      : deltaTone === "danger"
        ? "var(--tone-danger)"
        : "var(--tone-accent)";

  const sparkGeometry = React.useMemo(() => {
    if (!sparkline || sparkline.length < 2) return null;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const span = max - min || 1;
    const w = 96;
    const h = 28;
    const pad = 2;
    const pts = sparkline.map((v, i) => {
      const x = pad + (i / (sparkline.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const linePath = `M ${pts.join(" L ")}`;
    const areaPath = `${linePath} L ${(w - pad).toFixed(1)},${h} L ${pad},${h} Z`;
    return { w, h, linePath, areaPath };
  }, [sparkline]);

  if (loading) {
    return (
      <ToneCard className={toneCn("space-y-3 p-[var(--tone-card-p)]", className)}>
        <div className="flex items-center justify-between gap-2">
          <ToneSkeleton className="h-3.5 w-24 rounded-[var(--tone-radius-xs)]" />
          <ToneSkeleton className="h-4 w-4 rounded-[var(--tone-radius-xs)]" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <ToneSkeleton className="h-7 w-28 rounded-[var(--tone-radius-sm)]" />
          <ToneSkeleton className="h-5 w-14 rounded-full" />
        </div>
      </ToneCard>
    );
  }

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
        className="tone-tabular mt-2 flex items-end justify-between gap-3"
      >
        <div className="min-w-0">
          <span className="block text-[length:var(--tone-text-2xl)] leading-none font-bold tracking-[-0.025em] text-[var(--tone-ink)]">
            {animateNumber ? (
              <ToneRollingNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
            ) : (
              `${prefix ?? ""}${value}${suffix ?? ""}`
            )}
          </span>
          {(delta || comparison) && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {delta && (
                <span
                  className={toneCn(
                    "tone-tabular inline-flex items-center rounded-full border px-1.5 py-0.5 text-[length:var(--tone-text-xs)] leading-none font-medium",
                    deltaBadgeClass
                  )}
                >
                  {delta}
                </span>
              )}
              {comparison && (
                <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {comparison}
                </span>
              )}
            </div>
          )}
        </div>

        {sparkGeometry && (
          <svg
            width={sparkGeometry.w}
            height={sparkGeometry.h}
            viewBox={`0 0 ${sparkGeometry.w} ${sparkGeometry.h}`}
            fill="none"
            aria-hidden="true"
            className="shrink-0 overflow-visible"
          >
            <defs>
              <linearGradient id={`kpi-sp-${sparkId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={sparkStroke} stopOpacity="0.24" />
                <stop offset="100%" stopColor={sparkStroke} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={sparkGeometry.areaPath} fill={`url(#kpi-sp-${sparkId})`} />
            <path
              d={sparkGeometry.linePath}
              stroke={sparkStroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </ToneCard>
  );
}

export const KpiCard = ToneKpiCard;
export type KpiCardProps = ToneKpiCardProps;

export interface ToneOtpInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  onComplete?: (val: string) => void;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const ToneOtpInput = React.forwardRef<HTMLInputElement, ToneOtpInputProps>(
  function ToneOtpInput(
    {
      length = 6,
      value,
      onChange,
      onComplete,
      disabled = false,
      error = false,
      autoFocus = false,
      ariaLabel = "One-time verification code",
      className = "",
    },
    forwardedRef
  ) {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );
  const [focused, setFocused] = React.useState(false);
  const [selection, setSelection] = React.useState<{ start: number; end: number }>({
    start: Math.min(value.length, Math.max(0, length - 1)),
    end: Math.min(value.length, Math.max(0, length - 1)),
  });

  const cleanValue = React.useMemo(
    () => value.replace(/\D/g, "").slice(0, length),
    [value, length]
  );

  const syncSelection = React.useCallback(
    (el: HTMLInputElement | null) => {
      if (!el) return;
      const maxPos = Math.min(el.value.length, length);
      const start = el.selectionStart ?? maxPos;
      const end = el.selectionEnd ?? start;
      setSelection({ start, end });
    },
    [length]
  );

  const commitValue = React.useCallback(
    (raw: string) => {
      const next = raw.replace(/\D/g, "").slice(0, length);
      if (next !== cleanValue) {
        onChange(next);
        if (next.length === length) {
          triggerToneHaptic("success");
          triggerToneSound("confirm");
          onComplete?.(next);
        } else if (next.length > cleanValue.length) {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
        }
      }
      window.requestAnimationFrame(() => syncSelection(inputRef.current));
    },
    [cleanValue, length, onChange, onComplete, syncSelection]
  );

  const hasRangeSelection = focused && selection.end > selection.start;
  const activeCursorIdx = Math.min(
    length - 1,
    selection.start === selection.end ? selection.start : selection.end - 1
  );

  return (
    <div
      className={toneCn("relative inline-flex items-center gap-1.5 select-none", className)}
      onClick={() => {
        if (!disabled) inputRef.current?.focus();
      }}
    >
      <input
        ref={setRefs}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="one-time-code"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        autoFocus={autoFocus}
        maxLength={length}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={error || undefined}
        value={cleanValue}
        onChange={(e) => commitValue(e.target.value)}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData("text");
          if (!pasted) return;
          e.preventDefault();
          const el = e.currentTarget;
          const start = el.selectionStart ?? cleanValue.length;
          const end = el.selectionEnd ?? cleanValue.length;
          const merged = `${cleanValue.slice(0, start)}${pasted.replace(/\D/g, "")}${cleanValue.slice(end)}`;
          commitValue(merged);
        }}
        onFocus={(e) => {
          setFocused(true);
          syncSelection(e.currentTarget);
        }}
        onBlur={() => setFocused(false)}
        onSelect={(e) => syncSelection(e.currentTarget)}
        onKeyUp={(e) => syncSelection(e.currentTarget)}
        onClick={(e) => syncSelection(e.currentTarget)}
        className={toneCn(
          "absolute inset-0 z-10 h-full w-full border-0 bg-transparent text-[16px] text-transparent caret-transparent opacity-0 outline-none",
          disabled ? "cursor-not-allowed" : "cursor-text"
        )}
      />
      {Array.from({ length }, (_, idx) => {
        const char = cleanValue[idx] ?? "";
        const isSelectedRange = hasRangeSelection && idx >= selection.start && idx < selection.end;
        const isActiveSlot = focused && !hasRangeSelection && idx === activeCursorIdx;
        const showCaret = isActiveSlot && !char;
        return (
          <div
            key={idx}
            aria-hidden="true"
            data-active={isActiveSlot || isSelectedRange ? "true" : undefined}
            data-filled={char ? "true" : undefined}
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className={toneCn(
              "tone-tabular relative flex h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow,background-color] duration-[var(--tone-dur-micro)]",
              error
                ? "border-[var(--tone-danger)]"
                : isActiveSlot || isSelectedRange
                  ? "border-[var(--tone-accent)] shadow-[var(--tone-shadow-focus)]"
                  : "border-[var(--tone-border-control)]",
              isSelectedRange && "bg-[var(--tone-bg-selected)]",
              disabled && "opacity-45"
            )}
          >
            <span>{char}</span>
            {showCaret && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0.9 }}
                animate={{ opacity: [0.9, 0.15, 0.9] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute h-4 w-[1.5px] rounded-full bg-[var(--tone-ink)]"
              />
            )}
          </div>
        );
      })}
    </div>
  );
});

ToneOtpInput.displayName = "ToneOtpInput";

export const OtpInput = ToneOtpInput;
export type OtpInputProps = ToneOtpInputProps;

/* ==========================================================================
 * 5.5 Rich Product & Motion Components (10 New High-Craft Exports)
 * ========================================================================== */

/**
 * 1. ToneTagInput — Origin UI / Linear style tag chip input with popLayout spring reflow.
 */
export interface ToneTagInputProps {
  value: ReadonlyArray<string>;
  onChange: (next: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  disabled?: boolean;
  error?: string | boolean | null;
  id?: string;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  locale?: ToneLocale;
  className?: string;
}

export const ToneTagInput = React.forwardRef<HTMLInputElement, ToneTagInputProps>(
  function ToneTagInput(
    {
      value,
      onChange,
      placeholder,
      maxTags = 12,
      disabled = false,
      error,
      id,
      "aria-label": ariaLabelProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      locale: localeProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const reduced = useReducedMotion();
    const [draft, setDraft] = React.useState("");
    const [armLast, setArmLast] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;
    const errorMessage = typeof error === "string" && error.length > 0 ? error : undefined;
    const autoId = React.useId();
    const errorId = `${id ?? autoId}-err`;

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );

    const commit = (raw: string) => {
      if (disabled) return;
      const clean = raw.trim().replace(/^#/, "");
      if (!clean || value.length >= maxTags || value.includes(clean)) {
        setDraft("");
        return;
      }
      onChange([...value, clean]);
      setDraft("");
      setArmLast(false);
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          inputRef.current?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        });
      }
    };

    const describedBy =
      [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className={toneCn("min-w-0", errorMessage && "space-y-1.5")}>
        <div
          style={{ fontFamily: "var(--tone-font-sans)" }}
          onClick={() => {
            if (!disabled) inputRef.current?.focus();
          }}
          className={toneCn(
            "flex min-h-[var(--tone-control-h-md)] flex-wrap items-center gap-1.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 py-1.5 shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-text",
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
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          transition: { duration: 0.12, ease: TONE_EASE_OUT },
                        }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  className={toneCn(
                    "inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium transition-colors",
                    isArmed
                      ? "border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                  )}
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={isZh ? `移除 ${tag}` : `Remove ${tag}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!disabled) onChange(value.filter((t) => t !== tag));
                    }}
                    className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded-xs opacity-60 transition-opacity hover:opacity-100 disabled:cursor-not-allowed"
                  >
                    <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </motion.span>
              );
            })}
          </AnimatePresence>
          <input
            ref={setRefs}
            id={id}
            type="text"
            disabled={disabled}
            aria-label={ariaLabelProp}
            aria-invalid={hasError ? true : ariaInvalidProp}
            aria-describedby={describedBy}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setArmLast(false);
            }}
            onKeyDown={(e) => {
              if (disabled || isImeComposing(e)) return;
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
                  : isZh
                    ? "添加..."
                    : "Add..."
            }
            className="min-w-[88px] flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed sm:text-[length:var(--tone-text-caption)]"
          />
        </div>
        {errorMessage && (
          <p
            id={errorId}
            role="alert"
            className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-danger-ink)]"
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

ToneTagInput.displayName = "ToneTagInput";

export const TagInput = ToneTagInput;
export type TagInputProps = ToneTagInputProps;

export interface ToneNumberFieldProps {
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  smallStep?: number;
  largeStep?: number;
  label?: string;
  placeholder?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  format?: Intl.NumberFormatOptions;
  size?: "sm" | "md";
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  allowWheelScrub?: boolean;
  /** Enable horizontal pointer-drag scrubbing on the field label (default `true` when `label` is set). */
  scrub?: boolean;
  error?: string | boolean | null;
  id?: string;
  name?: string;
  locale?: "zh" | "en";
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

/**
 * Accessible numeric stepper input backed by `@base-ui/react/number-field` with tabular numerals and tactile step buttons.
 */
export const ToneNumberField = React.forwardRef<HTMLInputElement, ToneNumberFieldProps>(
  function ToneNumberField(
    {
      value,
      defaultValue,
      onValueChange,
      min,
      max,
      step = 1,
      smallStep,
      largeStep,
      label,
      placeholder,
      prefix,
      suffix,
      format,
      size = "md",
      disabled = false,
      readOnly = false,
      required = false,
      allowWheelScrub = false,
      scrub = true,
      error,
      id: idProp,
      name,
      locale: localeProp,
      "aria-label": ariaLabelProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const autoId = React.useId();
    const id = idProp ?? autoId;
    const errorId = `${id}-error`;

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;
    const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
    const describedBy =
      [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") ||
      undefined;

    const heightClass =
      size === "sm" ? "h-[var(--tone-control-h-sm)]" : "h-[var(--tone-control-h-md)]";
    const btnWidthClass = size === "sm" ? "w-8" : "w-9";

    return (
      <div className={toneCn("min-w-0 space-y-1.5", className)}>
        <BaseNumberField.Root
          id={id}
          name={name}
          value={value}
          defaultValue={defaultValue}
          min={min}
          max={max}
          step={step}
          smallStep={smallStep}
          largeStep={largeStep}
          format={format}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          allowWheelScrub={allowWheelScrub}
          onValueChange={(next, details) => {
            if (details.reason === "increment-press" || details.reason === "decrement-press") {
              triggerToneHaptic("selection");
            }
            onValueChange?.(next);
          }}
          className="flex min-w-0 flex-col gap-1.5"
        >
          {label &&
            (scrub && !disabled && !readOnly ? (
              <BaseNumberField.ScrubArea className="inline-flex w-fit cursor-ew-resize items-center gap-1.5 select-none">
                <label
                  htmlFor={id}
                  style={{ fontFamily: "var(--tone-font-sans)" }}
                  className="cursor-ew-resize text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
                >
                  {label}
                  {required && (
                    <span aria-hidden="true" className="ml-0.5 text-[var(--tone-danger)]">
                      *
                    </span>
                  )}
                </label>
                <MoveHorizontal
                  size={12}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="text-[var(--tone-ink-faint)] opacity-70"
                />
                <BaseNumberField.ScrubAreaCursor className="pointer-events-none flex h-6 w-6 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)]">
                  <MoveHorizontal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </BaseNumberField.ScrubAreaCursor>
              </BaseNumberField.ScrubArea>
            ) : (
              <label
                htmlFor={id}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
              >
                {label}
                {required && (
                  <span aria-hidden="true" className="ml-0.5 text-[var(--tone-danger)]">
                    *
                  </span>
                )}
              </label>
            ))}
          <BaseNumberField.Group
            className={toneCn(
              "inline-flex w-full min-w-0 items-stretch overflow-hidden rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
              heightClass,
              hasError
                ? "border-[var(--tone-danger)]"
                : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            <BaseNumberField.Decrement
              aria-label={isZh ? "减少数值" : "Decrease value"}
              className={toneCn(
                "tone-pressable tone-focus inline-flex shrink-0 cursor-pointer items-center justify-center border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40",
                btnWidthClass
              )}
            >
              <Minus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </BaseNumberField.Decrement>
            <div className="flex min-w-0 flex-1 items-center gap-1 px-2.5">
              {prefix && (
                <span className="shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)] select-none">
                  {prefix}
                </span>
              )}
              <BaseNumberField.Input
                ref={forwardedRef}
                placeholder={placeholder}
                aria-label={ariaLabelProp}
                aria-labelledby={ariaLabelledbyProp}
                aria-describedby={describedBy}
                aria-invalid={hasError ? true : ariaInvalidProp}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-tabular w-full min-w-0 bg-transparent text-center text-[16px] font-medium text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
              />
              {suffix && (
                <span className="shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)] select-none">
                  {suffix}
                </span>
              )}
            </div>
            <BaseNumberField.Increment
              aria-label={isZh ? "增加数值" : "Increase value"}
              className={toneCn(
                "tone-pressable tone-focus inline-flex shrink-0 cursor-pointer items-center justify-center border-l border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40",
                btnWidthClass
              )}
            >
              <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </BaseNumberField.Increment>
          </BaseNumberField.Group>
        </BaseNumberField.Root>
        {errorMessage && (
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    );
  }
);

ToneNumberField.displayName = "ToneNumberField";

export const NumberField = ToneNumberField;
export type NumberFieldProps = ToneNumberFieldProps;

export interface ToneInputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md";
  invalid?: boolean;
  disabled?: boolean;
}

/**
 * Composite input wrapper aligning leading/trailing addons, inline labels, and inputs inside a single hairline frame.
 */
export const ToneInputGroup = React.forwardRef<HTMLDivElement, ToneInputGroupProps>(
  function ToneInputGroup(
    { size = "md", invalid = false, disabled = false, className = "", style, children, ...rest },
    ref
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-invalid={invalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "flex w-full min-w-0 items-stretch overflow-hidden rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
          "[&>[data-tone-input-root]]:h-full [&>[data-tone-input-root]]:min-w-0 [&>[data-tone-input-root]]:flex-1 [&>[data-tone-input-root]]:space-y-0",
          "[&_input]:h-full [&_input]:min-w-0 [&_input]:flex-1 [&_input]:rounded-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:shadow-none [&_input]:focus-visible:shadow-none",
          size === "sm" ? "h-[var(--tone-control-h-sm)]" : "h-[var(--tone-control-h-md)]",
          invalid
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneInputGroup.displayName = "ToneInputGroup";

export interface ToneInputGroupAddonProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "inline-start" | "inline-end";
}

export const ToneInputGroupAddon = React.forwardRef<HTMLDivElement, ToneInputGroupAddonProps>(
  function ToneInputGroupAddon({ align = "inline-start", className = "", children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        data-align={align}
        className={toneCn(
          "inline-flex shrink-0 items-center gap-1.5 bg-[var(--tone-bg-subtle)] px-2.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] select-none",
          align === "inline-start"
            ? "border-r border-[var(--tone-border)]"
            : "border-l border-[var(--tone-border)]",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneInputGroupAddon.displayName = "ToneInputGroupAddon";

export const ToneInputGroupText = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(function ToneInputGroupText({ className = "", children, ...rest }, ref) {
  return (
    <span
      ref={ref}
      className={toneCn(
        "inline-flex items-center gap-1 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap text-[var(--tone-ink-muted)]",
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
});

ToneInputGroupText.displayName = "ToneInputGroupText";

export const InputGroup = ToneInputGroup;
export const InputGroupAddon = ToneInputGroupAddon;
export const InputGroupText = ToneInputGroupText;
export type InputGroupProps = ToneInputGroupProps;
export type InputGroupAddonProps = ToneInputGroupAddonProps;

export interface ToneButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  attached?: boolean;
}

/**
 * Joined horizontal or vertical button group that fuses adjacent radii and collapses shared 1px borders.
 */
export const ToneButtonGroup = React.forwardRef<HTMLDivElement, ToneButtonGroupProps>(
  function ToneButtonGroup(
    { orientation = "horizontal", attached = true, className = "", children, ...rest },
    ref
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-orientation={orientation}
        className={toneCn(
          "inline-flex",
          orientation === "vertical" ? "flex-col items-stretch" : "flex-row items-center",
          attached
            ? orientation === "vertical"
              ? "[&>*]:rounded-none [&>*:first-child]:rounded-t-[var(--tone-radius-md)] [&>*:last-child]:rounded-b-[var(--tone-radius-md)] [&>*:not(:first-child)]:-mt-px [&>*:hover]:relative [&>*:hover]:z-[1] [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*[data-active]]:relative [&>*[data-active]]:z-[2]"
              : "[&>*]:rounded-none [&>*:first-child]:rounded-l-[var(--tone-radius-md)] [&>*:last-child]:rounded-r-[var(--tone-radius-md)] [&>*:not(:first-child)]:-ml-px [&>*:hover]:relative [&>*:hover]:z-[1] [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*[data-active]]:relative [&>*[data-active]]:z-[2]"
            : "gap-1.5",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneButtonGroup.displayName = "ToneButtonGroup";

export const ButtonGroup = ToneButtonGroup;
export type ButtonGroupProps = ToneButtonGroupProps;

export interface ToneFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  errors?: Record<string, string | string[]>;
  validationMode?: "onSubmit" | "onBlur" | "onChange";
  onFormSubmit?: (formValues: Record<string, unknown>) => void;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

/**
 * Accessible form container powered by `@base-ui/react/form` with consolidated server/client validation errors.
 */
export const ToneForm = React.forwardRef<HTMLFormElement, ToneFormProps>(function ToneForm(
  {
    errors,
    validationMode = "onSubmit",
    onFormSubmit,
    onSubmit,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  return (
    <ToneFormErrorsContext.Provider value={errors}>
      <BaseForm
        ref={ref}
        errors={errors}
        validationMode={validationMode}
        onFormSubmit={onFormSubmit ? (values) => onFormSubmit(values) : undefined}
        onSubmit={onSubmit}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn("flex w-full min-w-0 flex-col gap-4", className)}
        {...rest}
      >
        {children}
      </BaseForm>
    </ToneFormErrorsContext.Provider>
  );
});

ToneForm.displayName = "ToneForm";

export interface ToneFieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "plain" | "card";
}

/**
 * Accessible grouped fieldset backed by `@base-ui/react/fieldset` with crisp legend and optional card surface.
 */
export const ToneFieldset = React.forwardRef<HTMLFieldSetElement, ToneFieldsetProps>(
  function ToneFieldset(
    {
      legend,
      description,
      variant = "plain",
      disabled = false,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    return (
      <BaseFieldset.Root
        ref={ref}
        disabled={disabled}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "m-0 flex min-w-0 flex-col gap-3 border-0 p-0",
          variant === "card" &&
            "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]",
          disabled && "opacity-60",
          className
        )}
        {...rest}
      >
        {(legend || description) && (
          <div className="space-y-0.5">
            {legend && (
              <BaseFieldset.Legend className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                {legend}
              </BaseFieldset.Legend>
            )}
            {description && (
              <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="flex min-w-0 flex-col gap-3">{children}</div>
      </BaseFieldset.Root>
    );
  }
);

ToneFieldset.displayName = "ToneFieldset";

export const Form = ToneForm;
export const Fieldset = ToneFieldset;
export type FormProps = ToneFormProps;
export type FieldsetProps = ToneFieldsetProps;

export interface ToneCalendarRange {
  from?: string;
  to?: string;
}

export interface ToneCalendarProps {
  /** Single-date or range selection mode (default `"single"`). */
  mode?: "single" | "range";
  /** Controlled ISO date string (`YYYY-MM-DD`) in single mode. */
  value?: string;
  /** Initial uncontrolled ISO date string (`YYYY-MM-DD`) in single mode. */
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
  /** Controlled ISO date range in range mode. */
  rangeValue?: ToneCalendarRange;
  /** Initial uncontrolled range in range mode. */
  defaultRangeValue?: ToneCalendarRange;
  onRangeChange?: (range: ToneCalendarRange) => void;
  minDate?: string;
  maxDate?: string;
  isDateDisabled?: (isoDate: string) => boolean;
  /** First day of week: `0` = Sunday, `1` = Monday (defaults to `1` for `zh`, `0` for `en`). */
  weekStartsOn?: 0 | 1;
  showTodayButton?: boolean;
  /** Render borderless without outer card chrome (for embedding inside popovers or sheets). */
  embedded?: boolean;
  /** Enlarged touch targets for bottom sheets and mobile surfaces. */
  touch?: boolean;
  locale?: ToneLocale;
  className?: string;
}

function parseIsoDate(iso?: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const parts = iso.split("-").map(Number);
  const [y, m, d] = parts;
  if (
    parts.length !== 3 ||
    !Number.isFinite(y) ||
    !Number.isFinite(m) ||
    !Number.isFinite(d) ||
    y! < 1900 ||
    m! < 1 ||
    m! > 12 ||
    d! < 1 ||
    d! > 31
  ) {
    return null;
  }
  return { year: y!, month: m! - 1, day: d! };
}

function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

type CalendarPanelView = "days" | "months" | "years";

/**
 * Standalone interactive calendar primitive with real roving-tabindex keyboard grid navigation,
 * quick month/year jump picker, configurable week start, single & range modes, and bilingual labels.
 */
export function ToneCalendar({
  mode = "single",
  value: controlledValue,
  defaultValue,
  onChange,
  rangeValue: controlledRange,
  defaultRangeValue,
  onRangeChange,
  minDate,
  maxDate,
  isDateDisabled,
  weekStartsOn: weekStartsOnProp,
  showTodayButton = true,
  embedded = false,
  touch = false,
  locale: localeProp,
  className = "",
}: ToneCalendarProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const weekStartsOn: 0 | 1 = weekStartsOnProp ?? (isZh ? 1 : 0);

  const today = React.useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
      iso: formatIsoDate(now.getFullYear(), now.getMonth(), now.getDate()),
    };
  }, []);

  const [uncontrolledValue, setUncontrolledValue] = React.useState<string>(defaultValue ?? "");
  const isSingleControlled = controlledValue !== undefined;
  const activeValue = isSingleControlled ? controlledValue : uncontrolledValue;

  const [uncontrolledRange, setUncontrolledRange] = React.useState<ToneCalendarRange>(
    () => defaultRangeValue ?? {}
  );
  const isRangeControlled = controlledRange !== undefined;
  const activeRange = isRangeControlled ? controlledRange : uncontrolledRange;

  const [hoverIso, setHoverIso] = React.useState<string | null>(null);
  const [panelView, setPanelView] = React.useState<CalendarPanelView>("days");
  const [slideDir, setSlideDir] = React.useState(1);

  const anchorIso = mode === "range" ? (activeRange.from ?? activeRange.to ?? "") : activeValue;
  const parsedAnchor = React.useMemo(() => parseIsoDate(anchorIso), [anchorIso]);

  const [view, setView] = React.useState<{ year: number; month: number }>(() => ({
    year: parsedAnchor?.year ?? today.year,
    month: parsedAnchor?.month ?? today.month,
  }));

  const [focusedIso, setFocusedIso] = React.useState<string>(
    () => parsedAnchor ? anchorIso : today.iso
  );
  const cellRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  React.useEffect(() => {
    if (!parsedAnchor) return;
    setView((prev) =>
      prev.year === parsedAnchor.year && prev.month === parsedAnchor.month
        ? prev
        : { year: parsedAnchor.year, month: parsedAnchor.month }
    );
    setFocusedIso(anchorIso);
  }, [parsedAnchor, anchorIso]);

  const checkDisabled = React.useCallback(
    (iso: string) => {
      if (minDate && iso < minDate) return true;
      if (maxDate && iso > maxDate) return true;
      return Boolean(isDateDisabled?.(iso));
    },
    [minDate, maxDate, isDateDisabled]
  );

  const selectIso = React.useCallback(
    (iso: string) => {
      if (checkDisabled(iso)) return;
      triggerToneHaptic("selection");
      setFocusedIso(iso);

      if (mode === "range") {
        let nextRange: ToneCalendarRange;
        if (!activeRange.from || (activeRange.from && activeRange.to)) {
          nextRange = { from: iso, to: undefined };
        } else if (iso < activeRange.from) {
          nextRange = { from: iso, to: activeRange.from };
        } else {
          nextRange = { from: activeRange.from, to: iso };
        }
        if (!isRangeControlled) setUncontrolledRange(nextRange);
        onRangeChange?.(nextRange);
        return;
      }

      if (!isSingleControlled) setUncontrolledValue(iso);
      onChange?.(iso);
    },
    [
      checkDisabled,
      mode,
      activeRange.from,
      activeRange.to,
      isRangeControlled,
      onRangeChange,
      isSingleControlled,
      onChange,
    ]
  );

  const shiftMonth = (delta: number) => {
    setSlideDir(delta >= 0 ? 1 : -1);
    setView((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const shiftYearBlock = (deltaYears: number) => {
    setSlideDir(deltaYears >= 0 ? 1 : -1);
    setView((prev) => ({ year: Math.max(1900, prev.year + deltaYears), month: prev.month }));
  };

  const monthNamesEn = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthShortEn = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const weekdaysBase = isZh
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const weekdays =
    weekStartsOn === 1 ? [...weekdaysBase.slice(1), weekdaysBase[0]!] : weekdaysBase;

  const firstWeekdayRaw = new Date(view.year, view.month, 1).getDay();
  const leadingOffset = (firstWeekdayRaw - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const prevMonthDays = new Date(view.year, view.month, 0).getDate();

  const cells: Array<{
    iso: string;
    day: number;
    outside: boolean;
  }> = [];

  for (let i = leadingOffset - 1; i >= 0; i -= 1) {
    const prevDate = new Date(view.year, view.month - 1, prevMonthDays - i);
    cells.push({
      iso: formatIsoDate(prevDate.getFullYear(), prevDate.getMonth(), prevDate.getDate()),
      day: prevDate.getDate(),
      outside: true,
    });
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      iso: formatIsoDate(view.year, view.month, d),
      day: d,
      outside: false,
    });
  }
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailing; d += 1) {
    const nextDate = new Date(view.year, view.month + 1, d);
    cells.push({
      iso: formatIsoDate(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate()),
      day: nextDate.getDate(),
      outside: true,
    });
  }

  // Roving tabindex: exactly one cell in the grid has tabIndex={0}
  const tabStopIso = React.useMemo(() => {
    if (cells.some((c) => c.iso === focusedIso && !checkDisabled(c.iso))) return focusedIso;
    if (anchorIso && cells.some((c) => c.iso === anchorIso && !checkDisabled(c.iso))) {
      return anchorIso;
    }
    if (cells.some((c) => c.iso === today.iso && !checkDisabled(c.iso))) return today.iso;
    const firstInMonth = cells.find((c) => !c.outside && !checkDisabled(c.iso));
    return firstInMonth?.iso ?? cells[0]?.iso ?? "";
  }, [cells, focusedIso, anchorIso, today.iso, checkDisabled]);

  const focusDateCell = React.useCallback((nextDate: Date, dir: number) => {
    const nextIso = formatIsoDate(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate());
    setSlideDir(dir);
    setFocusedIso(nextIso);
    setView((prev) =>
      prev.year === nextDate.getFullYear() && prev.month === nextDate.getMonth()
        ? prev
        : { year: nextDate.getFullYear(), month: nextDate.getMonth() }
    );
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        cellRefs.current[nextIso]?.focus();
      });
    }
  }, []);

  const handleCellKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, iso: string) => {
    const p = parseIsoDate(iso);
    if (!p) return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month, p.day - 1), -1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month, p.day + 1), 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month, p.day - 7), -1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month, p.day + 7), 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      const dow = new Date(p.year, p.month, p.day).getDay();
      const offset = (dow - weekStartsOn + 7) % 7;
      focusDateCell(new Date(p.year, p.month, p.day - offset), -1);
    } else if (e.key === "End") {
      e.preventDefault();
      const dow = new Date(p.year, p.month, p.day).getDay();
      const offset = 6 - ((dow - weekStartsOn + 7) % 7);
      focusDateCell(new Date(p.year, p.month, p.day + offset), 1);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month - (e.shiftKey ? 12 : 1), p.day), -1);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      focusDateCell(new Date(p.year, p.month + (e.shiftKey ? 12 : 1), p.day), 1);
    }
  };

  const rangePreview = React.useMemo(() => {
    if (mode !== "range" || !activeRange.from) return null;
    const end = activeRange.to ?? hoverIso;
    if (!end) return { start: activeRange.from, end: activeRange.from };
    return end < activeRange.from
      ? { start: end, end: activeRange.from }
      : { start: activeRange.from, end };
  }, [mode, activeRange.from, activeRange.to, hoverIso]);

  const yearBlockStart = Math.floor(view.year / 12) * 12;
  const headerLabel =
    panelView === "years"
      ? `${yearBlockStart} – ${yearBlockStart + 11}`
      : panelView === "months"
        ? isZh
          ? `${view.year} 年`
          : `${view.year}`
        : isZh
          ? `${view.year} 年 ${view.month + 1} 月`
          : `${monthNamesEn[view.month]} ${view.year}`;

  const handlePrev = () => {
    if (panelView === "years") shiftYearBlock(-12);
    else if (panelView === "months") shiftYearBlock(-1);
    else shiftMonth(-1);
  };

  const handleNext = () => {
    if (panelView === "years") shiftYearBlock(12);
    else if (panelView === "months") shiftYearBlock(1);
    else shiftMonth(1);
  };

  const cyclePanelView = () => {
    setPanelView((prev) => (prev === "days" ? "months" : prev === "months" ? "years" : "days"));
  };

  const footerReadout =
    mode === "range"
      ? activeRange.from
        ? activeRange.to
          ? `${activeRange.from} → ${activeRange.to}`
          : `${activeRange.from} → …`
        : isZh
          ? "选择起止日期"
          : "Select date range"
      : activeValue || (isZh ? "未选择日期" : "No date selected");

  return (
    <div
      role="group"
      aria-label={isZh ? "日历" : "Calendar"}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "w-full text-[var(--tone-ink)] select-none",
        embedded
          ? ""
          : "max-w-[300px] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3.5 shadow-[var(--tone-shadow-xs)]",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={
            panelView === "days"
              ? isZh
                ? "上个月"
                : "Previous month"
              : isZh
                ? "上一段"
                : "Previous"
          }
          className={toneCn(
            "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            touch ? "h-9 w-9" : "h-7 w-7"
          )}
        >
          <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </button>

        <button
          type="button"
          onClick={cyclePanelView}
          aria-label={isZh ? "切换年月视图" : "Switch month or year view"}
          className="tone-focus tone-tabular inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-caption)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
        >
          <span>{headerLabel}</span>
          <ChevronDown
            size={12}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={toneCn(
              "text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)]",
              panelView !== "days" && "rotate-180"
            )}
          />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={
            panelView === "days"
              ? isZh
                ? "下个月"
                : "Next month"
              : isZh
                ? "下一段"
                : "Next"
          }
          className={toneCn(
            "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            touch ? "h-9 w-9" : "h-7 w-7"
          )}
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </button>
      </div>

      {panelView === "months" && (
        <div className="grid grid-cols-3 gap-1.5 py-1">
          {Array.from({ length: 12 }, (_, mIdx) => {
            const isCurrent = mIdx === view.month;
            return (
              <button
                key={mIdx}
                type="button"
                onClick={() => {
                  setView((prev) => ({ ...prev, month: mIdx }));
                  setPanelView("days");
                }}
                className={toneCn(
                  "tone-focus tone-tabular h-9 cursor-pointer rounded-[var(--tone-radius-md)] text-[length:var(--tone-text-sm)] font-medium transition-colors",
                  isCurrent
                    ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                {isZh ? `${mIdx + 1} 月` : monthShortEn[mIdx]}
              </button>
            );
          })}
        </div>
      )}

      {panelView === "years" && (
        <div className="grid grid-cols-3 gap-1.5 py-1">
          {Array.from({ length: 12 }, (_, idx) => {
            const y = yearBlockStart + idx;
            const isCurrent = y === view.year;
            return (
              <button
                key={y}
                type="button"
                onClick={() => {
                  setView((prev) => ({ ...prev, year: y }));
                  setPanelView("months");
                }}
                className={toneCn(
                  "tone-focus tone-tabular h-9 cursor-pointer rounded-[var(--tone-radius-md)] text-[length:var(--tone-text-sm)] font-medium transition-colors",
                  isCurrent
                    ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                {y}
              </button>
            );
          })}
        </div>
      )}

      {panelView === "days" && (
        <>
          <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
            {weekdays.map((wd) => (
              <span
                key={wd}
                className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
              >
                {wd}
              </span>
            ))}
          </div>

          <ToneTransitionPanel activeKey={`${view.year}-${view.month}`} direction={slideDir}>
            <div
              role="grid"
              onMouseLeave={() => setHoverIso(null)}
              className="grid grid-cols-7 gap-y-1 gap-x-0.5"
            >
              {cells.map((cell) => {
                const isSingleSelected = mode === "single" && activeValue === cell.iso;
                const isRangeEdge =
                  mode === "range" &&
                  (activeRange.from === cell.iso || activeRange.to === cell.iso);
                const isInRange =
                  mode === "range" &&
                  rangePreview !== null &&
                  cell.iso > rangePreview.start &&
                  cell.iso < rangePreview.end;
                const selected = isSingleSelected || isRangeEdge;
                const isToday = cell.iso === today.iso;
                const disabled = checkDisabled(cell.iso);
                const isTabStop = cell.iso === tabStopIso;

                return (
                  <button
                    key={cell.iso}
                    ref={(el) => {
                      cellRefs.current[cell.iso] = el;
                    }}
                    type="button"
                    tabIndex={disabled ? -1 : isTabStop ? 0 : -1}
                    disabled={disabled}
                    aria-label={cell.iso}
                    aria-pressed={selected}
                    aria-current={isToday ? "date" : undefined}
                    onMouseEnter={() => {
                      if (mode === "range" && !disabled) setHoverIso(cell.iso);
                    }}
                    onFocus={() => setFocusedIso(cell.iso)}
                    onClick={() => selectIso(cell.iso)}
                    onKeyDown={(e) => handleCellKeyDown(e, cell.iso)}
                    className={toneCn(
                      "tone-tabular tone-focus relative flex w-full items-center justify-center rounded-[var(--tone-radius-sm)] font-medium transition-colors duration-[var(--tone-dur-instant)]",
                      touch
                        ? "h-10 text-[length:var(--tone-text-base)]"
                        : "h-8 text-[length:var(--tone-text-sm)]",
                      selected
                        ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
                        : isInRange
                          ? "rounded-none bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                          : isToday
                            ? "border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                            : cell.outside
                              ? "text-[var(--tone-ink-disabled)] hover:bg-[var(--tone-bg-hover)]"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      disabled ? "cursor-not-allowed opacity-35" : "cursor-pointer"
                    )}
                  >
                    <span>{cell.day}</span>
                    {isToday && !selected && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 h-1 w-1 rounded-full bg-[var(--tone-accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </ToneTransitionPanel>
        </>
      )}

      {showTodayButton && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
          <span className="tone-tabular truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
            {footerReadout}
          </span>
          <button
            type="button"
            disabled={checkDisabled(today.iso)}
            onClick={() => {
              setPanelView("days");
              setView({ year: today.year, month: today.month });
              selectIso(today.iso);
            }}
            className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-xs)] px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-accent-ink)] transition-colors hover:bg-[var(--tone-accent-soft)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isZh ? "今天" : "Today"}
          </button>
        </div>
      )}
    </div>
  );
}

export const Calendar = ToneCalendar;
export type CalendarProps = ToneCalendarProps;
export type CalendarRange = ToneCalendarRange;

/**
 * Accessible date picker composing `ToneCalendar` inside `TonePopover` (desktop) or `ToneSheet` (mobile).
 */
export interface ToneDatePickerProps {
  value?: string; // YYYY-MM-DD
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
  minDate?: string;
  maxDate?: string;
  isDateDisabled?: (isoDate: string) => boolean;
  weekStartsOn?: 0 | 1;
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
      value: controlledValue,
      defaultValue = "",
      onChange,
      minDate,
      maxDate,
      isDateDisabled,
      weekStartsOn,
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

    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const activeValue = isControlled ? controlledValue : uncontrolledValue;

    const [open, setOpen] = React.useState(false);
    const closeTimerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
      return () => {
        if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      };
    }, []);

    const handleSelect = (iso: string) => {
      if (!isControlled) setUncontrolledValue(iso);
      onChange?.(iso);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      if (reduced) {
        setOpen(false);
      } else {
        closeTimerRef.current = window.setTimeout(() => setOpen(false), 90);
      }
    };

    const displayLabel = activeValue || (isZh ? "选择日期" : "Select date");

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
          "w-full justify-between gap-2 bg-[var(--tone-bg-input)] font-normal",
          hasError && "border-[var(--tone-danger)]"
        )}
      >
        <span className="inline-flex items-center gap-2">
          <CalendarIcon
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="text-[var(--tone-ink-muted)]"
          />
          <span
            className={toneCn(
              "tone-tabular text-[length:var(--tone-text-caption)]",
              activeValue ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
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
      <ToneCalendar
        embedded
        touch={useSheet}
        value={activeValue}
        onChange={handleSelect}
        minDate={minDate}
        maxDate={maxDate}
        isDateDisabled={isDateDisabled}
        weekStartsOn={weekStartsOn}
        locale={locale}
        className={useSheet ? "mx-auto max-w-[320px]" : ""}
      />
    );

    return (
      <>
        {name && (
          <input
            type="hidden"
            name={name}
            value={activeValue}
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
            className={toneCn("w-[288px] p-3", className)}
            trigger={triggerButton}
          >
            {calendarBody}
          </TonePopover>
        )}
      </>
    );
  }
);

export const DatePicker = ToneDatePicker;
export type DatePickerProps = ToneDatePickerProps;

export interface ToneBreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface ToneBreadcrumbProps {
  items: ReadonlyArray<ToneBreadcrumbItem>;
  /** Collapse middle crumbs into an interactive ellipsis menu when `items.length > maxItems`. */
  maxItems?: number;
  /** Custom separator node between crumbs (defaults to `ChevronRight`). */
  separator?: React.ReactNode;
  className?: string;
}

export function ToneBreadcrumb({
  items,
  maxItems,
  separator,
  className = "",
}: ToneBreadcrumbProps) {
  const shouldCollapse =
    typeof maxItems === "number" && maxItems >= 3 && items.length > maxItems;

  const visibleHead = shouldCollapse ? items.slice(0, 1) : items;
  const hiddenMiddle = shouldCollapse ? items.slice(1, items.length - (maxItems - 2)) : [];
  const visibleTail = shouldCollapse ? items.slice(items.length - (maxItems - 2)) : [];

  const sepNode = separator ?? (
    <ChevronRight
      size={13}
      strokeWidth={TONE_ICON_STROKE}
      absoluteStrokeWidth
      aria-hidden="true"
      className="shrink-0 text-[var(--tone-ink-faint)]"
    />
  );

  const renderCrumb = (item: ToneBreadcrumbItem, isLast: boolean) => {
    const content = (
      <span className="inline-flex items-center gap-1.5">
        {item.icon && <span className="inline-flex shrink-0 opacity-75">{item.icon}</span>}
        <span>{item.label}</span>
      </span>
    );

    if (isLast) {
      return (
        <span aria-current="page" className="font-medium text-[var(--tone-ink)]">
          {content}
        </span>
      );
    }
    if (item.href) {
      return (
        <a
          href={item.href}
          onClick={item.onClick}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          {content}
        </a>
      );
    }
    if (item.onClick) {
      return (
        <button
          type="button"
          onClick={item.onClick}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          {content}
        </button>
      );
    }
    return <span className="text-[var(--tone-ink-muted)]">{content}</span>;
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={toneCn(
        "flex flex-wrap items-center gap-1 text-[length:var(--tone-text-sm)]",
        className
      )}
    >
      {visibleHead.map((item, idx) => {
        const isLast = !shouldCollapse && idx === visibleHead.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && sepNode}
            {renderCrumb(item, isLast)}
          </React.Fragment>
        );
      })}

      {shouldCollapse && hiddenMiddle.length > 0 && (
        <>
          {sepNode}
          <ToneDropdownMenu
            align="start"
            trigger={
              <button
                type="button"
                aria-label="More breadcrumbs"
                className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <MoreHorizontal size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            }
            items={hiddenMiddle.map((hidden, hIdx) => ({
              id: `crumb-${hIdx}`,
              label: hidden.label,
              icon: hidden.icon,
              onSelect: () => {
                if (hidden.onClick) hidden.onClick();
                else if (hidden.href && typeof window !== "undefined") {
                  window.location.assign(hidden.href);
                }
              },
            }))}
          />
          {visibleTail.map((item, tIdx) => {
            const isLast = tIdx === visibleTail.length - 1;
            return (
              <React.Fragment key={`tail-${item.label}-${tIdx}`}>
                {sepNode}
                {renderCrumb(item, isLast)}
              </React.Fragment>
            );
          })}
        </>
      )}
    </nav>
  );
}

export const Breadcrumb = ToneBreadcrumb;
export type BreadcrumbItem = ToneBreadcrumbItem;
export type BreadcrumbProps = ToneBreadcrumbProps;

export interface TonePaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: ReadonlyArray<number>;
  onPageSizeChange?: (size: number) => void;
  totalItems?: number;
  /** Render numbered page buttons with smart ellipsis (default `true`). */
  showPageNumbers?: boolean;
  /** Number of sibling pages on each side of the current page (default `1`). */
  siblingCount?: number;
  locale?: ToneLocale;
  className?: string;
}

type PageToken = number | "ellipsis-left" | "ellipsis-right";

function buildPageRange(current: number, total: number, siblings: number): PageToken[] {
  const totalSlots = siblings * 2 + 5;
  if (total <= totalSlots) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const leftSibling = Math.max(current - siblings, 1);
  const rightSibling = Math.min(current + siblings, total);
  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < total - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftCount = 3 + 2 * siblings;
    const head = Array.from({ length: leftCount }, (_, idx) => idx + 1);
    return [...head, "ellipsis-right", total];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightCount = 3 + 2 * siblings;
    const tail = Array.from({ length: rightCount }, (_, idx) => total - rightCount + 1 + idx);
    return [1, "ellipsis-left", ...tail];
  }

  const middle = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, idx) => leftSibling + idx
  );
  return [1, "ellipsis-left", ...middle, "ellipsis-right", total];
}

export function TonePagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  totalItems,
  showPageNumbers = true,
  siblingCount = 1,
  locale: localeProp,
  className = "",
}: TonePaginationProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);
  const tokens = React.useMemo(
    () => buildPageRange(safePage, safeCount, Math.max(0, siblingCount)),
    [safePage, safeCount, siblingCount]
  );

  return (
    <nav
      aria-label={isZh ? "分页导航" : "Pagination"}
      className={toneCn(
        "flex flex-wrap items-center justify-between gap-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]",
        className
      )}
    >
      <div className="flex items-center gap-2.5">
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

      <div className="flex flex-wrap items-center gap-1">
        <span className="tone-tabular px-1.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
          {safePage} / {safeCount}
        </span>
        <ToneButton
          variant="outline"
          size="icon-sm"
          disabled={safePage <= 1}
          aria-label={isZh ? "首页" : "First page"}
          onClick={() => onPageChange(1)}
        >
          <ChevronsLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon-sm"
          disabled={safePage <= 1}
          aria-label={isZh ? "上一页" : "Previous page"}
          onClick={() => onPageChange(safePage - 1)}
        >
          <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>

        {showPageNumbers && (
          <div className="mx-0.5 flex items-center gap-1">
            {tokens.map((tok) => {
              if (typeof tok !== "number") {
                return (
                  <span
                    key={tok}
                    aria-hidden="true"
                    className="inline-flex h-[var(--tone-control-h-sm)] w-7 items-center justify-center text-[var(--tone-ink-faint)] select-none"
                  >
                    <MoreHorizontal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </span>
                );
              }
              const active = tok === safePage;
              return (
                <button
                  key={tok}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  aria-label={isZh ? `第 ${tok} 页` : `Page ${tok}`}
                  onClick={() => onPageChange(tok)}
                  className={toneCn(
                    "tone-pressable tone-focus tone-tabular inline-flex h-[var(--tone-control-h-sm)] min-w-[var(--tone-control-h-sm)] cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border px-2 text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "border-[var(--tone-border-hover)] bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {tok}
                </button>
              );
            })}
          </div>
        )}

        <ToneButton
          variant="outline"
          size="icon-sm"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "下一页" : "Next page"}
          onClick={() => onPageChange(safePage + 1)}
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon-sm"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "末页" : "Last page"}
          onClick={() => onPageChange(safeCount)}
        >
          <ChevronsRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
      </div>
    </nav>
  );
}

export const Pagination = TonePagination;
export type PaginationProps = TonePaginationProps;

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

  return (
    <BaseCollapsible.Root
      open={isOpen}
      onOpenChange={(next) => {
        if (controlledOpen === undefined) setInternalOpen(next);
        onOpenChange?.(next);
      }}
      className={className}
    >
      <BaseCollapsible.Trigger className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]">
        <span className="min-w-0 flex-1">{trigger}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--tone-ink-muted)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel className="h-[var(--collapsible-panel-height)] overflow-hidden opacity-100 transition-[height,opacity] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-drawer)] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
        <div className="px-2.5 pt-1 pb-2.5">{children}</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}

export const Collapsible = ToneCollapsible;

export interface ToneAccordionItem {
  id: string;
  title: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export type ToneAccordionVariant = "flush" | "bordered" | "cards";

export interface ToneAccordionProps {
  items: ReadonlyArray<ToneAccordionItem>;
  type?: "single" | "multiple";
  /** Controlled open item IDs. */
  value?: ReadonlyArray<string>;
  /** Initial uncontrolled open item IDs. */
  defaultValue?: ReadonlyArray<string>;
  onValueChange?: (value: string[]) => void;
  variant?: ToneAccordionVariant;
  className?: string;
}

export const ToneAccordion = React.forwardRef<HTMLDivElement, ToneAccordionProps>(
  function ToneAccordion(
    {
      items,
      type = "single",
      value: controlledValue,
      defaultValue = [],
      onValueChange,
      variant = "flush",
      className = "",
    },
    ref
  ) {
  const [uncontrolledIds, setUncontrolledIds] = React.useState<string[]>(() => [...defaultValue]);
  const isControlled = controlledValue !== undefined;
  const openIds = isControlled ? [...controlledValue] : uncontrolledIds;

  const rootClass =
    variant === "cards"
      ? "space-y-2"
      : variant === "bordered"
        ? "divide-y divide-[var(--tone-border)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]"
        : "divide-y divide-[var(--tone-border)]";

  return (
    <BaseAccordion.Root
      ref={ref}
      multiple={type === "multiple"}
      value={openIds}
      onValueChange={(next) => {
        const arr = (next as string[]).map(String);
        if (!isControlled) setUncontrolledIds(arr);
        onValueChange?.(arr);
      }}
      className={toneCn(rootClass, className)}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <BaseAccordion.Item
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className={toneCn(
              variant === "cards" &&
                "overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] transition-colors data-[open]:border-[var(--tone-border-strong)]"
            )}
          >
            <BaseAccordion.Header className="m-0">
              <BaseAccordion.Trigger
                disabled={item.disabled}
                className={toneCn(
                  "tone-focus group flex w-full items-center justify-between gap-3 py-[var(--tone-row-py)] text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)]",
                  variant === "flush"
                    ? "-mx-2 w-[calc(100%+1rem)] rounded-[var(--tone-radius-md)] px-2 hover:bg-[var(--tone-bg-hover)]"
                    : "px-4 hover:bg-[var(--tone-bg-hover)]",
                  item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  {item.icon && (
                    <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                      {item.icon}
                    </span>
                  )}
                  <span className="truncate">{item.title}</span>
                </span>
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
              </BaseAccordion.Trigger>
            </BaseAccordion.Header>
            <BaseAccordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden opacity-100 transition-[height,opacity] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-drawer)] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
              <div
                className={toneCn(
                  "pb-3.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]",
                  variant !== "flush" && "px-4"
                )}
              >
                {item.content}
              </div>
            </BaseAccordion.Panel>
          </BaseAccordion.Item>
        );
      })}
    </BaseAccordion.Root>
  );
});

ToneAccordion.displayName = "ToneAccordion";

export const Accordion = ToneAccordion;
export type AccordionItem = ToneAccordionItem;
export type AccordionVariant = ToneAccordionVariant;
export type AccordionProps = ToneAccordionProps;

export type ToneStepperStepStatus = "pending" | "active" | "done" | "error";

export interface ToneStepperStep {
  id: string;
  label: string;
  meta?: string;
  description?: React.ReactNode;
  status?: ToneStepperStepStatus;
  disabled?: boolean;
}

export interface ToneStepperProps {
  steps: ReadonlyArray<ToneStepperStep>;
  currentIndex: number;
  orientation?: "horizontal" | "vertical";
  onStepClick?: (index: number) => void;
  className?: string;
}

/**
 * Multi-step workflow stepper supporting horizontal and vertical layouts with distinct
 * done, active, pending, and error visual indicators.
 */
export function ToneStepper({
  steps,
  currentIndex,
  orientation = "horizontal",
  onStepClick,
  className = "",
}: ToneStepperProps) {
  const reduced = useReducedMotion();

  const resolveStatus = (step: ToneStepperStep, idx: number): ToneStepperStepStatus => {
    if (step.status) return step.status;
    if (idx < currentIndex) return "done";
    if (idx === currentIndex) return "active";
    return "pending";
  };

  const renderBadge = (status: ToneStepperStepStatus, idx: number) => (
    <motion.span
      layout={!reduced}
      animate={reduced ? undefined : { scale: status === "active" ? 1.05 : 1 }}
      transition={TONE_SPRING_SNAPPY}
      className={toneCn(
        "tone-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[length:var(--tone-text-xs)] font-semibold transition-colors",
        status === "done"
          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          : status === "active"
            ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[0_0_0_3px_var(--tone-bg-selected)]"
            : status === "error"
              ? "border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
              : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]"
      )}
    >
      {status === "done" ? (
        <ToneIconCheck size={12} strokeWidth={2.4} active />
      ) : status === "error" ? (
        <AlertCircle size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      ) : (
        idx + 1
      )}
    </motion.span>
  );

  if (orientation === "vertical") {
    return (
      <ol className={toneCn("m-0 flex list-none flex-col p-0", className)}>
        {steps.map((step, idx) => {
          const status = resolveStatus(step, idx);
          const clickable = Boolean(onStepClick) && !step.disabled;
          const isLast = idx === steps.length - 1;
          return (
            <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0">
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  disabled={!clickable}
                  aria-current={status === "active" ? "step" : undefined}
                  onClick={() => clickable && onStepClick?.(idx)}
                  className={toneCn(
                    "tone-focus rounded-full",
                    clickable ? "cursor-pointer" : "cursor-default",
                    step.disabled && "opacity-45"
                  )}
                >
                  {renderBadge(status, idx)}
                </button>
                {!isLast && (
                  <div className="mt-1.5 w-[1.5px] flex-1 overflow-hidden rounded-full bg-[var(--tone-border)]">
                    <motion.div
                      initial={false}
                      animate={{ scaleY: idx < currentIndex ? 1 : 0 }}
                      transition={
                        reduced ? { duration: 0 } : { duration: 0.3, ease: TONE_EASE_DRAWER }
                      }
                      style={{ originY: 0 }}
                      className="h-full w-full bg-[var(--tone-primary)]"
                    />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => clickable && onStepClick?.(idx)}
                    className={toneCn(
                      "tone-focus text-left text-[length:var(--tone-text-caption)] font-medium",
                      status === "error"
                        ? "text-[var(--tone-danger-ink)]"
                        : status === "active" || status === "done"
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)]",
                      clickable ? "cursor-pointer hover:underline" : "cursor-default"
                    )}
                  >
                    {step.label}
                  </button>
                  {step.meta && (
                    <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                      {step.meta}
                    </span>
                  )}
                </div>
                {step.description && (
                  <div className="mt-1 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                    {step.description}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <div className={toneCn("flex items-center", className)}>
      {steps.map((step, idx) => {
        const status = resolveStatus(step, idx);
        const clickable = Boolean(onStepClick) && !step.disabled;
        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!clickable}
              aria-current={status === "active" ? "step" : undefined}
              onClick={() => clickable && onStepClick?.(idx)}
              className={toneCn(
                "tone-focus group flex items-center gap-2 rounded-[var(--tone-radius-md)] text-left",
                clickable ? "cursor-pointer" : "cursor-default",
                step.disabled && "opacity-45"
              )}
            >
              {renderBadge(status, idx)}
              <span className="min-w-0">
                <span
                  className={toneCn(
                    "block truncate text-[length:var(--tone-text-sm)] font-medium",
                    status === "error"
                      ? "text-[var(--tone-danger-ink)]"
                      : status === "active" || status === "done"
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)]"
                  )}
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

export const Stepper = ToneStepper;
export type StepperStep = ToneStepperStep;
export type StepperStepStatus = ToneStepperStepStatus;
export type StepperProps = ToneStepperProps;

export interface ToneTimelineItem {
  id: string;
  title: string;
  time: string;
  detail?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  tone?: "neutral" | "success" | "info" | "warning" | "danger";
}

export interface ToneTimelineProps {
  items: ReadonlyArray<ToneTimelineItem>;
  className?: string;
}

/**
 * Chronological vertical event stream with surface-agnostic semantic nodes, optional icons/badges,
 * and staggered spring entrance.
 */
export function ToneTimeline({ items, className = "" }: ToneTimelineProps) {
  const hasIcons = items.some((item) => Boolean(item.icon));

  const tonePalette = (tone: ToneTimelineItem["tone"]) => {
    switch (tone) {
      case "success":
        return {
          dot: "var(--tone-success)",
          soft: "var(--tone-success-soft)",
          border: "var(--tone-success-border)",
          ink: "var(--tone-success-ink)",
        };
      case "info":
        return {
          dot: "var(--tone-info)",
          soft: "var(--tone-info-soft)",
          border: "var(--tone-info-border)",
          ink: "var(--tone-info-ink)",
        };
      case "warning":
        return {
          dot: "var(--tone-warning)",
          soft: "var(--tone-warning-soft)",
          border: "var(--tone-warning-border)",
          ink: "var(--tone-warning-ink)",
        };
      case "danger":
        return {
          dot: "var(--tone-danger)",
          soft: "var(--tone-danger-soft)",
          border: "var(--tone-danger-border)",
          ink: "var(--tone-danger-ink)",
        };
      default:
        return {
          dot: "var(--tone-primary)",
          soft: "var(--tone-bg-subtle)",
          border: "var(--tone-border-strong)",
          ink: "var(--tone-ink-secondary)",
        };
    }
  };

  return (
    <div className={toneCn("relative", hasIcons ? "pl-8" : "pl-6", className)}>
      <span
        aria-hidden="true"
        className={toneCn(
          "pointer-events-none absolute top-2.5 bottom-2.5 w-px bg-[var(--tone-border)]",
          hasIcons ? "left-[11px]" : "left-[7px]"
        )}
      />
      <ToneAnimatedList className="space-y-3.5">
        {items.map((item) => {
          const palette = tonePalette(item.tone);
          return (
            <ToneAnimatedItem key={item.id} className="relative">
              {item.icon ? (
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: palette.soft,
                    borderColor: palette.border,
                    color: palette.ink,
                  }}
                  className="absolute top-0 -left-8 flex h-6 w-6 items-center justify-center rounded-full border backdrop-blur-xs"
                >
                  {item.icon}
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: palette.soft,
                    borderColor: palette.border,
                  }}
                  className={toneCn(
                    "absolute top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border",
                    hasIcons ? "-left-[27px]" : "-left-[23.5px]"
                  )}
                >
                  <span
                    style={{ backgroundColor: palette.dot }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                </span>
              )}

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                    {item.title}
                  </span>
                  {item.badge && <span className="inline-flex shrink-0">{item.badge}</span>}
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
              {item.meta && (
                <div className="mt-1.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {item.meta}
                </div>
              )}
            </ToneAnimatedItem>
          );
        })}
      </ToneAnimatedList>
    </div>
  );
}

export const Timeline = ToneTimeline;
export type TimelineItem = ToneTimelineItem;
export type TimelineProps = ToneTimelineProps;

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

export const FileDropzone = ToneFileDropzone;
export type UploadFile = ToneUploadFile;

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
              "tone-pressable tone-focus relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] py-1.5 pr-2.5 text-left text-[length:var(--tone-text-sm)] transition-colors",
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
                className="truncate text-[length:var(--tone-text-sm)]"
              >
                {node.label}
              </span>
            </span>
            {node.badge && (
              <span className="relative z-10 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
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

export const TreeView = ToneTreeView;
export type TreeNode = ToneTreeNode;

export type ToneCodeLanguage = "tsx" | "ts" | "jsx" | "js" | "css" | "bash" | "sh" | "json" | "text";

export interface ToneCodeTab {
  id: string;
  label: string;
  code: string;
  language?: ToneCodeLanguage;
  highlightLines?: ReadonlyArray<number>;
}

export interface ToneCodeBlockProps {
  /** Multi-tab mode: array of code tabs. */
  tabs?: ReadonlyArray<ToneCodeTab>;
  /** Single-snippet shorthand when `tabs` is omitted. */
  code?: string;
  /** Optional header label for single-snippet mode. */
  title?: string;
  /** Syntax language for single-snippet mode (inferred from tab label if omitted). */
  language?: ToneCodeLanguage;
  /** 1-based line numbers to highlight with a soft accent gutter bar. */
  highlightLines?: ReadonlyArray<number>;
  showLineNumbers?: boolean;
  /** Enable/disable soft line wrapping toggle (default `false`). */
  defaultWrap?: boolean;
  /** Show wrap toggle control in header (default `true`). */
  showWrapToggle?: boolean;
  /** Disable built-in zero-dependency syntax highlighting (default `true`). */
  highlight?: boolean;
  locale?: ToneLocale;
  className?: string;
}

type TokenKind =
  | "plain"
  | "comment"
  | "string"
  | "keyword"
  | "type"
  | "number"
  | "tag"
  | "attr"
  | "punct";

interface CodeToken {
  kind: TokenKind;
  text: string;
}

const TOKEN_COLOR_STYLE: Record<TokenKind, React.CSSProperties | undefined> = {
  plain: undefined,
  comment: { color: "var(--tone-ink-faint)", fontStyle: "italic" },
  string: { color: "var(--tone-success-ink)" },
  keyword: { color: "var(--tone-ai-ink)" },
  type: { color: "var(--tone-info-ink)" },
  number: { color: "var(--tone-warning-ink)" },
  tag: { color: "var(--tone-accent-ink)" },
  attr: { color: "var(--tone-danger-ink)" },
  punct: { color: "var(--tone-ink-muted)" },
};

const TS_KEYWORDS = new Set([
  "import",
  "export",
  "from",
  "default",
  "function",
  "return",
  "const",
  "let",
  "var",
  "type",
  "interface",
  "extends",
  "implements",
  "class",
  "new",
  "async",
  "await",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "try",
  "catch",
  "finally",
  "throw",
  "typeof",
  "keyof",
  "readonly",
  "as",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "void",
]);

const BASH_KEYWORDS = new Set([
  "npx",
  "pnpm",
  "npm",
  "yarn",
  "bun",
  "git",
  "cd",
  "ls",
  "cat",
  "echo",
  "export",
  "curl",
  "node",
  "tsx",
  "shadcn",
  "add",
  "install",
  "run",
  "build",
  "dev",
]);

function inferCodeLanguage(tab?: ToneCodeTab, fallback?: ToneCodeLanguage): ToneCodeLanguage {
  if (tab?.language) return tab.language;
  if (fallback) return fallback;
  const label = (tab?.label ?? "").toLowerCase();
  if (label.endsWith(".css") || label.includes("css")) return "css";
  if (label.endsWith(".json") || label.includes("json")) return "json";
  if (
    label.endsWith(".sh") ||
    label.includes("bash") ||
    label.includes("cli") ||
    label.includes("pnpm") ||
    label.includes("npm") ||
    label.includes("yarn") ||
    label.includes("bun")
  ) {
    return "bash";
  }
  if (label.endsWith(".ts") || label.endsWith(".tsx") || label.endsWith(".jsx") || label.endsWith(".js")) {
    return "tsx";
  }
  const sample = (tab?.code ?? "").trimStart();
  if (sample.startsWith("{") || sample.startsWith("[")) return "json";
  if (sample.startsWith("--") || sample.startsWith(":root") || sample.startsWith("@import")) return "css";
  if (/^(?:npx|pnpm|npm|yarn|bun|curl|git)\b/.test(sample)) return "bash";
  return "tsx";
}

function tokenizeCodeLine(line: string, lang: ToneCodeLanguage): CodeToken[] {
  if (!line || lang === "text") return [{ kind: "plain", text: line || " " }];

  const tokens: CodeToken[] = [];
  let i = 0;
  const len = line.length;

  const push = (kind: TokenKind, text: string) => {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.text += text;
    } else {
      tokens.push({ kind, text });
    }
  };

  while (i < len) {
    const ch = line[i]!;
    const rest = line.slice(i);

    // Line comments
    if (
      (lang === "bash" || lang === "sh" ? ch === "#" : rest.startsWith("//")) ||
      rest.startsWith("/*")
    ) {
      if (rest.startsWith("/*")) {
        const end = rest.indexOf("*/", 2);
        const slice = end >= 0 ? rest.slice(0, end + 2) : rest;
        push("comment", slice);
        i += slice.length;
        continue;
      }
      push("comment", rest);
      break;
    }

    // Strings & template literals
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i + 1;
      while (j < len) {
        if (line[j] === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j += 1;
          break;
        }
        j += 1;
      }
      const strText = line.slice(i, j);
      if (lang === "json" && /^\s*:/.test(line.slice(j))) {
        push("attr", strText);
      } else {
        push("string", strText);
      }
      i = j;
      continue;
    }

    // CSS custom properties & at-rules
    if (lang === "css") {
      const cssVar = rest.match(/^--[a-zA-Z0-9_-]+/);
      if (cssVar) {
        push("attr", cssVar[0]);
        i += cssVar[0].length;
        continue;
      }
      const atRule = rest.match(/^@[a-zA-Z-]+/);
      if (atRule) {
        push("keyword", atRule[0]);
        i += atRule[0].length;
        continue;
      }
      const hex = rest.match(/^#[0-9a-fA-F]{3,8}\b/);
      if (hex) {
        push("number", hex[0]);
        i += hex[0].length;
        continue;
      }
    }

    // Bash flags & URLs
    if (lang === "bash" || lang === "sh") {
      const urlMatch = rest.match(/^https?:\/\/[^\s"'`]+/);
      if (urlMatch) {
        push("string", urlMatch[0]);
        i += urlMatch[0].length;
        continue;
      }
      const flagMatch = rest.match(/^--?[a-zA-Z0-9_-]+/);
      if (flagMatch && (i === 0 || /\s/.test(line[i - 1]!))) {
        push("attr", flagMatch[0]);
        i += flagMatch[0].length;
        continue;
      }
    }

    // JSX tags: <ToneButton or </ToneButton
    if ((lang === "tsx" || lang === "jsx" || lang === "ts" || lang === "js") && ch === "<") {
      const tagMatch = rest.match(/^<\/?([A-Za-z][A-Za-z0-9_.-]*)/);
      if (tagMatch) {
        const prefix = rest.startsWith("</") ? "</" : "<";
        push("punct", prefix);
        push("tag", tagMatch[1]!);
        i += tagMatch[0].length;
        continue;
      }
    }

    // Numbers & CSS numeric units
    const numMatch = rest.match(/^(?:\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg|vw|vh)?\b)/);
    if (numMatch && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]!))) {
      push("number", numMatch[0]);
      i += numMatch[0].length;
      continue;
    }

    // Identifiers, keywords, types, JSX attributes
    const wordMatch = rest.match(/^[A-Za-z_$][A-Za-z0-9_$-]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      const nextChar = line[i + word.length];
      if (lang === "bash" || lang === "sh") {
        push(BASH_KEYWORDS.has(word) ? "keyword" : "plain", word);
      } else if (lang === "json") {
        push(word === "true" || word === "false" || word === "null" ? "keyword" : "plain", word);
      } else if (lang === "css") {
        push(nextChar === ":" ? "type" : "plain", word);
      } else if (TS_KEYWORDS.has(word)) {
        push("keyword", word);
      } else if (nextChar === "=" && line[i + word.length + 1] !== "=") {
        push("attr", word);
      } else if (/^[A-Z]/.test(word)) {
        push("type", word);
      } else {
        push("plain", word);
      }
      i += word.length;
      continue;
    }

    // Punctuation & operators
    if (/[{}()[\].,:;?+\-*/=<>!&|^~]/.test(ch)) {
      push("punct", ch);
      i += 1;
      continue;
    }

    push("plain", ch);
    i += 1;
  }

  return tokens;
}

/**
 * Multi-tab or single-file precision code viewer with zero-dependency semantic syntax highlighting,
 * line highlighting, tabular line numbers, wrap toggle, and animated copy.
 */
export function ToneCodeBlock({
  tabs: tabsProp,
  code,
  title,
  language,
  highlightLines: rootHighlightLines,
  showLineNumbers = true,
  defaultWrap = false,
  showWrapToggle = true,
  highlight = true,
  locale: localeProp,
  className = "",
}: ToneCodeBlockProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedTabs = React.useMemo<ReadonlyArray<ToneCodeTab>>(() => {
    if (tabsProp && tabsProp.length > 0) return tabsProp;
    if (code !== undefined) {
      return [
        {
          id: "snippet",
          label: title ?? (language ? language.toUpperCase() : "TSX"),
          code,
          language,
          highlightLines: rootHighlightLines,
        },
      ];
    }
    return [];
  }, [tabsProp, code, title, language, rootHighlightLines]);

  const [activeId, setActiveId] = React.useState(resolvedTabs[0]?.id ?? "");
  const [wrapped, setWrapped] = React.useState(defaultWrap);
  const tabId = React.useId();

  React.useEffect(() => {
    if (resolvedTabs.length > 0 && !resolvedTabs.some((t) => t.id === activeId)) {
      setActiveId(resolvedTabs[0]!.id);
    }
  }, [resolvedTabs, activeId]);

  const current = resolvedTabs.find((t) => t.id === activeId) ?? resolvedTabs[0];
  const currentLang = React.useMemo(
    () => inferCodeLanguage(current, language),
    [current, language]
  );
  const lines = React.useMemo(() => (current?.code ?? "").split("\n"), [current?.code]);
  const highlightedSet = React.useMemo(() => {
    const src = current?.highlightLines ?? rootHighlightLines ?? [];
    return new Set(src);
  }, [current?.highlightLines, rootHighlightLines]);

  return (
    <div className={toneCn("tone-code-surface overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
        <LayoutGroup id={tabId}>
          <div className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto">
            {resolvedTabs.map((tab) => {
              const active = tab.id === current?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={toneCn(
                    "tone-pressable tone-focus relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-pill`}
                      transition={TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-xs)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <div className="flex shrink-0 items-center gap-1">
          {showWrapToggle && (
            <button
              type="button"
              aria-pressed={wrapped}
              aria-label={isZh ? "切换自动换行" : "Toggle line wrap"}
              title={isZh ? "切换自动换行" : "Toggle line wrap"}
              onClick={() => setWrapped((v) => !v)}
              className={toneCn(
                "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors",
                wrapped
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              )}
            >
              <WrapText size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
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
      </div>

      <ToneTransitionPanel activeKey={current?.id ?? "empty"} direction={1}>
        <pre
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className={toneCn(
            "tone-scrollbar py-3 text-[length:var(--tone-text-sm)] leading-[1.68] text-[var(--tone-ink)]",
            wrapped ? "overflow-x-hidden" : "overflow-x-auto"
          )}
        >
          <code>
            {lines.map((line, i) => {
              const lineNo = i + 1;
              const isHighlighted = highlightedSet.has(lineNo);
              const tokens = highlight ? tokenizeCodeLine(line, currentLang) : null;
              return (
                <div
                  key={i}
                  className={toneCn(
                    "flex px-3.5",
                    isHighlighted &&
                      "border-l-2 border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] pl-3"
                  )}
                >
                  {showLineNumbers && (
                    <span
                      className={toneCn(
                        "tone-tabular mr-4 inline-block w-5 shrink-0 select-none text-right text-[length:var(--tone-text-xs)]",
                        isHighlighted ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-faint)]"
                      )}
                    >
                      {lineNo}
                    </span>
                  )}
                  <span
                    className={toneCn(
                      "min-w-0 flex-1",
                      wrapped ? "break-words whitespace-pre-wrap" : "whitespace-pre"
                    )}
                  >
                    {tokens
                      ? tokens.map((tok, tIdx) => (
                          <span key={tIdx} style={TOKEN_COLOR_STYLE[tok.kind]}>
                            {tok.text}
                          </span>
                        ))
                      : line || " "}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </ToneTransitionPanel>
    </div>
  );
}

export const CodeBlock = ToneCodeBlock;
export type CodeTab = ToneCodeTab;
export type CodeBlockProps = ToneCodeBlockProps;
export type CodeLanguage = ToneCodeLanguage;

export type ToneStatusKind = "empty" | "404" | "403" | "500" | "offline" | "rate-limited";

export interface ToneStatusViewProps {
  status: ToneStatusKind;
  title?: string;
  description?: string;
  code?: string;
  traceId?: string;
  primaryAction?: { label: string; onClick: () => void; icon?: React.ReactNode };
  secondaryAction?: { label: string; onClick: () => void };
  compact?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

const STATUS_META: Record<
  ToneStatusKind,
  {
    code: string;
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    icon: React.ComponentType<{
      size?: number;
      strokeWidth?: number;
      absoluteStrokeWidth?: boolean;
    }>;
  }
> = {
  empty: {
    code: "EMPTY",
    titleZh: "暂无记录",
    titleEn: "No records yet",
    descZh: "创建第一条条目或调整筛选条件以查看内容。",
    descEn: "Create your first item or adjust filters to see results.",
    icon: Inbox,
  },
  "404": {
    code: "404",
    titleZh: "页面不存在或已被移除",
    titleEn: "Resource not found",
    descZh: "请核对访问路径，或返回工作区首页继续。",
    descEn: "Verify the path or return to your workspace overview.",
    icon: FileQuestion,
  },
  "403": {
    code: "403",
    titleZh: "无权访问该资源",
    titleEn: "Access restricted",
    descZh: "当前账号缺少所需工作区权限，请联系管理员授权。",
    descEn: "Your role does not include access to this resource.",
    icon: ShieldAlert,
  },
  "500": {
    code: "500",
    titleZh: "服务响应异常",
    titleEn: "Internal service error",
    descZh: "请求未能正常完成，可携带 Trace ID 重试或排查日志。",
    descEn: "Something went wrong on our side. Retry or share the Trace ID.",
    icon: AlertTriangle,
  },
  offline: {
    code: "OFFLINE",
    titleZh: "网络连接已断开",
    titleEn: "You are offline",
    descZh: "检查本地网络或代理配置，连接恢复后将自动同步。",
    descEn: "Check your connection. Local edits will sync once back online.",
    icon: WifiOff,
  },
  "rate-limited": {
    code: "429",
    titleZh: "请求频率已达上限",
    titleEn: "Rate limit exceeded",
    descZh: "请稍候数秒后重试，或升级工作区并发配额。",
    descEn: "Wait a moment before retrying or review your workspace quota.",
    icon: Clock,
  },
};

export function ToneStatusView({
  status,
  title,
  description,
  code,
  traceId,
  primaryAction,
  secondaryAction,
  compact = false,
  locale: localeProp,
  className = "",
}: ToneStatusViewProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [copiedTrace, setCopiedTrace] = React.useState(false);
  const meta = STATUS_META[status];
  const IconComp = meta.icon;

  const displayTitle = title ?? (isZh ? meta.titleZh : meta.titleEn);
  const displayDesc = description ?? (isZh ? meta.descZh : meta.descEn);
  const displayCode = code ?? (status === "empty" ? undefined : meta.code);

  const copyTrace = () => {
    if (!traceId) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(traceId).catch(() => {});
    }
    setCopiedTrace(true);
    window.setTimeout(() => setCopiedTrace(false), 1500);
  };

  return (
    <div
      role="status"
      className={toneCn(
        "flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-center",
        compact ? "px-5 py-7" : "px-6 py-12",
        className
      )}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
        <IconComp size={19} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </div>

      {displayCode && (
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          className="tone-tabular mt-3 font-medium tracking-[0.06em] text-[var(--tone-ink-faint)]"
        >
          {displayCode}
        </span>
      )}

      <h3
        style={{ fontSize: "var(--tone-text-lg)" }}
        className="tone-display-heading mt-2 text-[var(--tone-ink)]"
      >
        {displayTitle}
      </h3>

      {displayDesc && (
        <p
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-wrap-phrase mt-1.5 max-w-sm leading-relaxed text-[var(--tone-ink-muted)]"
        >
          {displayDesc}
        </p>
      )}

      {traceId && (
        <button
          type="button"
          onClick={copyTrace}
          className="tone-focus tone-pressable mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          title={isZh ? "点击复制 Trace ID" : "Click to copy Trace ID"}
        >
          <span className="text-[var(--tone-ink-faint)]">trace:</span>
          <span className="tone-tabular">{traceId}</span>
          {copiedTrace ? (
            <Check
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              style={{ color: "var(--tone-success)" }}
            />
          ) : (
            <Copy
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-ink-faint)]"
            />
          )}
        </button>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {primaryAction && (
            <ToneButton variant="primary" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.icon}
              <span>{primaryAction.label}</span>
            </ToneButton>
          )}
          {secondaryAction && (
            <ToneButton variant="outline" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </ToneButton>
          )}
        </div>
      )}
    </div>
  );
}

export const StatusView = ToneStatusView;
export type StatusKind = ToneStatusKind;
export type StatusViewProps = ToneStatusViewProps;

export type ToneTableDensity = "compact" | "default" | "relaxed";
export type ToneTableSortDirection = "asc" | "desc" | null;

interface ToneTableContextValue {
  density: ToneTableDensity;
  stickyHeader: boolean;
  striped: boolean;
}

const ToneTableContext = React.createContext<ToneTableContextValue>({
  density: "default",
  stickyHeader: false,
  striped: false,
});

export interface ToneTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  wrapperClassName?: string;
  bordered?: boolean;
  density?: ToneTableDensity;
  stickyHeader?: boolean;
  striped?: boolean;
}

/**
 * Semantic HTML table primitives with configurable density, sticky header, zebra striping,
 * sortable header helpers, hairline dividers, and tabular numerals.
 */
export const ToneTable = React.forwardRef<HTMLTableElement, ToneTableProps>(function ToneTable(
  {
    wrapperClassName = "",
    bordered = true,
    density = "default",
    stickyHeader = false,
    striped = false,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const ctxValue = React.useMemo<ToneTableContextValue>(
    () => ({ density, stickyHeader, striped }),
    [density, stickyHeader, striped]
  );

  return (
    <ToneTableContext.Provider value={ctxValue}>
      <div
        className={toneCn(
          "tone-scrollbar relative w-full min-w-0 overflow-x-auto bg-[var(--tone-bg-surface)]",
          stickyHeader && "overflow-y-auto",
          bordered && "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]",
          wrapperClassName
        )}
      >
        <table
          ref={ref}
          style={{ fontFamily: "var(--tone-font-sans)", ...style }}
          className={toneCn(
            "tone-tabular w-full caption-bottom border-collapse text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)]",
            className
          )}
          {...rest}
        />
      </div>
    </ToneTableContext.Provider>
  );
});

ToneTable.displayName = "ToneTable";

export const ToneTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableHeader({ className = "", ...rest }, ref) {
  const { stickyHeader } = React.useContext(ToneTableContext);
  return (
    <thead
      ref={ref}
      className={toneCn(
        "border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] [&_tr]:border-b-0",
        stickyHeader && "sticky top-0 z-10 shadow-[inset_0_-1px_0_var(--tone-border)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableHeader.displayName = "ToneTableHeader";

export const ToneTableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableBody({ className = "", ...rest }, ref) {
  const { striped } = React.useContext(ToneTableContext);
  return (
    <tbody
      ref={ref}
      className={toneCn(
        "divide-y divide-[var(--tone-border-subtle)]",
        striped && "[&>tr:nth-child(even)]:bg-[var(--tone-bg-subtle)]/55",
        className
      )}
      {...rest}
    />
  );
});

ToneTableBody.displayName = "ToneTableBody";

export const ToneTableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableFooter({ className = "", ...rest }, ref) {
  return (
    <tfoot
      ref={ref}
      className={toneCn(
        "border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-medium text-[var(--tone-ink)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableFooter.displayName = "ToneTableFooter";

export const ToneTableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(function ToneTableRow({ className = "", ...rest }, ref) {
  return (
    <tr
      ref={ref}
      className={toneCn(
        "transition-colors duration-[var(--tone-dur-instant)] hover:bg-[var(--tone-bg-hover)] data-[state=selected]:bg-[var(--tone-bg-selected)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableRow.displayName = "ToneTableRow";

export interface ToneTableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sortDirection?: ToneTableSortDirection;
  onSort?: () => void;
}

export const ToneTableHead = React.forwardRef<HTMLTableCellElement, ToneTableHeadProps>(
  function ToneTableHead(
    { sortable = false, sortDirection = null, onSort, className = "", children, ...rest },
    ref
  ) {
    const { density } = React.useContext(ToneTableContext);
    const padClass =
      density === "compact"
        ? "px-3 py-2"
        : density === "relaxed"
          ? "px-4 py-3"
          : "px-3.5 py-2.5";

    const ariaSort = sortable
      ? sortDirection === "asc"
        ? "ascending"
        : sortDirection === "desc"
          ? "descending"
          : "none"
      : rest["aria-sort"];

    return (
      <th
        ref={ref}
        aria-sort={ariaSort}
        className={toneCn(
          padClass,
          "text-left align-middle text-[length:var(--tone-text-xs)] font-semibold tracking-[0.01em] whitespace-nowrap text-[var(--tone-ink-muted)]",
          className
        )}
        {...rest}
      >
        {sortable ? (
          <button
            type="button"
            onClick={onSort}
            className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] text-inherit transition-colors hover:text-[var(--tone-ink)]"
          >
            <span>{children}</span>
            {sortDirection === "asc" ? (
              <ArrowUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            ) : sortDirection === "desc" ? (
              <ArrowDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            ) : (
              <ArrowUpDown
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="opacity-50"
              />
            )}
          </button>
        ) : (
          children
        )}
      </th>
    );
  }
);

ToneTableHead.displayName = "ToneTableHead";

export const ToneTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(function ToneTableCell({ className = "", ...rest }, ref) {
  const { density } = React.useContext(ToneTableContext);
  const padClass =
    density === "compact"
      ? "px-3 py-1.5"
      : density === "relaxed"
        ? "px-4 py-3.5"
        : "px-3.5 py-[var(--tone-row-py)]";

  return (
    <td
      ref={ref}
      className={toneCn(padClass, "align-middle text-[var(--tone-ink-secondary)]", className)}
      {...rest}
    />
  );
});

ToneTableCell.displayName = "ToneTableCell";

export const ToneTableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(function ToneTableCaption({ className = "", ...rest }, ref) {
  return (
    <caption
      ref={ref}
      className={toneCn(
        "py-2.5 text-center text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableCaption.displayName = "ToneTableCaption";

export const Table = ToneTable;
export const TableHeader = ToneTableHeader;
export const TableBody = ToneTableBody;
export const TableFooter = ToneTableFooter;
export const TableRow = ToneTableRow;
export const TableHead = ToneTableHead;
export const TableCell = ToneTableCell;
export const TableCaption = ToneTableCaption;
export type TableProps = ToneTableProps;
export type TableDensity = ToneTableDensity;
export type TableSortDirection = ToneTableSortDirection;
export type TableHeadProps = ToneTableHeadProps;

export interface ToneDescriptionItem {
  id?: string;
  label: React.ReactNode;
  value: React.ReactNode;
  span?: 1 | 2 | 3;
  mono?: boolean;
}

export interface ToneDescriptionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  extra?: React.ReactNode;
  items: ReadonlyArray<ToneDescriptionItem>;
  columns?: 1 | 2 | 3 | 4;
  layout?: "horizontal" | "vertical";
  bordered?: boolean;
}

/**
 * Structured key-value metadata description list with responsive grid columns and tabular alignment.
 */
export const ToneDescriptions = React.forwardRef<HTMLDivElement, ToneDescriptionsProps>(
  function ToneDescriptions(
    {
      title,
      extra,
      items,
      columns = 2,
      layout = "vertical",
      bordered = true,
      className = "",
      style,
      ...rest
    },
    ref
  ) {
    const gridColsClass: Record<1 | 2 | 3 | 4, string> = {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    const spanClass: Record<1 | 2 | 3, string> = {
      1: "",
      2: "sm:col-span-2",
      3: "sm:col-span-2 lg:col-span-3",
    };

    return (
      <div
        ref={ref}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "min-w-0",
          bordered &&
            "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]",
          className
        )}
        {...rest}
      >
        {(title || extra) && (
          <div
            className={toneCn(
              "flex flex-wrap items-center justify-between gap-2",
              bordered
                ? "border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3"
                : "mb-3"
            )}
          >
            {title && (
              <div className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                {title}
              </div>
            )}
            {extra && <div className="flex shrink-0 items-center gap-2">{extra}</div>}
          </div>
        )}
        <div className={toneCn(bordered && "overflow-hidden")}>
          <dl
            className={toneCn(
              "m-0 grid",
              gridColsClass[columns],
              bordered ? "-mt-px -ml-px" : "gap-x-6 gap-y-4"
            )}
          >
            {items.map((item, idx) => (
              <div
                key={item.id ?? `desc-${idx}`}
                className={toneCn(
                  "min-w-0",
                  item.span ? spanClass[item.span] : "",
                  layout === "horizontal"
                    ? "flex items-baseline justify-between gap-4"
                    : "flex flex-col gap-1",
                  bordered &&
                    "border-t border-l border-[var(--tone-border-subtle)] px-4 py-3"
                )}
              >
                <dt className="shrink-0 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  {item.label}
                </dt>
                <dd
                  style={item.mono ? { fontFamily: "var(--tone-font-mono)" } : undefined}
                  className={toneCn(
                    "tone-tabular m-0 min-w-0 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]",
                    layout === "horizontal" && "text-right"
                  )}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    );
  }
);

ToneDescriptions.displayName = "ToneDescriptions";

export const Descriptions = ToneDescriptions;
export type DescriptionItem = ToneDescriptionItem;
export type DescriptionsProps = ToneDescriptionsProps;

export interface ToneScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both";
  viewportClassName?: string;
  scrollbarVisibility?: "hover" | "always";
  /** Feather top & bottom viewport edges dynamically while overflowing vertically (default `true`). */
  fadeEdges?: boolean;
}

/**
 * Cross-platform thin scrollbar container powered by `@base-ui/react/scroll-area` with dynamic edge fade masks.
 */
export const ToneScrollArea = React.forwardRef<HTMLDivElement, ToneScrollAreaProps>(
  function ToneScrollArea(
    {
      orientation = "vertical",
      viewportClassName = "",
      scrollbarVisibility = "hover",
      fadeEdges = true,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    const showVertical = orientation === "vertical" || orientation === "both";
    const showHorizontal = orientation === "horizontal" || orientation === "both";

    const barVisibilityClass =
      scrollbarVisibility === "always"
        ? "opacity-100"
        : "opacity-0 transition-opacity duration-[var(--tone-dur-control)] data-[hovering]:opacity-100 data-[scrolling]:opacity-100";

    return (
      <BaseScrollArea.Root
        ref={ref}
        style={style}
        className={toneCn("relative overflow-hidden", className)}
        {...rest}
      >
        <BaseScrollArea.Viewport
          className={toneCn(
            "tone-focus h-full w-full overscroll-contain rounded-[inherit]",
            fadeEdges && showVertical && "tone-scroll-viewport-fade",
            viewportClassName
          )}
        >
          <BaseScrollArea.Content className="min-w-full">{children}</BaseScrollArea.Content>
        </BaseScrollArea.Viewport>

        {showVertical && (
          <BaseScrollArea.Scrollbar
            orientation="vertical"
            className={toneCn(
              "pointer-events-none flex w-2.5 justify-center bg-transparent p-[2px] select-none data-[hovering]:pointer-events-auto data-[scrolling]:pointer-events-auto",
              barVisibilityClass
            )}
          >
            <BaseScrollArea.Thumb className="w-1.5 rounded-full bg-[var(--tone-border-strong)] transition-colors hover:bg-[var(--tone-ink-faint)] active:bg-[var(--tone-ink-muted)]" />
          </BaseScrollArea.Scrollbar>
        )}

        {showHorizontal && (
          <BaseScrollArea.Scrollbar
            orientation="horizontal"
            className={toneCn(
              "pointer-events-none flex h-2.5 items-center bg-transparent p-[2px] select-none data-[hovering]:pointer-events-auto data-[scrolling]:pointer-events-auto",
              barVisibilityClass
            )}
          >
            <BaseScrollArea.Thumb className="h-1.5 rounded-full bg-[var(--tone-border-strong)] transition-colors hover:bg-[var(--tone-ink-faint)] active:bg-[var(--tone-ink-muted)]" />
          </BaseScrollArea.Scrollbar>
        )}

        {orientation === "both" && <BaseScrollArea.Corner />}
      </BaseScrollArea.Root>
    );
  }
);

ToneScrollArea.displayName = "ToneScrollArea";

export const ScrollArea = ToneScrollArea;
export type ScrollAreaProps = ToneScrollAreaProps;

export interface ToneAspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width divided by height (e.g. `16 / 9`, `4 / 3`, `1`). */
  ratio?: number;
}

/**
 * Responsive fixed-ratio media/surface frame using native CSS `aspect-ratio`.
 */
export const ToneAspectRatio = React.forwardRef<HTMLDivElement, ToneAspectRatioProps>(
  function ToneAspectRatio({ ratio = 16 / 9, className = "", style, children, ...rest }, ref) {
    const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9;

    return (
      <div
        ref={ref}
        style={{
          aspectRatio: String(safeRatio),
          ...style,
        }}
        className={toneCn("relative w-full min-w-0 overflow-hidden", className)}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneAspectRatio.displayName = "ToneAspectRatio";

export const AspectRatio = ToneAspectRatio;
export type AspectRatioProps = ToneAspectRatioProps;

export interface ToneSoundContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  toggle: () => void;
  play: (kind?: ToneSoundKind, options?: ToneSoundOptions) => boolean;
}

const ToneSoundContext = React.createContext<ToneSoundContextValue | null>(null);

/**
 * Optional micro-acoustics preferences provider wrapping `./format` Web Audio cues
 * (`isToneSoundEnabled` / `setToneSoundEnabled` / `triggerToneSound`). Default `false` (strict opt-in).
 */
export function ToneSoundProvider({
  defaultEnabled = false,
  enabled: controlledEnabled,
  onEnabledChange,
  children,
}: {
  defaultEnabled?: boolean;
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  children: React.ReactNode;
}) {
  const [uncontrolled, setUncontrolled] = React.useState<boolean>(() =>
    controlledEnabled !== undefined ? controlledEnabled : defaultEnabled
  );
  const enabled = controlledEnabled !== undefined ? controlledEnabled : uncontrolled;

  React.useEffect(() => {
    setToneSoundEnabled(enabled);
  }, [enabled]);

  const setEnabled = React.useCallback(
    (next: boolean) => {
      setToneSoundEnabled(next);
      if (controlledEnabled === undefined) setUncontrolled(next);
      onEnabledChange?.(next);
    },
    [controlledEnabled, onEnabledChange]
  );

  const toggle = React.useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  const play = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => {
      if (!enabled && !options?.force) return false;
      return triggerToneSound(kind, { ...options, force: options?.force ?? enabled });
    },
    [enabled]
  );

  const ctxValue = React.useMemo<ToneSoundContextValue>(
    () => ({ enabled, setEnabled, toggle, play }),
    [enabled, setEnabled, toggle, play]
  );

  return <ToneSoundContext.Provider value={ctxValue}>{children}</ToneSoundContext.Provider>;
}

/**
 * Reads and toggles optional Tone UI micro-acoustics (`ToneSoundProvider` or module-level state).
 */
export function useToneSound(): ToneSoundContextValue {
  const ctx = React.useContext(ToneSoundContext);
  const [fallbackEnabled, setFallbackEnabled] = React.useState<boolean>(() => isToneSoundEnabled());

  const setFallback = React.useCallback((next: boolean) => {
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const toggleFallback = React.useCallback(() => {
    const next = !isToneSoundEnabled();
    setToneSoundEnabled(next);
    setFallbackEnabled(next);
  }, []);

  const playFallback = React.useCallback(
    (kind: ToneSoundKind = "tick", options?: ToneSoundOptions) => triggerToneSound(kind, options),
    []
  );

  return React.useMemo(
    () =>
      ctx ?? {
        enabled: fallbackEnabled,
        setEnabled: setFallback,
        toggle: toggleFallback,
        play: playFallback,
      },
    [ctx, fallbackEnabled, setFallback, toggleFallback, playFallback]
  );
}

export interface ToneVisualViewportState {
  keyboardInset: number;
  height: number;
  offsetTop: number;
  isKeyboardOpen: boolean;
}

/**
 * Tracks `window.visualViewport` resize/scroll events to compute mobile soft-keyboard inset
 * and publishes `--tone-keyboard-inset` onto `document.documentElement` (SSR-safe).
 */
export function useToneVisualViewport(options?: {
  enabled?: boolean;
  writeCssVar?: boolean;
}): ToneVisualViewportState {
  const enabled = options?.enabled ?? true;
  const writeCssVar = options?.writeCssVar ?? true;
  const [state, setState] = React.useState<ToneVisualViewportState>({
    keyboardInset: 0,
    height: 0,
    offsetTop: 0,
    isKeyboardOpen: false,
  });

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    const sync = () => {
      const rawInset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      const keyboardInset = rawInset > 40 ? rawInset : 0;
      const height = Math.round(vv.height);
      const offsetTop = Math.round(vv.offsetTop);
      setState((prev) =>
        prev.keyboardInset === keyboardInset &&
        prev.height === height &&
        prev.offsetTop === offsetTop
          ? prev
          : {
              keyboardInset,
              height,
              offsetTop,
              isKeyboardOpen: keyboardInset > 0,
            }
      );
      if (writeCssVar && typeof document !== "undefined") {
        document.documentElement.style.setProperty("--tone-keyboard-inset", `${keyboardInset}px`);
      }
    };

    sync();
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => {
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
      if (writeCssVar && typeof document !== "undefined") {
        document.documentElement.style.setProperty("--tone-keyboard-inset", "0px");
      }
    };
  }, [enabled, writeCssVar]);

  return state;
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
          initial: { opacity: 0, scale: 0.96, y: 10 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: {
            opacity: 0,
            scale: 0.97,
            y: -6,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-up": {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          exit: {
            opacity: 0,
            y: -12,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        "slide-down": {
          initial: { opacity: 0, y: -18 },
          animate: { opacity: 1, y: 0 },
          exit: {
            opacity: 0,
            y: 12,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          },
          transition: TONE_SPRING_GENTLE,
        },
        collapse: {
          initial: { opacity: 0, height: 0, y: -6 },
          animate: { opacity: 1, height: "auto", y: 0 },
          exit: {
            opacity: 0,
            height: 0,
            y: -4,
            transition: { duration: 0.18, ease: TONE_EASE_DRAWER },
          },
          transition: { duration: 0.28, ease: TONE_EASE_DRAWER },
        },
        pop: {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          exit: {
            opacity: 0,
            scale: 0.92,
            transition: { duration: 0.13, ease: TONE_EASE_OUT },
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

  const initialState = reduced ? { opacity: 0 } : { opacity: 0, x, y };

  const visibleState = reduced
    ? { opacity: 1 }
    : {
        opacity: 1,
        x: 0,
        y: 0,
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
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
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
      "border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
    secondary:
      "border border-[var(--tone-border)] bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] hover:bg-[var(--tone-secondary-hover)]",
  }[variant];

  const sizeCls =
    size === "sm"
      ? "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)]"
      : "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)]";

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
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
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
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
              : {
                  opacity: 0,
                  y: 10,
                  scale: 0.97,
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
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--tone-primary)] px-1.5 text-[length:var(--tone-text-xs)] font-semibold text-[var(--tone-ink-on-primary)]">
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
  return (
    <span className={`tone-shimmer-text text-[length:var(--tone-text-caption)] font-medium ${className}`}>
      {text}
    </span>
  );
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
  stickyKeyboard = true,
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
  stickyKeyboard?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const { keyboardInset } = useToneVisualViewport({ enabled: stickyKeyboard });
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
      style={{
        boxShadow: "var(--tone-shadow-composer)",
        ...(keyboardInset > 0
          ? { transform: "translate3d(0, calc(var(--tone-keyboard-inset, 0px) * -1), 0)" }
          : {}),
      }}
      className={toneCn(
        "tone-chrome-glass-elevated rounded-[var(--tone-radius-2xl)] border p-3 transition-[border-color,transform] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-border-hover)]",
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
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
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
        className="tone-scrollbar tone-field-autosize max-h-[200px] min-h-[44px] w-full resize-none overflow-y-auto bg-transparent text-[16px] sm:text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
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
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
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
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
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
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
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
                        className="shrink-0 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]"
                      >
                        {step.tool}
                      </span>
                      {step.status === "running" ? (
                        <ToneThinkingShimmer
                          text={step.label}
                          className="truncate text-[length:var(--tone-text-sm)]"
                        />
                      ) : (
                        <span className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                          {step.label}
                        </span>
                      )}
                    </span>
                    {step.durationMs !== undefined && (
                      <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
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
          <span className="truncate text-[length:var(--tone-text-base)] font-semibold">{title}</span>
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
          className="space-y-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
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
