import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Info,
  Layers,
  Play,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Aegis Ontology Workbench emblem (zero Palantir trademarks).
 */
export function AegisFacetMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="4"
        fill="var(--blp-surface-elevated)"
        stroke="var(--blp-border-strong)"
        strokeWidth="1.2"
      />
      <polygon
        points="14,5 22,9.5 22,18.5 14,23 6,18.5 6,9.5"
        fill="var(--blp-primary-soft)"
        stroke="var(--blp-primary-ink)"
        strokeWidth="1.35"
      />
      <line x1="14" y1="5" x2="14" y2="14" stroke="var(--blp-primary-ink)" strokeWidth="1.2" />
      <line x1="22" y1="18.5" x2="14" y2="14" stroke="var(--blp-primary-ink)" strokeWidth="1.2" />
      <line x1="6" y1="18.5" x2="14" y2="14" stroke="var(--blp-primary-ink)" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="2.2" fill="var(--blp-primary)" />
    </svg>
  );
}

export type BlpIconSize = "xs" | "sm" | "md" | "lg";

const BLP_ICON_SPECS: Record<BlpIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.85 },
  sm: { px: 14, stroke: 1.7 },
  md: { px: 16, stroke: 1.7 },
  lg: { px: 20, stroke: 1.6 },
};

export function BlpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BlpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BLP_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function BlpSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`blp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function BlpSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--blp-radius-xs)" }}
      className={`blp-skeleton ${className}`}
    />
  );
}

export type BlpIntent = "default" | "primary" | "success" | "warning" | "danger" | "indigo";

export interface BlpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  intent?: "default" | "primary" | "success" | "warning" | "danger" | "minimal";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  active?: boolean;
}

export function BlpButton({
  intent = "default",
  size = "md",
  loading = false,
  active = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: BlpButtonProps) {
  const heightStyle =
    size === "sm"
      ? "var(--blp-control-h-sm)"
      : size === "lg"
        ? "var(--blp-control-h-lg)"
        : "var(--blp-control-h)";

  const padClass =
    size === "sm"
      ? "px-2 text-[11px] gap-1"
      : size === "lg"
        ? "px-4 text-sm gap-2"
        : "px-2.5 text-xs gap-1.5";

  const intentStyles: Record<NonNullable<BlpButtonProps["intent"]>, React.CSSProperties> = {
    default: {
      backgroundColor: active ? "var(--blp-surface-hover)" : "var(--blp-surface-elevated)",
      color: "var(--blp-ink)",
      border: "1px solid var(--blp-border)",
      boxShadow: active ? "var(--blp-shadow-inset)" : "var(--blp-shadow-bevel)",
    },
    primary: {
      backgroundColor: active ? "var(--blp-primary-hover)" : "var(--blp-primary)",
      color: "var(--blp-ink-on-primary)",
      border: "1px solid transparent",
      boxShadow: "var(--blp-shadow-bevel)",
    },
    success: {
      backgroundColor: active ? "var(--blp-success-hover)" : "var(--blp-success)",
      color: "var(--blp-ink-on-success)",
      border: "1px solid transparent",
      boxShadow: "var(--blp-shadow-bevel)",
    },
    warning: {
      backgroundColor: active ? "var(--blp-warning-hover)" : "var(--blp-warning)",
      color: "var(--blp-ink-on-warning)",
      border: "1px solid transparent",
      boxShadow: "var(--blp-shadow-bevel)",
    },
    danger: {
      backgroundColor: active ? "var(--blp-danger-hover)" : "var(--blp-danger)",
      color: "var(--blp-ink-on-danger)",
      border: "1px solid transparent",
      boxShadow: "var(--blp-shadow-bevel)",
    },
    minimal: {
      backgroundColor: active ? "var(--blp-surface-hover)" : "transparent",
      color: active ? "var(--blp-ink)" : "var(--blp-ink-secondary)",
      border: "1px solid transparent",
      boxShadow: "none",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        height: heightStyle,
        borderRadius: "var(--blp-radius-sm)",
        ...intentStyles[intent],
        ...style,
      }}
      className={`blp-btn-motion blp-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 ${padClass} ${className}`}
      {...props}
    >
      {loading && <BlpSpinner size={12} />}
      {children}
    </button>
  );
}

export function BlpTag({
  intent = "default",
  mono = true,
  dot = false,
  interactive = false,
  selected = false,
  onClick,
  children,
  className = "",
}: {
  intent?: BlpIntent;
  mono?: boolean;
  dot?: boolean;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<BlpIntent, { bg: string; fg: string; dotColor: string; border: string }> = {
    default: {
      bg: "var(--blp-surface-elevated)",
      fg: "var(--blp-ink-secondary)",
      dotColor: "var(--blp-ink-muted)",
      border: "var(--blp-border)",
    },
    primary: {
      bg: "var(--blp-primary-soft)",
      fg: "var(--blp-primary-ink)",
      dotColor: "var(--blp-primary)",
      border: "var(--blp-primary-soft)",
    },
    success: {
      bg: "var(--blp-success-soft)",
      fg: "var(--blp-success-ink)",
      dotColor: "var(--blp-success)",
      border: "var(--blp-success-soft)",
    },
    warning: {
      bg: "var(--blp-warning-soft)",
      fg: "var(--blp-warning-ink)",
      dotColor: "var(--blp-warning)",
      border: "var(--blp-warning-soft)",
    },
    danger: {
      bg: "var(--blp-danger-soft)",
      fg: "var(--blp-danger-ink)",
      dotColor: "var(--blp-danger)",
      border: "var(--blp-danger-soft)",
    },
    indigo: {
      bg: "var(--blp-indigo-soft)",
      fg: "var(--blp-indigo-ink)",
      dotColor: "var(--blp-indigo)",
      border: "var(--blp-indigo-soft)",
    },
  };

  const t = map[intent];
  const baseStyle: React.CSSProperties = {
    backgroundColor: t.bg,
    color: t.fg,
    borderColor: selected ? t.fg : t.border,
    borderRadius: "var(--blp-radius-xs)",
    fontFamily: mono ? "var(--blp-font-mono)" : "var(--blp-font-sans)",
  };

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        style={baseStyle}
        className={`blp-btn-motion blp-focus-ring blp-tabular inline-flex h-[22px] shrink-0 cursor-pointer items-center gap-1.5 border px-1.5 text-[11px] leading-none font-medium ${className}`}
      >
        {dot && (
          <span
            style={{ backgroundColor: t.dotColor, borderRadius: "var(--blp-radius-pill)" }}
            className="h-1.5 w-1.5 shrink-0"
          />
        )}
        {children}
      </button>
    );
  }

  return (
    <span
      style={baseStyle}
      className={`blp-tabular inline-flex h-[22px] shrink-0 items-center gap-1.5 border px-1.5 text-[11px] leading-none font-medium ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: t.dotColor, borderRadius: "var(--blp-radius-pill)" }}
          className="h-1.5 w-1.5 shrink-0"
        />
      )}
      {children}
    </span>
  );
}

export function BlpPanel({
  title,
  subtitle,
  rightElement,
  elevated = false,
  className = "",
  bodyClassName = "p-3.5",
  children,
}: {
  title?: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: elevated ? "var(--blp-surface-elevated)" : "var(--blp-surface)",
        borderColor: "var(--blp-border)",
        borderRadius: "var(--blp-radius-md)",
        boxShadow: elevated ? "var(--blp-shadow-popover)" : "var(--blp-shadow-card)",
      }}
      className={`blp-panel-in min-w-0 border ${className}`}
    >
      {(title || rightElement) && (
        <div
          style={{ borderColor: "var(--blp-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2"
        >
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-[13px] leading-tight font-semibold tracking-[-0.01em]">
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--blp-ink-muted)" }} className="truncate text-[11px]">
                {subtitle}
              </p>
            )}
          </div>
          {rightElement && <div className="flex shrink-0 items-center gap-1.5">{rightElement}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function BlpCallout({
  intent = "primary",
  title,
  children,
  className = "",
}: {
  intent?: "primary" | "success" | "warning" | "danger";
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<
    "primary" | "success" | "warning" | "danger",
    { bg: string; accent: string; fg: string; Icon: typeof Info }
  > = {
    primary: {
      bg: "var(--blp-primary-soft)",
      accent: "var(--blp-primary)",
      fg: "var(--blp-primary-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--blp-success-soft)",
      accent: "var(--blp-success)",
      fg: "var(--blp-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--blp-warning-soft)",
      accent: "var(--blp-warning)",
      fg: "var(--blp-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--blp-danger-soft)",
      accent: "var(--blp-danger)",
      fg: "var(--blp-danger-ink)",
      Icon: ShieldAlert,
    },
  };

  const s = styles[intent];
  return (
    <div
      style={{
        backgroundColor: s.bg,
        borderColor: s.accent,
        borderRadius: "var(--blp-radius-sm)",
      }}
      className={`flex items-start gap-2.5 border-l-[3px] px-3 py-2.5 ${className}`}
    >
      <span style={{ color: s.fg }} className="mt-0.5 shrink-0">
        <BlpIcon icon={s.Icon} size="md" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: s.fg }} className="text-xs font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--blp-ink-secondary)" }} className="text-xs leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function BlpSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--blp-surface-inset)",
        borderColor: "var(--blp-border)",
        borderRadius: "var(--blp-radius-sm)",
        boxShadow: "var(--blp-shadow-inset)",
      }}
      className="inline-flex flex-wrap items-center gap-0.5 border p-0.5"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            style={{
              height: "var(--blp-control-h-sm)",
              borderRadius: "var(--blp-radius-xs)",
              backgroundColor: active ? "var(--blp-surface-elevated)" : "transparent",
              color: active ? "var(--blp-ink)" : "var(--blp-ink-muted)",
              boxShadow: active ? "var(--blp-shadow-bevel)" : "none",
            }}
            className="blp-btn-motion blp-focus-ring cursor-pointer px-2.5 text-[11px] font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export interface BlpInputGroupProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string | null;
  leftIcon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  mono?: boolean;
}

export function BlpInputGroup({
  label,
  helperText,
  error,
  leftIcon,
  mono = false,
  id,
  className = "",
  ...props
}: BlpInputGroupProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--blp-ink-secondary)" }}
          className="block text-xs font-medium"
        >
          {label}
        </label>
      )}
      <div
        style={{
          height: "var(--blp-control-h)",
          backgroundColor: "var(--blp-surface-inset)",
          borderColor: error ? "var(--blp-border-danger)" : "var(--blp-border)",
          borderRadius: "var(--blp-radius-sm)",
        }}
        className={`blp-input-shell blp-inset flex items-center gap-2 border px-2.5 ${
          error ? "blp-input-error" : ""
        }`}
      >
        {leftIcon && (
          <span style={{ color: "var(--blp-ink-muted)" }}>
            <BlpIcon icon={leftIcon} size="sm" />
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--blp-ink)",
            fontFamily: mono ? "var(--blp-font-mono)" : "var(--blp-font-sans)",
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:opacity-60 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--blp-danger-ink)" }}
          className="text-[11px]"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--blp-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function BlpSwitch({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="blp-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] px-1 py-1 text-left disabled:cursor-not-allowed disabled:opacity-45"
    >
      <div className="min-w-0">
        <div className="text-xs font-medium">{label}</div>
        {description && (
          <div style={{ color: "var(--blp-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        )}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--blp-primary)" : "var(--blp-surface-inset)",
          borderColor: checked ? "var(--blp-primary)" : "var(--blp-border-strong)",
          borderRadius: "var(--blp-radius-pill)",
          boxShadow: checked ? "none" : "var(--blp-shadow-inset)",
        }}
        className="blp-btn-motion relative inline-flex h-[18px] w-[32px] shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--blp-ink-on-primary)" : "var(--blp-ink-secondary)",
            borderRadius: "var(--blp-radius-pill)",
            transform: checked ? "translateX(14px)" : "translateX(0)",
          }}
          className="blp-btn-motion h-3 w-3"
        />
      </span>
    </button>
  );
}

export default function PalantirBlueprintPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [densityMode, setDensityMode] = React.useState<"compact" | "standard" | "audit">(
    "standard"
  );
  const [runningSync, setRunningSync] = React.useState(false);
  const [ridValue, setRidValue] = React.useState("rid.aegis.vessel-8841");
  const [ridError, setRidError] = React.useState<string | null>(null);
  const [strictLineage, setStrictLineage] = React.useState(true);
  const [selectedTags, setSelectedTags] = React.useState<string[]>(["TIER-2", "LIVE"]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleValidateRid = (next: string) => {
    setRidValue(next);
    if (!/^rid\.[a-z0-9.-]{4,}$/i.test(next.trim())) {
      setRidError(
        isZh
          ? "本体 RID 必须以 rid. 开头并包含至少 4 位合法字符。"
          : "Ontology RID must start with rid. followed by >= 4 identifier chars."
      );
    } else {
      setRidError(null);
    }
  };

  const triggerSync = () => {
    setRunningSync(true);
    window.setTimeout(() => setRunningSync(false), 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--blp-bg)",
        color: "var(--blp-ink)",
        fontFamily: "var(--blp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Workbench Lab Header */}
        <header
          style={{
            backgroundColor: "var(--blp-surface)",
            borderColor: "var(--blp-border)",
            borderRadius: "var(--blp-radius-md)",
            boxShadow: "var(--blp-shadow-card)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <AegisFacetMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-semibold tracking-[-0.01em]">
                  {isZh
                    ? "Palantir Blueprint · 30px 桌面原语实验室"
                    : "Palantir Blueprint · 30px Desktop Primitives Lab"}
                </h1>
                <BlpTag intent="primary" dot>
                  --blp-*
                </BlpTag>
              </div>
              <p style={{ color: "var(--blp-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "冷岩暗灰分层 · 30px 微斜面控件 · 内凹输入槽 · 四色运营意图"
                  : "Cool slate-dark depth · 30px beveled controls · inset input wells · 4 operational intents"}
              </p>
            </div>
          </div>

          <BlpSegmentedControl
            ariaLabel={isZh ? "视图模式" : "Inspection density"}
            value={densityMode}
            onChange={setDensityMode}
            options={[
              { value: "compact", label: isZh ? "24px 紧缩" : "24px Compact" },
              { value: "standard", label: isZh ? "30px 标准" : "30px Standard" },
              { value: "audit", label: isZh ? "血缘审计" : "Audit View" },
            ]}
          />
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* 1. 30px Beveled Intent Controls */}
          <BlpPanel
            title={isZh ? "1. 30px 微斜面意图按钮与加载态" : "1. 30px Beveled Intent Controls"}
            subtitle={
              isZh
                ? "顶部 1px 高光斜面 + 清晰状态层级"
                : "Subtle 1px top highlight bevel + deterministic press states"
            }
            rightElement={<BlpTag intent="default">{densityMode.toUpperCase()}</BlpTag>}
            className="lg:col-span-7"
            bodyClassName="space-y-3.5 p-3.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <BlpButton intent="default" size={densityMode === "compact" ? "sm" : "md"}>
                <BlpIcon icon={SlidersHorizontal} size="sm" />
                {isZh ? "默认斜面" : "Default Bevel"}
              </BlpButton>
              <BlpButton
                intent="primary"
                size={densityMode === "compact" ? "sm" : "md"}
                loading={runningSync}
                onClick={triggerSync}
              >
                {!runningSync && <BlpIcon icon={Play} size="sm" />}
                {isZh ? "执行本体同步" : "Run Sync"}
              </BlpButton>
              <BlpButton intent="success" size={densityMode === "compact" ? "sm" : "md"}>
                <BlpIcon icon={CheckCircle2} size="sm" />
                {isZh ? "验证签发" : "Verify"}
              </BlpButton>
              <BlpButton intent="warning" size={densityMode === "compact" ? "sm" : "md"}>
                <BlpIcon icon={AlertTriangle} size="sm" />
                {isZh ? "隔离观察" : "Quarantine"}
              </BlpButton>
              <BlpButton intent="danger" size={densityMode === "compact" ? "sm" : "md"}>
                {isZh ? "撤销权限" : "Revoke"}
              </BlpButton>
              <BlpButton intent="minimal" size={densityMode === "compact" ? "sm" : "md"}>
                <BlpIcon icon={RefreshCw} size="sm" />
                {isZh ? "静默" : "Minimal"}
              </BlpButton>
              <BlpButton intent="default" size={densityMode === "compact" ? "sm" : "md"} disabled>
                {isZh ? "已禁用" : "Disabled"}
              </BlpButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-divider)",
                borderRadius: "var(--blp-radius-sm)",
              }}
              className="space-y-2 border p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--blp-ink-muted)" }} className="text-[11px] font-medium">
                  {isZh ? "可交互等宽实体标签（点击筛选）" : "Interactive Monospace Entity Tags"}
                </span>
                <span
                  style={{ color: "var(--blp-ink-muted)", fontFamily: "var(--blp-font-mono)" }}
                  className="blp-tabular text-[10px]"
                >
                  {selectedTags.length} {isZh ? "已激活" : "active"}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { label: "TIER-2", intent: "primary" },
                    { label: "LIVE", intent: "success" },
                    { label: "DRIFT-04", intent: "warning" },
                    { label: "RESTRICTED", intent: "danger" },
                    { label: "FUSION-ML", intent: "indigo" },
                  ] as const
                ).map((item) => (
                  <BlpTag
                    key={item.label}
                    intent={item.intent}
                    dot
                    interactive
                    selected={selectedTags.includes(item.label)}
                    onClick={() => toggleTag(item.label)}
                  >
                    {item.label}
                  </BlpTag>
                ))}
              </div>
            </div>
          </BlpPanel>

          {/* 2. Inset Input Group & Switch Validation */}
          <BlpPanel
            title={isZh ? "2. 内凹输入槽与实时校验" : "2. Inset Input Well & Live Validation"}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-3.5"
          >
            <BlpInputGroup
              label={isZh ? "本体资源标识符 (RID)" : "Ontology Resource Identifier (RID)"}
              leftIcon={Search}
              mono
              value={ridValue}
              onChange={(e) => handleValidateRid(e.target.value)}
              error={ridError}
              helperText={
                isZh
                  ? "清空或删除 rid. 前缀以触发实时校验告警。"
                  : "Remove the rid. prefix to inspect inline AA validation."
              }
            />

            <div
              style={{ borderColor: "var(--blp-divider)" }}
              className="space-y-1.5 border-t pt-2.5"
            >
              <BlpSwitch
                checked={strictLineage}
                onChange={setStrictLineage}
                label={isZh ? "强制不可变血缘哈希校验" : "Enforce Immutable Lineage SHA"}
                description={
                  isZh
                    ? "拒绝未附带上游签名摘要的传感器批处理写回。"
                    : "Block sensor-fusion writes missing signed upstream digests."
                }
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <div style={{ color: "var(--blp-ink-muted)" }} className="text-[10px] uppercase">
                {isZh ? "骨架屏占位" : "Hydration Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <BlpSkeleton className="h-5" />
                <BlpSkeleton className="h-5" />
                <BlpSkeleton className="h-5" />
              </div>
            </div>
          </BlpPanel>

          {/* 3. Operational Callout Banners */}
          <BlpPanel
            title={isZh ? "3. 四意图 Callout 提示条" : "3. Operational Intent Callouts"}
            className="lg:col-span-7"
            bodyClassName="grid gap-2.5 p-3.5 sm:grid-cols-2"
          >
            <BlpCallout
              intent="primary"
              title={isZh ? "增量本体索引已同步" : "Incremental Ontology Synced"}
            >
              {isZh
                ? "14,280 条实体边在 184ms 内完成索引，主从分片校验一致。"
                : "14,280 entity links indexed in 184ms with verified shard parity."}
            </BlpCallout>
            <BlpCallout
              intent="warning"
              title={isZh ? "检测到 AIS 航迹延迟" : "AIS Telemetry Drift Detected"}
            >
              {isZh
                ? "北纬 31.2° 传感节点缓冲积压 4.2s，建议切换至冗余中继。"
                : "Sensor buffer lag reached 4.2s on sector N-31; fallback relay ready."}
            </BlpCallout>
            <BlpCallout
              intent="success"
              title={isZh ? "密级策略审核通过" : "Clearance Policy Verified"}
            >
              {isZh
                ? "所有下游查询均满足 TIER-2 列级脱敏与审计留痕规范。"
                : "All downstream queries satisfy TIER-2 column redaction rules."}
            </BlpCallout>
            <BlpCallout
              intent="danger"
              title={isZh ? "签名摘要不匹配" : "Digest Verification Failed"}
            >
              {isZh
                ? "批处理流水线 sha256:9f2a 已自动阻断并移入隔离队列。"
                : "Pipeline batch sha256:9f2a quarantined pending operator sign-off."}
            </BlpCallout>
          </BlpPanel>

          {/* 4. Surface Ladder & Icon Cadence */}
          <BlpPanel
            title={isZh ? "4. 冷岩暗灰阶梯与图标刻度" : "4. Slate Elevation Ladder & Icon Scale"}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-3.5"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Inset Well", token: "--blp-surface-inset", label: "#14181d / #e5e8eb" },
                { name: "Canvas", token: "--blp-bg", label: "#1c2127 / #f6f7f9" },
                { name: "Panel", token: "--blp-surface", label: "#252a31 / #ffffff" },
                { name: "Elevated", token: "--blp-surface-elevated", label: "#2f343c / #edeff2" },
              ].map((s) => (
                <div
                  key={s.name}
                  style={{
                    backgroundColor: `var(${s.token})`,
                    borderColor: "var(--blp-border)",
                    borderRadius: "var(--blp-radius-sm)",
                  }}
                  className="border p-2"
                >
                  <div className="text-xs font-semibold">{s.name}</div>
                  <div
                    style={{ color: "var(--blp-ink-muted)", fontFamily: "var(--blp-font-mono)" }}
                    className="truncate text-[10px]"
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
              }}
              className="flex items-center justify-between border px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <BlpIcon icon={Database} size="xs" />
                <BlpIcon icon={GitBranch} size="sm" />
                <BlpIcon icon={Layers} size="md" />
                <BlpIcon icon={Cpu} size="lg" />
              </div>
              <span
                style={{ color: "var(--blp-ink-muted)", fontFamily: "var(--blp-font-mono)" }}
                className="text-[10px]"
              >
                1.7px · 30px H
              </span>
            </div>
          </BlpPanel>
        </div>
      </div>
    </div>
  );
}
