import { AlertCircle, Bell, CheckCircle2, Info, Layers, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";

/**
 * Clean-room VeloDeck dual-chevron blueprint emblem SVG (zero Vuetify/Vue trademarks).
 */
export function VeloDeckMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--vtf-primary)" />
      <polygon points="7,8 12.5,8 16,17.5 19.5,8 25,8 16,25.5" fill="var(--vtf-ink-on-primary)" />
      <polygon points="12.5,8 16,16 19.5,8" fill="var(--vtf-secondary)" />
    </svg>
  );
}

export function VuetifySpinner({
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
      className={`vtf-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function VuetifySkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--vtf-radius-sm)" }}
      className={`vtf-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type VuetifyButtonVariant =
  | "elevated"
  | "flat"
  | "tonal"
  | "outlined"
  | "text"
  | "secondary"
  | "danger";
export type VuetifyButtonSize = "xs" | "sm" | "md" | "lg";

export interface VuetifyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: VuetifyButtonVariant;
  size?: VuetifyButtonSize;
  loading?: boolean;
}

export function VuetifyButton({
  variant = "elevated",
  size = "sm",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  style,
  children,
  ...rest
}: VuetifyButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<VuetifyButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11.5px] gap-1.5",
    sm: "h-8 px-3.5 text-xs gap-1.5",
    md: "h-9 px-4 text-[13px] gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "elevated":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--vtf-primary-hover)" : "var(--vtf-primary)",
          color: "var(--vtf-ink-on-primary)",
          borderColor: "transparent",
          boxShadow: hovered && !isDisabled ? "var(--vtf-elevation-4)" : "var(--vtf-elevation-2)",
        };
      case "flat":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--vtf-primary-hover)" : "var(--vtf-primary)",
          color: "var(--vtf-ink-on-primary)",
          borderColor: "transparent",
        };
      case "tonal":
        return {
          backgroundColor: "var(--vtf-primary-soft)",
          color: "var(--vtf-primary-ink)",
          borderColor: hovered && !isDisabled ? "var(--vtf-primary-border)" : "transparent",
        };
      case "secondary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--vtf-secondary-hover)" : "var(--vtf-secondary)",
          color: "var(--vtf-ink-on-secondary)",
          borderColor: "transparent",
          boxShadow: hovered && !isDisabled ? "var(--vtf-elevation-2)" : "var(--vtf-elevation-1)",
        };
      case "outlined":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vtf-bg-hover)" : "var(--vtf-bg-card)",
          color: "var(--vtf-ink)",
          borderColor: hovered && !isDisabled ? "var(--vtf-primary)" : "var(--vtf-border-strong)",
        };
      case "text":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vtf-bg-hover)" : "transparent",
          color: "var(--vtf-primary-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vtf-danger-hover)" : "var(--vtf-danger)",
          color: "var(--vtf-ink-on-danger)",
          borderColor: "transparent",
          boxShadow: "var(--vtf-elevation-1)",
        };
    }
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "var(--vtf-font-sans)",
        borderRadius: "var(--vtf-radius-sm)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`vtf-ctrl vtf-focus inline-flex items-center justify-center border font-semibold tracking-[0.02em] whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}
      {...rest}
    >
      {loading && <VuetifySpinner size={13} />}
      {children}
    </button>
  );
}

export type VuetifyElevation = 0 | 1 | 2 | 4 | 8;

export function VuetifyCard({
  elevation = 1,
  title,
  subtitle,
  action,
  className = "",
  children,
}: {
  elevation?: VuetifyElevation;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const shadowMap: Record<VuetifyElevation, string> = {
    0: "none",
    1: "var(--vtf-elevation-1)",
    2: "var(--vtf-elevation-2)",
    4: "var(--vtf-elevation-4)",
    8: "var(--vtf-elevation-8)",
  };

  return (
    <section
      style={{
        backgroundColor: "var(--vtf-bg-card)",
        borderColor: "var(--vtf-border)",
        borderRadius: "var(--vtf-radius-lg)",
        boxShadow: shadowMap[elevation],
      }}
      className={`min-w-0 border ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          style={{ borderColor: "var(--vtf-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3 style={{ color: "var(--vtf-ink)" }} className="truncate text-[15px] font-bold">
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--vtf-ink-muted)" }} className="mt-0.5 truncate text-xs">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export type VuetifyChipTone =
  | "primary"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "neutral";

export function VuetifyChip({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: VuetifyChipTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<VuetifyChipTone, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--vtf-primary-soft)",
      color: "var(--vtf-primary-ink)",
      borderColor: "var(--vtf-primary-border)",
    },
    secondary: {
      backgroundColor: "var(--vtf-secondary-soft)",
      color: "var(--vtf-secondary-ink)",
      borderColor: "var(--vtf-secondary-border)",
    },
    info: {
      backgroundColor: "var(--vtf-info-soft)",
      color: "var(--vtf-info-ink)",
      borderColor: "var(--vtf-info-border)",
    },
    success: {
      backgroundColor: "var(--vtf-success-soft)",
      color: "var(--vtf-success-ink)",
      borderColor: "var(--vtf-success-border)",
    },
    warning: {
      backgroundColor: "var(--vtf-warning-soft)",
      color: "var(--vtf-warning-ink)",
      borderColor: "var(--vtf-warning-border)",
    },
    danger: {
      backgroundColor: "var(--vtf-danger-soft)",
      color: "var(--vtf-danger-ink)",
      borderColor: "var(--vtf-danger-border)",
    },
    neutral: {
      backgroundColor: "var(--vtf-bg-muted)",
      color: "var(--vtf-ink-secondary)",
      borderColor: "var(--vtf-border)",
    },
  };

  return (
    <span
      style={{
        fontFamily: "var(--vtf-font-mono)",
        borderRadius: "var(--vtf-radius-pill)",
        ...styles[tone],
      }}
      className={`inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function VuetifySnackbar({
  open,
  message,
  actionLabel,
  onAction,
  onClose,
}: {
  open: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="status"
      style={{
        backgroundColor: "var(--vtf-snackbar-bg)",
        color: "var(--vtf-snackbar-ink)",
        borderRadius: "var(--vtf-radius-md)",
        boxShadow: "var(--vtf-elevation-8)",
      }}
      className="vtf-snackbar-in flex w-full flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs font-medium sm:w-auto sm:min-w-[320px]"
    >
      <span className="min-w-0 flex-1">{message}</span>
      <div className="flex shrink-0 items-center gap-2">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            style={{ color: "var(--vtf-snackbar-action)", fontFamily: "var(--vtf-font-mono)" }}
            className="vtf-focus cursor-pointer rounded px-1.5 py-0.5 text-[11.5px] font-bold uppercase"
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          aria-label="Close snackbar"
          onClick={onClose}
          style={{ color: "var(--vtf-snackbar-ink)" }}
          className="vtf-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

export interface VuetifyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function VuetifyInput({
  label,
  hint,
  error,
  id,
  className = "",
  ...rest
}: VuetifyInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--vtf-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--vtf-bg-card)",
          color: "var(--vtf-ink)",
          borderColor: error ? "var(--vtf-danger)" : "var(--vtf-input)",
          borderRadius: "var(--vtf-radius-sm)",
        }}
        className={`vtf-ctrl vtf-focus w-full border px-3 py-2 text-[13px] ${
          error ? "vtf-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--vtf-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--vtf-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function VuetifySwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--vtf-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--vtf-ink-muted)" }} className="mt-0.5 text-xs">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--vtf-primary)" : "var(--vtf-bg-muted)",
          borderColor: checked ? "var(--vtf-primary)" : "var(--vtf-border-strong)",
          borderRadius: "var(--vtf-radius-pill)",
        }}
        className="vtf-ctrl vtf-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--vtf-ink-on-primary)" : "var(--vtf-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="vtf-ctrl block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function VuetifyTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--vtf-bg-muted)",
        borderColor: "var(--vtf-border)",
        borderRadius: "var(--vtf-radius-md)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--vtf-bg-card)" : "transparent",
              color: active ? "var(--vtf-primary-ink)" : "var(--vtf-ink-muted)",
              borderRadius: "var(--vtf-radius-sm)",
              boxShadow: active ? "var(--vtf-elevation-1)" : "none",
            }}
            className="vtf-ctrl vtf-focus cursor-pointer px-3 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function VuetifyAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "success" | "warning" | "danger";
  title?: string;
  children: React.ReactNode;
}) {
  const palette = {
    info: {
      bg: "var(--vtf-info-soft)",
      border: "var(--vtf-info-border)",
      ink: "var(--vtf-info-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--vtf-success-soft)",
      border: "var(--vtf-success-border)",
      ink: "var(--vtf-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    warning: {
      bg: "var(--vtf-warning-soft)",
      border: "var(--vtf-warning-border)",
      ink: "var(--vtf-warning-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--vtf-danger-soft)",
      border: "var(--vtf-danger-border)",
      ink: "var(--vtf-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
        borderRadius: "var(--vtf-radius-md)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5 text-xs leading-relaxed"
    >
      {palette.icon}
      <div className="min-w-0 space-y-0.5">
        {title && <div className="font-bold">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function VuetifyPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeElevation, setActiveElevation] = React.useState<VuetifyElevation>(4);
  const [snackOpen, setSnackOpen] = React.useState(true);
  const [snackText, setSnackText] = React.useState(
    isZh ? "Blueprint 海拔阴影已切换至 elevation-4" : "Blueprint elevation switched to elevation-4"
  );
  const [blueprintName, setBlueprintName] = React.useState("cobalt-enterprise");
  const [denseMode, setDenseMode] = React.useState(false);
  const [showSkeleton, setShowSkeleton] = React.useState(false);

  const blueprintError =
    blueprintName.trim().length < 4
      ? isZh
        ? "Blueprint 名称至少需要 4 个字符。"
        : "Blueprint identifier must be at least 4 characters."
      : undefined;

  const triggerSnack = (el: VuetifyElevation) => {
    setActiveElevation(el);
    setSnackText(
      isZh ? `已选中结构化海拔阶梯 elevation-${el}` : `Selected structured elevation-${el} tier`
    );
    setSnackOpen(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <div
          style={{
            backgroundColor: "var(--vtf-bg-card)",
            borderColor: "var(--vtf-border)",
            borderRadius: "var(--vtf-radius-lg)",
            boxShadow: "var(--vtf-elevation-2)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <VeloDeckMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vtf-font-mono)", color: "var(--vtf-primary-ink)" }}
                className="text-[11px] font-semibold uppercase"
              >
                VELODECK STUDIO · TN-BRAND-178 · MIT
              </div>
              <h1 className="truncate text-lg font-bold tracking-[-0.02em] sm:text-xl">
                {isZh ? "Vuetify 3 蓝图原语与海拔实验室" : "Vuetify 3 Blueprint Primitives Lab"}
              </h1>
            </div>
          </div>

          <VuetifyButton
            variant="secondary"
            size="sm"
            onClick={() => {
              setSnackText(
                isZh
                  ? "Snackbar 通知已触发：暗/亮双极自动反相高对比！"
                  : "Snackbar fired with inverted high-contrast polarity!"
              );
              setSnackOpen(true);
            }}
          >
            <Bell size={14} />
            <span>{isZh ? "触发 Snackbar" : "Show Snackbar"}</span>
          </VuetifyButton>
        </div>

        {/* Interactive Elevation Ladder */}
        <VuetifyCard
          elevation={activeElevation}
          title={
            isZh
              ? "结构化海拔阴影阶梯 (elevation-0 至 8)"
              : "Structured Elevation Shadow Ladder (0 to 8)"
          }
          subtitle={
            isZh
              ? "点击切换当前卡片的真实海拔阴影层级，区别于扁平或有机色块体系"
              : "Click any tier to inspect real multi-layer elevation shadow depth"
          }
          action={
            <VuetifyChip tone="primary">
              <Layers size={11} />
              <span>elevation-{activeElevation}</span>
            </VuetifyChip>
          }
        >
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-5">
            {([0, 1, 2, 4, 8] as const).map((el) => {
              const active = el === activeElevation;
              return (
                <button
                  key={el}
                  type="button"
                  onClick={() => triggerSnack(el)}
                  style={{
                    backgroundColor: active ? "var(--vtf-primary-soft)" : "var(--vtf-bg-card)",
                    borderColor: active ? "var(--vtf-primary)" : "var(--vtf-border)",
                    color: active ? "var(--vtf-primary-ink)" : "var(--vtf-ink)",
                    borderRadius: "var(--vtf-radius-md)",
                    boxShadow: el === 0 ? "none" : `var(--vtf-elevation-${el})`,
                  }}
                  className="vtf-ctrl vtf-focus cursor-pointer border p-3 text-center"
                >
                  <div className="vtf-tabular font-mono text-sm font-bold">EL-{el}</div>
                  <div style={{ color: "var(--vtf-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {el === 0
                      ? "Flat"
                      : el === 1
                        ? "Card"
                        : el === 2
                          ? "Button"
                          : el === 4
                            ? "AppBar"
                            : "Snackbar"}
                  </div>
                </button>
              );
            })}
          </div>
        </VuetifyCard>

        {/* Buttons, Chips & Form */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <VuetifyCard
            elevation={2}
            title={isZh ? "Blueprint 钴蓝 / 松石青按钮与 Chip" : "Cobalt & Teal Actions & Chips"}
          >
            <div className="space-y-4 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <VuetifyButton variant="elevated" size="sm">
                  {isZh ? "海拔钴蓝" : "Elevated"}
                </VuetifyButton>
                <VuetifyButton variant="flat" size="sm">
                  {isZh ? "扁平主色" : "Flat"}
                </VuetifyButton>
                <VuetifyButton variant="tonal" size="sm">
                  {isZh ? "浅调 Tonal" : "Tonal"}
                </VuetifyButton>
                <VuetifyButton variant="secondary" size="sm">
                  {isZh ? "松石青副色" : "Teal"}
                </VuetifyButton>
                <VuetifyButton variant="outlined" size="sm">
                  {isZh ? "描边" : "Outlined"}
                </VuetifyButton>
                <VuetifyButton variant="text" size="sm">
                  {isZh ? "文本" : "Text"}
                </VuetifyButton>
                <VuetifyButton variant="danger" size="sm">
                  {isZh ? "警告删除" : "Delete"}
                </VuetifyButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <VuetifyChip tone="primary">COBALT #1867C0</VuetifyChip>
                <VuetifyChip tone="secondary">TEAL #00796B</VuetifyChip>
                <VuetifyChip tone="success">ACTIVE</VuetifyChip>
                <VuetifyChip tone="info">BLUEPRINT</VuetifyChip>
                <VuetifyChip tone="warning">DRAFT</VuetifyChip>
                <VuetifyChip tone="danger">ERROR</VuetifyChip>
              </div>
            </div>
          </VuetifyCard>

          <VuetifyCard
            elevation={2}
            title={isZh ? "蓝图配置表单与骨架态" : "Validated Inputs & Skeleton"}
            action={
              <VuetifyButton
                variant="outlined"
                size="xs"
                onClick={() => setShowSkeleton((s) => !s)}
              >
                <SlidersHorizontal size={12} />
                <span>
                  {showSkeleton ? (isZh ? "实时" : "Live") : isZh ? "骨架屏" : "Skeleton"}
                </span>
              </VuetifyButton>
            }
          >
            <div className="space-y-4 p-4">
              {showSkeleton ? (
                <div className="space-y-2.5">
                  <VuetifySkeleton className="h-4 w-36" />
                  <VuetifySkeleton className="h-9 w-full" />
                  <VuetifySkeleton className="h-10 w-full" />
                </div>
              ) : (
                <>
                  <VuetifyInput
                    label={isZh ? "Blueprint 预设标识" : "Blueprint Preset ID"}
                    value={blueprintName}
                    onChange={(e) => setBlueprintName(e.target.value)}
                    error={blueprintError}
                  />
                  <VuetifySwitch
                    checked={denseMode}
                    onChange={setDenseMode}
                    label={isZh ? "全局紧凑密度 (density: compact)" : "Global Compact Density"}
                    description={
                      isZh
                        ? "通过 createVuetify defaults 自动同步所有表单与抽屉高度"
                        : "Propagates compact heights via createVuetify defaults"
                    }
                  />
                  <VuetifyAlert
                    tone="info"
                    title={isZh ? "Blueprint 继承说明" : "Blueprint Inheritance"}
                  >
                    {denseMode
                      ? isZh
                        ? "当前启用 compact 紧凑模式，适合高信息密度控制台。"
                        : "Compact density active across forms, drawers, and iterators."
                      : isZh
                        ? "当前启用 default 标准应用壳层密度。"
                        : "Default balanced application shell density active."}
                  </VuetifyAlert>
                </>
              )}
            </div>
          </VuetifyCard>
        </div>

        {/* Inverted High-Contrast Snackbar */}
        <div className="flex justify-end">
          <VuetifySnackbar
            open={snackOpen}
            message={snackText}
            actionLabel={isZh ? "重置 EL-2" : "RESET EL-2"}
            onAction={() => {
              setActiveElevation(2);
              setSnackText(isZh ? "已恢复至默认海拔 elevation-2" : "Restored default elevation-2");
            }}
            onClose={() => setSnackOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
