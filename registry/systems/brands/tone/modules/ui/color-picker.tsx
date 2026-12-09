"use client";

import { Check, ChevronDown, Copy, Pipette } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  isImeComposing,
  triggerToneHaptic,
  useToneIsMobile,
  useToneLocale,
} from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";
import { TonePopover } from "./popover";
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
  /** Controlled color format tab (`"hex" | "rgb" | "oklch"`). */
  format?: ToneColorFormat;
  defaultFormat?: ToneColorFormat;
  onFormatChange?: (format: ToneColorFormat) => void;
  /** Enable alpha/opacity rail & alpha output (default `true`). */
  showAlpha?: boolean;
  /** Preset swatch palette (pass `[]` to hide swatches). */
  swatches?: ReadonlyArray<string | ToneColorSwatch>;
  /** Show copy value button inside the picker (default `true`). */
  showCopy?: boolean;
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

const DEFAULT_COLOR_PICKER_SWATCHES: ReadonlyArray<ToneColorSwatch> = [
  { value: "oklch(0.145 0.005 285.8)", label: "Zinc 950" },
  { value: "oklch(0.442 0.017 285.8)", label: "Zinc 600" },
  { value: "oklch(0.705 0.015 286.1)", label: "Zinc 400" },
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

function clampColorNum(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function colorPickerHsvaToRgba(hsva: ColorPickerHsva): ColorPickerRgba {
  const h = ((hsva.h % 360) + 360) % 360;
  const s = clampColorNum(hsva.s, 0, 100) / 100;
  const v = clampColorNum(hsva.v, 0, 100) / 100;
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (h < 60) {
    r1 = c;
    g1 = x;
  } else if (h < 120) {
    r1 = x;
    g1 = c;
  } else if (h < 180) {
    g1 = c;
    b1 = x;
  } else if (h < 240) {
    g1 = x;
    b1 = c;
  } else if (h < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
    a: clampColorNum(hsva.a, 0, 1),
  };
}

function colorPickerRgbaToHsva(rgba: ColorPickerRgba): ColorPickerHsva {
  const r = clampColorNum(rgba.r, 0, 255) / 255;
  const g = clampColorNum(rgba.g, 0, 255) / 255;
  const b = clampColorNum(rgba.b, 0, 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 1e-6) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  const s = max <= 1e-6 ? 0 : (d / max) * 100;
  const v = max * 100;
  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s * 10) / 10,
    v: Math.round(v * 10) / 10,
    a: Math.round(clampColorNum(rgba.a, 0, 1) * 100) / 100,
  };
}

function colorPickerSrgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function colorPickerLinearToSrgb(c: number): number {
  const clamped = clampColorNum(c, 0, 1);
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055;
}

function colorPickerRgbaToOklch(rgba: ColorPickerRgba): ColorPickerOklch {
  const r = colorPickerSrgbToLinear(rgba.r / 255);
  const g = colorPickerSrgbToLinear(rgba.g / 255);
  const b = colorPickerSrgbToLinear(rgba.b / 255);

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bk = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.hypot(a, bk);
  let H = (Math.atan2(bk, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    l: clampColorNum(L, 0, 1),
    c: Math.max(0, C),
    h: C < 0.0005 ? 0 : H,
    a: clampColorNum(rgba.a, 0, 1),
  };
}

function colorPickerOklchToRgba(oklch: ColorPickerOklch): ColorPickerRgba {
  const rad = (oklch.h * Math.PI) / 180;
  const a = oklch.c * Math.cos(rad);
  const b = oklch.c * Math.sin(rad);

  const l_ = oklch.l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = oklch.l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = oklch.l - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  return {
    r: Math.round(colorPickerLinearToSrgb(lr) * 255),
    g: Math.round(colorPickerLinearToSrgb(lg) * 255),
    b: Math.round(colorPickerLinearToSrgb(lb) * 255),
    a: clampColorNum(oklch.a, 0, 1),
  };
}

function parseColorPickerString(raw?: string): ColorPickerHsva | null {
  if (!raw) return null;
  const str = raw.trim();

  // HEX (#rgb, #rgba, #rrggbb, #rrggbbaa)
  const hexMatch = str.match(/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hexMatch) {
    let hex = hexMatch[1]!;
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const r = Number.parseInt(hex.slice(0, 2), 16);
    const g = Number.parseInt(hex.slice(2, 4), 16);
    const b = Number.parseInt(hex.slice(4, 6), 16);
    const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
    return colorPickerRgbaToHsva({ r, g, b, a });
  }

  // RGB / RGBA
  const rgbMatch = str.match(
    /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i
  );
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    let a = 1;
    if (rgbMatch[4]) {
      a = rgbMatch[4].endsWith("%")
        ? Number.parseFloat(rgbMatch[4]) / 100
        : Number.parseFloat(rgbMatch[4]);
    }
    if ([r, g, b, a].every(Number.isFinite)) {
      return colorPickerRgbaToHsva({ r, g, b, a });
    }
  }

  // OKLCH
  const oklchMatch = str.match(
    /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/i
  );
  if (oklchMatch) {
    const rawL = oklchMatch[1]!;
    const l = rawL.endsWith("%") ? Number.parseFloat(rawL) / 100 : Number.parseFloat(rawL);
    const c = Number.parseFloat(oklchMatch[2]!);
    const h = Number.parseFloat(oklchMatch[3]!);
    let a = 1;
    if (oklchMatch[4]) {
      a = oklchMatch[4].endsWith("%")
        ? Number.parseFloat(oklchMatch[4]) / 100
        : Number.parseFloat(oklchMatch[4]);
    }
    if ([l, c, h, a].every(Number.isFinite)) {
      return colorPickerRgbaToHsva(colorPickerOklchToRgba({ l, c, h, a }));
    }
  }

  return null;
}

function formatColorPickerOutput(
  hsva: ColorPickerHsva,
  format: ToneColorFormat,
  showAlpha: boolean
): string {
  const rgba = colorPickerHsvaToRgba(hsva);
  const alpha = showAlpha ? Math.round(clampColorNum(rgba.a, 0, 1) * 100) / 100 : 1;

  if (format === "hex") {
    const toHex = (n: number) => clampColorNum(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    const base = `#${toHex(rgba.r)}${toHex(rgba.g)}${toHex(rgba.b)}`;
    if (showAlpha && alpha < 1) {
      return `${base}${toHex(alpha * 255)}`.toUpperCase();
    }
    return base.toUpperCase();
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
 * Liquid Glass popover containing a 2D HSV canvas, hue & alpha rails, `HEX`/`RGB`/`OKLCH`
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
      showAlpha = true,
      swatches,
      showCopy = true,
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
    const isZh = locale === "zh";
    const isMobile = useToneIsMobile();
    const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));

    const field = useToneFieldContext();
    const name = nameProp ?? field?.name;
    const formError = useToneFormError(name);
    const id = idProp ?? field?.controlId;
    const disabled = disabledProp || Boolean(field?.disabled);
    const required = requiredProp ?? field?.required;
    const autoId = React.useId();
    const inlineErrorId = `${id ?? autoId}-err`;

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const errorMessage =
      typeof errorProp === "string" && errorProp.length > 0 ? errorProp : undefined;
    const hasError =
      Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid) || isAriaInvalid;
    const describedBy =
      [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const isFormatControlled = controlledFormat !== undefined;
    const [uncontrolledFormat, setUncontrolledFormat] =
      React.useState<ToneColorFormat>(defaultFormat);
    const activeFormat = isFormatControlled ? controlledFormat : uncontrolledFormat;

    const isControlled = controlledValue !== undefined;
    const [uncontrolledHsva, setUncontrolledHsva] = React.useState<ColorPickerHsva>(() => {
      const initial = parseColorPickerString(controlledValue ?? defaultValue);
      return initial ?? DEFAULT_COLOR_PICKER_HSVA;
    });
    // Preserves high-precision HSVA (e.g. hue while saturation/value is 0) only while the
    // controlled prop matches the value just emitted by the user.
    const lastEmittedRef = React.useRef<{ value: string; hsva: ColorPickerHsva } | null>(null);

    const hsva: ColorPickerHsva = React.useMemo(() => {
      if (!isControlled) return uncontrolledHsva;
      const trimmed = controlledValue.trim().toLowerCase();
      if (
        lastEmittedRef.current &&
        lastEmittedRef.current.value.toLowerCase() === trimmed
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
    const [hasEyeDropper, setHasEyeDropper] = React.useState(false);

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
          lastEmittedRef.current = { value: out, hsva: sanitized };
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
      const EyeDropperClass = (window as unknown as { EyeDropper?: ToneEyeDropperCtor })
        .EyeDropper;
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
      if (typeof navigator === "undefined" || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(formattedValue);
        triggerToneHaptic("selection");
        triggerToneSound("tick");
        setCopied(true);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopied(false), 1400);
      } catch {
        // Ignore clipboard denial
      }
    };

    const resolvedSwatches = React.useMemo<ToneColorSwatch[]>(() => {
      const src = swatches ?? DEFAULT_COLOR_PICKER_SWATCHES;
      return src.map((s) => (typeof s === "string" ? { value: s } : s));
    }, [swatches]);

    const previewCss = hsvaToCssColor(hsva);
    const opaqueCss = hsvaToOpaqueCssColor(hsva);
    const sheetTitle = mobileTitle ?? (isZh ? "选择颜色" : "Pick color");
    const activePointerRef = React.useRef<{ kind: "sv" | "hue" | "alpha"; id: number } | null>(
      null
    );

    const releaseColorPointer = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerRef.current?.id !== e.pointerId) return;
      activePointerRef.current = null;
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture?.(e.pointerId);
        }
      } catch {
        // Ignore synthetic pointer events
      }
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
        onClick={
          useSheet
            ? () => {
                if (!disabled) setOpen((v) => !v);
              }
            : undefined
        }
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-pressable tone-focus inline-flex h-[var(--tone-control-h-md)] w-full min-w-[168px] items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-surface)] px-3 text-left transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
          hasError
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            style={COLOR_PICKER_CHECKERBOARD_STYLE}
            className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)]"
          >
            <span
              style={{ backgroundColor: previewCss }}
              className="absolute inset-0 block"
            />
          </span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="tone-tabular truncate text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]"
          >
            {formattedValue}
          </span>
        </span>
        <ChevronDown
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className={toneCn(
            "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
            open && "rotate-180"
          )}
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
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={(e) => {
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
          className="tone-focus relative h-36 w-full cursor-crosshair touch-none overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)]"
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
            }}
            className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-neutral-0)] shadow-[var(--tone-shadow-sm)]"
          />
        </div>

        {/* Hue & Alpha Sliders + EyeDropper */}
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 flex-1 space-y-2">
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
              onDragStart={(e) => e.preventDefault()}
              onKeyDown={(e) => {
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
              className="tone-focus relative h-3 w-full cursor-pointer touch-none rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)]"
            >
              <span
                aria-hidden="true"
                style={{
                  left: `${(hsva.h / 360) * 100}%`,
                  backgroundColor: `hsl(${hsva.h} 100% 50%)`,
                }}
                className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-neutral-0)] shadow-[var(--tone-shadow-sm)]"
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
                onDragStart={(e) => e.preventDefault()}
                onKeyDown={(e) => {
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
                className="tone-focus relative h-3 w-full cursor-pointer touch-none overflow-visible rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)]"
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
                  }}
                  className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-neutral-0)] shadow-[var(--tone-shadow-sm)]"
                />
              </div>
            )}
          </div>

          {hasEyeDropper && (
            <button
              type="button"
              onClick={() => void handleEyeDropper()}
              aria-label={isZh ? "屏幕吸管取色" : "Pick color from screen"}
              className="tone-pressable tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Pipette size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
        </div>

        {/* Format selector + monospace editable value + copy */}
        <div className="space-y-1.5">
          <div
            role="radiogroup"
            aria-label={isZh ? "颜色格式" : "Color format"}
            className="grid grid-cols-3 gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-1"
          >
            {(["hex", "rgb", "oklch"] as const).map((fmt, fmtIdx, fmtList) => {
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
                    let nextIdx: number | null = null;
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      nextIdx = (fmtIdx + 1) % fmtList.length;
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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
                    "tone-focus h-6 cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-2xs)] font-semibold uppercase transition-colors",
                    active
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {fmt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={draftInput}
              aria-label={isZh ? "颜色值输入" : "Color value input"}
              onChange={(e) => setDraftInput(e.target.value)}
              onBlur={commitDraftInput}
              onKeyDown={(e) => {
                if (isImeComposing(e)) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitDraftInput();
                } else if (e.key === "Escape") {
                  setDraftInput(formattedValue);
                }
              }}
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular h-8 min-w-0 flex-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink)] outline-none transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus:border-[var(--tone-accent)] focus:shadow-[var(--tone-shadow-focus)]"
            />
            {showCopy && (
              <button
                type="button"
                onClick={() => void handleCopy()}
                aria-label={copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制色值" : "Copy color"}
                className="tone-pressable tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {copied ? (
                  <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                ) : (
                  <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Preset Swatches */}
        {resolvedSwatches.length > 0 && (
          <div className="space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5">
            <div className="grid grid-cols-10 gap-1.5">
              {resolvedSwatches.map((swatch, idx) => {
                const parsedSwatch = parseColorPickerString(swatch.value);
                if (!parsedSwatch) return null;
                const swatchCss = hsvaToCssColor(parsedSwatch);
                const swatchHex = formatColorPickerOutput(parsedSwatch, "hex", false);
                const currentHex = formatColorPickerOutput(hsva, "hex", false);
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
                      "tone-focus relative h-5 w-5 cursor-pointer overflow-hidden rounded-[var(--tone-radius-sm)] border transition-transform duration-[var(--tone-dur-instant)] hover:scale-110",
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
      <div className={toneCn("min-w-0", errorMessage && "space-y-1.5")}>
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
            className="w-[264px] p-3"
            trigger={triggerButton}
          >
            {pickerPanel}
          </TonePopover>
        )}
        {errorMessage && !field?.errorMessage && (
          <p
            id={inlineErrorId}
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

ToneColorPicker.displayName = "ToneColorPicker";

export const ColorPicker = ToneColorPicker;
export type ColorFormat = ToneColorFormat;
export type ColorSwatch = ToneColorSwatch;
export type ColorPickerProps = ToneColorPickerProps;
