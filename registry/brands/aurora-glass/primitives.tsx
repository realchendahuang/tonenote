import * as React from "react";
import {
  CheckCircle2,
  Cloud,
  Compass,
  Cpu,
  Eye,
  Feather,
  Layers,
  MoonStar,
  Pause,
  Play,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  SunMedium,
  Wind,
} from "lucide-react";

export type AurLocale = "zh" | "en";
export type AurMood = "boreal" | "cosmic" | "dawn";
export type AurGlassTier = "subtle" | "base" | "elevated";

/**
 * Slow-drifting soft blurred ambient aurora ribbons strictly contained inside overflow-hidden bounds.
 */
export function AurAuroraField({ paused = false }: { paused?: boolean }) {
  const playState = paused ? "paused" : "running";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <span
        style={{
          background: "var(--aur-orb-1)",
          animationPlayState: playState,
        }}
        className="aur-ribbon aur-drift-a -top-20 -left-16 h-[340px] w-[420px] sm:h-[420px] sm:w-[560px]"
      />
      <span
        style={{
          background: "var(--aur-orb-2)",
          animationPlayState: playState,
          animationDelay: "-3.5s",
        }}
        className="aur-ribbon aur-drift-b top-[14%] -right-20 h-[320px] w-[380px] sm:h-[400px] sm:w-[520px]"
      />
      <span
        style={{
          background: "var(--aur-orb-3)",
          animationPlayState: playState,
          animationDelay: "-6s",
        }}
        className="aur-ribbon aur-drift-a bottom-[8%] left-[12%] h-[280px] w-[380px] sm:h-[360px] sm:w-[500px]"
      />
      <span
        style={{
          background: "var(--aur-orb-4)",
          animationPlayState: playState,
          animationDelay: "-1.8s",
        }}
        className="aur-ribbon aur-drift-b -right-12 -bottom-20 h-[280px] w-[360px] sm:h-[340px] sm:w-[460px]"
      />
    </div>
  );
}

/**
 * Root Aurora Glassmorphism Canvas Shell supporting live Aurora Mood & Blur Depth propagation.
 */
export function AurShell({
  mood = "boreal",
  blurPx = 22,
  paused = false,
  children,
  className = "",
}: {
  mood?: AurMood;
  blurPx?: number;
  paused?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{ ["--aur-blur" as string]: `${blurPx}px` }}
      className={`aur-root aur-mood-${mood} relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      <AurAuroraField paused={paused} />
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Ultra-Airy Frosted Translucent Glass Panel with subtle 1px luminous top-edge rim.
 */
export function AurGlassPanel({
  tier = "base",
  highFrost = false,
  rimTop = true,
  children,
  className = "",
  style,
}: {
  tier?: AurGlassTier;
  highFrost?: boolean;
  rimTop?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const tierCls =
    tier === "subtle"
      ? "aur-glass-subtle"
      : tier === "elevated"
        ? "aur-glass-elevated"
        : "aur-glass-base";

  const combinedStyle: React.CSSProperties = {
    ...(highFrost ? { backgroundColor: "var(--aur-glass-strong)" } : {}),
    ...(!rimTop ? { boxShadow: "var(--aur-shadow-glass)" } : {}),
    ...style,
  };

  return (
    <div
      style={combinedStyle}
      className={`${tierCls} min-w-0 rounded-[20px] transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Calibrated Aurora & Frosted Glass Action Button (strict inline-flex alignment & >= 5.3:1 AA).
 */
export interface AurButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "aurora" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function AurButton({
  variant = "aurora",
  size = "md",
  className = "",
  children,
  ...props
}: AurButtonProps) {
  const variantCls =
    variant === "glass"
      ? "aur-btn-glass"
      : variant === "ghost"
        ? "aur-btn-ghost"
        : "aur-btn-aurora";

  const sizeCls =
    size === "sm"
      ? "px-3 py-1.5 text-xs"
      : size === "lg"
        ? "px-5 py-2.5 text-sm"
        : "px-4 py-2 text-xs sm:text-[13px]";

  return (
    <button
      type="button"
      className={[
        variantCls,
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 rounded-full font-semibold tracking-[0.01em] whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Ethereal Frosted Luminous Pill Badge.
 */
export function AurLuminousBadge({
  tone = "indigo",
  children,
  className = "",
}: {
  tone?: "indigo" | "teal" | "rose" | "neutral";
  children: React.ReactNode;
  className?: string;
}) {
  const dotColor =
    tone === "teal"
      ? "#06b6d4"
      : tone === "rose"
        ? "#ec4899"
        : tone === "neutral"
          ? "var(--aur-ink-muted)"
          : "#7c3aed";

  const textColor =
    tone === "teal"
      ? "var(--aur-teal-ink)"
      : tone === "rose"
        ? "var(--aur-rose-ink)"
        : tone === "neutral"
          ? "var(--aur-ink-secondary)"
          : "var(--aur-accent-ink)";

  return (
    <span
      style={{ color: textColor }}
      className={`aur-glass-subtle inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: dotColor }}
        className="h-1.5 w-1.5 shrink-0 rounded-full"
      />
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
}

/**
 * Soft Luminous Frosted Progress Meter.
 */
export function AurMetricMeter({
  label,
  valueText,
  percent,
  tone = "teal",
}: {
  label: string;
  valueText: string;
  percent: number;
  tone?: "teal" | "violet" | "rose";
}) {
  const clamped = Math.max(4, Math.min(100, Math.round(percent)));
  const fill =
    tone === "violet"
      ? "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)"
      : tone === "rose"
        ? "linear-gradient(90deg, #7c3aed 0%, #ec4899 100%)"
        : "linear-gradient(90deg, #06b6d4 0%, #4f46e5 100%)";

  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="truncate font-medium text-[var(--aur-ink-secondary)]">{label}</span>
        <span className="aur-font-mono shrink-0 font-semibold text-[var(--aur-ink)]">
          {valueText}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-[1px]">
        <div
          style={{ width: `${clamped}%`, background: fill }}
          className="h-full rounded-full transition-all duration-300"
        />
      </div>
    </div>
  );
}

/**
 * Reusable Live Aurora Mood Switcher Toolbar (Boreal Teal / Cosmic Violet / Dawn Rose).
 */
export function AurMoodToolbar({
  mood,
  onMoodChange,
  locale = "zh",
  title,
}: {
  mood: AurMood;
  onMoodChange: (next: AurMood) => void;
  locale?: AurLocale;
  title?: string;
}) {
  const isZh = locale === "zh";

  const moods: { id: AurMood; dot: string; zh: string; en: string }[] = [
    { id: "boreal", dot: "#06b6d4", zh: "冰川青", en: "Boreal Teal" },
    { id: "cosmic", dot: "#7c3aed", zh: "宇宙紫", en: "Cosmic Violet" },
    { id: "dawn", dot: "#ec4899", zh: "晨霞玫", en: "Dawn Rose" },
  ];

  return (
    <AurGlassPanel
      tier="elevated"
      className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="aur-glass-subtle inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
          <Sparkles size={16} strokeWidth={1.5} />
        </span>
        <span className="aur-font-display truncate text-xs font-bold tracking-[-0.01em] text-[var(--aur-ink)] sm:text-sm">
          {title ?? (isZh ? "极光毛玻璃 · Aurora Glass" : "Aurora Glassmorphism")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {moods.map((m) => (
          <AurButton
            key={m.id}
            size="sm"
            variant={mood === m.id ? "aurora" : "glass"}
            onClick={() => onMoodChange(m.id)}
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: mood === m.id ? "#ffffff" : m.dot }}
              className="h-2 w-2 shrink-0 rounded-full"
            />
            <span>{isZh ? m.zh : m.en}</span>
          </AurButton>
        ))}
      </div>
    </AurGlassPanel>
  );
}

/**
 * Primitives Lab Showcase (TN-BRAND-044):
 * Interactive Blur (8-32px) + Glass Opacity + Aurora Mood Lab, Luminous Border Ladder,
 * 1.5px Ethereal Iconography, and Floating Drift Motion Lab.
 */
export default function AuroraGlassPrimitivesDemo({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("boreal");
  const [blurPx, setBlurPx] = React.useState<number>(22);
  const [glassOpacity, setGlassOpacity] = React.useState<number>(68);
  const [driftPaused, setDriftPaused] = React.useState<boolean>(false);

  const ETHEREAL_ICONS = [
    { icon: Cloud, zh: "云端", en: "Cloud" },
    { icon: Compass, zh: "空间", en: "Spatial" },
    { icon: Cpu, zh: "神经", en: "Neural" },
    { icon: Feather, zh: "轻盈", en: "Airy" },
    { icon: MoonStar, zh: "极夜", en: "Zenith" },
    { icon: SunMedium, zh: "柔雾", en: "Frost" },
    { icon: Wind, zh: "流动", en: "Drift" },
    { icon: Eye, zh: "透景", en: "Clarity" },
  ];

  const liveCssFormula = `backdrop-filter: blur(${blurPx}px) saturate(145%);\nbackground: rgba(var(--aur-surface-rgb), ${(
    glassOpacity / 100
  ).toFixed(2)});\nbox-shadow: inset 0 1px 0 var(--aur-rim-top);`;

  return (
    <AurShell mood={mood} blurPx={blurPx} paused={driftPaused}>
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={
            isZh
              ? "TN-BRAND-044 // 极光毛玻璃原语实验室"
              : "TN-BRAND-044 // AURORA GLASS PRIMITIVES LAB"
          }
        />

        {/* Hero Spec Header */}
        <AurGlassPanel tier="base" className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <AurLuminousBadge tone="teal">BLUR(64PX) AURORA RIBBONS</AurLuminousBadge>
                <AurLuminousBadge tone="indigo">22PX FROSTED GLASS</AurLuminousBadge>
                <AurLuminousBadge tone="rose">1PX LUMINOUS TOP RIM</AurLuminousBadge>
              </div>
              <h1 className="aur-font-display text-xl font-bold tracking-[-0.02em] text-[var(--aur-ink)] sm:text-3xl">
                {isZh
                  ? "柔焦环境极光与轻盈透景毛玻璃原语体系"
                  : "Luminous Ambient Ribbons & Airy Frosted Glass Primitives"}
              </h1>
              <p className="max-w-[68ch] text-xs leading-relaxed text-[var(--aur-ink-secondary)] sm:text-sm">
                {isZh
                  ? "与物理折射液态透镜和湿润凝胶高光截然不同：极光毛玻璃以 64px 柔焦慢漂光带为底，上方悬浮 22px 哑光磨砂面板与 1px 顶部微光描边，兼顾深夜极光与亮色浅霜 #f2f5ff 的通透可读性。"
                  : "Distinct from physical refraction lenses or glossy wet gel: deeply blurred 64px aurora ribbons drift quietly beneath matte-frosted 22px translucent panels edged with a 1px luminous top rim across Dark Midnight and Light Frost."}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <AurButton size="sm" variant="aurora" onClick={() => setBlurPx(22)}>
                <Layers size={14} strokeWidth={1.5} />
                <span>{isZh ? "重置 22px 磨砂" : "Reset 22px Frost"}</span>
              </AurButton>
            </div>
          </div>
        </AurGlassPanel>

        {/* SECTION 01 & 02: Interactive Blur + Opacity + Mood Lab | Luminous Border Ladder */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 01 Interactive Blur & Glass Opacity Lab */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal size={16} strokeWidth={1.5} className="text-[var(--aur-accent-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh
                    ? "01 实时模糊半径 (8–32px) 与玻璃透明度实验室"
                    : "01 Interactive Blur (8–32px) & Glass Opacity Lab"}
                </h2>
              </div>
              <span className="aur-font-mono text-xs font-semibold text-[var(--aur-teal-ink)]">
                {blurPx}px · {glassOpacity}%
              </span>
            </div>

            {/* Live Frosted Preview Card Over Vibrant Aurora Ribbons */}
            <div className="relative overflow-hidden rounded-2xl border border-[var(--aur-border-strong)] p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    mood === "cosmic"
                      ? "radial-gradient(circle at 20% 25%, #7c3aed 0%, transparent 55%), radial-gradient(circle at 80% 75%, #4f46e5 0%, transparent 55%), radial-gradient(circle at 60% 20%, #06b6d4 0%, transparent 45%)"
                      : mood === "dawn"
                        ? "radial-gradient(circle at 22% 28%, #ec4899 0%, transparent 55%), radial-gradient(circle at 80% 72%, #7c3aed 0%, transparent 55%), radial-gradient(circle at 55% 20%, #4f46e5 0%, transparent 45%)"
                        : "radial-gradient(circle at 20% 30%, #06b6d4 0%, transparent 55%), radial-gradient(circle at 78% 72%, #4f46e5 0%, transparent 55%), radial-gradient(circle at 58% 22%, #7c3aed 0%, transparent 45%)",
                }}
              />
              <div
                style={{
                  backdropFilter: `blur(${blurPx}px) saturate(150%)`,
                  WebkitBackdropFilter: `blur(${blurPx}px) saturate(150%)`,
                  backgroundColor: `rgba(var(--aur-surface-rgb), ${(glassOpacity / 100).toFixed(2)})`,
                  boxShadow: "inset 0 1px 0 var(--aur-rim-top), var(--aur-shadow-glass)",
                }}
                className="relative z-10 space-y-1.5 overflow-hidden rounded-2xl border border-white/30 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                    {isZh ? "透景极光磨砂测试卡" : "Live Frosted Optical Card"}
                  </span>
                  <span className="aur-font-mono rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-2 py-0.5 text-[10px] font-semibold text-[var(--aur-ink)]">
                    blur({blurPx}px)
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh
                    ? "拖动下方滑块实时观察磨砂羽化程度与文字清晰度平衡，1px 顶部高光棱边轻柔勾勒玻璃厚度。"
                    : "Drag sliders below to inspect frost diffusion vs crisp ink clarity while the 1px top rim defines glass edge thickness."}
                </p>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="aur-blur-range" className="font-medium text-[var(--aur-ink-secondary)]">
                    {isZh ? "磨砂模糊半径 (Backdrop Blur)" : "Backdrop Blur Depth"}
                  </label>
                  <span className="aur-font-mono font-semibold text-[var(--aur-ink)]">{blurPx}px</span>
                </div>
                <input
                  id="aur-blur-range"
                  type="range"
                  min={8}
                  max={32}
                  value={blurPx}
                  onChange={(e) => setBlurPx(Number(e.target.value))}
                  style={{ accentColor: "#4f46e5" }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="aur-op-range" className="font-medium text-[var(--aur-ink-secondary)]">
                    {isZh ? "玻璃遮罩不透明度 (Glass Opacity)" : "Frosted Glass Opacity"}
                  </label>
                  <span className="aur-font-mono font-semibold text-[var(--aur-ink)]">{glassOpacity}%</span>
                </div>
                <input
                  id="aur-op-range"
                  type="range"
                  min={42}
                  max={92}
                  value={glassOpacity}
                  onChange={(e) => setGlassOpacity(Number(e.target.value))}
                  style={{ accentColor: "#0e7490" }}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>

            <pre className="aur-font-mono rounded-xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-3 text-[11px] leading-relaxed whitespace-pre-wrap break-words text-[var(--aur-ink-secondary)]">
              {liveCssFormula}
            </pre>
          </AurGlassPanel>

          {/* 02 Luminous Border Ladder */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Layers size={16} strokeWidth={1.5} className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "02 三阶磨砂玻璃与 1px 微光描边梯队" : "02 Luminous Border & Frosted Depth Ladder"}
                </h2>
              </div>
              <AurLuminousBadge tone="teal">AA+ VERIFIED</AurLuminousBadge>
            </div>

            <div className="space-y-3">
              {(
                [
                  {
                    tier: "subtle" as const,
                    tag: "TIER 01 · SUBTLE VEIL",
                    zh: "轻纱层 — 用于次级分组槽、标签容器与静谧侧栏底衬",
                    en: "Subtle Veil — Secondary grouping wells, metadata trays & calm sidebars",
                  },
                  {
                    tier: "base" as const,
                    tag: "TIER 02 · BASE FROST 22PX",
                    zh: "标准磨砂层 — 22px 模糊 + 1px 顶部微光棱边，承载正文与图表",
                    en: "Base Frost 22px — Primary frosted workspace cards with luminous 1px top rim",
                  },
                  {
                    tier: "elevated" as const,
                    tag: "TIER 03 · ELEVATED RIM",
                    zh: "浮升明镜层 — 更高磨砂不透明度，用于顶栏、登录浮层与核心对话窗",
                    en: "Elevated Rim — Higher frost density for toolbars, floating auth & key dialogs",
                  },
                ] as const
              ).map((item) => (
                <AurGlassPanel key={item.tier} tier={item.tier} className="p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="aur-font-mono text-[11px] font-semibold text-[var(--aur-accent-ink)]">
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--aur-ok)]">
                      <CheckCircle2 size={13} strokeWidth={1.5} />
                      <span>{isZh ? "1px 顶部高光" : "1px Top Rim"}</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                    {isZh ? item.zh : item.en}
                  </p>
                </AurGlassPanel>
              ))}
            </div>

            <AurGlassPanel tier="subtle" className="space-y-2.5 p-3.5">
              <AurMetricMeter
                label={isZh ? "暗夜极光文字可读比" : "Midnight Aurora Ink Ratio"}
                valueText="14.8 : 1 AAA"
                percent={96}
                tone="teal"
              />
              <AurMetricMeter
                label={isZh ? "亮色浅霜 #111827 可读比" : "Light Frost #111827 Ratio"}
                valueText="15.8 : 1 AAA"
                percent={98}
                tone="violet"
              />
            </AurGlassPanel>
          </AurGlassPanel>
        </div>

        {/* SECTION 03 & 04: 1.5px Ethereal Icons + Floating Drift Motion Lab */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 03 1.5px Ethereal Icons & Controls */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Feather size={16} strokeWidth={1.5} className="text-[var(--aur-rose-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "03 1.5px 轻盈图标集与磨砂控件" : "03 1.5px Ethereal Iconography & Controls"}
                </h2>
              </div>
              <span className="aur-font-mono text-[11px] font-semibold text-[var(--aur-ink-muted)]">
                strokeWidth: 1.5
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {ETHEREAL_ICONS.map((item) => (
                <AurGlassPanel
                  key={item.en}
                  tier="subtle"
                  className="flex flex-col items-center justify-center gap-2 p-3 text-center"
                >
                  <span className="aur-glass-elevated inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--aur-ink)]">
                    <item.icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-[var(--aur-ink-secondary)]">
                    {isZh ? item.zh : item.en}
                  </span>
                </AurGlassPanel>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AurButton size="sm" variant="aurora">
                <Sparkles size={14} strokeWidth={1.5} />
                <span>{isZh ? "极光主按钮" : "Aurora Primary"}</span>
              </AurButton>
              <AurButton size="sm" variant="glass">
                <Layers size={14} strokeWidth={1.5} />
                <span>{isZh ? "磨砂次按钮" : "Frosted Glass"}</span>
              </AurButton>
              <AurButton size="sm" variant="ghost">
                <Wind size={14} strokeWidth={1.5} />
                <span>{isZh ? "轻盈幽灵态" : "Airy Ghost"}</span>
              </AurButton>
            </div>
          </AurGlassPanel>

          {/* 04 Floating Drift Motion Lab */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Wind size={16} strokeWidth={1.5} className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "04 极光慢漂动效实验室与红线规范" : "04 Floating Drift Motion Lab & Guardrails"}
                </h2>
              </div>
              <AurButton
                size="sm"
                variant={driftPaused ? "aurora" : "glass"}
                onClick={() => setDriftPaused((p) => !p)}
              >
                {driftPaused ? (
                  <Play size={13} strokeWidth={1.5} />
                ) : (
                  <Pause size={13} strokeWidth={1.5} />
                )}
                <span>
                  {driftPaused
                    ? isZh
                      ? "恢复极光漂移"
                      : "Resume Drift"
                    : isZh
                      ? "暂停极光漂移"
                      : "Pause Drift"}
                </span>
              </AurButton>
            </div>

            {/* Live Ambient Drift Stage */}
            <div className="relative overflow-hidden rounded-2xl border border-[var(--aur-border-strong)] bg-[var(--aur-glass-well)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="aur-font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--aur-teal-ink)]">
                    AMBIENT RIBBON DRIFT · 12000MS
                  </div>
                  <div className="aur-font-display mt-1 text-sm font-bold text-[var(--aur-ink)]">
                    {isZh
                      ? `当前状态：${driftPaused ? "已静默锁定 (无障碍安全)" : "柔焦缓慢漂移中"}`
                      : `Motion State: ${driftPaused ? "Paused (Accessibility Safe)" : "Drifting Softly"}`}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {[
                    { c: "#06b6d4", d: "0s" },
                    { c: "#7c3aed", d: "-2.4s" },
                    { c: "#ec4899", d: "-5.1s" },
                  ].map((orb, i) => (
                    <span
                      key={i}
                      style={{
                        backgroundColor: orb.c,
                        animationDelay: orb.d,
                        animationPlayState: driftPaused ? "paused" : "running",
                      }}
                      className="aur-drift-a h-7 w-7 rounded-full opacity-80 blur-[3px]"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* DO / DON'T Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AurGlassPanel tier="subtle" className="min-w-0 p-3 text-xs">
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--aur-ok)]">
                  <CheckCircle2 size={14} strokeWidth={1.5} />
                  <span>{isZh ? "[DO] 柔焦光带置于面板之下" : "[DO] Keep Ribbons Behind Glass"}</span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh
                    ? "64px 柔焦极光永远藏在磨砂玻璃之后，以 1px 顶部高光和 64%–88% 霜感保证正文安静清晰。"
                    : "Anchor 64px soft aurora orbs behind 64%–88% frosted surfaces edged with a delicate 1px luminous top rim."}
                </p>
              </AurGlassPanel>
              <AurGlassPanel tier="subtle" className="min-w-0 p-3 text-xs">
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--aur-err)]">
                  <ShieldAlert size={14} strokeWidth={1.5} />
                  <span>{isZh ? "[DON'T] 禁止过度透明或油腻反光" : "[DON'T] No Low-Contrast Over-Transparency"}</span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh
                    ? "不添加 50% 湿润塑料高光盖，也不让极低透明度文字直接压在刺眼霓虹色块上。"
                    : "Avoid wet 50% plastic sheen caps or ultra-thin translucent cards placed directly over glaring high-contrast noise."}
                </p>
              </AurGlassPanel>
            </div>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
