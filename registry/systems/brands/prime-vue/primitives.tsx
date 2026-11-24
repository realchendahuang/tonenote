import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FolderTree,
  Info,
  SlidersHorizontal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric hexagonal prism emblem for AuraGrid Enterprise.
 */
export function AuraGridMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--prv-primary)" />
      <polygon
        points="16,6 25,11 25,21 16,26 7,21 7,11"
        stroke="var(--prv-ink-on-primary)"
        strokeWidth="2"
      />
      <polygon
        points="16,11 20.5,13.5 20.5,18.5 16,21 11.5,18.5 11.5,13.5"
        fill="var(--prv-ink-on-primary)"
      />
    </svg>
  );
}

export function PrimeSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`prv-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function PrimeSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--prv-radius-sm)" }}
      className={`prv-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type PrimeButtonVariant =
  | "primary"
  | "secondary"
  | "outlined"
  | "text"
  | "contrast"
  | "danger";
export type PrimeButtonSize = "xs" | "sm" | "md" | "lg";

export interface PrimeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PrimeButtonVariant;
  size?: PrimeButtonSize;
  loading?: boolean;
}

export function PrimeButton({
  variant = "primary",
  size = "sm",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  style,
  children,
  ...rest
}: PrimeButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<PrimeButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11.5px] gap-1.5",
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-4 text-[13px] gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--prv-primary-hover)" : "var(--prv-primary)",
          color: "var(--prv-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--prv-primary-hover)" : "var(--prv-primary)",
          boxShadow: "var(--prv-shadow-xs)",
        };
      case "secondary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--prv-secondary-hover)" : "var(--prv-secondary)",
          color: "var(--prv-ink-on-secondary)",
          borderColor: "var(--prv-border)",
        };
      case "outlined":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--prv-bg-hover)" : "var(--prv-bg-card)",
          color: "var(--prv-ink)",
          borderColor: hovered && !isDisabled ? "var(--prv-border-strong)" : "var(--prv-input)",
          boxShadow: "var(--prv-shadow-xs)",
        };
      case "text":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--prv-bg-hover)" : "transparent",
          color: "var(--prv-primary-ink)",
          borderColor: "transparent",
        };
      case "contrast":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--prv-contrast-hover)" : "var(--prv-contrast)",
          color: "var(--prv-ink-on-contrast)",
          borderColor: hovered && !isDisabled ? "var(--prv-contrast-hover)" : "var(--prv-contrast)",
          boxShadow: "var(--prv-shadow-xs)",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--prv-danger-hover)" : "var(--prv-danger)",
          color: "var(--prv-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--prv-danger-hover)" : "var(--prv-danger)",
          boxShadow: "var(--prv-shadow-xs)",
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
        fontFamily: "var(--prv-font-sans)",
        borderRadius: "var(--prv-radius-sm)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`prv-ctrl prv-focus inline-flex items-center justify-center border font-semibold whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}
      {...rest}
    >
      {loading && <PrimeSpinner size={13} />}
      {children}
    </button>
  );
}

export interface SplitButtonItem {
  id: string;
  label: string;
  meta?: string;
  onClick: () => void;
}

export function PrimeSplitButton({
  label,
  icon,
  onPrimaryClick,
  items,
  menuLabel = "More actions",
}: {
  label: string;
  icon?: React.ReactNode;
  onPrimaryClick: () => void;
  items: SplitButtonItem[];
  menuLabel?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [hoverLeft, setHoverLeft] = React.useState(false);
  const [hoverRight, setHoverRight] = React.useState(false);

  return (
    <div className="relative inline-flex">
      <div
        style={{
          borderRadius: "var(--prv-radius-sm)",
          boxShadow: "var(--prv-shadow-xs)",
        }}
        className="inline-flex overflow-hidden"
      >
        <button
          type="button"
          onClick={onPrimaryClick}
          onMouseEnter={() => setHoverLeft(true)}
          onMouseLeave={() => setHoverLeft(false)}
          style={{
            backgroundColor: hoverLeft ? "var(--prv-primary-hover)" : "var(--prv-primary)",
            color: "var(--prv-ink-on-primary)",
          }}
          className="prv-ctrl prv-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-xs font-semibold whitespace-nowrap"
        >
          {icon}
          <span>{label}</span>
        </button>
        <button
          type="button"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((o) => !o)}
          onMouseEnter={() => setHoverRight(true)}
          onMouseLeave={() => setHoverRight(false)}
          style={{
            backgroundColor: hoverRight ? "var(--prv-primary-hover)" : "var(--prv-primary)",
            color: "var(--prv-ink-on-primary)",
            borderColor: "var(--prv-primary-active)",
          }}
          className="prv-ctrl prv-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center border-l"
        >
          <ChevronDown size={14} />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          style={{
            backgroundColor: "var(--prv-bg-popover)",
            borderColor: "var(--prv-border-strong)",
            borderRadius: "var(--prv-radius-md)",
            boxShadow: "var(--prv-shadow-popover)",
          }}
          className="prv-menu-in absolute top-full right-0 z-30 mt-1.5 w-48 max-w-[calc(100vw-2rem)] border p-1"
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => {
                item.onClick();
                setOpen(false);
              }}
              style={{
                color: "var(--prv-ink)",
                borderRadius: "var(--prv-radius-xs)",
              }}
              className="prv-ctrl prv-focus flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs font-medium hover:bg-[var(--prv-bg-hover)]"
            >
              <span className="truncate">{item.label}</span>
              {item.meta && (
                <span
                  style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink-muted)" }}
                  className="text-[10.5px]"
                >
                  {item.meta}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export interface TreeSelectNode {
  key: string;
  label: string;
  count?: number;
  children?: TreeSelectNode[];
}

export function PrimeTreeSelect({
  nodes,
  value,
  onChange,
  placeholder,
  clearLabel = "Clear",
}: {
  nodes: TreeSelectNode[];
  value: string | null;
  onChange: (key: string | null) => void;
  placeholder: string;
  clearLabel?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const n of nodes) initial[n.key] = true;
    return initial;
  });

  const findLabel = (list: TreeSelectNode[], target: string | null): string | null => {
    if (!target) return null;
    for (const n of list) {
      if (n.key === target) return n.label;
      if (n.children) {
        const sub = findLabel(n.children, target);
        if (sub) return sub;
      }
    }
    return null;
  };

  const selectedLabel = findLabel(nodes, value);

  const toggleExpand = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderNodes = (list: TreeSelectNode[], depth = 0) =>
    list.map((node) => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isExpanded = Boolean(expanded[node.key]);
      const isSelected = value === node.key;

      return (
        <div key={node.key}>
          <div
            style={{
              paddingLeft: `${depth * 14 + 6}px`,
              backgroundColor: isSelected ? "var(--prv-primary-soft)" : "transparent",
              color: isSelected ? "var(--prv-primary-ink)" : "var(--prv-ink)",
              borderRadius: "var(--prv-radius-xs)",
            }}
            className="prv-ctrl flex items-center justify-between gap-1.5 py-1.5 pr-2 text-xs hover:bg-[var(--prv-bg-hover)]"
          >
            <div className="flex min-w-0 flex-1 items-center gap-1">
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={isExpanded ? `Collapse ${node.label}` : `Expand ${node.label}`}
                  onClick={() => toggleExpand(node.key)}
                  style={{ color: "var(--prv-ink-muted)" }}
                  className="prv-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded"
                >
                  {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
              ) : (
                <span className="inline-block h-5 w-5 shrink-0" />
              )}
              <button
                type="button"
                onClick={() => {
                  onChange(node.key);
                  setOpen(false);
                }}
                className="prv-focus flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 truncate text-left font-medium"
              >
                {isSelected && <Check size={12} className="shrink-0" />}
                <span className="truncate">{node.label}</span>
              </button>
            </div>
            {node.count !== undefined && (
              <span
                style={{
                  backgroundColor: "var(--prv-bg-muted)",
                  color: "var(--prv-ink-muted)",
                  fontFamily: "var(--prv-font-mono)",
                  borderRadius: "var(--prv-radius-xs)",
                }}
                className="prv-tabular shrink-0 px-1.5 py-0.5 text-[10px] font-semibold"
              >
                {node.count}
              </span>
            )}
          </div>
          {hasChildren && isExpanded && node.children && renderNodes(node.children, depth + 1)}
        </div>
      );
    });

  return (
    <div className="relative min-w-0">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="tree"
          onClick={() => setOpen((o) => !o)}
          style={{
            backgroundColor: "var(--prv-bg-card)",
            borderColor: open ? "var(--prv-ring)" : "var(--prv-input)",
            color: selectedLabel ? "var(--prv-ink)" : "var(--prv-ink-muted)",
            borderRadius: "var(--prv-radius-sm)",
            boxShadow: open ? "var(--prv-shadow-focus)" : "var(--prv-shadow-xs)",
          }}
          className="prv-ctrl prv-focus inline-flex h-8 w-full min-w-[180px] cursor-pointer items-center justify-between gap-2 border px-2.5 text-xs font-medium"
        >
          <span className="flex min-w-0 items-center gap-1.5 truncate">
            <FolderTree
              size={13}
              style={{ color: "var(--prv-primary-ink)" }}
              className="shrink-0"
            />
            <span className="truncate">{selectedLabel ?? placeholder}</span>
          </span>
          <ChevronDown size={13} style={{ color: "var(--prv-ink-muted)" }} className="shrink-0" />
        </button>

        {value && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => onChange(null)}
            style={{
              backgroundColor: "var(--prv-bg-muted)",
              color: "var(--prv-ink-muted)",
              borderColor: "var(--prv-border)",
              borderRadius: "var(--prv-radius-sm)",
            }}
            className="prv-ctrl prv-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {open && (
        <div
          role="tree"
          style={{
            backgroundColor: "var(--prv-bg-popover)",
            borderColor: "var(--prv-border-strong)",
            borderRadius: "var(--prv-radius-md)",
            boxShadow: "var(--prv-shadow-popover)",
          }}
          className="prv-menu-in absolute top-full left-0 z-30 mt-1.5 w-64 max-w-[calc(100vw-2rem)] border p-1.5"
        >
          {renderNodes(nodes)}
        </div>
      )}
    </div>
  );
}

export type PrimeSeverity = "success" | "info" | "warn" | "danger" | "secondary" | "contrast";

export function PrimeTag({
  severity = "secondary",
  children,
  className = "",
}: {
  severity?: PrimeSeverity;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<PrimeSeverity, React.CSSProperties> = {
    success: {
      backgroundColor: "var(--prv-success-soft)",
      color: "var(--prv-success-ink)",
      borderColor: "var(--prv-success-border)",
    },
    info: {
      backgroundColor: "var(--prv-info-soft)",
      color: "var(--prv-info-ink)",
      borderColor: "var(--prv-info-border)",
    },
    warn: {
      backgroundColor: "var(--prv-warning-soft)",
      color: "var(--prv-warning-ink)",
      borderColor: "var(--prv-warning-border)",
    },
    danger: {
      backgroundColor: "var(--prv-danger-soft)",
      color: "var(--prv-danger-ink)",
      borderColor: "var(--prv-danger-border)",
    },
    secondary: {
      backgroundColor: "var(--prv-bg-muted)",
      color: "var(--prv-ink-secondary)",
      borderColor: "var(--prv-border)",
    },
    contrast: {
      backgroundColor: "var(--prv-contrast)",
      color: "var(--prv-ink-on-contrast)",
      borderColor: "var(--prv-contrast)",
    },
  };

  return (
    <span
      style={{
        fontFamily: "var(--prv-font-mono)",
        borderRadius: "var(--prv-radius-xs)",
        ...styles[severity],
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function PrimeCard({
  title,
  subtitle,
  action,
  className = "",
  children,
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--prv-bg-card)",
        borderColor: "var(--prv-border)",
        borderRadius: "var(--prv-radius-lg)",
        boxShadow: "var(--prv-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          style={{ borderColor: "var(--prv-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3
                style={{ color: "var(--prv-ink)" }}
                className="truncate text-[15px] font-semibold"
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--prv-ink-muted)" }} className="mt-0.5 truncate text-xs">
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

export interface PrimeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function PrimeInput({ label, hint, error, id, className = "", ...rest }: PrimeInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--prv-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--prv-bg-card)",
          color: "var(--prv-ink)",
          borderColor: error ? "var(--prv-danger)" : "var(--prv-input)",
          borderRadius: "var(--prv-radius-sm)",
        }}
        className={`prv-ctrl prv-focus w-full border px-3 py-2 text-[13px] ${
          error ? "prv-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--prv-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--prv-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function PrimeSwitch({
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
        <div style={{ color: "var(--prv-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--prv-ink-muted)" }} className="mt-0.5 text-xs">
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
          backgroundColor: checked ? "var(--prv-primary)" : "var(--prv-bg-muted)",
          borderColor: checked ? "var(--prv-primary)" : "var(--prv-border-strong)",
          borderRadius: "var(--prv-radius-pill)",
        }}
        className="prv-ctrl prv-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--prv-ink-on-primary)" : "var(--prv-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="prv-ctrl block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function PrimeTabs<T extends string>({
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
        backgroundColor: "var(--prv-bg-muted)",
        borderColor: "var(--prv-border)",
        borderRadius: "var(--prv-radius-sm)",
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
              backgroundColor: active ? "var(--prv-bg-card)" : "transparent",
              color: active ? "var(--prv-primary-ink)" : "var(--prv-ink-muted)",
              borderRadius: "var(--prv-radius-xs)",
              boxShadow: active ? "var(--prv-shadow-xs)" : "none",
            }}
            className="prv-ctrl prv-focus cursor-pointer px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function PrimeMessage({
  severity = "info",
  title,
  children,
}: {
  severity?: "info" | "success" | "warn" | "danger";
  title?: string;
  children: React.ReactNode;
}) {
  const palette = {
    info: {
      bg: "var(--prv-info-soft)",
      border: "var(--prv-info-border)",
      ink: "var(--prv-info-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--prv-success-soft)",
      border: "var(--prv-success-border)",
      ink: "var(--prv-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    warn: {
      bg: "var(--prv-warning-soft)",
      border: "var(--prv-warning-border)",
      ink: "var(--prv-warning-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--prv-danger-soft)",
      border: "var(--prv-danger-border)",
      ink: "var(--prv-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[severity];

  return (
    <div
      role={severity === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
        borderRadius: "var(--prv-radius-md)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5 text-xs leading-relaxed"
    >
      {palette.icon}
      <div className="min-w-0 space-y-0.5">
        {title && <div className="font-semibold">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export const SAMPLE_ORG_TREE: TreeSelectNode[] = [
  {
    key: "platform",
    label: "Platform Core",
    count: 14,
    children: [
      { key: "platform/tokens", label: "Design Tokens", count: 6 },
      { key: "platform/datatable", label: "DataTable Engine", count: 8 },
    ],
  },
  {
    key: "operations",
    label: "Supply Operations",
    count: 9,
    children: [
      { key: "operations/warehouse", label: "Warehouse Sync", count: 5 },
      { key: "operations/billing", label: "Ledger & Billing", count: 4 },
    ],
  },
];

export default function PrimeVuePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedNode, setSelectedNode] = React.useState<string | null>("platform/datatable");
  const [lastEvent, setLastEvent] = React.useState<string>(
    isZh ? "就绪 · 点击 SplitButton 或 TreeSelect 测试" : "Ready · Test SplitButton or TreeSelect"
  );
  const [presetName, setPresetName] = React.useState("AuraEmerald");
  const [cssLayer, setCssLayer] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);

  const presetError =
    presetName.trim().length < 3
      ? isZh
        ? "主题预设名称需不少于 3 个字符。"
        : "Preset identifier must be at least 3 characters."
      : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <div
          style={{
            backgroundColor: "var(--prv-bg-card)",
            borderColor: "var(--prv-border)",
            borderRadius: "var(--prv-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AuraGridMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-primary-ink)" }}
                className="text-[11px] font-semibold uppercase"
              >
                AURAGRID ENTERPRISE · PRIMEVUE 4 · MIT
              </div>
              <h1 className="truncate text-lg font-bold tracking-[-0.02em] sm:text-xl">
                {isZh ? "PrimeVue v4 Aura 原语实验室" : "PrimeVue v4 Aura Primitives Lab"}
              </h1>
            </div>
          </div>

          <PrimeSplitButton
            label={isZh ? "导出 CSV" : "Export CSV"}
            icon={<Download size={13} />}
            onPrimaryClick={() =>
              setLastEvent(isZh ? "主触发：导出 CSV 报表" : "Primary: Exported CSV report")
            }
            menuLabel={isZh ? "更多导出格式" : "More export formats"}
            items={[
              {
                id: "json",
                label: isZh ? "导出 JSON 令牌" : "Export JSON",
                meta: ".json",
                onClick: () =>
                  setLastEvent(isZh ? "下拉选项：导出 JSON 令牌" : "Dropdown: Exported JSON"),
              },
              {
                id: "pt",
                label: isZh ? "复制 Pass-Through 配置" : "Copy pt Preset",
                meta: "pt.root",
                onClick: () =>
                  setLastEvent(isZh ? "下拉选项：已复制 pt 覆写" : "Dropdown: Copied pt preset"),
              },
            ]}
          />
        </div>

        {/* Buttons, SplitButton & TreeSelect */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <PrimeCard
            title={isZh ? "Aura 祖母绿按钮与 Severity 标签" : "Aura Buttons & Severity Tags"}
            subtitle={
              isZh
                ? "祖母绿主色（#047857 亮色 / #34D399 暗色）与六态 Severity 语义标签"
                : "Aura Emerald (#047857 Light / #34D399 Dark) paired with six Severity tags"
            }
          >
            <div className="space-y-4 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <PrimeButton variant="primary" size="sm">
                  {isZh ? "祖母绿主按钮" : "Primary"}
                </PrimeButton>
                <PrimeButton variant="secondary" size="sm">
                  {isZh ? "次级" : "Secondary"}
                </PrimeButton>
                <PrimeButton variant="outlined" size="sm">
                  {isZh ? "描边" : "Outlined"}
                </PrimeButton>
                <PrimeButton variant="text" size="sm">
                  {isZh ? "文本键" : "Text"}
                </PrimeButton>
                <PrimeButton variant="contrast" size="sm">
                  {isZh ? "反相高对比" : "Contrast"}
                </PrimeButton>
                <PrimeButton variant="danger" size="sm">
                  {isZh ? "危险删除" : "Danger"}
                </PrimeButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <PrimeTag severity="success">INSTOCK</PrimeTag>
                <PrimeTag severity="info">AURA v4</PrimeTag>
                <PrimeTag severity="warn">LOWSTOCK</PrimeTag>
                <PrimeTag severity="danger">OUTOFSTOCK</PrimeTag>
                <PrimeTag severity="secondary">ZINC / SLATE</PrimeTag>
                <PrimeTag severity="contrast">MIT</PrimeTag>
              </div>
              <PrimeMessage severity="success" title={isZh ? "最近交互事件" : "Latest Interaction"}>
                {lastEvent}
              </PrimeMessage>
            </div>
          </PrimeCard>

          <PrimeCard
            title={isZh ? "TreeSelect 层级选择器与表单校验" : "TreeSelect & Validated Controls"}
            action={
              <PrimeButton variant="outlined" size="xs" onClick={() => setShowSkeleton((s) => !s)}>
                <SlidersHorizontal size={12} />
                <span>
                  {showSkeleton ? (isZh ? "显示控件" : "Live") : isZh ? "骨架屏" : "Skeleton"}
                </span>
              </PrimeButton>
            }
          >
            <div className="space-y-4 p-4">
              {showSkeleton ? (
                <div className="space-y-2.5">
                  <PrimeSkeleton className="h-4 w-40" />
                  <PrimeSkeleton className="h-9 w-full" />
                  <PrimeSkeleton className="h-12 w-full" />
                </div>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <div style={{ color: "var(--prv-ink)" }} className="text-xs font-semibold">
                      {isZh ? "TreeSelect 组织目录节点" : "TreeSelect Department Node"}
                    </div>
                    <PrimeTreeSelect
                      nodes={SAMPLE_ORG_TREE}
                      value={selectedNode}
                      onChange={(k) => {
                        setSelectedNode(k);
                        setLastEvent(
                          k
                            ? isZh
                              ? `TreeSelect 选中节点：${k}`
                              : `TreeSelect selected: ${k}`
                            : isZh
                              ? "已清空树节点筛选"
                              : "Cleared TreeSelect filter"
                        );
                      }}
                      placeholder={isZh ? "选择组织节点..." : "Select hierarchy node..."}
                      clearLabel={isZh ? "清除节点" : "Clear node"}
                    />
                  </div>
                  <PrimeInput
                    label={isZh ? "Aura 预设名称" : "Aura Preset Identifier"}
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    error={presetError}
                    hint={
                      isZh
                        ? "通过 definePreset(Aura, ...) 派生语义变量"
                        : "Derived via definePreset(Aura, ...)"
                    }
                  />
                  <PrimeSwitch
                    checked={cssLayer}
                    onChange={setCssLayer}
                    label={
                      isZh
                        ? "启用 CSS @layer primevue 优先级隔离"
                        : "Enable CSS @layer primevue Isolation"
                    }
                  />
                </>
              )}
            </div>
          </PrimeCard>
        </div>
      </div>
    </div>
  );
}
