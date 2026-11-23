import {
  AlertTriangle,
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Info,
  Luggage,
  Plane,
  ShieldAlert,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Wayfare Transit orbital flight-arc mark (zero Kiwi.com or airline trademarks).
 */
export function WayfareArcMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="8"
        fill="var(--orb-primary-soft)"
        stroke="var(--orb-brand-teal)"
        strokeWidth="1.25"
      />
      <path
        d="M6.5 18.5C9.5 10.5 17 8.2 22 10.5"
        stroke="var(--orb-brand-teal)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
      <circle cx="7" cy="18.2" r="2.2" fill="var(--orb-primary-ink)" />
      <circle
        cx="14.2"
        cy="11.2"
        r="2"
        fill="var(--orb-surface)"
        stroke="var(--orb-primary-ink)"
        strokeWidth="1.5"
      />
      <circle cx="21.5" cy="10.4" r="2.4" fill="var(--orb-brand-teal)" />
    </svg>
  );
}

export type OrbIconSize = "xs" | "sm" | "md" | "lg";

const ORB_ICON_SPECS: Record<OrbIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function OrbIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: OrbIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ORB_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function OrbSpinner({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`orb-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function OrbSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--orb-radius-sm)" }}
      className={`orb-skeleton ${className}`}
    />
  );
}

export type OrbTone = "neutral" | "primary" | "info" | "success" | "warning" | "danger" | "bundle";

export interface OrbButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "info" | "success" | "warning" | "danger" | "subtle";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

export function OrbButton({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: OrbButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = Boolean(disabled || loading);

  const heightVal =
    size === "sm"
      ? "var(--orb-control-h-sm)"
      : size === "lg"
        ? "var(--orb-control-h-lg)"
        : "var(--orb-control-h)";

  const padClass =
    size === "sm"
      ? "px-3 text-[12px] gap-1.5"
      : size === "lg"
        ? "px-4 text-[14px] gap-2"
        : "px-3.5 text-[13px] gap-1.5";

  let bg = "var(--orb-primary)";
  let fg = "var(--orb-ink-on-primary)";
  let border = "transparent";

  if (variant === "primary") {
    bg = hovered && !isDisabled ? "var(--orb-primary-hover)" : "var(--orb-primary)";
    fg = "var(--orb-ink-on-primary)";
  } else if (variant === "secondary") {
    bg = hovered && !isDisabled ? "var(--orb-surface-hover)" : "var(--orb-surface-elevated)";
    fg = "var(--orb-ink)";
    border = "var(--orb-border)";
  } else if (variant === "info") {
    bg = hovered && !isDisabled ? "var(--orb-info-hover)" : "var(--orb-info)";
    fg = "var(--orb-ink-on-info)";
  } else if (variant === "success") {
    bg = hovered && !isDisabled ? "var(--orb-success-hover)" : "var(--orb-success)";
    fg = "var(--orb-ink-on-success)";
  } else if (variant === "warning") {
    bg = hovered && !isDisabled ? "var(--orb-warning-hover)" : "var(--orb-warning)";
    fg = "var(--orb-ink-on-warning)";
  } else if (variant === "danger") {
    bg = hovered && !isDisabled ? "var(--orb-danger-hover)" : "var(--orb-danger)";
    fg = "var(--orb-ink-on-danger)";
  } else if (variant === "subtle") {
    bg = hovered && !isDisabled ? "var(--orb-primary-soft)" : "transparent";
    fg = "var(--orb-primary-ink)";
    border = "var(--orb-border)";
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVal,
        backgroundColor: bg,
        color: fg,
        borderColor: border,
        borderRadius: "var(--orb-radius-sm)",
        ...style,
      }}
      className={`orb-btn-motion orb-focus-ring inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap select-none ${padClass} ${
        fullWidth ? "w-full" : ""
      } ${isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"} ${className}`}
      {...props}
    >
      {loading ? <OrbSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export function OrbBadge({
  tone = "neutral",
  icon,
  mono = false,
  active = false,
  onClick,
  children,
  className = "",
}: {
  tone?: OrbTone;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  mono?: boolean;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<OrbTone, { bg: string; fg: string; border: string }> = {
    neutral: {
      bg: "var(--orb-surface-elevated)",
      fg: "var(--orb-ink-secondary)",
      border: "var(--orb-border)",
    },
    primary: {
      bg: "var(--orb-primary-soft)",
      fg: "var(--orb-primary-ink)",
      border: "var(--orb-primary-soft)",
    },
    info: {
      bg: "var(--orb-info-soft)",
      fg: "var(--orb-info-ink)",
      border: "var(--orb-info-soft)",
    },
    success: {
      bg: "var(--orb-success-soft)",
      fg: "var(--orb-success-ink)",
      border: "var(--orb-success-soft)",
    },
    warning: {
      bg: "var(--orb-warning-soft)",
      fg: "var(--orb-warning-ink)",
      border: "var(--orb-warning-soft)",
    },
    danger: {
      bg: "var(--orb-danger-soft)",
      fg: "var(--orb-danger-ink)",
      border: "var(--orb-danger-soft)",
    },
    bundle: {
      bg: "var(--orb-bundle-soft)",
      fg: "var(--orb-bundle-ink)",
      border: "var(--orb-bundle-soft)",
    },
  };

  const c = map[tone];
  const style: React.CSSProperties = {
    backgroundColor: c.bg,
    color: c.fg,
    borderColor: active ? "var(--orb-border-focus)" : c.border,
    borderRadius: "var(--orb-radius-pill)",
    fontFamily: mono ? "var(--orb-font-mono)" : "var(--orb-font-sans)",
  };

  const content = (
    <>
      {icon ? <OrbIcon icon={icon} size="xs" /> : null}
      <span className="truncate">{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        style={style}
        className={`orb-btn-motion orb-focus-ring orb-tabular inline-flex h-[26px] max-w-full cursor-pointer items-center gap-1.5 border px-2.5 text-[11px] font-medium ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      style={style}
      className={`orb-tabular inline-flex h-[24px] max-w-full items-center gap-1 border px-2 text-[11px] font-medium ${className}`}
    >
      {content}
    </span>
  );
}

export function OrbCard({
  title,
  subtitle,
  headerRight,
  highlighted = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  highlighted?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--orb-surface)",
        borderColor: highlighted ? "var(--orb-brand-teal)" : "var(--orb-border)",
        borderRadius: "var(--orb-radius-lg)",
        boxShadow: highlighted ? "var(--orb-shadow-elevated)" : "var(--orb-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {title || headerRight ? (
        <header
          style={{ borderColor: "var(--orb-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title ? (
              <h3 style={{ color: "var(--orb-ink)" }} className="truncate text-[14px] font-bold">
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p style={{ color: "var(--orb-ink-muted)" }} className="mt-0.5 text-[12px]">
                {subtitle}
              </p>
            ) : null}
          </div>
          {headerRight ? (
            <div className="flex shrink-0 items-center gap-2">{headerRight}</div>
          ) : null}
        </header>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function OrbAlert({
  tone = "info",
  title,
  children,
  action,
  className = "",
}: {
  tone?: "primary" | "info" | "success" | "warning" | "danger";
  title: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  const toneCfg = {
    primary: {
      bg: "var(--orb-primary-soft)",
      fg: "var(--orb-primary-ink)",
      bar: "var(--orb-brand-teal)",
      icon: Compass,
    },
    info: {
      bg: "var(--orb-info-soft)",
      fg: "var(--orb-info-ink)",
      bar: "var(--orb-info)",
      icon: Info,
    },
    success: {
      bg: "var(--orb-success-soft)",
      fg: "var(--orb-success-ink)",
      bar: "var(--orb-success)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--orb-warning-soft)",
      fg: "var(--orb-warning-ink)",
      bar: "var(--orb-warning)",
      icon: AlertTriangle,
    },
    danger: {
      bg: "var(--orb-danger-soft)",
      fg: "var(--orb-danger-ink)",
      bar: "var(--orb-danger)",
      icon: ShieldAlert,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: toneCfg.bg,
        borderColor: "var(--orb-border)",
        borderLeftColor: toneCfg.bar,
        borderRadius: "var(--orb-radius-md)",
      }}
      className={`flex flex-wrap items-start justify-between gap-3 border border-l-[3px] px-3.5 py-3 ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: toneCfg.fg }} className="mt-0.5 shrink-0">
          <OrbIcon icon={toneCfg.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: toneCfg.fg }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--orb-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-[1.6]"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function OrbSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string; meta?: string }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--orb-surface-elevated)",
        borderColor: "var(--orb-border)",
        borderRadius: "var(--orb-radius-md)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            style={{
              height: "var(--orb-control-h-sm)",
              backgroundColor: selected ? "var(--orb-surface)" : "transparent",
              color: selected ? "var(--orb-ink)" : "var(--orb-ink-muted)",
              boxShadow: selected ? "var(--orb-shadow-card)" : "none",
              borderRadius: "var(--orb-radius-sm)",
            }}
            className="orb-btn-motion orb-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-3 text-[12px] font-medium whitespace-nowrap"
          >
            <span>{opt.label}</span>
            {opt.meta ? (
              <span
                style={{
                  color: selected ? "var(--orb-primary-ink)" : "var(--orb-ink-muted)",
                  fontFamily: "var(--orb-font-mono)",
                }}
                className="orb-tabular text-[11px] font-semibold"
              >
                {opt.meta}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function OrbStepper({
  steps,
  activeStep,
  onStepSelect,
}: {
  steps: { id: number; label: string; detail?: string }[];
  activeStep: number;
  onStepSelect?: (stepId: number) => void;
}) {
  return (
    <nav aria-label="Booking progress" className="w-full">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((step) => {
          const completed = step.id < activeStep;
          const current = step.id === activeStep;
          return (
            <li key={step.id} className="min-w-0">
              <button
                type="button"
                onClick={() => onStepSelect?.(step.id)}
                aria-current={current ? "step" : undefined}
                style={{
                  backgroundColor: current ? "var(--orb-primary-soft)" : "var(--orb-surface-inset)",
                  borderColor: current
                    ? "var(--orb-brand-teal)"
                    : completed
                      ? "var(--orb-border-strong)"
                      : "var(--orb-border)",
                  borderRadius: "var(--orb-radius-md)",
                }}
                className="orb-btn-motion orb-focus-ring flex w-full cursor-pointer items-center gap-2 border px-2.5 py-2 text-left"
              >
                <span
                  style={{
                    backgroundColor:
                      completed || current ? "var(--orb-primary)" : "var(--orb-surface-elevated)",
                    color:
                      completed || current ? "var(--orb-ink-on-primary)" : "var(--orb-ink-muted)",
                    fontFamily: "var(--orb-font-mono)",
                  }}
                  className="orb-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                >
                  {completed ? <OrbIcon icon={Check} size="xs" /> : step.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    style={{
                      color: current ? "var(--orb-primary-ink)" : "var(--orb-ink)",
                    }}
                    className="truncate text-[12px] font-semibold"
                  >
                    {step.label}
                  </div>
                  {step.detail ? (
                    <div style={{ color: "var(--orb-ink-muted)" }} className="truncate text-[10px]">
                      {step.detail}
                    </div>
                  ) : null}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function OrbInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
  id,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
  id?: string;
}) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-err`;

  return (
    <div className="space-y-1">
      <label
        htmlFor={fieldId}
        style={{ color: "var(--orb-ink-secondary)" }}
        className="block text-[12px] font-medium"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--orb-control-h-lg)",
          backgroundColor: "var(--orb-surface-inset)",
          borderColor: error ? "var(--orb-danger)" : "var(--orb-border-strong)",
          borderRadius: "var(--orb-radius-sm)",
        }}
        className={`orb-input-shell flex items-center border px-3 ${error ? "orb-input-error" : ""}`}
      >
        <input
          id={fieldId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--orb-ink)",
            fontFamily: mono ? "var(--orb-font-mono)" : "var(--orb-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:opacity-60"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--orb-danger-ink)" }}
          className="text-[11px] font-medium"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function OrbSwitch({
  checked,
  onChange,
  label,
  description,
  priceBadge,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  priceBadge?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span style={{ color: "var(--orb-ink)" }} className="text-[13px] font-medium">
            {label}
          </span>
          {priceBadge ? (
            <OrbBadge tone={checked ? "primary" : "neutral"} mono>
              {priceBadge}
            </OrbBadge>
          ) : null}
        </div>
        {description ? (
          <div
            style={{ color: "var(--orb-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-[1.55]"
          >
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--orb-primary)" : "var(--orb-surface-elevated)",
          borderColor: checked ? "var(--orb-primary)" : "var(--orb-border-strong)",
          borderRadius: "var(--orb-radius-pill)",
        }}
        className="orb-btn-motion orb-focus-ring relative mt-0.5 inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--orb-ink-on-primary)" : "var(--orb-ink-secondary)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="orb-btn-motion inline-block h-[16px] w-[16px] rounded-full"
        />
      </button>
    </div>
  );
}

export default function KiwiOrbitPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnSize, setBtnSize] = React.useState<"sm" | "md" | "lg">("md");
  const [checkingFare, setCheckingFare] = React.useState(false);
  const [step, setStep] = React.useState(2);
  const [activeBag, setActiveBag] = React.useState<"cabin" | "checked" | "guaranteed">("cabin");
  const [pnrInput, setPnrInput] = React.useState("WF-849KQ");
  const [pnrError, setPnrError] = React.useState<string | undefined>(undefined);
  const [disruptionGuard, setDisruptionGuard] = React.useState(true);

  const handlePnrChange = (next: string) => {
    setPnrInput(next);
    if (!/^[A-Z]{2}-[A-Z0-9]{5}$/i.test(next.trim())) {
      setPnrError(
        isZh
          ? "请输入形如 WF-849KQ 的 8 位订单定位码。"
          : "Enter a valid booking locator like WF-849KQ."
      );
    } else {
      setPnrError(undefined);
    }
  };

  const simulateFareCheck = () => {
    setCheckingFare(true);
    window.setTimeout(() => setCheckingFare(false), 850);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--orb-bg)",
        color: "var(--orb-ink)",
        fontFamily: "var(--orb-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Orbit Primitives Header */}
        <header
          style={{
            backgroundColor: "var(--orb-surface)",
            borderColor: "var(--orb-border)",
            borderRadius: "var(--orb-radius-lg)",
            boxShadow: "var(--orb-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3.5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <WayfareArcMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-[16px] font-bold tracking-[-0.015em]">
                  {isZh
                    ? "Wayfare Transit · Orbit 原语实验室"
                    : "Wayfare Transit · Orbit Primitives Lab"}
                </h2>
                <OrbBadge tone="primary" mono>
                  --orb-* · Product Teal
                </OrbBadge>
              </div>
              <p style={{ color: "var(--orb-ink-muted)" }} className="mt-0.5 text-[12px]">
                {isZh
                  ? "Cloud Light #F5F7F9、Kiwi 青碧绿、行李与承运人徽章、预订步进器与亮暗双极 WCAG AA 原语。"
                  : "Cloud Light #F5F7F9, Kiwi Product Teal, baggage/carrier badges, booking stepper, and dual-polarity WCAG AA kit."}
              </p>
            </div>
          </div>

          <OrbSegmented
            ariaLabel={isZh ? "按钮尺寸" : "Button size"}
            value={btnSize}
            onChange={setBtnSize}
            options={[
              { value: "sm", label: "32px SM" },
              { value: "md", label: "40px MD" },
              { value: "lg", label: "44px LG" },
            ]}
          />
        </header>

        {/* Booking Stepper Preview */}
        <OrbCard
          title={
            isZh
              ? "1. 四步航旅预订步进器 (点击任意步骤切换)"
              : "1. Four-Step Booking Stepper (Click Any Step)"
          }
          bodyClassName="p-4"
        >
          <OrbStepper
            activeStep={step}
            onStepSelect={setStep}
            steps={[
              { id: 1, label: isZh ? "选择行程" : "Itinerary", detail: "PRG → NRT" },
              {
                id: 2,
                label: isZh ? "乘机人信息" : "Passengers",
                detail: isZh ? "1 位成人" : "1 Adult",
              },
              { id: 3, label: isZh ? "行李与保障" : "Baggage", detail: "8kg + 23kg" },
              { id: 4, label: isZh ? "支付出票" : "Checkout", detail: "€428" },
            ]}
          />
        </OrbCard>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* 2. Travel Action Buttons & Baggage/Carrier Badges */}
          <OrbCard
            className="lg:col-span-7"
            title={
              isZh ? "2. 青碧绿行动按钮与行李/承运人徽章" : "2. Product Teal CTAs & Travel Badges"
            }
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <OrbButton
                variant="primary"
                size={btnSize}
                loading={checkingFare}
                onClick={simulateFareCheck}
              >
                {!checkingFare ? <OrbIcon icon={Plane} size="sm" /> : null}
                {isZh ? "锁定机票 €428" : "Book Fare · €428"}
              </OrbButton>
              <OrbButton variant="secondary" size={btnSize}>
                {isZh ? "展开中转详情" : "Route Details"}
              </OrbButton>
              <OrbButton variant="info" size={btnSize}>
                <OrbIcon icon={ShieldCheck} size="sm" />
                {isZh ? "添加联运保障" : "Add Guarantee"}
              </OrbButton>
              <OrbButton variant="success" size={btnSize}>
                {isZh ? "直飞优先" : "Direct Only"}
              </OrbButton>
              <OrbButton variant="warning" size={btnSize}>
                {isZh ? "核对自理转机" : "Self-Transfer"}
              </OrbButton>
              <OrbButton variant="danger" size={btnSize}>
                {isZh ? "取消预订" : "Cancel Trip"}
              </OrbButton>
              <OrbButton variant="subtle" size={btnSize} disabled>
                {isZh ? "已售罄" : "Sold Out"}
              </OrbButton>
            </div>

            <div
              style={{ borderColor: "var(--orb-divider)" }}
              className="space-y-2 border-t pt-3.5"
            >
              <div
                style={{ color: "var(--orb-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              >
                {isZh ? "行李、承运人与票档语义徽章" : "Baggage, Carrier & Fare Bundle Badges"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <OrbBadge
                  tone="primary"
                  icon={Briefcase}
                  active={activeBag === "cabin"}
                  onClick={() => setActiveBag("cabin")}
                >
                  {isZh ? "手提行李 8kg" : "Cabin Bag 8kg"}
                </OrbBadge>
                <OrbBadge
                  tone="success"
                  icon={Luggage}
                  active={activeBag === "checked"}
                  onClick={() => setActiveBag("checked")}
                >
                  {isZh ? "托运 23kg 已含" : "23kg Checked"}
                </OrbBadge>
                <OrbBadge
                  tone="info"
                  icon={ShieldCheck}
                  active={activeBag === "guaranteed"}
                  onClick={() => setActiveBag("guaranteed")}
                >
                  {isZh ? "Wayfare 联运保障" : "Disruption Protected"}
                </OrbBadge>
                <OrbBadge tone="warning" icon={AlertTriangle}>
                  {isZh ? "自理中转 · 2h 15m" : "Self-Transfer · 2h 15m"}
                </OrbBadge>
                <OrbBadge tone="bundle" mono>
                  FLEX PLUS
                </OrbBadge>
                <OrbBadge tone="neutral" icon={TrainFront} mono>
                  VELO-29 RAIL
                </OrbBadge>
              </div>
            </div>
          </OrbCard>

          {/* 3. Validated Locator Input, Switch & Skeleton */}
          <OrbCard
            className="lg:col-span-5"
            title={
              isZh
                ? "3. 订单校验输入、保障开关与骨架屏"
                : "3. Validated Booking Input, Switch & Skeleton"
            }
            bodyClassName="space-y-3.5 p-4"
          >
            <OrbInput
              label={isZh ? "订单定位码 (PNR Locator)" : "Booking Locator (PNR)"}
              value={pnrInput}
              onChange={handlePnrChange}
              mono
              error={pnrError}
              helperText={
                isZh
                  ? "删除连字符以检验 Orbit 无障碍错误校验与聚焦环。"
                  : "Remove the hyphen to inspect accessible Orbit error feedback."
              }
            />

            <div style={{ borderColor: "var(--orb-divider)" }} className="border-t pt-2.5">
              <OrbSwitch
                checked={disruptionGuard}
                onChange={setDisruptionGuard}
                label={
                  isZh ? "启用 Wayfare 延误与改签保障" : "Enable Wayfare Disruption Protection"
                }
                priceBadge="+€24"
                description={
                  isZh
                    ? "若前序承运人晚点导致错失转机，免费提供替代航班或即时退款。"
                    : "Covers missed self-transfer connections with instant rebooking or refund."
                }
              />
            </div>

            <div className="space-y-1.5">
              <div
                style={{ color: "var(--orb-ink-muted)" }}
                className="text-[11px] font-semibold uppercase"
              >
                {isZh ? "行程加载骨架占位" : "Itinerary Loading Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <OrbSkeleton className="h-6" />
                <OrbSkeleton className="h-6" />
                <OrbSkeleton className="h-6" />
              </div>
            </div>
          </OrbCard>

          {/* 4. Travel Advisory Alerts */}
          <OrbCard
            className="lg:col-span-12"
            title={isZh ? "4. 四态航旅提示横幅" : "4. Four-Tone Travel Advisory Alerts"}
            bodyClassName="grid gap-3 p-4 sm:grid-cols-2"
          >
            <OrbAlert
              tone="info"
              title={isZh ? "虚拟联运航程已受保障" : "Virtual Interlining Protected"}
            >
              {isZh
                ? "NORD-412 与 AERO-708 两段机票由 Wayfare 联运保障统一衔接，无需担心航司延误断联。"
                : "Both NORD-412 and AERO-708 legs are covered by Wayfare Protection against schedule changes."}
            </OrbAlert>
            <OrbAlert
              tone="success"
              title={isZh ? "电子登机牌支持直接扫码" : "Mobile Boarding Ready"}
            >
              {isZh
                ? "布拉格 (PRG) 与苏黎世 (ZRH) 航站楼均已支持起飞前 24 小时自动值机。"
                : "Auto check-in opens 24h prior to departure for Prague (PRG) and Zurich (ZRH)."}
            </OrbAlert>
            <OrbAlert
              tone="warning"
              title={isZh ? "苏黎世中转需重新托运行李" : "Self-Transfer Re-Check in Zurich"}
            >
              {isZh
                ? "中转预留 2 小时 15 分钟：抵达 ZRH 1 号航站楼后请先提取行李并前往 2 号航站楼办理托运。"
                : "2h 15m layover: collect checked bags at ZRH Terminal 1 and re-drop at Terminal 2."}
            </OrbAlert>
            <OrbAlert
              tone="danger"
              title={isZh ? "证件有效期不足 6 个月" : "Passport Validity Warning"}
            >
              {isZh
                ? "目的地入境要求护照在返程日后仍有至少 6 个月有效期，请在出票前核对证件信息。"
                : "Destination entry requires at least 6 months passport validity past your return date."}
            </OrbAlert>
          </OrbCard>
        </div>
      </div>
    </div>
  );
}
