import {
  AlertCircle,
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Globe,
  Lock,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room FastRail geometric twin-chevron currency mark (zero Wise trademarks).
 */
export function FastRailMark({
  className = "h-7 w-7",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="10"
        fill={inverted ? "var(--wis-forest)" : "var(--wis-lime)"}
      />
      <path
        d="M9.5 11.5H20.5L16.5 16H11.5L9.5 11.5Z"
        fill={inverted ? "var(--wis-lime)" : "var(--wis-forest)"}
      />
      <path
        d="M12.5 17.5H22.5L20 22H10.5L12.5 17.5Z"
        fill={inverted ? "var(--wis-lime)" : "var(--wis-forest)"}
      />
    </svg>
  );
}

export type WiseIconSize = "xs" | "sm" | "md" | "lg";

const WISE_ICON_SPECS: Record<WiseIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

export function WiseIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: WiseIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = WISE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export type WiseCurrencyCode = "USD" | "EUR" | "GBP" | "JPY" | "CNY" | "SGD";

export interface WiseCurrencyMeta {
  code: WiseCurrencyCode;
  symbol: string;
  name: { zh: string; en: string };
  rateFromUsd: number;
  feePct: number;
  fixedUsd: number;
  rail: { zh: string; en: string };
}

export const WISE_CURRENCIES: Record<WiseCurrencyCode, WiseCurrencyMeta> = {
  USD: {
    code: "USD",
    symbol: "$",
    name: { zh: "美元", en: "US Dollar" },
    rateFromUsd: 1,
    feePct: 0.0041,
    fixedUsd: 1.12,
    rail: { zh: "ACH 本地清算", en: "ACH Local Rail" },
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: { zh: "欧元", en: "Euro" },
    rateFromUsd: 0.9214,
    feePct: 0.0038,
    fixedUsd: 0.95,
    rail: { zh: "SEPA 即时到账", en: "SEPA Instant" },
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: { zh: "英镑", en: "British Pound" },
    rateFromUsd: 0.7862,
    feePct: 0.0039,
    fixedUsd: 0.88,
    rail: { zh: "Faster Payments", en: "Faster Payments" },
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    name: { zh: "日元", en: "Japanese Yen" },
    rateFromUsd: 153.4,
    feePct: 0.0052,
    fixedUsd: 1.45,
    rail: { zh: "Zengin 本地清算", en: "Zengin Domestic" },
  },
  CNY: {
    code: "CNY",
    symbol: "¥",
    name: { zh: "人民币", en: "Chinese Yuan" },
    rateFromUsd: 7.238,
    feePct: 0.0058,
    fixedUsd: 1.9,
    rail: { zh: "本地银联 / 快捷入账", en: "Local Fast Rail" },
  },
  SGD: {
    code: "SGD",
    symbol: "S$",
    name: { zh: "新加坡元", en: "Singapore Dollar" },
    rateFromUsd: 1.341,
    feePct: 0.0043,
    fixedUsd: 1.05,
    rail: { zh: "FAST 即时转账", en: "FAST Instant" },
  },
};

/**
 * Clean-room geometric circular SVG currency emblems (consistent cross-OS, zero raw emoji drift).
 */
export function WiseCurrencyEmblem({ code, size = 24 }: { code: WiseCurrencyCode; size?: number }) {
  const clipId = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 rounded-full ring-1 ring-black/10"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {code === "USD" && (
          <>
            <rect width="24" height="24" fill="#ffffff" />
            <rect y="0" width="24" height="3.5" fill="#c93636" />
            <rect y="7" width="24" height="3.5" fill="#c93636" />
            <rect y="14" width="24" height="3.5" fill="#c93636" />
            <rect y="20.5" width="24" height="3.5" fill="#c93636" />
            <rect width="12.5" height="12.5" fill="#1d3d78" />
            <circle cx="4.5" cy="4.5" r="1.2" fill="#ffffff" />
            <circle cx="8.5" cy="4.5" r="1.2" fill="#ffffff" />
            <circle cx="6.5" cy="8.5" r="1.2" fill="#ffffff" />
          </>
        )}
        {code === "EUR" && (
          <>
            <rect width="24" height="24" fill="#1b4398" />
            <circle
              cx="12"
              cy="12"
              r="6"
              stroke="#f7cb3b"
              strokeWidth="2.2"
              strokeDasharray="1.8 3.2"
            />
          </>
        )}
        {code === "GBP" && (
          <>
            <rect width="24" height="24" fill="#1c3c7c" />
            <path d="M0 0L24 24M24 0L0 24" stroke="#ffffff" strokeWidth="4.2" />
            <path d="M0 0L24 24M24 0L0 24" stroke="#c82832" strokeWidth="2" />
            <path d="M12 0V24M0 12H24" stroke="#ffffff" strokeWidth="6" />
            <path d="M12 0V24M0 12H24" stroke="#c82832" strokeWidth="3.2" />
          </>
        )}
        {code === "JPY" && (
          <>
            <rect width="24" height="24" fill="#ffffff" />
            <circle cx="12" cy="12" r="5.8" fill="#c82832" />
          </>
        )}
        {code === "CNY" && (
          <>
            <rect width="24" height="24" fill="#d12e2e" />
            <circle cx="8.2" cy="8.2" r="3" fill="#ffd447" />
            <circle cx="14" cy="6.2" r="1" fill="#ffd447" />
            <circle cx="15.5" cy="9" r="1" fill="#ffd447" />
            <circle cx="14" cy="11.8" r="1" fill="#ffd447" />
          </>
        )}
        {code === "SGD" && (
          <>
            <rect width="24" height="12" fill="#d63138" />
            <rect y="12" width="24" height="12" fill="#ffffff" />
            <circle cx="8.5" cy="6.5" r="3.4" fill="#ffffff" />
            <circle cx="10.2" cy="6.5" r="3.1" fill="#d63138" />
          </>
        )}
      </g>
    </svg>
  );
}

export function WiseSpinner({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`wis-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function WiseSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--wis-radius-sm)" }}
      className={`wis-skeleton ${className}`}
    />
  );
}

export interface WiseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "lime" | "forest" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Wise Full-Pill Button (9999px).
 * Strictly pairs Deep Forest (#163300) ink on Bright Lime (#9fe870) at 11.5:1 contrast.
 */
export function WiseButton({
  variant = "lime",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: WiseButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-4.5 text-sm gap-1.5";

  const styleMap: Record<NonNullable<WiseButtonProps["variant"]>, React.CSSProperties> = {
    lime: {
      backgroundColor: "var(--wis-lime)",
      color: "var(--wis-ink-on-lime)",
    },
    forest: {
      backgroundColor: "var(--wis-forest)",
      color: "var(--wis-ink-on-forest)",
      border: "1px solid var(--wis-border-strong)",
    },
    outline: {
      backgroundColor: "var(--wis-bg-card)",
      color: "var(--wis-ink)",
      border: "1px solid var(--wis-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--wis-ink-forest)",
    },
    danger: {
      backgroundColor: "var(--wis-negative-soft)",
      color: "var(--wis-negative-ink)",
      border: "1px solid var(--wis-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--wis-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "wis-pill-motion inline-flex min-w-0 select-none items-center justify-center rounded-full font-bold whitespace-nowrap cursor-pointer",
        variant === "ghost" ? "hover:bg-[var(--wis-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wis-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <WiseSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface WiseTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function WiseTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: WiseTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-bold text-[var(--wis-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--wis-bg)",
          borderColor: error ? "var(--wis-negative)" : "var(--wis-border-strong)",
          borderRadius: "var(--wis-radius-sm)",
          color: "var(--wis-ink)",
        }}
        className={`wis-input-ring w-full border px-3.5 py-2.5 text-sm font-medium outline-none focus-visible:outline-none ${
          error ? "wis-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--wis-negative-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <WiseIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--wis-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type WiseBadgeTone =
  | "lime"
  | "forest"
  | "positive"
  | "warning"
  | "negative"
  | "info"
  | "neutral";

const BADGE_MAP: Record<WiseBadgeTone, { bg: string; color: string; dot: string }> = {
  lime: {
    bg: "var(--wis-lime)",
    color: "var(--wis-ink-on-lime)",
    dot: "var(--wis-ink-on-lime)",
  },
  forest: {
    bg: "var(--wis-forest)",
    color: "var(--wis-ink-on-forest)",
    dot: "var(--wis-ink-on-forest)",
  },
  positive: {
    bg: "var(--wis-positive-soft)",
    color: "var(--wis-positive-ink)",
    dot: "var(--wis-positive)",
  },
  warning: {
    bg: "var(--wis-warning-soft)",
    color: "var(--wis-warning-ink)",
    dot: "var(--wis-warning)",
  },
  negative: {
    bg: "var(--wis-negative-soft)",
    color: "var(--wis-negative-ink)",
    dot: "var(--wis-negative)",
  },
  info: {
    bg: "var(--wis-info-soft)",
    color: "var(--wis-info-ink)",
    dot: "var(--wis-info)",
  },
  neutral: {
    bg: "var(--wis-bg-subtle)",
    color: "var(--wis-ink-secondary)",
    dot: "var(--wis-ink-muted)",
  },
};

export function WiseBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: WiseBadgeTone;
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
        fontFamily: "var(--wis-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.01em] whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "wis-rate-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function WiseCard({
  radius = "lg",
  elevated = false,
  className = "",
  children,
}: {
  radius?: "md" | "lg" | "xl";
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const radiusVal =
    radius === "xl"
      ? "var(--wis-radius-xl)"
      : radius === "md"
        ? "var(--wis-radius-md)"
        : "var(--wis-radius-lg)";
  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg-card)",
        borderColor: "var(--wis-border)",
        borderRadius: radiusVal,
        boxShadow: elevated ? "var(--wis-shadow-elevated)" : "var(--wis-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function WiseSwitch({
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
        backgroundColor: checked ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
        borderColor: checked ? "var(--wis-forest)" : "var(--wis-border-strong)",
      }}
      className="inline-flex h-6.5 w-11.5 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wis-border-focus)] focus-visible:ring-offset-1"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--wis-ink-on-lime)" : "var(--wis-ink-muted)",
        }}
        className={`block h-5 w-5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function formatWiseMoney(amount: number, currency: WiseCurrencyCode): string {
  const decimals = currency === "JPY" ? 0 : 2;
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function computeWiseQuote(sendAmount: number, from: WiseCurrencyCode, to: WiseCurrencyCode) {
  const safeAmount = Number.isFinite(sendAmount) && sendAmount > 0 ? sendAmount : 0;
  const fromMeta = WISE_CURRENCIES[from];
  const toMeta = WISE_CURRENCIES[to];
  const midRate = toMeta.rateFromUsd / fromMeta.rateFromUsd;
  const feeInFrom =
    safeAmount === 0 ? 0 : safeAmount * toMeta.feePct + toMeta.fixedUsd * fromMeta.rateFromUsd;
  const netConvert = Math.max(0, safeAmount - feeInFrom);
  const recipientGets = netConvert * midRate;
  const bankMarkupSavings = safeAmount * 0.036;
  return {
    midRate,
    feeInFrom,
    netConvert,
    recipientGets,
    bankMarkupSavings,
  };
}

export default function WisePrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [radiusMode, setRadiusMode] = React.useState<"sm" | "md" | "lg" | "xl">("lg");
  const [pairIdx, setPairIdx] = React.useState(0);
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [swapped, setSwapped] = React.useState(false);
  const [simLoading, setSimLoading] = React.useState(false);
  const [sampleIban, setSampleIban] = React.useState("BE68-INVALID");

  const ibanInvalid =
    sampleIban.trim().length > 0 && !/^[A-Z]{2}\d{2}[A-Z0-9\s]{8,28}$/.test(sampleIban.trim());

  const pairs: { from: WiseCurrencyCode; to: WiseCurrencyCode; amount: number }[] = [
    { from: "USD", to: "EUR", amount: 1000 },
    { from: "GBP", to: "JPY", amount: 1500 },
    { from: "USD", to: "CNY", amount: 2500 },
  ];
  const rawPair = pairs[pairIdx] ?? pairs[0];
  const activeFrom = swapped ? rawPair.to : rawPair.from;
  const activeTo = swapped ? rawPair.from : rawPair.to;
  const quote = computeWiseQuote(rawPair.amount, activeFrom, activeTo);

  const radiusSpecs = [
    { id: "sm" as const, px: "10px", role: isZh ? "输入框与货币标签" : "Inputs & currency chips" },
    { id: "md" as const, px: "16px", role: isZh ? "资金罐与借记卡" : "Balance Jars & cards" },
    {
      id: "lg" as const,
      px: "24px",
      role: isZh ? "汇率计算器主容器" : "Calculator & tracker shells",
    },
    { id: "xl" as const, px: "32px", role: isZh ? "深林保证横幅区" : "Forest hero & proof bands" },
  ];

  const motionTracks = [
    {
      name: isZh ? "全胶囊按压 · 150ms" : "Pill Snap · 150ms",
      curve: "ease-in-out",
      ms: 150,
      accent: "var(--wis-lime)",
    },
    {
      name: isZh ? "币种对调翻转 · 240ms" : "Currency Swap · 240ms",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      ms: 240,
      accent: "var(--wis-positive)",
    },
    {
      name: isZh ? "输入框聚焦环 · 300ms" : "Input Focus Ring · 300ms",
      curve: "ease-in-out",
      ms: 300,
      accent: "var(--wis-info)",
    },
    {
      name: isZh ? "实测导航曲线 · 350ms" : "Live Nav Glide · 350ms",
      curve: "cubic-bezier(0.8, 0.05, 0.2, 0.95)",
      ms: 350,
      accent: "var(--wis-ink-forest)",
    },
  ];

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg-canvas)",
        color: "var(--wis-ink)",
        fontFamily: "var(--wis-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Hero Forest Accent Banner (.wis-surface-forest) */}
        <section
          style={{ borderRadius: "var(--wis-radius-xl)" }}
          className="wis-surface-forest relative overflow-hidden p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-xl space-y-3">
              <div
                style={{
                  backgroundColor: "var(--wis-lime)",
                  color: "var(--wis-ink-on-lime)",
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
              >
                <FastRailMark className="h-4 w-4" inverted />
                <span>{isZh ? "Wise 无国界金融原语实验室" : "Wise Borderless Primitives Lab"}</span>
              </div>
              <h1
                style={{
                  fontFamily: "var(--wis-font-display)",
                  color: "var(--wis-ink-on-forest-strong)",
                }}
                className="wis-display-upper text-2xl font-extrabold uppercase sm:text-4xl"
              >
                {isZh
                  ? "荧光青柠绿 × 森林深绿 11.5:1 极限透明原语"
                  : "BRIGHT LIME ON DEEP FOREST — 11.5:1 CLARITY"}
              </h1>
              <p
                style={{ color: "var(--wis-ink-on-forest-body)" }}
                className="text-sm leading-relaxed"
              >
                {isZh
                  ? "基于 wise.design 与 wise.com 现网生产样式构建：亮色 #ffffff 与暗色 #121511 / #1e211d 橄榄炭灰双极画布，独立 .wis-surface-forest (#163300) 品牌强调整体层次。"
                  : "Grounded in live wise.com CSS: #ffffff Light and #121511 / #1e211d Olive Charcoal Dark modes paired with standalone .wis-surface-forest (#163300) accent sections and 9999px full-pill CTAs."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--wis-lime)",
                  color: "var(--wis-ink-on-lime)",
                }}
                className="wis-tabular inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold"
              >
                <WiseIcon icon={ShieldCheck} size="xs" />
                <span>WCAG AAA · 11.5:1</span>
              </span>
              <span
                style={{
                  backgroundColor: "var(--wis-forest-elevated)",
                  color: "var(--wis-ink-on-forest)",
                  borderColor: "var(--wis-border-on-forest)",
                }}
                className="wis-tabular inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold"
              >
                <WiseIcon icon={Globe} size="xs" />
                <span>#9fe870 / #163300</span>
              </span>
            </div>
          </div>
        </section>

        {/* 1. Contrast Law & Full-Pill CTA Matrix */}
        <section className="grid gap-5 lg:grid-cols-12">
          <WiseCard className="min-w-0 space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh
                  ? "1. 全胶囊按钮 (9999px) 与语义状态"
                  : "1. Full-Pill Buttons (9999px) & Badges"}
              </h2>
              <WiseBadge tone="lime" dot>
                {isZh ? "严禁白字落青柠" : "Never White-on-Lime"}
              </WiseBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <WiseButton variant="lime">
                <WiseIcon icon={Send} size="xs" />
                <span>{isZh ? "立即透明汇款" : "Send money"}</span>
              </WiseButton>
              <WiseButton variant="forest">
                <WiseIcon icon={Wallet} size="xs" />
                <span>{isZh ? "开设多币账户" : "Open account"}</span>
              </WiseButton>
              <WiseButton variant="outline">
                <WiseIcon icon={ArrowUpRight} size="xs" />
                <span>{isZh ? "比较银行汇率" : "Compare rates"}</span>
              </WiseButton>
              <WiseButton variant="ghost">
                <WiseIcon icon={CreditCard} size="xs" />
                <span>{isZh ? "管理借记卡" : "Manage card"}</span>
              </WiseButton>
              <WiseButton variant="danger" size="sm">
                <WiseIcon icon={Lock} size="xs" />
                <span>{isZh ? "冻结卡片" : "Freeze card"}</span>
              </WiseButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--wis-border)] pt-4">
              <WiseBadge tone="lime" dot pulse>
                {isZh ? "中间价已锁定 48h" : "Rate locked 48h"}
              </WiseBadge>
              <WiseBadge tone="forest" dot>
                {isZh ? "本地轨道直达" : "Local rail instant"}
              </WiseBadge>
              <WiseBadge tone="positive" dot>
                {isZh ? "已到账 Arrived" : "Arrived"}
              </WiseBadge>
              <WiseBadge tone="warning" dot>
                {isZh ? "银行清算中" : "Bank clearing"}
              </WiseBadge>
              <WiseBadge tone="negative" dot>
                {isZh ? "卡片已冻结" : "Card frozen"}
              </WiseBadge>
            </div>
          </WiseCard>

          {/* Interactive Mini Rate Proof */}
          <WiseCard className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "2. 透明中间价速览" : "2. Live Mid-Market Probe"}
              </h2>
              <button
                type="button"
                onClick={() => setSwapped((v) => !v)}
                style={{
                  backgroundColor: "var(--wis-bg-subtle)",
                  color: "var(--wis-ink)",
                }}
                className="wis-pill-motion inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"
              >
                <WiseIcon
                  icon={ArrowLeftRight}
                  size="xs"
                  className={`wis-swap-spin ${swapped ? "rotate-180" : ""}`}
                />
                <span>{isZh ? "反转币种" : "Swap"}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {pairs.map((p, idx) => {
                const active = idx === pairIdx;
                return (
                  <button
                    key={`${p.from}-${p.to}`}
                    type="button"
                    onClick={() => {
                      setPairIdx(idx);
                      setSwapped(false);
                    }}
                    style={{
                      backgroundColor: active ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                      color: active ? "var(--wis-ink-on-lime)" : "var(--wis-ink-secondary)",
                    }}
                    className="wis-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-bold"
                  >
                    {p.from} → {p.to}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--wis-bg-subtle)",
                borderRadius: "var(--wis-radius-md)",
              }}
              className="wis-tabular space-y-2 p-3.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--wis-ink)]">
                  <WiseCurrencyEmblem code={activeFrom} size={18} />
                  <span>
                    {WISE_CURRENCIES[activeFrom].symbol}
                    {formatWiseMoney(rawPair.amount, activeFrom)} {activeFrom}
                  </span>
                </span>
                <span className="font-semibold text-[var(--wis-ink-muted)]">
                  1 {activeFrom} = {quote.midRate.toFixed(activeTo === "JPY" ? 2 : 4)} {activeTo}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--wis-ink-secondary)]">
                <span>{isZh ? "透明手续费" : "Low-cost fee"}</span>
                <span>
                  − {WISE_CURRENCIES[activeFrom].symbol}
                  {formatWiseMoney(quote.feeInFrom, activeFrom)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--wis-border)] pt-2 text-sm font-extrabold text-[var(--wis-ink)]">
                <span>{isZh ? "收款人实得" : "Recipient gets"}</span>
                <span className="inline-flex items-center gap-1.5">
                  <WiseCurrencyEmblem code={activeTo} size={18} />
                  <span>
                    {WISE_CURRENCIES[activeTo].symbol}
                    {formatWiseMoney(quote.recipientGets, activeTo)} {activeTo}
                  </span>
                </span>
              </div>
            </div>
          </WiseCard>
        </section>

        {/* 3. Measured Radii & Currency Emblems */}
        <section className="grid gap-5 lg:grid-cols-12">
          <WiseCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "3. 实测几何圆角体系" : "3. Measured Wise Radii"}
              </h2>
              <span
                style={{ fontFamily: "var(--wis-font-mono)" }}
                className="text-xs font-semibold text-[var(--wis-ink-muted)]"
              >
                --wis-radius-{radiusMode}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {radiusSpecs.map((r) => {
                const active = r.id === radiusMode;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRadiusMode(r.id)}
                    style={{
                      backgroundColor: active ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                      color: active ? "var(--wis-ink-on-lime)" : "var(--wis-ink)",
                      borderRadius: r.px,
                    }}
                    className="wis-pill-motion flex min-w-0 cursor-pointer flex-col items-start justify-between p-3 text-left"
                  >
                    <span
                      style={{ fontFamily: "var(--wis-font-mono)" }}
                      className="text-xs font-extrabold"
                    >
                      {r.px}
                    </span>
                    <span className="mt-3 text-[11px] leading-snug opacity-90">{r.role}</span>
                  </button>
                );
              })}
            </div>
          </WiseCard>

          <WiseCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "4. 无国界货币徽标与 1.85px 图标" : "4. Currency Emblems & 1.85px Icons"}
              </h2>
              <WiseBadge tone="neutral">6 ISO Rails</WiseBadge>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {(Object.keys(WISE_CURRENCIES) as WiseCurrencyCode[]).map((code) => {
                const meta = WISE_CURRENCIES[code];
                return (
                  <div
                    key={code}
                    style={{
                      backgroundColor: "var(--wis-bg-subtle)",
                      borderRadius: "var(--wis-radius-md)",
                    }}
                    className="flex min-w-0 items-center gap-2.5 p-2.5"
                  >
                    <WiseCurrencyEmblem code={code} size={26} />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[var(--wis-ink)]">{code}</div>
                      <div className="truncate text-[11px] text-[var(--wis-ink-muted)]">
                        {meta.name[locale]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </WiseCard>
        </section>

        {/* 5. Measured wise.com Motion Lab */}
        <WiseCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="text-base font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "5. wise.com 实测动效曲线赛道" : "5. Live-Measured Wise Motion Lab"}
              </h2>
              <p className="text-xs text-[var(--wis-ink-secondary)]">
                {isZh
                  ? "对比实测 350ms cubic-bezier(0.8, 0.05, 0.2, 0.95) 导航滑移与 150ms 胶囊触发"
                  : "Compare live 350ms cubic-bezier(0.8, 0.05, 0.2, 0.95) nav glide vs 150ms pill snap"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <WiseButton
                variant={slowMo ? "forest" : "outline"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <WiseIcon icon={Sparkles} size="xs" />
                <span>
                  {slowMo ? (isZh ? "0.3x 慢放" : "0.3x Slow") : isZh ? "1x 实时" : "1x Live"}
                </span>
              </WiseButton>
              <WiseButton variant="lime" size="sm" onClick={triggerRace}>
                <WiseIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重新触发" : "Replay"}</span>
              </WiseButton>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {motionTracks.map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--wis-bg-subtle)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="min-w-0 space-y-2 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--wis-ink)]">{track.name}</span>
                  <span
                    style={{ fontFamily: "var(--wis-font-mono)" }}
                    className="truncate text-[10px] text-[var(--wis-ink-muted)]"
                  >
                    {track.curve}
                  </span>
                </div>
                <div
                  style={{ backgroundColor: "var(--wis-bg-card)" }}
                  className="relative h-3 w-full overflow-hidden rounded-full border border-[var(--wis-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "14%",
                      backgroundColor: track.accent,
                      transitionProperty: "width",
                      transitionDuration: `${slowMo ? track.ms * 3.2 : track.ms}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--wis-ink-muted)]">
            <WiseIcon icon={Check} size="xs" className="text-[var(--wis-positive-ink)]" />
            <span>
              {isZh
                ? "所有货币数字保持静止等宽 (tabular-nums)，动效严格克制于胶囊交互与节点进度。"
                : "Currency figures remain strictly stationary and tabular; motion focuses on pills and milestones."}
            </span>
          </div>
        </WiseCard>

        {/* 6. Loading, Validation Error & Focus-Visible States */}
        <WiseCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
              className="text-base font-extrabold tracking-[-0.02em]"
            >
              {isZh ? "6. 加载态、表单报错与键盘焦点" : "6. Loading, Error & Focus States"}
            </h2>
            <WiseButton
              variant={simLoading ? "forest" : "outline"}
              size="sm"
              onClick={() => setSimLoading((v) => !v)}
            >
              <span>
                {simLoading
                  ? isZh
                    ? "停止加载模拟"
                    : "Stop Loading"
                  : isZh
                    ? "模拟汇率刷新"
                    : "Simulate FX Refresh"}
              </span>
            </WiseButton>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <WiseButton variant="lime" loading={simLoading}>
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在锁定汇率…"
                        : "Locking rate…"
                      : isZh
                        ? "确认汇款"
                        : "Confirm transfer"}
                  </span>
                </WiseButton>
                <WiseButton variant="outline" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </WiseButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--wis-bg-subtle)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="space-y-2 p-3.5"
              >
                {simLoading ? (
                  <>
                    <WiseSkeleton className="h-4 w-2/3" />
                    <WiseSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div className="wis-tabular flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--wis-ink-secondary)]">
                      {isZh ? "实时中间价报价已就绪" : "Live mid-market quote ready"}
                    </span>
                    <span className="text-[var(--wis-positive-ink)]">1 USD = 0.9214 EUR</span>
                  </div>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <WiseTextField
                id="wis-prim-iban"
                label={isZh ? "收款人 IBAN 账号校验" : "Recipient IBAN validation"}
                value={sampleIban}
                onChange={(e) => setSampleIban(e.target.value.toUpperCase())}
                placeholder="BE68 9670 4412 8801"
                error={
                  ibanInvalid
                    ? isZh
                      ? "IBAN 格式无效，请输入两位国家代码加数字（如 BE68 9670 4412 8801）。"
                      : "Enter a valid IBAN starting with 2 letters and digits (e.g. BE68 9670 4412 8801)."
                    : null
                }
                hint={
                  isZh ? "输入合法 IBAN 即可清除错误态" : "Enter a valid IBAN to clear error state"
                }
              />
            </div>
          </div>
        </WiseCard>
      </div>
    </div>
  );
}
