import {
  AlertCircle,
  ArrowUp,
  BookOpen,
  Check,
  FileSpreadsheet,
  FileText,
  Paperclip,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Original geometric crescent-horizon emblem for the Kimi design study.
 * Uses crisp stark ink with a Kimi Blue orbital beacon — zero proprietary trademark SVGs.
 */
export function KimiCrescentMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M17.8 5.2A9.2 9.2 0 1 0 22.8 17.6A7.2 7.2 0 1 1 17.8 5.2Z"
        fill="currentColor"
      />
      <path
        d="M4.5 22.5H23.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="20.4" cy="8.2" r="2.1" style={{ fill: "var(--km-primary)" }} />
    </svg>
  );
}

export interface KmSampleDoc {
  id: string;
  name: { zh: string; en: string };
  ext: "PDF" | "XLSX" | "MD" | "DOCX";
  pagesOrRows: { zh: string; en: string };
  size: string;
  chars: number;
}

export const KM_SAMPLE_DOCS: KmSampleDoc[] = [
  {
    id: "annual-report",
    name: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
    ext: "PDF",
    pagesOrRows: { zh: "148页", en: "148 pp" },
    size: "6.4 MB",
    chars: 486000,
  },
  {
    id: "financial-sheet",
    name: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
    ext: "XLSX",
    pagesOrRows: { zh: "12张工作表", en: "12 sheets" },
    size: "2.1 MB",
    chars: 218000,
  },
  {
    id: "arch-review",
    name: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
    ext: "MD",
    pagesOrRows: { zh: "42,600字", en: "42.6k chars" },
    size: "310 KB",
    chars: 42600,
  },
  {
    id: "benchmark-paper",
    name: { zh: "多文档检索评测基准.pdf", en: "MultiDoc_Retrieval_Bench.pdf" },
    ext: "PDF",
    pagesOrRows: { zh: "64页", en: "64 pp" },
    size: "4.8 MB",
    chars: 312000,
  },
];

export type KmIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<KmIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<KmIconSize, number> = {
  xs: 1.75,
  sm: 1.65,
  md: 1.65,
  lg: 1.55,
};

export function KmIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KmIconSize;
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

export function KmSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`km-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function KmSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`km-skeleton ${className}`}
      style={{ borderRadius: "var(--km-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type KmButtonVariant = "cta" | "primary" | "outline" | "soft" | "ghost" | "danger";

export function KmButton({
  variant = "cta",
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: KmButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[14.5px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "cta"
      ? {
          backgroundColor: "var(--km-cta-bg)",
          color: "var(--km-cta-fg)",
          border: "1px solid transparent",
        }
      : variant === "primary"
        ? {
            backgroundColor: "var(--km-primary)",
            color: "var(--km-primary-fg)",
            border: "1px solid transparent",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--km-primary-soft)",
              color: "var(--km-primary-text)",
              border: "1px solid var(--km-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--km-bg-elevated)",
                color: "var(--km-ink)",
                border: "1px solid var(--km-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--km-danger-soft)",
                  color: "var(--km-danger-ink)",
                  border: "1px solid var(--km-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--km-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`km-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-42" : "cursor-pointer hover:opacity-88"
      } ${className}`}
      style={{
        fontFamily: "var(--km-font-sans)",
        borderRadius: pill ? "var(--km-radius-pill)" : "var(--km-radius-btn)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <KmSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature Kimi document attachment pill with extension badge, page/size metadata, and remove action.
 */
export function KmFilePill({
  name,
  ext,
  meta,
  active = false,
  removable = false,
  onClick,
  onRemove,
  removeLabel = "移除附件",
  className = "",
}: {
  name: string;
  ext: string;
  meta?: string;
  active?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  removeLabel?: string;
  className?: string;
}) {
  const upper = ext.toUpperCase();
  const badgeStyle: React.CSSProperties =
    upper === "PDF"
      ? { backgroundColor: "var(--km-danger-soft)", color: "var(--km-danger-ink)" }
      : upper === "XLSX" || upper === "CSV"
        ? { backgroundColor: "var(--km-success-soft)", color: "var(--km-success-ink)" }
        : { backgroundColor: "var(--km-primary-soft)", color: "var(--km-primary-text)" };

  const ExtIcon = upper === "XLSX" || upper === "CSV" ? FileSpreadsheet : FileText;

  return (
    <div
      className={`km-control inline-flex max-w-full items-center gap-2 px-2.5 py-1.5 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      style={{
        borderRadius: "var(--km-radius-md)",
        backgroundColor: active ? "var(--km-primary-soft)" : "var(--km-bg-surface)",
        border: `1px solid ${active ? "var(--km-primary-border)" : "var(--km-border)"}`,
      }}
    >
      <span
        className="inline-flex shrink-0 items-center gap-1 px-1.5 py-0.5 font-mono text-[10px] font-semibold"
        style={{
          borderRadius: "var(--km-radius-sm)",
          ...badgeStyle,
        }}
      >
        <KmIcon icon={ExtIcon} size="xs" />
        <span>{upper}</span>
      </span>

      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-none"
        >
          <div
            className="truncate text-[12.5px] font-medium leading-[1.35]"
            style={{ color: "var(--km-ink)" }}
          >
            {name}
          </div>
          {meta ? (
            <div
              className="km-tabular truncate font-mono text-[10.5px]"
              style={{ color: "var(--km-ink-muted)" }}
            >
              {meta}
            </div>
          ) : null}
        </button>
      ) : (
        <div className="min-w-0 flex-1">
          <div
            className="truncate text-[12.5px] font-medium leading-[1.35]"
            style={{ color: "var(--km-ink)" }}
          >
            {name}
          </div>
          {meta ? (
            <div
              className="km-tabular truncate font-mono text-[10.5px]"
              style={{ color: "var(--km-ink-muted)" }}
            >
              {meta}
            </div>
          ) : null}
        </div>
      )}

      {removable && onRemove ? (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="km-control inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center hover:opacity-80 focus-visible:outline-none"
          style={{
            borderRadius: "var(--km-radius-pill)",
            color: "var(--km-ink-muted)",
          }}
        >
          <KmIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Interactive inline superscript footnote citation badge [1] in Kimi Blue.
 */
export function KmCitationBadge({
  index,
  active = false,
  label,
  onClick,
  className = "",
}: {
  index: number;
  active?: boolean;
  label?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label ?? `查看引用来源 ${index}`}
      onClick={onClick}
      className={`km-control km-tabular mx-0.5 inline-flex cursor-pointer items-center justify-center align-super font-mono text-[10.5px] font-semibold leading-none focus-visible:outline-none ${className}`}
      style={{
        minWidth: "20px",
        height: "18px",
        paddingInline: "5px",
        borderRadius: "var(--km-radius-pill)",
        backgroundColor: active ? "var(--km-primary)" : "var(--km-primary-soft)",
        color: active ? "var(--km-primary-fg)" : "var(--km-primary-text)",
        border: `1px solid ${active ? "var(--km-primary)" : "var(--km-primary-border)"}`,
      }}
    >
      [{index}]
    </button>
  );
}

export function KmTextField({
  id,
  label,
  hint,
  error,
  pill = false,
  prefix,
  suffix,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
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
          style={{ color: "var(--km-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`km-composer-ring flex items-center gap-2 px-3.5 ${
          hasError ? "km-input-error" : ""
        }`}
        style={{
          borderRadius: pill ? "var(--km-radius-pill)" : "var(--km-radius-btn)",
          backgroundColor: "var(--km-bg-elevated)",
          border: `1px solid ${hasError ? "var(--km-danger)" : "var(--km-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13.5px] font-medium"
            style={{ color: "var(--km-ink)" }}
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
            fontFamily: "var(--km-font-sans)",
            color: "var(--km-ink)",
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
          style={{ color: "var(--km-danger-ink)" }}
        >
          <KmIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--km-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type KmBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

export function KmBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: KmBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--km-primary-soft)",
          color: "var(--km-primary-text)",
          border: "1px solid var(--km-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--km-success-soft)",
            color: "var(--km-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "warning"
          ? {
              backgroundColor: "var(--km-warning-soft)",
              color: "var(--km-warning-ink)",
              border: "1px solid transparent",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--km-danger-soft)",
                color: "var(--km-danger-ink)",
                border: "1px solid var(--km-border-danger)",
              }
            : {
                backgroundColor: "var(--km-bg-subtle)",
                color: "var(--km-ink-secondary)",
                border: "1px solid var(--km-border-subtle)",
              };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--km-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function KmSwitch({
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
        <div className="text-[13.5px] font-medium" style={{ color: "var(--km-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--km-ink-muted)" }}>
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
        className={`km-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--km-radius-pill)",
          backgroundColor: checked ? "var(--km-primary)" : "var(--km-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--km-radius-pill)",
            backgroundColor: "var(--km-primary-fg)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function KmCard({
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
        backgroundColor: elevated ? "var(--km-bg-elevated)" : "var(--km-bg-surface)",
        border: "1px solid var(--km-border)",
        borderRadius: "var(--km-radius-lg)",
        boxShadow: elevated ? "var(--km-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const DEMO_CITATIONS = [
  {
    idx: 1,
    doc: { zh: "2026年度财报全文.pdf", en: "FY2026_Annual_Report.pdf" },
    page: "P.42",
    quote: {
      zh: "本报告期内，公司全年研发费用投入达人民币 48.6 亿元，较上年同期增长 24.6%，占总营业收入比重提升至 18.4%。",
      en: "Annual R&D expenditure reached RMB 4.86 billion, up 24.6% year over year and accounting for 18.4% of total revenue.",
    },
  },
  {
    idx: 2,
    doc: { zh: "分季度财报数据.xlsx", en: "Quarterly_Metrics.xlsx" },
    page: "Sheet 3 · B18",
    quote: {
      zh: "第四季度经营性现金流净额为 19.2 亿元，连续四个季度保持正向自由现金流，毛利率稳定在 61.3%。",
      en: "Q4 operating cash flow reached RMB 1.92 billion, maintaining positive free cash flow for four consecutive quarters at 61.3% gross margin.",
    },
  },
  {
    idx: 3,
    doc: { zh: "长上下文推理架构评审.md", en: "LongContext_Architecture.md" },
    page: "§4.2",
    quote: {
      zh: "当上下文窗口扩展至 200 万汉字级别时，稀疏块索引配合分片 KV 缓存可将首字延迟控制在 1.8 秒以内。",
      en: "At 2M-character context scale, sparse block indexing paired with sharded KV caching keeps time-to-first-token under 1.8 seconds.",
    },
  },
];

/* ==========================================================================
 * Interactive Primitives Showcase (Rendered in ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function KimiPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [attachedIds, setAttachedIds] = React.useState<string[]>([
    "annual-report",
    "financial-sheet",
    "arch-review",
  ]);
  const [activeCite, setActiveCite] = React.useState<number>(1);
  const [loadingCta, setLoadingCta] = React.useState(false);
  const [autoCite, setAutoCite] = React.useState(true);
  const [phoneVal, setPhoneVal] = React.useState("13910");
  const [keyAlias, setKeyAlias] = React.useState("moonshot-longdoc-prod");

  const phoneError =
    phoneVal.length > 0 && phoneVal.length < 11
      ? isZh
        ? "请输入完整的 11 位中国大陆手机号"
        : "Enter a complete 11-digit mobile number"
      : undefined;

  const activeQuote = DEMO_CITATIONS.find((c) => c.idx === activeCite) ?? DEMO_CITATIONS[0];
  const visibleDocs = KM_SAMPLE_DOCS.filter((doc) => attachedIds.includes(doc.id));

  const triggerLoading = () => {
    setLoadingCta(true);
    window.setTimeout(() => setLoadingCta(false), 1000);
  };

  return (
    <div
      className="km-paper-canvas min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--km-ink)",
        fontFamily: "var(--km-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--km-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center"
              style={{
                borderRadius: "var(--km-radius-md)",
                backgroundColor: "var(--km-bg-elevated)",
                color: "var(--km-ink)",
                border: "1px solid var(--km-border)",
                boxShadow: "var(--km-shadow-card)",
              }}
            >
              <KimiCrescentMark className="h-6 w-6" />
            </div>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
              >
                {isZh ? "Kimi 核心原语" : "Kimi Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--km-ink-muted)" }}>
                {isZh
                  ? "暖白纸感色阶、墨黑 10px 主按钮、文档附件胶囊与 Kimi 蓝可交互引用角标"
                  : "Warm paper ladder, stark 10px CTAs, document pills, and Kimi Blue footnote citations"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KmBadge tone="brand">200 万字上下文</KmBadge>
            <KmBadge tone="neutral">Inter · Noto Sans SC</KmBadge>
            <KmBadge tone="success">{isZh ? "引用溯源就绪" : "Citations Ready"}</KmBadge>
          </div>
        </header>

        {/* 1. Warm Paper Ladder & Stark + Blue Accent Swatches */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
            {isZh ? "暖白纸面与品牌信号色阶" : "Warm Paper Surfaces & Brand Signals"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Paper Canvas", cssVar: "--km-bg-canvas", hex: "#FBFAF9 / #141416" },
              { name: "Pure Sheet", cssVar: "--km-bg-elevated", hex: "#FFFFFF / #24252B" },
              { name: "Sidebar Sand", cssVar: "--km-bg-sidebar", hex: "#F3F2F0 / #1B1C20" },
              { name: "Stark CTA", cssVar: "--km-cta-bg", hex: "#141414 / #F4F4F6" },
              { name: "Kimi Blue", cssVar: "--km-primary", hex: "#1783FF / #2486FF" },
              { name: "Cite Tint", cssVar: "--km-primary-soft", hex: "#EEF6FF / #1A2C44" },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--km-border)",
                  borderRadius: "var(--km-radius-md)",
                  backgroundColor: "var(--km-bg-elevated)",
                }}
              >
                <div
                  className="h-14 w-full border-b"
                  style={{
                    backgroundColor: `var(${swatch.cssVar})`,
                    borderColor: "var(--km-border-subtle)",
                  }}
                />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--km-ink)" }}>
                    {swatch.name}
                  </div>
                  <div
                    className="km-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--km-ink-muted)" }}
                  >
                    {swatch.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. File Pill Tray, Buttons & Interactive Superscript Citations */}
        <div className="grid gap-5 lg:grid-cols-2">
          <KmCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
                {isZh ? "文档附件胶囊与按钮家族" : "Document Pills & Button Hierarchy"}
              </h2>
              {visibleDocs.length < 3 ? (
                <KmButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setAttachedIds(["annual-report", "financial-sheet", "arch-review"])}
                >
                  <KmIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "恢复示例文件" : "Restore docs"}</span>
                </KmButton>
              ) : (
                <KmBadge tone="neutral">
                  <KmIcon icon={Paperclip} size="xs" />
                  <span>{isZh ? `${visibleDocs.length} 个已挂载` : `${visibleDocs.length} attached`}</span>
                </KmBadge>
              )}
            </div>

            {/* Interactive removable file attachment pills */}
            <div className="flex flex-wrap gap-2">
              {visibleDocs.map((doc) => (
                <KmFilePill
                  key={doc.id}
                  name={doc.name[locale]}
                  ext={doc.ext}
                  meta={`${doc.pagesOrRows[locale]} · ${doc.size}`}
                  removable
                  removeLabel={isZh ? `移除 ${doc.name.zh}` : `Remove ${doc.name.en}`}
                  onRemove={() => setAttachedIds((prev) => prev.filter((id) => id !== doc.id))}
                />
              ))}
            </div>

            {/* Measured 10px Button Spectrum */}
            <div
              className="flex flex-wrap items-center gap-2 border-t pt-4"
              style={{ borderColor: "var(--km-border)" }}
            >
              <KmButton variant="cta" loading={loadingCta} onClick={triggerLoading}>
                <KmIcon icon={ArrowUp} size="xs" />
                <span>{isZh ? "立即解析" : "Analyze"}</span>
              </KmButton>
              <KmButton variant="primary">
                <KmIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "定位原文" : "Locate Source"}</span>
              </KmButton>
              <KmButton variant="soft">{isZh ? "深度研究" : "Deep Research"}</KmButton>
              <KmButton variant="outline">{isZh ? "导出简报" : "Export Brief"}</KmButton>
              <KmButton variant="ghost" size="sm">
                {isZh ? "重置筛选" : "Reset"}
              </KmButton>
              <KmButton variant="danger" size="sm">
                {isZh ? "吊销密钥" : "Revoke"}
              </KmButton>
              <KmButton variant="cta" disabled size="sm">
                {isZh ? "已禁用" : "Disabled"}
              </KmButton>
            </div>
          </KmCard>

          {/* Interactive Superscript Citation Live Lab */}
          <KmCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
                {isZh ? "可交互上标引用角标" : "Interactive Superscript Citations"}
              </h2>
              <KmBadge tone="brand">
                <KmIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "点击角标切换摘录" : "Click to inspect"}</span>
              </KmBadge>
            </div>

            <p className="text-[14.5px] leading-[1.75]" style={{ color: "var(--km-ink-body)" }}>
              {isZh ? (
                <>
                  综合多份财报与技术评审文档可见，年度研发投入同比增长 24.6% 且占营收比重升至
                  18.4%
                  <KmCitationBadge
                    index={1}
                    active={activeCite === 1}
                    label="查看来源 1：2026年度财报全文.pdf"
                    onClick={() => setActiveCite(1)}
                  />
                  ；第四季度经营性现金流达 19.2 亿元并保持 61.3% 稳定毛利
                  <KmCitationBadge
                    index={2}
                    active={activeCite === 2}
                    label="查看来源 2：分季度财报数据.xlsx"
                    onClick={() => setActiveCite(2)}
                  />
                  ；在 200 万字上下文规模下，稀疏块索引确保首字响应低于 1.8 秒
                  <KmCitationBadge
                    index={3}
                    active={activeCite === 3}
                    label="查看来源 3：长上下文推理架构评审.md"
                    onClick={() => setActiveCite(3)}
                  />
                  。
                </>
              ) : (
                <>
                  Cross-document synthesis confirms annual R&D grew 24.6% YoY to 18.4% of revenue
                  <KmCitationBadge
                    index={1}
                    active={activeCite === 1}
                    label="Inspect source 1: FY2026 Annual Report"
                    onClick={() => setActiveCite(1)}
                  />
                  , Q4 operating cash flow reached RMB 1.92B at 61.3% gross margin
                  <KmCitationBadge
                    index={2}
                    active={activeCite === 2}
                    label="Inspect source 2: Quarterly Metrics"
                    onClick={() => setActiveCite(2)}
                  />
                  , and sparse block indexing keeps 2M-char TTFT under 1.8 seconds
                  <KmCitationBadge
                    index={3}
                    active={activeCite === 3}
                    label="Inspect source 3: Long-Context Architecture"
                    onClick={() => setActiveCite(3)}
                  />
                  .
                </>
              )}
            </p>

            {/* Matched source quote preview */}
            <div
              key={activeQuote.idx}
              className="km-cite-pulse space-y-1.5 border p-3.5"
              style={{
                borderRadius: "var(--km-radius-md)",
                backgroundColor: "var(--km-bg-highlight)",
                borderColor: "var(--km-primary-border)",
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="truncate font-medium" style={{ color: "var(--km-primary-text)" }}>
                  [{activeQuote.idx}] {activeQuote.doc[locale]}
                </span>
                <span
                  className="km-tabular shrink-0 font-mono text-[11px]"
                  style={{ color: "var(--km-ink-muted)" }}
                >
                  {activeQuote.page}
                </span>
              </div>
              <p className="text-[13px] leading-[1.65]" style={{ color: "var(--km-ink-body)" }}>
                {activeQuote.quote[locale]}
              </p>
            </div>
          </KmCard>
        </div>

        {/* 3. Inputs, Validation, Switch & Loading Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <KmCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
              {isZh ? "表单输入框与实时校验" : "Validated Inputs & Focus Rings"}
            </h2>
            <KmTextField
              id="km-prim-phone"
              prefix="+86"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              label={isZh ? "手机号登录（10px 圆角输入）" : "Mobile Verification Field"}
              placeholder={isZh ? "请输入手机号" : "Enter mobile number"}
              error={phoneError}
              suffix={
                <span
                  className="text-[12.5px] font-medium"
                  style={{ color: "var(--km-primary-text)" }}
                >
                  {isZh ? "获取验证码" : "Send code"}
                </span>
              }
            />
            <KmTextField
              id="km-prim-alias"
              value={keyAlias}
              onChange={(e) => setKeyAlias(e.target.value)}
              label={isZh ? "API 密钥名称" : "API Key Label"}
              hint={
                isZh
                  ? "用于区分长文档批处理与在线检索环境"
                  : "Separates long-document batch workers from live queries"
              }
              suffix={<KmIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </KmCard>

          <KmCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--km-ink)" }}>
              {isZh ? "偏好开关与解析骨架" : "Preference Controls & Loading Skeleton"}
            </h2>
            <KmSwitch
              checked={autoCite}
              onChange={setAutoCite}
              label={isZh ? "回答自动附带原文页码角标" : "Attach Inline Page Citations Automatically"}
              description={
                isZh
                  ? "多文档问答默认在句末标注页码来源，点击即可展开溯源抽屉"
                  : "Append verifiable page references across uploaded PDFs and sheets"
              }
            />
            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--km-border)" }}
            >
              <div className="flex items-center justify-between text-[12px]">
                <span style={{ color: "var(--km-ink-muted)" }}>
                  {isZh ? "长文档分段索引中…" : "Indexing long-context document chunks…"}
                </span>
                <KmSpinner size={13} />
              </div>
              <KmSkeleton className="h-3.5 w-11/12" />
              <KmSkeleton className="h-3.5 w-4/5" />
              <KmSkeleton className="h-3.5 w-3/5" />
            </div>
          </KmCard>
        </div>
      </div>
    </div>
  );
}
