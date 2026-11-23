import {
  AlertCircle,
  Check,
  CheckCircle2,
  Command,
  Info,
  Layers,
  PanelRightOpen,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room RegistryKit stacked-block geometric emblem SVG (zero shadcn/ui trademarks).
 */
export function RegistryKitMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--shd-primary)" />
      <rect
        x="7"
        y="7.5"
        width="8"
        height="8"
        rx="2"
        stroke="var(--shd-ink-on-primary)"
        strokeWidth="2"
      />
      <rect x="17" y="7.5" width="8" height="8" rx="2" fill="var(--shd-ink-on-primary)" />
      <rect
        x="7"
        y="17.5"
        width="18"
        height="7"
        rx="2"
        stroke="var(--shd-ink-on-primary)"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ShadcnSpinner({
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
      className={`shd-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function ShadcnSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--shd-radius-md)" }}
      className={`shd-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ShadcnButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";
export type ShadcnButtonSize = "xs" | "sm" | "md" | "lg" | "icon";

export interface ShadcnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ShadcnButtonVariant;
  size?: ShadcnButtonSize;
  loading?: boolean;
}

export function ShadcnButton({
  variant = "default",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: ShadcnButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<ShadcnButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11.5px] gap-1.5",
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-4 text-[13px] gap-2",
    lg: "h-10 px-5 text-sm gap-2",
    icon: "h-8 w-8 p-0",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "default":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--shd-primary-hover)" : "var(--shd-primary)",
          color: "var(--shd-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--shd-primary-hover)" : "var(--shd-primary)",
          boxShadow: "var(--shd-shadow-xs)",
        };
      case "secondary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--shd-secondary-hover)" : "var(--shd-secondary)",
          color: "var(--shd-ink-on-secondary)",
          borderColor: "transparent",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--shd-bg-hover)" : "var(--shd-bg-card)",
          color: "var(--shd-ink)",
          borderColor: hovered && !isDisabled ? "var(--shd-border-strong)" : "var(--shd-input)",
          boxShadow: "var(--shd-shadow-xs)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--shd-bg-hover)" : "transparent",
          color: "var(--shd-ink)",
          borderColor: "transparent",
        };
      case "destructive":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--shd-danger-hover)" : "var(--shd-danger)",
          color: "var(--shd-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--shd-danger-hover)" : "var(--shd-danger)",
          boxShadow: "var(--shd-shadow-xs)",
        };
      case "link":
        return {
          backgroundColor: "transparent",
          color: "var(--shd-ink)",
          borderColor: "transparent",
          textDecoration: hovered && !isDisabled ? "underline" : "none",
          textUnderlineOffset: "4px",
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
        borderRadius: "var(--shd-radius-md)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`shd-ctrl shd-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <ShadcnSpinner size={12} />}
      {children}
    </button>
  );
}

export type ShadcnBadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "destructive"
  | "success"
  | "warning"
  | "info";

export function ShadcnBadge({
  variant = "secondary",
  className = "",
  children,
}: {
  variant?: ShadcnBadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<ShadcnBadgeVariant, React.CSSProperties> = {
    default: {
      backgroundColor: "var(--shd-primary)",
      color: "var(--shd-ink-on-primary)",
      borderColor: "var(--shd-primary)",
    },
    secondary: {
      backgroundColor: "var(--shd-secondary)",
      color: "var(--shd-ink-on-secondary)",
      borderColor: "transparent",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--shd-ink)",
      borderColor: "var(--shd-border-strong)",
    },
    destructive: {
      backgroundColor: "var(--shd-danger-soft)",
      color: "var(--shd-danger-ink)",
      borderColor: "var(--shd-danger-border)",
    },
    success: {
      backgroundColor: "var(--shd-success-soft)",
      color: "var(--shd-success-ink)",
      borderColor: "var(--shd-success-border)",
    },
    warning: {
      backgroundColor: "var(--shd-warning-soft)",
      color: "var(--shd-warning-ink)",
      borderColor: "var(--shd-warning-border)",
    },
    info: {
      backgroundColor: "var(--shd-info-soft)",
      color: "var(--shd-info-ink)",
      borderColor: "var(--shd-info-border)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--shd-radius-md)",
        ...styles[variant],
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function ShadcnCard({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg-card)",
        borderColor: "var(--shd-border)",
        borderRadius: "var(--shd-radius-lg)",
        boxShadow: "var(--shd-shadow-xs)",
        ...style,
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function ShadcnSeparator({ className = "" }: { className?: string }) {
  return (
    <div
      role="separator"
      style={{ backgroundColor: "var(--shd-border)" }}
      className={`h-px w-full ${className}`}
    />
  );
}

export function ShadcnKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--shd-bg-muted)",
        borderColor: "var(--shd-border-strong)",
        color: "var(--shd-ink-secondary)",
        fontFamily: "var(--shd-font-mono)",
        borderRadius: "var(--shd-radius-sm)",
      }}
      className={`inline-flex h-5 items-center border px-1.5 text-[10.5px] font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </kbd>
  );
}

export interface ShadcnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string | null;
}

export function ShadcnInput({
  label,
  helperText,
  error,
  id,
  className = "",
  style,
  ...rest
}: ShadcnInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--shd-ink)" }}
          className="block text-xs font-medium"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        style={{
          backgroundColor: "var(--shd-bg-card)",
          color: "var(--shd-ink)",
          borderColor: error ? "var(--shd-danger)" : "var(--shd-input)",
          borderRadius: "var(--shd-radius-md)",
          boxShadow: "var(--shd-shadow-xs)",
          ...style,
        }}
        className={`shd-ctrl shd-focus h-9 w-full min-w-0 border px-3 text-[13px] ${
          error ? "shd-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--shd-danger-ink)" }}
          className="flex items-center gap-1 text-[11.5px] font-medium"
        >
          <AlertCircle size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--shd-ink-muted)" }} className="text-[11.5px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function ShadcnSwitch({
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
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--shd-ink)" }} className="text-[13px] font-medium">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--shd-ink-muted)" }} className="text-xs leading-relaxed">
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
          backgroundColor: checked ? "var(--shd-primary)" : "var(--shd-border-strong)",
          borderRadius: "var(--shd-radius-pill)",
        }}
        className="shd-ctrl shd-focus relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center border-2 border-transparent"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--shd-ink-on-primary)" : "var(--shd-bg-card)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            borderRadius: "var(--shd-radius-pill)",
          }}
          className="shd-ctrl pointer-events-none block h-4 w-4 shadow-xs"
        />
      </button>
    </div>
  );
}

export function ShadcnCheckbox({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--shd-primary)" : "var(--shd-bg-card)",
        borderColor: checked ? "var(--shd-primary)" : "var(--shd-border-strong)",
        color: "var(--shd-ink-on-primary)",
        borderRadius: "var(--shd-radius-sm)",
      }}
      className="shd-ctrl shd-focus inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center border"
    >
      {checked && <Check size={11} strokeWidth={2.5} />}
    </button>
  );
}

export function ShadcnTabs<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (next: T) => void;
  options: Array<{ value: T; label: string }>;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--shd-bg-muted)",
        borderRadius: "var(--shd-radius-md)",
      }}
      className="inline-flex flex-wrap items-center gap-0.5 p-1"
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
              backgroundColor: active ? "var(--shd-bg-card)" : "transparent",
              color: active ? "var(--shd-ink)" : "var(--shd-ink-muted)",
              borderRadius: "var(--shd-radius-sm)",
              boxShadow: active ? "var(--shd-shadow-xs)" : "none",
            }}
            className="shd-ctrl shd-focus cursor-pointer px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function ShadcnAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "success" | "warning" | "destructive";
  title: string;
  children: React.ReactNode;
}) {
  const config = {
    info: {
      bg: "var(--shd-info-soft)",
      border: "var(--shd-info-border)",
      ink: "var(--shd-info-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--shd-success-soft)",
      border: "var(--shd-success-border)",
      ink: "var(--shd-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    warning: {
      bg: "var(--shd-warning-soft)",
      border: "var(--shd-warning-border)",
      ink: "var(--shd-warning-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    destructive: {
      bg: "var(--shd-danger-soft)",
      border: "var(--shd-danger-border)",
      ink: "var(--shd-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "destructive" ? "alert" : "status"}
      style={{
        backgroundColor: config.bg,
        borderColor: config.border,
        color: config.ink,
        borderRadius: "var(--shd-radius-lg)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-3 text-xs"
    >
      {config.icon}
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export interface CommandItem {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  meta?: string;
  onSelect: () => void;
}

export function ShadcnCommandDialog({
  open,
  onClose,
  items,
  placeholder,
  emptyLabel,
}: {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  placeholder: string;
  emptyLabel: string;
}) {
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = items.filter(
    (item) =>
      !query.trim() ||
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase()) ||
      (item.meta?.toLowerCase().includes(query.toLowerCase()) ?? false)
  );

  const groups = Array.from(new Set(filtered.map((item) => item.group)));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      style={{ backgroundColor: "var(--shd-scrim)" }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "var(--shd-bg-popover)",
          borderColor: "var(--shd-border)",
          borderRadius: "var(--shd-radius-xl)",
          boxShadow: "var(--shd-shadow-dialog)",
        }}
        className="shd-dialog-in w-full max-w-lg overflow-hidden border"
      >
        <div
          style={{ borderColor: "var(--shd-border)" }}
          className="flex items-center gap-2 border-b px-3.5 py-2.5"
        >
          <Search size={15} style={{ color: "var(--shd-ink-muted)" }} className="shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            autoFocus
            style={{ color: "var(--shd-ink)", backgroundColor: "transparent" }}
            className="w-full min-w-0 text-[13px] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command dialog"
            style={{ color: "var(--shd-ink-muted)" }}
            className="shd-ctrl shd-focus cursor-pointer rounded p-1"
          >
            <X size={14} />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5">
          {groups.length === 0 ? (
            <div style={{ color: "var(--shd-ink-muted)" }} className="py-8 text-center text-xs">
              {emptyLabel}
            </div>
          ) : (
            groups.map((grp) => (
              <div key={grp} className="mb-1.5 last:mb-0">
                <div
                  style={{ color: "var(--shd-ink-muted)" }}
                  className="px-2.5 py-1 text-[11px] font-medium"
                >
                  {grp}
                </div>
                {filtered
                  .filter((item) => item.group === grp)
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onSelect();
                        onClose();
                      }}
                      style={{
                        color: "var(--shd-ink)",
                        borderRadius: "var(--shd-radius-md)",
                      }}
                      className="shd-ctrl shd-focus flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs hover:bg-[var(--shd-bg-accent)]"
                    >
                      <span className="min-w-0 truncate font-medium">{item.label}</span>
                      <span className="flex shrink-0 items-center gap-2">
                        {item.meta && (
                          <span
                            style={{ color: "var(--shd-ink-muted)" }}
                            className="font-mono text-[11px]"
                          >
                            {item.meta}
                          </span>
                        )}
                        {item.shortcut && <ShadcnKbd>{item.shortcut}</ShadcnKbd>}
                      </span>
                    </button>
                  ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ShadcnSheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{ backgroundColor: "var(--shd-scrim)" }}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "var(--shd-bg-popover)",
          borderColor: "var(--shd-border)",
          boxShadow: "var(--shd-shadow-sheet)",
        }}
        className="shd-sheet-in flex h-full w-full max-w-md flex-col border-l"
      >
        <div
          style={{ borderColor: "var(--shd-border)" }}
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
        >
          <div className="min-w-0 space-y-1">
            <h2 style={{ color: "var(--shd-ink)" }} className="text-sm font-semibold">
              {title}
            </h2>
            {description && (
              <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <ShadcnButton variant="ghost" size="icon" onClick={onClose} aria-label="Close sheet">
            <X size={15} />
          </ShadcnButton>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

        {footer && (
          <div
            style={{ borderColor: "var(--shd-border)", backgroundColor: "var(--shd-bg-subtle)" }}
            className="flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3"
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export const ZINC_STEPS = [
  { step: "50", token: "--shd-zinc-50", hex: "#FAFAFA", darkInk: true },
  { step: "100", token: "--shd-zinc-100", hex: "#F4F4F5", darkInk: true },
  { step: "200", token: "--shd-zinc-200", hex: "#E4E4E7", darkInk: true },
  { step: "300", token: "--shd-zinc-300", hex: "#D4D4D8", darkInk: true },
  { step: "400", token: "--shd-zinc-400", hex: "#A1A1AA", darkInk: true },
  { step: "500", token: "--shd-zinc-500", hex: "#71717A", darkInk: false },
  { step: "600", token: "--shd-zinc-600", hex: "#52525B", darkInk: false },
  { step: "700", token: "--shd-zinc-700", hex: "#3F3F46", darkInk: false },
  { step: "800", token: "--shd-zinc-800", hex: "#27272A", darkInk: false },
  { step: "900", token: "--shd-zinc-900", hex: "#18181B", darkInk: false },
  { step: "950", token: "--shd-zinc-950", hex: "#09090B", darkInk: false },
] as const;

export default function ShadcnZincPrimitivesShowcase({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedStep, setSelectedStep] = React.useState<string>("900");
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [lastAction, setLastAction] = React.useState<string>(
    isZh ? "就绪 · 等待指令触发" : "Ready · awaiting command"
  );
  const [tab, setTab] = React.useState<"preview" | "tokens">("preview");
  const [registryName, setRegistryName] = React.useState("data-table-sheet");
  const [cssVarsEnabled, setCssVarsEnabled] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const nameError = !/^[a-z0-9-]+$/.test(registryName.trim())
    ? isZh
      ? "组件名须为 kebab-case 小写字母与连字符（如 data-table-sheet）。"
      : "Component slug must use lowercase kebab-case (e.g. data-table-sheet)."
    : null;

  const activeStepObj = ZINC_STEPS.find((s) => s.step === selectedStep) ?? ZINC_STEPS[9];

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg-subtle)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <ShadcnCard className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <RegistryKitMark className="h-8 w-8" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base font-bold tracking-[-0.02em]">
                    {isZh
                      ? "shadcn/ui Zinc · New-York 原语实验室"
                      : "shadcn/ui Zinc · New-York Primitives Lab"}
                  </h1>
                  <ShadcnBadge variant="default">Zinc</ShadcnBadge>
                  <ShadcnBadge variant="outline">6px / 8px</ShadcnBadge>
                </div>
                <p style={{ color: "var(--shd-ink-muted)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "反相纯墨主按钮（#18181B ↔ #FAFAFA）、1px 锌灰细线、⌘K 指令框与 Sheet 抽屉。"
                    : "Inverted pure-ink CTAs (#18181B ↔ #FAFAFA), 1px zinc hairlines, ⌘K Command & Sheet drawer."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ShadcnButton variant="outline" size="sm" onClick={() => setCmdOpen(true)}>
                <Command size={13} />
                <span>{isZh ? "指令面板" : "Command"}</span>
                <ShadcnKbd>⌘K</ShadcnKbd>
              </ShadcnButton>
              <ShadcnButton variant="default" size="sm" onClick={() => setSheetOpen(true)}>
                <PanelRightOpen size={13} />
                <span>{isZh ? "打开 Sheet" : "Open Sheet"}</span>
              </ShadcnButton>
            </div>
          </div>
        </ShadcnCard>

        {/* 1. 11-Step Zinc Ladder */}
        <ShadcnCard className="space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers size={15} style={{ color: "var(--shd-ink-muted)" }} />
              <h2 className="text-sm font-semibold">
                {isZh ? "1. Zinc 11 阶单色中性梯" : "1. 11-Step Monochromatic Zinc Ladder"}
              </h2>
            </div>
            <span
              style={{ color: "var(--shd-ink-muted)", fontFamily: "var(--shd-font-mono)" }}
              className="shd-tabular text-xs"
            >
              {activeStepObj.token} · {activeStepObj.hex}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-11">
            {ZINC_STEPS.map((item) => {
              const selected = item.step === selectedStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStep(item.step)}
                  style={{
                    backgroundColor: `var(${item.token})`,
                    color: item.darkInk ? "var(--shd-zinc-950)" : "var(--shd-zinc-50)",
                    borderColor: selected ? "var(--shd-ring)" : "var(--shd-border)",
                    borderRadius: "var(--shd-radius-md)",
                    boxShadow: selected ? "var(--shd-shadow-focus)" : "none",
                  }}
                  className="shd-ctrl shd-focus flex h-12 cursor-pointer flex-col items-center justify-center border font-mono text-[10.5px] font-semibold"
                >
                  <span className="shd-tabular">{item.step}</span>
                </button>
              );
            })}
          </div>
        </ShadcnCard>

        {/* 2. Button Matrix & Badges */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ShadcnCard className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "2. New-York 按钮与徽章变体" : "2. New-York Buttons & Badges"}
              </h2>
              <ShadcnTabs
                ariaLabel="View mode"
                value={tab}
                onChange={setTab}
                options={[
                  { value: "preview", label: isZh ? "交互预览" : "Preview" },
                  { value: "tokens", label: isZh ? "令牌对照" : "Tokens" },
                ]}
              />
            </div>

            {tab === "preview" ? (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <ShadcnButton variant="default" size="sm">
                    {isZh ? "主按钮 Primary" : "Primary"}
                  </ShadcnButton>
                  <ShadcnButton variant="secondary" size="sm">
                    {isZh ? "次级 Secondary" : "Secondary"}
                  </ShadcnButton>
                  <ShadcnButton variant="outline" size="sm">
                    {isZh ? "描边 Outline" : "Outline"}
                  </ShadcnButton>
                  <ShadcnButton variant="ghost" size="sm">
                    {isZh ? "幽灵 Ghost" : "Ghost"}
                  </ShadcnButton>
                  <ShadcnButton variant="destructive" size="sm">
                    {isZh ? "删除 Destructive" : "Destructive"}
                  </ShadcnButton>
                  <ShadcnButton variant="link" size="sm">
                    {isZh ? "链接 Link" : "Link"}
                  </ShadcnButton>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <ShadcnButton variant="default" size="sm" loading>
                    {isZh ? "写入组件中" : "Writing block"}
                  </ShadcnButton>
                  <ShadcnButton variant="outline" size="sm" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </ShadcnButton>
                  <ShadcnBadge variant="default">Default</ShadcnBadge>
                  <ShadcnBadge variant="secondary">Secondary</ShadcnBadge>
                  <ShadcnBadge variant="outline">Outline</ShadcnBadge>
                  <ShadcnBadge variant="success">AA Pass</ShadcnBadge>
                  <ShadcnBadge variant="warning">Draft</ShadcnBadge>
                  <ShadcnBadge variant="info">RSC</ShadcnBadge>
                  <ShadcnBadge variant="destructive">Deprecated</ShadcnBadge>
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--shd-bg-muted)",
                  borderRadius: "var(--shd-radius-md)",
                  fontFamily: "var(--shd-font-mono)",
                }}
                className="space-y-1.5 p-3 text-xs"
              >
                <div>primary: var(--shd-primary) / var(--shd-ink-on-primary)</div>
                <div>secondary: var(--shd-secondary) / var(--shd-ink-on-secondary)</div>
                <div>border/input: var(--shd-border) / var(--shd-input)</div>
                <div>radius: var(--shd-radius-md) (6px) · var(--shd-radius-lg) (8px)</div>
              </div>
            )}
          </ShadcnCard>

          <ShadcnCard className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} style={{ color: "var(--shd-ink-muted)" }} />
              <h2 className="text-sm font-semibold">
                {isZh ? "3. 表单校验与开关控件" : "3. Form Validation & Switch"}
              </h2>
            </div>

            <ShadcnInput
              label={isZh ? "Registry 组件标识" : "Registry Block Slug"}
              value={registryName}
              onChange={(e) => setRegistryName(e.target.value)}
              error={nameError}
              helperText={
                isZh
                  ? "使用 kebab-case 命名并生成独立可拷贝 TSX 文件。"
                  : "Uses kebab-case slug to scaffold copy-paste TSX source."
              }
            />

            <ShadcnSwitch
              checked={cssVarsEnabled}
              onChange={setCssVarsEnabled}
              label={isZh ? "启用 CSS Variables 语义映射" : "Enable CSS Variables"}
              description={
                isZh
                  ? "支持亮暗双极零重构切换与反相纯墨主按钮。"
                  : "Enables zero-refactor Light/Dark polarity flips."
              }
            />
          </ShadcnCard>
        </div>

        {/* 4. Motion, Command Feedback & Skeleton */}
        <ShadcnCard className="space-y-3.5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles size={15} style={{ color: "var(--shd-ink-muted)" }} />
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "4. 指令反馈、骨架加载与 160ms 动效"
                  : "4. Command Feedback, Skeleton & Motion"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <ShadcnButton variant="outline" size="xs" onClick={() => setShowSkeleton((s) => !s)}>
                {showSkeleton ? (isZh ? "恢复内容" : "Show Content") : isZh ? "骨架屏" : "Skeleton"}
              </ShadcnButton>
              <ShadcnButton
                variant="secondary"
                size="xs"
                onClick={() => setMotionKey((k) => k + 1)}
              >
                <Play size={11} />
                <span>{isZh ? "重播入场" : "Replay"}</span>
              </ShadcnButton>
            </div>
          </div>

          {showSkeleton ? (
            <div className="space-y-2.5 py-1">
              <ShadcnSkeleton className="h-4 w-2/5" />
              <ShadcnSkeleton className="h-3.5 w-full" />
              <ShadcnSkeleton className="h-3.5 w-4/5" />
            </div>
          ) : (
            <div key={motionKey} className="shd-dialog-in space-y-2.5">
              <ShadcnAlert
                tone="success"
                title={
                  isZh ? "WCAG 2.1 AA 单色阶校准完成" : "WCAG 2.1 AA Zinc Calibration Verified"
                }
              >
                {isZh
                  ? `最新动作：${lastAction} · 反相纯墨 CTA 达 16.97:1（亮）/ 19.06:1（暗），Muted 达 7.03:1（亮）/ 5.81:1（暗）。`
                  : `Latest event: ${lastAction} · Inverted CTA 16.97:1 (L) / 19.06:1 (D); Muted 7.03:1 (L) / 5.81:1 (D).`}
              </ShadcnAlert>
              <div
                style={{
                  backgroundColor: "var(--shd-bg-muted)",
                  borderRadius: "var(--shd-radius-md)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal size={13} style={{ color: "var(--shd-ink-muted)" }} />
                  <span>npx registrykit@latest add {registryName || "data-table"}</span>
                </span>
                <span style={{ color: "var(--shd-ink-muted)" }} className="shd-tabular font-mono">
                  110ms · 160ms · 200ms
                </span>
              </div>
            </div>
          )}
        </ShadcnCard>
      </div>

      {/* Interactive Command Dialog */}
      <ShadcnCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        placeholder={isZh ? "输入指令或检索组件..." : "Type a command or search blocks..."}
        emptyLabel={isZh ? "未找到匹配的指令。" : "No matching commands found."}
        items={[
          {
            id: "cmd-sheet",
            group: isZh ? "交互抽屉" : "Overlays",
            label: isZh ? "打开右侧 Sheet 属性抽屉" : "Open Right Sheet Drawer",
            shortcut: "⇧S",
            onSelect: () => {
              setSheetOpen(true);
              setLastAction(isZh ? "通过 ⌘K 打开 Sheet 抽屉" : "Opened Sheet via ⌘K");
            },
          },
          {
            id: "cmd-skel",
            group: isZh ? "状态切换" : "States",
            label: isZh ? "切换 DataTable 骨架加载预览" : "Toggle Skeleton Preview",
            shortcut: "⌘L",
            onSelect: () => {
              setShowSkeleton((s) => !s);
              setLastAction(isZh ? "切换骨架屏状态" : "Toggled skeleton state");
            },
          },
          {
            id: "cmd-copy",
            group: isZh ? "CLI 模板" : "CLI Generators",
            label: isZh ? "生成 data-table + sheet 拷贝命令" : "Generate data-table + sheet CLI",
            meta: "new-york",
            onSelect: () => {
              setRegistryName("data-table-sheet");
              setLastAction("npx registrykit@latest add data-table-sheet");
            },
          },
        ]}
      />

      {/* Interactive Right Sheet */}
      <ShadcnSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={isZh ? "Sheet 组件令牌抽屉" : "Sheet Token Inspector"}
        description={
          isZh
            ? "右侧滑出编辑抽屉，支持在不离开主表上下文的情况下修改组件参数。"
            : "Slide-over drawer for focused record inspection without losing table context."
        }
        footer={
          <>
            <ShadcnButton variant="outline" size="sm" onClick={() => setSheetOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ShadcnButton>
            <ShadcnButton
              variant="default"
              size="sm"
              onClick={() => {
                setLastAction(isZh ? "已保存 Sheet 令牌配置" : "Saved Sheet token preset");
                setSheetOpen(false);
              }}
            >
              {isZh ? "保存更改" : "Save Changes"}
            </ShadcnButton>
          </>
        }
      >
        <div className="space-y-4">
          <div
            style={{
              backgroundColor: "var(--shd-bg-muted)",
              borderRadius: "var(--shd-radius-md)",
            }}
            className="space-y-1.5 p-3 text-xs"
          >
            <div className="font-semibold">{isZh ? "当前风格配置" : "Active Style Preset"}</div>
            <div style={{ color: "var(--shd-ink-muted)" }} className="font-mono">
              style: &quot;new-york&quot; · baseColor: &quot;zinc&quot; · radius: 6px / 8px
            </div>
          </div>
          <ShadcnInput
            label={isZh ? "目标组件文件" : "Target Component Slug"}
            value={registryName}
            onChange={(e) => setRegistryName(e.target.value)}
            error={nameError}
          />
          <ShadcnSwitch
            checked={cssVarsEnabled}
            onChange={setCssVarsEnabled}
            label={isZh ? "导出 CSS 变量主题" : "Export CSS Variables Theme"}
          />
        </div>
      </ShadcnSheet>
    </div>
  );
}
