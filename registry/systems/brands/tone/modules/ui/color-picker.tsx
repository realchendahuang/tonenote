"use client";

import {
  clampRgb,
  converter as culoriConverter,
  formatHex as culoriFormatHex,
  formatHex8 as culoriFormatHex8,
  parse as culoriParse,
} from "culori";
import { AlertCircle, ChevronDown, Pipette } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  isToneZhLocale,
  resolveToneLocaleDirection,
  type ToneLocale,
  triggerToneSound,
} from "../format";
import { TONE_ICON_STROKE, ToneIconCopy } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import {
  isImeComposing,
  triggerToneHaptic,
  useToneIsMobile,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";
import { TonePopover } from "./popover";
import { ToneCollapse } from "./presence";
import { ToneSheet } from "./sheet";

export type ToneColorFormat = "hex" | "rgb" | "oklch";

export interface ToneColorSwatch {
  value: string;
  label?: string;
}

export interface ToneColorPickerProps {
  /** Controlled color string (accepts HEX, RGB/RGBA, or OKLCH). */
  value?: string;
  /** Uncontrolled initial color value (default Accent Blue). */
  defaultValue?: string;
  /** Invoked whenever the user picks or commits a color, formatted in the active format (or `outputFormat`). */
  onChange?: (color: string) => void;
  /** Controlled color format tab (`"hex" | "rgb" | "oklch"`). Pair with `onFormatChange`. */
  format?: ToneColorFormat;
  defaultFormat?: ToneColorFormat;
  onFormatChange?: (format: ToneColorFormat) => void;
  /** Restrict available color format tabs (default `["hex", "rgb", "oklch"]`; single-item hides the switcher). */
  formats?: ReadonlyArray<ToneColorFormat>;
  /** Enable alpha/opacity rail & alpha output (default `true`). */
  showAlpha?: boolean;
  /** Preset swatch palette (pass `[]` to hide swatches). */
  swatches?: ReadonlyArray<string | ToneColorSwatch>;
  /** Show copy value button inside the picker (default `true`). */
  showCopy?: boolean;
  size?: "sm" | "md" | "lg";
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  locale?: ToneLocale;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

interface ColorPickerHsva {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
  a: number; // 0..1
}

interface ColorPickerRgba {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
  a: number; // 0..1
}

interface ColorPickerOklch {
  l: number; // 0..1
  c: number; // 0..0.4
  h: number; // 0..360
  a: number; // 0..1
}

interface ToneEyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

const DEFAULT_COLOR_PICKER_SWATCHES_ZH_LABELS: Record<string, string> = {
  "Sand 950": "深岩 950",
  "Sand 600": "石板 600",
  "Sand 400": "浅灰 400",
  "Accent Blue": "强调蓝",
  "Info Cobalt": "信息钴蓝",
  Emerald: "翠绿",
  Amber: "琥珀",
  Crimson: "绯红",
  "AI Violet": "AI 紫",
  "Cyan Slate": "青石板",
};

const DEFAULT_COLOR_PICKER_SWATCHES: ReadonlyArray<ToneColorSwatch> = [
  { value: "oklch(0.145 0.005 285.8)", label: "Sand 950" },
  { value: "oklch(0.442 0.017 285.8)", label: "Sand 600" },
  { value: "oklch(0.705 0.015 286.1)", label: "Sand 400" },
  { value: "oklch(0.606 0.214 256.4)", label: "Accent Blue" },
  { value: "oklch(0.546 0.215 262.9)", label: "Info Cobalt" },
  { value: "oklch(0.627 0.194 149.2)", label: "Emerald" },
  { value: "oklch(0.666 0.179 58.3)", label: "Amber" },
  { value: "oklch(0.577 0.245 27.3)", label: "Crimson" },
  { value: "oklch(0.541 0.247 293.0)", label: "AI Violet" },
  { value: "oklch(0.520 0.105 223.1)", label: "Cyan Slate" },
];

const COLOR_PICKER_CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundImage:
    "conic-gradient(var(--tone-bg-muted) 25%, var(--tone-bg-surface) 0 50%, var(--tone-bg-muted) 0 75%, var(--tone-bg-surface) 0)",
  backgroundSize: "10px 10px",
};

const toCuloriRgb = culoriConverter("rgb");
const toCuloriHsv = culoriConverter("hsv");
const toCuloriOklch = culoriConverter("oklch");

function clampColorNum(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function colorPickerHsvaToRgba(hsva: ColorPickerHsva): ColorPickerRgba {
  const rgb = clampRgb(
    toCuloriRgb({
      mode: "hsv",
      h: ((hsva.h % 360) + 360) % 360,
      s: clampColorNum(hsva.s, 0, 100) / 100,
      v: clampColorNum(hsva.v, 0, 100) / 100,
      alpha: clampColorNum(hsva.a, 0, 1),
    })
  );
  return {
    r: Math.round(clampColorNum(rgb.r, 0, 1) * 255),
    g: Math.round(clampColorNum(rgb.g, 0, 1) * 255),
    b: Math.round(clampColorNum(rgb.b, 0, 1) * 255),
    a: clampColorNum(rgb.alpha ?? hsva.a, 0, 1),
  };
}

function colorPickerRgbaToHsva(rgba: ColorPickerRgba): ColorPickerHsva {
  const hsv = toCuloriHsv({
    mode: "rgb",
    r: clampColorNum(rgba.r, 0, 255) / 255,
    g: clampColorNum(rgba.g, 0, 255) / 255,
    b: clampColorNum(rgba.b, 0, 255) / 255,
    alpha: clampColorNum(rgba.a, 0, 1),
  });
  return {
    h: Math.round(clampColorNum(hsv.h ?? 0, 0, 360) * 10) / 10,
    s: Math.round(clampColorNum(hsv.s, 0, 1) * 1000) / 10,
    v: Math.round(clampColorNum(hsv.v, 0, 1) * 1000) / 10,
    a: Math.round(clampColorNum(hsv.alpha ?? rgba.a, 0, 1) * 100) / 100,
  };
}

function colorPickerRgbaToOklch(rgba: ColorPickerRgba): ColorPickerOklch {
  const oklch = toCuloriOklch({
    mode: "rgb",
    r: clampColorNum(rgba.r, 0, 255) / 255,
    g: clampColorNum(rgba.g, 0, 255) / 255,
    b: clampColorNum(rgba.b, 0, 255) / 255,
    alpha: clampColorNum(rgba.a, 0, 1),
  });
  const c = Math.max(0, oklch.c ?? 0);
  return {
    l: clampColorNum(oklch.l ?? 0, 0, 1),
    c,
    h: c < 0.0005 ? 0 : (((oklch.h ?? 0) % 360) + 360) % 360,
    a: clampColorNum(oklch.alpha ?? rgba.a, 0, 1),
  };
}

function parseColorPickerString(raw?: string): ColorPickerHsva | null {
  if (!raw) return null;
  const parsed = culoriParse(raw.trim());
  if (!parsed) return null;
  const rgb = clampRgb(toCuloriRgb(parsed));
  if (!rgb) return null;
  return colorPickerRgbaToHsva({
    r: Math.round(clampColorNum(rgb.r, 0, 1) * 255),
    g: Math.round(clampColorNum(rgb.g, 0, 1) * 255),
    b: Math.round(clampColorNum(rgb.b, 0, 1) * 255),
    a: clampColorNum(rgb.alpha ?? 1, 0, 1),
  });
}

function formatColorPickerOutput(
  hsva: ColorPickerHsva,
  format: ToneColorFormat,
  showAlpha: boolean
): string {
  const rgba = colorPickerHsvaToRgba(hsva);
  const alpha = showAlpha ? Math.round(clampColorNum(rgba.a, 0, 1) * 100) / 100 : 1;

  if (format === "hex") {
    const rgbColor = {
      mode: "rgb" as const,
      r: clampColorNum(rgba.r, 0, 255) / 255,
      g: clampColorNum(rgba.g, 0, 255) / 255,
      b: clampColorNum(rgba.b, 0, 255) / 255,
      alpha,
    };
    const hex = showAlpha && alpha < 1 ? culoriFormatHex8(rgbColor) : culoriFormatHex(rgbColor);
    return (hex ?? "#000000").toUpperCase();
  }

  if (format === "rgb") {
    if (showAlpha && alpha < 1) {
      return `rgb(${rgba.r} ${rgba.g} ${rgba.b} / ${Math.round(alpha * 100)}%)`;
    }
    return `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})`;
  }

  const oklch = colorPickerRgbaToOklch({ ...rgba, a: alpha });
  const lStr = oklch.l.toFixed(3);
  const cStr = oklch.c.toFixed(3);
  const hStr = oklch.h.toFixed(1);
  if (showAlpha && alpha < 1) {
    return `oklch(${lStr} ${cStr} ${hStr} / ${Math.round(alpha * 100)}%)`;
  }
  return `oklch(${lStr} ${cStr} ${hStr})`;
}

function hsvaToCssColor(hsva: ColorPickerHsva): string {
  const rgba = colorPickerHsvaToRgba(hsva);
  const oklch = colorPickerRgbaToOklch(rgba);
  return `oklch(${oklch.l.toFixed(4)} ${oklch.c.toFixed(4)} ${oklch.h.toFixed(2)} / ${clampColorNum(hsva.a, 0, 1).toFixed(3)})`;
}

function hsvaToOpaqueCssColor(hsva: ColorPickerHsva): string {
  return hsvaToCssColor({ ...hsva, a: 1 });
}

const DEFAULT_COLOR_PICKER_HSVA: ColorPickerHsva = { h: 211.7, s: 95.7, v: 100, a: 1 };

/**
 * Wide-gamut color picker with a paper checkerboard chip & monospace HEX/OKLCH readout,
 * Overlay glass popover containing a 2D HSV canvas, hue & alpha rails, `HEX`/`RGB`/`OKLCH`
 * mode switching, progressive native `EyeDropper` support, and preset swatches.
 */
export const ToneColorPicker = React.forwardRef<HTMLButtonElement, ToneColorPickerProps>(
  function ToneColorPicker(
    {
      value: controlledValue,
      defaultValue,
      onChange,
      format: controlledFormat,
      defaultFormat = "hex",
      onFormatChange,
      formats: formatsProp,
      showAlpha = true,
      swatches,
      showCopy = true,
      size = "md",
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      locale: localeProp,
      id: idProp,
      name: nameProp,
      disabled: disabledProp = false,
      required: requiredProp,
      error: errorProp,
      "aria-label": ariaLabelProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const motionMode = useToneMotionMode();
    const formatPillId = React.useId();
    const isZh = isToneZhLocale(locale);
    const isMobile = useToneIsMobile();
    const useSheet = forceMobileSheet || (isMobile && mobileSheet);

    const field = useToneFieldContext();
    const name = nameProp ?? field?.name;
    const formError = useToneFormError(name);
    const id = idProp ?? field?.controlId;
    const disabled = disabledProp || Boolean(field?.disabled);
    const required = requiredProp ?? field?.required;
    const autoId = React.useId();
    const inlineErrorId = `${id ?? autoId}-err`;

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const inheritedError = field ? undefined : (formError ?? undefined);
    const errorMessage =
      typeof errorProp === "string" && errorProp.length > 0
        ? errorProp
        : errorProp === false
          ? undefined
          : inheritedError;
    const showInlineError = Boolean(errorMessage && !field?.errorMessage);
    const lastErrorRef = React.useRef<string | undefined>(errorMessage);
    if (showInlineError && errorMessage) {
      lastErrorRef.current = errorMessage;
    }
    const renderedError = showInlineError ? errorMessage : lastErrorRef.current;
    const hasError =
      Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid) || isAriaInvalid;
    const describedBy =
      [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const availableFormats = React.useMemo<readonly ToneColorFormat[]>(() => {
      if (!formatsProp || formatsProp.length === 0) return ["hex", "rgb", "oklch"];
      const seen = new Set<ToneColorFormat>();
      const list: ToneColorFormat[] = [];
      for (const fmt of formatsProp) {
        if ((fmt === "hex" || fmt === "rgb" || fmt === "oklch") && !seen.has(fmt)) {
          seen.add(fmt);
          list.push(fmt);
        }
      }
      return list.length > 0 ? list : ["hex", "rgb", "oklch"];
    }, [formatsProp]);

    // Only treat `format` as strictly controlled when paired with `onFormatChange`;
    // prevents accidental dead format tabs when callers pass `format="hex"` as an initial format.
    const isFormatControlled = controlledFormat !== undefined && onFormatChange !== undefined;
    const [uncontrolledFormat, setUncontrolledFormat] = React.useState<ToneColorFormat>(
      controlledFormat ?? defaultFormat
    );
    React.useEffect(() => {
      if (controlledFormat !== undefined && !isFormatControlled) {
        setUncontrolledFormat(controlledFormat);
      }
    }, [controlledFormat, isFormatControlled]);
    const rawActiveFormat = isFormatControlled ? controlledFormat : uncontrolledFormat;
    const activeFormat = availableFormats.includes(rawActiveFormat)
      ? rawActiveFormat
      : availableFormats[0]!;

    const isControlled = controlledValue !== undefined;
    const [uncontrolledHsva, setUncontrolledHsva] = React.useState<ColorPickerHsva>(() => {
      const initial = parseColorPickerString(controlledValue ?? defaultValue);
      return initial ?? DEFAULT_COLOR_PICKER_HSVA;
    });
    // Preserves high-precision HSVA (e.g. hue while saturation/value is 0) only while the
    // controlled prop matches the value (or its normalized HEX equivalent) just emitted by the user.
    const lastEmittedRef = React.useRef<{
      value: string;
      hex: string;
      hsva: ColorPickerHsva;
    } | null>(null);

    const hsva: ColorPickerHsva = React.useMemo(() => {
      if (!isControlled) return uncontrolledHsva;
      const trimmed = controlledValue.trim().toLowerCase();
      if (
        lastEmittedRef.current &&
        (lastEmittedRef.current.value.toLowerCase() === trimmed ||
          lastEmittedRef.current.hex.toLowerCase() === trimmed)
      ) {
        return lastEmittedRef.current.hsva;
      }
      return parseColorPickerString(controlledValue) ?? DEFAULT_COLOR_PICKER_HSVA;
    }, [isControlled, controlledValue, uncontrolledHsva]);

    const formattedValue = React.useMemo(
      () => formatColorPickerOutput(hsva, activeFormat, showAlpha),
      [hsva, activeFormat, showAlpha]
    );

    const [open, setOpen] = React.useState(false);
    const [draftInput, setDraftInput] = React.useState(formattedValue);
    const [copied, setCopied] = React.useState(false);
    const [copyFailed, setCopyFailed] = React.useState(false);
    const [hasEyeDropper, setHasEyeDropper] = React.useState(false);
    const [activeKnob, setActiveKnob] = React.useState<"sv" | "hue" | "alpha" | null>(null);

    const svCanvasRef = React.useRef<HTMLDivElement | null>(null);
    const hueTrackRef = React.useRef<HTMLDivElement | null>(null);
    const alphaTrackRef = React.useRef<HTMLDivElement | null>(null);
    const copyTimerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
      setDraftInput(formattedValue);
    }, [formattedValue]);

    React.useEffect(() => {
      if (typeof window !== "undefined" && "EyeDropper" in window) {
        setHasEyeDropper(true);
      }
      return () => {
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      };
    }, []);

    const updateColor = React.useCallback(
      (next: ColorPickerHsva, fmt: ToneColorFormat = activeFormat) => {
        const sanitized: ColorPickerHsva = {
          h: ((next.h % 360) + 360) % 360,
          s: clampColorNum(next.s, 0, 100),
          v: clampColorNum(next.v, 0, 100),
          a: showAlpha ? clampColorNum(next.a, 0, 1) : 1,
        };
        const out = formatColorPickerOutput(sanitized, fmt, showAlpha);
        if (!isControlled) {
          setUncontrolledHsva(sanitized);
        } else {
          lastEmittedRef.current = {
            value: out,
            hex: formatColorPickerOutput(sanitized, "hex", showAlpha),
            hsva: sanitized,
          };
        }
        onChange?.(out);
      },
      [activeFormat, showAlpha, isControlled, onChange]
    );

    const switchFormat = (nextFmt: ToneColorFormat) => {
      if (nextFmt === activeFormat) return;
      triggerToneHaptic("selection");
      if (!isFormatControlled) setUncontrolledFormat(nextFmt);
      onFormatChange?.(nextFmt);
    };

    const handleSvPointer = (clientX: number, clientY: number) => {
      const el = svCanvasRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const s = clampColorNum(((clientX - rect.left) / rect.width) * 100, 0, 100);
      const v = clampColorNum((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
      updateColor({ ...hsva, s: Math.round(s * 10) / 10, v: Math.round(v * 10) / 10 });
    };

    const handleHuePointer = (clientX: number) => {
      const el = hueTrackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const h = clampColorNum(((clientX - rect.left) / rect.width) * 360, 0, 360);
      updateColor({ ...hsva, h: Math.round(h * 10) / 10 });
    };

    const handleAlphaPointer = (clientX: number) => {
      const el = alphaTrackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const a = clampColorNum((clientX - rect.left) / rect.width, 0, 1);
      updateColor({ ...hsva, a: Math.round(a * 100) / 100 });
    };

    const commitDraftInput = () => {
      const parsed = parseColorPickerString(draftInput);
      if (parsed) {
        triggerToneHaptic("selection");
        updateColor(parsed);
      } else {
        setDraftInput(formattedValue);
      }
    };

    const handleEyeDropper = async () => {
      if (typeof window === "undefined") return;
      const EyeDropperClass = (window as unknown as { EyeDropper?: ToneEyeDropperCtor }).EyeDropper;
      if (!EyeDropperClass) return;
      try {
        const dropper = new EyeDropperClass();
        const result = await dropper.open();
        const parsed = parseColorPickerString(result.sRGBHex);
        if (parsed) {
          triggerToneHaptic("selection");
          triggerToneSound("confirm");
          updateColor({ ...parsed, a: hsva.a });
        }
      } catch {
        // User aborted eye dropper
      }
    };

    const handleCopy = async () => {
      let ok = false;
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(formattedValue);
          ok = true;
        } catch {
          ok = false;
        }
      }
      if (!ok && typeof document !== "undefined") {
        try {
          const ta = document.createElement("textarea");
          ta.value = formattedValue;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.top = "-9999px";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand("copy");
          ta.remove();
        } catch {
          ok = false;
        }
      }
      if (!ok) {
        setCopied(false);
        setCopyFailed(true);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopyFailed(false), 1600);
        return;
      }
      setCopyFailed(false);
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1400);
    };

    const resolvedSwatches = React.useMemo<ToneColorSwatch[]>(() => {
      const src = swatches ?? DEFAULT_COLOR_PICKER_SWATCHES;
      return src.map((s) => {
        if (typeof s === "string") return { value: s };
        const label =
          isZh && !swatches && s.label
            ? (DEFAULT_COLOR_PICKER_SWATCHES_ZH_LABELS[s.label] ?? s.label)
            : s.label;
        return { value: s.value, label };
      });
    }, [swatches, isZh]);

    const previewCss = hsvaToCssColor(hsva);
    const opaqueCss = hsvaToOpaqueCssColor(hsva);
    const sheetTitle = mobileTitle ?? (isZh ? "选择颜色" : "Pick color");
    const activePointerRef = React.useRef<{ kind: "sv" | "hue" | "alpha"; id: number } | null>(
      null
    );

    const releaseColorPointer = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerRef.current?.id !== e.pointerId) return;
      activePointerRef.current = null;
      setActiveKnob(null);
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture?.(e.pointerId);
        }
      } catch {
        // Ignore synthetic pointer events
      }
    };

    const handleLostPointerCapture = () => {
      activePointerRef.current = null;
      setActiveKnob(null);
    };

    const formatRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const resolvedLabelledBy = ariaLabelledbyProp ?? (ariaLabelProp ? undefined : field?.labelId);

    const triggerButton = (
      <button
        ref={forwardedRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-label={
          ariaLabelProp ??
          (resolvedLabelledBy || field?.hasLabel
            ? undefined
            : isZh
              ? `选择颜色：${formattedValue}`
              : `Pick color: ${formattedValue}`)
        }
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={describedBy}
        aria-labelledby={resolvedLabelledBy}
        aria-required={required || ariaRequiredProp || undefined}
        data-invalid={hasError ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        data-state={open ? "open" : undefined}
        onClick={
          useSheet
            ? () => {
                if (!disabled) setOpen((v) => !v);
              }
            : undefined
        }
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-input-focus tone-field-surface inline-flex w-full min-w-[168px] items-center justify-between gap-2.5 px-3 text-start",
          size === "sm"
            ? "h-[var(--tone-control-h-sm)] rounded-[calc(var(--tone-radius-md)*0.8)]"
            : size === "lg"
              ? "h-[var(--tone-control-h-lg)] rounded-[calc(var(--tone-radius-md)*1.2)]"
              : "h-[var(--tone-control-h-md)] rounded-[var(--tone-radius-md)]",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          className
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            style={COLOR_PICKER_CHECKERBOARD_STYLE}
            className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)]"
          >
            <span style={{ backgroundColor: previewCss }} className="absolute inset-0 block" />
          </span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="tone-tabular truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
          >
            {formattedValue}
          </span>
        </span>
        <ChevronDown
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          data-state={open ? "open" : "closed"}
          className="tone-chevron shrink-0 text-[var(--tone-ink-muted)]"
        />
      </button>
    );

    const pickerPanel = (
      <div className="space-y-3 select-none">
        {/* 2D Saturation × Value Canvas */}
        <div
          ref={svCanvasRef}
          role="slider"
          tabIndex={0}
          aria-label={isZh ? "饱和度与明度色板" : "Saturation and brightness canvas"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(hsva.s)}
          aria-valuetext={`S ${Math.round(hsva.s)}%, V ${Math.round(hsva.v)}%`}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            e.preventDefault();
            activePointerRef.current = { kind: "sv", id: e.pointerId };
            setActiveKnob("sv");
            try {
              e.currentTarget.setPointerCapture?.(e.pointerId);
            } catch {
              // Ignore synthetic pointer events
            }
            handleSvPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (
              activePointerRef.current?.kind !== "sv" ||
              activePointerRef.current.id !== e.pointerId
            ) {
              return;
            }
            handleSvPointer(e.clientX, e.clientY);
          }}
          onPointerUp={releaseColorPointer}
          onPointerCancel={releaseColorPointer}
          onLostPointerCapture={handleLostPointerCapture}
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (isImeComposing(e)) return;
            const delta = e.shiftKey ? 1 : 5;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              updateColor({ ...hsva, s: hsva.s - delta });
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              updateColor({ ...hsva, s: hsva.s + delta });
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              updateColor({ ...hsva, v: hsva.v + delta });
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              updateColor({ ...hsva, v: hsva.v - delta });
            } else if (e.key === "Home") {
              e.preventDefault();
              updateColor({ ...hsva, s: 0 });
            } else if (e.key === "End") {
              e.preventDefault();
              updateColor({ ...hsva, s: 100 });
            } else if (e.key === "PageUp") {
              e.preventDefault();
              updateColor({ ...hsva, v: hsva.v + 15 });
            } else if (e.key === "PageDown") {
              e.preventDefault();
              updateColor({ ...hsva, v: hsva.v - 15 });
            }
          }}
          style={{ backgroundColor: `hsl(${hsva.h} 100% 50%)` }}
          className="tone-focus-inset relative h-36 w-full cursor-crosshair touch-none overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)]"
        >
          <div
            aria-hidden="true"
            style={{
              backgroundImage: "linear-gradient(to right, hsl(0 0% 100%), transparent)",
            }}
            className="pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            style={{
              backgroundImage: "linear-gradient(to top, hsl(0 0% 0%), transparent)",
            }}
            className="pointer-events-none absolute inset-0"
          />
          <span
            aria-hidden="true"
            style={{
              left: `${hsva.s}%`,
              top: `${100 - hsva.v}%`,
              backgroundColor: opaqueCss,
              scale: activeKnob === "sv" && motionMode === "normal" ? "1.18" : "1",
            }}
            className="tone-color-picker-knob pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)] transition-[scale] duration-[var(--tone-dur-press-in)] ease-[var(--tone-ease-out)]"
          />
        </div>

        {/* Hue & Alpha Sliders + EyeDropper */}
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 flex-1 space-y-2 [@media(hover:none),(pointer:coarse)]:space-y-4">
            {/* Hue rail */}
            <div
              ref={hueTrackRef}
              role="slider"
              tabIndex={0}
              aria-label={isZh ? "色相" : "Hue"}
              aria-valuemin={0}
              aria-valuemax={360}
              aria-valuenow={Math.round(hsva.h)}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse" && e.button !== 0) return;
                e.preventDefault();
                activePointerRef.current = { kind: "hue", id: e.pointerId };
                setActiveKnob("hue");
                try {
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                } catch {
                  // Ignore synthetic pointer events
                }
                handleHuePointer(e.clientX);
              }}
              onPointerMove={(e) => {
                if (
                  activePointerRef.current?.kind !== "hue" ||
                  activePointerRef.current.id !== e.pointerId
                ) {
                  return;
                }
                handleHuePointer(e.clientX);
              }}
              onPointerUp={releaseColorPointer}
              onPointerCancel={releaseColorPointer}
              onLostPointerCapture={handleLostPointerCapture}
              onDragStart={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if (isImeComposing(e)) return;
                const delta = e.shiftKey ? 1 : 10;
                if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: hsva.h - delta });
                } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: hsva.h + delta });
                } else if (e.key === "Home") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: 0 });
                } else if (e.key === "End") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: 360 });
                } else if (e.key === "PageUp") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: hsva.h + 30 });
                } else if (e.key === "PageDown") {
                  e.preventDefault();
                  updateColor({ ...hsva, h: hsva.h - 30 });
                }
              }}
              style={{
                backgroundImage:
                  "linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))",
              }}
              className="tone-color-picker-rail tone-focus relative h-3 w-full cursor-pointer touch-none rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] [@media(hover:none),(pointer:coarse)]:h-8"
            >
              <span
                aria-hidden="true"
                style={{
                  left: `${(hsva.h / 360) * 100}%`,
                  backgroundColor: `hsl(${hsva.h} 100% 50%)`,
                  scale: activeKnob === "hue" && motionMode === "normal" ? "1.18" : "1",
                }}
                className="tone-color-picker-knob pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)] transition-[scale] duration-[var(--tone-dur-press-in)] ease-[var(--tone-ease-out)]"
              />
            </div>

            {/* Alpha rail */}
            {showAlpha && (
              <div
                ref={alphaTrackRef}
                role="slider"
                tabIndex={0}
                aria-label={isZh ? "不透明度" : "Opacity"}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(hsva.a * 100)}
                aria-valuetext={`${Math.round(hsva.a * 100)}%`}
                onPointerDown={(e) => {
                  if (e.pointerType === "mouse" && e.button !== 0) return;
                  e.preventDefault();
                  activePointerRef.current = { kind: "alpha", id: e.pointerId };
                  setActiveKnob("alpha");
                  try {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                  } catch {
                    // Ignore synthetic pointer events
                  }
                  handleAlphaPointer(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (
                    activePointerRef.current?.kind !== "alpha" ||
                    activePointerRef.current.id !== e.pointerId
                  ) {
                    return;
                  }
                  handleAlphaPointer(e.clientX);
                }}
                onPointerUp={releaseColorPointer}
                onPointerCancel={releaseColorPointer}
                onLostPointerCapture={handleLostPointerCapture}
                onDragStart={(e) => e.preventDefault()}
                onKeyDown={(e) => {
                  if (isImeComposing(e)) return;
                  const delta = e.shiftKey ? 0.01 : 0.05;
                  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: hsva.a - delta });
                  } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: hsva.a + delta });
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: 0 });
                  } else if (e.key === "End") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: 1 });
                  } else if (e.key === "PageUp") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: hsva.a + 0.1 });
                  } else if (e.key === "PageDown") {
                    e.preventDefault();
                    updateColor({ ...hsva, a: hsva.a - 0.1 });
                  }
                }}
                style={COLOR_PICKER_CHECKERBOARD_STYLE}
                className="tone-color-picker-rail tone-focus relative h-3 w-full cursor-pointer touch-none overflow-visible rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] [@media(hover:none),(pointer:coarse)]:h-8"
              >
                <div
                  aria-hidden="true"
                  style={{
                    backgroundImage: `linear-gradient(to right, transparent, ${opaqueCss})`,
                  }}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                />
                <span
                  aria-hidden="true"
                  style={{
                    left: `${hsva.a * 100}%`,
                    backgroundColor: previewCss,
                    scale: activeKnob === "alpha" && motionMode === "normal" ? "1.18" : "1",
                  }}
                  className="tone-color-picker-knob pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)] transition-[scale] duration-[var(--tone-dur-press-in)] ease-[var(--tone-ease-out)]"
                />
              </div>
            )}
          </div>

          {hasEyeDropper && (
            <button
              type="button"
              onClick={() => void handleEyeDropper()}
              aria-label={isZh ? "屏幕吸管取色" : "Pick color from screen"}
              className="tone-pressable tone-press-icon tone-focus tone-touch-target inline-flex h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Pipette size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
        </div>

        {/* Format selector + monospace editable value + copy */}
        <div className="space-y-1.5">
          {availableFormats.length > 1 && (
            <LayoutGroup id={formatPillId}>
              <div
                role="radiogroup"
                aria-label={isZh ? "颜色格式" : "Color format"}
                data-tone-glass-host=""
                style={{
                  gridTemplateColumns: `repeat(${availableFormats.length}, minmax(0, 1fr))`,
                }}
                className="relative isolate grid gap-1 bg-transparent py-0.5"
              >
                {availableFormats.map((fmt, fmtIdx, fmtList) => {
                  const active = activeFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      ref={(el) => {
                        formatRefs.current[fmtIdx] = el;
                      }}
                      type="button"
                      role="radio"
                      tabIndex={active ? 0 : -1}
                      aria-checked={active}
                      onClick={() => switchFormat(fmt)}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        const isRtl = resolveToneLocaleDirection(locale) === "rtl";
                        const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
                        const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
                        let nextIdx: number | null = null;
                        if (e.key === nextKey || e.key === "ArrowDown") {
                          nextIdx = (fmtIdx + 1) % fmtList.length;
                        } else if (e.key === prevKey || e.key === "ArrowUp") {
                          nextIdx = (fmtIdx - 1 + fmtList.length) % fmtList.length;
                        } else if (e.key === "Home") {
                          nextIdx = 0;
                        } else if (e.key === "End") {
                          nextIdx = fmtList.length - 1;
                        }
                        if (nextIdx !== null) {
                          e.preventDefault();
                          switchFormat(fmtList[nextIdx]!);
                          formatRefs.current[nextIdx]?.focus();
                        }
                      }}
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className={toneCn(
                        "tone-color-picker-format-btn tone-focus relative h-7 cursor-pointer rounded-[var(--tone-radius-pill)] text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] [@media(hover:none),(pointer:coarse)]:h-10",
                        active
                          ? "font-semibold text-[var(--tone-ink)]"
                          : "font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${formatPillId}-pill`}
                          aria-hidden="true"
                          transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                          className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                        />
                      )}
                      <span className="relative z-10">{fmt.toUpperCase()}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          )}

          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={draftInput}
              aria-label={isZh ? "颜色值输入" : "Color value input"}
              onChange={(e) => setDraftInput(e.target.value)}
              onBlur={commitDraftInput}
              onKeyDown={(e) => {
                if (isImeComposing(e)) {
                  if (e.key === "Enter") e.preventDefault();
                  return;
                }
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitDraftInput();
                } else if (e.key === "Escape" && draftInput !== formattedValue) {
                  e.preventDefault();
                  e.stopPropagation();
                  setDraftInput(formattedValue);
                }
              }}
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular tone-input-focus tone-field-surface h-[var(--tone-control-h-sm)] min-w-0 flex-1 rounded-[calc(var(--tone-radius-md)*0.8)] px-3 text-[16px] text-[var(--tone-ink)] outline-none sm:text-[length:var(--tone-text-sm)]"
            />
            {showCopy && (
              <button
                type="button"
                onClick={() => void handleCopy()}
                aria-label={
                  copied
                    ? isZh
                      ? "已复制"
                      : "Copied"
                    : copyFailed
                      ? isZh
                        ? "复制失败"
                        : "Copy failed"
                      : isZh
                        ? "复制色值"
                        : "Copy color"
                }
                title={copyFailed ? (isZh ? "复制失败" : "Copy failed") : undefined}
                className={toneCn(
                  "tone-pressable tone-press-icon tone-focus tone-touch-target inline-flex h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] border bg-[var(--tone-bg-surface)] hover:bg-[var(--tone-bg-hover)]",
                  copyFailed
                    ? "border-[var(--tone-danger)] text-[var(--tone-danger-ink)]"
                    : "border-[var(--tone-border-control)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                <ToneIconCopy size={13} active={copied} />
              </button>
            )}
          </div>
        </div>

        {/* Preset Swatches */}
        {resolvedSwatches.length > 0 && (
          <div className="space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5">
            <div
              className={toneCn("grid", useSheet ? "grid-cols-5 gap-2" : "grid-cols-10 gap-1.5")}
            >
              {resolvedSwatches.map((swatch, idx) => {
                const parsedSwatch = parseColorPickerString(swatch.value);
                if (!parsedSwatch) return null;
                const swatchCss = hsvaToCssColor(parsedSwatch);
                const swatchHex = formatColorPickerOutput(parsedSwatch, "hex", showAlpha);
                const currentHex = formatColorPickerOutput(hsva, "hex", showAlpha);
                const active = swatchHex === currentHex;
                return (
                  <button
                    key={`${swatch.value}-${idx}`}
                    type="button"
                    title={swatch.label ?? swatchHex}
                    aria-label={swatch.label ?? swatchHex}
                    aria-pressed={active}
                    onClick={() => {
                      triggerToneHaptic("selection");
                      triggerToneSound("tick");
                      updateColor({ ...parsedSwatch, a: showAlpha ? parsedSwatch.a : 1 });
                    }}
                    style={COLOR_PICKER_CHECKERBOARD_STYLE}
                    className={toneCn(
                      "tone-focus relative cursor-pointer overflow-hidden rounded-[var(--tone-radius-sm)] border transition-transform duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:scale-110 motion-reduce:hover:scale-100",
                      useSheet ? "h-11 w-full" : "h-5 w-5",
                      active
                        ? "border-[var(--tone-ink)] ring-1 ring-[var(--tone-ink)]"
                        : "border-[var(--tone-border-strong)]"
                    )}
                  >
                    <span
                      style={{ backgroundColor: swatchCss }}
                      className="absolute inset-0 block"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );

    return (
      <div className="min-w-0">
        {name && (
          <input
            type="hidden"
            name={name}
            value={formattedValue}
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
              {pickerPanel}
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
            className="w-[min(280px,calc(100vw-16px))] p-3"
            trigger={triggerButton}
          >
            {pickerPanel}
          </TonePopover>
        )}
        <ToneCollapse open={showInlineError} unmountOnExit>
          {renderedError && (
            <p
              id={inlineErrorId}
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
            >
              <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
              <span>{renderedError}</span>
            </p>
          )}
        </ToneCollapse>
      </div>
    );
  }
);

ToneColorPicker.displayName = "ToneColorPicker";

export const ColorPicker = ToneColorPicker;
export type ColorFormat = ToneColorFormat;
export type ColorSwatch = ToneColorSwatch;
export type ColorPickerProps = ToneColorPickerProps;
