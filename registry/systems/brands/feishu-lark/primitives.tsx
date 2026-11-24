import {
  AlertCircle,
  Check,
  Columns3,
  GanttChart,
  MessageSquareText,
  Sparkles,
  Table2,
} from "lucide-react";
import * as React from "react";

/**
 * Folded geometric pennant emblem in Universe Blue (#3370ff) & Lark Mint (#00d6b9).
 */
export function FeishuWingMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M4.5 7.5L15.8 4L13.1 14.2L4.5 11.4V7.5Z" fill="var(--fs-mint)" />
      <path d="M13.1 14.2L23.5 8.8L18 23L9.6 19.3L13.1 14.2Z" fill="var(--fs-primary)" />
      <path d="M9.6 19.3L13.1 14.2L18 16.6L9.6 19.3Z" fill="var(--fs-primary-hover)" />
    </svg>
  );
}

export type FsIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<FsIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<FsIconSize, number> = {
  xs: 1.75,
  sm: 1.65,
  md: 1.65,
  lg: 1.6,
};

export function FsIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FsIconSize;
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

export function FsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`fs-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function FsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`fs-skeleton ${className}`}
      style={{ borderRadius: "var(--fs-radius-xs)" }}
      aria-hidden="true"
    />
  );
}

export type FsButtonVariant = "primary" | "ai" | "soft" | "outline" | "ghost" | "danger";

export function FsButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: FsButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4.5 text-[14px] gap-2"
        : "h-8.5 px-3.5 text-[13px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--fs-primary)",
          color: "var(--fs-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "ai"
        ? {
            backgroundColor: "var(--fs-ai-soft)",
            color: "var(--fs-primary-text)",
            border: "1px solid var(--fs-ai-border)",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--fs-primary-soft)",
              color: "var(--fs-primary-text)",
              border: "1px solid var(--fs-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--fs-bg-elevated)",
                color: "var(--fs-ink)",
                border: "1px solid var(--fs-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--fs-danger-soft)",
                  color: "var(--fs-danger-ink)",
                  border: "1px solid var(--fs-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--fs-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`fs-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--fs-font-sans)",
        borderRadius: "var(--fs-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <FsSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export type FsTagTone = "neutral" | "blue" | "mint" | "success" | "warning" | "danger" | "purple";

/**
 * Crisp 4px Bitable soft status tag.
 */
export function FsTag({
  tone = "neutral",
  dot = false,
  interactive = false,
  onClick,
  children,
  className = "",
}: {
  tone?: FsTagTone;
  dot?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const palette: Record<FsTagTone, { bg: string; fg: string; dot: string; border: string }> = {
    neutral: {
      bg: "var(--fs-bg-subtle)",
      fg: "var(--fs-ink-secondary)",
      dot: "var(--fs-ink-muted)",
      border: "transparent",
    },
    blue: {
      bg: "var(--fs-primary-soft)",
      fg: "var(--fs-primary-text)",
      dot: "var(--fs-primary)",
      border: "var(--fs-primary-border)",
    },
    mint: {
      bg: "var(--fs-mint-soft)",
      fg: "var(--fs-mint-ink)",
      dot: "var(--fs-mint)",
      border: "transparent",
    },
    success: {
      bg: "var(--fs-success-soft)",
      fg: "var(--fs-success-ink)",
      dot: "var(--fs-success)",
      border: "transparent",
    },
    warning: {
      bg: "var(--fs-warning-soft)",
      fg: "var(--fs-warning-ink)",
      dot: "var(--fs-warning)",
      border: "transparent",
    },
    danger: {
      bg: "var(--fs-danger-soft)",
      fg: "var(--fs-danger-ink)",
      dot: "var(--fs-danger)",
      border: "transparent",
    },
    purple: {
      bg: "var(--fs-purple-soft)",
      fg: "var(--fs-purple-ink)",
      dot: "var(--fs-purple)",
      border: "transparent",
    },
  };

  const c = palette[tone];
  const baseClass = `inline-flex items-center gap-1.5 px-2 py-0.5 text-[12px] font-medium leading-[1.35] ${
    interactive ? "fs-control cursor-pointer hover:opacity-85" : ""
  } ${className}`;

  const sharedStyle: React.CSSProperties = {
    borderRadius: "var(--fs-radius-xs)",
    backgroundColor: c.bg,
    color: c.fg,
    border: `1px solid ${c.border}`,
    fontFamily: "var(--fs-font-sans)",
  };

  const content = (
    <>
      {dot ? (
        <span
          className="h-1.5 w-1.5 shrink-0"
          style={{ borderRadius: "var(--fs-radius-pill)", backgroundColor: c.dot }}
        />
      ) : null}
      <span>{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClass} style={sharedStyle}>
        {content}
      </button>
    );
  }

  return (
    <span className={baseClass} style={sharedStyle}>
      {content}
    </span>
  );
}

export interface FsViewTabOption<T extends string> {
  id: T;
  label: string;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  count?: number;
}

/**
 * Signature Bitable & workspace crisp segmented view tab bar.
 */
export function FsViewTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: FsViewTabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-0.5 p-0.5"
      style={{
        backgroundColor: "var(--fs-bg-subtle)",
        borderRadius: "var(--fs-radius-sm)",
        border: "1px solid var(--fs-border-subtle)",
      }}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className="fs-control inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 text-[12.5px] font-medium focus-visible:outline-none"
            style={{
              borderRadius: "var(--fs-radius-xs)",
              backgroundColor: active ? "var(--fs-bg-elevated)" : "transparent",
              color: active ? "var(--fs-primary-text)" : "var(--fs-ink-secondary)",
              boxShadow: active ? "var(--fs-shadow-sm)" : "none",
            }}
          >
            {item.icon ? <FsIcon icon={item.icon} size="xs" /> : null}
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span
                className="fs-tabular font-mono text-[11px]"
                style={{ color: active ? "var(--fs-primary-text)" : "var(--fs-ink-muted)" }}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function FsAvatar({
  initials,
  tone = "blue",
  size = "md",
  online = false,
}: {
  initials: string;
  tone?: "blue" | "mint" | "purple" | "warning";
  size?: "sm" | "md" | "lg";
  online?: boolean;
}) {
  const toneMap = {
    blue: { bg: "var(--fs-primary-soft)", fg: "var(--fs-primary-text)" },
    mint: { bg: "var(--fs-mint-soft)", fg: "var(--fs-mint-ink)" },
    purple: { bg: "var(--fs-purple-soft)", fg: "var(--fs-purple-ink)" },
    warning: { bg: "var(--fs-warning-soft)", fg: "var(--fs-warning-ink)" },
  };
  const dim =
    size === "sm"
      ? "h-6 w-6 text-[11px]"
      : size === "lg"
        ? "h-9 w-9 text-[13px]"
        : "h-7.5 w-7.5 text-[12px]";

  return (
    <span className="relative inline-flex shrink-0">
      <span
        className={`inline-flex items-center justify-center font-semibold select-none ${dim}`}
        style={{
          borderRadius: "var(--fs-radius-pill)",
          backgroundColor: toneMap[tone].bg,
          color: toneMap[tone].fg,
          border: "1px solid var(--fs-border-subtle)",
        }}
      >
        {initials}
      </span>
      {online ? (
        <span
          className="absolute right-0 bottom-0 h-2 w-2"
          style={{
            borderRadius: "var(--fs-radius-pill)",
            backgroundColor: "var(--fs-success)",
            boxShadow: "0 0 0 1.5px var(--fs-bg-elevated)",
          }}
        />
      ) : null}
    </span>
  );
}

export function FsInput({
  id,
  label,
  hint,
  error,
  prefix,
  suffix,
  className = "",
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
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
          style={{ color: "var(--fs-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`fs-field-ring flex items-center gap-2 px-3 ${hasError ? "fs-field-error" : ""}`}
        style={{
          borderRadius: "var(--fs-radius-sm)",
          backgroundColor: "var(--fs-bg-elevated)",
          border: `1px solid ${hasError ? "var(--fs-danger)" : "var(--fs-border)"}`,
        }}
      >
        {prefix ? (
          <span className="shrink-0 text-[13px]" style={{ color: "var(--fs-ink-muted)" }}>
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-9 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--fs-font-sans)",
            color: "var(--fs-ink)",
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
          style={{ color: "var(--fs-danger-ink)" }}
        >
          <FsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--fs-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function FsSwitch({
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
        <div className="text-[13.5px] font-medium" style={{ color: "var(--fs-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--fs-ink-muted)" }}>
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
        className={`fs-control relative mt-0.5 inline-flex h-5.5 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--fs-radius-pill)",
          backgroundColor: checked ? "var(--fs-primary)" : "var(--fs-border-strong)",
        }}
      >
        <span
          className="block h-4.5 w-4.5 transition-transform duration-150"
          style={{
            borderRadius: "var(--fs-radius-pill)",
            backgroundColor: "var(--fs-primary-fg)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function FsCard({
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
      className={`p-4.5 ${className}`}
      style={{
        backgroundColor: elevated ? "var(--fs-bg-elevated)" : "var(--fs-bg-surface)",
        border: "1px solid var(--fs-border)",
        borderRadius: "var(--fs-radius-md)",
        boxShadow: elevated ? "var(--fs-shadow-sm)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function FeishuPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [viewMode, setViewMode] = React.useState<"grid" | "kanban" | "gantt">("grid");
  const [statusIdx, setStatusIdx] = React.useState(0);
  const [loadingBtn, setLoadingBtn] = React.useState(false);
  const [watermarkOn, setWatermarkOn] = React.useState(true);
  const [aiSync, setAiSync] = React.useState(true);
  const [domainInput, setDomainInput] = React.useState("acme");
  const [ssoUrl, setSsoUrl] = React.useState("http://insecure-idp");
  const ssoError =
    ssoUrl.length > 0 && !ssoUrl.startsWith("https://")
      ? isZh
        ? "企业 SAML / OIDC 端点必须以 https:// 开头"
        : "Enterprise SAML / OIDC endpoint must begin with https://"
      : undefined;

  const cycleStatuses: Array<{ tone: FsTagTone; zh: string; en: string }> = [
    { tone: "blue", zh: "研发中", en: "In Progress" },
    { tone: "warning", zh: "待联调", en: "Pending QA" },
    { tone: "purple", zh: "设计评审", en: "Design Review" },
    { tone: "success", zh: "已上线", en: "Shipped" },
    { tone: "danger", zh: "已阻塞", en: "Blocked" },
  ];
  const currentStatus = cycleStatuses[statusIdx];

  const triggerSync = () => {
    setLoadingBtn(true);
    window.setTimeout(() => setLoadingBtn(false), 1000);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--fs-bg-canvas)",
        color: "var(--fs-ink)",
        fontFamily: "var(--fs-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--fs-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center"
              style={{
                borderRadius: "var(--fs-radius-md)",
                backgroundColor: "var(--fs-bg-surface)",
                border: "1px solid var(--fs-border)",
              }}
            >
              <FeishuWingMark className="h-6 w-6" />
            </div>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.015em]"
                style={{ fontFamily: "var(--fs-font-display)", color: "var(--fs-ink)" }}
              >
                {isZh ? "飞书 Universe 核心原语" : "Feishu / Lark Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--fs-ink-muted)" }}>
                {isZh
                  ? "宇宙蓝信号阶梯、6px–8px 利落办公圆角、多维表格状态标签与行内批注规范"
                  : "Universe Blue hierarchy, crisp 6px–8px radii, Bitable tags, and inline doc comments"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FsTag tone="blue" dot>
              Universe Blue
            </FsTag>
            <FsTag tone="mint">{isZh ? "6px–8px 利落圆角" : "6px–8px Radii"}</FsTag>
            <FsTag tone="neutral">Inter · JetBrains Mono</FsTag>
          </div>
        </header>

        {/* 1. Surface & Brand Token Swatches */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
            {isZh ? "中性办公表面与宇宙蓝色阶" : "Workspace Surfaces & Universe Blue Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--fs-bg-canvas", hex: "#FFFFFF / #14161A" },
              { name: "Sidebar", cssVar: "--fs-bg-sidebar", hex: "#F5F6F7 / #1D2026" },
              { name: "Surface", cssVar: "--fs-bg-surface", hex: "#F8F9FA / #252932" },
              { name: "Primary", cssVar: "--fs-primary", hex: "#3370FF / #4E83FD" },
              { name: "Lark Mint", cssVar: "--fs-mint", hex: "#00D6B9" },
              { name: "Crisp Ink", cssVar: "--fs-ink", hex: "#1F2329 / #F0F2F5" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--fs-border)",
                  borderRadius: "var(--fs-radius-md)",
                  backgroundColor: "var(--fs-bg-elevated)",
                }}
              >
                <div className="h-13 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--fs-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="fs-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--fs-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. View Switcher, Buttons & Bitable Soft Status Tags */}
        <div className="grid gap-5 lg:grid-cols-2">
          <FsCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
                {isZh ? "多维表格视图切换与按钮层级" : "Bitable View Tabs & Action Scale"}
              </h2>
              <FsViewTabs
                ariaLabel={isZh ? "视图模式" : "View mode"}
                value={viewMode}
                onChange={setViewMode}
                items={[
                  { id: "grid", label: isZh ? "表格" : "Grid", icon: Table2, count: 14 },
                  { id: "kanban", label: isZh ? "看板" : "Kanban", icon: Columns3 },
                  { id: "gantt", label: isZh ? "甘特" : "Gantt", icon: GanttChart },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FsButton variant="primary" loading={loadingBtn} onClick={triggerSync}>
                {isZh ? "同步多维表格" : "Sync Bitable"}
              </FsButton>
              <FsButton variant="ai">
                <FsIcon icon={Sparkles} size="xs" />
                {isZh ? "智能伙伴整理" : "Feishu AI"}
              </FsButton>
              <FsButton variant="soft">{isZh ? "分享文档" : "Share Doc"}</FsButton>
              <FsButton variant="outline">{isZh ? "导出 PDF" : "Export PDF"}</FsButton>
              <FsButton variant="ghost" size="sm">
                {isZh ? "筛选" : "Filter"}
              </FsButton>
              <FsButton variant="danger" size="sm">
                {isZh ? "移出群组" : "Remove"}
              </FsButton>
              <FsButton variant="primary" disabled size="sm">
                {isZh ? "只读权限" : "Read Only"}
              </FsButton>
            </div>

            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--fs-border)" }}
            >
              <div className="flex items-center justify-between text-[12px]">
                <span style={{ color: "var(--fs-ink-secondary)" }}>
                  {isZh
                    ? "点击状态标签体验多维表格快速流转："
                    : "Click status tag to cycle Bitable state:"}
                </span>
                <FsTag
                  tone={currentStatus.tone}
                  dot
                  interactive
                  onClick={() => setStatusIdx((i) => (i + 1) % cycleStatuses.length)}
                >
                  {isZh ? currentStatus.zh : currentStatus.en}
                </FsTag>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <FsTag tone="blue">{isZh ? "进行中" : "Active"}</FsTag>
                <FsTag tone="mint">{isZh ? "外部协作者" : "External"}</FsTag>
                <FsTag tone="success">{isZh ? "已验收" : "Verified"}</FsTag>
                <FsTag tone="warning">{isZh ? "待确认" : "Review"}</FsTag>
                <FsTag tone="purple">{isZh ? "自动化触发" : "Automation"}</FsTag>
                <FsTag tone="danger">{isZh ? "高风险" : "High Risk"}</FsTag>
                <FsTag tone="neutral">{isZh ? "草稿" : "Draft"}</FsTag>
              </div>
            </div>
          </FsCard>

          {/* 3. Inline Comment Callout & Collaborator Stack */}
          <FsCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
                {isZh ? "云文档行内批注与智能伙伴条" : "Docs Inline Comment & AI Strip"}
              </h2>
              <div className="flex -space-x-1.5">
                <FsAvatar initials="林" tone="blue" size="sm" online />
                <FsAvatar initials="周" tone="mint" size="sm" online />
                <FsAvatar initials="陈" tone="purple" size="sm" />
              </div>
            </div>

            <div
              className="space-y-2.5 p-3.5 text-[13.5px] leading-[1.7]"
              style={{
                backgroundColor: "var(--fs-bg-doc)",
                border: "1px solid var(--fs-border)",
                borderRadius: "var(--fs-radius-sm)",
                color: "var(--fs-ink)",
              }}
            >
              <p>
                {isZh ? "四季度产品发布评审会定于周四下午执行，核心阻塞项是" : "Q4 launch review runs Thursday afternoon; the primary blocker is "}
                <span
                  className="px-1 py-0.5 font-medium"
                  style={{
                    backgroundColor: "var(--fs-comment-highlight)",
                    borderBottom: "2px solid var(--fs-comment-border)",
                    borderRadius: "var(--fs-radius-xs)",
                  }}
                >
                  {isZh ? "亚太区多租户 SSO 回源延时需压降至 120ms 内" : "APAC multi-tenant SSO latency under 120ms"}
                </span>
                {isZh ? "，完成后自动同步至多维表格甘特视图。" : ", synced automatically to the Bitable Gantt timeline."}
              </p>
              <div
                className="flex items-center justify-between gap-2 border-t pt-2.5 text-[12px]"
                style={{ borderColor: "var(--fs-border-subtle)", color: "var(--fs-ink-muted)" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FsIcon icon={MessageSquareText} size="xs" />
                  <span>{isZh ? "周明哲 批注：新加坡节点压测报告已附在下方" : "Mingzhe commented: SG benchmark linked below"}</span>
                </span>
                <FsTag tone="success">{isZh ? "已解决" : "Resolved"}</FsTag>
              </div>
            </div>

            <div
              className="flex items-center justify-between gap-3 px-3 py-2.5"
              style={{
                backgroundColor: "var(--fs-ai-soft)",
                border: "1px solid var(--fs-ai-border)",
                borderRadius: "var(--fs-radius-sm)",
              }}
            >
              <div className="flex min-w-0 items-center gap-2 text-[12.5px]">
                <span
                  className="fs-ai-pulse h-2 w-2 shrink-0"
                  style={{
                    borderRadius: "var(--fs-radius-pill)",
                    backgroundColor: "var(--fs-ai-blue)",
                  }}
                />
                <span className="truncate font-medium" style={{ color: "var(--fs-primary-text)" }}>
                  {isZh ? "飞书智能伙伴已从本文档提取 3 条待办事项" : "Feishu AI extracted 3 action items from this doc"}
                </span>
              </div>
              <FsButton variant="primary" size="sm">
                {isZh ? "写入多维表格" : "Send to Base"}
              </FsButton>
            </div>
          </FsCard>
        </div>

        {/* 4. Inputs, Switches & Loading Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <FsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
              {isZh ? "企业表单与实时校验态" : "Enterprise Inputs & Live Validation"}
            </h2>
            <FsInput
              id="fs-prim-tenant"
              label={isZh ? "企业专属域名" : "Organization Subdomain"}
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              suffix={
                <span className="font-mono text-[12px]" style={{ color: "var(--fs-ink-muted)" }}>
                  .feishu.cn
                </span>
              }
              hint={isZh ? "团队成员将通过该域名发起企业 SSO 登录" : "Members sign in via SSO at this tenant host"}
            />
            <FsInput
              id="fs-prim-sso"
              label={isZh ? "IdP 单点登录回调地址（校验演示）" : "IdP SSO Endpoint (Validation)"}
              value={ssoUrl}
              onChange={(e) => setSsoUrl(e.target.value)}
              error={ssoError}
              suffix={!ssoError ? <FsIcon icon={Check} size="xs" /> : undefined}
            />
          </FsCard>

          <FsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--fs-ink)" }}>
              {isZh ? "安全策略开关与骨架占位" : "Security Switches & Loading State"}
            </h2>
            <FsSwitch
              checked={watermarkOn}
              onChange={setWatermarkOn}
              label={isZh ? "云文档与多维表格全局暗水印" : "Global Document & Bitable Watermark"}
              description={
                isZh
                  ? "阅读与导出页面自动叠加密级标识与成员工号"
                  : "Overlay member ID and sensitivity level across docs and tables"
              }
            />
            <FsSwitch
              checked={aiSync}
              onChange={setAiSync}
              label={isZh ? "会议妙记自动同步飞书智能伙伴" : "Auto-Sync Minutes to Feishu AI"}
              description={
                isZh
                  ? "会后自动提炼决议结论并关联对应项目任务行"
                  : "Extract decisions and map action rows automatically after meetings"
              }
            />
            <div
              className="space-y-2 border-t pt-3"
              style={{ borderColor: "var(--fs-border)" }}
            >
              <div className="text-[12px]" style={{ color: "var(--fs-ink-muted)" }}>
                {isZh ? "知识库文档树加载骨架" : "Knowledge Tree Skeleton"}
              </div>
              <FsSkeleton className="h-3.5 w-4/5" />
              <FsSkeleton className="h-3.5 w-2/3" />
            </div>
          </FsCard>
        </div>
      </div>
    </div>
  );
}
