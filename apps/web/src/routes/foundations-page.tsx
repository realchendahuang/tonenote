import {
  TONE_EASE_OUT,
  TONE_GLASS_CLARITY_STOPS,
  TONE_SPRING_FLUID,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneBadge,
  ToneGlass,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  resolveToneGlassOptics,
  type ToneGlassClarity,
} from "@registry/systems/brands/tone/primitives";
import { Check, Copy, Play, Search } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { LiveThemeStudio } from "@/components/docs/live-theme-studio";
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
  { name: "xs", token: "--tone-shadow-xs" },
  { name: "sm", token: "--tone-shadow-sm" },
  { name: "md", token: "--tone-shadow-md" },
  { name: "popover", token: "--tone-shadow-popover" },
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

type FontSizePreset = "compact" | "default" | "comfortable" | "large";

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

function GlassPavilionBackdrop() {
  return (
    <svg
      viewBox="0 0 640 220"
      preserveAspectRatio="xMidYMid slice"
      className="block h-[164px] w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
          <stop offset="52%" stopColor="#bae6fd" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id="fd-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="52%" stopColor="#1d4ed8" stopOpacity="0.76" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="fd-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f766e" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      <rect width="640" height="220" fill="#e2e8f0" />
      <rect width="640" height="220" fill="url(#fd-sky)" />
      <path
        d="M312 30 C420 56, 535 70, 640 72 L640 150 C532 148, 420 134, 312 108 Z"
        fill="url(#fd-glass)"
      />
      <path
        d="M296 20 C412 46, 530 62, 640 64 L640 78 C530 76, 412 60, 296 34 Z"
        fill="#ffffff"
        opacity="0.9"
      />
      <path d="M0 152 C180 136, 400 132, 640 152 L640 220 L0 220 Z" fill="url(#fd-lawn)" />
      <polygon points="210,220 296,144 374,144 446,220" fill="#09090b" />
      <path
        d="M0 116 C58 112, 118 132, 182 168 C132 188, 62 202, 0 208 Z"
        fill="#065f46"
        opacity="0.82"
      />
    </svg>
  );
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
      // Subtract inner padding (8px) and puck width (28px)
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

export function FoundationsPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyFeedback();

  const [fontScale, setFontScale] = React.useState<FontSizePreset>("default");
  const [glassFrost, setGlassFrost] = React.useState(33);
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [motionTick, setMotionTick] = React.useState(0);

  React.useEffect(() => {
    document.title = isZh ? "设计系统 ｜ Tone UI" : "Foundations — Tone UI";
  }, [isZh]);

  const optics = React.useMemo(() => resolveToneGlassOptics(glassFrost), [glassFrost]);
  const clarityLabels: Record<ToneGlassClarity, { zh: string; en: string }> = {
    clear: { zh: "清透", en: "Clear" },
    regular: { zh: "标准", en: "Regular" },
    frosted: { zh: "磨砂", en: "Frosted" },
    tinted: { zh: "柔雾", en: "Tinted" },
  };

  const renderSwatchCard = (sw: TokenSwatchSpec) => {
    const copied = copiedKey === sw.token;
    const copyVal = `var(${sw.token})`;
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
          <p className="truncate text-xs text-[var(--tone-ink-muted)]">
            {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
          </p>
          {sw.alias ? (
            <p
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-[11px] text-[var(--tone-ink-faint)]"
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
      {/* Header */}
      <header className="border-b border-[var(--tone-border)] pb-6">
        <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
          {isZh ? "设计系统" : "Foundations"}
        </h1>
      </header>

      {/* Color & Token System */}
      <section id="color" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "色彩" : "Color"}
        </h2>

        {/* Surfaces */}
        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "表面层级" : "Surfaces"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SURFACE_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        {/* Ink & Borders */}
        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "文字与描边" : "Ink & Borders"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INK_BORDER_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        {/* Semantic */}
        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "语义色" : "Semantic"}
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SEMANTIC_TOKENS.map(renderSwatchCard)}
          </div>
        </div>

        {/* Zinc Neutral Scale */}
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
                    className="tone-tabular truncate text-[11px] text-[var(--tone-ink-muted)]"
                  >
                    {copied ? "✓" : n.step}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart 1..8 */}
        <div className="space-y-2.5">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "图表色阶" : "Charts"}
          </span>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {CHART_SCALE.map((idx) => {
              const token = `--tone-chart-${idx}`;
              const copied = copiedKey === token;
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
                    className="tone-tabular truncate text-[11px] text-[var(--tone-ink-muted)]"
                  >
                    {copied ? "✓" : `chart-${idx}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Typography & Scale */}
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

      {/* Radius, Elevation & Spacing */}
      <section id="radius" className="min-w-0 scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "圆角、阴影与间距" : "Radius, Elevation & Spacing"}
        </h2>

        {/* Radii */}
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

        {/* Elevation & Spacing */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
            {SHADOW_SCALE.map((sh) => {
              const copied = copiedKey === sh.token;
              return (
                <button
                  key={sh.token}
                  type="button"
                  onClick={() => copy(sh.token, `var(${sh.token})`)}
                  style={{ boxShadow: `var(${sh.token})` }}
                  className="tone-focus flex min-w-0 cursor-pointer flex-col justify-between gap-6 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3.5 text-left"
                >
                  <span className="text-xs font-semibold text-[var(--tone-ink)]">
                    shadow-{sh.name}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="truncate text-[11px] text-[var(--tone-ink-faint)]"
                  >
                    {copied ? "✓" : sh.token}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 lg:col-span-5">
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

      {/* Surfaces: Liquid Glass Clarity Studio */}
      <section id="surfaces" className="min-w-0 scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "材质" : "Surfaces"}
          </h2>
          <ToneSwitch
            checked={reduceTransparency}
            onCheckedChange={setReduceTransparency}
            label={isZh ? "降低透明度" : "Reduce transparency"}
          />
        </div>

        <div className="grid max-w-full min-w-0 grid-cols-1 gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5 lg:grid-cols-12">
          {/* Optical Controls */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-1.5">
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
                      className={[
                        "tone-focus tone-pressable flex cursor-pointer flex-col items-center rounded-[var(--tone-radius-lg)] border px-1.5 py-2 text-center transition-colors duration-[var(--tone-dur-micro)]",
                        selected
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="text-xs font-medium">
                        {isZh ? clarityLabels[stop.id].zh : clarityLabels[stop.id].en}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular mt-0.5 text-[10px] opacity-75"
                      >
                        {stop.blurPx}px
                      </span>
                    </button>
                  );
                })}
              </div>

              <ToneSlider
                value={glassFrost}
                onValueChange={setGlassFrost}
                min={0}
                max={100}
                disabled={reduceTransparency}
                label={isZh ? "雾度" : "Frost"}
                showValue
                formatValue={(v) => `${v}%`}
              />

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
            </div>

            {/* Opaque Reference */}
            <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
              <span className="text-xs font-semibold text-[var(--tone-ink)]">Opaque Surface</span>
              <ToneBadge tone="neutral">Solid</ToneBadge>
            </div>
          </div>

          {/* Live Scrollable Refraction Viewport */}
          <div className="min-w-0 lg:col-span-7">
            <div
              data-tone-surface={reduceTransparency ? "solid" : undefined}
              className="relative h-[252px] w-full overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
            >
              {/* Floating Liquid Glass Search Bar */}
              <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center gap-2">
                <ToneGlass
                  frost={glassFrost}
                  rounded="pill"
                  interactive
                  bezelWidth={14}
                  className="pointer-events-auto flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 text-[var(--tone-ink)]"
                >
                  <Search className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  <span className="truncate text-xs text-[var(--tone-ink-muted)]">
                    Liquid Glass · {reduceTransparency ? "Solid" : clarityLabels[optics.clarity].en}
                  </span>
                </ToneGlass>
                <ToneGlass
                  frost={glassFrost}
                  rounded="pill"
                  interactive
                  className="pointer-events-auto inline-flex h-10 shrink-0 items-center px-3.5 text-xs font-medium text-[var(--tone-ink)]"
                >
                  {reduceTransparency ? "100%" : `${glassFrost}%`}
                </ToneGlass>
              </div>

              {/* Scrollable High-Contrast Content Underneath */}
              <div className="tone-scrollbar tone-overscroll-contain h-full overflow-y-auto">
                <GlassPavilionBackdrop />
                <div className="space-y-3 bg-[var(--tone-bg-surface)] p-4">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent)] px-3 py-2 text-white">
                      <div className="text-[10px] opacity-75">IOR</div>
                      <div className="tone-tabular text-xs font-semibold">1.52 nD</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] px-3 py-2 text-[var(--tone-ink-on-primary)]">
                      <div className="text-[10px] opacity-70">BLUR</div>
                      <div className="tone-tabular text-xs font-semibold">
                        {reduceTransparency ? "0px" : `${optics.blurPx}px`}
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                      <div className="text-[10px] text-[var(--tone-ink-faint)]">TINT</div>
                      <div className="tone-tabular text-xs font-semibold text-[var(--tone-ink)]">
                        {reduceTransparency ? "100%" : `${optics.tintPercent}%`}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motion Arena (Responsive Adaptive Travel Width) */}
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

      {/* Live Theme Studio */}
      <section id="theme" className="min-w-0 scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "主题" : "Theme"}
        </h2>
        <LiveThemeStudio locale={locale} />
      </section>
    </div>
  );
}
