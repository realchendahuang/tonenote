import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Info,
  Lock,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";

export type SgvLangCode = "en" | "zh" | "ms" | "ta";

/**
 * Clean-room Meridian Civic hexagonal lattice emblem SVG (zero real Singapore national insignia).
 */
export function CivicShieldMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--sgv-primary)" />
      <path
        d="M16 6.5L23.5 10.5V16.5C23.5 21 20.3 24.4 16 26C11.7 24.4 8.5 21 8.5 16.5V10.5L16 6.5Z"
        stroke="var(--sgv-ink-on-primary)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15.5" r="2.6" fill="var(--sgv-ink-on-primary)" />
    </svg>
  );
}

export function SgdsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`sgv-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function SgdsSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--sgv-radius-sm)" }}
      className={`sgv-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Signature SGDS Official Masthead Verification Strip (clean-room analog).
 */
export function SgdsMasthead({
  locale = "zh",
  defaultOpen = false,
}: {
  locale?: "zh" | "en";
  defaultOpen?: boolean;
}) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-masthead-bg)",
        borderColor: "var(--sgv-masthead-border)",
      }}
      className="w-full border-b"
    >
      <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <span
              style={{ backgroundColor: "var(--sgv-crimson-anchor)" }}
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span style={{ color: "var(--sgv-ink-secondary)" }} className="font-medium">
              {isZh
                ? "Meridian 公共数字政务机构官方服务站"
                : "A Meridian Civic Public Agency Website"}
            </span>
          </div>

          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            style={{ color: "var(--sgv-link)", borderRadius: "var(--sgv-radius-xs)" }}
            className="sgv-ctrl sgv-focus inline-flex cursor-pointer items-center gap-1 px-1 py-0.5 text-xs font-semibold underline underline-offset-2"
          >
            <span>{isZh ? "如何识别官方站点" : "How to identify"}</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {open && (
          <div
            style={{ borderColor: "var(--sgv-masthead-border)" }}
            className="sgv-step-panel mt-2.5 grid gap-4 border-t pt-3 pb-1 text-xs sm:grid-cols-2"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <Building2
                size={16}
                style={{ color: "var(--sgv-link)" }}
                className="mt-0.5 shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div style={{ color: "var(--sgv-ink)" }} className="font-bold">
                  {isZh
                    ? "官方站点使用 .meridiancivic.example 域名"
                    : "Official portals end with .meridiancivic.example"}
                </div>
                <p style={{ color: "var(--sgv-ink-secondary)" }} className="leading-relaxed">
                  {isZh
                    ? "公共机构数字服务统一托管于受信任域名下，切勿在不明跳转链接中输入个人身份证件或一次性口令。"
                    : "Verified public digital services run exclusively on trusted civic domains. Always inspect the address bar before signing in."}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-2.5">
              <Lock
                size={16}
                style={{ color: "var(--sgv-success-ink)" }}
                className="mt-0.5 shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div style={{ color: "var(--sgv-ink)" }} className="font-bold">
                  {isZh
                    ? "安全加密网站均带有 HTTPS 与锁形标志"
                    : "Secure e-services use HTTPS with a padlock icon"}
                </div>
                <p style={{ color: "var(--sgv-ink-secondary)" }} className="leading-relaxed">
                  {isZh
                    ? "请确认浏览器地址栏以 https:// 开头，确保 CivicPass 核验与居民申办资料全程端到端加密传输。"
                    : "Look for https:// and the padlock indicator to ensure CivicPass authentication and resident forms remain encrypted in transit."}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SgdsLanguageBar({
  value,
  onChange,
  ariaLabel = "Civic Language",
}: {
  value: SgvLangCode;
  onChange: (next: SgvLangCode) => void;
  ariaLabel?: string;
}) {
  const langs: ReadonlyArray<{ code: SgvLangCode; label: string }> = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
    { code: "ms", label: "Bahasa" },
    { code: "ta", label: "தமிழ்" },
  ];

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--sgv-bg-subtle)",
        borderColor: "var(--sgv-border)",
        borderRadius: "var(--sgv-radius-md)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      <Globe
        size={13}
        style={{ color: "var(--sgv-ink-muted)" }}
        className="mr-0.5 ml-1.5 shrink-0"
      />
      {langs.map((item) => {
        const active = item.code === value;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.code)}
            style={{
              backgroundColor: active ? "var(--sgv-bg-surface)" : "transparent",
              color: active ? "var(--sgv-primary-ink)" : "var(--sgv-ink-muted)",
              borderColor: active ? "var(--sgv-border)" : "transparent",
              boxShadow: active ? "var(--sgv-shadow-xs)" : "none",
              borderRadius: "var(--sgv-radius-xs)",
            }}
            className="sgv-ctrl sgv-focus cursor-pointer border px-2 py-0.5 text-xs font-semibold whitespace-nowrap"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export type SgdsButtonVariant = "primary" | "navy" | "secondary" | "outline" | "ghost";
export type SgdsSize = "xs" | "sm" | "md" | "lg";

export interface SgdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SgdsButtonVariant;
  size?: SgdsSize;
  loading?: boolean;
}

export function SgdsButton({
  variant = "primary",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: SgdsButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<SgdsSize, string> = {
    xs: "h-7 px-2.5 text-xs gap-1.5",
    sm: "h-8 px-3.5 text-xs gap-1.5 sm:text-[13px]",
    md: "h-9 px-4 text-sm gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sgv-primary-hover)" : "var(--sgv-primary)",
          color: "var(--sgv-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--sgv-primary-hover)" : "var(--sgv-primary)",
        };
      case "navy":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sgv-navy-surface)" : "var(--sgv-navy)",
          color: "var(--sgv-ink-on-navy)",
          borderColor: "var(--sgv-navy-border)",
        };
      case "secondary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sgv-primary-soft-hover)" : "var(--sgv-primary-soft)",
          color: "var(--sgv-primary-ink-soft)",
          borderColor: "var(--sgv-primary-border)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sgv-primary-soft)" : "transparent",
          color: "var(--sgv-primary-ink)",
          borderColor: "var(--sgv-primary-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sgv-bg-hover)" : "transparent",
          color: hovered && !isDisabled ? "var(--sgv-ink)" : "var(--sgv-ink-secondary)",
          borderColor: "transparent",
        };
    }
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "var(--sgv-radius-sm)",
        fontFamily: "var(--sgv-font-sans)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`sgv-ctrl sgv-focus inline-flex shrink-0 cursor-pointer items-center justify-center border font-semibold whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <SgdsSpinner size={13} />}
      {children}
    </button>
  );
}

export type SgdsTone = "crimson" | "navy" | "neutral" | "success" | "warning" | "danger" | "info";

export function SgdsBadge({
  tone = "navy",
  variant = "soft",
  children,
  className = "",
}: {
  tone?: SgdsTone;
  variant?: "solid" | "soft" | "outline";
  children: React.ReactNode;
  className?: string;
}) {
  const palette: Record<
    SgdsTone,
    { solidBg: string; solidInk: string; softBg: string; softInk: string; border: string }
  > = {
    crimson: {
      solidBg: "var(--sgv-primary)",
      solidInk: "var(--sgv-ink-on-primary)",
      softBg: "var(--sgv-primary-soft)",
      softInk: "var(--sgv-primary-ink-soft)",
      border: "var(--sgv-primary-border)",
    },
    navy: {
      solidBg: "var(--sgv-navy)",
      solidInk: "var(--sgv-ink-on-navy)",
      softBg: "var(--sgv-navy-soft)",
      softInk: "var(--sgv-navy-ink)",
      border: "var(--sgv-navy-border)",
    },
    neutral: {
      solidBg: "var(--sgv-ink)",
      solidInk: "var(--sgv-bg)",
      softBg: "var(--sgv-bg-subtle)",
      softInk: "var(--sgv-ink-secondary)",
      border: "var(--sgv-border)",
    },
    success: {
      solidBg: "var(--sgv-success-ink)",
      solidInk: "var(--sgv-bg)",
      softBg: "var(--sgv-success-soft)",
      softInk: "var(--sgv-success-ink)",
      border: "var(--sgv-success-border)",
    },
    warning: {
      solidBg: "var(--sgv-warning-ink)",
      solidInk: "var(--sgv-bg)",
      softBg: "var(--sgv-warning-soft)",
      softInk: "var(--sgv-warning-ink)",
      border: "var(--sgv-warning-border)",
    },
    danger: {
      solidBg: "var(--sgv-danger)",
      solidInk: "var(--sgv-bg)",
      softBg: "var(--sgv-danger-soft)",
      softInk: "var(--sgv-danger-ink)",
      border: "var(--sgv-danger-border)",
    },
    info: {
      solidBg: "var(--sgv-info-ink)",
      solidInk: "var(--sgv-bg)",
      softBg: "var(--sgv-info-soft)",
      softInk: "var(--sgv-info-ink)",
      border: "var(--sgv-info-border)",
    },
  };

  const p = palette[tone];
  const style: React.CSSProperties =
    variant === "solid"
      ? { backgroundColor: p.solidBg, color: p.solidInk, borderColor: p.solidBg }
      : variant === "outline"
        ? { backgroundColor: "transparent", color: p.softInk, borderColor: p.border }
        : { backgroundColor: p.softBg, color: p.softInk, borderColor: p.border };

  return (
    <span
      style={{ borderRadius: "var(--sgv-radius-xs)", ...style }}
      className={`inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function SgdsCard({
  variant = "surface",
  className = "",
  style,
  children,
}: {
  variant?: "surface" | "subtle" | "navy";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const styles: Record<"surface" | "subtle" | "navy", React.CSSProperties> = {
    surface: {
      backgroundColor: "var(--sgv-bg-surface)",
      borderColor: "var(--sgv-border)",
      boxShadow: "var(--sgv-shadow-xs)",
      color: "var(--sgv-ink)",
    },
    subtle: {
      backgroundColor: "var(--sgv-bg-subtle)",
      borderColor: "var(--sgv-border)",
      color: "var(--sgv-ink)",
    },
    navy: {
      backgroundColor: "var(--sgv-navy)",
      borderColor: "var(--sgv-navy-border)",
      boxShadow: "var(--sgv-shadow-sm)",
      color: "var(--sgv-ink-on-navy)",
    },
  };

  return (
    <div
      style={{
        borderRadius: "var(--sgv-radius-lg)",
        ...styles[variant],
        ...style,
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export interface SgdsInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  requiredMark?: boolean;
  hint?: string;
  error?: string;
}

export function SgdsInput({
  label,
  requiredMark = false,
  hint,
  error,
  id,
  className = "",
  style,
  ...rest
}: SgdsInputProps) {
  const genId = React.useId();
  const inputId = id ?? genId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--sgv-ink)" }}
          className="block text-xs font-semibold sm:text-[13px]"
        >
          {label}
          {requiredMark && (
            <span style={{ color: "var(--sgv-primary-ink)" }} className="ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--sgv-bg-surface)",
          color: "var(--sgv-ink)",
          borderColor: error ? "var(--sgv-danger)" : "var(--sgv-border-strong)",
          borderRadius: "var(--sgv-radius-sm)",
          fontFamily: "var(--sgv-font-sans)",
          ...style,
        }}
        className={`sgv-ctrl sgv-focus h-9 w-full border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 ${error ? "sgv-input-error" : ""} ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--sgv-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--sgv-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SgdsSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--sgv-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {description && (
          <p style={{ color: "var(--sgv-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--sgv-primary)" : "var(--sgv-border-strong)",
          borderRadius: "var(--sgv-radius-pill)",
        }}
        className="sgv-ctrl sgv-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center p-0.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--sgv-ink-on-primary)" : "var(--sgv-bg-surface)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            borderRadius: "var(--sgv-radius-pill)",
          }}
          className="sgv-ctrl inline-block h-5 w-5"
        />
      </button>
    </div>
  );
}

export function SgdsCallout({
  tone = "info",
  title,
  description,
}: {
  tone?: "info" | "success" | "warning" | "danger" | "crimson";
  title: string;
  description: string;
}) {
  const map: Record<
    "info" | "success" | "warning" | "danger" | "crimson",
    { bg: string; border: string; accent: string; ink: string; icon: React.ReactNode }
  > = {
    info: {
      bg: "var(--sgv-info-soft)",
      border: "var(--sgv-info-border)",
      accent: "var(--sgv-info)",
      ink: "var(--sgv-info-ink)",
      icon: <Info size={16} />,
    },
    success: {
      bg: "var(--sgv-success-soft)",
      border: "var(--sgv-success-border)",
      accent: "var(--sgv-success)",
      ink: "var(--sgv-success-ink)",
      icon: <CheckCircle2 size={16} />,
    },
    warning: {
      bg: "var(--sgv-warning-soft)",
      border: "var(--sgv-warning-border)",
      accent: "var(--sgv-warning)",
      ink: "var(--sgv-warning-ink)",
      icon: <AlertCircle size={16} />,
    },
    danger: {
      bg: "var(--sgv-danger-soft)",
      border: "var(--sgv-danger-border)",
      accent: "var(--sgv-danger)",
      ink: "var(--sgv-danger-ink)",
      icon: <AlertCircle size={16} />,
    },
    crimson: {
      bg: "var(--sgv-primary-soft)",
      border: "var(--sgv-primary-border)",
      accent: "var(--sgv-primary)",
      ink: "var(--sgv-primary-ink-soft)",
      icon: <ShieldCheck size={16} />,
    },
  };

  const t = map[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: t.bg,
        borderColor: t.border,
        borderLeftColor: t.accent,
        borderRadius: "var(--sgv-radius-md)",
      }}
      className="flex items-start gap-3 border border-l-4 p-3.5"
    >
      <span style={{ color: t.ink }} className="mt-0.5 shrink-0">
        {t.icon}
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: t.ink }} className="text-sm font-bold">
          {title}
        </div>
        <p style={{ color: "var(--sgv-ink-secondary)" }} className="text-xs leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export function SgdsStepper({
  steps,
  currentStep,
  locale = "zh",
}: {
  steps: ReadonlyArray<{ zh: string; en: string }>;
  currentStep: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const pct = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span style={{ color: "var(--sgv-ink)" }} className="font-bold">
          {isZh
            ? `第 ${currentStep + 1} / ${steps.length} 步 · ${steps[currentStep]?.zh ?? ""}`
            : `Step ${currentStep + 1} of ${steps.length} · ${steps[currentStep]?.en ?? ""}`}
        </span>
        <span
          style={{ color: "var(--sgv-primary-ink)", fontFamily: "var(--sgv-font-mono)" }}
          className="sgv-tabular font-bold"
        >
          {pct}%
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((step, idx) => {
          const done = idx < currentStep;
          const active = idx === currentStep;
          return (
            <li
              key={step.en}
              style={{
                backgroundColor: active
                  ? "var(--sgv-primary-soft)"
                  : done
                    ? "var(--sgv-success-soft)"
                    : "var(--sgv-bg-surface)",
                borderColor: active
                  ? "var(--sgv-primary-border-strong)"
                  : done
                    ? "var(--sgv-success-border)"
                    : "var(--sgv-border)",
                borderRadius: "var(--sgv-radius-md)",
              }}
              className="flex min-w-0 items-center gap-2 border px-2.5 py-2"
            >
              <span
                style={{
                  backgroundColor: active
                    ? "var(--sgv-primary)"
                    : done
                      ? "var(--sgv-success-ink)"
                      : "var(--sgv-bg-subtle)",
                  color: active
                    ? "var(--sgv-ink-on-primary)"
                    : done
                      ? "var(--sgv-bg)"
                      : "var(--sgv-ink-muted)",
                  borderRadius: "var(--sgv-radius-pill)",
                }}
                className="sgv-tabular inline-flex h-5 w-5 shrink-0 items-center justify-center text-[11px] font-bold"
              >
                {done ? <Check size={12} /> : idx + 1}
              </span>
              <span
                style={{
                  color: active
                    ? "var(--sgv-primary-ink-soft)"
                    : done
                      ? "var(--sgv-success-ink)"
                      : "var(--sgv-ink-muted)",
                }}
                className="truncate text-xs font-semibold"
              >
                {isZh ? step.zh : step.en}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function GovSingaporePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [lang, setLang] = React.useState<SgvLangCode>(isZh ? "zh" : "en");
  const [step, setStep] = React.useState(1);
  const [loadingBtn, setLoadingBtn] = React.useState<string | null>(null);
  const [passId, setPassId] = React.useState("S8429104K");
  const [passErr, setPassErr] = React.useState<string | undefined>(undefined);
  const [smsAlert, setSmsAlert] = React.useState(true);
  const [plainLang, setPlainLang] = React.useState(true);

  const demoSteps = [
    { zh: "核验身份", en: "Verify ID" },
    { zh: "填写资料", en: "Details" },
    { zh: "声明确认", en: "Declare" },
    { zh: "签发回执", en: "Receipt" },
  ];

  const greetingByLang: Record<SgvLangCode, string> = {
    en: "Verified public digital services for residents and businesses.",
    zh: "面向全体居民与企业的可信赖公共数字政务服务。",
    ms: "Perkhidmatan digital awam yang disahkan untuk semua penduduk.",
    ta: "குடியிருப்பாளர்களுக்கான நம்பகமான பொது டிஜிட்டல் சேவைகள்.",
  };

  const handleBtnLoad = (key: string) => {
    setLoadingBtn(key);
    window.setTimeout(() => setLoadingBtn(null), 800);
  };

  const handlePassChange = (val: string) => {
    setPassId(val);
    if (!/^[STFG]\d{7}[A-Z]$/i.test(val.trim())) {
      setPassErr(
        isZh
          ? "请输入 9 位模拟 CivicPass 编号（如 S8429104K）。"
          : "Enter a 9-character sample CivicPass ID (e.g. S8429104K)."
      );
    } else {
      setPassErr(undefined);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-bg-canvas)",
        color: "var(--sgv-ink)",
        fontFamily: "var(--sgv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <SgdsMasthead locale={locale} defaultOpen />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <CivicShieldMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                  {isZh ? "SGDS 政务原语与顶栏实验室" : "SGDS Primitives & Masthead Lab"}
                </h1>
                <SgdsBadge tone="crimson" variant="soft">
                  #C8102E · #1A2B49
                </SgdsBadge>
              </div>
              <p style={{ color: "var(--sgv-ink-muted)" }} className="mt-0.5 text-xs sm:text-sm">
                {greetingByLang[lang]}
              </p>
            </div>
          </div>

          <SgdsLanguageBar
            value={lang}
            onChange={setLang}
            ariaLabel={isZh ? "多语种切换" : "Multilingual selector"}
          />
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Buttons & Badges */}
          <SgdsCard variant="surface" className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "政务绯红与深海藏青按钮矩阵" : "Civic Crimson & Deep Navy Buttons"}
              </h2>
              <SgdsBadge tone="success" variant="soft">
                Light 5.88:1 · Dark 7.64:1
              </SgdsBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {(["primary", "navy", "secondary", "outline", "ghost"] as const).map((v) => (
                <SgdsButton
                  key={v}
                  variant={v}
                  size="md"
                  loading={loadingBtn === v}
                  onClick={() => handleBtnLoad(v)}
                >
                  <span className="capitalize">{v}</span>
                </SgdsButton>
              ))}
              <SgdsButton variant="primary" size="md" disabled>
                {isZh ? "禁用态" : "Disabled"}
              </SgdsButton>
            </div>

            <div style={{ borderColor: "var(--sgv-border)" }} className="space-y-3 border-t pt-4">
              <SgdsStepper steps={demoSteps} currentStep={step} locale={locale} />
              <div className="flex flex-wrap gap-2">
                <SgdsButton
                  variant="outline"
                  size="xs"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  {isZh ? "上一步" : "Previous"}
                </SgdsButton>
                <SgdsButton
                  variant="primary"
                  size="xs"
                  disabled={step === demoSteps.length - 1}
                  onClick={() => setStep((s) => Math.min(demoSteps.length - 1, s + 1))}
                >
                  {isZh ? "下一步" : "Next Step"}
                </SgdsButton>
              </div>
            </div>
          </SgdsCard>

          {/* Form & Switches */}
          <SgdsCard variant="surface" className="space-y-4 p-5 lg:col-span-5">
            <h2 className="text-base font-bold">
              {isZh ? "无障碍表单校验与偏好开关" : "Accessible Field Validation & Switches"}
            </h2>
            <SgdsInput
              label={isZh ? "模拟 CivicPass 编号" : "Sample CivicPass ID"}
              requiredMark
              value={passId}
              onChange={(e) => handlePassChange(e.target.value)}
              error={passErr}
              hint={
                isZh
                  ? "删除末尾校验字母可预览高对比 aria-invalid 表单错误。"
                  : "Remove the final letter to preview accessible aria-invalid validation."
              }
            />
            <div style={{ borderColor: "var(--sgv-border)" }} className="space-y-3 border-t pt-3">
              <SgdsSwitch
                checked={smsAlert}
                onChange={setSmsAlert}
                label={isZh ? "审批状态短信提醒" : "SMS Case Status Alerts"}
                description={
                  isZh
                    ? "案件进入补件或批复阶段时发送加密短信通知。"
                    : "Dispatch verified SMS updates when application stages advance."
                }
              />
              <SgdsSwitch
                checked={plainLang}
                onChange={setPlainLang}
                label={isZh ? "通俗白话指引模式" : "Plain-Language Guidance"}
                description={
                  isZh
                    ? "在每项法定条款旁展示简明摘要与多语种说明。"
                    : "Display plain-language summaries beside statutory declarations."
                }
              />
            </div>
          </SgdsCard>
        </div>

        {/* Callouts & Skeletons */}
        <div className="grid gap-5 md:grid-cols-2">
          <SgdsCard variant="surface" className="space-y-3 p-5">
            <h2 className="text-base font-bold">
              {isZh ? "官方 4px 左色条政务提示框" : "4px Left-Bar Civic Callouts"}
            </h2>
            <SgdsCallout
              tone="info"
              title={isZh ? "CivicPass 预填服务已就绪" : "CivicPass MyData Pre-Fill Ready"}
              description={
                isZh
                  ? "授权后系统将自动核填住址与联系方式，平均缩短 65% 表单填报耗时。"
                  : "Authorized pre-fill populates verified address and contact records automatically."
              }
            />
            <SgdsCallout
              tone="warning"
              title={isZh ? "系统例行维护窗口通知" : "Scheduled Maintenance Advisory"}
              description={
                isZh
                  ? "本周日 02:00–04:00 (SGT) 期间部分缴费通道将短暂暂停，查询服务不受影响。"
                  : "Payment rails will pause Sunday 02:00-04:00 SGT; status lookups remain active."
              }
            />
            <SgdsCallout
              tone="danger"
              title={isZh ? "请修正表单中的 1 项必填错误" : "Please fix 1 required error below"}
              description={
                isZh
                  ? "检测到无效编号格式，已通过 aria-invalid 与焦点跳转标注具体输入框。"
                  : "Invalid ID format detected; review the highlighted field marked with aria-invalid."
              }
            />
          </SgdsCard>

          <SgdsCard variant="surface" className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">
                {isZh ? "服务卡加载骨架占位" : "Service Card Loading Skeletons"}
              </h2>
              <SgdsBadge tone="navy" variant="soft">
                prefers-reduced-motion
              </SgdsBadge>
            </div>
            <div className="space-y-3">
              <SgdsSkeleton className="h-5 w-1/2" />
              <SgdsSkeleton className="h-16 w-full" />
              <div className="grid grid-cols-2 gap-2.5">
                <SgdsSkeleton className="h-9 w-full" />
                <SgdsSkeleton className="h-9 w-full" />
              </div>
            </div>
          </SgdsCard>
        </div>
      </div>
    </div>
  );
}
