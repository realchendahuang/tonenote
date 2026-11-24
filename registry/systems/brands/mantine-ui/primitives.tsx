import {
  AlertCircle,
  Check,
  CheckCircle2,
  Command,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric prism-node mark for OpenForge Studio.
 */
export function OpenForgeMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--mnt-primary)" />
      <path
        d="M8.5 22.5V9.5L16 15.8L23.5 9.5V22.5"
        stroke="var(--mnt-ink-on-primary)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="21.5" r="2.2" fill="var(--mnt-ink-on-primary)" />
    </svg>
  );
}

export function MantineSpinner({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`mnt-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function MantineSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--mnt-radius-sm)" }}
      className={`mnt-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type MantineButtonVariant = "filled" | "light" | "outline" | "subtle" | "default" | "danger";
export type MantineSize = "xs" | "sm" | "md" | "lg";
export type MantineRadius = "xs" | "sm" | "md" | "lg";

const RADIUS_VAR: Record<MantineRadius, string> = {
  xs: "var(--mnt-radius-xs)",
  sm: "var(--mnt-radius-sm)",
  md: "var(--mnt-radius-md)",
  lg: "var(--mnt-radius-lg)",
};

export interface MantineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: MantineButtonVariant;
  size?: MantineSize;
  radius?: MantineRadius;
  loading?: boolean;
}

export function MantineButton({
  variant = "filled",
  size = "sm",
  radius = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: MantineButtonProps) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<MantineSize, string> = {
    xs: "h-7 px-2.5 text-xs gap-1.5",
    sm: "h-8 px-3.5 text-xs gap-1.5 sm:text-[13px]",
    md: "h-9 px-4 text-sm gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const variantStyle: Record<MantineButtonVariant, React.CSSProperties> = {
    filled: {
      backgroundColor: "var(--mnt-primary)",
      color: "var(--mnt-ink-on-primary)",
      borderColor: "var(--mnt-primary)",
    },
    light: {
      backgroundColor: "var(--mnt-primary-soft)",
      color: "var(--mnt-primary-ink-soft)",
      borderColor: "transparent",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--mnt-primary-ink)",
      borderColor: "var(--mnt-primary-border)",
    },
    subtle: {
      backgroundColor: "transparent",
      color: "var(--mnt-primary-ink)",
      borderColor: "transparent",
    },
    default: {
      backgroundColor: "var(--mnt-bg-surface)",
      color: "var(--mnt-ink)",
      borderColor: "var(--mnt-border-strong)",
    },
    danger: {
      backgroundColor: "var(--mnt-danger)",
      color: "var(--mnt-ink-on-danger)",
      borderColor: "var(--mnt-danger)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle[variant],
        borderRadius: RADIUS_VAR[radius],
        fontFamily: "var(--mnt-font-sans)",
        ...style,
      }}
      className={`mnt-ctrl mnt-focus inline-flex items-center justify-center border font-semibold whitespace-nowrap ${
        sizeClass[size]
      } ${
        isDisabled
          ? "cursor-not-allowed opacity-50"
          : variant === "subtle"
            ? "cursor-pointer hover:bg-[var(--mnt-primary-soft)]"
            : variant === "default"
              ? "cursor-pointer hover:bg-[var(--mnt-bg-subtle)]"
              : "cursor-pointer hover:opacity-90"
      } ${className}`}
      {...rest}
    >
      {loading ? <MantineSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type MantineTone = "blue" | "neutral" | "success" | "warning" | "danger" | "grape" | "cyan";

export function MantineBadge({
  tone = "blue",
  variant = "light",
  children,
}: {
  tone?: MantineTone;
  variant?: "light" | "outline";
  children: React.ReactNode;
}) {
  const toneMap: Record<MantineTone, { bg: string; ink: string; border: string }> = {
    blue: {
      bg: "var(--mnt-primary-soft)",
      ink: "var(--mnt-primary-ink-soft)",
      border: "var(--mnt-primary-border)",
    },
    neutral: {
      bg: "var(--mnt-bg-subtle)",
      ink: "var(--mnt-ink-secondary)",
      border: "var(--mnt-border)",
    },
    success: {
      bg: "var(--mnt-success-soft)",
      ink: "var(--mnt-success-ink)",
      border: "var(--mnt-success-border)",
    },
    warning: {
      bg: "var(--mnt-warning-soft)",
      ink: "var(--mnt-warning-ink)",
      border: "var(--mnt-warning-border)",
    },
    danger: {
      bg: "var(--mnt-danger-soft)",
      ink: "var(--mnt-danger-ink)",
      border: "var(--mnt-danger-border)",
    },
    grape: {
      bg: "var(--mnt-grape-soft)",
      ink: "var(--mnt-grape-ink)",
      border: "var(--mnt-grape-border)",
    },
    cyan: {
      bg: "var(--mnt-cyan-soft)",
      ink: "var(--mnt-cyan-ink)",
      border: "var(--mnt-cyan-border)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: variant === "outline" ? "transparent" : t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--mnt-radius-sm)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function MantinePaper({
  children,
  radius = "md",
  elevated = false,
  className = "",
}: {
  children: React.ReactNode;
  radius?: MantineRadius;
  elevated?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--mnt-bg-elevated)" : "var(--mnt-bg-surface)",
        borderColor: "var(--mnt-border)",
        borderRadius: RADIUS_VAR[radius],
        boxShadow: elevated ? "var(--mnt-shadow-sm)" : "var(--mnt-shadow-xs)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function MantineKbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--mnt-bg-subtle)",
        borderColor: "var(--mnt-border-strong)",
        color: "var(--mnt-ink-secondary)",
        borderRadius: "var(--mnt-radius-sm)",
        fontFamily: "var(--mnt-font-mono)",
      }}
      className="inline-flex items-center border border-b-2 px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap"
    >
      {children}
    </kbd>
  );
}

export function MantineSegmented<T extends string>({
  options,
  value,
  onChange,
  radius = "sm",
  ariaLabel,
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  radius?: MantineRadius;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--mnt-bg-subtle)",
        borderRadius: RADIUS_VAR[radius],
      }}
      className="inline-flex flex-wrap gap-0.5 p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--mnt-bg-surface)" : "transparent",
              color: active ? "var(--mnt-ink)" : "var(--mnt-ink-secondary)",
              boxShadow: active ? "var(--mnt-shadow-xs)" : "none",
              borderRadius: RADIUS_VAR[radius],
            }}
            className="mnt-ctrl mnt-focus cursor-pointer px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function MantineInput({
  id,
  label,
  description,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
  leftSection,
}: {
  id: string;
  label: string;
  description?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  leftSection?: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--mnt-ink)]">
        {label}
      </label>
      {description && !error ? (
        <p className="text-[11px] text-[var(--mnt-ink-muted)]">{description}</p>
      ) : null}
      <div className="relative flex items-center">
        {leftSection ? (
          <span
            style={{ color: "var(--mnt-ink-muted)" }}
            className="pointer-events-none absolute left-2.5 inline-flex items-center"
          >
            {leftSection}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          style={{
            backgroundColor: disabled ? "var(--mnt-bg-subtle)" : "var(--mnt-bg-surface)",
            color: disabled ? "var(--mnt-ink-disabled)" : "var(--mnt-ink)",
            borderColor: error ? "var(--mnt-danger)" : "var(--mnt-border-strong)",
            borderRadius: "var(--mnt-radius-sm)",
          }}
          className={`mnt-ctrl mnt-focus h-9 w-full border text-sm ${
            leftSection ? "pr-3 pl-8" : "px-3"
          } ${error ? "mnt-input-error" : ""} ${disabled ? "cursor-not-allowed" : ""}`}
        />
      </div>
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--mnt-danger-ink)" }}
          className="inline-flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={12} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function MantineSwitch({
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
        <div className="text-xs font-semibold text-[var(--mnt-ink)] sm:text-sm">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs text-[var(--mnt-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--mnt-primary)" : "var(--mnt-border-strong)",
          borderRadius: "var(--mnt-radius-pill)",
        }}
        className={`mnt-ctrl mnt-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--mnt-ink-on-primary)" : "var(--mnt-bg-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="h-4 w-4 rounded-full shadow-xs transition-transform duration-150"
        />
      </button>
    </div>
  );
}

export function MantineAlert({
  tone = "blue",
  title,
  children,
}: {
  tone?: "blue" | "success" | "warning" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const map = {
    blue: {
      bg: "var(--mnt-primary-soft)",
      ink: "var(--mnt-primary-ink-soft)",
      border: "var(--mnt-primary-border)",
      icon: <Info size={15} />,
    },
    success: {
      bg: "var(--mnt-success-soft)",
      ink: "var(--mnt-success-ink)",
      border: "var(--mnt-success-border)",
      icon: <CheckCircle2 size={15} />,
    },
    warning: {
      bg: "var(--mnt-warning-soft)",
      ink: "var(--mnt-warning-ink)",
      border: "var(--mnt-warning-border)",
      icon: <AlertCircle size={15} />,
    },
    danger: {
      bg: "var(--mnt-danger-soft)",
      ink: "var(--mnt-danger-ink)",
      border: "var(--mnt-danger-border)",
      icon: <AlertCircle size={15} />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        color: map.ink,
        borderRadius: "var(--mnt-radius-sm)",
      }}
      className="flex items-start gap-2.5 border p-3 text-xs"
    >
      <span className="mt-0.5 shrink-0">{map.icon}</span>
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed opacity-95">{children}</div>
      </div>
    </div>
  );
}

const OPEN_COLOR_BLUES = [
  { step: 0, token: "--mnt-blue-0", hex: "#E7F5FF", lightBg: true },
  { step: 1, token: "--mnt-blue-1", hex: "#D0EBFF", lightBg: true },
  { step: 2, token: "--mnt-blue-2", hex: "#A5D8FF", lightBg: true },
  { step: 3, token: "--mnt-blue-3", hex: "#74C0FC", lightBg: true },
  { step: 4, token: "--mnt-blue-4", hex: "#4DABF7", lightBg: true },
  { step: 5, token: "--mnt-blue-5", hex: "#339AF0", lightBg: true },
  { step: 6, token: "--mnt-blue-6", hex: "#228BE6", lightBg: false },
  { step: 7, token: "--mnt-blue-7", hex: "#1C7ED6", lightBg: false },
  { step: 8, token: "--mnt-blue-8", hex: "#1971C2", lightBg: false },
  { step: 9, token: "--mnt-blue-9", hex: "#1864AB", lightBg: false },
] as const;

export default function MantinePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [selectedRadius, setSelectedRadius] = React.useState<MantineRadius>("sm");
  const [selectedShade, setSelectedShade] = React.useState<number>(6);
  const [pkgName, setPkgName] = React.useState("@openforge/spotlight");
  const [showError, setShowError] = React.useState(false);
  const [strictFocus, setStrictFocus] = React.useState(true);
  const [motionTick, setMotionTick] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const activeBlue = OPEN_COLOR_BLUES[selectedShade] ?? OPEN_COLOR_BLUES[6];

  const triggerLoading = () => {
    setBtnLoading(true);
    window.setTimeout(() => setBtnLoading(false), 950);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionTick((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 45);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Primitives Header */}
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenForgeMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "Mantine UI · Open Color 原语实验室" : "Mantine UI · Open Color Primitives"}
              </h1>
              <p className="text-xs text-[var(--mnt-ink-muted)]">
                {isZh
                  ? "四态按钮矩阵 · Open Color 10 级蓝 · xs–lg 渐进圆角 · 表单与动效校验"
                  : "4-variant button matrix · Open Color 10-step scale · xs–lg radius · forms & motion"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <MantineBadge tone="blue">Open Color</MantineBadge>
            <MantineBadge tone="success">CSS Variables</MantineBadge>
            <MantineKbd>⌘ K</MantineKbd>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Section 1: Signature 4 Button Variants + Radius Controls */}
        <MantinePaper className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--mnt-border)] pb-3">
            <div className="flex items-center gap-2">
              <Layers size={16} style={{ color: "var(--mnt-primary-ink)" }} />
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "1. Mantine 标志性四态按钮体系（filled / light / outline / subtle）"
                  : "1. Signature 4-Variant Button Grammar (filled / light / outline / subtle)"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[var(--mnt-ink-muted)]">
                {isZh ? "实时圆角：" : "Radius:"}
              </span>
              <MantineSegmented
                ariaLabel="Button radius selector"
                value={selectedRadius}
                onChange={setSelectedRadius}
                options={[
                  { value: "xs", label: "xs (2px)" },
                  { value: "sm", label: "sm (4px)" },
                  { value: "md", label: "md (8px)" },
                  { value: "lg", label: "lg (16px)" },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <MantineButton variant="filled" radius={selectedRadius} onClick={triggerLoading}>
              <Sparkles size={14} />
              <span>{isZh ? "Filled 主填充" : "Filled"}</span>
            </MantineButton>
            <MantineButton variant="light" radius={selectedRadius}>
              <Command size={14} />
              <span>{isZh ? "Light 柔色底" : "Light"}</span>
            </MantineButton>
            <MantineButton variant="outline" radius={selectedRadius}>
              <span>{isZh ? "Outline 描边" : "Outline"}</span>
            </MantineButton>
            <MantineButton variant="subtle" radius={selectedRadius}>
              <span>{isZh ? "Subtle 轻量" : "Subtle"}</span>
            </MantineButton>
            <MantineButton variant="default" radius={selectedRadius}>
              <span>{isZh ? "Default 中性" : "Default"}</span>
            </MantineButton>
            <MantineButton variant="danger" radius={selectedRadius}>
              <span>{isZh ? "Danger 危险" : "Danger"}</span>
            </MantineButton>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--mnt-border)] pt-3">
            <MantineButton
              variant="filled"
              size="xs"
              radius={selectedRadius}
              loading={btnLoading}
              onClick={triggerLoading}
            >
              <span>
                {btnLoading
                  ? isZh
                    ? "编译令牌中..."
                    : "Compiling..."
                  : isZh
                    ? "点击测试 Loading 态"
                    : "Test Loading State"}
              </span>
            </MantineButton>
            <MantineButton variant="light" size="xs" radius={selectedRadius} disabled>
              <span>{isZh ? "Disabled 禁用态" : "Disabled State"}</span>
            </MantineButton>
            <MantineBadge tone="blue">blue</MantineBadge>
            <MantineBadge tone="success">teal · success</MantineBadge>
            <MantineBadge tone="warning">orange · warning</MantineBadge>
            <MantineBadge tone="danger">red · danger</MantineBadge>
            <MantineBadge tone="grape">grape · hooks</MantineBadge>
            <MantineBadge tone="cyan" variant="outline">
              cyan · outline
            </MantineBadge>
          </div>
        </MantinePaper>

        {/* Section 2: Open Color 10-Step Blue Scale Interactive Inspector */}
        <MantinePaper className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "2. Open Color 10 级亮度标尺（blue[0] – blue[9]）"
                  : "2. Open Color 10-Step Luminance Scale (blue[0] – blue[9])"}
              </h2>
              <p className="text-xs text-[var(--mnt-ink-muted)]">
                {isZh
                  ? "点击任意色阶查看对应 CSS 变量与 HEX 值；blue[6] #228BE6 驱动品牌高亮，blue[8] #1971C2 与 blue[4] #4DABF7 适配亮暗双模按钮。"
                  : "Click any shade to inspect its CSS variable and hex: blue[6] #228BE6 anchors brand accents while blue[8] and blue[4] adapt across light and dark modes."}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderRadius: "var(--mnt-radius-sm)",
                fontFamily: "var(--mnt-font-mono)",
              }}
              className="mnt-tabular inline-flex items-center gap-2 px-2.5 py-1 text-xs font-semibold text-[var(--mnt-ink)]"
            >
              <span>{activeBlue.token}</span>
              <span className="text-[var(--mnt-primary-ink)]">{activeBlue.hex}</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {OPEN_COLOR_BLUES.map((swatch) => {
              const isSelected = swatch.step === selectedShade;
              return (
                <button
                  key={swatch.step}
                  type="button"
                  onClick={() => setSelectedShade(swatch.step)}
                  style={{
                    borderRadius: "var(--mnt-radius-sm)",
                    borderColor: isSelected ? "var(--mnt-border-focus)" : "var(--mnt-border)",
                    boxShadow: isSelected ? "var(--mnt-shadow-focus)" : "none",
                  }}
                  className="mnt-ctrl mnt-focus cursor-pointer overflow-hidden border p-1 text-left"
                >
                  <div
                    style={{
                      backgroundColor: `var(${swatch.token})`,
                      borderRadius: "var(--mnt-radius-xs)",
                    }}
                    className="h-9 w-full"
                  />
                  <div
                    style={{ fontFamily: "var(--mnt-font-mono)" }}
                    className="mnt-tabular mt-1 flex items-center justify-between text-[10px] font-semibold text-[var(--mnt-ink-secondary)]"
                  >
                    <span>[{swatch.step}]</span>
                    {isSelected ? <Check size={10} /> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </MantinePaper>

        {/* Section 3 & 4: Form Validation / Skeletons & Motion Tracks */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <MantinePaper className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--mnt-primary-ink)" }} />
                <span>
                  {isZh ? "3. 表单校验、开关与骨架加载" : "3. Form Validation & Skeletons"}
                </span>
              </h2>
              <MantineButton
                variant="outline"
                size="xs"
                onClick={() => setShowError((prev) => !prev)}
              >
                {showError
                  ? isZh
                    ? "清除报错"
                    : "Clear Error"
                  : isZh
                    ? "触发校验错误"
                    : "Trigger Error"}
              </MantineButton>
            </div>

            <MantineInput
              id="mnt-lab-pkg"
              label={isZh ? "作用域包名称" : "Scoped Package Name"}
              description={
                isZh
                  ? "遵循 @scope/kebab-case 命名规范"
                  : "Use @scope/kebab-case package identifiers"
              }
              value={pkgName}
              onChange={setPkgName}
              error={
                showError
                  ? isZh
                    ? "包名与现有工作区命名冲突，请补充版本作用域。"
                    : "Package identifier collides with an active workspace module."
                  : undefined
              }
            />

            <MantineSwitch
              checked={strictFocus}
              onChange={setStrictFocus}
              label={
                isZh ? "启用双层键盘焦点环（focusRing: always）" : "Always render dual focus ring"
              }
              description={
                isZh
                  ? "在键盘导航与表单聚焦时渲染 2px 白底隔离 + 2px 品牌蓝外环。"
                  : "Renders crisp offset ring separation across light and charcoal dark panels."
              }
            />

            <MantineAlert
              tone={showError ? "danger" : "success"}
              title={
                showError
                  ? isZh
                    ? "包清单校验未通过"
                    : "Manifest Check Failed"
                  : isZh
                    ? "Open Color 双极令牌就绪"
                    : "Dual-Polarity Tokens Ready"
              }
            >
              {showError
                ? isZh
                  ? "请修正上方红色高亮字段并重新运行类型检查。"
                  : "Resolve the highlighted package field before publishing."
                : isZh
                  ? "Open Color 亮暗语义变量已绑定至 MantineProvider，所有组件即时响应主题切换。"
                  : "Open Color semantic variables are bound to MantineProvider across light and charcoal dark modes."}
            </MantineAlert>

            <div className="space-y-2 border-t border-[var(--mnt-border)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--mnt-ink-muted)]">
                <span>{isZh ? "Spotlight 异步结果骨架" : "Spotlight Hydration Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--mnt-primary-ink)]">
                  <MantineSpinner size={11} />
                  <span>{isZh ? "索引中" : "Indexing"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <MantineSkeleton className="col-span-5 h-3.5" />
                <MantineSkeleton className="col-span-4 h-3.5" />
                <MantineSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <MantineSkeleton className="col-span-3 h-3.5" />
                <MantineSkeleton className="col-span-7 h-3.5" />
                <MantineSkeleton className="col-span-2 h-3.5" />
              </div>
            </div>
          </MantinePaper>

          <MantinePaper className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. Mantine 轻快开发动效轨道" : "4. Mantine Responsive Motion Tracks"}
              </h2>
              <MantineButton variant="light" size="xs" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放曲线" : "Replay"}</span>
              </MantineButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--mnt-ink-secondary)]">
              {isZh
                ? "所有控件采用 cubic-bezier(0.22, 1, 0.36, 1) 轻快减速曲线：100ms 按钮按压反馈、150ms 分段指示滑移与 200ms Spotlight 弹窗浮现，零冗余回弹。"
                : "Controls share cubic-bezier(0.22, 1, 0.36, 1): 100ms tactile button press, 150ms segmented shift, and 200ms Spotlight entrance with zero overshoot."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh
                    ? "按钮微交互与 1px 按压 · 100ms"
                    : "Button hover & 1px press · 100ms",
                  ms: 100,
                },
                {
                  label: isZh ? "分段控制与面板切换 · 150ms" : "Segmented control & tabs · 150ms",
                  ms: 150,
                },
                {
                  label: isZh ? "Spotlight ⌘K 弹窗浮现 · 200ms" : "Spotlight ⌘K overlay · 200ms",
                  ms: 200,
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionTick}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--mnt-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--mnt-font-mono)" }} className="mnt-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderRadius: "var(--mnt-radius-sm)",
                    }}
                    className="h-2.5 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--mnt-brand-accent)",
                        borderRadius: "var(--mnt-radius-xs)",
                        width: motionActive ? "100%" : "14%",
                        transition: `width ${track.ms * 2.2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </MantinePaper>
        </div>
      </main>
    </div>
  );
}
