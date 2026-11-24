import {
  Activity,
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Cpu,
  Info,
  Layers,
  Play,
  RotateCcw,
  Search,
  Server,
  Settings,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room QingLian Cloud Ops emerald prism-grid mark SVG (zero TuSimple / Naive UI trademarks).
 */
export function QingLianMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="3" fill="var(--nve-primary)" />
      <path
        d="M9 22.5V9.5L16.5 22.5V9.5"
        stroke="var(--nve-ink-on-primary)"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="20.5" y="9.5" width="3" height="13" rx="0.5" fill="var(--nve-ink-on-primary)" />
    </svg>
  );
}

export function NaiveSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`nve-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function NaiveSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--nve-radius-sm)" }}
      className={`nve-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type NaiveButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "quaternary"
  | "dashed"
  | "error";
export type NaiveButtonSize = "sm" | "md" | "lg";

export function NaiveButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: NaiveButtonVariant;
  size?: NaiveButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<NaiveButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-[13px]",
    lg: "h-9 px-4 text-sm gap-2",
  };

  const styles: Record<NaiveButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--nve-primary)",
      color: "var(--nve-ink-on-primary)",
      borderColor: "var(--nve-primary)",
    },
    secondary: {
      backgroundColor: "var(--nve-primary-soft)",
      color: "var(--nve-primary-ink-soft)",
      borderColor: "transparent",
    },
    tertiary: {
      backgroundColor: "var(--nve-bg-subtle)",
      color: "var(--nve-ink-secondary)",
      borderColor: "transparent",
    },
    quaternary: {
      backgroundColor: "transparent",
      color: "var(--nve-ink-secondary)",
      borderColor: "transparent",
    },
    dashed: {
      backgroundColor: "var(--nve-bg-surface)",
      color: "var(--nve-ink)",
      borderColor: "var(--nve-border-strong)",
      borderStyle: "dashed",
    },
    error: {
      backgroundColor: "var(--nve-danger)",
      color: "var(--nve-ink-on-danger)",
      borderColor: "var(--nve-danger)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styles[variant],
        borderRadius: "var(--nve-radius-sm)",
        fontFamily: "var(--nve-font-sans)",
        ...style,
      }}
      className={`nve-ctrl nve-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${
        isDisabled
          ? "cursor-not-allowed opacity-50"
          : variant === "quaternary" || variant === "tertiary"
            ? "cursor-pointer hover:bg-[var(--nve-bg-hover)]"
            : "cursor-pointer hover:opacity-90 active:opacity-80"
      } ${className}`}
      {...rest}
    >
      {loading ? <NaiveSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type NaiveTone = "default" | "primary" | "info" | "success" | "warning" | "error";

export function NaiveTag({
  tone = "default",
  bordered = true,
  children,
}: {
  tone?: NaiveTone;
  bordered?: boolean;
  children: React.ReactNode;
}) {
  const toneMap: Record<NaiveTone, { bg: string; ink: string; border: string }> = {
    default: {
      bg: "var(--nve-bg-subtle)",
      ink: "var(--nve-ink-secondary)",
      border: "var(--nve-border)",
    },
    primary: {
      bg: "var(--nve-primary-soft)",
      ink: "var(--nve-primary-ink-soft)",
      border: "var(--nve-primary-border)",
    },
    info: {
      bg: "var(--nve-info-soft)",
      ink: "var(--nve-info-ink)",
      border: "var(--nve-info-border)",
    },
    success: {
      bg: "var(--nve-success-soft)",
      ink: "var(--nve-success-ink)",
      border: "var(--nve-success-border)",
    },
    warning: {
      bg: "var(--nve-warning-soft)",
      ink: "var(--nve-warning-ink)",
      border: "var(--nve-warning-border)",
    },
    error: {
      bg: "var(--nve-danger-soft)",
      ink: "var(--nve-danger-ink)",
      border: "var(--nve-danger-border)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: bordered ? t.border : "transparent",
        borderRadius: "var(--nve-radius-sm)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function NaiveCard({
  children,
  elevated = false,
  className = "",
}: {
  children: React.ReactNode;
  elevated?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--nve-bg-elevated)" : "var(--nve-bg-surface)",
        borderColor: "var(--nve-border)",
        borderRadius: "var(--nve-radius-sm)",
        boxShadow: elevated ? "var(--nve-shadow-elevated)" : "var(--nve-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function NaiveInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--nve-ink)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        style={{
          backgroundColor: disabled ? "var(--nve-bg-subtle)" : "var(--nve-bg-surface)",
          color: disabled ? "var(--nve-ink-disabled)" : "var(--nve-ink)",
          borderColor: error ? "var(--nve-danger)" : "var(--nve-border)",
          borderRadius: "var(--nve-radius-sm)",
        }}
        className={`nve-ctrl nve-focus h-8 w-full border px-2.5 text-xs sm:text-sm ${
          error ? "nve-input-error" : "hover:border-[var(--nve-border-focus)]"
        } ${disabled ? "cursor-not-allowed" : ""}`}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--nve-danger-ink)" }}
          className="inline-flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={12} />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-[11px] text-[var(--nve-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function NaiveSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-medium text-[var(--nve-ink)] sm:text-sm">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs text-[var(--nve-ink-muted)]">{description}</p>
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
          backgroundColor: checked ? "var(--nve-primary)" : "var(--nve-border-strong)",
          borderRadius: "var(--nve-radius-pill)",
        }}
        className={`nve-ctrl nve-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nve-ink-on-primary)" : "var(--nve-bg-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="h-4 w-4 rounded-full transition-transform duration-150"
        />
      </button>
    </div>
  );
}

export function NaiveAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children: React.ReactNode;
}) {
  const map = {
    info: {
      bg: "var(--nve-info-soft)",
      ink: "var(--nve-info-ink)",
      border: "var(--nve-info-border)",
      icon: <Info size={15} />,
    },
    success: {
      bg: "var(--nve-success-soft)",
      ink: "var(--nve-success-ink)",
      border: "var(--nve-success-border)",
      icon: <CheckCircle2 size={15} />,
    },
    warning: {
      bg: "var(--nve-warning-soft)",
      ink: "var(--nve-warning-ink)",
      border: "var(--nve-warning-border)",
      icon: <AlertCircle size={15} />,
    },
    error: {
      bg: "var(--nve-danger-soft)",
      ink: "var(--nve-danger-ink)",
      border: "var(--nve-danger-border)",
      icon: <AlertCircle size={15} />,
    },
  }[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        color: map.ink,
        borderRadius: "var(--nve-radius-sm)",
      }}
      className="flex items-start gap-2.5 border p-3 text-xs"
    >
      <span className="mt-0.5 shrink-0">{map.icon}</span>
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed opacity-95">{children}</div>
      </div>
    </div>
  );
}

/**
 * Iconic Naive UI 1px-bordered Descriptions key-value metadata table.
 */
export function NaiveDescriptions({
  items,
}: {
  items: ReadonlyArray<{ label: string; value: React.ReactNode }>;
}) {
  return (
    <div
      style={{
        borderColor: "var(--nve-border)",
        borderRadius: "var(--nve-radius-sm)",
      }}
      className="grid grid-cols-1 divide-y divide-[var(--nve-border)] overflow-hidden border sm:grid-cols-2 sm:divide-y-0"
    >
      {items.map((item) => (
        <div
          key={item.label}
          style={{ borderColor: "var(--nve-divider)" }}
          className="grid grid-cols-12 border-b text-xs last:border-b-0 sm:odd:border-r"
        >
          <div
            style={{
              backgroundColor: "var(--nve-bg-table-head)",
              color: "var(--nve-ink-muted)",
              borderColor: "var(--nve-divider)",
            }}
            className="col-span-5 border-r px-3 py-2 font-medium"
          >
            {item.label}
          </div>
          <div className="col-span-7 px-3 py-2 font-medium text-[var(--nve-ink)]">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

/**
 * Iconic Naive UI ring-dot vertical Timeline.
 */
export function NaiveTimeline({
  events,
}: {
  events: ReadonlyArray<{
    id: string;
    tone: "success" | "info" | "warning" | "error";
    title: string;
    detail: string;
    time: string;
  }>;
}) {
  const colorMap = {
    success: "var(--nve-emerald-bright)",
    info: "var(--nve-info)",
    warning: "var(--nve-warning)",
    error: "var(--nve-danger)",
  };
  return (
    <ol className="space-y-3">
      {events.map((ev, idx) => (
        <li key={ev.id} className="relative flex gap-3 pl-1">
          <div className="flex flex-col items-center">
            <span
              style={{
                borderColor: colorMap[ev.tone],
                backgroundColor: "var(--nve-bg-surface)",
              }}
              className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border-2"
            />
            {idx < events.length - 1 ? (
              <span style={{ backgroundColor: "var(--nve-border)" }} className="mt-1 w-px flex-1" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="font-semibold text-[var(--nve-ink)]">{ev.title}</span>
              <span
                style={{ fontFamily: "var(--nve-font-mono)" }}
                className="nve-tabular text-[10px] text-[var(--nve-ink-muted)]"
              >
                {ev.time}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--nve-ink-secondary)]">
              {ev.detail}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type NaiveNavSection = "overview" | "nodes" | "runbooks" | "settings";

/**
 * Crisp 52px Naive UI Top Layout Header with emerald bottom-line active indicators.
 */
export function NaiveLayoutHeader({
  locale = "zh",
  active = "overview",
  searchValue,
  onSearchChange,
  rightSlot,
}: {
  locale?: "zh" | "en";
  active?: NaiveNavSection;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  const [nav, setNav] = React.useState<NaiveNavSection>(active);

  const items: Array<{
    id: NaiveNavSection;
    label: string;
    icon: React.ComponentType<{ size?: number }>;
  }> = [
    { id: "overview", label: isZh ? "集群总览" : "Overview", icon: Activity },
    { id: "nodes", label: isZh ? "节点数据表" : "Nodes", icon: Server },
    { id: "runbooks", label: isZh ? "值守手册" : "Runbooks", icon: BookOpen },
    { id: "settings", label: isZh ? "权限策略" : "Policy", icon: Settings },
  ];

  return (
    <header
      style={{
        backgroundColor: "var(--nve-bg-surface)",
        borderColor: "var(--nve-border)",
      }}
      className="border-b px-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 py-2.5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <QingLianMark className="h-6 w-6" />
            <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--nve-ink)]">
              {isZh ? "清澜智算平台" : "QingLian Compute"}
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {items.map((item) => {
              const Icon = item.icon;
              const isAct = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNav(item.id)}
                  style={{
                    color: isAct ? "var(--nve-primary-ink)" : "var(--nve-ink-secondary)",
                    backgroundColor: isAct ? "var(--nve-primary-soft)" : "transparent",
                    borderRadius: "var(--nve-radius-sm)",
                  }}
                  className="nve-ctrl nve-focus inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--nve-bg-hover)]"
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSearchChange ? (
            <div
              style={{
                backgroundColor: "var(--nve-bg-subtle)",
                borderColor: "var(--nve-border)",
                borderRadius: "var(--nve-radius-sm)",
              }}
              className="nve-ctrl nve-focus hidden items-center gap-1.5 border px-2.5 py-1 sm:flex"
            >
              <Search size={13} style={{ color: "var(--nve-ink-muted)" }} />
              <input
                type="search"
                value={searchValue ?? ""}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={isZh ? "搜索节点或模型…" : "Search nodes or models…"}
                style={{ color: "var(--nve-ink)" }}
                className="w-36 bg-transparent text-xs outline-none placeholder:text-[var(--nve-ink-muted)]"
              />
              <kbd
                style={{
                  borderColor: "var(--nve-border)",
                  color: "var(--nve-ink-muted)",
                  fontFamily: "var(--nve-font-mono)",
                }}
                className="rounded-[2px] border px-1 text-[10px]"
              >
                ⌘K
              </kbd>
            </div>
          ) : null}
          {rightSlot}
        </div>
      </div>
    </header>
  );
}

export default function NaivePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [btnNote, setBtnNote] = React.useState<string | null>(null);
  const [clusterId, setClusterId] = React.useState("sh-east-04");
  const [hasError, setHasError] = React.useState(false);
  const [hairlineMode, setHairlineMode] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const testAsync = () => {
    setBtnLoading(true);
    window.setTimeout(() => {
      setBtnLoading(false);
      setBtnNote(isZh ? "集群参数已下发至 sh-east-04" : "Applied config to sh-east-04");
    }, 680);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 45);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <NaiveLayoutHeader
        locale={locale}
        active="overview"
        rightSlot={<NaiveTag tone="primary">#18A058 / #63E2B7</NaiveTag>}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Section 1: 4-Tier Naive Button Hierarchy + States */}
        <NaiveCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nve-divider)] pb-3">
            <h1 className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Layers size={15} style={{ color: "var(--nve-primary-ink)" }} />
              <span>
                {isZh
                  ? "1. Naive 四级按钮层级（primary / secondary / tertiary / quaternary + dashed / error）"
                  : "1. Naive 4-Tier Button Hierarchy (primary / secondary / tertiary / quaternary)"}
              </span>
            </h1>
            <NaiveTag tone="default">3px Micro-Radius</NaiveTag>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NaiveButton variant="primary" loading={btnLoading} onClick={testAsync}>
              <Sparkles size={13} />
              <span>
                {btnLoading
                  ? isZh
                    ? "下发中…"
                    : "Applying…"
                  : isZh
                    ? "Primary 主按钮"
                    : "Primary"}
              </span>
            </NaiveButton>
            <NaiveButton
              variant="secondary"
              onClick={() => setBtnNote(isZh ? "已触发 Secondary 柔翠按钮" : "Secondary triggered")}
            >
              <span>{isZh ? "Secondary 柔翠" : "Secondary"}</span>
            </NaiveButton>
            <NaiveButton
              variant="tertiary"
              onClick={() => setBtnNote(isZh ? "已触发 Tertiary 轻灰按钮" : "Tertiary triggered")}
            >
              <span>{isZh ? "Tertiary 轻灰" : "Tertiary"}</span>
            </NaiveButton>
            <NaiveButton variant="quaternary" onClick={() => setBtnNote(null)}>
              <span>{isZh ? "Quaternary 清除" : "Quaternary"}</span>
            </NaiveButton>
            <NaiveButton
              variant="dashed"
              onClick={() => setBtnNote(isZh ? "已新增一个空节点槽位" : "Added draft node slot")}
            >
              <span>{isZh ? "Dashed 虚线" : "Dashed"}</span>
            </NaiveButton>
            <NaiveButton
              variant="error"
              onClick={() => setBtnNote(isZh ? "已隔离异常计算节点" : "Cordoned fault node")}
            >
              <span>{isZh ? "Error 危险操作" : "Error"}</span>
            </NaiveButton>
            <NaiveButton variant="secondary" disabled>
              <span>{isZh ? "Disabled 禁用" : "Disabled"}</span>
            </NaiveButton>
          </div>

          {btnNote ? (
            <NaiveAlert tone="success" title={isZh ? "执行反馈" : "Action Result"}>
              {btnNote}
            </NaiveAlert>
          ) : null}

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--nve-divider)] pt-3">
            <NaiveTag tone="primary">primary · emerald</NaiveTag>
            <NaiveTag tone="info">info · azure</NaiveTag>
            <NaiveTag tone="success">success · healthy</NaiveTag>
            <NaiveTag tone="warning">warning · throttle</NaiveTag>
            <NaiveTag tone="error">error · fault</NaiveTag>
            <NaiveTag tone="default" bordered={false}>
              borderless tag
            </NaiveTag>
          </div>
        </NaiveCard>

        {/* Section 2: Bordered Descriptions & Timeline Specimen */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <NaiveCard className="space-y-3 p-5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Cpu size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <span>
                  {isZh ? "2. NDescriptions 细丝边框规格表" : "2. Bordered Descriptions Grid"}
                </span>
              </h2>
              <NaiveButton
                variant="tertiary"
                size="sm"
                onClick={() => setHairlineMode((prev) => !prev)}
              >
                {hairlineMode ? "1px Hairline" : "Strong Border"}
              </NaiveButton>
            </div>
            <NaiveDescriptions
              items={[
                { label: isZh ? "主推理集群" : "Primary Pool", value: "sh-east-04 (256 × H100)" },
                { label: isZh ? "模型引擎" : "Runtime", value: "vLLM 0.7.2 · FP8" },
                { label: isZh ? "P99 首字延迟" : "TTFT P99", value: "16.8 ms" },
                {
                  label: isZh ? "服务可用性" : "Availability",
                  value: <NaiveTag tone="success">99.98%</NaiveTag>,
                },
              ]}
            />
          </NaiveCard>

          <NaiveCard className="space-y-3 p-5 lg:col-span-5">
            <h2 className="text-sm font-semibold">
              {isZh ? "3. NTimeline 状态演进时间线" : "3. Status Timeline"}
            </h2>
            <NaiveTimeline
              events={[
                {
                  id: "e1",
                  tone: "success",
                  title: isZh ? "灰度流量切换至 100%" : "Canary promoted to 100%",
                  detail: "sh-east-04",
                  time: "14:20",
                },
                {
                  id: "e2",
                  tone: "info",
                  title: isZh ? "自动扩容 16 台 A100" : "Autoscale +16 A100 nodes",
                  detail: "tyo-core-02",
                  time: "13:45",
                },
                {
                  id: "e3",
                  tone: "warning",
                  title: isZh ? "新加坡节点触发限流保护" : "Singapore rate-limit guard",
                  detail: "sg-edge-09",
                  time: "12:18",
                },
              ]}
            />
          </NaiveCard>
        </div>

        {/* Section 3 & 4: Form States & Motion Tracks */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <span>{isZh ? "4. 校验表单、开关与骨架屏" : "4. Form Validation & Skeletons"}</span>
              </h2>
              <NaiveButton variant="tertiary" size="sm" onClick={() => setHasError((v) => !v)}>
                {hasError
                  ? isZh
                    ? "恢复正常态"
                    : "Clear Error"
                  : isZh
                    ? "触发报错态"
                    : "Trigger Error"}
              </NaiveButton>
            </div>

            <NaiveInput
              id="nve-lab-cluster"
              label={isZh ? "目标算力集群标识" : "Target Compute Cluster ID"}
              hint={
                isZh
                  ? "采用 region-zone-index 格式（如 sh-east-04）"
                  : "Format: region-zone-index (e.g. sh-east-04)"
              }
              value={clusterId}
              onChange={setClusterId}
              error={
                hasError
                  ? isZh
                    ? "该集群已达到配额上限，请切换至备用可用区。"
                    : "Cluster reached active quota ceiling; pick a standby zone."
                  : undefined
              }
            />

            <NaiveSwitch
              checked={hairlineMode}
              onChange={setHairlineMode}
              label={isZh ? "开启自动副本弹性伸缩" : "Enable automatic replica scaling"}
              description={
                isZh
                  ? "队列深度超过 40 时在 30 秒内热启动备用节点。"
                  : "Warm-starts standby GPUs within 30s when queue depth exceeds 40."
              }
            />

            <div className="space-y-2 border-t border-[var(--nve-divider)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--nve-ink-muted)]">
                <span>{isZh ? "高密度数据表骨架占位" : "NDataTable Row Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--nve-primary-ink)]">
                  <NaiveSpinner size={11} />
                  <span>{isZh ? "拉取遥测" : "Polling"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <NaiveSkeleton className="col-span-4 h-3.5" />
                <NaiveSkeleton className="col-span-5 h-3.5" />
                <NaiveSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </NaiveCard>

          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "5. Naive 精密平滑动效轨道" : "5. Naive Precision Motion Tracks"}
              </h2>
              <NaiveButton variant="secondary" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放曲线" : "Replay"}</span>
              </NaiveButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--nve-ink-secondary)]">
              {isZh
                ? "所有控件共享 cubic-bezier(0.4, 0, 0.2, 1) 精密平滑缓动：120ms 细丝边框点亮、200ms 面板淡入、240ms 节点抽屉滑移，克制零过冲。"
                : "Controls share cubic-bezier(0.4, 0, 0.2, 1): 120ms border illumination, 200ms panel transitions, and 240ms drawer glides."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh ? "细丝边框与悬浮高亮 · 120ms" : "Hairline border & hover · 120ms",
                  ms: 120,
                },
                {
                  label: isZh ? "面板与筛选状态过渡 · 200ms" : "Panel & filter transition · 200ms",
                  ms: 200,
                },
                {
                  label: isZh ? "节点遥测抽屉滑入 · 240ms" : "Telemetry drawer glide · 240ms",
                  ms: 240,
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--nve-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--nve-font-mono)" }} className="nve-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--nve-bg-subtle)",
                      borderRadius: "var(--nve-radius-xs)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--nve-emerald-bright)",
                        borderRadius: "var(--nve-radius-xs)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${track.ms * 2.1}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
