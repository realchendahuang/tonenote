import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FileCheck2,
  Info,
  Keyboard,
  Play,
  RotateCcw,
  ShieldCheck,
  Siren,
  Sparkles,
  Trash2,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Mirai Municipal Digital Desk (未来市デジタル窓口) geometric lattice mark.
 * Contains zero Japanese government paulownia or chrysanthemum seals.
 */
export function CivicDeskMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--djp-blue)" />
      <rect x="6" y="6" width="8.5" height="8.5" rx="2" fill="var(--djp-ink-on-blue)" />
      <rect x="17.5" y="6" width="8.5" height="8.5" rx="2" fill="var(--djp-focus-yellow)" />
      <rect
        x="6"
        y="17.5"
        width="20"
        height="8.5"
        rx="2"
        fill="var(--djp-ink-on-blue)"
        fillOpacity="0.92"
      />
      <rect x="9" y="20.5" width="10" height="2.5" rx="1" fill="var(--djp-blue)" />
    </svg>
  );
}

export type DjpIconSize = "xs" | "sm" | "md" | "lg";

const DJP_ICON_SPECS: Record<DjpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

export function DjpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DjpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DJP_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function DjpSpinner({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`djp-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function DjpSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--djp-radius-sm)" }}
      className={`djp-skeleton ${className}`}
    />
  );
}

export type DjpTagTone =
  | "required"
  | "optional"
  | "info"
  | "success"
  | "warning"
  | "error"
  | "neutral";

const DJP_TAG_STYLES: Record<DjpTagTone, React.CSSProperties> = {
  required: {
    backgroundColor: "var(--djp-required)",
    color: "#ffffff",
    borderColor: "var(--djp-required)",
  },
  optional: {
    backgroundColor: "var(--djp-bg-card)",
    color: "var(--djp-ink-secondary)",
    borderColor: "var(--djp-border-strong)",
  },
  info: {
    backgroundColor: "var(--djp-info-soft)",
    color: "var(--djp-info-ink)",
    borderColor: "var(--djp-blue-border)",
  },
  success: {
    backgroundColor: "var(--djp-success-soft)",
    color: "var(--djp-success-ink)",
    borderColor: "var(--djp-success)",
  },
  warning: {
    backgroundColor: "var(--djp-warning-soft)",
    color: "var(--djp-warning-ink)",
    borderColor: "var(--djp-warning)",
  },
  error: {
    backgroundColor: "var(--djp-danger-soft)",
    color: "var(--djp-danger-ink)",
    borderColor: "var(--djp-danger)",
  },
  neutral: {
    backgroundColor: "var(--djp-bg-subtle)",
    color: "var(--djp-ink-secondary)",
    borderColor: "var(--djp-border)",
  },
};

export function DjpTag({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: DjpTagTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      style={{
        ...DJP_TAG_STYLES[tone],
        borderRadius: "var(--djp-radius-sm)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className={`inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 text-[11px] leading-tight font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface DjpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Digital Agency Japan Civic Button.
 * Supports generous touch targets, Digital Sea Blue polarity, and double yellow-black focus ring.
 */
export function DjpButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: DjpButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[52px] px-6 py-3 text-[15px] gap-2"
        : "min-h-[44px] px-5 py-2.5 text-sm gap-2";

  const styleMap: Record<NonNullable<DjpButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--djp-blue)",
      color: "var(--djp-ink-on-blue)",
      borderColor: "var(--djp-blue)",
    },
    secondary: {
      backgroundColor: "var(--djp-bg-card)",
      color: "var(--djp-blue)",
      borderColor: "var(--djp-blue)",
    },
    tertiary: {
      backgroundColor: "transparent",
      color: "var(--djp-link)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--djp-danger-soft)",
      color: "var(--djp-danger-ink)",
      borderColor: "var(--djp-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--djp-radius-md)",
        fontFamily: "var(--djp-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "djp-focus inline-flex min-w-0 cursor-pointer select-none items-center justify-center border-2 font-bold whitespace-nowrap",
        variant === "primary" ? "hover:brightness-95 active:brightness-90" : "",
        variant === "secondary" ? "hover:bg-[var(--djp-blue-soft)]" : "",
        variant === "tertiary" ? "underline underline-offset-4 hover:bg-[var(--djp-bg-hover)]" : "",
        variant === "danger" ? "hover:brightness-95" : "",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DjpSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface DjpTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  requiredTag?: string;
  optionalTag?: string;
  hint?: string;
  error?: string | null;
}

/**
 * Structured Japanese Civic Form Field with explicit Required / Optional (必须 / 任意) tag,
 * persistent pre-input format hint, aria-invalid, role="alert", and double yellow-black focus outline.
 */
export function DjpTextField({
  id,
  label,
  required,
  requiredTag,
  optionalTag,
  hint,
  error,
  disabled,
  className = "",
  ...props
}: DjpTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor={id}
          style={{ color: "var(--djp-ink)" }}
          className="text-sm leading-snug font-bold"
        >
          {label}
        </label>
        {required ? (
          <DjpTag tone="required">{requiredTag ?? "必须"}</DjpTag>
        ) : optionalTag ? (
          <DjpTag tone="optional">{optionalTag}</DjpTag>
        ) : null}
      </div>

      {hint ? (
        <p
          id={hintId}
          style={{ color: "var(--djp-ink-muted)", lineHeight: "var(--djp-leading-body)" }}
          className="text-xs"
        >
          {hint}
        </p>
      ) : null}

      <input
        id={id}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: disabled ? "var(--djp-bg-subtle)" : "var(--djp-bg-card)",
          borderColor: error ? "var(--djp-danger)" : "var(--djp-border-strong)",
          borderRadius: "var(--djp-radius-md)",
          color: "var(--djp-ink)",
          fontFamily: "var(--djp-font-sans)",
        }}
        className={`djp-focus min-h-[44px] w-full border px-3.5 py-2.5 text-sm font-medium outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
          error ? "djp-input-error" : ""
        } ${className}`}
        {...props}
      />

      {error ? (
        <p
          id={errId}
          role="alert"
          style={{
            color: "var(--djp-danger-ink)",
            borderColor: "var(--djp-danger)",
            backgroundColor: "var(--djp-danger-soft)",
            borderRadius: "var(--djp-radius-sm)",
            lineHeight: "var(--djp-leading-body)",
          }}
          className="flex items-start gap-1.5 border-l-4 px-2.5 py-1.5 text-xs font-bold"
        >
          <DjpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function DjpCard({
  subtle = false,
  elevated = false,
  className = "",
  children,
}: {
  subtle?: boolean;
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: subtle ? "var(--djp-bg-subtle)" : "var(--djp-bg-card)",
        borderColor: "var(--djp-border)",
        borderRadius: "var(--djp-radius-lg)",
        boxShadow: elevated ? "var(--djp-shadow-elevated)" : "var(--djp-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export type DjpBannerTone = "info" | "success" | "warning" | "error";

const DJP_BANNER_CONFIG: Record<
  DjpBannerTone,
  {
    bg: string;
    border: string;
    title: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  info: {
    bg: "var(--djp-info-soft)",
    border: "var(--djp-info)",
    title: "var(--djp-info-ink)",
    icon: Info,
  },
  success: {
    bg: "var(--djp-success-soft)",
    border: "var(--djp-success)",
    title: "var(--djp-success-ink)",
    icon: CheckCircle2,
  },
  warning: {
    bg: "var(--djp-warning-soft)",
    border: "var(--djp-warning)",
    title: "var(--djp-warning-ink)",
    icon: AlertTriangle,
  },
  error: {
    bg: "var(--djp-danger-soft)",
    border: "var(--djp-danger)",
    title: "var(--djp-danger-ink)",
    icon: AlertCircle,
  },
};

export function DjpBanner({
  tone = "info",
  title,
  children,
  className = "",
}: {
  tone?: DjpBannerTone;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const cfg = DJP_BANNER_CONFIG[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--djp-radius-md)",
      }}
      className={`min-w-0 border-2 border-l-[6px] p-4 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <span style={{ color: cfg.title }} className="mt-0.5 shrink-0">
          <DjpIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0 space-y-1">
          <div style={{ color: cfg.title }} className="text-sm leading-snug font-bold">
            {title}
          </div>
          {children ? (
            <div
              style={{ color: "var(--djp-ink)", lineHeight: "var(--djp-leading-body)" }}
              className="text-xs sm:text-sm"
            >
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function DjpStepTracker({
  steps,
  activeIndex,
  onSelectStep,
}: {
  steps: { id: string; label: string }[];
  activeIndex: number;
  onSelectStep?: (idx: number) => void;
}) {
  return (
    <nav aria-label="Procedure progress" className="min-w-0">
      <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {steps.map((step, idx) => {
          const completed = idx < activeIndex;
          const active = idx === activeIndex;
          const clickable = Boolean(onSelectStep && idx <= activeIndex);
          return (
            <li key={step.id} className="min-w-0">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onSelectStep?.(idx)}
                aria-current={active ? "step" : undefined}
                style={{
                  backgroundColor: active
                    ? "var(--djp-blue-soft)"
                    : completed
                      ? "var(--djp-bg-card)"
                      : "var(--djp-bg-subtle)",
                  borderColor: active
                    ? "var(--djp-blue)"
                    : completed
                      ? "var(--djp-success)"
                      : "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className={`djp-focus flex w-full min-w-0 items-center gap-2.5 border-2 p-3 text-left ${
                  clickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  style={{
                    backgroundColor: completed
                      ? "var(--djp-success)"
                      : active
                        ? "var(--djp-blue)"
                        : "var(--djp-bg-muted)",
                    color: completed
                      ? "#ffffff"
                      : active
                        ? "var(--djp-ink-on-blue)"
                        : "var(--djp-ink-secondary)",
                  }}
                  className="djp-tabular inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                >
                  {completed ? <DjpIcon icon={Check} size="xs" strokeWidth={2.5} /> : idx + 1}
                </span>
                <span
                  style={{
                    color: active ? "var(--djp-blue)" : "var(--djp-ink)",
                  }}
                  className="min-w-0 truncate text-xs leading-snug font-bold"
                >
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function DjpSwitch({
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
        backgroundColor: checked ? "var(--djp-blue)" : "var(--djp-bg-muted)",
        borderColor: checked ? "var(--djp-blue)" : "var(--djp-border-strong)",
      }}
      className="djp-focus inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 p-0.5 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--djp-ink-on-blue)" : "var(--djp-ink-secondary)",
        }}
        className={`block h-5 w-5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function DjpDisclosure({
  question,
  children,
  defaultOpen = false,
}: {
  question: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div
      style={{
        borderColor: "var(--djp-border)",
        backgroundColor: "var(--djp-bg-card)",
        borderRadius: "var(--djp-radius-md)",
      }}
      className="min-w-0 border"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{ color: "var(--djp-ink)" }}
        className="djp-focus flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold"
      >
        <span className="min-w-0 leading-snug">{question}</span>
        <DjpIcon
          icon={ChevronDown}
          size="sm"
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div
          style={{
            borderColor: "var(--djp-border-subtle)",
            color: "var(--djp-ink-secondary)",
            lineHeight: "var(--djp-leading-body)",
          }}
          className="djp-step-reveal border-t px-4 py-3.5 text-sm"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Official DADS Breadcrumb trail with accessible aria-current="page" on the terminal item.
 */
export function DjpBreadcrumb({
  items,
  ariaLabel = "Breadcrumb",
}: {
  items: { label: string; href?: string; onClick?: () => void }[];
  ariaLabel?: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="min-w-0">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex min-w-0 items-center gap-1.5">
              {idx > 0 ? (
                <DjpIcon icon={ChevronRight} size="xs" className="text-[var(--djp-ink-muted)]" />
              ) : null}
              {isLast ? (
                <span aria-current="page" style={{ color: "var(--djp-ink)" }} className="font-bold">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href ?? "#"}
                  onClick={(e) => {
                    e.preventDefault();
                    item.onClick?.();
                  }}
                  style={{ color: "var(--djp-link)" }}
                  className="djp-focus rounded-[4px] px-1 py-0.5 font-medium underline underline-offset-2"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Official DADS Emergency Banner (緊急時バナー) for disaster alerts and urgent civic bulletins.
 */
export function DjpEmergencyBanner({
  badge,
  title,
  timestamp,
  children,
  action,
}: {
  badge: string;
  title: string;
  timestamp?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section
      role="region"
      aria-label={title}
      style={{
        backgroundColor: "var(--djp-emergency-bg)",
        borderColor: "var(--djp-emergency-border)",
        borderRadius: "var(--djp-radius-md)",
      }}
      className="min-w-0 border-2 border-l-[6px] p-4 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--djp-emergency-border)",
                color: "#ffffff",
                borderRadius: "var(--djp-radius-sm)",
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold"
            >
              <DjpIcon icon={Siren} size="xs" />
              <span>{badge}</span>
            </span>
            {timestamp ? (
              <span
                style={{
                  color: "var(--djp-ink-muted)",
                  fontFamily: "var(--djp-font-mono)",
                }}
                className="djp-tabular text-xs font-medium"
              >
                {timestamp}
              </span>
            ) : null}
          </div>
          <h2
            style={{ color: "var(--djp-emergency-ink)", lineHeight: "var(--djp-leading-heading)" }}
            className="text-base font-extrabold"
          >
            {title}
          </h2>
          {children ? (
            <div
              style={{ color: "var(--djp-ink)", lineHeight: "var(--djp-leading-body)" }}
              className="text-xs sm:text-sm"
            >
              {children}
            </div>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </section>
  );
}

export default function DigitalAgencyJpPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusPreview, setFocusPreview] = React.useState(true);
  const [stepIdx, setStepIdx] = React.useState(1);
  const [simLoading, setSimLoading] = React.useState(false);
  const [postalCode, setPostalCode] = React.useState("001-04");
  const [optionalNote, setOptionalNote] = React.useState("");
  const [plainLanguage, setPlainLanguage] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const postalError =
    postalCode.trim().length === 0
      ? isZh
        ? "请输入 7 位居民区邮政编码（格式：001-0419）。"
        : "Enter a 7-digit civic postal code (format: 001-0419)."
      : !/^\d{3}-\d{4}$/.test(postalCode.trim())
        ? isZh
          ? "格式无效：请使用「3位数字-4位数字」半角格式，例如 001-0419。"
          : "Invalid format: enter 3 digits, a hyphen, and 4 digits (e.g. 001-0419)."
        : null;

  const demoSteps = [
    { id: "s1", label: isZh ? "选择证明类别" : "Select Certificate" },
    { id: "s2", label: isZh ? "填写登记资料" : "Applicant Details" },
    { id: "s3", label: isZh ? "核对确认信息" : "Review Summary" },
    { id: "s4", label: isZh ? "电子受理回执" : "Digital Receipt" },
  ];

  const triggerMotion = () => {
    setMotionActive(false);
    setMotionRun((n) => n + 1);
    window.setTimeout(() => setMotionActive(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className="djp-body min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Civic Header Banner */}
        <section
          style={{
            backgroundColor: "var(--djp-bg-subtle)",
            borderColor: "var(--djp-blue)",
            borderRadius: "var(--djp-radius-lg)",
          }}
          className="border-t-4 border-r border-b border-l border-r-[var(--djp-border)] border-b-[var(--djp-border)] border-l-[var(--djp-border)] p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <CivicDeskMark className="h-7 w-7" />
                <DjpTag tone="info">
                  {isZh
                    ? "未来市デジタル窓口 · 原语实验室"
                    : "Mirai Municipal Desk · Primitives Lab"}
                </DjpTag>
                <DjpTag tone="success">DADS Color 2.0 · Noto Sans JP</DjpTag>
              </div>
              <h1
                style={{ lineHeight: "var(--djp-leading-heading)", color: "var(--djp-ink)" }}
                className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl"
              >
                {isZh
                  ? "数字海蓝 × 黄黑双层焦点框 × 东亚 1.7 倍可读性体系"
                  : "Digital Sea Blue, Double Focus Ring & 1.7 East-Asian Legibility"}
              </h1>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                {isZh
                  ? "以「不遗漏任何一位居民」为核心原则：Noto Sans JP 通用排印、清晰的必须/任意标签、高对比黄黑双层键盘焦点框、防灾横幅与全 7 态交互边界。"
                  : "Engineered so no citizen is left behind: Noto Sans JP universal typography, explicit Required/Optional field tags, double yellow-black keyboard focus outlines, emergency banners, and full 7-state boundaries."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DjpButton
                variant={focusPreview ? "primary" : "secondary"}
                size="sm"
                onClick={() => setFocusPreview((v) => !v)}
              >
                <DjpIcon icon={Keyboard} size="xs" />
                <span>
                  {focusPreview
                    ? isZh
                      ? "焦点框高亮：开启"
                      : "Focus Ring Demo: ON"
                    : isZh
                      ? "焦点框高亮：关闭"
                      : "Focus Ring Demo: OFF"}
                </span>
              </DjpButton>
            </div>
          </div>
        </section>

        {/* 1. Button Matrix & Double Focus Ring Inspector */}
        <section className="grid gap-5 lg:grid-cols-12">
          <DjpCard className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">
                {isZh ? "1. 政务按钮矩阵与 44px 触控标准" : "1. Civic Buttons & 44px Touch Targets"}
              </h2>
              <DjpTag tone="info">#0017C1 / #7CA2FF</DjpTag>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <DjpButton variant="primary" className={focusPreview ? "djp-focus-demo" : ""}>
                <span>{isZh ? "提交证明申请" : "Submit application"}</span>
                <DjpIcon icon={ArrowRight} size="xs" />
              </DjpButton>
              <DjpButton variant="secondary">
                <DjpIcon icon={Download} size="xs" />
                <span>{isZh ? "下载 PDF 受理单" : "Download PDF"}</span>
              </DjpButton>
              <DjpButton variant="tertiary">{isZh ? "返回上一步" : "Back to step"}</DjpButton>
              <DjpButton variant="danger" size="sm">
                <DjpIcon icon={Trash2} size="xs" />
                <span>{isZh ? "撤回申请" : "Withdraw"}</span>
              </DjpButton>
            </div>

            <div
              style={{ borderColor: "var(--djp-border-subtle)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-4"
            >
              <DjpTag tone="required">{isZh ? "必须" : "Required"}</DjpTag>
              <DjpTag tone="optional">{isZh ? "任意" : "Optional"}</DjpTag>
              <DjpTag tone="info">{isZh ? "受理中" : "In Review"}</DjpTag>
              <DjpTag tone="success">{isZh ? "已签发" : "Issued"}</DjpTag>
              <DjpTag tone="warning">{isZh ? "待补正" : "Action Needed"}</DjpTag>
              <DjpTag tone="error">{isZh ? "格式错误" : "Error"}</DjpTag>
            </div>
          </DjpCard>

          <DjpCard subtle className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">
                {isZh ? "2. 黄黑双层焦点框校验" : "2. Double Focus Ring Proof"}
              </h2>
              <span
                style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-ink-muted)" }}
                className="text-xs font-semibold"
              >
                #1A1A1C + #FFD43D
              </span>
            </div>
            <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
              {isZh
                ? "无论背景是纯白、浅灰、数字海蓝还是夜间深色，内黑 2px + 外黄 4px 双环都能确保键盘焦点绝对可见。请尝试按 Tab 键切换："
                : "Inner 2px black + outer 4px yellow keeps keyboard focus unmistakable across white, grey, blue, and dark surfaces. Press Tab to inspect:"}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div
                style={{
                  backgroundColor: "var(--djp-bg-card)",
                  borderRadius: "var(--djp-radius-md)",
                  borderColor: "var(--djp-border)",
                }}
                className="flex flex-col items-center justify-center gap-2 border p-4"
              >
                <button
                  type="button"
                  style={{
                    backgroundColor: "var(--djp-bg-card)",
                    color: "var(--djp-ink)",
                    borderColor: "var(--djp-border-strong)",
                    borderRadius: "var(--djp-radius-sm)",
                  }}
                  className={`djp-focus cursor-pointer border px-3 py-1.5 text-xs font-bold ${
                    focusPreview ? "djp-focus-demo djp-focus-beacon" : ""
                  }`}
                >
                  {isZh ? "浅底焦点示例" : "Card Focus"}
                </button>
              </div>
              <div
                style={{
                  backgroundColor: "var(--djp-blue)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="flex flex-col items-center justify-center gap-2 p-4"
              >
                <button
                  type="button"
                  style={{
                    backgroundColor: "var(--djp-blue)",
                    color: "var(--djp-ink-on-blue)",
                    borderRadius: "var(--djp-radius-sm)",
                  }}
                  className={`djp-focus cursor-pointer px-3 py-1.5 text-xs font-bold ${
                    focusPreview ? "djp-focus-demo" : ""
                  }`}
                >
                  {isZh ? "海蓝底焦点" : "Blue Focus"}
                </button>
              </div>
            </div>
          </DjpCard>
        </section>

        {/* 3. Step Tracker & Semantic Banners */}
        <DjpCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold">
              {isZh ? "3. 分步政务办理进度条" : "3. Step-by-Step Civic Procedure Tracker"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <DjpButton
                variant="secondary"
                size="sm"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              >
                {isZh ? "上一步" : "Previous"}
              </DjpButton>
              <DjpButton
                variant="primary"
                size="sm"
                disabled={stepIdx === demoSteps.length - 1}
                onClick={() => setStepIdx((i) => Math.min(demoSteps.length - 1, i + 1))}
              >
                {isZh ? "推进步骤" : "Next Step"}
              </DjpButton>
            </div>
          </div>

          <DjpStepTracker steps={demoSteps} activeIndex={stepIdx} onSelectStep={setStepIdx} />

          <DjpBreadcrumb
            ariaLabel={isZh ? "面包屑导航示例" : "Breadcrumb example"}
            items={[
              { label: isZh ? "未来市首页" : "Mirai Home" },
              { label: isZh ? "市民在线手続き" : "Online Procedures" },
              { label: isZh ? "住民票电子申请" : "Resident Certificate" },
            ]}
          />

          <DjpEmergencyBanner
            badge={isZh ? "防灾演练通知" : "DISASTER DRILL"}
            timestamp="2026-04-19 09:00 JST"
            title={
              isZh
                ? "未来市全区 2026 年度地震防灾避难所通信演练公告"
                : "Mirai Municipal 2026 Earthquake Shelter Communication Drill"
            }
          >
            {isZh
              ? "本周六 10:00 将向全区已登记住户发送测试防灾速报，期间各区公民馆避难所无障碍入口同步开放参观。"
              : "A citywide test alert will be sent Saturday at 10:00 JST. Accessible shelter entrances at all ward community centers will open for inspection."}
          </DjpEmergencyBanner>

          <div className="grid gap-3 pt-1 md:grid-cols-2">
            <DjpBanner
              tone="info"
              title={
                isZh
                  ? "电子印章证明全天候可在线领取"
                  : "Digitally sealed certificates available 24/7"
              }
            >
              {isZh
                ? "核验通过后将立即生成带防伪时间戳的 PDF，与窗口纸质证明具有同等效力。"
                : "Approved filings immediately generate a timestamped PDF carrying full legal equivalence."}
            </DjpBanner>
            <DjpBanner
              tone="warning"
              title={
                isZh
                  ? "系统例行维护提醒（周日 02:00–04:00）"
                  : "Scheduled maintenance (Sun 02:00–04:00)"
              }
            >
              {isZh
                ? "维护期间草稿自动保存在本地，不影响次日继续提交。"
                : "Draft forms remain preserved during maintenance and can be submitted once service resumes."}
            </DjpBanner>
          </div>
        </DjpCard>

        {/* 4. 7-State Boundaries: Loading, Disabled, Error & Required/Optional Form */}
        <DjpCard className="space-y-5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold">
              {isZh
                ? "4. 全 7 态边界：必须/任意校验、加载态与禁用态"
                : "4. 7-State Boundaries: Validation, Loading & Disabled"}
            </h2>
            <DjpButton
              variant={simLoading ? "primary" : "secondary"}
              size="sm"
              onClick={() => setSimLoading((v) => !v)}
            >
              <span>
                {simLoading
                  ? isZh
                    ? "停止模拟加载"
                    : "Stop Loading"
                  : isZh
                    ? "模拟户籍核验加载"
                    : "Simulate Registry Lookup"}
              </span>
            </DjpButton>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="min-w-0 space-y-4">
              <DjpTextField
                id="djp-prim-postal"
                label={isZh ? "居民区邮政编码" : "Civic Postal Code"}
                required
                requiredTag={isZh ? "必须" : "Required"}
                hint={
                  isZh
                    ? "半角数字输入，含连字符（例：001-0419）。修改为合法格式即可消除错误提示。"
                    : "Half-width digits with hyphen (e.g. 001-0419). Fix the format to clear the alert."
                }
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                error={postalError}
              />

              <DjpTextField
                id="djp-prim-note"
                label={isZh ? "窗口备注说明" : "Clerk Desk Note"}
                optionalTag={isZh ? "任意" : "Optional"}
                hint={
                  isZh
                    ? "如需大字版回执或语音电话通知，可在此补充。"
                    : "Optional note if you prefer large-print mail or voice callback."
                }
                value={optionalNote}
                onChange={(e) => setOptionalNote(e.target.value)}
                placeholder={isZh ? "例：需要大字版纸质副本" : "e.g. Large-print paper copy"}
              />
            </div>

            <div className="min-w-0 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <DjpButton variant="primary" loading={simLoading}>
                  <DjpIcon icon={FileCheck2} size="xs" />
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在核验居民台账…"
                        : "Verifying registry…"
                      : isZh
                        ? "确认并签发"
                        : "Verify & Issue"}
                  </span>
                </DjpButton>
                <DjpButton variant="secondary" disabled>
                  <span>{isZh ? "已禁用操作" : "Disabled Action"}</span>
                </DjpButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderColor: "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="space-y-2.5 border p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span>{isZh ? "实时居民登记查询结果" : "Live Registry Verification"}</span>
                  <DjpTag tone={simLoading ? "info" : "success"}>
                    {simLoading ? (isZh ? "查询中" : "Fetching") : isZh ? "已就绪" : "Ready"}
                  </DjpTag>
                </div>
                {simLoading ? (
                  <div className="space-y-2">
                    <DjpSkeleton className="h-4 w-3/4" />
                    <DjpSkeleton className="h-3.5 w-1/2" />
                    <DjpSkeleton className="h-3.5 w-2/3" />
                  </div>
                ) : (
                  <div
                    style={{ color: "var(--djp-ink-secondary)" }}
                    className="djp-tabular space-y-1 text-xs"
                  >
                    <div className="flex justify-between gap-2">
                      <span>{isZh ? "登记编号" : "Registry ID"}</span>
                      <span
                        style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-ink)" }}
                        className="font-bold"
                      >
                        MIR-2026-0419
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>{isZh ? "手续费" : "Civic Fee"}</span>
                      <span style={{ color: "var(--djp-ink)" }} className="font-bold">
                        ¥300
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderColor: "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="flex items-center justify-between gap-3 border p-3.5"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold">
                    {isZh ? "通俗易读语言模式 (1.7 行高)" : "Plain-Language Legibility (1.7 LH)"}
                  </div>
                  <div style={{ color: "var(--djp-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "优先使用简短句式与明确动词说明手续步骤"
                      : "Prefers concise sentences and concrete procedural verbs"}
                  </div>
                </div>
                <DjpSwitch
                  checked={plainLanguage}
                  onChange={setPlainLanguage}
                  ariaLabel={isZh ? "切换通俗易读模式" : "Toggle plain-language mode"}
                />
              </div>
            </div>
          </div>
        </DjpCard>

        {/* 5. Restrained Civic Motion & Disclosure */}
        <DjpCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold">
                {isZh
                  ? "5. 克制政务动效与无障碍展开面板"
                  : "5. Restrained Civic Motion & Disclosure"}
              </h2>
              <p style={{ color: "var(--djp-ink-muted)" }} className="text-xs">
                {isZh
                  ? "零弹性回弹：120ms 焦点边界 + 220ms 步骤显隐，全面尊重 prefers-reduced-motion"
                  : "Zero elastic overshoot: 120ms focus response + 220ms step reveal, honoring prefers-reduced-motion"}
              </p>
            </div>
            <DjpButton variant="secondary" size="sm" onClick={triggerMotion}>
              <DjpIcon icon={motionRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重播进度轨" : "Replay Track"}</span>
            </DjpButton>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                label: isZh ? "焦点与边框切换 · 120ms" : "Focus & Border Shift · 120ms",
                ms: 120,
                color: "var(--djp-focus-yellow)",
              },
              {
                label: isZh ? "步骤面板显隐 · 220ms" : "Step Panel Reveal · 220ms",
                ms: 220,
                color: "var(--djp-blue)",
              },
            ].map((track) => (
              <div
                key={`${track.label}-${motionRun}`}
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderRadius: "var(--djp-radius-md)",
                  borderColor: "var(--djp-border)",
                }}
                className="min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span>{track.label}</span>
                  <span
                    style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-ink-muted)" }}
                    className="text-[11px]"
                  >
                    cubic-bezier(0.2, 0, 0, 1)
                  </span>
                </div>
                <div
                  style={{ backgroundColor: "var(--djp-bg-muted)" }}
                  className="h-2.5 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: motionActive ? "100%" : "12%",
                      backgroundColor: track.color,
                      transition: `width ${track.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <DjpDisclosure
            defaultOpen
            question={
              isZh
                ? "为什么采用「黄底黑框」双层焦点环而非单色蓝圈？"
                : "Why use a double yellow-black focus outline instead of a single blue ring?"
            }
          >
            {isZh
              ? "在政务门户中，按钮与导航可能同时出现在纯白底、浅灰底或深蓝色横幅上。单色蓝色焦点圈在蓝色主按钮上几乎不可见，而内黑 #1a1a1c + 外黄 #ffd43d 的双层高对比环在任意底色下都能提供清晰边界。"
              : "Public portals place interactive controls on white cards, grey sidebars, dark slates, and deep blue bars. A single blue ring disappears against blue buttons, whereas an inner #1a1a1c black stroke framed by #ffd43d yellow maintains unmistakable visibility on every surface."}
          </DjpDisclosure>

          <div
            style={{ color: "var(--djp-ink-muted)" }}
            className="flex flex-wrap items-center gap-2 text-xs"
          >
            <DjpIcon icon={ShieldCheck} size="xs" className="text-[var(--djp-success)]" />
            <DjpIcon icon={Sparkles} size="xs" className="text-[var(--djp-blue)]" />
            <span>
              {isZh
                ? "所有数字与办理代码统一启用 tabular-nums 等宽排版，绝不在聚焦或状态切换时抖动。"
                : "All filing IDs and fee figures enforce tabular-nums so layouts never jitter during state updates."}
            </span>
          </div>
        </DjpCard>
      </div>
    </div>
  );
}
