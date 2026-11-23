import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Info,
  Landmark,
  Lock,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";

export type DfrLocale = "zh" | "en";

/**
 * Clean-room abstract geometric tricolor bar mark for Portail Civique Public.
 * Zero French Republic official crests or Marianne trademarks.
 */
export function CivicTricolorMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 flex-col items-start gap-1 ${className}`}
    >
      <svg
        width={compact ? 36 : 48}
        height={compact ? 10 : 12}
        viewBox="0 0 48 12"
        fill="none"
        className="block shrink-0"
      >
        <rect x="0" y="0" width="16" height="12" fill="var(--dfr-tricolor-blue)" />
        <rect x="16" y="0" width="16" height="12" fill="var(--dfr-tricolor-white)" />
        <rect x="32" y="0" width="16" height="12" fill="var(--dfr-tricolor-red)" />
        <rect
          x="0.5"
          y="0.5"
          width="47"
          height="11"
          stroke="var(--dfr-border)"
          strokeWidth="1"
        />
      </svg>
      {!compact ? (
        <span
          style={{
            color: "var(--dfr-ink)",
            fontFamily: "var(--dfr-font-sans)",
          }}
          className="text-[10px] leading-[1.15] font-extrabold tracking-[0.06em] uppercase"
        >
          PORTAIL
          <br />
          CIVIQUE
        </span>
      ) : null}
    </span>
  );
}

export type DfrIconSize = "xs" | "sm" | "md" | "lg";

const DFR_ICON_SPECS: Record<DfrIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.75 },
};

export function DfrIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DfrIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DFR_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function DfrSpinner({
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
      className={`dfr-spinner shrink-0 ${className}`}
    />
  );
}

export function DfrSkeleton({
  className = "h-4 w-full",
}: {
  className?: string;
}) {
  return <div aria-hidden="true" className={`dfr-skeleton ${className}`} />;
}

export interface DfrButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * France DSFR strict 0px button.
 * Light primary: #000091 fill / #ffffff ink (hover #1212ff).
 * Dark primary: #8585f6 fill / #000091 ink (hover #b1b1f9).
 */
export function DfrButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: DfrButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-8 px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-12 px-6 py-3 text-[15px] gap-2"
        : "min-h-10 px-4 py-2 text-sm gap-2";

  const variantClass =
    variant === "secondary"
      ? "dfr-btn-secondary"
      : variant === "tertiary"
        ? "dfr-btn-tertiary"
        : variant === "danger"
          ? "dfr-btn-danger"
          : "dfr-btn-primary";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "dfr-btn inline-flex min-w-0 cursor-pointer items-center justify-center rounded-none font-semibold whitespace-nowrap select-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DfrSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface DfrTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

/**
 * Signature DSFR institutional bottom-bordered input.
 * #eeeeee (Light) / #242424 (Dark) contrast fill + 2px solid bottom rule + strict 0px corners.
 */
export function DfrTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: DfrTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ");

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--dfr-ink)", fontFamily: "var(--dfr-font-sans)" }}
        className="block text-sm font-semibold"
      >
        {label}
      </label>
      {hint ? (
        <p id={hintId} style={{ color: "var(--dfr-ink-muted)" }} className="text-xs leading-snug">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        style={{
          fontFamily: mono ? "var(--dfr-font-mono)" : "var(--dfr-font-sans)",
        }}
        className={[
          "dfr-input w-full min-w-0 px-3.5 py-2.5 text-sm font-medium",
          error ? "dfr-input-error" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--dfr-error-ink)" }}
          className="inline-flex items-start gap-1.5 pt-0.5 text-xs font-semibold"
        >
          <DfrIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * DSFR Mise en avant — 4px left accent-bordered institutional callout.
 */
export function DfrCallout({
  title,
  accent = "blue",
  action,
  className = "",
  children,
}: {
  title: string;
  accent?: "blue" | "red";
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      className={[
        "dfr-callout min-w-0 space-y-2.5 p-5 sm:p-6",
        accent === "red" ? "dfr-callout-red" : "",
        className,
      ].join(" ")}
    >
      <h3
        style={{ color: "var(--dfr-ink)", fontFamily: "var(--dfr-font-sans)" }}
        className="text-base font-bold tracking-[-0.01em]"
      >
        {title}
      </h3>
      <div style={{ color: "var(--dfr-ink-body)" }} className="text-sm leading-relaxed">
        {children}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </aside>
  );
}

export type DfrAlertTone = "info" | "success" | "warning" | "error";

const ALERT_MAP: Record<
  DfrAlertTone,
  {
    border: string;
    railBg: string;
    titleInk: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  info: {
    border: "var(--dfr-info)",
    railBg: "var(--dfr-info)",
    titleInk: "var(--dfr-ink)",
    icon: Info,
  },
  success: {
    border: "var(--dfr-success)",
    railBg: "var(--dfr-success)",
    titleInk: "var(--dfr-ink)",
    icon: CheckCircle2,
  },
  warning: {
    border: "var(--dfr-warning)",
    railBg: "var(--dfr-warning)",
    titleInk: "var(--dfr-ink)",
    icon: AlertTriangle,
  },
  error: {
    border: "var(--dfr-error)",
    railBg: "var(--dfr-error)",
    titleInk: "var(--dfr-ink)",
    icon: AlertCircle,
  },
};

/**
 * Authentic DSFR fr-alert: 1px semantic frame + solid left icon rail + crisp 0px corners.
 */
export function DfrAlert({
  tone = "info",
  title,
  onDismiss,
  dismissLabel = "Dismiss",
  className = "",
  children,
}: {
  tone?: DfrAlertTone;
  title: string;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const cfg = ALERT_MAP[tone];
  return (
    <div
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      style={{
        backgroundColor: "var(--dfr-bg)",
        borderColor: cfg.border,
        borderRadius: "var(--dfr-radius)",
      }}
      className={`flex min-w-0 items-stretch border ${className}`}
    >
      <div
        style={{
          backgroundColor: cfg.railBg,
          color: "var(--dfr-ink-on-red)",
        }}
        className="flex w-10 shrink-0 items-start justify-center pt-3.5"
      >
        <DfrIcon icon={cfg.icon} size="md" />
      </div>
      <div className="min-w-0 flex-1 space-y-1 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <p style={{ color: cfg.titleInk }} className="text-sm font-bold leading-snug">
            {title}
          </p>
          {onDismiss ? (
            <button
              type="button"
              onClick={onDismiss}
              aria-label={dismissLabel}
              style={{ color: "var(--dfr-ink-muted)" }}
              className="dfr-focus -mr-1 inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center hover:text-[var(--dfr-ink)]"
            >
              <DfrIcon icon={X} size="xs" />
            </button>
          ) : null}
        </div>
        {children ? (
          <div style={{ color: "var(--dfr-ink-body)" }} className="text-xs leading-relaxed">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export type DfrBadgeTone = "blue" | "red" | "success" | "warning" | "error" | "info" | "neutral";

const BADGE_MAP: Record<DfrBadgeTone, { bg: string; color: string }> = {
  blue: { bg: "var(--dfr-bg-blue-soft)", color: "var(--dfr-blue-ink)" },
  red: { bg: "var(--dfr-red-soft)", color: "var(--dfr-error-ink)" },
  success: { bg: "var(--dfr-success-soft)", color: "var(--dfr-success-ink)" },
  warning: { bg: "var(--dfr-warning-soft)", color: "var(--dfr-warning-ink)" },
  error: { bg: "var(--dfr-error-soft)", color: "var(--dfr-error-ink)" },
  info: { bg: "var(--dfr-info-soft)", color: "var(--dfr-info-ink)" },
  neutral: { bg: "var(--dfr-bg-contrast)", color: "var(--dfr-ink-body)" },
};

/**
 * Strict 0px institutional DSFR badge (uppercase tabular tag).
 */
export function DfrBadge({
  tone = "neutral",
  className = "",
  children,
}: {
  tone?: DfrBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const cfg = BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: cfg.color,
        borderRadius: "var(--dfr-radius)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * DSFR Indicateur d'étapes — segmented 0px civic procedure progress stepper.
 */
export function DfrStepper({
  currentStep,
  totalSteps,
  currentTitle,
  nextTitle,
  locale = "zh",
}: {
  currentStep: number;
  totalSteps: number;
  currentTitle: string;
  nextTitle?: string;
  locale?: DfrLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(1, Math.min(totalSteps, currentStep));

  return (
    <div
      style={{
        borderBottom: "1px solid var(--dfr-border)",
      }}
      className="min-w-0 space-y-3 pb-5"
    >
      <div className="space-y-1">
        <p
          style={{ color: "var(--dfr-ink-muted)", fontFamily: "var(--dfr-font-mono)" }}
          className="dfr-tabular text-xs font-semibold tracking-[0.04em] uppercase"
        >
          {isZh
            ? `第 ${clamped} 步，共 ${totalSteps} 步`
            : `Étape ${clamped} sur ${totalSteps} · Step ${clamped} of ${totalSteps}`}
        </p>
        <h2
          style={{ color: "var(--dfr-ink)", fontFamily: "var(--dfr-font-sans)" }}
          className="text-lg font-bold tracking-[-0.015em] sm:text-xl"
        >
          {currentTitle}
        </h2>
      </div>

      {/* Segmented 0px horizontal step bars */}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={isZh ? `进度：第 ${clamped} / ${totalSteps} 步` : `Step ${clamped} of ${totalSteps}`}
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: totalSteps }, (_, idx) => {
          const stepNum = idx + 1;
          const active = stepNum <= clamped;
          return (
            <span
              key={stepNum}
              style={{
                backgroundColor: active ? "var(--dfr-blue)" : "var(--dfr-bg-contrast)",
                borderRadius: "var(--dfr-radius)",
              }}
              className="block h-2 w-full transition-colors duration-150"
            />
          );
        })}
      </div>

      {nextTitle ? (
        <p style={{ color: "var(--dfr-ink-muted)" }} className="text-xs">
          <span className="font-semibold" style={{ color: "var(--dfr-ink-body)" }}>
            {isZh ? "下一步：" : "Next step: "}
          </span>
          {nextTitle}
        </p>
      ) : (
        <p style={{ color: "var(--dfr-success-ink)" }} className="text-xs font-semibold">
          {isZh ? "最终确认与电子回执步骤" : "Final verification and official receipt step"}
        </p>
      )}
    </div>
  );
}

/**
 * DSFR Interrupteur — sharp 0px accessible civic toggle with explicit state label.
 */
export function DfrSwitch({
  checked,
  onChange,
  label,
  hint,
  locale = "zh",
  id,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
  locale?: DfrLocale;
  id?: string;
}) {
  const autoId = React.useId();
  const switchId = id ?? autoId;
  const isZh = locale === "zh";

  return (
    <div
      style={{ borderColor: "var(--dfr-border)" }}
      className="flex min-w-0 items-start justify-between gap-4 border-b py-3.5 last:border-b-0"
    >
      <div className="min-w-0 flex-1 space-y-0.5">
        <label
          htmlFor={switchId}
          style={{ color: "var(--dfr-ink)" }}
          className="block cursor-pointer text-sm font-semibold"
        >
          {label}
        </label>
        {hint ? (
          <p style={{ color: "var(--dfr-ink-muted)" }} className="text-xs leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <button
          id={switchId}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          style={{
            backgroundColor: checked ? "var(--dfr-blue)" : "var(--dfr-bg-contrast)",
            borderColor: checked ? "var(--dfr-blue)" : "var(--dfr-border-strong)",
            borderRadius: "var(--dfr-radius)",
          }}
          className="dfr-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 transition-colors duration-150"
        >
          <span
            style={{
              backgroundColor: checked ? "var(--dfr-ink-on-blue)" : "var(--dfr-bg)",
              color: checked ? "var(--dfr-blue)" : "var(--dfr-ink-muted)",
              borderColor: checked ? "transparent" : "var(--dfr-border-strong)",
              borderRadius: "var(--dfr-radius)",
            }}
            className={`flex h-4.5 w-4.5 items-center justify-center border transition-transform duration-150 ${
              checked ? "translate-x-5" : "translate-x-0"
            }`}
          >
            {checked ? (
              <DfrIcon
                icon={Check}
                size="xs"
                className="!h-3 !w-3"
                strokeWidth={2.6}
              />
            ) : null}
          </span>
        </button>
        <span
          style={{
            color: checked ? "var(--dfr-blue-ink)" : "var(--dfr-ink-muted)",
            fontFamily: "var(--dfr-font-mono)",
          }}
          className="text-[10px] font-semibold tracking-[0.04em] uppercase"
        >
          {checked ? (isZh ? "已启用" : "Active") : isZh ? "未启用" : "Off"}
        </span>
      </div>
    </div>
  );
}

/**
 * Shared institutional portal header enforcing DSFR tricolor top-bar discipline.
 */
export function DfrPortalHeader({
  locale = "zh",
  serviceTitle,
  serviceTagline,
  rightSlot,
}: {
  locale?: DfrLocale;
  serviceTitle?: string;
  serviceTagline?: string;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  return (
    <header
      style={{
        backgroundColor: "var(--dfr-bg)",
        borderBottom: "1px solid var(--dfr-border)",
        boxShadow: "var(--dfr-shadow-header)",
      }}
      className="w-full"
    >
      <span className="dfr-tricolor-rule" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <CivicTricolorMark />
          <div
            style={{ borderColor: "var(--dfr-border)" }}
            className="min-w-0 border-l pl-4"
          >
            <p
              style={{ color: "var(--dfr-ink)" }}
              className="truncate text-base font-extrabold tracking-[-0.015em] sm:text-lg"
            >
              {serviceTitle ?? (isZh ? "公共政务门户 · Portail Civique" : "Portail Civique Public")}
            </p>
            <p style={{ color: "var(--dfr-ink-muted)" }} className="truncate text-xs">
              {serviceTagline ??
                (isZh
                  ? "数字公共服务 · RGAA 4.1 无障碍标准"
                  : "Digital Public Services · RGAA 4.1 Accessible")}
            </p>
          </div>
        </div>
        {rightSlot ? <div className="min-w-0">{rightSlot}</div> : null}
      </div>
    </header>
  );
}

export default function DsfrPrimitivesDemo({
  locale = "zh",
}: {
  locale?: DfrLocale;
}) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState(2);
  const [dossierInput, setDossierInput] = React.useState("PCP-2026-BAD");
  const [simLoading, setSimLoading] = React.useState(false);
  const [highContrastFocus, setHighContrastFocus] = React.useState(true);
  const [plainLanguage, setPlainLanguage] = React.useState(false);
  const [alertDismissed, setAlertDismissed] = React.useState(false);

  const dossierValid = /^PCP-\d{4}-\d{4}$/.test(dossierInput.trim());
  const dossierError =
    dossierInput.trim().length > 0 && !dossierValid
      ? isZh
        ? "办件编号格式应为 PCP-YYYY-NNNN（例如 PCP-2026-4812）"
        : "Dossier ID must match PCP-YYYY-NNNN (for example PCP-2026-4812)"
      : null;

  const stepLabels = isZh
    ? ["资格预检与条款确认", "申请人身份信息", "证明材料核对", "核对与电子回执"]
    : [
        "Eligibility Verification",
        "Applicant Identity Details",
        "Supporting Document Checklist",
        "Summary & Official Receipt",
      ];

  const runLoadingDemo = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dfr-bg)",
        color: "var(--dfr-ink)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <DfrPortalHeader
        locale={locale}
        serviceTitle={isZh ? "France DSFR 原语实验室" : "France DSFR Primitives Lab"}
        serviceTagline={
          isZh
            ? "法兰西蓝 #000091 · 严苛 0px 锐角 · RGAA AA 双模式规范"
            : "Bleu France #000091 · Strict 0px Geometry · Official Light & Dark RGAA AA"
        }
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <DfrBadge tone="blue">0px · SHARP</DfrBadge>
            <DfrBadge tone="success">RGAA 4.1 · AA</DfrBadge>
          </div>
        }
      />

      <main className="mx-auto max-w-6xl space-y-8 px-4 pt-8 sm:px-6">
        {/* Contrast & Dark/Light Polarity Institutional Banner */}
        <section
          style={{
            backgroundColor: "var(--dfr-bg-alt)",
            borderColor: "var(--dfr-border)",
          }}
          className="border p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <DfrBadge tone="blue">
                  {isZh ? "官方亮色 + 官方暗色" : "Official Light + Dark"}
                </DfrBadge>
                <DfrBadge tone="neutral">Bleu France · Rouge Marianne</DfrBadge>
              </div>
              <h1 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
                {isZh
                  ? "庄重、克制、全员可达的法式政务原语体系"
                  : "Institutional Civic Primitives Engineered for Universal Access"}
              </h1>
              <p style={{ color: "var(--dfr-ink-body)" }} className="text-sm leading-relaxed">
                {isZh
                  ? "亮色模式使用 #000091 法兰西蓝配纯白文字（14.3:1 AAA）；官方暗色模式切换至 #8585f6 浅靛蓝配 #000091 深法兰西蓝文字（5.5:1 AA），全站严守 0px 直角与底边实线表单语言。"
                  : "Light mode pairs #000091 Bleu France with #ffffff ink (14.3:1 AAA); official dark mode switches filled CTAs to #8585f6 with #000091 ink (5.5:1 AA), enforcing 0px corners and bottom-bordered inputs everywhere."}
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:items-center">
              <div
                style={{
                  backgroundColor: "var(--dfr-blue)",
                  color: "var(--dfr-ink-on-blue)",
                  fontFamily: "var(--dfr-font-mono)",
                }}
                className="dfr-tabular px-3.5 py-2 text-xs font-bold"
              >
                {isZh ? "主色极性 · AA+" : "PRIMARY · AA+"}
              </div>
              <div
                style={{
                  backgroundColor: "var(--dfr-bg)",
                  borderColor: "var(--dfr-border)",
                  color: "var(--dfr-ink)",
                  fontFamily: "var(--dfr-font-mono)",
                }}
                className="dfr-tabular border px-3.5 py-2 text-xs font-bold"
              >
                RADIUS: 0PX
              </div>
            </div>
          </div>
        </section>

        {/* Section 1 & 2: Buttons + Bottom-Bordered Input */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--dfr-bg)",
              borderColor: "var(--dfr-border)",
            }}
            className="min-w-0 space-y-5 border p-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "1. 0px 锐角按钮矩阵与 7 态边界" : "1. 0px Institutional Buttons & States"}
              </h2>
              <DfrBadge tone="blue">Bleu France</DfrBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DfrButton variant="primary">
                <DfrIcon icon={FileCheck2} size="sm" />
                <span>{isZh ? "提交申办" : "Submit dossier"}</span>
              </DfrButton>
              <DfrButton variant="secondary">
                <DfrIcon icon={Landmark} size="sm" />
                <span>{isZh ? "查看办事指南" : "Official guidance"}</span>
              </DfrButton>
              <DfrButton variant="tertiary">
                <DfrIcon icon={Building2} size="sm" />
                <span>{isZh ? "导出回执" : "Export receipt"}</span>
              </DfrButton>
              <DfrButton variant="danger" size="sm">
                <DfrIcon icon={Lock} size="xs" />
                <span>{isZh ? "撤销授权" : "Revoke access"}</span>
              </DfrButton>
            </div>

            <div
              style={{ borderColor: "var(--dfr-border)" }}
              className="flex flex-wrap items-center gap-2.5 border-t pt-4"
            >
              <DfrButton variant="primary" loading={simLoading} onClick={runLoadingDemo}>
                {!simLoading ? <DfrIcon icon={RefreshCw} size="xs" /> : null}
                <span>
                  {simLoading
                    ? isZh
                      ? "正在核验..."
                      : "Verifying..."
                    : isZh
                      ? "模拟加载态"
                      : "Test loading state"}
                </span>
              </DfrButton>
              <DfrButton variant="secondary" disabled>
                {isZh ? "已禁用操作" : "Disabled action"}
              </DfrButton>
              <DfrBadge tone="success">{isZh ? "已核准" : "Approved"}</DfrBadge>
              <DfrBadge tone="warning">{isZh ? "需补正" : "Action required"}</DfrBadge>
              <DfrBadge tone="error">{isZh ? "已退回" : "Rejected"}</DfrBadge>
              <DfrBadge tone="info">{isZh ? "公示期" : "Public notice"}</DfrBadge>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--dfr-bg)",
              borderColor: "var(--dfr-border)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "2. 底线实线输入框校验" : "2. Bottom-Bordered Field Validation"}
              </h2>
              <DfrBadge tone={dossierValid ? "success" : "error"}>
                {dossierValid
                  ? isZh
                    ? "校验通过"
                    : "Valid"
                  : isZh
                    ? "格式错误"
                    : "Error state"}
              </DfrBadge>
            </div>

            <DfrTextField
              id="dfr-lab-dossier"
              label={isZh ? "政务办件编号 (Numéro de dossier)" : "Civic Dossier Number"}
              hint={
                isZh
                  ? "采用 #eeeeee / #242424 浅底配 2px 底部实线，错误时触发 aria-invalid"
                  : "Uses #eeeeee / #242424 contrast fill + 2px bottom rule with aria-invalid on error"
              }
              value={dossierInput}
              onChange={(e) => setDossierInput(e.target.value)}
              error={dossierError}
              mono
            />

            <div className="flex flex-wrap gap-2">
              <DfrButton
                variant="tertiary"
                size="sm"
                onClick={() => setDossierInput("PCP-2026-4812")}
              >
                {isZh ? "填入有效编号" : "Fill valid ID"}
              </DfrButton>
              <DfrButton
                variant="tertiary"
                size="sm"
                onClick={() => setDossierInput("PCP-2026-BAD")}
              >
                {isZh ? "触发校验错误" : "Trigger error"}
              </DfrButton>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Indicateur d'étapes Stepper */}
        <section
          style={{
            backgroundColor: "var(--dfr-bg)",
            borderColor: "var(--dfr-border)",
          }}
          className="space-y-4 border p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
              className="text-xs font-bold tracking-[0.06em] uppercase"
            >
              {isZh ? "3. INDICATEUR D'ÉTAPES · 分段步骤条" : "3. INDICATEUR D'ÉTAPES · STEPPER"}
            </span>
            <div className="flex items-center gap-2">
              <DfrButton
                variant="secondary"
                size="sm"
                disabled={step <= 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                <DfrIcon icon={ArrowLeft} size="xs" />
                <span>{isZh ? "上一步" : "Previous"}</span>
              </DfrButton>
              <DfrButton
                variant="primary"
                size="sm"
                disabled={step >= stepLabels.length}
                onClick={() => setStep((s) => Math.min(stepLabels.length, s + 1))}
              >
                <span>{isZh ? "下一步" : "Next"}</span>
                <DfrIcon icon={ArrowRight} size="xs" />
              </DfrButton>
            </div>
          </div>

          <DfrStepper
            currentStep={step}
            totalSteps={stepLabels.length}
            currentTitle={stepLabels[step - 1]}
            nextTitle={stepLabels[step]}
            locale={locale}
          />
        </section>

        {/* Section 4: Callouts (Mise en avant) & Alerts */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <h2 className="text-base font-bold">
              {isZh ? "4. Mise en avant 左侧 4px 竖线提示块" : "4. Mise en avant 4px Callouts"}
            </h2>
            <DfrCallout
              accent="blue"
              title={isZh ? "数字居住证明免提交纸质件" : "Paperless Residence Proof Eligibility"}
              action={
                <DfrButton variant="secondary" size="sm">
                  {isZh ? "阅读法规条款" : "Read statutory note"}
                </DfrButton>
              }
            >
              {isZh
                ? "根据《数字公共服务便民条例》第 14 条，完成实名核验的市民可直接通过 Portail Civique Public 获取带电子签章的 PDF 证明。"
                : "Under Civic Digital Service Ordinance Article 14, verified citizens may obtain electronically sealed residence certificates directly without paper copies."}
            </DfrCallout>

            <DfrCallout
              accent="red"
              title={isZh ? "法定申报真实性警示" : "Statutory Declaration Warning"}
            >
              {isZh
                ? "如提交虚假居住或收入证明，系统将中止受理并依法留存核查记录。请务必核对所有日期与编号。"
                : "Submitting falsified residence or income declarations halts processing immediately and triggers mandatory statutory audit logging."}
            </DfrCallout>
          </div>

          <div className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "5. DSFR 语义警告条 (Alerte)" : "5. Semantic Alerts (fr-alert)"}
              </h2>
              {alertDismissed ? (
                <DfrButton
                  variant="tertiary"
                  size="sm"
                  onClick={() => setAlertDismissed(false)}
                >
                  {isZh ? "恢复通知" : "Restore alert"}
                </DfrButton>
              ) : null}
            </div>

            {!alertDismissed ? (
              <DfrAlert
                tone="info"
                title={isZh ? "系统例行维护窗口通知" : "Scheduled Civic Portal Maintenance"}
                onDismiss={() => setAlertDismissed(true)}
                dismissLabel={isZh ? "关闭提示" : "Dismiss alert"}
              >
                {isZh
                  ? "本周日 02:00–04:00 进行档案归档同步，期间办件草稿将自动本地暂存。"
                  : "Routine archive synchronization occurs Sunday 02:00–04:00 CET. Saved drafts remain intact."}
              </DfrAlert>
            ) : null}

            <DfrAlert
              tone="success"
              title={isZh ? "您的电子回执已签发" : "Official Receipt Issued"}
            >
              {isZh
                ? "办件 PCP-2026-4812 已进入复核队列，预计 3 个工作日内短信通知结果。"
                : "Dossier PCP-2026-4812 is queued for review. Expect official notice within 3 business days."}
            </DfrAlert>

            <DfrAlert
              tone="warning"
              title={isZh ? "需在 7 日内补充居住账单扫描件" : "Supporting Utility Proof Due Within 7 Days"}
            />

            <DfrAlert
              tone="error"
              title={isZh ? "身份核验会话已超时，请重新登录" : "Verification Session Expired — Sign In Again"}
            />
          </div>
        </section>

        {/* Section 5: RGAA Switches & 0px Skeleton Boundary */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--dfr-bg)",
              borderColor: "var(--dfr-border)",
            }}
            className="min-w-0 border p-5"
          >
            <h2 className="mb-2 text-base font-bold">
              {isZh ? "6. 无障碍开关 (Interrupteur)" : "6. RGAA Switches (Interrupteur)"}
            </h2>
            <DfrSwitch
              checked={highContrastFocus}
              onChange={setHighContrastFocus}
              locale={locale}
              label={isZh ? "始终强化键盘焦点外框 (2px #0a76f6)" : "Reinforce 2px Keyboard Focus Guides"}
              hint={
                isZh
                  ? "满足 RGAA 4.1 第 10.7 条关于交互元素可见焦点的强制要求。"
                  : "Ensures RGAA 4.1 Criterion 10.7 keyboard focus visibility across every control."
              }
            />
            <DfrSwitch
              checked={plainLanguage}
              onChange={setPlainLanguage}
              locale={locale}
              label={isZh ? "启用通俗易读摘要 (FALC 模式)" : "Enable Plain-Language Summaries (FALC)"}
              hint={
                isZh
                  ? "在每份法定条款上方提供简洁分点白话说明。"
                  : "Displays concise bulleted plain-language briefs above formal statutory clauses."
              }
            />
          </div>

          <div
            style={{
              backgroundColor: "var(--dfr-bg)",
              borderColor: "var(--dfr-border)",
            }}
            className="min-w-0 space-y-4 border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "7. 0px 加载边界 (Spinner & Skeleton)" : "7. 0px Loading Boundaries"}
              </h2>
              <span
                style={{ color: "var(--dfr-blue-ink)" }}
                className="inline-flex items-center gap-2 text-xs font-semibold"
              >
                <DfrSpinner size={14} label={isZh ? "加载中" : "Loading"} />
                <span>{isZh ? "同步办件库..." : "Syncing dossiers..."}</span>
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--dfr-bg-alt)",
                borderColor: "var(--dfr-border)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <DfrSkeleton className="h-4 w-36" />
                <DfrSkeleton className="h-5 w-20" />
              </div>
              <DfrSkeleton className="h-3.5 w-full" />
              <DfrSkeleton className="h-3.5 w-4/5" />
            </div>

            <p style={{ color: "var(--dfr-ink-muted)" }} className="inline-flex items-center gap-1.5 text-xs">
              <DfrIcon icon={ShieldCheck} size="xs" />
              <span>
                {isZh
                  ? "遵循 prefers-reduced-motion：减弱动态模式下所有骨架脉冲与过渡自动静态化。"
                  : "Honors prefers-reduced-motion: pulse and step transitions collapse cleanly to 0.01ms."}
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
