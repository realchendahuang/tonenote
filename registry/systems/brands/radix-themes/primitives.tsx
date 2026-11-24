import {
  AlertCircle,
  CheckCircle2,
  Command,
  Info,
  Layers,
  Play,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room ScaleFrame Studio graduated reticle emblem SVG (zero Radix trademarks).
 */
export function ScaleFrameMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--rdx-primary)" />
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        rx="3.5"
        stroke="var(--rdx-ink-on-primary)"
        strokeWidth="2"
      />
      <path
        d="M16 11.5V20.5M11.5 16H20.5"
        stroke="var(--rdx-ink-on-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RadixSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`rdx-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function RadixSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--rdx-radius-2)" }}
      className={`rdx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type RadixButtonVariant =
  | "classic"
  | "solid"
  | "soft"
  | "surface"
  | "outline"
  | "ghost"
  | "danger";
export type RadixSize = "xs" | "sm" | "md" | "lg";

export interface RadixButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RadixButtonVariant;
  size?: RadixSize;
  loading?: boolean;
}

export function RadixButton({
  variant = "classic",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: RadixButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<RadixSize, string> = {
    xs: "h-6 px-2 text-[11px] gap-1",
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-3.5 text-[13px] gap-1.5",
    lg: "h-10 px-4 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "classic":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--rdx-primary-hover)" : "var(--rdx-primary)",
          color: "var(--rdx-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--rdx-primary-hover)" : "var(--rdx-primary)",
          boxShadow: "var(--rdx-shadow-classic)",
        };
      case "solid":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--rdx-primary-hover)" : "var(--rdx-primary)",
          color: "var(--rdx-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--rdx-primary-hover)" : "var(--rdx-primary)",
        };
      case "soft":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--rdx-primary-soft-hover)" : "var(--rdx-primary-soft)",
          color: "var(--rdx-primary-ink-soft)",
          borderColor: "transparent",
        };
      case "surface":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--rdx-primary-soft)" : "var(--rdx-bg-glass)",
          color: "var(--rdx-primary-ink)",
          borderColor:
            hovered && !isDisabled
              ? "var(--rdx-primary-border-strong)"
              : "var(--rdx-primary-border)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--rdx-primary-soft)" : "transparent",
          color: "var(--rdx-primary-ink)",
          borderColor: "var(--rdx-primary-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--rdx-bg-hover)" : "transparent",
          color: "var(--rdx-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--rdx-danger-hover)" : "var(--rdx-danger)",
          color: "var(--rdx-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--rdx-danger-hover)" : "var(--rdx-danger)",
          boxShadow: "var(--rdx-shadow-classic)",
        };
    }
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        rest.onMouseLeave?.(e);
      }}
      style={{
        borderRadius: "var(--rdx-radius-3)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`rdx-ctrl rdx-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <RadixSpinner size={12} />}
      {children}
    </button>
  );
}

export type RadixCardVariant = "classic" | "surface" | "soft";

export function RadixCard({
  variant = "surface",
  title,
  subtitle,
  action,
  className = "",
  style,
  children,
}: {
  variant?: RadixCardVariant;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const variantStyles: Record<RadixCardVariant, React.CSSProperties> = {
    classic: {
      backgroundColor: "var(--rdx-bg-surface)",
      borderColor: "var(--rdx-border-strong)",
      boxShadow: "var(--rdx-shadow-classic-card)",
    },
    surface: {
      borderColor: "var(--rdx-border)",
      boxShadow: "var(--rdx-shadow-surface)",
    },
    soft: {
      backgroundColor: "var(--rdx-bg-subtle)",
      borderColor: "transparent",
      boxShadow: "none",
    },
  };

  return (
    <div
      style={{
        borderRadius: "var(--rdx-radius-5)",
        ...variantStyles[variant],
        ...style,
      }}
      className={`min-w-0 border ${variant === "surface" ? "rdx-glass" : ""} ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          style={{ borderColor: "var(--rdx-border)" }}
          className="flex items-start justify-between gap-3 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <div
                style={{ color: "var(--rdx-ink)" }}
                className="truncate text-xs font-semibold sm:text-sm"
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div
                style={{ color: "var(--rdx-ink-muted)" }}
                className="mt-0.5 truncate text-[11px]"
              >
                {subtitle}
              </div>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

export type RadixTone = "iris" | "indigo" | "neutral" | "success" | "warning" | "danger" | "cyan";
export type RadixBadgeVariant = "soft" | "surface" | "outline" | "solid";

export function RadixBadge({
  tone = "iris",
  variant = "soft",
  dot = false,
  className = "",
  children,
}: {
  tone?: RadixTone;
  variant?: RadixBadgeVariant;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const palette: Record<
    RadixTone,
    { softBg: string; softFg: string; border: string; solidBg: string; solidFg: string }
  > = {
    iris: {
      softBg: "var(--rdx-primary-soft)",
      softFg: "var(--rdx-primary-ink-soft)",
      border: "var(--rdx-primary-border)",
      solidBg: "var(--rdx-primary)",
      solidFg: "var(--rdx-ink-on-primary)",
    },
    indigo: {
      softBg: "var(--rdx-indigo-soft)",
      softFg: "var(--rdx-indigo-ink)",
      border: "var(--rdx-indigo-border)",
      solidBg: "var(--rdx-indigo-9)",
      solidFg: "var(--rdx-ink-on-primary)",
    },
    neutral: {
      softBg: "var(--rdx-bg-subtle)",
      softFg: "var(--rdx-ink-secondary)",
      border: "var(--rdx-border-strong)",
      solidBg: "var(--rdx-ink)",
      solidFg: "var(--rdx-bg)",
    },
    success: {
      softBg: "var(--rdx-success-soft)",
      softFg: "var(--rdx-success-ink)",
      border: "var(--rdx-success-border)",
      solidBg: "var(--rdx-success-ink)",
      solidFg: "var(--rdx-bg)",
    },
    warning: {
      softBg: "var(--rdx-warning-soft)",
      softFg: "var(--rdx-warning-ink)",
      border: "var(--rdx-warning-border)",
      solidBg: "var(--rdx-warning-ink)",
      solidFg: "var(--rdx-bg)",
    },
    danger: {
      softBg: "var(--rdx-danger-soft)",
      softFg: "var(--rdx-danger-ink)",
      border: "var(--rdx-danger-border)",
      solidBg: "var(--rdx-danger)",
      solidFg: "var(--rdx-ink-on-danger)",
    },
    cyan: {
      softBg: "var(--rdx-cyan-soft)",
      softFg: "var(--rdx-cyan-ink)",
      border: "var(--rdx-cyan-border)",
      solidBg: "var(--rdx-cyan-ink)",
      solidFg: "var(--rdx-bg)",
    },
  };

  const p = palette[tone];
  const resolvedStyle: React.CSSProperties =
    variant === "solid"
      ? { backgroundColor: p.solidBg, color: p.solidFg, borderColor: p.solidBg }
      : variant === "outline"
        ? { backgroundColor: "transparent", color: p.softFg, borderColor: p.border }
        : variant === "surface"
          ? { backgroundColor: p.softBg, color: p.softFg, borderColor: p.border }
          : { backgroundColor: p.softBg, color: p.softFg, borderColor: "transparent" };

  return (
    <span
      style={{
        borderRadius: "var(--rdx-radius-2)",
        ...resolvedStyle,
      }}
      className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function RadixKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--rdx-bg-surface)",
        color: "var(--rdx-ink-secondary)",
        borderColor: "var(--rdx-border-strong)",
        borderRadius: "var(--rdx-radius-2)",
        boxShadow: "0 1px 0 var(--rdx-border)",
        fontFamily: "var(--rdx-font-mono)",
      }}
      className={`inline-flex items-center border px-1.5 py-0.5 text-[10px] font-semibold ${className}`}
    >
      {children}
    </kbd>
  );
}

export interface RadixInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  hint?: string;
  error?: string | null;
}

export function RadixInput({
  label,
  helperText,
  hint,
  error,
  className = "",
  id,
  ...rest
}: RadixInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const resolvedHelper = helperText ?? hint;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--rdx-ink)" }}
          className="block text-xs font-medium"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        style={{
          backgroundColor: "var(--rdx-bg-surface)",
          color: "var(--rdx-ink)",
          borderColor: error ? "var(--rdx-danger)" : "var(--rdx-border-strong)",
          borderRadius: "var(--rdx-radius-3)",
        }}
        className={`rdx-ctrl rdx-focus w-full border px-3 py-1.5 text-[13px] ${
          error ? "rdx-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--rdx-danger-ink)" }}
          className="flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : resolvedHelper ? (
        <p style={{ color: "var(--rdx-ink-muted)" }} className="text-[11.5px]">
          {resolvedHelper}
        </p>
      ) : null}
    </div>
  );
}

export function RadixSwitch({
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
        <div style={{ color: "var(--rdx-ink)" }} className="text-[13px] font-medium">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--rdx-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {description}
          </div>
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
          backgroundColor: checked ? "var(--rdx-primary)" : "var(--rdx-border-strong)",
          borderRadius: "var(--rdx-radius-pill)",
        }}
        className={`rdx-ctrl rdx-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: "var(--rdx-ink-on-primary)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="rdx-ctrl h-4 w-4 rounded-full shadow-xs"
        />
      </button>
    </div>
  );
}

export function RadixSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--rdx-bg-subtle)",
        borderColor: "var(--rdx-border)",
        borderRadius: "var(--rdx-radius-3)",
      }}
      className="inline-flex flex-wrap items-center gap-0.5 border p-0.5"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--rdx-bg-surface)" : "transparent",
              color: active ? "var(--rdx-ink)" : "var(--rdx-ink-secondary)",
              boxShadow: active ? "var(--rdx-shadow-classic-card)" : "none",
              borderRadius: "var(--rdx-radius-2)",
            }}
            className="rdx-ctrl rdx-focus cursor-pointer px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function RadixAlert({
  tone = "iris",
  title,
  children,
}: {
  tone?: "iris" | "success" | "warning" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const toneStyles: Record<
    "iris" | "success" | "warning" | "danger",
    { bg: string; border: string; ink: string; icon: React.ReactNode }
  > = {
    iris: {
      bg: "var(--rdx-primary-soft)",
      border: "var(--rdx-primary-border)",
      ink: "var(--rdx-primary-ink-soft)",
      icon: <Info size={15} />,
    },
    success: {
      bg: "var(--rdx-success-soft)",
      border: "var(--rdx-success-border)",
      ink: "var(--rdx-success-ink)",
      icon: <CheckCircle2 size={15} />,
    },
    warning: {
      bg: "var(--rdx-warning-soft)",
      border: "var(--rdx-warning-border)",
      ink: "var(--rdx-warning-ink)",
      icon: <AlertCircle size={15} />,
    },
    danger: {
      bg: "var(--rdx-danger-soft)",
      border: "var(--rdx-danger-border)",
      ink: "var(--rdx-danger-ink)",
      icon: <AlertCircle size={15} />,
    },
  };

  const s = toneStyles[tone];
  return (
    <div
      role="status"
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        borderRadius: "var(--rdx-radius-4)",
      }}
      className="flex items-start gap-2.5 border p-3 text-xs leading-relaxed"
    >
      <span style={{ color: s.ink }} className="mt-0.5 shrink-0">
        {s.icon}
      </span>
      <div className="min-w-0">
        <div style={{ color: s.ink }} className="font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--rdx-ink-secondary)" }} className="mt-0.5">
          {children}
        </div>
      </div>
    </div>
  );
}

export const RADIX_STEP_ROLES: Array<{
  step: number;
  roleZh: string;
  roleEn: string;
  group: string;
}> = [
  { step: 1, roleZh: "应用主画布背景", roleEn: "App canvas background", group: "Backgrounds" },
  {
    step: 2,
    roleZh: "次级柔和背景表面",
    roleEn: "Subtle surface background",
    group: "Backgrounds",
  },
  { step: 3, roleZh: "UI 控件默认填充", roleEn: "UI element background", group: "Interactive" },
  { step: 4, roleZh: "UI 控件悬停填充", roleEn: "Hovered UI element fill", group: "Interactive" },
  {
    step: 5,
    roleZh: "UI 控件激活/选中态",
    roleEn: "Active / selected UI fill",
    group: "Interactive",
  },
  {
    step: 6,
    roleZh: "微妙分割线与卡片描边",
    roleEn: "Subtle borders & dividers",
    group: "Borders",
  },
  {
    step: 7,
    roleZh: "交互控件边框与焦点环",
    roleEn: "UI element border & focus",
    group: "Borders",
  },
  { step: 8, roleZh: "悬停态强化边框", roleEn: "Hovered strong border", group: "Borders" },
  {
    step: 9,
    roleZh: "高饱和纯色主按钮填充",
    roleEn: "Solid primary fill (highest chroma)",
    group: "Solid",
  },
  { step: 10, roleZh: "纯色主按钮悬停填充", roleEn: "Hovered solid primary fill", group: "Solid" },
  {
    step: 11,
    roleZh: "低对比度可读辅助文字",
    roleEn: "Low-contrast accessible text",
    group: "Text",
  },
  { step: 12, roleZh: "高对比度核心标题文字", roleEn: "High-contrast primary text", group: "Text" },
];

export default function RadixPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [size, setSize] = React.useState<RadixSize>("sm");
  const [selectedStep, setSelectedStep] = React.useState<number>(9);
  const [activeScale, setActiveScale] = React.useState<"iris" | "slate">("iris");
  const [simulateLoading, setSimulateLoading] = React.useState(false);
  const [tokenInput, setTokenInput] = React.useState("--rdx-iris-9");
  const [showError, setShowError] = React.useState(false);
  const [translucentPanels, setTranslucentPanels] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const stepInfo = RADIX_STEP_ROLES[selectedStep - 1];
  const tokenError = showError
    ? isZh
      ? "令牌必须以 --rdx- 开头并匹配 1..12 阶编号。"
      : "Token must start with --rdx- and reference a valid step 1..12."
    : null;

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header Card */}
        <RadixCard variant={translucentPanels ? "surface" : "classic"} className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <ScaleFrameMark className="h-9 w-9" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-bold tracking-[-0.02em]">
                    {isZh ? "Radix Themes 十二阶原语实验室" : "Radix Themes 12-Step Primitives Lab"}
                  </h1>
                  <RadixBadge tone="iris" variant="soft">
                    --rdx-* · 1–12
                  </RadixBadge>
                  <RadixBadge tone="indigo" variant="surface">
                    Iris + Indigo
                  </RadixBadge>
                </div>
                <p style={{ color: "var(--rdx-ink-secondary)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "12 阶感知色标精度（Slate #FCFCFD ↔ #111113 · Iris #5B5BD6）、classic/surface/soft 材质与键盘优先控制"
                    : "12-step perceptual precision (Slate #FCFCFD ↔ #111113 · Iris #5B5BD6), classic/surface/soft materials, and keyboard-first controls"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <RadixSegmented
                ariaLabel="Control size"
                value={size}
                onChange={setSize}
                options={[
                  { value: "xs", label: "1 (xs)" },
                  { value: "sm", label: "2 (sm)" },
                  { value: "md", label: "3 (md)" },
                  { value: "lg", label: "4 (lg)" },
                ]}
              />
            </div>
          </div>
        </RadixCard>

        {/* 1. Button Material Matrix */}
        <RadixCard variant={translucentPanels ? "surface" : "classic"} className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers size={15} style={{ color: "var(--rdx-primary-ink)" }} />
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "1. classic / solid / soft / surface / outline 按钮矩阵"
                  : "1. classic / solid / soft / surface / outline Button Matrix"}
              </h2>
            </div>
            <RadixSwitch
              checked={simulateLoading}
              onChange={setSimulateLoading}
              label={isZh ? "加载状态" : "Loading"}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["classic", "solid", "soft", "surface", "outline", "ghost", "danger"] as const).map(
              (variant) => (
                <RadixButton
                  key={variant}
                  variant={variant}
                  size={size}
                  loading={simulateLoading && variant === "classic"}
                >
                  {variant}
                </RadixButton>
              )
            )}
            <RadixButton variant="classic" size={size} disabled>
              {isZh ? "禁用态" : "disabled"}
            </RadixButton>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <RadixBadge tone="iris" variant="solid">
              Iris 5.37:1
            </RadixBadge>
            <RadixBadge tone="indigo" variant="solid">
              Indigo 5.21:1
            </RadixBadge>
            <RadixBadge tone="iris" variant="soft">
              Alpha Soft
            </RadixBadge>
            <RadixBadge tone="iris" variant="surface">
              Glass Surface
            </RadixBadge>
            <RadixBadge tone="success" variant="soft">
              Jade AA
            </RadixBadge>
            <RadixBadge tone="warning" variant="soft">
              Amber AA
            </RadixBadge>
            <RadixBadge tone="cyan" variant="soft">
              Cyan AA
            </RadixBadge>
          </div>
        </RadixCard>

        {/* 2. Interactive 12-Step Perceptual Scale Inspector */}
        <RadixCard variant={translucentPanels ? "surface" : "classic"} className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles size={15} style={{ color: "var(--rdx-primary-ink)" }} />
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "2. Radix Colors 十二阶感知色标探针（点击 1–12 阶）"
                  : "2. Radix Colors 12-Step Perceptual Scale Probe (Click Steps 1–12)"}
              </h2>
            </div>
            <RadixSegmented
              ariaLabel="Inspect scale family"
              value={activeScale}
              onChange={setActiveScale}
              options={[
                { value: "iris", label: "Iris 1–12" },
                { value: "slate", label: "Slate 1–12" },
              ]}
            />
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-12">
            {RADIX_STEP_ROLES.map((item) => {
              const isSelected = item.step === selectedStep;
              const varName = `--rdx-${activeScale}-${item.step}`;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStep(item.step)}
                  style={{
                    borderColor: isSelected ? "var(--rdx-border-focus)" : "var(--rdx-border)",
                    borderRadius: "var(--rdx-radius-3)",
                    backgroundColor: "var(--rdx-bg-surface)",
                    boxShadow: isSelected ? "var(--rdx-shadow-focus)" : "none",
                  }}
                  className="rdx-ctrl rdx-focus cursor-pointer overflow-hidden border text-left"
                >
                  <div
                    style={{ backgroundColor: `var(${varName})` }}
                    className="h-10 w-full border-b border-[var(--rdx-border)]"
                  />
                  <div className="px-1.5 py-1">
                    <div className="rdx-tabular font-mono text-[10px] font-bold">
                      {String(item.step).padStart(2, "0")}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "var(--rdx-bg-subtle)",
              borderColor: "var(--rdx-border)",
              borderRadius: "var(--rdx-radius-4)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              <RadixBadge tone="iris" variant="surface">
                {stepInfo.group}
              </RadixBadge>
              <code
                style={{ fontFamily: "var(--rdx-font-mono)", color: "var(--rdx-primary-ink)" }}
                className="font-semibold"
              >
                {`--rdx-${activeScale}-${stepInfo.step}`}
              </code>
              <span style={{ color: "var(--rdx-ink-secondary)" }}>
                — {isZh ? stepInfo.roleZh : stepInfo.roleEn}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <RadixKbd>←</RadixKbd>
              <RadixKbd>→</RadixKbd>
              <span style={{ color: "var(--rdx-ink-muted)" }} className="text-[11px]">
                {isZh ? "12 阶语义锁定" : "Semantic Step"}
              </span>
            </div>
          </div>
        </RadixCard>

        {/* 3. Translucent Card Material Trio: classic / surface / soft */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(["classic", "surface", "soft"] as const).map((cardVariant) => (
            <RadixCard key={cardVariant} variant={cardVariant} className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold capitalize">{cardVariant} Card</span>
                <RadixBadge
                  tone={cardVariant === "surface" ? "iris" : "neutral"}
                  variant={cardVariant === "soft" ? "outline" : "soft"}
                >
                  {cardVariant === "surface" ? "backdrop-blur" : cardVariant}
                </RadixBadge>
              </div>
              <p style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs leading-relaxed">
                {cardVariant === "classic"
                  ? isZh
                    ? "实色面板叠加顶部内高光与克制底阴影，呈现经典精密仪表盘质感。"
                    : "Opaque Slate surface with subtle specular inset bevel for crisp desktop precision."
                  : cardVariant === "surface"
                    ? isZh
                      ? "半透明毛玻璃表面（--rdx-bg-glass + blur 12px）折射柔和鸢尾紫微光。"
                      : "Translucent glass card (--rdx-bg-glass + blur 12px) refracting calm Iris ambient glow."
                    : isZh
                      ? "无边界 Slate Step 3 柔和底槽，适合嵌套属性分组与只读指标。"
                      : "Borderless Slate Step 3 recessed container tailored for nested inspector groups."}
              </p>
            </RadixCard>
          ))}
        </div>

        {/* 4. Micro-Forms, Translucent Toggle & Motion Track */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <RadixCard variant="surface" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--rdx-primary-ink)" }} />
                <h2 className="text-sm font-semibold">
                  {isZh ? "3. 微距表单校验与材质开关" : "3. Micro-Form Validation & Switches"}
                </h2>
              </div>
              <RadixButton
                size="xs"
                variant={showError ? "danger" : "soft"}
                onClick={() => setShowError((e) => !e)}
              >
                {showError ? (isZh ? "恢复有效" : "Clear Error") : isZh ? "模拟报错" : "Test Error"}
              </RadixButton>
            </div>

            <RadixInput
              label={isZh ? "目标色阶变量" : "Target Scale Variable"}
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              error={tokenError}
              helperText={
                isZh
                  ? "遵循 --rdx-<scale>-<1..12> 命名契约，确保亮暗反转零漂移。"
                  : "Follows --rdx-<scale>-<1..12> contract for deterministic polarity flips."
              }
            />

            <RadixSwitch
              checked={translucentPanels}
              onChange={setTranslucentPanels}
              label={isZh ? "半透明毛玻璃面板（translucent）" : "Translucent Glass Panels"}
              description={
                isZh
                  ? "在 surface 玻璃材质与 classic 实色斜面材质间实时切换。"
                  : "Toggle top lab containers between translucent glass surface and classic bevel."
              }
            />
          </RadixCard>

          <RadixCard variant="surface" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Command size={15} style={{ color: "var(--rdx-primary-ink)" }} />
                <h2 className="text-sm font-semibold">
                  {isZh ? "4. 骨架加载与光学动效轨道" : "4. Skeleton & Optical Motion Track"}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <RadixButton size="xs" variant="outline" onClick={() => setShowSkeleton((s) => !s)}>
                  {showSkeleton
                    ? isZh
                      ? "显示状态"
                      : "Show Card"
                    : isZh
                      ? "骨架预览"
                      : "Skeleton"}
                </RadixButton>
                <RadixButton size="xs" variant="soft" onClick={() => setMotionKey((k) => k + 1)}>
                  <Play size={11} />
                  <span>{isZh ? "重播" : "Replay"}</span>
                </RadixButton>
              </div>
            </div>

            {showSkeleton ? (
              <div className="space-y-2.5 py-1">
                <RadixSkeleton className="h-4 w-3/5" />
                <RadixSkeleton className="h-3 w-full" />
                <RadixSkeleton className="h-3 w-5/6" />
                <div className="flex gap-2 pt-1">
                  <RadixSkeleton className="h-7 w-20" />
                  <RadixSkeleton className="h-7 w-20" />
                </div>
              </div>
            ) : (
              <div key={motionKey} className="rdx-panel-in space-y-2.5">
                <RadixAlert
                  tone="success"
                  title={
                    isZh ? "亮暗双极与 Alpha 合成全部达标" : "Polarity & Alpha Compositing Verified"
                  }
                >
                  {isZh
                    ? "Iris 9 (#5B5BD6) 与白字达 5.37:1；暗色悬停 #6464DB 达 4.79:1；半透明 soft 徽章合成后 >= 5.77:1。"
                    : "Iris 9 (#5B5BD6) scores 5.37:1; Dark hover #6464DB scores 4.79:1; alpha-composited soft badges >= 5.77:1."}
                </RadixAlert>
                <div
                  style={{
                    backgroundColor: "var(--rdx-bg-subtle)",
                    borderRadius: "var(--rdx-radius-3)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                >
                  <span style={{ color: "var(--rdx-ink-secondary)" }}>
                    <code style={{ fontFamily: "var(--rdx-font-mono)" }}>
                      cubic-bezier(0.2, 0.8, 0.2, 1)
                    </code>
                  </span>
                  <span style={{ color: "var(--rdx-ink-muted)" }} className="rdx-tabular font-mono">
                    90ms · 140ms · 180ms
                  </span>
                </div>
              </div>
            )}
          </RadixCard>
        </div>
      </div>
    </div>
  );
}
