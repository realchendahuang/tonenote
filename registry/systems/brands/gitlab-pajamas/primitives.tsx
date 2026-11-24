import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  GitMerge,
  Info,
  Loader2,
  Play,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric 5-facet prism emblem for DevSecOps headers.
 */
export function TanukiPrismMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <polygon points="14,24.5 4.2,11.2 10.6,11.2" fill="var(--glp-flame)" />
      <polygon points="14,24.5 23.8,11.2 17.4,11.2" fill="var(--glp-flame)" />
      <polygon points="14,24.5 10.6,11.2 17.4,11.2" fill="var(--glp-orange)" />
      <polygon points="4.2,11.2 7.2,3.5 10.6,11.2" fill="var(--glp-gold)" />
      <polygon points="23.8,11.2 20.8,3.5 17.4,11.2" fill="var(--glp-gold)" />
    </svg>
  );
}

export const ForgeFlowMark = TanukiPrismMark;

export type GlpIconSize = "xs" | "sm" | "md" | "lg";

const GLP_ICON_SPECS: Record<GlpIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function GlpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GlpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GLP_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function GlSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`glp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export const GlpSpinner = GlSpinner;

export function GlSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--glp-radius-sm)" }}
      className={`glp-skeleton ${className}`}
    />
  );
}

export const GlpSkeleton = GlSkeleton;

export interface GlButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "confirm" | "indigo" | "default" | "dashed" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function GlButton({
  variant = "confirm",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: GlButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-xs gap-1.5";

  const styleMap: Record<NonNullable<GlButtonProps["variant"]>, React.CSSProperties> = {
    confirm: {
      backgroundColor: "var(--glp-blue)",
      color: "var(--glp-ink-on-blue)",
      border: "1px solid transparent",
    },
    indigo: {
      backgroundColor: "var(--glp-indigo)",
      color: "var(--glp-ink-on-indigo)",
      border: "1px solid transparent",
    },
    default: {
      backgroundColor: "var(--glp-bg-surface)",
      color: "var(--glp-ink)",
      border: "1px solid var(--glp-border-strong)",
    },
    dashed: {
      backgroundColor: "transparent",
      color: "var(--glp-ink-secondary)",
      border: "1px dashed var(--glp-border-strong)",
    },
    danger: {
      backgroundColor: "var(--glp-failed)",
      color: "var(--glp-ink-on-failed)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--glp-font-sans)",
        borderRadius: "var(--glp-radius-sm)",
        ...styleMap[variant],
        ...style,
      }}
      className={[
        "glp-btn-motion glp-focus-ring inline-flex min-w-0 shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
        variant === "default" || variant === "dashed" ? "hover:bg-[var(--glp-bg-hover)]" : "",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GlSpinner size={size === "lg" ? 15 : 12} /> : null}
      {children}
    </button>
  );
}

export const GlpButton = GlButton;

export type GlpPipelineStatus = "passed" | "running" | "failed" | "manual" | "warning";

const STATUS_META: Record<
  GlpPipelineStatus | "indigo" | "orange" | "neutral",
  {
    bg: string;
    color: string;
    border: string;
    defaultLabel: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    spin?: boolean;
  }
> = {
  passed: {
    bg: "var(--glp-passed-soft)",
    color: "var(--glp-passed-ink)",
    border: "rgba(16, 133, 72, 0.34)",
    defaultLabel: "Passed",
    icon: Check,
  },
  running: {
    bg: "var(--glp-blue-soft)",
    color: "var(--glp-blue-ink)",
    border: "rgba(31, 117, 203, 0.34)",
    defaultLabel: "Running",
    icon: Loader2,
    spin: true,
  },
  failed: {
    bg: "var(--glp-failed-soft)",
    color: "var(--glp-failed-ink)",
    border: "var(--glp-border-danger)",
    defaultLabel: "Failed",
    icon: X,
  },
  manual: {
    bg: "var(--glp-manual-soft)",
    color: "var(--glp-manual-ink)",
    border: "var(--glp-border-strong)",
    defaultLabel: "Manual",
    icon: Play,
  },
  warning: {
    bg: "var(--glp-warning-soft)",
    color: "var(--glp-warning-ink)",
    border: "rgba(171, 97, 0, 0.35)",
    defaultLabel: "Warning",
    icon: AlertTriangle,
  },
  indigo: {
    bg: "var(--glp-indigo-soft)",
    color: "var(--glp-indigo-ink)",
    border: "rgba(107, 79, 187, 0.34)",
    defaultLabel: "DevSecOps",
    icon: ShieldCheck,
  },
  orange: {
    bg: "var(--glp-orange-soft)",
    color: "var(--glp-orange-ink)",
    border: "rgba(252, 109, 38, 0.35)",
    defaultLabel: "Release",
    icon: GitMerge,
  },
  neutral: {
    bg: "var(--glp-bg-subtle)",
    color: "var(--glp-ink-secondary)",
    border: "var(--glp-border)",
    defaultLabel: "Info",
    icon: Info,
  },
};

export function GlBadge({
  status = "neutral",
  label,
  compact = false,
  hideIcon = false,
}: {
  status?: GlpPipelineStatus | "indigo" | "orange" | "neutral";
  label?: string;
  compact?: boolean;
  hideIcon?: boolean;
}) {
  const m = STATUS_META[status];
  return (
    <span
      style={{
        backgroundColor: m.bg,
        color: m.color,
        borderColor: m.border,
        borderRadius: "var(--glp-radius-sm)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className={`glp-tabular inline-flex shrink-0 items-center gap-1 border font-semibold whitespace-nowrap ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      {!hideIcon ? (
        <GlpIcon icon={m.icon} size="xs" className={m.spin ? "glp-running-ring" : ""} />
      ) : null}
      <span>{label ?? m.defaultLabel}</span>
    </span>
  );
}

export const GlpStatusPill = GlBadge;

export function GlWeightBadge({ weight, label }: { weight: number; label?: string }) {
  return (
    <span
      title={label ?? `Weight ${weight}`}
      style={{
        backgroundColor: "var(--glp-bg-subtle)",
        color: "var(--glp-ink-secondary)",
        borderColor: "var(--glp-border)",
        borderRadius: "var(--glp-radius-sm)",
        fontFamily: "var(--glp-font-mono)",
      }}
      className="glp-tabular inline-flex shrink-0 items-center gap-1 border px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      <GlpIcon icon={Scale} size="xs" />
      <span>{weight}</span>
    </span>
  );
}

export const GlpWeightBadge = GlWeightBadge;

/**
 * Pajamas Scoped Label (e.g. workflow::in-review, priority::p1, security::sast-clean).
 */
export function GlLabel({
  scope,
  value,
  tone = "indigo",
}: {
  scope: string;
  value: string;
  tone?: "indigo" | "orange" | "blue" | "passed";
}) {
  const palette = {
    indigo: {
      leftBg: "var(--glp-indigo)",
      leftFg: "var(--glp-ink-on-indigo)",
      rightBg: "var(--glp-indigo-soft)",
      rightFg: "var(--glp-indigo-ink)",
      border: "var(--glp-indigo)",
    },
    orange: {
      leftBg: "var(--glp-orange-ink)",
      leftFg: "#ffffff",
      rightBg: "var(--glp-orange-soft)",
      rightFg: "var(--glp-orange-ink)",
      border: "var(--glp-orange)",
    },
    blue: {
      leftBg: "var(--glp-blue)",
      leftFg: "var(--glp-ink-on-blue)",
      rightBg: "var(--glp-blue-soft)",
      rightFg: "var(--glp-blue-ink)",
      border: "var(--glp-blue)",
    },
    passed: {
      leftBg: "var(--glp-passed)",
      leftFg: "#ffffff",
      rightBg: "var(--glp-passed-soft)",
      rightFg: "var(--glp-passed-ink)",
      border: "var(--glp-passed)",
    },
  }[tone];

  return (
    <span
      style={{
        borderColor: palette.border,
        borderRadius: "var(--glp-radius-sm)",
      }}
      className="inline-flex shrink-0 overflow-hidden border text-[10px] font-semibold whitespace-nowrap"
    >
      <span
        style={{ backgroundColor: palette.leftBg, color: palette.leftFg }}
        className="px-1.5 py-0.5"
      >
        {scope}
      </span>
      <span
        style={{ backgroundColor: palette.rightBg, color: palette.rightFg }}
        className="px-1.5 py-0.5"
      >
        {value}
      </span>
    </span>
  );
}

export const GlpScopedLabel = GlLabel;

export type GlAlertVariant = "info" | "success" | "warning" | "danger" | "tip";

export function GlAlert({
  variant = "info",
  title,
  action,
  onDismiss,
  children,
  className = "",
}: {
  variant?: GlAlertVariant;
  title: string;
  action?: React.ReactNode;
  onDismiss?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const cfg = {
    info: {
      bg: "var(--glp-blue-soft)",
      border: "var(--glp-blue)",
      fg: "var(--glp-blue-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--glp-passed-soft)",
      border: "var(--glp-passed)",
      fg: "var(--glp-passed-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--glp-warning-soft)",
      border: "var(--glp-warning)",
      fg: "var(--glp-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--glp-failed-soft)",
      border: "var(--glp-failed)",
      fg: "var(--glp-failed-ink)",
      Icon: AlertCircle,
    },
    tip: {
      bg: "var(--glp-indigo-soft)",
      border: "var(--glp-indigo)",
      fg: "var(--glp-indigo-ink)",
      Icon: Sparkles,
    },
  }[variant];

  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--glp-radius-md)",
      }}
      className={`flex items-start justify-between gap-2.5 border-t-[2px] border-r border-b border-l px-3.5 py-2.5 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
          <GlpIcon icon={cfg.Icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: cfg.fg }} className="text-xs font-semibold">
            {title}
          </div>
          <div style={{ color: "var(--glp-ink-secondary)" }} className="text-xs leading-relaxed">
            {children}
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {action}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            style={{ color: "var(--glp-ink-muted)" }}
            className="glp-focus-ring cursor-pointer rounded p-1 hover:opacity-80"
          >
            <GlpIcon icon={X} size="xs" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export interface GlpStageNode {
  id: string;
  name: string;
  status: GlpPipelineStatus;
  duration?: string;
  job?: string;
}

export function GlPipelineMiniGraph({
  stages,
  selectedId,
  onSelect,
  compact = false,
}: {
  stages: GlpStageNode[];
  selectedId?: string;
  onSelect?: (stage: GlpStageNode) => void;
  compact?: boolean;
}) {
  const nodeColors: Record<GlpPipelineStatus, { bg: string; border: string; fg: string }> = {
    passed: {
      bg: "var(--glp-passed-soft)",
      border: "var(--glp-passed)",
      fg: "var(--glp-passed-ink)",
    },
    running: {
      bg: "var(--glp-blue-soft)",
      border: "var(--glp-blue)",
      fg: "var(--glp-blue-ink)",
    },
    failed: {
      bg: "var(--glp-failed-soft)",
      border: "var(--glp-failed)",
      fg: "var(--glp-failed-ink)",
    },
    manual: {
      bg: "var(--glp-orange-soft)",
      border: "var(--glp-orange)",
      fg: "var(--glp-orange-ink)",
    },
    warning: {
      bg: "var(--glp-warning-soft)",
      border: "var(--glp-warning)",
      fg: "var(--glp-warning-ink)",
    },
  };

  return (
    <div
      className="flex flex-wrap items-center gap-y-2"
      role="list"
      aria-label="CI/CD pipeline mini graph"
    >
      {stages.map((stage, idx) => {
        const meta = STATUS_META[stage.status];
        const tone = nodeColors[stage.status];
        const selected = selectedId === stage.id;
        return (
          <React.Fragment key={stage.id}>
            <div className="flex flex-col items-center gap-1" role="listitem">
              <button
                type="button"
                onClick={() => onSelect?.(stage)}
                aria-label={`${stage.name}: ${stage.status}`}
                aria-pressed={selected || undefined}
                style={{
                  backgroundColor: tone.bg,
                  borderColor: selected ? "var(--glp-indigo)" : tone.border,
                  color: tone.fg,
                  boxShadow: selected ? "0 0 0 2px var(--glp-indigo-soft)" : undefined,
                }}
                className={`glp-stage-node glp-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.75px] ${
                  compact ? "h-6 w-6" : "h-8 w-8"
                }`}
              >
                <GlpIcon
                  icon={meta.icon}
                  size={compact ? "xs" : "sm"}
                  className={meta.spin ? "glp-running-ring" : ""}
                />
              </button>
              {!compact ? (
                <span
                  style={{
                    color: selected ? "var(--glp-indigo-ink)" : "var(--glp-ink-secondary)",
                    fontFamily: "var(--glp-font-mono)",
                  }}
                  className="text-[10px] font-semibold whitespace-nowrap"
                >
                  {stage.name}
                </span>
              ) : null}
            </div>
            {idx < stages.length - 1 ? (
              <span
                aria-hidden="true"
                style={{ backgroundColor: "var(--glp-connector)" }}
                className={`block h-[1.5px] shrink-0 ${compact ? "mx-1 w-3" : "mx-1.5 -mt-4 w-5 sm:w-7"}`}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export const GlpPipelineChain = GlPipelineMiniGraph;

export function GlBreadcrumb({
  items,
  className = "",
}: {
  items: ReadonlyArray<{ label: string; current?: boolean }>;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1 text-xs ${className}`}
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 ? (
            <span style={{ color: "var(--glp-ink-muted)" }} aria-hidden="true">
              <GlpIcon icon={ChevronRight} size="xs" />
            </span>
          ) : null}
          <span
            aria-current={item.current ? "page" : undefined}
            style={{
              color: item.current ? "var(--glp-ink)" : "var(--glp-ink-muted)",
            }}
            className={item.current ? "font-semibold" : "font-medium"}
          >
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}

export function GlTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  className = "",
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  activeId: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--glp-border)" }}
      className={`flex flex-wrap items-center gap-1 border-b ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              color: active ? "var(--glp-ink)" : "var(--glp-ink-secondary)",
              borderBottomColor: active ? "var(--glp-blue)" : "transparent",
            }}
            className="glp-btn-motion glp-focus-ring -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active ? "var(--glp-blue-soft)" : "var(--glp-bg-subtle)",
                  color: active ? "var(--glp-blue-ink)" : "var(--glp-ink-muted)",
                  borderRadius: "var(--glp-radius-pill)",
                  fontFamily: "var(--glp-font-mono)",
                }}
                className="glp-tabular px-1.5 py-0.2 text-[10px]"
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

export function GlCard({
  header,
  actions,
  elevated = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  header?: React.ReactNode;
  actions?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--glp-bg-surface)",
        borderColor: "var(--glp-border)",
        borderRadius: "var(--glp-radius-md)",
        boxShadow: elevated ? "var(--glp-shadow-elevated)" : "var(--glp-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {header || actions ? (
        <header
          style={{
            backgroundColor: "var(--glp-bg-canvas)",
            borderColor: "var(--glp-border)",
            borderTopLeftRadius: "var(--glp-radius-md)",
            borderTopRightRadius: "var(--glp-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0 text-[13px] font-semibold">{header}</div>
          {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
        </header>
      ) : null}
      <div className={`min-w-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export const GlpCard = GlCard;

export interface GlFormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

export function GlFormInput({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: GlFormInputProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1">
      <label
        htmlFor={id}
        style={{ color: "var(--glp-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: error ? "var(--glp-failed)" : "var(--glp-border-strong)",
          borderRadius: "var(--glp-radius-sm)",
          color: "var(--glp-ink)",
          fontFamily: mono ? "var(--glp-font-mono)" : "var(--glp-font-sans)",
        }}
        className={`glp-input-shell w-full border px-2.5 py-1.5 text-xs font-medium outline-none disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "glp-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--glp-failed-ink)" }}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
        >
          <GlpIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const GlpTextField = GlFormInput;

export function GlToggle({
  checked,
  onChange,
  ariaLabel,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  label?: string;
  description?: string;
  disabled?: boolean;
}) {
  const switchEl = (
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--glp-blue)" : "var(--glp-bg-subtle)",
        borderColor: checked ? "var(--glp-blue)" : "var(--glp-border-strong)",
      }}
      className="glp-focus-ring inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-120 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--glp-ink-on-blue)" : "var(--glp-ink-muted)",
        }}
        className={`block h-3.5 w-3.5 rounded-full transition-transform duration-120 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );

  if (!label) return switchEl;

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-semibold">{label}</div>
        {description ? (
          <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      {switchEl}
    </div>
  );
}

export const GlpSwitch = GlToggle;

const DEMO_STAGES: GlpStageNode[] = [
  { id: "lint", name: "Lint", status: "passed", duration: "0m 32s", job: "golangci-lint:check" },
  { id: "test", name: "Test", status: "passed", duration: "1m 54s", job: "go:test-race" },
  { id: "sast", name: "SAST", status: "running", duration: "0m 41s", job: "semgrep:sast-v4" },
  { id: "pkg", name: "Package", status: "failed", duration: "0m 49s", job: "kaniko:build-oci" },
  { id: "prod", name: "Prod", status: "manual", duration: "—", job: "helm:rollout-prod" },
];

const PAJAMAS_SWATCHES = [
  { name: "Tanuki Orange", hex: "#FC6D26", fg: "#18171D" },
  { name: "Flame Red", hex: "#E24329", fg: "#FFFFFF" },
  { name: "Tanuki Gold", hex: "#FCA326", fg: "#18171D" },
  { name: "GitLab Purple", hex: "#6B4FBB", fg: "#FFFFFF" },
  { name: "Confirm Blue", hex: "#1F75CB", fg: "#FFFFFF" },
  { name: "Passed Green", hex: "#108548", fg: "#FFFFFF" },
  { name: "Danger Red", hex: "#DD2B0E", fg: "#FFFFFF" },
];

export default function GitLabPajamasPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"all" | "actions" | "pipelines" | "forms">(
    "all"
  );
  const [selectedStage, setSelectedStage] = React.useState<GlpStageNode>(DEMO_STAGES[2]);
  const [merging, setMerging] = React.useState(false);
  const [protectMain, setProtectMain] = React.useState(true);
  const [autoCancel, setAutoCancel] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [showTipAlert, setShowTipAlert] = React.useState(true);
  const [runnerTag, setRunnerTag] = React.useState("k8s,eu-west,arm64");
  const [branchPattern, setBranchPattern] = React.useState("release/*");

  const tagInvalid = runnerTag.trim().length > 0 && !/^[a-z0-9,-]+$/.test(runnerTag.trim());
  const showGroup = (g: "actions" | "pipelines" | "forms") =>
    activeTab === "all" || activeTab === g;

  const simulateMerge = () => {
    setMerging(true);
    window.setTimeout(() => setMerging(false), 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Pajamas Component Library Header */}
      <header
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: "var(--glp-border)",
        }}
        className="border-b px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-3">
          <GlBreadcrumb
            items={[
              { label: "Pajamas Design System" },
              { label: "@gitlab/ui" },
              { label: isZh ? "原语实验室" : "Primitives", current: true },
            ]}
          />
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex min-w-0 items-center gap-3">
              <TanukiPrismMark className="h-8 w-8" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="glp-display text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                    {isZh ? "GitLab Pajamas 组件原语" : "GitLab Pajamas Primitives"}
                  </h1>
                  <GlBadge status="indigo" label="GlButton · GlLabel · DAG" />
                </div>
                <p style={{ color: "var(--glp-ink-muted)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "Confirm Blue #1F75CB · GitLab Purple #6B4FBB · Tanuki Orange #FC6D26 · Inter + JetBrains Mono"
                    : "Confirm Blue #1F75CB · GitLab Purple #6B4FBB · Tanuki Orange #FC6D26 · GitLab Sans & Mono"}
                </p>
              </div>
            </div>

            <GlTabs
              activeId={activeTab}
              onChange={setActiveTab}
              tabs={[
                { id: "all", label: isZh ? "全部组件" : "All", count: 9 },
                { id: "actions", label: isZh ? "按钮与标签" : "Buttons & Labels", count: 4 },
                { id: "pipelines", label: isZh ? "流水线与提示" : "Pipelines & Alerts", count: 3 },
                { id: "forms", label: isZh ? "表单与排印" : "Forms & Type", count: 2 },
              ]}
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Official Pajamas Color Swatch Bar */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {PAJAMAS_SWATCHES.map((sw) => (
            <div
              key={sw.hex}
              style={{
                backgroundColor: sw.hex,
                color: sw.fg,
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="flex flex-col justify-between border px-3 py-2"
            >
              <span className="truncate text-[11px] font-semibold">{sw.name}</span>
              <span className="glp-mono mt-1 text-[10px] opacity-90">{sw.hex}</span>
            </div>
          ))}
        </div>

        {/* Section 1: GlButton, GlBadge, GlLabel (Scoped) & GlWeightBadge */}
        {showGroup("actions") ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <GlCard
              header={isZh ? "GlButton 按钮变体与状态" : "GlButton Variants & States"}
              actions={<GlWeightBadge weight={5} />}
              className="lg:col-span-7"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <GlButton variant="confirm" loading={merging} onClick={simulateMerge}>
                  <GlpIcon icon={GitMerge} size="xs" />
                  <span>{isZh ? "合并请求" : "Merge"}</span>
                </GlButton>
                <GlButton variant="indigo">
                  <GlpIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "批准变更" : "Approve"}</span>
                </GlButton>
                <GlButton variant="default">
                  <GlpIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "重试失败任务" : "Retry failed"}</span>
                </GlButton>
                <GlButton variant="dashed">
                  <GlpIcon icon={Play} size="xs" />
                  <span>{isZh ? "手动触发部署" : "Play manual job"}</span>
                </GlButton>
                <GlButton variant="danger" size="sm">
                  <span>{isZh ? "撤销令牌" : "Revoke"}</span>
                </GlButton>
                <GlButton variant="default" size="sm" disabled>
                  <span>{isZh ? "已禁用" : "Disabled"}</span>
                </GlButton>
              </div>

              <div
                style={{ borderColor: "var(--glp-border)" }}
                className="space-y-2.5 border-t pt-3.5"
              >
                <div
                  style={{ color: "var(--glp-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  GlBadge &amp; GlLabel (Scoped Labels)
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <GlBadge status="passed" label={isZh ? "已通过 Passed" : "Passed"} />
                  <GlBadge status="running" label={isZh ? "运行中 Running" : "Running"} />
                  <GlBadge status="failed" label={isZh ? "失败 Failed" : "Failed"} />
                  <GlBadge status="manual" label={isZh ? "手动 Manual" : "Manual"} />
                  <GlBadge status="warning" label={isZh ? "警告 Warning" : "Warning"} />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <GlLabel scope="workflow" value="in-review" tone="indigo" />
                  <GlLabel scope="priority" value="p1" tone="orange" />
                  <GlLabel scope="security" value="sast-clean" tone="passed" />
                  <GlLabel scope="env" value="staging-eu" tone="blue" />
                  <GlWeightBadge weight={3} />
                  <GlWeightBadge weight={8} />
                </div>
              </div>
            </GlCard>

            {/* GlPipelineMiniGraph Inspector */}
            <GlCard
              header="GlPipelineMiniGraph"
              actions={<GlBadge status={selectedStage.status} compact />}
              className="lg:col-span-5"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              <div className="overflow-x-auto py-1">
                <GlPipelineMiniGraph
                  stages={DEMO_STAGES}
                  selectedId={selectedStage.id}
                  onSelect={setSelectedStage}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--glp-bg-code)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="glp-panel-in space-y-1.5 border p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span style={{ color: "var(--glp-indigo-ink)" }} className="glp-mono">
                    {selectedStage.job}
                  </span>
                  <span
                    style={{ color: "var(--glp-ink-muted)" }}
                    className="glp-mono glp-tabular text-[11px]"
                  >
                    {selectedStage.duration}
                  </span>
                </div>
                <p style={{ color: "var(--glp-ink-secondary)" }} className="text-[11px]">
                  {isZh
                    ? `点击上方任意圆形阶段节点切换检视；当前聚焦「${selectedStage.name}」。`
                    : `Select any stage circle above to inspect job execution metadata; active stage "${selectedStage.name}".`}
                </p>
              </div>
            </GlCard>
          </div>
        ) : null}

        {/* Section 2: GlAlert Variants */}
        {showGroup("pipelines") ? (
          <GlCard
            header={isZh ? "GlAlert 语义告警条" : "GlAlert Semantic Banners"}
            actions={
              !showTipAlert ? (
                <GlButton variant="default" size="sm" onClick={() => setShowTipAlert(true)}>
                  {isZh ? "恢复提示" : "Restore Alert"}
                </GlButton>
              ) : null
            }
            bodyClassName="grid gap-3 p-4 sm:grid-cols-2"
          >
            <GlAlert
              variant="success"
              title={isZh ? "流水线 #904218 全部通过" : "Pipeline #904218 Passed"}
            >
              {isZh
                ? "所有单元测试、SAST 静态扫描与容器镜像签名校验已完成，满足合入 main 条件。"
                : "All unit suites, SAST security gates, and container signatures passed for main."}
            </GlAlert>
            <GlAlert variant="info" title={isZh ? "合并队列已启用自动变基" : "Merge Train Enabled"}>
              {isZh
                ? "批准后将自动加入 Merge Train 依次验证集成构建。"
                : "Approved merge requests automatically enqueue on the project Merge Train."}
            </GlAlert>
            <GlAlert
              variant="warning"
              title={isZh ? "检测到 1 项低危依赖告警" : "1 Low Dependency Advisory"}
            >
              {isZh
                ? "go.mod 中 golang.org/x/net 建议升级至 v0.31.0 以消除潜在协议解析警告。"
                : "Upgrade golang.org/x/net in go.mod to v0.31.0 to clear dependency advisory."}
            </GlAlert>
            {showTipAlert ? (
              <GlAlert
                variant="danger"
                title={isZh ? "容器构建阶段失败 (exit 1)" : "Package Job Failed (exit 1)"}
                onDismiss={() => setShowTipAlert(false)}
              >
                {isZh
                  ? "kaniko:build-oci 镜像推送因私有仓库凭据过期中止，请轮换 Deploy Token。"
                  : "kaniko:build-oci push aborted due to expired registry deploy token."}
              </GlAlert>
            ) : null}
          </GlCard>
        ) : null}

        {/* Section 3: GlFormInput, GlToggle, Skeleton & Typography Specimen */}
        {showGroup("forms") ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <GlCard
              header={isZh ? "GlFormInput 校验与 GlToggle 开关" : "GlFormInput & GlToggle"}
              actions={
                <GlButton variant="default" size="sm" onClick={() => setShowSkeleton((v) => !v)}>
                  {showSkeleton
                    ? isZh
                      ? "显示表单"
                      : "Show Controls"
                    : isZh
                      ? "预览骨架"
                      : "Skeleton"}
                </GlButton>
              }
              className="lg:col-span-6"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              {showSkeleton ? (
                <div className="space-y-3">
                  <GlSkeleton className="h-4 w-1/3" />
                  <GlSkeleton className="h-9 w-full" />
                  <GlSkeleton className="h-4 w-1/2" />
                  <GlSkeleton className="h-9 w-full" />
                </div>
              ) : (
                <>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <GlFormInput
                      id="glp-lab-tags"
                      mono
                      label={isZh ? "Runner 调度标签" : "Runner Job Tags"}
                      value={runnerTag}
                      onChange={(e) => setRunnerTag(e.target.value)}
                      hint={
                        isZh
                          ? "小写字母、数字、短横线与逗号"
                          : "Lowercase slugs separated by commas"
                      }
                      error={
                        tagInvalid
                          ? isZh
                            ? "标签仅允许小写字母、数字、短横线与英文逗号。"
                            : "Tags may only contain lowercase letters, digits, hyphens, and commas."
                          : null
                      }
                    />
                    <GlFormInput
                      id="glp-lab-branch"
                      mono
                      label={isZh ? "受保护分支匹配模式" : "Protected Branch Wildcard"}
                      value={branchPattern}
                      onChange={(e) => setBranchPattern(e.target.value)}
                      hint="main · release/* · hotfix/*"
                    />
                  </div>
                  <div
                    style={{ borderColor: "var(--glp-border)" }}
                    className="space-y-3 border-t pt-3.5"
                  >
                    <GlToggle
                      checked={protectMain}
                      onChange={setProtectMain}
                      ariaLabel="Require Code Owner approvals"
                      label={isZh ? "强制 Code Owners 审批门禁" : "Require Code Owner approvals"}
                      description={
                        isZh
                          ? "命中 CODEOWNERS 规则的路径需要至少 2 名 Maintainer 批准。"
                          : "Paths matched by CODEOWNERS require at least 2 Maintainer approvals."
                      }
                    />
                    <GlToggle
                      checked={autoCancel}
                      onChange={setAutoCancel}
                      ariaLabel="Auto-cancel redundant pipelines"
                      label={isZh ? "自动取消过时冗余流水线" : "Auto-cancel redundant pipelines"}
                      description={
                        isZh
                          ? "同一 MR 收到新提交时立即释放旧构建 Runner 资源。"
                          : "Free runner slots immediately when newer commits push to the same MR."
                      }
                    />
                  </div>
                </>
              )}
            </GlCard>

            <GlCard
              header={
                isZh ? "GitLab Sans 与 GitLab Mono 排印标本" : "Typography & CI YAML Specimen"
              }
              className="lg:col-span-6"
              bodyClassName="space-y-3.5 p-4 sm:p-5"
            >
              <div className="space-y-1.5">
                <div className="glp-display text-xl font-bold tracking-[-0.025em]">
                  {isZh
                    ? "单一平台贯通 DevSecOps 全生命周期"
                    : "One platform for the entire DevSecOps lifecycle"}
                </div>
                <p
                  style={{ color: "var(--glp-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "GitLab Sans（Inter）保障高密度 Merge Request、SAST 安全卡片与分支矩阵清晰可读，GitLab Mono（JetBrains Mono）承载配置与 Diff。"
                    : "GitLab Sans (Inter) anchors high-density Merge Request widgets and security cards, while GitLab Mono (JetBrains Mono) keeps YAML and code diffs razor-sharp."}
                </p>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--glp-bg-code)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                  color: "var(--glp-ink)",
                  fontFamily: "var(--glp-font-mono)",
                }}
                className="overflow-x-auto border p-3 text-[11px] leading-relaxed"
              >{`stages: [lint, test, sast, package, deploy]

sast_scan:
  stage: sast
  image: registry.gitlab.example/sec/semgrep:4.2
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"`}</pre>
            </GlCard>
          </div>
        ) : null}
      </div>
    </div>
  );
}
