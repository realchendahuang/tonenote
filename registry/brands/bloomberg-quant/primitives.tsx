import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Clock,
  Command,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Play,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  TrendingUp,
} from "lucide-react";
import * as React from "react";

export type BbgLocale = "zh" | "en";
export type BbgIconSize = "xs" | "sm" | "md" | "lg";

export interface BbgOrderbookLevel {
  price: string;
  size: string;
  total: string;
  depthPct: number;
}

export interface BbgYieldPoint {
  tenor: string;
  live: number;
  oneMonth: number;
  oneYear: number;
}

export const DEFAULT_L2_BIDS: BbgOrderbookLevel[] = [
  { price: "4.285", size: "11.5M", total: "11.5M", depthPct: 38 },
  { price: "4.283", size: "15.8M", total: "27.3M", depthPct: 56 },
  { price: "4.281", size: "22.4M", total: "49.7M", depthPct: 76 },
  { price: "4.279", size: "18.1M", total: "67.8M", depthPct: 89 },
  { price: "4.276", size: "24.0M", total: "91.8M", depthPct: 100 },
];

export const DEFAULT_L2_ASKS: BbgOrderbookLevel[] = [
  { price: "4.288", size: "8.4M", total: "8.4M", depthPct: 30 },
  { price: "4.290", size: "13.2M", total: "21.6M", depthPct: 50 },
  { price: "4.292", size: "19.5M", total: "41.1M", depthPct: 71 },
  { price: "4.295", size: "16.0M", total: "57.1M", depthPct: 86 },
  { price: "4.298", size: "21.4M", total: "78.5M", depthPct: 100 },
];

export const DEFAULT_YIELD_CURVE: BbgYieldPoint[] = [
  { tenor: "1M", live: 4.58, oneMonth: 4.72, oneYear: 5.34 },
  { tenor: "3M", live: 4.49, oneMonth: 4.65, oneYear: 5.29 },
  { tenor: "6M", live: 4.38, oneMonth: 4.52, oneYear: 5.18 },
  { tenor: "1Y", live: 4.24, oneMonth: 4.35, oneYear: 4.92 },
  { tenor: "2Y", live: 4.1, oneMonth: 4.19, oneYear: 4.68 },
  { tenor: "5Y", live: 4.16, oneMonth: 4.21, oneYear: 4.42 },
  { tenor: "10Y", live: 4.28, oneMonth: 4.26, oneYear: 4.36 },
  { tenor: "20Y", live: 4.52, oneMonth: 4.48, oneYear: 4.59 },
  { tenor: "30Y", live: 4.47, oneMonth: 4.41, oneYear: 4.48 },
];

/**
 * Clean-room QuantWire Terminal geometric candlestick/oscilloscope monogram.
 */
export function QuantWireMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        fill="var(--bbg-amber-fill)"
        stroke="var(--bbg-amber)"
        strokeWidth="1.2"
      />
      <rect x="6" y="13" width="3" height="9" fill="var(--bbg-on-amber)" />
      <line x1="7.5" y1="9" x2="7.5" y2="23" stroke="var(--bbg-on-amber)" strokeWidth="1.4" />
      <rect x="12.5" y="8" width="3" height="11" fill="var(--bbg-on-amber)" />
      <line x1="14" y1="5" x2="14" y2="22" stroke="var(--bbg-on-amber)" strokeWidth="1.4" />
      <rect x="19" y="6" width="3" height="8" fill="var(--bbg-on-amber)" />
      <line x1="20.5" y1="4" x2="20.5" y2="20" stroke="var(--bbg-on-amber)" strokeWidth="1.4" />
    </svg>
  );
}

const BBG_ICON_SPEC: Record<BbgIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.8 },
  sm: { px: 14, stroke: 1.6 },
  md: { px: 16, stroke: 1.6 },
  lg: { px: 20, stroke: 1.5 },
};

export function BbgIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BbgIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BBG_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Hardware-inspired Institutional Terminal Function Keycap (F1..F9 / <GO>).
 */
export function BbgFunctionKey({
  fKey,
  label,
  active = false,
  onClick,
  className = "",
}: {
  fKey: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        borderRadius: "var(--bbg-radius)",
        backgroundColor: active ? "var(--bbg-amber-fill)" : "var(--bbg-key-bg)",
        borderColor: active ? "var(--bbg-amber)" : "var(--bbg-key-border)",
        color: active ? "var(--bbg-on-amber)" : "var(--bbg-ink)",
      }}
      className={[
        "bbg-transition bbg-mono inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold tracking-[0.04em] uppercase",
        "hover:border-[var(--bbg-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)]",
        className,
      ].join(" ")}
    >
      <span
        style={{
          color: active ? "var(--bbg-on-amber)" : "var(--bbg-amber-text)",
        }}
        className="font-bold"
      >
        {fKey}
      </span>
      <span>{label}</span>
    </button>
  );
}

/**
 * Deterministic Market-Feed Sweep Loader (honors prefers-reduced-motion).
 */
export function BbgLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const barWidth = size === "xs" ? "w-8" : size === "md" ? "w-20" : "w-14";
  const barHeight = size === "xs" ? "h-1.5" : "h-2";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`bbg-mono inline-flex items-center gap-2 text-[11px] tracking-[0.06em] uppercase text-[var(--bbg-amber-text)] ${className}`}
    >
      <span
        style={{
          borderRadius: "var(--bbg-radius)",
          borderColor: "var(--bbg-rule-strong)",
          backgroundColor: "var(--bbg-bg-cmd)",
        }}
        className={`relative inline-block overflow-hidden border ${barWidth} ${barHeight}`}
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "var(--bbg-amber-fill)" }}
          className="bbg-sweep-load absolute inset-y-0 left-0 w-1/2"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface BbgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "go" | "bid" | "ask" | "panel" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function BbgButton({
  variant = "go",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: BbgButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-2.5 text-[11px] tracking-[0.06em]"
      : "h-9 px-3.5 text-xs tracking-[0.07em]";

  const variantClass: Record<NonNullable<BbgButtonProps["variant"]>, string> = {
    go: "border border-[var(--bbg-amber-fill)] bg-[var(--bbg-amber-fill)] text-[var(--bbg-on-amber)] hover:opacity-90",
    bid: "border border-[var(--bbg-bid-fill)] bg-[var(--bbg-bid-fill)] text-[var(--bbg-on-bid)] hover:opacity-90",
    ask: "border border-[var(--bbg-ask-fill)] bg-[var(--bbg-ask-fill)] text-[var(--bbg-on-ask)] hover:opacity-90",
    panel:
      "border border-[var(--bbg-rule-strong)] bg-[var(--bbg-bg-surface)] text-[var(--bbg-ink)] hover:border-[var(--bbg-amber)] hover:text-[var(--bbg-amber-text)]",
    outline:
      "border border-[var(--bbg-rule-strong)] bg-transparent text-[var(--bbg-ink)] hover:border-[var(--bbg-amber)] hover:text-[var(--bbg-amber-text)]",
    ghost:
      "border border-transparent bg-transparent text-[var(--bbg-ink-secondary)] hover:bg-[var(--bbg-bg-hover)] hover:text-[var(--bbg-ink)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--bbg-radius)" }}
      className={[
        "bbg-transition bbg-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold uppercase whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <BbgLoader size="xs" /> : null}
      {children}
    </button>
  );
}

export interface BbgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixCode?: string;
  mono?: boolean;
}

export function BbgInput({
  id,
  label,
  error,
  hint,
  prefixCode,
  mono = true,
  className = "",
  ...props
}: BbgInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="bbg-mono mb-1 block text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--bbg-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--bbg-ask)" : "var(--bbg-rule-strong)",
          backgroundColor: "var(--bbg-bg-cmd)",
          borderRadius: "var(--bbg-radius)",
        }}
        className="bbg-transition flex items-center border focus-within:border-[var(--bbg-amber)]"
      >
        {prefixCode ? (
          <span
            style={{
              backgroundColor: "var(--bbg-bg-surface)",
              borderColor: "var(--bbg-rule)",
              color: "var(--bbg-amber-text)",
            }}
            className="bbg-mono shrink-0 border-r px-2.5 py-2 text-[11px] font-bold tracking-[0.06em] uppercase"
          >
            {prefixCode}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          style={{
            backgroundColor: "transparent",
            color: "var(--bbg-ink)",
            borderRadius: "var(--bbg-radius)",
          }}
          className={[
            "h-9 w-full min-w-0 px-2.5 text-xs placeholder:text-[var(--bbg-ink-muted)]",
            "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]",
            "disabled:cursor-not-allowed disabled:opacity-45",
            mono ? "bbg-mono" : "",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-[11px] font-medium text-[var(--bbg-ask-text)]"
        >
          <BbgIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="bbg-mono mt-1 text-[10px] text-[var(--bbg-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function BbgBadge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "amber" | "bid" | "ask" | "cyan" | "muted";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    amber: {
      backgroundColor: "var(--bbg-amber-soft)",
      borderColor: "var(--bbg-amber-text)",
      color: "var(--bbg-amber-text)",
    },
    bid: {
      backgroundColor: "var(--bbg-bid-soft)",
      borderColor: "var(--bbg-bid-text)",
      color: "var(--bbg-bid-text)",
    },
    ask: {
      backgroundColor: "var(--bbg-ask-soft)",
      borderColor: "var(--bbg-ask-text)",
      color: "var(--bbg-ask-text)",
    },
    cyan: {
      backgroundColor: "var(--bbg-cyan-soft)",
      borderColor: "var(--bbg-cyan-text)",
      color: "var(--bbg-cyan-text)",
    },
    muted: {
      backgroundColor: "var(--bbg-bg-surface)",
      borderColor: "var(--bbg-rule-strong)",
      color: "var(--bbg-ink-secondary)",
    },
  };

  return (
    <span
      style={{ ...styles[tone], borderRadius: "var(--bbg-radius)" }}
      className={`bbg-mono inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Strict 0px Quadrant Terminal Panel with iconic amber/surface section banner.
 */
export function BbgPanel({
  code,
  title,
  subtitle,
  rightSlot,
  accentHeader = false,
  children,
  className = "",
  bodyClassName = "",
}: {
  code?: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  accentHeader?: boolean;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--bbg-bg-panel)",
        borderColor: "var(--bbg-rule)",
        borderRadius: "var(--bbg-radius)",
      }}
      className={`min-w-0 border ${className}`}
    >
      <header
        style={{
          backgroundColor: accentHeader ? "var(--bbg-amber-fill)" : "var(--bbg-bg-surface)",
          borderColor: "var(--bbg-rule)",
          color: accentHeader ? "var(--bbg-on-amber)" : "var(--bbg-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-1.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          {code ? (
            <span
              style={{
                backgroundColor: accentHeader ? "rgba(0,0,0,0.22)" : "var(--bbg-amber-fill)",
                color: accentHeader ? "var(--bbg-on-amber)" : "var(--bbg-on-amber)",
              }}
              className="bbg-mono shrink-0 px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
            >
              {code}
            </span>
          ) : null}
          <h3 className="bbg-mono truncate text-[11px] font-bold tracking-[0.08em] uppercase">
            {title}
          </h3>
          {subtitle ? (
            <span
              style={{
                color: accentHeader ? "var(--bbg-on-amber)" : "var(--bbg-ink-muted)",
              }}
              className="bbg-mono hidden text-[10px] opacity-85 sm:inline"
            >
              {subtitle}
            </span>
          ) : null}
        </div>
        {rightSlot ? <div className="flex shrink-0 items-center gap-2">{rightSlot}</div> : null}
      </header>
      <div className={`min-w-0 p-3 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function BbgToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = "",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--bbg-rule)",
        backgroundColor: "var(--bbg-bg-surface)",
      }}
      className={`flex items-center justify-between gap-3 border px-3 py-2 ${className}`}
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--bbg-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11px] text-[var(--bbg-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          borderRadius: "var(--bbg-radius)",
          borderColor: checked ? "var(--bbg-amber)" : "var(--bbg-rule-strong)",
          backgroundColor: checked ? "var(--bbg-amber-fill)" : "var(--bbg-bg-cmd)",
          color: checked ? "var(--bbg-on-amber)" : "var(--bbg-ink-muted)",
        }}
        className="bbg-transition bbg-mono inline-flex h-7 w-14 shrink-0 cursor-pointer items-center justify-center border text-[10px] font-bold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {checked ? "ON" : "OFF"}
      </button>
    </div>
  );
}

export function BbgTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--bbg-rule)" }}
      className={`flex flex-wrap items-center border-b ${className}`}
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
              borderRadius: "var(--bbg-radius)",
              backgroundColor: active ? "var(--bbg-bg-surface)" : "transparent",
              borderBottomColor: active ? "var(--bbg-amber)" : "transparent",
              color: active ? "var(--bbg-amber-text)" : "var(--bbg-ink-muted)",
            }}
            className="bbg-transition bbg-mono inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase hover:text-[var(--bbg-ink)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="opacity-75">[{item.count}]</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Iconic QuantWire <GO> Command Ticker Input Bar.
 */
export function BbgCommandBar({
  value,
  onChange,
  onExecute,
  quickCommands = ["US10Y YCRV", "SPX DES", "NVQ DEPTH", "EURUSD FX", "TOP WIRE"],
  placeholder,
  loading = false,
  error,
  locale = "zh",
  className = "",
}: {
  value: string;
  onChange: (next: string) => void;
  onExecute: (cmd: string) => void;
  quickCommands?: string[];
  placeholder?: string;
  loading?: boolean;
  error?: string;
  locale?: BbgLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  const inputId = React.useId();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExecute(value.trim());
  };

  return (
    <div
      style={{
        backgroundColor: "var(--bbg-bg-panel)",
        borderColor: error ? "var(--bbg-ask)" : "var(--bbg-rule-strong)",
      }}
      className={`min-w-0 border ${className}`}
    >
      <form onSubmit={handleSubmit} className="flex flex-wrap items-stretch gap-0 sm:flex-nowrap">
        <div
          style={{
            backgroundColor: "var(--bbg-amber-fill)",
            color: "var(--bbg-on-amber)",
          }}
          className="bbg-mono flex shrink-0 items-center gap-1.5 px-2.5 py-2 text-[11px] font-bold tracking-[0.08em] uppercase"
        >
          <BbgIcon icon={Terminal} size="xs" />
          <span>QW&gt;</span>
        </div>

        <label htmlFor={inputId} className="sr-only">
          {isZh ? "量脉终端指令输入" : "QuantWire command ticker"}
        </label>
        <input
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          placeholder={
            placeholder ??
            (isZh
              ? "输入代码或功能指令，例如 US10Y YCRV 或 NVQ DEPTH..."
              : "ENTER TICKER OR FUNCTION, E.G. US10Y YCRV OR NVQ DEPTH...")
          }
          style={{
            backgroundColor: "var(--bbg-bg-cmd)",
            color: "var(--bbg-amber-text)",
          }}
          className="bbg-mono h-9 min-w-0 flex-1 px-3 text-xs font-semibold tracking-[0.05em] uppercase placeholder:font-normal placeholder:normal-case placeholder:text-[var(--bbg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]"
        />

        <BbgButton
          type="submit"
          variant="go"
          size="md"
          loading={loading}
          className="w-full shrink-0 sm:w-auto"
        >
          <span>&lt;GO&gt;</span>
          <BbgIcon icon={ChevronRight} size="xs" />
        </BbgButton>
      </form>

      {error ? (
        <div
          role="alert"
          style={{
            backgroundColor: "var(--bbg-ask-soft)",
            borderColor: "var(--bbg-rule)",
          }}
          className="bbg-mono flex items-center gap-1.5 border-t px-3 py-1.5 text-[11px] font-medium text-[var(--bbg-ask-text)]"
        >
          <BbgIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </div>
      ) : null}

      {quickCommands.length > 0 ? (
        <div
          style={{
            backgroundColor: "var(--bbg-bg-surface)",
            borderColor: "var(--bbg-rule)",
          }}
          className="flex flex-wrap items-center gap-1.5 border-t px-2.5 py-1.5"
        >
          <span className="bbg-mono text-[10px] tracking-[0.08em] uppercase text-[var(--bbg-ink-muted)]">
            {isZh ? "快捷指令" : "HOTKEYS"}:
          </span>
          {quickCommands.map((cmd, idx) => (
            <BbgFunctionKey
              key={cmd}
              fKey={`F${idx + 1}`}
              label={cmd}
              active={value.trim().toUpperCase() === cmd.toUpperCase()}
              onClick={() => {
                onChange(cmd);
                onExecute(cmd);
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Interactive L2 Bid / Ask Orderbook Depth Ladder with Emerald & Crimson volume bars.
 */
export function BbgOrderbookDepth({
  symbol = "US10Y GOVT",
  midPrice = "4.286%",
  spreadBps = "0.3 BP",
  bids = DEFAULT_L2_BIDS,
  asks = DEFAULT_L2_ASKS,
  onSelectLevel,
  locale = "zh",
  className = "",
}: {
  symbol?: string;
  midPrice?: string;
  spreadBps?: string;
  bids?: BbgOrderbookLevel[];
  asks?: BbgOrderbookLevel[];
  onSelectLevel?: (side: "BID" | "ASK", level: BbgOrderbookLevel) => void;
  locale?: BbgLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      <div
        style={{
          backgroundColor: "var(--bbg-bg-surface)",
          borderColor: "var(--bbg-rule)",
        }}
        className="bbg-mono flex flex-wrap items-center justify-between gap-2 border px-2.5 py-1.5 text-[11px]"
      >
        <div className="flex items-center gap-2">
          <span className="font-bold text-[var(--bbg-amber-text)]">{symbol}</span>
          <span className="text-[var(--bbg-ink-muted)]">
            {isZh ? "中间价" : "MID"} <strong className="text-[var(--bbg-ink)]">{midPrice}</strong>
          </span>
        </div>
        <BbgBadge tone="cyan">
          {isZh ? "点差" : "SPREAD"} {spreadBps}
        </BbgBadge>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {/* Bids (Emerald) */}
        <div
          style={{ borderColor: "var(--bbg-rule)", backgroundColor: "var(--bbg-bg-cmd)" }}
          className="min-w-0 border"
        >
          <div
            style={{
              backgroundColor: "var(--bbg-bg-surface)",
              borderColor: "var(--bbg-rule)",
            }}
            className="bbg-mono grid grid-cols-3 border-b px-2 py-1 text-[10px] font-bold uppercase text-[var(--bbg-bid-text)]"
          >
            <span>{isZh ? "买价 BID" : "BID PX"}</span>
            <span className="text-right">{isZh ? "委托量" : "SIZE"}</span>
            <span className="text-right">{isZh ? "累计" : "CUM"}</span>
          </div>
          <div className="divide-y divide-[var(--bbg-rule-faint)]">
            {bids.map((lvl) => (
              <button
                key={`b-${lvl.price}`}
                type="button"
                onClick={() => onSelectLevel?.("BID", lvl)}
                className="bbg-mono relative grid w-full cursor-pointer grid-cols-3 px-2 py-1 text-left text-[11px] hover:bg-[var(--bbg-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]"
              >
                <span
                  style={{
                    width: `${lvl.depthPct}%`,
                    backgroundColor: "var(--bbg-bid-soft)",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-semibold text-[var(--bbg-bid-text)]">
                  {lvl.price}
                </span>
                <span className="relative z-10 text-right text-[var(--bbg-ink)]">{lvl.size}</span>
                <span className="relative z-10 text-right text-[var(--bbg-ink-muted)]">
                  {lvl.total}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Asks (Crimson) */}
        <div
          style={{ borderColor: "var(--bbg-rule)", backgroundColor: "var(--bbg-bg-cmd)" }}
          className="min-w-0 border"
        >
          <div
            style={{
              backgroundColor: "var(--bbg-bg-surface)",
              borderColor: "var(--bbg-rule)",
            }}
            className="bbg-mono grid grid-cols-3 border-b px-2 py-1 text-[10px] font-bold uppercase text-[var(--bbg-ask-text)]"
          >
            <span>{isZh ? "卖价 ASK" : "ASK PX"}</span>
            <span className="text-right">{isZh ? "委托量" : "SIZE"}</span>
            <span className="text-right">{isZh ? "累计" : "CUM"}</span>
          </div>
          <div className="divide-y divide-[var(--bbg-rule-faint)]">
            {asks.map((lvl) => (
              <button
                key={`a-${lvl.price}`}
                type="button"
                onClick={() => onSelectLevel?.("ASK", lvl)}
                className="bbg-mono relative grid w-full cursor-pointer grid-cols-3 px-2 py-1 text-left text-[11px] hover:bg-[var(--bbg-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]"
              >
                <span
                  style={{
                    width: `${lvl.depthPct}%`,
                    backgroundColor: "var(--bbg-ask-soft)",
                  }}
                  className="pointer-events-none absolute inset-y-0 right-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 font-semibold text-[var(--bbg-ask-text)]">
                  {lvl.price}
                </span>
                <span className="relative z-10 text-right text-[var(--bbg-ink)]">{lvl.size}</span>
                <span className="relative z-10 text-right text-[var(--bbg-ink-muted)]">
                  {lvl.total}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean-room Interactive SVG Sovereign Yield Curve Telemetry Chart (1M - 30Y).
 */
export function BbgYieldCurveChart({
  data = DEFAULT_YIELD_CURVE,
  activeTenor,
  onSelectTenor,
  locale = "zh",
  className = "",
}: {
  data?: BbgYieldPoint[];
  activeTenor?: string;
  onSelectTenor?: (tenor: string) => void;
  locale?: BbgLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [internalTenor, setInternalTenor] = React.useState("10Y");
  const selectedTenor = activeTenor ?? internalTenor;

  const setTenor = (t: string) => {
    setInternalTenor(t);
    onSelectTenor?.(t);
  };

  const minY = 3.9;
  const maxY = 5.5;
  const w = 440;
  const h = 160;
  const padL = 36;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xOf = (idx: number) =>
    padL + (data.length > 1 ? (idx / (data.length - 1)) * plotW : plotW / 2);
  const yOf = (val: number) => padT + ((maxY - val) / (maxY - minY)) * plotH;

  const buildPath = (key: "live" | "oneMonth" | "oneYear") =>
    data.map((pt, i) => `${xOf(i).toFixed(1)},${yOf(pt[key]).toFixed(1)}`).join(" ");

  const activePoint = data.find((d) => d.tenor === selectedTenor) ?? data[6] ?? data[0];
  const y2 = data.find((d) => d.tenor === "2Y")?.live ?? 4.1;
  const y10 = data.find((d) => d.tenor === "10Y")?.live ?? 4.28;
  const spread2s10s = ((y10 - y2) * 100).toFixed(1);

  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      <div className="bbg-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[var(--bbg-cyan-text)]">
            <span className="inline-block h-1.5 w-3 bg-[var(--bbg-cyan)]" />
            {isZh ? "今日实时 LIVE" : "LIVE TODAY"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--bbg-amber-text)]">
            <span className="inline-block h-0.5 w-3 border-t border-dashed border-[var(--bbg-amber-text)]" />
            {isZh ? "1个月前 1M" : "1M AGO"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--bbg-ink-muted)]">
            <span className="inline-block h-0.5 w-3 border-t border-dotted border-[var(--bbg-ink-muted)]" />
            {isZh ? "1年前 1Y" : "1Y AGO"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <BbgBadge tone={Number(spread2s10s) >= 0 ? "bid" : "ask"}>
            2S10S {Number(spread2s10s) >= 0 ? `+${spread2s10s}` : spread2s10s} BP
          </BbgBadge>
        </div>
      </div>

      <div
        style={{ backgroundColor: "var(--bbg-bg-cmd)", borderColor: "var(--bbg-rule)" }}
        className="border p-2"
      >
        <svg viewBox={`0 0 ${w} ${h}`} fill="none" className="block h-auto w-full">
          {[4.0, 4.4, 4.8, 5.2].map((tick) => {
            const ty = yOf(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={ty}
                  x2={w - padR}
                  y2={ty}
                  stroke="var(--bbg-rule)"
                  strokeWidth="0.8"
                />
                <text
                  x={padL - 6}
                  y={ty + 3}
                  textAnchor="end"
                  fill="var(--bbg-ink-muted)"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tick.toFixed(1)}%
                </text>
              </g>
            );
          })}

          <polyline
            points={buildPath("oneYear")}
            stroke="var(--bbg-ink-muted)"
            strokeWidth="1.1"
            strokeDasharray="2 3"
            opacity="0.7"
          />
          <polyline
            points={buildPath("oneMonth")}
            stroke="var(--bbg-amber-text)"
            strokeWidth="1.3"
            strokeDasharray="5 3"
            opacity="0.85"
          />
          <polyline points={buildPath("live")} stroke="var(--bbg-cyan)" strokeWidth="2" />

          {data.map((pt, idx) => {
            const cx = xOf(idx);
            const cy = yOf(pt.live);
            const isSel = pt.tenor === activePoint?.tenor;
            return (
              <g key={pt.tenor} onClick={() => setTenor(pt.tenor)} className="cursor-pointer">
                {isSel ? (
                  <line
                    x1={cx}
                    y1={padT}
                    x2={cx}
                    y2={h - padB}
                    stroke="var(--bbg-amber)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                ) : null}
                <rect
                  x={cx - (isSel ? 3.5 : 2.5)}
                  y={cy - (isSel ? 3.5 : 2.5)}
                  width={isSel ? 7 : 5}
                  height={isSel ? 7 : 5}
                  fill={isSel ? "var(--bbg-amber-fill)" : "var(--bbg-cyan)"}
                  stroke="var(--bbg-bg-cmd)"
                  strokeWidth="1"
                />
                <text
                  x={cx}
                  y={h - 8}
                  textAnchor="middle"
                  fill={isSel ? "var(--bbg-amber-text)" : "var(--bbg-ink-muted)"}
                  fontSize="8.5"
                  fontWeight={isSel ? "700" : "500"}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.tenor}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activePoint ? (
        <div
          style={{ backgroundColor: "var(--bbg-bg-surface)", borderColor: "var(--bbg-rule)" }}
          className="bbg-mono grid grid-cols-2 gap-2 border px-2.5 py-1.5 text-[11px] sm:grid-cols-4"
        >
          <div>
            <span className="block text-[9px] text-[var(--bbg-ink-muted)]">
              {isZh ? "选中期限 TENOR" : "TENOR"}
            </span>
            <strong className="text-[var(--bbg-amber-text)]">US {activePoint.tenor}</strong>
          </div>
          <div>
            <span className="block text-[9px] text-[var(--bbg-ink-muted)]">
              {isZh ? "实时收益率 LIVE" : "LIVE YIELD"}
            </span>
            <strong className="text-[var(--bbg-cyan-text)]">{activePoint.live.toFixed(2)}%</strong>
          </div>
          <div>
            <span className="block text-[9px] text-[var(--bbg-ink-muted)]">
              {isZh ? "较1月变化 Δ1M" : "VS 1M AGO"}
            </span>
            <strong
              className={
                activePoint.live - activePoint.oneMonth >= 0
                  ? "text-[var(--bbg-ask-text)]"
                  : "text-[var(--bbg-bid-text)]"
              }
            >
              {activePoint.live - activePoint.oneMonth >= 0 ? "+" : ""}
              {((activePoint.live - activePoint.oneMonth) * 100).toFixed(0)} BP
            </strong>
          </div>
          <div>
            <span className="block text-[9px] text-[var(--bbg-ink-muted)]">
              {isZh ? "较1年变化 Δ1Y" : "VS 1Y AGO"}
            </span>
            <strong className="text-[var(--bbg-ink)]">
              {activePoint.live - activePoint.oneYear >= 0 ? "+" : ""}
              {((activePoint.live - activePoint.oneYear) * 100).toFixed(0)} BP
            </strong>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Default Export: Bilingual 7-State Quant Financial Terminal Primitives Lab.
 */
export default function BloombergQuantPrimitivesDemo({ locale = "zh" }: { locale?: BbgLocale }) {
  const isZh = locale === "zh";
  const [cmd, setCmd] = React.useState("US10Y YCRV");
  const [cmdLog, setCmdLog] = React.useState<string>(
    isZh ? "已载入 US10Y 主权收益率曲线与五档深度" : "LOADED US10Y SOVEREIGN YCRV & L2 DEPTH"
  );
  const [cmdError, setCmdError] = React.useState<string | undefined>(undefined);
  const [cmdLoading, setCmdLoading] = React.useState(false);

  const [activeTab, setActiveTab] = React.useState<"l2" | "ycrv" | "states">("l2");
  const [algoGuard, setAlgoGuard] = React.useState(true);
  const [tickAudio, setTickAudio] = React.useState(false);
  const [selectedPx, setSelectedPx] = React.useState<string>("BID 4.285 · 11.5M");
  const [orderTicker, setOrderTicker] = React.useState("NVQ");
  const [orderError, setOrderError] = React.useState<string | undefined>(
    isZh ? "测试报错态：单笔限价超出风控阈值 (+5%)" : "ERROR STATE: LIMIT PRICE EXCEEDS +5% COLLAR"
  );

  const executeCmd = (raw: string) => {
    if (!raw) {
      setCmdError(
        isZh ? "指令不能为空，请输入代码如 US10Y YCRV 后按 <GO>" : "COMMAND REQUIRED BEFORE <GO>"
      );
      return;
    }
    setCmdError(undefined);
    setCmdLoading(true);
    window.setTimeout(() => {
      setCmdLoading(false);
      setCmdLog(
        isZh
          ? `指令 [${raw.toUpperCase()} <GO>] 已路由至纽约/香港低延迟行情节点 (1.8ms)`
          : `EXECUTED [${raw.toUpperCase()} <GO>] VIA NY4/HK1 LOW-LATENCY FEED (1.8ms)`
      );
    }, 260);
  };

  const swatches = [
    { token: "--bbg-bg", label: isZh ? "终端纯黑" : "Terminal Void", hex: "#000000 / #F4F3EE" },
    {
      token: "--bbg-amber-fill",
      label: isZh ? "指令琥珀橙" : "Command Amber",
      hex: "#FF9900 / #B85C00",
    },
    {
      token: "--bbg-bid-fill",
      label: isZh ? "买盘翡翠绿" : "Bid Emerald",
      hex: "#00D26A / #0A7D42",
    },
    {
      token: "--bbg-ask-fill",
      label: isZh ? "卖盘警示红" : "Ask Crimson",
      hex: "#FF3B30 / #C81E1E",
    },
    { token: "--bbg-cyan", label: isZh ? "曲线遥测青" : "Curve Cyan", hex: "#38BDF8 / #0369A1" },
  ];

  const iconsList = [
    { icon: Terminal, name: "Terminal" },
    { icon: Activity, name: "Activity" },
    { icon: BarChart3, name: "BarChart3" },
    { icon: TrendingUp, name: "TrendingUp" },
    { icon: ArrowUpRight, name: "Uptick" },
    { icon: ArrowDownRight, name: "Downtick" },
    { icon: Command, name: "Command" },
    { icon: Radio, name: "Feed" },
    { icon: ShieldCheck, name: "Risk" },
    { icon: Cpu, name: "Algo" },
    { icon: Database, name: "TickDB" },
    { icon: Globe, name: "FX" },
  ];

  return (
    <div className="bbg-root min-h-full w-full overflow-x-hidden p-4 sm:p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Header Bar */}
        <header
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <QuantWireMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="bbg-mono flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase">
                <span>
                  {isZh ? "量脉金融终端 · 原语实验室" : "QUANTWIRE TERMINAL · PRIMITIVES LAB"}
                </span>
                <BbgBadge tone="amber">TN-BRAND-073</BbgBadge>
              </div>
              <p className="mt-0.5 text-xs text-[var(--bbg-ink-muted)]">
                {isZh
                  ? "纯黑盘面、0px 锐利网格、琥珀橙 <GO> 指令条、红绿五档深度与七态风控组件验证。"
                  : "Pitch-black desk surfaces, strict 0px table grids, amber <GO> command ticker, L2 depth & 7-state boundaries."}
              </p>
            </div>
          </div>
          <div className="bbg-mono flex items-center gap-2 text-[11px] text-[var(--bbg-bid-text)]">
            <span className="bbg-pulse-dot inline-block h-2 w-2 bg-[var(--bbg-bid)]" />
            <span>{isZh ? "行情总线 LIVE · 1.8ms" : "FEED BUS LIVE · 1.8ms"}</span>
          </div>
        </header>

        {/* <GO> Command Bar */}
        <BbgCommandBar
          value={cmd}
          onChange={setCmd}
          onExecute={executeCmd}
          loading={cmdLoading}
          error={cmdError}
          locale={locale}
        />

        <div
          style={{ backgroundColor: "var(--bbg-bg-surface)", borderColor: "var(--bbg-rule)" }}
          className="bbg-mono flex flex-wrap items-center justify-between gap-2 border px-3 py-1.5 text-[11px]"
        >
          <span className="text-[var(--bbg-ink-secondary)]">
            <strong className="text-[var(--bbg-amber-text)]">ACK:</strong> {cmdLog}
          </span>
          <span className="text-[var(--bbg-ink-muted)]">
            {isZh ? "点击档位:" : "CLICKED LEVEL:"}{" "}
            <strong className="text-[var(--bbg-ink)]">{selectedPx}</strong>
          </span>
        </div>

        {/* Swatch Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {swatches.map((sw) => (
            <div
              key={sw.token}
              style={{
                backgroundColor: "var(--bbg-bg-panel)",
                borderColor: "var(--bbg-rule)",
              }}
              className="min-w-0 border p-2"
            >
              <div
                style={{
                  backgroundColor: `var(${sw.token})`,
                  borderColor: "var(--bbg-rule-strong)",
                }}
                className="mb-2 h-6 w-full border"
              />
              <div className="bbg-mono truncate text-[11px] font-bold text-[var(--bbg-ink)]">
                {sw.label}
              </div>
              <div className="bbg-mono truncate text-[10px] text-[var(--bbg-ink-muted)]">
                {sw.hex}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Lab Tabs */}
        <BbgPanel
          code="QW 001"
          title={isZh ? "交互式行情原语与七态边界矩阵" : "INTERACTIVE TELEMETRY & 7-STATE MATRIX"}
          rightSlot={
            <BbgTabs
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { id: "l2", label: isZh ? "L2 五档盘口" : "L2 DEPTH" },
                { id: "ycrv", label: isZh ? "收益率曲线" : "YIELD CURVE" },
                { id: "states", label: isZh ? "七态边界" : "7-STATE UI" },
              ]}
              className="border-b-0"
            />
          }
        >
          {activeTab === "l2" ? (
            <BbgOrderbookDepth
              locale={locale}
              onSelectLevel={(side, lvl) => setSelectedPx(`${side} ${lvl.price} · ${lvl.size}`)}
            />
          ) : null}

          {activeTab === "ycrv" ? <BbgYieldCurveChart locale={locale} /> : null}

          {activeTab === "states" ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Buttons + Loading + Disabled */}
              <div className="min-w-0 space-y-3">
                <div className="bbg-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--bbg-amber-text)]">
                  {isZh
                    ? "1. 指令按钮全态（默认 / 买卖 / 加载 / 禁用）"
                    : "1. ACTION BUTTONS (GO / BID / ASK / LOADING / DISABLED)"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <BbgButton variant="go">
                    <BbgIcon icon={Play} size="xs" />
                    <span>{isZh ? "执行 <GO>" : "EXECUTE <GO>"}</span>
                  </BbgButton>
                  <BbgButton variant="bid">{isZh ? "买入 BID" : "BUY BID"}</BbgButton>
                  <BbgButton variant="ask">{isZh ? "卖出 ASK" : "SELL ASK"}</BbgButton>
                  <BbgButton variant="panel">{isZh ? "面板按键" : "PANEL"}</BbgButton>
                  <BbgButton variant="outline">{isZh ? "线框" : "OUTLINE"}</BbgButton>
                  <BbgButton variant="go" loading>
                    {isZh ? "路由中" : "ROUTING"}
                  </BbgButton>
                  <BbgButton variant="panel" disabled>
                    {isZh ? "已熔断禁用" : "HALTED"}
                  </BbgButton>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <BbgBadge tone="amber">AMBER CMD</BbgBadge>
                  <BbgBadge tone="bid">+2.48% BID</BbgBadge>
                  <BbgBadge tone="ask">-1.14% ASK</BbgBadge>
                  <BbgBadge tone="cyan">US10Y 4.28%</BbgBadge>
                  <BbgBadge tone="muted">0PX GRID</BbgBadge>
                </div>

                <div className="pt-1">
                  <BbgLoader
                    size="md"
                    label={
                      isZh ? "正在同步全球做市商盘口流..." : "SYNCING GLOBAL L2 MARKET FEED..."
                    }
                  />
                </div>
              </div>

              {/* Inputs (Normal / Error / Disabled) + Toggles */}
              <div className="min-w-0 space-y-3">
                <div className="bbg-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--bbg-amber-text)]">
                  {isZh
                    ? "2. 输入框校验态（正常 / 错误告警 / 禁用）"
                    : "2. INPUT BOUNDARIES (DEFAULT / ERROR ALERT / DISABLED)"}
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <BbgInput
                    label={isZh ? "证券代码 TICKER" : "SECURITY TICKER"}
                    prefixCode="EQ"
                    value={orderTicker}
                    onChange={(e) => setOrderTicker(e.target.value)}
                    hint={isZh ? "支持美股/国债/外汇代码" : "EQUITY / GOVT / FX CODE"}
                  />
                  <BbgInput
                    label={isZh ? "禁用风控账户" : "LOCKED RISK ACCOUNT"}
                    prefixCode="LOCK"
                    value="QW-RISK-001"
                    disabled
                    readOnly
                  />
                </div>
                <BbgInput
                  label={isZh ? "限价委托（带可访问错误告警）" : "LIMIT PRICE (ACCESSIBLE ERROR)"}
                  prefixCode="LMT"
                  defaultValue="999.95"
                  error={orderError}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    if (Number.isNaN(num) || num > 500) {
                      setOrderError(
                        isZh ? "单笔限价超出 500.00 风控上限" : "LIMIT EXCEEDS 500.00 RISK COLLAR"
                      );
                    } else {
                      setOrderError(undefined);
                    }
                  }}
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <BbgToggle
                    checked={algoGuard}
                    onChange={setAlgoGuard}
                    label={isZh ? "胖手指熔断保护" : "Fat-Finger Collar"}
                  />
                  <BbgToggle
                    checked={tickAudio}
                    onChange={setTickAudio}
                    label={isZh ? "盘口跳价蜂鸣" : "Tick Beep Alert"}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </BbgPanel>

        {/* Bottom Row: 1.6px Iconography & Empty State Recovery */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <BbgPanel
            code="QW 002"
            title={isZh ? "1.6px 仪表级图标矩阵" : "1.6PX INSTRUMENT ICON MATRIX"}
          >
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {iconsList.map((item) => (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: "var(--bbg-bg-surface)",
                    borderColor: "var(--bbg-rule)",
                  }}
                  className="bbg-mono flex items-center gap-2 border px-2 py-1.5 text-[10px] text-[var(--bbg-ink-secondary)]"
                >
                  <BbgIcon icon={item.icon} size="sm" className="text-[var(--bbg-amber-text)]" />
                  <span className="truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </BbgPanel>

          <BbgPanel
            code="QW 003"
            title={isZh ? "空态检索与零延迟动效规范" : "EMPTY STATE RECOVERY & SNAP MOTION"}
          >
            <div
              style={{
                backgroundColor: "var(--bbg-bg-cmd)",
                borderColor: "var(--bbg-rule-strong)",
              }}
              className="flex flex-col items-start justify-between gap-3 border border-dashed p-3 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="bbg-mono flex items-center gap-1.5 text-xs font-bold text-[var(--bbg-amber-text)]">
                  <BbgIcon icon={Search} size="sm" />
                  <span>
                    {isZh ? "未匹配任何证券持仓 (0 ROWS)" : "NO MATCHING SECURITIES (0 ROWS)"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--bbg-ink-muted)]">
                  {isZh
                    ? "当前指令过滤条件为空结果，点击右侧按钮一键恢复默认自选盘面。"
                    : "Filter predicate returned zero rows. Reset workspace filter to restore live desk quotes."}
                </p>
              </div>
              <BbgButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setCmd("US10Y YCRV");
                  setCmdError(undefined);
                }}
              >
                <BbgIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "重置盘面" : "RESET"}</span>
              </BbgButton>
            </div>
            <div className="bbg-mono mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--bbg-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <BbgIcon icon={Clock} size="xs" className="text-[var(--bbg-amber-text)]" />
                <span>TICK: 80ms · PANEL: 150ms · FLASH: 520ms</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BbgIcon icon={Lock} size="xs" />
                <span>RADIUS: 0PX STRICT</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BbgIcon icon={Layers} size="xs" />
                <span>SLIDERS:</span>
                <BbgIcon icon={SlidersHorizontal} size="xs" />
                <BbgIcon icon={Check} size="xs" className="text-[var(--bbg-bid-text)]" />
              </span>
            </div>
          </BbgPanel>
        </div>
      </div>
    </div>
  );
}
