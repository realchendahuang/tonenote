import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Qingzhou Ops ERP four-quadrant enterprise grid SVG mark
 * (zero Element Plus or Ele.me trademarks).
 */
export function QingzhouMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--elp-primary)" />
      <rect x="6" y="6" width="8.5" height="8.5" rx="1.5" fill="var(--elp-on-primary)" />
      <rect
        x="17.5"
        y="6"
        width="8.5"
        height="8.5"
        rx="1.5"
        fill="var(--elp-brand-signal)"
        stroke="var(--elp-on-primary)"
        strokeWidth="1.5"
      />
      <rect
        x="6"
        y="17.5"
        width="8.5"
        height="8.5"
        rx="1.5"
        stroke="var(--elp-on-primary)"
        strokeWidth="1.8"
      />
      <rect x="17.5" y="17.5" width="8.5" height="8.5" rx="1.5" fill="var(--elp-on-primary)" />
    </svg>
  );
}

export function ElpSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`elp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function ElpSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--elp-radius-sm)" }}
      className={`elp-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ElpButtonVariant = "primary" | "default" | "plain" | "dashed" | "text" | "danger";
export type ElpControlSize = "sm" | "md" | "lg";

export function ElpButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ElpButtonVariant;
  size?: ElpControlSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const heightVar: Record<ElpControlSize, string> = {
    sm: "var(--elp-control-sm)",
    md: "var(--elp-control-md)",
    lg: "var(--elp-control-lg)",
  };

  const padClass: Record<ElpControlSize, string> = {
    sm: "px-2.5 text-xs gap-1.5",
    md: "px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "px-5 text-sm gap-2",
  };

  const styleMap: Record<ElpButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--elp-primary)",
      color: "var(--elp-on-primary)",
      borderColor: "var(--elp-primary)",
    },
    default: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-ink-regular)",
      borderColor: "var(--elp-border)",
    },
    plain: {
      backgroundColor: "var(--elp-primary-soft)",
      color: "var(--elp-primary-ink)",
      borderColor: "var(--elp-primary-border)",
    },
    dashed: {
      backgroundColor: "transparent",
      color: "var(--elp-ink-regular)",
      borderColor: "var(--elp-border)",
      borderStyle: "dashed",
    },
    text: {
      backgroundColor: "transparent",
      color: "var(--elp-primary-ink)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--elp-danger)",
      color: "var(--elp-on-danger)",
      borderColor: "var(--elp-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        height: heightVar[size],
        borderRadius: "var(--elp-radius-sm)",
        ...styleMap[variant],
      }}
      className={`elp-ctrl elp-focus inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap ${
        padClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:brightness-95 active:brightness-90"} ${className}`}
      {...rest}
    >
      {loading ? <ElpSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type ElpTone = "primary" | "success" | "warning" | "danger" | "info";
export type ElpTagEffect = "light" | "plain" | "dark";

export function ElpTag({
  tone = "primary",
  effect = "light",
  className = "",
  children,
}: {
  tone?: ElpTone;
  effect?: ElpTagEffect;
  className?: string;
  children: React.ReactNode;
}) {
  const lightMap: Record<ElpTone, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--elp-primary-soft)",
      color: "var(--elp-primary-ink)",
      borderColor: "var(--elp-primary-border)",
    },
    success: {
      backgroundColor: "var(--elp-success-soft)",
      color: "var(--elp-success-ink)",
      borderColor: "var(--elp-success-border)",
    },
    warning: {
      backgroundColor: "var(--elp-warning-soft)",
      color: "var(--elp-warning-ink)",
      borderColor: "var(--elp-warning-border)",
    },
    danger: {
      backgroundColor: "var(--elp-danger-soft)",
      color: "var(--elp-danger-ink)",
      borderColor: "var(--elp-danger-border)",
    },
    info: {
      backgroundColor: "var(--elp-info-soft)",
      color: "var(--elp-info-ink)",
      borderColor: "var(--elp-info-border)",
    },
  };

  const plainMap: Record<ElpTone, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-primary-ink)",
      borderColor: "var(--elp-primary-border)",
    },
    success: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-success-ink)",
      borderColor: "var(--elp-success-border)",
    },
    warning: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-warning-ink)",
      borderColor: "var(--elp-warning-border)",
    },
    danger: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-danger-ink)",
      borderColor: "var(--elp-danger-border)",
    },
    info: {
      backgroundColor: "var(--elp-bg)",
      color: "var(--elp-info-ink)",
      borderColor: "var(--elp-info-border)",
    },
  };

  const darkMap: Record<ElpTone, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--elp-primary)",
      color: "var(--elp-on-primary)",
      borderColor: "var(--elp-primary)",
    },
    success: {
      backgroundColor: "var(--elp-success)",
      color: "var(--elp-on-success)",
      borderColor: "var(--elp-success)",
    },
    warning: {
      backgroundColor: "var(--elp-warning)",
      color: "var(--elp-on-warning)",
      borderColor: "var(--elp-warning)",
    },
    danger: {
      backgroundColor: "var(--elp-danger)",
      color: "var(--elp-on-danger)",
      borderColor: "var(--elp-danger)",
    },
    info: {
      backgroundColor: "var(--elp-bg-fill)",
      color: "var(--elp-ink)",
      borderColor: "var(--elp-border)",
    },
  };

  const resolvedStyle =
    effect === "light" ? lightMap[tone] : effect === "plain" ? plainMap[tone] : darkMap[tone];

  return (
    <span
      style={{
        borderRadius: "var(--elp-radius-sm)",
        ...resolvedStyle,
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function ElpCard({
  header,
  extra,
  className = "",
  bodyClassName = "p-4 sm:p-5",
  children,
}: {
  header?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--elp-bg)",
        borderColor: "var(--elp-border-light)",
        borderRadius: "var(--elp-radius-md)",
        boxShadow: "var(--elp-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {header ? (
        <div
          style={{ borderColor: "var(--elp-border-lighter)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
        >
          <div className="min-w-0 text-sm font-semibold text-[var(--elp-ink)]">{header}</div>
          {extra ? <div className="shrink-0">{extra}</div> : null}
        </div>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function ElpInput({
  id,
  label,
  required = false,
  hint,
  error,
  value,
  onChange,
  placeholder,
  size = "md",
  disabled = false,
  type = "text",
  prefix,
}: {
  id: string;
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  size?: ElpControlSize;
  disabled?: boolean;
  type?: string;
  prefix?: React.ReactNode;
}) {
  const heightVar: Record<ElpControlSize, string> = {
    sm: "var(--elp-control-sm)",
    md: "var(--elp-control-md)",
    lg: "var(--elp-control-lg)",
  };

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="flex items-center gap-1 text-xs font-medium text-[var(--elp-ink-regular)] sm:text-sm"
        >
          {required ? (
            <span aria-hidden="true" style={{ color: "var(--elp-danger-ink)" }}>
              *
            </span>
          ) : null}
          <span>{label}</span>
        </label>
      ) : null}
      <div
        style={{
          height: heightVar[size],
          backgroundColor: disabled ? "var(--elp-bg-fill)" : "var(--elp-bg)",
          borderColor: error ? "var(--elp-danger)" : "var(--elp-border)",
          borderRadius: "var(--elp-radius-sm)",
        }}
        className={`elp-ctrl elp-focus flex items-center gap-2 border px-3 ${
          error ? "elp-input-error" : ""
        } ${disabled ? "opacity-65" : ""}`}
      >
        {prefix ? <span className="shrink-0 text-[var(--elp-ink-muted)]">{prefix}</span> : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          aria-invalid={Boolean(error) || undefined}
          onChange={(e) => onChange(e.target.value)}
          className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--elp-ink)] outline-none placeholder:text-[var(--elp-ink-muted)] sm:text-sm"
        />
      </div>
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--elp-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--elp-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function ElpSwitch({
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
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--elp-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--elp-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--elp-primary)" : "var(--elp-border-strong)",
          borderRadius: "var(--elp-radius-pill)",
        }}
        className={`elp-ctrl elp-focus relative inline-flex h-5 w-10 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--elp-on-primary)" : "var(--elp-bg)",
            borderRadius: "var(--elp-radius-pill)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--elp-dur-base) var(--elp-ease-standard)",
          }}
          className="block h-4 w-4 shadow-xs"
        />
      </button>
    </div>
  );
}

export function ElpAlert({
  tone = "primary",
  title,
  description,
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: string;
  description?: string;
}) {
  const map: Record<
    "primary" | "success" | "warning" | "danger",
    { bg: string; border: string; ink: string; Icon: typeof Info }
  > = {
    primary: {
      bg: "var(--elp-primary-soft)",
      border: "var(--elp-primary-border)",
      ink: "var(--elp-primary-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--elp-success-soft)",
      border: "var(--elp-success-border)",
      ink: "var(--elp-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--elp-warning-soft)",
      border: "var(--elp-warning-border)",
      ink: "var(--elp-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--elp-danger-soft)",
      border: "var(--elp-danger-border)",
      ink: "var(--elp-danger-ink)",
      Icon: AlertCircle,
    },
  };

  const { bg, border, ink, Icon } = map[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: bg,
        borderColor: border,
        borderRadius: "var(--elp-radius-sm)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5"
    >
      <Icon size={16} style={{ color: ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0 text-xs sm:text-sm">
        <div style={{ color: ink }} className="font-semibold">
          {title}
        </div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--elp-ink-regular)]">
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function ElementPlusPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [size, setSize] = React.useState<ElpControlSize>("md");
  const [tagEffect, setTagEffect] = React.useState<ElpTagEffect>("light");
  const [skuCode, setSkuCode] = React.useState("QZ-SH-202604");
  const [showError, setShowError] = React.useState(false);
  const [autoAudit, setAutoAudit] = React.useState(true);
  const [page, setPage] = React.useState(2);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--elp-bg-page)",
        color: "var(--elp-ink)",
        fontFamily: "var(--elp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--elp-bg)",
          borderColor: "var(--elp-border-light)",
        }}
        className="border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <QingzhouMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold sm:text-lg">
                  {isZh ? "Element Plus 4px 原语实验室" : "Element Plus 4px Primitives Lab"}
                </h1>
                <ElpTag tone="primary" effect="light">
                  --elp-* · AA Verified
                </ElpTag>
              </div>
              <p className="mt-0.5 text-xs text-[var(--elp-ink-muted)]">
                {isZh
                  ? "标志性 #409EFF 信号蓝与 AA 校准主按钮、三档控件高度与浅底语义标签矩阵。"
                  : "Signature #409EFF signal paired with AA-calibrated fills, 3 control heights, and light-tint semantic tags."}
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--elp-bg-fill)",
              borderRadius: "var(--elp-radius-sm)",
            }}
            className="inline-flex items-center gap-1 p-1"
          >
            {(["sm", "md", "lg"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                style={{
                  backgroundColor: size === s ? "var(--elp-bg)" : "transparent",
                  color: size === s ? "var(--elp-primary-ink)" : "var(--elp-ink-muted)",
                  borderRadius: "var(--elp-radius-xs)",
                }}
                className="elp-ctrl elp-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
              >
                {s === "sm" ? "28px" : s === "md" ? "32px" : "40px"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* 1. Button Variants & States */}
        <ElpCard
          header={
            <span className="inline-flex items-center gap-2">
              <Layers size={15} style={{ color: "var(--elp-primary-ink)" }} />
              <span>
                {isZh
                  ? "1. 企业按钮矩阵（6 变体 × 加载 / 禁用态）"
                  : "1. Enterprise Button Matrix (6 Variants × Loading / Disabled)"}
              </span>
            </span>
          }
          extra={
            <span
              style={{ fontFamily: "var(--elp-font-mono)" }}
              className="elp-tabular text-xs text-[var(--elp-ink-muted)]"
            >
              radius: 4px · h: {size === "sm" ? "28px" : size === "md" ? "32px" : "40px"}
            </span>
          }
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <ElpButton variant="primary" size={size}>
              {isZh ? "提交审批" : "Submit Order"}
            </ElpButton>
            <ElpButton variant="default" size={size}>
              {isZh ? "导出表格" : "Export CSV"}
            </ElpButton>
            <ElpButton variant="plain" size={size}>
              {isZh ? "批量校验" : "Batch Check"}
            </ElpButton>
            <ElpButton variant="dashed" size={size}>
              {isZh ? "+ 新增筛选" : "+ Add Filter"}
            </ElpButton>
            <ElpButton variant="text" size={size}>
              {isZh ? "查看日志" : "Audit Log"}
            </ElpButton>
            <ElpButton variant="danger" size={size}>
              {isZh ? "冻结账号" : "Freeze Tenant"}
            </ElpButton>
            <ElpButton variant="primary" size={size} loading>
              {isZh ? "同步中" : "Syncing"}
            </ElpButton>
            <ElpButton variant="default" size={size} disabled>
              {isZh ? "已禁用" : "Disabled"}
            </ElpButton>
          </div>
        </ElpCard>

        {/* 2. Semantic Light-Tint / Plain / Dark Tags + Alerts */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ElpCard
            className="lg:col-span-6"
            header={
              isZh
                ? "2. 经典语义标签（Light / Plain / Dark）"
                : "2. Canonical Semantic Tags (Light / Plain / Dark)"
            }
            extra={
              <div className="flex items-center gap-1">
                {(["light", "plain", "dark"] as const).map((ef) => (
                  <button
                    key={ef}
                    type="button"
                    onClick={() => setTagEffect(ef)}
                    style={{
                      backgroundColor:
                        tagEffect === ef ? "var(--elp-primary-soft)" : "var(--elp-bg-fill)",
                      color: tagEffect === ef ? "var(--elp-primary-ink)" : "var(--elp-ink-muted)",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="elp-ctrl elp-focus cursor-pointer px-2 py-0.5 text-xs font-medium capitalize"
                  >
                    {ef}
                  </button>
                ))}
              </div>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <ElpTag tone="primary" effect={tagEffect}>
                  {isZh ? "审批中 · Primary" : "In Review"}
                </ElpTag>
                <ElpTag tone="success" effect={tagEffect}>
                  {isZh ? "已生效 · Success" : "Approved"}
                </ElpTag>
                <ElpTag tone="warning" effect={tagEffect}>
                  {isZh ? "待复核 · Warning" : "Pending Audit"}
                </ElpTag>
                <ElpTag tone="danger" effect={tagEffect}>
                  {isZh ? "已驳回 · Danger" : "Frozen"}
                </ElpTag>
                <ElpTag tone="info" effect={tagEffect}>
                  {isZh ? "已归档 · Info" : "Archived"}
                </ElpTag>
              </div>

              <div className="space-y-2.5 pt-1">
                <ElpAlert
                  tone="primary"
                  title={isZh ? "华东大区主数据已完成增量同步" : "East Region ERP catalog synced"}
                  description={
                    isZh
                      ? "共更新 1,248 条仓库 SKU 档案，所有字段均符合 WCAG 2.1 AA 对比标准。"
                      : "Updated 1,248 SKU rows with verified AA contrast across light-tint status badges."
                  }
                />
                <ElpAlert
                  tone="warning"
                  title={
                    isZh
                      ? "3 笔跨月采购单待财务总监二次复核"
                      : "3 cross-month POs await finance sign-off"
                  }
                />
              </div>
            </div>
          </ElpCard>

          {/* 3. Validated 4px Inputs & Switch */}
          <ElpCard
            className="lg:col-span-6"
            header={
              <span className="inline-flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>
                  {isZh
                    ? "3. 4px 表单校验、分页与加载骨架"
                    : "3. 4px Validation, Pagination & Skeleton"}
                </span>
              </span>
            }
            extra={
              <ElpButton variant="default" size="sm" onClick={() => setShowError((v) => !v)}>
                {showError
                  ? isZh
                    ? "清除校验报错"
                    : "Clear Error"
                  : isZh
                    ? "模拟校验报错"
                    : "Simulate Error"}
              </ElpButton>
            }
          >
            <div className="space-y-4">
              <ElpInput
                id="elp-lab-sku"
                required
                size={size}
                label={isZh ? "物料批次编码 (SKU Batch)" : "Warehouse SKU Batch Code"}
                hint={
                  isZh ? "规范格式：QZ-<大区两位>-<6位年月编号>" : "Format: QZ-<REGION>-<YYYYMM>"
                }
                value={skuCode}
                onChange={setSkuCode}
                error={
                  showError
                    ? isZh
                      ? "批次编码缺少有效校验位，请核对仓库主数据后重填。"
                      : "Batch code failed checksum verification against master catalog."
                    : undefined
                }
              />

              <ElpSwitch
                checked={autoAudit}
                onChange={setAutoAudit}
                label={isZh ? "保存时自动触发合规校验" : "Run compliance check on save"}
                description={
                  isZh
                    ? "开启后，采购单金额超过阈值时自动路由至法务审批节点。"
                    : "Automatically routes high-value POs to legal sign-off."
                }
              />

              {/* Classic Element Plus Background Pagination Bar */}
              <div
                style={{ borderColor: "var(--elp-border-lighter)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
              >
                <span className="elp-tabular text-xs text-[var(--elp-ink-muted)]">
                  {isZh ? "共 48 条 · 第 " : "Total 48 · Page "}
                  <strong className="text-[var(--elp-ink)]">{page}</strong> / 5
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={isZh ? "上一页" : "Previous page"}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    style={{
                      backgroundColor: "var(--elp-bg-fill)",
                      color: "var(--elp-ink-regular)",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="elp-ctrl elp-focus flex h-7 w-7 cursor-pointer items-center justify-center"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      style={{
                        backgroundColor: page === num ? "var(--elp-primary)" : "var(--elp-bg-fill)",
                        color: page === num ? "var(--elp-on-primary)" : "var(--elp-ink-regular)",
                        borderRadius: "var(--elp-radius-sm)",
                        fontFamily: "var(--elp-font-mono)",
                      }}
                      className="elp-ctrl elp-focus elp-tabular flex h-7 w-7 cursor-pointer items-center justify-center text-xs font-medium"
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label={isZh ? "下一页" : "Next page"}
                    onClick={() => setPage((p) => Math.min(5, p + 1))}
                    style={{
                      backgroundColor: "var(--elp-bg-fill)",
                      color: "var(--elp-ink-regular)",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="elp-ctrl elp-focus flex h-7 w-7 cursor-pointer items-center justify-center"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </ElpCard>
        </div>

        {/* 4. Theme-Chalk Motion & Loading Skeletons */}
        <ElpCard
          header={
            isZh
              ? "4. Theme-Chalk 平滑缓动轨道与表格骨架屏"
              : "4. Theme-Chalk Motion Curves & Table Skeletons"
          }
          extra={
            <ElpButton variant="default" size="sm" onClick={replayMotion}>
              {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
              <span>{isZh ? "重放动画" : "Replay"}</span>
            </ElpButton>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {[
                {
                  label: isZh ? "按钮与描边反馈 · 120ms" : "Input & button hover · 120ms",
                  ms: 120,
                },
                {
                  label: isZh ? "树节点与开关切换 · 180ms" : "Tree & switch toggle · 180ms",
                  ms: 180,
                },
                {
                  label: isZh ? "详情抽屉与告警浮现 · 220ms" : "Inspector drawer reveal · 220ms",
                  ms: 220,
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-[var(--elp-ink-regular)]">
                    <span>{track.label}</span>
                    <span
                      style={{ fontFamily: "var(--elp-font-mono)" }}
                      className="elp-tabular text-[var(--elp-ink-muted)]"
                    >
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--elp-bg-fill)",
                      borderRadius: "var(--elp-radius-pill)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--elp-brand-signal)",
                        borderRadius: "var(--elp-radius-pill)",
                        width: motionActive ? "100%" : "10%",
                        transition: `width ${track.ms * 2}ms var(--elp-ease-standard)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--elp-bg-fill-light)",
                borderColor: "var(--elp-border-lighter)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="space-y-2.5 border p-3.5 lg:col-span-5"
            >
              <div className="flex items-center justify-between text-xs text-[var(--elp-ink-muted)]">
                <span>{isZh ? "表格数据加载态" : "Table Row Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--elp-primary-ink)]">
                  <ElpSpinner size={11} />
                  <span>{isZh ? "查询中" : "Fetching"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <ElpSkeleton className="col-span-4 h-3.5" />
                <ElpSkeleton className="col-span-5 h-3.5" />
                <ElpSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <ElpSkeleton className="col-span-3 h-3.5" />
                <ElpSkeleton className="col-span-6 h-3.5" />
                <ElpSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </div>
        </ElpCard>
      </main>
    </div>
  );
}
