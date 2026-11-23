import {
  AlertCircle,
  AlertTriangle,
  Check,
  GitMerge,
  Loader2,
  Play,
  RefreshCw,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room ForgeFlow DevSecOps geometric pipeline mark (zero GitLab fox/tanuki trademarks).
 */
export function ForgeFlowMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="28" height="28" rx="6" fill="var(--glp-indigo)" />
      <line x1="7" y1="14" x2="21" y2="14" stroke="var(--glp-ink-on-indigo)" strokeWidth="2" />
      <circle cx="8" cy="14" r="3" fill="var(--glp-ink-on-indigo)" />
      <rect
        x="12.5"
        y="10.5"
        width="7"
        height="7"
        rx="1.5"
        transform="rotate(45 16 14)"
        fill="var(--glp-orange)"
      />
      <circle cx="21" cy="14" r="2.5" fill="var(--glp-ink-on-indigo)" />
    </svg>
  );
}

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

export function GlpSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`glp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function GlpSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--glp-radius-sm)" }}
      className={`glp-skeleton ${className}`}
    />
  );
}

export interface GlpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "confirm" | "indigo" | "default" | "dashed" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function GlpButton({
  variant = "confirm",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: GlpButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-xs gap-1.5";

  const styleMap: Record<NonNullable<GlpButtonProps["variant"]>, React.CSSProperties> = {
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
      backgroundColor: "var(--glp-failed-soft)",
      color: "var(--glp-failed-ink)",
      border: "1px solid var(--glp-border-danger)",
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
      }}
      className={[
        "glp-btn-motion glp-focus-ring inline-flex min-w-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
        variant === "default" || variant === "dashed" ? "hover:bg-[var(--glp-bg-hover)]" : "",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GlpSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type GlpPipelineStatus = "passed" | "running" | "failed" | "manual" | "warning";

const STATUS_META: Record<
  GlpPipelineStatus | "indigo" | "orange",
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
};

/**
 * Crisp 4px Pajamas Status Pill (Passed / Running / Failed / Manual / Warning).
 */
export function GlpStatusPill({
  status,
  label,
  compact = false,
}: {
  status: GlpPipelineStatus | "indigo" | "orange";
  label?: string;
  compact?: boolean;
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
      className={`glp-tabular inline-flex items-center gap-1 border font-semibold whitespace-nowrap ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      <GlpIcon icon={m.icon} size="xs" className={m.spin ? "glp-running-ring" : ""} />
      <span>{label ?? m.defaultLabel}</span>
    </span>
  );
}

/**
 * Pajamas Issue Weight Badge with scale icon + tabular integer weight.
 */
export function GlpWeightBadge({ weight, label }: { weight: number; label?: string }) {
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
      className="glp-tabular inline-flex items-center gap-1 border px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      <GlpIcon icon={Scale} size="xs" />
      <span>{weight}</span>
    </span>
  );
}

/**
 * Pajamas Scoped Label (e.g. workflow::in review, priority::1).
 */
export function GlpScopedLabel({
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
      className="inline-flex overflow-hidden border text-[10px] font-semibold whitespace-nowrap"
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

export interface GlpStageNode {
  id: string;
  name: string;
  status: GlpPipelineStatus;
  duration?: string;
  job?: string;
}

/**
 * Connected Circular CI/CD Stage Pipeline Chain (Build -> Test -> SAST -> Deploy).
 */
export function GlpPipelineChain({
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
      aria-label="CI/CD pipeline stages"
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

export function GlpCard({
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

export interface GlpTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

export function GlpTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: GlpTextFieldProps) {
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

export function GlpSwitch({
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
        backgroundColor: checked ? "var(--glp-indigo)" : "var(--glp-bg-subtle)",
        borderColor: checked ? "var(--glp-indigo)" : "var(--glp-border-strong)",
      }}
      className="glp-focus-ring inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-120 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--glp-ink-on-indigo)" : "var(--glp-ink-muted)",
        }}
        className={`block h-3.5 w-3.5 rounded-full transition-transform duration-120 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

const DEMO_STAGES: GlpStageNode[] = [
  { id: "build", name: "Build", status: "passed", duration: "1m 12s", job: "compile:go-1.23" },
  { id: "test", name: "Test", status: "passed", duration: "2m 08s", job: "rspec:unit-parallel" },
  { id: "sast", name: "SAST", status: "running", duration: "0m 41s", job: "semgrep:sec-scan" },
  { id: "dast", name: "Review", status: "failed", duration: "0m 54s", job: "e2e:checkout-smoke" },
  { id: "deploy", name: "Deploy", status: "manual", duration: "—", job: "prod:canary-10pct" },
];

export default function GitLabPajamasPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedStage, setSelectedStage] = React.useState<GlpStageNode>(DEMO_STAGES[2]);
  const [approving, setApproving] = React.useState(false);
  const [protectMain, setProtectMain] = React.useState(true);
  const [runnerTag, setRunnerTag] = React.useState("k8s eu invalid!");

  const tagInvalid = runnerTag.trim().length > 0 && !/^[a-z0-9,-]+$/.test(runnerTag.trim());

  const simulateApprove = () => {
    setApproving(true);
    window.setTimeout(() => setApproving(false), 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header */}
        <GlpCard bodyClassName="p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <ForgeFlowMark className="h-6 w-6" />
                <GlpStatusPill status="indigo" label="ForgeFlow DevSecOps · TN-BRAND-090" />
                <GlpStatusPill status="orange" label="Pajamas 4px" />
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em] sm:text-xl">
                {isZh
                  ? "GitLab Pajamas 原语实验室 — 4px 状态胶囊、串联阶段链与七态边界"
                  : "GitLab Pajamas Primitives Lab — 4px Status Pills, Pipeline Chains & 7-State Controls"}
              </h1>
              <p style={{ color: "var(--glp-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "中性研发画布 (#ffffff / #fbfafd / #ececef)、GitLab 靛蓝 (#6b4fbb) 与暖橙 (#fc6d26 / 亮色 AA #c44700)，完整覆盖亮/暗双极。"
                  : "Clean neutral DevSecOps surfaces (#ffffff / #fbfafd / #ececef), GitLab Indigo (#6b4fbb / #a989f5 dark), and warm pipeline orange (#fc6d26 / AA #c44700 light text)."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--glp-ink-secondary)" }} className="text-xs font-medium">
                {isZh ? "受保护分支" : "Protected branch"}
              </span>
              <GlpSwitch
                checked={protectMain}
                onChange={setProtectMain}
                ariaLabel={isZh ? "切换分支保护" : "Toggle branch protection"}
              />
            </div>
          </div>
        </GlpCard>

        {/* Row 1: Buttons, 4px Status Pills & Connected Circular CI/CD Pipeline */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GlpCard
            header={
              isZh
                ? "1. Pajamas 按钮与 4px 四态胶囊"
                : "1. Pajamas Buttons & Crisp 4px Status Pills"
            }
            actions={<GlpWeightBadge weight={5} />}
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <GlpButton variant="confirm" loading={approving} onClick={simulateApprove}>
                <GlpIcon icon={GitMerge} size="xs" />
                <span>{isZh ? "合并请求" : "Merge"}</span>
              </GlpButton>
              <GlpButton variant="indigo">
                <GlpIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "批准变更" : "Approve"}</span>
              </GlpButton>
              <GlpButton variant="default">
                <GlpIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "重试失败任务" : "Retry failed"}</span>
              </GlpButton>
              <GlpButton variant="dashed">
                <GlpIcon icon={Play} size="xs" />
                <span>{isZh ? "手动触发部署" : "Manual deploy"}</span>
              </GlpButton>
              <GlpButton variant="danger" size="sm">
                <span>{isZh ? "关闭 MR" : "Close MR"}</span>
              </GlpButton>
              <GlpButton variant="default" size="sm" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </GlpButton>
            </div>

            <div
              style={{ borderColor: "var(--glp-border)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-3"
            >
              <GlpStatusPill status="passed" label={isZh ? "通过 Passed" : "Passed"} />
              <GlpStatusPill status="running" label={isZh ? "运行中 Running" : "Running"} />
              <GlpStatusPill status="failed" label={isZh ? "失败 Failed" : "Failed"} />
              <GlpStatusPill status="manual" label={isZh ? "手动 Manual" : "Manual"} />
              <GlpStatusPill status="warning" label={isZh ? "警告 Warning" : "Warning"} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GlpWeightBadge weight={3} />
              <GlpWeightBadge weight={8} />
              <GlpScopedLabel scope="workflow" value="in review" tone="indigo" />
              <GlpScopedLabel scope="priority" value="1" tone="orange" />
              <GlpScopedLabel scope="security" value="sast clean" tone="passed" />
            </div>
          </GlpCard>

          {/* Interactive Connected Circular CI/CD Stage Pipeline */}
          <GlpCard
            header={
              isZh ? "2. 串联圆形 CI/CD 阶段流水线" : "2. Connected Circular CI/CD Stage Chain"
            }
            actions={<GlpStatusPill status={selectedStage.status} compact />}
            className="lg:col-span-5"
            bodyClassName="space-y-4 p-4"
          >
            <div className="overflow-x-auto py-1">
              <GlpPipelineChain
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
                <span
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-indigo-ink)" }}
                >
                  {selectedStage.job}
                </span>
                <span
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink-muted)" }}
                  className="glp-tabular text-[11px]"
                >
                  {selectedStage.duration}
                </span>
              </div>
              <p style={{ color: "var(--glp-ink-secondary)" }} className="text-[11px]">
                {isZh
                  ? `点击任意圆形节点查看阶段详情；当前聚焦阶段「${selectedStage.name}」。`
                  : `Click any circular stage node to inspect job metadata; active stage "${selectedStage.name}".`}
              </p>
            </div>
          </GlpCard>
        </div>

        {/* Row 2: 7-State Form Validation & Loading Skeleton */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GlpCard
            header={
              isZh
                ? "3. 表单校验与加载骨架边界"
                : "3. Form Validation & Loading Skeleton Boundaries"
            }
            className="lg:col-span-7"
            bodyClassName="grid gap-4 p-4 sm:grid-cols-2"
          >
            <GlpTextField
              id="glp-demo-tags"
              mono
              label={isZh ? "CI Runner 标签（实时校验）" : "CI Runner Tags (Live Validation)"}
              value={runnerTag}
              onChange={(e) => setRunnerTag(e.target.value)}
              hint={
                isZh
                  ? "仅支持逗号分隔的小写字母/数字/短横线"
                  : "Comma-separated lowercase slug tags only"
              }
              error={
                tagInvalid
                  ? isZh
                    ? "标签仅允许小写字母、数字、短横线与英文逗号（例如 k8s,eu-west）。"
                    : "Tags may only include lowercase letters, digits, hyphens, and commas."
                  : null
              }
            />
            <div
              style={{
                backgroundColor: "var(--glp-bg-code)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="space-y-2 border p-3"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span style={{ color: "var(--glp-ink-secondary)" }}>
                  {isZh ? "日志流加载占位 (GlpSkeleton)" : "Job Trace Skeleton"}
                </span>
                <GlpSpinner size={12} />
              </div>
              <GlpSkeleton className="h-2.5 w-4/5" />
              <GlpSkeleton className="h-2.5 w-full" />
              <GlpSkeleton className="h-2.5 w-3/5" />
            </div>
          </GlpCard>

          <GlpCard
            header={isZh ? "4. DevSecOps 核心色板" : "4. DevSecOps Palette Swatches"}
            className="lg:col-span-5"
            bodyClassName="grid grid-cols-2 gap-2 p-4"
          >
            {[
              { name: "Indigo", varName: "--glp-indigo", hex: "#6b4fbb / #a989f5" },
              { name: "Orange", varName: "--glp-orange", hex: "#fc6d26 / #c44700" },
              { name: "Confirm Blue", varName: "--glp-blue", hex: "#1f75cb / #63a6e9" },
              { name: "Passed", varName: "--glp-passed", hex: "#108548 / #52b87a" },
            ].map((sw) => (
              <div
                key={sw.name}
                style={{
                  backgroundColor: "var(--glp-bg-code)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="flex items-center gap-2 border p-2"
              >
                <span
                  style={{ backgroundColor: `var(${sw.varName})` }}
                  className="h-6 w-2 shrink-0 rounded-[2px]"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{sw.name}</div>
                  <div
                    style={{ color: "var(--glp-ink-muted)", fontFamily: "var(--glp-font-mono)" }}
                    className="truncate text-[10px]"
                  >
                    {sw.hex}
                  </div>
                </div>
              </div>
            ))}
          </GlpCard>
        </div>
      </div>
    </div>
  );
}
