import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Filter,
  Info,
  Menu,
  Play,
  RotateCcw,
  Search,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric Borealis stacked telemetry emblem.
 */
export function BorealisPulseMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--eui-primary)" />
      <rect x="6" y="7.5" width="13" height="4" rx="2" fill="var(--eui-ink-on-primary)" />
      <rect x="6" y="14" width="20" height="4" rx="2" fill="var(--eui-teal)" />
      <rect x="13" y="20.5" width="13" height="4" rx="2" fill="var(--eui-warning)" />
      <circle cx="24" cy="9.5" r="2.2" fill="var(--eui-accent)" />
    </svg>
  );
}

export type EuiIconSize = "xs" | "sm" | "md" | "lg";

const EUI_ICON_SPECS: Record<EuiIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function EuiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: EuiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = EUI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function EuiSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="eui-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EuiSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--eui-radius-xs)" }}
      className={`eui-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type EuiButtonVariant = "primary" | "secondary" | "success" | "danger" | "empty";
export type EuiButtonSize = "sm" | "md" | "lg";

export interface EuiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: EuiButtonVariant;
  size?: EuiButtonSize;
  loading?: boolean;
}

export function EuiButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: EuiButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3.5 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--eui-primary)",
          color: "var(--eui-ink-on-primary)",
          border: "1px solid transparent",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--eui-bg-panel)",
            color: "var(--eui-ink)",
            border: "1px solid var(--eui-border-strong)",
          }
        : variant === "success"
          ? {
              backgroundColor: "var(--eui-success)",
              color: "var(--eui-ink-on-teal)",
              border: "1px solid transparent",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--eui-danger)",
                color: "var(--eui-ink-on-danger)",
                border: "1px solid transparent",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--eui-primary-ink)",
                border: "1px solid transparent",
              };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--eui-radius-sm)",
        fontFamily: "var(--eui-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`eui-btn-motion eui-focus-ring inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <EuiSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function EuiButtonEmpty({
  tone = "primary",
  size = "sm",
  className = "",
  style,
  children,
  ...rest
}: Omit<EuiButtonProps, "variant"> & { tone?: "primary" | "neutral" | "danger" }) {
  const fg =
    tone === "danger"
      ? "var(--eui-danger-ink)"
      : tone === "neutral"
        ? "var(--eui-ink-secondary)"
        : "var(--eui-primary-ink)";
  return (
    <EuiButton
      variant="empty"
      size={size}
      style={{ color: fg, ...style }}
      className={`hover:bg-[var(--eui-bg-subtle)] ${className}`}
      {...rest}
    >
      {children}
    </EuiButton>
  );
}

export function EuiPanel({
  elevated = false,
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { elevated?: boolean }) {
  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-panel)",
        border: "1px solid var(--eui-border)",
        borderRadius: "var(--eui-radius-md)",
        boxShadow: elevated ? "var(--eui-shadow-drawer)" : "var(--eui-shadow-panel)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type EuiBadgeTone =
  | "primary"
  | "accent"
  | "teal"
  | "success"
  | "warning"
  | "danger"
  | "neutral";

export function EuiBadge({
  tone = "neutral",
  solid = false,
  dot = false,
  pulse = false,
  className = "",
  children,
}: {
  tone?: EuiBadgeTone;
  solid?: boolean;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const map: Record<
    EuiBadgeTone,
    { bg: string; fg: string; solidBg: string; solidFg: string; dot: string }
  > = {
    primary: {
      bg: "var(--eui-primary-soft)",
      fg: "var(--eui-primary-ink)",
      solidBg: "var(--eui-primary)",
      solidFg: "var(--eui-ink-on-primary)",
      dot: "var(--eui-primary)",
    },
    accent: {
      bg: "var(--eui-accent-soft)",
      fg: "var(--eui-accent-ink)",
      solidBg: "var(--eui-accent)",
      solidFg: "var(--eui-ink-on-accent)",
      dot: "var(--eui-accent)",
    },
    teal: {
      bg: "var(--eui-teal-soft)",
      fg: "var(--eui-teal-ink)",
      solidBg: "var(--eui-teal)",
      solidFg: "var(--eui-ink-on-teal)",
      dot: "var(--eui-teal)",
    },
    success: {
      bg: "var(--eui-success-soft)",
      fg: "var(--eui-success-ink)",
      solidBg: "var(--eui-success)",
      solidFg: "var(--eui-ink-on-teal)",
      dot: "var(--eui-success)",
    },
    warning: {
      bg: "var(--eui-warning-soft)",
      fg: "var(--eui-warning-ink)",
      solidBg: "var(--eui-warning)",
      solidFg: "var(--eui-ink-on-warning)",
      dot: "var(--eui-warning)",
    },
    danger: {
      bg: "var(--eui-danger-soft)",
      fg: "var(--eui-danger-ink)",
      solidBg: "var(--eui-danger)",
      solidFg: "var(--eui-ink-on-danger)",
      dot: "var(--eui-danger)",
    },
    neutral: {
      bg: "var(--eui-bg-subtle)",
      fg: "var(--eui-ink-secondary)",
      solidBg: "var(--eui-ink)",
      solidFg: "var(--eui-bg-panel)",
      dot: "var(--eui-ink-muted)",
    },
  };
  const c = map[tone];

  return (
    <span
      style={{
        backgroundColor: solid ? c.solidBg : c.bg,
        color: solid ? c.solidFg : c.fg,
        borderRadius: "var(--eui-radius-xs)",
      }}
      className={`eui-tabular inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: solid ? c.solidFg : c.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "eui-pulse-live" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function EuiHealth({
  tone = "success",
  children,
}: {
  tone?: "success" | "warning" | "danger" | "primary" | "neutral";
  children: React.ReactNode;
}) {
  const dotColor =
    tone === "success"
      ? "var(--eui-success)"
      : tone === "warning"
        ? "var(--eui-warning)"
        : tone === "danger"
          ? "var(--eui-danger)"
          : tone === "primary"
            ? "var(--eui-primary)"
            : "var(--eui-ink-muted)";

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap">
      <span
        style={{ backgroundColor: dotColor, borderRadius: "var(--eui-radius-pill)" }}
        className="h-2 w-2 shrink-0"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}

export function EuiCallOut({
  tone = "primary",
  title,
  action,
  children,
  className = "",
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const cfg = {
    primary: {
      bg: "var(--eui-primary-soft)",
      border: "var(--eui-primary)",
      fg: "var(--eui-primary-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--eui-success-soft)",
      border: "var(--eui-success)",
      fg: "var(--eui-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--eui-warning-soft)",
      border: "var(--eui-warning)",
      fg: "var(--eui-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--eui-danger-soft)",
      border: "var(--eui-danger)",
      fg: "var(--eui-danger-ink)",
      Icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--eui-radius-md)",
      }}
      className={`flex items-start justify-between gap-3 border-l-[3px] px-3.5 py-2.5 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
          <EuiIcon icon={cfg.Icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: cfg.fg }} className="text-xs font-bold">
            {title}
          </div>
          {children && (
            <div style={{ color: "var(--eui-ink-secondary)" }} className="text-xs leading-relaxed">
              {children}
            </div>
          )}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function EuiHeaderBar({
  breadcrumbs,
  onToggleMenu,
  right,
}: {
  breadcrumbs: string[];
  onToggleMenu?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <header
      style={{
        backgroundColor: "var(--eui-chrome-bg)",
        borderBottom: "1px solid var(--eui-border)",
      }}
      className="flex flex-wrap items-center justify-between gap-3 px-4 py-2"
    >
      <div className="flex min-w-0 items-center gap-2">
        {onToggleMenu ? (
          <button
            type="button"
            onClick={onToggleMenu}
            aria-label="Toggle Kibana menu"
            style={{
              color: "var(--eui-ink-secondary)",
              borderRadius: "var(--eui-radius-sm)",
            }}
            className="eui-btn-motion eui-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:bg-[var(--eui-bg-subtle)]"
          >
            <EuiIcon icon={Menu} size="md" />
          </button>
        ) : null}
        <BorealisPulseMark className="h-6 w-6" />
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb}>
              {idx > 0 && (
                <span style={{ color: "var(--eui-ink-muted)" }} aria-hidden="true">
                  /
                </span>
              )}
              <span
                style={{
                  color: idx === breadcrumbs.length - 1 ? "var(--eui-ink)" : "var(--eui-ink-muted)",
                }}
                className={`truncate ${idx === breadcrumbs.length - 1 ? "font-bold" : "font-medium"}`}
              >
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </nav>
      </div>
      {right ? <div className="flex flex-wrap items-center gap-2">{right}</div> : null}
    </header>
  );
}

export function EuiKqlPill({
  field,
  value,
  tone = "primary",
  active = true,
  onToggle,
  onRemove,
}: {
  field: string;
  value: string;
  tone?: "primary" | "accent" | "teal" | "warning" | "success";
  active?: boolean;
  onToggle?: () => void;
  onRemove?: () => void;
}) {
  const toneColors = {
    primary: {
      bg: "var(--eui-primary-soft)",
      fg: "var(--eui-primary-ink)",
      border: "var(--eui-primary)",
    },
    accent: {
      bg: "var(--eui-accent-soft)",
      fg: "var(--eui-accent-ink)",
      border: "var(--eui-accent)",
    },
    teal: {
      bg: "var(--eui-teal-soft)",
      fg: "var(--eui-teal-ink)",
      border: "var(--eui-teal)",
    },
    warning: {
      bg: "var(--eui-warning-soft)",
      fg: "var(--eui-warning-ink)",
      border: "var(--eui-warning)",
    },
    success: {
      bg: "var(--eui-success-soft)",
      fg: "var(--eui-success-ink)",
      border: "var(--eui-success)",
    },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: active ? toneColors.bg : "var(--eui-bg-subtle)",
        color: active ? toneColors.fg : "var(--eui-ink-muted)",
        border: `1px solid ${active ? toneColors.border : "var(--eui-border)"}`,
        borderRadius: "var(--eui-radius-xs)",
        fontFamily: "var(--eui-font-mono)",
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] ${
        active ? "" : "line-through opacity-75"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="eui-focus-ring inline-flex cursor-pointer items-center gap-1 rounded"
      >
        <span className="opacity-80">{field}:</span>
        <span className="font-semibold">{value}</span>
      </button>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${field}:${value}`}
          className="eui-focus-ring ml-0.5 cursor-pointer rounded p-0.5 hover:opacity-75"
        >
          <EuiIcon icon={X} size="xs" />
        </button>
      ) : null}
    </span>
  );
}

export interface EuiTextFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

export function EuiTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  leading,
  trailing,
  disabled,
  className = "",
  ...rest
}: EuiTextFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      {label ? (
        <label
          htmlFor={fieldId}
          style={{ color: "var(--eui-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--eui-bg-panel)",
          border: "1px solid var(--eui-border-strong)",
          borderRadius: "var(--eui-radius-sm)",
        }}
        className={`eui-input-shell flex items-center gap-2 px-2.5 py-1.5 ${
          hasError ? "eui-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        {leading ? <div className="shrink-0">{leading}</div> : null}
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--eui-ink)",
            fontFamily: mono ? "var(--eui-font-mono)" : "var(--eui-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--eui-ink-muted)] disabled:cursor-not-allowed"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--eui-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] leading-snug"
        >
          <EuiIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function EuiSelect({
  label,
  options,
  id,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: { value: string; label: string }[];
}) {
  const autoId = React.useId();
  const selectId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1">
      {label ? (
        <label htmlFor={selectId} className="block text-xs font-semibold">
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--eui-bg-panel)",
          border: "1px solid var(--eui-border-strong)",
          borderRadius: "var(--eui-radius-sm)",
        }}
        className="eui-input-shell relative flex items-center px-2.5 py-1.5"
      >
        <select
          id={selectId}
          style={{ color: "var(--eui-ink)", fontFamily: "var(--eui-font-sans)" }}
          className="w-full min-w-0 cursor-pointer appearance-none bg-transparent pr-5 text-xs outline-none"
          {...rest}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              style={{ backgroundColor: "var(--eui-bg-panel)", color: "var(--eui-ink)" }}
            >
              {opt.label}
            </option>
          ))}
        </select>
        <span
          style={{ color: "var(--eui-ink-muted)" }}
          className="pointer-events-none absolute right-2"
        >
          <EuiIcon icon={ChevronDown} size="xs" />
        </span>
      </div>
    </div>
  );
}

export function EuiSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--eui-primary)" : "var(--eui-border-strong)",
      }}
      className={`eui-btn-motion eui-focus-ring relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: "#ffffff",
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          transition: "transform var(--eui-dur-fast) var(--eui-ease-snap)",
        }}
        className="block h-4 w-4 rounded-full shadow-xs"
      />
    </button>
  );
}

export function EuiStat({
  label,
  value,
  subtext,
  tone = "neutral",
}: {
  label: string;
  value: string;
  subtext?: string;
  tone?: "primary" | "accent" | "teal" | "success" | "warning" | "neutral";
}) {
  const valueColor =
    tone === "primary"
      ? "var(--eui-primary-ink)"
      : tone === "accent"
        ? "var(--eui-accent-ink)"
        : tone === "teal"
          ? "var(--eui-teal-ink)"
          : tone === "success"
            ? "var(--eui-success-ink)"
            : tone === "warning"
              ? "var(--eui-warning-ink)"
              : "var(--eui-ink)";

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-subtle)",
        border: "1px solid var(--eui-border)",
        borderRadius: "var(--eui-radius-sm)",
      }}
      className="eui-tabular min-w-0 p-3"
    >
      <div style={{ color: "var(--eui-ink-muted)" }} className="truncate text-[11px] font-medium">
        {label}
      </div>
      <div
        style={{ fontFamily: "var(--eui-font-mono)", color: valueColor }}
        className="mt-1 text-lg font-bold tracking-[-0.02em]"
      >
        {value}
      </div>
      {subtext ? (
        <div style={{ color: "var(--eui-ink-muted)" }} className="mt-0.5 truncate text-[10px]">
          {subtext}
        </div>
      ) : null}
    </div>
  );
}

export function EuiProgress({
  value,
  tone = "primary",
  label,
}: {
  value: number;
  tone?: "primary" | "accent" | "teal" | "success" | "warning" | "danger";
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const color =
    tone === "accent"
      ? "var(--eui-accent)"
      : tone === "teal"
        ? "var(--eui-teal)"
        : tone === "success"
          ? "var(--eui-success)"
          : tone === "warning"
            ? "var(--eui-warning)"
            : tone === "danger"
              ? "var(--eui-danger)"
              : "var(--eui-primary)";

  return (
    <div className="space-y-1">
      {label ? (
        <div className="eui-tabular flex items-center justify-between text-[11px]">
          <span style={{ color: "var(--eui-ink-secondary)" }}>{label}</span>
          <span style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}>
            {clamped}%
          </span>
        </div>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--eui-bg-subtle)",
          borderRadius: "var(--eui-radius-pill)",
        }}
        className="h-2 w-full overflow-hidden"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: color,
            transition: "width var(--eui-dur-chart) var(--eui-ease-snap)",
          }}
          className="h-full"
        />
      </div>
    </div>
  );
}

export function EuiCodeBlock({
  code,
  language = "ES|QL",
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: {
  code: string;
  language?: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-code)",
        border: "1px solid var(--eui-border)",
        borderRadius: "var(--eui-radius-sm)",
      }}
      className="overflow-hidden"
    >
      <div
        style={{
          backgroundColor: "var(--eui-bg-subtle)",
          borderBottom: "1px solid var(--eui-border)",
        }}
        className="flex items-center justify-between px-3 py-1.5 text-[10px]"
      >
        <span
          style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
          className="font-semibold uppercase tracking-wider"
        >
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            color: copied ? "var(--eui-success-ink)" : "var(--eui-primary-ink)",
          }}
          className="eui-focus-ring inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-semibold"
        >
          <EuiIcon icon={copied ? Check : Copy} size="xs" />
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre
        style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
        className="overflow-x-auto p-3 text-[11px] leading-relaxed"
      >
        {code}
      </pre>
    </div>
  );
}

export function EuiTabs<T extends string>({
  tabs,
  activeId,
  onSelect,
}: {
  tabs: { id: T; label: string; count?: number }[];
  activeId: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderBottom: "1px solid var(--eui-border)" }}
      className="flex flex-wrap items-center gap-1"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(tab.id)}
            style={{
              color: active ? "var(--eui-primary-ink)" : "var(--eui-ink-secondary)",
              borderBottom: active ? "2px solid var(--eui-primary)" : "2px solid transparent",
            }}
            className="eui-btn-motion eui-focus-ring -mb-px inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-xs font-semibold"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active ? "var(--eui-primary-soft)" : "var(--eui-bg-subtle)",
                  color: active ? "var(--eui-primary-ink)" : "var(--eui-ink-muted)",
                  borderRadius: "var(--eui-radius-xs)",
                  fontFamily: "var(--eui-font-mono)",
                }}
                className="eui-tabular px-1.5 py-0.5 text-[10px]"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function EuiToast({
  tone = "success",
  title,
  message,
  onDismiss,
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: string;
  message: string;
  onDismiss?: () => void;
}) {
  const border =
    tone === "success"
      ? "var(--eui-success)"
      : tone === "warning"
        ? "var(--eui-warning)"
        : tone === "danger"
          ? "var(--eui-danger)"
          : "var(--eui-primary)";
  const titleColor =
    tone === "success"
      ? "var(--eui-success-ink)"
      : tone === "warning"
        ? "var(--eui-warning-ink)"
        : tone === "danger"
          ? "var(--eui-danger-ink)"
          : "var(--eui-primary-ink)";

  return (
    <div
      role="status"
      style={{
        backgroundColor: "var(--eui-bg-panel)",
        border: "1px solid var(--eui-border)",
        borderTop: `3px solid ${border}`,
        borderRadius: "var(--eui-radius-md)",
        boxShadow: "var(--eui-shadow-drawer)",
      }}
      className="eui-drawer-in flex items-start justify-between gap-3 p-3"
    >
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: titleColor }} className="text-xs font-bold">
          {title}
        </div>
        <div style={{ color: "var(--eui-ink-secondary)" }} className="text-[11px] leading-snug">
          {message}
        </div>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          style={{ color: "var(--eui-ink-muted)" }}
          className="eui-focus-ring shrink-0 cursor-pointer rounded p-0.5 hover:bg-[var(--eui-bg-subtle)]"
        >
          <EuiIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

const LAB_INDICES = [
  {
    name: "logs-checkout-prod-0042",
    docs: "14.8M",
    size: "9.4 GB",
    health: "success" as const,
    status: "Green",
  },
  {
    name: "traces-apm-eu-0019",
    docs: "8.2M",
    size: "5.1 GB",
    health: "warning" as const,
    status: "Yellow",
  },
  {
    name: "metrics-k8s-prod-0108",
    docs: "41.2M",
    size: "18.7 GB",
    health: "success" as const,
    status: "Green",
  },
  {
    name: "logs-edge-waf-0007",
    docs: "3.9M",
    size: "2.3 GB",
    health: "danger" as const,
    status: "Red",
  },
];

export default function EuiPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [kqlSample, setKqlSample] = React.useState("http.response.status_code: 500 AND");
  const [pill500, setPill500] = React.useState(true);
  const [pillSvc, setPillSvc] = React.useState(true);
  const [liveTail, setLiveTail] = React.useState(true);
  const [dataTier, setDataTier] = React.useState("hot");
  const [codeTab, setCodeTab] = React.useState<"esql" | "kql" | "json">("esql");
  const [gridFilter, setGridFilter] = React.useState("");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const kqlInvalid = /\b(AND|OR)\s*$/i.test(kqlSample.trim()) || kqlSample.trim().length < 3;
  const visibleIndices = LAB_INDICES.filter((idx) =>
    idx.name.toLowerCase().includes(gridFilter.trim().toLowerCase())
  );

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  const codeSnippets = {
    esql: `FROM logs-checkout-*
| WHERE @timestamp > NOW() - 15 minutes AND http.response.status_code >= 500
| STATS errors = COUNT(), p95_ms = PERCENTILE(event.duration, 95) BY service.name
| SORT errors DESC`,
    kql: `service.name: "checkout-api" AND http.response.status_code >= 500 AND NOT cloud.region: "staging"`,
    json: `{
  "service.name": "checkout-api",
  "http.response.status_code": 500,
  "trace.id": "tr_8f92e4a10bc7",
  "span.duration_ms": 912
}`,
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Kibana Breadcrumb Header Bar */}
      <EuiHeaderBar
        breadcrumbs={["Elastic EUI", "Borealis Theme", isZh ? "原语实验室" : "Primitives Lab"]}
        right={
          <>
            <EuiHealth tone="success">
              {isZh ? "集群健康 · 12 节点" : "Cluster Green · 12 Nodes"}
            </EuiHealth>
            <EuiBadge tone="primary" solid>
              Borealis
            </EuiBadge>
          </>
        }
      />

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <h1
              style={{ fontFamily: "var(--eui-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh
                ? "Elastic EUI Borealis 可观测组件实验室"
                : "Elastic EUI Borealis Component Lab"}
            </h1>
            <p style={{ color: "var(--eui-ink-secondary)" }} className="text-xs sm:text-sm">
              {isZh
                ? "6px 紧凑面板、Borealis 蓝/粉/青/绿/黄/红语义色板、Kibana 顶栏、KQL 胶囊、EuiStat 与 DataGrid。"
                : "Compact 6px panels, Borealis semantic palette, Kibana chrome, KQL pills, EuiStat, EuiProgress, and DataGrid."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <EuiBadge tone="teal" dot pulse>
              {isZh ? "实时流同步" : "Live Stream"}
            </EuiBadge>
            <EuiButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
              <EuiIcon icon={Activity} size="xs" />
              <span>
                {simLoading
                  ? isZh
                    ? "停止模拟加载"
                    : "Stop Loading"
                  : isZh
                    ? "模拟分片查询"
                    : "Simulate Query"}
              </span>
            </EuiButton>
          </div>
        </div>

        {/* Row 1: Borealis Palette Swatches + Buttons, Badges & Health */}
        <section className="grid gap-4 lg:grid-cols-12">
          <EuiPanel className="min-w-0 space-y-3 p-4 lg:col-span-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
              {isZh ? "1. EUI Borealis 信号色系统" : "1. EUI Borealis Signal Palette"}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  name: "Primary Blue",
                  token: "--eui-primary",
                  fg: "--eui-ink-on-primary",
                  hex: "#0B64DD",
                },
                {
                  name: "Accent Pink",
                  token: "--eui-accent",
                  fg: "--eui-ink-on-accent",
                  hex: "#BC1E70",
                },
                {
                  name: "Borealis Teal",
                  token: "--eui-teal",
                  fg: "--eui-ink-on-teal",
                  hex: "#008B87",
                },
                {
                  name: "Success Green",
                  token: "--eui-success",
                  fg: "--eui-ink-on-teal",
                  hex: "#008A5E",
                },
                {
                  name: "Warning Gold",
                  token: "--eui-warning",
                  fg: "--eui-ink-on-warning",
                  hex: "#FACB3D",
                },
                {
                  name: "Critical Danger",
                  token: "--eui-danger",
                  fg: "--eui-ink-on-danger",
                  hex: "#C61E25",
                },
              ].map((sw) => (
                <div
                  key={sw.token}
                  style={{
                    backgroundColor: "var(--eui-bg-subtle)",
                    border: "1px solid var(--eui-border)",
                    borderRadius: "var(--eui-radius-sm)",
                  }}
                  className="flex items-center gap-2.5 p-2"
                >
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      color: `var(${sw.fg})`,
                      borderRadius: "var(--eui-radius-xs)",
                      fontFamily: "var(--eui-font-mono)",
                    }}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[10px] font-bold"
                  >
                    Aa
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold">{sw.name}</div>
                    <div
                      style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                      className="text-[10px]"
                    >
                      {sw.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </EuiPanel>

          <EuiPanel className="min-w-0 space-y-4 p-4 lg:col-span-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
              {isZh
                ? "2. EuiButton / Empty、Badge 与 EuiHealth"
                : "2. EuiButton, Badge & EuiHealth"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <EuiButton variant="primary" loading={simLoading}>
                <span>{isZh ? "执行 ES|QL" : "Run ES|QL"}</span>
              </EuiButton>
              <EuiButton variant="secondary">
                <EuiIcon icon={Filter} size="xs" />
                <span>{isZh ? "添加过滤" : "Add Filter"}</span>
              </EuiButton>
              <EuiButton variant="success">{isZh ? "确认 SLO" : "Verify SLO"}</EuiButton>
              <EuiButton variant="danger">{isZh ? "静默规则" : "Mute Alert"}</EuiButton>
              <EuiButtonEmpty>{isZh ? "重置列宽" : "Reset Columns"}</EuiButtonEmpty>
              <EuiButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </EuiButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <EuiBadge tone="primary" solid>
                Primary
              </EuiBadge>
              <EuiBadge tone="accent" dot>
                5xx Spike
              </EuiBadge>
              <EuiBadge tone="teal" dot>
                Vector kNN
              </EuiBadge>
              <EuiBadge tone="warning" solid>
                Degraded
              </EuiBadge>
              <EuiBadge tone="danger">Firing</EuiBadge>
              <EuiHealth tone="success">{isZh ? "分片正常" : "Green"}</EuiHealth>
              <EuiHealth tone="warning">{isZh ? "副本重平衡" : "Yellow"}</EuiHealth>
              <EuiHealth tone="danger">{isZh ? "节点离线" : "Red"}</EuiHealth>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <EuiKqlPill
                field="http.response.status_code"
                value="500"
                tone="accent"
                active={pill500}
                onToggle={() => setPill500((v) => !v)}
              />
              <EuiKqlPill
                field="service.name"
                value="checkout"
                tone="primary"
                active={pillSvc}
                onToggle={() => setPillSvc((v) => !v)}
              />
              <EuiKqlPill field="cloud.region" value="eu-central-1" tone="teal" active />
              <EuiKqlPill field="event.duration" value=">800ms" tone="warning" active />
            </div>
          </EuiPanel>
        </section>

        {/* Row 2: EuiCallOut + Form Controls & Switch */}
        <section className="grid gap-4 lg:grid-cols-12">
          <EuiPanel className="min-w-0 space-y-3 p-4 lg:col-span-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
              {isZh ? "3. EuiCallOut 状态提示与统计指标" : "3. EuiCallOut & EuiStat"}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <EuiCallOut tone="primary" title={isZh ? "ES|QL 引擎就绪" : "ES|QL Engine Ready"}>
                {isZh ? "跨 12 个热分片并行聚合耗时 18ms。" : "12 hot shards queried in 18ms."}
              </EuiCallOut>
              <EuiCallOut tone="success" title={isZh ? "SLO 达标 99.94%" : "SLO Healthy 99.94%"}>
                {isZh ? "30 天错误预算仍剩余 82%。" : "82% error budget remaining over 30d."}
              </EuiCallOut>
              <EuiCallOut tone="warning" title={isZh ? "P99 延迟升高" : "Elevated P99 Latency"}>
                {isZh
                  ? "checkout-api 较基线上升 +142ms。"
                  : "checkout-api elevated +142ms vs baseline."}
              </EuiCallOut>
              <EuiCallOut tone="danger" title={isZh ? "告警规则触发" : "Alert Rule Triggered"}>
                {isZh ? "5xx 错误率连续 5 分钟超过 2.5%。" : "5xx error rate exceeded 2.5% for 5m."}
              </EuiCallOut>
            </div>
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <EuiStat label={isZh ? "吞吐量" : "Throughput"} value="48.9k/m" tone="teal" />
              <EuiStat label="P99 Latency" value="184 ms" tone="primary" />
              <EuiStat label={isZh ? "错误率" : "5xx Rate"} value="0.42%" tone="accent" />
            </div>
          </EuiPanel>

          <EuiPanel className="min-w-0 space-y-3.5 p-4 lg:col-span-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
              {isZh ? "4. EuiFormControls 校验与进度条" : "4. Form Validation, Switch & Progress"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <EuiTextField
                label={isZh ? "KQL 语法实时校验" : "Live KQL Syntax Validation"}
                value={kqlSample}
                onChange={(e) => setKqlSample(e.target.value)}
                mono
                leading={
                  <EuiIcon icon={Terminal} size="xs" className="text-[var(--eui-ink-muted)]" />
                }
                error={
                  kqlInvalid
                    ? isZh
                      ? "表达式不完整：AND/OR 后需提供字段条件。"
                      : "Incomplete expression: supply a predicate after AND/OR."
                    : null
                }
                hint={
                  isZh
                    ? "补全 service.name:checkout 即可通过"
                    : "Append service.name:checkout to pass"
                }
              />
              <EuiSelect
                label={isZh ? "索引数据分层策略" : "Index Data Tier"}
                value={dataTier}
                onChange={(e) => setDataTier(e.target.value)}
                options={[
                  {
                    value: "hot",
                    label: isZh ? "Hot Tier — NVMe 高频热检索" : "Hot Tier — NVMe Instant",
                  },
                  {
                    value: "warm",
                    label: isZh ? "Warm Tier — 7 天压缩分片" : "Warm Tier — 7d Force-Merged",
                  },
                  {
                    value: "cold",
                    label: isZh
                      ? "Cold Tier — 对象存储可搜索快照"
                      : "Cold Tier — Searchable Snapshots",
                  },
                ]}
              />
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span style={{ color: "var(--eui-ink-secondary)" }} className="font-medium">
                {isZh ? "实时流式日志追踪 (Live Tail)" : "Enable Live Stream Tail"}
              </span>
              <EuiSwitch
                checked={liveTail}
                onCheckedChange={setLiveTail}
                label={isZh ? "实时流式日志追踪" : "Live stream tail"}
              />
            </div>

            {simLoading ? (
              <div className="space-y-2 pt-1">
                <EuiSkeleton className="h-3.5 w-4/5" />
                <EuiSkeleton className="h-3 w-3/5" />
              </div>
            ) : (
              <div className="space-y-2.5 pt-1">
                <EuiProgress
                  value={82}
                  tone="success"
                  label={isZh ? "SLO 错误预算剩余" : "SLO Error Budget Remaining"}
                />
                <EuiProgress
                  value={64}
                  tone="primary"
                  label={isZh ? "热层磁盘容量占用" : "Hot Tier NVMe Utilization"}
                />
              </div>
            )}
          </EuiPanel>
        </section>

        {/* Row 3: EuiDataGrid + EuiTabs & EuiCodeBlock */}
        <section className="grid gap-4 lg:grid-cols-12">
          <EuiPanel className="min-w-0 space-y-3 p-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
                {isZh ? "5. EuiDataGrid 索引健康表" : "5. EuiDataGrid Index Inventory"}
              </h2>
              <div className="w-44">
                <EuiTextField
                  value={gridFilter}
                  onChange={(e) => setGridFilter(e.target.value)}
                  placeholder={isZh ? "过滤索引…" : "Filter index…"}
                  aria-label="Filter indices"
                  leading={
                    <EuiIcon icon={Search} size="xs" className="text-[var(--eui-ink-muted)]" />
                  }
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="eui-tabular w-full min-w-[420px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--eui-bg-subtle)",
                      borderBottom: "1px solid var(--eui-border)",
                      color: "var(--eui-ink-secondary)",
                    }}
                  >
                    <th className="px-3 py-2 font-semibold">{isZh ? "索引名" : "Index"}</th>
                    <th className="px-3 py-2 font-semibold">{isZh ? "健康" : "Health"}</th>
                    <th className="px-3 py-2 text-right font-semibold">{isZh ? "文档" : "Docs"}</th>
                    <th className="px-3 py-2 text-right font-semibold">{isZh ? "体积" : "Size"}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleIndices.map((row) => (
                    <tr
                      key={row.name}
                      style={{ borderBottom: "1px solid var(--eui-border)" }}
                      className="transition-colors hover:bg-[var(--eui-bg-hover)]"
                    >
                      <td
                        style={{ fontFamily: "var(--eui-font-mono)" }}
                        className="px-3 py-2 font-semibold"
                      >
                        {row.name}
                      </td>
                      <td className="px-3 py-2">
                        <EuiHealth tone={row.health}>{row.status}</EuiHealth>
                      </td>
                      <td
                        style={{ fontFamily: "var(--eui-font-mono)" }}
                        className="px-3 py-2 text-right"
                      >
                        {row.docs}
                      </td>
                      <td
                        style={{ fontFamily: "var(--eui-font-mono)" }}
                        className="px-3 py-2 text-right"
                      >
                        {row.size}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EuiPanel>

          <EuiPanel className="min-w-0 space-y-3 p-4 lg:col-span-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
              {isZh ? "6. EuiTabs 与 EuiCodeBlock" : "6. EuiTabs & EuiCodeBlock"}
            </h2>
            <EuiTabs
              activeId={codeTab}
              onSelect={setCodeTab}
              tabs={[
                { id: "esql", label: "ES|QL Pipe" },
                { id: "kql", label: "KQL Filter" },
                { id: "json", label: "Trace JSON" },
              ]}
            />
            <EuiCodeBlock
              code={codeSnippets[codeTab]}
              language={codeTab.toUpperCase()}
              copyLabel={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
            />
          </EuiPanel>
        </section>

        {/* Row 4: Incident-Grade Motion Lab */}
        <EuiPanel className="space-y-3.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
                {isZh ? "7. 控制台动效曲线阶梯" : "7. Console Motion Ramp"}
              </h2>
              <p style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
                cubic-bezier(0.2, 0, 0, 1) · 120ms toolbar / 180ms drawer / 260ms Lens histogram
              </p>
            </div>
            <EuiButton variant="secondary" size="sm" onClick={triggerRace}>
              <EuiIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </EuiButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "胶囊与工具栏 (120ms)" : "Toolbar Snap (120ms)",
                ms: 120,
                color: "var(--eui-primary)",
              },
              {
                label: isZh ? "文档抽屉展开 (180ms)" : "Drawer Reveal (180ms)",
                ms: 180,
                color: "var(--eui-teal)",
              },
              {
                label: isZh ? "Lens 柱图同步 (260ms)" : "Lens Sync (260ms)",
                ms: 260,
                color: "var(--eui-accent)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--eui-bg-subtle)",
                  border: "1px solid var(--eui-border)",
                  borderRadius: "var(--eui-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-semibold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--eui-bg-panel)" }}
                  className="h-2 w-full overflow-hidden rounded-[3px] border border-[var(--eui-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: t.color,
                      transition: `width ${t.ms * 2.4}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </EuiPanel>
      </div>
    </div>
  );
}
