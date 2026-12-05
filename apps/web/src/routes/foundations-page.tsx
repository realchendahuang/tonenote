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
  ToneSwitch,
  ToneTabs,
  resolveToneGlassOptics,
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

interface TokenSwatchSpec {
  token: string;
  alias?: string;
  roleZh: string;
  roleEn: string;
  kind?: "surface" | "ink" | "border" | "semantic";
}

const SURFACE_TOKENS: readonly TokenSwatchSpec[] = [
  { token: "--tone-bg", alias: "--background", roleZh: "画布", roleEn: "Canvas", kind: "surface" },
  {
    token: "--tone-bg-surface",
    alias: "--card",
    roleZh: "表面",
    roleEn: "Surface",
    kind: "surface",
  },
  { token: "--tone-bg-card", roleZh: "卡片", roleEn: "Card", kind: "surface" },
  { token: "--tone-bg-sidebar", roleZh: "侧栏", roleEn: "Sidebar", kind: "surface" },
  { token: "--tone-bg-subtle", roleZh: "浅底", roleEn: "Subtle", kind: "surface" },
  {
    token: "--tone-bg-muted",
    alias: "--muted",
    roleZh: "柔和面",
    roleEn: "Muted",
    kind: "surface",
  },
  { token: "--tone-bg-recessed", roleZh: "沉降层", roleEn: "Recessed", kind: "surface" },
  { token: "--tone-bg-elevated", roleZh: "抬升层", roleEn: "Elevated", kind: "surface" },
];

const INK_BORDER_TOKENS: readonly TokenSwatchSpec[] = [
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
  {
    token: "--tone-border",
    alias: "--border",
    roleZh: "默认描边",
    roleEn: "Border",
    kind: "border",
  },
  { token: "--tone-border-strong", roleZh: "强调描边", roleEn: "Strong", kind: "border" },
  { token: "--tone-border-hover", roleZh: "悬浮描边", roleEn: "Hover", kind: "border" },
  { token: "--tone-border-subtle", roleZh: "极细分隔", roleEn: "Subtle", kind: "border" },
];

const SEMANTIC_TOKENS: readonly TokenSwatchSpec[] = [
  {
    token: "--tone-primary",
    alias: "--primary",
    roleZh: "主色",
    roleEn: "Primary",
    kind: "semantic",
  },
  { token: "--tone-accent", roleZh: "强调蓝", roleEn: "Accent", kind: "semantic" },
  { token: "--tone-success", roleZh: "成功", roleEn: "Success", kind: "semantic" },
  { token: "--tone-warning", roleZh: "告警", roleEn: "Warning", kind: "semantic" },
  {
    token: "--tone-danger-solid",
    alias: "--destructive",
    roleZh: "危险",
    roleEn: "Destructive",
    kind: "semantic",
  },
  { token: "--tone-ai", roleZh: "AI 态", roleEn: "AI", kind: "semantic" },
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

const OMNI_BARS = [44, 72, 58, 92, 68, 100, 82, 94, 62, 96] as const;

const OMNI_ROWS = [
  { id: "r1", service: "edge-router · HKG-01", p95Ms: 18, load: 64 },
  { id: "r2", service: "optical-cdn · NRT-04", p95Ms: 24, load: 82 },
  { id: "r3", service: "stream-worker · SIN-02", p95Ms: 29, load: 56 },
  { id: "r4", service: "registry-api · FRA-03", p95Ms: 21, load: 74 },
  { id: "r5", service: "search-index · IAD-01", p95Ms: 31, load: 88 },
  { id: "r6", service: "auth-gateway · SJC-02", p95Ms: 16, load: 49 },
] as const;

const SECTION_ANCHORS = [
  { id: "surfaces", zh: "液态玻璃", en: "Liquid Glass" },
  { id: "color", zh: "色彩", en: "Color" },
  { id: "typography", zh: "字体", en: "Typography" },
  { id: "radius", zh: "圆角与阴影", en: "Radius & Shadow" },
  { id: "motion", zh: "动效", en: "Motion" },
  { id: "theme", zh: "主题工坊", en: "Theme Studio" },
] as const;

type FontSizePreset = "compact" | "default" | "comfortable" | "large";

function normalizeCssColorToDisplay(raw: string): string {
  const val = raw.trim();
  if (!val) return "";
  if (val.startsWith("#")) return val.toUpperCase();
  const rgbMatch = val.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/);
  if (!rgbMatch) return val;
  const r = Number(rgbMatch[1]);
  const g = Number(rgbMatch[2]);
  const b = Number(rgbMatch[3]);
  const a = rgbMatch[4] !== undefined ? Number(rgbMatch[4]) : 1;
  const hex = `#${[r, g, b]
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
  return a < 0.995 ? `${hex} ${Math.round(a * 100)}%` : hex;
}

function useResolvedTokenColors(
  tokens: readonly string[],
  modeKey: string
): Record<string, string> {
  const [map, setMap] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const raf = window.requestAnimationFrame(() => {
      const rootStyle = window.getComputedStyle(document.documentElement);
      const next: Record<string, string> = {};
      for (const token of tokens) {
        const raw = rootStyle.getPropertyValue(token).trim();
        if (raw) next[token] = normalizeCssColorToDisplay(raw);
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

function MotionTrackCard({
  name,
  spec,
  curvePath,
  transition,
  globalTick,
}: {
  name: string;
  spec: string;
  curvePath: string;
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
      setTravelPx(Math.max(40, Math.round(el.clientWidth - 36)));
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
      className="tone-focus tone-hover-card flex min-w-0 cursor-pointer flex-col gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-left shadow-[var(--tone-shadow-xs)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[var(--tone-ink)]">{name}</div>
          <div
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="mt-0.5 truncate text-[11px] text-[var(--tone-ink-faint)]"
          >
            {spec}
          </div>
        </div>
        <svg
          viewBox="0 0 44 22"
          fill="none"
          className="h-5 w-11 shrink-0 text-[var(--tone-ink-muted)]"
          aria-hidden="true"
        >
          <path d={curvePath} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      <div
        ref={railRef}
        className="relative h-9 w-full overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1"
      >
        <motion.div
          animate={{ x: active ? travelPx : 0 }}
          transition={transition}
          className="h-full w-7 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
        />
      </div>
    </button>
  );
}

const ALL_SWATCH_TOKENS = [
  ...SURFACE_TOKENS.map((s) => s.token),
  ...INK_BORDER_TOKENS.map((s) => s.token),
  ...SEMANTIC_TOKENS.map((s) => s.token),
  ...CHART_SCALE.map((idx) => `--tone-chart-${idx}`),
];

export function FoundationsPage() {
  const { locale, mode } = useGallery();
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyFeedback();

  const [fontScale, setFontScale] = React.useState<FontSizePreset>("default");
  const [glassFrost, setGlassFrost] = React.useState(18);
  const [backdrop, setBackdrop] = React.useState<GlassBackdropId>("park");
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [previewQuery, setPreviewQuery] = React.useState("");
  const [previewScrollTop, setPreviewScrollTop] = React.useState(0);
  const [studioStatus, setStudioStatus] = React.useState("");
  const [dockTab, setDockTab] = React.useState("home");
  const [dockSearch, setDockSearch] = React.useState("");
  const [motionTick, setMotionTick] = React.useState(0);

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
    const nextTop = el.scrollTop < 140 ? 250 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const renderSwatchCard = (sw: TokenSwatchSpec) => {
    const copied = copiedKey === sw.token;
    const copyVal = `var(${sw.token})`;
    const hex = resolvedColors[sw.token];
    return (
      <button
        key={sw.token}
        type="button"
        onClick={() => copy(sw.token, copyVal)}
        className="tone-focus tone-hover-card group flex min-w-0 cursor-pointer items-center gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-left shadow-[var(--tone-shadow-xs)]"
      >
        <div
          style={
            sw.kind === "border"
              ? {
                  backgroundColor: "var(--tone-bg)",
                  border: `2px solid var(${sw.token})`,
                }
              : {
                  backgroundColor: `var(${sw.token})`,
                }
          }
          className="h-10 w-10 shrink-0 rounded-[var(--tone-radius-md)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
        />
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-xs font-semibold text-[var(--tone-ink)]"
            >
              {sw.token}
            </code>
            <span className="shrink-0 text-[var(--tone-ink-faint)]">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
              ) : (
                <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs text-[var(--tone-ink-muted)]">
              {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
            </span>
            {hex ? (
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
              >
                {hex}
              </span>
            ) : null}
          </div>
          {sw.alias ? (
            <p
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-[10px] text-[var(--tone-ink-faint)]"
            >
              {sw.alias}
            </p>
          ) : null}
        </div>
      </button>
    );
  };

  return (
    <div className="max-w-full min-w-0 space-y-14 py-4 sm:py-8">
      {/* Header + Quick Section Anchors */}
      <header className="flex flex-col gap-4 border-b border-[var(--tone-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
          {isZh ? "设计系统" : "Foundations"}
        </h1>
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

      {/* 1. Flagship Hero Section: Liquid Glass Optical Laboratory */}
      <section id="surfaces" className="min-w-0 scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "液态玻璃" : "Liquid Glass"}
          </h2>
          <ToneSwitch
            checked={reduceTransparency}
            onCheckedChange={setReduceTransparency}
            label={isZh ? "降低透明度" : "Reduce transparency"}
          />
        </div>

        {/* Clarity Studio — Restored Apple-Style 3-Scene Studio + Bidirectional Adaptive Polarity + Droplet Slider */}
        <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Precision Optical Controls */}
          <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-4">
              {/* 4 Apple Clarity Presets */}
              <div
                className="grid grid-cols-4 gap-1.5"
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
                        "tone-focus tone-pressable flex cursor-pointer flex-col items-center rounded-[var(--tone-radius-lg)] border px-1.5 py-2.5 text-center transition-colors duration-[var(--tone-dur-micro)]",
                        selected
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="text-xs leading-tight font-medium">
                        {isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className={[
                          "tone-tabular mt-1 text-[10px]",
                          selected ? "opacity-75" : "text-[var(--tone-ink-faint)]",
                        ].join(" ")}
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

              {/* 3-Scene High-Contrast Backdrop Switcher */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh ? "光影场景" : "Scene"}
                </span>
                <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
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

              {/* Adaptive Polarity Live Readout */}
              <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-3.5 py-2.5 text-xs">
                <span className="text-[var(--tone-ink-muted)]">
                  {isZh ? "自适应极性" : "Adaptive tone"}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="font-medium text-[var(--tone-ink)]"
                >
                  {studioStatus ||
                    `${activeClarityLabel} · tone="${toolbarTone}" · ${Math.round(previewScrollTop)}px`}
                </span>
              </div>
            </div>

            {/* Footer Controls: Overlay Test & Copy Optics */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-4">
              <ToneButton variant="outline" size="sm" onClick={scrollPreview}>
                <span>{isZh ? "滚动穿越演示" : "Scroll demo"}</span>
              </ToneButton>
              <div className="flex items-center gap-1.5">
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
                  label={isZh ? "复制参数" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  variant="outline"
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Deeply-Scrollable Refraction Viewport + Apple Droplet Slider */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div
              data-tone-surface={reduceTransparency ? "solid" : undefined}
              className="relative h-[380px] w-full overflow-hidden rounded-[22px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]"
            >
              {/* 3 Separated Floating Liquid Glass Capsules (Share/Scroll + Inspect + Live Search Input) */}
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
                    onClick={() => flashStudioStatus(isZh ? "已复制当前光影配置" : "Preset shared")}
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
                    placeholder={isZh ? "搜索光学面板..." : "Search optics..."}
                    aria-label={isZh ? "液态玻璃搜索框预览" : "Liquid Glass search preview"}
                    className="w-full min-w-0 bg-transparent text-sm text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] focus:outline-none"
                  />
                </ToneGlass>
              </div>

              {/* Deeply Scrollable High-Contrast Content (>= 880px tall -> true scroll refraction) */}
              <div
                ref={viewportRef}
                onScroll={(e) => setPreviewScrollTop(e.currentTarget.scrollTop)}
                className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto scroll-smooth"
              >
                <GlassBackdropArtwork
                  scene={backdrop}
                  className="block h-[220px] w-full select-none"
                />

                <div className="space-y-4 bg-[var(--tone-bg-surface)] px-5 pt-5 pb-10">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-[17px] leading-snug font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                      {backdrop === "park"
                        ? "Tone Park"
                        : backdrop === "horizon"
                          ? "Pacific Horizon"
                          : "Optical Prism"}
                    </div>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]"
                    >
                      37.33° N · 122.01° W
                    </span>
                  </div>

                  {/* Vivid Contrast Strip 1 */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-[var(--tone-radius-lg)] bg-[#0b7fff] px-3.5 py-3 text-white">
                      <div className="text-[10px] opacity-80">IOR</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold">1.52 nD</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] px-3.5 py-3 text-[var(--tone-ink-on-primary)]">
                      <div className="text-[10px] opacity-70">BLUR</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold">
                        {reduceTransparency ? "0px" : `${optics.blurPx}px`}
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#0f766e] to-[#064e3b] px-3.5 py-3 text-white">
                      <div className="text-[10px] opacity-80">DISPERSION</div>
                      <div className="tone-tabular mt-0.5 text-sm font-semibold">
                        {reduceTransparency ? "0px" : `±${optics.dispersionPx}px`}
                      </div>
                    </div>
                  </div>

                  {/* Optical Parameter Spec List */}
                  <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    {[
                      {
                        k: isZh ? "表面层级" : "Chrome Layer",
                        v: "Liquid Glass · Superellipse SDF",
                      },
                      { k: isZh ? "折射模型" : "Refraction", v: "Snell Convex Bezel (1.52 nD)" },
                      { k: isZh ? "高光边缘" : "Rim Catchlight", v: "45° Dual-Arc Fresnel" },
                      { k: isZh ? "三通道色散" : "Chromatic Split", v: "R / G / B Displacement" },
                      { k: isZh ? "双向对比度" : "Adaptive Polarity", v: "Auto Light ↔ Dark Ink" },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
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

                  {/* Vivid Contrast Strip 2 (Deep Scroll Region for Prolonged Refraction Testing) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#7c3aed] via-[#4f46e5] to-[#0284c7] p-4 text-white">
                      <div className="font-mono text-[10px] opacity-80">SPECTRUM · 480nm</div>
                      <div className="mt-1 text-base font-semibold">Refraction Band</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#f59e0b] via-[#ea580c] to-[#e11d48] p-4 text-white">
                      <div className="font-mono text-[10px] opacity-80">SPECTRUM · 620nm</div>
                      <div className="mt-1 text-base font-semibold">Dispersion Peak</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {["#09090b", "#0b7fff", "#10b981", "#e11d48"].map((hex) => (
                      <div
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="flex h-16 items-end rounded-[var(--tone-radius-md)] p-2 font-mono text-[10px] text-white"
                      >
                        {hex}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Apple macOS 26/27 Stepped Continuous Liquid Glass Droplet Slider */}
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

        {/* Omni 3-Tier Live Comparison & Draggable Optical Lens Stage */}
        <div
          ref={glassStageRef}
          data-tone-surface={reduceTransparency ? "solid" : undefined}
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--tone-border) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative h-[420px] w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]"
        >
          {/* Top 3-Tier Side-by-Side Comparison */}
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

          {/* Draggable Optical Lens Pill — Grab & Drag Across Any Boundary */}
          <motion.div
            drag
            dragConstraints={glassStageRef}
            dragElastic={0.08}
            dragMomentum={false}
            className="absolute top-[168px] left-[42%] z-30 -translate-x-1/2 cursor-grab active:cursor-grabbing"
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

          {/* Scrollable High-Contrast Telemetry Canvas Underneath */}
          <div className="tone-no-scrollbar tone-overscroll-contain h-full overflow-y-auto px-5 pt-24 pb-24">
            <div className="space-y-4">
              <div className="grid grid-cols-1 items-end gap-4 border-b border-[var(--tone-border)] pb-4 sm:grid-cols-3">
                <div className="space-y-1">
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-[11px] font-medium tracking-[0.06em] text-[var(--tone-ink-muted)]"
                  >
                    OPTICAL FIELD · LIVE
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
                        height: `${Math.round(pct * 0.62)}px`,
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

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-[var(--tone-radius-xl)] bg-[#0b7fff] p-4 text-white">
                  <div className="flex items-center justify-between text-xs opacity-80">
                    <span>HKG-01</span>
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <div className="tone-tabular mt-2 text-2xl font-semibold">18 ms</div>
                </div>
                <div className="rounded-[var(--tone-radius-xl)] bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] p-4 text-white">
                  <div className="text-xs opacity-85">NRT-04</div>
                  <div className="tone-tabular mt-2 text-2xl font-semibold">99.98%</div>
                </div>
                <div className="rounded-[var(--tone-radius-xl)] bg-gradient-to-br from-[#059669] to-[#065f46] p-4 text-white">
                  <div className="text-xs opacity-85">SIN-02</div>
                  <div className="tone-tabular mt-2 text-2xl font-semibold">24 ms</div>
                </div>
              </div>

              <div className="space-y-2">
                {OMNI_ROWS.map((r, idx) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-3.5 py-3 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor:
                            idx % 2 === 0 ? "var(--tone-primary)" : "var(--tone-accent)",
                        }}
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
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

          {/* Bottom Floating Liquid Glass Dock & Status Pill */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-3">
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
                    badge: 4,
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
              {isZh ? "光学在线" : "Optics Live"}
            </ToneGlassPill>
          </div>
        </div>
      </section>

      {/* 2. Color & Token System (Live Computed HEX) */}
      <section id="color" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "色彩" : "Color"}
        </h2>

        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "表面层级" : "Surfaces"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SURFACE_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "文字与描边" : "Ink & Borders"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INK_BORDER_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "语义色" : "Semantic"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SEMANTIC_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">Zinc</span>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-11">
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
                    className="h-10 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                  />
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular truncate text-[11px] font-medium text-[var(--tone-ink)]"
                  >
                    {copied ? "✓" : n.step}
                  </div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="truncate text-[9px] text-[var(--tone-ink-faint)]"
                  >
                    {n.hex.toUpperCase()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "图表色阶" : "Charts"}
          </span>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {CHART_SCALE.map((idx) => {
              const token = `--tone-chart-${idx}`;
              const copied = copiedKey === token;
              const hex = resolvedColors[token];
              return (
                <button
                  key={token}
                  type="button"
                  onClick={() => copy(token, `var(${token})`)}
                  className="tone-focus group min-w-0 cursor-pointer space-y-1 text-center"
                >
                  <div
                    style={{ backgroundColor: `var(${token})` }}
                    className="h-9 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                  />
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular truncate text-[11px] font-medium text-[var(--tone-ink)]"
                  >
                    {copied ? "✓" : `chart-${idx}`}
                  </div>
                  {hex ? (
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="truncate text-[9px] text-[var(--tone-ink-faint)]"
                    >
                      {hex}
                    </div>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Typography & Scale */}
      <section id="typography" className="min-w-0 scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "字体" : "Typography"}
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
          className="max-w-full min-w-0 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
        >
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
                ? "标准正文排版样本，用于界面说明与列表内容。0123456789"
                : "Standard body copy specimen for interface text and lists. 0123456789",
              weight: "font-normal",
              mono: false,
            },
            {
              label: "Mono · sm",
              varName: "--tone-text-sm",
              sample: "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json",
              weight: "font-mono text-[var(--tone-ink-secondary)]",
              mono: true,
            },
          ].map((row) => (
            <div
              key={row.varName}
              className="flex min-w-0 flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-5"
            >
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="w-36 shrink-0 text-xs text-[var(--tone-ink-faint)]"
              >
                {row.label}
              </span>
              <p
                style={{ fontSize: `var(${row.varName})` }}
                className={[
                  "min-w-0 flex-1 text-[var(--tone-ink)]",
                  row.weight,
                  row.mono ? "tone-scrollbar overflow-x-auto whitespace-nowrap" : "break-words",
                ].join(" ")}
              >
                {row.sample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Radius, Elevation & Spacing (Compact Crisp Shadow Cards — Zero Overflow/Truncation) */}
      <section id="radius" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "圆角、阴影与间距" : "Radius, Elevation & Spacing"}
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RADII_SCALE.map((r) => {
            const copied = copiedKey === r.token;
            return (
              <button
                key={r.name}
                type="button"
                onClick={() => copy(r.token, `var(${r.token})`)}
                className="tone-focus tone-hover-card group flex min-w-0 cursor-pointer items-center gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-left shadow-[var(--tone-shadow-xs)]"
              >
                <div
                  style={{ borderRadius: r.px }}
                  className="h-11 w-11 shrink-0 border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-subtle)]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-[var(--tone-ink)]">{r.name}</span>
                      <code
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="text-xs text-[var(--tone-ink-muted)]"
                      >
                        {r.px}
                      </code>
                    </div>
                    {copied ? <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" /> : null}
                  </div>
                  <p
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="mt-0.5 truncate text-[11px] text-[var(--tone-ink-faint)]"
                  >
                    {r.token}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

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

      {/* 5. Motion Arena */}
      <section id="motion" className="min-w-0 scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "动效" : "Motion"}
          </h2>
          <button
            type="button"
            onClick={() => setMotionTick((n) => n + 1)}
            className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3.5 text-xs font-medium text-[var(--tone-ink-on-primary)]"
          >
            <Play className="h-3 w-3" />
            <span>{isZh ? "重放全部" : "Replay All"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MotionTrackCard
            name="Spring Snappy"
            spec="520 / 38"
            curvePath="M2 20 C10 2, 16 2, 22 4 C28 5, 34 4, 42 4"
            transition={TONE_SPRING_SNAPPY as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionTrackCard
            name="Spring Tactile"
            spec="460 / 24"
            curvePath="M2 20 C9 1, 14 1, 20 7 C25 11, 30 3, 42 4"
            transition={TONE_SPRING_TACTILE as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionTrackCard
            name="Spring Fluid"
            spec="420 / 34"
            curvePath="M2 20 C12 3, 19 3, 27 4 C33 4, 38 4, 42 4"
            transition={TONE_SPRING_FLUID as Record<string, unknown>}
            globalTick={motionTick}
          />
          <MotionTrackCard
            name="Ease Out"
            spec="0.23, 1, 0.32, 1"
            curvePath="M2 20 C10 4, 22 4, 42 4"
            transition={{ duration: 0.36, ease: TONE_EASE_OUT }}
            globalTick={motionTick}
          />
        </div>
      </section>

      {/* 6. Live Theme Studio */}
      <section id="theme" className="min-w-0 scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "主题工坊" : "Theme Studio"}
        </h2>
        <LiveThemeStudio locale={locale} />
      </section>
    </div>
  );
}
