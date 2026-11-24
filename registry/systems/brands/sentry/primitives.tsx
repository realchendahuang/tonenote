import {
  Activity,
  AlertCircle,
  Bell,
  Bug,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Layers,
  Play,
  RotateCcw,
  Settings,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room FaultWatch APM geometric pulse-shield mark (zero Sentry trademarks).
 */
export function FaultWatchMark({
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
        rx="7"
        fill={inverted ? "var(--snt-iris)" : "var(--snt-rail-bg)"}
      />
      <path
        d="M6.5 18H11.5L14.2 10.5L17.8 21.5L20.4 15.5H25.5"
        stroke={inverted ? "var(--snt-ink-on-iris)" : "#f5f3fa"}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="9.5" r="2.5" fill="var(--snt-error)" />
    </svg>
  );
}

export type SentryIconSize = "xs" | "sm" | "md" | "lg";

const SENTRY_ICON_SPECS: Record<SentryIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function SentryIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SentryIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SENTRY_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SentrySpinner({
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
      className={`snt-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function SentrySkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--snt-radius-xs)" }}
      className={`snt-skeleton ${className}`}
    />
  );
}

export interface SentryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "iris" | "plum" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function SentryButton({
  variant = "iris",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SentryButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9 px-3.5 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<SentryButtonProps["variant"]>, React.CSSProperties> = {
    iris: {
      backgroundColor: "var(--snt-iris)",
      color: "var(--snt-ink-on-iris)",
      border: "1px solid transparent",
    },
    plum: {
      backgroundColor: "var(--snt-rail-bg)",
      color: "var(--snt-rail-ink)",
      border: "1px solid var(--snt-rail-border)",
    },
    outline: {
      backgroundColor: "var(--snt-bg-card)",
      color: "var(--snt-ink)",
      border: "1px solid var(--snt-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--snt-ink-secondary)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--snt-error-soft)",
      color: "var(--snt-error-ink)",
      border: "1px solid var(--snt-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--snt-font-sans)",
        borderRadius: "var(--snt-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "snt-btn-motion inline-flex min-w-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--snt-bg-hover)]" : "",
        variant === "outline" ? "hover:bg-[var(--snt-bg-subtle)]" : "",
        "focus-visible:ring-2 focus-visible:ring-[var(--snt-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SentrySpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface SentryTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

export function SentryTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: SentryTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--snt-ink-secondary)", fontFamily: "var(--snt-font-sans)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--snt-bg-card)",
          borderColor: error ? "var(--snt-error)" : "var(--snt-border-strong)",
          borderRadius: "var(--snt-radius-sm)",
          color: "var(--snt-ink)",
          fontFamily: mono ? "var(--snt-font-mono)" : "var(--snt-font-sans)",
        }}
        className={`snt-input-ring w-full border px-3 py-2 text-[13px] outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
          error ? "snt-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--snt-error-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <SentryIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--snt-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type SentryBadgeTone = "iris" | "error" | "warning" | "success" | "info" | "neutral";

const BADGE_STYLES: Record<SentryBadgeTone, { bg: string; color: string; dot: string }> = {
  iris: {
    bg: "var(--snt-iris-soft)",
    color: "var(--snt-iris-ink)",
    dot: "var(--snt-iris)",
  },
  error: {
    bg: "var(--snt-error-soft)",
    color: "var(--snt-error-ink)",
    dot: "var(--snt-error)",
  },
  warning: {
    bg: "var(--snt-warning-soft)",
    color: "var(--snt-warning-ink)",
    dot: "var(--snt-warning)",
  },
  success: {
    bg: "var(--snt-success-soft)",
    color: "var(--snt-success-ink)",
    dot: "var(--snt-success)",
  },
  info: {
    bg: "var(--snt-info-soft)",
    color: "var(--snt-info-ink)",
    dot: "var(--snt-info)",
  },
  neutral: {
    bg: "var(--snt-bg-subtle)",
    color: "var(--snt-ink-secondary)",
    dot: "var(--snt-ink-muted)",
  },
};

export function SentryBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  mono = false,
  children,
}: {
  tone?: SentryBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  mono?: boolean;
  children: React.ReactNode;
}) {
  const style = BADGE_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: style.bg,
        color: style.color,
        borderRadius: "var(--snt-radius-xs)",
        fontFamily: mono ? "var(--snt-font-mono)" : "var(--snt-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: style.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "snt-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function SentryCard({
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
        backgroundColor: elevated ? "var(--snt-bg-elevated)" : "var(--snt-bg-card)",
        borderColor: "var(--snt-border)",
        borderRadius: "var(--snt-radius-md)",
        boxShadow: elevated ? "var(--snt-shadow-elevated)" : "var(--snt-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function SentrySwitch({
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
      disabled={disabled}
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--snt-iris)" : "var(--snt-bg-subtle)",
        borderColor: checked ? "var(--snt-iris)" : "var(--snt-border-strong)",
      }}
      className="inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--snt-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--snt-ink-on-iris)" : "var(--snt-ink-muted)",
        }}
        className={`block h-4.5 w-4.5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function SentrySparkline({
  data,
  tone = "iris",
  width = 88,
  height = 24,
  showArea = false,
  ariaLabel = "Event trend sparkline",
}: {
  data: number[];
  tone?: "iris" | "error" | "success";
  width?: number;
  height?: number;
  showArea?: boolean;
  ariaLabel?: string;
}) {
  const gradId = React.useId();
  const safe = data.length >= 2 ? data : [0, 0];
  const min = Math.min(...safe);
  const max = Math.max(...safe);
  const span = max - min || 1;
  const padY = 3;
  const coords = safe.map((v, idx) => {
    const x = (idx / (safe.length - 1)) * (width - 4) + 2;
    const y = height - padY - ((v - min) / span) * (height - padY * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const strokeColor =
    tone === "error"
      ? "var(--snt-error)"
      : tone === "success"
        ? "var(--snt-success)"
        : "var(--snt-iris)";
  const lastCoord = coords[coords.length - 1] ?? `${width - 2},${height / 2}`;
  const [lastX, lastY] = lastCoord.split(",");
  const areaPoints = `2,${height - 1} ${coords.join(" ")} ${width - 2},${height - 1}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className="shrink-0 overflow-visible"
    >
      {showArea ? (
        <>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.24" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={areaPoints} fill={`url(#${gradId})`} />
        </>
      ) : null}
      <polyline
        points={coords.join(" ")}
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastX} cy={lastY} r="2.2" fill={strokeColor} />
    </svg>
  );
}

export interface StackFrame {
  id: string;
  file: string;
  fn: string;
  line: number;
  col: number;
  inApp: boolean;
  code: { lineNo: number; text: string; offending?: boolean }[];
}

export function SentryStackFrameCard({
  frame,
  expanded,
  onToggle,
  locale = "zh",
}: {
  frame: StackFrame;
  expanded: boolean;
  onToggle: () => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        borderColor: "var(--snt-border)",
        backgroundColor: "var(--snt-bg-card)",
      }}
      className="border-b last:border-b-0"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--snt-bg-hover)] focus-visible:ring-2 focus-visible:ring-[var(--snt-border-focus)] focus-visible:outline-none focus-visible:ring-inset"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <SentryIcon
            icon={expanded ? ChevronDown : ChevronRight}
            size="xs"
            className="text-[var(--snt-ink-muted)]"
          />
          <span
            style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-ink)" }}
            className="truncate text-xs font-semibold"
          >
            {frame.file}
          </span>
          <span style={{ color: "var(--snt-ink-muted)" }} className="text-[11px]">
            {isZh ? "于" : "in"}
          </span>
          <span
            style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-iris-ink)" }}
            className="truncate text-xs font-semibold"
          >
            {frame.fn}
          </span>
          <span
            style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-ink-muted)" }}
            className="snt-tabular text-[11px]"
          >
            :{frame.line}:{frame.col}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {frame.inApp ? (
            <SentryBadge tone="iris" mono>
              In-App
            </SentryBadge>
          ) : (
            <SentryBadge tone="neutral" mono>
              vendor
            </SentryBadge>
          )}
        </div>
      </button>

      {expanded ? (
        <div
          style={{
            backgroundColor: "var(--snt-bg-code)",
            borderColor: "var(--snt-border)",
            fontFamily: "var(--snt-font-mono)",
          }}
          className="snt-frame-in overflow-x-auto border-t py-1.5 text-[11.5px] leading-6"
        >
          {frame.code.map((row) => (
            <div
              key={row.lineNo}
              style={{
                backgroundColor: row.offending ? "var(--snt-bg-code-highlight)" : "transparent",
                borderLeft: row.offending ? "3px solid var(--snt-error)" : "3px solid transparent",
                color: row.offending ? "var(--snt-error-ink)" : "var(--snt-ink-secondary)",
              }}
              className="flex items-baseline gap-3 px-3 whitespace-pre"
            >
              <span
                style={{
                  color: row.offending ? "var(--snt-error)" : "var(--snt-ink-muted)",
                }}
                className="snt-tabular w-7 shrink-0 text-right text-[11px] select-none"
              >
                {row.lineNo}
              </span>
              <code className={row.offending ? "font-semibold" : "font-normal"}>{row.text}</code>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SentryPlumRail({
  activeId,
  onSelect,
  locale = "zh",
  orgName = "faultwatch-prod",
  unresolvedCount = 14,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  locale?: "zh" | "en";
  orgName?: string;
  unresolvedCount?: number;
}) {
  const isZh = locale === "zh";
  const items = [
    { id: "issues", icon: Bug, label: isZh ? "问题流" : "Issues", badge: String(unresolvedCount) },
    { id: "traces", icon: Activity, label: isZh ? "性能追踪" : "Traces" },
    { id: "releases", icon: Layers, label: isZh ? "版本健康" : "Releases" },
    { id: "alerts", icon: Bell, label: isZh ? "告警规则" : "Alerts" },
    { id: "settings", icon: Settings, label: isZh ? "项目设置" : "Settings" },
  ];

  return (
    <aside
      aria-label={isZh ? "主导航轨道" : "Primary navigation rail"}
      className="snt-rail-surface flex shrink-0 flex-col justify-between p-3 md:w-52 md:p-3.5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <FaultWatchMark className="h-6 w-6" inverted />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--snt-font-display)", color: "var(--snt-rail-ink)" }}
                className="truncate text-[13px] font-bold tracking-tight"
              >
                {isZh ? "哨兵排障台" : "FaultWatch"}
              </div>
              <div
                style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-rail-muted)" }}
                className="truncate text-[10px]"
              >
                {orgName}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#f5f3fa] md:hidden">
            <span className="snt-pulse h-1.5 w-1.5 rounded-full bg-[#e03e2f]" />
            LIVE
          </span>
        </div>

        <nav className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                style={{
                  backgroundColor: active ? "var(--snt-rail-active)" : "transparent",
                  color: active ? "var(--snt-rail-ink)" : "var(--snt-rail-muted)",
                  borderRadius: "var(--snt-radius-sm)",
                }}
                className="flex shrink-0 cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-xs font-semibold transition-colors hover:bg-[var(--snt-rail-hover)] hover:text-[var(--snt-rail-ink)] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none md:w-full"
              >
                <span className="inline-flex items-center gap-2">
                  <SentryIcon icon={item.icon} size="sm" />
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <span
                    style={{
                      backgroundColor: active ? "var(--snt-error)" : "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                    }}
                    className="snt-tabular rounded px-1.5 py-0.5 font-mono text-[10px] leading-none font-bold"
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div
        style={{ borderColor: "var(--snt-rail-border)" }}
        className="mt-4 hidden border-t pt-3 md:block"
      >
        <div
          style={{ color: "var(--snt-rail-muted)" }}
          className="flex items-center justify-between text-[11px]"
        >
          <span>{isZh ? "采集额度" : "Ingest Quota"}</span>
          <span className="snt-tabular font-mono font-semibold text-[#f5f3fa]">68%</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div
            style={{ backgroundColor: "var(--snt-iris)", width: "68%" }}
            className="h-full rounded-full"
          />
        </div>
      </div>
    </aside>
  );
}

const DEMO_FRAME: StackFrame = {
  id: "demo-frame-1",
  file: "src/billing/settlement.ts",
  fn: "commitLedgerBatch",
  line: 142,
  col: 28,
  inApp: true,
  code: [
    { lineNo: 140, text: "export async function commitLedgerBatch(entries: Entry[]) {" },
    { lineNo: 141, text: "  const primary = entries.find((e) => e.priority === 'P0');" },
    {
      lineNo: 142,
      text: "  return await ledgerClient.post(primary.ledgerId.trim());",
      offending: true,
    },
    { lineNo: 143, text: "}" },
  ],
};

export default function SentryPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [railTab, setRailTab] = React.useState("issues");
  const [frameOpen, setFrameOpen] = React.useState(true);
  const [simLoading, setSimLoading] = React.useState(false);
  const [spikeAlert, setSpikeAlert] = React.useState(true);
  const [dsnInput, setDsnInput] = React.useState("http://insecure-dsn.local/91");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);

  const dsnError =
    dsnInput.trim().length === 0
      ? isZh
        ? "必须填写采集 DSN 地址"
        : "Ingestion DSN endpoint is required"
      : !dsnInput.trim().startsWith("https://")
        ? isZh
          ? "生产 DSN 必须使用 https:// 协议并包含项目密钥"
          : "Production DSN must start with https:// and include a project key"
        : null;

  const triggerLoading = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--snt-bg-canvas)",
        color: "var(--snt-ink)",
        fontFamily: "var(--snt-font-sans)",
      }}
      className="min-w-0 space-y-6 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <FaultWatchMark className="h-9 w-9" />
          <div className="min-w-0">
            <h1
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="truncate text-lg font-bold tracking-tight sm:text-xl"
            >
              {isZh ? "哨兵排障台 · 原语实验室" : "FaultWatch APM · Primitives Lab"}
            </h1>
            <p style={{ color: "var(--snt-ink-muted)" }} className="text-xs">
              {isZh
                ? "深李紫导航轨道 · 鸢尾紫七态操作 · 烈焰珊瑚堆栈错误与波形图"
                : "Deep Plum-Violet rail · Iris Purple 7-state actions · Flame Coral stacktrace diagnostics"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SentryBadge tone="error" dot pulse mono>
            FATAL · 1.4k
          </SentryBadge>
          <SentryBadge tone="success" mono>
            99.84% CRASH-FREE
          </SentryBadge>
        </div>
      </div>

      {/* Section 1: 7-State Button & Control Boundaries */}
      <SentryCard className="p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="text-sm font-bold tracking-tight"
            >
              {isZh ? "1. 七态交互边界与按钮矩阵" : "1. 7-State Action & Boundary Matrix"}
            </h2>
            <p style={{ color: "var(--snt-ink-muted)" }} className="text-xs">
              {isZh
                ? "默认 / 悬停 / 按下 / 键盘聚焦 / 加载中 / 禁用 / 校验错误"
                : "Default / Hover / Active / Focus-Visible / Loading / Disabled / Validation Error"}
            </p>
          </div>
          <SentryButton variant="outline" size="sm" onClick={triggerLoading} loading={simLoading}>
            <SentryIcon icon={Play} size="xs" />
            {isZh ? "模拟异步提交" : "Simulate Async"}
          </SentryButton>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SentryButton variant="iris">
            <SentryIcon icon={Check} size="sm" />
            {isZh ? "标记已解决" : "Resolve Issue"}
          </SentryButton>
          <SentryButton variant="plum">
            <SentryIcon icon={Terminal} size="sm" />
            {isZh ? "深李紫次级操作" : "Plum Rail Action"}
          </SentryButton>
          <SentryButton variant="outline">{isZh ? "忽略告警" : "Ignore"}</SentryButton>
          <SentryButton variant="ghost">{isZh ? "查看提交" : "View Commit"}</SentryButton>
          <SentryButton variant="danger">
            <SentryIcon icon={ShieldAlert} size="sm" />
            {isZh ? "回滚发布" : "Rollback Release"}
          </SentryButton>
          <SentryButton variant="iris" loading>
            {isZh ? "同步符号表..." : "Uploading Maps..."}
          </SentryButton>
          <SentryButton variant="outline" disabled>
            {isZh ? "已归档禁用" : "Archived (Disabled)"}
          </SentryButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <SentryTextField
            id="snt-lab-dsn"
            label={
              isZh ? "采集 DSN 端点（实时校验示例）" : "Ingestion DSN Endpoint (Live Validation)"
            }
            value={dsnInput}
            onChange={(e) => setDsnInput(e.target.value)}
            error={dsnError}
            hint={
              isZh
                ? "示例：https://k9f2a@ingest.faultwatch.dev/42"
                : "e.g. https://k9f2a@ingest.faultwatch.dev/42"
            }
            mono
          />
          <div
            style={{
              backgroundColor: "var(--snt-bg-subtle)",
              borderColor: "var(--snt-border)",
              borderRadius: "var(--snt-radius-sm)",
            }}
            className="flex flex-col justify-between gap-3 border p-3.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold">
                  {isZh ? "异常突增自动触发 Pager" : "Auto-Page on Error Spike"}
                </div>
                <div style={{ color: "var(--snt-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? "5 分钟内超出基线 300% 时告警"
                    : "Alert when 5m volume exceeds 300% baseline"}
                </div>
              </div>
              <SentrySwitch
                checked={spikeAlert}
                onChange={setSpikeAlert}
                ariaLabel={isZh ? "异常突增告警开关" : "Toggle error spike pager alert"}
              />
            </div>
            <div className="flex items-center gap-2">
              <SentrySkeleton className="h-3 w-24" />
              <SentrySkeleton className="h-3 w-14" />
              <span style={{ color: "var(--snt-ink-muted)" }} className="ml-auto text-[11px]">
                {isZh ? "骨架屏占位" : "Loading skeleton"}
              </span>
            </div>
          </div>
        </div>
      </SentryCard>

      {/* Section 2: Deep Plum Rail + Interactive Stacktrace Frame */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <SentryCard className="overflow-hidden lg:col-span-5">
          <div className="flex h-full flex-col md:flex-row">
            <SentryPlumRail
              activeId={railTab}
              onSelect={setRailTab}
              locale={locale}
              unresolvedCount={18}
            />
            <div className="min-w-0 flex-1 space-y-3 p-4">
              <SentryBadge tone="iris" mono>
                #362D59 RAIL
              </SentryBadge>
              <div className="text-xs font-semibold">
                {isZh ? `当前选中：${railTab}` : `Selected rail: ${railTab}`}
              </div>
              <p style={{ color: "var(--snt-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "深李紫导航轨在亮暗两种模式下均保持沉稳低眩光对比，工作区专注展示源码与堆栈。"
                  : "The Deep Plum-Violet rail stays calm and grounded in both modes while keeping the diagnostic canvas neutral."}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span style={{ color: "var(--snt-ink-muted)" }} className="text-[11px]">
                  {isZh ? "24h 报错频次" : "24h Event Sparkline"}
                </span>
                <SentrySparkline
                  data={[12, 16, 14, 22, 19, 46, 78, 62, 41, 35]}
                  tone="error"
                  showArea
                />
              </div>
            </div>
          </div>
        </SentryCard>

        <SentryCard className="overflow-hidden lg:col-span-7">
          <div
            style={{ borderColor: "var(--snt-border)", backgroundColor: "var(--snt-bg-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          >
            <div className="flex items-center gap-2">
              <SentryIcon icon={Code2} size="sm" className="text-[var(--snt-error)]" />
              <span className="text-xs font-bold">
                {isZh ? "2. 可展开交互式堆栈帧" : "2. Interactive Expandable Stacktrace Frame"}
              </span>
            </div>
            <SentryBadge tone="error" mono>
              TypeError · Line 142
            </SentryBadge>
          </div>
          <SentryStackFrameCard
            frame={DEMO_FRAME}
            expanded={frameOpen}
            onToggle={() => setFrameOpen((v) => !v)}
            locale={locale}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-4">
              <div>
                <div style={{ color: "var(--snt-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "无崩溃率" : "Crash-Free"}
                </div>
                <div
                  style={{ color: "var(--snt-success-ink)" }}
                  className="snt-tabular font-mono text-sm font-bold"
                >
                  99.84%
                </div>
              </div>
              <SentrySparkline
                data={[99.1, 99.3, 99.5, 99.4, 99.7, 99.8, 99.84]}
                tone="success"
                width={96}
                height={24}
                showArea
              />
            </div>
            <div className="flex items-center gap-2">
              <SentryButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setSlowMo((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <SentryIcon icon={RotateCcw} size="xs" />
                {slowMo
                  ? isZh
                    ? "正常 1x"
                    : "Normal 1x"
                  : isZh
                    ? "慢速审视 0.3x"
                    : "Slow-Mo 0.3x"}
              </SentryButton>
            </div>
          </div>

          {/* Engineering Motion Track */}
          <div
            key={raceRun}
            style={{ borderColor: "var(--snt-border)", backgroundColor: "var(--snt-bg-subtle)" }}
            className="border-t px-4 py-2.5"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span
                style={{ color: "var(--snt-ink-secondary)" }}
                className="font-mono font-semibold"
              >
                {isZh ? "堆栈帧展开曲线" : "Frame Reveal Curve"} · cubic-bezier(0.2, 0, 0, 1)
              </span>
              <span style={{ color: "var(--snt-iris-ink)" }} className="snt-tabular font-mono">
                {slowMo ? "600ms (0.3x)" : "200ms"}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--snt-border)]">
              <div
                style={{
                  backgroundColor: "var(--snt-iris)",
                  width: frameOpen ? "100%" : "28%",
                  transition: `width ${slowMo ? "600ms" : "200ms"} cubic-bezier(0.2, 0, 0, 1)`,
                }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        </SentryCard>
      </div>
    </div>
  );
}
