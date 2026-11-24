import {
  AlertCircle,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Filter,
  Info,
  Package,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import * as React from "react";

export type FriLocale = "zh" | "en";

/**
 * Abstract geometric prism mark for NordWerk Supply ERP.
 */
export function HorizonPrismMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="26" height="26" rx="8" fill="var(--fri-blue)" />
        <path d="M7 18.5L13.5 9.5L17.5 14.5L21 10.5V18.5H7Z" fill="var(--fri-ink-on-blue)" />
        <circle cx="19.5" cy="9" r="1.75" fill="var(--fri-ink-on-blue)" />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            style={{ fontFamily: "var(--fri-font-display)", color: "var(--fri-ink)" }}
            className="text-sm font-extrabold tracking-[-0.015em]"
          >
            NordWerk ERP
          </span>
          <span
            style={{ fontFamily: "var(--fri-font-mono)", color: "var(--fri-ink-muted)" }}
            className="mt-0.5 text-[10px] font-medium tracking-[0.05em] uppercase"
          >
            SUPPLY HORIZON
          </span>
        </span>
      ) : null}
    </span>
  );
}

export type FriIconSize = "xs" | "sm" | "md" | "lg";

const FRI_ICON_SPECS: Record<FriIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.6 },
};

export function FriIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FriIconSize;
  className?: string;
}) {
  const spec = FRI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function FriBusyDots({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-1">
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "0ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "180ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "360ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
    </span>
  );
}

export function FriSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`fri-skeleton ${className}`} />;
}

export type FriButtonVariant = "emphasized" | "default" | "transparent" | "negative";

export interface FriButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: FriButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function FriButton({
  variant = "emphasized",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: FriButtonProps) {
  const variantClass: Record<FriButtonVariant, string> = {
    emphasized: "fri-btn-emphasized",
    default: "fri-btn-default",
    transparent: "fri-btn-transparent",
    negative: "fri-btn-negative",
  };
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`fri-btn inline-flex items-center justify-center gap-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {loading ? <FriBusyDots label="Loading" /> : null}
      {children}
    </button>
  );
}

export type FriStatusTone = "positive" | "critical" | "negative" | "info" | "neutral";

const FRI_STATUS_STYLES: Record<
  FriStatusTone,
  {
    bg: string;
    fg: string;
    border: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  positive: {
    bg: "var(--fri-positive-soft)",
    fg: "var(--fri-positive-ink)",
    border: "var(--fri-positive)",
    icon: CheckCircle2,
  },
  critical: {
    bg: "var(--fri-critical-soft)",
    fg: "var(--fri-critical-ink)",
    border: "var(--fri-critical)",
    icon: AlertTriangle,
  },
  negative: {
    bg: "var(--fri-negative-soft)",
    fg: "var(--fri-negative-ink)",
    border: "var(--fri-negative)",
    icon: AlertCircle,
  },
  info: {
    bg: "var(--fri-info-soft)",
    fg: "var(--fri-info-ink)",
    border: "var(--fri-info)",
    icon: Info,
  },
  neutral: {
    bg: "var(--fri-neutral-soft)",
    fg: "var(--fri-neutral-ink)",
    border: "var(--fri-border)",
    icon: Package,
  },
};

export function FriObjectStatus({
  tone = "neutral",
  showIcon = true,
  children,
}: {
  tone?: FriStatusTone;
  showIcon?: boolean;
  children: React.ReactNode;
}) {
  const s = FRI_STATUS_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--fri-radius-pill)",
      }}
      className="inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs font-semibold"
    >
      {showIcon ? <FriIcon icon={s.icon} size="xs" /> : null}
      <span>{children}</span>
    </span>
  );
}

export function FriKpiTile({
  title,
  subtitle,
  value,
  unit,
  delta,
  tone = "info",
  trend = "up",
  active = false,
  onClick,
}: {
  title: string;
  subtitle?: string;
  value: string;
  unit?: string;
  delta?: string;
  tone?: FriStatusTone;
  trend?: "up" | "down";
  active?: boolean;
  onClick?: () => void;
}) {
  const s = FRI_STATUS_STYLES[tone];
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        backgroundColor: active ? "var(--fri-surface-selected)" : "var(--fri-surface)",
        borderColor: active ? "var(--fri-blue)" : "var(--fri-border-subtle)",
        borderWidth: active ? "2px" : "1px",
      }}
      className={`fri-card fri-focus min-w-0 p-4 text-left ${onClick ? "fri-card-interactive cursor-pointer" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div style={{ color: "var(--fri-ink)" }} className="truncate text-sm font-bold">
            {title}
          </div>
          {subtitle ? (
            <div style={{ color: "var(--fri-ink-muted)" }} className="truncate text-xs">
              {subtitle}
            </div>
          ) : null}
        </div>
        {delta ? (
          <span
            style={{
              backgroundColor: s.bg,
              color: s.fg,
              borderRadius: "var(--fri-radius-pill)",
            }}
            className="fri-tabular inline-flex shrink-0 items-center gap-0.5 px-2 py-0.5 font-mono text-[11px] font-bold"
          >
            <FriIcon icon={trend === "up" ? ArrowUpRight : ArrowDownRight} size="xs" />
            <span>{delta}</span>
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span
          style={{ fontFamily: "var(--fri-font-display)", color: s.fg }}
          className="fri-tabular text-2xl font-extrabold tracking-[-0.02em] sm:text-[28px]"
        >
          {value}
        </span>
        {unit ? (
          <span
            style={{ color: "var(--fri-ink-muted)", fontFamily: "var(--fri-font-mono)" }}
            className="text-xs font-semibold"
          >
            {unit}
          </span>
        ) : null}
      </div>
    </Comp>
  );
}

export function FriMessageStrip({
  tone = "info",
  title,
  onDismiss,
}: {
  tone?: Exclude<FriStatusTone, "neutral">;
  title: string;
  onDismiss?: () => void;
}) {
  const s = FRI_STATUS_STYLES[tone];
  return (
    <div
      role={tone === "negative" ? "alert" : "status"}
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: s.fg,
        borderRadius: "var(--fri-radius-control)",
      }}
      className="flex items-start justify-between gap-3 border px-4 py-3 text-xs font-semibold sm:text-sm"
    >
      <span className="flex min-w-0 items-start gap-2.5">
        <FriIcon icon={s.icon} size="sm" className="mt-0.5" />
        <span className="leading-snug">{title}</span>
      </span>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close message"
          className="fri-focus shrink-0 rounded p-0.5 hover:opacity-75"
        >
          <FriIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

export function FriTextField({
  id,
  label,
  hint,
  error,
  required = false,
  className = "",
  ...inputProps
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        style={{ color: "var(--fri-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
        {required ? (
          <span style={{ color: "var(--fri-negative-ink)" }} className="ml-1" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`fri-input w-full px-3 py-2 text-sm ${error ? "fri-input-error" : ""}`}
        {...inputProps}
      />
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          style={{ color: "var(--fri-negative-ink)" }}
          className="flex items-center gap-1.5 text-xs font-semibold"
        >
          <FriIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function FriSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--fri-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {hint ? (
          <p style={{ color: "var(--fri-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--fri-blue)" : "var(--fri-border-strong)",
          borderRadius: "var(--fri-radius-pill)",
        }}
        className="fri-focus relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center transition-colors"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--fri-ink-on-blue)" : "var(--fri-surface)",
            transform: checked ? "translateX(22px)" : "translateX(3px)",
          }}
          className="inline-block h-4 w-4 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

interface ShellNotice {
  id: string;
  code: string;
  title: { zh: string; en: string };
  time: string;
  tone: FriStatusTone;
  unread: boolean;
}

const SHELL_NOTICES: ShellNotice[] = [
  {
    id: "sn-1",
    code: "PO-2026-88410",
    title: {
      zh: "慕尼黑工厂高额伺服采购单等待放行",
      en: "High-value servo PO awaiting buyer release",
    },
    time: "12m",
    tone: "critical",
    unread: true,
  },
  {
    id: "sn-2",
    code: "INV-90421",
    title: {
      zh: "Silesia Bearings 发票价差 4.2% 已阻断",
      en: "Silesia Bearings invoice blocked (4.2% variance)",
    },
    time: "38m",
    tone: "negative",
    unread: true,
  },
  {
    id: "sn-3",
    code: "MRP-EU-04",
    title: {
      zh: "午夜 MRP 排程完成，新增 14 笔补货建议",
      en: "Overnight MRP completed with 14 proposals",
    },
    time: "2h",
    tone: "positive",
    unread: false,
  },
];

const SHELL_SEARCH_CATALOG = [
  {
    code: "PO-2026-88410",
    label: { zh: "RheinMetall 伺服减速机套件", en: "RheinMetall Servo Drive Kit" },
    scope: "DE-MUC-04",
  },
  {
    code: "PO-2026-88427",
    label: { zh: "MaasPort 冷轧结构钢板", en: "MaasPort Structural Steel Sheet" },
    scope: "NL-RTM-02",
  },
  {
    code: "PO-2026-88435",
    label: { zh: "Silesia 高速主轴轴承", en: "Silesia Spindle Bearings" },
    scope: "PL-WRO-01",
  },
  {
    code: "CC-EU-4200",
    label: { zh: "欧洲总装成本中心预算台账", en: "EU Assembly Cost Center Ledger" },
    scope: "FIN-EU",
  },
];

const SHELL_PLANTS = ["DE-MUC-04", "NL-RTM-02", "PL-WRO-01", "AT-GRZ-03"] as const;

export function FriShellBar({
  title,
  plant = "DE-MUC-04",
  locale = "zh",
  onPlantSelect,
  onSearchSelect,
}: {
  title: string;
  plant?: string;
  locale?: FriLocale;
  onPlantSelect?: (nextPlant: string) => void;
  onSearchSelect?: (code: string) => void;
}) {
  const isZh = locale === "zh";
  const [activePlant, setActivePlant] = React.useState(plant);
  const [openMenu, setOpenMenu] = React.useState<"search" | "plant" | "alerts" | "profile" | null>(
    null
  );
  const [shellQuery, setShellQuery] = React.useState("");
  const [notices, setNotices] = React.useState<ShellNotice[]>(SHELL_NOTICES);
  const [delegationBadge, setDelegationBadge] = React.useState(false);

  React.useEffect(() => {
    setActivePlant(plant);
  }, [plant]);

  const unreadCount = notices.filter((n) => n.unread).length;
  const searchMatches = React.useMemo(() => {
    const q = shellQuery.trim().toLowerCase();
    if (!q) return SHELL_SEARCH_CATALOG;
    return SHELL_SEARCH_CATALOG.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.scope.toLowerCase().includes(q) ||
        item.label.zh.toLowerCase().includes(q) ||
        item.label.en.toLowerCase().includes(q)
    );
  }, [shellQuery]);

  const toggleMenu = (menu: "search" | "plant" | "alerts" | "profile") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const handleMarkRead = (id: string) => {
    setNotices((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const handleMarkAllRead = () => {
    setNotices((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <header
      style={{
        backgroundColor: "var(--fri-shell-bg)",
        borderBottom: "1px solid var(--fri-border-subtle)",
        boxShadow: "var(--fri-shadow-shell)",
      }}
      className="relative z-20 w-full"
    >
      <nav
        aria-label={isZh ? "地平线顶栏导航" : "Horizon Shell Bar"}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-3">
          <HorizonPrismMark />
          <span
            style={{ borderColor: "var(--fri-border)", color: "var(--fri-ink-secondary)" }}
            className="hidden truncate border-l pl-3 text-sm font-semibold sm:inline-block"
          >
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Global Search Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("search")}
              aria-expanded={openMenu === "search"}
              aria-label={isZh ? "全局检索" : "Global Search"}
              style={{
                backgroundColor: openMenu === "search" ? "var(--fri-blue-soft)" : "var(--fri-bg)",
                borderColor: openMenu === "search" ? "var(--fri-blue)" : "var(--fri-border)",
                color: openMenu === "search" ? "var(--fri-blue-ink)" : "var(--fri-ink-secondary)",
                borderRadius: "var(--fri-radius-pill)",
              }}
              className="fri-focus inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold transition-colors"
            >
              <FriIcon icon={Search} size="xs" />
              <span className="hidden md:inline">
                {isZh ? "检索 PO / 工厂..." : "Search PO / Plant..."}
              </span>
            </button>

            {openMenu === "search" ? (
              <div
                style={{
                  backgroundColor: "var(--fri-surface)",
                  borderColor: "var(--fri-border)",
                  boxShadow: "var(--fri-shadow-hover)",
                  borderRadius: "var(--fri-radius-card)",
                }}
                className="fri-sheet-enter absolute right-0 mt-2 w-72 border p-3 sm:w-80"
              >
                <div className="relative">
                  <span
                    style={{ color: "var(--fri-ink-muted)" }}
                    className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                  >
                    <FriIcon icon={Search} size="xs" />
                  </span>
                  <input
                    type="search"
                    value={shellQuery}
                    onChange={(e) => setShellQuery(e.target.value)}
                    placeholder={
                      isZh ? "输入订单号、工厂或成本中心..." : "Filter POs, plants, cost centers..."
                    }
                    className="fri-input w-full py-1.5 pr-3 pl-8 text-xs"
                  />
                </div>
                <div className="mt-2.5 space-y-1">
                  {searchMatches.length === 0 ? (
                    <div
                      style={{ color: "var(--fri-ink-muted)" }}
                      className="px-2 py-3 text-center text-xs"
                    >
                      {isZh ? "未找到匹配的 ERP 对象" : "No matching ERP objects"}
                    </div>
                  ) : (
                    searchMatches.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onSearchSelect?.(item.code);
                          setShellQuery("");
                          setOpenMenu(null);
                        }}
                        style={{ borderRadius: "var(--fri-radius-control)" }}
                        className="fri-focus fri-row-interactive flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="font-mono font-bold">{item.code}</div>
                          <div
                            style={{ color: "var(--fri-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {isZh ? item.label.zh : item.label.en}
                          </div>
                        </div>
                        <span
                          style={{
                            backgroundColor: "var(--fri-neutral-soft)",
                            color: "var(--fri-neutral-ink)",
                            borderRadius: "var(--fri-radius-control)",
                          }}
                          className="shrink-0 px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                        >
                          {item.scope}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : null}
          </div>

          {/* Plant Switcher Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("plant")}
              aria-expanded={openMenu === "plant"}
              style={{
                backgroundColor:
                  openMenu === "plant" ? "var(--fri-blue-soft)" : "var(--fri-neutral-soft)",
                color: openMenu === "plant" ? "var(--fri-blue-soft-ink)" : "var(--fri-neutral-ink)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="fri-focus inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors"
            >
              <FriIcon icon={Building2} size="xs" />
              <span>{activePlant}</span>
              <FriIcon icon={ChevronDown} size="xs" />
            </button>

            {openMenu === "plant" ? (
              <div
                style={{
                  backgroundColor: "var(--fri-surface)",
                  borderColor: "var(--fri-border)",
                  boxShadow: "var(--fri-shadow-hover)",
                  borderRadius: "var(--fri-radius-card)",
                }}
                className="fri-sheet-enter absolute right-0 mt-2 w-48 border p-2"
              >
                <div
                  style={{ color: "var(--fri-ink-muted)" }}
                  className="px-2 py-1 text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "切换当前工厂" : "Active Plant Scope"}
                </div>
                {SHELL_PLANTS.map((pl) => {
                  const isSelected = activePlant === pl;
                  return (
                    <button
                      key={pl}
                      type="button"
                      onClick={() => {
                        setActivePlant(pl);
                        onPlantSelect?.(pl);
                        setOpenMenu(null);
                      }}
                      style={{
                        backgroundColor: isSelected ? "var(--fri-surface-selected)" : "transparent",
                        color: isSelected ? "var(--fri-blue-ink)" : "var(--fri-ink)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-focus fri-row-interactive flex w-full items-center justify-between px-2.5 py-1.5 font-mono text-xs font-semibold"
                    >
                      <span>{pl}</span>
                      {isSelected ? <FriIcon icon={Check} size="xs" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Notification Bell Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("alerts")}
              aria-expanded={openMenu === "alerts"}
              aria-label={isZh ? "系统通知" : "Notifications"}
              style={{
                backgroundColor:
                  openMenu === "alerts" ? "var(--fri-blue-soft)" : "var(--fri-surface)",
                borderColor: openMenu === "alerts" ? "var(--fri-blue)" : "var(--fri-border)",
                color: openMenu === "alerts" ? "var(--fri-blue-ink)" : "var(--fri-ink-secondary)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="fri-focus relative flex h-8 w-8 items-center justify-center border transition-colors"
            >
              <FriIcon icon={Bell} size="xs" />
              {unreadCount > 0 ? (
                <span
                  style={{
                    backgroundColor: "var(--fri-negative)",
                    color: "var(--fri-ink-on-negative)",
                  }}
                  className="fri-tabular absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold"
                >
                  {unreadCount}
                </span>
              ) : null}
            </button>

            {openMenu === "alerts" ? (
              <div
                style={{
                  backgroundColor: "var(--fri-surface)",
                  borderColor: "var(--fri-border)",
                  boxShadow: "var(--fri-shadow-hover)",
                  borderRadius: "var(--fri-radius-card)",
                }}
                className="fri-sheet-enter absolute right-0 mt-2 w-72 border p-3 sm:w-80"
              >
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="text-xs font-bold">
                    {isZh ? "审批与作业提醒" : "Operations Alerts"} ({unreadCount})
                  </span>
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    style={{ color: "var(--fri-blue-ink)" }}
                    className="fri-focus text-[11px] font-semibold hover:underline"
                  >
                    {isZh ? "全部已读" : "Mark all read"}
                  </button>
                </div>
                <div className="space-y-1.5">
                  {notices.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => handleMarkRead(n.id)}
                      style={{
                        backgroundColor: n.unread ? "var(--fri-surface-selected)" : "var(--fri-bg)",
                        borderColor: "var(--fri-border-subtle)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-focus flex w-full flex-col gap-1 border p-2.5 text-left text-xs transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold">{n.code}</span>
                        <span
                          style={{ color: "var(--fri-ink-muted)" }}
                          className="font-mono text-[10px]"
                        >
                          {n.time}
                        </span>
                      </div>
                      <span style={{ color: "var(--fri-ink-secondary)" }} className="leading-snug">
                        {isZh ? n.title.zh : n.title.en}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Profile Avatar Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu("profile")}
              aria-expanded={openMenu === "profile"}
              aria-label={isZh ? "当前用户菜单" : "User Profile Menu"}
              style={{
                backgroundColor: "var(--fri-blue-soft)",
                color: "var(--fri-blue-soft-ink)",
                borderColor: openMenu === "profile" ? "var(--fri-blue)" : "transparent",
              }}
              className="fri-focus flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors"
            >
              KW
            </button>

            {openMenu === "profile" ? (
              <div
                style={{
                  backgroundColor: "var(--fri-surface)",
                  borderColor: "var(--fri-border)",
                  boxShadow: "var(--fri-shadow-hover)",
                  borderRadius: "var(--fri-radius-card)",
                }}
                className="fri-sheet-enter absolute right-0 mt-2 w-60 border p-3.5 text-xs"
              >
                <div className="flex items-center gap-2.5 pb-2.5">
                  <span
                    style={{
                      backgroundColor: "var(--fri-blue)",
                      color: "var(--fri-ink-on-blue)",
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                  >
                    KW
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-bold">Katrin Weber</div>
                    <div style={{ color: "var(--fri-ink-muted)" }} className="truncate text-[11px]">
                      {isZh ? "欧洲区采购总监" : "EU Lead Buyer"} · CC-EU-4200
                    </div>
                  </div>
                </div>
                <div
                  style={{ borderColor: "var(--fri-border-subtle)" }}
                  className="space-y-2 border-t pt-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setDelegationBadge((v) => !v)}
                    style={{
                      backgroundColor: delegationBadge
                        ? "var(--fri-positive-soft)"
                        : "var(--fri-bg)",
                      color: delegationBadge ? "var(--fri-positive-ink)" : "var(--fri-ink)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="fri-focus flex w-full items-center justify-between px-2.5 py-1.5 font-semibold"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FriIcon icon={UserCheck} size="xs" />
                      <span>{isZh ? "审批代理模式" : "Delegation Active"}</span>
                    </span>
                    <span className="font-mono text-[10px]">{delegationBadge ? "ON" : "OFF"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(null)}
                    style={{ color: "var(--fri-blue-ink)" }}
                    className="fri-focus w-full py-1 text-left font-semibold hover:underline"
                  >
                    {isZh ? "关闭会话面板" : "Close Menu"}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default function SapFioriPrimitivesLab({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [releasing, setReleasing] = React.useState(false);
  const [selectedKpi, setSelectedKpi] = React.useState<"otif" | "backlog">("otif");
  const [costCenter, setCostCenter] = React.useState("CC-EU-4200");
  const [touched, setTouched] = React.useState(false);
  const [autoMrp, setAutoMrp] = React.useState(true);
  const [stripVisible, setStripVisible] = React.useState(true);
  const [stripTone, setStripTone] = React.useState<Exclude<FriStatusTone, "neutral">>("info");
  const [stripMsg, setStripMsg] = React.useState<{ zh: string; en: string }>({
    zh: "午夜 MRP 物料需求计划已完成同步，共生成 14 笔自动补货建议。",
    en: "Overnight MRP run completed with 14 automated replenishment proposals.",
  });
  const [activePlantChip, setActivePlantChip] = React.useState<string>("DE-MUC-04");
  const [activeTone, setActiveTone] = React.useState<FriStatusTone>("positive");

  const costCenterError =
    touched && !/^CC-[A-Z]{2}-\d{4}$/.test(costCenter.trim())
      ? isZh
        ? "成本中心需符合格式 CC-XX-0000（例如 CC-EU-4200）。"
        : "Cost center must match format CC-XX-0000 (e.g. CC-EU-4200)."
      : undefined;

  const triggerRelease = () => {
    setReleasing(true);
    window.setTimeout(() => {
      setReleasing(false);
      setStripVisible(true);
      setStripTone("positive");
      setStripMsg({
        zh: `采购订单已放行至工厂 ${activePlantChip} 供应商网关。`,
        en: `Purchase order released to ${activePlantChip} supplier EDI gateway.`,
      });
    }, 550);
  };

  const triggerQuickAction = (tone: Exclude<FriStatusTone, "neutral">, zh: string, en: string) => {
    setStripVisible(true);
    setStripTone(tone);
    setStripMsg({ zh, en });
  };

  const filterChips = [
    { id: "DE-MUC-04", label: "DE-MUC-04", count: 14 },
    { id: "NL-RTM-02", label: "NL-RTM-02", count: 9 },
    { id: "PL-WRO-01", label: "PL-WRO-01", count: 6 },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar
        locale={locale}
        plant={activePlantChip}
        onPlantSelect={(pl) => setActivePlantChip(pl)}
        title={isZh ? "原语实验室" : "Primitives Lab"}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section className="fri-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <p
                style={{ color: "var(--fri-blue-ink)", fontFamily: "var(--fri-font-mono)" }}
                className="text-xs font-semibold tracking-[0.08em] uppercase"
              >
                NORDWERK SUPPLY ERP · HORIZON
              </p>
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.015em] sm:text-2xl"
              >
                {isZh ? "Horizon 企业工作台组件原语" : "Horizon Enterprise UI Primitives"}
              </h1>
              <p style={{ color: "var(--fri-ink-secondary)" }} className="max-w-2xl text-sm">
                {isZh
                  ? "涵盖 Shell Bar 顶栏交互、语义 KPI 磁贴、对象状态标签、视觉筛选芯片、消息条与成本中心输入校验。"
                  : "Interactive Horizon Shell Bar, semantic KPI tiles, Object Status badges, visual filter chips, Message Strips, and validated inputs."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { tone: "positive", zh: "合规放行", en: "Approved" },
                  { tone: "critical", zh: "待审异常", en: "Attention" },
                  { tone: "negative", zh: "库存阻断", en: "Blocked" },
                  { tone: "info", zh: "排程同步", en: "Scheduled" },
                ] as const
              ).map((item) => (
                <button
                  key={item.tone}
                  type="button"
                  onClick={() => setActiveTone(item.tone)}
                  className="fri-focus rounded-full transition-opacity hover:opacity-90"
                  aria-pressed={activeTone === item.tone}
                >
                  <FriObjectStatus tone={item.tone}>{isZh ? item.zh : item.en}</FriObjectStatus>
                </button>
              ))}
            </div>
          </div>
        </section>

        {stripVisible ? (
          <FriMessageStrip
            tone={stripTone}
            title={isZh ? stripMsg.zh : stripMsg.en}
            onDismiss={() => setStripVisible(false)}
          />
        ) : (
          <div className="fri-card flex items-center justify-between p-4">
            <span style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
              {isZh ? "消息条已折叠。" : "Message strip dismissed."}
            </span>
            <FriButton size="sm" variant="default" onClick={() => setStripVisible(true)}>
              {isZh ? "恢复消息条" : "Restore Message Strip"}
            </FriButton>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2">
          <FriKpiTile
            title={isZh ? "准时足额交付率 (OTIF)" : "On-Time In-Full (OTIF)"}
            subtitle={isZh ? "慕尼黑与鹿特丹工厂 · 30 日" : "Munich & Rotterdam · 30 Days"}
            value="96.4%"
            delta="+2.1%"
            tone="positive"
            trend="up"
            active={selectedKpi === "otif"}
            onClick={() => setSelectedKpi("otif")}
          />
          <FriKpiTile
            title={isZh ? "待审批采购积压" : "Pending PO Approval Backlog"}
            subtitle={isZh ? "需 24 小时内财务核准" : "Finance approval required within 24h"}
            value="€1.84M"
            unit="EUR"
            delta="+6.4%"
            tone="critical"
            trend="down"
            active={selectedKpi === "backlog"}
            onClick={() => setSelectedKpi("backlog")}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="fri-card min-w-0 space-y-4 p-5">
            <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
              {isZh ? "1. Horizon 按钮、视觉筛选芯片与开关" : "1. Buttons, Filter Chips & Switch"}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <FriButton variant="emphasized" loading={releasing} onClick={triggerRelease}>
                <FriIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "放行订单" : "Release Order"}</span>
              </FriButton>
              <FriButton
                variant="default"
                onClick={() =>
                  triggerQuickAction(
                    "info",
                    `采购单草稿已保存至成本中心 ${costCenter}。`,
                    `Draft saved under cost center ${costCenter}.`
                  )
                }
              >
                {isZh ? "保存草稿" : "Save Draft"}
              </FriButton>
              <FriButton
                variant="transparent"
                onClick={() =>
                  triggerQuickAction(
                    "info",
                    `正在查看 ${activePlantChip} 财务三单匹配凭证。`,
                    `Opened 3-way match ledger for plant ${activePlantChip}.`
                  )
                }
              >
                {isZh ? "查看凭证" : "View Ledger"}
              </FriButton>
              <FriButton
                variant="negative"
                onClick={() =>
                  triggerQuickAction(
                    "negative",
                    "已冻结异常发票 INV-90421，等待供应商重新对账。",
                    "Blocked variance invoice INV-90421 pending vendor reconciliation."
                  )
                }
              >
                {isZh ? "冻结发票" : "Block Invoice"}
              </FriButton>
            </div>

            {/* Visual Filter Chips */}
            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="space-y-2 border p-3.5"
            >
              <div
                style={{ color: "var(--fri-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
              >
                <FriIcon icon={Filter} size="xs" />
                <span>{isZh ? "工厂视觉筛选芯片" : "Plant Visual Filter Chips"}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {filterChips.map((chip) => {
                  const selected = activePlantChip === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setActivePlantChip(chip.id)}
                      style={{
                        backgroundColor: selected
                          ? "var(--fri-surface-selected)"
                          : "var(--fri-surface)",
                        borderColor: selected ? "var(--fri-blue)" : "var(--fri-border)",
                        color: selected ? "var(--fri-blue-ink)" : "var(--fri-ink)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-focus inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs font-semibold transition-colors"
                    >
                      <span>{chip.label}</span>
                      <span
                        style={{
                          backgroundColor: selected ? "var(--fri-blue)" : "var(--fri-neutral-soft)",
                          color: selected ? "var(--fri-ink-on-blue)" : "var(--fri-neutral-ink)",
                        }}
                        className="fri-tabular rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                      >
                        {chip.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="border px-4 py-1"
            >
              <FriSwitch
                checked={autoMrp}
                onChange={setAutoMrp}
                label={isZh ? "自动过账三单匹配发票" : "Auto-Post 3-Way Matched Invoices"}
                hint={
                  isZh
                    ? "采购单、收货单与供应商发票差异小于 0.5% 时自动核销。"
                    : "Clears supplier invoices automatically when PO and goods receipt variance is under 0.5%."
                }
              />
            </div>
          </div>

          <div className="fri-card min-w-0 space-y-4 p-5">
            <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
              {isZh ? "2. 成本中心输入与加载占位" : "2. Cost Center Validation & Loading"}
            </h2>
            <FriTextField
              id="fri-cc-input"
              label={isZh ? "归属成本中心 (Cost Center)" : "Assigned Cost Center"}
              required
              value={costCenter}
              onChange={(e) => {
                setTouched(true);
                setCostCenter(e.target.value);
              }}
              error={costCenterError}
              hint={isZh ? "标准格式：CC-EU-4200" : "Canonical format: CC-EU-4200"}
            />
            <div className="flex flex-wrap gap-2">
              <FriButton
                size="sm"
                variant="default"
                onClick={() => {
                  setTouched(true);
                  setCostCenter("INVALID-99");
                }}
              >
                {isZh ? "模拟错误态" : "Trigger Error"}
              </FriButton>
              <FriButton
                size="sm"
                variant="transparent"
                onClick={() => {
                  setTouched(true);
                  setCostCenter("CC-EU-4200");
                }}
              >
                {isZh ? "恢复合法值" : "Reset Valid"}
              </FriButton>
            </div>
            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="space-y-2.5 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <FriSkeleton className="h-3.5 w-32" />
                <FriBusyDots label={isZh ? "加载中" : "Loading"} />
              </div>
              <FriSkeleton className="h-3 w-full" />
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <p
                  style={{ color: "var(--fri-ink-muted)" }}
                  className="inline-flex items-center gap-1.5 text-[11px]"
                >
                  <FriIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? "同步工厂实时台账 · 支持键盘完整导航"
                      : "Live ledger sync · Full keyboard navigation"}
                  </span>
                </p>
                <FriObjectStatus tone={activeTone} showIcon={false}>
                  {activePlantChip}
                </FriObjectStatus>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
