import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  Info,
  Layers,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Sliders,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

export type CarbonLocale = "zh" | "en";

/**
 * Clean-room 2x Grid geometric architectural mark (zero proprietary IBM logos).
 * Built strictly on orthogonal 16x16 / 2x Grid proportions.
 */
export function CarbonGridMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 10H22M10 2V22" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13" y="13" width="6" height="6" fill="var(--cbn-blue-60)" />
      <rect x="5" y="5" width="2.5" height="2.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Calibrated IBM Carbon 1.5px Geometric UI Icon wrapper.
 * - sm (16px): inline actions, buttons, table cells (1.5px stroke)
 * - md (20px): 48px UI shell header, side rail (1.5px stroke)
 * - lg (24px): section headers, empty states (1.5px stroke)
 * - xl (32px): feature tiles, architecture specs (1.4px stroke)
 */
export type CarbonIconSize = "sm" | "md" | "lg" | "xl";

const CARBON_ICON_SIZES: Record<CarbonIconSize, { px: number; stroke: number }> = {
  sm: { px: 16, stroke: 1.5 },
  md: { px: 20, stroke: 1.5 },
  lg: { px: 24, stroke: 1.5 },
  xl: { px: 32, stroke: 1.4 },
};

export function CarbonIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CarbonIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CARBON_ICON_SIZES[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * IBM Carbon Loading Spinner (690ms linear Blue 60 arc).
 */
export function CarbonSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const dims =
    size === "lg"
      ? { width: 32, height: 32, borderWidth: 3 }
      : size === "md"
        ? { width: 22, height: 22, borderWidth: 2.5 }
        : { width: 14, height: 14, borderWidth: 2 };
  return (
    <span
      role="status"
      aria-label={label}
      style={dims}
      className={`cbn-spinner shrink-0 ${className}`}
    />
  );
}

/**
 * IBM Carbon 0px Sharp Skeleton Placeholder.
 */
export function CarbonSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`cbn-skeleton ${className}`} />;
}

/**
 * Authentic IBM Carbon 0px Sharp Button.
 * Supports Carbon's signature asymmetric layout (left-aligned label + right-anchored icon) and loading state.
 */
export interface CarbonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  trailingIcon?: React.ReactNode;
  asymmetric?: boolean;
  loading?: boolean;
}

export function CarbonButton({
  variant = "primary",
  size = "md",
  trailingIcon,
  asymmetric = false,
  loading = false,
  disabled,
  className = "",
  children,
  style,
  ...props
}: CarbonButtonProps) {
  const sizeClass =
    size === "sm" ? "h-8 px-3 text-xs" : size === "lg" ? "h-12 px-4 text-sm" : "h-10 px-4 text-sm";

  const variantClasses: Record<NonNullable<CarbonButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--cbn-blue-60)] text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-blue-60-hover)] active:bg-[var(--cbn-blue-70)]",
    secondary:
      "bg-[var(--cbn-btn-secondary)] text-[var(--cbn-btn-secondary-ink)] hover:bg-[var(--cbn-btn-secondary-hover)]",
    tertiary:
      "border border-[var(--cbn-blue-60)] bg-transparent text-[var(--cbn-link)] hover:bg-[var(--cbn-blue-60)] hover:text-[var(--cbn-ink-on-color)]",
    ghost: "bg-transparent text-[var(--cbn-link)] hover:bg-[var(--cbn-layer-hover-01)]",
    danger:
      "bg-[var(--cbn-btn-danger)] text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-btn-danger-hover)]",
  };

  const hasHidden = /\bhidden\b/.test(className);
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--cbn-font-sans)",
        borderRadius: "0px",
        ...style,
      }}
      className={[
        hasHidden ? "items-center" : "inline-flex items-center",
        asymmetric ? "justify-between gap-6" : "justify-center gap-2.5",
        "cbn-btn-motion cbn-focus select-none whitespace-nowrap font-normal cursor-pointer disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        variantClasses[variant],
        className,
      ].join(" ")}
      {...props}
    >
      <span>{children}</span>
      {loading ? (
        <CarbonSpinner
          size="sm"
          className={
            variant === "primary" || variant === "secondary" || variant === "danger"
              ? "!border-white/30 !border-t-white"
              : ""
          }
        />
      ) : trailingIcon ? (
        <span className="shrink-0">{trailingIcon}</span>
      ) : null}
    </button>
  );
}

/**
 * IBM Carbon Operational Status Tag (one of the few pill-shaped semantic elements in Carbon).
 */
export type CarbonTagTone =
  | "blue"
  | "green"
  | "red"
  | "yellow"
  | "purple"
  | "teal"
  | "cyan"
  | "magenta"
  | "gray"
  | "high-contrast";

const CARBON_TAG_STYLES: Record<CarbonTagTone, { bg: string; fg: string }> = {
  blue: { bg: "var(--cbn-tag-blue-bg)", fg: "var(--cbn-tag-blue-ink)" },
  green: { bg: "var(--cbn-tag-green-bg)", fg: "var(--cbn-tag-green-ink)" },
  red: { bg: "var(--cbn-tag-red-bg)", fg: "var(--cbn-tag-red-ink)" },
  yellow: { bg: "var(--cbn-tag-yellow-bg)", fg: "var(--cbn-tag-yellow-ink)" },
  purple: { bg: "var(--cbn-tag-purple-bg)", fg: "var(--cbn-tag-purple-ink)" },
  teal: { bg: "var(--cbn-tag-teal-bg)", fg: "var(--cbn-tag-teal-ink)" },
  cyan: { bg: "var(--cbn-tag-cyan-bg)", fg: "var(--cbn-tag-cyan-ink)" },
  magenta: { bg: "var(--cbn-tag-magenta-bg)", fg: "var(--cbn-tag-magenta-ink)" },
  gray: { bg: "var(--cbn-tag-gray-bg)", fg: "var(--cbn-tag-gray-ink)" },
  "high-contrast": { bg: "var(--cbn-tag-hc-bg)", fg: "var(--cbn-tag-hc-ink)" },
};

export function CarbonTag({
  tone = "gray",
  size = "sm",
  icon,
  children,
}: {
  tone?: CarbonTagTone;
  size?: "sm" | "md";
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const colors = CARBON_TAG_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        fontFamily: "var(--cbn-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-normal ${
        size === "md" ? "h-6 px-2.5 text-xs" : "h-5 px-2 text-[11px]"
      }`}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}

/**
 * Authentic Carbon for AI interactive `AILabel` Badge + Explainability Popover.
 * Click to inspect model provenance, grounded confidence, data sources, and deterministic revert action.
 */
export interface CarbonAiExplainability {
  model: string;
  confidence: number;
  summary: string;
  sources: string[];
  updatedAt?: string;
}

export function CarbonAiLabel({
  meta,
  locale = "zh",
  align = "right",
  defaultOpen = false,
  reverted = false,
  onToggleRevert,
}: {
  meta: CarbonAiExplainability;
  locale?: CarbonLocale;
  align?: "left" | "right";
  defaultOpen?: boolean;
  reverted?: boolean;
  onToggleRevert?: () => void;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const isZh = locale === "zh";

  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-label={
          isZh
            ? "查看 Carbon for AI AILabel 可解释性详情"
            : "Inspect Carbon for AI AILabel explainability"
        }
        onClick={() => setOpen((v) => !v)}
        style={{ fontFamily: "var(--cbn-font-mono)" }}
        className={`cbn-ai-label-btn cbn-focus inline-flex h-6 min-w-6 cursor-pointer items-center justify-center px-1.5 text-[11px] font-semibold tracking-wider ${
          open
            ? "!bg-[var(--cbn-blue-60)] !text-[var(--cbn-ink-on-color)] !border-[var(--cbn-blue-60)]"
            : ""
        }`}
      >
        AI
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={isZh ? "AI 可解释性面板" : "AI Explainability Panel"}
          style={{
            backgroundColor: "var(--cbn-ai-popover-bg)",
            boxShadow: "var(--cbn-ai-popover-shadow)",
            borderRadius: "0px",
          }}
          className={`cbn-popover-enter absolute top-8 z-30 w-[268px] max-w-[calc(100vw-3rem)] p-4 text-left sm:w-[300px] ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="flex items-start justify-between gap-2 border-b border-[var(--cbn-border-subtle)] pb-2.5">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-[10px] font-semibold tracking-widest uppercase text-[var(--cbn-link)]"
              >
                {isZh ? "AI 解释说明 · EXPLAINABILITY" : "AI EXPLAINED · PROVENANCE"}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="text-2xl font-light tabular-nums text-[var(--cbn-ink)]"
                >
                  {meta.confidence}%
                </span>
                <span className="text-xs text-[var(--cbn-ink-secondary)]">
                  {isZh ? "证据置信度" : "Grounded confidence"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isZh ? "关闭解释面板" : "Close explainability panel"}
              className="cbn-focus p-1 text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)] hover:text-[var(--cbn-ink)]"
            >
              <CarbonIcon icon={X} size="sm" />
            </button>
          </div>

          <div className="mt-3 space-y-3 text-xs">
            <p className="leading-relaxed text-[var(--cbn-ink-secondary)]">{meta.summary}</p>

            {/* Confidence bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[var(--cbn-ink-helper)]">
                  {isZh ? "推理模型" : "Foundation model"}
                </span>
                <span
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="font-medium text-[var(--cbn-ink)]"
                >
                  {meta.model}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[var(--cbn-layer-accent-01)]">
                <div
                  style={{ width: `${meta.confidence}%`, backgroundColor: "var(--cbn-blue-60)" }}
                  className="h-full"
                />
              </div>
            </div>

            {/* Grounded Sources */}
            <div className="space-y-1.5 border-t border-[var(--cbn-border-subtle)] pt-2.5">
              <div className="text-[11px] font-semibold text-[var(--cbn-ink)]">
                {isZh ? "引用来源与治理审计" : "Grounded sources & governance"}
              </div>
              <ul className="space-y-1">
                {meta.sources.map((src) => (
                  <li
                    key={src}
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="flex items-center gap-1.5 truncate text-[11px] text-[var(--cbn-ink-secondary)]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-[var(--cbn-blue-50)]" />
                    <span className="truncate">{src}</span>
                  </li>
                ))}
              </ul>
            </div>

            {onToggleRevert ? (
              <div className="flex items-center justify-between gap-2 border-t border-[var(--cbn-border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={onToggleRevert}
                  className="cbn-btn-motion cbn-focus inline-flex h-8 items-center gap-1.5 bg-[var(--cbn-layer-01)] px-2.5 text-xs text-[var(--cbn-ink)] hover:bg-[var(--cbn-layer-hover-01)]"
                >
                  <CarbonIcon icon={RotateCcw} size="sm" />
                  <span>
                    {reverted
                      ? isZh
                        ? "恢复 AI 建议"
                        : "Restore AI view"
                      : isZh
                        ? "回退至人工基线"
                        : "Revert to manual"}
                  </span>
                </button>
                {meta.updatedAt ? (
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-[10px] text-[var(--cbn-ink-helper)]"
                  >
                    {meta.updatedAt}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Carbon for AI Container Surface: blue shimmer gradient border + bottom aura wash + AILabel.
 */
export function CarbonAiSurface({
  title,
  eyebrow,
  meta,
  locale = "zh",
  reverted = false,
  onToggleRevert,
  defaultPopoverOpen = false,
  className = "",
  children,
}: {
  title: string;
  eyebrow?: string;
  meta: CarbonAiExplainability;
  locale?: CarbonLocale;
  reverted?: boolean;
  onToggleRevert?: () => void;
  defaultPopoverOpen?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${
        reverted
          ? "border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]"
          : "cbn-ai-surface"
      } p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {eyebrow ? (
            <div
              style={{ fontFamily: "var(--cbn-font-mono)" }}
              className="text-[11px] font-medium tracking-wider uppercase text-[var(--cbn-link)]"
            >
              {eyebrow}
            </div>
          ) : null}
          <h4 className="mt-0.5 text-base font-semibold text-[var(--cbn-ink)]">{title}</h4>
        </div>
        <CarbonAiLabel
          meta={meta}
          locale={locale}
          defaultOpen={defaultPopoverOpen}
          reverted={reverted}
          onToggleRevert={onToggleRevert}
        />
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/**
 * IBM Carbon Horizontal Pill Toggle with crisp inner check indicator and explicit state label.
 */
export function CarbonToggle({
  checked,
  onChange,
  label,
  onLabel = "On",
  offLabel = "Off",
  size = "md",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  onLabel?: string;
  offLabel?: string;
  size?: "sm" | "md";
}) {
  const isSm = size === "sm";
  return (
    <div className="inline-flex items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ?? (checked ? onLabel : offLabel)}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--cbn-support-success)" : "var(--cbn-border-strong)",
          transition: "background-color var(--cbn-dur-fast-01) var(--cbn-ease-productive-standard)",
        }}
        className={`cbn-focus relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-[3px] ${
          isSm ? "h-4 w-8" : "h-6 w-12"
        }`}
      >
        <span
          style={{
            transition: "transform var(--cbn-dur-fast-01) var(--cbn-ease-productive-standard)",
          }}
          className={`flex items-center justify-center rounded-full bg-[var(--cbn-ink-on-color)] text-[var(--cbn-support-success)] ${
            isSm
              ? `h-2.5 w-2.5 ${checked ? "translate-x-4" : "translate-x-0"}`
              : `h-[18px] w-[18px] ${checked ? "translate-x-6" : "translate-x-0"}`
          }`}
        >
          {checked && !isSm ? <Check size={11} strokeWidth={2.5} /> : null}
        </span>
      </button>
      {label ? (
        <span className="text-xs text-[var(--cbn-ink)]">
          {label}{" "}
          <span
            style={{ fontFamily: "var(--cbn-font-mono)" }}
            className="text-[var(--cbn-ink-helper)]"
          >
            ({checked ? onLabel : offLabel})
          </span>
        </span>
      ) : (
        <span className="text-xs text-[var(--cbn-ink-secondary)]">
          {checked ? onLabel : offLabel}
        </span>
      )}
    </div>
  );
}

/**
 * IBM Carbon Sharp 0px Tabs with 2px IBM Blue 60 active border indicator.
 */
export function CarbonTabs<T extends string>({
  items,
  value,
  onChange,
  variant = "line",
}: {
  items: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (val: T) => void;
  variant?: "line" | "contained";
}) {
  return (
    <div
      role="tablist"
      className="flex max-w-full overflow-x-auto border-b border-[var(--cbn-border-subtle)]"
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={{
              fontFamily: "var(--cbn-font-sans)",
              borderRadius: "0px",
              transition:
                "background-color var(--cbn-dur-fast-02) var(--cbn-ease-productive-standard), color var(--cbn-dur-fast-02) var(--cbn-ease-productive-standard)",
            }}
            className={[
              "cbn-focus relative shrink-0 cursor-pointer whitespace-nowrap px-4 py-2.5 text-sm",
              variant === "contained"
                ? active
                  ? "bg-[var(--cbn-layer-02)] font-semibold text-[var(--cbn-ink)] border-t-2 border-t-[var(--cbn-blue-60)]"
                  : "bg-[var(--cbn-layer-01)] text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)]"
                : active
                  ? "font-semibold text-[var(--cbn-ink)] border-b-2 border-b-[var(--cbn-blue-60)]"
                  : "text-[var(--cbn-ink-secondary)] border-b-2 border-b-transparent hover:border-b-[var(--cbn-border-strong)] hover:text-[var(--cbn-ink)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="ml-2 text-xs tabular-nums text-[var(--cbn-ink-helper)]"
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * IBM Carbon Inline Notification: 0px sharp corners, 3px left status bar, high-contrast semantics.
 */
export function CarbonNotification({
  kind = "info",
  title,
  subtitle,
  onClose,
}: {
  kind?: "info" | "success" | "warning" | "error";
  title: string;
  subtitle: string;
  onClose?: () => void;
}) {
  const map = {
    info: {
      bg: "var(--cbn-support-info-bg)",
      bar: "var(--cbn-support-info)",
      icon: Info,
    },
    success: {
      bg: "var(--cbn-support-success-bg)",
      bar: "var(--cbn-support-success)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--cbn-support-warning-bg)",
      bar: "var(--cbn-support-warning)",
      icon: AlertTriangle,
    },
    error: {
      bg: "var(--cbn-support-error-bg)",
      bar: "var(--cbn-support-error)",
      icon: AlertCircle,
    },
  }[kind];

  const StatusIcon = map.icon;

  return (
    <div
      role="status"
      style={{
        backgroundColor: map.bg,
        borderLeft: `3px solid ${map.bar}`,
        borderTop: "1px solid var(--cbn-border-subtle)",
        borderRight: "1px solid var(--cbn-border-subtle)",
        borderBottom: "1px solid var(--cbn-border-subtle)",
        borderRadius: "0px",
      }}
      className="flex items-start justify-between gap-3 px-4 py-3 text-sm"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span style={{ color: map.bar }} className="mt-0.5 shrink-0">
          <CarbonIcon icon={StatusIcon} size="md" />
        </span>
        <div className="min-w-0 text-xs leading-relaxed sm:text-sm">
          <span className="font-semibold text-[var(--cbn-ink)]">{title}</span>{" "}
          <span className="text-[var(--cbn-ink-secondary)]">{subtitle}</span>
        </div>
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="cbn-focus shrink-0 cursor-pointer p-1 text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)] hover:text-[var(--cbn-ink)]"
        >
          <CarbonIcon icon={X} size="sm" />
        </button>
      ) : null}
    </div>
  );
}

/**
 * IBM Carbon Bottom-Bordered 0px Input Field with accessible validation states.
 */
export function CarbonInput({
  id,
  label,
  helperText,
  errorText,
  layer = "01",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  helperText?: string;
  errorText?: string;
  layer?: "01" | "02";
}) {
  const errId = errorText ? `${id}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-normal tracking-wide text-[var(--cbn-ink-secondary)]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(errorText) || undefined}
        aria-describedby={errId}
        style={{
          backgroundColor: layer === "01" ? "var(--cbn-field-01)" : "var(--cbn-field-02)",
          borderBottomColor: errorText ? "var(--cbn-support-error)" : "var(--cbn-border-strong)",
          borderBottomWidth: errorText ? "2px" : "1px",
          borderRadius: "0px",
          fontFamily: "var(--cbn-font-sans)",
        }}
        className="cbn-focus h-10 w-full border-0 border-b px-4 text-sm text-[var(--cbn-ink)] placeholder:text-[var(--cbn-ink-placeholder)] disabled:cursor-not-allowed disabled:opacity-45"
        {...props}
      />
      {errorText ? (
        <p id={errId} role="alert" className="text-xs text-[var(--cbn-support-error)]">
          {errorText}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[var(--cbn-ink-helper)]">{helperText}</p>
      ) : null}
    </div>
  );
}

/* ============================================================================
 * Interactive IBM Carbon Primitives Lab (Default Scene Export)
 * ============================================================================ */

const LAYERS_META = [
  {
    id: "canvas",
    token: "--cbn-bg",
    lightHex: "#ffffff (White)",
    darkHex: "#161616 (Gray 100)",
    zhRole:
      "L00 基础画布 — White (#ffffff) / Gray 10 (#f4f4f4) / Gray 90 (#262626) / Gray 100 (#161616)",
    enRole:
      "L00 Canvas — White (#ffffff) / Gray 10 (#f4f4f4) / Gray 90 (#262626) / Gray 100 (#161616)",
  },
  {
    id: "layer-01",
    token: "--cbn-layer-01",
    lightHex: "#f4f4f4 (Gray 10)",
    darkHex: "#262626 (Gray 90)",
    zhRole: "L01 一级表面 — 数据表容器、KPI 瓦片、表单底托",
    enRole: "L01 Primary Layer — Data tables, KPI tiles, field containers",
  },
  {
    id: "layer-02",
    token: "--cbn-layer-02",
    lightHex: "#ffffff (White)",
    darkHex: "#393939 (Gray 80)",
    zhRole: "L02 二级表面 — 展开行详情、嵌套抽屉与标签页内容区",
    enRole: "L02 Nested Layer — Expanded table rows, drawers, contained tabs",
  },
  {
    id: "layer-03",
    token: "--cbn-layer-03",
    lightHex: "#f4f4f4 (Gray 10)",
    darkHex: "#525252 (Gray 70)",
    zhRole:
      "L03 三级表面 — 浅色 White 主题回归 Gray 10 (#f4f4f4) 交替显影，深色继续递增至 Gray 70 (#525252)",
    enRole:
      "L03 Deep Layer — Alternates back to Gray 10 (#f4f4f4) in White theme; steps up to Gray 70 (#525252) in Gray 100",
  },
] as const;

const ICON_GALLERY = [
  { id: "server", labelZh: "集群节点", labelEn: "Cluster Node", icon: Server },
  { id: "database", labelZh: "账本存储", labelEn: "Ledger Store", icon: Database },
  { id: "shield", labelZh: "零信任 IAM", labelEn: "Zero-Trust IAM", icon: ShieldCheck },
  { id: "cpu", labelZh: "算力推理", labelEn: "AI Compute", icon: Cpu },
  { id: "terminal", labelZh: "命令行接口", labelEn: "CLI Runner", icon: Terminal },
  { id: "activity", labelZh: "实时遥测", labelEn: "Live Telemetry", icon: Activity },
  { id: "layers", labelZh: "四层表面", labelEn: "Layer Stack", icon: Layers },
  { id: "sliders", labelZh: "策略编排", labelEn: "Policy Control", icon: Sliders },
] as const;

export default function IbmCarbonPrimitivesDemo({ locale = "zh" }: { locale?: CarbonLocale }) {
  const isZh = locale === "zh";

  // 4-Layer & 4-Theme inspector
  const [activeLayer, setActiveLayer] =
    React.useState<(typeof LAYERS_META)[number]["id"]>("layer-01");
  const [previewTheme, setPreviewTheme] = React.useState<"auto" | "g10" | "g90" | "g100">("auto");

  // Carbon for AI interactive state
  const [aiReverted, setAiReverted] = React.useState(false);

  // Interactive controls state
  const [showFocusDemo, setShowFocusDemo] = React.useState(true);
  const [strictAudit, setStrictAudit] = React.useState(true);
  const [autoFailover, setAutoFailover] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<
    "tokens" | "states" | "notifications" | "boundary"
  >("tokens");
  const [clusterInput, setClusterInput] = React.useState("prod-us-east-04");
  const [showNotice, setShowNotice] = React.useState(true);

  // Iconography spec state
  const [strokeMode, setStrokeMode] = React.useState<"carbon" | "default">("carbon");
  const [iconGridSize, setIconGridSize] = React.useState<CarbonIconSize>("md");

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(true);
  const [raceId, setRaceId] = React.useState(0);

  const replayMotion = () => {
    setRaceRun(false);
    setRaceId((n) => n + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setRaceRun(true));
    });
  };

  const selectedLayerInfo = LAYERS_META.find((l) => l.id === activeLayer) ?? LAYERS_META[1];
  const speedScale = slowMo ? 2.5 : 1;

  const motionTracks = [
    {
      id: "fast-01",
      token: "fast-01 · 70ms",
      track: isZh ? "Productive 按钮 / 勾选" : "Productive · Buttons & Toggles",
      curve: "cubic-bezier(0.2, 0, 0.38, 0.9)",
      ms: 70,
      kind: "productive" as const,
    },
    {
      id: "moderate-01",
      token: "moderate-01 · 150ms",
      track: isZh ? "Productive 行展开 / 浮层" : "Productive · Row Expand & Popover",
      curve: "cubic-bezier(0, 0, 0.38, 0.9)",
      ms: 150,
      kind: "productive" as const,
    },
    {
      id: "moderate-02",
      token: "moderate-02 · 240ms",
      track: isZh ? "Expressive 抽屉 / 通知" : "Expressive · Drawer & System Toast",
      curve: "cubic-bezier(0, 0, 0.3, 1)",
      ms: 240,
      kind: "expressive" as const,
    },
    {
      id: "slow-01",
      token: "slow-01 · 400ms",
      track: isZh ? "Expressive 宏观面板切场" : "Expressive · Large Structural Reveal",
      curve: "cubic-bezier(0.4, 0.14, 0.3, 1)",
      ms: 400,
      kind: "expressive" as const,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--cbn-bg)",
        color: "var(--cbn-ink)",
        fontFamily: "var(--cbn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Carbon Architectural Spec Strip */}
      <div className="border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CarbonGridMark className="h-5 w-5 text-[var(--cbn-ink)]" />
              <span
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-xs tracking-wider uppercase text-[var(--cbn-ink-secondary)]"
              >
                CARBON V11 · 2X GRID · 0PX GEOMETRY
              </span>
              <CarbonTag tone="blue">
                {isZh ? "IBM Blue 60 (#0f62fe)" : "IBM Blue 60 (#0f62fe)"}
              </CarbonTag>
            </div>
            <h1 className="text-2xl font-light tracking-tight text-[var(--cbn-ink)] sm:text-4xl">
              {isZh
                ? "IBM Carbon 企业级原语与 Carbon for AI 实验室"
                : "IBM Carbon Enterprise Primitives & Carbon for AI Lab"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--cbn-ink-secondary)]">
              {isZh
                ? "所有交互控件严格执行 0px 直角与无阴影四层表面体系；交互式探索四大官方主题（White / g10 / g90 / g100）、AILabel 可解释性、边界态与双轨确定性动效。"
                : "Strict 0px sharp geometry and 4-layer shadowless depth. Interactively test all 4 official themes (White / g10 / g90 / g100), AILabel explainability, boundary states, and dual-track motion."}
            </p>
          </div>
          <div
            style={{ fontFamily: "var(--cbn-font-mono)" }}
            className="grid grid-cols-2 gap-px border border-[var(--cbn-border-subtle)] bg-[var(--cbn-border-subtle)] text-xs sm:shrink-0"
          >
            <div className="bg-[var(--cbn-bg)] px-3 py-2">
              <div className="text-[10px] text-[var(--cbn-ink-helper)]">RADIUS</div>
              <div className="font-semibold text-[var(--cbn-ink)]">0px</div>
            </div>
            <div className="bg-[var(--cbn-bg)] px-3 py-2">
              <div className="text-[10px] text-[var(--cbn-ink-helper)]">GRID UNIT</div>
              <div className="font-semibold text-[var(--cbn-ink)]">8px / 16px</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8">
        {/* SECTION 1: 4-Layer Shadowless Surface Matrix + 4 Official Themes */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--cbn-link)]"
              >
                01 / {isZh ? "四大主题与四层表面矩阵" : "4 OFFICIAL THEMES & LAYER MATRIX"}
              </div>
              <h2 className="mt-1 text-xl font-normal text-[var(--cbn-ink)]">
                {isZh
                  ? "用明度阶梯而非投影表达层级（White / g10 / g90 / g100）"
                  : "Express elevation with calibrated tone steps (White / g10 / g90 / g100)"}
              </h2>
            </div>
            <div className="inline-flex border border-[var(--cbn-border-subtle)]">
              {(
                [
                  { id: "auto", label: "White / Auto" },
                  { id: "g10", label: "Gray 10" },
                  { id: "g90", label: "Gray 90" },
                  { id: "g100", label: "Gray 100" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPreviewTheme(t.id)}
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className={`cbn-btn-motion cbn-focus cursor-pointer px-2.5 py-1.5 text-xs ${
                    previewTheme === t.id
                      ? "bg-[var(--cbn-blue-60)] text-[var(--cbn-ink-on-color)]"
                      : "bg-[var(--cbn-layer-01)] text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid gap-6 lg:grid-cols-12 ${
              previewTheme === "g10"
                ? "cbn-theme-g10"
                : previewTheme === "g90"
                  ? "cbn-theme-g90"
                  : previewTheme === "g100"
                    ? "cbn-theme-g100"
                    : ""
            }`}
          >
            {/* Nested Live 4-Layer Visual Stack */}
            <div className="lg:col-span-7">
              <div
                onClick={() => setActiveLayer("canvas")}
                className={`cursor-pointer border p-4 transition-colors ${
                  activeLayer === "canvas"
                    ? "border-[var(--cbn-blue-60)]"
                    : "border-[var(--cbn-border-subtle)]"
                } bg-[var(--cbn-bg)]`}
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="font-medium text-[var(--cbn-ink)]"
                  >
                    Layer 00 · --cbn-bg
                  </span>
                  <CarbonTag tone={activeLayer === "canvas" ? "blue" : "gray"}>
                    {isZh ? "画布" : "Canvas"}
                  </CarbonTag>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveLayer("layer-01");
                  }}
                  className={`cursor-pointer border p-4 transition-colors ${
                    activeLayer === "layer-01"
                      ? "border-[var(--cbn-blue-60)]"
                      : "border-[var(--cbn-border-subtle)]"
                  } bg-[var(--cbn-layer-01)]`}
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className="font-medium text-[var(--cbn-ink)]"
                    >
                      Layer 01 · --cbn-layer-01
                    </span>
                    <CarbonTag tone={activeLayer === "layer-01" ? "blue" : "gray"}>
                      g10 / g90
                    </CarbonTag>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLayer("layer-02");
                    }}
                    className={`cursor-pointer border p-4 transition-colors ${
                      activeLayer === "layer-02"
                        ? "border-[var(--cbn-blue-60)]"
                        : "border-[var(--cbn-border-subtle)]"
                    } bg-[var(--cbn-layer-02)]`}
                  >
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span
                        style={{ fontFamily: "var(--cbn-font-mono)" }}
                        className="font-medium text-[var(--cbn-ink)]"
                      >
                        Layer 02 · --cbn-layer-02
                      </span>
                      <CarbonTag tone={activeLayer === "layer-02" ? "blue" : "gray"}>
                        white / g80
                      </CarbonTag>
                    </div>

                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveLayer("layer-03");
                      }}
                      className={`cursor-pointer border p-4 transition-colors ${
                        activeLayer === "layer-03"
                          ? "border-[var(--cbn-blue-60)]"
                          : "border-[var(--cbn-border-subtle)]"
                      } bg-[var(--cbn-layer-03)]`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span
                          style={{ fontFamily: "var(--cbn-font-mono)" }}
                          className="font-medium text-[var(--cbn-ink)]"
                        >
                          Layer 03 · --cbn-layer-03
                        </span>
                        <CarbonTag tone={activeLayer === "layer-03" ? "blue" : "high-contrast"}>
                          g10 / g70
                        </CarbonTag>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Token Readout Specification Card */}
            <div className="flex flex-col justify-between border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] p-5 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--cbn-border-subtle)] pb-3">
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-sm font-semibold text-[var(--cbn-link)]"
                  >
                    {selectedLayerInfo.token}
                  </span>
                  <span className="text-[11px] uppercase text-[var(--cbn-ink-helper)]">
                    {isZh ? "激活层级" : "ACTIVE LAYER"}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--cbn-ink)]">
                  {isZh ? selectedLayerInfo.zhRole : selectedLayerInfo.enRole}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-3">
                    <div className="text-[10px] uppercase text-[var(--cbn-ink-helper)]">
                      Light (White / g10)
                    </div>
                    <div
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className="mt-1 font-medium text-[var(--cbn-ink)]"
                    >
                      {selectedLayerInfo.lightHex}
                    </div>
                  </div>
                  <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-3">
                    <div className="text-[10px] uppercase text-[var(--cbn-ink-helper)]">
                      Dark (Gray 100)
                    </div>
                    <div
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className="mt-1 font-medium text-[var(--cbn-ink)]"
                    >
                      {selectedLayerInfo.darkHex}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--cbn-border-subtle)] pt-3">
                {LAYERS_META.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className={`cbn-btn-motion cbn-focus cursor-pointer px-2.5 py-1 text-xs ${
                      activeLayer === layer.id
                        ? "bg-[var(--cbn-blue-60)] text-white"
                        : "bg-[var(--cbn-layer-02)] text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)]"
                    }`}
                  >
                    {layer.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Carbon for AI Explainability Widget */}
        <section className="space-y-4">
          <div>
            <div
              style={{ fontFamily: "var(--cbn-font-mono)" }}
              className="text-[11px] uppercase tracking-wider text-[var(--cbn-link)]"
            >
              02 / {isZh ? "CARBON FOR AI 可解释智能控件" : "CARBON FOR AI EXPLAINABILITY"}
            </div>
            <h2 className="mt-1 text-xl font-normal text-[var(--cbn-ink)]">
              {isZh
                ? "微光蓝渐变边界 + 可点击 AILabel 溯源浮层"
                : "Blue gradient shimmer border + clickable AILabel provenance popover"}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CarbonAiSurface
                eyebrow={
                  aiReverted
                    ? isZh
                      ? "人工确定性基线 · MANUAL OVERRIDE"
                      : "MANUAL DETERMINISTIC BASELINE"
                    : isZh
                      ? "AI 容量异常归因 · CARBON FOR AI"
                      : "AI CAPACITY FORECAST · CARBON FOR AI"
                }
                title={
                  aiReverted
                    ? isZh
                      ? "标准静态阈值告警规则（已关闭 AI 推断）"
                      : "Static Threshold Capacity Rule (AI Reverted)"
                    : isZh
                      ? "预测 us-east-04 集群将在 140 分钟后触达内存水位线"
                      : "Cluster us-east-04 projected to breach memory watermark in 140 min"
                }
                locale={locale}
                reverted={aiReverted}
                onToggleRevert={() => setAiReverted((v) => !v)}
                meta={{
                  model: "Granite-3.2-8B-Ops",
                  confidence: 94,
                  summary: isZh
                    ? "结合过去 72 小时 Pod 内存分配斜率与发布记录，识别出批处理队列积压导致 RSS 持续攀升。"
                    : "Correlated 72h pod memory allocation slope with deployment logs to isolate batch queue RSS growth.",
                  sources: [
                    "telemetry://us-east-04/mem-slope",
                    "deploy://sha-9f41c8a (14:20 UTC)",
                    "runbook://oom-mitigation-v4.md",
                  ],
                  updatedAt: "14:42:08 UTC",
                }}
              >
                <p className="text-sm leading-relaxed text-[var(--cbn-ink-secondary)]">
                  {aiReverted
                    ? isZh
                      ? "当前仅依据静态规则：当任意节点 RAM > 85% 持续 10 分钟触发 P2 告警。点击右上角 AI 徽章可随时恢复预测模型。"
                      : "Operating strictly on deterministic static rule: trigger P2 alert when node RAM exceeds 85% for 10m. Click the AILabel to restore predictive mode."
                    : isZh
                      ? "建议将 batch-worker 副本数从 6 水平扩展至 9，并在下一滚动窗口启用内存回收上限。点击右上角「AI」徽章展开完整模型置信度与来源溯源。"
                      : "Recommended scaling batch-worker replicas from 6 to 9 and enabling memory ceiling during next window. Click the AILabel badge to inspect confidence & source citations."}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <CarbonButton
                    variant="primary"
                    size="sm"
                    trailingIcon={<CarbonIcon icon={ArrowRight} size="sm" />}
                  >
                    {isZh ? "预演扩缩容计划" : "Preview scaling plan"}
                  </CarbonButton>
                  <CarbonButton variant="ghost" size="sm" onClick={() => setAiReverted((v) => !v)}>
                    {aiReverted
                      ? isZh
                        ? "重新启用 Carbon for AI"
                        : "Re-enable Carbon for AI"
                      : isZh
                        ? "切换为人工基线"
                        : "Switch to manual baseline"}
                  </CarbonButton>
                </div>
              </CarbonAiSurface>
            </div>

            <div className="space-y-3 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] p-5 lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--cbn-ink)]">
                {isZh ? "Carbon for AI 设计约束" : "Carbon for AI Governance Rules"}
              </div>
              <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[var(--cbn-blue-60)]" />
                  <span>
                    {isZh
                      ? "永远用蓝灰光晕（#4589ff / #78a9ff）而非艳俗紫色渐变标示企业级 AI 区域。"
                      : "Signal enterprise AI with calibrated IBM Blue 40/50 borders & aura washes—never neon purple SaaS sparkles."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[var(--cbn-blue-60)]" />
                  <span>
                    {isZh
                      ? "AILabel 徽章必须可交互：单击即可展开置信度、模型标识、引用文档及回退人工的开关。"
                      : "Every AILabel must be interactive: clicking reveals confidence score, model ID, cited sources, and human revert."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[var(--cbn-blue-60)]" />
                  <span>
                    {isZh
                      ? "回退至人工确定性模式后，微光渐变边界立即退场，恢复常规 Layer 01 静态秩序。"
                      : "When reverted to manual baseline, the gradient border recedes immediately into standard Layer 01 chrome."}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: 0px Sharp Controls, 2px Focus Ring, Inputs & Status Tags */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--cbn-link)]"
              >
                03 /{" "}
                {isZh
                  ? "核心控件、2px 焦点环与边界态"
                  : "0PX CONTROLS, FOCUS RINGS & BOUNDARY STATES"}
              </div>
              <h2 className="mt-1 text-xl font-normal text-[var(--cbn-ink)]">
                {isZh
                  ? "非对称操作按钮、加载骨架与表单校验"
                  : "Asymmetric buttons, loading states & validation"}
              </h2>
            </div>
            <CarbonToggle
              checked={showFocusDemo}
              onChange={setShowFocusDemo}
              size="sm"
              label={isZh ? "常显 2px 焦点环示例" : "Inspect 2px Focus Ring"}
              onLabel={isZh ? "显示" : "On"}
              offLabel={isZh ? "隐藏" : "Off"}
            />
          </div>

          <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]">
            <CarbonTabs
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { value: "tokens", label: isZh ? "按钮与输入字段" : "Buttons & Fields" },
                { value: "boundary", label: isZh ? "加载与错误边界态" : "Loading & Error States" },
                { value: "states", label: isZh ? "状态标签谱系" : "Status Tags", count: 10 },
                { value: "notifications", label: isZh ? "行内系统通知" : "Inline Notifications" },
              ]}
            />

            <div className="p-5">
              {activeTab === "boundary" ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-4 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--cbn-ink)]">
                      {isZh ? "Loading / Disabled / Spinner" : "Loading / Disabled / Spinner"}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <CarbonButton variant="primary" size="sm" loading>
                        {isZh ? "正在同步策略…" : "Syncing policy…"}
                      </CarbonButton>
                      <CarbonButton variant="tertiary" size="sm" loading>
                        {isZh ? "核验签名…" : "Verifying…"}
                      </CarbonButton>
                      <CarbonButton variant="secondary" size="sm" disabled>
                        {isZh ? "禁用操作" : "Disabled"}
                      </CarbonButton>
                    </div>
                    <div className="space-y-2 border-t border-[var(--cbn-border-subtle)] pt-3">
                      <div className="flex items-center gap-3">
                        <CarbonSpinner size="sm" />
                        <CarbonSpinner size="md" />
                        <span className="text-xs text-[var(--cbn-ink-secondary)]">
                          {isZh ? "0px 直角骨架屏占位" : "0px sharp skeleton placeholders"}
                        </span>
                      </div>
                      <CarbonSkeleton className="h-3.5 w-3/4" />
                      <CarbonSkeleton className="h-3.5 w-1/2" />
                    </div>
                  </div>
                  <div className="space-y-4 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--cbn-ink)]">
                      {isZh
                        ? "表单错误校验态（aria-invalid）"
                        : "Form Validation Error (aria-invalid)"}
                    </div>
                    <CarbonInput
                      id="cbn-demo-invalid"
                      layer="01"
                      label={isZh ? "KMS 密钥别名" : "KMS Key Alias"}
                      defaultValue="k1"
                      readOnly
                      errorText={
                        isZh
                          ? "密钥别名必须包含至少 6 位字符并符合小写连字符规范。"
                          : "Key alias must contain at least 6 lowercase hyphenated characters."
                      }
                    />
                  </div>
                </div>
              ) : null}
              {activeTab === "tokens" ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <CarbonButton
                      variant="primary"
                      asymmetric
                      className={showFocusDemo ? "cbn-focus-ring-demo" : ""}
                      trailingIcon={<CarbonIcon icon={ArrowRight} size="sm" />}
                    >
                      {isZh ? "主操作 Primary" : "Primary action"}
                    </CarbonButton>
                    <CarbonButton
                      variant="secondary"
                      asymmetric
                      trailingIcon={<CarbonIcon icon={FileCode2} size="sm" />}
                    >
                      {isZh ? "次操作 Secondary" : "Secondary"}
                    </CarbonButton>
                    <CarbonButton variant="tertiary">
                      {isZh ? "线框 Tertiary" : "Tertiary"}
                    </CarbonButton>
                    <CarbonButton variant="ghost">{isZh ? "幽灵 Ghost" : "Ghost"}</CarbonButton>
                    <CarbonButton variant="danger">{isZh ? "危险 Danger" : "Danger"}</CarbonButton>
                  </div>

                  <div className="grid gap-5 border-t border-[var(--cbn-border-subtle)] pt-5 md:grid-cols-2">
                    <CarbonInput
                      id="cbn-cluster-id"
                      layer="02"
                      label={
                        isZh
                          ? "集群标识符（0px 底边线输入框）"
                          : "Cluster identifier (0px bottom-ruled field)"
                      }
                      value={clusterInput}
                      onChange={(e) => setClusterInput(e.target.value)}
                      helperText={
                        isZh
                          ? "采用 Layer 02 填充 + 1px 底边强线，聚焦呈现 2px IBM Blue 60 全框。"
                          : "Layer 02 fill with 1px bottom strong border; expands to full 2px focus frame."
                      }
                      errorText={
                        clusterInput.trim().length < 4
                          ? isZh
                            ? "集群 ID 长度不得少于 4 个字符"
                            : "Cluster ID must be at least 4 characters"
                          : undefined
                      }
                    />
                    <div className="flex flex-col justify-center gap-4 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-4">
                      <CarbonToggle
                        checked={strictAudit}
                        onChange={setStrictAudit}
                        label={isZh ? "强制不可变审计落盘" : "Enforce immutable audit trail"}
                        onLabel={isZh ? "开启" : "On"}
                        offLabel={isZh ? "关闭" : "Off"}
                      />
                      <CarbonToggle
                        checked={autoFailover}
                        onChange={setAutoFailover}
                        label={isZh ? "跨可用区自动故障切换" : "Cross-AZ automated failover"}
                        onLabel={isZh ? "开启" : "On"}
                        offLabel={isZh ? "关闭" : "Off"}
                      />
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "states" ? (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                    {isZh
                      ? "Carbon 仅在语义标签（Tag）与开关（Toggle）中使用胶囊圆角，让运营状态在一片 0px 直角骨架中瞬间跳出。"
                      : "Carbon reserves pill radii strictly for semantic Tags and Toggles so operational state pops immediately against 0px structural chrome."}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <CarbonTag tone="blue" size="md">
                      {isZh ? "运行中 · Blue" : "Running · Blue"}
                    </CarbonTag>
                    <CarbonTag tone="green" size="md">
                      {isZh ? "健康 SLA · Green" : "Healthy · Green"}
                    </CarbonTag>
                    <CarbonTag tone="red" size="md">
                      {isZh ? "严重告警 · Red" : "Critical · Red"}
                    </CarbonTag>
                    <CarbonTag tone="yellow" size="md">
                      {isZh ? "降级预警 · Yellow" : "Degraded · Yellow"}
                    </CarbonTag>
                    <CarbonTag tone="purple" size="md">
                      {isZh ? "推理队列 · Purple" : "Inference · Purple"}
                    </CarbonTag>
                    <CarbonTag tone="teal" size="md">
                      {isZh ? "加密信道 · Teal" : "Encrypted · Teal"}
                    </CarbonTag>
                    <CarbonTag tone="cyan" size="md">
                      {isZh ? "边缘同步 · Cyan" : "Edge Sync · Cyan"}
                    </CarbonTag>
                    <CarbonTag tone="magenta" size="md">
                      {isZh ? "金丝雀 · Magenta" : "Canary · Magenta"}
                    </CarbonTag>
                    <CarbonTag tone="gray" size="md">
                      {isZh ? "已归档 · Gray" : "Archived · Gray"}
                    </CarbonTag>
                    <CarbonTag tone="high-contrast" size="md">
                      {isZh ? "高对比 · HC" : "High Contrast"}
                    </CarbonTag>
                  </div>
                </div>
              ) : null}

              {activeTab === "notifications" ? (
                <div className="space-y-3">
                  {showNotice ? (
                    <CarbonNotification
                      kind="info"
                      title={isZh ? "系统维护窗口：" : "Scheduled maintenance:"}
                      subtitle={
                        isZh
                          ? "eu-central-02 将于周日 02:00 UTC 执行无感内核热升级。"
                          : "eu-central-02 will apply live kernel patching Sunday 02:00 UTC."
                      }
                      onClose={() => setShowNotice(false)}
                    />
                  ) : (
                    <CarbonButton size="sm" variant="tertiary" onClick={() => setShowNotice(true)}>
                      {isZh ? "恢复信息通知" : "Restore info notification"}
                    </CarbonButton>
                  )}
                  <CarbonNotification
                    kind="success"
                    title={isZh ? "密钥轮换完成：" : "Key rotation succeeded:"}
                    subtitle={
                      isZh
                        ? "全部 14 个微服务节点已同步新 KMS 根证书。"
                        : "All 14 microservice nodes verified against new KMS root cert."
                    }
                  />
                  <CarbonNotification
                    kind="warning"
                    title={isZh ? "延迟波动：" : "Latency variance:"}
                    subtitle={
                      isZh
                        ? "ap-tokyo 网关 P95 上升至 41ms，正在自动重平衡。"
                        : "ap-tokyo gateway P95 rose to 41ms; automatic rebalancing active."
                    }
                  />
                  <CarbonNotification
                    kind="error"
                    title={isZh ? "策略阻断：" : "Policy blocked:"}
                    subtitle={
                      isZh
                        ? "未签名镜像 sha256:88a1 被零信任准入控制器拒绝部署。"
                        : "Unsigned artifact sha256:88a1 rejected by zero-trust admission gate."
                    }
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* SECTION 4: 1.5px Crisp Geometric Iconography Spec */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--cbn-link)]"
              >
                04 / {isZh ? "1.5px 几何图标规范" : "1.5PX GEOMETRIC ICONOGRAPHY"}
              </div>
              <h2 className="mt-1 text-xl font-normal text-[var(--cbn-ink)]">
                {isZh
                  ? "统一 1.5px 精密线宽与 16/20/24/32px 网格对齐"
                  : "Uniform 1.5px geometric strokes across 16/20/24/32px grids"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex border border-[var(--cbn-border-subtle)]">
                {(["carbon", "default"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setStrokeMode(m)}
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className={`cbn-btn-motion cbn-focus cursor-pointer px-3 py-1.5 text-xs ${
                      strokeMode === m
                        ? "bg-[var(--cbn-blue-60)] text-white"
                        : "bg-[var(--cbn-layer-01)] text-[var(--cbn-ink-secondary)]"
                    }`}
                  >
                    {m === "carbon" ? "Carbon 1.5px" : "Default 2.0px"}
                  </button>
                ))}
              </div>
              <div className="inline-flex border border-[var(--cbn-border-subtle)]">
                {(["sm", "md", "lg", "xl"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setIconGridSize(sz)}
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className={`cbn-btn-motion cbn-focus cursor-pointer px-2.5 py-1.5 text-xs uppercase ${
                      iconGridSize === sz
                        ? "bg-[var(--cbn-ink)] text-[var(--cbn-ink-inverse)]"
                        : "bg-[var(--cbn-layer-01)] text-[var(--cbn-ink-secondary)]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border border-[var(--cbn-border-subtle)] bg-[var(--cbn-border-subtle)] sm:grid-cols-4">
            {ICON_GALLERY.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 bg-[var(--cbn-layer-01)] p-4 hover:bg-[var(--cbn-layer-hover-01)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cbn-ink)]">
                    <CarbonIcon
                      icon={item.icon}
                      size={iconGridSize}
                      strokeWidth={strokeMode === "carbon" ? 1.5 : 2}
                    />
                  </span>
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-[10px] text-[var(--cbn-ink-helper)]"
                  >
                    {CARBON_ICON_SIZES[iconGridSize].px}px
                  </span>
                </div>
                <div className="text-xs font-medium text-[var(--cbn-ink)]">
                  {isZh ? item.labelZh : item.labelEn}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: Productive vs Expressive Dual-Track Motion Lab */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--cbn-link)]"
              >
                05 / {isZh ? "双轨确定性动效实验室" : "PRODUCTIVE VS EXPRESSIVE MOTION LAB"}
              </div>
              <h2 className="mt-1 text-xl font-normal text-[var(--cbn-ink)]">
                {isZh
                  ? "Productive 瞬时任务效率 vs Expressive 叙事节奏"
                  : "Productive micro-precision vs Expressive structural reveals"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CarbonToggle
                checked={slowMo}
                onChange={setSlowMo}
                size="sm"
                label={isZh ? "2.5x 慢动作检验" : "2.5x Slow-Mo"}
                onLabel="2.5x"
                offLabel="1x"
              />
              <CarbonButton
                variant="primary"
                size="sm"
                onClick={replayMotion}
                trailingIcon={<CarbonIcon icon={Play} size="sm" />}
              >
                {isZh ? "重播赛道" : "Replay tracks"}
              </CarbonButton>
            </div>
          </div>

          <div
            key={raceId}
            className="space-y-3 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] p-5"
          >
            {motionTracks.map((t) => (
              <div key={t.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <CarbonTag tone={t.kind === "productive" ? "blue" : "purple"}>
                      {t.kind === "productive" ? "Productive" : "Expressive"}
                    </CarbonTag>
                    <span className="font-medium text-[var(--cbn-ink)]">{t.track}</span>
                  </div>
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-[11px] text-[var(--cbn-ink-helper)]"
                  >
                    {t.token} · {t.curve}
                  </span>
                </div>
                <div className="relative h-8 w-full overflow-hidden border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)]">
                  <div
                    style={{
                      width: raceRun ? "100%" : "14%",
                      transitionProperty: "width",
                      transitionDuration: `${Math.round(t.ms * speedScale)}ms`,
                      transitionTimingFunction: t.curve,
                      backgroundColor:
                        t.kind === "productive" ? "var(--cbn-blue-60)" : "var(--cbn-ink)",
                      color:
                        t.kind === "productive"
                          ? "var(--cbn-ink-on-color)"
                          : "var(--cbn-ink-inverse)",
                    }}
                    className="flex h-full items-center justify-end px-2.5 text-[11px] font-medium"
                  >
                    <span style={{ fontFamily: "var(--cbn-font-mono)" }} className="tabular-nums">
                      {Math.round(t.ms * speedScale)}ms
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Do / Don't Guardrails */}
            <div className="mt-4 grid gap-3 border-t border-[var(--cbn-border-subtle)] pt-4 text-xs sm:grid-cols-2">
              <div className="border-l-[3px] border-l-[var(--cbn-support-success)] bg-[var(--cbn-layer-02)] p-3.5">
                <div className="font-semibold text-[var(--cbn-ink)]">
                  {isZh ? "✓ Carbon 动效准则 (Do)" : "✓ Carbon Motion Discipline (Do)"}
                </div>
                <p className="mt-1 leading-relaxed text-[var(--cbn-ink-secondary)]">
                  {isZh
                    ? "用 70–150ms Productive 曲线驱动按钮、勾选、数据行与 AI 浮层；仅在侧滑抽屉和重大结构切换时使用 240–400ms Expressive 曲线。"
                    : "Drive buttons, checkboxes, table rows, and popovers at 70–150ms Productive; reserve 240–400ms Expressive strictly for drawers and structural reveals."}
                </p>
              </div>
              <div className="border-l-[3px] border-l-[var(--cbn-support-error)] bg-[var(--cbn-layer-02)] p-3.5">
                <div className="font-semibold text-[var(--cbn-ink)]">
                  {isZh ? "✕ 禁止动效套路 (Don't)" : "✕ Banned Motion Slop (Don't)"}
                </div>
                <p className="mt-1 leading-relaxed text-[var(--cbn-ink-secondary)]">
                  {isZh
                    ? "绝不给企业表格行或按钮加弹簧过冲（overshoot）与悬浮阴影抬升，绝不破坏 0px 锐利边界。"
                    : "Never apply spring overshoot or hover-lift drop shadows to enterprise rows, buttons, or tiles, and never soften 0px corners."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
