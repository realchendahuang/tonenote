import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  CreditCard,
  Globe,
  KeyRound,
  Lock,
  Play,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wallet,
  Webhook,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Meridian Pay geometric prism mark (zero proprietary Stripe wordmarks or logos).
 */
export function MeridianMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="var(--str-accent-strong)" />
      <path
        d="M7 17.5L13.5 9.5L16.8 14L21 8.5"
        stroke="var(--str-on-color)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 20.5H21" stroke="var(--str-cyan)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Signature Stripe Hover Arrow:
 * At rest renders a crisp chevron `>`; on parent hover (`.str-arrow-trigger`)
 * reveals the horizontal shaft and glides +3px to form `→`.
 */
export function StripeHoverArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M1 5H8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        className="str-arrow-stem"
      />
      <path
        d="M3.5 1.75L6.75 5L3.5 8.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="str-arrow-head"
      />
    </svg>
  );
}

export type StripeIconSize = "xs" | "sm" | "md" | "lg";

const STRIPE_ICON_SPECS: Record<StripeIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function StripeIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: StripeIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = STRIPE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room Payment Rail Isometric Glyph Badges (zero trademarked card or brand marks).
 */
export type StripeRailGlyphKind = "payments" | "billing" | "radar" | "connect";

export function StripeRailGlyph({
  kind,
  className = "h-10 w-10",
}: {
  kind: StripeRailGlyphKind;
  className?: string;
}) {
  switch (kind) {
    case "payments":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="var(--str-accent-soft)" />
          <rect x="8" y="13" width="24" height="15" rx="3.5" fill="var(--str-accent-strong)" />
          <path d="M8 18.5H32" stroke="var(--str-cyan)" strokeWidth="2.4" />
          <rect x="11.5" y="22.5" width="7" height="2.4" rx="1.2" fill="var(--str-on-color)" />
        </svg>
      );
    case "billing":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="var(--str-cyan-soft)" />
          <rect x="9" y="10" width="22" height="20" rx="4" fill="var(--str-code-bg)" />
          <path
            d="M14 23L18.5 18.5L22 21.5L27 15.5"
            stroke="var(--str-cyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="15.5" r="2.2" fill="var(--str-gold)" />
        </svg>
      );
    case "radar":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="rgba(255, 122, 89, 0.14)" />
          <path
            d="M20 9L30 13.2V20.5C30 25.8 25.7 29.9 20 31.5C14.3 29.9 10 25.8 10 20.5V13.2L20 9Z"
            fill="var(--str-coral)"
          />
          <path
            d="M16.2 20.4L18.8 23L24.2 17.4"
            stroke="var(--str-on-color)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "connect":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="var(--str-green-soft)" />
          <circle cx="14" cy="20" r="5" fill="var(--str-green)" />
          <circle cx="26" cy="14" r="4" fill="var(--str-accent)" />
          <circle cx="26" cy="26" r="4" fill="var(--str-cyan)" />
          <path
            d="M18.5 17.8L22.5 15.6M18.5 22.2L22.5 24.4"
            stroke="var(--str-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function StripeSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const dims =
    size === "lg"
      ? { width: 28, height: 28, borderWidth: 3 }
      : size === "md"
        ? { width: 18, height: 18, borderWidth: 2 }
        : { width: 14, height: 14, borderWidth: 2 };
  return (
    <span
      role="status"
      aria-label={label}
      style={dims}
      className={`str-spinner shrink-0 ${className}`}
    />
  );
}

export function StripeSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`str-skeleton ${className}`} />;
}

export function StripeInput({
  id,
  label,
  helperText,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
}) {
  const errId = error ? `${id}-error` : undefined;
  return (
    <div className="space-y-1">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[11px] font-semibold text-[var(--str-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={errId}
        style={{
          backgroundColor: "var(--str-bg)",
          borderColor: error ? "var(--str-red)" : "var(--str-border-strong)",
          color: "var(--str-ink-strong)",
          fontFamily: "var(--str-font-sans)",
        }}
        className={`str-focus h-9.5 w-full rounded-[6px] border px-3 text-xs outline-none focus:border-[var(--str-accent)] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      {error ? (
        <p id={errId} role="alert" className="text-[11px] font-medium text-[var(--str-red-ink)]">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-[var(--str-ink-muted)]">{helperText}</p>
      ) : null}
    </div>
  );
}

export interface StripeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "blurple" | "navy" | "cyan" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  loading?: boolean;
}

export function StripeButton({
  variant = "blurple",
  size = "md",
  arrow = false,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: StripeButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[15px] gap-2"
        : "h-9.5 px-4 text-sm gap-1.5";

  const styleMap: Record<NonNullable<StripeButtonProps["variant"]>, React.CSSProperties> = {
    blurple: {
      backgroundColor: "var(--str-accent-strong)",
      color: "var(--str-on-color)",
      boxShadow: "var(--str-shadow-xs)",
    },
    navy: {
      backgroundColor: "var(--str-ink)",
      color: "var(--str-bg)",
      boxShadow: "var(--str-shadow-xs)",
    },
    cyan: {
      backgroundColor: "var(--str-cyan)",
      color: "var(--str-on-cyan)",
    },
    outline: {
      backgroundColor: "var(--str-bg-card)",
      color: "var(--str-ink)",
      border: "1px solid var(--str-border-strong)",
      boxShadow: "var(--str-shadow-xs)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--str-accent-ink)",
    },
    glass: {
      backgroundColor: "rgba(10, 37, 64, 0.58)",
      color: "var(--str-on-color)",
      border: "1px solid rgba(255, 255, 255, 0.34)",
      backdropFilter: "blur(10px)",
    },
  };

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--str-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "str-btn-motion str-arrow-trigger str-focus inline-flex select-none items-center justify-center rounded-full font-semibold whitespace-nowrap cursor-pointer",
        variant === "ghost" ? "hover:bg-[var(--str-accent-soft)]" : "hover:brightness-105",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <StripeSpinner
          size="sm"
          className={
            variant === "blurple" || variant === "glass"
              ? "!border-white/30 !border-t-white"
              : variant === "navy"
                ? "!border-[var(--str-bg)]/30 !border-t-[var(--str-bg)]"
                : ""
          }
        />
      ) : null}
      <span>{children}</span>
      {!loading && arrow ? <StripeHoverArrow /> : null}
    </button>
  );
}

export type StripeBadgeTone = "succeeded" | "pending" | "disputed" | "blurple" | "cyan" | "neutral";

const BADGE_STYLES: Record<StripeBadgeTone, { bg: string; color: string; dot: string }> = {
  succeeded: {
    bg: "var(--str-green-soft)",
    color: "var(--str-green-ink)",
    dot: "var(--str-green)",
  },
  pending: {
    bg: "var(--str-amber-soft)",
    color: "var(--str-amber-ink)",
    dot: "var(--str-amber)",
  },
  disputed: {
    bg: "var(--str-red-soft)",
    color: "var(--str-red-ink)",
    dot: "var(--str-red)",
  },
  blurple: {
    bg: "var(--str-accent-soft)",
    color: "var(--str-accent-ink)",
    dot: "var(--str-accent)",
  },
  cyan: {
    bg: "var(--str-cyan-soft)",
    color: "var(--str-cyan-ink)",
    dot: "var(--str-cyan)",
  },
  neutral: {
    bg: "var(--str-bg-subtle)",
    color: "var(--str-ink-secondary)",
    dot: "var(--str-ink-muted)",
  },
};

export function StripeBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: StripeBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const s = BADGE_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        fontFamily: "var(--str-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: s.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "str-live-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export type StripeShadowLevel = "xs" | "sm" | "md" | "lg";

export function StripeElevationCard({
  level = "sm",
  interactive = false,
  className = "",
  children,
}: {
  level?: StripeShadowLevel;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-card)",
        borderColor: "var(--str-border)",
        boxShadow: `var(--str-shadow-${level})`,
      }}
      className={`rounded-[12px] border ${interactive ? "str-card-lift" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function StripeCurrencyFigure({
  symbol,
  whole,
  cents,
  delta,
  positive = true,
  size = "lg",
}: {
  symbol: string;
  whole: string;
  cents?: string;
  delta?: string;
  positive?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <div className="str-tabular flex flex-wrap items-baseline gap-2">
      <span
        style={{
          fontFamily: "var(--str-font-display)",
          color: "var(--str-ink-strong)",
        }}
        className={
          size === "lg"
            ? "text-[28px] leading-none font-bold tracking-[-0.03em] sm:text-[32px]"
            : "text-xl leading-none font-bold tracking-[-0.02em]"
        }
      >
        <span className="mr-0.5 text-[0.72em] font-semibold text-[var(--str-ink-muted)]">
          {symbol}
        </span>
        {whole}
        {cents ? (
          <span className="text-[0.65em] font-semibold text-[var(--str-ink-muted)]">.{cents}</span>
        ) : null}
      </span>
      {delta ? <StripeBadge tone={positive ? "succeeded" : "disputed"}>{delta}</StripeBadge> : null}
    </div>
  );
}

export function StripeSegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--str-bg-subtle)",
        borderColor: "var(--str-border)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[8px] border p-0.5"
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
              backgroundColor: active ? "var(--str-bg-card)" : "transparent",
              color: active ? "var(--str-ink-strong)" : "var(--str-ink-secondary)",
              boxShadow: active ? "var(--str-shadow-xs)" : "none",
              fontFamily: "var(--str-font-sans)",
            }}
            className="str-btn-motion str-focus cursor-pointer rounded-[6px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function StripeSwitch({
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
        backgroundColor: checked ? "var(--str-accent)" : "var(--str-border-strong)",
      }}
      className="str-btn-motion str-focus inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.5"
    >
      <span
        style={{
          backgroundColor: "var(--str-on-color)",
          boxShadow: "var(--str-shadow-xs)",
        }}
        className={`block h-4.5 w-4.5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-4.5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/**
 * Reusable Animated Diagonal Mesh Gradient Light-Field Backdrop.
 */
export function StripeMeshHeroBackdrop({
  diagonal = true,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        diagonal ? "str-diagonal-cut" : ""
      } ${className}`}
    >
      <div className="str-mesh-field h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,37,64,0.44) 0%, rgba(10,37,64,0.22) 52%, rgba(10,37,64,0.34) 100%)",
        }}
      />
    </div>
  );
}

const CURRENCY_RATES = {
  USD: {
    symbol: "$",
    mult: 1,
    volume: "2,482,910",
    cents: "40",
    mrr: "418,240",
    fee: "2.9% + 30¢",
  },
  EUR: {
    symbol: "€",
    mult: 0.92,
    volume: "2,284,277",
    cents: "56",
    mrr: "384,780",
    fee: "1.5% + €0.25",
  },
  CNY: {
    symbol: "¥",
    mult: 7.24,
    volume: "17,976,271",
    cents: "30",
    mrr: "3,028,057",
    fee: "2.2% + ¥1.80",
  },
  JPY: {
    symbol: "¥",
    mult: 154,
    volume: "382,368,140",
    cents: undefined,
    mrr: "64,408,960",
    fee: "3.6% + ¥0",
  },
} as const;

type CurrencyCode = keyof typeof CURRENCY_RATES;

const SHADOW_SPECS: {
  level: StripeShadowLevel;
  label: { zh: string; en: string };
  role: { zh: string; en: string };
  formula: string;
}[] = [
  {
    level: "xs",
    label: { zh: "XS · 接触基线", en: "XS · Contact Base" },
    role: { zh: "输入框、分段滑块、小型按钮", en: "Inputs, segmented thumbs, compact CTAs" },
    formula: "0 2px 5px -1px rgba(50,50,93,.14), 0 1px 3px -1px rgba(0,0,0,.12)",
  },
  {
    level: "sm",
    label: { zh: "SM · 仪表盘卡片", en: "SM · Dashboard Card" },
    role: {
      zh: "KPI 卡片、风控规则组、账本面板",
      en: "KPI cards, Radar rule groups, ledger panels",
    },
    formula: "0 6px 12px -2px rgba(50,50,93,.18), 0 3px 7px -3px rgba(0,0,0,.14)",
  },
  {
    level: "md",
    label: { zh: "MD · 悬停抬升", en: "MD · Hover Lift" },
    role: {
      zh: "可交互产品卡、下拉菜单、气泡浮层",
      en: "Interactive feature cards, dropdown menus",
    },
    formula: "0 13px 27px -5px rgba(50,50,93,.22), 0 8px 16px -8px rgba(0,0,0,.16)",
  },
  {
    level: "lg",
    label: { zh: "LG · 跨缝结账卡", en: "LG · Hero Checkout" },
    role: {
      zh: "跨对角光场悬浮结账窗与模态框",
      en: "Floating Checkout widgets crossing diagonal cuts",
    },
    formula: "0 30px 60px -10px rgba(50,50,93,.25), 0 18px 36px -18px rgba(0,0,0,.18)",
  },
];

export default function StripePrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [shadowLevel, setShadowLevel] = React.useState<StripeShadowLevel>("lg");
  const [currency, setCurrency] = React.useState<CurrencyCode>("USD");
  const [selectedIcon, setSelectedIcon] = React.useState<string>("card");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);
  const [meshDiagonal, setMeshDiagonal] = React.useState(true);

  const activeShadow = SHADOW_SPECS.find((s) => s.level === shadowLevel) ?? SHADOW_SPECS[3];
  const cur = CURRENCY_RATES[currency];

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const iconList = [
    { id: "card", icon: CreditCard, label: isZh ? "收单卡组" : "Payments" },
    { id: "shield", icon: ShieldCheck, label: isZh ? "Radar 风控" : "Radar Guard" },
    { id: "webhook", icon: Webhook, label: isZh ? "Webhook" : "Webhooks" },
    { id: "terminal", icon: Terminal, label: isZh ? "CLI 沙盒" : "CLI Sandbox" },
    { id: "globe", icon: Globe, label: isZh ? "全球清算" : "Global FX" },
    { id: "wallet", icon: Wallet, label: isZh ? "多币资金池" : "Treasury" },
    { id: "receipt", icon: Receipt, label: isZh ? "自动开票" : "Invoicing" },
    { id: "key", icon: KeyRound, label: isZh ? "受限密钥" : "API Keys" },
  ];

  const motionTracks = [
    {
      name: isZh ? "伸展箭头 · 180ms" : "Hover Arrow · 180ms",
      curve: "cubic-bezier(0.25, 1, 0.5, 1)",
      ms: 180,
      color: "var(--str-accent)",
    },
    {
      name: isZh ? "HDS 变色 · 240ms" : "HDS Color · 240ms",
      curve: "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      ms: 240,
      color: "var(--str-cyan)",
    },
    {
      name: isZh ? "主按钮抬升 · 300ms" : "Primary CTA · 300ms",
      curve: "cubic-bezier(0.25, 1, 0.5, 1)",
      ms: 300,
      color: "var(--str-coral)",
    },
    {
      name: isZh ? "结账回执 · 500ms" : "Checkout Settle · 500ms",
      curve: "cubic-bezier(0.33, 1, 0.68, 1)",
      ms: 500,
      color: "var(--str-green)",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-canvas)",
        color: "var(--str-ink)",
        fontFamily: "var(--str-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header Band with Live Diagonal Mesh Field */}
        <section className="relative overflow-hidden rounded-[16px] border border-[var(--str-border)] bg-[var(--str-bg-card)] shadow-[var(--str-shadow-md)]">
          <StripeMeshHeroBackdrop diagonal={meshDiagonal} />
          <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--str-hero-pill-bg)] px-3 py-1 text-xs font-semibold text-[var(--str-on-color)] backdrop-blur-sm">
                <MeridianMark className="h-4 w-4" />
                <span>
                  {isZh ? "Stripe 金融光感原语实验室" : "Stripe Financial Optics Primitives Lab"}
                </span>
              </div>
              <h1 className="str-display-hds text-2xl text-[var(--str-on-color)] drop-shadow-sm sm:text-4xl">
                {isZh
                  ? "流体光场、物理投影阶梯与等宽金融精度"
                  : "Mesh light-fields, layered physical shadows & tabular currency precision"}
              </h1>
              <p className="text-sm leading-relaxed text-white/90">
                {isZh
                  ? "基于 stripe.com 实测 724 项 HDS 变量与多层紫蓝投影构建：对角光场仅服务于品牌焦点，核心账务控件严格锚定冷静灰蓝画布与深海蓝墨色。"
                  : "Grounded in 724 live stripe.com HDS tokens and navy-tinted shadow optics: kinetic mesh color energizes the seam while financial workflows stay crisp and legible."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StripeButton variant="outline" size="sm" onClick={() => setMeshDiagonal((v) => !v)}>
                {meshDiagonal
                  ? isZh
                    ? "切换全幅光场"
                    : "Full Mesh Mode"
                  : isZh
                    ? "启用对角斜切"
                    : "Enable Diagonal Cut"}
              </StripeButton>
              <StripeButton variant="navy" size="sm" arrow>
                {isZh ? "悬停检验箭头" : "Hover Arrow CTA"}
              </StripeButton>
            </div>
          </div>
        </section>

        {/* 1. Multi-Layer Physical Shadow Ladder */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-lg font-bold tracking-[-0.02em]"
              >
                {isZh ? "1. 多层紫蓝物理投影阶梯" : "1. Multi-Layer Physical Shadow Ladder"}
              </h2>
              <p className="text-xs text-[var(--str-ink-secondary)]">
                {isZh
                  ? "点击切换 4 级实测阴影海拔（深紫蓝环境光 + 底部接触暗影）"
                  : "Inspect all 4 measured elevation tiers (navy-tinted diffusion + tight contact shadow)"}
              </p>
            </div>
            <StripeSegmentedControl
              value={shadowLevel}
              onChange={setShadowLevel}
              options={[
                { value: "xs", label: "XS" },
                { value: "sm", label: "SM" },
                { value: "md", label: "MD" },
                { value: "lg", label: "LG" },
              ]}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {SHADOW_SPECS.map((spec) => {
                const active = spec.level === shadowLevel;
                return (
                  <button
                    key={spec.level}
                    type="button"
                    onClick={() => setShadowLevel(spec.level)}
                    style={{
                      backgroundColor: "var(--str-bg-card)",
                      borderColor: active ? "var(--str-accent)" : "var(--str-border)",
                      boxShadow: `var(--str-shadow-${spec.level})`,
                    }}
                    className="str-btn-motion flex min-w-0 cursor-pointer flex-col justify-between rounded-[12px] border p-4 text-left"
                  >
                    <span
                      style={{ fontFamily: "var(--str-font-mono)" }}
                      className="break-all text-[11px] font-semibold uppercase text-[var(--str-accent-ink)]"
                    >
                      --str-shadow-{spec.level}
                    </span>
                    <div className="mt-6 space-y-1">
                      <div className="text-xs font-bold text-[var(--str-ink-strong)]">
                        {spec.label[locale]}
                      </div>
                      <div className="text-[11px] leading-snug text-[var(--str-ink-muted)]">
                        {spec.role[locale]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <StripeElevationCard
              level={shadowLevel}
              className="flex min-w-0 flex-col justify-between p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <StripeBadge tone="blurple" dot>
                  {activeShadow.label[locale]}
                </StripeBadge>
                <span
                  style={{ fontFamily: "var(--str-font-mono)" }}
                  className="text-[11px] text-[var(--str-ink-muted)]"
                >
                  level=&quot;{shadowLevel}&quot;
                </span>
              </div>
              <div className="my-4 min-w-0 space-y-1.5">
                <div className="text-sm font-semibold text-[var(--str-ink-strong)]">
                  {activeShadow.role[locale]}
                </div>
                <pre
                  style={{
                    backgroundColor: "var(--str-code-bg)",
                    color: "var(--str-code-ink)",
                    fontFamily: "var(--str-font-mono)",
                  }}
                  className="max-w-full overflow-x-auto rounded-[8px] p-3 text-[11px] leading-relaxed"
                >
                  <code>{`box-shadow: ${activeShadow.formula};`}</code>
                </pre>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--str-ink-muted)]">
                <span>{isZh ? "亮色：紫蓝环境光" : "Light: Navy-tinted ambient"}</span>
                <span>{isZh ? "暗色：冷调 1px 轮廓环" : "Dark: Cool 1px hairline rim"}</span>
              </div>
            </StripeElevationCard>
          </div>
        </section>

        {/* 2. Animated Arrow Buttons & Tabular Currency Metrics */}
        <section className="grid gap-5 lg:grid-cols-2">
          <StripeElevationCard level="sm" className="min-w-0 space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-base font-bold"
              >
                {isZh ? "2. 伸展箭头按钮与状态胶囊" : "2. Hover-Arrow CTAs & Status Pills"}
              </h2>
              <StripeBadge tone="cyan" dot pulse>
                {isZh ? "实时清算中" : "Live Rails"}
              </StripeBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <StripeButton variant="blurple" arrow>
                {isZh ? "立即接入收款" : "Start now"}
              </StripeButton>
              <StripeButton variant="navy" arrow>
                {isZh ? "联系企业顾问" : "Contact sales"}
              </StripeButton>
              <StripeButton variant="cyan" arrow>
                {isZh ? "查看 API 文档" : "Read docs"}
              </StripeButton>
              <StripeButton variant="outline" arrow>
                {isZh ? "下载对账单" : "Export CSV"}
              </StripeButton>
              <StripeButton variant="ghost" arrow>
                {isZh ? "查看路由详情" : "Inspect routing"}
              </StripeButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--str-border)] pt-3.5">
              <StripeBadge tone="succeeded" dot>
                {isZh ? "已清算 Succeeded" : "Succeeded"}
              </StripeBadge>
              <StripeBadge tone="pending" dot>
                {isZh ? "处理中 Pending" : "Pending"}
              </StripeBadge>
              <StripeBadge tone="disputed" dot>
                {isZh ? "争议拦截 Disputed" : "Disputed"}
              </StripeBadge>
              <StripeBadge tone="blurple">3DS2 Verified</StripeBadge>
              <StripeBadge tone="cyan">Instant Payout</StripeBadge>
            </div>
          </StripeElevationCard>

          <StripeElevationCard level="sm" className="min-w-0 space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-base font-bold"
              >
                {isZh ? "3. 等宽货币指标 (tabular-nums)" : "3. Tabular Currency Metrics"}
              </h2>
              <StripeSegmentedControl
                value={currency}
                onChange={setCurrency}
                options={[
                  { value: "USD", label: "USD" },
                  { value: "EUR", label: "EUR" },
                  { value: "CNY", label: "CNY" },
                  { value: "JPY", label: "JPY" },
                ]}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div
                style={{
                  backgroundColor: "var(--str-bg-canvas)",
                  borderColor: "var(--str-border)",
                }}
                className="rounded-[10px] border p-3.5"
              >
                <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--str-ink-muted)]">
                  {isZh ? "近 30 日总交易额" : "30-Day Gross Volume"}
                </div>
                <StripeCurrencyFigure
                  symbol={cur.symbol}
                  whole={cur.volume}
                  cents={cur.cents}
                  delta="+18.4%"
                  size="md"
                />
              </div>
              <div
                style={{
                  backgroundColor: "var(--str-bg-canvas)",
                  borderColor: "var(--str-border)",
                }}
                className="rounded-[10px] border p-3.5"
              >
                <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--str-ink-muted)]">
                  {isZh ? "月度经常性收入 (MRR)" : "Net Monthly Recurring"}
                </div>
                <StripeCurrencyFigure symbol={cur.symbol} whole={cur.mrr} delta="+9.2%" size="md" />
              </div>
            </div>

            <div className="str-tabular flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--str-ink-secondary)]">
              <span>
                {isZh ? "标准刷卡费率：" : "Standard card rate: "}
                <strong className="font-semibold text-[var(--str-ink-strong)]">{cur.fee}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--str-green-ink)]">
                <Check size={13} strokeWidth={2.4} />
                {isZh ? "切换币种列宽零抖动" : "Zero column jitter on switch"}
              </span>
            </div>
          </StripeElevationCard>
        </section>

        {/* 4. Icon Spec & Payment Rail Glyphs */}
        <StripeElevationCard level="sm" className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-base font-bold"
              >
                {isZh
                  ? "4. 1.75px 金融光学图标与模块徽标"
                  : "4. 1.75px Financial Icons & Rail Glyphs"}
              </h2>
              <p className="text-xs text-[var(--str-ink-secondary)]">
                {isZh
                  ? "lucide-react 统一校准至 1.75px 描边，搭配自研洁净模块徽标（零第三方商标）"
                  : "Calibrated 1.75px lucide-react strokes paired with clean-room modular product rail badges"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StripeRailGlyph kind="payments" className="h-9 w-9" />
              <StripeRailGlyph kind="billing" className="h-9 w-9" />
              <StripeRailGlyph kind="radar" className="h-9 w-9" />
              <StripeRailGlyph kind="connect" className="h-9 w-9" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {iconList.map((item) => {
              const active = selectedIcon === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIcon(item.id)}
                  style={{
                    backgroundColor: active ? "var(--str-accent-soft)" : "var(--str-bg-canvas)",
                    borderColor: active ? "var(--str-accent)" : "var(--str-border)",
                    color: active ? "var(--str-accent-ink)" : "var(--str-ink-secondary)",
                  }}
                  className="str-btn-motion flex cursor-pointer flex-col items-center gap-2 rounded-[10px] border px-2 py-3 text-center"
                >
                  <StripeIcon icon={item.icon} size="md" />
                  <span className="text-[11px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </StripeElevationCard>

        {/* 5. Crisp Cubic-Bezier Motion Lab */}
        <StripeElevationCard level="sm" className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-base font-bold"
              >
                {isZh
                  ? "5. 实测 stripe.com 贝塞尔动效赛道"
                  : "5. Measured stripe.com Cubic-Bezier Motion Lab"}
              </h2>
              <p className="text-xs text-[var(--str-ink-secondary)]">
                {isZh
                  ? "零橡皮筋回弹：所有金融动作以 ease-out-quart 干脆落位"
                  : "Zero rubber-band bounce: every financial interaction settles decisively on ease-out-quart"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--str-ink-secondary)]">
                <span>{isZh ? "慢动作 3x" : "Slow-Mo 3x"}</span>
                <StripeSwitch
                  checked={slowMo}
                  onChange={setSlowMo}
                  ariaLabel={isZh ? "切换慢动作" : "Toggle slow motion"}
                />
              </label>
              <StripeButton variant="blurple" size="sm" onClick={triggerRace}>
                <span className="inline-flex items-center gap-1.5">
                  {raceRun === 0 ? <Play size={12} /> : <RotateCcw size={12} />}
                  {isZh ? "重放赛道" : "Replay"}
                </span>
              </StripeButton>
            </div>
          </div>

          <div className="space-y-3">
            {motionTracks.map((t) => (
              <div
                key={`${t.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--str-bg-canvas)",
                  borderColor: "var(--str-border)",
                }}
                className="rounded-[10px] border p-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-semibold text-[var(--str-ink-strong)]">{t.name}</span>
                  <code
                    style={{ fontFamily: "var(--str-font-mono)" }}
                    className="text-[11px] text-[var(--str-ink-muted)]"
                  >
                    {t.curve}
                  </code>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--str-bg-subtle)]">
                  <div
                    style={{
                      width: raceOn ? "100%" : "6%",
                      backgroundColor: t.color,
                      transitionProperty: "width",
                      transitionDuration: `${t.ms * (slowMo ? 3 : 1)}ms`,
                      transitionTimingFunction: t.curve,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </StripeElevationCard>

        {/* 6. Boundary States: Loading, Skeleton & Validation Error */}
        <StripeElevationCard level="sm" className="grid gap-5 p-5 md:grid-cols-2">
          <div className="space-y-3">
            <h2
              style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
              className="text-base font-bold"
            >
              {isZh ? "6. 加载态、骨架屏与禁用边界" : "6. Loading, Skeleton & Disabled States"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <StripeButton variant="blurple" size="sm" loading>
                {isZh ? "授权清算中…" : "Authorizing…"}
              </StripeButton>
              <StripeButton variant="outline" size="sm" loading>
                {isZh ? "同步账本…" : "Syncing ledger…"}
              </StripeButton>
              <StripeButton variant="outline" size="sm" disabled>
                {isZh ? "已锁定" : "Locked"}
              </StripeButton>
            </div>
            <div className="space-y-2 border-t border-[var(--str-border)] pt-3">
              <div className="flex items-center gap-2.5">
                <StripeSpinner size="sm" />
                <StripeSpinner size="md" />
                <span className="text-xs text-[var(--str-ink-secondary)]">
                  {isZh ? "清算行骨架占位" : "Settlement row skeleton placeholders"}
                </span>
              </div>
              <StripeSkeleton className="h-3.5 w-4/5" />
              <StripeSkeleton className="h-3.5 w-3/5" />
            </div>
          </div>

          <div className="space-y-3">
            <h2
              style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
              className="text-base font-bold"
            >
              {isZh ? "表单错误校验态 (aria-invalid)" : "Form Validation Error (aria-invalid)"}
            </h2>
            <StripeInput
              id="str-demo-iban"
              label={isZh ? "收款账户 IBAN / 路由编号" : "Settlement IBAN / Routing Number"}
              defaultValue="DE89-INVALID"
              readOnly
              error={
                isZh
                  ? "格式校验失败：请输入标准 22 位 SEPA IBAN 或 9 位 ABA 路由号。"
                  : "Invalid format: enter a standard 22-character SEPA IBAN or 9-digit ABA routing number."
              }
            />
          </div>
        </StripeElevationCard>
      </div>
    </div>
  );
}

export { Activity, ArrowUpRight, BarChart3, Lock, Sparkles, Zap };
