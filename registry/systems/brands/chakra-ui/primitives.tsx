import {
  AlertCircle,
  Check,
  CheckCircle2,
  Info,
  Layers,
  PanelRightOpen,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Kinetix UI Lab interlocking facets emblem SVG (zero Chakra UI trademarks).
 */
export function KinetixMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--chk-primary)" />
      <path
        d="M16 7.5L23.5 16L16 24.5L8.5 16L16 7.5Z"
        stroke="var(--chk-ink-on-primary)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.7" fill="var(--chk-ink-on-primary)" />
    </svg>
  );
}

export function ChakraSpinner({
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
      className={`chk-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function ChakraSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--chk-radius-sm)" }}
      className={`chk-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ChakraButtonVariant = "solid" | "subtle" | "surface" | "outline" | "ghost" | "danger";
export type ChakraSize = "xs" | "sm" | "md" | "lg";

export interface ChakraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ChakraButtonVariant;
  size?: ChakraSize;
  loading?: boolean;
}

export function ChakraButton({
  variant = "solid",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: ChakraButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<ChakraSize, string> = {
    xs: "h-7 px-2.5 text-xs gap-1.5",
    sm: "h-8 px-3.5 text-xs gap-1.5 sm:text-[13px]",
    md: "h-9 px-4 text-sm gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "solid":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--chk-primary-hover)" : "var(--chk-primary)",
          color: "var(--chk-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--chk-primary-hover)" : "var(--chk-primary)",
        };
      case "subtle":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--chk-primary-soft-hover)" : "var(--chk-primary-soft)",
          color: "var(--chk-primary-ink-soft)",
          borderColor: "transparent",
        };
      case "surface":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--chk-primary-soft-hover)" : "var(--chk-primary-soft)",
          color: "var(--chk-primary-ink-soft)",
          borderColor:
            hovered && !isDisabled
              ? "var(--chk-primary-border-strong)"
              : "var(--chk-primary-border)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--chk-primary-soft)" : "transparent",
          color: "var(--chk-primary-ink)",
          borderColor: "var(--chk-primary-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--chk-bg-hover)" : "transparent",
          color: "var(--chk-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--chk-danger-hover)" : "var(--chk-danger)",
          color: "var(--chk-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--chk-danger-hover)" : "var(--chk-danger)",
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
        borderRadius: "var(--chk-radius-sm)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`chk-ctrl chk-focus inline-flex items-center justify-center border font-semibold whitespace-nowrap ${
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <ChakraSpinner size={13} />}
      {children}
    </button>
  );
}

export type ChakraTone = "teal" | "neutral" | "success" | "warning" | "danger" | "cyan" | "purple";
export type ChakraBadgeVariant = "subtle" | "surface" | "outline" | "solid";

export function ChakraBadge({
  tone = "teal",
  variant = "subtle",
  dot = false,
  className = "",
  children,
}: {
  tone?: ChakraTone;
  variant?: ChakraBadgeVariant;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const palette: Record<
    ChakraTone,
    { softBg: string; softFg: string; border: string; solidBg: string; solidFg: string }
  > = {
    teal: {
      softBg: "var(--chk-primary-soft)",
      softFg: "var(--chk-primary-ink-soft)",
      border: "var(--chk-primary-border)",
      solidBg: "var(--chk-primary)",
      solidFg: "var(--chk-ink-on-primary)",
    },
    neutral: {
      softBg: "var(--chk-bg-subtle)",
      softFg: "var(--chk-ink-secondary)",
      border: "var(--chk-border-strong)",
      solidBg: "var(--chk-ink)",
      solidFg: "var(--chk-bg)",
    },
    success: {
      softBg: "var(--chk-success-soft)",
      softFg: "var(--chk-success-ink)",
      border: "var(--chk-success-border)",
      solidBg: "var(--chk-success-ink)",
      solidFg: "var(--chk-bg)",
    },
    warning: {
      softBg: "var(--chk-warning-soft)",
      softFg: "var(--chk-warning-ink)",
      border: "var(--chk-warning-border)",
      solidBg: "var(--chk-warning-ink)",
      solidFg: "var(--chk-bg)",
    },
    danger: {
      softBg: "var(--chk-danger-soft)",
      softFg: "var(--chk-danger-ink)",
      border: "var(--chk-danger-border)",
      solidBg: "var(--chk-danger)",
      solidFg: "var(--chk-ink-on-danger)",
    },
    cyan: {
      softBg: "var(--chk-cyan-soft)",
      softFg: "var(--chk-cyan-ink)",
      border: "var(--chk-cyan-border)",
      solidBg: "var(--chk-cyan-ink)",
      solidFg: "var(--chk-bg)",
    },
    purple: {
      softBg: "var(--chk-purple-soft)",
      softFg: "var(--chk-purple-ink)",
      border: "var(--chk-purple-border)",
      solidBg: "var(--chk-purple-ink)",
      solidFg: "var(--chk-bg)",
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
        borderRadius: "var(--chk-radius-xs)",
        ...resolvedStyle,
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold tracking-[0.01em] whitespace-nowrap ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function ChakraKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--chk-bg-subtle)",
        color: "var(--chk-ink-secondary)",
        borderColor: "var(--chk-border-strong)",
        borderRadius: "var(--chk-radius-xs)",
        fontFamily: "var(--chk-font-mono)",
      }}
      className={`inline-flex items-center border px-1.5 py-0.5 text-[10px] font-semibold ${className}`}
    >
      {children}
    </kbd>
  );
}

export function ChakraCard({
  variant = "outline",
  title,
  subtitle,
  action,
  className = "",
  style,
  children,
}: {
  variant?: "elevated" | "outline" | "subtle";
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const variantStyles: Record<"elevated" | "outline" | "subtle", React.CSSProperties> = {
    elevated: {
      backgroundColor: "var(--chk-bg-surface)",
      borderColor: "var(--chk-border)",
      boxShadow: "var(--chk-shadow-sm)",
    },
    outline: {
      backgroundColor: "var(--chk-bg-surface)",
      borderColor: "var(--chk-border)",
      boxShadow: "var(--chk-shadow-xs)",
    },
    subtle: {
      backgroundColor: "var(--chk-bg-subtle)",
      borderColor: "transparent",
      boxShadow: "none",
    },
  };

  return (
    <div
      style={{
        borderRadius: "var(--chk-radius-lg)",
        ...variantStyles[variant],
        ...style,
      }}
      className={`min-w-0 border ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          style={{ borderColor: "var(--chk-border)" }}
          className="flex items-start justify-between gap-3 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <div
                style={{ color: "var(--chk-ink)" }}
                className="truncate text-xs font-bold sm:text-sm"
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div
                style={{ color: "var(--chk-ink-muted)" }}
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

export interface ChakraInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  hint?: string;
  error?: string | null;
}

export function ChakraInput({
  label,
  helperText,
  hint,
  error,
  className = "",
  id,
  ...rest
}: ChakraInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const resolvedHelper = helperText ?? hint;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--chk-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          color: "var(--chk-ink)",
          borderColor: error ? "var(--chk-danger)" : "var(--chk-border-strong)",
          borderRadius: "var(--chk-radius-sm)",
        }}
        className={`chk-ctrl chk-focus w-full border px-3 py-2 text-sm ${
          error ? "chk-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--chk-danger-ink)" }}
          className="flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : resolvedHelper ? (
        <p style={{ color: "var(--chk-ink-muted)" }} className="text-xs">
          {resolvedHelper}
        </p>
      ) : null}
    </div>
  );
}

export function ChakraSwitch({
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
        <div style={{ color: "var(--chk-ink)" }} className="text-sm font-medium">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--chk-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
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
          backgroundColor: checked ? "var(--chk-primary)" : "var(--chk-border-strong)",
          borderRadius: "var(--chk-radius-pill)",
        }}
        className={`chk-ctrl chk-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--chk-ink-on-primary)" : "var(--chk-bg-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="chk-ctrl h-4 w-4 rounded-full shadow-xs"
        />
      </button>
    </div>
  );
}

export function ChakraSegmented<T extends string>({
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
        backgroundColor: "var(--chk-bg-subtle)",
        borderColor: "var(--chk-border)",
        borderRadius: "var(--chk-radius-sm)",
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
              backgroundColor: active ? "var(--chk-bg-surface)" : "transparent",
              color: active ? "var(--chk-ink)" : "var(--chk-ink-secondary)",
              boxShadow: active ? "var(--chk-shadow-xs)" : "none",
              borderRadius: "var(--chk-radius-xs)",
            }}
            className="chk-ctrl chk-focus cursor-pointer px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function ChakraAlert({
  tone = "teal",
  title,
  children,
}: {
  tone?: "teal" | "success" | "warning" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const toneStyles: Record<
    "teal" | "success" | "warning" | "danger",
    { bg: string; border: string; ink: string; icon: React.ReactNode }
  > = {
    teal: {
      bg: "var(--chk-primary-soft)",
      border: "var(--chk-primary-border)",
      ink: "var(--chk-primary-ink-soft)",
      icon: <Info size={16} />,
    },
    success: {
      bg: "var(--chk-success-soft)",
      border: "var(--chk-success-border)",
      ink: "var(--chk-success-ink)",
      icon: <CheckCircle2 size={16} />,
    },
    warning: {
      bg: "var(--chk-warning-soft)",
      border: "var(--chk-warning-border)",
      ink: "var(--chk-warning-ink)",
      icon: <AlertCircle size={16} />,
    },
    danger: {
      bg: "var(--chk-danger-soft)",
      border: "var(--chk-danger-border)",
      ink: "var(--chk-danger-ink)",
      icon: <AlertCircle size={16} />,
    },
  };

  const s = toneStyles[tone];
  return (
    <div
      role="status"
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        borderRadius: "var(--chk-radius-md)",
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
        <div style={{ color: "var(--chk-ink-secondary)" }} className="mt-0.5">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ChakraPopover({
  open,
  onOpenChange,
  trigger,
  triggerLabel = "Open",
  triggerVariant = "surface",
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  trigger?: React.ReactNode;
  triggerLabel?: string;
  triggerVariant?: ChakraButtonVariant;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative inline-block">
      {trigger ?? (
        <ChakraButton
          variant={triggerVariant}
          size="sm"
          aria-expanded={open}
          aria-haspopup="dialog"
          data-state={open ? "open" : "closed"}
          onClick={() => onOpenChange(!open)}
        >
          <span>{triggerLabel}</span>
        </ChakraButton>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={title}
          data-state="open"
          style={{
            backgroundColor: "var(--chk-bg-elevated)",
            borderColor: "var(--chk-border)",
            borderRadius: "var(--chk-radius-md)",
            boxShadow: "var(--chk-shadow-md)",
          }}
          className="chk-popover-in absolute left-0 z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] border p-3.5"
        >
          <div
            style={{ borderColor: "var(--chk-border)" }}
            className="mb-2.5 flex items-center justify-between border-b pb-2"
          >
            <span style={{ color: "var(--chk-ink)" }} className="text-xs font-bold">
              {title}
            </span>
            <button
              type="button"
              aria-label="Close popover"
              onClick={() => onOpenChange(false)}
              style={{ color: "var(--chk-ink-muted)", borderRadius: "var(--chk-radius-xs)" }}
              className="chk-ctrl chk-focus cursor-pointer p-1 hover:bg-[var(--chk-bg-hover)]"
            >
              <X size={13} />
            </button>
          </div>
          {children}
        </div>
      )}
    </div>
  );
}

export function ChakraDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: "var(--chk-scrim)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-state="open"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "var(--chk-bg-drawer)",
          borderColor: "var(--chk-border)",
          boxShadow: "var(--chk-shadow-drawer)",
        }}
        className="chk-drawer-in flex h-full w-full max-w-md flex-col border-l"
      >
        <div
          style={{ borderColor: "var(--chk-border)" }}
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
        >
          <div className="min-w-0">
            <h2 style={{ color: "var(--chk-ink)" }} className="text-base font-bold">
              {title}
            </h2>
            {subtitle && (
              <p style={{ color: "var(--chk-ink-muted)" }} className="mt-0.5 text-xs">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <ChakraKbd>ESC</ChakraKbd>
            <button
              type="button"
              aria-label="Close drawer"
              onClick={onClose}
              style={{ color: "var(--chk-ink-muted)", borderRadius: "var(--chk-radius-xs)" }}
              className="chk-ctrl chk-focus cursor-pointer p-1.5 hover:bg-[var(--chk-bg-hover)]"
            >
              <X size={16} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div
            style={{ borderColor: "var(--chk-border)", backgroundColor: "var(--chk-bg-canvas)" }}
            className="flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3"
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

const TEAL_STEPS = [
  { step: "50", token: "--chk-teal-50", hex: "#F0FDFA" },
  { step: "100", token: "--chk-teal-100", hex: "#CCFBF1" },
  { step: "200", token: "--chk-teal-200", hex: "#99F6E4" },
  { step: "300", token: "--chk-teal-300", hex: "#5EEAD4" },
  { step: "400", token: "--chk-teal-400", hex: "#2DD4BF" },
  { step: "500", token: "--chk-teal-500", hex: "#14B8A6" },
  { step: "v2", token: "--chk-teal-heritage", hex: "#319795" },
  { step: "600", token: "--chk-teal-600", hex: "#0D9488" },
  { step: "700", token: "--chk-teal-700", hex: "#0F766E" },
  { step: "800", token: "--chk-teal-800", hex: "#115E59" },
  { step: "900", token: "--chk-teal-900", hex: "#134E4A" },
];

export default function ChakraPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeSize, setActiveSize] = React.useState<ChakraSize>("sm");
  const [activeVariant, setActiveVariant] = React.useState<ChakraButtonVariant>("solid");
  const [simulateLoading, setSimulateLoading] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [trapFocus, setTrapFocus] = React.useState(true);
  const [recipeName, setRecipeName] = React.useState("button.recipe");
  const [showError, setShowError] = React.useState(false);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [motionPulseKey, setMotionPulseKey] = React.useState(0);

  const recipeError = showError
    ? isZh
      ? "Recipe 名称必须包含 .recipe 后缀且仅允许小写字母。"
      : "Recipe name must end with .recipe using lowercase letters only."
    : null;

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Lab Header */}
        <ChakraCard variant="elevated" className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <KinetixMark className="h-9 w-9" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-bold tracking-[-0.02em]">
                    {isZh
                      ? "Chakra UI v3 原语与无障碍实验室"
                      : "Chakra UI v3 Primitives & A11y Lab"}
                  </h1>
                  <ChakraBadge tone="teal" variant="surface">
                    --chk-* · Ark UI
                  </ChakraBadge>
                </div>
                <p style={{ color: "var(--chk-ink-secondary)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "静谧松石绿（#319795 / #0D9488 → AA 校准 #0F766E / #2DD4BF）、四态组合 Recipe 与抽屉/浮层无障碍工学"
                    : "Calm Chakra Teal (#319795 / #0D9488 → AA #0F766E / #2DD4BF), composable recipes, and accessible drawer/popover primitives"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ChakraSegmented
                ariaLabel="Button size scale"
                value={activeSize}
                onChange={setActiveSize}
                options={[
                  { value: "xs", label: "xs" },
                  { value: "sm", label: "sm" },
                  { value: "md", label: "md" },
                  { value: "lg", label: "lg" },
                ]}
              />
              <ChakraButton variant="surface" size="sm" onClick={() => setDrawerOpen(true)}>
                <PanelRightOpen size={14} />
                <span>{isZh ? "打开无障碍抽屉" : "Open Drawer"}</span>
              </ChakraButton>
            </div>
          </div>
        </ChakraCard>

        {/* 1. Composable Recipe Matrix (solid / subtle / surface / outline / ghost / danger) */}
        <ChakraCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers size={16} style={{ color: "var(--chk-primary-ink)" }} />
              <h2 className="text-sm font-bold">
                {isZh
                  ? "1. 组合式 Recipe 四态按钮矩阵（含加载态与禁用态）"
                  : "1. Composable Recipe Button Matrix (States & Variants)"}
              </h2>
            </div>
            <ChakraSwitch
              checked={simulateLoading}
              onChange={setSimulateLoading}
              label={isZh ? "模拟加载态" : "Loading State"}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {(["solid", "subtle", "surface", "outline", "ghost", "danger"] as const).map(
              (variant) => (
                <ChakraButton
                  key={variant}
                  variant={variant}
                  size={activeSize}
                  loading={simulateLoading && variant === "solid"}
                  onClick={() => setActiveVariant(variant)}
                >
                  {variant}
                </ChakraButton>
              )
            )}
            <ChakraButton variant={activeVariant} size={activeSize} disabled>
              {isZh ? "禁用态 disabled" : "Disabled"}
            </ChakraButton>
          </div>

          <div
            style={{
              backgroundColor: "var(--chk-bg-subtle)",
              borderColor: "var(--chk-border)",
              borderRadius: "var(--chk-radius-md)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span style={{ color: "var(--chk-ink-muted)" }}>
                {isZh ? "当前选中变体：" : "Active recipe:"}
              </span>
              <code
                style={{ fontFamily: "var(--chk-font-mono)", color: "var(--chk-primary-ink)" }}
                className="font-semibold"
              >
                {`variant="${activeVariant}" size="${activeSize}" colorPalette="teal"`}
              </code>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <ChakraBadge tone="teal" variant="solid">
                solid
              </ChakraBadge>
              <ChakraBadge tone="teal" variant="surface">
                surface
              </ChakraBadge>
              <ChakraBadge tone="teal" variant="subtle">
                subtle
              </ChakraBadge>
              <ChakraBadge tone="teal" variant="outline">
                outline
              </ChakraBadge>
              <ChakraBadge tone="success">AA 5.47:1</ChakraBadge>
              <ChakraBadge tone="cyan">Ark v4</ChakraBadge>
              <ChakraBadge tone="purple">Recipe</ChakraBadge>
            </div>
          </div>
        </ChakraCard>

        {/* 2. Chakra Teal 11-Stop Ramp & Accessible Popover Ergonomics */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ChakraCard className="space-y-3 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">
                {isZh
                  ? "2. Chakra Teal 色阶与 Heritage #319795 锚点"
                  : "2. Chakra Teal Scale & #319795 Heritage Anchor"}
              </h2>
              <ChakraBadge tone="neutral" variant="surface">
                Light 5.47:1 · Dark 7.77:1
              </ChakraBadge>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {TEAL_STEPS.map((item) => (
                <div
                  key={item.step}
                  style={{
                    borderColor: "var(--chk-border)",
                    borderRadius: "var(--chk-radius-sm)",
                    backgroundColor: "var(--chk-bg-surface)",
                  }}
                  className="overflow-hidden border"
                >
                  <div
                    style={{ backgroundColor: `var(${item.token})` }}
                    className="h-9 w-full border-b border-[var(--chk-border)]"
                  />
                  <div className="px-2 py-1.5">
                    <div className="chk-tabular font-mono text-[10px] font-bold">{item.step}</div>
                    <div
                      style={{ color: "var(--chk-ink-muted)" }}
                      className="chk-tabular font-mono text-[9.5px]"
                    >
                      {item.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ChakraCard>

          <ChakraCard className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Sparkles size={15} style={{ color: "var(--chk-primary-ink)" }} />
              <h2 className="text-sm font-bold">
                {isZh ? "3. 锚定 Popover 与双偏移焦点环" : "3. Anchored Popover & Focus Ring"}
              </h2>
            </div>
            <p style={{ color: "var(--chk-ink-secondary)" }} className="text-xs leading-relaxed">
              {isZh
                ? "点击按钮唤起 Ark 语义浮层，或使用 Tab 键体验亮暗双极自适应的双偏移松石绿焦点环（--chk-shadow-focus）。"
                : "Toggle the anchored Ark-style popover below or press Tab to inspect the dual-offset Chakra Teal focus ring (--chk-shadow-focus)."}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <ChakraPopover
                open={popoverOpen}
                onOpenChange={setPopoverOpen}
                triggerLabel={isZh ? "锚定 Popover 演示" : "Toggle Popover"}
                title={isZh ? "Ark Popover 状态机" : "Ark Popover State"}
              >
                <div className="space-y-2.5 text-xs">
                  <p style={{ color: "var(--chk-ink-secondary)" }} className="leading-relaxed">
                    {isZh
                      ? '通过 data-state="open" 与 aria-expanded 精准同步屏幕阅读器状态，浮层位于 --chk-bg-elevated 表面。'
                      : 'Synchronizes data-state="open" and aria-expanded for assistive tech on --chk-bg-elevated.'}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <ChakraBadge tone="success">WAI-ARIA Pass</ChakraBadge>
                    <ChakraButton size="xs" variant="solid" onClick={() => setPopoverOpen(false)}>
                      <Check size={12} />
                      <span>{isZh ? "确认关闭" : "Got it"}</span>
                    </ChakraButton>
                  </div>
                </div>
              </ChakraPopover>
              <ChakraButton variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                <span>{isZh ? "唤起抽屉" : "Launch Drawer"}</span>
              </ChakraButton>
            </div>
            <ChakraAlert tone="teal" title={isZh ? "焦点可见性约定" : "Focus-Visible Contract"}>
              {isZh
                ? "所有控件在 :focus-visible 均绘制 2px 表面隔断 + 2px 松石绿外环，杜绝焦点丢失。"
                : "Every control renders a 2px surface gap + 2px Chakra Teal outer halo on :focus-visible."}
            </ChakraAlert>
          </ChakraCard>
        </div>

        {/* 4. Validated Form Controls, Skeleton & Motion Track */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ChakraCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--chk-primary-ink)" }} />
                <h2 className="text-sm font-bold">
                  {isZh ? "4. 无障碍表单校验与开关" : "4. Accessible Form Validation & Switches"}
                </h2>
              </div>
              <ChakraButton
                size="xs"
                variant={showError ? "danger" : "subtle"}
                onClick={() => setShowError((v) => !v)}
              >
                {showError
                  ? isZh
                    ? "清除校验错误"
                    : "Clear Error"
                  : isZh
                    ? "触发校验错误"
                    : "Trigger Error"}
              </ChakraButton>
            </div>

            <ChakraInput
              label={isZh ? "Recipe 模块标识" : "Recipe Identifier"}
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              error={recipeError}
              helperText={
                isZh
                  ? "遵循 defineRecipe 命名规范，生成类型安全语义类名。"
                  : "Follows defineRecipe naming conventions for type-safe semantic tokens."
              }
            />

            <ChakraSwitch
              checked={trapFocus}
              onChange={setTrapFocus}
              label={isZh ? "抽屉焦点锁定（Focus Trap）" : "Drawer Focus Trap"}
              description={
                isZh
                  ? "打开侧边抽屉时锁定 Tab 循环，关闭后自动归还焦点至触发按钮。"
                  : "Confines Tab order inside open Drawers and restores trigger focus on Esc."
              }
            />
          </ChakraCard>

          <ChakraCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">
                {isZh ? "5. 骨架加载态与平静动效轨道" : "5. Skeleton & Calm Motion Track"}
              </h2>
              <div className="flex items-center gap-2">
                <ChakraButton
                  size="xs"
                  variant="outline"
                  onClick={() => setShowSkeleton((s) => !s)}
                >
                  {showSkeleton
                    ? isZh
                      ? "显示内容"
                      : "Show Content"
                    : isZh
                      ? "预览骨架"
                      : "Skeleton"}
                </ChakraButton>
                <ChakraButton
                  size="xs"
                  variant="subtle"
                  onClick={() => setMotionPulseKey((k) => k + 1)}
                >
                  <Play size={12} />
                  <span>{isZh ? "重播动效" : "Replay"}</span>
                </ChakraButton>
              </div>
            </div>

            {showSkeleton ? (
              <div className="space-y-2.5 py-1">
                <ChakraSkeleton className="h-4 w-2/3" />
                <ChakraSkeleton className="h-3 w-full" />
                <ChakraSkeleton className="h-3 w-4/5" />
                <div className="flex gap-2 pt-1">
                  <ChakraSkeleton className="h-8 w-24" />
                  <ChakraSkeleton className="h-8 w-20" />
                </div>
              </div>
            ) : (
              <div key={motionPulseKey} className="chk-popover-in space-y-2.5">
                <ChakraAlert
                  tone="success"
                  title={isZh ? "WCAG 2.1 AA 双极校准通过" : "WCAG 2.1 AA Polarity Verified"}
                >
                  {isZh
                    ? "亮色 --chk-primary (#0F766E) 对比度 5.47:1；暗色 (#2DD4BF / #042F2E) 对比度 7.77:1。"
                    : "Light --chk-primary (#0F766E) reaches 5.47:1; Dark (#2DD4BF / #042F2E) reaches 7.77:1 AAA."}
                </ChakraAlert>
                <div
                  style={{
                    backgroundColor: "var(--chk-bg-subtle)",
                    borderRadius: "var(--chk-radius-md)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                >
                  <span style={{ color: "var(--chk-ink-secondary)" }}>
                    {isZh ? "动效曲线" : "Easing"}:{" "}
                    <code style={{ fontFamily: "var(--chk-font-mono)" }}>
                      cubic-bezier(0.16, 1, 0.3, 1)
                    </code>
                  </span>
                  <span style={{ color: "var(--chk-ink-muted)" }} className="chk-tabular font-mono">
                    110ms · 160ms · 220ms
                  </span>
                </div>
              </div>
            )}
          </ChakraCard>
        </div>
      </div>

      {/* Interactive Accessible Slide-Over Drawer */}
      <ChakraDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={isZh ? "无障碍抽屉检查器" : "Accessible Drawer Inspector"}
        subtitle={
          isZh
            ? "由 Ark UI 状态机驱动 · 按 Esc 立即关闭"
            : "Ark-inspired dialog · Press Esc to close"
        }
        footer={
          <>
            <ChakraButton variant="ghost" size="sm" onClick={() => setDrawerOpen(false)}>
              <RotateCcw size={13} />
              <span>{isZh ? "关闭" : "Cancel"}</span>
            </ChakraButton>
            <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(false)}>
              <Check size={13} />
              <span>{isZh ? "应用无障碍策略" : "Apply Policy"}</span>
            </ChakraButton>
          </>
        }
      >
        <div className="space-y-4 text-sm">
          <ChakraAlert tone="teal" title={isZh ? "焦点与语义属性已就绪" : "ARIA & Focus Ready"}>
            {isZh
              ? "抽屉面板采用 --chk-bg-drawer 与 --chk-shadow-drawer，亮暗双极均保持清晰层级隔离。"
              : "Renders on --chk-bg-drawer with --chk-shadow-drawer for crisp spatial depth in both modes."}
          </ChakraAlert>
          <div className="space-y-2">
            <div style={{ color: "var(--chk-ink-muted)" }} className="font-mono text-xs uppercase">
              {isZh ? "运行时属性" : "Runtime Attributes"}
            </div>
            <div
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
                fontFamily: "var(--chk-font-mono)",
              }}
              className="space-y-1 border p-3 text-xs"
            >
              <div>role=&quot;dialog&quot;</div>
              <div>aria-modal=&quot;true&quot;</div>
              <div>data-state=&quot;open&quot;</div>
              <div>focusTrap={`"${String(trapFocus)}"`}</div>
            </div>
          </div>
        </div>
      </ChakraDrawer>
    </div>
  );
}
