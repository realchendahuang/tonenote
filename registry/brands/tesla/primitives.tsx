import * as React from "react";
import {
  AlertCircle,
  BatteryCharging,
  Gauge,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";

/**
 * Clean-room Voltaic Motors geometric emblem (zero Tesla T-logo or trademarks).
 */
export function VoltaicMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="4"
        fill="var(--tsl-solid-bg)"
      />
      <path
        d="M8.5 9.5L16 23.5L23.5 9.5H19.4L16 16.4L12.6 9.5H8.5Z"
        fill="var(--tsl-solid-fg)"
      />
      <rect x="13" y="6.5" width="6" height="1.8" rx="0.9" fill="var(--tsl-electric)" />
    </svg>
  );
}

/**
 * Clean-room minimalist fastback EV profile SVG for configurator & cockpit.
 */
export function VoltaicSilhouette({
  bodyColor = "#6d92ff",
  wheelAccent = "var(--tsl-electric)",
  className = "w-full max-w-md",
}: {
  bodyColor?: string;
  wheelAccent?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      className={`h-auto shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Subtle ground plane */}
      <line x1="22" y1="88" x2="298" y2="88" stroke="var(--tsl-border-strong)" strokeWidth="1.5" />
      {/* Fastback cabin glass & body */}
      <path
        d="M28 74 C36 58, 66 50, 102 34 C138 19, 190 20, 232 42 C258 53, 282 58, 292 74 L286 82 H36 L28 74 Z"
        fill={bodyColor}
        fillOpacity="0.18"
        stroke={bodyColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Aerodynamic greenhouse */}
      <path
        d="M96 48 C128 29, 182 28, 220 48 H96 Z"
        fill="var(--tsl-bg-canvas)"
        fillOpacity="0.65"
        stroke="var(--tsl-ink-muted)"
        strokeWidth="1.4"
      />
      {/* Flush beltline accent */}
      <path
        d="M52 62 H268"
        stroke="var(--tsl-border-strong)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Front & Rear Aero Wheels */}
      <circle cx="84" cy="82" r="17" fill="var(--tsl-bg-canvas)" stroke="var(--tsl-ink)" strokeWidth="2.4" />
      <circle cx="84" cy="82" r="9" fill="none" stroke={wheelAccent} strokeWidth="1.8" />
      <circle cx="84" cy="82" r="3" fill="var(--tsl-ink)" />
      <circle cx="238" cy="82" r="17" fill="var(--tsl-bg-canvas)" stroke="var(--tsl-ink)" strokeWidth="2.4" />
      <circle cx="238" cy="82" r="9" fill="none" stroke={wheelAccent} strokeWidth="1.8" />
      <circle cx="238" cy="82" r="3" fill="var(--tsl-ink)" />
    </svg>
  );
}

/**
 * Clean vector EV battery pack & charge-limit visualization SVG.
 */
export function EvBatteryGauge({
  currentSoc,
  chargeLimit,
  maxRangeKm = 628,
  charging = true,
  locale = "zh",
}: {
  currentSoc: number;
  chargeLimit: number;
  maxRangeKm?: number;
  charging?: boolean;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const clampedSoc = Math.max(0, Math.min(100, currentSoc));
  const clampedLimit = Math.max(50, Math.min(100, chargeLimit));
  const currentRange = Math.round((clampedSoc / 100) * maxRangeKm);
  const targetRange = Math.round((clampedLimit / 100) * maxRangeKm);

  return (
    <div className="min-w-0 space-y-2.5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span
            style={{ fontFamily: "var(--tsl-font-display)", color: "var(--tsl-ink)" }}
            className="tsl-tabular text-3xl font-semibold tracking-[-0.03em]"
          >
            {currentRange}
          </span>
          <span className="text-xs font-medium text-[var(--tsl-ink-muted)]">
            km · {clampedSoc}%
          </span>
        </div>
        <div
          style={{ fontFamily: "var(--tsl-font-mono)" }}
          className="tsl-tabular text-xs font-medium text-[var(--tsl-charge-ink)]"
        >
          {isZh ? `上限 ${clampedLimit}% (${targetRange} km)` : `Limit ${clampedLimit}% (${targetRange} km)`}
        </div>
      </div>

      {/* Vector Battery Pack Shell */}
      <svg
        viewBox="0 0 320 42"
        className="h-10 w-full"
        role="img"
        aria-label={`Battery ${clampedSoc}%, charge limit ${clampedLimit}%`}
      >
        {/* Outer Battery Housing */}
        <rect
          x="2"
          y="6"
          width="304"
          height="30"
          rx="4"
          fill="var(--tsl-bg-subtle)"
          stroke="var(--tsl-border-strong)"
          strokeWidth="1.5"
        />
        {/* Positive Terminal Cap */}
        <rect x="308" y="14" width="8" height="14" rx="2" fill="var(--tsl-border-strong)" />
        {/* Target Charge Band */}
        <rect
          x="6"
          y="10"
          width={Math.max(4, (296 * clampedLimit) / 100)}
          height="22"
          rx="2"
          fill="var(--tsl-charge)"
          fillOpacity="0.18"
          style={{ transition: "width var(--tsl-dur-gauge) var(--tsl-ease-drive)" }}
        />
        {/* Active Charge Fill */}
        <rect
          x="6"
          y="10"
          width={Math.max(4, (296 * clampedSoc) / 100)}
          height="22"
          rx="2"
          fill="var(--tsl-charge)"
          className={charging ? "tsl-charge-flow" : ""}
          style={{ transition: "width var(--tsl-dur-gauge) var(--tsl-ease-drive)" }}
        />
        {/* Daily 80% Reference Tick */}
        <line
          x1={6 + 296 * 0.8}
          y1="6"
          x2={6 + 296 * 0.8}
          y2="36"
          stroke="var(--tsl-ink-muted)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        {/* Interactive Charge-Limit Needle */}
        <line
          x1={6 + (296 * clampedLimit) / 100}
          y1="2"
          x2={6 + (296 * clampedLimit) / 100}
          y2="40"
          stroke="var(--tsl-ink)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--tsl-ink-muted)]">
        <span>50%</span>
        <span>{isZh ? "推荐日常 80%" : "Daily 80%"}</span>
        <span>{isZh ? "长途 100%" : "Trip 100%"}</span>
      </div>
    </div>
  );
}

export type TeslaIconSize = "xs" | "sm" | "md" | "lg";

const TESLA_ICON_SPECS: Record<TeslaIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.55 },
};

export function TeslaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TeslaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TESLA_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function TeslaSpinner({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`tsl-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function TeslaSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--tsl-radius-sm)" }}
      className={`tsl-skeleton ${className}`}
    />
  );
}

export interface TeslaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "electric" | "solid" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Crisp 4px Flat Geometric EV Action Button with 7-state boundaries.
 */
export function TeslaButton({
  variant = "electric",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TeslaButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-sm gap-2"
        : "h-9.5 px-4 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<TeslaButtonProps["variant"]>, React.CSSProperties> = {
    electric: {
      backgroundColor: "var(--tsl-electric)",
      color: "var(--tsl-ink-on-electric)",
    },
    solid: {
      backgroundColor: "var(--tsl-solid-bg)",
      color: "var(--tsl-solid-fg)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--tsl-ink)",
      border: "1.5px solid var(--tsl-border-strong)",
    },
    ghost: {
      backgroundColor: "var(--tsl-bg-subtle)",
      color: "var(--tsl-ink)",
    },
    danger: {
      backgroundColor: "var(--tsl-danger-soft)",
      color: "var(--tsl-danger-ink)",
      border: "1px solid var(--tsl-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--tsl-font-sans)",
        borderRadius: "var(--tsl-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "tsl-btn inline-flex min-w-0 select-none items-center justify-center font-semibold whitespace-nowrap cursor-pointer",
        "hover:opacity-90 active:opacity-80",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-40",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TeslaSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface TeslaTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function TeslaTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: TeslaTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--tsl-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--tsl-danger-soft)" : "var(--tsl-bg-subtle)",
          borderColor: error ? "var(--tsl-danger)" : "var(--tsl-border-strong)",
          borderRadius: "var(--tsl-radius-sm)",
          color: "var(--tsl-ink)",
        }}
        className={`tsl-btn tsl-input-focus w-full border px-3.5 py-2.5 text-sm font-medium outline-none disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "tsl-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--tsl-danger-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <TeslaIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--tsl-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type TeslaBadgeTone = "electric" | "charge" | "warning" | "danger" | "neutral";

const BADGE_MAP: Record<TeslaBadgeTone, { bg: string; color: string; dot: string }> = {
  electric: {
    bg: "var(--tsl-electric-soft)",
    color: "var(--tsl-electric)",
    dot: "var(--tsl-electric)",
  },
  charge: {
    bg: "var(--tsl-charge-soft)",
    color: "var(--tsl-charge-ink)",
    dot: "var(--tsl-charge)",
  },
  warning: {
    bg: "var(--tsl-warning-soft)",
    color: "var(--tsl-warning-ink)",
    dot: "var(--tsl-warning)",
  },
  danger: {
    bg: "var(--tsl-danger-soft)",
    color: "var(--tsl-danger-ink)",
    dot: "var(--tsl-danger)",
  },
  neutral: {
    bg: "var(--tsl-bg-subtle)",
    color: "var(--tsl-ink-secondary)",
    dot: "var(--tsl-ink-muted)",
  },
};

export function TeslaBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: TeslaBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--tsl-radius-sm)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "tsl-charge-flow" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function TeslaSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
        borderColor: checked ? "var(--tsl-electric)" : "var(--tsl-border-strong)",
      }}
      className="tsl-btn inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{ backgroundColor: checked ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-muted)" }}
        className={`block h-4.5 w-4.5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function TeslaCard({
  elevated = false,
  className = "",
  children,
}: {
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--tsl-bg-elevated)" : "var(--tsl-bg-surface)",
        borderColor: "var(--tsl-border)",
        borderRadius: "var(--tsl-radius-md)",
        boxShadow: "var(--tsl-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export type DriveMode = "chill" | "standard" | "track";

export function TeslaDriveSelector({
  value,
  onChange,
  locale = "zh",
}: {
  value: DriveMode;
  onChange: (mode: DriveMode) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const modes: { id: DriveMode; zh: string; en: string }[] = [
    { id: "chill", zh: "舒适 Chill", en: "Chill" },
    { id: "standard", zh: "标准 Standard", en: "Standard" },
    { id: "track", zh: "赛道 Track", en: "Track" },
  ];
  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-subtle)",
        borderRadius: "var(--tsl-radius-sm)",
      }}
      className="grid grid-cols-3 gap-1 p-1"
    >
      {modes.map((m) => {
        const active = m.id === value;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            style={{
              backgroundColor: active ? "var(--tsl-electric)" : "transparent",
              color: active ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
              borderRadius: "var(--tsl-radius-sm)",
            }}
            className="tsl-btn cursor-pointer px-2 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)]"
          >
            {isZh ? m.zh : m.en}
          </button>
        );
      })}
    </div>
  );
}

export default function TeslaPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driveMode, setDriveMode] = React.useState<DriveMode>("standard");
  const [chargeLimit, setChargeLimit] = React.useState(85);
  const [simLoading, setSimLoading] = React.useState(false);
  const [sentryOn, setSentryOn] = React.useState(true);
  const [pinCode, setPinCode] = React.useState("12A");
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const pinError =
    pinCode.trim().length === 0
      ? isZh
        ? "请输入 4 位数字驾驶密码。"
        : "Enter a 4-digit numeric PIN-to-Drive."
      : !/^\d{4}$/.test(pinCode.trim())
        ? isZh
          ? "PIN 驾驶密码必须为 4 位纯数字（例如 2048）。"
          : "PIN-to-Drive must be exactly 4 digits (e.g. 2048)."
        : null;

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <TeslaCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <VoltaicMark className="h-6 w-6" />
                <TeslaBadge tone="electric" dot>
                  {isZh ? "伏特电驱 · 原语实验室" : "Voltaic Motors · HMI Primitives"}
                </TeslaBadge>
                <TeslaBadge tone="charge" dot pulse>
                  250 kW Supercharge
                </TeslaBadge>
              </div>
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="text-xl font-semibold tracking-[-0.025em] text-[var(--tsl-ink)] sm:text-2xl"
              >
                {isZh
                  ? "极简电驱 HMI 原语、4px 扁平操作键与 SVG 电池上限仪表"
                  : "Ultra-Reductive EV Primitives, 4px Flat Actions & Battery Telemetry"}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--tsl-ink-secondary)]">
                {isZh
                  ? "座舱默认 #000000 / #14171d / #1f232b 暗黑表面与日间 #ffffff / #f4f4f4 极简白，搭配电驱蓝主控按钮与完整 7 态校验边界。"
                  : "Pitch-black #000000 / #14171d / #1f232b cabin surfaces and daylight #ffffff / #f4f4f4 polarity with 4px Electric Blue controls and full 7-state boundaries."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <TeslaButton
                variant="ghost"
                size="sm"
                onClick={() => setSimLoading((v) => !v)}
              >
                <TeslaIcon icon={RefreshCw} size="xs" />
                <span>{simLoading ? (isZh ? "停止唤醒" : "Stop Wake") : isZh ? "模拟车辆唤醒" : "Simulate Wake"}</span>
              </TeslaButton>
            </div>
          </div>
        </TeslaCard>

        {/* Row 1: 4px Flat Button Matrix + Interactive SVG Charge Limit */}
        <section className="grid gap-5 lg:grid-cols-12">
          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <h2 className="text-sm font-semibold text-[var(--tsl-ink)]">
              {isZh ? "1. 4px 扁平几何按钮与状态边界" : "1. 4px Flat Geometric Buttons & States"}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <TeslaButton variant="electric" loading={simLoading}>
                <TeslaIcon icon={Zap} size="xs" />
                <span>{isZh ? "立即预订" : "Order Now"}</span>
              </TeslaButton>
              <TeslaButton variant="solid" loading={simLoading}>
                <span>{isZh ? "远程解锁" : "Unlock Vehicle"}</span>
              </TeslaButton>
              <TeslaButton variant="outline">
                <span>{isZh ? "试驾预约" : "Demo Drive"}</span>
              </TeslaButton>
              <TeslaButton variant="ghost">
                <span>{isZh ? "能耗详情" : "Energy"}</span>
              </TeslaButton>
              <TeslaButton variant="danger" size="sm">
                <TeslaIcon icon={Lock} size="xs" />
                <span>{isZh ? "紧急断电" : "Stop Charge"}</span>
              </TeslaButton>
              <TeslaButton variant="electric" disabled>
                <span>{isZh ? "离线禁用" : "Offline"}</span>
              </TeslaButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--tsl-border)] pt-3.5">
              <TeslaBadge tone="electric" dot>
                {isZh ? "自动辅助驾驶就绪" : "Autopilot Ready"}
              </TeslaBadge>
              <TeslaBadge tone="charge" dot pulse>
                {isZh ? "超充中 242 kW" : "Charging 242 kW"}
              </TeslaBadge>
              <TeslaBadge tone="warning" dot>
                {isZh ? "电池预热中" : "Preconditioning"}
              </TeslaBadge>
              <TeslaBadge tone="danger" dot>
                {isZh ? "哨兵告警" : "Sentry Alert"}
              </TeslaBadge>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--tsl-border)] pt-3.5">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                  {isZh ? "哨兵守卫模式 (Sentry Mode)" : "Sentry Guard Mode"}
                </div>
                <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                  {isZh ? "驻车期间持续监控车身周围异常活动" : "Continuous perimeter monitoring while parked"}
                </div>
              </div>
              <TeslaSwitch
                checked={sentryOn}
                onChange={setSentryOn}
                ariaLabel={isZh ? "哨兵模式开关" : "Toggle Sentry Mode"}
              />
            </div>
          </TeslaCard>

          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={BatteryCharging} size="sm" className="text-[var(--tsl-charge)]" />
                <span>{isZh ? "2. SVG 续航与充电上限滑块" : "2. SVG Range & Charge-Limit Slider"}</span>
              </h2>
              <span
                style={{ fontFamily: "var(--tsl-font-mono)" }}
                className="tsl-tabular text-xs font-semibold text-[var(--tsl-electric)]"
              >
                {chargeLimit}%
              </span>
            </div>

            <EvBatteryGauge currentSoc={74} chargeLimit={chargeLimit} locale={locale} />

            <input
              type="range"
              min={50}
              max={100}
              step={5}
              value={chargeLimit}
              onChange={(e) => setChargeLimit(Number(e.target.value))}
              aria-label={isZh ? "调整充电上限百分比" : "Adjust charge limit percentage"}
              style={{ accentColor: "var(--tsl-electric)" }}
              className="w-full cursor-pointer"
            />
          </TeslaCard>
        </section>

        {/* Row 2: Validation Error Boundary + Drive Mode & Motion Tracks */}
        <section className="grid gap-5 lg:grid-cols-12">
          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[var(--tsl-ink)]">
                {isZh ? "3. PIN 驾驶校验报错与遥测骨架" : "3. PIN-to-Drive Validation & Skeleton"}
              </h2>
              <button
                type="button"
                onClick={() => setPinCode(pinError ? "2048" : "12A")}
                className="cursor-pointer text-xs font-semibold text-[var(--tsl-electric)] hover:underline"
              >
                {pinError
                  ? isZh
                    ? "填入合法 PIN"
                    : "Fill valid PIN"
                  : isZh
                    ? "触发校验报错"
                    : "Trigger error"}
              </button>
            </div>

            <TeslaTextField
              id="tsl-lab-pin"
              label={isZh ? "4 位 PIN 驾驶密码" : "4-Digit PIN-to-Drive"}
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              error={pinError}
              hint={
                isZh
                  ? "挂入 D/R 挡前必须在中央触控屏验证此 4 位安全码。"
                  : "Required on center touchscreen before shifting into Drive or Reverse."
              }
            />

            <div className="space-y-2 border-t border-[var(--tsl-border)] pt-3.5">
              <div className="flex items-center justify-between text-[11px] font-medium text-[var(--tsl-ink-muted)]">
                <span>{isZh ? "云端车辆遥测同步骨架" : "Live Telemetry Sync Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--tsl-electric)]">
                  <TeslaSpinner size={11} />
                  <span>{isZh ? "连接车辆" : "Waking vehicle"}</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <TeslaSkeleton className="h-9" />
                <TeslaSkeleton className="h-9" />
                <TeslaSkeleton className="h-9" />
              </div>
            </div>
          </TeslaCard>

          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={Gauge} size="sm" className="text-[var(--tsl-electric)]" />
                <span>{isZh ? "4. 驾驶模式与无回弹动效轨" : "4. Drive Modes & Damped HMI Motion"}</span>
              </h2>
              <TeslaButton variant="ghost" size="sm" onClick={replayMotion}>
                <TeslaIcon icon={motionActive ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重放" : "Replay"}</span>
              </TeslaButton>
            </div>

            <TeslaDriveSelector value={driveMode} onChange={setDriveMode} locale={locale} />

            <div className="space-y-2.5 pt-1">
              {[
                { label: isZh ? "4px 触控响应 · 140ms" : "4px Touch Snap · 140ms", ms: 140 },
                { label: isZh ? "驾驶模式切换 · 240ms" : "Drive Mode Glide · 240ms", ms: 240 },
                { label: isZh ? "电量条平滑插值 · 320ms" : "Battery Bar Sweep · 320ms", ms: 320 },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[var(--tsl-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--tsl-font-mono)" }} className="tsl-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--tsl-bg-subtle)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--tsl-electric)",
                        borderRadius: "2px",
                        width: motionActive ? "100%" : "14%",
                        transition: `width ${track.ms * 2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--tsl-border)] pt-3 text-[11px] text-[var(--tsl-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <TeslaIcon icon={ShieldCheck} size="xs" className="text-[var(--tsl-charge)]" />
                <span>{isZh ? "零回弹电驱曲线" : "Zero-overshoot drive curve"}</span>
              </span>
              <span style={{ fontFamily: "var(--tsl-font-mono)" }}>cubic-bezier(0.22,1,0.36,1)</span>
            </div>
          </TeslaCard>
        </section>
      </div>
    </div>
  );
}
