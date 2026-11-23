import {
  AlertCircle,
  Check,
  CheckCircle2,
  Command,
  Info,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room VerveKit Cloud geometric emerald prism emblem SVG (zero Nuxt trademarks).
 */
export function VervePrismMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--nux-primary)" />
      <path
        d="M8.5 22L14.5 10L20.5 22H8.5Z"
        stroke="var(--nux-ink-on-primary)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 22L20.5 14L24.5 22H16.5Z"
        fill="var(--nux-ink-on-primary)"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function NuxtSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`nux-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function NuxtSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--nux-radius-sm)" }}
      className={`nux-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export function NuxtKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--nux-bg-subtle)",
        borderColor: "var(--nux-border-strong)",
        color: "var(--nux-ink-muted)",
        borderRadius: "var(--nux-radius-xs)",
        fontFamily: "var(--nux-font-mono)",
      }}
      className={`inline-flex items-center justify-center border px-1.5 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {children}
    </kbd>
  );
}

export type NuxtButtonVariant = "solid" | "soft" | "subtle" | "outline" | "ghost" | "danger";
export type NuxtSize = "xs" | "sm" | "md" | "lg";

export interface NuxtButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NuxtButtonVariant;
  size?: NuxtSize;
  loading?: boolean;
}

export function NuxtButton({
  variant = "solid",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: NuxtButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<NuxtSize, string> = {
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
            hovered && !isDisabled ? "var(--nux-primary-hover)" : "var(--nux-primary)",
          color: "var(--nux-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--nux-primary-hover)" : "var(--nux-primary)",
        };
      case "soft":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--nux-primary-soft-hover)" : "var(--nux-primary-soft)",
          color: "var(--nux-primary-ink-soft)",
          borderColor: "transparent",
        };
      case "subtle":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--nux-primary-soft-hover)" : "var(--nux-primary-soft)",
          color: "var(--nux-primary-ink-soft)",
          borderColor:
            hovered && !isDisabled
              ? "var(--nux-primary-border-strong)"
              : "var(--nux-primary-border)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--nux-primary-soft)" : "transparent",
          color: "var(--nux-primary-ink)",
          borderColor: "var(--nux-primary-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--nux-bg-hover)" : "transparent",
          color: hovered && !isDisabled ? "var(--nux-ink)" : "var(--nux-ink-secondary)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--nux-danger-hover)" : "var(--nux-danger)",
          color: "var(--nux-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--nux-danger-hover)" : "var(--nux-danger)",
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
        borderRadius: "var(--nux-radius-sm)",
        fontFamily: "var(--nux-font-sans)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`nux-ctrl nux-focus inline-flex shrink-0 cursor-pointer items-center justify-center border font-semibold whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <NuxtSpinner size={13} />}
      {children}
    </button>
  );
}

export type NuxtTone = "emerald" | "neutral" | "success" | "warning" | "danger" | "info" | "indigo";

export function NuxtBadge({
  tone = "emerald",
  variant = "subtle",
  children,
  className = "",
}: {
  tone?: NuxtTone;
  variant?: "solid" | "soft" | "subtle" | "outline";
  children: React.ReactNode;
  className?: string;
}) {
  const paletteMap: Record<
    NuxtTone,
    { solidBg: string; solidInk: string; softBg: string; softInk: string; border: string }
  > = {
    emerald: {
      solidBg: "var(--nux-primary)",
      solidInk: "var(--nux-ink-on-primary)",
      softBg: "var(--nux-primary-soft)",
      softInk: "var(--nux-primary-ink-soft)",
      border: "var(--nux-primary-border)",
    },
    neutral: {
      solidBg: "var(--nux-ink)",
      solidInk: "var(--nux-bg)",
      softBg: "var(--nux-bg-subtle)",
      softInk: "var(--nux-ink-secondary)",
      border: "var(--nux-border-strong)",
    },
    success: {
      solidBg: "var(--nux-success-ink)",
      solidInk: "var(--nux-ink-on-primary)",
      softBg: "var(--nux-success-soft)",
      softInk: "var(--nux-success-ink)",
      border: "var(--nux-success-border)",
    },
    warning: {
      solidBg: "var(--nux-warning-ink)",
      solidInk: "var(--nux-bg)",
      softBg: "var(--nux-warning-soft)",
      softInk: "var(--nux-warning-ink)",
      border: "var(--nux-warning-border)",
    },
    danger: {
      solidBg: "var(--nux-danger)",
      solidInk: "var(--nux-ink-on-danger)",
      softBg: "var(--nux-danger-soft)",
      softInk: "var(--nux-danger-ink)",
      border: "var(--nux-danger-border)",
    },
    info: {
      solidBg: "var(--nux-info-ink)",
      solidInk: "var(--nux-bg)",
      softBg: "var(--nux-info-soft)",
      softInk: "var(--nux-info-ink)",
      border: "var(--nux-info-border)",
    },
    indigo: {
      solidBg: "var(--nux-indigo-ink)",
      solidInk: "var(--nux-bg)",
      softBg: "var(--nux-indigo-soft)",
      softInk: "var(--nux-indigo-ink)",
      border: "var(--nux-indigo-border)",
    },
  };

  const p = paletteMap[tone];
  const style: React.CSSProperties =
    variant === "solid"
      ? { backgroundColor: p.solidBg, color: p.solidInk, borderColor: p.solidBg }
      : variant === "soft"
        ? { backgroundColor: p.softBg, color: p.softInk, borderColor: "transparent" }
        : variant === "outline"
          ? { backgroundColor: "transparent", color: p.softInk, borderColor: p.border }
          : { backgroundColor: p.softBg, color: p.softInk, borderColor: p.border };

  return (
    <span
      style={{ borderRadius: "var(--nux-radius-sm)", ...style }}
      className={`inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function NuxtCard({
  variant = "surface",
  className = "",
  style,
  children,
}: {
  variant?: "surface" | "spotlight" | "subtle" | "outline";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const variantStyles: Record<"surface" | "spotlight" | "subtle" | "outline", React.CSSProperties> =
    {
      surface: {
        backgroundColor: "var(--nux-bg-surface)",
        borderColor: "var(--nux-border)",
        boxShadow: "var(--nux-shadow-xs)",
      },
      spotlight: {
        backgroundColor: "var(--nux-bg-surface)",
        borderColor: "var(--nux-primary-border)",
        boxShadow: "var(--nux-shadow-sm)",
      },
      subtle: {
        backgroundColor: "var(--nux-bg-subtle)",
        borderColor: "var(--nux-border)",
      },
      outline: {
        backgroundColor: "transparent",
        borderColor: "var(--nux-border-strong)",
      },
    };

  return (
    <div
      style={{
        borderRadius: "var(--nux-radius-lg)",
        ...variantStyles[variant],
        ...style,
      }}
      className={`min-w-0 border ${variant === "spotlight" ? "nux-spotlight-card" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export interface NuxtInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function NuxtInput({
  label,
  hint,
  error,
  id,
  className = "",
  style,
  ...rest
}: NuxtInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--nux-ink)" }}
          className="block text-xs font-semibold sm:text-[13px]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          color: "var(--nux-ink)",
          borderColor: error ? "var(--nux-danger)" : "var(--nux-border-strong)",
          borderRadius: "var(--nux-radius-sm)",
          fontFamily: "var(--nux-font-sans)",
          ...style,
        }}
        className={`nux-ctrl nux-focus h-9 w-full border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 ${error ? "nux-input-error" : ""} ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--nux-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function NuxtSwitch({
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
        <div style={{ color: "var(--nux-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {description && (
          <p style={{ color: "var(--nux-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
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
          backgroundColor: checked ? "var(--nux-primary)" : "var(--nux-border-strong)",
          borderRadius: "var(--nux-radius-pill)",
        }}
        className="nux-ctrl nux-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center p-0.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nux-ink-on-primary)" : "var(--nux-bg-surface)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            borderRadius: "var(--nux-radius-pill)",
          }}
          className="nux-ctrl inline-block h-5 w-5 shadow-xs"
        />
      </button>
    </div>
  );
}

export function NuxtTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = "Tabs",
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--nux-bg-subtle)",
        borderColor: "var(--nux-border)",
        borderRadius: "var(--nux-radius-md)",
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
              backgroundColor: active ? "var(--nux-bg-surface)" : "transparent",
              color: active ? "var(--nux-primary-ink)" : "var(--nux-ink-muted)",
              borderColor: active ? "var(--nux-border)" : "transparent",
              boxShadow: active ? "var(--nux-shadow-xs)" : "none",
              borderRadius: "var(--nux-radius-sm)",
            }}
            className="nux-ctrl nux-focus cursor-pointer border px-3 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function NuxtAlert({
  tone = "info",
  title,
  description,
}: {
  tone?: "emerald" | "info" | "success" | "warning" | "danger";
  title: string;
  description: string;
}) {
  const map: Record<
    "emerald" | "info" | "success" | "warning" | "danger",
    { bg: string; border: string; ink: string; icon: React.ReactNode }
  > = {
    emerald: {
      bg: "var(--nux-primary-soft)",
      border: "var(--nux-primary-border)",
      ink: "var(--nux-primary-ink-soft)",
      icon: <Sparkles size={16} />,
    },
    info: {
      bg: "var(--nux-info-soft)",
      border: "var(--nux-info-border)",
      ink: "var(--nux-info-ink)",
      icon: <Info size={16} />,
    },
    success: {
      bg: "var(--nux-success-soft)",
      border: "var(--nux-success-border)",
      ink: "var(--nux-success-ink)",
      icon: <CheckCircle2 size={16} />,
    },
    warning: {
      bg: "var(--nux-warning-soft)",
      border: "var(--nux-warning-border)",
      ink: "var(--nux-warning-ink)",
      icon: <AlertCircle size={16} />,
    },
    danger: {
      bg: "var(--nux-danger-soft)",
      border: "var(--nux-danger-border)",
      ink: "var(--nux-danger-ink)",
      icon: <AlertCircle size={16} />,
    },
  };

  const t = map[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: t.bg,
        borderColor: t.border,
        borderRadius: "var(--nux-radius-md)",
      }}
      className="flex items-start gap-3 border p-3.5"
    >
      <span style={{ color: t.ink }} className="mt-0.5 shrink-0">
        {t.icon}
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: t.ink }} className="text-sm font-semibold">
          {title}
        </div>
        <p style={{ color: "var(--nux-ink-secondary)" }} className="text-xs leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export interface NuxtCommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  shortcut?: string;
}

export function NuxtCommandPalette({
  open,
  onClose,
  items,
  onSelect,
  locale = "zh",
}: {
  open: boolean;
  onClose: () => void;
  items: ReadonlyArray<NuxtCommandItem>;
  onSelect: (item: NuxtCommandItem) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          it.hint.toLowerCase().includes(q) ||
          it.group.toLowerCase().includes(q)
      )
    : items;

  return (
    <div
      style={{ backgroundColor: "var(--nux-scrim)" }}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isZh ? "VerveKit 命令面板" : "VerveKit Command Palette"}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "var(--nux-bg-elevated)",
          borderColor: "var(--nux-border-strong)",
          boxShadow: "var(--nux-shadow-palette)",
          borderRadius: "var(--nux-radius-lg)",
        }}
        className="nux-palette-in w-full max-w-xl overflow-hidden border"
      >
        <div
          style={{ borderColor: "var(--nux-border)" }}
          className="flex items-center gap-2.5 border-b px-3.5 py-3"
        >
          <Search size={16} style={{ color: "var(--nux-primary-ink)" }} className="shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? "搜索组件、边缘区域或 Tailwind @theme 令牌..."
                : "Search components, edge regions, or @theme tokens..."
            }
            style={{ color: "var(--nux-ink)", backgroundColor: "transparent" }}
            className="min-w-0 flex-1 text-sm focus:outline-none"
          />
          <NuxtKbd>ESC</NuxtKbd>
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭命令面板" : "Close command palette"}
            style={{ color: "var(--nux-ink-muted)" }}
            className="nux-ctrl nux-focus cursor-pointer rounded p-1"
          >
            <X size={15} />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="space-y-2 py-8 text-center">
              <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                {isZh ? `未找到匹配 "${query}" 的命令` : `No commands matching "${query}"`}
              </p>
              <NuxtButton variant="subtle" size="xs" onClick={() => setQuery("")}>
                <RotateCcw size={12} />
                {isZh ? "重置搜索" : "Reset query"}
              </NuxtButton>
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item);
                    setQuery("");
                    onClose();
                  }}
                  style={{
                    backgroundColor: idx === 0 ? "var(--nux-primary-soft)" : "transparent",
                    borderColor: idx === 0 ? "var(--nux-primary-border)" : "transparent",
                    borderRadius: "var(--nux-radius-sm)",
                  }}
                  className="nux-ctrl nux-focus flex w-full cursor-pointer items-center justify-between gap-3 border px-3 py-2 text-left"
                >
                  <div className="min-w-0">
                    <div
                      style={{
                        color: idx === 0 ? "var(--nux-primary-ink-soft)" : "var(--nux-ink)",
                      }}
                      className="truncate text-sm font-semibold"
                    >
                      {item.label}
                    </div>
                    <div style={{ color: "var(--nux-ink-muted)" }} className="truncate text-xs">
                      {item.group} · {item.hint}
                    </div>
                  </div>
                  {item.shortcut && <NuxtKbd>{item.shortcut}</NuxtKbd>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NuxtUiPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [size, setSize] = React.useState<NuxtSize>("sm");
  const [loadingId, setLoadingId] = React.useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [lastCmd, setLastCmd] = React.useState<string | null>(null);
  const [glowEnabled, setGlowEnabled] = React.useState(true);
  const [strictTokens, setStrictTokens] = React.useState(true);
  const [tokenKey, setTokenKey] = React.useState("ui.colors.primary");
  const [tokenError, setTokenError] = React.useState<string | undefined>(undefined);
  const [activeTab, setActiveTab] = React.useState<"variants" | "tokens" | "skeletons">("variants");

  const variants: ReadonlyArray<NuxtButtonVariant> = [
    "solid",
    "soft",
    "subtle",
    "outline",
    "ghost",
    "danger",
  ];

  const emeraldRamp = [
    { step: "50", varName: "--nux-green-50", hex: "#ECFDF5" },
    { step: "100", varName: "--nux-green-100", hex: "#D1FAE5" },
    { step: "200", varName: "--nux-green-200", hex: "#A7F3D0" },
    { step: "300", varName: "--nux-green-300", hex: "#6EE7B7" },
    { step: "400", varName: "--nux-green-400", hex: "#00DC82" },
    { step: "500", varName: "--nux-green-500", hex: "#00C16A" },
    { step: "600", varName: "--nux-green-600", hex: "#00A155" },
    { step: "700", varName: "--nux-green-700", hex: "#007A4B" },
    { step: "800", varName: "--nux-green-800", hex: "#00633D" },
    { step: "950", varName: "--nux-green-950", hex: "#052E23" },
  ];

  const paletteCommands: NuxtCommandItem[] = [
    {
      id: "cmd-deploy",
      group: isZh ? "边缘部署" : "Edge Deploy",
      label: isZh ? "发布 Nitro 边缘构建" : "Trigger Nitro Edge Build",
      hint: "vervekit deploy --preset=edge",
      shortcut: "⌘D",
    },
    {
      id: "cmd-theme",
      group: isZh ? "主题令牌" : "Theme Tokens",
      label: isZh ? "切换翡翠绿极光主题" : "Inspect Emerald @theme Ramp",
      hint: "app.config.ts · primary=emerald",
      shortcut: "⌘T",
    },
    {
      id: "cmd-docs",
      group: isZh ? "组件文档" : "Components",
      label: isZh ? "查看 UCommandPalette 规范" : "Open UCommandPalette Spec",
      hint: "Reka UI Dialog + Combobox",
      shortcut: "⌘K",
    },
  ];

  const triggerLoading = (v: string) => {
    setLoadingId(v);
    window.setTimeout(() => setLoadingId(null), 900);
  };

  const handleValidateToken = (val: string) => {
    setTokenKey(val);
    if (!/^[a-z0-9.-]+$/i.test(val.trim())) {
      setTokenError(
        isZh
          ? "令牌路径仅支持字母、数字、点号与连字符。"
          : "Token path allows only letters, digits, dots, and hyphens."
      );
    } else {
      setTokenError(undefined);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className={`min-h-full w-full overflow-x-hidden ${glowEnabled ? "nux-aurora-hero" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Header Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <VervePrismMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                  {isZh ? "Nuxt UI 原语与极光实验室" : "Nuxt UI Primitives Lab"}
                </h1>
                <NuxtBadge tone="emerald" variant="subtle">
                  Tailwind v4 · Reka UI
                </NuxtBadge>
              </div>
              <p style={{ color: "var(--nux-ink-muted)" }} className="mt-0.5 text-xs sm:text-sm">
                {isZh
                  ? "午夜蓝板岩（#020420 / #0F172A / #1E293B）与电光翡翠绿（#00DC82）六态交互原语验证。"
                  : "Midnight Slate (#020420 / #0F172A / #1E293B) and Electric Emerald (#00DC82) six-variant verification."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NuxtButton variant="subtle" size="sm" onClick={() => setPaletteOpen(true)}>
              <Command size={14} />
              <span>{isZh ? "打开命令面板" : "Command Palette"}</span>
              <NuxtKbd>⌘K</NuxtKbd>
            </NuxtButton>
            <NuxtTabs
              ariaLabel={isZh ? "实验室分区" : "Lab sections"}
              value={activeTab}
              onChange={setActiveTab}
              options={[
                { value: "variants", label: isZh ? "变体矩阵" : "Variants" },
                { value: "tokens", label: isZh ? "翡翠色阶" : "Emerald Scale" },
                { value: "skeletons", label: isZh ? "骨架与告警" : "States" },
              ]}
            />
          </div>
        </header>

        {lastCmd && (
          <NuxtAlert
            tone="emerald"
            title={
              isZh ? `已通过命令面板执行：${lastCmd}` : `Executed via Command Palette: ${lastCmd}`
            }
            description={
              isZh
                ? "Reka UI 风格命令面板支持实时模糊检索、Esc 键盘关闭与高对比翡翠焦点环。"
                : "Reka-style command palette supports live fuzzy filtering, Escape dismissal, and crisp emerald focus rings."
            }
          />
        )}

        {activeTab === "variants" && (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Button Matrix Card */}
            <NuxtCard variant="spotlight" className="space-y-4 p-5 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold">
                    {isZh ? "UButton 六态语义变体矩阵" : "Six-Variant Button Matrix"}
                  </h2>
                  <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "点击任一按钮可体验加载态动画；支持 solid / soft / subtle / outline / ghost / danger。"
                      : "Click any button to trigger async loading state across solid, soft, subtle, outline, ghost, and danger."}
                  </p>
                </div>
                <NuxtTabs
                  ariaLabel={isZh ? "按钮尺寸" : "Button size"}
                  value={size}
                  onChange={setSize}
                  options={[
                    { value: "xs", label: "XS" },
                    { value: "sm", label: "SM" },
                    { value: "md", label: "MD" },
                    { value: "lg", label: "LG" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {variants.map((v) => (
                  <NuxtButton
                    key={v}
                    variant={v}
                    size={size}
                    loading={loadingId === v}
                    onClick={() => triggerLoading(v)}
                  >
                    <Play size={13} />
                    <span className="capitalize">{v}</span>
                  </NuxtButton>
                ))}
                <NuxtButton variant="solid" size={size} disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </NuxtButton>
              </div>

              <div
                style={{ borderColor: "var(--nux-border)" }}
                className="space-y-2.5 border-t pt-4"
              >
                <div style={{ color: "var(--nux-ink-muted)" }} className="text-xs font-semibold">
                  {isZh ? "UBadge 语义徽章与四态外观" : "Semantic Badges & Surface Appearances"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <NuxtBadge tone="emerald" variant="solid">
                    <Check size={11} />
                    Solid Emerald
                  </NuxtBadge>
                  <NuxtBadge tone="emerald" variant="subtle">
                    Subtle · 1px Hairline
                  </NuxtBadge>
                  <NuxtBadge tone="emerald" variant="soft">
                    Soft Wash
                  </NuxtBadge>
                  <NuxtBadge tone="emerald" variant="outline">
                    Outline
                  </NuxtBadge>
                  <NuxtBadge tone="info" variant="subtle">
                    Nitro Edge
                  </NuxtBadge>
                  <NuxtBadge tone="indigo" variant="subtle">
                    Reka UI v2
                  </NuxtBadge>
                  <NuxtBadge tone="warning" variant="subtle">
                    Preview
                  </NuxtBadge>
                  <NuxtBadge tone="danger" variant="subtle">
                    Revoked
                  </NuxtBadge>
                </div>
              </div>
            </NuxtCard>

            {/* Form & Switch Card */}
            <NuxtCard variant="surface" className="space-y-4 p-5 lg:col-span-4">
              <div className="flex items-center gap-2">
                <Layers size={16} style={{ color: "var(--nux-primary-ink)" }} />
                <h2 className="text-base font-bold">
                  {isZh ? "表单校验与主题开关" : "Form & Theme Switches"}
                </h2>
              </div>

              <NuxtInput
                label={isZh ? "app.config 令牌键名" : "app.config Token Path"}
                value={tokenKey}
                onChange={(e) => handleValidateToken(e.target.value)}
                error={tokenError}
                hint={
                  isZh
                    ? "输入空格或符号（如 @）以预览 aria-invalid 告警状态。"
                    : "Type a space or symbol (e.g. @) to preview aria-invalid alert feedback."
                }
              />

              <div
                style={{ borderColor: "var(--nux-border)" }}
                className="space-y-3 border-t pt-3.5"
              >
                <NuxtSwitch
                  checked={glowEnabled}
                  onChange={setGlowEnabled}
                  label={isZh ? "顶部翡翠径向极光" : "Radial Emerald Top-Glow"}
                  description={
                    isZh
                      ? "控制页头 --nux-glow-hero 极光氛围层。"
                      : "Toggle the --nux-glow-hero atmospheric top wash."
                  }
                />
                <NuxtSwitch
                  checked={strictTokens}
                  onChange={setStrictTokens}
                  label={isZh ? "强制 WCAG AA 双极校准" : "Strict WCAG AA Polarity"}
                  description={
                    isZh
                      ? "暗色 #00DC82 配 #020420（11.11:1）；亮色 #007A4B 配纯白（5.40:1）。"
                      : "Dark #00DC82 on #020420 (11.11:1); Light #007A4B with white (5.40:1)."
                  }
                />
              </div>
            </NuxtCard>
          </div>
        )}

        {activeTab === "tokens" && (
          <NuxtCard variant="surface" className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">
                  {isZh ? "Nuxt Emerald 50–950 语义色阶标尺" : "Nuxt Emerald 50-950 Token Ramp"}
                </h2>
                <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "400 (#00DC82) 为暗色主填充与发光锚点，700 (#007A4B) 为亮色 AA 正文与主按钮填充。"
                    : "Step 400 (#00DC82) anchors Dark solid CTA & glow; Step 700 (#007A4B) powers Light AA fills."}
                </p>
              </div>
              <NuxtBadge tone="success" variant="subtle">
                Dark 11.11:1 AAA · Light 5.40:1 AA
              </NuxtBadge>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {emeraldRamp.map((sw) => (
                <div
                  key={sw.step}
                  style={{
                    backgroundColor: "var(--nux-bg-subtle)",
                    borderColor: "var(--nux-border)",
                    borderRadius: "var(--nux-radius-md)",
                  }}
                  className="overflow-hidden border"
                >
                  <div style={{ backgroundColor: `var(${sw.varName})` }} className="h-12 w-full" />
                  <div className="px-2.5 py-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>green-{sw.step}</span>
                      <span
                        style={{
                          color: "var(--nux-ink-muted)",
                          fontFamily: "var(--nux-font-mono)",
                        }}
                        className="nux-tabular text-[11px]"
                      >
                        {sw.hex}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </NuxtCard>
        )}

        {activeTab === "skeletons" && (
          <div className="grid gap-5 md:grid-cols-2">
            <NuxtCard variant="surface" className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <Terminal size={16} style={{ color: "var(--nux-primary-ink)" }} />
                <h2 className="text-base font-bold">
                  {isZh ? "语义提示与调用栈告警" : "Semantic Alerts & Callouts"}
                </h2>
              </div>
              <NuxtAlert
                tone="success"
                title={isZh ? "边缘部署已全量生效" : "Edge Deployment Active"}
                description={
                  isZh
                    ? "VerveKit Nitro 构建已完成并在 38 个边缘 PoP 节点同步。"
                    : "VerveKit Nitro build propagated across 38 edge PoP regions."
                }
              />
              <NuxtAlert
                tone="warning"
                title={isZh ? "Tailwind v4 @theme 迁移提醒" : "Tailwind v4 @theme Advisory"}
                description={
                  isZh
                    ? "建议通过 app.config.ts 声明 semantic primary，避免直接硬编码色值。"
                    : "Configure semantic primary via app.config.ts rather than hardcoded hex values."
                }
              />
              <NuxtAlert
                tone="danger"
                title={isZh ? "Deploy Token 权限校验失败" : "Deploy Token Verification Failed"}
                description={
                  isZh
                    ? "当前令牌缺少 edge:publish 范围，请在安全设置中轮换密钥。"
                    : "Token lacks edge:publish scope; rotate key in Workspace Auth settings."
                }
              />
            </NuxtCard>

            <NuxtCard variant="surface" className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">
                  {isZh ? "异步骨架占位容器" : "Async Skeleton Placeholders"}
                </h2>
                <NuxtBadge tone="neutral" variant="subtle">
                  nux-shimmer · 1400ms
                </NuxtBadge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <NuxtSkeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <NuxtSkeleton className="h-3.5 w-2/3" />
                    <NuxtSkeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <NuxtSkeleton className="h-20 w-full" />
                <div className="grid grid-cols-3 gap-2">
                  <NuxtSkeleton className="h-8 w-full" />
                  <NuxtSkeleton className="h-8 w-full" />
                  <NuxtSkeleton className="h-8 w-full" />
                </div>
              </div>
            </NuxtCard>
          </div>
        )}
      </div>

      <NuxtCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={paletteCommands}
        locale={locale}
        onSelect={(item) => setLastCmd(item.label)}
      />
    </div>
  );
}
