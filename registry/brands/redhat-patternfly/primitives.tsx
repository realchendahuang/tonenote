import {
  AlertCircle,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Info,
  Layers,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

export type PfyLocale = "zh" | "en";

/**
 * Clean-room abstract geometric cluster emblem for StrataMesh Cloud.
 * Zero Red Hat or OpenShift proprietary trademarks.
 */
export function ClusterHexMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon
          points="14,2 25,8.2 25,19.8 14,26 3,19.8 3,8.2"
          fill="var(--pfy-masthead-surface)"
          stroke="var(--pfy-red-bar)"
          strokeWidth="2"
        />
        <polygon
          points="14,7.5 19.6,10.8 19.6,17.2 14,20.5 8.4,17.2 8.4,10.8"
          fill="var(--pfy-blue)"
        />
        <circle cx="14" cy="14" r="2.2" fill="var(--pfy-ink-on-blue)" />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            style={{
              fontFamily: "var(--pfy-font-display)",
              color: "var(--pfy-masthead-ink)",
            }}
            className="text-sm font-bold tracking-[-0.01em]"
          >
            StrataMesh
          </span>
          <span
            style={{
              fontFamily: "var(--pfy-font-mono)",
              color: "var(--pfy-masthead-muted)",
            }}
            className="mt-0.5 text-[10px] font-medium tracking-[0.06em] uppercase"
          >
            CLOUD CONSOLE
          </span>
        </span>
      ) : null}
    </span>
  );
}

export type PfyIconSize = "xs" | "sm" | "md" | "lg";

const PFY_ICON_SPECS: Record<PfyIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function PfyIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PfyIconSize;
  className?: string;
}) {
  const spec = PFY_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function PfySpinner({
  size = 16,
  label = "Loading",
  className = "",
}: {
  size?: number;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ width: size, height: size }}
      className={`pfy-spinner shrink-0 ${className}`}
    />
  );
}

export function PfySkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`pfy-skeleton ${className}`} />;
}

export type PfyButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type PfyButtonSize = "sm" | "md";

export interface PfyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PfyButtonVariant;
  size?: PfyButtonSize;
  loading?: boolean;
}

export function PfyButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: PfyButtonProps) {
  const variantClass: Record<PfyButtonVariant, string> = {
    primary: "pfy-btn-primary",
    secondary: "pfy-btn-secondary",
    tertiary: "pfy-btn-tertiary",
    danger: "pfy-btn-danger",
  };
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`pfy-btn inline-flex items-center justify-center gap-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {loading ? <PfySpinner size={14} label="Loading" /> : null}
      {children}
    </button>
  );
}

export type PfyLabelTone = "blue" | "green" | "gold" | "red" | "purple" | "grey";

const PFY_LABEL_STYLES: Record<PfyLabelTone, { bg: string; fg: string; border: string }> = {
  blue: {
    bg: "var(--pfy-blue-soft)",
    fg: "var(--pfy-blue-soft-ink)",
    border: "var(--pfy-blue)",
  },
  green: {
    bg: "var(--pfy-success-soft)",
    fg: "var(--pfy-success-ink)",
    border: "var(--pfy-success)",
  },
  gold: {
    bg: "var(--pfy-warning-soft)",
    fg: "var(--pfy-warning-ink)",
    border: "var(--pfy-warning)",
  },
  red: {
    bg: "var(--pfy-danger-soft)",
    fg: "var(--pfy-danger-ink)",
    border: "var(--pfy-danger)",
  },
  purple: {
    bg: "var(--pfy-purple-soft)",
    fg: "var(--pfy-purple-ink)",
    border: "var(--pfy-purple)",
  },
  grey: {
    bg: "var(--pfy-surface-inset)",
    fg: "var(--pfy-ink-secondary)",
    border: "var(--pfy-border)",
  },
};

export function PfyLabel({
  tone = "grey",
  compact = false,
  className = "",
  children,
}: {
  tone?: PfyLabelTone;
  compact?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const s = PFY_LABEL_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--pfy-radius-pill)",
      }}
      className={`inline-flex items-center gap-1.5 border font-semibold ${
        compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-0.5 text-xs"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export type PfyAlertTone = "info" | "success" | "warning" | "danger";

const PFY_ALERT_CONFIG: Record<
  PfyAlertTone,
  {
    accent: string;
    soft: string;
    ink: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  info: {
    accent: "var(--pfy-info)",
    soft: "var(--pfy-info-soft)",
    ink: "var(--pfy-info-ink)",
    icon: Info,
  },
  success: {
    accent: "var(--pfy-success)",
    soft: "var(--pfy-success-soft)",
    ink: "var(--pfy-success-ink)",
    icon: CheckCircle2,
  },
  warning: {
    accent: "var(--pfy-warning)",
    soft: "var(--pfy-warning-soft)",
    ink: "var(--pfy-warning-ink)",
    icon: AlertTriangle,
  },
  danger: {
    accent: "var(--pfy-danger)",
    soft: "var(--pfy-danger-soft)",
    ink: "var(--pfy-danger-ink)",
    icon: AlertCircle,
  },
};

export function PfyAlert({
  tone = "info",
  title,
  description,
  onDismiss,
  action,
  className = "",
}: {
  tone?: PfyAlertTone;
  title: string;
  description?: string;
  onDismiss?: () => void;
  action?: React.ReactNode;
  className?: string;
}) {
  const cfg = PFY_ALERT_CONFIG[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: "var(--pfy-surface)",
        borderColor: "var(--pfy-border)",
        borderTopColor: cfg.accent,
        borderRadius: "var(--pfy-radius-md)",
        boxShadow: "var(--pfy-shadow-sm)",
      }}
      className={`border border-t-[3px] p-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          style={{ backgroundColor: cfg.soft, color: cfg.ink }}
          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
        >
          <PfyIcon icon={cfg.icon} size="xs" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: cfg.ink }} className="text-sm font-bold">
            {title}
          </div>
          {description ? (
            <p
              style={{ color: "var(--pfy-ink-secondary)" }}
              className="mt-1 text-xs leading-relaxed"
            >
              {description}
            </p>
          ) : null}
          {action ? <div className="mt-2.5">{action}</div> : null}
        </div>
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            style={{ color: "var(--pfy-ink-muted)" }}
            className="pfy-focus rounded p-1 hover:opacity-80"
          >
            <PfyIcon icon={X} size="xs" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function PfyTextField({
  id,
  label,
  hint,
  error,
  required = false,
  className = "",
  ...inputProps
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        style={{ color: "var(--pfy-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
        {required ? (
          <span style={{ color: "var(--pfy-danger-ink)" }} className="ml-1" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`pfy-input w-full px-3 py-2 text-sm ${error ? "pfy-input-error" : ""}`}
        {...inputProps}
      />
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          style={{ color: "var(--pfy-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <PfyIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function PfySwitch({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--pfy-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {hint ? (
          <p style={{ color: "var(--pfy-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--pfy-blue)" : "var(--pfy-border-strong)",
          borderRadius: "var(--pfy-radius-pill)",
        }}
        className="pfy-focus relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--pfy-ink-on-blue)" : "var(--pfy-surface)",
            transform: checked ? "translateX(22px)" : "translateX(3px)",
          }}
          className="inline-block h-4 w-4 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

export function PfyTabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  active: T;
  onChange: (id: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--pfy-border)" }}
      className="flex flex-wrap items-center gap-1 border-b"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            style={{
              color: isActive ? "var(--pfy-blue-ink)" : "var(--pfy-ink-secondary)",
              borderBottomColor: isActive ? "var(--pfy-blue)" : "transparent",
            }}
            className="pfy-focus -mb-px inline-flex items-center gap-2 border-b-[3px] px-3.5 py-2.5 text-xs font-semibold transition-colors sm:text-sm"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  backgroundColor: isActive ? "var(--pfy-blue-soft)" : "var(--pfy-surface-inset)",
                  color: isActive ? "var(--pfy-blue-soft-ink)" : "var(--pfy-ink-muted)",
                  borderRadius: "var(--pfy-radius-pill)",
                }}
                className="pfy-tabular px-1.5 py-0.5 font-mono text-[11px] font-semibold"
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

export function PfyMasthead({
  cluster = "prod-fra-01",
  section,
  locale = "zh",
  rightSlot,
}: {
  cluster?: string;
  section: string;
  locale?: PfyLocale;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  return (
    <header className="w-full">
      <div style={{ backgroundColor: "var(--pfy-red-bar)" }} className="h-[3px] w-full" />
      <div
        style={{
          backgroundColor: "var(--pfy-masthead-bg)",
          borderBottom: "1px solid var(--pfy-masthead-border)",
          color: "var(--pfy-masthead-ink)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <ClusterHexMark />
            <span
              style={{ color: "var(--pfy-masthead-muted)" }}
              className="hidden items-center gap-1.5 text-xs sm:inline-flex"
            >
              <PfyIcon icon={ChevronRight} size="xs" />
              <span
                style={{
                  backgroundColor: "var(--pfy-masthead-surface)",
                  borderColor: "var(--pfy-masthead-border)",
                  color: "var(--pfy-masthead-ink)",
                  borderRadius: "var(--pfy-radius-sm)",
                }}
                className="border px-2 py-0.5 font-mono text-[11px] font-semibold"
              >
                {cluster}
              </span>
              <PfyIcon icon={ChevronRight} size="xs" />
              <span className="truncate font-medium">{section}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            {rightSlot ?? (
              <span
                style={{
                  backgroundColor: "var(--pfy-masthead-surface)",
                  borderColor: "var(--pfy-masthead-border)",
                  color: "var(--pfy-masthead-muted)",
                  borderRadius: "var(--pfy-radius-sm)",
                }}
                className="border px-2.5 py-1 font-mono text-[11px]"
              >
                {isZh ? "管理员视图" : "Administrator"}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function RedHatPatternflyPrimitivesLab({ locale = "zh" }: { locale?: PfyLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"controls" | "alerts" | "drawer">("controls");
  const [saving, setSaving] = React.useState(false);
  const [namespaceInput, setNamespaceInput] = React.useState("prod-payments");
  const [touched, setTouched] = React.useState(false);
  const [autoHeal, setAutoHeal] = React.useState(true);
  const [strictMesh, setStrictMesh] = React.useState(false);
  const [showAlert, setShowAlert] = React.useState(true);
  const [replicas, setReplicas] = React.useState(3);

  const namespaceError =
    touched && !/^[a-z0-9-]+$/.test(namespaceInput.trim())
      ? isZh
        ? "命名空间仅支持小写字母、数字和连字符（符合 DNS-1123 规范）。"
        : "Namespace must use lowercase letters, digits, and hyphens (DNS-1123)."
      : undefined;

  const triggerSync = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pfy-bg)",
        color: "var(--pfy-ink)",
        fontFamily: "var(--pfy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <PfyMasthead locale={locale} section={isZh ? "PatternFly 原语实验室" : "Primitives Lab"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section className="pfy-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <p
                style={{ color: "var(--pfy-blue-ink)", fontFamily: "var(--pfy-font-mono)" }}
                className="text-xs font-semibold tracking-[0.08em] uppercase"
              >
                PATTERNFLY V6 · --pfy-* TOKENS
              </p>
              <h1
                style={{ fontFamily: "var(--pfy-font-display)" }}
                className="text-xl font-bold tracking-[-0.015em] sm:text-2xl"
              >
                {isZh
                  ? "混合云控制台基础原语与双极性矩阵"
                  : "Hybrid-Cloud Primitives & Polarity Matrix"}
              </h1>
              <p style={{ color: "var(--pfy-ink-secondary)" }} className="max-w-2xl text-sm">
                {isZh
                  ? "检验 PatternFly 按钮层级、状态胶囊、顶部状态条告警、DNS 表单校验、开关以及可交互拓扑抽屉片段。"
                  : "Inspect PatternFly button hierarchy, semantic status labels, top-bordered alerts, DNS field validation, switches, and drawer fragments."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PfyLabel tone="green">
                <PfyIcon icon={CheckCircle2} size="xs" />
                <span>{isZh ? "AA 对比度已核验" : "AA Verified"}</span>
              </PfyLabel>
              <PfyLabel tone="purple">
                <PfyIcon icon={Layers} size="xs" />
                <span>{isZh ? "亮/暗双极性" : "Light & Dark"}</span>
              </PfyLabel>
            </div>
          </div>

          <div className="mt-5">
            <PfyTabs
              active={activeTab}
              onChange={setActiveTab}
              tabs={[
                { id: "controls", label: isZh ? "按钮与表单" : "Buttons & Forms", count: 4 },
                { id: "alerts", label: isZh ? "状态与告警" : "Labels & Alerts", count: 6 },
                { id: "drawer", label: isZh ? "抽屉与骨架" : "Drawer & Skeleton", count: 3 },
              ]}
            />
          </div>
        </section>

        {activeTab === "controls" ? (
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="pfy-card min-w-0 space-y-5 p-5">
              <div className="space-y-1">
                <h2
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "1. 操作按钮层级 (PfyButton)" : "1. Action Button Hierarchy"}
                </h2>
                <p style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "亮色 #0066cc 配白字，暗色自动切换 #73bcf7 配 #11161c 深墨文字。"
                    : "Light #0066cc with white ink automatically flips to Dark #73bcf7 with #11161c ink."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <PfyButton variant="primary" loading={saving} onClick={triggerSync}>
                  <PfyIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "同步部署" : "Sync Rollout"}</span>
                </PfyButton>
                <PfyButton variant="secondary">{isZh ? "编辑 YAML" : "Edit YAML"}</PfyButton>
                <PfyButton variant="tertiary">{isZh ? "导出指标" : "Export Metrics"}</PfyButton>
                <PfyButton variant="danger">{isZh ? "驱逐节点" : "Drain Node"}</PfyButton>
                <PfyButton variant="primary" disabled>
                  {isZh ? "只读锁定" : "Locked"}
                </PfyButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--pfy-surface-alt)",
                  borderColor: "var(--pfy-border-subtle)",
                  borderRadius: "var(--pfy-radius-md)",
                }}
                className="divide-y border px-4 py-1"
              >
                <PfySwitch
                  checked={autoHeal}
                  onChange={setAutoHeal}
                  label={isZh ? "启用 Operator 自动自愈" : "Enable Operator Auto-Heal"}
                  hint={
                    isZh
                      ? "检测到探针连续 3 次失败时自动重建工作负载 Pod。"
                      : "Recreates degraded pods automatically after 3 consecutive probe failures."
                  }
                />
                <PfySwitch
                  checked={strictMesh}
                  onChange={setStrictMesh}
                  label={isZh ? "强制 mTLS 严格服务网格" : "Enforce Strict Service Mesh mTLS"}
                  hint={
                    isZh
                      ? "拒绝集群内未签名明文东西向流量。"
                      : "Rejects unsigned plaintext east-west cluster traffic."
                  }
                />
              </div>
            </div>

            <div className="pfy-card min-w-0 space-y-4 p-5">
              <div className="space-y-1">
                <h2
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "2. 底边强调表单与实时校验" : "2. Bottom-Accented Field Validation"}
                </h2>
                <p style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "尝试输入大写字母或空格以触发无障碍内联错误反馈。"
                    : "Try typing uppercase letters or spaces to trigger accessible inline validation."}
                </p>
              </div>
              <PfyTextField
                id="pfy-ns-field"
                label={isZh ? "目标命名空间 (Namespace)" : "Target Namespace"}
                required
                value={namespaceInput}
                onChange={(e) => {
                  setTouched(true);
                  setNamespaceInput(e.target.value);
                }}
                error={namespaceError}
                hint={
                  isZh
                    ? "示例：prod-payments、edge-gateway-eu"
                    : "Example: prod-payments, edge-gateway-eu"
                }
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <PfyButton
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setTouched(true);
                    setNamespaceInput("Prod Invalid!");
                  }}
                >
                  {isZh ? "模拟错误态" : "Simulate Error"}
                </PfyButton>
                <PfyButton
                  size="sm"
                  variant="tertiary"
                  onClick={() => {
                    setTouched(true);
                    setNamespaceInput("prod-payments");
                  }}
                >
                  {isZh ? "恢复合法值" : "Reset Valid"}
                </PfyButton>
              </div>
            </div>
          </section>
        ) : null}

        {activeTab === "alerts" ? (
          <section className="space-y-5">
            <div className="pfy-card space-y-3 p-5">
              <h2 style={{ fontFamily: "var(--pfy-font-display)" }} className="text-base font-bold">
                {isZh ? "3. 语义状态胶囊 (PfyLabel)" : "3. Semantic Status Labels"}
              </h2>
              <div className="flex flex-wrap gap-2">
                <PfyLabel tone="green">
                  <PfyIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "Running · 12/12" : "Running · 12/12"}</span>
                </PfyLabel>
                <PfyLabel tone="blue">
                  <PfyIcon icon={Server} size="xs" />
                  <span>{isZh ? "Rollout 进行中" : "Rollout Active"}</span>
                </PfyLabel>
                <PfyLabel tone="gold">
                  <PfyIcon icon={AlertTriangle} size="xs" />
                  <span>{isZh ? "CPU 阈值预警 84%" : "CPU Warning 84%"}</span>
                </PfyLabel>
                <PfyLabel tone="red">
                  <PfyIcon icon={AlertCircle} size="xs" />
                  <span>CrashLoopBackOff</span>
                </PfyLabel>
                <PfyLabel tone="purple">
                  <PfyIcon icon={Boxes} size="xs" />
                  <span>Operator v4.16</span>
                </PfyLabel>
                <PfyLabel tone="grey">
                  <PfyIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "已归档快照" : "Archived Snapshot"}</span>
                </PfyLabel>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {showAlert ? (
                <PfyAlert
                  tone="info"
                  title={
                    isZh
                      ? "集群 prod-fra-01 检测到控制面补丁更新"
                      : "Control-plane patch available for prod-fra-01"
                  }
                  description={
                    isZh
                      ? "可零停机滚动升级至 4.16.8，预计耗时 14 分钟。"
                      : "Zero-downtime rolling upgrade to 4.16.8 takes approximately 14 minutes."
                  }
                  onDismiss={() => setShowAlert(false)}
                />
              ) : (
                <div className="pfy-card flex items-center justify-between p-4">
                  <span style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                    {isZh ? "信息告警已关闭。" : "Info alert dismissed."}
                  </span>
                  <PfyButton size="sm" variant="tertiary" onClick={() => setShowAlert(true)}>
                    {isZh ? "重新显示" : "Restore Alert"}
                  </PfyButton>
                </div>
              )}
              <PfyAlert
                tone="success"
                title={isZh ? "证书轮换已完成校验" : "TLS Certificate Rotation Verified"}
                description={
                  isZh
                    ? "全部 18 个入口网关节点已加载新 mTLS 根证书。"
                    : "All 18 ingress gateway nodes loaded the refreshed mTLS root bundle."
                }
              />
              <PfyAlert
                tone="warning"
                title={isZh ? "边缘集群配额使用率达 86%" : "Edge Cluster Quota Reaching 86%"}
                description={
                  isZh
                    ? "建议扩展 edge-tyo-03 的计算节点组以避免调度排队。"
                    : "Expand worker machine set in edge-tyo-03 to avoid pod scheduling delays."
                }
              />
              <PfyAlert
                tone="danger"
                title={isZh ? "计费流水消费者探针失败" : "Billing Worker Liveness Probe Failed"}
                description={
                  isZh
                    ? "Pod billing-worker-7c9f 已重启 4 次，请打开拓扑抽屉排查日志。"
                    : "Pod billing-worker-7c9f restarted 4 times; open the topology drawer to inspect logs."
                }
              />
            </div>
          </section>
        ) : null}

        {activeTab === "drawer" ? (
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="pfy-card pfy-drawer-panel min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PfyIcon icon={Cpu} size="md" />
                  <h2
                    style={{ fontFamily: "var(--pfy-font-display)" }}
                    className="text-base font-bold"
                  >
                    {isZh ? "4. 拓扑抽屉副本控制器" : "4. Topology Drawer Replica Scaler"}
                  </h2>
                </div>
                <PfyLabel tone="blue" compact>
                  Deployment
                </PfyLabel>
              </div>
              <div
                style={{
                  backgroundColor: "var(--pfy-surface-alt)",
                  borderColor: "var(--pfy-border-subtle)",
                  borderRadius: "var(--pfy-radius-md)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 border p-4"
              >
                <div>
                  <div style={{ color: "var(--pfy-ink-muted)" }} className="text-xs font-medium">
                    {isZh ? "期望副本数 (Replicas)" : "Desired Replicas"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--pfy-font-display)" }}
                    className="pfy-tabular text-2xl font-bold"
                  >
                    {replicas} / {replicas}{" "}
                    <span
                      style={{ color: "var(--pfy-success-ink)" }}
                      className="text-xs font-semibold"
                    >
                      {isZh ? "就绪" : "Ready"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <PfyButton
                    size="sm"
                    variant="tertiary"
                    disabled={replicas <= 1}
                    onClick={() => setReplicas((r) => Math.max(1, r - 1))}
                  >
                    −1
                  </PfyButton>
                  <PfyButton
                    size="sm"
                    variant="primary"
                    disabled={replicas >= 8}
                    onClick={() => setReplicas((r) => Math.min(8, r + 1))}
                  >
                    +1
                  </PfyButton>
                </div>
              </div>
            </div>

            <div className="pfy-card min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "5. 骨架屏与调和加载态" : "5. Reconciliation Skeleton & Spinner"}
                </h2>
                <span
                  style={{ color: "var(--pfy-blue-ink)" }}
                  className="inline-flex items-center gap-2 text-xs font-semibold"
                >
                  <PfySpinner size={14} label={isZh ? "同步中" : "Reconciling"} />
                  <span>{isZh ? "调和集群状态..." : "Reconciling cluster..."}</span>
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--pfy-surface-alt)",
                  borderColor: "var(--pfy-border-subtle)",
                  borderRadius: "var(--pfy-radius-md)",
                }}
                className="space-y-3 border p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <PfySkeleton className="h-4 w-40" />
                  <PfySkeleton className="h-5 w-16" />
                </div>
                <PfySkeleton className="h-3.5 w-full" />
                <PfySkeleton className="h-3.5 w-4/5" />
              </div>
              <p
                style={{ color: "var(--pfy-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-xs"
              >
                <PfyIcon icon={ShieldCheck} size="xs" />
                <span>
                  {isZh
                    ? "已适配 prefers-reduced-motion：减弱动态下脉冲与抽屉过渡自动静态化。"
                    : "Honors prefers-reduced-motion: pulse and drawer motion collapse cleanly to 0.01ms."}
                </span>
              </p>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
