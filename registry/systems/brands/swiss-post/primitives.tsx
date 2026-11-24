import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  Package,
  Play,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Truck,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Helvetia Parcel directional emblem (zero Swiss Post cross or PostHorn trademarks).
 */
export function HelvetiaParcelMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="2" fill="var(--swp-yellow)" />
      <path d="M7 11.5H20.5L16.5 7.5H21L26 12.5L21 17.5H16.5L20.5 13.5H7V11.5Z" fill="#050505" />
      <rect x="7" y="20.5" width="18" height="4" fill="#050505" />
    </svg>
  );
}

export type SwpIconSize = "xs" | "sm" | "md" | "lg";

const SWP_ICON_SPECS: Record<SwpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.85 },
};

export function SwpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SwpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SWP_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SwpSpinner({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`swp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function SwpSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--swp-radius-xs)" }}
      className={`swp-skeleton ${className}`}
    />
  );
}

export interface SwpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "black" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Swiss Post Sharp 2px Signage Button.
 * Strictly pairs jet black (#050505) on Swiss Signal Yellow (#ffcc00) at 13.4:1 AAA contrast.
 */
export function SwpButton({
  variant = "yellow",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: SwpButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[48px] px-6 py-2.5 text-[15px] gap-2"
        : "min-h-[42px] px-4.5 py-2 text-sm gap-2";

  const styleMap: Record<NonNullable<SwpButtonProps["variant"]>, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--swp-yellow)",
      color: "var(--swp-ink-on-yellow)",
      borderColor: "var(--swp-yellow)",
    },
    black: {
      backgroundColor: "var(--swp-black)",
      color: "var(--swp-ink-on-black)",
      borderColor: "var(--swp-black)",
    },
    outline: {
      backgroundColor: "var(--swp-bg-card)",
      color: "var(--swp-ink)",
      borderColor: "var(--swp-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--swp-ink)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--swp-danger-soft)",
      color: "var(--swp-danger-ink)",
      borderColor: "var(--swp-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--swp-radius-sm)",
        fontFamily: "var(--swp-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "swp-snap inline-flex min-w-0 cursor-pointer select-none items-center justify-center border-2 font-extrabold tracking-[-0.01em] whitespace-nowrap",
        variant === "yellow" ? "hover:brightness-95 active:brightness-90" : "",
        variant === "black" ? "hover:opacity-90" : "",
        variant === "outline" ? "hover:bg-[var(--swp-bg-subtle)]" : "",
        variant === "ghost" ? "hover:bg-[var(--swp-bg-hover)]" : "",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SwpSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface SwpTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function SwpTextField({
  id,
  label,
  hint,
  error,
  disabled,
  className = "",
  ...props
}: SwpTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--swp-ink)" }}
        className="block text-xs font-extrabold"
      >
        {label}
      </label>
      <input
        id={id}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: disabled ? "var(--swp-bg-subtle)" : "var(--swp-bg-card)",
          borderColor: error ? "var(--swp-danger)" : "var(--swp-border-strong)",
          borderRadius: "var(--swp-radius-sm)",
          color: "var(--swp-ink)",
          fontFamily: "var(--swp-font-sans)",
        }}
        className={`swp-snap min-h-[42px] w-full border-2 px-3.5 py-2 text-sm font-semibold outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
          error ? "swp-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{
            color: "var(--swp-danger-ink)",
            backgroundColor: "var(--swp-danger-soft)",
            borderColor: "var(--swp-danger)",
            borderRadius: "var(--swp-radius-xs)",
          }}
          className="flex items-start gap-1.5 border-l-4 px-2.5 py-1.5 text-xs font-bold"
        >
          <SwpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{ color: "var(--swp-ink-muted)" }}
          className="text-[11px] font-medium"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type SwpBadgeTone =
  | "yellow"
  | "black"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

const SWP_BADGE_MAP: Record<SwpBadgeTone, { bg: string; color: string; dot: string }> = {
  yellow: {
    bg: "var(--swp-yellow)",
    color: "var(--swp-ink-on-yellow)",
    dot: "var(--swp-ink-on-yellow)",
  },
  black: {
    bg: "var(--swp-black)",
    color: "var(--swp-ink-on-black)",
    dot: "var(--swp-yellow)",
  },
  success: {
    bg: "var(--swp-success-soft)",
    color: "var(--swp-success-ink)",
    dot: "var(--swp-success)",
  },
  warning: {
    bg: "var(--swp-warning-soft)",
    color: "var(--swp-warning-ink)",
    dot: "var(--swp-warning)",
  },
  error: {
    bg: "var(--swp-danger-soft)",
    color: "var(--swp-danger-ink)",
    dot: "var(--swp-danger)",
  },
  info: {
    bg: "var(--swp-info-soft)",
    color: "var(--swp-info-ink)",
    dot: "var(--swp-info)",
  },
  neutral: {
    bg: "var(--swp-bg-muted)",
    color: "var(--swp-ink-secondary)",
    dot: "var(--swp-ink-muted)",
  },
};

export function SwpBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: SwpBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = SWP_BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--swp-radius-xs)",
        fontFamily: "var(--swp-font-mono)",
      }}
      className="inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 text-[11px] font-bold tracking-[0.02em] whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "swp-beacon" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function SwpCard({
  subtle = false,
  accentTop = false,
  elevated = false,
  className = "",
  children,
}: {
  subtle?: boolean;
  accentTop?: boolean;
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: subtle ? "var(--swp-bg-subtle)" : "var(--swp-bg-card)",
        borderColor: "var(--swp-border)",
        borderTopColor: accentTop ? "var(--swp-yellow)" : "var(--swp-border)",
        borderTopWidth: accentTop ? "4px" : "1px",
        borderRadius: "var(--swp-radius-sm)",
        boxShadow: elevated ? "var(--swp-shadow-elevated)" : "var(--swp-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function SwpSwitch({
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
        backgroundColor: checked ? "var(--swp-yellow)" : "var(--swp-bg-muted)",
        borderColor: checked ? "var(--swp-border-strong)" : "var(--swp-border)",
        borderRadius: "var(--swp-radius-sm)",
      }}
      className="swp-snap inline-flex h-7 w-12 shrink-0 cursor-pointer items-center border-2 p-0.5 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--swp-ink-on-yellow)" : "var(--swp-ink-muted)",
          borderRadius: "1px",
        }}
        className={`block h-5 w-5 transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function SwpNotice({
  tone = "info",
  title,
  children,
}: {
  tone?: "yellow" | "info" | "success" | "warning" | "error";
  title: string;
  children?: React.ReactNode;
}) {
  const map = {
    yellow: {
      bg: "var(--swp-yellow)",
      border: "#050505",
      titleColor: "#050505",
      bodyColor: "#292824",
      icon: Package,
    },
    info: {
      bg: "var(--swp-info-soft)",
      border: "var(--swp-info)",
      titleColor: "var(--swp-info-ink)",
      bodyColor: "var(--swp-ink)",
      icon: Info,
    },
    success: {
      bg: "var(--swp-success-soft)",
      border: "var(--swp-success)",
      titleColor: "var(--swp-success-ink)",
      bodyColor: "var(--swp-ink)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--swp-warning-soft)",
      border: "var(--swp-warning)",
      titleColor: "var(--swp-warning-ink)",
      bodyColor: "var(--swp-ink)",
      icon: AlertTriangle,
    },
    error: {
      bg: "var(--swp-danger-soft)",
      border: "var(--swp-danger)",
      titleColor: "var(--swp-danger-ink)",
      bodyColor: "var(--swp-ink)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        borderRadius: "var(--swp-radius-sm)",
      }}
      className="min-w-0 border-l-4 p-3.5"
    >
      <div className="flex items-start gap-2.5">
        <span style={{ color: map.titleColor }} className="mt-0.5 shrink-0">
          <SwpIcon icon={map.icon} size="sm" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: map.titleColor }} className="text-xs font-extrabold">
            {title}
          </div>
          {children ? (
            <div style={{ color: map.bodyColor }} className="text-xs leading-relaxed">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export interface SwpLockerSite {
  id: string;
  code: string;
  city: { zh: string; en: string };
  station: { zh: string; en: string };
  postal: string;
  distance: string;
  slots: { S: number; M: number; L: number };
}

export const SWP_LOCKERS: SwpLockerSite[] = [
  {
    id: "zh-hb",
    code: "MB-8001-A",
    city: { zh: "苏黎世", en: "Zürich" },
    station: { zh: "Zürich HB 主站北翼自提柜", en: "Zürich HB Main Concourse North" },
    postal: "CH-8001",
    distance: "120 m",
    slots: { S: 9, M: 5, L: 2 },
  },
  {
    id: "be-bhf",
    code: "MB-3011-B",
    city: { zh: "伯尔尼", en: "Bern" },
    station: { zh: "Bern Bahnhof 广场 24/7 自提点", en: "Bern Bahnhof Plaza 24/7 Locker" },
    postal: "CH-3011",
    distance: "340 m",
    slots: { S: 14, M: 7, L: 4 },
  },
  {
    id: "bs-sbb",
    code: "MB-4051-C",
    city: { zh: "巴塞尔", en: "Basel" },
    station: { zh: "Basel SBB 跨境邮局自提柜", en: "Basel SBB Cross-Border Locker" },
    postal: "CH-4051",
    distance: "480 m",
    slots: { S: 6, M: 3, L: 0 },
  },
  {
    id: "ge-cor",
    code: "MB-1201-G",
    city: { zh: "日内瓦", en: "Genève" },
    station: { zh: "Genève Cornavin 车站东侧柜", en: "Genève Cornavin East Terminal" },
    postal: "CH-1201",
    distance: "610 m",
    slots: { S: 11, M: 4, L: 3 },
  },
];

export type SwpZone = "domestic" | "eu" | "intl";
export type SwpWeightTier = "2kg" | "10kg" | "30kg";

export function computeSwpTariff(
  zone: SwpZone,
  tier: SwpWeightTier,
  priority: boolean,
  declaredChf: number
) {
  const baseTable: Record<SwpZone, Record<SwpWeightTier, number>> = {
    domestic: { "2kg": 8.5, "10kg": 11.5, "30kg": 20.5 },
    eu: { "2kg": 24.0, "10kg": 38.0, "30kg": 62.0 },
    intl: { "2kg": 36.0, "10kg": 58.0, "30kg": 96.0 },
  };
  const basePostage = baseTable[zone][tier];
  const priorityAddon = priority ? (zone === "domestic" ? 2.0 : 12.0) : 0;
  const safeValue = Number.isFinite(declaredChf) && declaredChf > 0 ? declaredChf : 0;
  const customsClearance = zone === "domestic" ? 0 : safeValue > 65 ? 16.0 : 0;
  const vatChf = zone === "domestic" ? 0 : safeValue > 65 ? safeValue * 0.081 : 0;
  const totalChf = basePostage + priorityAddon + customsClearance + vatChf;
  const etaDays =
    zone === "domestic"
      ? priority
        ? "1"
        : "2"
      : zone === "eu"
        ? priority
          ? "2–3"
          : "4–5"
        : priority
          ? "4–6"
          : "7–10";

  return {
    basePostage,
    priorityAddon,
    customsClearance,
    vatChf,
    totalChf,
    etaDays,
  };
}

export default function SwissPostPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [trackingCode, setTrackingCode] = React.useState("HP-99.40-ERR");
  const [zone, setZone] = React.useState<SwpZone>("eu");
  const [priority, setPriority] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);
  const [motionOn, setMotionOn] = React.useState(true);

  const trackingError =
    trackingCode.trim().length === 0
      ? isZh
        ? "请输入 Helvetia Parcel 运单号（格式：HP-99.40.8214.03）。"
        : "Enter a Helvetia Parcel consignment code (format: HP-99.40.8214.03)."
      : !/^HP-\d{2}\.\d{2}\.\d{4}\.\d{2}$/.test(trackingCode.trim())
        ? isZh
          ? "运单格式无效：需为 HP-XX.XX.XXXX.XX（例：HP-99.40.8214.03）。"
          : "Invalid format: expected HP-XX.XX.XXXX.XX (e.g. HP-99.40.8214.03)."
        : null;

  const tariff = computeSwpTariff(zone, "2kg", priority, 180);

  const replayMotion = () => {
    setMotionOn(false);
    setMotionRun((n) => n + 1);
    window.setTimeout(() => setMotionOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Iconic Swiss Signal Yellow Signage Hero Band (#ffcc00 + #050505 ONLY) */}
        <section
          style={{ borderRadius: "var(--swp-radius-sm)" }}
          className="swp-signage-band border-2 border-[#050505] p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#050505] px-2.5 py-1 font-mono text-[11px] font-bold text-[#ffcc00]">
                  <Package size={13} strokeWidth={2.2} />
                  <span>
                    {isZh ? "HELVETIA PARCEL · 瑞士亮黄原语" : "HELVETIA PARCEL · SWISS PRIMITIVES"}
                  </span>
                </span>
                <span className="rounded-[2px] border-2 border-[#050505] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#050505]">
                  13.4:1 AAA
                </span>
              </div>
              <h1 className="text-2xl leading-[1.08] font-black tracking-[-0.03em] text-[#050505] sm:text-4xl">
                {isZh
                  ? "信号亮黄 #FFCC00 × 纯黑墨字 #050505 · 2PX 利落包裹系统"
                  : "SIGNAL YELLOW #FFCC00 ON JET BLACK #050505 — 2PX PRECISION"}
              </h1>
              <p className="text-sm leading-relaxed font-medium text-[#292824]">
                {isZh
                  ? "严守 13.4:1 亮黄配纯黑铁律（严禁白字落黄底），搭配 2px 利落包裹卡片、瑞士现代主义导视网格与全 7 态交互边界。"
                  : "Enforces the 13.4:1 jet-black-on-yellow law (never white on yellow), crisp 2px parcel cards, modernist Swiss signage grids, and full 7-state boundaries."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-extrabold text-[#050505]">
              <span className="rounded-[2px] bg-[#050505] px-3 py-1.5 text-[#ffcc00]">
                #FFCC00 / #050505
              </span>
              <span className="rounded-[2px] border-2 border-[#050505] px-3 py-1.5">
                RADIUS 2PX
              </span>
            </div>
          </div>
        </section>

        {/* 1. Button Matrix & Contrast Law + Mini Tariff Probe */}
        <section className="grid gap-5 lg:grid-cols-12">
          <SwpCard accentTop className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-black tracking-[-0.02em]">
                {isZh ? "1. 2px 锐角按钮矩阵与状态徽标" : "1. Sharp 2px Buttons & Status Badges"}
              </h2>
              <SwpBadge tone="yellow" dot>
                {isZh ? "严禁白字落黄底" : "NEVER WHITE ON YELLOW"}
              </SwpBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <SwpButton variant="yellow">
                <SwpIcon icon={ScanLine} size="xs" />
                <span>{isZh ? "追踪包裹运单" : "Track Parcel"}</span>
              </SwpButton>
              <SwpButton variant="black">
                <SwpIcon icon={Box} size="xs" />
                <span>{isZh ? "预订 24/7 自提柜" : "Reserve Locker"}</span>
              </SwpButton>
              <SwpButton variant="outline">
                <SwpIcon icon={ArrowRight} size="xs" />
                <span>{isZh ? "测算清关关税" : "Customs Tariff"}</span>
              </SwpButton>
              <SwpButton variant="ghost">{isZh ? "网点列表" : "Branches"}</SwpButton>
              <SwpButton variant="danger" size="sm">
                {isZh ? "申报破损" : "Report Issue"}
              </SwpButton>
            </div>

            <div
              style={{ borderColor: "var(--swp-border-subtle)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-4"
            >
              <SwpBadge tone="yellow" dot pulse>
                {isZh ? "派送中 IN TRANSIT" : "IN TRANSIT"}
              </SwpBadge>
              <SwpBadge tone="black">PRIORITY</SwpBadge>
              <SwpBadge tone="success" dot>
                {isZh ? "已入自提柜" : "MYBOX READY"}
              </SwpBadge>
              <SwpBadge tone="warning" dot>
                {isZh ? "清关待缴税" : "CUSTOMS HOLD"}
              </SwpBadge>
              <SwpBadge tone="error" dot>
                {isZh ? "地址异常" : "EXCEPTION"}
              </SwpBadge>
            </div>
          </SwpCard>

          <SwpCard subtle className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-black tracking-[-0.02em]">
                {isZh ? "2. 关税速算探针 (CHF)" : "2. Live CHF Tariff Probe"}
              </h2>
              <SwpSwitch
                checked={priority}
                onChange={setPriority}
                ariaLabel={isZh ? "切换次日优先件" : "Toggle priority service"}
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "domestic", zh: "瑞士境内", en: "CH" },
                  { id: "eu", zh: "欧盟 EU", en: "EU" },
                  { id: "intl", zh: "国际直邮", en: "INTL" },
                ] as const
              ).map((z) => {
                const active = zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZone(z.id)}
                    style={{
                      backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-card)",
                      color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                      borderColor: active ? "#050505" : "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="swp-snap cursor-pointer border-2 px-2 py-1.5 text-xs font-extrabold"
                  >
                    {isZh ? z.zh : z.en}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--swp-bg-card)",
                borderColor: "var(--swp-border)",
                borderRadius: "var(--swp-radius-sm)",
              }}
              className="swp-tabular space-y-1.5 border p-3.5 font-mono text-xs"
            >
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-muted)" }}>
                  {isZh ? "基础邮资 (2kg)" : "Base Postage (2kg)"}
                </span>
                <span className="font-bold">CHF {tariff.basePostage.toFixed(2)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-muted)" }}>
                  {isZh ? "8.1% 增值税 + 清关" : "8.1% VAT + Customs"}
                </span>
                <span className="font-bold">
                  CHF {(tariff.vatChf + tariff.customsClearance).toFixed(2)}
                </span>
              </div>
              <div
                style={{ borderColor: "var(--swp-border-strong)" }}
                className="flex justify-between gap-2 border-t-2 pt-2 text-sm font-black"
              >
                <span>{isZh ? "合计 (ETA)" : "TOTAL (ETA)"}</span>
                <span>
                  CHF {tariff.totalChf.toFixed(2)} · {tariff.etaDays}d
                </span>
              </div>
            </div>
          </SwpCard>
        </section>

        {/* 3. 7-State Boundaries: Consignment Validation, Loading & Disabled */}
        <SwpCard className="space-y-5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-black tracking-[-0.02em]">
              {isZh
                ? "3. 全 7 态边界：运单校验、加载骨架屏与禁用态"
                : "3. 7-State Boundaries: Validation, Loading & Disabled"}
            </h2>
            <SwpButton
              variant={simLoading ? "black" : "outline"}
              size="sm"
              onClick={() => setSimLoading((v) => !v)}
            >
              <span>
                {simLoading
                  ? isZh
                    ? "停止扫描同步"
                    : "Stop Sync"
                  : isZh
                    ? "模拟分拣中心同步"
                    : "Simulate Hub Sync"}
              </span>
            </SwpButton>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <SwpButton variant="yellow" loading={simLoading}>
                  <SwpIcon icon={Truck} size="xs" />
                  <span>
                    {simLoading
                      ? isZh
                        ? "同步分拣中心数据…"
                        : "Syncing Härkingen hub…"
                      : isZh
                        ? "刷新运单路由"
                        : "Refresh Scan"}
                  </span>
                </SwpButton>
                <SwpButton variant="outline" disabled>
                  <span>{isZh ? "已封箱禁用" : "Sealed / Disabled"}</span>
                </SwpButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--swp-bg-subtle)",
                  borderColor: "var(--swp-border)",
                  borderRadius: "var(--swp-radius-sm)",
                }}
                className="space-y-2 border p-3.5"
              >
                {simLoading ? (
                  <>
                    <SwpSkeleton className="h-4 w-3/4" />
                    <SwpSkeleton className="h-3.5 w-1/2" />
                  </>
                ) : (
                  <div className="swp-tabular flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <SwpIcon icon={MapPin} size="xs" />
                      <span>Härkingen Hub → CH-8001</span>
                    </span>
                    <span style={{ color: "var(--swp-success-ink)" }}>07:42 CLEARED</span>
                  </div>
                )}
              </div>

              <SwpNotice
                tone="yellow"
                title={isZh ? "24/7 MyBox 邮局自提柜已就绪" : "24/7 MyBox Locker Pickup Ready"}
              >
                {isZh
                  ? "全天候扫描取件码开柜，包裹免费保管 7 天。"
                  : "Scan your QR code anytime 24/7. Parcels are held free for 7 days."}
              </SwpNotice>
            </div>

            <div className="min-w-0">
              <SwpTextField
                id="swp-prim-tracking"
                label={isZh ? "Helvetia Parcel 运单号校验" : "Consignment Code Validation"}
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                placeholder="HP-99.40.8214.03"
                error={trackingError}
                hint={
                  isZh
                    ? "输入合法运单号 HP-99.40.8214.03 即可清除校验报错"
                    : "Enter HP-99.40.8214.03 to clear the inline error alert"
                }
              />
            </div>
          </div>
        </SwpCard>

        {/* 4. Swiss Mechanical Grid Motion Track */}
        <SwpCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black tracking-[-0.02em]">
                {isZh ? "4. 瑞士钟表机械节奏动效赛道" : "4. Swiss Timetable Motion Track"}
              </h2>
              <p style={{ color: "var(--swp-ink-muted)" }} className="text-xs">
                {isZh
                  ? "利落零回弹：120ms 按钮反转 + 220ms 扫描节点呈现，全面尊重 prefers-reduced-motion"
                  : "Zero rubbery bounce: 120ms signage snap + 220ms hub scan reveal with prefers-reduced-motion"}
              </p>
            </div>
            <SwpButton variant="yellow" size="sm" onClick={replayMotion}>
              <SwpIcon icon={motionRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重播轨道" : "Replay"}</span>
            </SwpButton>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                label: isZh ? "导视按钮响应 · 120ms" : "Signage Snap · 120ms",
                ms: 120,
                bg: "var(--swp-yellow)",
              },
              {
                label: isZh ? "运单扫码滑入 · 220ms" : "Hub Scan Reveal · 220ms",
                ms: 220,
                bg: "var(--swp-black)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${motionRun}`}
                style={{
                  backgroundColor: "var(--swp-bg-subtle)",
                  borderColor: "var(--swp-border)",
                  borderRadius: "var(--swp-radius-sm)",
                }}
                className="min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs font-bold">
                  <span>{t.label}</span>
                  <span style={{ color: "var(--swp-ink-muted)" }}>cubic-bezier(0.2, 0, 0, 1)</span>
                </div>
                <div
                  style={{ backgroundColor: "var(--swp-bg-muted)", borderRadius: "2px" }}
                  className="h-3 w-full overflow-hidden border border-[var(--swp-border)]"
                >
                  <div
                    style={{
                      width: motionOn ? "100%" : "14%",
                      backgroundColor: t.bg,
                      transition: `width ${t.ms * 2.4}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            style={{ color: "var(--swp-ink-muted)" }}
            className="flex flex-wrap items-center gap-2 text-xs font-medium"
          >
            <SwpIcon icon={ShieldCheck} size="xs" className="text-[var(--swp-success)]" />
            <SwpIcon icon={Check} size="xs" />
            <span>
              {isZh
                ? "所有运单编号、重量与 CHF 关税数字严格等宽对齐 (tabular-nums)。"
                : "All consignment numbers, weights, and CHF customs amounts enforce tabular-nums alignment."}
            </span>
          </div>
        </SwpCard>
      </div>
    </div>
  );
}
