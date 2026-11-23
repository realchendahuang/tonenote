import {
  AlertCircle,
  Check,
  CheckCircle2,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room PrismCloud Studio split-prism emblem SVG (zero ByteDance/Arco trademarks).
 */
export function PrismArcMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--arc-primary)" />
      <path d="M16 6L25 23.5H19.4L16 16.5L12.6 23.5H7L16 6Z" fill="var(--arc-ink-on-primary)" />
      <rect x="13.5" y="21" width="5" height="2.5" rx="0.5" fill="var(--arc-primary)" />
    </svg>
  );
}

export function ArcoSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`arc-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function ArcoSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--arc-radius-xs)" }}
      className={`arc-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ArcoButtonVariant = "primary" | "secondary" | "outline" | "dashed" | "text" | "danger";
export type ArcoButtonSize = "sm" | "md" | "lg";

export function ArcoButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ArcoButtonVariant;
  size?: ArcoButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<ArcoButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-9 px-4 text-sm gap-2",
  };

  const styles: Record<ArcoButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--arc-primary)",
      color: "var(--arc-ink-on-primary)",
      borderColor: "var(--arc-primary)",
    },
    secondary: {
      backgroundColor: "var(--arc-fill-2)",
      color: "var(--arc-ink)",
      borderColor: "transparent",
    },
    outline: {
      backgroundColor: "var(--arc-bg-surface)",
      color: "var(--arc-primary-ink)",
      borderColor: "var(--arc-primary-border)",
    },
    dashed: {
      backgroundColor: "transparent",
      color: "var(--arc-ink)",
      borderColor: "var(--arc-border-strong)",
      borderStyle: "dashed",
    },
    text: {
      backgroundColor: "transparent",
      color: "var(--arc-primary-ink)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--arc-danger)",
      color: "var(--arc-ink-on-danger)",
      borderColor: "var(--arc-danger)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styles[variant],
        borderRadius: "var(--arc-radius-xs)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className={`arc-ctrl arc-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-90 active:opacity-80"} ${className}`}
      {...rest}
    >
      {loading ? <ArcoSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type ArcoTone = "neutral" | "primary" | "success" | "warning" | "danger" | "purple";

export function ArcoTag({
  tone = "neutral",
  children,
}: {
  tone?: ArcoTone;
  children: React.ReactNode;
}) {
  const toneMap: Record<ArcoTone, { bg: string; ink: string; border: string }> = {
    neutral: {
      bg: "var(--arc-fill-2)",
      ink: "var(--arc-ink-secondary)",
      border: "var(--arc-border)",
    },
    primary: {
      bg: "var(--arc-primary-soft)",
      ink: "var(--arc-primary-ink-soft)",
      border: "var(--arc-primary-border)",
    },
    success: {
      bg: "var(--arc-success-soft)",
      ink: "var(--arc-success-ink)",
      border: "var(--arc-success-border)",
    },
    warning: {
      bg: "var(--arc-warning-soft)",
      ink: "var(--arc-warning-ink)",
      border: "var(--arc-warning-border)",
    },
    danger: {
      bg: "var(--arc-danger-soft)",
      ink: "var(--arc-danger-ink)",
      border: "var(--arc-danger-border)",
    },
    purple: {
      bg: "var(--arc-purple-soft)",
      ink: "var(--arc-purple-ink)",
      border: "var(--arc-purple-border)",
    },
  };
  const t = toneMap[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--arc-radius-xs)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function ArcoCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-surface)",
        borderColor: "var(--arc-border)",
        borderRadius: "var(--arc-radius-sm)",
        boxShadow: "var(--arc-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function ArcoInput({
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
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  const errId = `${id}-err`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--arc-ink)] sm:text-sm">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: disabled ? "var(--arc-fill-2)" : "var(--arc-fill-1)",
          color: "var(--arc-ink)",
          borderColor: error ? "var(--arc-danger)" : "var(--arc-border-strong)",
          borderRadius: "var(--arc-radius-xs)",
        }}
        className={`arc-ctrl arc-focus w-full border px-3 py-1.5 text-sm placeholder:text-[var(--arc-ink-muted)] ${
          error ? "arc-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-65" : ""}`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--arc-danger-ink)" }}
          className="flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--arc-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function ArcoSwitch({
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
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--arc-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--arc-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--arc-primary)" : "var(--arc-fill-3)",
          borderRadius: "var(--arc-radius-pill)",
        }}
        className={`arc-ctrl arc-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--arc-ink-on-primary)" : "var(--arc-bg-surface)",
            borderRadius: "var(--arc-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="arc-ctrl flex h-4 w-4 items-center justify-center shadow-xs"
        >
          {checked ? (
            <Check size={10} strokeWidth={3} style={{ color: "var(--arc-primary)" }} />
          ) : null}
        </span>
      </button>
    </div>
  );
}

export function ArcoAlert({
  tone = "primary",
  title,
  message,
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: string;
  message: string;
}) {
  const styles = {
    primary: {
      bg: "var(--arc-primary-soft)",
      border: "var(--arc-primary-border)",
      ink: "var(--arc-primary-ink-soft)",
      Icon: Info,
    },
    success: {
      bg: "var(--arc-success-soft)",
      border: "var(--arc-success-border)",
      ink: "var(--arc-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--arc-warning-soft)",
      border: "var(--arc-warning-border)",
      ink: "var(--arc-warning-ink)",
      Icon: AlertCircle,
    },
    danger: {
      bg: "var(--arc-danger-soft)",
      border: "var(--arc-danger-border)",
      ink: "var(--arc-danger-ink)",
      Icon: AlertCircle,
    },
  }[tone];
  const Icon = styles.Icon;
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
        borderRadius: "var(--arc-radius-sm)",
      }}
      className="arc-fade-up flex items-start gap-2.5 border px-3.5 py-2.5 text-xs"
    >
      <Icon size={15} style={{ color: styles.ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0">
        <div style={{ color: styles.ink }} className="font-semibold">
          {title}
        </div>
        <div className="mt-0.5 text-[var(--arc-ink-secondary)]">{message}</div>
      </div>
    </div>
  );
}

export default function ArcoPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [fieldVal, setFieldVal] = React.useState("prism-cn-east");
  const [hasError, setHasError] = React.useState(true);
  const [autoAudit, setAutoAudit] = React.useState(true);
  const [motionActive, setMotionActive] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const runAsync = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 900);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  const fills = [
    { token: "--arc-fill-1", label: "Fill 1", role: isZh ? "表头 / 浅槽" : "Header / Well" },
    { token: "--arc-fill-2", label: "Fill 2", role: isZh ? "次要按钮 / 骨架" : "Secondary / Skel" },
    { token: "--arc-fill-3", label: "Fill 3", role: isZh ? "悬停填充态" : "Hover Fill" },
    { token: "--arc-fill-4", label: "Fill 4", role: isZh ? "按压激活态" : "Active Press" },
  ];

  const radii = [
    {
      token: "--arc-radius-xs",
      px: "2px",
      role: isZh ? "按钮 / 输入框 / 标签" : "Buttons, inputs, tags",
    },
    {
      token: "--arc-radius-sm",
      px: "4px",
      role: isZh ? "卡片 / 表格 / 提示条" : "Cards, tables, alerts",
    },
    { token: "--arc-radius-md", px: "6px", role: isZh ? "侧滑抽屉 / 弹窗" : "Drawers & modals" },
    { token: "--arc-radius-pill", px: "9999px", role: isZh ? "开关与状态圆点" : "Switches & dots" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--arc-bg-surface)",
          borderColor: "var(--arc-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PrismArcMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold text-[var(--arc-ink)] sm:text-base">
                {isZh ? "Arco Design · 企业原语实验室" : "Arco Design · Primitives Lab"}
              </h1>
              <p className="text-xs text-[var(--arc-ink-muted)]">
                {isZh
                  ? "#165DFF 几何蓝 · 2px–4px 控件秩序 · 四级中性灰阶梯"
                  : "#165DFF Arco Blue · 2px–4px crisp radii · 4-step neutral ladder"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <ArcoTag tone="primary">TN-BRAND-114</ArcoTag>
            <ArcoTag tone="success">WCAG AA+</ArcoTag>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
              <Layers size={15} style={{ color: "var(--arc-primary-ink)" }} />
              <span>{isZh ? "1. 六类按钮形态与异步态" : "1. Button Matrix & Async States"}</span>
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <ArcoButton variant="primary" loading={simLoading} onClick={runAsync}>
                {simLoading
                  ? isZh
                    ? "发布中…"
                    : "Deploying..."
                  : isZh
                    ? "主操作 Primary"
                    : "Primary"}
              </ArcoButton>
              <ArcoButton variant="secondary">{isZh ? "次要 Secondary" : "Secondary"}</ArcoButton>
              <ArcoButton variant="outline">{isZh ? "线框 Outline" : "Outline"}</ArcoButton>
              <ArcoButton variant="dashed">{isZh ? "虚线 Dashed" : "Dashed"}</ArcoButton>
              <ArcoButton variant="text">{isZh ? "文字 Text" : "Text"}</ArcoButton>
              <ArcoButton variant="danger">{isZh ? "危险 Danger" : "Danger"}</ArcoButton>
              <ArcoButton variant="primary" disabled>
                {isZh ? "禁用 Disabled" : "Disabled"}
              </ArcoButton>
            </div>

            <div className="space-y-2 border-t border-[var(--arc-border)] pt-3">
              <div className="text-xs font-medium text-[var(--arc-ink-muted)]">
                {isZh ? "语义状态标签（全双极 AA 校准）" : "Semantic Status Tags (Dual-Mode AA)"}
              </div>
              <div className="flex flex-wrap gap-2">
                <ArcoTag tone="neutral">{isZh ? "默认灰" : "Neutral"}</ArcoTag>
                <ArcoTag tone="primary">{isZh ? "审核中" : "In Review"}</ArcoTag>
                <ArcoTag tone="success">{isZh ? "已上线" : "Published"}</ArcoTag>
                <ArcoTag tone="warning">{isZh ? "配额告警" : "Quota Warn"}</ArcoTag>
                <ArcoTag tone="danger">{isZh ? "校验拦截" : "Blocked"}</ArcoTag>
                <ArcoTag tone="purple">{isZh ? "灰度实验" : "Canary"}</ArcoTag>
              </div>
            </div>

            <ArcoAlert
              tone="primary"
              title={isZh ? "暗色模式主按钮对比度保护" : "Dark Mode Primary Contrast Guardrail"}
              message={
                isZh
                  ? "暗色模式主蓝提亮至 #6AA1FF 并自动配 #09152E 深海墨文字（7.04:1 AAA），绝不使用白字。"
                  : "In Dark Mode, --arc-primary steps up to #6AA1FF paired with #09152E ink (7.04:1 AAA)."
              }
            />
          </ArcoCard>

          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
              <Sparkles size={15} style={{ color: "var(--arc-primary-ink)" }} />
              <span>
                {isZh
                  ? "2. 四级中性灰阶梯与 2px–4px 几何"
                  : "2. 4-Step Gray Ladder & 2px–4px Radii"}
              </span>
            </h2>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {fills.map((f) => (
                <div
                  key={f.token}
                  style={{
                    backgroundColor: `var(${f.token})`,
                    borderColor: "var(--arc-border)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="border p-2.5"
                >
                  <div className="text-xs font-semibold text-[var(--arc-ink)]">{f.label}</div>
                  <div
                    style={{ fontFamily: "var(--arc-font-mono)" }}
                    className="mt-0.5 truncate text-[10px] text-[var(--arc-ink-muted)]"
                  >
                    {f.token.replace("--arc-", "")}
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--arc-ink-secondary)]">{f.role}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[var(--arc-border)] pt-3">
              {radii.map((r) => (
                <div
                  key={r.token}
                  style={{
                    backgroundColor: "var(--arc-fill-1)",
                    borderColor: "var(--arc-border)",
                    borderRadius: `var(${r.token})`,
                  }}
                  className="border p-2.5"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="arc-tabular text-sm font-bold">{r.px}</span>
                    <span
                      style={{ fontFamily: "var(--arc-font-mono)" }}
                      className="text-[10px] text-[var(--arc-ink-muted)]"
                    >
                      {r.token.replace("--arc-radius-", "r-")}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--arc-ink-secondary)]">{r.role}</div>
                </div>
              ))}
            </div>
          </ArcoCard>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "3. 表单校验边界与骨架屏" : "3. Form Validation & Skeletons"}</span>
              </h2>
              <ArcoButton variant="secondary" size="sm" onClick={() => setHasError((v) => !v)}>
                {hasError
                  ? isZh
                    ? "切换正常态"
                    : "Clear Error"
                  : isZh
                    ? "模拟报错态"
                    : "Trigger Error"}
              </ArcoButton>
            </div>

            <ArcoInput
              id="arc-lab-tenant"
              label={isZh ? "租户命名空间标识符" : "Tenant Namespace Slug"}
              hint={
                isZh
                  ? "仅允许小写字母、数字和短横线"
                  : "Lowercase letters, digits, and hyphens only"
              }
              value={fieldVal}
              onChange={setFieldVal}
              error={
                hasError
                  ? isZh
                    ? "该命名空间已被华东集群占用，请追加后缀。"
                    : "Namespace is already bound in cn-east; append a unique suffix."
                  : undefined
              }
            />

            <ArcoSwitch
              checked={autoAudit}
              onChange={setAutoAudit}
              label={isZh ? "启用变更集自动合规巡检" : "Auto-run compliance check on publish"}
              description={
                isZh
                  ? "每次推送令牌前自动核验 WCAG 对比度与键名冲突。"
                  : "Validates WCAG contrast and token collisions before every release."
              }
            />

            <div className="space-y-2 border-t border-[var(--arc-border)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--arc-ink-muted)]">
                <span>{isZh ? "表格数据行骨架占位" : "Pro Table Hydration Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--arc-primary-ink)]">
                  <ArcoSpinner size={11} />
                  <span>{isZh ? "加载中" : "Syncing"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <ArcoSkeleton className="col-span-4 h-3.5" />
                <ArcoSkeleton className="col-span-5 h-3.5" />
                <ArcoSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <ArcoSkeleton className="col-span-3 h-3.5" />
                <ArcoSkeleton className="col-span-6 h-3.5" />
                <ArcoSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </ArcoCard>

          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. Arco 标准减速动效轨道" : "4. Arco Standard Deceleration Tracks"}
              </h2>
              <ArcoButton variant="secondary" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放曲线" : "Replay"}</span>
              </ArcoButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
              {isZh
                ? "所有控件共享 cubic-bezier(0.34, 0.69, 0.1, 1) 减速曲线：起步迅捷、落位克制无过冲，匹配高频率企业表单与抽屉操作。"
                : "Controls share cubic-bezier(0.34, 0.69, 0.1, 1): snappy onset and taut deceleration with zero bounce."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh ? "填充与边框微交互 · 120ms" : "Fill & border micro-state · 120ms",
                  ms: 120,
                },
                { label: isZh ? "标签与密度切换 · 180ms" : "Tab & density swap · 180ms", ms: 180 },
                {
                  label: isZh ? "右侧检查抽屉滑入 · 220ms" : "Inspection drawer slide · 220ms",
                  ms: 220,
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--arc-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--arc-font-mono)" }} className="arc-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--arc-fill-2)",
                      borderRadius: "var(--arc-radius-xs)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--arc-primary)",
                        borderRadius: "var(--arc-radius-xs)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${track.ms * 2.1}ms cubic-bezier(0.34, 0.69, 0.1, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </ArcoCard>
        </div>
      </main>
    </div>
  );
}
