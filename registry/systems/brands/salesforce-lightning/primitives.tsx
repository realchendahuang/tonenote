import {
  AlertCircle,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Headphones,
  HelpCircle,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Search,
  Settings,
  StickyNote,
  Target,
  UserCheck,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * SummitLine CRM horizon-peak brand emblem.
 */
export function SummitLineMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--lds-brand)" />
      <path
        d="M5.5 22.5L13 11.5L18.2 18.2L21.8 13.5L26.5 22.5H5.5Z"
        stroke="var(--lds-ink-on-brand)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="9.2" r="2.1" fill="var(--lds-ink-on-brand)" />
    </svg>
  );
}

export type LdsIconSize = "xs" | "sm" | "md" | "lg";

const LDS_ICON_SPECS: Record<LdsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function LdsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LdsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LDS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function LdsSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="lds-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LdsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--lds-radius-xs)" }}
      className={`lds-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type LdsObjectType = "account" | "opportunity" | "contact" | "case" | "lead" | "report";

/**
 * Color-coded CRM object entity badge.
 */
export function LdsObjectBadge({
  object,
  size = "md",
}: {
  object: LdsObjectType;
  size?: "sm" | "md" | "lg";
}) {
  const map: Record<
    LdsObjectType,
    {
      bg: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    }
  > = {
    account: { bg: "var(--lds-obj-account)", icon: Building2 },
    opportunity: { bg: "var(--lds-obj-opportunity)", icon: Briefcase },
    contact: { bg: "var(--lds-obj-contact)", icon: UserCheck },
    case: { bg: "var(--lds-obj-case)", icon: Headphones },
    lead: { bg: "var(--lds-obj-lead)", icon: Target },
    report: { bg: "var(--lds-obj-report)", icon: BarChart3 },
  };
  const cfg = map[object];
  const dim = size === "sm" ? "h-6 w-6" : size === "lg" ? "h-9 w-9" : "h-7 w-7";
  const iconSz: LdsIconSize = size === "sm" ? "xs" : size === "lg" ? "md" : "sm";
  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: "var(--lds-ink-on-brand)",
        borderRadius: "var(--lds-radius-sm)",
      }}
      className={`inline-flex shrink-0 items-center justify-center ${dim}`}
    >
      <LdsIcon icon={cfg.icon} size={iconSz} />
    </span>
  );
}

export type LdsButtonVariant = "brand" | "neutral" | "outline" | "destructive";
export type LdsButtonSize = "sm" | "md" | "lg";

export interface LdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LdsButtonVariant;
  size?: LdsButtonSize;
  loading?: boolean;
}

export function LdsButton({
  variant = "brand",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: LdsButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3.5 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "brand"
      ? {
          backgroundColor: "var(--lds-brand)",
          color: "var(--lds-ink-on-brand)",
          border: "1px solid transparent",
        }
      : variant === "outline"
        ? {
            backgroundColor: "var(--lds-surface)",
            color: "var(--lds-brand-ink)",
            border: "1px solid var(--lds-brand-ink)",
          }
        : variant === "destructive"
          ? {
              backgroundColor: "var(--lds-red-soft)",
              color: "var(--lds-red-ink)",
              border: "1px solid var(--lds-border-danger)",
            }
          : {
              backgroundColor: "var(--lds-surface)",
              color: "var(--lds-ink)",
              border: "1px solid var(--lds-border)",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--lds-radius-xs)",
        fontFamily: "var(--lds-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`lds-btn-motion lds-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <LdsSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function LdsCard({
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      style={{
        backgroundColor: "var(--lds-surface)",
        border: "1px solid var(--lds-border)",
        borderRadius: "var(--lds-radius-md)",
        boxShadow: "var(--lds-shadow-card)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type LdsBadgeTone = "brand" | "green" | "amber" | "red" | "neutral";

export function LdsBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: LdsBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const map: Record<LdsBadgeTone, { bg: string; fg: string; dotColor: string }> = {
    brand: {
      bg: "var(--lds-brand-soft)",
      fg: "var(--lds-brand-ink)",
      dotColor: "var(--lds-brand)",
    },
    green: {
      bg: "var(--lds-green-soft)",
      fg: "var(--lds-green-ink)",
      dotColor: "var(--lds-green)",
    },
    amber: {
      bg: "var(--lds-amber-soft)",
      fg: "var(--lds-amber-ink)",
      dotColor: "var(--lds-amber)",
    },
    red: { bg: "var(--lds-red-soft)", fg: "var(--lds-red-ink)", dotColor: "var(--lds-red)" },
    neutral: {
      bg: "var(--lds-surface-alt)",
      fg: "var(--lds-ink-secondary)",
      dotColor: "var(--lds-ink-muted)",
    },
  };
  const s = map[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderRadius: "var(--lds-radius-pill)",
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: s.dotColor }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "lds-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Signature SLDS Interlocking Chevron Stage Path Stepper with live stage selection & Mark Complete CTA.
 */
export function LdsPathStepper({
  stages,
  activeIndex,
  onSelect,
  onComplete,
  completeLabel,
}: {
  stages: readonly string[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  onComplete: () => void;
  completeLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="grid min-w-0 flex-1 grid-cols-2 gap-1 sm:grid-cols-5 sm:gap-0">
        {stages.map((stage, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          const bg = isDone
            ? "var(--lds-green)"
            : isCurrent
              ? "var(--lds-brand)"
              : "var(--lds-chevron-pending)";
          const fg = isDone
            ? "var(--lds-ink-on-green)"
            : isCurrent
              ? "var(--lds-ink-on-brand)"
              : "var(--lds-brand-ink)";
          const chevronClass =
            idx === 0
              ? "lds-chevron-first sm:rounded-l-full"
              : idx === stages.length - 1
                ? "lds-chevron-last sm:rounded-r-full"
                : "lds-chevron-mid";
          return (
            <button
              key={stage}
              type="button"
              onClick={() => onSelect(idx)}
              aria-current={isCurrent ? "step" : undefined}
              style={{
                backgroundColor: bg,
                color: fg,
                transition: "background-color var(--lds-dur-path) var(--lds-ease-standard)",
              }}
              className={`lds-focus-ring flex cursor-pointer items-center justify-center gap-1 rounded-[4px] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap sm:rounded-none ${chevronClass}`}
            >
              {isDone ? <Check size={11} /> : null}
              <span className="truncate">{stage}</span>
            </button>
          );
        })}
      </div>
      <LdsButton variant="brand" size="sm" onClick={onComplete} className="shrink-0 rounded-full">
        <LdsIcon icon={Check} size="xs" />
        <span>{completeLabel}</span>
      </LdsButton>
    </div>
  );
}

export function LdsTextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  disabled = false,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  mono?: boolean;
}) {
  const errId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--lds-ink-secondary)" }}
        className="block text-xs font-bold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--lds-surface-alt)" : "var(--lds-surface)",
          border: "1px solid var(--lds-border)",
          borderRadius: "var(--lds-radius-xs)",
        }}
        className={`lds-input-shell flex items-center px-3 py-1.5 ${error ? "lds-input-error" : ""} ${
          disabled ? "opacity-55" : ""
        }`}
      >
        <input
          id={id}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--lds-ink)",
            fontFamily: mono ? "var(--lds-font-mono)" : "var(--lds-font-sans)",
          }}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--lds-red-ink)" }}
          className="flex items-center gap-1.5 text-[11px] font-bold"
        >
          <LdsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function LdsSwitch({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="lds-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] py-1 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--lds-ink)" }} className="text-xs font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--lds-brand)" : "var(--lds-border)",
          borderRadius: "var(--lds-radius-pill)",
        }}
        className="lds-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: "var(--lds-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="lds-btn-motion inline-flex h-4 w-4 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={10} style={{ color: "var(--lds-brand-ink)" }} /> : null}
        </span>
      </span>
    </button>
  );
}

export type LdsNavTabId =
  | "home"
  | "opportunities"
  | "accounts"
  | "contacts"
  | "chatter"
  | "reports"
  | "setup";

const LAUNCHER_APPS = [
  {
    id: "sales",
    obj: "opportunity" as LdsObjectType,
    name: { zh: "销售云工作台", en: "Sales Console" },
    desc: { zh: "管理线索、商机阶段与季度预测", en: "Manage leads, opportunities & forecasts" },
  },
  {
    id: "service",
    obj: "case" as LdsObjectType,
    name: { zh: "客户服务云", en: "Service Cloud" },
    desc: { zh: "全渠道工单路由与 SLA 保障", en: "Omnichannel cases & SLA escalation" },
  },
  {
    id: "accounts",
    obj: "account" as LdsObjectType,
    name: { zh: "大客户营收中枢", en: "Account 360" },
    desc: { zh: "跨区域续约健康度与干系人视图", en: "Enterprise renewals & buying committees" },
  },
  {
    id: "analytics",
    obj: "report" as LdsObjectType,
    name: { zh: "营收智能分析", en: "Revenue Analytics" },
    desc: { zh: "漏斗转化与战区业绩看板", en: "Pipeline conversion & territory reports" },
  },
  {
    id: "leads",
    obj: "lead" as LdsObjectType,
    name: { zh: "市场线索孵化", en: "Lead Gen Studio" },
    desc: { zh: "自动评分与战区轮询分发", en: "Lead scoring & round-robin assignment" },
  },
  {
    id: "contacts",
    obj: "contact" as LdsObjectType,
    name: { zh: "决策人关系图谱", en: "Contact Network" },
    desc: { zh: "关键签署人与安全复核人脉", en: "Key sponsors & executive champions" },
  },
] as const;

const GLOBAL_SEARCH_RECORDS = [
  {
    id: "OPP-8841",
    obj: "opportunity" as LdsObjectType,
    title: "Northstar Logistics FY27 Expansion",
    meta: "$480,000 · Negotiation",
  },
  {
    id: "ACC-2091",
    obj: "account" as LdsObjectType,
    title: "Northstar Global Freight",
    meta: "Enterprise Tier 1 · APAC",
  },
  {
    id: "OPP-8854",
    obj: "opportunity" as LdsObjectType,
    title: "Meridian BioLabs Multi-Site Seat Upgrade",
    meta: "$265,000 · Proposal",
  },
  {
    id: "CON-4410",
    obj: "contact" as LdsObjectType,
    title: "Elena Vance · VP Supply Chain",
    meta: "elena@northstar.example",
  },
  {
    id: "CAS-1192",
    obj: "case" as LdsObjectType,
    title: "SAML SSO Metadata Refresh",
    meta: "Priority 2 · Open",
  },
] as const;

/**
 * Authentic Salesforce Lightning Global Header + 3x3 App Launcher Waffle + Global Navigation Tabs.
 */
export function LdsLightningHeader({
  locale = "zh",
  activeTab = "home",
  onTabChange,
  onQuickAction,
  onSelectSearchRecord,
  appLabel,
}: {
  locale?: "zh" | "en";
  activeTab?: LdsNavTabId;
  onTabChange?: (tab: LdsNavTabId) => void;
  onQuickAction?: (action: string) => void;
  onSelectSearchRecord?: (recordId: string) => void;
  appLabel?: string;
}) {
  const isZh = locale === "zh";
  const [selectedTab, setSelectedTab] = React.useState<LdsNavTabId>(activeTab);
  const [currentApp, setCurrentApp] = React.useState(
    appLabel ?? (isZh ? "销售云工作台" : "Sales Console")
  );
  const [waffleOpen, setWaffleOpen] = React.useState(false);
  const [waffleQuery, setWaffleQuery] = React.useState("");
  const [searchText, setSearchText] = React.useState("");
  const [searchFocused, setSearchFocused] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [quickOpen, setQuickOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState([
    {
      id: "n1",
      unread: true,
      title: isZh ? "Northstar 法务完成 MSA 初审" : "Northstar Legal reviewed MSA redline",
      time: isZh ? "8 分钟前" : "8m ago",
    },
    {
      id: "n2",
      unread: true,
      title: isZh ? "Helios Energy 续约合同待盖章" : "Helios Energy renewal awaiting signature",
      time: isZh ? "34 分钟前" : "34m ago",
    },
    {
      id: "n3",
      unread: false,
      title: isZh ? "APAC-ENT-01 战区新分配 2 条线索" : "2 new leads routed to APAC-ENT-01",
      time: isZh ? "2 小时前" : "2h ago",
    },
  ]);

  const currentTab = onTabChange ? activeTab : selectedTab;
  const unreadCount = notifications.filter((n) => n.unread).length;

  const tabs: Array<{ id: LdsNavTabId; label: string }> = [
    { id: "home", label: isZh ? "主页" : "Home" },
    { id: "opportunities", label: isZh ? "商机" : "Opportunities" },
    { id: "accounts", label: isZh ? "客户" : "Accounts" },
    { id: "contacts", label: isZh ? "联系人" : "Contacts" },
    { id: "chatter", label: isZh ? "协作动态" : "Chatter" },
    { id: "reports", label: isZh ? "预测报表" : "Forecasts" },
    { id: "setup", label: isZh ? "战区设置" : "Setup" },
  ];

  const filteredApps = LAUNCHER_APPS.filter(
    (a) =>
      !waffleQuery.trim() ||
      a.name.zh.toLowerCase().includes(waffleQuery.toLowerCase()) ||
      a.name.en.toLowerCase().includes(waffleQuery.toLowerCase())
  );

  const searchHits = GLOBAL_SEARCH_RECORDS.filter(
    (r) =>
      !searchText.trim() ||
      r.title.toLowerCase().includes(searchText.toLowerCase()) ||
      r.id.toLowerCase().includes(searchText.toLowerCase()) ||
      r.meta.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleTabClick = (id: LdsNavTabId) => {
    setSelectedTab(id);
    onTabChange?.(id);
  };

  return (
    <nav
      aria-label={isZh ? "Lightning 全局导航" : "Lightning Global Navigation"}
      style={{
        backgroundColor: "var(--lds-nav-bg)",
        borderBottom: "1px solid var(--lds-border)",
        boxShadow: "var(--lds-shadow-header)",
      }}
      className="relative z-20 w-full"
    >
      {/* Row 1: Global Search & Utility Actions */}
      <div
        style={{ borderBottom: "1px solid var(--lds-border-subtle)" }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <SummitLineMark className="h-7 w-7" />
          <div className="hidden sm:block">
            <div className="text-xs leading-tight font-bold">
              {isZh ? "峰线客户云" : "SummitLine CRM"}
            </div>
            <div
              style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
              className="text-[10px]"
            >
              summitline-prod · APAC
            </div>
          </div>
        </div>

        {/* Global Search Input with Live Dropdown */}
        <div className="relative min-w-[180px] flex-1 sm:max-w-md">
          <div
            style={{
              backgroundColor: "var(--lds-surface-alt)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-input-shell flex items-center gap-2 px-2.5 py-1"
          >
            <LdsIcon icon={Search} size="xs" className="opacity-65" />
            <input
              type="text"
              value={searchText}
              onFocus={() => {
                setSearchFocused(true);
                setWaffleOpen(false);
                setNotifOpen(false);
                setQuickOpen(false);
              }}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={
                isZh
                  ? "全局检索商机、客户、联系人或工单…"
                  : "Search Opportunities, Accounts, Cases…"
              }
              style={{ color: "var(--lds-ink)" }}
              className="w-full bg-transparent text-xs outline-none placeholder:opacity-60"
            />
            {searchText ? (
              <button
                type="button"
                aria-label={isZh ? "清空检索" : "Clear search"}
                onClick={() => setSearchText("")}
                className="cursor-pointer opacity-60 hover:opacity-100"
              >
                <LdsIcon icon={X} size="xs" />
              </button>
            ) : null}
          </div>

          {searchFocused ? (
            <div
              style={{
                backgroundColor: "var(--lds-surface)",
                border: "1px solid var(--lds-border)",
                borderRadius: "var(--lds-radius-md)",
                boxShadow: "var(--lds-shadow-header)",
              }}
              className="lds-panel-in absolute top-full right-0 left-0 z-30 mt-1.5 overflow-hidden p-1.5"
            >
              <div className="flex items-center justify-between px-2 py-1">
                <span
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "最近访问与匹配记录" : "Recent & Matching Records"}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchFocused(false)}
                  style={{ color: "var(--lds-brand-ink)" }}
                  className="cursor-pointer text-[10px] font-bold"
                >
                  {isZh ? "关闭" : "Close"}
                </button>
              </div>
              {searchHits.length === 0 ? (
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="px-2 py-3 text-center text-xs"
                >
                  {isZh ? "无匹配记录" : "No matching records"}
                </div>
              ) : (
                <div className="space-y-0.5">
                  {searchHits.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        setSearchText(rec.title);
                        onSelectSearchRecord?.(rec.id);
                      }}
                      style={{ borderRadius: "var(--lds-radius-xs)" }}
                      className="flex w-full cursor-pointer items-center gap-2 px-2 py-1.5 text-left hover:bg-[var(--lds-surface-hover)]"
                    >
                      <LdsObjectBadge object={rec.obj} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold">{rec.title}</div>
                        <div
                          style={{
                            color: "var(--lds-ink-muted)",
                            fontFamily: "var(--lds-font-mono)",
                          }}
                          className="truncate text-[10px]"
                        >
                          {rec.id} · {rec.meta}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Right Global Utility Icons */}
        <div className="relative flex items-center gap-1.5">
          <button
            type="button"
            aria-label={isZh ? "全局快捷新建" : "Global Quick Actions"}
            onClick={() => {
              setQuickOpen((v) => !v);
              setNotifOpen(false);
              setWaffleOpen(false);
              setSearchFocused(false);
            }}
            style={{
              backgroundColor: quickOpen ? "var(--lds-brand)" : "var(--lds-surface-alt)",
              color: quickOpen ? "var(--lds-ink-on-brand)" : "var(--lds-ink-secondary)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-btn-motion lds-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center"
          >
            <LdsIcon icon={Plus} size="sm" />
          </button>

          <button
            type="button"
            aria-label={isZh ? "通知提醒" : "Notifications"}
            onClick={() => {
              setNotifOpen((v) => !v);
              setQuickOpen(false);
              setWaffleOpen(false);
              setSearchFocused(false);
            }}
            style={{
              backgroundColor: notifOpen ? "var(--lds-brand-soft)" : "var(--lds-surface-alt)",
              color: notifOpen ? "var(--lds-brand-ink)" : "var(--lds-ink-secondary)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-btn-motion lds-focus-ring relative inline-flex h-7 w-7 cursor-pointer items-center justify-center"
          >
            <LdsIcon icon={Bell} size="sm" />
            {unreadCount > 0 ? (
              <span
                style={{
                  backgroundColor: "var(--lds-red)",
                  color: "var(--lds-ink-on-brand)",
                }}
                className="lds-tabular absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold"
              >
                {unreadCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            aria-label={isZh ? "系统设置" : "Setup"}
            onClick={() => handleTabClick("setup")}
            style={{
              backgroundColor: "var(--lds-surface-alt)",
              color: "var(--lds-ink-secondary)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-btn-motion lds-focus-ring hidden h-7 w-7 cursor-pointer items-center justify-center sm:inline-flex"
          >
            <LdsIcon icon={Settings} size="sm" />
          </button>

          <button
            type="button"
            onClick={() => onQuickAction?.(isZh ? "已切换在线坐席状态" : "Toggled rep status")}
            style={{
              backgroundColor: "var(--lds-brand-dark)",
              color: "var(--lds-ink-on-dark)",
              borderRadius: "var(--lds-radius-pill)",
            }}
            className="lds-focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 text-[11px] font-bold"
          >
            <span>LY</span>
            <span className="hidden md:inline">Lin Yue</span>
          </button>

          {/* Quick Actions Popover */}
          {quickOpen ? (
            <div
              style={{
                backgroundColor: "var(--lds-surface)",
                border: "1px solid var(--lds-border)",
                borderRadius: "var(--lds-radius-md)",
                boxShadow: "var(--lds-shadow-header)",
              }}
              className="lds-panel-in absolute top-full right-0 z-30 mt-1.5 w-52 space-y-1 p-2"
            >
              <div
                style={{ color: "var(--lds-ink-muted)" }}
                className="px-2 py-1 text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "全局快捷操作" : "Global Actions"}
              </div>
              {[
                {
                  id: "opp",
                  obj: "opportunity" as LdsObjectType,
                  label: isZh ? "新建企业商机" : "New Opportunity",
                },
                {
                  id: "call",
                  obj: "contact" as LdsObjectType,
                  label: isZh ? "快速记录通话" : "Log a Call",
                },
                {
                  id: "case",
                  obj: "case" as LdsObjectType,
                  label: isZh ? "提交客户工单" : "New Service Case",
                },
              ].map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    setQuickOpen(false);
                    onQuickAction?.(act.label);
                  }}
                  style={{ borderRadius: "var(--lds-radius-xs)" }}
                  className="flex w-full cursor-pointer items-center gap-2 px-2 py-1.5 text-left text-xs font-semibold hover:bg-[var(--lds-surface-hover)]"
                >
                  <LdsObjectBadge object={act.obj} size="sm" />
                  <span>{act.label}</span>
                </button>
              ))}
            </div>
          ) : null}

          {/* Notifications Popover */}
          {notifOpen ? (
            <div
              style={{
                backgroundColor: "var(--lds-surface)",
                border: "1px solid var(--lds-border)",
                borderRadius: "var(--lds-radius-md)",
                boxShadow: "var(--lds-shadow-header)",
              }}
              className="lds-panel-in absolute top-full right-0 z-30 mt-1.5 w-72 space-y-2 p-2.5"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold">{isZh ? "商机提醒" : "Notifications"}</span>
                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                  }
                  style={{ color: "var(--lds-brand-ink)" }}
                  className="cursor-pointer text-[11px] font-bold"
                >
                  {isZh ? "全部已读" : "Mark all read"}
                </button>
              </div>
              <div className="space-y-1">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() =>
                      setNotifications((prev) =>
                        prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
                      )
                    }
                    style={{
                      backgroundColor: n.unread ? "var(--lds-bg-sky)" : "var(--lds-surface-alt)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="flex w-full cursor-pointer items-start gap-2 p-2 text-left"
                  >
                    <span
                      style={{
                        backgroundColor: n.unread ? "var(--lds-brand)" : "var(--lds-border)",
                      }}
                      className="mt-1 h-2 w-2 shrink-0 rounded-full"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs leading-snug font-semibold">{n.title}</div>
                      <div style={{ color: "var(--lds-ink-muted)" }} className="text-[10px]">
                        {n.time}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Row 2: 3x3 App Launcher Waffle + App Name + Global Navigation Tabs with #0176d3 Active Bar */}
      <div className="relative flex items-center gap-3 overflow-x-auto px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-2.5 py-2">
          <button
            type="button"
            aria-label={isZh ? "打开应用启动器" : "Open App Launcher"}
            aria-expanded={waffleOpen}
            onClick={() => {
              setWaffleOpen((v) => !v);
              setNotifOpen(false);
              setQuickOpen(false);
              setSearchFocused(false);
            }}
            style={{
              backgroundColor: waffleOpen ? "var(--lds-brand-soft)" : "transparent",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-btn-motion lds-focus-ring grid h-7 w-7 cursor-pointer grid-cols-3 place-items-center p-1.5 hover:bg-[var(--lds-surface-hover)]"
          >
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                style={{
                  backgroundColor: waffleOpen ? "var(--lds-brand)" : "var(--lds-ink-secondary)",
                }}
                className="h-1 w-1 rounded-full"
              />
            ))}
          </button>
          <span
            style={{ color: "var(--lds-ink)" }}
            className="text-xs font-extrabold tracking-tight whitespace-nowrap"
          >
            {currentApp}
          </span>
        </div>

        <span
          style={{ backgroundColor: "var(--lds-border-subtle)" }}
          className="h-5 w-px shrink-0"
          aria-hidden="true"
        />

        <div className="flex items-stretch gap-1">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                style={{
                  color: isActive ? "var(--lds-brand-ink)" : "var(--lds-ink-secondary)",
                  backgroundColor: isActive ? "var(--lds-brand-soft)" : "transparent",
                  borderBottom: isActive
                    ? "3px solid var(--lds-nav-active-bar)"
                    : "3px solid transparent",
                }}
                className="lds-btn-motion lds-focus-ring inline-flex cursor-pointer items-center gap-1 px-2.5 py-2 text-xs font-bold whitespace-nowrap hover:bg-[var(--lds-surface-hover)]"
              >
                <span>{tab.label}</span>
                <LdsIcon icon={ChevronDown} size="xs" className="opacity-55" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 3x3 App Launcher Popover */}
      {waffleOpen ? (
        <div
          style={{
            backgroundColor: "var(--lds-surface)",
            border: "1px solid var(--lds-border)",
            borderRadius: "var(--lds-radius-md)",
            boxShadow: "var(--lds-shadow-header)",
          }}
          className="lds-panel-in absolute top-full left-4 z-30 mt-1.5 w-[300px] max-w-[calc(100vw-2rem)] space-y-2.5 p-3 sm:left-6 sm:w-[360px]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{isZh ? "应用启动器" : "App Launcher"}</span>
            <button
              type="button"
              onClick={() => setWaffleOpen(false)}
              className="cursor-pointer opacity-60 hover:opacity-100"
            >
              <LdsIcon icon={X} size="xs" />
            </button>
          </div>
          <div
            style={{
              backgroundColor: "var(--lds-surface-alt)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-input-shell flex items-center gap-1.5 px-2.5 py-1"
          >
            <LdsIcon icon={Search} size="xs" className="opacity-65" />
            <input
              type="text"
              value={waffleQuery}
              onChange={(e) => setWaffleQuery(e.target.value)}
              placeholder={isZh ? "筛选云应用…" : "Search apps and items…"}
              style={{ color: "var(--lds-ink)" }}
              className="w-full bg-transparent text-xs outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setCurrentApp(app.name[locale]);
                  setWaffleOpen(false);
                  onQuickAction?.(isZh ? `已切换至 ${app.name.zh}` : `Switched to ${app.name.en}`);
                }}
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  border: "1px solid var(--lds-border-subtle)",
                  borderRadius: "var(--lds-radius-sm)",
                }}
                className="lds-btn-motion flex cursor-pointer items-start gap-2 p-2 text-left hover:border-[var(--lds-border-focus)]"
              >
                <LdsObjectBadge object={app.obj} size="sm" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">{app.name[locale]}</div>
                  <div
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="line-clamp-2 text-[10px] leading-snug"
                  >
                    {app.desc[locale]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}

/**
 * Authentic Docked Bottom Lightning Utility Bar (Omni-Channel / Notes / History).
 */
export function LdsUtilityBar({
  locale = "zh",
  recentItems,
  onSelectRecord,
}: {
  locale?: "zh" | "en";
  recentItems?: Array<{ id: string; label: string; obj: LdsObjectType; meta: string }>;
  onSelectRecord?: (id: string) => void;
}) {
  const isZh = locale === "zh";
  const [openTray, setOpenTray] = React.useState<"omni" | "notes" | "history" | null>(null);
  const [omniStatus, setOmniStatus] = React.useState<"online" | "busy" | "away">("online");
  const [incomingWork, setIncomingWork] = React.useState([
    {
      id: "LEAD-9921",
      title: isZh
        ? "华东精密制造 · 200 席位询价"
        : "Kestrel Robotics · 200-seat Enterprise Inquiry",
      channel: isZh ? "官网表单 · 2m 前" : "Web Lead · 2m ago",
      status: "pending" as "pending" | "accepted" | "declined",
    },
    {
      id: "CAS-1192",
      title: isZh ? "Northstar · SAML 证书轮换协助" : "Northstar · SAML Certificate Rotation",
      channel: isZh ? "企业专线 · 5m 前" : "Priority Queue · 5m ago",
      status: "pending" as "pending" | "accepted" | "declined",
    },
  ]);
  const [notes, setNotes] = React.useState([
    isZh
      ? "Northstar CFO 确认 Q4 预算已获批，待法务回传第 8.2 条。"
      : "Northstar CFO confirmed Q4 budget approval; waiting on Clause 8.2 legal redline.",
    isZh
      ? "Meridian BioLabs 下周二 14:00 安排多站点安全演示。"
      : "Meridian BioLabs multi-site security demo scheduled Tue 14:00.",
  ]);
  const [draftNote, setDraftNote] = React.useState("");

  const historyList = recentItems ?? [
    {
      id: "OPP-8841",
      label: "Northstar Logistics FY27 Expansion",
      obj: "opportunity" as LdsObjectType,
      meta: "$480,000 · Negotiation",
    },
    {
      id: "ACC-2091",
      label: "Northstar Global Freight",
      obj: "account" as LdsObjectType,
      meta: "Tier 1 · APAC",
    },
    {
      id: "OPP-8854",
      label: "Meridian BioLabs Multi-Site Upgrade",
      obj: "opportunity" as LdsObjectType,
      meta: "$265,000 · Proposal",
    },
  ];

  const pendingWorkCount = incomingWork.filter((w) => w.status === "pending").length;

  const statusTone: LdsBadgeTone =
    omniStatus === "online" ? "green" : omniStatus === "busy" ? "amber" : "neutral";

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftNote.trim()) return;
    setNotes((prev) => [draftNote.trim(), ...prev]);
    setDraftNote("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-utility-bg)",
        borderTop: "1px solid var(--lds-border)",
        boxShadow: "var(--lds-utility-shadow)",
      }}
      className="sticky bottom-0 z-20 mt-6 w-full"
    >
      {/* Pop-up Utility Tray */}
      {openTray ? (
        <div
          style={{
            backgroundColor: "var(--lds-surface)",
            border: "1px solid var(--lds-border)",
            borderRadius: "var(--lds-radius-md) var(--lds-radius-md) 0 0",
            boxShadow: "var(--lds-shadow-header)",
          }}
          className="lds-panel-in absolute right-4 bottom-full left-4 z-30 mb-0 max-w-md overflow-hidden sm:left-6"
        >
          <div
            style={{
              backgroundColor: "var(--lds-bg-sky)",
              borderBottom: "1px solid var(--lds-border-subtle)",
              color: "var(--lds-brand-ink)",
            }}
            className="flex items-center justify-between px-3.5 py-2 text-xs font-bold"
          >
            <span>
              {openTray === "omni"
                ? isZh
                  ? "Omni-Channel 全渠道坐席"
                  : "Omni-Channel Utility"
                : openTray === "notes"
                  ? isZh
                    ? "快捷商机备忘录"
                    : "Quick Deal Notes"
                  : isZh
                    ? "最近访问记录"
                    : "Recent History"}
            </span>
            <button
              type="button"
              onClick={() => setOpenTray(null)}
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <LdsIcon icon={X} size="xs" />
            </button>
          </div>

          <div className="space-y-3 p-3.5">
            {openTray === "omni" ? (
              <>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "online", label: isZh ? "在线接单" : "Available" },
                      { id: "busy", label: isZh ? "通话忙碌" : "Busy" },
                      { id: "away", label: isZh ? "离线" : "Offline" },
                    ] as const
                  ).map((st) => (
                    <LdsButton
                      key={st.id}
                      variant={omniStatus === st.id ? "brand" : "neutral"}
                      size="sm"
                      onClick={() => setOmniStatus(st.id)}
                    >
                      {st.label}
                    </LdsButton>
                  ))}
                </div>
                <div className="space-y-2">
                  {incomingWork.map((w) => (
                    <div
                      key={w.id}
                      style={{
                        backgroundColor: "var(--lds-surface-alt)",
                        border: "1px solid var(--lds-border-subtle)",
                        borderRadius: "var(--lds-radius-sm)",
                      }}
                      className="space-y-2 p-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold">{w.title}</div>
                          <div style={{ color: "var(--lds-ink-muted)" }} className="text-[10px]">
                            {w.id} · {w.channel}
                          </div>
                        </div>
                        {w.status !== "pending" ? (
                          <LdsBadge tone={w.status === "accepted" ? "green" : "neutral"}>
                            {w.status === "accepted"
                              ? isZh
                                ? "已接单"
                                : "Accepted"
                              : isZh
                                ? "已转派"
                                : "Declined"}
                          </LdsBadge>
                        ) : null}
                      </div>
                      {w.status === "pending" ? (
                        <div className="flex items-center gap-1.5">
                          <LdsButton
                            variant="brand"
                            size="sm"
                            onClick={() =>
                              setIncomingWork((prev) =>
                                prev.map((item) =>
                                  item.id === w.id ? { ...item, status: "accepted" } : item
                                )
                              )
                            }
                          >
                            {isZh ? "立即接收" : "Accept"}
                          </LdsButton>
                          <LdsButton
                            variant="neutral"
                            size="sm"
                            onClick={() =>
                              setIncomingWork((prev) =>
                                prev.map((item) =>
                                  item.id === w.id ? { ...item, status: "declined" } : item
                                )
                              )
                            }
                          >
                            {isZh ? "转派队列" : "Decline"}
                          </LdsButton>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </>
            ) : openTray === "notes" ? (
              <>
                <form onSubmit={addNote} className="flex items-center gap-1.5">
                  <div
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="lds-input-shell min-w-0 flex-1 px-2.5 py-1"
                  >
                    <input
                      type="text"
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder={isZh ? "记录一条临时跟进备忘…" : "Jot a quick deal note…"}
                      style={{ color: "var(--lds-ink)" }}
                      className="w-full bg-transparent text-xs outline-none"
                    />
                  </div>
                  <LdsButton type="submit" variant="brand" size="sm">
                    {isZh ? "保存" : "Save"}
                  </LdsButton>
                </form>
                <div className="max-h-40 space-y-1.5 overflow-y-auto">
                  {notes.map((note, i) => (
                    <div
                      key={`${i}-${note.slice(0, 12)}`}
                      style={{
                        backgroundColor: "var(--lds-surface-alt)",
                        border: "1px solid var(--lds-border-subtle)",
                        borderRadius: "var(--lds-radius-xs)",
                      }}
                      className="px-2.5 py-2 text-xs leading-relaxed"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                {historyList.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      onSelectRecord?.(h.id);
                      setOpenTray(null);
                    }}
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border-subtle)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 p-2 text-left hover:border-[var(--lds-border-focus)]"
                  >
                    <LdsObjectBadge object={h.obj} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold">{h.label}</div>
                      <div
                        style={{
                          fontFamily: "var(--lds-font-mono)",
                          color: "var(--lds-ink-muted)",
                        }}
                        className="truncate text-[10px]"
                      >
                        {h.id} · {h.meta}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* Docked Utility Buttons Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setOpenTray((t) => (t === "omni" ? null : "omni"))}
            style={{
              backgroundColor: openTray === "omni" ? "var(--lds-bg-sky)" : "transparent",
              color: openTray === "omni" ? "var(--lds-brand-ink)" : "var(--lds-ink)",
              borderRight: "1px solid var(--lds-border-subtle)",
            }}
            className="lds-btn-motion lds-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-bold hover:bg-[var(--lds-surface-hover)]"
          >
            <LdsIcon icon={Radio} size="xs" />
            <span>Omni-Channel</span>
            <LdsBadge tone={statusTone} dot pulse={omniStatus === "online"}>
              {omniStatus === "online"
                ? isZh
                  ? `在线 (${pendingWorkCount})`
                  : `Online (${pendingWorkCount})`
                : omniStatus === "busy"
                  ? isZh
                    ? "忙碌"
                    : "Busy"
                  : isZh
                    ? "离线"
                    : "Away"}
            </LdsBadge>
          </button>

          <button
            type="button"
            onClick={() => setOpenTray((t) => (t === "notes" ? null : "notes"))}
            style={{
              backgroundColor: openTray === "notes" ? "var(--lds-bg-sky)" : "transparent",
              color: openTray === "notes" ? "var(--lds-brand-ink)" : "var(--lds-ink-secondary)",
              borderRight: "1px solid var(--lds-border-subtle)",
            }}
            className="lds-btn-motion lds-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-bold hover:bg-[var(--lds-surface-hover)]"
          >
            <LdsIcon icon={StickyNote} size="xs" />
            <span>
              {isZh ? "备忘录" : "Notes"} ({notes.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpenTray((t) => (t === "history" ? null : "history"))}
            style={{
              backgroundColor: openTray === "history" ? "var(--lds-bg-sky)" : "transparent",
              color: openTray === "history" ? "var(--lds-brand-ink)" : "var(--lds-ink-secondary)",
            }}
            className="lds-btn-motion lds-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-bold hover:bg-[var(--lds-surface-hover)]"
          >
            <LdsIcon icon={Clock} size="xs" />
            <span>{isZh ? "浏览历史" : "History"}</span>
          </button>
        </div>

        <div
          style={{ color: "var(--lds-ink-muted)", fontFamily: "var(--lds-font-mono)" }}
          className="hidden items-center gap-2 text-[10px] sm:flex"
        >
          <LdsIcon icon={HelpCircle} size="xs" />
          <span>SummitLine Enterprise · FY26 Q4</span>
        </div>
      </div>
    </div>
  );
}

export default function LightningPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const stages = isZh
    ? ["线索发掘", "资质确认", "方案报价", "商务谈判", "赢单成交"]
    : ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"];
  const [stageIdx, setStageIdx] = React.useState(2);
  const [saving, setSaving] = React.useState(false);
  const [followed, setFollowed] = React.useState(false);
  const [actionToast, setActionToast] = React.useState<string | null>(null);
  const [terrCode, setTerrCode] = React.useState("APAC-ENT-01");
  const [terrErr, setTerrErr] = React.useState<string | null>(null);
  const [omniLive, setOmniLive] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const replayMotion = () => {
    setRaceOn(false);
    setRaceRun((c) => c + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <LdsLightningHeader
        locale={locale}
        activeTab="home"
        onQuickAction={(msg) => setActionToast(msg)}
      />

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        {actionToast ? (
          <div
            style={{
              backgroundColor: "var(--lds-bg-sky)",
              border: "1px solid var(--lds-brand)",
              color: "var(--lds-brand-ink)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-panel-in flex items-center justify-between px-3.5 py-2 text-xs font-bold"
          >
            <span>{actionToast}</span>
            <button
              type="button"
              onClick={() => setActionToast(null)}
              className="cursor-pointer opacity-70 hover:opacity-100"
            >
              <LdsIcon icon={X} size="xs" />
            </button>
          </div>
        ) : null}

        {/* Interactive Interlocking Stage Path Stepper Lab */}
        <LdsCard className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <LdsObjectBadge object="opportunity" size="md" />
              <div>
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "商机阶段 PATH 步进条" : "SALES PIPELINE PATH STEPPER"}
                </div>
                <h2 className="text-sm font-bold">
                  {isZh
                    ? "点击任意阶段或右侧按钮推进成交进度"
                    : "Click any stage or Mark Complete to progress"}
                </h2>
              </div>
            </div>
            <LdsBadge tone={stageIdx === stages.length - 1 ? "green" : "brand"}>
              {stages[stageIdx]}
            </LdsBadge>
          </div>
          <LdsPathStepper
            stages={stages}
            activeIndex={stageIdx}
            onSelect={setStageIdx}
            onComplete={() => setStageIdx((i) => (i + 1) % stages.length)}
            completeLabel={isZh ? "标记阶段完成" : "Mark Stage as Complete"}
          />
        </LdsCard>

        {/* Multi-Object Badges + Buttons + 7-State Field */}
        <div className="grid gap-5 lg:grid-cols-12">
          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <h2 className="text-sm font-bold">
              {isZh ? "多对象实体图标徽章" : "Multi-Object Entity Badges"}
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {(
                [
                  { obj: "account", label: isZh ? "客户 Account" : "Account" },
                  { obj: "opportunity", label: isZh ? "商机 Opp" : "Opportunity" },
                  { obj: "contact", label: isZh ? "联系人 Contact" : "Contact" },
                  { obj: "case", label: isZh ? "工单 Case" : "Service Case" },
                  { obj: "lead", label: isZh ? "线索 Lead" : "Sales Lead" },
                  { obj: "report", label: isZh ? "报表 Report" : "Forecast Report" },
                ] as const
              ).map((item) => (
                <div
                  key={item.obj}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="flex items-center gap-2 p-2.5"
                >
                  <LdsObjectBadge object={item.obj} size="sm" />
                  <span className="truncate text-xs font-bold">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--lds-border-subtle)] pt-3">
              <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "4px CRM 操作按钮家族" : "4px CRM Action Button Family"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <LdsButton
                  variant="brand"
                  loading={saving}
                  onClick={() => {
                    setSaving(true);
                    window.setTimeout(() => {
                      setSaving(false);
                      setActionToast(
                        isZh ? "已创建草稿商机 OPP-8901" : "Created draft opportunity OPP-8901"
                      );
                    }, 520);
                  }}
                >
                  {saving
                    ? isZh
                      ? "同步商机…"
                      : "Syncing…"
                    : isZh
                      ? "新建商机"
                      : "New Opportunity"}
                </LdsButton>
                <LdsButton
                  variant={followed ? "outline" : "neutral"}
                  onClick={() => setFollowed((v) => !v)}
                >
                  {followed ? <LdsIcon icon={Check} size="xs" /> : null}
                  <span>
                    {followed ? (isZh ? "已关注" : "Following") : isZh ? "关注记录" : "Follow"}
                  </span>
                </LdsButton>
                <LdsButton
                  variant="neutral"
                  onClick={() =>
                    setActionToast(
                      isZh ? "已克隆当前商机记录至剪贴板" : "Cloned opportunity record to draft"
                    )
                  }
                >
                  {isZh ? "克隆" : "Clone"}
                </LdsButton>
                <LdsButton
                  variant="destructive"
                  onClick={() =>
                    setActionToast(isZh ? "归档确认弹窗已触发" : "Archive confirmation queued")
                  }
                >
                  {isZh ? "归档" : "Archive"}
                </LdsButton>
                <LdsButton variant="brand" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </LdsButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--lds-border-subtle)] pt-3">
              <LdsBadge tone="brand" dot>
                {isZh ? "商务谈判" : "Negotiation"}
              </LdsBadge>
              <LdsBadge tone="green" dot>
                {isZh ? "赢单成交" : "Closed Won"}
              </LdsBadge>
              <LdsBadge tone="amber" dot>
                {isZh ? "审批待签" : "Approval Pending"}
              </LdsBadge>
              <LdsBadge tone="red" dot>
                {isZh ? "SLA 预警" : "SLA Escalated"}
              </LdsBadge>
            </div>
          </LdsCard>

          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <h2 className="text-sm font-bold">
              {isZh ? "七态输入校验与骨架加载" : "7-State Input Validation & Skeletons"}
            </h2>
            <LdsTextField
              id="lds-prim-terr"
              label={isZh ? "战区路由编码 (Territory Code)" : "Territory Routing Code"}
              value={terrCode}
              onChange={(e) => {
                const next = e.target.value;
                setTerrCode(next);
                if (!/^[A-Z]{2,5}-[A-Z]{2,4}-\d{2}$/.test(next.trim())) {
                  setTerrErr(
                    isZh
                      ? "编码须符合 REGION-SEG-00 格式（如 APAC-ENT-01）。"
                      : "Must match REGION-SEG-00 format (e.g. APAC-ENT-01)."
                  );
                } else {
                  setTerrErr(null);
                }
              }}
              mono
              error={terrErr}
              hint={
                isZh
                  ? "输入非规范格式可实时预览表单校验态"
                  : "Enter an invalid code to preview live validation"
              }
            />
            <LdsSwitch
              checked={omniLive}
              onChange={setOmniLive}
              label={isZh ? "启用全渠道自动派单" : "Omni-Channel Auto-Routing"}
            />
            <div className="space-y-1.5 border-t border-[var(--lds-border-subtle)] pt-3">
              <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "记录头骨架占位" : "Record Header Skeleton"}
              </div>
              <LdsSkeleton className="h-5 w-3/4" />
              <LdsSkeleton className="h-4 w-full" />
            </div>
          </LdsCard>
        </div>

        {/* Motion Lab */}
        <LdsCard className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold">
                {isZh ? "CRM 动效曲线台" : "Enterprise CRM Motion Lab"}
              </h2>
              <p
                style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                className="text-[11px]"
              >
                cubic-bezier(0.2, 0, 0, 1) · 120ms / 180ms / 200ms
              </p>
            </div>
            <LdsButton variant="neutral" size="sm" onClick={replayMotion}>
              <LdsIcon icon={raceOn ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </LdsButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "列表选中与按钮 (120ms)" : "Split-List Select (120ms)",
                ms: 120,
                color: "var(--lds-brand)",
              },
              {
                label: isZh ? "Path 阶段完成 (180ms)" : "Stage Path Fill (180ms)",
                ms: 180,
                color: "var(--lds-green)",
              },
              {
                label: isZh ? "详情记录切换 (200ms)" : "Record Pane Reveal (200ms)",
                ms: 200,
                color: "var(--lds-obj-opportunity)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  border: "1px solid var(--lds-border-subtle)",
                  borderRadius: "var(--lds-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-bold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--lds-surface)" }}
                  className="h-2 w-full overflow-hidden rounded-full border border-[var(--lds-border-subtle)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: t.color,
                      transition: `width ${t.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </LdsCard>
      </div>

      <LdsUtilityBar locale={locale} />
    </div>
  );
}
