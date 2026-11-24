import {
  AlertTriangle,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  KeyRound,
  Layers,
  Lock,
  Network,
  Package,
  Play,
  RotateCcw,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric hexagon prism mark representing unified infrastructure orchestration.
 */
export function HeliosPrismMark({
  className = "h-6 w-6",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="6"
        fill={inverted ? "var(--hls-chrome-surface)" : "var(--hls-surface-subtle)"}
        stroke={inverted ? "var(--hls-chrome-border)" : "var(--hls-border-strong)"}
        strokeWidth="1.2"
      />
      <polygon
        points="14,4.5 22.2,9.2 22.2,18.8 14,23.5 5.8,18.8 5.8,9.2"
        stroke={inverted ? "var(--hls-chrome-ink)" : "var(--hls-ink)"}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <polygon points="14,8 19,10.9 14,13.8 9,10.9" fill="var(--hls-action)" />
      <polyline
        points="9,14.8 14,17.7 19,14.8"
        stroke="var(--hls-prod-terraform)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type HlsIconSize = "xs" | "sm" | "md" | "lg";

const HLS_ICON_SPECS: Record<HlsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.8 },
  sm: { px: 14, stroke: 1.65 },
  md: { px: 16, stroke: 1.65 },
  lg: { px: 20, stroke: 1.6 },
};

export function HlsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HlsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = HLS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function HlsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`hls-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function HlsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--hls-radius-sm)" }}
      className={`hls-skeleton ${className}`}
    />
  );
}

export interface HlsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "critical" | "tertiary";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function HlsButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: HlsButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-9 px-3.5 text-xs gap-1.5";
  const variantMap: Record<NonNullable<HlsButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--hls-action)",
      color: "var(--hls-ink-on-action)",
      border: "1px solid transparent",
      boxShadow: "var(--hls-shadow-low)",
    },
    secondary: {
      backgroundColor: "var(--hls-surface)",
      color: "var(--hls-ink)",
      border: "1px solid var(--hls-border-strong)",
      boxShadow: "var(--hls-shadow-low)",
    },
    critical: {
      backgroundColor: "var(--hls-critical)",
      color: "var(--hls-ink-on-critical)",
      border: "1px solid transparent",
      boxShadow: "var(--hls-shadow-low)",
    },
    tertiary: {
      backgroundColor: "transparent",
      color: "var(--hls-action-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--hls-radius-md)",
        ...variantMap[variant],
        ...style,
      }}
      className={`hls-btn-motion hls-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading && <HlsSpinner size={12} />}
      {children}
    </button>
  );
}

export type HlsBadgeTone =
  | "neutral"
  | "action"
  | "terraform"
  | "vault"
  | "consul"
  | "nomad"
  | "packer"
  | "boundary"
  | "success"
  | "warning"
  | "critical";

export function HlsBadge({
  tone = "neutral",
  solid = false,
  dot = false,
  interactive = false,
  selected = false,
  onClick,
  children,
  className = "",
}: {
  tone?: HlsBadgeTone;
  solid?: boolean;
  dot?: boolean;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<
    HlsBadgeTone,
    { bg: string; fg: string; solidBg: string; solidFg: string; dotColor: string; border: string }
  > = {
    neutral: {
      bg: "var(--hls-surface-subtle)",
      fg: "var(--hls-ink-secondary)",
      solidBg: "var(--hls-ink)",
      solidFg: "var(--hls-surface)",
      dotColor: "var(--hls-ink-muted)",
      border: "var(--hls-border)",
    },
    action: {
      bg: "var(--hls-action-soft)",
      fg: "var(--hls-action-ink)",
      solidBg: "var(--hls-action)",
      solidFg: "var(--hls-ink-on-action)",
      dotColor: "var(--hls-action)",
      border: "var(--hls-action-soft)",
    },
    terraform: {
      bg: "var(--hls-prod-terraform-soft)",
      fg: "var(--hls-prod-terraform-ink)",
      solidBg: "var(--hls-prod-terraform)",
      solidFg: "var(--hls-ink-on-terraform)",
      dotColor: "var(--hls-prod-terraform)",
      border: "var(--hls-prod-terraform-soft)",
    },
    vault: {
      bg: "var(--hls-prod-vault-soft)",
      fg: "var(--hls-prod-vault-ink)",
      solidBg: "var(--hls-prod-vault)",
      solidFg: "var(--hls-ink-on-vault)",
      dotColor: "var(--hls-prod-vault)",
      border: "var(--hls-prod-vault-soft)",
    },
    consul: {
      bg: "var(--hls-prod-consul-soft)",
      fg: "var(--hls-prod-consul-ink)",
      solidBg: "var(--hls-prod-consul-strong)",
      solidFg: "var(--hls-ink-on-consul)",
      dotColor: "var(--hls-prod-consul)",
      border: "var(--hls-prod-consul-soft)",
    },
    nomad: {
      bg: "var(--hls-prod-nomad-soft)",
      fg: "var(--hls-prod-nomad-ink)",
      solidBg: "var(--hls-prod-nomad)",
      solidFg: "var(--hls-ink-on-nomad)",
      dotColor: "var(--hls-prod-nomad)",
      border: "var(--hls-prod-nomad-soft)",
    },
    packer: {
      bg: "var(--hls-prod-packer-soft)",
      fg: "var(--hls-prod-packer-ink)",
      solidBg: "var(--hls-prod-packer)",
      solidFg: "var(--hls-ink-on-packer)",
      dotColor: "var(--hls-prod-packer)",
      border: "var(--hls-prod-packer-soft)",
    },
    boundary: {
      bg: "var(--hls-prod-boundary-soft)",
      fg: "var(--hls-prod-boundary-ink)",
      solidBg: "var(--hls-prod-boundary)",
      solidFg: "var(--hls-ink-on-boundary)",
      dotColor: "var(--hls-prod-boundary)",
      border: "var(--hls-prod-boundary-soft)",
    },
    success: {
      bg: "var(--hls-success-soft)",
      fg: "var(--hls-success-ink)",
      solidBg: "var(--hls-success)",
      solidFg: "var(--hls-ink-on-action)",
      dotColor: "var(--hls-success)",
      border: "var(--hls-success-soft)",
    },
    warning: {
      bg: "var(--hls-warning-soft)",
      fg: "var(--hls-warning-ink)",
      solidBg: "var(--hls-prod-vault)",
      solidFg: "var(--hls-ink-on-vault)",
      dotColor: "var(--hls-warning)",
      border: "var(--hls-warning-soft)",
    },
    critical: {
      bg: "var(--hls-critical-soft)",
      fg: "var(--hls-critical-ink)",
      solidBg: "var(--hls-critical)",
      solidFg: "var(--hls-ink-on-critical)",
      dotColor: "var(--hls-critical)",
      border: "var(--hls-critical-soft)",
    },
  };

  const t = styles[tone];
  const commonStyle: React.CSSProperties = {
    backgroundColor: solid ? t.solidBg : t.bg,
    color: solid ? t.solidFg : t.fg,
    borderColor: selected ? t.fg : solid ? "transparent" : t.border,
    borderRadius: "var(--hls-radius-sm)",
  };

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        style={commonStyle}
        className={`hls-btn-motion hls-focus-ring hls-tabular inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
      >
        {dot && (
          <span
            style={{
              backgroundColor: solid ? t.solidFg : t.dotColor,
              borderRadius: "var(--hls-radius-pill)",
            }}
            className="h-1.5 w-1.5 shrink-0"
          />
        )}
        {children}
      </button>
    );
  }

  return (
    <span
      style={commonStyle}
      className={`hls-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {dot && (
        <span
          style={{
            backgroundColor: solid ? t.solidFg : t.dotColor,
            borderRadius: "var(--hls-radius-pill)",
          }}
          className="h-1.5 w-1.5 shrink-0"
        />
      )}
      {children}
    </span>
  );
}

export function HlsBadgeCount({
  count,
  tone = "neutral",
}: {
  count: number | string;
  tone?: "neutral" | "action" | "critical";
}) {
  const map = {
    neutral: {
      bg: "var(--hls-surface-subtle)",
      fg: "var(--hls-ink-secondary)",
      border: "var(--hls-border)",
    },
    action: {
      bg: "var(--hls-action-soft)",
      fg: "var(--hls-action-ink)",
      border: "var(--hls-action-soft)",
    },
    critical: {
      bg: "var(--hls-critical-soft)",
      fg: "var(--hls-critical-ink)",
      border: "var(--hls-critical-soft)",
    },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: map.bg,
        color: map.fg,
        borderColor: map.border,
        borderRadius: "var(--hls-radius-pill)",
        fontFamily: "var(--hls-font-mono)",
      }}
      className="hls-tabular inline-flex min-w-[20px] items-center justify-center border px-1.5 py-0.5 text-[10px] font-semibold leading-none"
    >
      {count}
    </span>
  );
}

export function HlsCard({
  title,
  subtitle,
  right,
  accentColor,
  elevated = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;
  accentColor?: string;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--hls-surface)",
        borderColor: "var(--hls-border)",
        borderTopColor: accentColor ?? "var(--hls-border)",
        borderTopWidth: accentColor ? "3px" : "1px",
        borderRadius: "var(--hls-radius-lg)",
        boxShadow: elevated ? "var(--hls-shadow-mid)" : "var(--hls-shadow-low)",
      }}
      className={`hls-panel-in min-w-0 border ${className}`}
    >
      {(title || right) && (
        <div
          style={{ borderColor: "var(--hls-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-sm font-semibold tracking-[-0.01em]">{title}</h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--hls-ink-muted)" }} className="truncate text-xs">
                {subtitle}
              </p>
            )}
          </div>
          {right && <div className="flex shrink-0 items-center gap-1.5">{right}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function HlsPageHeader({
  breadcrumbs,
  title,
  subtitle,
  badge,
  actions,
}: {
  breadcrumbs?: string[];
  title: React.ReactNode;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div
      style={{ borderColor: "var(--hls-border)" }}
      className="flex flex-col justify-between gap-3 border-b pb-4 sm:flex-row sm:items-end"
    >
      <div className="min-w-0 space-y-1">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
            className="flex flex-wrap items-center gap-1.5 text-[11px]"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span>/</span>}
                <span
                  style={{
                    color:
                      idx === breadcrumbs.length - 1 ? "var(--hls-ink)" : "var(--hls-ink-muted)",
                  }}
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </nav>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {typeof title === "string" ? (
            <h1
              style={{ fontFamily: "var(--hls-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              {title}
            </h1>
          ) : (
            title
          )}
          {badge}
        </div>
        {subtitle && (
          <p style={{ color: "var(--hls-ink-secondary)" }} className="text-xs leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function HlsAlert({
  tone = "action",
  title,
  action,
  children,
  className = "",
}: {
  tone?: "action" | "success" | "warning" | "critical";
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const map = {
    action: {
      bg: "var(--hls-action-soft)",
      border: "var(--hls-action)",
      fg: "var(--hls-action-ink)",
      Icon: ShieldCheck,
    },
    success: {
      bg: "var(--hls-success-soft)",
      border: "var(--hls-success)",
      fg: "var(--hls-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--hls-warning-soft)",
      border: "var(--hls-warning)",
      fg: "var(--hls-warning-ink)",
      Icon: AlertTriangle,
    },
    critical: {
      bg: "var(--hls-critical-soft)",
      border: "var(--hls-critical)",
      fg: "var(--hls-critical-ink)",
      Icon: ShieldAlert,
    },
  };
  const cfg = map[tone];
  return (
    <div
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--hls-radius-md)",
      }}
      className={`flex items-start justify-between gap-3 border-l-[3px] px-3.5 py-2.5 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
          <HlsIcon icon={cfg.Icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: cfg.fg }} className="text-xs font-semibold">
            {title}
          </div>
          <div style={{ color: "var(--hls-ink-secondary)" }} className="text-xs leading-relaxed">
            {children}
          </div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface HlsFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string | null;
  mono?: boolean;
}

export function HlsField({
  label,
  helperText,
  error,
  mono = false,
  id,
  className = "",
  ...props
}: HlsFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-err`;

  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={fieldId} className="block text-xs font-semibold">
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--hls-surface)",
          borderColor: error ? "var(--hls-border-critical)" : "var(--hls-border-strong)",
          borderRadius: "var(--hls-radius-md)",
        }}
        className={`hls-input-shell flex h-9 items-center border px-3 ${
          error ? "hls-input-error" : ""
        }`}
      >
        <input
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--hls-ink)",
            fontFamily: mono ? "var(--hls-font-mono)" : "var(--hls-font-sans)",
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:opacity-60 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--hls-critical-ink)" }}
          className="text-[11px] font-medium"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export interface HlsSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  helperText?: string;
  options: { value: string; label: string }[];
}

export function HlsSelect({ label, helperText, options, id, ...props }: HlsSelectProps) {
  const autoId = React.useId();
  const selectId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={selectId} className="block text-xs font-semibold">
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--hls-surface)",
          borderColor: "var(--hls-border-strong)",
          borderRadius: "var(--hls-radius-md)",
        }}
        className="hls-input-shell relative flex h-9 items-center border px-2.5"
      >
        <select
          id={selectId}
          style={{ color: "var(--hls-ink)", fontFamily: "var(--hls-font-sans)" }}
          className="w-full min-w-0 cursor-pointer appearance-none bg-transparent pr-6 text-xs outline-none"
          {...props}
        >
          {options.map((o) => (
            <option
              key={o.value}
              value={o.value}
              style={{ backgroundColor: "var(--hls-surface)", color: "var(--hls-ink)" }}
            >
              {o.label}
            </option>
          ))}
        </select>
        <span
          style={{ color: "var(--hls-ink-muted)" }}
          className="pointer-events-none absolute right-2.5"
        >
          <HlsIcon icon={ChevronDown} size="xs" />
        </span>
      </div>
      {helperText && (
        <p style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      )}
    </div>
  );
}

export function HlsToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="hls-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-1 py-1 text-left"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold">{label}</div>
        {description && (
          <div style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        )}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--hls-action)" : "var(--hls-surface-subtle)",
          borderColor: checked ? "var(--hls-action)" : "var(--hls-border-strong)",
          borderRadius: "var(--hls-radius-pill)",
        }}
        className="hls-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--hls-ink-on-action)" : "var(--hls-ink-secondary)",
            borderRadius: "var(--hls-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0)",
          }}
          className="hls-btn-motion h-3.5 w-3.5"
        />
      </span>
    </button>
  );
}

export function HlsCopySnippet({
  code,
  prefix = "$",
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: {
  code: string;
  prefix?: string;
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
        backgroundColor: "var(--hls-surface-code)",
        borderColor: "var(--hls-border)",
        borderRadius: "var(--hls-radius-md)",
      }}
      className="flex items-center justify-between gap-2 border px-3 py-2"
    >
      <div
        style={{ fontFamily: "var(--hls-font-mono)", color: "var(--hls-ink)" }}
        className="min-w-0 flex-1 overflow-x-auto text-xs whitespace-nowrap"
      >
        {prefix && (
          <span style={{ color: "var(--hls-ink-muted)" }} className="mr-2 select-none">
            {prefix}
          </span>
        )}
        <span>{code}</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        style={{
          backgroundColor: copied ? "var(--hls-success-soft)" : "var(--hls-surface)",
          color: copied ? "var(--hls-success-ink)" : "var(--hls-ink-secondary)",
          borderColor: copied ? "var(--hls-success)" : "var(--hls-border)",
          borderRadius: "var(--hls-radius-sm)",
        }}
        className="hls-btn-motion hls-focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1 border px-2 py-1 text-[11px] font-medium"
      >
        <HlsIcon icon={copied ? Check : Copy} size="xs" />
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}

export function HlsReveal({
  label,
  defaultOpen = false,
  children,
}: {
  label: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div
      style={{
        borderColor: "var(--hls-border)",
        borderRadius: "var(--hls-radius-md)",
      }}
      className="overflow-hidden border"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
          backgroundColor: "var(--hls-surface-subtle)",
          color: "var(--hls-ink)",
        }}
        className="hls-btn-motion hls-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold"
      >
        <span>{label}</span>
        <HlsIcon icon={open ? ChevronDown : ChevronRight} size="sm" />
      </button>
      {open && (
        <div
          style={{
            backgroundColor: "var(--hls-surface)",
            borderColor: "var(--hls-divider)",
          }}
          className="hls-panel-in border-t p-3 text-xs leading-relaxed"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function HlsPagination({
  page,
  totalPages,
  summary,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  summary: string;
  onPageChange: (next: number) => void;
}) {
  return (
    <div
      style={{ borderColor: "var(--hls-divider)" }}
      className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
    >
      <span
        style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
        className="hls-tabular text-[11px]"
      >
        {summary}
      </span>
      <div className="flex items-center gap-1.5">
        <HlsButton
          variant="secondary"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <HlsIcon icon={ChevronLeft} size="xs" />
          <span>Prev</span>
        </HlsButton>
        <span
          style={{ fontFamily: "var(--hls-font-mono)", color: "var(--hls-ink-secondary)" }}
          className="hls-tabular px-2 text-[11px] font-semibold"
        >
          {page} / {totalPages}
        </span>
        <HlsButton
          variant="secondary"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        >
          <span>Next</span>
          <HlsIcon icon={ChevronRight} size="xs" />
        </HlsButton>
      </div>
    </div>
  );
}

const PRODUCT_MATRIX = [
  {
    id: "terraform",
    name: "Terraform",
    tone: "terraform" as const,
    icon: Layers,
    varName: "--hls-prod-terraform",
    inkVar: "--hls-ink-on-terraform",
    hex: "#7B42BC",
    role: { zh: "多云基础设施编排与远程状态锁", en: "Multi-cloud IaC & remote state locking" },
  },
  {
    id: "vault",
    name: "Vault",
    tone: "vault" as const,
    icon: KeyRound,
    varName: "--hls-prod-vault",
    inkVar: "--hls-ink-on-vault",
    hex: "#FFCF25",
    role: { zh: "动态凭据、PKI 与 OIDC 工作负载身份", en: "Dynamic secrets, PKI & OIDC identity" },
  },
  {
    id: "consul",
    name: "Consul",
    tone: "consul" as const,
    icon: Network,
    varName: "--hls-prod-consul",
    inkVar: "--hls-ink-on-consul",
    hex: "#E03875",
    role: { zh: "零信任服务网格与东西向意图鉴权", en: "Zero-trust service mesh & intentions" },
  },
  {
    id: "nomad",
    name: "Nomad",
    tone: "nomad" as const,
    icon: Server,
    varName: "--hls-prod-nomad",
    inkVar: "--hls-ink-on-nomad",
    hex: "#06D092",
    role: { zh: "容器与批处理异构工作负载调度", en: "Container & batch workload orchestration" },
  },
  {
    id: "packer",
    name: "Packer",
    tone: "packer" as const,
    icon: Package,
    varName: "--hls-prod-packer",
    inkVar: "--hls-ink-on-packer",
    hex: "#02A8EF",
    role: {
      zh: "不可变黄金镜像流水线与 HCP 制品库",
      en: "Immutable machine images & artifact registry",
    },
  },
  {
    id: "boundary",
    name: "Boundary",
    tone: "boundary" as const,
    icon: Shield,
    varName: "--hls-prod-boundary",
    inkVar: "--hls-ink-on-boundary",
    hex: "#F24C53",
    role: { zh: "无堡垒机零信任会话代理访问", en: "Identity-based zero-trust remote access" },
  },
];

const LAB_MODULES = [
  {
    name: "terraform-aws-vpc",
    version: "v5.14.0",
    product: "terraform" as const,
    downloads: "48.2M",
    state: "Verified",
  },
  {
    name: "vault-oidc-aws-sts",
    version: "v2.8.1",
    product: "vault" as const,
    downloads: "12.6M",
    state: "Verified",
  },
  {
    name: "consul-ecs-mesh",
    version: "v1.11.4",
    product: "consul" as const,
    downloads: "6.4M",
    state: "Verified",
  },
  {
    name: "nomad-autoscaler-aws",
    version: "v0.9.3",
    product: "nomad" as const,
    downloads: "4.1M",
    state: "Partner",
  },
  {
    name: "packer-eks-hardened",
    version: "v3.2.0",
    product: "packer" as const,
    downloads: "9.8M",
    state: "Verified",
  },
  {
    name: "boundary-rds-target",
    version: "v1.4.2",
    product: "boundary" as const,
    downloads: "2.9M",
    state: "Partner",
  },
];

export default function HashiCorpHeliosPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [applying, setApplying] = React.useState(false);
  const [selectedProducts, setSelectedProducts] = React.useState<string[]>([
    "Terraform",
    "Vault",
    "Consul",
  ]);
  const [workspaceSlug, setWorkspaceSlug] = React.useState("prod-eu-network-vpc");
  const [slugError, setSlugError] = React.useState<string | null>(null);
  const [execMode, setExecMode] = React.useState("remote");
  const [hardPolicy, setHardPolicy] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionOn, setMotionOn] = React.useState(true);
  const [activeNav, setActiveNav] = React.useState("workspaces");

  const pageSize = 3;
  const totalPages = Math.ceil(LAB_MODULES.length / pageSize);
  const pagedModules = LAB_MODULES.slice((page - 1) * pageSize, page * pageSize);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSlugChange = (val: string) => {
    setWorkspaceSlug(val);
    if (!/^[a-z0-9-]{4,}$/.test(val.trim())) {
      setSlugError(
        isZh
          ? "工作区名称须为至少 4 位小写字母、数字或连字符。"
          : "Workspace name must be at least 4 lowercase alphanumeric or hyphen chars."
      );
    } else {
      setSlugError(null);
    }
  };

  const triggerApply = () => {
    setApplying(true);
    window.setTimeout(() => setApplying(false), 540);
  };

  const replayMotion = () => {
    setMotionOn(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionOn(true), 45);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Stark #000000 HCP Top Utility Chrome */}
      <div
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <HeliosPrismMark className="h-6 w-6" inverted />
          <span
            style={{ fontFamily: "var(--hls-font-display)" }}
            className="text-xs font-semibold tracking-[0.02em]"
          >
            HashiCorp Helios Design System
          </span>
          <span
            style={{
              backgroundColor: "var(--hls-chrome-surface)",
              borderColor: "var(--hls-chrome-border)",
              color: "var(--hls-chrome-muted)",
              fontFamily: "var(--hls-font-mono)",
            }}
            className="rounded-[4px] border px-1.5 py-0.5 text-[10px]"
          >
            HDS · --hls-*
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <HlsBadge tone="terraform" solid>
            Terraform
          </HlsBadge>
          <HlsBadge tone="vault" solid>
            Vault
          </HlsBadge>
          <HlsBadge tone="consul" solid>
            Consul
          </HlsBadge>
          <HlsBadge tone="nomad" solid>
            Nomad
          </HlsBadge>
          <HlsBadge tone="packer" solid>
            Packer
          </HlsBadge>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        <HlsPageHeader
          breadcrumbs={["HCP", "Design System", "Primitives Lab"]}
          title={isZh ? "Helios 云控台组件与原语实验室" : "Helios Cloud Console Primitives Lab"}
          subtitle={
            isZh
              ? "覆盖纯黑 HCP AppFrame、Action Blue 交互按钮、六大官方产品色标、校验表单、表格分页与零过冲动效阶梯。"
              : "Interactive HDS library spanning stark HCP AppFrame chrome, Action Blue controls, 6 product hues, validated forms, pagination, and zero-overshoot motion."
          }
          badge={<HlsBadgeCount count="v4.12" tone="action" />}
          actions={
            <HlsButton variant="primary" size="sm" loading={applying} onClick={triggerApply}>
              {!applying && <HlsIcon icon={Play} size="xs" />}
              {isZh ? "模拟运行状态" : "Simulate Run"}
            </HlsButton>
          }
        />

        {/* Row 1: Buttons, Badge / BadgeCount & 6-Product Swatch Matrix */}
        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={isZh ? "1. HDS 按钮体系与计数徽章" : "1. HDS Buttons, Badges & BadgeCount"}
            right={<HlsBadgeCount count={selectedProducts.length} tone="action" />}
            className="lg:col-span-6"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <HlsButton variant="primary" loading={applying} onClick={triggerApply}>
                {!applying && <HlsIcon icon={Play} size="sm" />}
                {isZh ? "确认应用计划" : "Confirm & Apply"}
              </HlsButton>
              <HlsButton variant="secondary">
                <HlsIcon icon={Terminal} size="sm" />
                {isZh ? "下载 Plan" : "Download Plan"}
              </HlsButton>
              <HlsButton variant="critical">{isZh ? "销毁资源" : "Queue Destroy"}</HlsButton>
              <HlsButton variant="tertiary">{isZh ? "查看状态锁" : "Inspect Lock"}</HlsButton>
              <HlsButton variant="secondary" disabled>
                <HlsIcon icon={Lock} size="xs" />
                {isZh ? "已锁定" : "Locked"}
              </HlsButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--hls-surface-code)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="space-y-3 border p-3"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span style={{ color: "var(--hls-ink-muted)" }} className="font-medium">
                  {isZh ? "可交互产品域筛选胶囊" : "Interactive Product Filter Badges"}
                </span>
                <span
                  style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="hls-tabular"
                >
                  {selectedProducts.length} / 6
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRODUCT_MATRIX.map((p) => (
                  <HlsBadge
                    key={p.id}
                    tone={p.tone}
                    dot
                    interactive
                    selected={selectedProducts.includes(p.name)}
                    onClick={() => toggleProduct(p.name)}
                  >
                    {p.name}
                  </HlsBadge>
                ))}
              </div>
              <div
                style={{ borderColor: "var(--hls-divider)" }}
                className="flex flex-wrap items-center gap-2 border-t pt-2.5"
              >
                <HlsBadge tone="success" dot>
                  Applied
                </HlsBadge>
                <HlsBadge tone="warning" dot>
                  Drift Detected
                </HlsBadge>
                <HlsBadge tone="critical" dot>
                  Sentinel Failed
                </HlsBadge>
                <HlsBadge tone="neutral">Advisory</HlsBadge>
                <HlsBadgeCount count={148} />
                <HlsBadgeCount count={3} tone="critical" />
              </div>
            </div>
          </HlsCard>

          <HlsCard
            title={isZh ? "2. 六大官方产品色标矩阵" : "2. Official 6-Product Color Matrix"}
            subtitle={
              isZh
                ? "亮金 Vault 强制配 #1A1600 深墨；正文文本一律走高对比 -ink 令牌"
                : "Vault Gold pairs with #1A1600 ink; card text routes through dedicated -ink tokens"
            }
            className="lg:col-span-6"
            bodyClassName="grid gap-2.5 p-4 sm:grid-cols-2"
          >
            {PRODUCT_MATRIX.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: "var(--hls-surface-code)",
                  borderColor: "var(--hls-border)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="flex items-start gap-2.5 border p-2.5"
              >
                <span
                  style={{
                    backgroundColor: `var(${item.varName})`,
                    color: `var(${item.inkVar})`,
                    borderRadius: "var(--hls-radius-sm)",
                  }}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                >
                  <HlsIcon icon={item.icon} size="md" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold">{item.name}</span>
                    <span
                      style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                      className="text-[10px]"
                    >
                      {item.hex}
                    </span>
                  </div>
                  <p
                    style={{ color: "var(--hls-ink-secondary)" }}
                    className="mt-0.5 text-[11px] leading-snug"
                  >
                    {item.role[isZh ? "zh" : "en"]}
                  </p>
                </div>
              </div>
            ))}
          </HlsCard>
        </div>

        {/* Row 2: HCP AppFrame Mini Preview + Form Controls */}
        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={isZh ? "3. HCP AppFrame 控制台骨架预览" : "3. HCP AppFrame Shell Preview"}
            subtitle={
              isZh
                ? "纯黑顶部工具条 + 深炭产品侧栏 + 冷静中性主工作画布"
                : "Stark #000000 utility header + dark product rail + restrained neutral main canvas"
            }
            className="lg:col-span-7"
            bodyClassName="p-4"
          >
            <div
              style={{
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="overflow-hidden border"
            >
              <div
                style={{
                  backgroundColor: "var(--hls-chrome-bg)",
                  color: "var(--hls-chrome-ink)",
                  borderColor: "var(--hls-chrome-border)",
                }}
                className="flex items-center justify-between border-b px-3 py-2 text-[11px]"
              >
                <div className="flex items-center gap-2">
                  <HeliosPrismMark className="h-4 w-4" inverted />
                  <span style={{ fontFamily: "var(--hls-font-mono)" }} className="font-semibold">
                    acme-org / prod-core
                  </span>
                </div>
                <span
                  style={{ color: "var(--hls-chrome-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="text-[10px]"
                >
                  us-east-1 · HCP
                </span>
              </div>
              <div className="grid sm:grid-cols-12">
                <div
                  style={{
                    backgroundColor: "var(--hls-sidebar-bg)",
                    borderColor: "var(--hls-sidebar-border)",
                  }}
                  className="space-y-1 border-b p-2.5 sm:col-span-4 sm:border-r sm:border-b-0"
                >
                  {[
                    {
                      id: "workspaces",
                      label: "Workspaces",
                      count: 148,
                      dot: "--hls-prod-terraform",
                    },
                    { id: "vault", label: "Vault Secrets", count: 32, dot: "--hls-prod-vault" },
                    { id: "consul", label: "Consul Mesh", count: 6, dot: "--hls-prod-consul" },
                    { id: "packer", label: "Packer Images", count: 19, dot: "--hls-prod-packer" },
                  ].map((nav) => {
                    const isActive = activeNav === nav.id;
                    return (
                      <button
                        key={nav.id}
                        type="button"
                        onClick={() => setActiveNav(nav.id)}
                        style={{
                          backgroundColor: isActive ? "var(--hls-sidebar-active)" : "transparent",
                          color: isActive ? "var(--hls-sidebar-ink)" : "var(--hls-sidebar-muted)",
                          borderRadius: "var(--hls-radius-sm)",
                        }}
                        className="hls-btn-motion hls-focus-ring flex w-full cursor-pointer items-center justify-between px-2 py-1.5 text-left text-[11px] font-medium"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            style={{ backgroundColor: `var(${nav.dot})` }}
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span className="truncate">{nav.label}</span>
                        </span>
                        <span
                          style={{ fontFamily: "var(--hls-font-mono)" }}
                          className="hls-tabular text-[10px] opacity-80"
                        >
                          {nav.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  style={{ backgroundColor: "var(--hls-bg)" }}
                  className="space-y-2.5 p-3 sm:col-span-8"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold capitalize">{activeNav} Overview</span>
                    <HlsBadge tone="success" dot>
                      Healthy
                    </HlsBadge>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div
                      style={{
                        backgroundColor: "var(--hls-surface)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-sm)",
                      }}
                      className="border p-2.5"
                    >
                      <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                        {isZh ? "受管资源" : "Resources"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="hls-tabular text-sm font-semibold"
                      >
                        12,480
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--hls-surface)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-sm)",
                      }}
                      className="border p-2.5"
                    >
                      <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                        {isZh ? "策略合规" : "Sentinel Pass"}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--hls-font-mono)",
                          color: "var(--hls-success-ink)",
                        }}
                        className="hls-tabular text-sm font-semibold"
                      >
                        99.4%
                      </div>
                    </div>
                  </div>
                  <HlsCopySnippet
                    code={`hcp ${activeNav === "workspaces" ? "terraform plan -var-file=prod.tfvars" : `${activeNav} status --project=prod-core`}`}
                    copyLabel={isZh ? "复制" : "Copy"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                  />
                </div>
              </div>
            </div>
          </HlsCard>

          <HlsCard
            title={
              isZh ? "4. 表单输入、下拉选择与策略开关" : "4. Form Inputs, Select & Policy Toggle"
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3.5 p-4"
          >
            <HlsField
              label={isZh ? "工作区标识 (Workspace Name)" : "Workspace Name"}
              mono
              value={workspaceSlug}
              onChange={(e) => handleSlugChange(e.target.value)}
              error={slugError}
              helperText={
                isZh
                  ? "输入大写字母或缩短至 3 位以下以查看实时错误态。"
                  : "Enter uppercase or < 4 chars to trigger live error validation."
              }
            />

            <HlsSelect
              label={isZh ? "执行模式 (Execution Mode)" : "Execution Mode"}
              value={execMode}
              onChange={(e) => setExecMode(e.target.value)}
              options={[
                {
                  value: "remote",
                  label: isZh ? "Remote — HCP 托管执行池" : "Remote — HCP Managed Runners",
                },
                {
                  value: "agent",
                  label: isZh ? "Agent — 私有 VPC 自托管代理" : "Agent — Private VPC Agent Pool",
                },
                {
                  value: "local",
                  label: isZh ? "Local — 仅远程状态存储" : "Local — Remote State Only",
                },
              ]}
            />

            <div style={{ borderColor: "var(--hls-divider)" }} className="border-t pt-2.5">
              <HlsToggle
                checked={hardPolicy}
                onChange={setHardPolicy}
                label={
                  isZh ? "强制阻断 Sentinel Hard-Mandatory 违规" : "Enforce Sentinel Hard-Mandatory"
                }
                description={
                  isZh
                    ? "任何公网暴露存储桶或 0.0.0.0/0 入口变更均自动拒绝。"
                    : "Block applies introducing public buckets or open 0.0.0.0/0 ingress."
                }
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-0.5">
              <HlsSkeleton className="h-4" />
              <HlsSkeleton className="h-4" />
              <HlsSkeleton className="h-4" />
            </div>
          </HlsCard>
        </div>

        {/* Row 3: Alerts, Reveal Disclosure & CopySnippet */}
        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={isZh ? "5. HDS 告警条与展开披露 (Reveal)" : "5. HDS Alerts & Reveal Disclosure"}
            className="lg:col-span-6"
            bodyClassName="space-y-3 p-4"
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              <HlsAlert
                tone="success"
                title={isZh ? "18/18 Sentinel 策略通过" : "18/18 Sentinel Checks Passed"}
              >
                {isZh
                  ? "加密卷与成本预算阈值均满足生产基线。"
                  : "Encrypted volumes and cost ceilings satisfy production baseline."}
              </HlsAlert>
              <HlsAlert
                tone="warning"
                title={isZh ? "检测到带外配置漂移" : "Out-of-Band Drift Detected"}
              >
                {isZh
                  ? "安全组 sg-08f2 新增了一条未声明的临时规则。"
                  : "Security group sg-08f2 has an undeclared manual ingress rule."}
              </HlsAlert>
              <HlsAlert
                tone="critical"
                title={isZh ? "Hard-Mandatory 门禁阻断" : "Hard-Mandatory Gate Failed"}
              >
                {isZh
                  ? "禁止在无快照标记下销毁核心账本数据库。"
                  : "Destroying ledger RDS cluster without snapshot tag is blocked."}
              </HlsAlert>
              <HlsAlert
                tone="action"
                title={isZh ? "Vault OIDC 令牌已签发" : "Vault OIDC Token Issued"}
              >
                {isZh
                  ? "本次运行换取 15 分钟动态凭据，零静态密钥。"
                  : "Run exchanged a 15m workload token with zero static keys."}
              </HlsAlert>
            </div>

            <HlsReveal
              label={
                isZh
                  ? "展开查看 HCL 远程后端配置示例 (Reveal)"
                  : "Show Terraform Cloud Backend Block (Reveal)"
              }
            >
              <pre
                style={{
                  backgroundColor: "var(--hls-surface-code)",
                  fontFamily: "var(--hls-font-mono)",
                  borderRadius: "var(--hls-radius-sm)",
                }}
                className="overflow-x-auto p-3 text-[11px] leading-relaxed"
              >{`terraform {
  cloud {
    organization = "acme-platform"
    workspaces {
      name = "prod-eu-core-vpc"
    }
  }
}`}</pre>
            </HlsReveal>
          </HlsCard>

          {/* Row 3 Right: HDS Table + Pagination + Motion Ramp */}
          <HlsCard
            title={
              isZh ? "6. 模块表、分页器与控制台动效" : "6. Registry Table, Pagination & Motion"
            }
            className="lg:col-span-6"
            bodyClassName="space-y-4 p-4"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--hls-surface-subtle)",
                      borderColor: "var(--hls-divider)",
                      color: "var(--hls-ink-muted)",
                    }}
                    className="border-b text-[10px] font-semibold uppercase tracking-wider"
                  >
                    <th className="px-3 py-2">{isZh ? "模块" : "Module"}</th>
                    <th className="px-3 py-2">{isZh ? "产品" : "Product"}</th>
                    <th className="px-3 py-2">{isZh ? "版本" : "Version"}</th>
                    <th className="px-3 py-2 text-right">{isZh ? "下载量" : "Pulls"}</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedModules.map((mod) => (
                    <tr
                      key={mod.name}
                      style={{ borderColor: "var(--hls-divider)" }}
                      className="border-b last:border-b-0"
                    >
                      <td
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="px-3 py-2 font-semibold"
                      >
                        {mod.name}
                      </td>
                      <td className="px-3 py-2">
                        <HlsBadge tone={mod.product}>{mod.product}</HlsBadge>
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--hls-font-mono)",
                          color: "var(--hls-ink-secondary)",
                        }}
                        className="px-3 py-2"
                      >
                        {mod.version}
                      </td>
                      <td
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="hls-tabular px-3 py-2 text-right font-medium"
                      >
                        {mod.downloads}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <HlsPagination
              page={page}
              totalPages={totalPages}
              summary={
                isZh
                  ? `第 ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, LAB_MODULES.length)} 项 · 共 ${LAB_MODULES.length} 个官方模块`
                  : `Showing ${(page - 1) * pageSize + 1}-${Math.min(page * pageSize, LAB_MODULES.length)} of ${LAB_MODULES.length} modules`
              }
              onPageChange={setPage}
            />

            {/* Utilitarian Motion Ramp */}
            <div
              style={{
                backgroundColor: "var(--hls-surface-code)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="space-y-2.5 border p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <HlsIcon icon={Box} size="xs" />
                  <span>{isZh ? "零过冲控制台动效阶梯" : "Zero-Overshoot Motion Ramp"}</span>
                </div>
                <HlsButton variant="secondary" size="sm" onClick={replayMotion}>
                  <HlsIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重放" : "Replay"}</span>
                </HlsButton>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  {
                    label: isZh ? "按钮与焦点环 · 110ms" : "Action & Focus · 110ms",
                    ms: 110,
                    color: "var(--hls-action)",
                  },
                  {
                    label: isZh ? "差异抽屉展开 · 180ms" : "Diff & Drawer · 180ms",
                    ms: 180,
                    color: "var(--hls-prod-terraform)",
                  },
                ].map((bar) => (
                  <div key={`${bar.label}-${motionKey}`} className="space-y-1">
                    <div
                      style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                      className="text-[10px]"
                    >
                      {bar.label}
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--hls-surface)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-sm)",
                      }}
                      className="h-2 w-full overflow-hidden border"
                    >
                      <div
                        style={{
                          width: motionOn ? "100%" : "8%",
                          backgroundColor: bar.color,
                          transition: `width ${bar.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
