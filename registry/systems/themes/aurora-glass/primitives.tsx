import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  Compass,
  Cpu,
  Eye,
  Feather,
  Layers,
  Loader2,
  MoonStar,
  Pause,
  Play,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  SunMedium,
  Wind,
} from "lucide-react";
import * as React from "react";

export type AurLocale = "zh" | "en";
export type AurMood = "boreal" | "cosmic" | "dawn";
export type AurGlassTier = "subtle" | "base" | "elevated";

/**
 * Calibrated 1.5px ethereal icon wrapper over lucide-react.
 */
const AUR_ICON_SIZES = {
  xs: { px: 14, stroke: 1.5 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.5 },
} as const;

export function AurIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: keyof typeof AUR_ICON_SIZES;
  className?: string;
}) {
  const spec = AUR_ICON_SIZES[size];
  return <Icon size={spec.px} strokeWidth={spec.stroke} className={`shrink-0 ${className}`} />;
}

/**
 * Clean-room geometric Solis Observatory crest mark.
 */
export function AurCrestMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />
      <path
        d="M6.5 19.5C10 13.5 13.8 11.5 17 13.5C20.2 15.5 22.8 12.2 25.5 9.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8.5 22.5C12.2 18.2 15.8 17 19.2 18.2C21.8 19.1 24 17.5 25.5 15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      <circle cx="22.5" cy="9.5" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Slow-drifting soft blurred ambient aurora ribbons strictly contained inside overflow-hidden bounds.
 */
export function AurAuroraField({ paused = false }: { paused?: boolean }) {
  const playState = paused ? "paused" : "running";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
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
 * Multi-Plane Frosted Translucent Glass Panel with subtle 1px luminous top & side rims.
 */
export function AurGlassPanel({
  tier = "base",
  highFrost = false,
  rimTop = true,
  prism = false,
  children,
  className = "",
  style,
}: {
  tier?: AurGlassTier;
  highFrost?: boolean;
  rimTop?: boolean;
  prism?: boolean;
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
      className={[
        tierCls,
        prism ? "aur-prism-edge" : "",
        "min-w-0 rounded-[20px] transition-all duration-300",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

/**
 * Luminous Orbital Loading Spinner.
 */
export function AurSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <Loader2 size={size} strokeWidth={1.75} className={`animate-spin shrink-0 ${className}`} />
  );
}

/**
 * Frosted Shimmer Loading Skeleton Block.
 */
export function AurSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`aur-skeleton rounded-xl border border-[var(--aur-border)] ${className}`}
    />
  );
}

/**
 * Calibrated Aurora & Frosted Glass Action Button (strict inline-flex alignment, loading & focus-visible).
 */
export interface AurButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "aurora" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function AurButton({
  variant = "aurora",
  size = "md",
  loading = false,
  disabled,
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
      disabled={disabled || loading}
      aria-busy={loading || undefined}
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
      {loading ? <AurSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

/**
 * Frosted Glass Input Field with full validation error & focus-visible state.
 */
export interface AurFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string | null;
}

export function AurField({ id, label, hint, error, className = "", ...props }: AurFieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-xs font-semibold text-[var(--aur-ink-secondary)]"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={
          error
            ? {
                borderColor: "var(--aur-err-border)",
                backgroundColor: "var(--aur-err-soft)",
              }
            : undefined
        }
        className={[
          "w-full min-w-0 rounded-xl border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-3.5 py-2.5 text-xs text-[var(--aur-ink)] placeholder:text-[var(--aur-ink-muted)] transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--aur-err)]"
        >
          <AurIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-[11px] text-[var(--aur-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Frosted Accessible Toggle Switch.
 */
export function AurSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--aur-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--aur-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          background: checked ? "var(--aur-cta-grad)" : "var(--aur-glass-well)",
          borderColor: checked ? "transparent" : "var(--aur-border-strong)",
        }}
        className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--aur-ink-on-accent)" : "var(--aur-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="block h-4.5 w-4.5 rounded-full shadow-sm transition-transform duration-200"
        />
      </button>
    </div>
  );
}

/**
 * Frosted Segmented Pill Control.
 */
export function AurSegmented<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (next: T) => void;
  options: Array<{ value: T; label: string }>;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={[
              "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]",
              active
                ? "aur-btn-aurora"
                : "text-[var(--aur-ink-secondary)] hover:text-[var(--aur-ink)]",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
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
      ? "var(--aur-teal)"
      : tone === "rose"
        ? "var(--aur-rose)"
        : tone === "neutral"
          ? "var(--aur-ink-muted)"
          : "var(--aur-violet)";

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
      ? "linear-gradient(90deg, var(--aur-indigo) 0%, var(--aur-violet) 100%)"
      : tone === "rose"
        ? "linear-gradient(90deg, var(--aur-violet) 0%, var(--aur-rose) 100%)"
        : "linear-gradient(90deg, var(--aur-teal) 0%, var(--aur-indigo) 100%)";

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
 * Reusable Live Aurora Mood Switcher Toolbar (Primitives Lab Only).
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
    { id: "boreal", dot: "var(--aur-teal)", zh: "冰川青", en: "Boreal Teal" },
    { id: "cosmic", dot: "var(--aur-violet)", zh: "宇宙紫", en: "Cosmic Violet" },
    { id: "dawn", dot: "var(--aur-rose)", zh: "晨霞玫", en: "Dawn Rose" },
  ];

  return (
    <AurGlassPanel
      tier="elevated"
      className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="aur-glass-subtle inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
          <AurIcon icon={Sparkles} size="sm" />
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
              style={{ backgroundColor: mood === m.id ? "var(--aur-ink-on-accent)" : m.dot }}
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
 * Primitives Lab Showcase (TN-THEME-020):
 * Interactive Blur (8-32px) + Glass Opacity + Aurora Mood Lab, Luminous Border Ladder,
 * 1.5px Ethereal Iconography, Boundary States (Loading/Error/Focus), and Drift Motion Lab.
 */
export default function AuroraGlassPrimitivesDemo({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("boreal");
  const [blurPx, setBlurPx] = React.useState<number>(22);
  const [glassOpacity, setGlassOpacity] = React.useState<number>(68);
  const [driftPaused, setDriftPaused] = React.useState<boolean>(false);
  const [demoLoading, setDemoLoading] = React.useState<boolean>(false);
  const [demoError, setDemoError] = React.useState<boolean>(true);
  const [demoSwitch, setDemoSwitch] = React.useState<boolean>(true);
  const [demoSeg, setDemoSeg] = React.useState<"subtle" | "base" | "elevated">("base");

  const ETHEREAL_ICONS = [
    { icon: Cloud, zh: "云端", en: "Cloud" },
    { icon: Compass, zh: "空间", en: "Spatial" },
    { icon: Cpu, zh: "遥测", en: "Telemetry" },
    { icon: Feather, zh: "轻盈", en: "Airy" },
    { icon: MoonStar, zh: "极夜", en: "Zenith" },
    { icon: SunMedium, zh: "柔雾", en: "Frost" },
    { icon: Wind, zh: "流动", en: "Drift" },
    { icon: Eye, zh: "透景", en: "Clarity" },
  ];

  const liveCssFormula = `backdrop-filter: blur(${blurPx}px) saturate(145%);\nbackground: rgba(var(--aur-surface-rgb), ${(
    glassOpacity / 100
  ).toFixed(
    2
  )});\nbox-shadow: inset 0 1px 0 var(--aur-rim-top), inset 1px 0 0 var(--aur-rim-side);`;

  return (
    <AurShell mood={mood} blurPx={blurPx} paused={driftPaused}>
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={
            isZh
              ? "TN-THEME-020 // 极光毛玻璃原语实验室"
              : "TN-THEME-020 // AURORA GLASS PRIMITIVES LAB"
          }
        />

        {/* Hero Spec Header */}
        <AurGlassPanel tier="base" prism className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <AurLuminousBadge tone="teal">BLUR(64PX) AURORA RIBBONS</AurLuminousBadge>
                <AurLuminousBadge tone="indigo">22PX MULTI-PLANE GLASS</AurLuminousBadge>
                <AurLuminousBadge tone="rose">1PX REFRACTIVE RIM</AurLuminousBadge>
              </div>
              <h1 className="aur-font-display text-xl font-bold tracking-[-0.02em] text-[var(--aur-ink)] sm:text-3xl">
                {isZh
                  ? "柔焦环境极光与三阶光学磨砂玻璃原语体系"
                  : "Luminous Ambient Ribbons & Multi-Plane Frosted Glass Primitives"}
              </h1>
              <p className="max-w-[68ch] text-xs leading-relaxed text-[var(--aur-ink-secondary)] sm:text-sm">
                {isZh
                  ? "以 64px 柔焦慢漂极光光带为环境层，上方悬浮 22px 哑光磨砂面板与 1px 顶部/侧边微光棱边，兼顾深夜极光 #070a18 与亮色浅霜 #f2f5ff 的通透可读性。"
                  : "Deeply blurred 64px aurora ribbons drift quietly beneath matte-frosted 22px translucent panels edged with 1px top and side luminous rims across Midnight Dark and Light Frost."}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <AurButton size="sm" variant="aurora" onClick={() => setBlurPx(22)}>
                <AurIcon icon={Layers} size="xs" />
                <span>{isZh ? "重置 22px 磨砂" : "Reset 22px Frost"}</span>
              </AurButton>
            </div>
          </div>
        </AurGlassPanel>

        {/* SECTION 01 & 02 */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 01 Interactive Blur & Glass Opacity Lab */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--aur-accent-ink)]"
                />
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

            <div className="relative overflow-hidden rounded-2xl border border-[var(--aur-border-strong)] p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    mood === "cosmic"
                      ? "radial-gradient(circle at 20% 25%, var(--aur-violet) 0%, transparent 55%), radial-gradient(circle at 80% 75%, var(--aur-indigo) 0%, transparent 55%), radial-gradient(circle at 60% 20%, var(--aur-teal) 0%, transparent 45%)"
                      : mood === "dawn"
                        ? "radial-gradient(circle at 22% 28%, var(--aur-rose) 0%, transparent 55%), radial-gradient(circle at 80% 72%, var(--aur-violet) 0%, transparent 55%), radial-gradient(circle at 55% 20%, var(--aur-indigo) 0%, transparent 45%)"
                        : "radial-gradient(circle at 20% 30%, var(--aur-teal) 0%, transparent 55%), radial-gradient(circle at 78% 72%, var(--aur-indigo) 0%, transparent 55%), radial-gradient(circle at 58% 22%, var(--aur-violet) 0%, transparent 45%)",
                }}
              />
              <div
                style={{
                  backdropFilter: `blur(${blurPx}px) saturate(150%)`,
                  WebkitBackdropFilter: `blur(${blurPx}px) saturate(150%)`,
                  backgroundColor: `rgba(var(--aur-surface-rgb), ${(glassOpacity / 100).toFixed(2)})`,
                  boxShadow:
                    "inset 0 1px 0 var(--aur-rim-top), inset 1px 0 0 var(--aur-rim-side), var(--aur-shadow-glass)",
                }}
                className="relative z-10 space-y-1.5 overflow-hidden rounded-2xl border border-[var(--aur-border-strong)] p-4"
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
                    ? "拖动滑块实时观察磨砂羽化与文字清晰度平衡，顶部与侧边 1px 高光棱边柔和界定玻璃厚度。"
                    : "Drag sliders to inspect frost diffusion vs crisp ink clarity while 1px top & side rims define edge depth."}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label
                    htmlFor="aur-blur-range"
                    className="font-medium text-[var(--aur-ink-secondary)]"
                  >
                    {isZh ? "磨砂模糊半径 (Backdrop Blur)" : "Backdrop Blur Depth"}
                  </label>
                  <span className="aur-font-mono font-semibold text-[var(--aur-ink)]">
                    {blurPx}px
                  </span>
                </div>
                <input
                  id="aur-blur-range"
                  type="range"
                  min={8}
                  max={32}
                  value={blurPx}
                  onChange={(e) => setBlurPx(Number(e.target.value))}
                  style={{ accentColor: "var(--aur-indigo)" }}
                  className="w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label
                    htmlFor="aur-op-range"
                    className="font-medium text-[var(--aur-ink-secondary)]"
                  >
                    {isZh ? "玻璃遮罩不透明度 (Glass Opacity)" : "Frosted Glass Opacity"}
                  </label>
                  <span className="aur-font-mono font-semibold text-[var(--aur-ink)]">
                    {glassOpacity}%
                  </span>
                </div>
                <input
                  id="aur-op-range"
                  type="range"
                  min={42}
                  max={92}
                  value={glassOpacity}
                  onChange={(e) => setGlassOpacity(Number(e.target.value))}
                  style={{ accentColor: "var(--aur-teal-ink)" }}
                  className="w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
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
                <AurIcon icon={Layers} size="sm" className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh
                    ? "02 三阶磨砂玻璃与棱边微光梯队"
                    : "02 Luminous Rim & Frosted Depth Ladder"}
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
                    zh: "标准磨砂层 — 22px 模糊 + 顶/侧 1px 微光棱边，承载正文与图表",
                    en: "Base Frost 22px — Primary frosted workspace cards with luminous 1px rims",
                  },
                  {
                    tier: "elevated" as const,
                    tag: "TIER 03 · ELEVATED PRISM",
                    zh: "浮升明镜层 — 更高磨砂密度配棱镜折光，用于导航栏、登录浮层与核心对话窗",
                    en: "Elevated Prism — Higher frost density with specular sheen for floating sheets & dialogs",
                  },
                ] as const
              ).map((item) => (
                <AurGlassPanel
                  key={item.tier}
                  tier={item.tier}
                  prism={item.tier === "elevated"}
                  className="p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="aur-font-mono text-[11px] font-semibold text-[var(--aur-accent-ink)]">
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--aur-ok)]">
                      <AurIcon icon={CheckCircle2} size="xs" />
                      <span>{isZh ? "1px 棱边高光" : "1px Edge Rim"}</span>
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

        {/* SECTION 03 & 04: Icons + Boundary States */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 03 1.5px Ethereal Icons & Controls */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={Feather} size="sm" className="text-[var(--aur-rose-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh
                    ? "03 1.5px 轻盈图标集与磨砂控件"
                    : "03 1.5px Ethereal Iconography & Controls"}
                </h2>
              </div>
              <span className="aur-font-mono text-[11px] font-semibold text-[var(--aur-ink-muted)]">
                AurIcon · 1.5px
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
                    <AurIcon icon={item.icon} size="md" />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-[var(--aur-ink-secondary)]">
                    {isZh ? item.zh : item.en}
                  </span>
                </AurGlassPanel>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AurButton size="sm" variant="aurora">
                <AurIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "极光主按钮" : "Aurora Primary"}</span>
              </AurButton>
              <AurButton size="sm" variant="glass">
                <AurIcon icon={Layers} size="xs" />
                <span>{isZh ? "磨砂次按钮" : "Frosted Glass"}</span>
              </AurButton>
              <AurButton size="sm" variant="ghost">
                <AurIcon icon={Wind} size="xs" />
                <span>{isZh ? "轻盈幽灵态" : "Airy Ghost"}</span>
              </AurButton>
              <AurButton size="sm" variant="glass" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </AurButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-3">
              <AurSegmented
                value={demoSeg}
                onChange={setDemoSeg}
                ariaLabel="Glass tier preview"
                options={[
                  { value: "subtle", label: isZh ? "轻纱" : "Subtle" },
                  { value: "base", label: isZh ? "标准" : "Base" },
                  { value: "elevated", label: isZh ? "浮升" : "Elevated" },
                ]}
              />
              <AurSwitch
                checked={demoSwitch}
                onChange={setDemoSwitch}
                label={isZh ? "棱镜微光" : "Prism Rim"}
              />
            </div>
          </AurGlassPanel>

          {/* 04 Boundary States & Motion Lab */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={Wind} size="sm" className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh
                    ? "04 边界态（加载/校验报错）与慢漂实验室"
                    : "04 Boundary States & Drift Motion Lab"}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <AurButton
                  size="sm"
                  variant={demoLoading ? "aurora" : "glass"}
                  loading={demoLoading}
                  onClick={() => setDemoLoading((v) => !v)}
                >
                  <span>
                    {demoLoading
                      ? isZh
                        ? "加载中"
                        : "Loading"
                      : isZh
                        ? "切换加载态"
                        : "Toggle Loading"}
                  </span>
                </AurButton>
                <AurButton
                  size="sm"
                  variant={driftPaused ? "aurora" : "glass"}
                  onClick={() => setDriftPaused((p) => !p)}
                >
                  <AurIcon icon={driftPaused ? Play : Pause} size="xs" />
                  <span>
                    {driftPaused ? (isZh ? "恢复漂移" : "Resume") : isZh ? "暂停漂移" : "Pause"}
                  </span>
                </AurButton>
              </div>
            </div>

            {demoLoading ? (
              <div className="space-y-2.5 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--aur-teal-ink)]">
                  <AurSpinner size={14} />
                  <span>
                    {isZh ? "正在同步观测站遥测流…" : "Syncing observatory telemetry stream…"}
                  </span>
                </div>
                <AurSkeleton className="h-4 w-3/4" />
                <AurSkeleton className="h-9 w-full" />
              </div>
            ) : (
              <div className="space-y-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
                <AurField
                  label={
                    isZh
                      ? "表单校验错误态示例 (AurField)"
                      : "Form Validation Error Specimen (AurField)"
                  }
                  defaultValue="invalid-observer"
                  error={
                    demoError
                      ? isZh
                        ? "请输入有效邮箱地址（含 @ 域名）以启用预警通知。"
                        : "Enter a valid email address including domain to enable alerts."
                      : null
                  }
                  hint={isZh ? "校验通过：格式有效" : "Validated: address format accepted"}
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="aur-font-mono text-[10px] text-[var(--aur-ink-muted)]">
                    aria-invalid · role=&quot;alert&quot; · focus-visible
                  </span>
                  <AurButton size="sm" variant="ghost" onClick={() => setDemoError((e) => !e)}>
                    <span>
                      {demoError
                        ? isZh
                          ? "清除报错"
                          : "Clear Error"
                        : isZh
                          ? "触发校验报错"
                          : "Trigger Error"}
                    </span>
                  </AurButton>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AurGlassPanel tier="subtle" className="min-w-0 p-3 text-xs">
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--aur-ok)]">
                  <AurIcon icon={CheckCircle2} size="xs" />
                  <span>
                    {isZh ? "[DO] 柔焦光带置于面板之下" : "[DO] Keep Ribbons Behind Glass"}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh
                    ? "64px 柔焦极光永远藏在磨砂玻璃之后，以 1px 棱边高光和 64%–88% 霜感保证正文安静清晰。"
                    : "Anchor 64px soft aurora orbs behind 64%–88% frosted surfaces edged with delicate 1px luminous rims."}
                </p>
              </AurGlassPanel>
              <AurGlassPanel tier="subtle" className="min-w-0 p-3 text-xs">
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--aur-err)]">
                  <AurIcon icon={ShieldAlert} size="xs" />
                  <span>
                    {isZh ? "[DON'T] 禁止低对比或湿润反光" : "[DON'T] No Low-Contrast Wet Gel"}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh
                    ? "不添加 50% 湿润塑料高光盖，也不让极低透明度文字直接压在刺眼霓虹色块上。"
                    : "Avoid wet 50% plastic sheen caps or ultra-thin translucent cards placed directly over high-contrast noise."}
                </p>
              </AurGlassPanel>
            </div>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
