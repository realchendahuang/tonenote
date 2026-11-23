import * as React from "react";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Clock,
  Globe,
  Newspaper,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export type FtoLocale = "zh" | "en";

/**
 * Clean-room geometric masthead emblem for The Meridian Ledger (zero FT trademarks).
 */
export function MeridianLedgerMark({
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
        fill={inverted ? "var(--fto-bg-paper)" : "var(--fto-bg-slate)"}
      />
      <rect
        x="3"
        y="3"
        width="26"
        height="26"
        stroke={inverted ? "var(--fto-ink-strong)" : "var(--fto-ink-on-slate)"}
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M8.5 23V9H11.4L16 17.2L20.6 9H23.5V23H20.8V13.8L17.1 20.4H14.9L11.2 13.8V23H8.5Z"
        fill={inverted ? "var(--fto-ink-strong)" : "var(--fto-ink-on-slate)"}
      />
      <rect x="8.5" y="24.5" width="15" height="2" fill="var(--fto-claret)" />
    </svg>
  );
}

export type FtoIconSize = "xs" | "sm" | "md" | "lg";

const FTO_ICON_SPECS: Record<FtoIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.8 },
  sm: { px: 15, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 20, stroke: 1.5 },
};

export function FtoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FtoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = FTO_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function FtoSpinner({
  size = 15,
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
      className={`fto-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function FtoSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`fto-skeleton ${className}`} />;
}

export interface FtoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "teal" | "claret" | "slate" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Uncompromising 0px broadsheet button following Origami contrast discipline.
 */
export function FtoButton({
  variant = "teal",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: FtoButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9.5 px-4 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<FtoButtonProps["variant"]>, React.CSSProperties> = {
    teal: {
      backgroundColor: "var(--fto-teal)",
      color: "var(--fto-ink-on-teal)",
      border: "1px solid var(--fto-teal)",
    },
    claret: {
      backgroundColor: "var(--fto-claret)",
      color: "var(--fto-ink-on-claret)",
      border: "1px solid var(--fto-claret)",
    },
    slate: {
      backgroundColor: "var(--fto-bg-slate)",
      color: "var(--fto-ink-on-slate)",
      border: "1px solid var(--fto-bg-slate)",
    },
    outline: {
      backgroundColor: "var(--fto-bg-card)",
      color: "var(--fto-ink-strong)",
      border: "1px solid var(--fto-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--fto-teal)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--fto-crimson-soft)",
      color: "var(--fto-crimson)",
      border: "1px solid var(--fto-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--fto-font-sans)",
        borderRadius: "var(--fto-radius-none)",
        ...styleMap[variant],
      }}
      className={[
        "fto-press-motion inline-flex min-w-0 cursor-pointer select-none items-center justify-center font-semibold whitespace-nowrap",
        variant === "ghost" || variant === "outline" ? "hover:bg-[var(--fto-bg-hover)]" : "",
        variant === "teal" ? "hover:brightness-95" : "",
        variant === "claret" ? "hover:brightness-95" : "",
        "focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <FtoSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface FtoTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function FtoTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: FtoTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-sans)" }}
        className="block text-xs font-semibold tracking-[0.02em]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--fto-bg-white)",
          borderColor: error ? "var(--fto-border-danger)" : "var(--fto-border-strong)",
          borderRadius: "var(--fto-radius-none)",
          color: "var(--fto-ink-strong)",
          fontFamily: "var(--fto-font-sans)",
        }}
        className={`fto-input-ring w-full border px-3 py-2 text-sm outline-none placeholder:text-[var(--fto-ink-muted)] ${
          error ? "fto-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--fto-crimson)" }}
          className="inline-flex items-start gap-1.5 text-xs font-semibold"
        >
          <FtoIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--fto-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type FtoKickerTone = "claret" | "teal" | "oxford" | "jade" | "crimson" | "mandarin" | "neutral";

const KICKER_STYLES: Record<FtoKickerTone, { bg: string; color: string; border: string }> = {
  claret: {
    bg: "var(--fto-claret-soft)",
    color: "var(--fto-claret)",
    border: "var(--fto-claret)",
  },
  teal: {
    bg: "var(--fto-teal-soft)",
    color: "var(--fto-teal)",
    border: "var(--fto-teal)",
  },
  oxford: {
    bg: "var(--fto-bg-tint)",
    color: "var(--fto-oxford)",
    border: "var(--fto-oxford)",
  },
  jade: {
    bg: "var(--fto-jade-soft)",
    color: "var(--fto-jade)",
    border: "var(--fto-jade)",
  },
  crimson: {
    bg: "var(--fto-crimson-soft)",
    color: "var(--fto-crimson)",
    border: "var(--fto-crimson)",
  },
  mandarin: {
    bg: "var(--fto-mandarin-soft)",
    color: "var(--fto-mandarin)",
    border: "var(--fto-mandarin)",
  },
  neutral: {
    bg: "var(--fto-bg-tint)",
    color: "var(--fto-ink-secondary)",
    border: "var(--fto-border-strong)",
  },
};

export function FtoKicker({
  tone = "claret",
  solid = false,
  live = false,
  children,
}: {
  tone?: FtoKickerTone;
  solid?: boolean;
  live?: boolean;
  children: React.ReactNode;
}) {
  const s = KICKER_STYLES[tone];
  const solidStyle: React.CSSProperties =
    tone === "claret"
      ? { backgroundColor: "var(--fto-claret)", color: "var(--fto-ink-on-claret)" }
      : tone === "teal"
        ? { backgroundColor: "var(--fto-teal)", color: "var(--fto-ink-on-teal)" }
        : { backgroundColor: s.bg, color: s.color };

  return (
    <span
      style={{
        fontFamily: "var(--fto-font-sans)",
        borderRadius: "var(--fto-radius-none)",
        ...(solid
          ? solidStyle
          : {
              backgroundColor: s.bg,
              color: s.color,
              borderLeft: `2px solid ${s.border}`,
            }),
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap"
    >
      {live ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: "currentColor" }}
          className="fto-live-dot h-1.5 w-1.5 shrink-0"
        />
      ) : null}
      {children}
    </span>
  );
}

export function FtoCard({
  surface = "card",
  topRule = "none",
  className = "",
  children,
}: {
  surface?: "paper" | "tint" | "card" | "white" | "slate";
  topRule?: "none" | "ink" | "claret" | "teal";
  className?: string;
  children: React.ReactNode;
}) {
  const bgMap = {
    paper: "var(--fto-bg-paper)",
    tint: "var(--fto-bg-tint)",
    card: "var(--fto-bg-card)",
    white: "var(--fto-bg-white)",
    slate: "var(--fto-bg-slate)",
  };
  const topBorderMap = {
    none: undefined,
    ink: "3px solid var(--fto-border-ink)",
    claret: "3px solid var(--fto-claret)",
    teal: "3px solid var(--fto-teal)",
  };
  return (
    <div
      style={{
        backgroundColor: bgMap[surface],
        borderColor: surface === "slate" ? "var(--fto-bg-slate)" : "var(--fto-border-strong)",
        borderTop: topBorderMap[topRule],
        borderRadius: "var(--fto-radius-none)",
        color: surface === "slate" ? "var(--fto-ink-on-slate)" : "var(--fto-ink)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function FtoSwitch({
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
        backgroundColor: checked ? "var(--fto-teal)" : "var(--fto-bg-tint)",
        borderColor: checked ? "var(--fto-teal)" : "var(--fto-border-strong)",
        borderRadius: "var(--fto-radius-none)",
      }}
      className="fto-press-motion inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--fto-ink-on-teal)" : "var(--fto-ink-secondary)",
          borderRadius: "var(--fto-radius-none)",
        }}
        className={`block h-4.5 w-4.5 transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export interface FtoMarketQuote {
  symbol: string;
  label: { zh: string; en: string };
  value: string;
  delta: string;
  direction: "up" | "down" | "flat";
  unit?: string;
}

export const FTO_MARKET_QUOTES: FtoMarketQuote[] = [
  {
    symbol: "US 10Y",
    label: { zh: "美债10年", en: "US 10Y Treasury" },
    value: "4.28%",
    delta: "+4.2 bps",
    direction: "up",
  },
  {
    symbol: "UK 10Y",
    label: { zh: "英债10年", en: "UK 10Y Gilt" },
    value: "4.16%",
    delta: "-2.1 bps",
    direction: "down",
  },
  {
    symbol: "DE 10Y",
    label: { zh: "德债10年", en: "Bund 10Y" },
    value: "2.44%",
    delta: "+1.5 bps",
    direction: "up",
  },
  {
    symbol: "EUR/USD",
    label: { zh: "欧元/美元", en: "EUR / USD" },
    value: "1.0842",
    delta: "+0.24%",
    direction: "up",
  },
  {
    symbol: "GBP/USD",
    label: { zh: "英镑/美元", en: "GBP / USD" },
    value: "1.2718",
    delta: "-0.11%",
    direction: "down",
  },
  {
    symbol: "BRENT",
    label: { zh: "布伦特原油", en: "Brent Crude" },
    value: "$81.64",
    delta: "+0.86%",
    direction: "up",
  },
];

export function FtoTickerChip({
  quote,
  locale = "zh",
  flashKey = 0,
}: {
  quote: FtoMarketQuote;
  locale?: FtoLocale;
  flashKey?: number;
}) {
  const isZh = locale === "zh";
  const deltaColor =
    quote.direction === "up"
      ? "var(--fto-jade)"
      : quote.direction === "down"
        ? "var(--fto-crimson)"
        : "var(--fto-ink-muted)";

  return (
    <div
      key={flashKey}
      style={{ borderColor: "var(--fto-border-strong)" }}
      className={`flex min-w-0 items-center justify-between gap-3 border-r px-3 py-1.5 last:border-r-0 ${
        flashKey > 0 ? "fto-ticker-flash" : ""
      }`}
    >
      <div className="min-w-0">
        <div
          style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-sans)" }}
          className="truncate text-[11px] font-bold tracking-[0.04em] uppercase"
        >
          {isZh ? quote.label.zh : quote.symbol}
        </div>
        <div
          style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-mono)" }}
          className="fto-tabular text-xs font-semibold"
        >
          {quote.value}
        </div>
      </div>
      <span
        style={{ color: deltaColor, fontFamily: "var(--fto-font-mono)" }}
        className="fto-tabular inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold"
      >
        {quote.direction === "up" ? (
          <FtoIcon icon={ArrowUpRight} size="xs" />
        ) : quote.direction === "down" ? (
          <FtoIcon icon={ArrowDownRight} size="xs" />
        ) : null}
        {quote.delta}
      </span>
    </div>
  );
}

export function FtoMastheadBar({
  locale = "zh",
  editionLabel,
  rightSlot,
}: {
  locale?: FtoLocale;
  editionLabel?: string;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  return (
    <header style={{ borderColor: "var(--fto-border-strong)" }} className="border-b">
      {/* Top Slate Utility Strip */}
      <div
        style={{
          backgroundColor: "var(--fto-bg-slate)",
          color: "var(--fto-ink-on-slate)",
          fontFamily: "var(--fto-font-mono)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.06em] uppercase">
            <FtoIcon icon={Globe} size="xs" />
            <span>{editionLabel ?? (isZh ? "伦敦 · 国际金融版" : "LONDON · GLOBAL EDITION")}</span>
          </span>
          <span style={{ color: "var(--fto-ink-on-slate-muted)" }} className="hidden sm:inline">
            |
          </span>
          <span style={{ color: "var(--fto-ink-on-slate-muted)" }} className="fto-tabular">
            {isZh ? "2026年11月23日 · 06:45 GMT" : "MON 23 NOV 2026 · 06:45 GMT"}
          </span>
        </div>
        <div className="flex items-center gap-2">{rightSlot}</div>
      </div>

      {/* Classic Broadsheet Wordmark */}
      <div className="fto-double-rule flex flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <MeridianLedgerMark className="h-8 w-8" />
          <div className="text-left">
            <div
              style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
              className="text-xl font-bold tracking-[-0.015em] sm:text-2xl"
            >
              {isZh ? "子午财经报 · The Meridian Ledger" : "THE MERIDIAN LEDGER"}
            </div>
            <div
              style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-sans)" }}
              className="text-[11px] tracking-[0.08em] uppercase"
            >
              {isZh
                ? "全球资本市场、主权债市与产业深度报道"
                : "GLOBAL MARKETS, SOVEREIGN DEBT & ECONOMIC INTELLIGENCE"}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FtoKicker tone="claret" live>
            {isZh ? "盘前行情实时更新" : "LIVE MARKETS DESK"}
          </FtoKicker>
          <span
            style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
            className="fto-tabular text-[11px]"
          >
            {isZh ? "第 42,108 期" : "ISSUE NO. 42,108"}
          </span>
        </div>
      </div>
    </header>
  );
}

export default function FinancialTimesPrimitivesDemo({
  locale = "zh",
}: {
  locale?: FtoLocale;
}) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [tickCount, setTickCount] = React.useState(0);
  const [sampleEmail, setSampleEmail] = React.useState("desk-invalid-email");
  const [audioBrief, setAudioBrief] = React.useState(true);
  const [lateEdition, setLateEdition] = React.useState(false);

  const emailInvalid =
    sampleEmail.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sampleEmail.trim());

  const activeQuotes: FtoMarketQuote[] = React.useMemo(() => {
    const shift = tickCount % 2 === 1;
    return [
      {
        ...FTO_MARKET_QUOTES[0],
        value: shift ? "4.31%" : "4.28%",
        delta: shift ? "+7.1 bps" : "+4.2 bps",
        direction: "up",
      },
      {
        ...FTO_MARKET_QUOTES[1],
        value: shift ? "4.14%" : "4.16%",
        delta: shift ? "-4.0 bps" : "-2.1 bps",
        direction: "down",
      },
      {
        ...FTO_MARKET_QUOTES[3],
        value: shift ? "1.0865" : "1.0842",
        delta: shift ? "+0.45%" : "+0.24%",
        direction: "up",
      },
    ];
  }, [tickCount]);

  const swatches = [
    { token: "--fto-bg-paper", name: isZh ? "三文鱼新闻纸" : "Salmon Paper", hex: "#fff1e5" },
    { token: "--fto-bg-tint", name: isZh ? "暖麦分栏底" : "Warm Wheat Tint", hex: "#f2dfce" },
    { token: "--fto-teal", name: isZh ? "牛津青绿" : "FT Oxford Teal", hex: "#0d7680" },
    { token: "--fto-claret", name: isZh ? "酒红栏标" : "Claret Kicker", hex: "#990f3d" },
    { token: "--fto-bg-slate", name: isZh ? "晚报石板灰" : "Late Slate", hex: "#262a33" },
  ];

  const triggerLoading = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1100);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--fto-bg)",
        color: "var(--fto-ink)",
        fontFamily: "var(--fto-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      <FtoMastheadBar
        locale={locale}
        rightSlot={
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
            <FtoIcon icon={ShieldCheck} size="xs" />
            <span>ORIGAMI · 0PX</span>
          </span>
        }
      />

      <div className="mx-auto max-w-5xl space-y-8 px-4 pt-7 sm:px-6">
        {/* Hero Broadsheet Specimen Header */}
        <FtoCard surface="tint" topRule="ink" className="p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <FtoKicker tone="claret" solid>
                {isZh ? "大报原语规范 · TN-BRAND-061" : "BROADSHEET SPECIMEN · TN-BRAND-061"}
              </FtoKicker>
              <h1
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-2xl leading-[1.1] font-bold tracking-[-0.02em] sm:text-4xl"
              >
                {isZh
                  ? "三文鱼粉新闻纸与 0px 锐利分栏原语实验室"
                  : "Salmon Paper, Oxford Teal & 0px Broadsheet Primitives"}
              </h1>
              <p
                style={{ fontFamily: "var(--fto-font-body-serif)", color: "var(--fto-ink-secondary)" }}
                className="text-sm leading-relaxed sm:text-[15px]"
              >
                {isZh
                  ? "遵循 Financial Times Origami 印刷纪律：亮色使用 #fff1e5 三文鱼纸阶配 #e6d9ce 精细分栏线，暗色切换至晚报石板灰 (#1a1d21 / #24282e) 并保留暖纸高亮标题。"
                  : "Built on Financial Times Origami press discipline: #fff1e5 salmon newsprint layered with #f2dfce wheat tints and #e6d9ce column hairlines, shifting cleanly to late-edition slate (#1a1d21 / #24282e) in dark mode."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{
                  borderColor: "var(--fto-border-ink)",
                  color: "var(--fto-ink-strong)",
                  fontFamily: "var(--fto-font-mono)",
                }}
                className="fto-tabular border px-3 py-1.5 text-xs font-semibold"
              >
                RADIUS: 0PX
              </span>
              <span
                style={{
                  backgroundColor: "var(--fto-teal)",
                  color: "var(--fto-ink-on-teal)",
                  fontFamily: "var(--fto-font-mono)",
                }}
                className="fto-tabular px-3 py-1.5 text-xs font-semibold"
              >
                WCAG AA+
              </span>
            </div>
          </div>

          {/* Paper & Ink Calibration Strip */}
          <div
            style={{ borderColor: "var(--fto-border-strong)" }}
            className="mt-6 grid grid-cols-2 gap-3 border-t pt-5 sm:grid-cols-5"
          >
            {swatches.map((sw) => (
              <div
                key={sw.token}
                style={{
                  backgroundColor: "var(--fto-bg-card)",
                  borderColor: "var(--fto-border-strong)",
                }}
                className="min-w-0 border p-2.5"
              >
                <div
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--fto-border-strong)",
                  }}
                  className="mb-2 h-8 w-full border"
                />
                <div
                  style={{ color: "var(--fto-ink-strong)" }}
                  className="truncate text-xs font-bold"
                >
                  {sw.name}
                </div>
                <div
                  style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                  className="truncate text-[10px]"
                >
                  {sw.hex}
                </div>
              </div>
            ))}
          </div>
        </FtoCard>

        {/* 1. Buttons & Editorial Kickers */}
        <section className="grid gap-5 lg:grid-cols-12">
          <FtoCard surface="card" topRule="teal" className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-lg font-bold"
              >
                {isZh ? "1. 0px 按钮矩阵与栏标体系" : "1. Sharp 0px Buttons & Section Kickers"}
              </h2>
              <FtoKicker tone="teal">{isZh ? "零圆角约束" : "ZERO RADIUS"}</FtoKicker>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <FtoButton variant="teal">
                <FtoIcon icon={Newspaper} size="sm" />
                <span>{isZh ? "订阅电子大报" : "Subscribe"}</span>
              </FtoButton>
              <FtoButton variant="claret">
                <FtoIcon icon={BookOpen} size="sm" />
                <span>{isZh ? "深度评论" : "Opinion Desk"}</span>
              </FtoButton>
              <FtoButton variant="slate">
                <span>{isZh ? "晚报特刊" : "Late Edition"}</span>
              </FtoButton>
              <FtoButton variant="outline">
                <FtoIcon icon={Bookmark} size="sm" />
                <span>{isZh ? "加入收藏" : "Save Story"}</span>
              </FtoButton>
              <FtoButton variant="ghost" size="sm">
                <span>{isZh ? "查看全部债市" : "All Bond Yields"}</span>
              </FtoButton>
              <FtoButton variant="danger" size="sm">
                <span>{isZh ? "取消订阅" : "Cancel Pass"}</span>
              </FtoButton>
            </div>

            <div
              style={{ borderColor: "var(--fto-border)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-4"
            >
              <FtoKicker tone="claret" live>
                {isZh ? "突发 · 央行决议" : "BREAKING · CENTRAL BANKS"}
              </FtoKicker>
              <FtoKicker tone="teal">{isZh ? "全球债市" : "SOVEREIGN DEBT"}</FtoKicker>
              <FtoKicker tone="oxford">{isZh ? "数据分析" : "DATA BRIEFING"}</FtoKicker>
              <FtoKicker tone="jade">{isZh ? "上涨 +1.4%" : "RALLY +1.4%"}</FtoKicker>
              <FtoKicker tone="crimson">{isZh ? "下跌 -0.9%" : "SLIDE -0.9%"}</FtoKicker>
              <FtoKicker tone="mandarin">{isZh ? "盘后延迟" : "DELAYED 15M"}</FtoKicker>
            </div>
          </FtoCard>

          {/* 2. Live Ticker Flash & Switches */}
          <FtoCard surface="card" topRule="claret" className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-lg font-bold"
              >
                {isZh ? "2. 实时债汇跳动与开关" : "2. Market Tick & Edition Switches"}
              </h2>
              <FtoButton variant="outline" size="sm" onClick={() => setTickCount((c) => c + 1)}>
                <FtoIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "模拟行情刷新" : "Simulate Tick"}</span>
              </FtoButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--fto-bg-tint)",
                borderColor: "var(--fto-border-strong)",
              }}
              className="grid grid-cols-1 border sm:grid-cols-3 lg:grid-cols-1"
            >
              {activeQuotes.map((q) => (
                <div
                  key={q.symbol}
                  style={{ borderColor: "var(--fto-border-strong)" }}
                  className="border-b last:border-b-0"
                >
                  <FtoTickerChip quote={q} locale={locale} flashKey={tickCount} />
                </div>
              ))}
            </div>

            <div
              style={{ borderColor: "var(--fto-border)" }}
              className="space-y-3 border-t pt-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div
                    style={{ color: "var(--fto-ink-strong)" }}
                    className="text-xs font-semibold"
                  >
                    {isZh ? "每日语音早报（伦敦 06:00）" : "Daily Audio Briefing (06:00 GMT)"}
                  </div>
                  <div style={{ color: "var(--fto-ink-muted)" }} className="text-[11px]">
                    {isZh ? "12 分钟全球宏观与债市速递" : "12-minute global macro & yields digest"}
                  </div>
                </div>
                <FtoSwitch
                  checked={audioBrief}
                  onChange={setAudioBrief}
                  ariaLabel={isZh ? "切换每日语音早报" : "Toggle Daily Audio Briefing"}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div
                    style={{ color: "var(--fto-ink-strong)" }}
                    className="text-xs font-semibold"
                  >
                    {isZh ? "晚报收盘自动推送" : "Late-Edition Close Dispatch"}
                  </div>
                  <div style={{ color: "var(--fto-ink-muted)" }} className="text-[11px]">
                    {isZh ? "欧美股市收盘后 15 分钟送达" : "Delivered 15m after NY closing bell"}
                  </div>
                </div>
                <FtoSwitch
                  checked={lateEdition}
                  onChange={setLateEdition}
                  ariaLabel={isZh ? "切换晚报收盘推送" : "Toggle Late-Edition Close Dispatch"}
                />
              </div>
            </div>
          </FtoCard>
        </section>

        {/* 3. 7-State Boundary Lab: Loading, Disabled, Error & Skeleton */}
        <section className="grid gap-5 lg:grid-cols-12">
          <FtoCard surface="card" topRule="ink" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-lg font-bold"
              >
                {isZh ? "3. 表单校验与错误边界态" : "3. Inline Validation & Error Boundary"}
              </h2>
              <FtoKicker tone={emailInvalid ? "crimson" : "jade"}>
                {emailInvalid
                  ? isZh
                    ? "校验未通过"
                    : "INVALID"
                  : isZh
                    ? "格式合法"
                    : "VALID"}
              </FtoKicker>
            </div>

            <FtoTextField
              id="fto-lab-email"
              label={isZh ? "机构订阅邮箱" : "Institutional Subscriber Email"}
              value={sampleEmail}
              onChange={(e) => setSampleEmail(e.target.value)}
              placeholder="analyst@meridian-fund.co.uk"
              hint={
                isZh
                  ? "输入有效邮箱（如 desk@meridian.org）可实时解除错误态"
                  : "Enter a valid address (e.g. desk@meridian.org) to clear the alert"
              }
              error={
                emailInvalid
                  ? isZh
                    ? "请输入包含 @ 与完整域名的有效机构邮箱地址。"
                    : "Enter a valid institutional email address including @ and domain."
                  : null
              }
            />

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <FtoButton variant="teal" loading={simLoading} onClick={triggerLoading}>
                <span>
                  {simLoading
                    ? isZh
                      ? "正在同步行情..."
                      : "Syncing Desk..."
                    : isZh
                      ? "触发加载态 (1.1s)"
                      : "Trigger Loading (1.1s)"}
                </span>
              </FtoButton>
              <FtoButton variant="outline" disabled>
                <span>{isZh ? "禁用按钮态" : "Disabled State"}</span>
              </FtoButton>
            </div>
          </FtoCard>

          <FtoCard surface="card" topRule="ink" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-lg font-bold"
              >
                {isZh ? "4. 研报骨架屏与加载反馈" : "4. Briefing Skeleton & Async Slot"}
              </h2>
              <FtoButton
                variant="outline"
                size="sm"
                onClick={() => setShowSkeleton((prev) => !prev)}
              >
                <FtoIcon icon={Clock} size="xs" />
                <span>
                  {showSkeleton
                    ? isZh
                      ? "展示已加载内容"
                      : "Show Loaded Story"
                    : isZh
                      ? "预览骨架加载态"
                      : "Preview Skeleton"}
                </span>
              </FtoButton>
            </div>

            {showSkeleton ? (
              <div className="space-y-3 pt-1">
                <FtoSkeleton className="h-3.5 w-28" />
                <FtoSkeleton className="h-6 w-11/12" />
                <FtoSkeleton className="h-4 w-full" />
                <FtoSkeleton className="h-4 w-4/5" />
                <div className="flex items-center gap-2 pt-2">
                  <FtoSpinner size={14} />
                  <span style={{ color: "var(--fto-ink-muted)" }} className="text-xs">
                    {isZh ? "正在拉取伦敦债券交易台最新报价..." : "Fetching London bond desk wire..."}
                  </span>
                </div>
              </div>
            ) : (
              <article className="space-y-2.5 pt-1">
                <FtoKicker tone="claret">{isZh ? "主权债市 · 深度" : "SOVEREIGN DEBT · ANALYSIS"}</FtoKicker>
                <h3
                  style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                  className="text-xl leading-snug font-bold"
                >
                  {isZh
                    ? "欧洲央行缩表节奏放缓，十年期德债与英债利差收窄至季度低点"
                    : "Eurozone balance-sheet taper narrows Bund–Gilt 10-year spread to quarterly low"}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--fto-font-body-serif)",
                    color: "var(--fto-ink-secondary)",
                  }}
                  className="text-sm leading-relaxed"
                >
                  {isZh
                    ? "机构配置资金重返中长久期主权债，交易员预计明年一季度基准利率曲线将进一步趋平。"
                    : "Institutional duration demand returns to core European paper as rate desks price a flatter first-quarter curve."}
                </p>
                <div
                  style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                  className="fto-tabular flex items-center gap-3 pt-1 text-[11px]"
                >
                  <span className="inline-flex items-center gap-1">
                    <FtoIcon icon={TrendingUp} size="xs" />
                    DE-UK 10Y: -172 bps
                  </span>
                  <span>·</span>
                  <span>{isZh ? "记者：林澈 · 伦敦" : "BY C. LIN · LONDON"}</span>
                </div>
              </article>
            )}
          </FtoCard>
        </section>
      </div>
    </div>
  );
}
