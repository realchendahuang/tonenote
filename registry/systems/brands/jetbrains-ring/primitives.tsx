import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  GitBranch,
  Info,
  Layers,
  Play,
  RefreshCw,
  Search,
  ShieldAlert,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Forgeline DevSuite nested-ring emblem (zero JetBrains trademarks).
 */
export function ForgelineMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="6"
        fill="var(--jbr-surface-elevated)"
        stroke="var(--jbr-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="14"
        cy="14"
        r="7.5"
        stroke="var(--jbr-brand-cobalt)"
        strokeWidth="1.8"
        strokeDasharray="34 10"
      />
      <rect
        x="10.25"
        y="10.25"
        width="7.5"
        height="7.5"
        rx="1.8"
        fill="var(--jbr-primary-soft)"
        stroke="var(--jbr-primary-ink)"
        strokeWidth="1.4"
      />
      <circle cx="14" cy="14" r="1.6" fill="var(--jbr-primary-ink)" />
    </svg>
  );
}

export type JbrIconSize = "xs" | "sm" | "md" | "lg";

const JBR_ICON_SPECS: Record<JbrIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.8 },
  sm: { px: 14, stroke: 1.65 },
  md: { px: 16, stroke: 1.65 },
  lg: { px: 20, stroke: 1.55 },
};

export function JbrIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: JbrIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = JBR_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function JbrSpinner({ size = 13, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`jbr-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function JbrSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--jbr-radius-xs)" }}
      className={`jbr-skeleton ${className}`}
    />
  );
}

export type JbrTone = "default" | "primary" | "success" | "warning" | "danger" | "purple";

export interface JbrButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  active?: boolean;
}

export function JbrButton({
  variant = "default",
  size = "md",
  loading = false,
  active = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: JbrButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = Boolean(disabled || loading);

  const heightVal =
    size === "sm"
      ? "var(--jbr-control-h-sm)"
      : size === "lg"
        ? "var(--jbr-control-h-lg)"
        : "var(--jbr-control-h)";

  const paddingClass =
    size === "sm"
      ? "px-2 text-[11px] gap-1"
      : size === "lg"
        ? "px-3.5 text-[13px] gap-2"
        : "px-2.5 text-[12px] gap-1.5";

  let bg = "var(--jbr-surface-elevated)";
  let fg = "var(--jbr-ink)";
  let border = active ? "var(--jbr-border-focus)" : "var(--jbr-border-strong)";

  if (variant === "primary") {
    bg = hovered && !isDisabled ? "var(--jbr-primary-hover)" : "var(--jbr-primary)";
    fg = "var(--jbr-ink-on-primary)";
    border = "transparent";
  } else if (variant === "success") {
    bg = hovered && !isDisabled ? "var(--jbr-success-hover)" : "var(--jbr-success)";
    fg = "var(--jbr-ink-on-success)";
    border = "transparent";
  } else if (variant === "warning") {
    bg = hovered && !isDisabled ? "var(--jbr-warning-hover)" : "var(--jbr-warning)";
    fg = "var(--jbr-ink-on-warning)";
    border = "transparent";
  } else if (variant === "danger") {
    bg = hovered && !isDisabled ? "var(--jbr-danger-hover)" : "var(--jbr-danger)";
    fg = "var(--jbr-ink-on-danger)";
    border = "transparent";
  } else if (variant === "ghost") {
    bg = active || (hovered && !isDisabled) ? "var(--jbr-surface-elevated)" : "transparent";
    fg = active ? "var(--jbr-primary-ink)" : "var(--jbr-ink-secondary)";
    border = active ? "var(--jbr-border)" : "transparent";
  } else {
    bg = active
      ? "var(--jbr-primary-soft)"
      : hovered && !isDisabled
        ? "var(--jbr-surface-hover)"
        : "var(--jbr-surface-elevated)";
    fg = active ? "var(--jbr-primary-ink)" : "var(--jbr-ink)";
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVal,
        backgroundColor: bg,
        color: fg,
        borderColor: border,
        borderRadius: "var(--jbr-radius-sm)",
        ...style,
      }}
      className={`jbr-btn-motion jbr-focus-ring inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap select-none ${paddingClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
      {...props}
    >
      {loading ? <JbrSpinner size={size === "sm" ? 11 : 13} /> : null}
      {children}
    </button>
  );
}

export function JbrTag({
  tone = "default",
  dot = false,
  mono = true,
  active = false,
  onClick,
  children,
  className = "",
}: {
  tone?: JbrTone;
  dot?: boolean;
  mono?: boolean;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const palette: Record<JbrTone, { bg: string; fg: string; dot: string; border: string }> = {
    default: {
      bg: "var(--jbr-surface-elevated)",
      fg: "var(--jbr-ink-secondary)",
      dot: "var(--jbr-ink-muted)",
      border: "var(--jbr-border)",
    },
    primary: {
      bg: "var(--jbr-primary-soft)",
      fg: "var(--jbr-primary-ink)",
      dot: "var(--jbr-brand-cobalt)",
      border: "var(--jbr-primary-soft)",
    },
    success: {
      bg: "var(--jbr-success-soft)",
      fg: "var(--jbr-success-ink)",
      dot: "var(--jbr-success)",
      border: "var(--jbr-success-soft)",
    },
    warning: {
      bg: "var(--jbr-warning-soft)",
      fg: "var(--jbr-warning-ink)",
      dot: "var(--jbr-warning)",
      border: "var(--jbr-warning-soft)",
    },
    danger: {
      bg: "var(--jbr-danger-soft)",
      fg: "var(--jbr-danger-ink)",
      dot: "var(--jbr-danger)",
      border: "var(--jbr-danger-soft)",
    },
    purple: {
      bg: "var(--jbr-purple-soft)",
      fg: "var(--jbr-purple-ink)",
      dot: "var(--jbr-purple)",
      border: "var(--jbr-purple-soft)",
    },
  };

  const c = palette[tone];
  const sharedStyle: React.CSSProperties = {
    backgroundColor: c.bg,
    color: c.fg,
    borderColor: active ? "var(--jbr-border-focus)" : c.border,
    borderRadius: "var(--jbr-radius-xs)",
    fontFamily: mono ? "var(--jbr-font-mono)" : "var(--jbr-font-sans)",
  };

  const inner = (
    <>
      {dot ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: c.dot }}
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      <span className="truncate">{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        style={sharedStyle}
        className={`jbr-btn-motion jbr-focus-ring jbr-tabular inline-flex h-[22px] max-w-full cursor-pointer items-center gap-1.5 border px-1.5 text-[11px] font-medium ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <span
      style={sharedStyle}
      className={`jbr-tabular inline-flex h-[22px] max-w-full items-center gap-1.5 border px-1.5 text-[11px] font-medium ${className}`}
    >
      {inner}
    </span>
  );
}

export function JbrIsland({
  title,
  subtitle,
  headerRight,
  activeAccent = false,
  className = "",
  bodyClassName = "p-3.5",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  activeAccent?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--jbr-surface)",
        borderColor: activeAccent ? "var(--jbr-brand-cobalt)" : "var(--jbr-border)",
        borderRadius: "var(--jbr-radius-lg)",
        boxShadow: "var(--jbr-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {title || headerRight ? (
        <header
          style={{ borderColor: "var(--jbr-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
        >
          <div className="min-w-0">
            {title ? (
              <h3
                style={{ color: "var(--jbr-ink)" }}
                className="truncate text-[13px] font-semibold tracking-[-0.01em]"
              >
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p style={{ color: "var(--jbr-ink-muted)" }} className="mt-0.5 text-[11px]">
                {subtitle}
              </p>
            ) : null}
          </div>
          {headerRight ? (
            <div className="flex shrink-0 items-center gap-1.5">{headerRight}</div>
          ) : null}
        </header>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function JbrAlert({
  tone = "primary",
  title,
  children,
  action,
  className = "",
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  const toneMap = {
    primary: {
      bg: "var(--jbr-primary-soft)",
      fg: "var(--jbr-primary-ink)",
      stripe: "var(--jbr-brand-cobalt)",
      icon: Info,
    },
    success: {
      bg: "var(--jbr-success-soft)",
      fg: "var(--jbr-success-ink)",
      stripe: "var(--jbr-success)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--jbr-warning-soft)",
      fg: "var(--jbr-warning-ink)",
      stripe: "var(--jbr-warning)",
      icon: AlertTriangle,
    },
    danger: {
      bg: "var(--jbr-danger-soft)",
      fg: "var(--jbr-danger-ink)",
      stripe: "var(--jbr-danger)",
      icon: ShieldAlert,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: toneMap.bg,
        borderColor: "var(--jbr-border)",
        borderLeftColor: toneMap.stripe,
        borderRadius: "var(--jbr-radius-md)",
      }}
      className={`flex flex-wrap items-start justify-between gap-2.5 border border-l-[3px] px-3 py-2.5 ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <span style={{ color: toneMap.fg }} className="mt-0.5 shrink-0">
          <JbrIcon icon={toneMap.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: toneMap.fg }} className="text-[12px] font-semibold">
            {title}
          </div>
          <div
            style={{ color: "var(--jbr-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function JbrSegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string; badge?: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--jbr-surface-inset)",
        borderColor: "var(--jbr-border)",
        borderRadius: "var(--jbr-radius-sm)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 border p-0.5"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            style={{
              height: "var(--jbr-control-h-sm)",
              backgroundColor: selected ? "var(--jbr-surface-elevated)" : "transparent",
              color: selected ? "var(--jbr-ink)" : "var(--jbr-ink-muted)",
              borderColor: selected ? "var(--jbr-border-strong)" : "transparent",
              borderRadius: "var(--jbr-radius-xs)",
            }}
            className="jbr-btn-motion jbr-focus-ring inline-flex cursor-pointer items-center gap-1.5 border px-2 text-[11px] font-medium whitespace-nowrap"
          >
            <span>{opt.label}</span>
            {opt.badge ? (
              <span
                style={{
                  color: selected ? "var(--jbr-primary-ink)" : "var(--jbr-ink-muted)",
                  fontFamily: "var(--jbr-font-mono)",
                }}
                className="jbr-tabular text-[10px]"
              >
                {opt.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export interface JbrQueryToken {
  key: string;
  value: string;
}

export function JbrQueryBar({
  tokens,
  value,
  onChange,
  onRemoveToken,
  onClear,
  onSubmit,
  placeholder,
  submitLabel,
  loading = false,
}: {
  tokens: JbrQueryToken[];
  value: string;
  onChange: (next: string) => void;
  onRemoveToken?: (index: number) => void;
  onClear?: () => void;
  onSubmit?: () => void;
  placeholder: string;
  submitLabel: string;
  loading?: boolean;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <div
        style={{
          minHeight: "var(--jbr-control-h-lg)",
          backgroundColor: "var(--jbr-surface-inset)",
          borderColor: "var(--jbr-border-strong)",
          borderRadius: "var(--jbr-radius-sm)",
        }}
        className="jbr-input-shell flex min-w-0 flex-1 flex-wrap items-center gap-1.5 border px-2 py-1"
      >
        <span style={{ color: "var(--jbr-ink-muted)" }} className="shrink-0">
          <JbrIcon icon={Search} size="sm" />
        </span>

        {tokens.map((tok, idx) => (
          <span
            key={`${tok.key}-${tok.value}-${idx}`}
            style={{
              backgroundColor: "var(--jbr-primary-soft)",
              color: "var(--jbr-primary-ink)",
              borderRadius: "var(--jbr-radius-xs)",
              fontFamily: "var(--jbr-font-mono)",
            }}
            className="inline-flex h-[20px] max-w-full items-center gap-1 px-1.5 text-[11px] font-medium"
          >
            <span style={{ color: "var(--jbr-ink-muted)" }}>{tok.key}:</span>
            <span className="truncate">{tok.value}</span>
            {onRemoveToken ? (
              <button
                type="button"
                onClick={() => onRemoveToken(idx)}
                aria-label={`Remove ${tok.key}:${tok.value}`}
                style={{ color: "var(--jbr-primary-ink)" }}
                className="jbr-focus-ring ml-0.5 inline-flex cursor-pointer items-center rounded-[2px] hover:opacity-80"
              >
                <JbrIcon icon={X} size="xs" />
              </button>
            ) : null}
          </span>
        ))}

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            color: "var(--jbr-ink)",
            fontFamily: "var(--jbr-font-mono)",
          }}
          className="min-w-[120px] flex-1 bg-transparent text-[12px] outline-none placeholder:opacity-60"
        />

        {(value || tokens.length > 0) && onClear ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear query"
            style={{ color: "var(--jbr-ink-muted)" }}
            className="jbr-focus-ring inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[3px] hover:opacity-80"
          >
            <JbrIcon icon={X} size="xs" />
          </button>
        ) : null}
      </div>

      <JbrButton type="submit" variant="primary" size="lg" loading={loading}>
        {submitLabel}
      </JbrButton>
    </form>
  );
}

export function JbrInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
  id,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
  id?: string;
}) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-err`;

  return (
    <div className="space-y-1">
      <label
        htmlFor={fieldId}
        style={{ color: "var(--jbr-ink-secondary)" }}
        className="block text-[12px] font-medium"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--jbr-control-h-lg)",
          backgroundColor: "var(--jbr-surface-inset)",
          borderColor: error ? "var(--jbr-danger)" : "var(--jbr-border-strong)",
          borderRadius: "var(--jbr-radius-sm)",
        }}
        className={`jbr-input-shell flex items-center border px-2.5 ${error ? "jbr-input-error" : ""}`}
      >
        <input
          id={fieldId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--jbr-ink)",
            fontFamily: mono ? "var(--jbr-font-mono)" : "var(--jbr-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-[12px] outline-none placeholder:opacity-60"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--jbr-danger-ink)" }}
          className="text-[11px] font-medium"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--jbr-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function JbrSwitch({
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
    <div className="flex items-start justify-between gap-3 py-1">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--jbr-ink)" }} className="text-[12px] font-medium">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--jbr-ink-muted)" }}
            className="mt-0.5 text-[11px] leading-relaxed"
          >
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--jbr-primary)" : "var(--jbr-surface-elevated)",
          borderColor: checked ? "var(--jbr-primary)" : "var(--jbr-border-strong)",
          borderRadius: "var(--jbr-radius-pill)",
        }}
        className="jbr-btn-motion jbr-focus-ring relative mt-0.5 inline-flex h-[18px] w-[32px] shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--jbr-ink-on-primary)" : "var(--jbr-ink-secondary)",
            transform: checked ? "translateX(14px)" : "translateX(0px)",
          }}
          className="jbr-btn-motion inline-block h-[12px] w-[12px] rounded-full"
        />
      </button>
    </div>
  );
}

export default function JetBrainsRingPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sizeMode, setSizeMode] = React.useState<"sm" | "md" | "lg">("md");
  const [runningBuild, setRunningBuild] = React.useState(false);
  const [queryTokens, setQueryTokens] = React.useState<JbrQueryToken[]>([
    { key: "project", value: "CORE" },
    { key: "state", value: "Open" },
  ]);
  const [queryText, setQueryText] = React.useState("subsystem: Compiler");
  const [branchInput, setBranchInput] = React.useState("release/26.2");
  const [branchError, setBranchError] = React.useState<string | undefined>(undefined);
  const [strictChecks, setStrictChecks] = React.useState(true);
  const [activeTone, setActiveTone] = React.useState<JbrTone>("primary");

  const handleBranchChange = (next: string) => {
    setBranchInput(next);
    if (!next.trim()) {
      setBranchError(isZh ? "分支引用不能为空。" : "Branch ref cannot be empty.");
    } else if (!/^[a-z0-9._/-]+$/i.test(next)) {
      setBranchError(
        isZh
          ? "分支名仅允许字母、数字、点、斜杠与连字符。"
          : "Use only letters, digits, '.', '/', '-', or '_' in Git refs."
      );
    } else {
      setBranchError(undefined);
    }
  };

  const triggerRun = () => {
    setRunningBuild(true);
    window.setTimeout(() => setRunningBuild(false), 900);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--jbr-bg)",
        color: "var(--jbr-ink)",
        fontFamily: "var(--jbr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Compact Islands Header */}
        <div
          style={{
            backgroundColor: "var(--jbr-surface)",
            borderColor: "var(--jbr-border)",
            borderRadius: "var(--jbr-radius-lg)",
            boxShadow: "var(--jbr-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <ForgelineMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-[15px] font-semibold tracking-[-0.015em]">
                  {isZh ? "Forgeline · Ring UI 原语实验室" : "Forgeline · Ring UI Primitives Lab"}
                </h2>
                <JbrTag tone="primary" dot>
                  --jbr-* · 28px IDE
                </JbrTag>
              </div>
              <p style={{ color: "var(--jbr-ink-muted)" }} className="mt-0.5 text-[12px]">
                {isZh
                  ? "IntelliJ Islands 深浅分层、24/28/32px 紧凑工具栏、Query Assist 语法输入槽与双极 AA 状态原语。"
                  : "IntelliJ Islands surfaces, 24/28/32px compact IDE controls, Query Assist syntax bar, and dual-polarity AA primitives."}
              </p>
            </div>
          </div>

          <JbrSegmentedTabs
            ariaLabel={isZh ? "控件高度" : "Control size"}
            value={sizeMode}
            onChange={setSizeMode}
            options={[
              { value: "sm", label: "24px SM" },
              { value: "md", label: "28px MD" },
              { value: "lg", label: "32px LG" },
            ]}
          />
        </div>

        <div className="grid gap-3 lg:grid-cols-12">
          {/* 1. Compact Buttons & Semantic Tags */}
          <JbrIsland
            title={
              isZh
                ? "1. 28px–32px 工具栏按钮与构建标签"
                : "1. 28px–32px Toolbar Buttons & Build Tags"
            }
            subtitle={
              isZh
                ? "点击“触发构建”检验 loading 态；点击下方语义徽章切换选中过滤。"
                : "Click Trigger Build to inspect loading state; click status tags to toggle filter focus."
            }
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-3.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <JbrButton
                variant="primary"
                size={sizeMode}
                loading={runningBuild}
                onClick={triggerRun}
              >
                {!runningBuild ? <JbrIcon icon={Play} size="sm" /> : null}
                {isZh ? "触发构建 #4812" : "Run Build #4812"}
              </JbrButton>
              <JbrButton variant="default" size={sizeMode}>
                <JbrIcon icon={RefreshCw} size="sm" />
                {isZh ? "同步 VCS" : "Sync VCS"}
              </JbrButton>
              <JbrButton variant="success" size={sizeMode}>
                {isZh ? "合并 PR" : "Merge PR"}
              </JbrButton>
              <JbrButton variant="warning" size={sizeMode}>
                {isZh ? "标记不稳定" : "Mark Flaky"}
              </JbrButton>
              <JbrButton variant="danger" size={sizeMode}>
                {isZh ? "中止队列" : "Cancel Queue"}
              </JbrButton>
              <JbrButton variant="ghost" size={sizeMode}>
                {isZh ? "仅看日志" : "Raw Log"}
              </JbrButton>
              <JbrButton variant="default" size={sizeMode} disabled>
                {isZh ? "已锁定" : "Locked"}
              </JbrButton>
            </div>

            <div style={{ borderColor: "var(--jbr-divider)" }} className="space-y-2 border-t pt-3">
              <div
                style={{ color: "var(--jbr-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              >
                {isZh
                  ? "可交互语义状态标签 (aria-pressed)"
                  : "Interactive Semantic Tags (aria-pressed)"}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { tone: "primary", label: "CORE-2418 · Running" },
                    { tone: "success", label: "PASS · 1,428/1,428" },
                    { tone: "warning", label: "QUEUE · 2 Agents" },
                    { tone: "danger", label: "EXIT 137 · OOM" },
                    { tone: "purple", label: "release/26.2" },
                    { tone: "default", label: "sha:9a4c1ef" },
                  ] as const
                ).map((item) => (
                  <JbrTag
                    key={item.tone}
                    tone={item.tone}
                    dot
                    active={activeTone === item.tone}
                    onClick={() => setActiveTone(item.tone)}
                  >
                    {item.label}
                  </JbrTag>
                ))}
              </div>
            </div>

            <div style={{ borderColor: "var(--jbr-divider)" }} className="space-y-2 border-t pt-3">
              <div
                style={{ color: "var(--jbr-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              >
                {isZh ? "Query Assist 结构化查询栏" : "Structured Query Assist Bar"}
              </div>
              <JbrQueryBar
                tokens={queryTokens}
                value={queryText}
                onChange={setQueryText}
                onRemoveToken={(idx) => setQueryTokens((prev) => prev.filter((_, i) => i !== idx))}
                onClear={() => {
                  setQueryTokens([]);
                  setQueryText("");
                }}
                onSubmit={triggerRun}
                placeholder={
                  isZh ? "输入字段语法，如 assignee: me" : "Enter query syntax, e.g. assignee: me"
                }
                submitLabel={isZh ? "查询" : "Search"}
                loading={runningBuild}
              />
            </div>
          </JbrIsland>

          {/* 2. Validated Inputs, Switches & Skeleton */}
          <JbrIsland
            title={
              isZh
                ? "2. 内凹校验表单、策略开关与骨架屏"
                : "2. Recessed Validation, Switches & Skeleton"
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3.5 p-3.5"
          >
            <JbrInput
              label={isZh ? "受保护 Git 分支模式" : "Protected Git Branch Ref"}
              value={branchInput}
              onChange={handleBranchChange}
              mono
              error={branchError}
              helperText={
                isZh
                  ? "尝试输入空格或 @ 字符以触发实时 AA 错误校验。"
                  : "Type a space or '@' symbol to trigger live AA validation."
              }
            />

            <div style={{ borderColor: "var(--jbr-divider)" }} className="border-t pt-2.5">
              <JbrSwitch
                checked={strictChecks}
                onChange={setStrictChecks}
                label={isZh ? "强制构建全绿后才允许合并" : "Require Green Pipeline Before Merge"}
                description={
                  isZh
                    ? "当任意下游编译或单测阶段失败时自动阻断合并按钮。"
                    : "Block merge commits whenever Compile or Unit QA stages exit non-zero."
                }
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <div
                style={{ color: "var(--jbr-ink-muted)" }}
                className="text-[10px] font-semibold uppercase tracking-[0.06em]"
              >
                {isZh ? "岛屿面板骨架屏" : "Island Hydration Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <JbrSkeleton className="h-5" />
                <JbrSkeleton className="h-5" />
                <JbrSkeleton className="h-5" />
              </div>
            </div>
          </JbrIsland>

          {/* 3. Operational Alerts */}
          <JbrIsland
            title={isZh ? "3. 四态构建与追踪提示横幅" : "3. Four-Tone Build & Issue Alerts"}
            className="lg:col-span-7"
            bodyClassName="grid gap-2.5 p-3.5 sm:grid-cols-2"
          >
            <JbrAlert tone="primary" title={isZh ? "增量索引已热身" : "Incremental Index Warmed"}>
              {isZh
                ? "项目 CORE 的 18,420 个语法符号已完成增量缓存，查询延迟 11ms。"
                : "18,420 project symbols cached for CORE; Query Assist latency 11ms."}
            </JbrAlert>
            <JbrAlert tone="success" title={isZh ? "发布产物签名通过" : "Release Artifacts Signed"}>
              {isZh
                ? "SHA-256 校验与 GPG 签名已写入 release/26.2 清单。"
                : "SHA-256 digests and GPG signatures attested for release/26.2."}
            </JbrAlert>
            <JbrAlert
              tone="warning"
              title={isZh ? "检测到 2 个不稳定单测" : "2 Flaky Tests Quarantined"}
            >
              {isZh
                ? "SocketPoolTest 在 macOS-arm64 上偶发超时，已自动隔离重跑。"
                : "SocketPoolTest timed out intermittently on macOS-arm64; muted with retry."}
            </JbrAlert>
            <JbrAlert
              tone="danger"
              title={isZh ? "静态检查发现内存泄漏" : "Static Inspection Failed"}
            >
              {isZh
                ? "KernelCache.kt:142 存在未关闭文件句柄，已阻断制品推送。"
                : "Unclosed stream in KernelCache.kt:142 blocked artifact promotion."}
            </JbrAlert>
          </JbrIsland>

          {/* 4. Islands Surface Ladder & Icon Cadence */}
          <JbrIsland
            title={
              isZh ? "4. Islands 表面层级与图标刻度" : "4. Islands Surface Ladder & Icon Scale"
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-3.5"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Inset Well", token: "--jbr-surface-inset", hex: "#18191c / #f0f1f4" },
                { name: "Canvas", token: "--jbr-bg", hex: "#1e1f22 / #f7f8fa" },
                { name: "Island", token: "--jbr-surface", hex: "#2b2d30 / #ffffff" },
                { name: "Elevated", token: "--jbr-surface-elevated", hex: "#393b40 / #ebecf0" },
              ].map((step) => (
                <div
                  key={step.name}
                  style={{
                    backgroundColor: `var(${step.token})`,
                    borderColor: "var(--jbr-border)",
                    borderRadius: "var(--jbr-radius-sm)",
                  }}
                  className="border p-2"
                >
                  <div className="text-[12px] font-semibold">{step.name}</div>
                  <div
                    style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                    className="truncate text-[10px]"
                  >
                    {step.hex}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--jbr-surface-code)",
                borderColor: "var(--jbr-border)",
                borderRadius: "var(--jbr-radius-sm)",
              }}
              className="flex items-center justify-between border px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <JbrIcon icon={GitBranch} size="xs" />
                <JbrIcon icon={Terminal} size="sm" />
                <JbrIcon icon={Code2} size="md" />
                <JbrIcon icon={Layers} size="lg" />
              </div>
              <span
                style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                className="text-[10px]"
              >
                1.65px · 28px H
              </span>
            </div>
          </JbrIsland>
        </div>
      </div>
    </div>
  );
}
