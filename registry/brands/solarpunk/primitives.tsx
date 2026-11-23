import {
  AlertCircle,
  BatteryCharging,
  CloudSun,
  Compass,
  Droplets,
  Flower2,
  Gauge,
  Home,
  Leaf,
  Play,
  Recycle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Trees,
  Wind,
  Wrench,
} from "lucide-react";
import * as React from "react";

export type SlrLocale = "zh" | "en";
export type SlrTone = "emerald" | "honey" | "clay" | "cistern" | "muted";

/**
 * Clean-room arched botanical conservatory emblem with rising sun & central leaf shoot.
 */
export function SlrConservatoryMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Outer arched botanical-glass dome */}
      <path
        d="M5 30V18C5 10.82 10.82 5 18 5C25.18 5 31 10.82 31 18V30H5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Delicate brass dome mullions */}
      <path
        d="M12.5 30V17.5C12.5 11.4 15 6.8 18 5.2C21 6.8 23.5 11.4 23.5 17.5V30"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.55"
      />
      <line x1="6" y1="18" x2="30" y2="18" stroke="currentColor" strokeWidth="1.1" opacity="0.45" />
      {/* Warm solar disc behind leaf canopy */}
      <circle cx="18" cy="14" r="4.2" fill="var(--slr-honey)" opacity="0.92" />
      {/* Sunlit emerald botanical sprout */}
      <path d="M18 29V18.5" stroke="var(--slr-emerald)" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M18 24.5C14.8 24.5 12.6 22.3 12.6 19.6C15.4 19.6 17.6 21.6 18 24.5Z"
        fill="var(--slr-emerald)"
      />
      <path
        d="M18 22.5C21.2 22.5 23.4 20.3 23.4 17.6C20.6 17.6 18.4 19.6 18 22.5Z"
        fill="var(--slr-emerald)"
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Calibrated 1.65px Organic Ironwork Icon wrapper over lucide-react.
 */
export type SlrIconSize = "xs" | "sm" | "md" | "lg";

const SLR_ICON_SPEC: Record<SlrIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.55 },
};

export function SlrIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SlrIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SLR_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room Wind Turbine / Sun-Wheel Loading Indicator (honors prefers-reduced-motion).
 */
export function SlrLoader({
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
      className={`slr-mono inline-flex items-center gap-2 text-xs text-[var(--slr-emerald-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`slr-turbine-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
        <path
          d="M12 3a9 9 0 0 1 8.48 6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Signature Arched Botanical-Glass Dome Card (border-radius: 28px 28px 14px 14px)
 * with sunlit skylight highlight, mullion crown header, and limestone content bay.
 */
export function SlrDomeCard({
  eyebrow,
  title,
  subtitle,
  badge,
  accent = "emerald",
  compact = false,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  accent?: "emerald" | "honey" | "clay" | "cistern";
  compact?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const accentColor =
    accent === "honey"
      ? "var(--slr-honey)"
      : accent === "clay"
        ? "var(--slr-clay)"
        : accent === "cistern"
          ? "var(--slr-cistern)"
          : "var(--slr-emerald)";

  const accentText =
    accent === "honey"
      ? "var(--slr-honey-text)"
      : accent === "clay"
        ? "var(--slr-clay-text)"
        : accent === "cistern"
          ? "var(--slr-cistern-text)"
          : "var(--slr-emerald-text)";

  const accentSoft =
    accent === "honey"
      ? "var(--slr-honey-soft)"
      : accent === "clay"
        ? "var(--slr-clay-soft)"
        : accent === "cistern"
          ? "var(--slr-cistern-soft)"
          : "var(--slr-emerald-soft)";

  const hasHeader = Boolean(eyebrow || title || subtitle || badge);

  return (
    <div className={`slr-dome-card slr-transition min-w-0 ${className}`}>
      {/* Arched Conservatory Mullion Crown */}
      <div
        style={{
          borderBottomColor: hasHeader ? "var(--slr-rule)" : "transparent",
          backgroundColor: accentSoft,
        }}
        className={`slr-mullion-band relative ${hasHeader ? "border-b" : "h-3"}`}
      >
        {/* Top sunlit glass arch highlight bar */}
        <div
          aria-hidden="true"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
          }}
          className="h-[2.5px] w-full opacity-80"
        />
        {hasHeader ? (
          <div className={compact ? "px-4 pt-3 pb-3" : "px-5 pt-4 pb-3.5 sm:px-6"}>
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                {eyebrow ? (
                  <p
                    style={{ color: accentText }}
                    className="slr-mono text-[10px] font-semibold tracking-[0.12em] uppercase"
                  >
                    {eyebrow}
                  </p>
                ) : null}
                {title ? (
                  <h3 className="slr-display mt-0.5 text-lg leading-snug font-semibold text-[var(--slr-ink)] sm:text-xl">
                    {title}
                  </h3>
                ) : null}
                {subtitle ? (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--slr-ink-muted)]">
                    {subtitle}
                  </p>
                ) : null}
              </div>
              {badge ? <div className="shrink-0">{badge}</div> : null}
            </div>
          </div>
        ) : null}
      </div>

      {/* Sunlit Limestone Interior */}
      <div className={compact ? "p-4" : "p-5 sm:p-6"}>{children}</div>
    </div>
  );
}

/**
 * Live Semicircular SVG Microgrid & Rainwater Arc Gauge with calibrated ticks
 * and smooth sunbeam arc interpolation.
 */
export function SlrMicrogridGauge({
  value,
  max = 100,
  unit,
  label,
  sublabel,
  tone = "honey",
  size = "md",
  className = "",
}: {
  value: number;
  max?: number;
  unit: string;
  label: string;
  sublabel?: string;
  tone?: "honey" | "emerald" | "cistern" | "clay";
  size?: "sm" | "md";
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = max > 0 ? clamped / max : 0;
  const radius = 58;
  const arcLength = Math.PI * radius;
  const dashOffset = arcLength * (1 - pct);

  const strokeColor =
    tone === "emerald"
      ? "var(--slr-emerald)"
      : tone === "cistern"
        ? "var(--slr-cistern)"
        : tone === "clay"
          ? "var(--slr-clay)"
          : "var(--slr-honey)";

  const textColor =
    tone === "emerald"
      ? "var(--slr-emerald-text)"
      : tone === "cistern"
        ? "var(--slr-cistern-text)"
        : tone === "clay"
          ? "var(--slr-clay-text)"
          : "var(--slr-honey-text)";

  const tickAngles = [180, 150, 120, 90, 60, 30, 0];

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Number(clamped.toFixed(1))}
      className={`flex min-w-0 flex-col items-center text-center ${className}`}
    >
      <div className={`relative w-full ${size === "sm" ? "max-w-[152px]" : "max-w-[186px]"}`}>
        <svg viewBox="0 0 156 96" fill="none" className="h-auto w-full" aria-hidden="true">
          {/* Fine architectural scale ticks */}
          {tickAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 78 + 68 * Math.cos(rad);
            const y1 = 80 - 68 * Math.sin(rad);
            const x2 = 78 + 73 * Math.cos(rad);
            const y2 = 80 - 73 * Math.sin(rad);
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--slr-rule-strong)"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity="0.6"
              />
            );
          })}

          {/* Track arc */}
          <path
            d="M 20 80 A 58 58 0 0 1 136 80"
            stroke="var(--slr-rule)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Live microgrid value arc */}
          <path
            d="M 20 80 A 58 58 0 0 1 136 80"
            stroke={strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={dashOffset}
            style={{
              transition:
                "stroke-dashoffset var(--slr-dur-sunbeam) var(--slr-ease-canopy), stroke var(--slr-dur-louver) var(--slr-ease-canopy)",
            }}
          />

          {/* Calibrated botanical arch baseline */}
          <line x1="28" y1="88" x2="128" y2="88" stroke="var(--slr-rule-faint)" strokeWidth="1.2" />
        </svg>

        {/* Center tabular readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center">
          <div className="flex items-baseline gap-1">
            <span
              className={`slr-mono font-bold tracking-tight text-[var(--slr-ink)] ${
                size === "sm" ? "text-xl" : "text-2xl"
              }`}
            >
              {Number.isInteger(clamped) ? clamped : clamped.toFixed(1)}
            </span>
            <span style={{ color: textColor }} className="slr-mono text-xs font-semibold">
              {unit}
            </span>
          </div>
          <span className="slr-mono text-[10px] text-[var(--slr-ink-muted)]">
            {Math.round(pct * 100)}%
          </span>
        </div>
      </div>

      <div className="mt-1.5 text-xs font-semibold text-[var(--slr-ink)]">{label}</div>
      {sublabel ? (
        <div className="mt-0.5 text-[11px] leading-snug text-[var(--slr-ink-muted)]">
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Cooperative Action Button with loading + aria-busy + disabled boundary states.
 */
export interface SlrButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "emerald" | "honey" | "clay" | "solid" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function SlrButton({
  variant = "emerald",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SlrButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-sm";

  const variantClass: Record<NonNullable<SlrButtonProps["variant"]>, string> = {
    emerald:
      "border border-[var(--slr-emerald-fill)] bg-[var(--slr-emerald-fill)] text-[var(--slr-on-emerald)] hover:opacity-92",
    honey:
      "border border-[var(--slr-honey-fill)] bg-[var(--slr-honey-fill)] text-[var(--slr-on-honey)] hover:opacity-92",
    clay: "border border-[var(--slr-clay-fill)] bg-[var(--slr-clay-fill)] text-[var(--slr-on-clay)] hover:opacity-92",
    solid:
      "border border-[var(--slr-ink)] bg-[var(--slr-ink)] text-[var(--slr-bg)] hover:opacity-90",
    outline:
      "border border-[var(--slr-rule-strong)] bg-[var(--slr-bg-elevated)] text-[var(--slr-ink)] hover:border-[var(--slr-emerald)] hover:text-[var(--slr-emerald-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--slr-radius-control)" }}
      className={[
        "slr-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SlrLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Accessible Co-op Form Input with error state (aria-invalid + role="alert").
 */
export interface SlrInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function SlrInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: SlrInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-xs font-semibold text-[var(--slr-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--slr-clay)" : "var(--slr-rule-strong)",
          backgroundColor: "var(--slr-bg-elevated)",
          color: "var(--slr-ink)",
          borderRadius: "var(--slr-radius-control)",
        }}
        className={[
          "slr-transition h-10 w-full border px-3.5 text-sm placeholder:text-[var(--slr-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "slr-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--slr-clay-text)]"
        >
          <SlrIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-xs text-[var(--slr-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Calibrated AA Botanical Capsule Badge.
 */
export function SlrBadge({
  children,
  tone = "emerald",
  pulse = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: SlrTone;
  pulse?: boolean;
  className?: string;
}) {
  const toneStyles: Record<SlrTone, { border: string; bg: string; fg: string; dot: string }> = {
    emerald: {
      border: "var(--slr-emerald)",
      bg: "var(--slr-emerald-soft)",
      fg: "var(--slr-emerald-text)",
      dot: "var(--slr-emerald)",
    },
    honey: {
      border: "var(--slr-honey)",
      bg: "var(--slr-honey-soft)",
      fg: "var(--slr-honey-text)",
      dot: "var(--slr-honey)",
    },
    clay: {
      border: "var(--slr-clay)",
      bg: "var(--slr-clay-soft)",
      fg: "var(--slr-clay-text)",
      dot: "var(--slr-clay)",
    },
    cistern: {
      border: "var(--slr-cistern)",
      bg: "var(--slr-cistern-soft)",
      fg: "var(--slr-cistern-text)",
      dot: "var(--slr-cistern)",
    },
    muted: {
      border: "var(--slr-rule-strong)",
      bg: "var(--slr-bg-surface)",
      fg: "var(--slr-ink-secondary)",
      dot: "var(--slr-ink-muted)",
    },
  };

  const st = toneStyles[tone];

  return (
    <span
      style={{
        borderColor: st.border,
        backgroundColor: st.bg,
        color: st.fg,
        borderRadius: "var(--slr-radius-pill)",
      }}
      className={`slr-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {pulse ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: st.dot }}
          className="slr-sun-pulse h-1.5 w-1.5 rounded-full"
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Accessible Segmented Zone & Mode Tabs.
 */
export function SlrTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        borderColor: "var(--slr-rule)",
        backgroundColor: "var(--slr-bg-surface)",
        borderRadius: "var(--slr-radius-control)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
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
            style={{
              backgroundColor: active ? "var(--slr-emerald-fill)" : "transparent",
              color: active ? "var(--slr-on-emerald)" : "var(--slr-ink-secondary)",
              borderRadius: "7px",
            }}
            className="slr-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap hover:text-[var(--slr-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
          >
            <span>{opt.label}</span>
            {opt.count !== undefined ? (
              <span
                className={`slr-mono text-[10px] ${active ? "opacity-90" : "text-[var(--slr-ink-muted)]"}`}
              >
                {opt.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Accessible Conservatory Louver Toggle Switch (role="switch").
 */
export function SlrToggle({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--slr-emerald)" : "var(--slr-rule-strong)",
        backgroundColor: checked ? "var(--slr-emerald-fill)" : "var(--slr-bg-surface)",
        borderRadius: "var(--slr-radius-pill)",
      }}
      className="slr-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--slr-on-emerald)" : "var(--slr-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--slr-dur-louver) var(--slr-ease-canopy)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

/**
 * Interactive Bilingual Primitives Lab for Solarpunk Conservatory (TN-BRAND-059).
 */
export function SolarpunkPrimitivesDemo({ locale = "zh" }: { locale?: SlrLocale } = {}) {
  const isZh = locale === "zh";

  const [sunIrradiance, setSunIrradiance] = React.useState(84);
  const [louverOpen, setLouverOpen] = React.useState(true);
  const [activeBay, setActiveBay] = React.useState<"solar" | "aquaponics" | "cistern">("solar");
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionExpanded, setMotionExpanded] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const solarKw = Math.round(sunIrradiance * 0.54 * 10) / 10;
  const windKw = louverOpen ? 18.6 : 12.4;
  const cisternPct = Math.min(
    98,
    Math.round(62 + (100 - sunIrradiance) * 0.28 + (louverOpen ? 6 : 0))
  );

  const SWATCHES = [
    {
      token: "--slr-bg",
      label: isZh ? "暖石灰石 / 暮光温室" : "Sunlit Limestone / Twilight",
      hex: "#FAF7EE / #111C17",
      note: isZh ? "主画布底色 (14.75:1)" : "Primary Canvas (14.75:1)",
    },
    {
      token: "--slr-bg-surface",
      label: isZh ? "洞石面板 / 玻璃花台" : "Travertine / Glass Bench",
      hex: "#F1EBD8 / #192922",
      note: isZh ? "工具栏与排班底板" : "Schedules & Toolbars",
    },
    {
      token: "--slr-emerald-fill",
      label: isZh ? "日光祖母绿" : "Sunlit Emerald",
      hex: "#147A42 / #34D399",
      note: isZh ? "主按钮与微电网余电" : "Primary CTA & Grid Surplus",
    },
    {
      token: "--slr-honey-fill",
      label: isZh ? "太阳蜂蜜金" : "Solar Honey Gold",
      hex: "#D99000 / #FACC15",
      note: isZh ? "光伏采集仪表与暖阳" : "Solar Arc & Sunbeam Accent",
    },
    {
      token: "--slr-clay-fill",
      label: isZh ? "窑烧陶土赤" : "Terracotta Clay",
      hex: "#B54B25 / #E06B3F",
      note: isZh ? "峰值告警与表单校验" : "Peak Alert & Form Validation",
    },
    {
      token: "--slr-cistern",
      label: isZh ? "雨水蓄池青" : "Rainwater Cistern Teal",
      hex: "#1B7A8C / #38BDF8",
      note: isZh ? "雨水共享与水培循环" : "Cistern & Aquaponic Flow",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "tap",
      code: "160ms",
      label: isZh ? "温室控件轻触反馈" : "Botanical Control Tap",
      spec: "160ms · --slr-dur-tap · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 160 * slowFactor,
      accent: "var(--slr-emerald-fill)",
    },
    {
      id: "louver",
      code: "280ms",
      label: isZh ? "玻璃百叶通风开合" : "Conservatory Louver Tilt",
      spec: "280ms · --slr-dur-louver · smooth canopy ease",
      durationMs: 280 * slowFactor,
      accent: "var(--slr-honey-fill)",
    },
    {
      id: "bloom",
      code: "420ms",
      label: isZh ? "拱形穹顶卡片缓升" : "Dome Card Bloom Entry",
      spec: "420ms · --slr-dur-bloom · translateY(8px → 0)",
      durationMs: 420 * slowFactor,
      accent: "var(--slr-cistern)",
    },
    {
      id: "sunbeam",
      code: "680ms",
      label: isZh ? "微电网弧形仪表扫动" : "Microgrid Arc Gauge Sweep",
      spec: "680ms · --slr-dur-sunbeam · zero overshoot",
      durationMs: 680 * slowFactor,
      accent: "var(--slr-clay-fill)",
    },
  ];

  return (
    <div className="slr-root slr-limestone-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Conservatory Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <SlrBadge tone="emerald" pulse>
                <SlrIcon icon={Sun} size="xs" />
                <span>TN-BRAND-059</span>
              </SlrBadge>
              <SlrBadge tone="honey">
                <SlrIcon icon={Leaf} size="xs" />
                <span>{isZh ? "向阳共生社区 · 阳光温室" : "HELIOS COMMONS · GLASS ARCH"}</span>
              </SlrBadge>
            </div>
            <SlrBadge tone="muted">
              <span>{isZh ? "拱形穹顶 28/28/14/14PX" : "DOME ARCH 28/28/14/14PX"}</span>
            </SlrBadge>
          </div>

          <div
            style={{ borderColor: "var(--slr-rule-strong)" }}
            className="grid grid-cols-1 gap-6 border-t border-b py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <div className="mb-2 flex items-center gap-2.5 text-[var(--slr-emerald-text)]">
                <SlrConservatoryMark className="h-8 w-8 shrink-0 text-[var(--slr-ink)]" />
                <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                  {isZh
                    ? "阳光朋克设计系统 · 原语实验室"
                    : "SOLARPUNK SPECIFICATION · PRIMITIVES LAB"}
                </span>
              </div>
              <h1 className="slr-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.08] font-bold text-[var(--slr-ink)]">
                {isZh ? "阳光朋克温室 · 原语系统" : "Solarpunk Conservatory Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)]">
                {isZh
                  ? "暖石灰石底色、植物园拱形玻璃穹顶卡片、实时太阳能/风电/雨水弧形仪表与双模式 AA 色板。"
                  : "Warm limestone plaster, arched botanical-glass dome cards, live microgrid arc gauges, and AA light/dark calibration."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Arched Botanical-Glass Dome & Live Microgrid Gauges */}
        <section className="mb-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--slr-emerald-text)]">
                {isZh
                  ? "01 · 拱形玻璃穹顶与实时微电网仪表"
                  : "01 · ARCHED DOME CARD & LIVE MICROGRID GAUGES"}
              </span>
              <h2 className="slr-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "拖动光照强度与百叶通风实时联动三路仪表"
                  : "Adjust Sun Irradiance & Conservatory Louvers"}
              </h2>
            </div>

            <SlrTabs
              ariaLabel={isZh ? "选择温室分区" : "Select conservatory bay"}
              value={activeBay}
              onChange={setActiveBay}
              options={[
                { value: "solar", label: isZh ? "光伏穹顶" : "Solar Arch" },
                { value: "aquaponics", label: isZh ? "鱼菜共生" : "Aquaponics" },
                { value: "cistern", label: isZh ? "雨水蓄池" : "Cistern" },
              ]}
            />
          </div>

          <SlrDomeCard
            eyebrow={
              activeBay === "solar"
                ? isZh
                  ? "A 区 · 主穹顶光伏玻璃阵列"
                  : "ZONE A · MAIN CONSERVATORY PHOTOVOLTAIC ARCH"
                : activeBay === "aquaponics"
                  ? isZh
                    ? "B 区 · 水培循环与罗非鱼生态池"
                    : "ZONE B · AQUAPONICS & BOTANICAL BASIN"
                  : isZh
                    ? "C 区 · 地下石灰石雨水调蓄库"
                    : "ZONE C · LIMESTONE RAINWATER CISTERN VAULT"
            }
            title={
              isZh
                ? "向阳共生社区 · 实时微电网遥测穹顶"
                : "Helios Commons — Live Microgrid Dome Telemetry"
            }
            subtitle={
              isZh
                ? "采用 border-radius: 28px 28px 14px 14px 拱顶轮廓、顶部高光折射与细黄铜窗棂饰带。"
                : "Framed in 28px 28px 14px 14px botanical arch geometry with glass sheen and delicate mullion ribs."
            }
            accent={
              activeBay === "solar" ? "honey" : activeBay === "aquaponics" ? "emerald" : "cistern"
            }
            badge={
              <SlrBadge tone="emerald" pulse>
                <SlrIcon icon={BatteryCharging} size="xs" />
                <span>
                  {isZh
                    ? `净余电 +${(solarKw + windKw - 29.4).toFixed(1)} kW`
                    : `SURPLUS +${(solarKw + windKw - 29.4).toFixed(1)} kW`}
                </span>
              </SlrBadge>
            }
          >
            {/* Interactive Solar & Louver Control Strip */}
            <div
              style={{
                borderColor: "var(--slr-rule)",
                backgroundColor: "var(--slr-bg-surface)",
                borderRadius: "var(--slr-radius-control)",
              }}
              className="mb-6 flex flex-wrap items-center justify-between gap-4 border p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="slr-lab-irradiance"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]"
                  >
                    <SlrIcon icon={CloudSun} size="xs" className="text-[var(--slr-honey-text)]" />
                    <span>{isZh ? "模拟日光辐照度" : "Simulated Sun Irradiance"}</span>
                  </label>
                  <span className="slr-mono text-xs font-semibold text-[var(--slr-honey-text)]">
                    {sunIrradiance}% · {solarKw.toFixed(1)} kW
                  </span>
                </div>
                <input
                  id="slr-lab-irradiance"
                  type="range"
                  min={20}
                  max={100}
                  value={sunIrradiance}
                  onChange={(e) => setSunIrradiance(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[var(--slr-emerald-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-[var(--slr-ink-secondary)]">
                  {isZh ? "穹顶百叶通风" : "Dome Louver Vent"}
                </span>
                <SlrToggle
                  checked={louverOpen}
                  onChange={setLouverOpen}
                  ariaLabel={isZh ? "切换穹顶百叶通风" : "Toggle dome louver ventilation"}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <SlrMicrogridGauge
                value={solarKw}
                max={58}
                unit="kW"
                tone="honey"
                label={isZh ? "光伏玻璃发电" : "Solar Glass Harvest"}
                sublabel={isZh ? "8 栋南向拱顶并网" : "8 south-facing arches"}
              />
              <SlrMicrogridGauge
                value={windKw}
                max={24}
                unit="kW"
                tone="emerald"
                label={isZh ? "垂直轴微风电" : "Vertical Micro-Wind"}
                sublabel={
                  louverOpen
                    ? isZh
                      ? "穿堂气流已开启"
                      : "Cross-breeze open"
                    : isZh
                      ? "保温闭窗模式"
                      : "Thermal seal mode"
                }
              />
              <SlrMicrogridGauge
                value={cisternPct}
                max={100}
                unit="%"
                tone="cistern"
                label={isZh ? "雨水蓄水池余量" : "Rainwater Cistern"}
                sublabel={isZh ? "可供 14 日滴灌循环" : "14-day drip reserve"}
              />
            </div>
          </SlrDomeCard>
        </section>

        {/* SECTION 02: Dual-Mode WCAG AA Palette Ledger */}
        <section style={{ borderColor: "var(--slr-rule)" }} className="mb-14 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--slr-emerald-text)]">
                {isZh ? "02 · 双模式 AA 色板校准" : "02 · DUAL-MODE WCAG AA PALETTE"}
              </span>
              <h2 className="slr-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "暖石灰石日光 × 暮光植物园深翠"
                  : "Sunlit Limestone Cream × Twilight Conservatory"}
              </h2>
            </div>
            <SlrBadge tone="honey">
              <SlrIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "全色对 >= 5.04:1 AA+" : "ALL PAIRS >= 5.04:1 AA+"}</span>
            </SlrBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--slr-rule)",
                  backgroundColor: "var(--slr-bg-elevated)",
                  borderRadius: "var(--slr-radius-card)",
                }}
                className="min-w-0 border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--slr-rule-strong)",
                    }}
                    className="h-12 w-12 shrink-0 rounded-[12px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--slr-ink)]">{sw.label}</div>
                    <div className="slr-mono mt-0.5 text-[11px] text-[var(--slr-emerald-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--slr-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: Controls, 7-State Boundaries & 1.65px Botanical Icon Matrix */}
        <section style={{ borderColor: "var(--slr-rule)" }} className="mb-14 border-t pt-12">
          <div className="mb-6">
            <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--slr-emerald-text)]">
              {isZh
                ? "03 · 协作控件边界与 1.65PX 铁艺窗棂图标"
                : "03 · BOUNDARY STATES & 1.65PX IRONWORK ICONS"}
            </span>
            <h2 className="slr-display mt-1 text-2xl font-bold sm:text-3xl">
              {isZh
                ? "完整七态按钮输入与温室符号矩阵"
                : "Interactive Controls, Error Alerts & Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <SlrDomeCard
              compact
              accent="emerald"
              eyebrow={isZh ? "控件状态 · 7-STATE" : "CONTROL BOUNDARIES"}
              title={isZh ? "按钮、加载与校验态" : "Actions, Loading & Validation"}
              className="lg:col-span-5"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <SlrButton variant="emerald" size="sm">
                    <SlrIcon icon={Sprout} size="xs" />
                    <span>{isZh ? "认领班次" : "Claim Shift"}</span>
                  </SlrButton>
                  <SlrButton variant="honey" size="sm">
                    <SlrIcon icon={Sun} size="xs" />
                    <span>{isZh ? "调度余电" : "Dispatch Solar"}</span>
                  </SlrButton>
                  <SlrButton variant="clay" size="sm">
                    <SlrIcon icon={Droplets} size="xs" />
                    <span>{isZh ? "紧急蓄水" : "Cistern Hold"}</span>
                  </SlrButton>
                  <SlrButton variant="outline" size="sm">
                    <span>{isZh ? "导出账本" : "Export Log"}</span>
                  </SlrButton>
                  <SlrButton variant="emerald" size="sm" loading>
                    <span>{isZh ? "并网同步中" : "Syncing Grid"}</span>
                  </SlrButton>
                  <SlrButton variant="outline" size="sm" disabled>
                    <span>{isZh ? "休眠中" : "Standby"}</span>
                  </SlrButton>
                </div>

                <div style={{ borderColor: "var(--slr-rule)" }} className="space-y-3 border-t pt-4">
                  <SlrLoader
                    size="sm"
                    label={
                      isZh ? "逆变器遥测同步 · 50.02 Hz" : "Inverter telemetry sync · 50.02 Hz"
                    }
                  />
                  <SlrInput
                    label={
                      isZh ? "居民社员编号（Error 态示例）" : "CO-OP RESIDENT ID (ERROR STATE)"
                    }
                    value="SOL-??"
                    readOnly
                    mono
                    error={
                      isZh
                        ? "社员编号需以 HLC- 开头并附带 3 位街区码（如 HLC-042）。"
                        : "Resident ID must start with HLC- followed by 3 digits (e.g. HLC-042)."
                    }
                  />
                </div>

                <div
                  style={{ borderColor: "var(--slr-rule)" }}
                  className="flex flex-wrap gap-2 border-t pt-4"
                >
                  <SlrBadge tone="emerald">
                    <SlrIcon icon={Leaf} size="xs" />
                    <span>100% RENEWABLE</span>
                  </SlrBadge>
                  <SlrBadge tone="honey">
                    <SlrIcon icon={Sun} size="xs" />
                    <span>PEAK +14.2 kW</span>
                  </SlrBadge>
                  <SlrBadge tone="cistern">
                    <SlrIcon icon={Droplets} size="xs" />
                    <span>18,400 L</span>
                  </SlrBadge>
                  <SlrBadge tone="clay">
                    <span>THERMAL CHECK</span>
                  </SlrBadge>
                </div>
              </div>
            </SlrDomeCard>

            <SlrDomeCard
              compact
              accent="honey"
              eyebrow={isZh ? "图标校准 · 1.65PX" : "IRONWORK ICON CALIBRATION"}
              title={isZh ? "阳光共生社区图标标本" : "Helios Commons Icon Specimen"}
              badge={<SlrBadge tone="muted">STROKE 1.65PX</SlrBadge>}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Sun, label: isZh ? "光伏" : "SOLAR" },
                  { icon: Wind, label: isZh ? "微风" : "WIND" },
                  { icon: Droplets, label: isZh ? "雨水" : "CISTERN" },
                  { icon: BatteryCharging, label: isZh ? "储能" : "BATTERY" },
                  { icon: Sprout, label: isZh ? "水培" : "SPROUT" },
                  { icon: Flower2, label: isZh ? "授粉" : "POLLEN" },
                  { icon: Trees, label: isZh ? "绿道" : "CANOPY" },
                  { icon: Wrench, label: isZh ? "工具库" : "TOOLS" },
                  { icon: Recycle, label: isZh ? "堆肥" : "COMPOST" },
                  { icon: Gauge, label: isZh ? "遥测" : "GAUGE" },
                  { icon: Home, label: isZh ? "共生宅" : "COMMONS" },
                  { icon: Compass, label: isZh ? "朝向" : "AZIMUTH" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--slr-rule-faint)",
                      backgroundColor: "var(--slr-bg-elevated)",
                      borderRadius: "var(--slr-radius-control)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border py-3.5"
                  >
                    <SlrIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--slr-emerald-text)]"
                    />
                    <span className="slr-mono text-[10px] font-medium text-[var(--slr-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </SlrDomeCard>
          </div>
        </section>

        {/* SECTION 04: Louver & Sunbeam Motion Lab */}
        <section style={{ borderColor: "var(--slr-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--slr-emerald-text)]">
                {isZh ? "04 · 温室百叶与晨光动效实验" : "04 · LOUVER & SUNBEAM MOTION LAB"}
              </span>
              <h2 className="slr-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "自然缓释节律 × 零过冲生态动效"
                  : "Organic Canopy Deceleration × Zero Erratic Bounce"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SlrButton
                size="sm"
                variant={slowFactor === 2 ? "honey" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× NATURAL"}</span>
              </SlrButton>
              <SlrButton
                size="sm"
                variant="emerald"
                onClick={() => {
                  setMotionExpanded((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <SlrIcon icon={motionExpanded ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发百叶演示" : "Trigger Louver"}</span>
              </SlrButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--slr-rule)",
              backgroundColor: "var(--slr-bg-elevated)",
              borderRadius: "var(--slr-radius-card)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--slr-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="slr-mono text-xs font-semibold text-[var(--slr-emerald-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-semibold text-[var(--slr-ink)]">
                      {track.label}
                    </span>
                  </div>
                  <div className="slr-mono mt-0.5 text-[11px] text-[var(--slr-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--slr-rule)",
                      backgroundColor: "var(--slr-bg-surface)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-full border p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionExpanded ? "88%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <SlrDomeCard
              compact
              accent="emerald"
              eyebrow={isZh ? "温室工艺 · DO" : "CONSERVATORY CRAFT · DO"}
            >
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-emerald-text)]">
                <SlrIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh ? "石灰石温润材质与 AA 对比度" : "Warm Limestone & Verified AA Tokens"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)]">
                {isZh
                  ? "使用暖石灰石底色、28/28/14/14px 植物园拱形穹顶卡片与经过 AA 校准的文字色值，确保明亮日光与暮光温室皆清晰通透。"
                  : "Ground layouts in sunlit limestone cream, 28/28/14/14px botanical arch cards, and calibrated AA text tokens across daylight and twilight modes."}
              </p>
            </SlrDomeCard>

            <SlrDomeCard
              compact
              accent="clay"
              eyebrow={isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}
            >
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-clay-text)]">
                <SlrIcon icon={AlertCircle} size="xs" />
                <span>
                  {isZh ? "拒绝刺眼冷白与低对比亮黄字" : "No Bleached White or Raw Yellow Copy"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)]">
                {isZh
                  ? "禁止在奶油底色上直接渲染高亮度黄字、禁止退化为扁平直角纯白 SaaS 卡片，也不要使用赛博霓虹或高频率抖动特效。"
                  : "Never set small body copy in raw bright yellow on cream stone, avoid sterile flat SaaS rectangles, and skip jittery neon effects."}
              </p>
            </SlrDomeCard>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SolarpunkPrimitivesDemo;
