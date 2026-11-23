import {
  AlertCircle,
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Lock,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";

export type UswLocale = "zh" | "en";

/**
 * Clean-room abstract architectural keystone mark for CivicWorks Public Services.
 * Zero real U.S. government flags or official federal seals.
 */
export function CivicKeystoneMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 24 : 30}
        height={compact ? 24 : 30}
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="28" height="28" fill="var(--usw-hero-bg)" />
        <rect x="1" y="1" width="28" height="4" fill="var(--usw-red)" />
        <path
          d="M6 23H24V21H6V23ZM8 19H11V11H8V19ZM13.5 19H16.5V11H13.5V19ZM19 19H22V11H19V19ZM6 9.5L15 6L24 9.5H6Z"
          fill="var(--usw-hero-ink)"
        />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            style={{ fontFamily: "var(--usw-font-serif)", color: "var(--usw-ink)" }}
            className="text-sm font-bold tracking-[-0.01em] sm:text-base"
          >
            CivicWorks
          </span>
          <span
            style={{ fontFamily: "var(--usw-font-mono)", color: "var(--usw-ink-muted)" }}
            className="mt-0.5 text-[10px] font-semibold tracking-[0.06em] uppercase"
          >
            PUBLIC SERVICES
          </span>
        </span>
      ) : null}
    </span>
  );
}

export type UswIconSize = "xs" | "sm" | "md" | "lg";

const USW_ICON_SPECS: Record<UswIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.0 },
  sm: { px: 16, stroke: 1.9 },
  md: { px: 20, stroke: 1.85 },
  lg: { px: 24, stroke: 1.8 },
};

export function UswIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: UswIconSize;
  className?: string;
}) {
  const spec = USW_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function UsaSpinner({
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
      className={`usw-spinner shrink-0 ${className}`}
    />
  );
}

export function UsaSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`usw-skeleton ${className}`} />;
}

/**
 * Signature USWDS Expandable Official Website Banner (Clean-Room Fictional Agency).
 */
export function UsaBanner({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg-alt)",
        borderBottom: "1px solid var(--usw-border-subtle)",
        color: "var(--usw-ink)",
      }}
      className="w-full text-xs"
    >
      <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ backgroundColor: "var(--usw-hero-bg)" }}
              className="inline-block h-2.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span style={{ color: "var(--usw-ink-secondary)" }} className="font-medium">
              {isZh
                ? "这是 CivicWorks 公共服务门户的官方示例网站"
                : "An official public-service portal of CivicWorks (clean-room demo)"}
            </span>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            style={{ color: "var(--usw-primary-ink)" }}
            className="usw-focus inline-flex items-center gap-1 font-bold underline underline-offset-2"
          >
            <span>{isZh ? "如何识别官方网站" : "Here's how you know"}</span>
            <UswIcon icon={expanded ? ChevronUp : ChevronDown} size="xs" />
          </button>
        </div>

        {expanded ? (
          <div
            style={{ borderColor: "var(--usw-border)" }}
            className="mt-3 grid gap-4 border-t pt-3 pb-1 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3">
              <span
                style={{
                  backgroundColor: "var(--usw-primary-soft)",
                  color: "var(--usw-primary-soft-ink)",
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              >
                <UswIcon icon={Building2} size="sm" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="font-bold">
                  {isZh
                    ? "官方域名使用 civicworks.example"
                    : "Official portals use civicworks.example"}
                </div>
                <p style={{ color: "var(--usw-ink-secondary)" }} className="leading-relaxed">
                  {isZh
                    ? "公共福利与补助申请均在受认证的公共域名下运行，不收取任何中介手续费。"
                    : "Public benefits and grant filings run strictly under our verified public domain with zero broker fees."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span
                style={{
                  backgroundColor: "var(--usw-success-soft)",
                  color: "var(--usw-success-ink)",
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              >
                <UswIcon icon={Lock} size="sm" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="font-bold">
                  {isZh ? "安全站采用 HTTPS 全程加密" : "Secure portals use HTTPS encryption"}
                </div>
                <p style={{ color: "var(--usw-ink-secondary)" }} className="leading-relaxed">
                  {isZh
                    ? "锁形图标或 https:// 表示您提交的敏感家庭与收入信息已安全加密传输。"
                    : "A lock icon or https:// confirms your household and income information travels securely."}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function UsaHeader({ section, locale = "zh" }: { section: string; locale?: UswLocale }) {
  const isZh = locale === "zh";
  return (
    <div className="w-full">
      <UsaBanner locale={locale} />
      <header
        style={{
          backgroundColor: "var(--usw-surface)",
          borderBottom: "2px solid var(--usw-border)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3.5">
            <CivicKeystoneMark />
            <span
              style={{ borderColor: "var(--usw-border)", color: "var(--usw-ink-secondary)" }}
              className="hidden truncate border-l pl-3.5 text-sm font-bold sm:inline-block"
            >
              {section}
            </span>
          </div>
          <span
            style={{
              backgroundColor: "var(--usw-primary-soft)",
              color: "var(--usw-primary-soft-ink)",
              borderColor: "var(--usw-primary)",
              borderRadius: "var(--usw-radius-sm)",
            }}
            className="border px-2.5 py-1 font-mono text-[11px] font-bold"
          >
            {isZh ? "Section 508 · AA+" : "Section 508 · AA+"}
          </span>
        </div>
      </header>
    </div>
  );
}

export type UsaButtonVariant = "primary" | "secondary" | "outline" | "base";

export interface UsaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: UsaButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function UsaButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: UsaButtonProps) {
  const variantClass: Record<UsaButtonVariant, string> = {
    primary: "usw-btn-primary",
    secondary: "usw-btn-secondary",
    outline: "usw-btn-outline",
    base: "usw-btn-base",
  };
  const sizeClass = size === "sm" ? "px-3.5 py-1.5 text-xs" : "px-5 py-2.5 text-sm";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`usw-btn inline-flex items-center justify-center gap-2 font-bold disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {loading ? <UsaSpinner size={14} label="Loading" /> : null}
      {children}
    </button>
  );
}

export type UsaAlertTone = "info" | "success" | "warning" | "error";

const USW_ALERT_CONFIG: Record<
  UsaAlertTone,
  {
    bar: string;
    bg: string;
    ink: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  info: {
    bar: "var(--usw-info)",
    bg: "var(--usw-info-soft)",
    ink: "var(--usw-info-ink)",
    icon: Info,
  },
  success: {
    bar: "var(--usw-success)",
    bg: "var(--usw-success-soft)",
    ink: "var(--usw-success-ink)",
    icon: CheckCircle2,
  },
  warning: {
    bar: "var(--usw-warning)",
    bg: "var(--usw-warning-soft)",
    ink: "var(--usw-warning-ink)",
    icon: AlertTriangle,
  },
  error: {
    bar: "var(--usw-error)",
    bg: "var(--usw-error-soft)",
    ink: "var(--usw-error-ink)",
    icon: AlertCircle,
  },
};

export function UsaAlert({
  tone = "info",
  title,
  children,
  className = "",
}: {
  tone?: UsaAlertTone;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const cfg = USW_ALERT_CONFIG[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderLeftColor: cfg.bar,
        color: "var(--usw-ink)",
      }}
      className={`usw-alert p-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span style={{ color: cfg.ink }} className="mt-0.5 shrink-0">
          <UswIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <div style={{ color: cfg.ink }} className="text-sm font-extrabold">
            {title}
          </div>
          {children ? (
            <div
              style={{ color: "var(--usw-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function UsaStepIndicator({
  steps,
  currentStep,
  locale = "zh",
}: {
  steps: ReadonlyArray<{ zh: string; en: string }>;
  currentStep: number;
  locale?: UswLocale;
}) {
  const isZh = locale === "zh";
  const safeIndex = Math.max(0, Math.min(steps.length - 1, currentStep));
  const current = steps[safeIndex];
  return (
    <div aria-label={isZh ? "申办进度" : "Application progress"} className="space-y-3">
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((step, idx) => {
          const isComplete = idx < safeIndex;
          const isCurrent = idx === safeIndex;
          return (
            <div key={step.en} className="min-w-0 space-y-1.5">
              <div
                style={{
                  backgroundColor: isComplete
                    ? "var(--usw-hero-bg)"
                    : isCurrent
                      ? "var(--usw-primary)"
                      : "var(--usw-bg-contrast)",
                }}
                className="h-2.5 w-full"
              />
              <div
                style={{
                  color: isCurrent
                    ? "var(--usw-primary-ink)"
                    : isComplete
                      ? "var(--usw-ink)"
                      : "var(--usw-ink-muted)",
                }}
                className="hidden truncate text-[11px] font-bold sm:block"
              >
                {isZh ? step.zh : step.en}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <span
          style={{
            backgroundColor: "var(--usw-primary)",
            color: "var(--usw-ink-on-primary)",
          }}
          className="usw-tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold"
        >
          {safeIndex + 1}
        </span>
        <span style={{ color: "var(--usw-ink-muted)" }} className="text-xs font-semibold">
          {isZh
            ? `第 ${safeIndex + 1} 步（共 ${steps.length} 步）`
            : `Step ${safeIndex + 1} of ${steps.length}`}
        </span>
        <span
          style={{ fontFamily: "var(--usw-font-serif)", color: "var(--usw-ink)" }}
          className="text-base font-bold sm:text-lg"
        >
          {isZh ? current.zh : current.en}
        </span>
      </div>
    </div>
  );
}

export function UsaTextField({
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
      <label htmlFor={id} style={{ color: "var(--usw-ink)" }} className="block text-sm font-bold">
        {label}
        {required ? (
          <span style={{ color: "var(--usw-error-ink)" }} className="ml-1" aria-hidden="true">
            (*)
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} style={{ color: "var(--usw-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          style={{ color: "var(--usw-error-ink)" }}
          className="flex items-center gap-1.5 text-xs font-bold"
        >
          <UswIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`usw-input w-full px-3 py-2.5 text-sm ${error ? "usw-input-error" : ""}`}
        {...inputProps}
      />
    </div>
  );
}

export function UsaTileRadio({
  checked,
  onSelect,
  title,
  description,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      style={{
        backgroundColor: checked ? "var(--usw-primary-soft)" : "var(--usw-surface)",
        borderColor: checked ? "var(--usw-primary)" : "var(--usw-border)",
        borderRadius: "var(--usw-radius-sm)",
      }}
      className="usw-focus flex w-full items-start gap-3 border-2 p-4 text-left transition-colors"
    >
      <span
        style={{
          borderColor: checked ? "var(--usw-primary)" : "var(--usw-border-strong)",
          backgroundColor: checked ? "var(--usw-primary)" : "transparent",
          color: "var(--usw-ink-on-primary)",
        }}
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2"
      >
        {checked ? <UswIcon icon={Check} size="xs" /> : null}
      </span>
      <span className="min-w-0 flex-1 space-y-1">
        <span style={{ color: "var(--usw-ink)" }} className="block text-sm font-bold">
          {title}
        </span>
        <span
          style={{ color: "var(--usw-ink-secondary)" }}
          className="block text-xs leading-relaxed"
        >
          {description}
        </span>
      </span>
    </button>
  );
}

export function UsaSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--usw-ink)" }} className="text-sm font-bold">
          {label}
        </div>
        {hint ? (
          <p style={{ color: "var(--usw-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--usw-primary)" : "var(--usw-border-strong)",
          borderRadius: "999px",
        }}
        className="usw-focus relative mt-0.5 inline-flex h-6 w-12 shrink-0 items-center transition-colors"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--usw-ink-on-primary)" : "var(--usw-surface)",
            transform: checked ? "translateX(26px)" : "translateX(4px)",
          }}
          className="inline-block h-4 w-4 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

export default function UswdsCivicPrimitivesLab({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState(1);
  const [program, setProgram] = React.useState<"weatherization" | "transit">("weatherization");
  const [zip, setZip] = React.useState("20001");
  const [touched, setTouched] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [plainCopy, setPlainCopy] = React.useState(true);

  const zipError =
    touched && !/^\d{5}$/.test(zip.trim())
      ? isZh
        ? "请输入 5 位数字邮政编码（例如 20001）。"
        : "Enter a 5-digit ZIP code (for example, 20001)."
      : undefined;

  const triggerCheck = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg)",
        color: "var(--usw-ink)",
        fontFamily: "var(--usw-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <UsaHeader locale={locale} section={isZh ? "USWDS 原语实验室" : "USWDS Primitives Lab"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section
          style={{
            backgroundColor: "var(--usw-hero-bg)",
            color: "var(--usw-hero-ink)",
          }}
          className="space-y-2 p-6"
        >
          <p
            style={{ color: "var(--usw-hero-muted)", fontFamily: "var(--usw-font-mono)" }}
            className="text-xs font-bold tracking-[0.1em] uppercase"
          >
            USWDS 0–90 MAGIC NUMBER · --usw-* TOKENS
          </p>
          <h1
            style={{ fontFamily: "var(--usw-font-serif)" }}
            className="text-xl font-bold sm:text-2xl"
          >
            {isZh
              ? "联邦公共服务基础原语与无障碍核验"
              : "Federal Public-Service Primitives & Section 508 Lab"}
          </h1>
          <p style={{ color: "var(--usw-hero-muted)" }} className="max-w-2xl text-sm">
            {isZh
              ? "检验顶部官方声明条、0–90 魔数色阶按钮、8px 左侧色条告警、分段步骤条、单选瓦片与 4px 实线键盘焦点。"
              : "Verify the expandable Official Banner, 0-90 grade buttons, 8px left-bar alerts, Step Indicator, Tile Radios, and 4px solid focus outlines."}
          </p>
        </section>

        {/* Step Indicator Showcase */}
        <section
          style={{
            backgroundColor: "var(--usw-surface)",
            borderColor: "var(--usw-border)",
          }}
          className="space-y-4 border p-5"
        >
          <UsaStepIndicator
            locale={locale}
            currentStep={step}
            steps={[
              { zh: "选择补助项目", en: "Select Program" },
              { zh: "家庭资格核对", en: "Household Eligibility" },
              { zh: "证明材料确认", en: "Supporting Records" },
              { zh: "签发申请回执", en: "Submit & Receipt" },
            ]}
          />
          <div className="flex flex-wrap gap-2 pt-1">
            <UsaButton
              size="sm"
              variant="base"
              disabled={step <= 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              {isZh ? "上一步" : "Back"}
            </UsaButton>
            <UsaButton
              size="sm"
              variant="primary"
              disabled={step >= 3}
              onClick={() => setStep((s) => Math.min(3, s + 1))}
            >
              {isZh ? "演示下一步" : "Advance Step"}
            </UsaButton>
          </div>
        </section>

        {/* 8px Left-Bar Alerts */}
        <section className="grid gap-4 md:grid-cols-2">
          <UsaAlert
            tone="info"
            title={isZh ? "信息公告 · 2026 年度窗口已开放" : "Informative · 2026 Window Open"}
          >
            {isZh
              ? "家庭节能改造补助现已接受在线提交，审批周期预计 10 个工作日。"
              : "Home weatherization applications are open online with a 10-business-day review window."}
          </UsaAlert>
          <UsaAlert
            tone="success"
            title={isZh ? "已核验 · 资格初审通过" : "Success · Eligibility Verified"}
          >
            {isZh
              ? "您的邮编区域符合本年度优先公共资助名单。"
              : "Your ZIP code qualifies for priority public energy-efficiency assistance."}
          </UsaAlert>
          <UsaAlert
            tone="warning"
            title={
              isZh ? "注意 · 请在 14 日内补交水电账单" : "Warning · Utility Proof Due in 14 Days"
            }
          >
            {isZh
              ? "未在期限内上传账单将导致申办状态自动转为暂停。"
              : "Applications missing proof of residence after 14 days pause automatically."}
          </UsaAlert>
          <UsaAlert
            tone="error"
            title={isZh ? "错误 · 表单包含未通过校验的字段" : "Error · Form Needs Correction"}
          >
            {isZh
              ? "请检查下方的 5 位数字邮政编码字段并更正后重试。"
              : "Correct the highlighted 5-digit ZIP code field below before continuing."}
          </UsaAlert>
        </section>

        {/* Buttons, Tile Radios, Form Validation & Skeleton */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div
            style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
            className="min-w-0 space-y-5 border p-5"
          >
            <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-base font-bold">
              {isZh ? "1. 按钮矩阵与单选瓦片 (Tile Radio)" : "1. Button Matrix & Tile Radios"}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <UsaButton variant="primary" loading={saving} onClick={triggerCheck}>
                <UswIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "提交申请" : "Submit Application"}</span>
              </UsaButton>
              <UsaButton variant="outline">{isZh ? "保存草稿" : "Save Draft"}</UsaButton>
              <UsaButton variant="base">{isZh ? "打印预览" : "Print View"}</UsaButton>
              <UsaButton variant="secondary">{isZh ? "撤回案件" : "Withdraw Case"}</UsaButton>
            </div>

            <div
              role="radiogroup"
              aria-label={isZh ? "补助类型" : "Benefit program"}
              className="space-y-2.5"
            >
              <UsaTileRadio
                checked={program === "weatherization"}
                onSelect={() => setProgram("weatherization")}
                title={isZh ? "家庭保温与节能改造补助" : "Home Weatherization & Insulation Grant"}
                description={
                  isZh
                    ? "涵盖门窗密封、热泵升级与冬季取暖能效补贴（最高 $4,200）。"
                    : "Covers air sealing, heat-pump upgrades, and winter insulation up to $4,200."
                }
              />
              <UsaTileRadio
                checked={program === "transit"}
                onSelect={() => setProgram("transit")}
                title={isZh ? "社区公共交通减免年卡" : "Regional Community Transit Pass"}
                description={
                  isZh
                    ? "面向符合条件居民与学生提供 50% 公交及轨道通勤减免。"
                    : "Provides 50% fare reduction across regional bus and commuter rail networks."
                }
              />
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
            className="min-w-0 space-y-4 border p-5"
          >
            <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-base font-bold">
              {isZh ? "2. 无障碍表单、开关与骨架边界" : "2. Accessible Field, Switch & Skeleton"}
            </h2>
            <UsaTextField
              id="usw-zip-field"
              label={isZh ? "5 位邮政编码 (ZIP Code)" : "5-Digit ZIP Code"}
              required
              inputMode="numeric"
              value={zip}
              onChange={(e) => {
                setTouched(true);
                setZip(e.target.value);
              }}
              error={zipError}
              hint={isZh ? "示例：20001（不要输入连字符）" : "For example: 20001"}
            />
            <div className="flex flex-wrap gap-2">
              <UsaButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setTouched(true);
                  setZip("ABC");
                }}
              >
                {isZh ? "模拟错误态" : "Trigger Error"}
              </UsaButton>
              <UsaButton
                size="sm"
                variant="base"
                onClick={() => {
                  setTouched(true);
                  setZip("20001");
                }}
              >
                {isZh ? "恢复合法邮编" : "Reset Valid"}
              </UsaButton>
            </div>

            <div style={{ borderColor: "var(--usw-border-subtle)" }} className="border-t pt-2">
              <UsaSwitch
                checked={plainCopy}
                onChange={setPlainCopy}
                label={isZh ? "显示通俗语言摘要 (Plain Language)" : "Show Plain-Language Summaries"}
                hint={
                  isZh
                    ? "在每段法规条款前提供简明要点，降低阅读理解门槛。"
                    : "Places clear bulleted takeaways before statutory policy clauses."
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--usw-bg-alt)",
                borderColor: "var(--usw-border-subtle)",
              }}
              className="space-y-2.5 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <UsaSkeleton className="h-3.5 w-36" />
                <UsaSpinner size={14} label={isZh ? "加载中" : "Loading"} />
              </div>
              <UsaSkeleton className="h-3 w-full" />
              <p
                style={{ color: "var(--usw-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-[11px]"
              >
                <UswIcon icon={ShieldCheck} size="xs" />
                <span>
                  {isZh
                    ? "所有按钮、输入框与单选瓦片均具备 4px 实线键盘焦点。"
                    : "All buttons, fields, and tile radios expose 4px solid keyboard focus."}
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
