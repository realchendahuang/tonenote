<script setup lang="ts">
import { toneExit, type ToneExitHandle } from "@tonenote/core/web";
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  useId,
  watch,
  type CSSProperties,
} from "vue";
import {
  registerOverlayLayer,
  unregisterOverlayLayer,
  type VueOverlayLayer,
} from "../composables/useToneOverlayStack.ts";

export type ToneColorFormat = "hex" | "rgb" | "oklch";

export interface ToneColorSwatch {
  value: string;
  label?: string;
}

interface Hsva {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
  a: number; // 0..1
}

interface Rgba {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
  a: number; // 0..1
}

interface EyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

const DEFAULT_SWATCHES: ReadonlyArray<ToneColorSwatch> = [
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

const DEFAULT_HSVA: Hsva = { h: 211.7, s: 95.7, v: 100, a: 1 };

function clampNum(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(c: number): number {
  const clamped = clampNum(c, 0, 1);
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055;
}

function hsvaToRgba(hsva: Hsva): Rgba {
  const h = (((hsva.h % 360) + 360) % 360) / 60;
  const s = clampNum(hsva.s, 0, 100) / 100;
  const v = clampNum(hsva.v, 0, 100) / 100;
  const c = v * s;
  const x = c * (1 - Math.abs((h % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h >= 0 && h < 1) {
    r = c;
    g = x;
  } else if (h >= 1 && h < 2) {
    r = x;
    g = c;
  } else if (h >= 2 && h < 3) {
    g = c;
    b = x;
  } else if (h >= 3 && h < 4) {
    g = x;
    b = c;
  } else if (h >= 4 && h < 5) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }
  return {
    r: Math.round(clampNum(r + m, 0, 1) * 255),
    g: Math.round(clampNum(g + m, 0, 1) * 255),
    b: Math.round(clampNum(b + m, 0, 1) * 255),
    a: clampNum(hsva.a, 0, 1),
  };
}

function rgbaToHsva(rgba: Rgba): Hsva {
  const r = clampNum(rgba.r, 0, 255) / 255;
  const g = clampNum(rgba.g, 0, 255) / 255;
  const b = clampNum(rgba.b, 0, 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  const s = max === 0 ? 0 : d / max;
  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s * 1000) / 10,
    v: Math.round(max * 1000) / 10,
    a: Math.round(clampNum(rgba.a, 0, 1) * 100) / 100,
  };
}

function rgbaToOklch(rgba: Rgba): { l: number; c: number; h: number; a: number } {
  const lr = srgbToLinear(clampNum(rgba.r, 0, 255) / 255);
  const lg = srgbToLinear(clampNum(rgba.g, 0, 255) / 255);
  const lb = srgbToLinear(clampNum(rgba.b, 0, 255) / 255);
  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const l = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const b = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const c = Math.sqrt(a * a + b * b);
  const h = c < 0.0005 ? 0 : ((((Math.atan2(b, a) * 180) / Math.PI) % 360) + 360) % 360;
  return { l: clampNum(l, 0, 1), c: Math.max(0, c), h, a: clampNum(rgba.a, 0, 1) };
}

function oklchToRgba(l: number, c: number, hDeg: number, alpha: number): Rgba {
  const rad = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(rad);
  const b = c * Math.sin(rad);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lr = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_;
  const lg = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_;
  const lb = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_;
  return {
    r: Math.round(linearToSrgb(lr) * 255),
    g: Math.round(linearToSrgb(lg) * 255),
    b: Math.round(linearToSrgb(lb) * 255),
    a: clampNum(alpha, 0, 1),
  };
}

function parseColorString(raw?: string): Hsva | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    if (!/^[0-9a-f]+$/i.test(hex)) return null;
    let r = 0;
    let g = 0;
    let b = 0;
    let a = 1;
    if (hex.length === 3 || hex.length === 4) {
      r = parseInt(hex[0]! + hex[0]!, 16);
      g = parseInt(hex[1]! + hex[1]!, 16);
      b = parseInt(hex[2]! + hex[2]!, 16);
      if (hex.length === 4) a = parseInt(hex[3]! + hex[3]!, 16) / 255;
    } else if (hex.length === 6 || hex.length === 8) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
      if (hex.length === 8) a = parseInt(hex.slice(6, 8), 16) / 255;
    } else {
      return null;
    }
    return rgbaToHsva({ r, g, b, a });
  }

  const rgbMatch = trimmed.match(
    /^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/i
  );
  if (rgbMatch) {
    const r =
      rgbMatch[2] === "%" ? (parseFloat(rgbMatch[1]!) / 100) * 255 : parseFloat(rgbMatch[1]!);
    const g =
      rgbMatch[4] === "%" ? (parseFloat(rgbMatch[3]!) / 100) * 255 : parseFloat(rgbMatch[3]!);
    const b =
      rgbMatch[6] === "%" ? (parseFloat(rgbMatch[5]!) / 100) * 255 : parseFloat(rgbMatch[5]!);
    const a =
      rgbMatch[7] !== undefined
        ? rgbMatch[8] === "%"
          ? parseFloat(rgbMatch[7]!) / 100
          : parseFloat(rgbMatch[7]!)
        : 1;
    if ([r, g, b, a].some(Number.isNaN)) return null;
    return rgbaToHsva({ r, g, b, a });
  }

  const oklchMatch = trimmed.match(
    /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+)(%?))?\s*\)$/i
  );
  if (oklchMatch) {
    const l = oklchMatch[2] === "%" ? parseFloat(oklchMatch[1]!) / 100 : parseFloat(oklchMatch[1]!);
    const c = parseFloat(oklchMatch[3]!);
    const h = parseFloat(oklchMatch[4]!);
    const a =
      oklchMatch[5] !== undefined
        ? oklchMatch[6] === "%"
          ? parseFloat(oklchMatch[5]!) / 100
          : parseFloat(oklchMatch[5]!)
        : 1;
    if ([l, c, h, a].some(Number.isNaN)) return null;
    return rgbaToHsva(oklchToRgba(l, c, h, a));
  }

  return null;
}

function toHexByte(n: number): string {
  return Math.round(clampNum(n, 0, 255))
    .toString(16)
    .padStart(2, "0");
}

function formatColorOutput(hsva: Hsva, format: ToneColorFormat, showAlpha: boolean): string {
  const rgba = hsvaToRgba(hsva);
  const alpha = showAlpha ? Math.round(clampNum(rgba.a, 0, 1) * 100) / 100 : 1;

  if (format === "hex") {
    const base = `#${toHexByte(rgba.r)}${toHexByte(rgba.g)}${toHexByte(rgba.b)}`;
    const full = showAlpha && alpha < 1 ? `${base}${toHexByte(alpha * 255)}` : base;
    return full.toUpperCase();
  }

  if (format === "rgb") {
    if (showAlpha && alpha < 1) {
      return `rgb(${rgba.r} ${rgba.g} ${rgba.b} / ${Math.round(alpha * 100)}%)`;
    }
    return `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})`;
  }

  const oklch = rgbaToOklch({ ...rgba, a: alpha });
  const lStr = oklch.l.toFixed(3);
  const cStr = oklch.c.toFixed(3);
  const hStr = oklch.h.toFixed(1);
  if (showAlpha && alpha < 1) {
    return `oklch(${lStr} ${cStr} ${hStr} / ${Math.round(alpha * 100)}%)`;
  }
  return `oklch(${lStr} ${cStr} ${hStr})`;
}

function hsvaToCssColor(hsva: Hsva): string {
  const oklch = rgbaToOklch(hsvaToRgba(hsva));
  return `oklch(${oklch.l.toFixed(4)} ${oklch.c.toFixed(4)} ${oklch.h.toFixed(2)} / ${clampNum(hsva.a, 0, 1).toFixed(3)})`;
}

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    format?: ToneColorFormat;
    defaultFormat?: ToneColorFormat;
    formats?: ReadonlyArray<ToneColorFormat>;
    showAlpha?: boolean;
    swatches?: ReadonlyArray<string | ToneColorSwatch>;
    showCopy?: boolean;
    size?: "sm" | "md" | "lg";
    side?: "top" | "bottom" | "left" | "right";
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    format: undefined,
    defaultFormat: "hex",
    formats: undefined,
    showAlpha: true,
    swatches: undefined,
    showCopy: true,
    size: "md",
    side: "bottom",
    disabled: false,
    ariaLabel: undefined,
  }
);

const emit = defineEmits<{
  "update:modelValue": [color: string];
  "update:format": [format: ToneColorFormat];
}>();

const availableFormats = computed<readonly ToneColorFormat[]>(() => {
  if (!props.formats || props.formats.length === 0) return ["hex", "rgb", "oklch"];
  const seen = new Set<ToneColorFormat>();
  const list: ToneColorFormat[] = [];
  for (const fmt of props.formats) {
    if ((fmt === "hex" || fmt === "rgb" || fmt === "oklch") && !seen.has(fmt)) {
      seen.add(fmt);
      list.push(fmt);
    }
  }
  return list.length > 0 ? list : ["hex", "rgb", "oklch"];
});

const internalFormat = ref<ToneColorFormat>(props.format ?? props.defaultFormat);
watch(
  () => props.format,
  (next) => {
    if (next) internalFormat.value = next;
  }
);

const activeFormat = computed<ToneColorFormat>(() => {
  return availableFormats.value.includes(internalFormat.value)
    ? internalFormat.value
    : availableFormats.value[0]!;
});

const internalHsva = ref<Hsva>(parseColorString(props.modelValue) ?? { ...DEFAULT_HSVA });
let lastEmitted: { value: string; hex: string; hsva: Hsva } | null = null;

watch(
  () => props.modelValue,
  (next) => {
    if (next === undefined) return;
    const trimmed = next.trim().toLowerCase();
    if (
      lastEmitted &&
      (lastEmitted.value.toLowerCase() === trimmed || lastEmitted.hex.toLowerCase() === trimmed)
    ) {
      internalHsva.value = lastEmitted.hsva;
      return;
    }
    const parsed = parseColorString(next);
    if (parsed) internalHsva.value = parsed;
  }
);

const formattedValue = computed(() =>
  formatColorOutput(internalHsva.value, activeFormat.value, props.showAlpha)
);

const previewCss = computed(() => hsvaToCssColor(internalHsva.value));
const opaqueCss = computed(() => hsvaToCssColor({ ...internalHsva.value, a: 1 }));

const resolvedSwatches = computed<
  Array<{ value: string; label: string; css: string; hex: string; hsva: Hsva }>
>(() => {
  const src = props.swatches ?? DEFAULT_SWATCHES;
  const out: Array<{ value: string; label: string; css: string; hex: string; hsva: Hsva }> = [];
  for (const item of src) {
    const raw = typeof item === "string" ? { value: item } : item;
    const parsed = parseColorString(raw.value);
    if (!parsed) continue;
    const hex = formatColorOutput(parsed, "hex", false);
    out.push({
      value: raw.value,
      label: raw.label ?? hex,
      css: hsvaToCssColor(parsed),
      hex,
      hsva: parsed,
    });
  }
  return out;
});

const currentOpaqueHex = computed(() => formatColorOutput(internalHsva.value, "hex", false));

const open = ref(false);
const rendered = ref(false);
const visualState = ref<"open" | "closed">("closed");
const alignEnd = ref(false);
const effectiveSide = ref<"top" | "bottom" | "left" | "right">(props.side);
const draftInput = ref(formattedValue.value);
const copied = ref(false);
const hasEyeDropper = ref(false);
const activeKnob = ref<"sv" | "hue" | "alpha" | null>(null);

const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const svCanvasRef = ref<HTMLElement | null>(null);
const hueTrackRef = ref<HTMLElement | null>(null);
const alphaTrackRef = ref<HTMLElement | null>(null);
const formatBtnRefs = ref<Array<HTMLButtonElement | null>>([]);
const contentId = useId();
let exitHandle: ToneExitHandle | null = null;
let copyTimer: ReturnType<typeof setTimeout> | null = null;
let activePointer: { kind: "sv" | "hue" | "alpha"; id: number } | null = null;

watch(formattedValue, (next) => {
  draftInput.value = next;
});

function computePlacement() {
  effectiveSide.value = props.side;
  alignEnd.value = false;
  if (typeof window === "undefined" || !rootRef.value) return;
  const rect = rootRef.value.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0 && rect.top === 0 && rect.bottom === 0) return;
  const popWidth = 264;
  if (props.side === "right" && window.innerWidth - rect.right < popWidth) {
    effectiveSide.value = rect.left > popWidth ? "left" : "bottom";
  } else if (props.side === "left" && rect.left < popWidth) {
    effectiveSide.value = window.innerWidth - rect.right > popWidth ? "right" : "bottom";
  }
  if (effectiveSide.value === "top" || effectiveSide.value === "bottom") {
    const rtl = isRtlContext(rootRef.value);
    if (
      rtl
        ? rect.right < popWidth && window.innerWidth - rect.left >= popWidth
        : window.innerWidth - rect.left < popWidth && rect.right >= popWidth
    ) {
      alignEnd.value = true;
    }
  }
}

const positionStyle = computed<CSSProperties>(() => {
  const horizAnchor: CSSProperties = alignEnd.value
    ? { insetInlineEnd: "0" }
    : { insetInlineStart: "0" };
  switch (effectiveSide.value) {
    case "top":
      return { bottom: "calc(100% + 6px)", ...horizAnchor };
    case "left":
      return { right: "calc(100% + 6px)", top: "0" };
    case "right":
      return { left: "calc(100% + 6px)", top: "0" };
    case "bottom":
    default:
      return { top: "calc(100% + 6px)", ...horizAnchor };
  }
});

function updateColor(next: Hsva, fmt: ToneColorFormat = activeFormat.value) {
  const sanitized: Hsva = {
    h: ((next.h % 360) + 360) % 360,
    s: clampNum(next.s, 0, 100),
    v: clampNum(next.v, 0, 100),
    a: props.showAlpha ? clampNum(next.a, 0, 1) : 1,
  };
  internalHsva.value = sanitized;
  const out = formatColorOutput(sanitized, fmt, props.showAlpha);
  lastEmitted = {
    value: out,
    hex: formatColorOutput(sanitized, "hex", props.showAlpha),
    hsva: sanitized,
  };
  emit("update:modelValue", out);
}

function switchFormat(nextFmt: ToneColorFormat) {
  if (nextFmt === activeFormat.value) return;
  internalFormat.value = nextFmt;
  emit("update:format", nextFmt);
}

function isRtlContext(el: HTMLElement | null): boolean {
  if (!el) return false;
  if (el.closest('[dir="rtl"]')) return true;
  if (el.closest('[dir="ltr"]')) return false;
  return typeof window !== "undefined" && window.getComputedStyle(el).direction === "rtl";
}

function handleFormatKeyDown(e: KeyboardEvent, idx: number) {
  if (e.isComposing || e.keyCode === 229) return;
  const list = availableFormats.value;
  const rtl = isRtlContext(rootRef.value);
  let nextIdx: number | null = null;
  if (e.key === "ArrowRight") nextIdx = (idx + (rtl ? -1 : 1) + list.length) % list.length;
  else if (e.key === "ArrowLeft") nextIdx = (idx + (rtl ? 1 : -1) + list.length) % list.length;
  else if (e.key === "ArrowDown") nextIdx = (idx + 1) % list.length;
  else if (e.key === "ArrowUp") nextIdx = (idx - 1 + list.length) % list.length;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = list.length - 1;
  if (nextIdx !== null) {
    e.preventDefault();
    switchFormat(list[nextIdx]!);
    formatBtnRefs.value[nextIdx]?.focus();
  }
}

function handleSvPointer(clientX: number, clientY: number) {
  const el = svCanvasRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const s = clampNum(((clientX - rect.left) / rect.width) * 100, 0, 100);
  const v = clampNum((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
  updateColor({
    ...internalHsva.value,
    s: Math.round(s * 10) / 10,
    v: Math.round(v * 10) / 10,
  });
}

function handleHuePointer(clientX: number) {
  const el = hueTrackRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0) return;
  const h = clampNum(((clientX - rect.left) / rect.width) * 360, 0, 360);
  updateColor({ ...internalHsva.value, h: Math.round(h * 10) / 10 });
}

function handleAlphaPointer(clientX: number) {
  const el = alphaTrackRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0) return;
  const a = clampNum((clientX - rect.left) / rect.width, 0, 1);
  updateColor({ ...internalHsva.value, a: Math.round(a * 100) / 100 });
}

function startDrag(kind: "sv" | "hue" | "alpha", e: PointerEvent) {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  e.preventDefault();
  activePointer = { kind, id: e.pointerId };
  activeKnob.value = kind;
  const target = e.currentTarget as HTMLElement | null;
  try {
    target?.setPointerCapture?.(e.pointerId);
  } catch {
    // Ignore synthetic pointer events
  }
  if (kind === "sv") handleSvPointer(e.clientX, e.clientY);
  else if (kind === "hue") handleHuePointer(e.clientX);
  else handleAlphaPointer(e.clientX);
}

function moveDrag(kind: "sv" | "hue" | "alpha", e: PointerEvent) {
  if (activePointer?.kind !== kind || activePointer.id !== e.pointerId) return;
  if (kind === "sv") handleSvPointer(e.clientX, e.clientY);
  else if (kind === "hue") handleHuePointer(e.clientX);
  else handleAlphaPointer(e.clientX);
}

function endDrag(e: PointerEvent) {
  if (activePointer?.id !== e.pointerId) return;
  activePointer = null;
  activeKnob.value = null;
  const target = e.currentTarget as HTMLElement | null;
  try {
    if (target?.hasPointerCapture?.(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
    }
  } catch {
    // Ignore synthetic pointer events
  }
}

function handleSvKeyDown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  const delta = e.shiftKey ? 1 : 5;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, s: internalHsva.value.s - delta });
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, s: internalHsva.value.s + delta });
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, v: internalHsva.value.v + delta });
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, v: internalHsva.value.v - delta });
  } else if (e.key === "Home") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, s: 0 });
  } else if (e.key === "End") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, s: 100 });
  }
}

function handleHueKeyDown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  const delta = e.shiftKey ? 1 : 10;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, h: internalHsva.value.h - delta });
  } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, h: internalHsva.value.h + delta });
  } else if (e.key === "Home") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, h: 0 });
  } else if (e.key === "End") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, h: 360 });
  }
}

function handleAlphaKeyDown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  const delta = e.shiftKey ? 0.01 : 0.05;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, a: internalHsva.value.a - delta });
  } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, a: internalHsva.value.a + delta });
  } else if (e.key === "Home") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, a: 0 });
  } else if (e.key === "End") {
    e.preventDefault();
    updateColor({ ...internalHsva.value, a: 1 });
  }
}

function handleDraftEnter(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  e.preventDefault();
  commitDraftInput();
}

function handleDraftEscape(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  draftInput.value = formattedValue.value;
}

function commitDraftInput() {
  const parsed = parseColorString(draftInput.value);
  if (parsed) {
    updateColor(parsed);
  } else {
    draftInput.value = formattedValue.value;
  }
}

async function handleEyeDropper() {
  if (typeof window === "undefined") return;
  const Ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
  if (!Ctor) return;
  try {
    const dropper = new Ctor();
    const res = await dropper.open();
    const parsed = parseColorString(res.sRGBHex);
    if (parsed) {
      updateColor({ ...parsed, a: internalHsva.value.a });
    }
  } catch {
    // User cancelled EyeDropper
  }
}

async function handleCopy() {
  if (typeof navigator === "undefined" || !navigator.clipboard) return;
  try {
    await navigator.clipboard.writeText(formattedValue.value);
    copied.value = true;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
    }, 1400);
  } catch {
    // Ignore clipboard denial
  }
}

function closePopover(restoreFocus = false) {
  if (!open.value) return;
  open.value = false;
  if (restoreFocus) triggerRef.value?.focus();
}

function handleOutside(e: MouseEvent) {
  if (!open.value) return;
  const target = e.target as Node | null;
  if (target && rootRef.value && !rootRef.value.contains(target)) {
    closePopover(false);
  }
}

const overlayLayer: VueOverlayLayer = {
  close: () => closePopover(true),
  getContainer: () => contentRef.value,
};

watch(open, (isOpen) => {
  exitHandle?.cancel();
  exitHandle = null;
  if (isOpen) {
    computePlacement();
    rendered.value = true;
    visualState.value = "open";
    if (typeof document !== "undefined") {
      registerOverlayLayer(document, overlayLayer);
    }
  } else {
    if (typeof document !== "undefined") {
      unregisterOverlayLayer(document, overlayLayer);
    }
    if (!rendered.value) return;
    visualState.value = "closed";
    void nextTick(() => {
      if (open.value) return;
      const el = contentRef.value;
      if (!el) {
        rendered.value = false;
        return;
      }
      const handle = toneExit(el, {
        cssDriven: true,
        onComplete: () => {
          exitHandle = null;
          if (!open.value) rendered.value = false;
        },
      });
      if (!handle.sync) exitHandle = handle;
    });
  }
});

onMounted(() => {
  if (typeof window !== "undefined" && "EyeDropper" in window) {
    hasEyeDropper.value = true;
  }
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleOutside);
  }
});

onUnmounted(() => {
  exitHandle?.cancel();
  exitHandle = null;
  if (copyTimer) clearTimeout(copyTimer);
  if (typeof document !== "undefined") {
    document.removeEventListener("click", handleOutside);
    unregisterOverlayLayer(document, overlayLayer);
  }
});
</script>

<template>
  <div ref="rootRef" class="tone-color-picker">
    <button
      ref="triggerRef"
      type="button"
      class="tone-color-picker-trigger"
      :disabled="disabled"
      :data-size="size"
      :data-disabled="disabled ? 'true' : undefined"
      :data-state="open ? 'open' : 'closed'"
      :aria-expanded="open"
      :aria-controls="contentId"
      aria-haspopup="dialog"
      :aria-label="ariaLabel ?? `Pick color: ${formattedValue}`"
      @click="!disabled && (open = !open)"
    >
      <span class="tone-color-picker-trigger-main">
        <span class="tone-color-picker-chip" aria-hidden="true">
          <span class="tone-color-picker-chip-fill" :style="{ backgroundColor: previewCss }" />
        </span>
        <span class="tone-color-picker-readout">{{ formattedValue }}</span>
      </span>
      <svg
        class="tone-color-picker-chevron"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <div
      v-if="rendered"
      :id="contentId"
      ref="contentRef"
      role="dialog"
      aria-label="Color picker"
      class="tone-color-picker-popover tone-glass-floating tone-popup-motion"
      :data-state="visualState"
      :data-side="effectiveSide"
      data-tone-glass="floating"
      data-tone-glass-host=""
      data-tone-glass-surface="true"
      :style="positionStyle"
    >
      <div
        ref="svCanvasRef"
        role="slider"
        tabindex="0"
        aria-label="Saturation and brightness canvas"
        :aria-valuemin="0"
        :aria-valuemax="100"
        :aria-valuenow="Math.round(internalHsva.s)"
        :aria-valuetext="`S ${Math.round(internalHsva.s)}%, V ${Math.round(internalHsva.v)}%`"
        class="tone-color-picker-canvas"
        :style="{ backgroundColor: `hsl(${internalHsva.h} 100% 50%)` }"
        @pointerdown="startDrag('sv', $event)"
        @pointermove="moveDrag('sv', $event)"
        @pointerup="endDrag"
        @pointercancel="endDrag"
        @keydown="handleSvKeyDown"
      >
        <div class="tone-color-picker-canvas-sat" aria-hidden="true" />
        <div class="tone-color-picker-canvas-val" aria-hidden="true" />
        <span
          class="tone-color-picker-knob"
          aria-hidden="true"
          :data-active="activeKnob === 'sv' ? 'true' : undefined"
          :style="{
            left: `${internalHsva.s}%`,
            top: `${100 - internalHsva.v}%`,
            backgroundColor: opaqueCss,
          }"
        />
      </div>

      <div class="tone-color-picker-rails-row">
        <div class="tone-color-picker-rails">
          <div
            ref="hueTrackRef"
            role="slider"
            tabindex="0"
            aria-label="Hue"
            :aria-valuemin="0"
            :aria-valuemax="360"
            :aria-valuenow="Math.round(internalHsva.h)"
            class="tone-color-picker-rail tone-color-picker-rail-hue"
            @pointerdown="startDrag('hue', $event)"
            @pointermove="moveDrag('hue', $event)"
            @pointerup="endDrag"
            @pointercancel="endDrag"
            @keydown="handleHueKeyDown"
          >
            <span
              class="tone-color-picker-knob"
              aria-hidden="true"
              :data-active="activeKnob === 'hue' ? 'true' : undefined"
              :style="{
                left: `${(internalHsva.h / 360) * 100}%`,
                backgroundColor: `hsl(${internalHsva.h} 100% 50%)`,
              }"
            />
          </div>

          <div
            v-if="showAlpha"
            ref="alphaTrackRef"
            role="slider"
            tabindex="0"
            aria-label="Opacity"
            :aria-valuemin="0"
            :aria-valuemax="100"
            :aria-valuenow="Math.round(internalHsva.a * 100)"
            :aria-valuetext="`${Math.round(internalHsva.a * 100)}%`"
            class="tone-color-picker-rail tone-color-picker-rail-alpha"
            @pointerdown="startDrag('alpha', $event)"
            @pointermove="moveDrag('alpha', $event)"
            @pointerup="endDrag"
            @pointercancel="endDrag"
            @keydown="handleAlphaKeyDown"
          >
            <div
              class="tone-color-picker-rail-alpha-gradient"
              aria-hidden="true"
              :style="{ backgroundImage: `linear-gradient(to right, transparent, ${opaqueCss})` }"
            />
            <span
              class="tone-color-picker-knob"
              aria-hidden="true"
              :data-active="activeKnob === 'alpha' ? 'true' : undefined"
              :style="{
                left: `${internalHsva.a * 100}%`,
                backgroundColor: previewCss,
              }"
            />
          </div>
        </div>

        <button
          v-if="hasEyeDropper"
          type="button"
          class="tone-color-picker-icon-btn"
          aria-label="Pick color from screen"
          @click="handleEyeDropper"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m2 22 1-1h3l9-9" />
            <path d="M3 21v-3l9-9" />
            <path
              d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"
            />
          </svg>
        </button>
      </div>

      <div class="tone-color-picker-controls">
        <div
          v-if="availableFormats.length > 1"
          role="radiogroup"
          aria-label="Color format"
          class="tone-color-picker-formats"
          :style="{ gridTemplateColumns: `repeat(${availableFormats.length}, minmax(0, 1fr))` }"
        >
          <button
            v-for="(fmt, idx) in availableFormats"
            :key="fmt"
            :ref="(el) => (formatBtnRefs[idx] = el as HTMLButtonElement | null)"
            type="button"
            role="radio"
            class="tone-color-picker-format-btn tone-touch-target"
            :tabindex="activeFormat === fmt ? 0 : -1"
            :aria-checked="activeFormat === fmt ? 'true' : 'false'"
            @click="switchFormat(fmt)"
            @keydown="handleFormatKeyDown($event, idx)"
          >
            {{ fmt.toUpperCase() }}
          </button>
        </div>

        <div class="tone-color-picker-input-row">
          <input
            v-model="draftInput"
            type="text"
            aria-label="Color value input"
            class="tone-color-picker-input"
            @blur="commitDraftInput"
            @keydown.enter="handleDraftEnter"
            @keydown.escape="handleDraftEscape"
          />
          <button
            v-if="showCopy"
            type="button"
            class="tone-color-picker-icon-btn tone-touch-target"
            :aria-label="copied ? 'Copied' : 'Copy color'"
            @click="handleCopy"
          >
            <svg
              v-if="copied"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <svg
              v-else
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </button>
        </div>
      </div>

      <div v-if="resolvedSwatches.length > 0" class="tone-color-picker-swatches">
        <button
          v-for="(swatch, idx) in resolvedSwatches"
          :key="`${swatch.value}-${idx}`"
          type="button"
          class="tone-color-picker-swatch"
          :title="swatch.label"
          :aria-label="swatch.label"
          :aria-pressed="swatch.hex === currentOpaqueHex ? 'true' : 'false'"
          @click="updateColor({ ...swatch.hsva, a: showAlpha ? swatch.hsva.a : 1 })"
        >
          <span class="tone-color-picker-chip-fill" :style="{ backgroundColor: swatch.css }" />
        </button>
      </div>
    </div>
  </div>
</template>
