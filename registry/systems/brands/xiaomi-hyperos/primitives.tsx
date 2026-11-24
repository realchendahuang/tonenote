import {
  AlertCircle,
  Bluetooth,
  Car,
  Check,
  Power,
  RefreshCw,
  Smartphone,
  Speaker,
  Thermometer,
  Wifi,
  Wind,
} from "lucide-react";
import * as React from "react";

/**
 * Rounded squircle contour geometric emblem in Xiaomi Orange.
 */
export function HyperSquircleMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2.5" y="2.5" width="23" height="23" rx="8" fill="var(--mi-brand-orange)" />
      <path
        d="M8.5 18.5V12C8.5 10.3 9.8 9 11.5 9H16.5C18.2 9 19.5 10.3 19.5 12V18.5"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="17.2" r="1.8" fill="#ffffff" />
    </svg>
  );
}

export type MiIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<MiIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 22,
};

const ICON_STROKE: Record<MiIconSize, number> = {
  xs: 1.85,
  sm: 1.75,
  md: 1.75,
  lg: 1.7,
};

export function MiIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MiIconSize;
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

export function MiSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`mi-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.9" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function MiSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`mi-skeleton ${className}`}
      style={{ borderRadius: "var(--mi-radius-xs)" }}
      aria-hidden="true"
    />
  );
}

export type MiButtonVariant = "primary" | "blue" | "soft" | "outline" | "ghost" | "danger";

export function MiButton({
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
  variant?: MiButtonVariant;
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
          backgroundColor: "var(--mi-primary)",
          color: "var(--mi-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "blue"
        ? {
            backgroundColor: "var(--mi-blue)",
            color: "var(--mi-blue-fg)",
            border: "1px solid transparent",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--mi-primary-soft)",
              color: "var(--mi-primary-text)",
              border: "1px solid var(--mi-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--mi-bg-surface)",
                color: "var(--mi-ink)",
                border: "1px solid var(--mi-border-strong)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--mi-danger-soft)",
                  color: "var(--mi-danger-ink)",
                  border: "1px solid var(--mi-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--mi-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`mi-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-92"
      } ${className}`}
      style={{
        fontFamily: "var(--mi-font-sans)",
        borderRadius: pill ? "var(--mi-radius-pill)" : "var(--mi-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <MiSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

export type MiBadgeTone = "neutral" | "orange" | "blue" | "success" | "warning" | "danger";

export function MiBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: MiBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "orange"
      ? {
          backgroundColor: "var(--mi-primary-soft)",
          color: "var(--mi-primary-text)",
          border: "1px solid var(--mi-primary-border)",
        }
      : tone === "blue"
        ? {
            backgroundColor: "var(--mi-blue-soft)",
            color: "var(--mi-blue-text)",
            border: "1px solid var(--mi-blue-border)",
          }
        : tone === "success"
          ? {
              backgroundColor: "var(--mi-success-soft)",
              color: "var(--mi-success-ink)",
              border: "1px solid transparent",
            }
          : tone === "warning"
            ? {
                backgroundColor: "var(--mi-warning-soft)",
                color: "var(--mi-warning-ink)",
                border: "1px solid transparent",
              }
            : tone === "danger"
              ? {
                  backgroundColor: "var(--mi-danger-soft)",
                  color: "var(--mi-danger-ink)",
                  border: "1px solid var(--mi-border-danger)",
                }
              : {
                  backgroundColor: "var(--mi-bg-subtle)",
                  color: "var(--mi-ink-secondary)",
                  border: "1px solid var(--mi-border-subtle)",
                };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--mi-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

/**
 * 22px Alive frosted card surface.
 */
export function MiCard({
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
      className={`p-5 ${glass ? "mi-glass" : ""} ${className}`}
      style={{
        backgroundColor: glass
          ? "var(--mi-bg-glass)"
          : elevated
            ? "var(--mi-bg-elevated)"
            : "var(--mi-bg-surface)",
        border: "1px solid var(--mi-border)",
        borderRadius: "var(--mi-radius-card)",
        boxShadow: elevated ? "var(--mi-shadow-float)" : "var(--mi-shadow-card)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Signature HyperOS Alive Control Center frosted tile.
 */
export function MiControlTile({
  active,
  onClick,
  icon,
  label,
  sublabel,
  accent = "blue",
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  sublabel?: string;
  accent?: "blue" | "orange";
}) {
  const activeBg = accent === "orange" ? "var(--mi-primary)" : "var(--mi-blue)";
  const activeFg = accent === "orange" ? "var(--mi-primary-fg)" : "var(--mi-blue-fg)";

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="mi-control mi-glass flex cursor-pointer items-center gap-3 p-3.5 text-left focus-visible:outline-none"
      style={{
        borderRadius: "var(--mi-radius-md)",
        backgroundColor: active ? activeBg : "var(--mi-bg-glass)",
        color: active ? activeFg : "var(--mi-ink)",
        border: `1px solid ${active ? "transparent" : "var(--mi-border)"}`,
        boxShadow: active ? "var(--mi-shadow-float)" : "var(--mi-shadow-card)",
      }}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: active ? "rgba(255,255,255,0.18)" : "var(--mi-bg-subtle)",
          color: active ? activeFg : "var(--mi-ink)",
        }}
      >
        <MiIcon icon={icon} size="md" />
      </span>
      <div className="min-w-0">
        <div className="truncate text-[13px] font-semibold">{label}</div>
        {sublabel ? (
          <div className="truncate text-[11.5px]" style={{ opacity: active ? 0.85 : 0.7 }}>
            {sublabel}
          </div>
        ) : null}
      </div>
    </button>
  );
}

/**
 * Signature HyperConnect (澎湃智联) Human x Car x Home device card.
 */
export function MiDeviceCard({
  name,
  category,
  status,
  metric,
  active,
  accent = "blue",
  icon,
  onToggle,
  children,
}: {
  name: string;
  category: string;
  status: string;
  metric: string;
  active: boolean;
  accent?: "orange" | "blue";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  onToggle: () => void;
  children?: React.ReactNode;
}) {
  const accentSoft = accent === "orange" ? "var(--mi-primary-soft)" : "var(--mi-blue-soft)";
  const accentText = accent === "orange" ? "var(--mi-primary-text)" : "var(--mi-blue-text)";
  const accentBorder = accent === "orange" ? "var(--mi-primary-border)" : "var(--mi-blue-border)";
  const accentSolid = accent === "orange" ? "var(--mi-primary)" : "var(--mi-blue)";
  const accentFg = accent === "orange" ? "var(--mi-primary-fg)" : "var(--mi-blue-fg)";

  return (
    <div
      className="flex flex-col justify-between gap-4 p-5 transition-shadow duration-200"
      style={{
        backgroundColor: "var(--mi-bg-surface)",
        borderRadius: "var(--mi-radius-card)",
        border: `1.5px solid ${active ? accentBorder : "var(--mi-border)"}`,
        boxShadow: active ? "var(--mi-shadow-float)" : "var(--mi-shadow-card)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center"
            style={{
              borderRadius: "var(--mi-radius-md)",
              backgroundColor: active ? accentSoft : "var(--mi-bg-subtle)",
              color: active ? accentText : "var(--mi-ink-secondary)",
            }}
          >
            <MiIcon icon={icon} size="lg" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-[15px] font-semibold" style={{ color: "var(--mi-ink)" }}>
              {name}
            </div>
            <div className="truncate text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
              {category} · {status}
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-pressed={active}
          aria-label={name}
          onClick={onToggle}
          className="mi-control flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
          style={{
            backgroundColor: active ? accentSolid : "var(--mi-bg-subtle)",
            color: active ? accentFg : "var(--mi-ink-secondary)",
          }}
        >
          <MiIcon icon={Power} size="sm" />
        </button>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div
          className="mi-tabular font-mono text-[20px] font-bold tracking-[-0.02em]"
          style={{ color: active ? accentText : "var(--mi-ink-muted)" }}
        >
          {metric}
        </div>
        {children}
      </div>
    </div>
  );
}

export function MiSwitch({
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
        <div className="text-[14px] font-medium" style={{ color: "var(--mi-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.45]" style={{ color: "var(--mi-ink-muted)" }}>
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
        className={`mi-control relative inline-flex h-6.5 w-11 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--mi-radius-pill)",
          backgroundColor: checked ? "var(--mi-blue)" : "var(--mi-border-strong)",
        }}
      >
        <span
          className="block h-5.5 w-5.5 transition-transform duration-150"
          style={{
            borderRadius: "var(--mi-radius-pill)",
            backgroundColor: "var(--mi-blue-fg)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function MiTextField({
  id,
  label,
  hint,
  error,
  pill = true,
  prefix,
  suffix,
  className = "",
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  pill?: boolean;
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
          style={{ color: "var(--mi-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`mi-focus-ring flex items-center gap-2 px-4 ${
          hasError ? "mi-input-error" : ""
        }`}
        style={{
          borderRadius: pill ? "var(--mi-radius-pill)" : "var(--mi-radius-sm)",
          backgroundColor: "var(--mi-bg-subtle)",
          border: `1px solid ${hasError ? "var(--mi-danger)" : "var(--mi-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13.5px] font-medium"
            style={{ color: "var(--mi-ink-secondary)" }}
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
            fontFamily: "var(--mi-font-sans)",
            color: "var(--mi-ink)",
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
          style={{ color: "var(--mi-danger-ink)" }}
        >
          <MiIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function XiaomiHyperOSPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [wifiOn, setWifiOn] = React.useState(true);
  const [btOn, setBtOn] = React.useState(true);
  const [carLink, setCarLink] = React.useState(true);
  const [acOn, setAcOn] = React.useState(true);
  const [su7Pre, setSu7Pre] = React.useState(true);
  const [aliveBlur, setAliveBlur] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [miAccount, setMiAccount] = React.useState("1391088");
  const accountErr =
    miAccount.length > 0 && miAccount.length < 11
      ? isZh
        ? "请输入完整的 11 位小米账号手机号"
        : "Enter a full 11-digit mobile number"
      : undefined;

  const triggerSync = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div
      className="mi-alive-bg min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--mi-ink)",
        fontFamily: "var(--mi-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--mi-border)" }}
        >
          <div className="flex items-center gap-3.5">
            <HyperSquircleMark className="h-11 w-11" />
            <div>
              <h1
                className="text-[21px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
              >
                {isZh ? "小米 HyperOS 核心原语" : "Xiaomi HyperOS Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--mi-ink-muted)" }}>
                {isZh
                  ? "小米橙与澎湃蓝双色阶、22px 灵动磨砂卡片、控制中心磁贴与人车家智联设备卡"
                  : "Xiaomi Orange & HyperOS Blue scales, 22px frosted cards, Alive Control tiles, and HyperConnect cards"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MiBadge tone="orange">Xiaomi Orange</MiBadge>
            <MiBadge tone="blue">HyperOS Blue</MiBadge>
            <MiBadge tone="success">{isZh ? "澎湃智联就绪" : "HyperConnect"}</MiBadge>
          </div>
        </header>

        {/* 1. Palette Swatches */}
        <section className="space-y-3">
          <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
            {isZh ? "灵动表面阶梯与双品牌强调色" : "Alive Surface Ladder & Dual Accents"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: isZh ? "画布底色" : "Canvas", token: "--mi-bg-canvas", hex: "#F5F6F8 / #0A0A0C" },
              { name: isZh ? "磨砂卡片" : "Surface", token: "--mi-bg-surface", hex: "#FFFFFF / #1C1C1E" },
              { name: isZh ? "抬升层" : "Elevated", token: "--mi-bg-elevated", hex: "#FFFFFF / #2E2E2E" },
              { name: isZh ? "小米橙主色" : "Primary", token: "--mi-primary", hex: "#E05A00" },
              { name: isZh ? "品牌高光橙" : "Brand Glow", token: "--mi-brand-orange", hex: "#FF6900" },
              { name: isZh ? "澎湃蓝" : "System Blue", token: "--mi-blue", hex: "#2B73FF / #3482FF" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden"
                style={{
                  borderRadius: "var(--mi-radius-md)",
                  backgroundColor: "var(--mi-bg-surface)",
                  border: "1px solid var(--mi-border)",
                  boxShadow: "var(--mi-shadow-card)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.token})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="mi-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--mi-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Alive Control Center Tiles + Buttons */}
        <div className="grid gap-5 lg:grid-cols-12">
          <MiCard glass className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                {isZh ? "灵动控制中心磨砂磁贴" : "Alive Control Center Tiles"}
              </h2>
              <MiBadge tone="blue">{isZh ? "点击切换态" : "Interactive"}</MiBadge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <MiControlTile
                active={wifiOn}
                onClick={() => setWifiOn((v) => !v)}
                icon={Wifi}
                label="WLAN"
                sublabel={wifiOn ? "Mi-Home 6G" : isZh ? "已关闭" : "Off"}
              />
              <MiControlTile
                active={btOn}
                onClick={() => setBtOn((v) => !v)}
                icon={Bluetooth}
                label={isZh ? "蓝牙" : "Bluetooth"}
                sublabel={btOn ? "Buds 5 Pro" : isZh ? "未连接" : "Idle"}
              />
              <MiControlTile
                active={carLink}
                onClick={() => setCarLink((v) => !v)}
                icon={Car}
                label={isZh ? "人车互联" : "CarWith"}
                sublabel={carLink ? "SU7 Max" : isZh ? "待唤醒" : "Standby"}
                accent="orange"
              />
              <MiControlTile
                active={acOn}
                onClick={() => setAcOn((v) => !v)}
                icon={Wind}
                label={isZh ? "新风净化" : "Fresh Air"}
                sublabel={acOn ? "22.5°C" : isZh ? "已待机" : "Paused"}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <MiButton variant="primary" loading={loading} onClick={triggerSync}>
                {isZh ? "一键回家场景" : "Arrive Home"}
              </MiButton>
              <MiButton variant="blue">{isZh ? "连接设备" : "Connect"}</MiButton>
              <MiButton variant="soft">{isZh ? "锁屏样式" : "Lockscreen"}</MiButton>
              <MiButton variant="outline">{isZh ? "设备详情" : "Details"}</MiButton>
              <MiButton variant="ghost" size="sm">
                <MiIcon icon={RefreshCw} size="xs" />
                {isZh ? "刷新" : "Sync"}
              </MiButton>
              <MiButton variant="danger" size="sm">
                {isZh ? "解绑" : "Unlink"}
              </MiButton>
            </div>
          </MiCard>

          <div className="grid gap-4 lg:col-span-6">
            <MiDeviceCard
              name="Xiaomi SU7 Max"
              category={isZh ? "智能座舱" : "Smart EV"}
              status={su7Pre ? (isZh ? "极速备车中" : "Pre-conditioning") : isZh ? "已驻车" : "Parked"}
              metric="688 km"
              active={su7Pre}
              accent="orange"
              icon={Car}
              onToggle={() => setSu7Pre((v) => !v)}
            >
              <MiBadge tone="orange">22°C · 92%</MiBadge>
            </MiDeviceCard>

            <MiDeviceCard
              name={isZh ? "米家巨省电空调 Pro" : "Mijia Smart AC Pro"}
              category={isZh ? "客厅环境" : "Living Room"}
              status={acOn ? (isZh ? "柔风制冷" : "Soft Cool") : isZh ? "已关闭" : "Standby"}
              metric="24.0°C"
              active={acOn}
              accent="blue"
              icon={Thermometer}
              onToggle={() => setAcOn((v) => !v)}
            >
              <MiBadge tone="blue">{isZh ? "湿度 48%" : "RH 48%"}</MiBadge>
            </MiDeviceCard>
          </div>
        </div>

        {/* 3. Pill Auth Input, Switches & Badges */}
        <div className="grid gap-5 lg:grid-cols-2">
          <MiCard className="space-y-4">
            <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
              {isZh ? "胶囊表单与校验状态" : "Pill Inputs & Live Validation"}
            </h2>
            <MiTextField
              id="mi-prim-phone"
              label={isZh ? "小米账号手机号" : "Xiaomi Account Phone"}
              prefix="+86"
              value={miAccount}
              onChange={(e) => setMiAccount(e.target.value)}
              error={accountErr}
              placeholder="13900000000"
            />
            <MiTextField
              id="mi-prim-hub"
              label={isZh ? "家庭中枢名称" : "Home Hub Name"}
              defaultValue={isZh ? "朝阳公园 · 全屋智联" : "Living Studio · HyperHub"}
              hint={isZh ? "将同步至手机、平板与 SU7 车机控车卡片" : "Synced across phone, tablet, and SU7 cockpit"}
              prefix={<MiIcon icon={Smartphone} size="xs" />}
            />
          </MiCard>

          <MiCard className="space-y-4">
            <h2 className="text-[14.5px] font-semibold" style={{ color: "var(--mi-ink)" }}>
              {isZh ? "系统开关与状态徽章" : "System Switches & Badges"}
            </h2>
            <MiSwitch
              checked={aliveBlur}
              onChange={setAliveBlur}
              label={isZh ? "高级材质实时高斯模糊" : "Alive Real-Time Glass Blur"}
              description={
                isZh
                  ? "在控制中心与小爱浮窗启用物理景深混色与动态高光"
                  : "Enable depth-aware frosted layers across Control Center and XiaoAi"
              }
            />
            <div className="space-y-3 border-t pt-4" style={{ borderColor: "var(--mi-border)" }}>
              <div className="flex flex-wrap gap-2">
                <MiBadge tone="success">
                  <MiIcon icon={Check} size="xs" />
                  {isZh ? "妙享桌面在线" : "Mi Share Ready"}
                </MiBadge>
                <MiBadge tone="neutral">
                  <MiIcon icon={Speaker} size="xs" />
                  Sound Pro
                </MiBadge>
                <MiBadge tone="warning">{isZh ? "固件更新可用" : "OTA Ready"}</MiBadge>
              </div>
              <div className="space-y-2 pt-1">
                <MiSkeleton className="h-3.5 w-3/4" />
                <MiSkeleton className="h-3.5 w-1/2" />
              </div>
            </div>
          </MiCard>
        </div>
      </div>
    </div>
  );
}
