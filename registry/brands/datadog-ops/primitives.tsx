import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  Flame,
  Gauge,
  Layers,
  Play,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room HoundTrace Telemetry geometric pulse-trace emblem (zero Datadog trademarks).
 */
export function HoundTraceMark({
  compact = false,
  envLabel,
  className = "",
}: {
  compact?: boolean;
  envLabel?: string;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <span
        style={{
          backgroundColor: "var(--ddg-primary)",
          color: "var(--ddg-ink-on-primary)",
          borderRadius: "var(--ddg-radius-sm)",
        }}
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <path
            d="M3 13.5h4.2l2.3-6.5 3.4 10 2.5-5.5H21"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              style={{
                fontFamily: "var(--ddg-font-display)",
                color: "var(--ddg-ink)",
              }}
              className="text-[14.5px] font-bold tracking-[-0.02em]"
            >
              HoundTrace
            </span>
            {envLabel && (
              <span
                style={{
                  backgroundColor: "var(--ddg-primary-soft)",
                  color: "var(--ddg-primary-ink)",
                  borderRadius: "var(--ddg-radius-xs)",
                  fontFamily: "var(--ddg-font-mono)",
                }}
                className="px-1.5 py-0.5 text-[10px] font-semibold"
              >
                {envLabel}
              </span>
            )}
          </div>
          <div
            style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
            className="text-[10px] font-medium tracking-[0.04em]"
          >
            APM · LOGS · SLO TELEMETRY
          </div>
        </div>
      )}
    </div>
  );
}

export function DdgIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.8 : size === "sm" ? 1.7 : size === "lg" ? 1.6 : 1.65;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function DdgSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="ddg-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export function DdgSectionHeader({
  kicker,
  title,
  subtitle,
  liveLabel,
  action,
  className = "",
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  liveLabel?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-start justify-between gap-3 ${className}`}>
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{ color: "var(--ddg-primary-ink)" }}
            className="text-[10.5px] font-bold tracking-[0.08em] uppercase"
          >
            {kicker}
          </span>
          {liveLabel && (
            <span
              style={{
                backgroundColor: "var(--ddg-ok-soft)",
                color: "var(--ddg-ok-ink)",
                borderRadius: "var(--ddg-radius-pill)",
                fontFamily: "var(--ddg-font-mono)",
              }}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold"
            >
              <span
                style={{ backgroundColor: "var(--ddg-ok)" }}
                className="ddg-live-dot inline-block h-1.5 w-1.5 rounded-full"
              />
              {liveLabel}
            </span>
          )}
        </div>
        <h2
          style={{
            fontFamily: "var(--ddg-font-display)",
            color: "var(--ddg-ink)",
          }}
          className="text-[18px] leading-[1.22] font-bold tracking-[-0.02em] sm:text-[20px]"
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{ color: "var(--ddg-ink-secondary)" }} className="text-[13px] leading-[1.55]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export type DdgButtonVariant = "default" | "primary" | "ink" | "ok" | "danger" | "ghost";

export function DdgButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: DdgButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--ddg-control-h-sm)"
      : size === "lg"
        ? "var(--ddg-control-h-lg)"
        : "var(--ddg-control-h)";

  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-4.5 text-[13.5px]"
        : "px-3 text-[12.5px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ddg-primary-hover)" : "var(--ddg-primary)",
        color: "var(--ddg-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--ddg-primary-hover)" : "var(--ddg-primary)",
      };
    }
    if (variant === "ink") {
      return {
        backgroundColor:
          hovered && !isDisabled ? "var(--ddg-ink-btn-hover)" : "var(--ddg-ink-btn-bg)",
        color: "var(--ddg-ink-btn-fg)",
        borderColor: hovered && !isDisabled ? "var(--ddg-ink-btn-hover)" : "var(--ddg-ink-btn-bg)",
      };
    }
    if (variant === "ok") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ddg-ok-hover)" : "var(--ddg-ok)",
        color: "var(--ddg-ink-on-ok)",
        borderColor: hovered && !isDisabled ? "var(--ddg-ok-hover)" : "var(--ddg-ok)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ddg-danger-hover)" : "var(--ddg-danger)",
        color: "var(--ddg-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--ddg-danger-hover)" : "var(--ddg-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--ddg-surface-hover)" : "transparent",
        color: "var(--ddg-ink)",
        borderColor: "transparent",
      };
    }
    return {
      backgroundColor:
        hovered && !isDisabled ? "var(--ddg-surface-hover)" : "var(--ddg-surface-elevated)",
      color: "var(--ddg-ink)",
      borderColor: hovered && !isDisabled ? "var(--ddg-border-strong)" : "var(--ddg-border)",
    };
  })();

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...palette,
        height: heightVar,
        borderRadius: "var(--ddg-radius-sm)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className={`ddg-ctrl ddg-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:translate-y-[0.5px]"
      } ${className}`}
    >
      {loading ? <DdgSpinner size={13} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type DdgBadgeTone = "violet" | "ok" | "warn" | "danger" | "db" | "cache" | "neutral";

export function DdgBadge({
  tone = "neutral",
  dot = false,
  mono = false,
  children,
  className = "",
}: {
  tone?: DdgBadgeTone;
  dot?: boolean;
  mono?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const toneMap: Record<DdgBadgeTone, { bg: string; fg: string; dotColor: string }> = {
    violet: {
      bg: "var(--ddg-primary-soft)",
      fg: "var(--ddg-primary-ink)",
      dotColor: "var(--ddg-primary)",
    },
    ok: { bg: "var(--ddg-ok-soft)", fg: "var(--ddg-ok-ink)", dotColor: "var(--ddg-ok)" },
    warn: { bg: "var(--ddg-warn-soft)", fg: "var(--ddg-warn-ink)", dotColor: "var(--ddg-warn)" },
    danger: {
      bg: "var(--ddg-danger-soft)",
      fg: "var(--ddg-danger-ink)",
      dotColor: "var(--ddg-danger)",
    },
    db: {
      bg: "var(--ddg-span-db-soft)",
      fg: "var(--ddg-span-db-ink)",
      dotColor: "var(--ddg-span-db)",
    },
    cache: {
      bg: "var(--ddg-span-cache-soft)",
      fg: "var(--ddg-span-cache-ink)",
      dotColor: "var(--ddg-span-cache)",
    },
    neutral: {
      bg: "var(--ddg-surface-elevated)",
      fg: "var(--ddg-ink-secondary)",
      dotColor: "var(--ddg-ink-muted)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.fg,
        borderRadius: "var(--ddg-radius-xs)",
        fontFamily: mono ? "var(--ddg-font-mono)" : "var(--ddg-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] leading-[1.3] font-semibold ${
        mono ? "ddg-tabular" : ""
      } ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: t.dotColor }}
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export function DdgTabs<T extends string>({
  items,
  activeId,
  onChange,
  className = "",
}: {
  items: ReadonlyArray<{ id: T; label: string; count?: number }>;
  activeId: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderBottomColor: "var(--ddg-border)" }}
      className={`flex flex-wrap items-center gap-1 border-b ${className}`}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              color: active ? "var(--ddg-primary-ink)" : "var(--ddg-ink-secondary)",
              borderBottomColor: active ? "var(--ddg-primary)" : "transparent",
              backgroundColor: active ? "var(--ddg-primary-soft)" : "transparent",
              borderTopLeftRadius: "var(--ddg-radius-xs)",
              borderTopRightRadius: "var(--ddg-radius-xs)",
            }}
            className="ddg-ctrl ddg-focus -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[12.5px] font-semibold"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  fontFamily: "var(--ddg-font-mono)",
                  color: active ? "var(--ddg-primary-ink)" : "var(--ddg-ink-muted)",
                }}
                className="ddg-tabular text-[11px]"
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export type DdgSpanLane = "http" | "db" | "cache" | "worker";

/**
 * Interactive distributed-trace flamegraph span bar across HTTP, Database, Cache, and Worker lanes.
 */
export function DdgFlamegraphBar({
  lane,
  service,
  operation,
  durationMs,
  offsetPct,
  widthPct,
  selected = false,
  hasError = false,
  onClick,
}: {
  lane: DdgSpanLane;
  service: string;
  operation: string;
  durationMs: number;
  offsetPct: number;
  widthPct: number;
  selected?: boolean;
  hasError?: boolean;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = React.useState(false);

  const laneStyle: Record<DdgSpanLane, { bg: string; fg: string; tag: string }> = {
    http: { bg: "var(--ddg-span-http)", fg: "var(--ddg-ink-on-span-http)", tag: "HTTP" },
    db: { bg: "var(--ddg-span-db)", fg: "var(--ddg-ink-on-span-db)", tag: "SQL" },
    cache: { bg: "var(--ddg-span-cache)", fg: "var(--ddg-ink-on-span-cache)", tag: "CACHE" },
    worker: { bg: "var(--ddg-span-worker)", fg: "var(--ddg-ink-on-span-worker)", tag: "JOB" },
  };

  const clampedOffset = Math.max(0, Math.min(84, offsetPct));
  const clampedWidth = Math.max(14, Math.min(100 - clampedOffset, widthPct));
  const ls = hasError
    ? { bg: "var(--ddg-danger)", fg: "var(--ddg-ink-on-danger)", tag: "ERR" }
    : laneStyle[lane];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: selected
          ? "var(--ddg-primary-soft)"
          : hovered
            ? "var(--ddg-surface-hover)"
            : "transparent",
        borderColor: selected ? "var(--ddg-primary)" : "var(--ddg-border)",
        borderRadius: "var(--ddg-radius-xs)",
      }}
      className="ddg-ctrl ddg-focus grid w-full min-w-0 cursor-pointer grid-cols-1 gap-1.5 border px-2 py-1.5 text-left sm:grid-cols-12 sm:items-center"
    >
      <div className="flex min-w-0 items-center justify-between gap-2 sm:col-span-4">
        <div className="min-w-0">
          <div
            style={{ color: "var(--ddg-ink)" }}
            className="truncate text-[11.5px] leading-tight font-semibold"
          >
            {service}
          </div>
          <div
            style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
            className="truncate text-[10.5px]"
          >
            {operation}
          </div>
        </div>
        <span
          style={{ color: "var(--ddg-ink-secondary)", fontFamily: "var(--ddg-font-mono)" }}
          className="ddg-tabular shrink-0 text-[11px] font-semibold sm:hidden"
        >
          {durationMs.toFixed(1)}ms
        </span>
      </div>

      <div className="relative flex h-6 min-w-0 items-center sm:col-span-8">
        <div
          style={{
            backgroundColor: "var(--ddg-surface-inset)",
            borderRadius: "var(--ddg-radius-xs)",
          }}
          className="relative h-5 w-full overflow-hidden"
        >
          <div
            style={{
              left: `${clampedOffset}%`,
              width: `${clampedWidth}%`,
              backgroundColor: ls.bg,
              color: ls.fg,
              borderRadius: "var(--ddg-radius-xs)",
              fontFamily: "var(--ddg-font-mono)",
              transition:
                "width var(--ddg-dur-data) var(--ddg-ease-ops), left var(--ddg-dur-data) var(--ddg-ease-ops)",
            }}
            className="ddg-tabular absolute top-0 flex h-full items-center justify-between gap-1 px-1.5 text-[10px] font-semibold"
          >
            <span className="truncate">{ls.tag}</span>
            <span className="shrink-0">{durationMs.toFixed(1)}ms</span>
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * Interactive clean-room SVG semi-circular SLO error-budget burn-rate gauge.
 */
export function DdgSloBurnGauge({
  title,
  targetPct,
  currentPct,
  burnRate,
  budgetRemainingPct,
  windowLabel,
}: {
  title: string;
  targetPct: string;
  currentPct: string;
  burnRate: number;
  budgetRemainingPct: number;
  windowLabel: string;
}) {
  const clamped = Math.max(0, Math.min(100, budgetRemainingPct));
  const arcLen = 198;
  const dashOffset = arcLen - (arcLen * clamped) / 100;

  const status =
    burnRate >= 4
      ? {
          color: "var(--ddg-danger)",
          tone: "danger" as const,
          label: `${burnRate.toFixed(1)}x BURN`,
        }
      : burnRate >= 1.5
        ? { color: "var(--ddg-warn)", tone: "warn" as const, label: `${burnRate.toFixed(1)}x BURN` }
        : { color: "var(--ddg-ok)", tone: "ok" as const, label: `${burnRate.toFixed(1)}x NOMINAL` };

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-surface-card)",
        borderColor: "var(--ddg-border)",
        borderRadius: "var(--ddg-radius-sm)",
        boxShadow: "var(--ddg-shadow-card)",
      }}
      className="flex min-w-0 flex-col justify-between border p-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div style={{ color: "var(--ddg-ink)" }} className="truncate text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
            className="ddg-tabular text-[11px]"
          >
            TARGET {targetPct} · {windowLabel}
          </div>
        </div>
        <DdgBadge tone={status.tone} mono dot>
          {status.label}
        </DdgBadge>
      </div>

      <div className="my-2 flex flex-col items-center">
        <svg
          viewBox="0 0 180 108"
          className="h-auto w-full max-w-[196px]"
          role="img"
          aria-label={`${title}: ${currentPct}, ${clamped}% error budget remaining, ${burnRate.toFixed(1)}x burn rate`}
        >
          <path
            d="M 27 92 A 63 63 0 0 1 153 92"
            fill="none"
            stroke="var(--ddg-surface-elevated)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 27 92 A 63 63 0 0 1 153 92"
            fill="none"
            stroke={status.color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={dashOffset}
            style={{
              transition: "stroke-dashoffset var(--ddg-dur-data) var(--ddg-ease-ops)",
            }}
          />
          <text
            x="90"
            y="72"
            textAnchor="middle"
            fill="var(--ddg-ink)"
            style={{
              fontFamily: "var(--ddg-font-display)",
              fontSize: "21px",
              fontWeight: 700,
            }}
          >
            {currentPct}
          </text>
          <text
            x="90"
            y="92"
            textAnchor="middle"
            fill="var(--ddg-ink-muted)"
            style={{
              fontFamily: "var(--ddg-font-mono)",
              fontSize: "10.5px",
              fontWeight: 600,
            }}
          >
            {clamped}% BUDGET LEFT
          </text>
        </svg>
      </div>

      <div
        style={{
          borderTopColor: "var(--ddg-border)",
          color: "var(--ddg-ink-muted)",
          fontFamily: "var(--ddg-font-mono)",
        }}
        className="ddg-tabular flex items-center justify-between border-t pt-2 text-[11px]"
      >
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

export function DdgQueryInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  leftIcon,
  hint,
  error,
  mono = true,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  leftIcon?: React.ReactNode;
  hint?: string;
  error?: string;
  mono?: boolean;
  className?: string;
}) {
  const errId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        style={{ color: "var(--ddg-ink)" }}
        className="block text-[12px] font-semibold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--ddg-surface-inset)",
          borderColor: error ? "var(--ddg-danger)" : "var(--ddg-border)",
          borderRadius: "var(--ddg-radius-sm)",
          height: "var(--ddg-control-h)",
        }}
        className={`ddg-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "ddg-input-error" : ""
        }`}
      >
        {leftIcon && (
          <span style={{ color: "var(--ddg-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          style={{
            color: "var(--ddg-ink)",
            fontFamily: mono ? "var(--ddg-font-mono)" : "var(--ddg-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-[12.5px] outline-none placeholder:opacity-70"
        />
      </div>
      {error && (
        <div
          id={errId}
          role="alert"
          style={{ color: "var(--ddg-danger-ink)" }}
          className="flex items-center gap-1.5 text-[11.5px] font-medium"
        >
          <DdgIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </div>
      )}
      {hint && !error && (
        <div id={hintId} style={{ color: "var(--ddg-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </div>
      )}
    </div>
  );
}

export function DdgSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--ddg-surface-card)",
        borderColor: "var(--ddg-border)",
        borderRadius: "var(--ddg-radius-sm)",
      }}
      className="flex items-start justify-between gap-3 border p-3"
    >
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--ddg-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--ddg-ink-muted)" }} className="text-[12px] leading-[1.45]">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ddg-primary)" : "var(--ddg-surface-elevated)",
          borderColor: checked ? "var(--ddg-primary)" : "var(--ddg-border-strong)",
          borderRadius: "var(--ddg-radius-pill)",
        }}
        className={`ddg-ctrl ddg-focus relative inline-flex h-5.5 w-10 shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--ddg-ink-on-primary)" : "var(--ddg-ink-muted)",
            transform: checked ? "translateX(17px)" : "translateX(0px)",
            transition: "transform var(--ddg-dur-fast) var(--ddg-ease-ops)",
          }}
          className="inline-block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function DdgAlert({
  tone = "violet",
  title,
  children,
  action,
}: {
  tone?: "violet" | "ok" | "warn" | "danger";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const map = {
    violet: {
      bg: "var(--ddg-primary-soft)",
      border: "var(--ddg-primary)",
      fg: "var(--ddg-primary-ink)",
      icon: Activity,
    },
    ok: {
      bg: "var(--ddg-ok-soft)",
      border: "var(--ddg-ok)",
      fg: "var(--ddg-ok-ink)",
      icon: CheckCircle2,
    },
    warn: {
      bg: "var(--ddg-warn-soft)",
      border: "var(--ddg-warn)",
      fg: "var(--ddg-warn-ink)",
      icon: AlertTriangle,
    },
    danger: {
      bg: "var(--ddg-danger-soft)",
      border: "var(--ddg-danger)",
      fg: "var(--ddg-danger-ink)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        borderRadius: "var(--ddg-radius-md)",
      }}
      className="ddg-panel-in flex flex-wrap items-center justify-between gap-3 border px-3.5 py-3"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: map.fg }} className="mt-0.5 shrink-0">
          <DdgIcon icon={map.icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: map.fg }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--ddg-ink-secondary)" }}
            className="text-[12.5px] leading-[1.5]"
          >
            {children}
          </div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function DdgSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ddg-radius-xs)" }}
      className={`ddg-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/* ==========================================================================
 * Interactive Primitives Lab Showcase (default export)
 * ========================================================================== */

type LabTab = "controls" | "flamegraph" | "slo";

const DEMO_SPANS: ReadonlyArray<{
  id: string;
  lane: DdgSpanLane;
  service: string;
  operation: string;
  durationMs: number;
  offsetPct: number;
  widthPct: number;
  hasError?: boolean;
}> = [
  {
    id: "sp-1",
    lane: "http",
    service: "edge-gateway",
    operation: "POST /v2/checkout/confirm",
    durationMs: 142.8,
    offsetPct: 0,
    widthPct: 100,
  },
  {
    id: "sp-2",
    lane: "cache",
    service: "redis-session",
    operation: "SETNX lock:cart:88421",
    durationMs: 18.4,
    offsetPct: 6,
    widthPct: 16,
  },
  {
    id: "sp-3",
    lane: "db",
    service: "pg-orders-primary",
    operation: "INSERT INTO order_ledger RETURNING id",
    durationMs: 74.2,
    offsetPct: 22,
    widthPct: 52,
  },
  {
    id: "sp-4",
    lane: "worker",
    service: "kafka-fulfillment",
    operation: "publish order.confirmed.v2",
    durationMs: 28.9,
    offsetPct: 68,
    widthPct: 24,
  },
];

export default function DatadogOpsPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<LabTab>("controls");
  const [selectedSpanId, setSelectedSpanId] = React.useState("sp-3");
  const [burnScenario, setBurnScenario] = React.useState<"nominal" | "warn" | "critical">(
    "nominal"
  );
  const [queryText, setQueryText] = React.useState("service:checkout-api env:prod-us-east");
  const [liveTailEnabled, setLiveTailEnabled] = React.useState(true);
  const [queryRunning, setQueryRunning] = React.useState(false);

  const queryError =
    queryText.trim().length === 0
      ? isZh
        ? "查询表达式不能为空，请至少指定一个 service: 或 env: 标签。"
        : "Query expression cannot be empty; include at least one service: or env: facet."
      : !queryText.includes(":")
        ? isZh
          ? "无效的标签语法：请使用 key:value 形式（例如 service:checkout-api）。"
          : "Invalid facet syntax: use key:value notation (e.g. service:checkout-api)."
        : undefined;

  const sloData = {
    nominal: { currentPct: "99.96%", burnRate: 0.4, budgetRemainingPct: 84, windowLabel: "30D" },
    warn: { currentPct: "99.92%", burnRate: 2.6, budgetRemainingPct: 41, windowLabel: "6H BURN" },
    critical: {
      currentPct: "99.81%",
      burnRate: 6.4,
      budgetRemainingPct: 14,
      windowLabel: "1H PAGE",
    },
  }[burnScenario];

  const selectedSpan = DEMO_SPANS.find((s) => s.id === selectedSpanId) ?? DEMO_SPANS[0];

  const runDemoQuery = () => {
    setQueryRunning(true);
    window.setTimeout(() => setQueryRunning(false), 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-bg)",
        color: "var(--ddg-ink)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className="w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Console Identity & Telemetry Lens Tabs */}
        <header
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-4 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <HoundTraceMark envLabel="PROD-US-EAST" />
            <div className="flex flex-wrap items-center gap-2">
              <DdgBadge tone="violet" mono>
                #632CA6 / #B388FF
              </DdgBadge>
              <DdgBadge tone="ok" dot mono>
                {isZh ? "采集正常 · 148 节点" : "INGEST OK · 148 HOSTS"}
              </DdgBadge>
            </div>
          </div>

          <DdgTabs
            activeId={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "controls", label: isZh ? "按钮与状态徽章" : "Buttons & Badges", count: 6 },
              {
                id: "flamegraph",
                label: isZh ? "四色链路火焰图" : "4-Lane Flamegraph",
                count: DEMO_SPANS.length,
              },
              { id: "slo", label: isZh ? "SLO 燃烧率与表单" : "SLO Gauge & Inputs", count: 3 },
            ]}
          />
        </header>

        {/* Interactive Button & Telemetry Palette Matrix */}
        <section
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-4 border p-4"
        >
          <DdgSectionHeader
            kicker={isZh ? "核心交互原语" : "CORE OPS PRIMITIVES"}
            title={
              isZh
                ? "观测紫主按钮、七态矩阵与语义色谱"
                : "Observability Violet Buttons, States & Semantic Badges"
            }
            liveLabel={isZh ? "实时验证" : "LIVE VERIFIED"}
            action={
              <DdgButton
                variant="primary"
                size="sm"
                loading={queryRunning}
                leftIcon={<DdgIcon icon={Play} size="xs" />}
                onClick={runDemoQuery}
              >
                {isZh ? "执行指标查询" : "Run Metric Query"}
              </DdgButton>
            }
          />

          <div className="flex flex-wrap items-center gap-2">
            <DdgButton variant="primary" leftIcon={<DdgIcon icon={Flame} size="sm" />}>
              {isZh ? "观测紫主操作" : "Primary Violet"}
            </DdgButton>
            <DdgButton variant="ink" leftIcon={<DdgIcon icon={Terminal} size="sm" />}>
              {isZh ? "实时尾流" : "Live Tail"}
            </DdgButton>
            <DdgButton variant="default" leftIcon={<DdgIcon icon={Layers} size="sm" />}>
              {isZh ? "导出快照" : "Export Snapshot"}
            </DdgButton>
            <DdgButton variant="ok" leftIcon={<DdgIcon icon={ShieldCheck} size="sm" />}>
              {isZh ? "确认恢复" : "Resolve Alert"}
            </DdgButton>
            <DdgButton variant="danger" leftIcon={<DdgIcon icon={AlertTriangle} size="sm" />}>
              {isZh ? "吊销密钥" : "Revoke Key"}
            </DdgButton>
            <DdgButton variant="ghost">{isZh ? "静音 1 小时" : "Mute 1h"}</DdgButton>
            <DdgButton variant="primary" disabled>
              {isZh ? "禁用态" : "Disabled"}
            </DdgButton>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DdgBadge tone="violet" dot>
              {isZh ? "HTTP 网关" : "HTTP Ingress"}
            </DdgBadge>
            <DdgBadge tone="db" dot mono>
              PostgreSQL · 74.2ms
            </DdgBadge>
            <DdgBadge tone="cache" dot mono>
              Redis · 18.4ms
            </DdgBadge>
            <DdgBadge tone="ok" dot>
              {isZh ? "SLO 达标" : "SLO Healthy"}
            </DdgBadge>
            <DdgBadge tone="warn" dot>
              {isZh ? "燃烧率 2.6x" : "Burn 2.6x"}
            </DdgBadge>
            <DdgBadge tone="danger" dot>
              {isZh ? "错误率告警" : "P1 Error Spike"}
            </DdgBadge>
            <DdgBadge tone="neutral" mono>
              host:kube-node-14
            </DdgBadge>
          </div>

          {/* 4-Lane Token Swatch Bar */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              {
                label: isZh ? "观测紫 (HTTP)" : "Violet (HTTP)",
                token: "var(--ddg-span-http)",
                code: "--ddg-span-http",
              },
              {
                label: isZh ? "松绿 (数据库)" : "Teal (Database)",
                token: "var(--ddg-span-db)",
                code: "--ddg-span-db",
              },
              {
                label: isZh ? "钴蓝 (缓存队列)" : "Cobalt (Cache)",
                token: "var(--ddg-span-cache)",
                code: "--ddg-span-cache",
              },
              {
                label: isZh ? "琥珀 (异步任务)" : "Amber (Worker)",
                token: "var(--ddg-span-worker)",
                code: "--ddg-span-worker",
              },
            ].map((sw) => (
              <div
                key={sw.code}
                style={{
                  backgroundColor: "var(--ddg-surface-elevated)",
                  borderColor: "var(--ddg-border)",
                  borderRadius: "var(--ddg-radius-xs)",
                }}
                className="min-w-0 border p-2"
              >
                <div
                  style={{ backgroundColor: sw.token, borderRadius: "var(--ddg-radius-xs)" }}
                  className="h-5 w-full"
                />
                <div className="mt-1.5 truncate text-[11.5px] font-semibold">{sw.label}</div>
                <div
                  style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
                  className="truncate text-[10px]"
                >
                  {sw.code}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Flamegraph + Interactive SLO Burn-Rate Gauge Split */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="min-w-0 space-y-3 border p-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <DdgIcon icon={Database} size="sm" />
                <span className="text-[13px] font-bold">
                  {isZh ? "交互式分布式火焰图原语" : "Interactive Distributed Flamegraph"}
                </span>
              </div>
              <span
                style={{ color: "var(--ddg-primary-ink)", fontFamily: "var(--ddg-font-mono)" }}
                className="ddg-tabular text-[11px] font-semibold"
              >
                TRACE tr_9f4a81c2 · 142.8ms
              </span>
            </div>

            <div className="space-y-1.5">
              {DEMO_SPANS.map((span) => (
                <DdgFlamegraphBar
                  key={span.id}
                  lane={span.lane}
                  service={span.service}
                  operation={span.operation}
                  durationMs={span.durationMs}
                  offsetPct={span.offsetPct}
                  widthPct={span.widthPct}
                  selected={span.id === selectedSpanId}
                  onClick={() => setSelectedSpanId(span.id)}
                />
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--ddg-surface-inset)",
                borderColor: "var(--ddg-border)",
                borderRadius: "var(--ddg-radius-xs)",
                fontFamily: "var(--ddg-font-mono)",
              }}
              className="ddg-tabular flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[11.5px]"
            >
              <span style={{ color: "var(--ddg-ink)" }} className="truncate font-semibold">
                {selectedSpan.service} → {selectedSpan.operation}
              </span>
              <span style={{ color: "var(--ddg-primary-ink)" }} className="shrink-0 font-bold">
                {selectedSpan.durationMs.toFixed(1)}ms ({selectedSpan.lane.toUpperCase()})
              </span>
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-5">
            <DdgSloBurnGauge
              title={isZh ? "结账接口可用性 SLO" : "Checkout API Availability SLO"}
              targetPct="99.95%"
              currentPct={sloData.currentPct}
              burnRate={sloData.burnRate}
              budgetRemainingPct={sloData.budgetRemainingPct}
              windowLabel={sloData.windowLabel}
            />
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "nominal", label: isZh ? "稳态 0.4x" : "Nominal 0.4x" },
                  { id: "warn", label: isZh ? "预警 2.6x" : "Elevated 2.6x" },
                  { id: "critical", label: isZh ? "告警 6.4x" : "Critical 6.4x" },
                ] as const
              ).map((item) => (
                <DdgButton
                  key={item.id}
                  variant={burnScenario === item.id ? "primary" : "default"}
                  size="sm"
                  leftIcon={<DdgIcon icon={Gauge} size="xs" />}
                  onClick={() => setBurnScenario(item.id)}
                >
                  {item.label}
                </DdgButton>
              ))}
            </div>
          </div>
        </div>

        {/* Validated Tag Query Input, Switch & Skeleton Lab */}
        <section
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="grid grid-cols-1 gap-4 border p-4 md:grid-cols-2"
        >
          <div className="min-w-0 space-y-3">
            <DdgQueryInput
              id="ddg-prim-query"
              label={isZh ? "标签查询语法实时校验" : "Facet Query Syntax Validation"}
              value={queryText}
              onChange={setQueryText}
              placeholder="service:checkout-api status:error"
              leftIcon={<DdgIcon icon={Search} size="sm" />}
              hint={
                isZh
                  ? "使用 key:value 分面组合，例如 service:checkout-api env:prod"
                  : "Combine key:value facets such as service:checkout-api env:prod"
              }
              error={queryError}
            />
            <div className="flex flex-wrap gap-2">
              <DdgButton
                variant="default"
                size="sm"
                leftIcon={<DdgIcon icon={Check} size="xs" />}
                onClick={() => setQueryText("service:checkout-api env:prod-us-east")}
              >
                {isZh ? "填入合法查询" : "Fill Valid Query"}
              </DdgButton>
              <DdgButton
                variant="ghost"
                size="sm"
                leftIcon={<DdgIcon icon={RefreshCw} size="xs" />}
                onClick={() => setQueryText("invalid-no-facet")}
              >
                {isZh ? "触发语法报错" : "Trigger Syntax Error"}
              </DdgButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <DdgSwitch
              label={isZh ? "实时日志尾流自动滚动" : "Live Log Tail Auto-Scroll"}
              description={
                isZh
                  ? "持续通过 WebSocket 拉取每秒 400+ 条结构化 JSON 事件流。"
                  : "Stream 400+ structured JSON log events per second via persistent tail."
              }
              checked={liveTailEnabled}
              onChange={setLiveTailEnabled}
            />
            <div className="space-y-1.5">
              <div
                style={{ color: "var(--ddg-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-semibold"
              >
                <DdgIcon icon={Cpu} size="xs" />
                <span>{isZh ? "时序分片加载骨架态" : "Timeseries Shard Loading Skeleton"}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <DdgSkeleton className="h-5" />
                <DdgSkeleton className="h-5" />
                <DdgSkeleton className="h-5" />
              </div>
            </div>
          </div>
        </section>

        <DdgAlert
          tone="ok"
          title={
            isZh
              ? "HoundTrace 亮暗双极与 WCAG 2.1 AA 对比度核验通过"
              : "HoundTrace Dual-Polarity WCAG 2.1 AA Telemetry Audit Ready"
          }
          action={
            <DdgButton variant="default" size="sm" leftIcon={<DdgIcon icon={Server} size="xs" />}>
              {isZh ? "查看采集状态" : "Inspect Fleet"}
            </DdgButton>
          }
        >
          {isZh
            ? "全部冷灰底板、观测紫按钮、四色分布式链路条与 SLO 燃烧率仪表均已验证 >= 5.28:1 对比度。"
            : "All technical slate panels, Observability Violet controls, 4-lane flamegraph bars, and SLO gauges verify >= 5.28:1 contrast."}
        </DdgAlert>
      </div>
    </div>
  );
}
