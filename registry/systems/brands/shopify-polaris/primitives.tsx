import {
  AlertCircle,
  AlertTriangle,
  BarChart3,
  Bell,
  CheckCircle2,
  CreditCard,
  Home,
  Inbox,
  Info,
  Package,
  PackageCheck,
  Percent,
  Play,
  Receipt,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Truck,
  Users,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room geometric commerce parcel-tag emblem for Kestrel Goods / Polaris study.
 * Zero proprietary Shopify logos or trademarks.
 */
export function PolarisBagMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="var(--pol-brand)" />
      <rect
        x="0.75"
        y="0.75"
        width="26.5"
        height="26.5"
        rx="6.25"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      <path
        d="M8.5 11.25L14 7.75L19.5 11.25V17.75L14 21.25L8.5 17.75V11.25Z"
        stroke="var(--pol-brand-ink)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.25L14 14.5L19.5 11.25"
        stroke="var(--pol-brand-ink)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M14 14.5V21.25" stroke="var(--pol-emerald)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export type PolarisIconSize = "xs" | "sm" | "md" | "lg";

const POLARIS_ICON_SPECS: Record<PolarisIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.75 },
};

export function PolarisIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PolarisIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = POLARIS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export type PolarisProductArtId = "kettle" | "dripper" | "scale" | "beans";

/**
 * Clean-room industrial-design SVG product thumbnails for Kestrel Goods merchant catalog.
 */
export function PolarisProductThumb({
  kind,
  className = "h-12 w-12",
}: {
  kind: PolarisProductArtId;
  className?: string;
}) {
  if (kind === "kettle") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
        <rect width="64" height="64" rx="10" fill="var(--pol-surface-secondary)" />
        {/* Electric PID base */}
        <rect x="16" y="48" width="32" height="5" rx="2.5" fill="var(--pol-ink-strong)" />
        {/* Kettle matte body */}
        <path
          d="M21 47 L24 23 H40 L43 47 H21 Z"
          fill="var(--pol-brand)"
          stroke="var(--pol-ink-strong)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Lid & knob */}
        <path d="M23 23 H41" stroke="var(--pol-surface)" strokeWidth="1.5" strokeOpacity="0.6" />
        <rect x="29" y="17" width="6" height="4" rx="2" fill="var(--pol-ink-strong)" />
        {/* Gooseneck spout */}
        <path
          d="M22 42 C15 41 13 31 15 22 C16 19 18 18 20 18"
          stroke="var(--pol-ink-strong)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Counterbalanced handle */}
        <path
          d="M42 26 H47 C50 26 51 28 51 32 V39 C51 42 49 44 46 44 H42"
          stroke="var(--pol-ink-strong)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="50.5" r="1.4" fill="var(--pol-emerald)" />
      </svg>
    );
  }

  if (kind === "dripper") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
        <rect width="64" height="64" rx="10" fill="var(--pol-surface-secondary)" />
        {/* Server carafe */}
        <path
          d="M22 39 H42 L45 52 C45 53.5 43.8 55 42 55 H22 C20.2 55 19 53.5 19 52 L22 39 Z"
          fill="var(--pol-surface)"
          stroke="var(--pol-ink-strong)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Ceramic V02 dripper cone */}
        <path
          d="M15 16 H49 L38 38 H26 L15 16 Z"
          fill="var(--pol-surface)"
          stroke="var(--pol-ink-strong)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Vertical ceramic flutes */}
        <path
          d="M24 19 L29 35 M32 19 V35 M40 19 L35 35"
          stroke="var(--pol-ink-muted)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M23 49 H41" stroke="var(--pol-emerald)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "scale") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
        <rect width="64" height="64" rx="10" fill="var(--pol-surface-secondary)" />
        {/* Anodized platform */}
        <rect
          x="12"
          y="22"
          width="40"
          height="26"
          rx="5"
          fill="var(--pol-brand)"
          stroke="var(--pol-ink-strong)"
          strokeWidth="1.8"
        />
        <rect x="16" y="26" width="32" height="12" rx="2.5" fill="var(--pol-bg-inverse)" />
        {/* Digital LED readout lines */}
        <path
          d="M20 32 H30 M36 32 H44"
          stroke="var(--pol-emerald)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="21" cy="43" r="2" fill="var(--pol-surface)" fillOpacity="0.85" />
        <circle cx="43" cy="43" r="2" fill="var(--pol-surface)" fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="var(--pol-surface-secondary)" />
      <rect
        x="18"
        y="13"
        width="28"
        height="38"
        rx="5"
        fill="var(--pol-surface)"
        stroke="var(--pol-ink-strong)"
        strokeWidth="1.8"
      />
      <rect x="22" y="21" width="20" height="14" rx="2.5" fill="var(--pol-emerald-soft)" />
      <path
        d="M26 26 H38 M26 30 H34"
        stroke="var(--pol-emerald-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="42" r="2.5" fill="var(--pol-ink-strong)" />
    </svg>
  );
}

/**
 * Polaris Admin Analytics interactive sales area sparkline SVG.
 */
export function PolarisSalesChart({
  series,
  comparison,
  labels,
}: {
  series: number[];
  comparison: number[];
  labels: string[];
}) {
  const maxVal = Math.max(...series, ...comparison, 1);
  const w = 440;
  const h = 112;
  const padX = 12;
  const padY = 12;

  const toPoints = (arr: number[]) =>
    arr
      .map((v, i) => {
        const x = padX + (i / Math.max(1, arr.length - 1)) * (w - padX * 2);
        const y = h - padY - (v / maxVal) * (h - padY * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  const mainPts = toPoints(series);
  const compPts = toPoints(comparison);
  const areaPts = `${padX},${h - padY} ${mainPts} ${w - padX},${h - padY}`;

  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-28 w-full" aria-hidden="true">
        {[24, 58, 92].map((y) => (
          <line
            key={y}
            x1={padX}
            y1={y}
            x2={w - padX}
            y2={y}
            stroke="var(--pol-border)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
        ))}
        <polygon points={areaPts} fill="var(--pol-link)" fillOpacity="0.09" />
        <polyline
          points={compPts}
          fill="none"
          stroke="var(--pol-ink-muted)"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={mainPts}
          fill="none"
          stroke="var(--pol-link)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div
        style={{ fontFamily: "var(--pol-font-mono)", color: "var(--pol-ink-muted)" }}
        className="pol-tabular flex items-center justify-between px-1 text-[10px]"
      >
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export type PolarisAdminNavId =
  | "home"
  | "orders"
  | "products"
  | "customers"
  | "finances"
  | "settings";

/**
 * Authentic Shopify Admin Application Frame:
 * - Signature #1a1a1a Dark Global Top Bar with centered ⌘K search
 * - #ebebeb Left Admin Sidebar Rail with active white pill
 * - Rounded top-left #f1f1f1 Stone Workspace Canvas
 */
export function PolarisAdminFrame({
  activeNav = "home",
  unfulfilledBadge = 3,
  searchValue = "",
  onSearchChange,
  locale = "zh",
  children,
}: {
  activeNav?: PolarisAdminNavId;
  unfulfilledBadge?: number;
  searchValue?: string;
  onSearchChange?: (next: string) => void;
  locale?: "zh" | "en";
  children: React.ReactNode;
}) {
  const isZh = locale === "zh";
  const [selectedNav, setSelectedNav] = React.useState<PolarisAdminNavId>(activeNav);

  const navItems: Array<{
    id: PolarisAdminNavId;
    icon: typeof Home;
    label: { zh: string; en: string };
    badge?: number;
  }> = [
    { id: "home", icon: Home, label: { zh: "首页", en: "Home" } },
    { id: "orders", icon: Inbox, label: { zh: "订单", en: "Orders" }, badge: unfulfilledBadge },
    { id: "products", icon: Tag, label: { zh: "商品", en: "Products" } },
    { id: "customers", icon: Users, label: { zh: "客户", en: "Customers" } },
    { id: "finances", icon: BarChart3, label: { zh: "财务分析", en: "Analytics" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--pol-topbar-bg)",
        color: "var(--pol-ink)",
        fontFamily: "var(--pol-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Signature #1a1a1a Global Admin Top Bar */}
      <header
        style={{
          backgroundColor: "var(--pol-topbar-bg)",
          color: "var(--pol-topbar-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
      >
        <div className="flex items-center gap-2.5">
          <PolarisBagMark className="h-7 w-7" />
          <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--pol-topbar-ink)]">
            Kestrel Goods
          </span>
        </div>

        {/* Centered Global Admin Search Bar */}
        <div
          style={{
            backgroundColor: "var(--pol-topbar-surface)",
            borderColor: "var(--pol-topbar-border)",
          }}
          className="flex w-full max-w-md flex-1 items-center gap-2 rounded-[8px] border px-3 py-1.5 sm:w-auto"
        >
          <PolarisIcon icon={Search} size="xs" className="text-[var(--pol-topbar-muted)]" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            readOnly={!onSearchChange}
            aria-label={
              isZh ? "全局搜索订单、商品或客户" : "Search admin orders, products, customers"
            }
            placeholder={isZh ? "搜索订单、商品、客户…" : "Search orders, products, customers…"}
            className="w-full min-w-0 bg-transparent text-xs text-[var(--pol-topbar-ink)] outline-none placeholder:text-[var(--pol-topbar-muted)]"
          />
          <kbd
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "var(--pol-topbar-muted)",
              fontFamily: "var(--pol-font-mono)",
            }}
            className="hidden shrink-0 rounded px-1.5 py-0.5 text-[10px] sm:inline"
          >
            ⌘K
          </kbd>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--pol-topbar-surface)",
              borderColor: "var(--pol-topbar-border)",
            }}
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-[8px] border text-[var(--pol-topbar-ink)]"
            aria-hidden="true"
          >
            <PolarisIcon icon={Bell} size="xs" />
            <span
              style={{ backgroundColor: "var(--pol-emerald)" }}
              className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full"
            />
          </span>
          <span
            style={{
              backgroundColor: "var(--pol-emerald)",
              color: "#ffffff",
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-semibold"
          >
            <span>KG</span>
            <span className="hidden text-[11px] font-medium sm:inline">
              {isZh ? "旗舰店" : "Flagship"}
            </span>
          </span>
        </div>
      </header>

      {/* Admin Body: #ebebeb Left Rail + Rounded #f1f1f1 Stone Main Sheet */}
      <div className="flex min-w-0 flex-1 flex-col md:flex-row">
        {/* Left Navigation Rail */}
        <aside
          style={{
            backgroundColor: "var(--pol-bg-nav)",
            borderColor: "var(--pol-border)",
          }}
          className="flex shrink-0 flex-row items-center gap-1 overflow-x-auto border-b px-3 py-2 md:w-52 md:flex-col md:items-stretch md:justify-between md:rounded-tl-[12px] md:border-r md:border-b-0 md:p-3"
        >
          <div className="flex flex-row gap-1 md:flex-col">
            {navItems.map((item) => {
              const isActive = selectedNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedNav(item.id)}
                  style={{
                    backgroundColor: isActive ? "var(--pol-surface)" : "transparent",
                    color: isActive ? "var(--pol-ink-strong)" : "var(--pol-ink-secondary)",
                    boxShadow: isActive ? "var(--pol-shadow-100)" : "none",
                  }}
                  className="pol-focus flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 text-xs font-semibold transition-colors hover:bg-[var(--pol-surface-hover)] hover:text-[var(--pol-ink-strong)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <PolarisIcon icon={item.icon} size="sm" />
                    <span>{item.label[locale]}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 ? (
                    <span
                      style={{
                        backgroundColor: "var(--pol-neutral-badge-bg)",
                        color: "var(--pol-neutral-badge-ink)",
                      }}
                      className="pol-tabular rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold"
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}

            <div className="hidden pt-4 md:block">
              <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[var(--pol-ink-muted)]">
                {isZh ? "销售渠道" : "Sales channels"}
              </div>
              <div className="space-y-0.5 text-xs font-medium text-[var(--pol-ink-secondary)]">
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <PolarisIcon icon={Store} size="xs" />
                  <span>{isZh ? "线上商店" : "Online Store"}</span>
                </div>
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <PolarisIcon icon={ShoppingBag} size="xs" />
                  <span>Point of Sale</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden border-t border-[var(--pol-border)] pt-2 md:block">
            <button
              type="button"
              onClick={() => setSelectedNav("settings")}
              style={{
                backgroundColor: selectedNav === "settings" ? "var(--pol-surface)" : "transparent",
                color:
                  selectedNav === "settings" ? "var(--pol-ink-strong)" : "var(--pol-ink-secondary)",
              }}
              className="pol-focus flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-xs font-semibold hover:bg-[var(--pol-surface-hover)]"
            >
              <PolarisIcon icon={Settings} size="sm" />
              <span>{isZh ? "商店设置" : "Settings"}</span>
            </button>
          </div>
        </aside>

        {/* Main Calm Stone Admin Canvas */}
        <main
          style={{ backgroundColor: "var(--pol-bg)" }}
          className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export function PolarisSpinner({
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
      ? { width: 28, height: 28, borderWidth: 3 }
      : size === "md"
        ? { width: 18, height: 18, borderWidth: 2 }
        : { width: 14, height: 14, borderWidth: 2 };
  return (
    <span
      role="status"
      aria-label={label}
      style={dims}
      className={`pol-spinner shrink-0 ${className}`}
    />
  );
}

export function PolarisSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`pol-skeleton ${className}`} />;
}

export function PolarisTextField({
  id,
  label,
  suffix,
  helperText,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  suffix?: string;
  helperText?: string;
  error?: string;
}) {
  const errId = error ? `${id}-error` : undefined;
  return (
    <div className="space-y-1">
      {label ? (
        <label htmlFor={id} className="block text-xs font-medium text-[var(--pol-ink-strong)]">
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--pol-critical-fill)" : "var(--pol-border-input)",
          backgroundColor: "var(--pol-surface)",
        }}
        className="flex items-center overflow-hidden rounded-[8px] border"
      >
        <input
          id={id}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={errId}
          style={{
            color: "var(--pol-ink-strong)",
            fontFamily: "var(--pol-font-sans)",
          }}
          className={`pol-focus h-9 min-w-0 flex-1 bg-transparent px-3 text-[13px] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          {...props}
        />
        {suffix ? (
          <span
            style={{
              backgroundColor: "var(--pol-surface-secondary)",
              borderColor: "var(--pol-border)",
              fontFamily: "var(--pol-font-mono)",
            }}
            className="shrink-0 border-l px-2.5 py-2 text-[11px] text-[var(--pol-ink-secondary)]"
          >
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          className="text-[11.5px] font-medium text-[var(--pol-critical-fill)]"
        >
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[11.5px] text-[var(--pol-ink-secondary)]">{helperText}</p>
      ) : null}
    </div>
  );
}

export interface PolarisButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "critical" | "plain" | "emerald";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function PolarisButton({
  variant = "secondary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: PolarisButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5 rounded-[7px]"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2 rounded-[9px]"
        : "h-8 px-3 text-[13px] gap-1.5 rounded-[8px]";

  const variantClass =
    variant === "primary"
      ? "pol-btn-primary"
      : variant === "secondary"
        ? "pol-btn-secondary"
        : variant === "critical"
          ? "pol-btn-critical"
          : variant === "emerald"
            ? "hover:brightness-95"
            : "hover:underline";

  const extraStyle: React.CSSProperties =
    variant === "emerald"
      ? {
          backgroundColor: "var(--pol-emerald-btn, var(--pol-emerald))",
          color: "var(--pol-on-color)",
          boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.24), inset 0 -1px 0 1px rgba(1,75,64,0.7)",
        }
      : variant === "plain"
        ? {
            backgroundColor: "transparent",
            color: "var(--pol-link)",
          }
        : {};

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--pol-font-sans)",
        ...extraStyle,
        ...style,
      }}
      className={[
        "pol-btn inline-flex select-none items-center justify-center font-medium whitespace-nowrap cursor-pointer",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        variantClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <PolarisSpinner
          size="sm"
          className={
            variant === "primary"
              ? "!border-[var(--pol-brand-ink)]/30 !border-t-[var(--pol-brand-ink)]"
              : variant === "critical" || variant === "emerald"
                ? "!border-white/30 !border-t-white"
                : ""
          }
        />
      ) : null}
      {children}
    </button>
  );
}

export function PolarisCard({
  subdued = false,
  className = "",
  style,
  children,
}: {
  subdued?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: subdued ? "var(--pol-surface-secondary)" : "var(--pol-surface)",
        boxShadow: "var(--pol-shadow-bevel)",
        borderRadius: "var(--pol-radius-lg)",
        ...style,
      }}
      className={`min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

export type PolarisTone = "neutral" | "success" | "info" | "attention" | "warning" | "critical";

export type PolarisBadgeProgress = "complete" | "partiallyComplete" | "incomplete";

const BADGE_TOKENS: Record<PolarisTone, { bg: string; ink: string; dot: string }> = {
  neutral: {
    bg: "var(--pol-neutral-badge-bg)",
    ink: "var(--pol-neutral-badge-ink)",
    dot: "var(--pol-ink-secondary)",
  },
  success: {
    bg: "var(--pol-success-badge-bg)",
    ink: "var(--pol-success-ink)",
    dot: "var(--pol-success-fill)",
  },
  info: {
    bg: "var(--pol-info-badge-bg)",
    ink: "var(--pol-info-ink)",
    dot: "var(--pol-info-fill)",
  },
  attention: {
    bg: "var(--pol-attention-badge-bg)",
    ink: "var(--pol-attention-ink)",
    dot: "var(--pol-attention-fill)",
  },
  warning: {
    bg: "var(--pol-warning-badge-bg)",
    ink: "var(--pol-warning-ink)",
    dot: "var(--pol-warning-fill)",
  },
  critical: {
    bg: "var(--pol-critical-badge-bg)",
    ink: "var(--pol-critical-ink)",
    dot: "var(--pol-critical-fill)",
  },
};

export function PolarisBadge({
  tone = "neutral",
  progress,
  children,
}: {
  tone?: PolarisTone;
  progress?: PolarisBadgeProgress;
  children: React.ReactNode;
}) {
  const t = BADGE_TOKENS[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        fontFamily: "var(--pol-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] leading-4 font-medium whitespace-nowrap"
    >
      {progress ? (
        <span
          aria-hidden="true"
          style={{
            borderColor: t.dot,
            backgroundColor: progress === "complete" ? t.dot : "transparent",
            backgroundImage:
              progress === "partiallyComplete"
                ? `linear-gradient(90deg, ${t.dot} 50%, transparent 50%)`
                : undefined,
          }}
          className="inline-block h-2 w-2 shrink-0 rounded-full border-[1.5px]"
        />
      ) : null}
      {children}
    </span>
  );
}

const BANNER_TOKENS: Record<
  Exclude<PolarisTone, "neutral">,
  {
    bg: string;
    border: string;
    ink: string;
    accent: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  success: {
    bg: "var(--pol-success-bg)",
    border: "var(--pol-success-border)",
    ink: "var(--pol-success-ink)",
    accent: "var(--pol-success-fill)",
    icon: CheckCircle2,
  },
  info: {
    bg: "var(--pol-info-bg)",
    border: "var(--pol-info-border)",
    ink: "var(--pol-info-ink)",
    accent: "var(--pol-info-fill)",
    icon: Info,
  },
  attention: {
    bg: "var(--pol-attention-bg)",
    border: "var(--pol-attention-border)",
    ink: "var(--pol-attention-ink)",
    accent: "var(--pol-attention-fill)",
    icon: AlertCircle,
  },
  warning: {
    bg: "var(--pol-warning-bg)",
    border: "var(--pol-warning-border)",
    ink: "var(--pol-warning-ink)",
    accent: "var(--pol-warning-fill)",
    icon: AlertTriangle,
  },
  critical: {
    bg: "var(--pol-critical-bg)",
    border: "var(--pol-critical-border)",
    ink: "var(--pol-critical-ink)",
    accent: "var(--pol-critical-fill)",
    icon: AlertCircle,
  },
};

export function PolarisBanner({
  tone = "info",
  title,
  actionLabel,
  onAction,
  onDismiss,
  children,
}: {
  tone?: Exclude<PolarisTone, "neutral">;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  children?: React.ReactNode;
}) {
  const b = BANNER_TOKENS[tone];
  const IconComp = b.icon;

  return (
    <div
      role="status"
      style={{
        backgroundColor: "var(--pol-surface)",
        boxShadow: "var(--pol-shadow-bevel)",
        borderRadius: "var(--pol-radius-lg)",
      }}
      className="pol-appear min-w-0 overflow-hidden"
    >
      <div
        style={{
          backgroundColor: b.bg,
          borderBottom: children ? `1px solid ${b.border}` : "none",
          color: b.ink,
        }}
        className="flex items-center justify-between gap-2 px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span style={{ color: b.accent }} className="shrink-0">
            <PolarisIcon icon={IconComp} size="sm" />
          </span>
          <span className="truncate text-[13px] font-semibold">{title}</span>
        </div>
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss banner"
            style={{ color: b.ink }}
            className="pol-focus shrink-0 cursor-pointer rounded-[6px] p-1 opacity-75 hover:opacity-100"
          >
            <PolarisIcon icon={X} size="xs" />
          </button>
        ) : null}
      </div>
      {children || actionLabel ? (
        <div className="space-y-2.5 px-3.5 py-3 text-[13px] leading-relaxed text-[var(--pol-ink)]">
          {children ? <div>{children}</div> : null}
          {actionLabel ? (
            <div>
              <PolarisButton variant="secondary" size="sm" onClick={onAction}>
                {actionLabel}
              </PolarisButton>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function PolarisSwitch({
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
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--pol-brand)" : "var(--pol-border-strong)",
      }}
      className="pol-btn pol-focus inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--pol-brand-ink)" : "var(--pol-on-color)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.22)",
        }}
        className={`block h-4 w-4 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function PolarisTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div role="tablist" className="flex min-w-0 flex-wrap items-center gap-1">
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
              backgroundColor: active ? "var(--pol-surface-selected)" : "transparent",
              color: active ? "var(--pol-ink-strong)" : "var(--pol-ink-secondary)",
              fontFamily: "var(--pol-font-sans)",
            }}
            className="pol-btn pol-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap hover:bg-[var(--pol-surface-hover)]"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active ? "var(--pol-surface)" : "var(--pol-surface-tertiary)",
                  color: "var(--pol-ink-secondary)",
                }}
                className="pol-tabular rounded-full px-1.5 py-0.5 text-[11px] font-medium"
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

export function PolarisMetricValue({
  label,
  value,
  delta,
  tone = "success",
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: PolarisTone;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <div className="text-xs font-medium text-[var(--pol-ink-secondary)]">{label}</div>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="pol-tabular text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)]">
          {value}
        </span>
        {delta ? <PolarisBadge tone={tone}>{delta}</PolarisBadge> : null}
      </div>
    </div>
  );
}

type ShadowTier = "bevel" | "shadow-200" | "shadow-300" | "btn-primary";

const SHADOW_PRESETS: {
  id: ShadowTier;
  name: { zh: string; en: string };
  usage: { zh: string; en: string };
  token: string;
  formula: string;
}[] = [
  {
    id: "bevel",
    name: { zh: "Card Micro-Bevel", en: "Card Micro-Bevel" },
    usage: {
      zh: "所有商家卡片、IndexTable 与表单面板的核心微斜面质感",
      en: "Default cardstock elevation for Cards, IndexTables, and forms",
    },
    token: "--pol-shadow-bevel",
    formula:
      "0 1px 0 0 rgba(0, 0, 0, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.6), 0 0 0 1px rgba(0, 0, 0, 0.06)",
  },
  {
    id: "shadow-200",
    name: { zh: "Shadow 200 · 轻浮层", en: "Shadow 200 · Lifted" },
    usage: {
      zh: "批量操作条、迷你统计气泡与固定页眉",
      en: "Batch action bars, floating KPI callouts, sticky bars",
    },
    token: "--pol-shadow-200",
    formula: "0 3px 1px -1px rgba(26, 26, 26, 0.07), 0 1px 0 0 rgba(0, 0, 0, 0.08)",
  },
  {
    id: "shadow-300",
    name: { zh: "Shadow 300 · 弹层菜单", en: "Shadow 300 · Popover" },
    usage: {
      zh: "筛选下拉菜单、操作列表与批量发货确认浮窗",
      en: "Filter dropdowns, action menus, and fulfillment popovers",
    },
    token: "--pol-shadow-300",
    formula: "0 4px 6px -2px rgba(26, 26, 26, 0.20), 0 0 0 1px rgba(0, 0, 0, 0.06)",
  },
  {
    id: "btn-primary",
    name: { zh: "Charcoal Primary Sheen", en: "Charcoal Primary Sheen" },
    usage: {
      zh: "标志性 #303030 主按钮顶部镜面高光与底部压边阴影",
      en: "Signature #303030 primary button specular top highlight + lower rim",
    },
    token: "--pol-shadow-btn-primary",
    formula:
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 1px rgba(0, 0, 0, 0.72), inset 0 0 0 1px #303030",
  },
];

export default function ShopifyPolarisPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [shadowTier, setShadowTier] = React.useState<ShadowTier>("bevel");
  const [sheenEnabled, setSheenEnabled] = React.useState(true);
  const [simulatedPress, setSimulatedPress] = React.useState(false);
  const [badgeProgress, setBadgeProgress] = React.useState<PolarisBadgeProgress>("complete");
  const [bannerTone, setBannerTone] = React.useState<Exclude<PolarisTone, "neutral">>("warning");
  const [bannerDismissed, setBannerDismissed] = React.useState(false);
  const [selectedIcon, setSelectedIcon] = React.useState("bag");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceKey, setRaceKey] = React.useState(0);

  const activePreset = SHADOW_PRESETS.find((p) => p.id === shadowTier) ?? SHADOW_PRESETS[0];

  const replayMotion = () => {
    setRaceOn(false);
    setRaceKey((k) => k + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  const commerceIcons = [
    { id: "bag", icon: ShoppingBag, label: isZh ? "订单 Orders" : "Orders" },
    { id: "pkg", icon: Package, label: isZh ? "商品 Products" : "Products" },
    { id: "fulfill", icon: PackageCheck, label: isZh ? "履约 Fulfill" : "Fulfill" },
    { id: "truck", icon: Truck, label: isZh ? "物流 Shipping" : "Shipping" },
    { id: "tag", icon: Tag, label: isZh ? "折扣 Discounts" : "Discounts" },
    { id: "chart", icon: BarChart3, label: isZh ? "分析 Analytics" : "Analytics" },
    { id: "card", icon: CreditCard, label: isZh ? "结算 Payouts" : "Payouts" },
    { id: "store", icon: Store, label: isZh ? "渠道 Channels" : "Channels" },
  ];

  const bannerCopy: Record<
    Exclude<PolarisTone, "neutral">,
    { title: string; body: string; action: string }
  > = {
    success: {
      title: isZh ? "12 笔订单已完成打单与发货" : "12 orders fulfilled and labels purchased",
      body: isZh
        ? "所有物流追踪号已同步至顾客邮件与前台订单查询页，平均履约耗时 1.4 小时。"
        : "Tracking numbers have been emailed to customers and synced to the storefront order tracker.",
      action: isZh ? "查看货运批次" : "View shipping manifest",
    },
    info: {
      title: isZh ? "自动结汇将于明日 09:00 触发" : "Scheduled payout arrives tomorrow at 09:00",
      body: isZh
        ? "本期可结算净额 $14,820.40 已通过风控核验，将自动划转至尾号 4829 商户结算账户。"
        : "Net payout of $14,820.40 passed settlement checks and is queued for bank account ending in 4829.",
      action: isZh ? "查看结算明细" : "View payout breakdown",
    },
    attention: {
      title: isZh ? "有 4 笔高额订单等待人工核单" : "4 high-value orders await fulfillment review",
      body: isZh
        ? "收货地址与账单邮编存在轻度偏差，建议在打印快递单前复核买家联系信息。"
        : "Shipping ZIP differs slightly from billing address. Review buyer details before printing labels.",
      action: isZh ? "立即核单" : "Review flagged orders",
    },
    warning: {
      title: isZh
        ? "手冲温控壶（哑光黑）库存仅剩 6 件"
        : "Low stock: Pour-Over Kettle (Matte Black) has 6 left",
      body: isZh
        ? "按近 7 日销量预测，该 SKU 将在 48 小时内售罄。可开启缺货预售或发起采购补货。"
        : "At current 7-day sell-through velocity, this SKU will sell out within 48 hours.",
      action: isZh ? "生成补货采购单" : "Create purchase order",
    },
    critical: {
      title: isZh ? "欧盟 VAT 税务登记号校验失败" : "EU VAT registration validation failed",
      body: isZh
        ? "在更新有效 VAT 编号前，发往德国与法国的订单将暂停自动代扣增值税计算。"
        : "Automated VAT collection for Germany and France is paused until a valid registration ID is saved.",
      action: isZh ? "修复税务配置" : "Update tax registration",
    },
  };

  const motionTracks = [
    {
      name: isZh ? "物理按压内陷 · 50ms" : "Button Press Inset · 50ms",
      ms: 50,
      curve: "cubic-bezier(0.19, 0.91, 0.38, 1)",
      color: "var(--pol-brand)",
    },
    {
      name: isZh ? "表格行悬停 · 100ms" : "IndexTable Row Hover · 100ms",
      ms: 100,
      curve: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      color: "var(--pol-link)",
    },
    {
      name: isZh ? "筛选标签切换 · 150ms" : "Filter Tab Switch · 150ms",
      ms: 150,
      curve: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      color: "var(--pol-emerald)",
    },
    {
      name: isZh ? "批量操作条显现 · 200ms" : "Batch Action Bar Reveal · 200ms",
      ms: 200,
      curve: "cubic-bezier(0.19, 0.91, 0.38, 1)",
      color: "var(--pol-warning-fill)",
    },
  ];

  const activeBanner = bannerCopy[bannerTone];

  return (
    <div
      style={{
        backgroundColor: "var(--pol-bg)",
        color: "var(--pol-ink)",
        fontFamily: "var(--pol-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header Bar */}
        <PolarisCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <PolarisBagMark className="h-6 w-6" />
                <span className="text-xs font-semibold tracking-[0.02em] text-[var(--pol-ink-secondary)] uppercase">
                  {isZh ? "Shopify Polaris v13 原语实验室" : "Shopify Polaris v13 Primitives Lab"}
                </span>
                <PolarisBadge tone="success" progress="complete">
                  {isZh ? "实测 Token 对齐" : "Token Calibrated"}
                </PolarisBadge>
              </div>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)] sm:text-2xl">
                {isZh
                  ? "冷静石灰画布、微斜面投影与触感商家控件"
                  : "Calm Stone Canvas, Micro-Bevel Optics & Tactile Merchant Controls"}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--pol-ink-secondary)]">
                {isZh
                  ? "基于 @shopify/polaris-tokens 实测参数构建：检验卡片微斜面、#303030 深炭主按钮镜面高光、五态语义徽章与横幅、1.75px 电商图标及干脆的商家微动效。"
                  : "Grounded in live @shopify/polaris-tokens: inspect card micro-bevels, #303030 primary charcoal sheen, 5-tone semantic badges & banners, 1.75px commerce icons, and crisp merchant motion."}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <PolarisButton variant="secondary" size="md">
                <PolarisIcon icon={Receipt} size="sm" />
                <span>{isZh ? "导出 Token" : "Export tokens"}</span>
              </PolarisButton>
              <PolarisButton variant="primary" size="md">
                <PolarisIcon icon={PackageCheck} size="sm" />
                <span>{isZh ? "保存变更" : "Save changes"}</span>
              </PolarisButton>
            </div>
          </div>
        </PolarisCard>

        {/* 1. Bevel Shadow & Primary Button Sheen Inspector */}
        <section className="grid gap-5 lg:grid-cols-12">
          <PolarisCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                  {isZh
                    ? "1. Polaris 微斜面阴影与按钮高光检查器"
                    : "1. Polaris Micro-Bevel & Primary Button Sheen Inspector"}
                </h2>
                <p className="text-xs text-[var(--pol-ink-secondary)]">
                  {isZh
                    ? "点击阴影层级或开关顶部镜面高光，直观看见 Polaris 的物理触感来源"
                    : "Switch elevation tiers or toggle the specular sheen & press inset live"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SHADOW_PRESETS.map((preset) => {
                const active = preset.id === shadowTier;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setShadowTier(preset.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--pol-surface)"
                        : "var(--pol-surface-secondary)",
                      boxShadow: active
                        ? `var(${preset.token}), 0 0 0 2px var(--pol-focus)`
                        : `var(${preset.token})`,
                      color:
                        preset.id === "btn-primary" && active
                          ? "var(--pol-ink-strong)"
                          : "var(--pol-ink)",
                    }}
                    className="pol-btn min-w-0 cursor-pointer rounded-[10px] p-3 text-left"
                  >
                    <div
                      style={{ fontFamily: "var(--pol-font-mono)" }}
                      className="truncate text-[10.5px] font-medium text-[var(--pol-link)]"
                    >
                      {preset.token}
                    </div>
                    <div className="mt-2 text-xs font-semibold text-[var(--pol-ink-strong)]">
                      {preset.name[locale]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Stage */}
            <div
              style={{
                backgroundColor: "var(--pol-bg)",
                borderColor: "var(--pol-border)",
              }}
              className="rounded-[10px] border p-5"
            >
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onMouseDown={() => setSimulatedPress(true)}
                      onMouseUp={() => setSimulatedPress(false)}
                      onMouseLeave={() => setSimulatedPress(false)}
                      style={{
                        backgroundColor: "var(--pol-brand)",
                        backgroundImage: sheenEnabled ? "var(--pol-brand-sheen)" : "none",
                        color: "var(--pol-brand-ink)",
                        boxShadow: simulatedPress
                          ? "var(--pol-shadow-btn-primary-active)"
                          : sheenEnabled
                            ? "var(--pol-shadow-btn-primary)"
                            : "none",
                        transform: simulatedPress ? "translateY(0.5px)" : "none",
                      }}
                      className="pol-btn pol-focus inline-flex h-9 cursor-pointer items-center gap-2 rounded-[8px] px-4 text-[13px] font-medium whitespace-nowrap"
                    >
                      <PolarisIcon icon={PackageCheck} size="sm" />
                      <span>{isZh ? "立即发货 (按住测试)" : "Fulfill order (hold)"}</span>
                    </button>
                    <PolarisButton variant="secondary" size="md">
                      {isZh ? "打印面单" : "Print label"}
                    </PolarisButton>
                    <PolarisButton variant="critical" size="md">
                      {isZh ? "退款" : "Refund"}
                    </PolarisButton>
                  </div>
                  <p className="text-[11.5px] text-[var(--pol-ink-secondary)]">
                    {activePreset.usage[locale]}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2">
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--pol-ink)]">
                    <PolarisSwitch
                      checked={sheenEnabled}
                      onChange={setSheenEnabled}
                      ariaLabel="Toggle primary button specular sheen"
                    />
                    <span>{isZh ? "顶部高光微斜面" : "Specular sheen"}</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--pol-ink)]">
                    <PolarisSwitch
                      checked={simulatedPress}
                      onChange={setSimulatedPress}
                      ariaLabel="Simulate pressed inset state"
                    />
                    <span>{isZh ? "锁定按压内陷态" : "Lock pressed inset"}</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <pre
                style={{
                  backgroundColor: "var(--pol-surface-secondary)",
                  borderColor: "var(--pol-border)",
                  color: "var(--pol-ink)",
                  fontFamily: "var(--pol-font-mono)",
                }}
                className="max-w-full whitespace-pre-wrap break-words rounded-[8px] border p-3 text-[11px] leading-relaxed"
              >
                <code>{`${activePreset.token}: ${activePreset.formula};`}</code>
              </pre>
            </div>
          </PolarisCard>

          {/* 2. Semantic Tone Badges & Progress Dots */}
          <PolarisCard className="flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "2. 五态语义徽章与进度点" : "2. 5-Tone Status Badges"}
                </h2>
                <PolarisTabs
                  value={badgeProgress}
                  onChange={setBadgeProgress}
                  tabs={[
                    { id: "complete", label: isZh ? "完成" : "Done" },
                    { id: "partiallyComplete", label: isZh ? "部分" : "Partial" },
                    { id: "incomplete", label: isZh ? "待办" : "Open" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <PolarisBadge tone="success" progress={badgeProgress}>
                  {isZh ? "已收款 · Success" : "Paid · Success"}
                </PolarisBadge>
                <PolarisBadge tone="info" progress={badgeProgress}>
                  {isZh ? "运输中 · Info" : "In transit · Info"}
                </PolarisBadge>
                <PolarisBadge tone="attention" progress={badgeProgress}>
                  {isZh ? "待发货 · Attention" : "Unfulfilled · Attention"}
                </PolarisBadge>
                <PolarisBadge tone="warning" progress={badgeProgress}>
                  {isZh ? "低库存 · Warning" : "Low stock · Warning"}
                </PolarisBadge>
                <PolarisBadge tone="critical" progress={badgeProgress}>
                  {isZh ? "拒付争议 · Critical" : "Chargeback · Critical"}
                </PolarisBadge>
                <PolarisBadge tone="neutral" progress={badgeProgress}>
                  {isZh ? "已归档 · Neutral" : "Archived · Neutral"}
                </PolarisBadge>
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--pol-border)",
                backgroundColor: "var(--pol-surface-secondary)",
              }}
              className="grid grid-cols-2 gap-3 rounded-[10px] border p-3.5"
            >
              <PolarisMetricValue
                label={isZh ? "今日成交额 GMV" : "Today's GMV"}
                value="$28,490.50"
                delta="+14.2%"
                tone="success"
              />
              <PolarisMetricValue
                label={isZh ? "履约达成率" : "Fulfillment SLA"}
                value="98.6%"
                delta={isZh ? "稳定" : "Healthy"}
                tone="info"
              />
            </div>
          </PolarisCard>
        </section>

        {/* 3. Interactive Banner System */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
              {isZh ? "3. 商家横幅通知体系 (Banner Callouts)" : "3. Polaris Banner Callout System"}
            </h2>
            <PolarisTabs
              value={bannerTone}
              onChange={(t) => {
                setBannerTone(t);
                setBannerDismissed(false);
              }}
              tabs={[
                { id: "success", label: "Success" },
                { id: "info", label: "Info" },
                { id: "attention", label: "Attention" },
                { id: "warning", label: "Warning" },
                { id: "critical", label: "Critical" },
              ]}
            />
          </div>

          {bannerDismissed ? (
            <PolarisCard subdued className="flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="text-[13px] text-[var(--pol-ink-secondary)]">
                {isZh
                  ? "横幅已关闭，点击右侧重新触发通知横幅。"
                  : "Banner dismissed. Restore to inspect tone header."}
              </span>
              <PolarisButton
                variant="secondary"
                size="sm"
                onClick={() => setBannerDismissed(false)}
              >
                <PolarisIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重新显示横幅" : "Restore banner"}</span>
              </PolarisButton>
            </PolarisCard>
          ) : (
            <PolarisBanner
              tone={bannerTone}
              title={activeBanner.title}
              actionLabel={activeBanner.action}
              onDismiss={() => setBannerDismissed(true)}
            >
              {activeBanner.body}
            </PolarisBanner>
          )}
        </section>

        {/* 4. 1.75px Commerce Iconography & 5. Snappy Merchant Motion Lab */}
        <section className="grid gap-5 lg:grid-cols-12">
          <PolarisCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "4. 1.75px 电商校准图标" : "4. 1.75px Commerce Iconography"}
                </h2>
                <p className="text-xs text-[var(--pol-ink-secondary)]">
                  {isZh
                    ? "圆润端头 + 20px 视觉栅格，适配高密度后台导航"
                    : "Rounded stroke caps calibrated for 13–14px admin density"}
                </p>
              </div>
              <span
                style={{ fontFamily: "var(--pol-font-mono)" }}
                className="text-[11px] text-[var(--pol-ink-muted)]"
              >
                strokeWidth=1.75
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {commerceIcons.map((item) => {
                const active = selectedIcon === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIcon(item.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--pol-surface-selected)"
                        : "var(--pol-surface-secondary)",
                      borderColor: active ? "var(--pol-ink)" : "var(--pol-border)",
                    }}
                    className="pol-btn pol-focus flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-[8px] border px-2 py-3 text-center"
                  >
                    <PolarisIcon
                      icon={item.icon}
                      size="lg"
                      className={
                        active ? "text-[var(--pol-ink-strong)]" : "text-[var(--pol-ink-secondary)]"
                      }
                    />
                    <span className="truncate text-[11.5px] font-medium text-[var(--pol-ink)]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--pol-border)] pt-3 text-xs text-[var(--pol-ink-secondary)]">
              <div className="flex items-center gap-2">
                <PolarisIcon icon={ShieldCheck} size="sm" className="text-[var(--pol-emerald)]" />
                <span>
                  {isZh
                    ? "纯洁净室几何徽标 · 零商标风险"
                    : "Clean-room geometric glyph · zero trademark assets"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <PolarisIcon icon={Percent} size="xs" />
                <PolarisIcon icon={Sparkles} size="xs" />
              </div>
            </div>
          </PolarisCard>

          <PolarisCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "5. 干脆商家微动效赛道" : "5. Snappy Merchant Motion Lab"}
                </h2>
                <p className="text-xs text-[var(--pol-ink-secondary)]">
                  {isZh
                    ? "50ms–200ms 零回弹减速，高频运营操作更省力"
                    : "50ms–200ms zero-overshoot timing built for high-frequency admin tasks"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <PolarisButton variant="secondary" size="sm" onClick={() => setSlowMo((s) => !s)}>
                  {slowMo ? "4× Slow" : "1× Live"}
                </PolarisButton>
                <PolarisButton variant="primary" size="sm" onClick={replayMotion}>
                  <PolarisIcon icon={Play} size="xs" />
                  <span>{isZh ? "重播" : "Replay"}</span>
                </PolarisButton>
              </div>
            </div>

            <div key={raceKey} className="space-y-3">
              {motionTracks.map((track) => {
                const dur = slowMo ? track.ms * 4 : track.ms;
                return (
                  <div key={track.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--pol-ink)]">{track.name}</span>
                      <span
                        style={{ fontFamily: "var(--pol-font-mono)" }}
                        className="pol-tabular text-[11px] text-[var(--pol-ink-muted)]"
                      >
                        {dur}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--pol-surface-secondary)",
                        borderColor: "var(--pol-border)",
                      }}
                      className="relative h-6 overflow-hidden rounded-[6px] border px-1"
                    >
                      <div
                        style={{
                          backgroundColor: track.color,
                          transform: raceOn ? "translateX(calc(100% + 160px))" : "translateX(0)",
                          transition: `transform ${dur}ms ${track.curve}`,
                          width: "44px",
                        }}
                        className="absolute top-1 bottom-1 left-1 rounded-[4px]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </PolarisCard>
        </section>

        {/* 6. Boundary States: Loading, Skeleton & Validation Error */}
        <PolarisCard className="grid gap-5 p-5 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
              {isZh ? "6. 加载态、骨架屏与禁用边界" : "6. Loading, Skeleton & Disabled States"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <PolarisButton variant="primary" loading>
                {isZh ? "正在打单…" : "Purchasing label…"}
              </PolarisButton>
              <PolarisButton variant="secondary" loading>
                {isZh ? "同步库存…" : "Syncing stock…"}
              </PolarisButton>
              <PolarisButton variant="secondary" disabled>
                {isZh ? "已锁定" : "Locked"}
              </PolarisButton>
            </div>
            <div className="space-y-2 border-t border-[var(--pol-border)] pt-3">
              <div className="flex items-center gap-2.5">
                <PolarisSpinner size="sm" />
                <PolarisSpinner size="md" />
                <span className="text-xs text-[var(--pol-ink-secondary)]">
                  {isZh ? "订单列表骨架占位" : "Order row skeleton placeholders"}
                </span>
              </div>
              <PolarisSkeleton className="h-3.5 w-4/5" />
              <PolarisSkeleton className="h-3.5 w-3/5" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
              {isZh ? "表单校验错误态 (aria-invalid)" : "Form Validation Error (aria-invalid)"}
            </h2>
            <PolarisTextField
              id="pol-demo-sku"
              label={isZh ? "欧盟 VAT 登记号" : "EU VAT Registration ID"}
              defaultValue="EU-INVALID"
              readOnly
              error={
                isZh
                  ? "格式校验失败：请输入 2 位国家代码 + 9 位数字（例如 EU372094812）。"
                  : "Invalid format: enter a 2-letter country prefix followed by 9 digits (e.g. EU372094812)."
              }
            />
          </div>
        </PolarisCard>
      </div>
    </div>
  );
}
