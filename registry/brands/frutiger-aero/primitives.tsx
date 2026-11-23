import * as React from "react";
import {
  AlertCircle,
  CloudSun,
  Compass,
  Droplets,
  Fish,
  Globe,
  Leaf,
  Music,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
  Wind,
} from "lucide-react";

export type FrtLocale = "zh" | "en";
export type FrtGlossLevel = "full" | "soft" | "flat";
export type FrtOrbTone = "aqua" | "meadow" | "sky" | "amber" | "coral" | "violet" | "aurora";

/**
 * Pure-CSS buoyant iridescent soap & water bubbles contained strictly inside overflow-hidden bounds.
 */
export function FrtBubbleField({ active = true }: { active?: boolean }) {
  if (!active) return null;

  const bubbles = [
    { size: 88, top: "6%", left: "4%", delay: "0s", duration: "7.6s", opacity: 0.72 },
    { size: 46, top: "18%", right: "10%", delay: "1.4s", duration: "6.4s", opacity: 0.8 },
    { size: 112, bottom: "14%", right: "5%", delay: "0.8s", duration: "8.4s", opacity: 0.65 },
    { size: 34, top: "54%", left: "8%", delay: "2.2s", duration: "6.8s", opacity: 0.75 },
    { size: 62, bottom: "26%", left: "22%", delay: "1.9s", duration: "7.9s", opacity: 0.6 },
    { size: 28, top: "32%", right: "26%", delay: "0.4s", duration: "5.8s", opacity: 0.7 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {bubbles.map((b, i) => (
        <span
          key={i}
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            top: b.top,
            left: b.left,
            right: b.right,
            bottom: b.bottom,
            opacity: b.opacity,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
          className="frt-bubble frt-bubble-float"
        />
      ))}
    </div>
  );
}

const GLOSS_CLASS: Record<FrtGlossLevel, string> = {
  full: "frt-gloss-full",
  soft: "frt-gloss-soft",
  flat: "frt-gloss-flat",
};

/**
 * Root Frutiger Aero Sky / Bioluminescent Ocean Canvas Shell.
 */
export function FrtShell({
  gloss = "full",
  bubbles = true,
  children,
  className = "",
}: {
  gloss?: FrtGlossLevel;
  bubbles?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`frt-root ${GLOSS_CLASS[gloss]} relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      <FrtBubbleField active={bubbles} />
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Aqua Droplet Ripple Loading Indicator (honors prefers-reduced-motion).
 */
export function FrtLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-xs font-semibold text-[var(--frt-ink-secondary)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`frt-ripple-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.4"
        />
        <path
          d="M12 3a9 9 0 0 1 8.485 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Translucent Aero Glass Input Field with accessible validation error state.
 */
export interface FrtInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  rightSlot?: React.ReactNode;
}

export function FrtInput({
  id,
  label,
  error,
  hint,
  rightSlot,
  className = "",
  ...props
}: FrtInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-bold text-[var(--frt-ink)]">
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--frt-well-bg)",
          borderColor: error ? "var(--frt-err)" : "var(--frt-well-border)",
        }}
        className="flex items-center gap-2 rounded-full border px-3.5 py-2 shadow-inner focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--frt-accent)]"
      >
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`w-full min-w-0 bg-transparent text-xs font-medium text-[var(--frt-ink)] placeholder:text-[var(--frt-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          {...props}
        />
        {rightSlot}
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: "var(--frt-err)" }}
          className="inline-flex items-start gap-1.5 text-xs font-semibold"
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--frt-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Signature 50% Curved Specular Gel Pill Button with bottom caustic bounce light.
 */
export interface FrtGelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "aqua" | "meadow" | "pearl";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function FrtGelButton({
  variant = "aqua",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: FrtGelButtonProps) {
  const variantCls =
    variant === "meadow"
      ? "frt-gel-meadow"
      : variant === "pearl"
        ? "frt-gel-pearl"
        : "frt-gel-aqua";

  const sizeCls =
    size === "sm"
      ? "px-3.5 py-1.5 text-xs"
      : size === "lg"
        ? "px-6 py-3 text-sm"
        : "px-4.5 py-2 text-xs sm:text-[13px]";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        variantCls,
        "inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold tracking-[0.01em] whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
        {loading ? <FrtLoader size="xs" className="text-current" /> : null}
        {children}
      </span>
    </button>
  );
}

/**
 * Clean-Room Glossy 3D Glass Orb Icon with curved 50% top specular arc and inner bottom caustic glow.
 */
const ORB_GRADIENTS: Record<FrtOrbTone, { bg: string; caustic: string; shadow: string }> = {
  aqua: {
    bg: "linear-gradient(180deg, #38bdf8 0%, #0284c7 50%, #0369a1 52%, #22d3ee 100%)",
    caustic: "rgba(125, 249, 255, 0.78)",
    shadow: "rgba(2, 132, 199, 0.44)",
  },
  meadow: {
    bg: "linear-gradient(180deg, #4ade80 0%, #059669 50%, #047857 52%, #34d399 100%)",
    caustic: "rgba(167, 243, 208, 0.75)",
    shadow: "rgba(5, 150, 105, 0.42)",
  },
  sky: {
    bg: "linear-gradient(180deg, #60a5fa 0%, #2563eb 50%, #1d4ed8 52%, #38bdf8 100%)",
    caustic: "rgba(186, 230, 253, 0.75)",
    shadow: "rgba(37, 99, 235, 0.4)",
  },
  amber: {
    bg: "linear-gradient(180deg, #fbbf24 0%, #d97706 50%, #b45309 52%, #f59e0b 100%)",
    caustic: "rgba(254, 240, 138, 0.72)",
    shadow: "rgba(217, 119, 6, 0.42)",
  },
  coral: {
    bg: "linear-gradient(180deg, #fb7185 0%, #e11d48 50%, #be123c 52%, #f43f5e 100%)",
    caustic: "rgba(254, 205, 211, 0.68)",
    shadow: "rgba(225, 29, 72, 0.4)",
  },
  violet: {
    bg: "linear-gradient(180deg, #a78bfa 0%, #6d28d9 50%, #5b21b6 52%, #8b5cf6 100%)",
    caustic: "rgba(221, 214, 254, 0.72)",
    shadow: "rgba(109, 40, 217, 0.4)",
  },
  aurora: {
    bg: "linear-gradient(160deg, #22d3ee 0%, #0284c7 48%, #059669 100%)",
    caustic: "rgba(110, 231, 183, 0.8)",
    shadow: "rgba(6, 182, 212, 0.45)",
  },
};

export function FrtGlossyOrb({
  icon: Icon,
  tone = "aqua",
  size = "md",
  className = "",
  label,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tone?: FrtOrbTone;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  const palette = ORB_GRADIENTS[tone];
  const dims =
    size === "sm"
      ? { box: "h-9 w-9", icon: 16 }
      : size === "lg"
        ? { box: "h-14 w-14", icon: 25 }
        : { box: "h-11 w-11", icon: 20 };

  return (
    <div
      aria-label={label}
      style={{
        background: palette.bg,
        boxShadow: `inset 0 1px 2px rgba(255,255,255,0.9), inset 0 -6px 12px ${palette.caustic}, 0 8px 20px -4px ${palette.shadow}`,
      }}
      className={`frt-orb-sheen relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/70 text-white ${dims.box} ${className}`}
    >
      <Icon
        size={dims.icon}
        strokeWidth={2}
        className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,40,80,0.55)]"
      />
    </div>
  );
}

/**
 * Translucent Aero Glass Window Chrome with Diagonal Glass-Glare Reflection Streaks.
 */
export function FrtAeroWindow({
  title,
  subtitle,
  icon: Icon = Droplets,
  orbTone = "aqua",
  headerRight,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  orbTone?: FrtOrbTone;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`frt-aero-window min-w-0 overflow-hidden ${className}`}>
      {/* Translucent Glass Titlebar */}
      <div
        style={{
          backgroundColor: "var(--frt-glass-bar)",
          borderColor: "var(--frt-glass-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <FrtGlossyOrb icon={Icon} tone={orbTone} size="sm" />
          <div className="min-w-0">
            <div className="frt-font-display truncate text-sm font-bold text-[var(--frt-ink)]">
              {title}
            </div>
            {subtitle ? (
              <div className="truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {headerRight}
          {/* Clean-room Translucent Aero Glass Window Capsules */}
          <div aria-hidden="true" className="hidden items-center gap-1 sm:flex">
            <span
              style={{ backgroundColor: "var(--frt-glass-capsule)" }}
              className="h-3 w-5 rounded-full border border-white/70 shadow-inner"
            />
            <span className="h-3 w-5 rounded-full border border-white/70 bg-cyan-300/45 shadow-inner" />
            <span className="h-3 w-6 rounded-full border border-white/80 bg-gradient-to-b from-sky-400 to-sky-600 shadow-sm" />
          </div>
        </div>
      </div>

      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </section>
  );
}

/**
 * Translucent Frosted Aero Card Panel.
 */
export function FrtGlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`frt-aero-card min-w-0 p-4 ${className}`}>{children}</div>;
}

/**
 * Glossy Liquid-Fill Glass Tube Purity Gauge (Air / Water / Solar).
 */
export function FrtPurityGauge({
  label,
  valueText,
  percent,
  tone = "aqua",
}: {
  label: string;
  valueText: string;
  percent: number;
  tone?: "aqua" | "meadow" | "sky";
}) {
  const clamped = Math.max(4, Math.min(100, Math.round(percent)));
  const fillGradient =
    tone === "meadow"
      ? "linear-gradient(180deg, #6ee7b7 0%, #059669 52%, #34d399 100%)"
      : tone === "sky"
        ? "linear-gradient(180deg, #93c5fd 0%, #0284c7 52%, #38bdf8 100%)"
        : "linear-gradient(180deg, #67e8f9 0%, #0284c7 52%, #22d3ee 100%)";

  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
        <span className="truncate text-[var(--frt-ink-secondary)]">{label}</span>
        <span className="shrink-0 font-bold text-[var(--frt-ink)]">{valueText}</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--frt-track-bg)",
          borderColor: "var(--frt-well-border)",
        }}
        className="relative h-3.5 w-full overflow-hidden rounded-full border p-[2px] shadow-inner"
      >
        <div
          style={{
            width: `${clamped}%`,
            background: fillGradient,
            transition: "width 420ms var(--frt-ease-water)",
          }}
          className="relative h-full overflow-hidden rounded-full shadow-[0_0_10px_rgba(34,211,238,0.45)]"
        >
          <span
            aria-hidden="true"
            style={{ opacity: "var(--frt-gloss-opacity)" }}
            className="pointer-events-none absolute inset-x-1 top-[1px] h-[45%] rounded-full bg-gradient-to-b from-white/85 to-white/10"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable Live Gloss Intensity & Bubble Field Control Bar.
 */
export function FrtGlossToolbar({
  gloss,
  onGlossChange,
  bubbles,
  onBubblesToggle,
  locale = "zh",
  title,
}: {
  gloss: FrtGlossLevel;
  onGlossChange: (next: FrtGlossLevel) => void;
  bubbles: boolean;
  onBubblesToggle: () => void;
  locale?: FrtLocale;
  title?: string;
}) {
  const isZh = locale === "zh";

  return (
    <div className="frt-aero-card flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <FrtGlossyOrb icon={Droplets} tone="aurora" size="sm" />
        <span className="frt-font-display truncate text-xs font-bold text-[var(--frt-ink)] sm:text-sm">
          {title ?? (isZh ? "千禧水光 / Frutiger Aero" : "Frutiger Aero // Aqua Glass")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="hidden text-[11px] font-semibold text-[var(--frt-ink-muted)] sm:inline">
          {isZh ? "水光强度:" : "Gloss:"}
        </span>
        {(
          [
            { id: "full", zh: "全水光 100%", en: "Full 100%" },
            { id: "soft", zh: "柔雾 55%", en: "Soft 55%" },
            { id: "flat", zh: "扁平 0%", en: "Flat 0%" },
          ] as const
        ).map((mode) => (
          <FrtGelButton
            key={mode.id}
            size="sm"
            variant={gloss === mode.id ? "aqua" : "pearl"}
            onClick={() => onGlossChange(mode.id)}
          >
            {isZh ? mode.zh : mode.en}
          </FrtGelButton>
        ))}

        <FrtGelButton
          size="sm"
          variant={bubbles ? "meadow" : "pearl"}
          onClick={onBubblesToggle}
        >
          {isZh ? `水泡: ${bubbles ? "开" : "关"}` : `Bubbles: ${bubbles ? "ON" : "OFF"}`}
        </FrtGelButton>
      </div>
    </div>
  );
}

/**
 * Primitives Lab Showcase (TN-BRAND-023):
 * Live Gel Sheen & Specular Curvature Lab, Aero Glass vs Flat Comparison,
 * Glossy Orb Icons, and Buoyant Bubble-Float Motion Lab.
 */
export function FrtPrimitivesDemo({ locale = "zh" }: { locale?: FrtLocale } = {}) {
  const isZh = locale === "zh";

  const [gloss, setGloss] = React.useState<FrtGlossLevel>("full");
  const [bubbles, setBubbles] = React.useState(true);

  // Live Gel Sheen & Specular Curvature Controls
  const [sheenOpacity, setSheenOpacity] = React.useState(82);
  const [equatorHeight, setEquatorHeight] = React.useState(48);
  const [causticStrength, setCausticStrength] = React.useState(72);

  // Orb scale & motion lab state
  const [orbSize, setOrbSize] = React.useState<"sm" | "md" | "lg">("md");
  const [glareRunId, setGlareRunId] = React.useState(0);
  const [floatActive, setFloatActive] = React.useState(true);

  const ORB_KIT: {
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    tone: FrtOrbTone;
    zh: string;
    en: string;
  }[] = [
    { icon: Droplets, tone: "aqua", zh: "活水 Aqua", en: "Aqua" },
    { icon: Leaf, tone: "meadow", zh: "生态 Meadow", en: "Meadow" },
    { icon: CloudSun, tone: "sky", zh: "晴空 Sky", en: "Sky" },
    { icon: Sun, tone: "amber", zh: "日光 Solar", en: "Solar" },
    { icon: Music, tone: "coral", zh: "音律 Wave", en: "Wave" },
    { icon: Compass, tone: "violet", zh: "探索 Orbit", en: "Orbit" },
    { icon: Fish, tone: "aurora", zh: "海洋 Reef", en: "Reef" },
    { icon: Globe, tone: "sky", zh: "世界 Earth", en: "Earth" },
  ];

  return (
    <FrtShell gloss={gloss} bubbles={bubbles}>
      <div className="mx-auto max-w-[1260px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <FrtGlossToolbar
          gloss={gloss}
          onGlossChange={setGloss}
          bubbles={bubbles}
          onBubblesToggle={() => setBubbles((b) => !b)}
          locale={locale}
          title={
            isZh
              ? "TN-BRAND-023 // 千禧水光原语实验室"
              : "TN-BRAND-023 // FRUTIGER AERO PRIMITIVES LAB"
          }
        />

        {/* Hero Aero Masthead */}
        <FrtAeroWindow
          title={
            isZh
              ? "千禧水光 / Frutiger Aero 光学规范"
              : "Frutiger Aero — Aqua Gloss & Glass Specification"
          }
          subtitle={
            isZh
              ? "2004–2013 人文科技乐观主义 · 50% 弧形凝胶高光 · 斜向玻璃反光 · 深海极光暗色"
              : "2004–2013 Humanist Eco-Tech Optimism · 50% Curved Gel Sheen · Diagonal Glass Glare"
          }
          icon={Sparkles}
          orbTone="aurora"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="frt-gel-aqua inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold">
                  <span className="relative z-10">50% SPECULAR SHEEN</span>
                </span>
                <span className="frt-gel-meadow inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold">
                  <span className="relative z-10">ECO-AQUA GLASS</span>
                </span>
                <span className="frt-gel-pearl inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold">
                  <span className="relative z-10">AA+ NAVY #082F49</span>
                </span>
              </div>
              <h1 className="frt-font-display text-xl font-extrabold tracking-[-0.02em] text-[var(--frt-ink)] sm:text-3xl">
                {isZh
                  ? "晴空、活水与玻璃焦散折射的千禧水光原语"
                  : "Radiant Aqua Gloss, Specular Gel & Aero Glass Primitives"}
              </h1>
              <p className="max-w-[70ch] text-xs leading-relaxed text-[var(--frt-ink-secondary)] sm:text-sm">
                {isZh
                  ? "亮色模式使用晴空蔚蓝 #00a8ff、水晶青 #22d3ee、嫩草绿 #34d399 与超清深海海军蓝字体 #082f49；暗色模式切入深海生物荧光极光 #061a29 / #0c3148，所有水光凝胶按钮均配底部焦散反光与高反差字影。"
                  : "Light mode pairs cerulean #00a8ff, crystal aqua #22d3ee, and meadow #34d399 with ultra-crisp #082f49 navy text; Dark mode shifts to bioluminescent ocean-aurora #061a29 / #0c3148 with glowing cyan-emerald gel controls."}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <FrtGlossyOrb icon={Droplets} tone="aqua" size="lg" />
              <FrtGlossyOrb icon={Leaf} tone="meadow" size="lg" />
            </div>
          </div>
        </FrtAeroWindow>

        {/* SECTION 01 & 02: Live Gel Sheen Curvature Lab + Aero Glass vs Flat Comparison */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Section 01: Live Gel Sheen & Specular Curvature Lab */}
          <FrtAeroWindow
            title={
              isZh
                ? "01 实时凝胶高光与赤道弧度实验室"
                : "01 Live Gel Sheen & Specular Curvature Lab"
            }
            icon={Droplets}
            orbTone="aqua"
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Live Custom Specular Stage */}
              <div
                style={{
                  backgroundColor: "var(--frt-well-bg)",
                  borderColor: "var(--frt-well-border)",
                }}
                className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border p-5"
              >
                {/* Live Parameterized Gel Pill */}
                <button
                  type="button"
                  style={{
                    background:
                      "linear-gradient(180deg, #38bdf8 0%, #0284c7 49%, #0369a1 51%, #0ea5e9 100%)",
                    boxShadow: `inset 0 1px 1px rgba(255,255,255,0.9), inset 0 -6px 14px rgba(125,249,255,${(
                      causticStrength / 100
                    ).toFixed(2)}), 0 10px 24px -6px rgba(0,132,199,0.5)`,
                    textShadow: "0 1px 2px rgba(0,40,80,0.55)",
                  }}
                  className="relative cursor-pointer overflow-hidden rounded-full border border-white/75 px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      height: `${equatorHeight}%`,
                      opacity: sheenOpacity / 100,
                      borderRadius: "9999px 9999px 55% 55% / 95% 95% 36% 36%",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.14) 100%)",
                    }}
                    className="pointer-events-none absolute top-[2px] right-[5%] left-[5%]"
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Sparkles size={15} />
                    <span>{isZh ? "水光赤道按钮" : "Aqua Gel Pill"}</span>
                  </span>
                </button>

                {/* Live Parameterized Meadow Orb */}
                <div
                  style={{
                    background:
                      "linear-gradient(180deg, #4ade80 0%, #059669 50%, #047857 52%, #34d399 100%)",
                    boxShadow: `inset 0 1px 2px rgba(255,255,255,0.9), inset 0 -7px 14px rgba(167,243,208,${(
                      causticStrength / 100
                    ).toFixed(2)}), 0 10px 22px -5px rgba(5,150,105,0.48)`,
                  }}
                  className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/75 text-white"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      height: `${equatorHeight}%`,
                      opacity: sheenOpacity / 100,
                      borderRadius: "9999px 9999px 52% 52% / 95% 95% 38% 38%",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.12) 100%)",
                    }}
                    className="pointer-events-none absolute top-[2px] right-[7%] left-[7%]"
                  />
                  <Leaf
                    size={26}
                    strokeWidth={2}
                    className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,48,36,0.55)]"
                  />
                </div>
              </div>

              {/* Real-Time Optical Sliders */}
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <label htmlFor="frt-sheen-op" className="text-[var(--frt-ink-secondary)]">
                      {isZh ? "顶部高光反射不透明度 (Specular)" : "Top Specular Opacity"}
                    </label>
                    <span className="font-bold text-[var(--frt-ink)]">{sheenOpacity}%</span>
                  </div>
                  <input
                    id="frt-sheen-op"
                    type="range"
                    min={0}
                    max={100}
                    value={sheenOpacity}
                    onChange={(e) => setSheenOpacity(Number(e.target.value))}
                    style={{ accentColor: "var(--frt-accent-deep)" }}
                    className="w-full cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <label htmlFor="frt-eq-h" className="text-[var(--frt-ink-secondary)]">
                      {isZh ? "赤道弧面高度 (Equator Height)" : "Equator Arc Height"}
                    </label>
                    <span className="font-bold text-[var(--frt-ink)]">{equatorHeight}%</span>
                  </div>
                  <input
                    id="frt-eq-h"
                    type="range"
                    min={30}
                    max={58}
                    value={equatorHeight}
                    onChange={(e) => setEquatorHeight(Number(e.target.value))}
                    style={{ accentColor: "var(--frt-accent-deep)" }}
                    className="w-full cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <label htmlFor="frt-caustic" className="text-[var(--frt-ink-secondary)]">
                      {isZh ? "底部焦散折射光 (Bottom Caustic)" : "Inner Bottom Caustic"}
                    </label>
                    <span className="font-bold text-[var(--frt-ink)]">{causticStrength}%</span>
                  </div>
                  <input
                    id="frt-caustic"
                    type="range"
                    min={0}
                    max={100}
                    value={causticStrength}
                    onChange={(e) => setCausticStrength(Number(e.target.value))}
                    style={{ accentColor: "var(--frt-meadow-deep)" }}
                    className="w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </FrtAeroWindow>

          {/* Section 02: Aero Glass vs Flat Comparison */}
          <FrtAeroWindow
            title={
              isZh
                ? "02 Aero 折射玻璃 vs 扁平表面对比"
                : "02 Aero Glass vs Flat Surface Comparison"
            }
            icon={ShieldCheck}
            orbTone="meadow"
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Authentic Aero Glass Card */}
                <div className="relative min-w-0 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-300 to-emerald-300 p-3.5">
                  <div className="frt-aero-card p-3.5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="frt-font-display text-xs font-bold text-[var(--frt-ink)]">
                        {isZh ? "真 Aero 玻璃" : "Authentic Aero"}
                      </span>
                      <span
                        style={{ backgroundColor: "var(--frt-ok-fill)" }}
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      >
                        AA+ 13.2:1
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--frt-ink-secondary)]">
                      {isZh
                        ? "斜向反光带 + 18px 饱和模糊 + 内白边线 + 深海海军蓝文字确保绝对通透可读。"
                        : "Diagonal glare streak + 18px saturate blur + white inner rim + #082f49 ink."}
                    </p>
                    <div className="mt-3">
                      <FrtGelButton size="sm" variant="aqua">
                        {isZh ? "水光主按钮" : "Aqua Gel CTA"}
                      </FrtGelButton>
                    </div>
                  </div>
                </div>

                {/* Flat Control Reference */}
                <div
                  style={{
                    backgroundColor: "var(--frt-well-bg)",
                    borderColor: "var(--frt-well-border)",
                  }}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border p-4"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="frt-font-display text-xs font-bold text-[var(--frt-ink)]">
                        {isZh ? "扁平对比态 (Flat)" : "Flat Comparison"}
                      </span>
                      <span className="rounded-full border border-[var(--frt-well-border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--frt-ink-muted)]">
                        0% Sheen
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--frt-ink-secondary)]">
                      {isZh
                        ? "移除 50% 弧形反光与焦散内阴影后，失去千禧水光独有的液态景深与清凉触感。"
                        : "Without the 50% curved reflection arc and bottom caustic light, liquid depth vanishes."}
                    </p>
                  </div>
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setGloss((g) => (g === "flat" ? "full" : "flat"))}
                      style={{ backgroundColor: "var(--frt-flat-btn)" }}
                      className="cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
                    >
                      {gloss === "flat"
                        ? isZh
                          ? "恢复 100% 水光"
                          : "Restore 100% Gloss"
                        : isZh
                          ? "全局切至 Flat 体验"
                          : "Preview Global Flat"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Liquid Tube Gauges & Interactive Boundary States Specimen */}
              <FrtGlassCard className="space-y-3">
                <FrtPurityGauge
                  label={isZh ? "晴空透明纯度 (Sky Clarity)" : "Sky Optical Clarity"}
                  valueText="98.6%"
                  percent={98.6}
                  tone="aqua"
                />
                <FrtPurityGauge
                  label={isZh ? "草地生态指数 (Eco Vitality)" : "Meadow Eco Vitality"}
                  valueText="94.2%"
                  percent={94.2}
                  tone="meadow"
                />
                <div
                  style={{ borderColor: "var(--frt-well-border)" }}
                  className="space-y-3 border-t pt-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <FrtGelButton size="sm" variant="aqua" loading>
                      <span>{isZh ? "水光同步中" : "Syncing..."}</span>
                    </FrtGelButton>
                    <FrtGelButton size="sm" variant="pearl" disabled>
                      <span>{isZh ? "休眠锁定" : "Locked"}</span>
                    </FrtGelButton>
                    <FrtLoader
                      size="sm"
                      label={isZh ? "检测水质纯度..." : "Sampling purity..."}
                    />
                  </div>
                  <FrtInput
                    label={isZh ? "生态节点密钥校验（Error 态示例）" : "NODE PASSKEY (ERROR STATE)"}
                    value="abc"
                    readOnly
                    error={
                      isZh
                        ? "通行密钥长度不足：请至少输入 6 位字母或数字。"
                        : "Passkey too short: enter at least 6 characters."
                    }
                  />
                </div>
              </FrtGlassCard>
            </div>
          </FrtAeroWindow>
        </div>

        {/* SECTION 03 & 04: Glossy Orb Icons + Buoyant Bubble-Float Motion Lab */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Section 03: Glossy Orb Icon Kit */}
          <FrtAeroWindow
            title={
              isZh
                ? "03 水光球体图标库与尺寸规范"
                : "03 Glossy Orb Icon Kit & Scale Spec"
            }
            icon={Globe}
            orbTone="sky"
            headerRight={
              <div className="flex gap-1">
                {(["sm", "md", "lg"] as const).map((sz) => (
                  <FrtGelButton
                    key={sz}
                    size="sm"
                    variant={orbSize === sz ? "aqua" : "pearl"}
                    onClick={() => setOrbSize(sz)}
                  >
                    {sz.toUpperCase()}
                  </FrtGelButton>
                ))}
              </div>
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ORB_KIT.map((orb) => (
                <FrtGlassCard
                  key={orb.en}
                  className="flex flex-col items-center justify-center gap-2 p-3 text-center"
                >
                  <FrtGlossyOrb icon={orb.icon} tone={orb.tone} size={orbSize} />
                  <span className="max-w-full truncate text-[11px] font-bold text-[var(--frt-ink)]">
                    {isZh ? orb.zh : orb.en}
                  </span>
                </FrtGlassCard>
              ))}
            </div>
          </FrtAeroWindow>

          {/* Section 04: Buoyant Bubble-Float Motion Lab */}
          <FrtAeroWindow
            title={
              isZh
                ? "04 水下浮力水泡与流光动效实验室"
                : "04 Buoyant Bubble-Float & Glare Motion Lab"
            }
            icon={Waves}
            orbTone="aurora"
            headerRight={
              <FrtGelButton
                size="sm"
                variant="meadow"
                onClick={() => setGlareRunId((id) => id + 1)}
              >
                <RotateCcw size={13} />
                <span>{isZh ? "重播玻璃流光" : "Replay Glare"}</span>
              </FrtGelButton>
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Interactive Glass Glare Sweep Bar + Buoyant Tank */}
              <div
                style={{ background: "var(--frt-hero-band)" }}
                className="relative overflow-hidden rounded-2xl border border-white/70 p-4 text-white shadow-lg"
              >
                <span
                  key={glareRunId}
                  aria-hidden="true"
                  className="frt-glare-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.06em] opacity-90">
                      DIAGONAL GLARE SWEEP · 680MS
                    </div>
                    <div
                      style={{ textShadow: "0 1px 2px rgba(0,40,80,0.45)" }}
                      className="frt-font-display mt-0.5 text-sm font-extrabold"
                    >
                      {isZh
                        ? "水中浮力缓动 cubic-bezier(0.22, 1, 0.36, 1)"
                        : "Buoyant Water Easing · cubic-bezier(0.22, 1, 0.36, 1)"}
                    </div>
                  </div>
                  <FrtGelButton
                    size="sm"
                    variant="pearl"
                    onClick={() => setFloatActive((f) => !f)}
                  >
                    <Play size={12} />
                    <span>
                      {floatActive
                        ? isZh
                          ? "暂停浮力漂浮"
                          : "Pause Float"
                        : isZh
                          ? "恢复浮力漂浮"
                          : "Resume Float"}
                    </span>
                  </FrtGelButton>
                </div>

                {/* Live Buoyant Droplet Orbs */}
                <div className="mt-4 flex items-center justify-around py-1">
                  {[
                    { icon: Wind, delay: "0s" },
                    { icon: Droplets, delay: "0.9s" },
                    { icon: Leaf, delay: "1.8s" },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        animationDelay: item.delay,
                        animationPlayState: floatActive ? "running" : "paused",
                        backgroundColor: "var(--frt-glass-chip)",
                      }}
                      className="frt-bubble-float flex h-11 w-11 items-center justify-center rounded-full border border-white/75 backdrop-blur-md"
                    >
                      <item.icon size={18} />
                    </div>
                  ))}
                </div>
              </div>

              {/* DO / DON'T Redline Cards */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <FrtGlassCard className="p-3 text-xs">
                  <div style={{ color: "var(--frt-ok)" }} className="font-bold">
                    {isZh ? "[DO] 高对比海军蓝 + 焦散水光" : "[DO] Crisp Navy + Caustic Sheen"}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--frt-ink-secondary)]">
                    {isZh
                      ? "亮色玻璃用深海海军蓝 #082f49，饱和水光按钮用白字配细腻深蓝投影，保证优雅又锐利。"
                      : "Use #082f49 deep navy on bright sky glass and crisp white + shadow on saturated gel buttons."}
                  </p>
                </FrtGlassCard>
                <FrtGlassCard className="p-3 text-xs">
                  <div style={{ color: "var(--frt-err)" }} className="font-bold">
                    {isZh ? "[DON'T] 禁止浅青底配白字" : "[DON'T] No White Text on Pale Aqua"}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--frt-ink-secondary)]">
                    {isZh
                      ? "绝不在极浅的天青或白云玻璃上放白色文字，也绝不用单色扁平渐变冒充 50% 弧形凝胶。"
                      : "Never place white text over pale cyan glass or fake Frutiger Aero with flat matte gradients."}
                  </p>
                </FrtGlassCard>
              </div>
            </div>
          </FrtAeroWindow>
        </div>
      </div>
    </FrtShell>
  );
}

export default FrtPrimitivesDemo;
