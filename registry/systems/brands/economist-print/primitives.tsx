import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Globe,
  Headphones,
  Info,
  Lock,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room WeeklyLedgerMark red rectangular masthead flag (zero Economist Group trademarks).
 */
export function WeeklyLedgerMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--ecn-flag-bg)",
        color: "var(--ecn-flag-ink)",
        fontFamily: "var(--ecn-font-serif)",
        borderRadius: "var(--ecn-radius-none)",
      }}
      className={`inline-flex shrink-0 flex-col justify-center leading-none font-bold select-none ${
        compact ? "px-2 py-1 text-[13px]" : "px-3 py-2 text-[16px]"
      } ${className}`}
      aria-label="The Weekly Ledger"
    >
      {compact ? (
        <span className="tracking-[-0.02em]">WL</span>
      ) : (
        <>
          <span className="leading-[1.02] tracking-[-0.015em]">The Weekly</span>
          <span className="leading-[1.02] tracking-[-0.015em]">Ledger</span>
        </>
      )}
    </div>
  );
}

export function EcnIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.8 : size === "sm" ? 1.65 : size === "lg" ? 1.5 : 1.6;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function EcnSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="ecn-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type EcnButtonVariant = "default" | "primary" | "ink" | "teal" | "danger" | "ghost";

export function EcnButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: EcnButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const palette: Record<
    EcnButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    default: {
      bg: "var(--ecn-surface-elevated)",
      hoverBg: "var(--ecn-surface-hover)",
      fg: "var(--ecn-ink)",
      border: "var(--ecn-border-strong)",
    },
    primary: {
      bg: "var(--ecn-primary)",
      hoverBg: "var(--ecn-primary-hover)",
      fg: "var(--ecn-ink-on-primary)",
      border: "var(--ecn-primary)",
    },
    ink: {
      bg: "var(--ecn-ink-btn-bg)",
      hoverBg: "var(--ecn-ink-btn-hover)",
      fg: "var(--ecn-ink-btn-fg)",
      border: "var(--ecn-ink-btn-bg)",
    },
    teal: {
      bg: "var(--ecn-teal)",
      hoverBg: "var(--ecn-teal-hover)",
      fg: "var(--ecn-ink-on-teal)",
      border: "var(--ecn-teal)",
    },
    danger: {
      bg: "var(--ecn-danger)",
      hoverBg: "var(--ecn-danger-hover)",
      fg: "var(--ecn-ink-on-danger)",
      border: "var(--ecn-danger)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--ecn-surface-hover)",
      fg: "var(--ecn-ink)",
      border: "transparent",
    },
  };

  const p = palette[variant];
  const height =
    size === "sm"
      ? "var(--ecn-control-h-sm)"
      : size === "lg"
        ? "var(--ecn-control-h-lg)"
        : "var(--ecn-control-h)";
  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-5 text-[14px]"
        : "px-3.5 text-[13px]";

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height,
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--ecn-radius-xs)",
        fontFamily: "var(--ecn-font-sans)",
      }}
      className={`ecn-ctrl ecn-focus inline-flex items-center justify-center gap-1.5 border font-semibold whitespace-nowrap select-none active:translate-y-[0.5px] ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <EcnSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type EcnBadgeTone = "red" | "teal" | "cobalt" | "ochre" | "success" | "neutral";

export function EcnBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: EcnBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<EcnBadgeTone, { bg: string; fg: string; border: string }> = {
    red: {
      bg: "var(--ecn-primary-soft)",
      fg: "var(--ecn-primary-ink)",
      border: "var(--ecn-rule-accent)",
    },
    teal: {
      bg: "var(--ecn-teal-soft)",
      fg: "var(--ecn-teal-ink)",
      border: "var(--ecn-teal)",
    },
    cobalt: {
      bg: "var(--ecn-cobalt-soft)",
      fg: "var(--ecn-cobalt-ink)",
      border: "var(--ecn-cobalt)",
    },
    ochre: {
      bg: "var(--ecn-ochre-soft)",
      fg: "var(--ecn-ochre-ink)",
      border: "var(--ecn-ochre)",
    },
    success: {
      bg: "var(--ecn-success-soft)",
      fg: "var(--ecn-success-ink)",
      border: "var(--ecn-success)",
    },
    neutral: {
      bg: "var(--ecn-surface-elevated)",
      fg: "var(--ecn-ink-secondary)",
      border: "var(--ecn-border)",
    },
  };
  const s = styles[tone];

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--ecn-radius-none)",
        fontFamily: "var(--ecn-font-sans)",
      }}
      className={`inline-flex items-center gap-1 border-l-2 px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Signature 2px red top-rule section marker with optional 24x6px top-left bookmark rectangle.
 */
export function EcnSectionRule({
  kicker,
  title,
  bookmark = false,
  rightSlot,
  className = "",
}: {
  kicker?: string;
  title: string;
  bookmark?: boolean;
  rightSlot?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderTopWidth: "var(--ecn-top-rule-w)",
        borderTopStyle: "solid",
        borderTopColor: "var(--ecn-rule-accent)",
      }}
      className={`relative pt-2.5 ${className}`}
    >
      {bookmark ? (
        <span
          style={{
            width: "var(--ecn-tab-mark-w)",
            height: "var(--ecn-tab-mark-h)",
            backgroundColor: "var(--ecn-rule-accent)",
          }}
          className="mb-2 block"
          aria-hidden="true"
        />
      ) : null}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          {kicker ? (
            <div
              style={{
                color: "var(--ecn-primary-ink)",
                fontFamily: "var(--ecn-font-sans)",
              }}
              className="text-[11px] font-bold tracking-[0.08em] uppercase"
            >
              {kicker}
            </div>
          ) : null}
          <h2
            style={{ color: "var(--ecn-ink)" }}
            className="ecn-serif-heading mt-0.5 text-[20px] font-bold sm:text-[22px]"
          >
            {title}
          </h2>
        </div>
        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </div>
    </div>
  );
}

/**
 * Graphic Detail statistical chart plate with red top bookmark tab, unit subtitle, and Source citation.
 */
export function EcnChartPlate({
  title,
  subtitle,
  source,
  headerRight,
  children,
  className = "",
}: {
  title: string;
  subtitle: string;
  source: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--ecn-surface)",
        borderTopWidth: "var(--ecn-top-rule-w)",
        borderTopStyle: "solid",
        borderTopColor: "var(--ecn-rule-accent)",
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        borderBottomColor: "var(--ecn-border)",
        borderRadius: "var(--ecn-radius-none)",
        boxShadow: "var(--ecn-shadow-card)",
      }}
      className={`p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div
            style={{
              width: "var(--ecn-tab-mark-w)",
              height: "var(--ecn-tab-mark-h)",
              backgroundColor: "var(--ecn-rule-accent)",
            }}
            className="mb-2"
            aria-hidden="true"
          />
          <h3
            style={{
              color: "var(--ecn-ink)",
              fontFamily: "var(--ecn-font-sans)",
            }}
            className="text-[15px] leading-[1.25] font-bold sm:text-[16px]"
          >
            {title}
          </h3>
          <p
            style={{
              color: "var(--ecn-ink-secondary)",
              fontFamily: "var(--ecn-font-sans)",
            }}
            className="mt-0.5 text-[12px] italic"
          >
            {subtitle}
          </p>
        </div>
        {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
      </div>

      <div className="mt-4">{children}</div>

      <div
        style={{
          borderTopColor: "var(--ecn-rule-hairline)",
          color: "var(--ecn-ink-muted)",
          fontFamily: "var(--ecn-font-sans)",
        }}
        className="mt-3 border-t pt-2 text-[11px]"
      >
        {source}
      </div>
    </section>
  );
}

export function EcnStatRule({
  label,
  value,
  delta,
  tone = "teal",
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "red" | "teal" | "cobalt" | "ochre";
}) {
  const accentMap = {
    red: "var(--ecn-primary-ink)",
    teal: "var(--ecn-teal-ink)",
    cobalt: "var(--ecn-cobalt-ink)",
    ochre: "var(--ecn-ochre-ink)",
  };

  return (
    <div
      style={{
        borderTopColor: "var(--ecn-border)",
        backgroundColor: "var(--ecn-surface-card)",
      }}
      className="min-w-0 border-t pt-2.5"
    >
      <div
        style={{
          color: "var(--ecn-ink-muted)",
          fontFamily: "var(--ecn-font-sans)",
        }}
        className="text-[11px] font-semibold tracking-[0.04em] uppercase"
      >
        {label}
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        <span
          style={{
            color: "var(--ecn-ink)",
            fontFamily: "var(--ecn-font-mono)",
          }}
          className="ecn-tabular text-[22px] leading-none font-semibold"
        >
          {value}
        </span>
        {delta ? (
          <span
            style={{
              color: accentMap[tone],
              fontFamily: "var(--ecn-font-mono)",
            }}
            className="ecn-tabular text-[11px] font-semibold"
          >
            {delta}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function EcnDeskTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel = "Editorial desks",
}: {
  tabs: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderBottomColor: "var(--ecn-border)" }}
      className="flex flex-wrap items-center gap-1 border-b"
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              color: active ? "var(--ecn-primary-ink)" : "var(--ecn-ink-secondary)",
              borderBottomWidth: "2px",
              borderBottomStyle: "solid",
              borderBottomColor: active ? "var(--ecn-rule-accent)" : "transparent",
              fontFamily: "var(--ecn-font-sans)",
            }}
            className="ecn-ctrl ecn-focus -mb-px inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-[12px] font-bold tracking-[0.04em] uppercase"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  color: active ? "var(--ecn-primary-ink)" : "var(--ecn-ink-muted)",
                  fontFamily: "var(--ecn-font-mono)",
                }}
                className="ecn-tabular text-[11px] font-medium"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function EcnInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  helperText,
  leftIcon,
  disabled = false,
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  error?: string | null;
  helperText?: string;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}) {
  const errorId = `${id}-err`;
  const helpId = `${id}-help`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          style={{
            color: "var(--ecn-ink)",
            fontFamily: "var(--ecn-font-sans)",
          }}
          className="block text-[12px] font-bold tracking-[0.02em]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          height: "var(--ecn-control-h)",
          backgroundColor: "var(--ecn-surface-inset)",
          borderColor: error ? "var(--ecn-danger)" : "var(--ecn-border-strong)",
          borderRadius: "var(--ecn-radius-xs)",
        }}
        className={`ecn-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "ecn-input-error" : ""
        } ${disabled ? "opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--ecn-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : helperText ? helpId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{
            color: "var(--ecn-ink)",
            fontFamily: "var(--ecn-font-sans)",
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--ecn-danger-ink)" }}
          className="flex items-center gap-1.5 text-[12px] font-medium"
        >
          <EcnIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <div id={helpId} style={{ color: "var(--ecn-ink-muted)" }} className="text-[11px]">
          {helperText}
        </div>
      ) : null}
    </div>
  );
}

export function EcnSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0">
        <div style={{ color: "var(--ecn-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--ecn-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-[1.45]"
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
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ecn-primary)" : "var(--ecn-surface-elevated)",
          borderColor: checked ? "var(--ecn-primary)" : "var(--ecn-border-strong)",
          borderRadius: "var(--ecn-radius-sm)",
        }}
        className={`ecn-ctrl ecn-focus relative mt-0.5 inline-flex h-[22px] w-[40px] shrink-0 items-center border p-[2px] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--ecn-ink-on-primary)" : "var(--ecn-ink)",
            borderRadius: "var(--ecn-radius-xs)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="ecn-ctrl block h-[16px] w-[16px]"
        />
      </button>
    </div>
  );
}

export function EcnAlert({
  tone = "info",
  title,
  action,
  children,
}: {
  tone?: "info" | "success" | "danger";
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const config = {
    info: {
      bg: "var(--ecn-cobalt-soft)",
      border: "var(--ecn-cobalt)",
      ink: "var(--ecn-cobalt-ink)",
      icon: Info,
    },
    success: {
      bg: "var(--ecn-success-soft)",
      border: "var(--ecn-success)",
      ink: "var(--ecn-success-ink)",
      icon: CheckCircle2,
    },
    danger: {
      bg: "var(--ecn-danger-soft)",
      border: "var(--ecn-danger)",
      ink: "var(--ecn-danger-ink)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: config.bg,
        borderLeftColor: config.border,
        borderRadius: "var(--ecn-radius-none)",
      }}
      className="ecn-panel-in flex flex-wrap items-start justify-between gap-3 border-l-[3px] px-3.5 py-3"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: config.ink }} className="mt-0.5 shrink-0">
          <EcnIcon icon={config.icon} size="md" />
        </span>
        <div className="min-w-0">
          <div style={{ color: config.ink }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--ecn-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-[1.5]"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function EcnSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ecn-radius-none)" }}
      className={`ecn-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default export: Interactive Editorial & Chart Primitives Lab.
 */
export default function EconomistPrintPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeDesk, setActiveDesk] = React.useState<"leaders" | "finance" | "graphic">("graphic");
  const [exporting, setExporting] = React.useState(false);
  const [printKey, setPrintKey] = React.useState("WL-2026");
  const [audioDigest, setAudioDigest] = React.useState(true);
  const [highlightSeries, setHighlightSeries] = React.useState<"teal" | "cobalt" | "red">("teal");

  const keyError =
    printKey.trim().length > 0 && !/^WL-\d{4}-[A-Z0-9]{4}$/.test(printKey.trim())
      ? isZh
        ? "请按 WL-2026-84K2 格式输入 12 位订户核验码。"
        : "Use 12-character subscriber code format WL-2026-84K2."
      : null;

  const triggerExport = () => {
    setExporting(true);
    window.setTimeout(() => setExporting(false), 650);
  };

  const bars = [
    { label: "2022", teal: 44, cobalt: 32, red: 28 },
    { label: "2023", teal: 56, cobalt: 38, red: 36 },
    { label: "2024", teal: 68, cobalt: 46, red: 49 },
    { label: "2025", teal: 82, cobalt: 54, red: 63 },
    { label: "2026*", teal: 92, cobalt: 61, red: 76 },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--ecn-bg)",
        color: "var(--ecn-ink)",
        fontFamily: "var(--ecn-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Masthead Flag & System Identification */}
        <header
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <WeeklyLedgerMark />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ecn-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "政经数据周刊 · 原语实验室" : "ANALYTICAL WEEKLY · PRIMITIVES LAB"}
              </div>
              <h1 className="ecn-serif-heading text-[22px] font-bold sm:text-[26px]">
                {isZh
                  ? "红旗报头、2px 顶线与统计图表原语"
                  : "Red Masthead, 2px Rules & Data Plates"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <EcnBadge tone="red">LEADERS</EcnBadge>
            <EcnBadge tone="teal">GRAPHIC DETAIL</EcnBadge>
            <EcnBadge tone="cobalt">FINANCE</EcnBadge>
          </div>
        </header>

        {/* Section Rule & Desk Tabs */}
        <div className="space-y-4">
          <EcnSectionRule
            bookmark
            kicker={isZh ? "栏目导航与按键态" : "DESK NAVIGATION & CONTROLS"}
            title={
              isZh ? "七态印刷控件与钢青/钴蓝语义带" : "7-State Print Controls & Analytical Accents"
            }
            rightSlot={
              <EcnButton
                variant="primary"
                size="sm"
                loading={exporting}
                leftIcon={<EcnIcon icon={Download} size="xs" />}
                onClick={triggerExport}
              >
                {exporting
                  ? isZh
                    ? "导出中…"
                    : "Exporting…"
                  : isZh
                    ? "导出统计 CSV"
                    : "Export CSV"}
              </EcnButton>
            }
          />

          <EcnDeskTabs
            value={activeDesk}
            onChange={setActiveDesk}
            tabs={[
              { id: "leaders", label: isZh ? "社论 Leaders" : "Leaders", count: 5 },
              { id: "finance", label: isZh ? "财经 Finance" : "Finance", count: 9 },
              { id: "graphic", label: isZh ? "数据 Graphic Detail" : "Graphic Detail", count: 4 },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            <EcnButton variant="primary" leftIcon={<EcnIcon icon={BookOpen} size="sm" />}>
              {isZh ? "订阅周刊" : "Subscribe Weekly"}
            </EcnButton>
            <EcnButton variant="ink" leftIcon={<EcnIcon icon={Lock} size="sm" />}>
              {isZh ? "锁定印次" : "Lock Edition"}
            </EcnButton>
            <EcnButton variant="teal" leftIcon={<EcnIcon icon={BarChart3} size="sm" />}>
              {isZh ? "查看数据" : "Inspect Series"}
            </EcnButton>
            <EcnButton variant="default" leftIcon={<EcnIcon icon={Bookmark} size="sm" />}>
              {isZh ? "加入简报" : "Save Brief"}
            </EcnButton>
            <EcnButton variant="ghost" leftIcon={<EcnIcon icon={Headphones} size="sm" />}>
              {isZh ? "有声朗读" : "Audio Edition"}
            </EcnButton>
            <EcnButton variant="danger" size="sm">
              {isZh ? "撤回稿件" : "Withdraw"}
            </EcnButton>
            <EcnButton variant="default" size="sm" disabled>
              {isZh ? "已归档" : "Archived"}
            </EcnButton>
          </div>
        </div>

        {/* Graphic Detail Chart Plate Showcase + Stat Rules */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <EcnChartPlate
              title={
                isZh
                  ? "工业电力脱碳投资指数，2022–2026*"
                  : "Industrial grid-decarbonisation index, 2022–26*"
              }
              subtitle={
                isZh
                  ? "基期 2020 = 100，按主要经济体统计（*为预测值）"
                  : "Index, 2020 = 100, selected blocs (*forecast)"
              }
              source={
                isZh
                  ? "数据来源：每周评论周刊研究部；国际能源统计汇总"
                  : "Source: Weekly Ledger Research; International Grid Database"
              }
              headerRight={
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "teal", label: isZh ? "亚太" : "Asia", tone: "teal" },
                      { id: "cobalt", label: isZh ? "欧洲" : "Europe", tone: "cobalt" },
                      { id: "red", label: isZh ? "北美" : "N. America", tone: "red" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setHighlightSeries(item.id)}
                      style={{
                        backgroundColor:
                          highlightSeries === item.id
                            ? "var(--ecn-surface-card)"
                            : "var(--ecn-surface-elevated)",
                        borderColor:
                          highlightSeries === item.id
                            ? "var(--ecn-border-strong)"
                            : "var(--ecn-border)",
                        color:
                          item.tone === "teal"
                            ? "var(--ecn-teal-ink)"
                            : item.tone === "cobalt"
                              ? "var(--ecn-cobalt-ink)"
                              : "var(--ecn-primary-ink)",
                        borderRadius: "var(--ecn-radius-xs)",
                      }}
                      className="ecn-ctrl ecn-focus inline-flex cursor-pointer items-center gap-1 border px-2 py-1 text-[11px] font-bold"
                    >
                      <span
                        style={{
                          backgroundColor:
                            item.tone === "teal"
                              ? "var(--ecn-teal)"
                              : item.tone === "cobalt"
                                ? "var(--ecn-cobalt)"
                                : "var(--ecn-primary)",
                        }}
                        className="h-2 w-2"
                      />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              }
            >
              <svg
                viewBox="0 0 460 156"
                className="h-auto w-full"
                role="img"
                aria-label={
                  isZh ? "工业电力脱碳投资柱状对比图" : "Industrial grid decarbonisation bar chart"
                }
              >
                {[22, 60, 98, 134].map((y, idx) => (
                  <g key={y}>
                    <line
                      x1="0"
                      y1={y}
                      x2="424"
                      y2={y}
                      stroke={idx === 3 ? "var(--ecn-chart-axis)" : "var(--ecn-chart-grid)"}
                      strokeWidth={idx === 3 ? 1.2 : 1}
                      strokeDasharray={idx === 3 ? undefined : "2 3"}
                    />
                    <text
                      x="456"
                      y={y + 4}
                      textAnchor="end"
                      fill="var(--ecn-chart-axis)"
                      fontSize="10"
                      style={{ fontFamily: "var(--ecn-font-mono)" }}
                    >
                      {["100", "70", "40", "0"][idx]}
                    </text>
                  </g>
                ))}
                {bars.map((row, idx) => {
                  const baseX = 16 + idx * 82;
                  return (
                    <g key={row.label}>
                      <rect
                        x={baseX}
                        y={134 - row.teal * 1.12}
                        width="16"
                        height={row.teal * 1.12}
                        fill="var(--ecn-teal)"
                        opacity={highlightSeries === "teal" ? 1 : 0.42}
                      />
                      <rect
                        x={baseX + 19}
                        y={134 - row.cobalt * 1.12}
                        width="16"
                        height={row.cobalt * 1.12}
                        fill="var(--ecn-cobalt)"
                        opacity={highlightSeries === "cobalt" ? 1 : 0.42}
                      />
                      <rect
                        x={baseX + 38}
                        y={134 - row.red * 1.12}
                        width="16"
                        height={row.red * 1.12}
                        fill="var(--ecn-primary)"
                        opacity={highlightSeries === "red" ? 1 : 0.42}
                      />
                      <text
                        x={baseX + 27}
                        y="150"
                        textAnchor="middle"
                        fill="var(--ecn-ink-muted)"
                        fontSize="10.5"
                        style={{ fontFamily: "var(--ecn-font-mono)" }}
                      >
                        {row.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </EcnChartPlate>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <EcnStatRule
                label={isZh ? "本期图表数" : "ISSUE CHARTS"}
                value="18"
                delta="+4 YoY"
                tone="teal"
              />
              <EcnStatRule
                label={isZh ? "全球贸易增速" : "TRADE VOLUME"}
                value="2.8%"
                delta="-0.4 pp"
                tone="red"
              />
              <EcnStatRule
                label={isZh ? "政策利率中值" : "MEDIAN RATE"}
                value="3.75%"
                delta="OECD"
                tone="cobalt"
              />
            </div>
          </div>
        </div>

        {/* Form Validation, Switch, Alert & Skeleton Matrix */}
        <div
          style={{
            borderColor: "var(--ecn-border)",
            backgroundColor: "var(--ecn-surface)",
          }}
          className="grid grid-cols-1 gap-5 border p-4 sm:p-5 md:grid-cols-2"
        >
          <div className="min-w-0 space-y-3">
            <EcnInput
              id="ecn-prim-key"
              label={
                isZh ? "纸质订户数字核验码（实时校验）" : "Print Subscriber Code (Live Validation)"
              }
              value={printKey}
              onChange={setPrintKey}
              placeholder="WL-2026-84K2"
              error={keyError}
              helperText={
                isZh
                  ? "示例格式 WL-2026-84K2，可在周刊封底标签查阅。"
                  : "Format WL-2026-84K2 printed on the weekly issue cover label."
              }
              leftIcon={<EcnIcon icon={Search} size="sm" />}
            />
            <div className="flex flex-wrap gap-2">
              <EcnButton
                variant="default"
                size="sm"
                leftIcon={<EcnIcon icon={Check} size="xs" />}
                onClick={() => setPrintKey("WL-2026-84K2")}
              >
                {isZh ? "填入有效码" : "Fill Valid Code"}
              </EcnButton>
              <EcnButton
                variant="ghost"
                size="sm"
                leftIcon={<EcnIcon icon={RefreshCw} size="xs" />}
                onClick={() => setPrintKey("WL-BAD")}
              >
                {isZh ? "触发错误态" : "Trigger Error"}
              </EcnButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <EcnSwitch
              label={isZh ? "周四晚间有声周刊自动推送" : "Thursday Audio Edition Dispatch"}
              description={
                isZh
                  ? "每周印刷定稿后 15 分钟同步全刊朗读版与图表摘要。"
                  : "Deliver narrated weekly edition & chart notes 15m after print lock."
              }
              checked={audioDigest}
              onChange={setAudioDigest}
            />
            <div className="space-y-1.5 pt-1">
              <div style={{ color: "var(--ecn-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "历史年鉴数据骨架态" : "Archive Dataset Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <EcnSkeleton className="h-5" />
                <EcnSkeleton className="h-5" />
                <EcnSkeleton className="h-5" />
              </div>
            </div>
          </div>
        </div>

        <EcnAlert
          tone="success"
          title={isZh ? "第 9418 期印刷数据核验完毕" : "Issue 9418 Statistical Audit Complete"}
          action={
            <EcnButton variant="default" size="sm" leftIcon={<EcnIcon icon={FileText} size="xs" />}>
              {isZh ? "查看校对单" : "View Proof"}
            </EcnButton>
          }
        >
          {isZh
            ? "全部 18 幅 Graphic Detail 图表均已通过双极 WCAG 对比度与数据溯源脚注复核。"
            : "All 18 Graphic Detail exhibits verified for dual-polarity contrast and primary source citations."}
        </EcnAlert>

        <footer
          style={{
            borderTopColor: "var(--ecn-border)",
            color: "var(--ecn-ink-muted)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]"
        >
          <div className="flex items-center gap-2">
            <EcnIcon icon={Globe} size="xs" />
            <span>
              {isZh ? "每周评论周刊 · 洁净室设计系统研究" : "The Weekly Ledger · Clean-Room Study"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <EcnIcon icon={SlidersHorizontal} size="xs" />
            <span style={{ fontFamily: "var(--ecn-font-mono)" }} className="ecn-tabular">
              VOL. 441 · NO. 9418 · {activeDesk.toUpperCase()}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
