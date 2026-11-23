import {
  AlertCircle,
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room VeloBank Neo geometric chevron-V emblem (zero Revolut R-logo trademarks).
 */
export function VeloBankMark({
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
        fill={inverted ? "var(--rvl-cobalt)" : "var(--rvl-cta-bg)"}
      />
      <path
        d="M8.5 9.5H13.4L16.3 18.4L19.4 9.5H23.8L18.1 23.5H14.2L8.5 9.5Z"
        fill={inverted ? "#ffffff" : "var(--rvl-cta-ink)"}
      />
      <circle cx="22.8" cy="21.5" r="2.2" fill={inverted ? "#ffffff" : "var(--rvl-cobalt)"} />
    </svg>
  );
}

export type RvlIconSize = "xs" | "sm" | "md" | "lg";

const RVL_ICON_SPECS: Record<RvlIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.8 },
  md: { px: 18, stroke: 1.8 },
  lg: { px: 22, stroke: 1.75 },
};

export function RvlIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: RvlIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = RVL_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function RvlSpinner({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="rvl-spinner shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeOpacity="0.26"
        strokeWidth="2.5"
      />
      <path
        d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RvlSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--rvl-radius-sm)" }}
      className={`rvl-skeleton ${className}`}
    />
  );
}

export interface RvlButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "cobalt" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Revolut Neo Full-Pill Button (9999px).
 * Primary inverts cleanly: #ffffff / #000000 in dark obsidian, #191c1f / #ffffff in light frost.
 */
export function RvlButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: RvlButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-5 text-sm gap-1.5";

  const styleMap: Record<NonNullable<RvlButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--rvl-cta-bg)",
      color: "var(--rvl-cta-ink)",
    },
    cobalt: {
      backgroundColor: "var(--rvl-cobalt)",
      color: "#ffffff",
    },
    secondary: {
      backgroundColor: "var(--rvl-secondary-bg)",
      color: "var(--rvl-secondary-ink)",
      border: "1px solid var(--rvl-border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--rvl-cobalt-ink)",
    },
    danger: {
      backgroundColor: "var(--rvl-negative-soft)",
      color: "var(--rvl-negative-ink)",
      border: "1px solid var(--rvl-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--rvl-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "rvl-pill-motion inline-flex min-w-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--rvl-cobalt-soft)]" : "",
        "focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <RvlSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface RvlTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function RvlTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: RvlTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--rvl-ink-secondary)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--rvl-bg-subtle)",
          borderColor: error ? "var(--rvl-negative)" : "var(--rvl-border-strong)",
          borderRadius: "var(--rvl-radius-sm)",
          color: "var(--rvl-ink)",
        }}
        className={`rvl-input-ring w-full border px-3.5 py-2.5 text-sm font-medium outline-none focus-visible:outline-none ${
          error ? "rvl-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--rvl-negative-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <RvlIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--rvl-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type RvlBadgeTone = "cobalt" | "positive" | "warning" | "negative" | "neutral" | "inverted";

const RVL_BADGE_MAP: Record<RvlBadgeTone, { bg: string; color: string; dot: string }> = {
  cobalt: {
    bg: "var(--rvl-cobalt-soft)",
    color: "var(--rvl-cobalt-ink)",
    dot: "var(--rvl-cobalt)",
  },
  positive: {
    bg: "var(--rvl-positive-soft)",
    color: "var(--rvl-positive-ink)",
    dot: "var(--rvl-positive)",
  },
  warning: {
    bg: "var(--rvl-warning-soft)",
    color: "var(--rvl-warning-ink)",
    dot: "var(--rvl-warning)",
  },
  negative: {
    bg: "var(--rvl-negative-soft)",
    color: "var(--rvl-negative-ink)",
    dot: "var(--rvl-negative)",
  },
  neutral: {
    bg: "var(--rvl-bg-subtle)",
    color: "var(--rvl-ink-secondary)",
    dot: "var(--rvl-ink-muted)",
  },
  inverted: {
    bg: "var(--rvl-cta-bg)",
    color: "var(--rvl-cta-ink)",
    dot: "var(--rvl-cobalt)",
  },
};

export function RvlBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: RvlBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = RVL_BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-tight whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 rounded-full ${pulse ? "rvl-live-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function RvlCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--rvl-bg-elevated)" : "var(--rvl-bg-card)",
        borderColor: "var(--rvl-border)",
        borderRadius: "var(--rvl-radius-lg)",
        boxShadow: elevated ? "var(--rvl-shadow-elevated)" : "var(--rvl-shadow-card)",
        ...style,
      }}
      className={`border ${className}`}
    >
      {children}
    </div>
  );
}

export function RvlSwitch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 py-1">
      <div className="min-w-0">
        <div style={{ color: "var(--rvl-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--rvl-ink-muted)" }} className="text-xs">
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--rvl-cobalt)" : "var(--rvl-bg-hover)",
        }}
        className="rvl-pill-motion relative inline-flex h-6.5 w-11.5 shrink-0 cursor-pointer items-center rounded-full p-0.5 focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          style={{
            transform: checked ? "translateX(20px)" : "translateX(0)",
          }}
          className="h-5.5 w-5.5 rounded-full bg-white shadow-sm transition-transform duration-150"
        />
      </button>
    </div>
  );
}

export type RvlCardFinish = "metal" | "chroma" | "disposable";

export interface RvlCardFinishMeta {
  id: RvlCardFinish;
  label: { zh: string; en: string };
  tier: { zh: string; en: string };
  panMasked: string;
  panFull: string;
  exp: string;
  cvv: string;
  bgVar: string;
}

export const RVL_CARD_FINISHES: Record<RvlCardFinish, RvlCardFinishMeta> = {
  metal: {
    id: "metal",
    label: { zh: "拉丝金属 Metal", en: "Metal" },
    tier: { zh: "黑曜石精钢卡", en: "Brushed Obsidian" },
    panMasked: "•••• •••• •••• 8419",
    panFull: "4892 7104 3390 8419",
    exp: "09/29",
    cvv: "614",
    bgVar: "var(--rvl-metal-bg)",
  },
  chroma: {
    id: "chroma",
    label: { zh: "全息幻彩 Chroma", en: "Chroma" },
    tier: { zh: "多币种无界虚拟卡", en: "Holographic Virtual" },
    panMasked: "•••• •••• •••• 3920",
    panFull: "5318 9042 6618 3920",
    exp: "11/28",
    cvv: "802",
    bgVar: "var(--rvl-chroma-bg)",
  },
  disposable: {
    id: "disposable",
    label: { zh: "一次性安全卡 Disposable", en: "Disposable" },
    tier: { zh: "单次消费后自动销毁换号", en: "Single-Use Auto-Regen" },
    panMasked: "•••• •••• •••• 0741",
    panFull: "4519 2208 9173 0741",
    exp: "04/27",
    cvv: "391",
    bgVar: "var(--rvl-disposable-bg)",
  },
};

/**
 * Physical-grade interactive virtual card supporting Metal, Chroma, and Disposable finishes.
 */
export function RvlVirtualCard({
  finish = "metal",
  frozen = false,
  revealed = false,
  holder = "LIN WEI",
  locale = "zh",
}: {
  finish?: RvlCardFinish;
  frozen?: boolean;
  revealed?: boolean;
  holder?: string;
  locale?: "zh" | "en";
}) {
  const meta = RVL_CARD_FINISHES[finish];
  const isZh = locale === "zh";

  return (
    <div
      style={{
        background: meta.bgVar,
        borderRadius: "var(--rvl-radius-card)",
        borderColor: "var(--rvl-card-border)",
        color: "var(--rvl-card-ink)",
        transition:
          "background var(--rvl-dur-card) var(--rvl-ease-neo), filter var(--rvl-dur-card) var(--rvl-ease-snap)",
        filter: frozen ? "grayscale(0.85) brightness(0.68)" : "none",
      }}
      className="rvl-card-sheen relative min-w-0 overflow-hidden border p-5 shadow-xl select-none sm:p-6"
    >
      {/* Top Row: Clean-room Brand + Tier Pill */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
            <path d="M4 5.5H8.5L12 15.2L15.5 5.5H20L13.9 20H10.1L4 5.5Z" fill="#ffffff" />
          </svg>
          <span
            style={{ fontFamily: "var(--rvl-font-mono)" }}
            className="text-[11px] font-semibold tracking-[0.16em] uppercase"
          >
            VELOBANK NEO
          </span>
        </div>
        <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm">
          {meta.tier[locale]}
        </span>
      </div>

      {/* Contactless & Chip Row */}
      <div className="relative z-10 mt-6 flex items-center justify-between">
        <div className="h-7 w-10 rounded-[6px] border border-white/30 bg-white/18" />
        <div className="flex items-center gap-2">
          {finish === "disposable" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold">
              <RvlIcon icon={Zap} size="xs" />
              <span>{isZh ? "用后即换号" : "1-Use Regen"}</span>
            </span>
          ) : null}
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-white/80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M8.5 9.5a4 4 0 0 1 0 5" strokeLinecap="round" />
            <path d="M12 7a7.5 7.5 0 0 1 0 10" strokeLinecap="round" />
            <path d="M15.5 4.5a11 11 0 0 1 0 15" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Card Number */}
      <div
        style={{ fontFamily: "var(--rvl-font-mono)" }}
        className="rvl-tabular relative z-10 mt-5 text-base font-semibold tracking-[0.16em] sm:text-lg"
      >
        {revealed ? meta.panFull : meta.panMasked}
      </div>

      {/* Footer Holder & Expiry */}
      <div className="relative z-10 mt-5 flex items-end justify-between gap-2 text-xs">
        <div className="min-w-0">
          <div style={{ color: "var(--rvl-card-muted)" }} className="text-[10px] uppercase">
            {isZh ? "持卡人" : "CARDHOLDER"}
          </div>
          <div className="truncate font-semibold tracking-wider uppercase">{holder}</div>
        </div>
        <div className="rvl-tabular flex shrink-0 items-end gap-4 font-mono">
          <div>
            <div style={{ color: "var(--rvl-card-muted)" }} className="text-[10px]">
              EXP
            </div>
            <div className="font-semibold">{meta.exp}</div>
          </div>
          <div>
            <div style={{ color: "var(--rvl-card-muted)" }} className="text-[10px]">
              CVV
            </div>
            <div className="font-semibold">{revealed ? meta.cvv : "•••"}</div>
          </div>
        </div>
      </div>

      {frozen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55 backdrop-blur-[2px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-lg">
            <RvlIcon icon={Snowflake} size="xs" />
            <span>{isZh ? "卡片已冻结" : "Card Frozen"}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}

export type RvlCurrency = "USD" | "EUR" | "GBP" | "JPY" | "CHF";

export interface RvlPocket {
  code: RvlCurrency;
  symbol: string;
  name: { zh: string; en: string };
  balance: number;
  usdRate: number;
  ibanSuffix: string;
  deltaPct: string;
}

export const RVL_POCKETS: RvlPocket[] = [
  {
    code: "USD",
    symbol: "$",
    name: { zh: "美元主账户", en: "US Dollar" },
    balance: 18420.5,
    usdRate: 1,
    ibanSuffix: "US ·••• 4410",
    deltaPct: "+1.4%",
  },
  {
    code: "EUR",
    symbol: "€",
    name: { zh: "欧元旅行口袋", en: "Euro Pocket" },
    balance: 6240.8,
    usdRate: 1.084,
    ibanSuffix: "LT82 •••• 9104",
    deltaPct: "+0.6%",
  },
  {
    code: "GBP",
    symbol: "£",
    name: { zh: "英镑清算账户", en: "British Pound" },
    balance: 2490.2,
    usdRate: 1.272,
    ibanSuffix: "04-00-75 · 8821",
    deltaPct: "+0.9%",
  },
  {
    code: "JPY",
    symbol: "¥",
    name: { zh: "日元消费口袋", en: "Japanese Yen" },
    balance: 318500,
    usdRate: 0.0065,
    ibanSuffix: "JP ·••• 3019",
    deltaPct: "-0.3%",
  },
];

export function formatRvlAmount(value: number, code: RvlCurrency): string {
  const digits = code === "JPY" ? 0 : 2;
  return value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function RevolutPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [finish, setFinish] = React.useState<RvlCardFinish>("metal");
  const [frozen, setFrozen] = React.useState(false);
  const [revealed, setRevealed] = React.useState(false);
  const [simLoading, setSimLoading] = React.useState(false);
  const [limitInput, setLimitInput] = React.useState("25000");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const parsedLimit = Number(limitInput);
  const limitInvalid = Number.isNaN(parsedLimit) || parsedLimit < 100 || parsedLimit > 20000;

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const motionTracks = [
    {
      name: isZh ? "胶囊点按响应 (130ms)" : "Full-Pill Press (130ms)",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      ms: 130,
      accent: "var(--rvl-cta-bg)",
    },
    {
      name: isZh ? "虚拟卡面切变 (260ms)" : "Card Finish Morph (260ms)",
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      ms: 260,
      accent: "var(--rvl-cobalt)",
    },
    {
      name: isZh ? "实时消费流入场 (320ms)" : "Spend Feed Slide (320ms)",
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      ms: 320,
      accent: "var(--rvl-positive)",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--rvl-bg-canvas)",
        color: "var(--rvl-ink)",
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Hero Banner */}
        <RvlCard elevated className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <VeloBankMark className="h-7 w-7" />
                <RvlBadge tone="cobalt" dot pulse>
                  {isZh ? "VeloBank Neo 原语实验室" : "VeloBank Neo Primitives Lab"}
                </RvlBadge>
              </div>
              <h1 className="rvl-balance-display text-3xl font-extrabold uppercase sm:text-5xl">
                {isZh ? "黑曜石极简金融 × 反转全胶囊原语" : "OBSIDIAN NEOBANK · INVERTED PILLS"}
              </h1>
              <p style={{ color: "var(--rvl-ink-secondary)" }} className="text-sm leading-relaxed">
                {isZh
                  ? "三阶黑曜石表面 (#000000 / #16181c / #22252b) 搭配亮色霜灰 (#f7f7f7 / #ffffff)，反转全胶囊主按钮与金属/全息/一次性虚拟卡面。"
                  : "Three-step obsidian depth (#000000 / #16181c / #22252b) with #f7f7f7 light frost parity, inverted 9999px primary pills, and tactile virtual cards."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <RvlBadge tone="inverted">21:1 AAA</RvlBadge>
              <RvlBadge tone="cobalt">#0075EB</RvlBadge>
            </div>
          </div>
        </RvlCard>

        {/* Row 1: Buttons/Badges + Interactive Card Finish Switcher */}
        <section className="grid gap-5 lg:grid-cols-12">
          <RvlCard className="min-w-0 space-y-5 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold tracking-tight">
                {isZh ? "1. 反转全胶囊按钮与状态徽标" : "1. Inverted Full-Pill CTAs & Badges"}
              </h2>
              <RvlBadge tone="neutral">9999px</RvlBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <RvlButton variant="primary">
                <RvlIcon icon={Plus} size="xs" />
                <span>{isZh ? "存入资金" : "Add money"}</span>
              </RvlButton>
              <RvlButton variant="cobalt">
                <RvlIcon icon={ArrowLeftRight} size="xs" />
                <span>{isZh ? "即时换汇" : "Exchange"}</span>
              </RvlButton>
              <RvlButton variant="secondary">
                <RvlIcon icon={ArrowUpRight} size="xs" />
                <span>{isZh ? "转账明细" : "Details"}</span>
              </RvlButton>
              <RvlButton variant="ghost">
                <RvlIcon icon={CreditCard} size="xs" />
                <span>{isZh ? "查看全部卡片" : "See all cards"}</span>
              </RvlButton>
              <RvlButton variant="danger" size="sm">
                <RvlIcon icon={Lock} size="xs" />
                <span>{isZh ? "冻结卡片" : "Freeze"}</span>
              </RvlButton>
            </div>

            <div
              style={{ borderColor: "var(--rvl-border)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-4"
            >
              <RvlBadge tone="cobalt" dot pulse>
                {isZh ? "实时汇率 0% 加价" : "Live FX 0% markup"}
              </RvlBadge>
              <RvlBadge tone="positive" dot>
                {isZh ? "已实时入账" : "Settled"}
              </RvlBadge>
              <RvlBadge tone="warning" dot>
                {isZh ? "预授权待确认" : "Pending auth"}
              </RvlBadge>
              <RvlBadge tone="negative" dot>
                {isZh ? "已冻结" : "Frozen"}
              </RvlBadge>
            </div>
          </RvlCard>

          <RvlCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold tracking-tight">
                {isZh ? "2. 虚拟卡面材质切换器" : "2. Virtual Card Finish Switcher"}
              </h2>
              <div className="flex items-center gap-1.5">
                <RvlButton variant="secondary" size="sm" onClick={() => setRevealed((v) => !v)}>
                  <RvlIcon icon={revealed ? EyeOff : Eye} size="xs" />
                  <span>
                    {revealed ? (isZh ? "隐藏卡号" : "Mask") : isZh ? "显示卡号" : "Reveal"}
                  </span>
                </RvlButton>
                <RvlButton
                  variant={frozen ? "cobalt" : "secondary"}
                  size="sm"
                  onClick={() => setFrozen((v) => !v)}
                >
                  <RvlIcon icon={Snowflake} size="xs" />
                  <span>{frozen ? (isZh ? "解冻" : "Unfreeze") : isZh ? "冻结" : "Freeze"}</span>
                </RvlButton>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["metal", "chroma", "disposable"] as RvlCardFinish[]).map((f) => {
                const active = finish === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    style={{
                      backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                      color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                    }}
                    className="rvl-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                  >
                    {RVL_CARD_FINISHES[f].label[locale]}
                  </button>
                );
              })}
            </div>

            <RvlVirtualCard finish={finish} frozen={frozen} revealed={revealed} locale={locale} />
          </RvlCard>
        </section>

        {/* Row 2: 7-State Boundaries (Loading, Disabled, Error + aria-invalid + role="alert") */}
        <RvlCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold tracking-tight">
              {isZh
                ? "3. 七态交互边界（加载、禁用、报错与焦点）"
                : "3. 7-State Interactive Boundaries"}
            </h2>
            <RvlButton
              variant={simLoading ? "cobalt" : "secondary"}
              size="sm"
              onClick={() => setSimLoading((v) => !v)}
            >
              <span>
                {simLoading
                  ? isZh
                    ? "停止模拟加载"
                    : "Stop loading"
                  : isZh
                    ? "模拟实时换汇加载"
                    : "Simulate FX loading"}
              </span>
            </RvlButton>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <RvlButton variant="primary" loading={simLoading}>
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在清算…"
                        : "Settling…"
                      : isZh
                        ? "确认即时换汇"
                        : "Confirm exchange"}
                  </span>
                </RvlButton>
                <RvlButton variant="secondary" disabled>
                  <span>{isZh ? "已禁用态" : "Disabled"}</span>
                </RvlButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderRadius: "var(--rvl-radius-md)",
                }}
                className="space-y-2 p-3.5"
              >
                {simLoading ? (
                  <>
                    <RvlSkeleton className="h-4 w-3/4" />
                    <RvlSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div className="rvl-tabular flex items-center justify-between text-xs font-semibold">
                    <span style={{ color: "var(--rvl-ink-secondary)" }}>
                      {isZh ? "工作日零加价实时报价" : "Weekday interbank quote"}
                    </span>
                    <span style={{ color: "var(--rvl-positive-ink)" }}>1 USD = 0.9224 EUR</span>
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <RvlTextField
                id="rvl-prim-limit"
                label={isZh ? "月度虚拟卡消费上限 (USD)" : "Monthly virtual card spend cap (USD)"}
                value={limitInput}
                onChange={(e) => setLimitInput(e.target.value)}
                placeholder="5000"
                error={
                  limitInvalid
                    ? isZh
                      ? "消费上限需介于 $100 至 $20,000 之间，请重新输入合法数值。"
                      : "Monthly cap must be between $100 and $20,000 USD."
                    : null
                }
                hint={
                  isZh
                    ? "输入 100–20000 之间的数字以清除无障碍报错状态"
                    : "Enter a number between 100 and 20000 to clear validation error"
                }
              />
            </div>
          </div>
        </RvlCard>

        {/* Row 3: Motion Lab */}
        <RvlCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold tracking-tight">
                {isZh ? "4. 黑曜石顺滑动效曲线赛道" : "4. Obsidian Motion Choreography"}
              </h2>
              <p style={{ color: "var(--rvl-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "对比 130ms 胶囊点按与 260ms/320ms cubic-bezier(0.22, 1, 0.36, 1) 阻尼滑移"
                  : "Compare 130ms pill tap against 260ms/320ms cubic-bezier(0.22, 1, 0.36, 1) transitions"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <RvlButton
                variant={slowMo ? "cobalt" : "secondary"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <RvlIcon icon={Sparkles} size="xs" />
                <span>
                  {slowMo ? (isZh ? "0.3x 慢放" : "0.3x Slow") : isZh ? "1x 实时" : "1x Live"}
                </span>
              </RvlButton>
              <RvlButton variant="primary" size="sm" onClick={replayRace}>
                <RvlIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重播赛道" : "Replay"}</span>
              </RvlButton>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {motionTracks.map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderRadius: "var(--rvl-radius-md)",
                }}
                className="min-w-0 space-y-2 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-semibold">{track.name}</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--rvl-bg-card)",
                    borderColor: "var(--rvl-border)",
                  }}
                  className="h-2.5 w-full overflow-hidden rounded-full border"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.accent,
                      transitionProperty: "width",
                      transitionDuration: `${slowMo ? track.ms * 3.4 : track.ms}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
                <div
                  style={{ fontFamily: "var(--rvl-font-mono)", color: "var(--rvl-ink-muted)" }}
                  className="truncate text-[10px]"
                >
                  {track.curve}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{ color: "var(--rvl-ink-muted)" }}
            className="flex flex-wrap items-center gap-2 text-[11px]"
          >
            <RvlIcon icon={ShieldCheck} size="xs" className="text-[var(--rvl-positive-ink)]" />
            <span>
              {isZh
                ? "所有余额与卡号采用严格 tabular-nums 静止对齐，并遵循 prefers-reduced-motion。"
                : "Balances and card digits remain strictly tabular and stationary under prefers-reduced-motion."}
            </span>
            <RvlIcon icon={Check} size="xs" className="text-[var(--rvl-cobalt-ink)]" />
          </div>
        </RvlCard>
      </div>
    </div>
  );
}
