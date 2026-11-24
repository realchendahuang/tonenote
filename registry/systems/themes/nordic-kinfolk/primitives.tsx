import {
  AlertCircle,
  BookOpen,
  Clock,
  Coffee,
  Compass,
  Feather,
  Home,
  Layers,
  Leaf,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import * as React from "react";

export type NrdLocale = "zh" | "en";
export type NrdIconSize = "xs" | "sm" | "md" | "lg";
export type NrdPlateVariant = "vessel" | "window" | "fjord" | "loom";

/**
 * Clean-room architectural linen & stoneware monogram mark for Fjord & Linen.
 */
export function NrdEmblem({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M9 26V15C9 11.134 12.134 8 16 8C19.866 8 23 11.134 23 15V26"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="6" y1="26" x2="26" y2="26" stroke="var(--nrd-clay)" strokeWidth="1.2" />
      <circle cx="16" cy="15" r="2.2" fill="var(--nrd-sage)" />
    </svg>
  );
}

const NRD_ICON_SPEC: Record<NrdIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.45 },
  sm: { px: 16, stroke: 1.35 },
  md: { px: 18, stroke: 1.35 },
  lg: { px: 22, stroke: 1.25 },
};

/**
 * Calibrated 1.35px architectural drafting icon wrapper over lucide-react.
 */
export function NrdIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NrdIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NRD_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Quiet linen-ring loading indicator (honors prefers-reduced-motion).
 */
export function NrdLoader({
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
      className={`nrd-mono inline-flex items-center gap-2 text-xs text-[var(--nrd-slate-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`${dim} nrd-ring-spin shrink-0`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.24"
        />
        <path
          d="M12 3a9 9 0 0 1 8.485 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Architectural hairline & mineral-fill button with complete 7-state boundaries.
 */
export function NrdButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "sage" | "clay" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;
  const sizeCls =
    size === "sm"
      ? "px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "px-6 py-3 text-sm gap-2.5"
        : "px-4.5 py-2.5 text-xs gap-2";

  const styleMap: Record<"primary" | "sage" | "clay" | "outline" | "ghost", React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--nrd-slate)",
      color: "var(--nrd-on-slate)",
      borderColor: "var(--nrd-slate)",
    },
    sage: {
      backgroundColor: "var(--nrd-sage)",
      color: "var(--nrd-on-sage)",
      borderColor: "var(--nrd-sage)",
    },
    clay: {
      backgroundColor: "var(--nrd-clay)",
      color: "var(--nrd-on-clay)",
      borderColor: "var(--nrd-clay)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--nrd-ink)",
      borderColor: "var(--nrd-rule-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--nrd-ink-secondary)",
      borderColor: "transparent",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--nrd-radius-sm)",
        ...styleMap[variant],
      }}
      className={`nrd-transition inline-flex items-center justify-center border font-medium tracking-[0.06em] uppercase hover:opacity-88 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)] disabled:cursor-not-allowed disabled:opacity-45 ${sizeCls} ${className}`}
      {...rest}
    >
      {loading ? <NrdLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Editorial hairline form field with accessible aria-invalid and role="alert" error messaging.
 */
export function NrdInput({
  label,
  hint,
  error,
  id,
  className = "",
  disabled = false,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="nrd-mono block text-[11px] font-medium tracking-[0.14em] text-[var(--nrd-ink-secondary)] uppercase"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--nrd-error-soft)" : "var(--nrd-bg-elevated)",
          borderColor: error ? "var(--nrd-error)" : "var(--nrd-rule)",
          borderRadius: "var(--nrd-radius-sm)",
          color: "var(--nrd-ink)",
        }}
        className={`nrd-transition w-full border px-3.5 py-2.5 text-sm placeholder:text-[var(--nrd-ink-muted)] hover:border-[var(--nrd-rule-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs text-[var(--nrd-error-text)]"
        >
          <NrdIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--nrd-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Quiet editorial index pill grounded in natural mineral tints.
 */
export function NrdBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: "neutral" | "slate" | "sage" | "clay";
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<"neutral" | "slate" | "sage" | "clay", React.CSSProperties> = {
    neutral: {
      backgroundColor: "var(--nrd-bg-surface)",
      color: "var(--nrd-ink-secondary)",
      borderColor: "var(--nrd-rule)",
    },
    slate: {
      backgroundColor: "var(--nrd-slate-soft)",
      color: "var(--nrd-slate-text)",
      borderColor: "var(--nrd-rule)",
    },
    sage: {
      backgroundColor: "var(--nrd-sage-soft)",
      color: "var(--nrd-sage-text)",
      borderColor: "var(--nrd-rule)",
    },
    clay: {
      backgroundColor: "var(--nrd-clay-soft)",
      color: "var(--nrd-clay-text)",
      borderColor: "var(--nrd-rule)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--nrd-radius-sm)",
        ...styles[tone],
      }}
      className={`nrd-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.12em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Unhurried architectural toggle switch with hairline track.
 */
export function NrdToggle({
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
    <div className="flex min-w-0 items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--nrd-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--nrd-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nrd-sage)" : "var(--nrd-bg-tint)",
          borderColor: checked ? "var(--nrd-sage)" : "var(--nrd-rule-strong)",
        }}
        className="nrd-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nrd-on-sage)" : "var(--nrd-bg-elevated)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="nrd-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Hairline underlined editorial section tabs.
 */
export function NrdTabs({
  items,
  value,
  onChange,
  className = "",
}: {
  items: Array<{ id: string; label: string; count?: number }>;
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--nrd-rule)" }}
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 border-b ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              borderBottomColor: active ? "var(--nrd-clay)" : "transparent",
              color: active ? "var(--nrd-ink)" : "var(--nrd-ink-muted)",
            }}
            className="nrd-transition -mb-px inline-flex items-center gap-2 border-b-2 pb-2.5 text-xs font-medium tracking-[0.1em] uppercase hover:text-[var(--nrd-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="nrd-mono text-[10px] opacity-75">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 1px hairline divider with optional mono chapter index.
 */
export function NrdDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-[var(--nrd-rule)]" />
      {label ? (
        <span className="nrd-mono shrink-0 text-[10px] tracking-[0.2em] text-[var(--nrd-ink-muted)] uppercase">
          {label}
        </span>
      ) : null}
      <div className="h-px flex-1 bg-[var(--nrd-rule)]" />
    </div>
  );
}

/**
 * Clean-room Scandinavian architectural & stoneware editorial SVG plates.
 */
export function NrdEditorialPlate({
  variant,
  caption,
  indexCode,
  className = "",
}: {
  variant: NrdPlateVariant;
  caption?: string;
  indexCode?: string;
  className?: string;
}) {
  return (
    <figure
      style={{
        backgroundColor: "var(--nrd-bg-surface)",
        borderColor: "var(--nrd-rule)",
        borderRadius: "var(--nrd-radius-sm)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden p-5">
        {variant === "vessel" ? (
          <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="240" fill="var(--nrd-bg-elevated)" />
            <path
              d="M44 206V102C44 59 79 24 122 24C165 24 200 59 200 102V206"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
            <polygon points="154,58 302,206 154,206" fill="var(--nrd-slate)" opacity="0.11" />
            <line
              x1="20"
              y1="206"
              x2="300"
              y2="206"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
            <path
              d="M174 206C166 172 172 138 192 118H224C244 138 250 172 242 206H174Z"
              fill="var(--nrd-clay)"
              opacity="0.86"
            />
            <rect x="196" y="102" width="24" height="16" rx="1" fill="var(--nrd-clay-text)" />
            <path
              d="M208 102C208 74 224 52 254 40"
              stroke="var(--nrd-sage)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse
              cx="239"
              cy="53"
              rx="10"
              ry="4"
              transform="rotate(-24 239 53)"
              fill="var(--nrd-sage)"
            />
            <ellipse
              cx="223"
              cy="71"
              rx="8"
              ry="3.5"
              transform="rotate(26 223 71)"
              fill="var(--nrd-sage)"
              opacity="0.78"
            />
            <circle cx="110" cy="84" r="22" stroke="var(--nrd-rule-strong)" strokeWidth="1" />
          </svg>
        ) : null}

        {variant === "window" ? (
          <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="240" fill="var(--nrd-bg-elevated)" />
            <rect
              x="34"
              y="26"
              width="124"
              height="184"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
            <line x1="96" y1="26" x2="96" y2="210" stroke="var(--nrd-rule)" strokeWidth="1" />
            <line x1="34" y1="118" x2="158" y2="118" stroke="var(--nrd-rule)" strokeWidth="1" />
            <polygon
              points="158,36 292,126 292,210 158,210"
              fill="var(--nrd-clay)"
              opacity="0.12"
            />
            <polygon
              points="158,118 292,190 292,210 158,210"
              fill="var(--nrd-slate)"
              opacity="0.12"
            />
            <rect
              x="192"
              y="156"
              width="82"
              height="54"
              fill="var(--nrd-bg-surface)"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
            <path
              d="M214 156C214 143 224 134 233 134C242 134 252 143 252 156"
              fill="var(--nrd-sage)"
              opacity="0.72"
            />
          </svg>
        ) : null}

        {variant === "fjord" ? (
          <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="240" fill="var(--nrd-bg-elevated)" />
            <circle cx="242" cy="64" r="22" fill="var(--nrd-clay)" opacity="0.22" />
            <path
              d="M0 156L76 98L142 138L212 88L320 148V240H0V156Z"
              fill="var(--nrd-slate)"
              opacity="0.22"
            />
            <path
              d="M0 166L92 124L178 164L266 122L320 156V240H0V166Z"
              fill="var(--nrd-sage)"
              opacity="0.28"
            />
            <line
              x1="0"
              y1="176"
              x2="320"
              y2="176"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
            <line
              x1="40"
              y1="194"
              x2="152"
              y2="194"
              stroke="var(--nrd-slate)"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="184"
              y1="208"
              x2="284"
              y2="208"
              stroke="var(--nrd-slate)"
              strokeWidth="1"
              opacity="0.4"
            />
          </svg>
        ) : null}

        {variant === "loom" ? (
          <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="240" fill="var(--nrd-bg-elevated)" />
            {[56, 88, 120, 152, 184, 216, 248].map((x) => (
              <line
                key={x}
                x1={x}
                y1="28"
                x2={x}
                y2="212"
                stroke="var(--nrd-rule)"
                strokeWidth="1"
              />
            ))}
            {[60, 96, 132, 168].map((y, idx) => (
              <rect
                key={y}
                x="44"
                y={y}
                width="232"
                height="16"
                fill={idx % 2 === 0 ? "var(--nrd-clay)" : "var(--nrd-sage)"}
                opacity={idx % 2 === 0 ? "0.24" : "0.22"}
              />
            ))}
            <rect
              x="44"
              y="28"
              width="232"
              height="184"
              stroke="var(--nrd-rule-strong)"
              strokeWidth="1"
            />
          </svg>
        ) : null}
      </div>

      {caption || indexCode ? (
        <figcaption
          style={{ borderColor: "var(--nrd-rule)" }}
          className="flex items-center justify-between gap-3 border-t px-4 py-2.5 text-xs"
        >
          <span className="truncate text-[var(--nrd-ink-secondary)]">{caption}</span>
          {indexCode ? (
            <span className="nrd-mono shrink-0 text-[10px] tracking-[0.14em] text-[var(--nrd-ink-muted)] uppercase">
              {indexCode}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function NordicKinfolkPrimitivesDemo({ locale = "zh" }: { locale?: NrdLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState("vessels");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [quietDispatch, setQuietDispatch] = React.useState(true);
  const [linenNote, setLinenNote] = React.useState("");
  const [sampleError, setSampleError] = React.useState<string | undefined>(
    isZh ? "请输入有效邮箱以便寄送秋季样册。" : "Enter a valid email to reserve the autumn folio."
  );
  const [motionOpen, setMotionOpen] = React.useState(false);

  const SWATCHES = [
    { name: isZh ? "暖燕麦亚麻" : "Warm Oat Linen", token: "--nrd-bg", color: "var(--nrd-bg)" },
    {
      name: isZh ? "石膏原麻" : "Stone Flax",
      token: "--nrd-bg-surface",
      color: "var(--nrd-bg-surface)",
    },
    { name: isZh ? "峡湾岩灰" : "Fjord Slate", token: "--nrd-slate", color: "var(--nrd-slate)" },
    { name: isZh ? "北欧鼠尾草" : "Nordic Sage", token: "--nrd-sage", color: "var(--nrd-sage)" },
    { name: isZh ? "素陶黏土" : "Raw Clay", token: "--nrd-clay", color: "var(--nrd-clay)" },
  ];

  const ICONS = [
    { icon: Sun, label: isZh ? "晨光" : "Daylight" },
    { icon: Coffee, label: isZh ? "茶歇" : "Tea" },
    { icon: Leaf, label: isZh ? "植染" : "Botanical" },
    { icon: BookOpen, label: isZh ? "季刊" : "Monograph" },
    { icon: Home, label: isZh ? "居所" : "Atelier" },
    { icon: Feather, label: isZh ? "随笔" : "Essay" },
    { icon: Compass, label: isZh ? "峡湾" : "Fjord" },
    { icon: Wind, label: isZh ? "慢风" : "Stillness" },
  ];

  const MOTION_TRACKS = [
    {
      code: "180ms",
      label: isZh ? "发丝边界切换" : "Hairline Tint",
      spec: "--nrd-dur-hairline · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 180,
      accent: "var(--nrd-slate)",
    },
    {
      code: "280ms",
      label: isZh ? "仪式开关落定" : "Ritual Switch",
      spec: "--nrd-dur-toggle · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 280,
      accent: "var(--nrd-sage)",
    },
    {
      code: "480ms",
      label: isZh ? "画幅抽屉展开" : "Architectural Settle",
      spec: "--nrd-dur-settle · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 480,
      accent: "var(--nrd-clay)",
    },
  ];

  return (
    <div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-14">
        {/* Header */}
        <header
          style={{ borderColor: "var(--nrd-rule)" }}
          className="flex flex-col gap-5 border-b pb-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-3">
            <div className="flex items-center gap-2.5">
              <NrdEmblem className="h-7 w-7 text-[var(--nrd-ink)]" />
              <span className="nrd-mono text-[11px] tracking-[0.2em] text-[var(--nrd-clay-text)] uppercase">
                {isZh ? "峡湾素舍 · 原语实验室" : "FJORD & LINEN · PRIMITIVES LAB"}
              </span>
            </div>
            <h1 className="nrd-serif text-4xl leading-tight font-normal text-[var(--nrd-ink)] sm:text-5xl">
              {isZh ? "暖亚麻留白与器物语法" : "Warm Linen & Architectural Craft"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
              {isZh
                ? "面向北欧慢生活刊物与静谧家居工作台的完整组件原语：1px 极细发丝分隔、矿物低饱和色谱、1.35px 建筑制图图标与七态无障碍边界。"
                : "Complete component primitives for Scandinavian slow-living print journals and quiet homewares studios: 1px hairline rules, natural mineral tones, 1.35px drafting icons, and accessible 7-state boundaries."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <NrdBadge tone="slate">{isZh ? "峡湾岩灰" : "FJORD SLATE"}</NrdBadge>
            <NrdBadge tone="sage">{isZh ? "北欧鼠尾草" : "NORDIC SAGE"}</NrdBadge>
            <NrdBadge tone="clay">{isZh ? "素陶黏土" : "RAW CLAY"}</NrdBadge>
          </div>
        </header>

        {/* 1. Mineral Swatches */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
              {isZh ? "01 · 自然矿物色板" : "01 · Natural Mineral Palette"}
            </h2>
            <span className="nrd-mono text-[11px] text-[var(--nrd-ink-muted)]">WCAG AA+</span>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--nrd-rule)",
                  backgroundColor: "var(--nrd-bg-elevated)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="min-w-0 border p-3"
              >
                <div
                  style={{
                    backgroundColor: sw.color,
                    borderColor: "var(--nrd-rule)",
                  }}
                  className="mb-3 h-14 w-full border"
                />
                <div className="text-xs font-medium text-[var(--nrd-ink)]">{sw.name}</div>
                <div className="nrd-mono mt-0.5 truncate text-[10px] text-[var(--nrd-ink-muted)]">
                  {sw.token}
                </div>
              </div>
            ))}
          </div>
        </section>

        <NrdDivider label={isZh ? "控件与七态边界" : "CONTROLS & 7-STATE BOUNDARIES"} />

        {/* 2. Interactive Buttons, Inputs & States */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--nrd-bg-elevated)",
              borderColor: "var(--nrd-rule)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="min-w-0 space-y-6 border p-6 lg:col-span-6"
          >
            <div className="space-y-1">
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "02 · 按钮与加载态" : "02 · Buttons & Loading States"}
              </h2>
              <p className="text-xs text-[var(--nrd-ink-muted)]">
                {isZh
                  ? "包含默认、悬停、按压、焦点框、禁用与加载态演示。"
                  : "Demonstrating default, hover, active, focus-visible, disabled, and loading boundaries."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <NrdButton variant="primary">
                <NrdIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "翻阅秋季刊" : "Read Issue 14"}</span>
              </NrdButton>
              <NrdButton variant="sage">{isZh ? "记录仪式" : "Log Ritual"}</NrdButton>
              <NrdButton variant="clay">{isZh ? "收藏器物" : "Collect Object"}</NrdButton>
              <NrdButton variant="outline">{isZh ? "目录索引" : "Archive Index"}</NrdButton>
              <NrdButton variant="ghost">{isZh ? "静默预览" : "Quiet View"}</NrdButton>
            </div>
            <div
              style={{ borderColor: "var(--nrd-rule-faint)" }}
              className="flex flex-wrap items-center gap-3 border-t pt-5"
            >
              <NrdButton
                variant="outline"
                loading={loadingDemo}
                onClick={() => {
                  setLoadingDemo(true);
                  window.setTimeout(() => setLoadingDemo(false), 1100);
                }}
              >
                <span>{isZh ? "触发保存加载态" : "Test Loading State"}</span>
              </NrdButton>
              <NrdButton variant="primary" disabled>
                {isZh ? "已售罄（禁用）" : "Edition Closed"}
              </NrdButton>
              <NrdLoader size="sm" label={isZh ? "正在校对排版..." : "Typesetting folio..."} />
            </div>

            <div style={{ borderColor: "var(--nrd-rule-faint)" }} className="border-t pt-4">
              <NrdTabs
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: "vessels", label: isZh ? "陶土器物" : "Stoneware", count: 8 },
                  { id: "linen", label: isZh ? "原色亚麻" : "Linen", count: 5 },
                  { id: "notes", label: isZh ? "晨间笔记" : "Notes", count: 3 },
                ]}
              />
              <p className="mt-4 text-xs leading-relaxed text-[var(--nrd-ink-secondary)]">
                {activeTab === "vessels"
                  ? isZh
                    ? "手拉粗陶经 1240°C 还原焰烧制，保留泥土原色与指腹肌理。"
                    : "Wheel-thrown stoneware fired at 1240°C in reduction kiln, keeping unglazed iron speckles."
                  : activeTab === "linen"
                    ? isZh
                      ? "比利时长绒亚麻经日光自然漂洗，随岁月使用渐显柔和垂坠感。"
                      : "Long-staple flax washed in rainwater, softening across seasons of daily table use."
                    : isZh
                      ? "每日留出十五分钟无屏幕静思，在窗边光线移过桌面时写下三行观察。"
                      : "Keep fifteen screen-free morning minutes while winter light crosses the birch table."}
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--nrd-bg-elevated)",
              borderColor: "var(--nrd-rule)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="min-w-0 space-y-5 border p-6 lg:col-span-6"
          >
            <div className="space-y-1">
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "03 · 输入校验与静谧开关" : "03 · Validation & Quiet Switches"}
              </h2>
              <p className="text-xs text-[var(--nrd-ink-muted)]">
                {isZh
                  ? '错误态通过 aria-invalid 与 role="alert" 清晰播报。'
                  : 'Error state exposes aria-invalid and role="alert" without harsh visual alarms.'}
              </p>
            </div>
            <NrdInput
              label={isZh ? "季刊寄送备注" : "Monograph Note"}
              value={linenNote}
              onChange={(e) => setLinenNote(e.target.value)}
              placeholder={isZh ? "例如：附上干燥薰衣草书签" : "e.g. Include dried oat bookmark"}
              hint={
                isZh ? "选填 · 将手写印制于包装棉纸内页" : "Optional · hand-stamped on cotton wrap"
              }
            />
            <NrdInput
              label={isZh ? "读者邮箱（错误边界演示）" : "Reader Email (Error Boundary)"}
              defaultValue="nordic-invalid"
              error={sampleError}
              onChange={(e) => {
                if (e.target.value.includes("@") && e.target.value.includes(".")) {
                  setSampleError(undefined);
                } else {
                  setSampleError(
                    isZh
                      ? "请输入有效邮箱以便寄送秋季样册。"
                      : "Enter a valid email to reserve the autumn folio."
                  );
                }
              }}
            />
            <NrdInput
              label={isZh ? "馆藏编号（只读禁用）" : "Archive Folio ID (Disabled)"}
              value="FL-2026-014"
              disabled
              readOnly
            />
            <div style={{ borderColor: "var(--nrd-rule-faint)" }} className="border-t pt-2">
              <NrdToggle
                checked={quietDispatch}
                onChange={setQuietDispatch}
                label={isZh ? "静默季度通知" : "Quiet Seasonal Dispatch"}
                description={
                  isZh
                    ? "仅于四季更迭之时发送一封图文信笺，不推送即时提醒。"
                    : "Receive a single calm editorial letter at each equinox and solstice."
                }
              />
            </div>
          </div>
        </section>

        {/* 3. Iconography & Plates */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh
                  ? "04 · 1.35px 建筑图标与器物图版"
                  : "04 · 1.35px Drafting Icons & Editorial Plates"}
              </h2>
              <p className="mt-1 text-xs text-[var(--nrd-ink-muted)]">
                {isZh
                  ? "统一细线笔触与双模式自适应建筑静物图版。"
                  : "Calibrated fine-line drafting stroke paired with light/dark adaptive vector studies."}
              </p>
            </div>
            <NrdBadge tone="neutral">
              <NrdIcon icon={Layers} size="xs" />
              <span>1.35PX STROKE</span>
            </NrdBadge>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {ICONS.map(({ icon, label }) => (
              <div
                key={label}
                style={{
                  borderColor: "var(--nrd-rule)",
                  backgroundColor: "var(--nrd-bg-elevated)",
                  borderRadius: "var(--nrd-radius-sm)",
                }}
                className="flex min-w-0 flex-col items-center justify-center gap-2 border py-4"
              >
                <NrdIcon icon={icon} size="md" className="text-[var(--nrd-ink)]" />
                <span className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)]">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <NrdEditorialPlate
              variant="vessel"
              caption={isZh ? "素陶花器与秋枝" : "Stoneware Vessel"}
              indexCode="PL. 01"
            />
            <NrdEditorialPlate
              variant="window"
              caption={isZh ? "午后桦木窗影" : "Birch Window Light"}
              indexCode="PL. 02"
            />
            <NrdEditorialPlate
              variant="fjord"
              caption={isZh ? "低雾峡湾地平线" : "Fjord Horizon"}
              indexCode="PL. 03"
            />
            <NrdEditorialPlate
              variant="loom"
              caption={isZh ? "经纬亚麻织布" : "Linen Loom Study"}
              indexCode="PL. 04"
            />
          </div>
        </section>

        {/* 4. Motion Lab */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "05 · 晨光缓移动效律动" : "05 · Unhurried Daylight Motion"}
              </h2>
              <p className="mt-1 text-xs text-[var(--nrd-ink-muted)]">
                {isZh
                  ? "零回弹阻尼曲线，还原纸页轻翻与冬日日光滑过桌面。"
                  : "Zero-overshoot deceleration curves mirroring linen folds and winter sun across wood."}
              </p>
            </div>
            <NrdButton variant="outline" size="sm" onClick={() => setMotionOpen((prev) => !prev)}>
              <NrdIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "演示缓移曲线" : "Preview Settle Curve"}</span>
            </NrdButton>
          </div>

          <div
            style={{
              borderColor: "var(--nrd-rule)",
              backgroundColor: "var(--nrd-bg-elevated)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={track.code}
                style={{ borderColor: "var(--nrd-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <NrdIcon icon={Clock} size="xs" className="text-[var(--nrd-clay-text)]" />
                    <span className="nrd-mono text-xs font-medium text-[var(--nrd-clay-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--nrd-ink)]">{track.label}</span>
                  </div>
                  <div className="nrd-mono mt-0.5 text-[11px] text-[var(--nrd-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--nrd-rule)",
                      backgroundColor: "var(--nrd-bg-surface)",
                    }}
                    className="h-5 w-full overflow-hidden rounded-[2px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionOpen ? "84%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--nrd-rule)",
                borderTopColor: "var(--nrd-sage)",
                backgroundColor: "var(--nrd-bg-elevated)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="nrd-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[var(--nrd-sage-text)] uppercase">
                <NrdIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "素雅准绳 · DO" : "ARCHITECTURAL CALM · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
                {isZh
                  ? "以充裕留白、1px 极细分隔线与低饱和自然矿物色构建阅读呼吸感，正文与标题保持克制字重。"
                  : "Let generous oat-linen whitespace, 1px hairline dividers, and muted mineral tones establish quiet hierarchy without heavy shadows."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--nrd-rule)",
                borderTopColor: "var(--nrd-error)",
                backgroundColor: "var(--nrd-bg-elevated)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="nrd-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[var(--nrd-error-text)] uppercase">
                <NrdIcon icon={AlertCircle} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED NOISE · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
                {isZh
                  ? "避免刺眼纯白背景、荧光渐变胶囊、高密度仪表盘卡片与夸张弹簧回弹动效。"
                  : "Avoid sterile pure-white flashes, neon gradient pills, crowded dashboard chrome, and bouncy spring animations."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default NordicKinfolkPrimitivesDemo;
