import { ToneFloatingDock } from "@registry/systems/brands/tone/extensions";
import { ToneGlass, ToneGlassPill } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_EASE_OUT,
  TONE_GLASS_CLARITY_STOPS,
  TONE_ICON_STROKE,
  TONE_SPRING_FLUID,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneButton,
  ToneCopyButton,
  ToneIcon,
  ToneKbd,
  ToneProse,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  isToneSoundEnabled,
  resolveToneGlassOptics,
  setToneSoundEnabled,
  triggerToneSound,
  type ToneSoundKind,
} from "@registry/systems/brands/tone/primitives";
import {
  Check,
  Compass,
  Copy,
  Home,
  MessageSquare,
  MoreHorizontal,
  Play,
  Search,
  Share,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { LiveThemeStudio } from "@/components/docs/live-theme-studio";
import {
  AppleGlassSlider,
  GLASS_BACKDROP_OPTIONS,
  GLASS_CLARITY_LABELS,
  GlassBackdropArtwork,
  resolveAdaptiveGlassTone,
  useHostDarkMode,
  type GlassBackdropId,
} from "@/components/docs/optical-demo-stage";
import { openGlobalCommandMenu } from "@/components/global-command-menu";
import { useGallery } from "@/state/gallery-store";

interface TokenSpec {
  token: string;
  alias?: string;
  roleZh: string;
  roleEn: string;
  kind?: "surface" | "ink" | "border";
}

const SURFACE_LAYERS: readonly TokenSpec[] = [
  {
    token: "--tone-bg",
    alias: "--background",
    roleZh: "画布基底",
    roleEn: "Canvas",
    kind: "surface",
  },
  { token: "--tone-bg-sidebar", roleZh: "侧栏平面", roleEn: "Sidebar", kind: "surface" },
  { token: "--tone-bg-recessed", roleZh: "沉降槽面", roleEn: "Recessed", kind: "surface" },
  {
    token: "--tone-bg-surface",
    alias: "--card",
    roleZh: "卡片表面",
    roleEn: "Surface",
    kind: "surface",
  },
  { token: "--tone-bg-elevated", roleZh: "抬升浮层", roleEn: "Elevated", kind: "surface" },
];

const INK_TOKENS: readonly TokenSpec[] = [
  {
    token: "--tone-ink",
    alias: "--foreground",
    roleZh: "主文字",
    roleEn: "Primary ink",
    kind: "ink",
  },
  { token: "--tone-ink-secondary", roleZh: "次级文字", roleEn: "Secondary", kind: "ink" },
  {
    token: "--tone-ink-muted",
    alias: "--muted-foreground",
    roleZh: "弱化文字",
    roleEn: "Muted",
    kind: "ink",
  },
  { token: "--tone-ink-faint", roleZh: "提示文字", roleEn: "Faint", kind: "ink" },
];

const BORDER_TOKENS: readonly TokenSpec[] = [
  { token: "--tone-border-subtle", roleZh: "极细分隔", roleEn: "Subtle", kind: "border" },
  {
    token: "--tone-border",
    alias: "--border",
    roleZh: "默认描边",
    roleEn: "Default",
    kind: "border",
  },
  { token: "--tone-border-strong", roleZh: "控件描边", roleEn: "Strong", kind: "border" },
  { token: "--tone-border-hover", roleZh: "悬浮描边", roleEn: "Hover", kind: "border" },
];

const NEUTRAL_SCALE = [
  { step: "50", hex: "#fafafa" },
  { step: "100", hex: "#f4f4f5" },
  { step: "200", hex: "#e4e4e7" },
  { step: "300", hex: "#d4d4d8" },
  { step: "400", hex: "#a1a1aa" },
  { step: "500", hex: "#71717a" },
  { step: "600", hex: "#52525b" },
  { step: "700", hex: "#3f3f46" },
  { step: "800", hex: "#27272a" },
  { step: "900", hex: "#18181b" },
  { step: "950", hex: "#09090b" },
] as const;

const CHART_SCALE = [1, 2, 3, 4, 5, 6, 7, 8] as const;

const RADII_SCALE = [
  { name: "xs", token: "--tone-radius-xs", px: "4px" },
  { name: "sm", token: "--tone-radius-sm", px: "6px" },
  { name: "md", token: "--tone-radius-md", px: "8px" },
  { name: "lg", token: "--tone-radius-lg", px: "12px" },
  { name: "xl", token: "--tone-radius-xl", px: "16px" },
  { name: "pill", token: "--tone-radius-pill", px: "9999px" },
] as const;

const SHADOW_SCALE = [
  { name: "xs", token: "--tone-shadow-xs", roleZh: "控件微影", roleEn: "Control" },
  { name: "sm", token: "--tone-shadow-sm", roleZh: "卡片抬升", roleEn: "Card" },
  { name: "md", token: "--tone-shadow-md", roleZh: "悬浮层", roleEn: "Floating" },
  { name: "popover", token: "--tone-shadow-popover", roleZh: "弹层菜单", roleEn: "Popover" },
] as const;

const SPACING_SCALE = [
  { name: "1", token: "--tone-space-1", px: 4 },
  { name: "2", token: "--tone-space-2", px: 8 },
  { name: "3", token: "--tone-space-3", px: 12 },
  { name: "4", token: "--tone-space-4", px: 16 },
  { name: "6", token: "--tone-space-6", px: 24 },
  { name: "8", token: "--tone-space-8", px: 32 },
  { name: "12", token: "--tone-space-12", px: 48 },
] as const;

const SOUND_KINDS: readonly ToneSoundKind[] = [
  "tick",
  "toggle-on",
  "toggle-off",
  "confirm",
  "error",
  "pop",
];

const OMNI_BARS = [42, 74, 58, 94, 68, 100, 82, 92, 62, 96] as const;

const OMNI_ROWS = [
  { id: "r1", service: "edge-router", region: "HKG-01", p95Ms: 18, load: 64 },
  { id: "r2", service: "auth-gateway", region: "NRT-04", p95Ms: 24, load: 82 },
  { id: "r3", service: "media-proxy", region: "SIN-02", p95Ms: 29, load: 56 },
  { id: "r4", service: "sync-worker", region: "FRA-03", p95Ms: 21, load: 74 },
  { id: "r5", service: "registry-api", region: "IAD-01", p95Ms: 31, load: 88 },
] as const;

const SECTION_ANCHORS = [
  { id: "surfaces", zh: "液态玻璃", en: "Liquid Glass" },
  { id: "color", zh: "色彩", en: "Color" },
  { id: "typography", zh: "字体", en: "Typography" },
  { id: "radius", zh: "空间与触感", en: "Spatial Craft" },
  { id: "motion", zh: "动效", en: "Motion" },
  { id: "theme", zh: "主题工坊", en: "Theme Studio" },
] as const;

type FontSizePreset = "compact" | "default" | "comfortable" | "large";

/**
 * Converts any resolved CSS color (including oklch(), color-mix(), rgba(), hex) into clean sRGB #HEX
 * via a 1x1 canvas pixel readback so raw oklch() strings never leak into Foundations swatches.
 */
function resolveCssColorToHex(raw: string, ctx: CanvasRenderingContext2D | null): string {
  const val = raw.trim();
  if (!val) return "";
  if (/^#[0-9a-f]{6}$/i.test(val)) return val.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(val)) {
    const [, r, g, b] = val;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (ctx) {
    try {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fillStyle = val;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      const hex = `#${[data[0], data[1], data[2]]
        .map((c) => c.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()}`;
      if (data[3] < 252) {
        return `${hex} · ${Math.max(1, Math.round((data[3] / 255) * 100))}%`;
      }
      return hex;
    } catch {
      // Fallback below
    }
  }
  return val;
}

function useResolvedTokenColors(
  tokens: readonly string[],
  modeKey: string
): Record<string, string> {
  const [map, setMap] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const raf = window.requestAnimationFrame(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const rootStyle = window.getComputedStyle(document.documentElement);
      const next: Record<string, string> = {};
      for (const token of tokens) {
        const raw = rootStyle.getPropertyValue(token).trim();
        if (raw) {
          next[token] = resolveCssColorToHex(raw, ctx);
        }
      }
      setMap(next);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [tokens, modeKey]);

  return map;
}

function useCopyFeedback() {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const copy = React.useCallback((key: string, value: string) => {
    try {
      void navigator.clipboard?.writeText(value);
    } catch {
      // Ignore clipboard permission errors.
    }
    setCopiedKey(key);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedKey(null), 1400);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { copiedKey, copy };
}

function MotionCurveCard({
  name,
  role,
  spec,
  curvePath,
  peakX,
  peakY,
  transition,
  globalTick,
}: {
  name: string;
  role: string;
  spec: string;
  curvePath: string;
  peakX: number;
  peakY: number;
  transition: Record<string, unknown>;
  globalTick: number;
}) {
  const railRef = React.useRef<HTMLDivElement | null>(null);
  const [travelPx, setTravelPx] = React.useState(160);
  const [localTick, setLocalTick] = React.useState(0);

  const combinedTick = globalTick + localTick;
  const active = combinedTick % 2 === 1;

  React.useEffect(() => {
    const el = railRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      setTravelPx(Math.max(40, Math.round(el.clientWidth - 40)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => setLocalTick((n) => n + 1)}
      className="tone-focus tone-hover-card group flex min-w-0 cursor-pointer flex-col gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-left shadow-[var(--tone-shadow-xs)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
            {name}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--tone-ink-muted)]">{role}</div>
        </div>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--tone-ink-muted)]"
        >
          {spec}
        </span>
      </div>

      {/* Calibrated Physics Curve Graph */}
      <div className="relative overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-2.5 py-2">
        <svg viewBox="0 0 180 54" fill="none" className="block h-12 w-full" aria-hidden="true">
          <line
            x1="4"
            y1="14"
            x2="176"
            y2="14"
            stroke="var(--tone-border-strong)"
            strokeDasharray="2 3"
            strokeWidth="1"
          />
          <line
            x1="4"
            y1="48"
            x2="176"
            y2="48"
            stroke="var(--tone-border-subtle)"
            strokeWidth="1"
          />
          <path
            d={curvePath}
            stroke="var(--tone-ink)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={peakX} cy={peakY} r="2.8" fill="var(--tone-accent)" />
        </svg>
      </div>

      {/* Live Kinetic Track */}
      <div
        ref={railRef}
        className="relative h-8 w-full overflow-hidden rounded-full border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] p-1"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2 right-3 left-3 flex items-center justify-between"
        >
          <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
        <motion.div
          animate={{ x: active ? travelPx : 0 }}
          transition={transition}
          className="relative z-10 h-full w-8 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
        />
      </div>
    </button>
  );
}

const ALL_SWATCH_TOKENS = [
  "--tone-bg",
  "--tone-ink",
  "--tone-border",
  "--tone-accent",
  "--tone-success",
  "--tone-danger-solid",
  ...SURFACE_LAYERS.map((s) => s.token),
  ...INK_TOKENS.map((s) => s.token),
  ...BORDER_TOKENS.map((s) => s.token),
  ...CHART_SCALE.map((idx) => `--tone-chart-${idx}`),
];

export function FoundationsPage() {
  const { locale, mode } = useGallery();
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyFeedback();

  const [fontScale, setFontScale] = React.useState<FontSizePreset>("default");
  const [glassFrost, setGlassFrost] = React.useState(22);
  const [backdrop, setBackdrop] = React.useState<GlassBackdropId>("park");
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [previewQuery, setPreviewQuery] = React.useState("");
  const [previewScrollTop, setPreviewScrollTop] = React.useState(0);
  const [studioStatus, setStudioStatus] = React.useState("");
  const [dockTab, setDockTab] = React.useState("home");
  const [dockSearch, setDockSearch] = React.useState("");
  const [motionTick, setMotionTick] = React.useState(0);

  // Restored orig-tone-craft-light.png interactive craft labs
  const [outerRadius, setOuterRadius] = React.useState(20);
  const [outerPad, setOuterPad] = React.useState(8);
  const [soundEnabled, setSoundEnabled] = React.useState(() => isToneSoundEnabled());
  const [activeSound, setActiveSound] = React.useState<ToneSoundKind | null>(null);
  const [activeSurfaceLayer, setActiveSurfaceLayer] = React.useState<string>("--tone-bg-surface");

  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const glassStageRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(viewportRef);

  const resolvedColors = useResolvedTokenColors(ALL_SWATCH_TOKENS, mode);

  React.useEffect(() => {
    document.title = isZh ? "设计系统 ｜ Tone UI" : "Foundations — Tone UI";
  }, [isZh]);

  const optics = React.useMemo(() => resolveToneGlassOptics(glassFrost), [glassFrost]);
  const toolbarTone = resolveAdaptiveGlassTone({
    backdrop,
    scrollTop: previewScrollTop,
    frost: glassFrost,
    isHostDark,
    reduceTransparency,
  });

  const activeClarityLabel = reduceTransparency
    ? isZh
      ? "实色"
      : "Reduced"
    : isZh
      ? GLASS_CLARITY_LABELS[optics.clarity].zh
      : GLASS_CLARITY_LABELS[optics.clarity].en;

  const opticalSnippet = reduceTransparency
    ? `<html data-tone-surface="solid">\n/* Reduced Transparency — Opaque Chrome */`
    : `<html data-tone-glass-clarity="${optics.clarity}">\n/* <ToneGlass frost={${optics.frost}}${toolbarTone !== "auto" ? ` tone="${toolbarTone}"` : ""} /> · blur ${optics.blurPx}px · tint ${optics.tintPercent}% · Snell ${optics.refractionScale}px · RGB ±${optics.dispersionPx}px */`;

  const flashStudioStatus = React.useCallback((msg: string) => {
    setStudioStatus(msg);
    window.setTimeout(() => setStudioStatus(""), 2200);
  }, []);

  const scrollPreview = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 120 ? 220 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const handleToggleSound = React.useCallback((next: boolean) => {
    setSoundEnabled(next);
    setToneSoundEnabled(next);
    if (next) triggerToneSound("toggle-on", { force: true });
  }, []);

  const handlePlaySound = React.useCallback((kind: ToneSoundKind) => {
    triggerToneSound(kind, { force: true });
    setActiveSound(kind);
    window.setTimeout(() => {
      setActiveSound((prev) => (prev === kind ? null : prev));
    }, 360);
  }, []);

  const flagshipSwatches = React.useMemo(() => {
    const dark = mode === "dark";
    return [
      {
        id: "canvas",
        name: isZh ? "画布" : "Canvas",
        token: "--tone-bg",
        bg: "var(--tone-bg)",
        hex: resolvedColors["--tone-bg"] || (dark ? "#09090B" : "#FFFFFF"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-muted)",
        ring: "var(--tone-border)",
      },
      {
        id: "ink",
        name: isZh ? "文字" : "Ink",
        token: "--tone-ink",
        bg: "var(--tone-ink)",
        hex: resolvedColors["--tone-ink"] || (dark ? "#FAFAFA" : "#09090B"),
        fg: "var(--tone-bg)",
        sub: "color-mix(in srgb, var(--tone-bg) 68%, transparent)",
        ring: dark ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.1)",
      },
      {
        id: "border",
        name: isZh ? "边框" : "Border",
        token: "--tone-border",
        bg: "var(--tone-border)",
        hex: resolvedColors["--tone-border"] || (dark ? "#FFFFFF · 10%" : "#E4E4E7"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-secondary)",
        ring: dark ? "rgba(255, 255, 255, 0.14)" : "rgba(9, 9, 11, 0.06)",
      },
      {
        id: "accent",
        name: isZh ? "强调" : "Accent",
        token: "--tone-accent",
        bg: "var(--tone-accent)",
        hex: resolvedColors["--tone-accent"] || (dark ? "#4099FF" : "#0B7FFF"),
        fg: "#FFFFFF",
        sub: "rgba(255, 255, 255, 0.78)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
      {
        id: "success",
        name: isZh ? "成功" : "Success",
        token: "--tone-success",
        bg: "var(--tone-success)",
        hex: resolvedColors["--tone-success"] || (dark ? "#34D399" : "#16A34A"),
        fg: dark ? "#052E16" : "#FFFFFF",
        sub: dark ? "rgba(5, 46, 22, 0.72)" : "rgba(255, 255, 255, 0.8)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
      {
        id: "danger",
        name: isZh ? "危险" : "Danger",
        token: "--tone-danger-solid",
        bg: "var(--tone-danger-solid)",
        hex: resolvedColors["--tone-danger-solid"] || "#DC2626",
        fg: "#FFFFFF",
        sub: "rgba(255, 255, 255, 0.8)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
    ];
  }, [isZh, mode, resolvedColors]);

  return (
    <div className="max-w-full min-w-0 space-y-16 py-4 sm:py-8">
      {/* Header + Restrained Architectural Lead + Section Anchors */}
      <header className="flex flex-col gap-4 border-b border-[var(--tone-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "设计系统" : "Foundations"}
          </h1>
          <p className="text-sm text-[var(--tone-ink-muted)]">
            {isZh
              ? "纯中性 Zinc 内容平面、单点信号蓝焦点与零配置液态玻璃浮层规范。"
              : "Pure neutral Zinc content planes, a single signal-blue accent, and calibrated Liquid Glass chrome."}
          </p>
        </div>

        <nav
          aria-label={isZh ? "章节导航" : "Section navigation"}
          className="flex flex-wrap items-center gap-1.5"
        >
          {SECTION_ANCHORS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="tone-focus inline-flex h-7 items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              {isZh ? sec.zh : sec.en}
            </a>
          ))}
        </nav>
      </header>

      {/* 1. Liquid Glass Optical Laboratory (Compact Golden Proportion — Zero Empty Void) */}
      <section id="surfaces" className="min-w-0 scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "液态玻璃" : "Liquid Glass"}
          </h2>
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="text-xs text-[var(--tone-ink-faint)]"
          >
            Snell 1.52 nD · 45° Dual-Arc Fresnel
          </span>
        </div>

        {/* Clarity Studio — Tightly Balanced Left Controls & Right Scrollable Optical Viewport */}
        <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Precision Optical Controls (Zero Dead White Void) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3.5">
              {/* 4 Apple Clarity Presets */}
              <div
                className="grid grid-cols-4 gap-1.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1"
                role="group"
                aria-label={isZh ? "通透度预设" : "Clarity presets"}
              >
                {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                  const selected = !reduceTransparency && optics.clarity === stop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => {
                        if (reduceTransparency) setReduceTransparency(false);
                        setGlassFrost(stop.frost);
                      }}
                      aria-pressed={selected}
                      className={[
                        "tone-focus tone-pressable flex cursor-pointer flex-col items-center rounded-[var(--tone-radius-md)] px-1.5 py-2 text-center transition-colors duration-[var(--tone-dur-micro)]",
                        selected
                          ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                          : "border border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="text-xs leading-tight font-medium">
                        {isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular mt-0.5 text-[10px] text-[var(--tone-ink-faint)]"
                      >
                        {stop.blurPx}px
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 4-Channel Optical Readout Strip */}
              <div className="grid grid-cols-4 divide-x divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-2.5">
                {[
                  {
                    k: isZh ? "模糊" : "Blur",
                    v: reduceTransparency ? "0px" : `${optics.blurPx}px`,
                  },
                  {
                    k: isZh ? "不透明" : "Tint",
                    v: reduceTransparency ? "100%" : `${optics.tintPercent}%`,
                  },
                  {
                    k: isZh ? "折射" : "Snell",
                    v: reduceTransparency ? "—" : `${optics.refractionScale}px`,
                  },
                  {
                    k: isZh ? "色散" : "Split",
                    v:
                      reduceTransparency || optics.dispersionPx < 0.4
                        ? "—"
                        : `±${optics.dispersionPx}`,
                  },
                ].map((m) => (
                  <div key={m.k} className="flex min-w-0 flex-col items-center gap-0.5 px-1">
                    <span className="text-[11px] text-[var(--tone-ink-faint)]">{m.k}</span>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-xs font-medium text-[var(--tone-ink)]"
                    >
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>

              {/* 3-Scene Architectural Backdrop Switcher */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh ? "场景" : "Scene"}
                </span>
                <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-recessed)] p-0.5">
                  {GLASS_BACKDROP_OPTIONS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBackdrop(b.id)}
                      className={[
                        "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        backdrop === b.id
                          ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {isZh ? b.zh : b.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Polarity + Compact CSS Attribute Readout */}
              <div className="space-y-1.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "自适应极性" : "Adaptive tone"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular font-medium text-[var(--tone-ink)]"
                  >
                    {studioStatus ||
                      `${activeClarityLabel} · tone="${toolbarTone}" · ${Math.round(previewScrollTop)}px`}
                  </span>
                </div>
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate border-t border-[var(--tone-border-subtle)] pt-1.5 text-[11px] text-[var(--tone-ink-faint)]"
                >
                  {reduceTransparency
                    ? 'data-tone-surface="solid"'
                    : `<ToneGlass frost={${optics.frost}} tone="${toolbarTone}" />`}
                </div>
              </div>
            </div>

            {/* Footer Controls matching orig-tone-basics-light.png balance */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3.5">
              <ToneSwitch
                checked={reduceTransparency}
                onCheckedChange={setReduceTransparency}
                label={isZh ? "降低透明度" : "Reduce"}
              />
              <div className="flex items-center gap-1.5">
                <ToneButton variant="outline" size="sm" onClick={scrollPreview}>
                  <span>{isZh ? "滚动" : "Scroll"}</span>
                </ToneButton>
                <ToneButton
                  variant="outline"
                  size="sm"
                  onClick={openGlobalCommandMenu}
                  aria-label={isZh ? "打开指令面板预览浮层联动" : "Test command overlay"}
                >
                  <span>{isZh ? "浮层" : "Overlay"}</span>
                  <ToneKbd>⌘K</ToneKbd>
                </ToneButton>
                <ToneCopyButton
                  value={opticalSnippet}
                  label={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  variant="outline"
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* Right: Compact Deeply-Scrollable Optical Viewport + Apple Droplet Slider */}
          <div className="min-w-0 space-y-2.5 lg:col-span-7">
            <div
              data-tone-surface={reduceTransparency ? "solid" : undefined}
              className="relative h-[286px] w-full overflow-hidden rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]"
            >
              {/* 3 Separated Floating Liquid Glass Capsules */}
              <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center gap-2">
                <ToneGlass
                  frost={glassFrost}
                  tone={toolbarTone}
                  rounded="pill"
                  interactive
                  bezelWidth={13}
                  className="pointer-events-auto inline-flex h-10 shrink-0 items-center gap-0.5 px-1.5 text-[var(--tone-ink)] transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() => flashStudioStatus(isZh ? "已复制光影预设" : "Preset shared")}
                    aria-label={isZh ? "分享" : "Share"}
                    className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Share size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                  <button
                    type="button"
                    onClick={scrollPreview}
                    aria-label={isZh ? "滚动预览" : "Scroll preview"}
                    className="tone-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <MoreHorizontal size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </ToneGlass>

                <ToneGlass
                  frost={glassFrost}
                  tone={toolbarTone}
                  rounded="pill"
                  interactive
                  bezelWidth={12}
                  className="pointer-events-auto inline-flex h-10 w-10 shrink-0 items-center justify-center text-[var(--tone-ink)] transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() =>
                      flashStudioStatus(
                        `${activeClarityLabel} · ${optics.blurPx}px · ±${optics.dispersionPx}px`
                      )
                    }
                    aria-label={isZh ? "查看光学参数" : "Inspect optics"}
                    className="tone-focus inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full"
                  >
                    <Copy size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </ToneGlass>

                <ToneGlass
                  frost={glassFrost}
                  tone={toolbarTone}
                  rounded="pill"
                  interactive
                  bezelWidth={14}
                  className="pointer-events-auto flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 text-[var(--tone-ink)] transition-colors duration-200"
                >
                  <Search
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 opacity-75"
                  />
                  <input
                    type="text"
                    value={previewQuery}
                    onChange={(e) => setPreviewQuery(e.target.value)}
                    placeholder={isZh ? "搜索" : "Search"}
                    aria-label={isZh ? "液态玻璃搜索框预览" : "Liquid Glass search preview"}
                    className="w-full min-w-0 bg-transparent text-sm text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] focus:outline-none"
                  />
                </ToneGlass>
              </div>

              {/* Deeply Scrollable Restrained Monochrome + Signal-Blue Content (>700px tall) */}
              <div
                ref={viewportRef}
                onScroll={(e) => setPreviewScrollTop(e.currentTarget.scrollTop)}
                className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto scroll-smooth"
              >
                <GlassBackdropArtwork
                  scene={backdrop}
                  className="block h-[196px] w-full select-none"
                />

                <div className="space-y-4 bg-[var(--tone-bg-surface)] px-5 pt-4 pb-8">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-base leading-snug font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                      {backdrop === "park"
                        ? "Tone Pavilion"
                        : backdrop === "horizon"
                          ? "Pacific Horizon"
                          : "Obsidian Prism"}
                    </div>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]"
                    >
                      37.33° N · 122.01° W
                    </span>
                  </div>

                  {/* Restrained 3-Card Monochrome + Single Signal Blue Trio */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent)] px-3 py-2.5 text-white">
                      <div className="text-[10px] opacity-80">IOR</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold">1.52 nD</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] px-3 py-2.5 text-[var(--tone-ink-on-primary)]">
                      <div className="text-[10px] opacity-70">BLUR</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold">
                        {reduceTransparency ? "0px" : `${optics.blurPx}px`}
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
                      <div className="text-[10px] text-[var(--tone-ink-faint)]">TINT</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold text-[var(--tone-ink)]">
                        {reduceTransparency ? "100%" : `${optics.tintPercent}%`}
                      </div>
                    </div>
                  </div>

                  {/* Optical Specification Rows */}
                  <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    {[
                      { k: isZh ? "表面层级" : "Chrome Layer", v: "Liquid Glass · SDF" },
                      { k: isZh ? "折射模型" : "Refraction", v: "Snell Convex (1.52 nD)" },
                      { k: isZh ? "高光边缘" : "Rim Catchlight", v: "45° Dual-Arc Fresnel" },
                      { k: isZh ? "三通道色散" : "Chromatic Split", v: "R / G / B Displacement" },
                      { k: isZh ? "内容基底" : "Content Plane", v: "WCAG AAA · Zinc" },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                      >
                        <span className="text-[var(--tone-ink-muted)]">{row.k}</span>
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="truncate font-medium text-[var(--tone-ink)]"
                        >
                          {row.v}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Deep Monochrome Contrast Band for Extended Scroll Refraction */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-[var(--tone-radius-lg)] bg-[#09090b] p-3.5 text-white">
                      <div className="font-mono text-[10px] opacity-65">DARK PLANE</div>
                      <div className="mt-1 text-sm font-semibold">High-Contrast Edge</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] p-3.5 text-[var(--tone-accent-ink)]">
                      <div className="font-mono text-[10px] opacity-80">SIGNAL BLUE</div>
                      <div className="mt-1 text-sm font-semibold">Single Functional Accent</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <AppleGlassSlider
              value={glassFrost}
              onChange={(next) => {
                if (reduceTransparency) setReduceTransparency(false);
                setGlassFrost(next);
              }}
              disabled={reduceTransparency}
              locale={locale}
            />
          </div>
        </div>

        {/* Omni 3-Tier Live Comparison Stage (Exact orig-tone-omni-light.png Composition) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
              {isZh
                ? "三档光学同屏对比 · 拖动透镜穿越边界"
                : "3-Tier Comparison · Drag lens across edges"}
            </span>
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-recessed)] p-0.5">
              {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                const active = !reduceTransparency && optics.clarity === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      if (reduceTransparency) setReduceTransparency(false);
                      setGlassFrost(stop.frost);
                    }}
                    className={[
                      "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={glassStageRef}
            data-tone-surface={reduceTransparency ? "solid" : undefined}
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            className="relative h-[416px] w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]"
          >
            {/* Top 3-Tier Side-by-Side Comparison Directly Over High-Contrast Monochrome Geometry */}
            <div className="pointer-events-none absolute inset-x-4 top-4 z-20 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  {
                    variant: "clear" as const,
                    frost: 0,
                    zh: "清透 Clear",
                    en: "Clear",
                    meta: "6px · 24%",
                  },
                  {
                    variant: "regular" as const,
                    frost: 33,
                    zh: "标准 Regular",
                    en: "Regular",
                    meta: "16px · 40%",
                  },
                  {
                    variant: "elevated" as const,
                    frost: 100,
                    zh: "柔雾 Tinted",
                    en: "Tinted",
                    meta: "36px · 88%",
                  },
                ] as const
              ).map((tier) => (
                <ToneGlass
                  key={tier.variant}
                  variant={tier.variant}
                  frost={tier.frost}
                  rounded="xl"
                  interactive
                  className="pointer-events-auto px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--tone-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </span>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                    >
                      {tier.meta}
                    </span>
                  </div>
                </ToneGlass>
              ))}
            </div>

            {/* Draggable Optical Lens Pill Straddling Monochrome Black / Soft Blue Boundary */}
            <motion.div
              drag
              dragConstraints={glassStageRef}
              dragElastic={0.08}
              dragMomentum={false}
              className="absolute top-[168px] left-[45%] z-30 -translate-x-1/2 cursor-grab active:cursor-grabbing"
            >
              <ToneGlass
                variant="clear"
                frost={glassFrost}
                rounded="pill"
                interactive
                bezelWidth={26}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 select-none"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
                  {isZh ? "拖动透镜" : "Drag Lens"}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[10px] font-medium text-[var(--tone-ink)] opacity-75"
                >
                  {optics.blurPx}px · 1.52 nD
                </span>
              </ToneGlass>
            </motion.div>

            {/* Scrollable High-Contrast Monochrome Telemetry Directly Under the Top 3 Glass Tiers */}
            <div className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto px-5 pt-6 pb-24">
              <div className="space-y-4">
                <div className="grid grid-cols-1 items-end gap-4 border-b border-[var(--tone-border)] pb-4 sm:grid-cols-3">
                  <div className="space-y-1">
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] font-medium tracking-[0.06em] text-[var(--tone-ink-muted)]"
                    >
                      EDGE CLUSTER · LIVE
                    </div>
                    <div className="tone-tabular text-[34px] leading-none font-semibold tracking-[-0.035em] text-[var(--tone-ink)]">
                      148,920
                    </div>
                  </div>
                  <div className="flex items-end justify-center gap-1.5">
                    {OMNI_BARS.map((pct, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${Math.round(pct * 0.6)}px`,
                          backgroundColor:
                            i === 3 || i === 7
                              ? "var(--tone-accent)"
                              : i % 2 === 0
                                ? "var(--tone-primary)"
                                : "var(--tone-border-strong)",
                        }}
                        className="w-3 rounded-t-[4px]"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] px-3.5 py-2.5 text-[var(--tone-ink-on-primary)]">
                      <div className="flex items-center justify-between text-[10px] opacity-75">
                        <span>GLOBAL SLA</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                      </div>
                      <div className="tone-tabular mt-0.5 text-lg font-semibold">99.99%</div>
                    </div>
                  </div>
                </div>

                {/* Pure Monochrome + Single Signal-Blue Soft Card Trio (Zero Rainbow!) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] p-4 text-[var(--tone-ink-on-primary)]">
                    <div className="flex items-center justify-between text-xs opacity-75">
                      <span>HKG-01</span>
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                    </div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">34 ms</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] p-4 text-[var(--tone-accent-ink)]">
                    <div className="text-xs opacity-80">NRT-04</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">99.98%</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 text-[var(--tone-ink)]">
                    <div className="text-xs text-[var(--tone-ink-muted)]">SIN-02</div>
                    <div className="tone-tabular mt-2 text-2xl font-semibold">39 ms</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {OMNI_ROWS.map((r, idx) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-3.5 py-2.5 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor:
                              idx % 2 === 1 ? "var(--tone-accent)" : "var(--tone-primary)",
                          }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span className="font-mono text-xs font-medium text-[var(--tone-ink)]">
                          {r.service}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[var(--tone-bg-muted)] sm:block">
                          <div
                            style={{
                              width: `${r.load}%`,
                              backgroundColor:
                                idx % 2 === 1 ? "var(--tone-accent)" : "var(--tone-primary)",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                        <span className="tone-tabular font-mono text-xs text-[var(--tone-ink-muted)]">
                          {r.p95Ms} ms
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Safe-Lane Fade + Floating Liquid Glass Dock & Status Pill */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(to top, color-mix(in srgb, var(--tone-bg) 82%, transparent), transparent)",
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
            />
            <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex flex-wrap items-center justify-between gap-3">
              <div className="pointer-events-auto">
                <ToneFloatingDock
                  activeId={dockTab}
                  onChange={setDockTab}
                  locale={locale}
                  searchable
                  searchValue={dockSearch}
                  onSearchChange={setDockSearch}
                  searchPlaceholder={isZh ? "搜索..." : "Search..."}
                  items={[
                    {
                      id: "home",
                      label: isZh ? "概览" : "Home",
                      icon: (
                        <ToneIcon
                          icon={Home}
                          size={15}
                          weight={dockTab === "home" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "explore",
                      label: isZh ? "发现" : "Explore",
                      icon: (
                        <ToneIcon
                          icon={Compass}
                          size={15}
                          weight={dockTab === "explore" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "inbox",
                      label: isZh ? "消息" : "Inbox",
                      icon: (
                        <ToneIcon
                          icon={MessageSquare}
                          size={15}
                          weight={dockTab === "inbox" ? "duotone" : "outline"}
                        />
                      ),
                    },
                    {
                      id: "me",
                      label: isZh ? "我的" : "Me",
                      icon: (
                        <ToneIcon
                          icon={User}
                          size={15}
                          weight={dockTab === "me" ? "duotone" : "outline"}
                        />
                      ),
                    },
                  ]}
                />
              </div>
              <ToneGlassPill
                className="pointer-events-auto hidden sm:inline-flex"
                icon={<span className="h-2 w-2 rounded-full bg-[var(--tone-success)]" />}
                badge={<ToneKbd>⌘K</ToneKbd>}
              >
                {isZh ? "运行正常" : "Healthy"}
              </ToneGlassPill>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Color & Surface Elevation System (Restored 6 Flagship Full-Bleed Swatches + Interactive Nested Surfaces) */}
      <section id="color" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "色彩" : "Color"}
        </h2>

        {/* Restored orig-tone-basics-light.png 6 Full-Bleed Core Swatches (Clean sRGB HEX — Zero Raw oklch!) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {flagshipSwatches.map((s) => {
            const copied = copiedKey === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => copy(s.id, s.hex)}
                style={{
                  backgroundColor: s.bg,
                  color: s.fg,
                  boxShadow: `inset 0 0 0 1px ${s.ring}`,
                }}
                className="tone-focus tone-pressable group relative flex h-[92px] w-full cursor-pointer flex-col justify-between rounded-[var(--tone-radius-xl)] p-3.5 text-left transition-[transform,box-shadow] duration-[var(--tone-dur-micro)] hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium tracking-[-0.01em]">{s.name}</span>
                  <span
                    aria-hidden="true"
                    style={{ color: s.sub }}
                    className={[
                      "inline-flex transition-opacity duration-[var(--tone-dur-micro)]",
                      copied ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                    ].join(" ")}
                  >
                    {copied ? (
                      <Check size={12} strokeWidth={2} absoluteStrokeWidth />
                    ) : (
                      <Copy size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    )}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    color: s.sub,
                  }}
                  className="tone-tabular truncate text-[11px] tracking-[0.02em]"
                >
                  {copied ? (isZh ? "已复制" : "Copied") : s.hex}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Architectural Surface Elevation Stack + Ink / Border Matrix */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Nested Surface Layer Visualizer (Replaces 4 identical white squares!) */}
          <div className="flex flex-col justify-between gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "表面层级叠放" : "Surface Elevation Stack"}
              </span>
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[11px] text-[var(--tone-ink-faint)]"
              >
                {activeSurfaceLayer}
              </span>
            </div>

            {/* Interactive Nested Diagram: Canvas -> Sidebar + Recessed -> Surface -> Elevated */}
            <div
              onMouseEnter={() => setActiveSurfaceLayer("--tone-bg")}
              className={[
                "grid grid-cols-12 gap-2.5 rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg)] p-3 transition-colors",
                activeSurfaceLayer === "--tone-bg"
                  ? "border-[var(--tone-accent)]"
                  : "border-[var(--tone-border)]",
              ].join(" ")}
            >
              <div
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setActiveSurfaceLayer("--tone-bg-sidebar");
                }}
                className={[
                  "col-span-4 flex flex-col justify-between rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-sidebar)] p-2.5 transition-colors",
                  activeSurfaceLayer === "--tone-bg-sidebar"
                    ? "border-[var(--tone-accent)]"
                    : "border-[var(--tone-border-subtle)]",
                ].join(" ")}
              >
                <span className="font-mono text-[10px] font-medium text-[var(--tone-ink-muted)]">
                  sidebar
                </span>
                <div
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setActiveSurfaceLayer("--tone-bg-recessed");
                  }}
                  className={[
                    "mt-3 rounded-[var(--tone-radius-sm)] border bg-[var(--tone-bg-recessed)] px-2 py-1.5 font-mono text-[9px] text-[var(--tone-ink-muted)] transition-colors",
                    activeSurfaceLayer === "--tone-bg-recessed"
                      ? "border-[var(--tone-accent)]"
                      : "border-transparent",
                  ].join(" ")}
                >
                  recessed
                </div>
              </div>

              <div
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setActiveSurfaceLayer("--tone-bg-surface");
                }}
                className={[
                  "col-span-8 space-y-2 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)] transition-colors",
                  activeSurfaceLayer === "--tone-bg-surface"
                    ? "border-[var(--tone-accent)]"
                    : "border-[var(--tone-border)]",
                ].join(" ")}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--tone-ink)]">
                  <span>surface / card</span>
                  <span className="text-[var(--tone-ink-faint)]">
                    {resolvedColors["--tone-bg-surface"] || "#FFFFFF"}
                  </span>
                </div>
                <div
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setActiveSurfaceLayer("--tone-bg-elevated");
                  }}
                  className={[
                    "flex items-center justify-between rounded-[var(--tone-radius-sm)] border bg-[var(--tone-bg-elevated)] px-2.5 py-2 font-mono text-[10px] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)] transition-colors",
                    activeSurfaceLayer === "--tone-bg-elevated"
                      ? "border-[var(--tone-accent)]"
                      : "border-[var(--tone-border)]",
                  ].join(" ")}
                >
                  <span>elevated</span>
                  <span className="text-[var(--tone-ink-faint)]">shadow-sm</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {SURFACE_LAYERS.map((layer) => {
                const copied = copiedKey === layer.token;
                const active = activeSurfaceLayer === layer.token;
                return (
                  <button
                    key={layer.token}
                    type="button"
                    onMouseEnter={() => setActiveSurfaceLayer(layer.token)}
                    onClick={() => copy(layer.token, `var(${layer.token})`)}
                    className={[
                      "tone-focus cursor-pointer rounded-[var(--tone-radius-md)] border px-2 py-1.5 text-left transition-colors",
                      active
                        ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
                        : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] hover:border-[var(--tone-border-hover)]",
                    ].join(" ")}
                  >
                    <div className="truncate text-[11px] font-medium text-[var(--tone-ink)]">
                      {copied ? (isZh ? "已复制" : "Copied") : isZh ? layer.roleZh : layer.roleEn}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="truncate text-[9px] text-[var(--tone-ink-faint)]"
                    >
                      {resolvedColors[layer.token] || "—"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ink 4-Step & Border 4-Step Compact Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "文字层级" : "Ink Hierarchy"}
              </span>
              <div className="divide-y divide-[var(--tone-border-subtle)]">
                {INK_TOKENS.map((sw) => {
                  const copied = copiedKey === sw.token;
                  return (
                    <button
                      key={sw.token}
                      type="button"
                      onClick={() => copy(sw.token, `var(${sw.token})`)}
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left hover:opacity-80"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ backgroundColor: `var(${sw.token})` }}
                          className="h-4 w-4 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                        />
                        <span className="truncate text-xs font-medium text-[var(--tone-ink)]">
                          {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
                        </span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
                      >
                        {resolvedColors[sw.token] || "—"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "描边阶梯" : "Border Ladder"}
              </span>
              <div className="divide-y divide-[var(--tone-border-subtle)]">
                {BORDER_TOKENS.map((sw) => {
                  const copied = copiedKey === sw.token;
                  return (
                    <button
                      key={sw.token}
                      type="button"
                      onClick={() => copy(sw.token, `var(${sw.token})`)}
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left hover:opacity-80"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ border: `2px solid var(${sw.token})` }}
                          className="h-4 w-4 shrink-0 rounded-[4px] bg-[var(--tone-bg)]"
                        />
                        <span className="truncate text-xs font-medium text-[var(--tone-ink)]">
                          {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
                        </span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
                      >
                        {resolvedColors[sw.token] || "—"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Compact Zinc 11-Step & Chart 8-Step Scales */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">Zinc</span>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-11">
              {NEUTRAL_SCALE.map((n) => {
                const key = `zinc-${n.step}`;
                const copied = copiedKey === key;
                return (
                  <button
                    key={n.step}
                    type="button"
                    onClick={() => copy(key, n.hex)}
                    title={`${n.step} · ${n.hex}`}
                    className="tone-focus group min-w-0 cursor-pointer space-y-1 text-center"
                  >
                    <div
                      style={{ backgroundColor: n.hex }}
                      className="h-9 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                    />
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular truncate text-[10px] font-medium text-[var(--tone-ink)]"
                    >
                      {copied ? "✓" : n.step}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 lg:col-span-5">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "图表 8 阶色带" : "Chart 8-Step"}
            </span>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {CHART_SCALE.map((idx) => {
                const token = `--tone-chart-${idx}`;
                const copied = copiedKey === token;
                return (
                  <button
                    key={token}
                    type="button"
                    onClick={() => copy(token, resolvedColors[token] || `var(${token})`)}
                    title={resolvedColors[token] || token}
                    className="tone-focus group min-w-0 cursor-pointer space-y-1 text-center"
                  >
                    <div
                      style={{ backgroundColor: `var(${token})` }}
                      className="h-9 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                    />
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular truncate text-[10px] font-medium text-[var(--tone-ink)]"
                    >
                      {copied ? "✓" : `c-${idx}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Typography Scale + Restored ToneProse Engineering Specimen */}
      <section id="typography" className="min-w-0 scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "字体与长文排版" : "Typography & Prose"}
          </h2>
          <ToneTabs
            value={fontScale}
            onChange={setFontScale}
            items={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "comfortable", label: "Comfortable" },
              { value: "large", label: "Large" },
            ]}
          />
        </div>

        <div
          data-tone-font-size={fontScale === "default" ? undefined : fontScale}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {/* Left: Type Scale Ladder */}
          <div className="max-w-full min-w-0 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            {[
              {
                label: "Display · 3xl",
                varName: "--tone-text-3xl",
                sample: isZh ? "Aa 界面字阶 0123" : "Aa Type Scale 0123",
                weight: "font-semibold tracking-tight",
                mono: false,
              },
              {
                label: "Heading · xl",
                varName: "--tone-text-xl",
                sample: isZh ? "标题与正文层级" : "Heading & Body Hierarchy",
                weight: "font-semibold tracking-[-0.02em]",
                mono: false,
              },
              {
                label: "Body · base",
                varName: "--tone-text-base",
                sample: isZh
                  ? "中英文混排基线与等宽数字对齐 · 14,800 QPS"
                  : "Bilingual reading rhythm with tabular figures · 14,800 QPS",
                weight: "font-normal",
                mono: false,
              },
              {
                label: "Mono · sm",
                varName: "--tone-text-sm",
                sample: "npx shadcn@latest add @tone/button",
                weight: "font-mono text-[var(--tone-ink-secondary)]",
                mono: true,
              },
            ].map((row) => (
              <div key={row.varName} className="space-y-1 px-4 py-3.5 sm:px-5">
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[11px] text-[var(--tone-ink-faint)]"
                >
                  {row.label}
                </div>
                <p
                  style={{ fontSize: `var(${row.varName})` }}
                  className={[
                    "min-w-0 text-[var(--tone-ink)]",
                    row.weight,
                    row.mono ? "tone-scrollbar overflow-x-auto whitespace-nowrap" : "break-words",
                  ].join(" ")}
                >
                  {row.sample}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Restored Original ToneProse Long-Form Engineering Specimen */}
          <div className="min-w-0 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <ToneProse size="sm" lang={isZh ? "zh" : "en"}>
              {isZh ? (
                <>
                  <h3>边缘 SQLite WAL 单写者架构</h3>
                  <p>
                    在 12
                    个边缘区域部署高并发读节点时，默认回滚日志模式会在写事务期间阻塞只读请求。切换至{" "}
                    <code>PRAGMA journal_mode = WAL</code> 并设置单写者租约与 8 路只读连接池后，跨区
                    P99 延迟由 <code>218 ms</code> 稳定降至 <code>34 ms</code>。
                  </p>
                  <ul>
                    <li>
                      写通道保持 <code>busy_timeout = 5000</code>，消除瞬时锁竞争导致的{" "}
                      <code>SQLITE_BUSY</code>。
                    </li>
                    <li>
                      静态路由表改用惰性编译，冷启动内存峰值下降 <code>−38.4%</code>。
                    </li>
                  </ul>
                  <blockquote>
                    单节点峰值 QPS 达到 14,800 时，检查点截断耗时仍保持在 4 ms 以内。
                  </blockquote>
                </>
              ) : (
                <>
                  <h3>Single-Writer SQLite WAL at the Edge</h3>
                  <p>
                    Across 12 edge regions, default rollback journals serialize reads behind active
                    writes. Switching to <code>PRAGMA journal_mode = WAL</code> with a single-writer
                    lease and an 8-reader pool reduced global P99 latency from <code>218 ms</code>{" "}
                    to <code>34 ms</code>.
                  </p>
                  <ul>
                    <li>
                      Writers enforce <code>busy_timeout = 5000</code> to absorb short lock bursts
                      without <code>SQLITE_BUSY</code>.
                    </li>
                    <li>
                      Lazy route compilation reduced cold-start memory overhead by{" "}
                      <code>−38.4%</code>.
                    </li>
                  </ul>
                  <blockquote>
                    Checkpoint truncation stays below 4 ms even under sustained 14,800 QPS per node.
                  </blockquote>
                </>
              )}
            </ToneProse>
          </div>
        </div>
      </section>

      {/* 4. Spatial Craft: Restored Concentric Radius Sandbox + Micro-Acoustics Sound Deck + Elevation & Spacing */}
      <section id="radius" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "空间、圆角与微声学触感" : "Spatial Craft, Elevation & Sound"}
        </h2>

        {/* Restored orig-tone-craft-light.png Twin Craft Exhibits */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Concentric Radius Interactive Sandbox with Swiss Precision Grid & Crosshair Corners */}
          <div className="tone-precision-grid tone-crosshair-corners flex flex-col justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-5 lg:col-span-7">
            <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
              <div
                style={
                  {
                    "--tone-parent-radius": `${outerRadius}px`,
                    "--tone-parent-pad": `${outerPad}px`,
                  } as React.CSSProperties
                }
                className="tone-concentric-host border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
              >
                <div className="tone-radius-concentric border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-4 shadow-[var(--tone-shadow-xs)]">
                  <div className="text-xs font-semibold text-[var(--tone-ink)]">
                    {isZh ? "同心圆角" : "Concentric Radius"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular mt-1.5 text-sm font-medium text-[var(--tone-ink-secondary)]"
                  >
                    {outerRadius} − {outerPad} = {Math.max(outerRadius - outerPad, 2)}px
                  </div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="mt-1 text-[10px] text-[var(--tone-ink-faint)]"
                  >
                    --tone-radius-concentric
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <ToneSlider
                  value={outerRadius}
                  onValueChange={setOuterRadius}
                  min={10}
                  max={28}
                  step={2}
                  label={isZh ? "外圆角" : "Outer R"}
                  formatValue={(v) => `${v}px`}
                  showValue
                />
                <ToneSlider
                  value={outerPad}
                  onValueChange={setOuterPad}
                  min={4}
                  max={14}
                  step={2}
                  label={isZh ? "内边距" : "Pad"}
                  formatValue={(v) => `${v}px`}
                  showValue
                />
              </div>
            </div>
          </div>

          {/* Micro-Acoustics Tactile Sound Deck + Compact Radius Ladder */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[var(--tone-ink)]">
                  {soundEnabled ? (
                    <Volume2 size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  ) : (
                    <VolumeX size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                  <ToneSwitch
                    checked={soundEnabled}
                    onCheckedChange={handleToggleSound}
                    label={isZh ? "微声学触感反馈" : "Micro-Acoustics"}
                  />
                </div>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] text-[var(--tone-ink-faint)]"
                >
                  Web Audio
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {SOUND_KINDS.map((kind) => {
                  const firing = activeSound === kind;
                  return (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => handlePlaySound(kind)}
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className={[
                        "tone-focus tone-tactile-bevel cursor-pointer rounded-[var(--tone-radius-md)] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        firing
                          ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
                      ].join(" ")}
                    >
                      {kind}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact 6-Step Radius Chips */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
              {RADII_SCALE.map((r) => {
                const copied = copiedKey === r.token;
                return (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => copy(r.token, `var(${r.token})`)}
                    title={r.token}
                    className="tone-focus flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-left transition-colors hover:border-[var(--tone-border-hover)]"
                  >
                    <span
                      style={{ borderRadius: r.px }}
                      className="h-5 w-5 shrink-0 border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-subtle)]"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold text-[var(--tone-ink)]">
                        {copied ? "✓" : r.name}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="block truncate text-[10px] text-[var(--tone-ink-faint)]"
                      >
                        {r.px}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Elevation Shadow Cards (Single-Line Clean Token Names) + Spacing Ruler */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:col-span-8">
            {SHADOW_SCALE.map((sh) => {
              const copied = copiedKey === sh.token;
              return (
                <button
                  key={sh.token}
                  type="button"
                  onClick={() => copy(sh.token, `var(${sh.token})`)}
                  title={sh.token}
                  style={{ boxShadow: `var(${sh.token})` }}
                  className="tone-focus flex h-28 min-w-0 cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3 text-left transition-transform duration-[var(--tone-dur-micro)] hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-[var(--tone-ink)]">
                      shadow-{sh.name}
                    </span>
                    {copied ? (
                      <Check className="h-3 w-3 shrink-0 text-[var(--tone-success)]" />
                    ) : null}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] text-[var(--tone-ink-muted)]">
                      {isZh ? sh.roleZh : sh.roleEn}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[10px] leading-tight tracking-[-0.03em] whitespace-nowrap text-[var(--tone-ink-faint)]"
                    >
                      {sh.token}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 lg:col-span-4">
            {SPACING_SCALE.map((sp) => {
              const copied = copiedKey === sp.token;
              return (
                <button
                  key={sp.token}
                  type="button"
                  onClick={() => copy(sp.token, `var(${sp.token})`)}
                  className="tone-focus flex w-full cursor-pointer items-center gap-3 rounded px-1 py-0.5 text-left hover:bg-[var(--tone-bg-hover)]"
                >
                  <code
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular w-12 shrink-0 text-[11px] text-[var(--tone-ink-muted)]"
                  >
                    {copied ? "✓" : `${sp.px}px`}
                  </code>
                  <div className="min-w-0 flex-1">
                    <div
                      style={{ width: `${Math.min(100, (sp.px / 48) * 100)}%` }}
                      className="h-2 rounded-full bg-[var(--tone-primary)]/80"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Motion Physics Arena (Large Calibrated Curves + Live Tracks) */}
      <section id="motion" className="min-w-0 scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "动效物理" : "Motion Physics"}
          </h2>
          <ToneButton variant="outline" size="sm" onClick={() => setMotionTick((n) => n + 1)}>
            <Play className="h-3 w-3" />
            <span>{isZh ? "全部试跑" : "Replay All"}</span>
          </ToneButton>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MotionCurveCard
            name="Spring Snappy"
            role={isZh ? "分段滑块 / 图标微态" : "Segmented / Micro"}
            spec="520 / 38"
            curvePath="M4 48 C28 12, 52 9, 82 14 C112 16, 144 14, 176 14"
            peakX={56}
            peakY={11}
            transition={TONE_SPRING_SNAPPY as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionCurveCard
            name="Spring Tactile"
            role={isZh ? "液滴按压 / 轻弹开关" : "Droplet / Switch"}
            spec="460 / 24"
            curvePath="M4 48 C26 6, 46 4, 68 18 C90 25, 114 11, 176 14"
            peakX={46}
            peakY={8}
            transition={TONE_SPRING_TACTILE as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionCurveCard
            name="Spring Fluid"
            role={isZh ? "托盘高度 / 抽屉形变" : "Tray / Sheet Morph"}
            spec="420 / 34"
            curvePath="M4 48 C34 16, 68 12, 108 14 C138 14, 158 14, 176 14"
            peakX={78}
            peakY={13}
            transition={TONE_SPRING_FLUID as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionCurveCard
            name="Ease Out"
            role={isZh ? "浮层淡入 / 颜色过渡" : "Fade / Color Ease"}
            spec="0.23, 1, 0.32, 1"
            curvePath="M4 48 C28 24, 64 15, 116 14 L176 14"
            peakX={96}
            peakY={14}
            transition={{ duration: 0.36, ease: TONE_EASE_OUT }}
            globalTick={motionTick}
          />
        </div>
      </section>

      {/* 6. Live Theme Studio */}
      <section id="theme" className="min-w-0 scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "主题工坊" : "Theme Studio"}
        </h2>
        <LiveThemeStudio locale={locale} />
      </section>
    </div>
  );
}
