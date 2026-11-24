import {
  AlertCircle,
  CheckCircle2,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room LuminaEdge Cloud faceted prism emblem SVG (zero HeroUI trademarks).
 */
export function LuminaPrismMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="var(--hru-primary)" />
      <path d="M16 5.5L25.5 16L16 26.5L6.5 16L16 5.5Z" fill="var(--hru-ink-on-primary)" />
      <path d="M16 9.5L21.5 16L16 22.5L10.5 16L16 9.5Z" fill="var(--hru-orchid)" />
      <circle cx="16" cy="16" r="2.6" fill="var(--hru-ink-on-primary)" />
    </svg>
  );
}

export function HeroSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`hru-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function HeroSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--hru-radius-sm)" }}
      className={`hru-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type HeroButtonVariant = "solid" | "shadow" | "bordered" | "flat" | "light" | "ghost";
export type HeroButtonColor = "primary" | "secondary" | "success" | "danger" | "default";
export type HeroButtonSize = "sm" | "md" | "lg";

export interface HeroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: HeroButtonVariant;
  color?: HeroButtonColor;
  size?: HeroButtonSize;
  loading?: boolean;
}

export function HeroButton({
  variant = "solid",
  color = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: HeroButtonProps) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<HeroButtonSize, string> = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-4 text-xs gap-2 sm:text-sm",
    lg: "h-11 px-5 text-sm gap-2",
  };

  const palette: Record<
    HeroButtonColor,
    {
      solidBg: string;
      solidInk: string;
      softBg: string;
      softInk: string;
      ink: string;
      border: string;
      glow?: string;
    }
  > = {
    primary: {
      solidBg: "var(--hru-primary)",
      solidInk: "var(--hru-ink-on-primary)",
      softBg: "var(--hru-primary-soft)",
      softInk: "var(--hru-primary-ink-soft)",
      ink: "var(--hru-primary-ink)",
      border: "var(--hru-primary-border)",
      glow: "var(--hru-shadow-primary)",
    },
    secondary: {
      solidBg: "var(--hru-orchid)",
      solidInk: "var(--hru-ink-on-orchid)",
      softBg: "var(--hru-orchid-soft)",
      softInk: "var(--hru-orchid-ink)",
      ink: "var(--hru-orchid-ink)",
      border: "var(--hru-orchid-border)",
      glow: "var(--hru-shadow-orchid)",
    },
    success: {
      solidBg: "var(--hru-emerald)",
      solidInk: "var(--hru-ink-on-emerald)",
      softBg: "var(--hru-emerald-soft)",
      softInk: "var(--hru-emerald-ink)",
      ink: "var(--hru-emerald-ink)",
      border: "var(--hru-emerald-border)",
      glow: "var(--hru-shadow-emerald)",
    },
    danger: {
      solidBg: "var(--hru-danger)",
      solidInk: "var(--hru-ink-on-danger)",
      softBg: "var(--hru-danger-soft)",
      softInk: "var(--hru-danger-ink)",
      ink: "var(--hru-danger-ink)",
      border: "var(--hru-danger-border)",
    },
    default: {
      solidBg: "var(--hru-content-3)",
      solidInk: "var(--hru-ink)",
      softBg: "var(--hru-content-2)",
      softInk: "var(--hru-ink-secondary)",
      ink: "var(--hru-ink)",
      border: "var(--hru-border-strong)",
    },
  };

  const p = palette[color];
  let style: React.CSSProperties;

  if (variant === "solid") {
    style = { backgroundColor: p.solidBg, color: p.solidInk, borderColor: "transparent" };
  } else if (variant === "shadow") {
    style = {
      backgroundColor: p.solidBg,
      color: p.solidInk,
      borderColor: "transparent",
      boxShadow: p.glow ?? "var(--hru-shadow-elevated)",
    };
  } else if (variant === "bordered") {
    style = {
      backgroundColor: "transparent",
      color: p.ink,
      borderColor: p.border,
      borderWidth: "1.5px",
    };
  } else if (variant === "flat") {
    style = { backgroundColor: p.softBg, color: p.softInk, borderColor: "transparent" };
  } else if (variant === "ghost") {
    style = { backgroundColor: "var(--hru-content-1)", color: p.ink, borderColor: p.border };
  } else {
    style = { backgroundColor: "transparent", color: p.ink, borderColor: "transparent" };
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...style,
        borderRadius: "var(--hru-radius-md)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className={`hru-ctrl hru-focus hru-press inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:opacity-92"} ${className}`}
      {...rest}
    >
      {loading ? <HeroSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type HeroChipTone = "default" | "primary" | "secondary" | "success" | "warning" | "danger";
export type HeroChipVariant = "glass" | "flat" | "dot" | "bordered";

export function HeroChip({
  tone = "default",
  variant = "flat",
  pulse = false,
  className = "",
  children,
}: {
  tone?: HeroChipTone;
  variant?: HeroChipVariant;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneMap: Record<HeroChipTone, { bg: string; ink: string; border: string; dot: string }> = {
    default: {
      bg: "var(--hru-content-2)",
      ink: "var(--hru-ink-secondary)",
      border: "var(--hru-border-strong)",
      dot: "var(--hru-ink-muted)",
    },
    primary: {
      bg: "var(--hru-primary-soft)",
      ink: "var(--hru-primary-ink-soft)",
      border: "var(--hru-primary-border)",
      dot: "var(--hru-primary)",
    },
    secondary: {
      bg: "var(--hru-orchid-soft)",
      ink: "var(--hru-orchid-ink)",
      border: "var(--hru-orchid-border)",
      dot: "var(--hru-orchid)",
    },
    success: {
      bg: "var(--hru-emerald-soft)",
      ink: "var(--hru-emerald-ink)",
      border: "var(--hru-emerald-border)",
      dot: "var(--hru-emerald)",
    },
    warning: {
      bg: "var(--hru-warning-soft)",
      ink: "var(--hru-warning-ink)",
      border: "var(--hru-warning-border)",
      dot: "var(--hru-warning)",
    },
    danger: {
      bg: "var(--hru-danger-soft)",
      ink: "var(--hru-danger-ink)",
      border: "var(--hru-danger-border)",
      dot: "var(--hru-danger)",
    },
  };

  const t = toneMap[tone];

  if (variant === "glass") {
    return (
      <span
        style={{
          color: tone === "default" ? "var(--hru-ink)" : t.ink,
          borderRadius: "var(--hru-radius-pill)",
        }}
        className={`hru-glass-chip inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${className}`}
      >
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "hru-pulse-glow" : ""}`}
        />
        {children}
      </span>
    );
  }

  return (
    <span
      style={{
        backgroundColor: variant === "bordered" || variant === "dot" ? "transparent" : t.bg,
        color: t.ink,
        borderColor: variant === "flat" ? "transparent" : t.border,
        borderRadius: "var(--hru-radius-pill)",
      }}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${className}`}
    >
      {variant === "dot" ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "hru-pulse-glow" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function HeroCard({
  glass = false,
  className = "",
  children,
}: {
  glass?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: glass ? undefined : "var(--hru-content-1)",
        borderColor: glass ? undefined : "var(--hru-border)",
        borderRadius: "var(--hru-radius-lg)",
        boxShadow: "var(--hru-shadow-card)",
      }}
      className={`min-w-0 border ${glass ? "hru-glass" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export interface HeroTabItem<T extends string> {
  id: T;
  label: string;
  badge?: string;
}

export function HeroTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Tabs",
  className = "",
}: {
  items: Array<HeroTabItem<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--hru-content-2)",
        borderColor: "var(--hru-border)",
        borderRadius: "var(--hru-radius-pill)",
      }}
      className={`inline-flex flex-wrap items-center gap-1 border p-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--hru-bg-surface)" : "transparent",
              color: active ? "var(--hru-ink)" : "var(--hru-ink-secondary)",
              borderRadius: "var(--hru-radius-pill)",
              boxShadow: active ? "var(--hru-shadow-card)" : "none",
              transition:
                "background-color var(--hru-dur-spring) var(--hru-ease-spring), color var(--hru-dur-fast) var(--hru-ease-out), box-shadow var(--hru-dur-spring) var(--hru-ease-spring), transform var(--hru-dur-fast) var(--hru-ease-spring)",
            }}
            className="hru-focus hru-press inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap"
          >
            <span>{item.label}</span>
            {item.badge ? (
              <span
                style={{
                  backgroundColor: active ? "var(--hru-primary-soft)" : "var(--hru-content-3)",
                  color: active ? "var(--hru-primary-ink-soft)" : "var(--hru-ink-secondary)",
                  borderRadius: "var(--hru-radius-pill)",
                  fontFamily: "var(--hru-font-mono)",
                }}
                className="hru-tabular px-1.5 py-0.25 text-[10px] font-semibold"
              >
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function HeroInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  const errId = `${id}-err`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--hru-ink)] sm:text-sm">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: disabled ? "var(--hru-content-3)" : "var(--hru-content-2)",
          color: "var(--hru-ink)",
          borderColor: error ? "var(--hru-danger)" : "var(--hru-border-strong)",
          borderRadius: "var(--hru-radius-md)",
        }}
        className={`hru-ctrl hru-focus w-full border px-3.5 py-2 text-sm placeholder:text-[var(--hru-ink-muted)] ${
          error ? "hru-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--hru-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--hru-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function HeroSwitch({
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
        <div className="text-xs font-medium text-[var(--hru-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--hru-ink-muted)]">
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--hru-primary)" : "var(--hru-content-3)",
          borderRadius: "var(--hru-radius-pill)",
        }}
        className={`hru-ctrl hru-focus relative inline-flex h-6 w-11 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--hru-ink-on-primary)" : "var(--hru-bg-surface)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--hru-dur-spring) var(--hru-ease-spring)",
          }}
          className="block h-5 w-5 rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

export function HeroAlert({
  tone = "primary",
  title,
  body,
}: {
  tone?: "primary" | "success" | "warning" | "danger";
  title: string;
  body: string;
}) {
  const styles = {
    primary: {
      bg: "var(--hru-primary-soft)",
      ink: "var(--hru-primary-ink-soft)",
      border: "var(--hru-primary-border)",
      Icon: Info,
    },
    success: {
      bg: "var(--hru-emerald-soft)",
      ink: "var(--hru-emerald-ink)",
      border: "var(--hru-emerald-border)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--hru-warning-soft)",
      ink: "var(--hru-warning-ink)",
      border: "var(--hru-warning-border)",
      Icon: AlertCircle,
    },
    danger: {
      bg: "var(--hru-danger-soft)",
      ink: "var(--hru-danger-ink)",
      border: "var(--hru-danger-border)",
      Icon: AlertCircle,
    },
  }[tone];
  const Icon = styles.Icon;

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
        color: styles.ink,
        borderRadius: "var(--hru-radius-md)",
      }}
      className="hru-fade-up flex items-start gap-2.5 border p-3.5 text-xs"
    >
      <Icon size={15} className="mt-0.5 shrink-0" />
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed opacity-92">{body}</div>
      </div>
    </div>
  );
}

/**
 * Interactive HeroUI Primitives Lab (Default Scene Export)
 */
export default function HeroUIPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnColor, setBtnColor] = React.useState<HeroButtonColor>("primary");
  const [isLoading, setIsLoading] = React.useState(false);
  const [activePill, setActivePill] = React.useState<"edge" | "gateway" | "traces">("edge");
  const [routeSlug, setRouteSlug] = React.useState("lumina-ai-router");
  const [hasError, setHasError] = React.useState(false);
  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const replaySpring = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hru-bg-canvas)",
        color: "var(--hru-ink)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Frosted Top Navigation */}
      <header className="hru-glass border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LuminaPrismMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold text-[var(--hru-ink)] sm:text-base">
                {isZh ? "HeroUI 流光原语实验室" : "HeroUI Luminous Primitives Lab"}
              </h1>
              <p className="text-xs text-[var(--hru-ink-muted)]">
                {isZh
                  ? "黑曜石 Zinc 阶梯 · 毛玻璃芯片 · 弹簧胶囊标签 · 语义辉光按钮"
                  : "Obsidian Zinc ladder · Frosted blur chips · Spring pill tabs · Semantic glow"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HeroChip variant="glass" tone="primary" pulse>
              #006FEE Cobalt
            </HeroChip>
            <HeroChip variant="glass" tone="secondary">
              React Aria · AA+
            </HeroChip>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Section 1: 6 Button Variants × Semantic Color Switcher */}
        <HeroCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--hru-ink)]">
                {isZh
                  ? "1. 六类按钮变体与语义辉光校验台"
                  : "1. Six Button Variants & Semantic Glow Matrix"}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--hru-ink-muted)]">
                {isZh
                  ? "支持 shadow 语义辉光、solid、bordered、flat、ghost、light 六态及 .hru-press 物理按压缩放。"
                  : "Covers shadow glow, solid, bordered, flat, ghost, and light variants with .hru-press compression."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <HeroTabs
                ariaLabel={isZh ? "按钮语义色" : "Button Semantic Color"}
                value={btnColor}
                onChange={setBtnColor}
                items={[
                  { id: "primary", label: isZh ? "钴蓝" : "Primary" },
                  { id: "secondary", label: isZh ? "兰紫" : "Orchid" },
                  { id: "success", label: isZh ? "翠绿" : "Emerald" },
                  { id: "danger", label: isZh ? "危险" : "Danger" },
                ]}
              />
              <HeroButton
                variant="flat"
                color="default"
                size="sm"
                onClick={() => setIsLoading((v) => !v)}
              >
                {isLoading
                  ? isZh
                    ? "停止加载态"
                    : "Stop Loading"
                  : isZh
                    ? "模拟加载态"
                    : "Toggle Loading"}
              </HeroButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {(["shadow", "solid", "bordered", "flat", "ghost", "light"] as HeroButtonVariant[]).map(
              (variant) => (
                <HeroButton key={variant} variant={variant} color={btnColor} loading={isLoading}>
                  <Zap size={13} />
                  <span className="capitalize">{variant}</span>
                </HeroButton>
              )
            )}
            <HeroButton variant="solid" color={btnColor} disabled>
              {isZh ? "禁用态 Disabled" : "Disabled"}
            </HeroButton>
          </div>
        </HeroCard>

        {/* Section 2: Translucent Blur Chips & Springy Pill Tabs */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <HeroCard glass={glassEnabled} className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sparkles size={15} style={{ color: "var(--hru-orchid-ink)" }} />
                <span>
                  {isZh
                    ? "2. 半透明毛玻璃芯片与弹性胶囊标签"
                    : "2. Frosted Blur Chips & Spring Pill Tabs"}
                </span>
              </h2>
              <HeroChip variant="glass" tone="success" pulse>
                {isZh ? "玻璃态实时激活" : "Glass Active"}
              </HeroChip>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <HeroChip variant="glass" tone="primary" pulse>
                  hkg1 · 12ms
                </HeroChip>
                <HeroChip variant="glass" tone="secondary">
                  Orchid Router v4
                </HeroChip>
                <HeroChip variant="glass" tone="success">
                  99.99% Healthy
                </HeroChip>
                <HeroChip variant="flat" tone="warning">
                  Canary 15%
                </HeroChip>
                <HeroChip variant="dot" tone="danger">
                  1 Alert
                </HeroChip>
                <HeroChip variant="bordered" tone="primary">
                  React Aria
                </HeroChip>
              </div>

              <div className="space-y-2 pt-1">
                <HeroTabs
                  ariaLabel={isZh ? "边缘模块切换" : "Edge Module Switcher"}
                  value={activePill}
                  onChange={setActivePill}
                  items={[
                    { id: "edge", label: isZh ? "边缘函数" : "Edge Runtime", badge: "14" },
                    { id: "gateway", label: isZh ? "AI 网关" : "AI Gateway", badge: "4" },
                    { id: "traces", label: isZh ? "链路追踪" : "Live Traces", badge: "99%" },
                  ]}
                />
                <div
                  key={activePill}
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderColor: "var(--hru-border)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="hru-spring-in border p-3 text-xs leading-relaxed text-[var(--hru-ink-secondary)]"
                >
                  {activePill === "edge"
                    ? isZh
                      ? "当前视图：全球 34 个边缘节点已通过零冷启动分发，平均首字节延迟 14.2 ms。"
                      : "Active view: 34 global edge PoPs streaming with zero cold starts at 14.2 ms median TTFB."
                    : activePill === "gateway"
                      ? isZh
                        ? "当前视图：兰紫语义路由策略已开启多模型容灾与 Token 预算实时限流。"
                        : "Active view: Orchid semantic router balancing multi-model fallback and real-time token budgets."
                      : isZh
                        ? "当前视图：采样率 100%，实时捕获响应头与 OpenTelemetry 链路快照。"
                        : "Active view: 100% live trace capture inspecting headers and OpenTelemetry spans."}
                </div>
              </div>
            </div>
          </HeroCard>

          {/* Section 3: Zinc Content1-4 Ladder & Fluid Radii Ruler */}
          <HeroCard className="space-y-4 p-5 lg:col-span-6">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Layers size={15} style={{ color: "var(--hru-primary-ink)" }} />
              <span>
                {isZh ? "3. Zinc 四级表面阶梯与流体圆角标尺" : "3. Zinc Content1–4 & Fluid Radii"}
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { name: "content-1", token: "var(--hru-content-1)", note: "Card" },
                { name: "content-2", token: "var(--hru-content-2)", note: "Well / Rail" },
                { name: "content-3", token: "var(--hru-content-3)", note: "Hover / Track" },
                { name: "content-4", token: "var(--hru-content-4)", note: "Pressed" },
              ].map((step) => (
                <div
                  key={step.name}
                  style={{
                    backgroundColor: step.token,
                    borderColor: "var(--hru-border)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="border p-3"
                >
                  <div
                    style={{ fontFamily: "var(--hru-font-mono)" }}
                    className="text-[11px] font-semibold text-[var(--hru-ink)]"
                  >
                    {step.name}
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--hru-ink-secondary)]">
                    {step.note}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "sm · 8px", radius: "var(--hru-radius-sm)" },
                { label: "md · 12px", radius: "var(--hru-radius-md)" },
                { label: "lg · 14px", radius: "var(--hru-radius-lg)" },
                { label: "pill · 9999px", radius: "var(--hru-radius-pill)" },
              ].map((r) => (
                <div
                  key={r.label}
                  style={{
                    backgroundColor: "var(--hru-primary-soft)",
                    borderColor: "var(--hru-primary-border)",
                    color: "var(--hru-primary-ink-soft)",
                    borderRadius: r.radius,
                    fontFamily: "var(--hru-font-mono)",
                  }}
                  className="border px-2.5 py-2 text-center text-[11px] font-semibold"
                >
                  {r.label}
                </div>
              ))}
            </div>

            <HeroAlert
              tone="primary"
              title={isZh ? "WCAG 2.1 AA 双极对比度护栏" : "WCAG 2.1 AA Polarity Guardrail"}
              body={
                isZh
                  ? "所有文本、毛玻璃芯片与语义辉光按钮在黑曜石暗色与纯净亮色模式下均满足 >= 4.66:1 对比度。"
                  : "All text, frosted chips, and glow buttons maintain >= 4.66:1 contrast across Obsidian Dark and Pure Light."
              }
            />
          </HeroCard>
        </div>

        {/* Section 4: Input States, Skeletons & Spring Motion Tracks */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <HeroCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. 表单校验、毛玻璃开关与骨架屏" : "4. Form Validation, Switch & Skeleton"}
              </h2>
              <HeroButton
                variant="flat"
                color={hasError ? "primary" : "danger"}
                size="sm"
                onClick={() => setHasError((e) => !e)}
              >
                {hasError
                  ? isZh
                    ? "恢复正常态"
                    : "Clear Error"
                  : isZh
                    ? "触发校验报错"
                    : "Trigger Error"}
              </HeroButton>
            </div>

            <HeroInput
              id="hru-lab-route"
              label={isZh ? "边缘路由前缀" : "Edge Route Prefix"}
              hint={
                isZh
                  ? "支持小写字母与短横线，将即时广播至全部边缘节点"
                  : "Lowercase alphanumeric slug broadcast globally across edge PoPs"
              }
              value={routeSlug}
              onChange={setRouteSlug}
              error={
                hasError
                  ? isZh
                    ? "路由前缀 lumina-ai-router 已绑定生产流量，请更换别名。"
                    : "Route slug is bound to production traffic; choose a distinct alias."
                  : undefined
              }
            />

            <HeroSwitch
              checked={glassEnabled}
              onChange={setGlassEnabled}
              label={
                isZh ? "启用卡片毛玻璃通透材质 (.hru-glass)" : "Enable frosted glass card mode"
              }
              description={
                isZh
                  ? "实时切换上方第 2 节卡片的 backdrop-filter: blur(12px) 磨砂通透层。"
                  : "Toggles backdrop-filter: blur(12px) translucency on Section 2 above."
              }
            />

            <div className="space-y-2 border-t border-[var(--hru-border)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--hru-ink-muted)]">
                <span>{isZh ? "流式响应骨架占位" : "Streaming Telemetry Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--hru-primary-ink)]">
                  <HeroSpinner size={11} />
                  <span>{isZh ? "预热中" : "Warming"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <HeroSkeleton className="col-span-4 h-3.5" />
                <HeroSkeleton className="col-span-5 h-3.5" />
                <HeroSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <HeroSkeleton className="col-span-6 h-3.5" />
                <HeroSkeleton className="col-span-6 h-3.5" />
              </div>
            </div>
          </HeroCard>

          <HeroCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "5. HeroUI 弹性微弹簧动效轨" : "5. HeroUI Spring Motion Tracks"}
              </h2>
              <HeroButton variant="flat" color="default" size="sm" onClick={replaySpring}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放弹簧曲线" : "Replay"}</span>
              </HeroButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--hru-ink-secondary)]">
              {isZh
                ? "交互胶囊与开关滑块使用 cubic-bezier(0.34, 1.45, 0.64, 1) 轻盈过冲，浮层展开与色彩切换使用平滑 ease-out，同时严格响应 prefers-reduced-motion。"
                : "Pill tabs and switches use tactile cubic-bezier(0.34, 1.45, 0.64, 1) spring motion while hover fills stay crisp ease-out."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh
                    ? "按压缩放与色彩反馈 · 140ms"
                    : "Press scale & tint feedback · 140ms",
                  ms: 140,
                  curve: "cubic-bezier(0.16, 1, 0.3, 1)",
                  color: "var(--hru-primary)",
                },
                {
                  label: isZh ? "弹簧胶囊与开关位移 · 220ms" : "Spring pill & switch glide · 220ms",
                  ms: 220,
                  curve: "cubic-bezier(0.34, 1.45, 0.64, 1)",
                  color: "var(--hru-orchid)",
                },
                {
                  label: isZh ? "检查抽屉与浮层入场 · 280ms" : "Inspector sheet reveal · 280ms",
                  ms: 280,
                  curve: "cubic-bezier(0.34, 1.45, 0.64, 1)",
                  color: "var(--hru-emerald)",
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1.5">
                  <div className="flex justify-between text-xs text-[var(--hru-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--hru-font-mono)" }} className="hru-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--hru-content-2)",
                      borderRadius: "var(--hru-radius-pill)",
                    }}
                    className="h-2.5 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: track.color,
                        borderRadius: "var(--hru-radius-pill)",
                        width: motionActive ? "100%" : "14%",
                        transition: `width ${track.ms * 2.2}ms ${track.curve}`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </HeroCard>
        </div>
      </main>
    </div>
  );
}
