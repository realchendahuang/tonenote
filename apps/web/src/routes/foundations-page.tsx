import {
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_FLUID,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneButton,
  ToneGlass,
  ToneProse,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  isToneSoundEnabled,
  setToneSoundEnabled,
  triggerToneSound,
  type ToneSoundKind,
} from "@registry/systems/brands/tone/primitives";
import { computeConcentricRadius, getAppleSquirclePath } from "@tonenote/core";
import { Check, Copy, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { LiveThemeStudio } from "@/components/docs/live-theme-studio";
import { column } from "@/components/site/frame";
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
  { step: "0", hex: "#ffffff" },
  { step: "50", hex: "#fdfdfc" },
  { step: "100", hex: "#f9f9f8" },
  { step: "150", hex: "#f3f3f2" },
  { step: "200", hex: "#e3e3e0" },
  { step: "300", hex: "#d8d8d3" },
  { step: "400", hex: "#a1a09a" },
  { step: "500", hex: "#706f6c" },
  { step: "600", hex: "#65645f" },
  { step: "700", hex: "#494844" },
  { step: "800", hex: "#2e2d2a" },
  { step: "850", hex: "#222220" },
  { step: "900", hex: "#1a1a17" },
  { step: "950", hex: "#111110" },
] as const;

const CHART_SCALE = [1, 2, 3, 4, 5, 6, 7, 8] as const;

const RADII_SCALE = [
  {
    name: "sm",
    token: "--tone-radius-sm",
    px: "6px",
    roleZh: "徽章 · 快捷键 · 内嵌件",
    roleEn: "Badge · Kbd · Inset",
  },
  {
    name: "md",
    token: "--tone-radius-md",
    px: "10px",
    roleZh: "按钮 · 输入框 · 控件",
    roleEn: "Button · Input · Control",
  },
  {
    name: "lg",
    token: "--tone-radius-lg",
    px: "16px",
    roleZh: "卡片 · 浮层菜单 · 面板",
    roleEn: "Card · Menu · Panel",
  },
  {
    name: "xl",
    token: "--tone-radius-xl",
    px: "22px",
    roleZh: "弹窗 · 对话框 · 大舞台",
    roleEn: "Dialog · Sheet · Stage",
  },
  {
    name: "pill",
    token: "--tone-radius-pill",
    px: "9999px",
    roleZh: "头像 · 开关 · 状态点",
    roleEn: "Avatar · Switch · Dot",
  },
] as const;

const SHADOW_SCALE = [
  { name: "xs", token: "--tone-shadow-xs", roleZh: "控件微影", roleEn: "Control" },
  { name: "sm", token: "--tone-shadow-sm", roleZh: "卡片抬升", roleEn: "Card" },
  { name: "soft", token: "--tone-shadow-soft", roleZh: "空间柔光", roleEn: "Spatial Soft" },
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

const SECTION_ANCHORS = [
  { id: "color", zh: "色彩", en: "Color" },
  { id: "typography", zh: "字体", en: "Typography" },
  { id: "radius", zh: "圆角与阴影", en: "Radius & Elevation" },
  { id: "motion", zh: "动效", en: "Motion" },
  { id: "theme", zh: "调主题", en: "Theme" },
  { id: "surfaces", zh: "浮层材质", en: "Overlay" },
] as const;

type FontSizePreset = "13" | "14" | "15" | "16";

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
  spec,
  curvePath,
  peakX,
  peakY,
  transition,
  globalTick,
}: {
  name: string;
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
      className="tone-focus tone-hover-card group flex min-w-0 cursor-pointer flex-col gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4 text-left"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 truncate text-sm font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
          {name}
        </div>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--tone-ink-muted)]"
        >
          {spec}
        </span>
      </div>

      {/* Calibrated Physics Curve Graph */}
      <div className="relative overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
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
        className="tone-glass-substrate relative h-8 w-full overflow-hidden rounded-[var(--tone-radius-md)] p-1"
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
          className="tone-glass-lens relative z-10 h-full w-8 rounded-[var(--tone-radius-sm)]"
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
  "--tone-accent-solid",
  "--tone-success",
  "--tone-success-solid",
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

  const [fontScale, setFontScale] = React.useState<FontSizePreset>("15");
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [motionTick, setMotionTick] = React.useState(0);

  // Apple Continuous Squircle + Concentric Radius sandbox state
  const [outerRadius, setOuterRadius] = React.useState(22);
  const [outerPad, setOuterPad] = React.useState(8);
  const [cornerSmoothing, setCornerSmoothing] = React.useState<0 | 0.6>(0.6);
  const [soundEnabled, setSoundEnabled] = React.useState(() => isToneSoundEnabled());
  const [activeSound, setActiveSound] = React.useState<ToneSoundKind | null>(null);
  const [activeSurfaceLayer, setActiveSurfaceLayer] = React.useState<string>("--tone-bg-surface");

  const resolvedColors = useResolvedTokenColors(ALL_SWATCH_TOKENS, mode);

  React.useEffect(() => {
    document.title = isZh ? "样式 ｜ Tone UI" : "Foundations — Tone UI";
  }, [isZh]);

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
        hex: resolvedColors["--tone-bg"] || (dark ? "#111110" : "#FDFDFC"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-muted)",
        ring: "var(--tone-border)",
      },
      {
        id: "ink",
        name: isZh ? "文字" : "Ink",
        token: "--tone-ink",
        bg: "var(--tone-ink)",
        hex: resolvedColors["--tone-ink"] || (dark ? "#F0F0EC" : "#1A1A17"),
        fg: "var(--tone-bg)",
        sub: "color-mix(in srgb, var(--tone-bg) 68%, transparent)",
        ring: dark ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.1)",
      },
      {
        id: "border",
        name: isZh ? "边框" : "Border",
        token: "--tone-border",
        bg: "var(--tone-border)",
        hex: resolvedColors["--tone-border"] || (dark ? "#2E2D2A" : "#E3E3E0"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-secondary)",
        ring: dark ? "rgba(240, 240, 236, 0.12)" : "rgba(26, 26, 23, 0.06)",
      },
      {
        id: "accent",
        name: isZh ? "强调" : "Accent",
        token: "--tone-accent-solid",
        bg: "var(--tone-accent-solid)",
        hex: resolvedColors["--tone-accent-solid"] || (dark ? "#DA702C" : "#BC5215"),
        fg: "var(--tone-ink-on-accent)",
        sub: "color-mix(in srgb, var(--tone-ink-on-accent) 78%, transparent)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
      {
        id: "success",
        name: isZh ? "成功" : "Success",
        token: "--tone-success-solid",
        bg: "var(--tone-success-solid)",
        hex: resolvedColors["--tone-success-solid"] || (dark ? "#3AA99F" : "#24837B"),
        fg: "var(--tone-ink-on-success)",
        sub: "color-mix(in srgb, var(--tone-ink-on-success) 78%, transparent)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
      {
        id: "danger",
        name: isZh ? "危险" : "Danger",
        token: "--tone-danger-solid",
        bg: "var(--tone-danger-solid)",
        hex: resolvedColors["--tone-danger-solid"] || (dark ? "#DC6054" : "#AF3029"),
        fg: "var(--tone-ink-on-danger)",
        sub: "color-mix(in srgb, var(--tone-ink-on-danger) 80%, transparent)",
        ring: "rgba(0, 0, 0, 0.08)",
      },
    ];
  }, [isZh, mode, resolvedColors]);

  return (
    <main className={`${column} flex-1 px-6 py-10 sm:px-10 md:py-14`}>
      <div className="max-w-full min-w-0 space-y-16">
        {/* Header + Section Anchors */}
        <header className="flex flex-col gap-4 border-b border-[var(--site-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="site-display text-[36px] leading-[1.05] tracking-[-0.01em] text-[var(--site-fg)] sm:text-[42px]">
            {isZh ? "样式" : "Foundations"}
          </h1>

          <nav
            aria-label={isZh ? "章节导航" : "Section navigation"}
            className="flex flex-wrap items-center gap-1.5"
          >
            {SECTION_ANCHORS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="tone-focus inline-flex h-7 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                {isZh ? sec.zh : sec.en}
              </a>
            ))}
          </nav>
        </header>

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
            {/* Nested Surface Layer Visualizer */}
            <div className="flex flex-col justify-between gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "背景层级" : "Surface Layers"}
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
              <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4">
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

              <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4">
                <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "边框层级" : "Borders"}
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

          {/* Compact Radix Sand 14-Step & Chart 8-Step Scales */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "Radix Sand 14 阶中性灰" : "Radix Sand 14-Step Neutral"}
              </span>
              <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
                {NEUTRAL_SCALE.map((n) => {
                  const key = `sand-${n.step}`;
                  const copied = copiedKey === key;
                  return (
                    <button
                      key={n.step}
                      type="button"
                      onClick={() => copy(key, n.hex)}
                      title={`--tone-neutral-${n.step} · ${n.hex}`}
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
                {isZh ? "图表配色" : "Chart Colors"}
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

        {/* 3. Typography Scale + ToneProse Specimen */}
        <section id="typography" className="min-w-0 scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
              {isZh ? "字体" : "Typography"}
            </h2>
            <ToneTabs
              value={fontScale}
              onChange={setFontScale}
              items={[
                { value: "13", label: isZh ? "13px 紧凑" : "13px Compact" },
                { value: "14", label: isZh ? "14px 精简" : "14px Refined" },
                { value: "15", label: isZh ? "15px 默认" : "15px Default" },
                { value: "16", label: isZh ? "16px 舒展" : "16px Large" },
              ]}
            />
          </div>

          <div data-tone-font-size={fontScale} className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left: Type Scale Ladder */}
            <div className="max-w-full min-w-0 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] lg:col-span-6">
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
                    ? "中英文混排清晰自然，数字列宽自动对齐 · 2026-12-06"
                    : "Clean bilingual reading rhythm with aligned figures · 2026-12-06",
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

            {/* Right: ToneProse Long-Form Specimen */}
            <div className="min-w-0 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-5 lg:col-span-6">
              <ToneProse size="sm" lang={isZh ? "zh" : "en"}>
                {isZh ? (
                  <>
                    <h3>排印标本</h3>
                    <p>
                      默认 <code>15px</code> 正文与 <code>1.65–1.8</code>{" "}
                      行高，适配中英文无衬线混排。
                    </p>
                    <ul>
                      <li>
                        等宽数字 <code>tabular-nums</code> · 2026-12-08 · ¥4,280.00
                      </li>
                      <li>
                        行内代码 <code>--tone-text-base</code> 与基线对齐
                      </li>
                    </ul>
                  </>
                ) : (
                  <>
                    <h3>Type Specimen</h3>
                    <p>
                      Body defaults to <code>14px</code> with <code>1.65</code> leading for mixed
                      scripts.
                    </p>
                    <ul>
                      <li>
                        Tabular figures <code>tabular-nums</code> · 2026-12-08 · $4,280.00
                      </li>
                      <li>
                        Inline code <code>--tone-text-base</code> aligned to baseline
                      </li>
                    </ul>
                  </>
                )}
              </ToneProse>
            </div>
          </div>
        </section>

        {/* 4. Spatial Craft: Restored Concentric Radius Sandbox + Micro-Acoustics Sound Deck + Elevation & Spacing */}
        <section id="radius" className="min-w-0 scroll-mt-24 space-y-6">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "圆角与间距" : "Spacing & Radius"}
          </h2>

          {/* Apple G² Continuous Squircle + Concentric Radius Sandbox */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Concentric Squircle Interactive Sandbox */}
            <div className="tone-stage-canvas tone-crosshair-corners flex flex-col justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] p-5 lg:col-span-7">
              {(() => {
                const innerRadius = computeConcentricRadius(outerRadius, outerPad, 2);
                const boxW = 188;
                const boxH = 128;
                const innerW = Math.max(24, boxW - outerPad * 2);
                const innerH = Math.max(24, boxH - outerPad * 2);
                const outerSquircle = getAppleSquirclePath({
                  width: boxW,
                  height: boxH,
                  cornerRadius: outerRadius,
                  cornerSmoothing,
                });
                const outerRoundRef = getAppleSquirclePath({
                  width: boxW,
                  height: boxH,
                  cornerRadius: outerRadius,
                  cornerSmoothing: 0,
                });
                const innerSquircle = getAppleSquirclePath({
                  width: innerW,
                  height: innerH,
                  cornerRadius: innerRadius,
                  cornerSmoothing,
                });

                return (
                  <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
                    <div className="flex flex-col items-center justify-center gap-2.5">
                      <svg
                        viewBox="-2 -2 192 132"
                        className="h-[132px] w-full max-w-[196px] overflow-visible"
                        aria-hidden="true"
                      >
                        {/* Dashed G¹ circular reference when viewing Apple G² continuous curve */}
                        {cornerSmoothing > 0 ? (
                          <path
                            d={outerRoundRef}
                            fill="none"
                            stroke="var(--tone-border-strong)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                            opacity="0.7"
                          />
                        ) : null}
                        <path
                          d={outerSquircle}
                          fill="var(--tone-bg-subtle)"
                          stroke="var(--tone-border-strong)"
                          strokeWidth="1.25"
                        />
                        <path
                          d={innerSquircle}
                          transform={`translate(${outerPad} ${outerPad})`}
                          fill="var(--tone-bg-surface)"
                          stroke={
                            cornerSmoothing > 0 ? "var(--tone-accent)" : "var(--tone-border-strong)"
                          }
                          strokeWidth="1.25"
                        />
                        <text
                          x={boxW / 2}
                          y={boxH / 2 - 4}
                          textAnchor="middle"
                          fill="var(--tone-ink)"
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="var(--tone-font-sans)"
                        >
                          {cornerSmoothing > 0
                            ? isZh
                              ? "苹果连续 G²"
                              : "Apple G²"
                            : isZh
                              ? "标准圆弧 G¹"
                              : "Standard G¹"}
                        </text>
                        <text
                          x={boxW / 2}
                          y={boxH / 2 + 16}
                          textAnchor="middle"
                          fill="var(--tone-ink-muted)"
                          fontSize="11"
                          fontFamily="var(--tone-font-mono)"
                        >
                          {outerRadius} − {outerPad} = {innerRadius}px
                        </text>
                      </svg>

                      <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5">
                        <button
                          type="button"
                          onClick={() => setCornerSmoothing(0.6)}
                          className={[
                            "cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors",
                            cornerSmoothing > 0
                              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? "苹果连续 60%" : "Apple G² 60%"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCornerSmoothing(0)}
                          className={[
                            "cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors",
                            cornerSmoothing === 0
                              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {isZh ? "标准圆弧" : "Round G¹"}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <ToneSlider
                        value={outerRadius}
                        onValueChange={setOuterRadius}
                        min={10}
                        max={32}
                        step={2}
                        label={isZh ? "外圆角" : "Outer R"}
                        formatValue={(v) => `${v}px`}
                        showValue
                      />
                      <ToneSlider
                        value={outerPad}
                        onValueChange={setOuterPad}
                        min={4}
                        max={16}
                        step={2}
                        label={isZh ? "内边距" : "Pad"}
                        formatValue={(v) => `${v}px`}
                        showValue
                      />
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Micro-Acoustics Tactile Sound Deck + Compact Radius Ladder */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4">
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
                      label={isZh ? "交互提示音" : "Interaction Sounds"}
                    />
                  </div>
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
                          "tone-focus tone-tactile-bevel cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                          firing
                            ? "border border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                            : "border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
                        ].join(" ")}
                      >
                        {kind}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Disciplined 5-Step Concentric Radius Scale (sm 6 / md 8 / lg 12 / xl 16 / pill) */}
              <div className="space-y-1.5">
                {RADII_SCALE.map((r) => {
                  const copied = copiedKey === r.token;
                  return (
                    <button
                      key={r.name}
                      type="button"
                      onClick={() => copy(r.token, `var(${r.token})`)}
                      title={r.token}
                      className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3 py-2 text-left transition-colors hover:border-[var(--tone-border-hover)]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ borderRadius: r.px }}
                          className={[
                            "h-5 w-5 shrink-0 border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-subtle)]",
                            r.name === "pill" ? "rounded-full" : "tone-squircle",
                          ].join(" ")}
                        />
                        <span className="text-xs font-semibold text-[var(--tone-ink)]">
                          {copied ? "✓" : r.name}
                        </span>
                        <span className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                          {isZh ? r.roleZh : r.roleEn}
                        </span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular shrink-0 text-[11px] text-[var(--tone-ink-faint)]"
                      >
                        {r.px}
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
                    className="tone-focus flex h-28 min-w-0 cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-3 text-left transition-transform duration-[var(--tone-dur-micro)] hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-[var(--tone-ink)]">
                        shadow-{sh.name}
                      </span>
                      {copied ? (
                        <Check className="h-3 w-3 shrink-0 text-[var(--tone-success)]" />
                      ) : null}
                    </div>
                    <div className="text-[11px] text-[var(--tone-ink-muted)]">
                      {isZh ? sh.roleZh : sh.roleEn}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4 lg:col-span-4">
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
              {isZh ? "动效" : "Motion"}
            </h2>
            <ToneButton variant="outline" size="sm" onClick={() => setMotionTick((n) => n + 1)}>
              <Play className="h-3 w-3" />
              <span>{isZh ? "全部试跑" : "Replay All"}</span>
            </ToneButton>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MotionCurveCard
              name="Spring Snappy"
              spec="520 / 38"
              curvePath="M4 48 C28 12, 52 9, 82 14 C112 16, 144 14, 176 14"
              peakX={56}
              peakY={11}
              transition={TONE_SPRING_SNAPPY as Record<string, unknown>}
              globalTick={motionTick}
            />
            <MotionCurveCard
              name="Spring Tactile"
              spec="460 / 24"
              curvePath="M4 48 C26 6, 46 4, 68 18 C90 25, 114 11, 176 14"
              peakX={46}
              peakY={8}
              transition={TONE_SPRING_TACTILE as Record<string, unknown>}
              globalTick={motionTick}
            />
            <MotionCurveCard
              name="Spring Fluid"
              spec="420 / 34"
              curvePath="M4 48 C34 16, 68 12, 108 14 C138 14, 158 14, 176 14"
              peakX={78}
              peakY={13}
              transition={TONE_SPRING_FLUID as Record<string, unknown>}
              globalTick={motionTick}
            />
            <MotionCurveCard
              name="Ease Out"
              spec="0.23, 1, 0.32, 1"
              curvePath="M4 48 C28 24, 64 15, 116 14 L176 14"
              peakX={96}
              peakY={14}
              transition={{ duration: 0.36, ease: TONE_EASE_OUT }}
              globalTick={motionTick}
            />
          </div>
        </section>

        {/* 5. Live Theme Studio */}
        <section id="theme" className="min-w-0 scroll-mt-24 space-y-5">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "调主题" : "Theme"}
          </h2>
          <LiveThemeStudio locale={locale} />
        </section>

        {/* 6. Restrained Overlay Material (Plain Neutral vs Pure CSS Overlay Glass) */}
        <section id="surfaces" className="min-w-0 scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
              {isZh ? "浮层材质" : "Overlay Material"}
            </h2>
            <ToneSwitch
              checked={reduceTransparency}
              onCheckedChange={setReduceTransparency}
              label={isZh ? "实色降级" : "Solid Fallback"}
            />
          </div>

          <div
            data-tone-surface={reduceTransparency ? "solid" : undefined}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <div className="tone-card flex flex-col justify-between gap-6 p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  {isZh ? "布局素面" : "Neutral Panel"}
                </span>
                <span className="font-mono text-xs text-[var(--tone-ink-faint)]">
                  --tone-bg-surface
                </span>
              </div>
              <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-4">
                <div className="h-2.5 w-2/3 rounded-full bg-[var(--tone-bg-stage)]" />
                <div className="h-2.5 w-1/2 rounded-full bg-[var(--tone-bg-subtle)]" />
              </div>
            </div>

            <div className="relative flex min-h-[168px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-8 h-40 w-40 rounded-full opacity-35 blur-2xl"
                style={{ backgroundColor: "var(--tone-accent)" }}
              />
              <ToneGlass
                tier="floating"
                rounded="xl"
                frost={36}
                className="relative z-10 flex w-full max-w-xs items-center justify-between px-4 py-3"
              >
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  {isZh ? "浮层玻璃" : "Overlay Glass"}
                </span>
                <span className="font-mono text-xs text-[var(--tone-ink-muted)]">
                  {reduceTransparency ? "solid" : "backdrop-filter"}
                </span>
              </ToneGlass>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
