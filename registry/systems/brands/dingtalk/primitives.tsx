import {
  AlertCircle,
  BellRing,
  Building2,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Send,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric lightning-diamond emblem for DingTalk Blue brand surfaces.
 */
export function DingSparkMark({
  className = "h-6 w-6",
  framed = false,
}: {
  className?: string;
  framed?: boolean;
}) {
  if (framed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center ${className}`}
        style={{
          borderRadius: "var(--dt-radius-sm)",
          backgroundColor: "var(--dt-brand-blue)",
          color: "#ffffff",
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-[68%] w-[68%]" fill="none">
          <path
            d="M12 2.4L21.2 12L12 21.6L2.8 12L12 2.4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.42"
          />
          <path
            d="M13.3 5.5L7.4 13.1H11.9L10.7 18.5L16.6 10.9H12.1L13.3 5.5Z"
            fill="currentColor"
          />
        </svg>
      </span>
    );
  }

  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="7"
        fill="var(--dt-brand-blue)"
      />
      <path
        d="M14 5.2L22.4 14L14 22.8L5.6 14L14 5.2Z"
        stroke="#ffffff"
        strokeWidth="1.35"
        strokeOpacity="0.38"
      />
      <path
        d="M15.2 7.8L9.6 15H13.8L12.7 20.2L18.4 13H14.2L15.2 7.8Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export type DtIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<DtIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<DtIconSize, number> = {
  xs: 1.8,
  sm: 1.7,
  md: 1.7,
  lg: 1.6,
};

export function DtIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DtIconSize;
  className?: string;
}) {
  return (
    <Icon
      size={ICON_PX[size]}
      strokeWidth={ICON_STROKE[size]}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function DtSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`dt-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DtSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`dt-skeleton ${className}`}
      style={{ borderRadius: "var(--dt-radius-xs)" }}
      aria-hidden="true"
    />
  );
}

export type DtButtonVariant = "primary" | "cta" | "soft" | "outline" | "ghost" | "danger";

export function DtButton({
  variant = "primary",
  size = "md",
  pill,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: DtButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;
  const isPill = pill ?? variant === "cta";

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[14.5px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--dt-primary)",
          color: "var(--dt-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "cta"
        ? {
            backgroundColor: "var(--dt-cta-bg)",
            color: "var(--dt-cta-fg)",
            border: "1px solid transparent",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--dt-primary-soft)",
              color: "var(--dt-primary-text)",
              border: "1px solid var(--dt-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--dt-bg-elevated)",
                color: "var(--dt-ink)",
                border: "1px solid var(--dt-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--dt-danger-soft)",
                  color: "var(--dt-danger-ink)",
                  border: "1px solid var(--dt-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--dt-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`dt-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--dt-font-sans)",
        borderRadius: isPill ? "var(--dt-radius-pill)" : "var(--dt-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <DtSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature DingTalk DING Read-Receipt Badge (e.g. 已读 18/20 · 2人未读 or 全部已读).
 */
export function DtReadReceiptBadge({
  readCount,
  totalCount,
  dinged = false,
  expanded = false,
  onClick,
  locale = "zh",
  className = "",
}: {
  readCount: number;
  totalCount: number;
  dinged?: boolean;
  expanded?: boolean;
  onClick?: () => void;
  locale?: "zh" | "en";
  className?: string;
}) {
  const isZh = locale === "zh";
  const unread = Math.max(0, totalCount - readCount);
  const allRead = unread === 0;

  const badgeStyle: React.CSSProperties = allRead
    ? {
        backgroundColor: "var(--dt-success-soft)",
        color: "var(--dt-success-ink)",
        border: "1px solid transparent",
      }
    : dinged
      ? {
          backgroundColor: "var(--dt-warning-soft)",
          color: "var(--dt-warning-ink)",
          border: "1px solid transparent",
        }
      : {
          backgroundColor: "var(--dt-primary-soft)",
          color: "var(--dt-primary-text)",
          border: "1px solid var(--dt-primary-border)",
        };

  const label = allRead
    ? isZh
      ? `全部已读 ${totalCount}/${totalCount}`
      : `All read ${totalCount}/${totalCount}`
    : isZh
      ? `已读 ${readCount}/${totalCount}${dinged ? " · 已 DING" : ""}`
      : `Read ${readCount}/${totalCount}${dinged ? " · DING sent" : ""}`;

  const content = (
    <>
      {allRead ? (
        <DtIcon icon={CheckCheck} size="xs" />
      ) : (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dinged ? "dt-ding-pulse" : ""}`}
          style={{ backgroundColor: dinged ? "var(--dt-warning)" : "var(--dt-brand-blue)" }}
        />
      )}
      <span className="dt-tabular font-mono text-[11.5px] font-medium">{label}</span>
      {onClick && !allRead ? <DtIcon icon={ChevronRight} size="xs" className="opacity-75" /> : null}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onClick}
        className={`dt-control inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-0.5 focus-visible:outline-none hover:opacity-90 ${className}`}
        style={{
          borderRadius: "var(--dt-radius-pill)",
          ...badgeStyle,
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 ${className}`}
      style={{
        borderRadius: "var(--dt-radius-pill)",
        ...badgeStyle,
      }}
    >
      {content}
    </span>
  );
}

export type DtApprovalState = "pending" | "approved" | "rejected" | "urgent" | "transferred";

export function DtApprovalStatus({
  status,
  locale = "zh",
  className = "",
}: {
  status: DtApprovalState;
  locale?: "zh" | "en";
  className?: string;
}) {
  const isZh = locale === "zh";

  const config: Record<
    DtApprovalState,
    {
      label: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
      bg: string;
      ink: string;
      border: string;
    }
  > = {
    pending: {
      label: isZh ? "审批中" : "In Review",
      icon: Clock,
      bg: "var(--dt-warning-soft)",
      ink: "var(--dt-warning-ink)",
      border: "transparent",
    },
    approved: {
      label: isZh ? "已通过" : "Approved",
      icon: CheckCircle2,
      bg: "var(--dt-success-soft)",
      ink: "var(--dt-success-ink)",
      border: "transparent",
    },
    rejected: {
      label: isZh ? "已驳回" : "Rejected",
      icon: XCircle,
      bg: "var(--dt-danger-soft)",
      ink: "var(--dt-danger-ink)",
      border: "var(--dt-border-danger)",
    },
    urgent: {
      label: isZh ? "加急催办" : "Urgent DING",
      icon: BellRing,
      bg: "var(--dt-danger-soft)",
      ink: "var(--dt-danger-ink)",
      border: "var(--dt-border-danger)",
    },
    transferred: {
      label: isZh ? "已转交" : "Transferred",
      icon: Send,
      bg: "var(--dt-primary-soft)",
      ink: "var(--dt-primary-text)",
      border: "var(--dt-primary-border)",
    },
  };

  const item = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--dt-radius-pill)",
        backgroundColor: item.bg,
        color: item.ink,
        border: `1px solid ${item.border}`,
      }}
    >
      <DtIcon icon={item.icon} size="xs" />
      <span>{item.label}</span>
    </span>
  );
}

export function DtInput({
  id,
  label,
  hint,
  error,
  pill = false,
  prefix,
  suffix,
  className = "",
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  pill?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium"
          style={{ color: "var(--dt-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`dt-field-ring flex items-center gap-2 px-3 ${
          hasError ? "dt-input-error" : ""
        }`}
        style={{
          borderRadius: pill ? "var(--dt-radius-pill)" : "var(--dt-radius-sm)",
          backgroundColor: "var(--dt-bg-surface)",
          border: `1px solid ${hasError ? "var(--dt-danger)" : "var(--dt-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13px] font-medium"
            style={{ color: "var(--dt-ink-secondary)" }}
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-10 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--dt-font-sans)",
            color: "var(--dt-ink)",
          }}
          {...rest}
        />
        {suffix ? <div className="shrink-0">{suffix}</div> : null}
      </div>
      {hasError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--dt-danger-ink)" }}
        >
          <DtIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DtSwitch({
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
      <div className="min-w-0 space-y-0.5">
        <div className="text-[13.5px] font-medium" style={{ color: "var(--dt-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--dt-ink-muted)" }}>
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`dt-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--dt-radius-pill)",
          backgroundColor: checked ? "var(--dt-primary)" : "var(--dt-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--dt-radius-pill)",
            backgroundColor: checked ? "var(--dt-primary-fg)" : "var(--dt-bg-canvas)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function DtCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        backgroundColor: elevated ? "var(--dt-bg-elevated)" : "var(--dt-bg-surface)",
        border: "1px solid var(--dt-border)",
        borderRadius: "var(--dt-radius-lg)",
        boxShadow: elevated ? "var(--dt-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Lab (Rendered in ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function DingTalkPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [readCount, setReadCount] = React.useState(18);
  const [dingSent, setDingSent] = React.useState(false);
  const [approvalState, setApprovalState] = React.useState<DtApprovalState>("pending");
  const [submitting, setSubmitting] = React.useState(false);
  const [watermarkOn, setWatermarkOn] = React.useState(true);
  const [aiSlashOn, setAiSlashOn] = React.useState(true);
  const [corpName, setCorpName] = React.useState(isZh ? "星海数科（杭州）" : "Xinghai Tech HQ");
  const [mobile, setMobile] = React.useState("13958");

  React.useEffect(() => {
    setCorpName(isZh ? "星海数科（杭州）" : "Xinghai Tech HQ");
  }, [isZh]);

  const mobileError =
    mobile.length > 0 && mobile.length < 11
      ? isZh
        ? "请输入完整的 11 位企业绑定手机号"
        : "Enter a complete 11-digit corporate mobile number"
      : undefined;

  const triggerLoading = () => {
    setSubmitting(true);
    window.setTimeout(() => setSubmitting(false), 1000);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--dt-bg-canvas)",
        color: "var(--dt-ink)",
        fontFamily: "var(--dt-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--dt-border)" }}
        >
          <div className="flex items-center gap-3">
            <DingSparkMark className="h-10 w-10" />
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--dt-font-display)", color: "var(--dt-ink-display)" }}
              >
                {isZh ? "钉钉 DingTalk 核心原语" : "DingTalk Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--dt-ink-muted)" }}>
                {isZh
                  ? "企业工作台色彩阶梯、纯黑主按钮与钉钉蓝动作态、DING 已读回执与 OA 审批组件"
                  : "Enterprise workbench ladder, black hero CTA & DingTalk Blue actions, DING receipts, and OA statuses"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium"
              style={{
                borderRadius: "var(--dt-radius-pill)",
                backgroundColor: "var(--dt-primary-soft)",
                color: "var(--dt-primary-text)",
                border: "1px solid var(--dt-primary-border)",
              }}
            >
              <DtIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "AI 助理就绪" : "AI Assistant Ready"}</span>
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium"
              style={{
                borderRadius: "var(--dt-radius-pill)",
                backgroundColor: "var(--dt-success-soft)",
                color: "var(--dt-success-ink)",
              }}
            >
              <DtIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "组织已认证" : "Verified Org"}</span>
            </span>
          </div>
        </header>

        {/* 1. Surface & Brand Swatch Ladder */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
            {isZh ? "企业中性表面与钉钉蓝阶梯" : "Enterprise Surfaces & DingTalk Blue Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: isZh ? "纯白画布" : "Canvas", cssVar: "--dt-bg-canvas", hex: "#FFFFFF / #121417" },
              { name: isZh ? "工作台侧栏" : "Rail Well", cssVar: "--dt-bg-sidebar", hex: "#F5F7FA / #1B1E23" },
              { name: isZh ? "浅蓝提示底" : "Blue Soft", cssVar: "--dt-primary-soft", hex: "#E8F3FF / #172B45" },
              { name: isZh ? "动作钉钉蓝" : "Action Blue", cssVar: "--dt-primary", hex: "#0070E8 / #389BFF" },
              { name: isZh ? "官网黑胶囊" : "Hero CTA", cssVar: "--dt-cta-bg", hex: "#000000 / #FFFFFF" },
              { name: isZh ? "正文主墨色" : "Primary Ink", cssVar: "--dt-ink", hex: "#171A1D / #F2F4F8" },
            ].map((item) => (
              <div
                key={item.cssVar}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--dt-border)",
                  borderRadius: "var(--dt-radius-md)",
                  backgroundColor: "var(--dt-bg-elevated)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--dt-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="dt-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--dt-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Button Matrix & DING / OA Interactive Telemetry */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DtCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                {isZh ? "纯黑主按钮与钉钉蓝动作矩阵" : "Hero CTA & Action Button Matrix"}
              </h2>
              <span className="font-mono text-[11.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                6 Variants
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DtButton variant="cta" size="md">
                {isZh ? "免费使用钉钉" : "Start Free"}
              </DtButton>
              <DtButton variant="primary" loading={submitting} onClick={triggerLoading}>
                {isZh ? "同意审批" : "Approve OA"}
              </DtButton>
              <DtButton variant="soft">{isZh ? "DING 提醒" : "Send DING"}</DtButton>
              <DtButton variant="outline">{isZh ? "转交审批" : "Transfer"}</DtButton>
              <DtButton variant="ghost" size="sm">
                {isZh ? "查看记录" : "History"}
              </DtButton>
              <DtButton variant="danger" size="sm">
                {isZh ? "驳回申请" : "Reject"}
              </DtButton>
              <DtButton variant="primary" disabled size="sm">
                {isZh ? "已归档" : "Archived"}
              </DtButton>
            </div>

            <div
              className="space-y-2 border-t pt-3.5 text-[12.5px]"
              style={{ borderColor: "var(--dt-border)", color: "var(--dt-ink-muted)" }}
            >
              <p>
                {isZh
                  ? "官网入口优先采用高对比纯黑胶囊（cta）；工作台与审批流采用钉钉蓝（primary）承载核心提交与批复动作。"
                  : "Use stark black pills (cta) for top-level marketing entry and DingTalk Blue (primary) inside operational workbench tasks."}
              </p>
            </div>
          </DtCard>

          <DtCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                {isZh ? "DING 已读回执与 OA 审批状态" : "DING Read Receipts & OA Status"}
              </h2>
              <DtApprovalStatus status={approvalState} locale={locale} />
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 p-3.5"
              style={{
                borderRadius: "var(--dt-radius-md)",
                backgroundColor: "var(--dt-bg-surface)",
                border: "1px solid var(--dt-border)",
              }}
            >
              <div className="space-y-1">
                <div className="text-[13px] font-medium" style={{ color: "var(--dt-ink)" }}>
                  {isZh ? "全员季度安全合规通告" : "Quarterly Security Compliance Notice"}
                </div>
                <DtReadReceiptBadge
                  readCount={readCount}
                  totalCount={20}
                  dinged={dingSent}
                  locale={locale}
                  onClick={() => setReadCount((c) => (c >= 20 ? 16 : c + 1))}
                />
              </div>
              <div className="flex items-center gap-2">
                <DtButton
                  variant="soft"
                  size="sm"
                  onClick={() => {
                    setDingSent(true);
                    if (readCount >= 20) setReadCount(18);
                  }}
                >
                  <DtIcon icon={BellRing} size="xs" />
                  <span>{isZh ? "催办未读" : "DING Unread"}</span>
                </DtButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["pending", "approved", "rejected", "urgent", "transferred"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setApprovalState(st)}
                    className="dt-control cursor-pointer focus-visible:outline-none"
                    style={{
                      opacity: approvalState === st ? 1 : 0.62,
                    }}
                  >
                    <DtApprovalStatus status={st} locale={locale} />
                  </button>
                )
              )}
            </div>
          </DtCard>
        </div>

        {/* 3. Inputs, Switches & Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DtCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
              {isZh ? "企业表单与实时校验态" : "Enterprise Inputs & Live Validation"}
            </h2>
            <DtInput
              id="dt-prim-mobile"
              prefix="+86"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              label={isZh ? "员工手机号（实时校验）" : "Employee Mobile (Live Validation)"}
              placeholder={isZh ? "请输入 11 位手机号" : "Enter 11-digit mobile"}
              error={mobileError}
              suffix={
                <span className="text-[12.5px] font-medium" style={{ color: "var(--dt-primary-text)" }}>
                  {isZh ? "获取验证码" : "Get code"}
                </span>
              }
            />
            <DtInput
              id="dt-prim-org"
              value={corpName}
              onChange={(e) => setCorpName(e.target.value)}
              label={isZh ? "当前企业组织" : "Active Enterprise Tenant"}
              prefix={<DtIcon icon={Building2} size="xs" />}
              hint={isZh ? "审批流、水印策略与通讯录按组织隔离" : "Approvals, watermarks, and directory isolate per org"}
              suffix={<DtIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </DtCard>

          <DtCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
              {isZh ? "安全策略开关与审批加载骨架" : "Admin Switches & Loading Skeleton"}
            </h2>
            <DtSwitch
              checked={watermarkOn}
              onChange={setWatermarkOn}
              label={isZh ? "聊天与文档全域明水印" : "Global Chat & Docs Watermark"}
              description={
                isZh
                  ? "在企业群聊、审批详情与云盘中叠加姓名与工号尾号水印"
                  : "Overlay employee name and ID digits across org chats and OA approvals"
              }
            />
            <DtSwitch
              checked={aiSlashOn}
              onChange={setAiSlashOn}
              label={isZh ? "启用群聊「/」AI 助理快捷指令" : "Enable Slash AI Assistant Commands"}
              description={
                isZh
                  ? "支持在消息框输入 / 快速总结纪要、发起审批或查询规章制度"
                  : "Trigger summaries, OA creation, and policy lookup directly via /"
              }
            />
            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--dt-border)" }}
            >
              <div className="text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                {isZh ? "审批队列骨架占位" : "Approval Queue Skeleton"}
              </div>
              <DtSkeleton className="h-3.5 w-4/5" />
              <DtSkeleton className="h-3.5 w-3/5" />
              <DtSkeleton className="h-3.5 w-2/5" />
            </div>
          </DtCard>
        </div>
      </div>
    </div>
  );
}
