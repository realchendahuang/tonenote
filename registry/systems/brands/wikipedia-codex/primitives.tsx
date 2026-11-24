import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Edit3,
  ExternalLink,
  History,
  Info,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room geometric OpenPedia Commons emblem: open archival folio with a
 * structured knowledge lattice. Contains zero Wikipedia puzzle-globe geometry.
 */
export function OpenPediaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="2"
        fill="var(--wki-bg-subtle)"
        stroke="var(--wki-border-heading)"
        strokeWidth="1.25"
      />
      {/* Left folio leaf */}
      <path
        d="M6.5 9.5H16.2C17.2 9.5 18 10.3 18 11.3V26.5C18 25.7 17.2 25 16.2 25H6.5V9.5Z"
        fill="var(--wki-bg)"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Right folio leaf */}
      <path
        d="M29.5 9.5H19.8C18.8 9.5 18 10.3 18 11.3V26.5C18 25.7 18.8 25 19.8 25H29.5V9.5Z"
        fill="var(--wki-bg)"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Left page ruled lines */}
      <line
        x1="9.2"
        y1="13.5"
        x2="15.2"
        y2="13.5"
        stroke="var(--wki-progressive)"
        strokeWidth="1.4"
      />
      <line
        x1="9.2"
        y1="17.2"
        x2="15.2"
        y2="17.2"
        stroke="var(--wki-ink-subtle)"
        strokeWidth="1.2"
      />
      <line
        x1="9.2"
        y1="20.8"
        x2="14.0"
        y2="20.8"
        stroke="var(--wki-ink-subtle)"
        strokeWidth="1.2"
      />
      {/* Right page structured knowledge lattice */}
      <rect
        x="20.8"
        y="13"
        width="5.8"
        height="4.2"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.1"
      />
      <line
        x1="20.8"
        y1="20.8"
        x2="26.6"
        y2="20.8"
        stroke="var(--wki-ink-subtle)"
        strokeWidth="1.2"
      />
      {/* Spine bookmark notch */}
      <rect x="17.2" y="25.5" width="1.6" height="4.2" fill="var(--wki-progressive)" />
    </svg>
  );
}

export type WkiIconSize = "xs" | "sm" | "md" | "lg";

const WKI_ICON_SPECS: Record<WkiIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.75 },
};

export function WkiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: WkiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = WKI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function WkiSpinner({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`wki-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function WkiSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`wki-skeleton ${className}`} />;
}

export type WkiButtonVariant = "progressive" | "destructive" | "normal" | "quiet";

export interface WkiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: WkiButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Wikimedia Codex Button (2px radius, Action x Weight taxonomy).
 * Enforces AA/AAA contrast across Light (:root) and Night Mode (.dark).
 */
export function WkiButton({
  variant = "normal",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: WkiButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[28px] px-2.5 py-1 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[40px] px-4 py-2 text-sm gap-2"
        : "min-h-[32px] px-3 py-1.5 text-[13px] gap-1.5";

  const variantClass: Record<WkiButtonVariant, string> = {
    progressive:
      "border border-[var(--wki-progressive)] bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)] hover:bg-[var(--wki-progressive-hover)] hover:border-[var(--wki-progressive-hover)] active:bg-[var(--wki-progressive-active)] active:border-[var(--wki-progressive-active)]",
    destructive:
      "border border-[var(--wki-destructive)] bg-[var(--wki-destructive)] text-[var(--wki-ink-on-destructive)] hover:bg-[var(--wki-destructive-hover)] hover:border-[var(--wki-destructive-hover)] active:bg-[var(--wki-destructive-active)] active:border-[var(--wki-destructive-active)]",
    normal:
      "border border-[var(--wki-border-interactive)] bg-[var(--wki-bg-subtle)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)] active:bg-[var(--wki-bg-active)]",
    quiet:
      "border border-transparent bg-transparent text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)] active:bg-[var(--wki-bg-active)]",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--wki-radius-base)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className={[
        "wki-control-transition inline-flex min-w-0 cursor-pointer select-none items-center justify-center font-semibold whitespace-nowrap",
        "focus-visible:outline-none focus-visible:border-[var(--wki-border-focus)] focus-visible:shadow-[var(--wki-shadow-focus)]",
        "disabled:cursor-not-allowed disabled:border-[var(--wki-border)] disabled:bg-[var(--wki-bg-disabled)] disabled:text-[var(--wki-ink-disabled)]",
        sizeClass,
        variantClass[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <WkiSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface WkiTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  leadingIcon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

export function WkiTextField({
  id,
  label,
  hint,
  error,
  leadingIcon,
  className = "",
  ...props
}: WkiTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[13px] font-semibold text-[var(--wki-ink-emphasized)]"
      >
        {label}
      </label>
      <div className="relative min-w-0">
        {leadingIcon ? (
          <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--wki-ink-subtle)]">
            <WkiIcon icon={leadingIcon} size="sm" />
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : hint ? hintId : undefined}
          style={{
            borderRadius: "var(--wki-radius-base)",
            fontFamily: "var(--wki-font-sans)",
          }}
          className={[
            "wki-control-transition wki-input-ring w-full border bg-[var(--wki-bg)] py-1.5 text-[13px] text-[var(--wki-ink)] placeholder:text-[var(--wki-ink-muted)] outline-none",
            leadingIcon ? "pr-3 pl-8" : "px-2.5",
            error
              ? "wki-input-error border-[var(--wki-destructive)]"
              : "border-[var(--wki-border-interactive)] hover:border-[var(--wki-ink-subtle)]",
            "disabled:cursor-not-allowed disabled:border-[var(--wki-border)] disabled:bg-[var(--wki-bg-disabled)] disabled:text-[var(--wki-ink-disabled)]",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-[var(--wki-error-ink)]"
        >
          <WkiIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--wki-ink-subtle)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type WkiNoticeTone = "notice" | "warning" | "error" | "success";

const NOTICE_STYLES: Record<
  WkiNoticeTone,
  {
    bg: string;
    border: string;
    ink: string;
    iconColor: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  notice: {
    bg: "var(--wki-notice-bg)",
    border: "var(--wki-notice-border)",
    ink: "var(--wki-notice-ink)",
    iconColor: "var(--wki-ink-subtle)",
    icon: Info,
  },
  warning: {
    bg: "var(--wki-warning-bg)",
    border: "var(--wki-warning-border)",
    ink: "var(--wki-warning-ink)",
    iconColor: "var(--wki-warning)",
    icon: AlertTriangle,
  },
  error: {
    bg: "var(--wki-error-bg)",
    border: "var(--wki-error-border)",
    ink: "var(--wki-error-ink)",
    iconColor: "var(--wki-destructive)",
    icon: AlertCircle,
  },
  success: {
    bg: "var(--wki-success-bg)",
    border: "var(--wki-success-border)",
    ink: "var(--wki-success-ink)",
    iconColor: "var(--wki-success)",
    icon: CheckCircle2,
  },
};

/**
 * Wikimedia Codex Message component (notice / warning / error / success).
 */
export function WkiNoticeBanner({
  tone = "notice",
  title,
  onDismiss,
  dismissLabel = "Dismiss",
  className = "",
  children,
}: {
  tone?: WkiNoticeTone;
  title?: string;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const spec = NOTICE_STYLES[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: spec.bg,
        borderColor: spec.border,
        color: spec.ink,
        borderRadius: "var(--wki-radius-base)",
      }}
      className={`flex items-start gap-2.5 border px-3.5 py-2.5 text-[13px] leading-relaxed ${className}`}
    >
      <span style={{ color: spec.iconColor }} className="mt-0.5 shrink-0">
        <WkiIcon icon={spec.icon} size="md" />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        {title ? <div className="font-semibold">{title}</div> : null}
        <div>{children}</div>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="wki-control-transition shrink-0 cursor-pointer p-1 text-current opacity-75 hover:bg-[var(--wki-bg-hover)] hover:opacity-100 focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]"
        >
          <WkiIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Interactive superscript [1] footnote citation trigger with progressive blue styling.
 */
export function WkiCitationChip({
  index,
  active = false,
  onClick,
  ariaLabel,
}: {
  index: number;
  active?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  return (
    <sup className="ml-0.5 align-super text-[11px] leading-none">
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        aria-label={ariaLabel ?? `Reference ${index}`}
        style={{
          borderRadius: "var(--wki-radius-base)",
          fontFamily: "var(--wki-font-sans)",
        }}
        className={[
          "wki-control-transition inline-flex cursor-pointer items-center px-1 py-0.5 font-semibold leading-none",
          "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
          active
            ? "bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)]"
            : "bg-[var(--wki-progressive-subtle)] text-[var(--wki-progressive)] hover:underline",
        ].join(" ")}
      >
        [{index}]
      </button>
    </sup>
  );
}

/**
 * Wikimedia Codex ToggleSwitch (pill track, crisp 1px border, progressive active fill).
 */
export function WkiSwitch({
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
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        borderRadius: "var(--wki-radius-pill)",
        transitionDuration: "var(--wki-dur-medium)",
      }}
      className={[
        "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 transition-colors",
        "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        checked
          ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive)]"
          : "border-[var(--wki-border-interactive)] bg-[var(--wki-bg-subtle)]",
      ].join(" ")}
    >
      <span
        style={{
          borderRadius: "var(--wki-radius-pill)",
          transitionDuration: "var(--wki-dur-medium)",
        }}
        className={[
          "block h-4.5 w-4.5 border transition-transform",
          checked
            ? "translate-x-4.5 border-transparent bg-[var(--wki-ink-on-progressive)]"
            : "translate-x-0 border-[var(--wki-border-interactive)] bg-[var(--wki-bg)]",
        ].join(" ")}
      />
    </button>
  );
}

/**
 * Tabular byte delta indicator (+248 / -64 / 0) for Watchlist and Revision History.
 */
export function WkiByteDelta({ bytes }: { bytes: number }) {
  const positive = bytes > 0;
  const negative = bytes < 0;
  const text = positive ? `+${bytes}` : String(bytes);
  return (
    <span
      style={{
        fontFamily: "var(--wki-font-mono)",
        color: positive
          ? "var(--wki-diff-add-ink)"
          : negative
            ? "var(--wki-diff-del-ink)"
            : "var(--wki-ink-muted)",
      }}
      className="wki-tabular text-xs font-semibold"
    >
      ({text})
    </span>
  );
}

export default function CodexPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [publishing, setPublishing] = React.useState(false);
  const [publishedCount, setPublishedCount] = React.useState(0);
  const [showSkeletons, setShowSkeletons] = React.useState(false);
  const [dismissedWarning, setDismissedWarning] = React.useState(false);
  const [summaryInput, setSummaryInput] = React.useState("");
  const [summaryTouched, setSummaryTouched] = React.useState(true);
  const [watchPage, setWatchPage] = React.useState(true);
  const [minorEdit, setMinorEdit] = React.useState(false);
  const [activeCite, setActiveCite] = React.useState<number | null>(1);
  const [highlightedRef, setHighlightedRef] = React.useState<number | null>(1);

  const summaryError =
    summaryTouched && summaryInput.trim().length < 6
      ? isZh
        ? "编辑摘要至少需要 6 个字符，以便巡查员核验修改原因。"
        : "Edit summary must be at least 6 characters so patrollers can verify the revision."
      : null;

  const citations = [
    {
      id: 1,
      authors: isZh ? "Wikimedia 设计系统工作组 (2025)" : "Wikimedia Design Systems Team (2025)",
      title: isZh
        ? "Codex 设计令牌规范：亮色与官方夜间模式对比度架构"
        : "Codex Design Tokens Specification: Light & Official Night Mode Contrast",
      source: "doc.wikimedia.org/codex/latest/",
    },
    {
      id: 2,
      authors: isZh ? "林知行、陈墨 (2024)" : "Lin, Z. & Chen, M. (2024)",
      title: isZh
        ? "开放百科协作中的中立排印与长期可读性研究"
        : "Neutral Typography and Long-Form Legibility in Collaborative Encyclopedias",
      source: "Journal of Open Reference, 18(2), pp. 44–61",
    },
  ];

  const handleSimulatedSave = () => {
    setPublishing(true);
    window.setTimeout(() => {
      setPublishing(false);
      setPublishedCount((n) => n + 1);
    }, 850);
  };

  const handleSelectCitation = (id: number) => {
    setActiveCite(id);
    setHighlightedRef(null);
    window.setTimeout(() => setHighlightedRef(id), 20);
  };

  const activeCitationObj = citations.find((c) => c.id === activeCite) ?? null;

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Masthead Header */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <OpenPediaMark className="h-9 w-9" />
              <div className="min-w-0">
                <div className="text-xs font-semibold tracking-[0.04em] text-[var(--wki-ink-subtle)] uppercase">
                  {isZh ? "OpenPedia Commons · 开放百科" : "OpenPedia Commons · Reference System"}
                </div>
                <div className="text-[11px] text-[var(--wki-ink-muted)]">
                  {isZh
                    ? "基于 Wikimedia Codex 设计令牌与 2px 几何体系"
                    : "Grounded in Wikimedia Codex design tokens & 2px geometry"}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
              <span
                style={{
                  borderRadius: "var(--wki-radius-base)",
                  fontFamily: "var(--wki-font-mono)",
                }}
                className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-2 py-0.5 text-[var(--wki-progressive)]"
              >
                #3366cc / #6b9eff
              </span>
              <span
                style={{
                  borderRadius: "var(--wki-radius-base)",
                  fontFamily: "var(--wki-font-mono)",
                }}
                className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-2 py-0.5 text-[var(--wki-ink-subtle)]"
              >
                RADIUS 2PX · AA/AAA
              </span>
            </div>
          </div>

          <h1 className="wki-heading-ruled text-2xl font-normal tracking-[-0.01em] sm:text-[30px]">
            {isZh ? "Wikimedia Codex 原语实验室" : "Wikimedia Codex Primitives Lab"}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--wki-ink-subtle)]">
            {isZh
              ? "展示百科系统的核心可访问组件：Progressive / Destructive / Normal / Quiet 四态按钮、Codex 消息横幅、可校验文本字段、可点击 [1] 脚注浮层与 Wikitext 修订差异条。"
              : "Interactive showcase of encyclopedic Codex primitives: progressive, destructive, normal, and quiet buttons, semantic Message banners, validated fields, clickable [1] citation chips, and Wikitext diff strips."}
          </p>
        </header>

        {/* 1. Button Action x Weight Matrix */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2.5">
            <h2
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
            >
              {isZh
                ? "1. Codex 按钮矩阵（动作 × 权重）"
                : "1. Codex Button Matrix (Action × Weight)"}
            </h2>
            {publishedCount > 0 ? (
              <span className="text-xs font-medium text-[var(--wki-success-ink)]">
                {isZh
                  ? `已模拟保存 ${publishedCount} 次修订`
                  : `Simulated ${publishedCount} revision publish(es)`}
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <WkiButton variant="progressive" loading={publishing} onClick={handleSimulatedSave}>
              <WkiIcon icon={Save} size="xs" />
              <span>{isZh ? "发布更改 (Progressive)" : "Publish changes"}</span>
            </WkiButton>
            <WkiButton variant="destructive">
              <WkiIcon icon={Trash2} size="xs" />
              <span>{isZh ? "回退修订 (Destructive)" : "Undo revision"}</span>
            </WkiButton>
            <WkiButton variant="normal">
              <WkiIcon icon={History} size="xs" />
              <span>{isZh ? "查看历史 (Normal)" : "View history"}</span>
            </WkiButton>
            <WkiButton variant="quiet">
              <WkiIcon icon={Edit3} size="xs" />
              <span>{isZh ? "编辑源码 (Quiet)" : "Edit source"}</span>
            </WkiButton>
            <WkiButton variant="normal" disabled>
              <span>{isZh ? "禁用态 (Disabled)" : "Disabled"}</span>
            </WkiButton>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-[var(--wki-border)] pt-3 text-xs">
            <span className="font-semibold text-[var(--wki-ink-subtle)]">
              {isZh ? "链接语义：" : "Link semantics:"}
            </span>
            <a
              href="#progressive-link"
              onClick={(e) => e.preventDefault()}
              className="wki-link font-medium"
            >
              {isZh ? "渐进蓝词条链接" : "Active article link"}
            </a>
            <a
              href="#visited-link"
              onClick={(e) => e.preventDefault()}
              className="wki-link-visited font-medium"
            >
              {isZh ? "已访问紫链接" : "Visited history link"}
            </a>
            <a
              href="#redlink"
              onClick={(e) => e.preventDefault()}
              className="wki-link-red font-medium"
            >
              {isZh ? "待创建红链 (Redlink)" : "Missing page (Redlink)"}
            </a>
          </div>
        </section>

        {/* 2. Codex Notice Banners */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="wki-heading-ruled flex-1 text-xl font-normal">
              {isZh ? "2. Codex 语义消息横幅 (Message)" : "2. Codex Semantic Message Banners"}
            </h2>
            {dismissedWarning ? (
              <WkiButton variant="quiet" size="sm" onClick={() => setDismissedWarning(false)}>
                <WkiIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "恢复警示横幅" : "Restore warning"}</span>
              </WkiButton>
            ) : null}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <WkiNoticeBanner
              tone="notice"
              title={isZh ? "中立性提示 (Notice)" : "Neutrality Notice"}
            >
              {isZh
                ? "本条目遵循开放百科可供查证原则，重要论断均须附带可靠来源脚注。"
                : "This article follows OpenPedia verifiability guidelines; key claims require reliable inline citations."}
            </WkiNoticeBanner>

            <WkiNoticeBanner
              tone="success"
              title={isZh ? "修订已巡查 (Success)" : "Revision Patrolled"}
            >
              {isZh
                ? "版本 #894210 已由编者核验并标记为已巡查状态。"
                : "Revision #894210 has been verified and marked as patrolled."}
            </WkiNoticeBanner>

            {!dismissedWarning ? (
              <WkiNoticeBanner
                tone="warning"
                title={isZh ? "需要补充来源 (Warning)" : "Citation Needed"}
                onDismiss={() => setDismissedWarning(true)}
                dismissLabel={isZh ? "关闭提示" : "Dismiss warning"}
              >
                {isZh
                  ? "“历史沿革”章节缺少 2020 年后的同行评审文献佐证。"
                  : "The History section lacks peer-reviewed citations published after 2020."}
              </WkiNoticeBanner>
            ) : null}

            <WkiNoticeBanner
              tone="error"
              title={isZh ? "编辑冲突 (Error)" : "Edit Conflict Detected"}
            >
              {isZh
                ? "另一位贡献者刚刚更新了同一段落，请先审阅下方 Wikitext 差异再提交。"
                : "Another contributor saved this paragraph moments ago. Review the Wikitext diff before publishing."}
            </WkiNoticeBanner>
          </div>
        </section>

        {/* 3. Validated TextField, Switches & Skeletons */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div
            style={{ borderRadius: "var(--wki-radius-base)" }}
            className="min-w-0 space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4 sm:p-5 lg:col-span-7"
          >
            <h2 className="wki-heading-ruled text-xl font-normal">
              {isZh ? "3. 表单校验、开关与骨架屏" : "3. Validation, Switches & Loading States"}
            </h2>

            <WkiTextField
              id="wki-lab-summary"
              label={isZh ? "编辑摘要 (必填)" : "Edit summary (required)"}
              placeholder={
                isZh
                  ? "例如：补充 2025 年对比度规范脚注 [1]"
                  : "e.g. Add 2025 contrast ratio reference [1]"
              }
              leadingIcon={Search}
              value={summaryInput}
              onChange={(e) => {
                setSummaryInput(e.target.value);
                setSummaryTouched(true);
              }}
              error={summaryError}
              hint={
                isZh
                  ? "清晰简短地说明本次修改内容，将显示在页面历史与监视列表中。"
                  : "Briefly describe your revision; this appears in Page History and Watchlists."
              }
            />

            <div className="flex flex-wrap items-center gap-2">
              <WkiButton
                variant="normal"
                size="sm"
                onClick={() => {
                  setSummaryInput(
                    isZh
                      ? "补充 2025 年 Codex 夜间模式参考来源"
                      : "Add 2025 Codex night-mode source"
                  );
                  setSummaryTouched(true);
                }}
              >
                {isZh ? "填入有效摘要" : "Fill valid summary"}
              </WkiButton>
              <WkiButton
                variant="quiet"
                size="sm"
                onClick={() => {
                  setSummaryInput("fix");
                  setSummaryTouched(true);
                }}
              >
                {isZh ? "触发校验错误" : "Trigger validation error"}
              </WkiButton>
            </div>

            <div className="space-y-3 border-t border-[var(--wki-border)] pt-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--wki-ink)]">
                    {isZh ? "监视此页面 (Watchlist)" : "Watch this page"}
                  </div>
                  <div className="text-xs text-[var(--wki-ink-subtle)]">
                    {isZh
                      ? "在有新修订或讨论页回复时推送通知"
                      : "Notify when new revisions or talk-page threads arrive"}
                  </div>
                </div>
                <WkiSwitch
                  checked={watchPage}
                  onChange={setWatchPage}
                  ariaLabel={isZh ? "监视此页面" : "Watch this page"}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--wki-ink)]">
                    {isZh ? "标记为小编辑 (m)" : "Mark as minor edit (m)"}
                  </div>
                  <div className="text-xs text-[var(--wki-ink-subtle)]">
                    {isZh
                      ? "仅修正错别字、标点或内部链接格式"
                      : "Typographical, punctuation, or formatting fixes only"}
                  </div>
                </div>
                <WkiSwitch
                  checked={minorEdit}
                  onChange={setMinorEdit}
                  ariaLabel={isZh ? "标记为小编辑" : "Mark as minor edit"}
                />
              </div>
            </div>
          </div>

          {/* Loading Skeleton & Mini Diff Preview */}
          <div
            style={{ borderRadius: "var(--wki-radius-base)" }}
            className="min-w-0 space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4 sm:p-5 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2">
              <h2
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
              >
                {isZh ? "4. 修订差异与骨架加载" : "4. Diff Strip & Skeleton"}
              </h2>
              <WkiButton variant="normal" size="sm" onClick={() => setShowSkeletons((s) => !s)}>
                {showSkeletons
                  ? isZh
                    ? "显示真实差异"
                    : "Show diff"
                  : isZh
                    ? "预览骨架屏"
                    : "Preview skeleton"}
              </WkiButton>
            </div>

            {showSkeletons ? (
              <div className="space-y-2.5 py-1">
                <WkiSkeleton className="h-4 w-3/5" />
                <WkiSkeleton className="h-9 w-full" />
                <WkiSkeleton className="h-9 w-full" />
                <WkiSkeleton className="h-3.5 w-4/5" />
              </div>
            ) : (
              <div
                style={{ fontFamily: "var(--wki-font-mono)" }}
                className="space-y-2 text-xs leading-relaxed"
              >
                <div className="flex items-center justify-between text-[11px] text-[var(--wki-ink-subtle)]">
                  <span>oldid=894209 → 894210</span>
                  <WkiByteDelta bytes={142} />
                </div>
                <div className="wki-diff-del px-2.5 py-1.5 text-[var(--wki-ink)]">
                  <span className="mr-1.5 font-bold text-[var(--wki-diff-del-ink)]">−</span>
                  <span>
                    border-radius:{" "}
                    <mark className="wki-diff-del-mark text-[var(--wki-ink)]">12px</mark>;
                  </span>
                </div>
                <div className="wki-diff-add px-2.5 py-1.5 text-[var(--wki-ink)]">
                  <span className="mr-1.5 font-bold text-[var(--wki-diff-add-ink)]">+</span>
                  <span>
                    border-radius:{" "}
                    <mark className="wki-diff-add-mark text-[var(--wki-ink)]">2px</mark>; /* Codex
                    base */
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. Interactive Citation Chip & Reference Highlight */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2.5">
            <h2
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
            >
              {isZh
                ? "5. 可点击脚注徽标与文献高亮"
                : "5. Interactive Footnote Citations & Highlight Jump"}
            </h2>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--wki-ink-subtle)]">
              <WkiIcon icon={BookOpen} size="xs" />
              <span>{isZh ? "点击 [1] / [2] 查看浮层与定位" : "Click [1] or [2] to inspect"}</span>
            </span>
          </div>

          <p className="text-sm leading-7 text-[var(--wki-ink)]">
            {isZh ? (
              <>
                Wikimedia Codex
                在亮色与官方夜间模式中均以中性表面承托正文，将高饱和色彩严格限定于渐进蓝操作与可验证链接
                <WkiCitationChip
                  index={1}
                  active={activeCite === 1}
                  onClick={() => handleSelectCitation(1)}
                />
                ；同时通过古典衬线底线标题与清晰脚注结构，确保多语言百科词条在高信息密度下依然保持低视觉疲劳
                <WkiCitationChip
                  index={2}
                  active={activeCite === 2}
                  onClick={() => handleSelectCitation(2)}
                />
                。
              </>
            ) : (
              <>
                Wikimedia Codex anchors long-form knowledge on neutral light and official night-mode
                surfaces while reserving saturated color strictly for progressive actions and
                verifiable links
                <WkiCitationChip
                  index={1}
                  active={activeCite === 1}
                  onClick={() => handleSelectCitation(1)}
                />
                ; ruled serif headings and structured footnote previews sustain low reading fatigue
                at high factual density
                <WkiCitationChip
                  index={2}
                  active={activeCite === 2}
                  onClick={() => handleSelectCitation(2)}
                />
                .
              </>
            )}
          </p>

          {activeCitationObj ? (
            <div
              style={{
                borderRadius: "var(--wki-radius-md)",
                boxShadow: "var(--wki-shadow-popover)",
              }}
              className="wki-popover-in border border-[var(--wki-border-divider)] bg-[var(--wki-bg-elevated)] p-3 text-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="font-semibold text-[var(--wki-ink-emphasized)]">
                    [{activeCitationObj.id}] {activeCitationObj.authors}
                  </div>
                  <div className="text-[var(--wki-ink)]">{activeCitationObj.title}</div>
                  <div className="inline-flex items-center gap-1 text-[var(--wki-progressive)]">
                    <span>{activeCitationObj.source}</span>
                    <WkiIcon icon={ExternalLink} size="xs" />
                  </div>
                </div>
                <WkiButton
                  variant="quiet"
                  size="sm"
                  onClick={() => setActiveCite(null)}
                  aria-label={isZh ? "关闭脚注预览" : "Close citation preview"}
                >
                  <WkiIcon icon={X} size="xs" />
                </WkiButton>
              </div>
            </div>
          ) : null}

          <ol className="space-y-1.5 border-t border-[var(--wki-border)] pt-3 text-xs text-[var(--wki-ink-subtle)]">
            {citations.map((item) => (
              <li
                key={item.id}
                className={`flex items-start gap-2 px-2 py-1.5 ${
                  highlightedRef === item.id ? "wki-citation-target" : ""
                }`}
              >
                <span className="wki-tabular font-semibold text-[var(--wki-progressive)]">
                  ^{item.id}.
                </span>
                <span className="min-w-0 text-[var(--wki-ink)]">
                  {item.authors}. <em>{item.title}</em>.{" "}
                  <span className="text-[var(--wki-ink-subtle)]">{item.source}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
