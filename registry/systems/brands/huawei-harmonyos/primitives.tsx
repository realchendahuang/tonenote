import {
  AlertCircle,
  Bluetooth,
  Check,
  ChevronDown,
  ChevronUp,
  CloudSun,
  Headphones,
  Laptop,
  Plane,
  RefreshCw,
  Smartphone,
  Sun,
  Tablet,
  Volume2,
  Wifi,
} from "lucide-react";
import * as React from "react";

/**
 * Concentric glowing blue horizon ring emblem for HarmonyOS Design showcase.
 */
export function HarmonyRingMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.6" />
      <circle cx="14" cy="14" r="7.8" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M8.8 16.5C10.5 15.1 12.2 14.5 14 14.5C15.8 14.5 17.5 15.1 19.2 16.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="14" cy="11.2" r="1.5" fill="currentColor" />
    </svg>
  );
}

export type HmIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<HmIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 22,
};

const ICON_STROKE: Record<HmIconSize, number> = {
  xs: 1.8,
  sm: 1.7,
  md: 1.7,
  lg: 1.65,
};

export function HmIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HmIconSize;
  className?: string;
}) {
  return (
    <Icon
      size={ICON_PX[size]}
      strokeWidth={ICON_STROKE[size]}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function HmSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`hm-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.9" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function HmSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`hm-skeleton ${className}`}
      style={{ borderRadius: "var(--hm-radius-xs)" }}
      aria-hidden="true"
    />
  );
}

export type HmButtonVariant = "primary" | "soft" | "outline" | "ghost" | "danger";

export function HmButton({
  variant = "primary",
  size = "md",
  pill = true,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: HmButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5.5 text-[14.5px] gap-2"
        : "h-9.5 px-4.5 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--hm-primary)",
          color: "var(--hm-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "soft"
        ? {
            backgroundColor: "var(--hm-primary-soft)",
            color: "var(--hm-primary-text)",
            border: "1px solid var(--hm-primary-border)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--hm-bg-surface)",
              color: "var(--hm-ink)",
              border: "1px solid var(--hm-border-strong)",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--hm-danger-soft)",
                color: "var(--hm-danger-ink)",
                border: "1px solid var(--hm-border-danger)",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--hm-ink-secondary)",
                border: "1px solid transparent",
              };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`hm-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-92"
      } ${className}`}
      style={{
        fontFamily: "var(--hm-font-sans)",
        borderRadius: pill ? "var(--hm-radius-pill)" : "var(--hm-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <HmSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

export type HmBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

export function HmBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: HmBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--hm-primary-soft)",
          color: "var(--hm-primary-text)",
          border: "1px solid var(--hm-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--hm-success-soft)",
            color: "var(--hm-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "warning"
          ? {
              backgroundColor: "var(--hm-warning-soft)",
              color: "var(--hm-warning-ink)",
              border: "1px solid transparent",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--hm-danger-soft)",
                color: "var(--hm-danger-ink)",
                border: "1px solid var(--hm-border-danger)",
              }
            : {
                backgroundColor: "var(--hm-bg-subtle)",
                color: "var(--hm-ink-secondary)",
                border: "1px solid var(--hm-border-subtle)",
              };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--hm-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

/**
 * 24px continuous superellipse surface container.
 */
export function HmCard({
  elevated = false,
  glass = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  glass?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${glass ? "hm-glass" : ""} ${className}`}
      style={{
        backgroundColor: glass
          ? "var(--hm-bg-glass)"
          : elevated
            ? "var(--hm-bg-elevated)"
            : "var(--hm-bg-surface)",
        border: "1px solid var(--hm-border)",
        borderRadius: "var(--hm-radius-card)",
        boxShadow: elevated ? "var(--hm-shadow-float)" : "var(--hm-shadow-card)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function HmSwitch({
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
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0 space-y-0.5">
        <div className="text-[14px] font-medium" style={{ color: "var(--hm-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.45]" style={{ color: "var(--hm-ink-muted)" }}>
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`hm-control relative inline-flex h-6.5 w-11 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--hm-radius-pill)",
          backgroundColor: checked ? "var(--hm-primary)" : "var(--hm-border-strong)",
        }}
      >
        <span
          className="block h-5.5 w-5.5 transition-transform duration-150"
          style={{
            borderRadius: "var(--hm-radius-pill)",
            backgroundColor: "var(--hm-primary-fg)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function HmTextField({
  id,
  label,
  hint,
  error,
  prefix,
  suffix,
  className = "",
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium"
          style={{ color: "var(--hm-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`hm-focus-ring flex items-center gap-2 px-3.5 ${
          hasError ? "hm-input-error" : ""
        }`}
        style={{
          borderRadius: "var(--hm-radius-sm)",
          backgroundColor: "var(--hm-bg-subtle)",
          border: `1px solid ${hasError ? "var(--hm-danger)" : "var(--hm-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13.5px] font-medium"
            style={{ color: "var(--hm-ink-secondary)" }}
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-10.5 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--hm-font-sans)",
            color: "var(--hm-ink)",
          }}
          {...rest}
        />
        {suffix ? <div className="shrink-0">{suffix}</div> : null}
      </div>
      {hasError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--hm-danger-ink)" }}
        >
          <HmIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Signature HarmonyOS Live View (实况窗) expandable pill capsule.
 */
export function HmLiveCapsule({
  icon,
  title,
  metric,
  detailTitle,
  detailSub,
  progress = 68,
  defaultExpanded = false,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: string;
  metric: string;
  detailTitle: string;
  detailSub: string;
  progress?: number;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  return (
    <div className="inline-flex w-full max-w-md flex-col items-start gap-2.5">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="hm-control inline-flex cursor-pointer items-center gap-2.5 px-3.5 py-2 focus-visible:outline-none"
        style={{
          borderRadius: "var(--hm-radius-pill)",
          backgroundColor: "var(--hm-bg-capsule)",
          color: "var(--hm-ink-capsule)",
          boxShadow: "var(--hm-shadow-float)",
          border: "1px solid var(--hm-border)",
        }}
      >
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--hm-primary)", color: "var(--hm-primary-fg)" }}
        >
          <HmIcon icon={icon} size="xs" />
        </span>
        <span className="text-[12.5px] font-medium">{title}</span>
        <span
          className="hm-tabular font-mono text-[12px] font-semibold"
          style={{ color: "var(--hm-primary-text)" }}
        >
          {metric}
        </span>
        <HmIcon icon={expanded ? ChevronUp : ChevronDown} size="xs" />
      </button>

      {expanded ? (
        <div
          className="hm-capsule-expand w-full space-y-3 p-4"
          style={{
            borderRadius: "var(--hm-radius-card)",
            backgroundColor: "var(--hm-bg-capsule)",
            color: "var(--hm-ink-capsule)",
            boxShadow: "var(--hm-shadow-float)",
            border: "1px solid var(--hm-border)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold">{detailTitle}</div>
              <div className="text-[12px] opacity-75">{detailSub}</div>
            </div>
            <span
              className="hm-tabular shrink-0 rounded-full px-2.5 py-1 font-mono text-[11.5px] font-semibold"
              style={{
                backgroundColor: "var(--hm-primary)",
                color: "var(--hm-primary-fg)",
              }}
            >
              {metric}
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: "rgba(255,255,255,0.16)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.max(8, progress))}%`,
                backgroundColor: "var(--hm-primary)",
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Signature HarmonyOS Control Center rounded vertical brightness/volume slider.
 */
export function HmVerticalSlider({
  value,
  onChange,
  label,
  icon,
  accent = false,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  accent?: boolean;
}) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);

  const updateFromClientY = (clientY: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.height === 0) return;
    const ratio = 1 - (clientY - rect.top) / rect.height;
    const clamped = Math.round(Math.min(100, Math.max(0, ratio * 100)));
    onChange(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientY(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    updateFromClientY(e.clientY);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      onChange(Math.min(100, value + 5));
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      onChange(Math.max(0, value - 5));
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        className="hm-focus-ring relative flex h-40 w-15 cursor-ns-resize flex-col justify-end overflow-hidden p-1.5 select-none focus-visible:outline-none"
        style={{
          borderRadius: "var(--hm-radius-lg)",
          backgroundColor: "var(--hm-bg-subtle)",
          border: "1px solid var(--hm-border)",
        }}
      >
        <div
          className="w-full transition-all duration-100"
          style={{
            height: `${Math.max(14, value)}%`,
            borderRadius: "var(--hm-radius-md)",
            backgroundColor: accent ? "var(--hm-primary)" : "var(--hm-bg-surface)",
            boxShadow: "var(--hm-shadow-card)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center gap-0.5"
          style={{
            color: accent && value >= 28 ? "var(--hm-primary-fg)" : "var(--hm-ink)",
          }}
        >
          <HmIcon icon={icon} size="sm" />
          <span className="hm-tabular font-mono text-[10.5px] font-semibold">{value}%</span>
        </div>
      </div>
      <span className="text-[11.5px] font-medium" style={{ color: "var(--hm-ink-muted)" }}>
        {label}
      </span>
    </div>
  );
}

/**
 * Signature HarmonyOS Service Widget (万能卡片) 2x2 or 2x4 tile.
 */
export function HmServiceWidget({
  span = "2x2",
  badge,
  title,
  subtitle,
  metric,
  icon,
  actionLabel,
  onAction,
}: {
  span?: "2x2" | "2x4";
  badge: string;
  title: string;
  subtitle: string;
  metric: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-3.5 p-4.5 ${
        span === "2x4" ? "sm:col-span-2" : ""
      }`}
      style={{
        backgroundColor: "var(--hm-bg-surface)",
        borderRadius: "var(--hm-radius-card)",
        border: "1px solid var(--hm-border)",
        boxShadow: "var(--hm-shadow-card)",
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-9 w-9 items-center justify-center"
          style={{
            borderRadius: "var(--hm-radius-sm)",
            backgroundColor: "var(--hm-primary-soft)",
            color: "var(--hm-primary-text)",
          }}
        >
          <HmIcon icon={icon} size="md" />
        </div>
        <HmBadge tone="neutral">{badge}</HmBadge>
      </div>

      <div className="space-y-1">
        <div className="text-[15px] font-semibold" style={{ color: "var(--hm-ink)" }}>
          {title}
        </div>
        <div className="text-[12.5px] leading-[1.45]" style={{ color: "var(--hm-ink-muted)" }}>
          {subtitle}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span
          className="hm-tabular font-mono text-[16px] font-semibold"
          style={{ color: "var(--hm-primary-text)" }}
        >
          {metric}
        </span>
        {actionLabel ? (
          <HmButton variant="soft" size="sm" onClick={onAction}>
            {actionLabel}
          </HmButton>
        ) : null}
      </div>
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function HarmonyOSPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [brightness, setBrightness] = React.useState(74);
  const [volume, setVolume] = React.useState(52);
  const [wifiOn, setWifiOn] = React.useState(true);
  const [btOn, setBtOn] = React.useState(true);
  const [handoff, setHandoff] = React.useState(true);
  const [syncing, setSyncing] = React.useState(false);
  const [deviceAlias, setDeviceAlias] = React.useState("Mate 70 Pro");
  const [pinCode, setPinCode] = React.useState("104");
  const pinError =
    pinCode.length > 0 && pinCode.length < 6
      ? isZh
        ? "请输入 6 位多端配对验证码"
        : "Enter the 6-digit device pairing code"
      : undefined;

  const triggerSync = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 1000);
  };

  return (
    <div
      className="hm-horizon min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--hm-ink)",
        fontFamily: "var(--hm-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--hm-border)" }}
        >
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-11 w-11 items-center justify-center"
              style={{
                borderRadius: "var(--hm-radius-md)",
                backgroundColor: "var(--hm-primary)",
                color: "var(--hm-primary-fg)",
                boxShadow: "var(--hm-shadow-orbit)",
              }}
            >
              <HarmonyRingMark className="h-6.5 w-6.5" />
            </div>
            <div>
              <h1
                className="text-[21px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
              >
                {isZh ? "HarmonyOS Design 核心原语" : "HarmonyOS Design Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--hm-ink-muted)" }}>
                {isZh
                  ? "寰宇蓝色阶、24px 连续超椭圆卡片、实况窗胶囊、控制中心竖向滑块与万能卡片"
                  : "Cosmic Blue scale, 24px superellipse cards, Live View capsules, vertical sliders, and Service Widgets"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HmBadge tone="brand">Cosmic Blue</HmBadge>
            <HmBadge tone="neutral">24px Superellipse</HmBadge>
            <HmBadge tone="success">{isZh ? "多端流转就绪" : "Continuity Ready"}</HmBadge>
          </div>
        </header>

        {/* 1. Surface & Color Ladder */}
        <section className="space-y-3">
          <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
            {isZh ? "雪灰画布与寰宇蓝色阶" : "Snowy-Gray Surfaces & Cosmic Blue Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: isZh ? "画布底色" : "Canvas", token: "--hm-bg-canvas", hex: "#F1F3F5 / #000000" },
              { name: isZh ? "超椭圆卡片" : "Surface", token: "--hm-bg-surface", hex: "#FFFFFF / #191A1C" },
              { name: isZh ? "抬升层" : "Elevated", token: "--hm-bg-elevated", hex: "#FFFFFF / #26282B" },
              { name: isZh ? "寰宇蓝" : "Cosmic Blue", token: "--hm-primary", hex: "#0A59F7 / #317AF7" },
              { name: isZh ? "强调字色" : "Accent Ink", token: "--hm-primary-text", hex: "#0A59F7 / #5291FF" },
              { name: isZh ? "实况胶囊" : "Live Capsule", token: "--hm-bg-capsule", hex: "#181A1C / #191A1C" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden"
                style={{
                  borderRadius: "var(--hm-radius-md)",
                  backgroundColor: "var(--hm-bg-surface)",
                  border: "1px solid var(--hm-border)",
                  boxShadow: "var(--hm-shadow-card)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.token})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="hm-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--hm-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Live View Capsule + Control Center Vertical Sliders */}
        <div className="grid gap-5 lg:grid-cols-12">
          <HmCard className="space-y-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                {isZh ? "实况窗胶囊与按钮层级" : "Live View Capsule & Action Hierarchy"}
              </h2>
              <HmBadge tone="brand">{isZh ? "点击展开" : "Tap to expand"}</HmBadge>
            </div>

            <HmLiveCapsule
              icon={Plane}
              title={isZh ? "国航 CA1832 · 登机口 B24" : "Flight CA1832 · Gate B24"}
              metric={isZh ? "14 分钟后登机" : "Boarding 14m"}
              detailTitle={isZh ? "北京首都 T3 → 上海虹桥 T2" : "Beijing PEK T3 → Shanghai SHA T2"}
              detailSub={isZh ? "座位 12A · 行李托运已核验 · 准点起飞" : "Seat 12A · Baggage verified · On time"}
              progress={76}
              defaultExpanded
            />

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <HmButton variant="primary" loading={syncing} onClick={triggerSync}>
                {isZh ? "发起多端流转" : "Start Handoff"}
              </HmButton>
              <HmButton variant="soft">{isZh ? "添加万能卡片" : "Pin Widget"}</HmButton>
              <HmButton variant="outline">{isZh ? "设备详情" : "Details"}</HmButton>
              <HmButton variant="ghost" size="sm">
                <HmIcon icon={RefreshCw} size="xs" />
                {isZh ? "刷新发现" : "Scan"}
              </HmButton>
              <HmButton variant="danger" size="sm">
                {isZh ? "断开连接" : "Disconnect"}
              </HmButton>
              <HmButton variant="primary" disabled size="sm">
                {isZh ? "不可用" : "Disabled"}
              </HmButton>
            </div>
          </HmCard>

          <HmCard className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                {isZh ? "控制中心竖向滑块" : "Control Center Vertical Sliders"}
              </h2>
              <HmBadge tone="neutral">{isZh ? "拖拽或方向键" : "Drag / Keys"}</HmBadge>
            </div>

            <div className="flex items-center justify-around gap-4 py-1">
              <HmVerticalSlider
                value={brightness}
                onChange={setBrightness}
                label={isZh ? "屏幕亮度" : "Brightness"}
                icon={Sun}
              />
              <HmVerticalSlider
                value={volume}
                onChange={setVolume}
                label={isZh ? "媒体音量" : "Volume"}
                icon={Volume2}
                accent
              />
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  aria-pressed={wifiOn}
                  onClick={() => setWifiOn((v) => !v)}
                  className="hm-control flex h-17 w-17 cursor-pointer flex-col items-center justify-center gap-1 focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--hm-radius-lg)",
                    backgroundColor: wifiOn ? "var(--hm-primary)" : "var(--hm-bg-subtle)",
                    color: wifiOn ? "var(--hm-primary-fg)" : "var(--hm-ink)",
                  }}
                >
                  <HmIcon icon={Wifi} size="md" />
                  <span className="text-[10.5px] font-medium">WLAN</span>
                </button>
                <button
                  type="button"
                  aria-pressed={btOn}
                  onClick={() => setBtOn((v) => !v)}
                  className="hm-control flex h-17 w-17 cursor-pointer flex-col items-center justify-center gap-1 focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--hm-radius-lg)",
                    backgroundColor: btOn ? "var(--hm-primary)" : "var(--hm-bg-subtle)",
                    color: btOn ? "var(--hm-primary-fg)" : "var(--hm-ink)",
                  }}
                >
                  <HmIcon icon={Bluetooth} size="md" />
                  <span className="text-[10.5px] font-medium">{isZh ? "蓝牙" : "BT"}</span>
                </button>
              </div>
            </div>
          </HmCard>
        </div>

        {/* 3. Service Widgets (万能卡片) 2x2 / 2x4 */}
        <section className="space-y-3">
          <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
            {isZh ? "万能卡片网格（2x2 / 2x4）" : "Service Widgets Grid (2x2 / 2x4)"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <HmServiceWidget
              span="2x2"
              badge={isZh ? "2x2 天气" : "2x2 Weather"}
              title={isZh ? "深圳 · 南山区" : "Shenzhen · Nanshan"}
              subtitle={isZh ? "晴间多云 · 空气优 · 紫外线中等" : "Partly sunny · AQI 26 · Mild breeze"}
              metric="24°C"
              icon={CloudSun}
            />
            <HmServiceWidget
              span="2x4"
              badge={isZh ? "2x4 超级终端" : "2x4 Super Device"}
              title={isZh ? "三端协同工作流运行中" : "3-Device Workspace Active"}
              subtitle={
                isZh
                  ? "Mate 70 Pro 已无缝键鼠共享至 MateBook X Pro 与 MatePad Pro，跨端剪贴板实时同步。"
                  : "Keyboard, pointer, and clipboard synced across Mate 70 Pro, MateBook X Pro, and MatePad Pro."
              }
              metric="180 MB/s"
              icon={Laptop}
              actionLabel={isZh ? "管理流转" : "Manage"}
            />
          </div>
        </section>

        {/* 4. Form Controls, Switches & Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <HmCard className="space-y-4">
            <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
              {isZh ? "表单校验与焦点状态" : "Validated Inputs & Focus Rings"}
            </h2>
            <HmTextField
              id="hm-prim-device"
              label={isZh ? "本机设备名称" : "Device Display Name"}
              value={deviceAlias}
              onChange={(e) => setDeviceAlias(e.target.value)}
              hint={isZh ? "在附近超级终端扫描环中展示" : "Visible inside nearby Super Device rings"}
              prefix={<HmIcon icon={Smartphone} size="xs" />}
            />
            <HmTextField
              id="hm-prim-pin"
              label={isZh ? "分布式配对码" : "Distributed Pairing Code"}
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              error={pinError}
              placeholder="000000"
              suffix={
                <span className="hm-tabular font-mono text-[11.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                  {pinCode.length}/6
                </span>
              }
            />
          </HmCard>

          <HmCard className="space-y-4">
            <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
              {isZh ? "开关与骨架加载占位" : "Switches & Loading Placeholders"}
            </h2>
            <HmSwitch
              checked={handoff}
              onChange={setHandoff}
              label={isZh ? "应用接续与跨端剪贴板" : "App Continuity & Shared Clipboard"}
              description={
                isZh
                  ? "靠近同账号平板或电脑时自动推荐接续当前阅读与编辑进度"
                  : "Suggest task handoff automatically when approaching your tablet or laptop"
              }
            />
            <div
              className="space-y-2.5 border-t pt-4"
              style={{ borderColor: "var(--hm-border)" }}
            >
              <div className="flex items-center justify-between text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                <span>{isZh ? "已连接设备状态预览" : "Connected Device Badges"}</span>
                <span className="inline-flex items-center gap-1" style={{ color: "var(--hm-success-ink)" }}>
                  <HmIcon icon={Check} size="xs" />
                  {isZh ? "在线" : "Online"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <HmBadge tone="brand">
                  <HmIcon icon={Tablet} size="xs" />
                  MatePad Pro
                </HmBadge>
                <HmBadge tone="neutral">
                  <HmIcon icon={Headphones} size="xs" />
                  FreeBuds Studio
                </HmBadge>
                <HmBadge tone="warning">{isZh ? "低电量 18%" : "Battery 18%"}</HmBadge>
              </div>
              <div className="space-y-2 pt-2">
                <HmSkeleton className="h-3.5 w-3/4" />
                <HmSkeleton className="h-3.5 w-1/2" />
              </div>
            </div>
          </HmCard>
        </div>
      </div>
    </div>
  );
}
