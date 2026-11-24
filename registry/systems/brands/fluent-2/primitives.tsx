import {
  Bell,
  Calendar,
  Cloud,
  FileText,
  Folder,
  Layers,
  LayoutGrid,
  Mail,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import * as React from "react";

export type FluentLocale = "zh" | "en";
export type FluentPresenceStatus = "available" | "busy" | "away" | "dnd" | "offline";
export type FluentElevation = "2" | "4" | "8" | "16" | "28" | "64";

/**
 * Clean-room layered translucent prism mark (zero Microsoft or Windows trademarked logos).
 */
export function FluentPrismMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="4.5"
        width="12"
        height="12"
        rx="2.5"
        fill="var(--fl2-brand-fg)"
        fillOpacity="0.26"
        stroke="var(--fl2-brand-fg)"
        strokeWidth="1.4"
      />
      <rect
        x="9"
        y="7.5"
        width="12"
        height="12"
        rx="2.5"
        fill="var(--fl2-brand-fg)"
        fillOpacity="0.88"
      />
      <path d="M12.5 13.5H17.5M15 11V16" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Calibrated 1.5px Fluent UI System Icons regular-weight wrapper over lucide-react.
 */
export type FluentIconSize = "xs" | "sm" | "md" | "lg";

const FLUENT_ICON_SPECS: Record<FluentIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.45 },
};

export function FluentIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FluentIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = FLUENT_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Fluent 2 Stroke-Layered Card (.fl2-card / .fl2-card-interactive).
 * Uses calm neutral hover + crisp Stroke border hierarchy (zero deprecated Fluent 1 Reveal).
 */
export function FluentCard({
  children,
  className = "",
  style,
  elevation = "2",
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  elevation?: FluentElevation;
  interactive?: boolean;
}) {
  return (
    <div
      style={{
        boxShadow: `var(--fl2-shadow-${elevation})`,
        ...style,
      }}
      className={`${interactive ? "fl2-card-interactive" : "fl2-card"} min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Fluent 2 Loading Spinner & Skeleton Placeholders (prefers-reduced-motion safe).
 */
export function FluentSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "md" ? "h-5 w-5" : size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span role="status" aria-label={label} className={`fl2-spinner shrink-0 ${dim} ${className}`} />
  );
}

export function FluentSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`fl2-skeleton ${className}`} />;
}

export interface FluentButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "subtle" | "transparent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function FluentButton({
  variant = "secondary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: FluentButtonProps) {
  const hasHiddenClass = /\bhidden\b/.test(className);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<FluentButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--fl2-brand)",
      color: "var(--fl2-brand-on-fill)",
      border: "1px solid transparent",
      borderBottomColor: "rgba(0, 0, 0, 0.22)",
    },
    secondary: {
      backgroundColor: "var(--fl2-surface-2)",
      color: "var(--fl2-ink-1)",
      border: "1px solid var(--fl2-stroke-1)",
      borderBottomColor: "var(--fl2-stroke-control-bottom)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--fl2-ink-1)",
      border: "1px solid var(--fl2-stroke-1)",
    },
    subtle: {
      backgroundColor: "transparent",
      color: "var(--fl2-ink-2)",
      border: "1px solid transparent",
    },
    transparent: {
      backgroundColor: "transparent",
      color: "var(--fl2-brand-fg)",
      border: "1px solid transparent",
    },
  };

  const hoverClass =
    variant === "primary"
      ? "hover:bg-[var(--fl2-brand-hover)]"
      : variant === "secondary"
        ? "hover:bg-[var(--fl2-surface-hover)]"
        : variant === "transparent"
          ? "hover:text-[var(--fl2-brand-fg-hover)] hover:underline"
          : "hover:bg-[var(--fl2-surface-subtle-hover)] hover:text-[var(--fl2-ink-1)]";

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--fl2-radius-md)",
        fontWeight: 600,
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "fl2-control select-none items-center justify-center whitespace-nowrap"
          : "fl2-control inline-flex select-none items-center justify-center whitespace-nowrap",
        hoverClass,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fl2-stroke-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <FluentSpinner size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Authentic Fluent 2 Compound Button (primary title + secondary caption + leading icon).
 */
export function FluentCompoundButton({
  title,
  secondaryText,
  icon,
  variant = "secondary",
  onClick,
  className = "",
}: {
  title: string;
  secondaryText: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  variant?: "primary" | "secondary" | "subtle";
  onClick?: () => void;
  className?: string;
}) {
  const isPrimary = variant === "primary";
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        borderRadius: "var(--fl2-radius-md)",
        backgroundColor: isPrimary
          ? "var(--fl2-brand)"
          : variant === "subtle"
            ? "transparent"
            : "var(--fl2-surface-2)",
        color: isPrimary ? "var(--fl2-brand-on-fill)" : "var(--fl2-ink-1)",
        border: isPrimary
          ? "1px solid transparent"
          : variant === "subtle"
            ? "1px solid transparent"
            : "1px solid var(--fl2-stroke-1)",
        borderBottomColor: isPrimary
          ? "rgba(0,0,0,0.22)"
          : variant === "subtle"
            ? "transparent"
            : "var(--fl2-stroke-control-bottom)",
      }}
      className={`fl2-control fl2-focus inline-flex min-w-0 items-center gap-3 px-3.5 py-2.5 text-left ${
        isPrimary ? "hover:bg-[var(--fl2-brand-hover)]" : "hover:bg-[var(--fl2-surface-hover)]"
      } ${className}`}
    >
      <span
        style={{
          color: isPrimary ? "var(--fl2-brand-on-fill)" : "var(--fl2-brand-fg)",
        }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px]"
      >
        <FluentIcon icon={icon} size="lg" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13.5px] font-semibold leading-tight">{title}</span>
        <span
          style={{
            color: isPrimary ? "rgba(255,255,255,0.86)" : "var(--fl2-ink-3)",
          }}
          className="mt-0.5 block truncate text-[11.5px] font-normal leading-tight"
        >
          {secondaryText}
        </span>
      </span>
    </button>
  );
}

/**
 * Authentic Fluent 2 Presence Badge SVG (Available / Busy / Away / DND / Offline).
 */
export function FluentPresenceBadge({
  status,
  size = 14,
  withRing = false,
}: {
  status: FluentPresenceStatus;
  size?: number;
  withRing?: boolean;
}) {
  const ringStyle: React.CSSProperties = withRing
    ? { boxShadow: "0 0 0 2px var(--fl2-surface-2)" }
    : {};

  return (
    <span
      style={ringStyle}
      className="inline-flex shrink-0 items-center justify-center rounded-full"
      aria-label={status}
      title={status}
    >
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        {status === "available" ? (
          <>
            <circle cx="8" cy="8" r="7" fill="var(--fl2-presence-available)" />
            <path
              d="M5 8.1L7.1 10.2L11.2 6"
              stroke="#ffffff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : status === "busy" ? (
          <circle cx="8" cy="8" r="7" fill="var(--fl2-presence-busy)" />
        ) : status === "away" ? (
          <>
            <circle cx="8" cy="8" r="7" fill="var(--fl2-presence-away)" />
            <path
              d="M8 4.6V8.3L10.5 9.8"
              stroke="#ffffff"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : status === "dnd" ? (
          <>
            <circle cx="8" cy="8" r="7" fill="var(--fl2-presence-dnd)" />
            <path d="M4.8 8H11.2" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle
              cx="8"
              cy="8"
              r="6"
              fill="var(--fl2-surface-2)"
              stroke="var(--fl2-presence-offline)"
              strokeWidth="1.8"
            />
            <path
              d="M5.8 5.8L10.2 10.2M10.2 5.8L5.8 10.2"
              stroke="var(--fl2-presence-offline)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}

export function FluentPersona({
  initials,
  name,
  secondaryText,
  status = "available",
  tint = "var(--fl2-brand-tint)",
  fg = "var(--fl2-brand-fg)",
  size = "md",
}: {
  initials: string;
  name?: string;
  secondaryText?: string;
  status?: FluentPresenceStatus;
  tint?: string;
  fg?: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-7 w-7 text-[11px]" : "h-9 w-9 text-xs";
  const badgeSize = size === "sm" ? 11 : 13;

  return (
    <div className="inline-flex min-w-0 items-center gap-2.5">
      <div className="relative shrink-0">
        <span
          style={{
            backgroundColor: tint,
            color: fg,
            borderColor: "var(--fl2-stroke-subtle)",
          }}
          className={`flex items-center justify-center rounded-full border font-semibold ${dim}`}
        >
          {initials}
        </span>
        <span className="absolute -right-0.5 -bottom-0.5 flex">
          <FluentPresenceBadge status={status} size={badgeSize} withRing />
        </span>
      </div>
      {name ? (
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold leading-tight text-[var(--fl2-ink-1)]">
            {name}
          </div>
          {secondaryText ? (
            <div className="truncate text-[11.5px] leading-tight text-[var(--fl2-ink-3)]">
              {secondaryText}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Official Fluent 2 TabList with iconic 3px Communication Blue bottom selection bar.
 */
export function FluentTabList<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (val: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--fl2-stroke-2)" }}
      className={`flex max-w-full flex-wrap items-center gap-1 border-b ${className}`}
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
              color: active ? "var(--fl2-ink-1)" : "var(--fl2-ink-3)",
              fontWeight: active ? 600 : 400,
            }}
            className="fl2-control fl2-focus relative inline-flex items-center gap-1.5 rounded-t-[4px] px-3 py-2 text-[13px] whitespace-nowrap hover:bg-[var(--fl2-surface-subtle-hover)] hover:text-[var(--fl2-ink-1)]"
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span
                style={{
                  backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-4)",
                  color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-3)",
                  fontFamily: "var(--fl2-font-mono)",
                }}
                className="rounded-full px-1.5 py-0.5 text-[10.5px] leading-none tabular-nums"
              >
                {item.count}
              </span>
            ) : null}
            <span
              aria-hidden="true"
              style={{
                backgroundColor: "var(--fl2-brand-fg)",
                transform: active ? "scaleX(1)" : "scaleX(0)",
                transition: "transform var(--fl2-dur-normal) var(--fl2-ease-decelerate)",
              }}
              className="absolute right-2 bottom-0 left-2 h-[3px] rounded-full"
            />
          </button>
        );
      })}
    </div>
  );
}

export type FluentBadgeTone = "brand" | "neutral" | "success" | "warning" | "danger";

export function FluentBadge({
  tone = "neutral",
  children,
}: {
  tone?: FluentBadgeTone;
  children: React.ReactNode;
}) {
  const styles: Record<FluentBadgeTone, React.CSSProperties> = {
    brand: {
      backgroundColor: "var(--fl2-info-bg)",
      color: "var(--fl2-info-fg)",
      borderColor: "var(--fl2-brand-stroke)",
    },
    neutral: {
      backgroundColor: "var(--fl2-surface-4)",
      color: "var(--fl2-ink-2)",
      borderColor: "var(--fl2-stroke-2)",
    },
    success: {
      backgroundColor: "var(--fl2-success-bg)",
      color: "var(--fl2-success-fg)",
      borderColor: "transparent",
    },
    warning: {
      backgroundColor: "var(--fl2-warning-bg)",
      color: "var(--fl2-warning-fg)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--fl2-danger-bg)",
      color: "var(--fl2-danger-fg)",
      borderColor: "transparent",
    },
  };

  return (
    <span
      style={styles[tone]}
      className="inline-flex h-5 items-center gap-1 rounded-[4px] border px-2 text-[11px] font-semibold whitespace-nowrap"
    >
      {children}
    </span>
  );
}

/**
 * Authentic Fluent 2 Toggle Switch (outlined pill off, Communication Blue filled pill on).
 */
export function FluentSwitch({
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
        backgroundColor: checked ? "var(--fl2-brand)" : "transparent",
        borderColor: checked ? "var(--fl2-brand)" : "var(--fl2-ink-3)",
      }}
      className="fl2-control fl2-focus inline-flex h-[20px] w-[40px] shrink-0 items-center rounded-full border px-[3px]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--fl2-brand-on-fill)" : "var(--fl2-ink-3)",
          transform: checked ? "translateX(19px)" : "translateX(0px)",
          transition: "transform var(--fl2-dur-normal) var(--fl2-ease-decelerate)",
        }}
        className="block h-[12px] w-[12px] rounded-full"
      />
    </button>
  );
}

/**
 * Fluent 2 Text Input with 2px animated bottom Communication Blue accent bar and validation state.
 */
export function FluentInput({
  id,
  label,
  error,
  value,
  onChange,
  placeholder,
  leadingIcon,
  type = "text",
  className = "",
}: {
  id?: string;
  label?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  leadingIcon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  type?: string;
  className?: string;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error);

  const field = (
    <div
      className={`fl2-input-shell flex h-8 min-w-0 items-center gap-2 px-2.5 ${
        hasError ? "fl2-input-error" : ""
      } ${label || error ? "" : className}`}
    >
      {leadingIcon ? (
        <FluentIcon icon={leadingIcon} size="xs" className="text-[var(--fl2-ink-3)]" />
      ) : null}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errorId : undefined}
        className="w-full min-w-0 bg-transparent text-[13px] text-[var(--fl2-ink-1)] placeholder:text-[var(--fl2-ink-4)] focus:outline-none"
      />
    </div>
  );

  if (!label && !error) {
    return field;
  }

  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--fl2-ink-2)]">
          {label}
        </label>
      ) : null}
      {field}
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: "var(--fl2-danger-fg)" }}
          className="text-[11.5px] leading-snug font-medium"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface RibbonAction {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  active?: boolean;
  accent?: boolean;
}

/**
 * Fluent 2 Command Ribbon Bar — grouped productivity toolbar with hairline dividers.
 */
export function FluentRibbonBar({
  groups,
  onAction,
}: {
  groups: RibbonAction[][];
  onAction: (id: string) => void;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--fl2-surface-2)",
        borderColor: "var(--fl2-stroke-2)",
        boxShadow: "var(--fl2-shadow-2)",
      }}
      className="flex min-w-0 flex-wrap items-center gap-1 rounded-[8px] border px-2 py-1.5"
    >
      {groups.map((group, gIdx) => (
        <React.Fragment key={gIdx}>
          {gIdx > 0 ? (
            <span
              aria-hidden="true"
              style={{ backgroundColor: "var(--fl2-stroke-2)" }}
              className="mx-1 hidden h-5 w-px sm:inline-block"
            />
          ) : null}
          <div className="flex flex-wrap items-center gap-0.5">
            {group.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => onAction(act.id)}
                style={{
                  backgroundColor: act.active
                    ? "var(--fl2-brand-tint)"
                    : act.accent
                      ? "var(--fl2-brand)"
                      : "transparent",
                  color: act.active
                    ? "var(--fl2-brand-fg)"
                    : act.accent
                      ? "var(--fl2-brand-on-fill)"
                      : "var(--fl2-ink-2)",
                }}
                className="fl2-control fl2-focus inline-flex h-7 items-center gap-1.5 rounded-[4px] px-2 text-xs font-medium whitespace-nowrap hover:bg-[var(--fl2-surface-subtle-hover)]"
              >
                <FluentIcon icon={act.icon} size="xs" />
                <span>{act.label}</span>
              </button>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

/* ==========================================================================
 * Interactive Fluent 2 Primitives Laboratory
 * ========================================================================== */
const SHADOW_LEVELS: { level: FluentElevation; roleZh: string; roleEn: string }[] = [
  { level: "2", roleZh: "静息卡片 / 功能区", roleEn: "Resting Cards & Ribbon" },
  { level: "4", roleZh: "交互列表 / 浮起卡", roleEn: "Interactive Cards" },
  { level: "8", roleZh: "悬停卡片 / 浮动按钮", roleEn: "Hover Lift & FABs" },
  { level: "16", roleZh: "下拉菜单 / Acrylic 侧栏", roleEn: "Menus & Acrylic Panes" },
  { level: "28", roleZh: "对话框 / 教学气泡", roleEn: "Dialogs & Callouts" },
  { level: "64", roleZh: "顶层沉浸式弹窗", roleEn: "Immersive Modals" },
];

export default function FluentPrimitivesDemo({ locale = "zh" }: { locale?: FluentLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Elevation & Mica/Acrylic Material Lab
  const [activeShadow, setActiveShadow] = React.useState<FluentElevation>("16");
  const [materialMode, setMaterialMode] = React.useState<"mica" | "acrylic">("acrylic");

  // 02. Controls, Compound Buttons, Presence & Boundary States
  const [presence, setPresence] = React.useState<FluentPresenceStatus>("available");
  const [activeTab, setActiveTab] = React.useState<"overview" | "tokens" | "devices">("overview");
  const [micaSync, setMicaSync] = React.useState(true);
  const [searchVal, setSearchVal] = React.useState("");
  const [demoLoading, setDemoLoading] = React.useState(false);

  // 03. Iconography Spec
  const [strokeCompare, setStrokeCompare] = React.useState<"fluent" | "default">("fluent");
  const [selectedIconId, setSelectedIconId] = React.useState("layers");

  // 04. Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [flyoutKey, setFlyoutKey] = React.useState(0);

  const replayTracks = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const presenceItems: { id: FluentPresenceStatus; zh: string; en: string }[] = [
    { id: "available", zh: "在线 Available", en: "Available" },
    { id: "busy", zh: "忙碌 Busy", en: "Busy" },
    { id: "away", zh: "离开 Away", en: "Away" },
    { id: "dnd", zh: "请勿打扰 DND", en: "Do Not Disturb" },
    { id: "offline", zh: "离线 Offline", en: "Offline" },
  ];

  const fluentIcons = [
    { id: "layers", icon: Layers, label: isZh ? "云母材质" : "Materials", role: "md · 18px Nav" },
    {
      id: "grid",
      icon: LayoutGrid,
      label: isZh ? "应用启动器" : "App Grid",
      role: "md · 18px Bar",
    },
    { id: "doc", icon: FileText, label: isZh ? "协同文档" : "Document", role: "sm · 16px Ribbon" },
    { id: "folder", icon: Folder, label: isZh ? "云端目录" : "OneDrive", role: "sm · 16px Tree" },
    { id: "mail", icon: Mail, label: isZh ? "收件箱" : "Inbox", role: "md · 18px Nav" },
    {
      id: "calendar",
      icon: Calendar,
      label: isZh ? "日程排期" : "Calendar",
      role: "md · 18px Nav",
    },
    { id: "chat", icon: MessageSquare, label: isZh ? "团队会话" : "Chat", role: "sm · 16px Feed" },
    { id: "users", icon: Users, label: isZh ? "协作空间" : "Teams", role: "md · 18px Nav" },
    { id: "cloud", icon: Cloud, label: isZh ? "实时同步" : "Cloud Sync", role: "xs · 14px Meta" },
    { id: "bell", icon: Bell, label: isZh ? "通知中心" : "Activity", role: "sm · 16px Topbar" },
    { id: "shield", icon: Shield, label: isZh ? "通行密钥" : "Security", role: "lg · 22px Card" },
    {
      id: "settings",
      icon: Settings,
      label: isZh ? "系统偏好" : "Settings",
      role: "md · 18px Nav",
    },
  ];

  const activeIconMeta = fluentIcons.find((i) => i.id === selectedIconId) ?? fluentIcons[0];

  const motionTracks = [
    {
      id: "fast",
      name: isZh ? "按钮悬停与状态切换（live 实测）" : "Button Hover & Fill (Measured)",
      spec: "100ms · cubic-bezier(0.33, 0, 0.67, 1)",
      durationMs: 100,
      easing: "var(--fl2-ease-standard)",
      accent: "var(--fl2-brand-fg)",
    },
    {
      id: "normal",
      name: isZh
        ? "TabList 指示条与面板展开（Fast-Out/Slow-In）"
        : "TabList Indicator & Panel (Fast-Out/Slow-In)",
      spec: "200ms · cubic-bezier(0.1, 0.9, 0.2, 1)",
      durationMs: 200,
      easing: "var(--fl2-ease-decelerate)",
      accent: "var(--fl2-presence-available)",
    },
    {
      id: "slow",
      name: isZh ? "Acrylic 弹出层与 Copilot 侧栏进入" : "Acrylic Flyout & Copilot Entrance",
      spec: "300ms · cubic-bezier(0.1, 0.9, 0.2, 1)",
      durationMs: 300,
      easing: "var(--fl2-ease-decelerate)",
      accent: "#7b68ee",
    },
    {
      id: "slower",
      name: isZh ? "跨视图连接动画（Connected Morph）" : "Connected Cross-View Morph",
      spec: "500ms · cubic-bezier(0.1, 0.9, 0.2, 1)",
      durationMs: 500,
      easing: "var(--fl2-ease-decelerate)",
      accent: "var(--fl2-presence-away)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div className="fl2-root fl2-mica-canvas min-h-full p-5 sm:p-10">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Shadow2–64 Elevation Ramp & Mica vs Acrylic Material Lab
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "01 · Shadow2–64 双层光影阶梯与 Mica / Acrylic 材质实验室"
                  : "01 · Shadow2–64 Elevation Ramp & Mica / Acrylic Lab"}
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                {isZh
                  ? "云母基底沉静承托，亚克力浮层通透聚焦"
                  : "Calm Mica Base Layers. Frosted Acrylic Overlays."}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <FluentButton
                variant={materialMode === "mica" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterialMode("mica")}
              >
                Mica
              </FluentButton>
              <FluentButton
                variant={materialMode === "acrylic" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterialMode("acrylic")}
              >
                Acrylic
              </FluentButton>
            </div>
          </div>

          {/* Interactive Material Specimen Canvas */}
          <div
            style={{
              borderColor: "var(--fl2-stroke-2)",
              backgroundImage:
                "radial-gradient(circle at 18% 24%, rgba(15,108,189,0.38), transparent 45%), radial-gradient(circle at 82% 30%, rgba(119,108,224,0.34), transparent 46%), radial-gradient(circle at 52% 88%, rgba(0,153,188,0.28), transparent 48%)",
              backgroundColor: "var(--fl2-surface-3)",
            }}
            className="relative overflow-hidden rounded-[12px] border p-5 sm:p-7"
          >
            <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
              <div
                style={{
                  boxShadow: `var(--fl2-shadow-${activeShadow})`,
                }}
                className={`min-w-0 rounded-[12px] p-5 transition-all ${
                  materialMode === "acrylic"
                    ? "fl2-acrylic"
                    : "fl2-mica-canvas border border-[var(--fl2-stroke-2)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <FluentBadge tone="brand">
                    {materialMode === "acrylic" ? "Acrylic · blur(28px)" : "Mica · Opaque Tint"}
                  </FluentBadge>
                  <span
                    style={{ fontFamily: "var(--fl2-font-mono)" }}
                    className="text-[11px] text-[var(--fl2-ink-3)]"
                  >
                    Shadow{activeShadow}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-[var(--fl2-ink-1)]">
                  {materialMode === "acrylic"
                    ? isZh
                      ? "Acrylic 磨砂亚克力浮层"
                      : "Acrylic Frosted Overlay"
                    : isZh
                      ? "Mica 云母桌面染色基底"
                      : "Mica Ambient Desktop Layer"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fl2-ink-2)]">
                  {materialMode === "acrylic"
                    ? isZh
                      ? "用于命令弹出层、Copilot 侧栏与模态对话框：高模糊背景折射叠加 1px 顶部高光描边，确保正文阅读对比度。"
                      : "Reserved for transient flyouts, Copilot panes, and dialogs: 28px frosted blur with an inner specular rim for legible hierarchy."
                    : isZh
                      ? "用于常驻窗口与导航画布：通过极低饱和度的环境光云染呈现层次，不穿透背后杂乱内容，兼顾性能与清晰度。"
                      : "Designed for persistent window canvases: opaque neutral surface softly infused with ambient wallpaper tint for long-session clarity."}
                </p>
              </div>

              {/* Shadow2 - Shadow64 Interactive Ramp */}
              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3">
                {SHADOW_LEVELS.map((s) => {
                  const active = activeShadow === s.level;
                  return (
                    <button
                      key={s.level}
                      type="button"
                      onClick={() => setActiveShadow(s.level)}
                      style={{
                        backgroundColor: "var(--fl2-surface-2)",
                        borderColor: active ? "var(--fl2-brand-fg)" : "var(--fl2-stroke-2)",
                        boxShadow: `var(--fl2-shadow-${s.level})`,
                      }}
                      className="fl2-control fl2-focus flex min-w-0 flex-col justify-between rounded-[8px] border p-3 text-left"
                    >
                      <span
                        style={{
                          fontFamily: "var(--fl2-font-mono)",
                          color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-1)",
                        }}
                        className="text-xs font-semibold"
                      >
                        Shadow{s.level}
                      </span>
                      <span className="mt-2 truncate text-[10.5px] text-[var(--fl2-ink-3)]">
                        {isZh ? s.roleZh : s.roleEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 02. Stroke-Layered Cards, Compound Buttons, Presence & TabList
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <FluentCard interactive className="p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--fl2-font-mono)" }}
                  className="text-[11px] font-medium uppercase tracking-wider text-[var(--fl2-ink-3)]"
                >
                  {isZh
                    ? "02 · Fluent 2 描边层级卡片与复合按钮"
                    : "02 · Stroke-Layered Cards & Compound Buttons"}
                </span>
                <FluentBadge tone="brand">4px · 8px</FluentBadge>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <FluentButton
                  variant="primary"
                  loading={demoLoading}
                  onClick={() => setDemoLoading((v) => !v)}
                >
                  {!demoLoading ? <FluentIcon icon={Sparkles} size="xs" /> : null}
                  {demoLoading
                    ? isZh
                      ? "同步中…"
                      : "Syncing..."
                    : isZh
                      ? "新建协作空间"
                      : "Create workspace"}
                </FluentButton>
                <FluentButton variant="secondary">
                  <FluentIcon icon={Share2} size="xs" />
                  {isZh ? "共享" : "Share"}
                </FluentButton>
                <FluentButton variant="subtle" onClick={() => setDemoLoading(false)}>
                  {isZh ? "重置" : "Reset"}
                </FluentButton>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <FluentCompoundButton
                  variant="primary"
                  icon={Cloud}
                  title={isZh ? "云端即时同步" : "Sync workspace"}
                  secondaryText={isZh ? "跨 4 台设备 · 已加密" : "Across 4 devices"}
                />
                <FluentCompoundButton
                  variant="secondary"
                  icon={FileText}
                  title={isZh ? "导出规范包" : "Export tokens"}
                  secondaryText={isZh ? "JSON / CSS 变量" : "JSON & CSS vars"}
                />
              </div>

              <div
                style={{ borderColor: "var(--fl2-stroke-2)" }}
                className="space-y-3 border-t pt-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <FluentInput
                    value={searchVal}
                    onChange={setSearchVal}
                    leadingIcon={Search}
                    placeholder={
                      isZh ? "聚焦查看 2px 底部品牌蓝线…" : "Focus for 2px brand underline..."
                    }
                    className="flex-1"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--fl2-ink-2)]">
                    <FluentSwitch
                      checked={micaSync}
                      onChange={setMicaSync}
                      ariaLabel="Toggle Mica tint sync"
                    />
                    <span>{isZh ? "主题跟随" : "Mica tint"}</span>
                  </label>
                </div>

                <FluentInput
                  id="fl2-demo-validation"
                  label={isZh ? "表单校验错误态" : "Validation Error State"}
                  value="invalid-tenant"
                  onChange={() => {}}
                  error={
                    isZh
                      ? "请输入有效的组织邮箱格式（底部高亮危险红线与错误提示）。"
                      : "Enter a valid organization email address (danger bottom stroke + inline alert)."
                  }
                />
              </div>
            </div>
          </FluentCard>

          <FluentCard interactive className="p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--fl2-font-mono)" }}
                  className="text-[11px] font-medium uppercase tracking-wider text-[var(--fl2-ink-3)]"
                >
                  {isZh ? "Presence 在线状态与 TabList 标签" : "Presence Badges & TabList"}
                </span>
                <FluentPersona
                  initials="SL"
                  name={isZh ? "林舒雅" : "Sarah Lin"}
                  secondaryText={presenceItems.find((p) => p.id === presence)?.[isZh ? "zh" : "en"]}
                  status={presence}
                  size="sm"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {presenceItems.map((p) => {
                  const active = p.id === presence;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresence(p.id)}
                      style={{
                        backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-3)",
                        borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                        color: active ? "var(--fl2-ink-1)" : "var(--fl2-ink-2)",
                      }}
                      className="fl2-control fl2-focus inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-xs font-medium"
                    >
                      <FluentPresenceBadge status={p.id} size={13} />
                      <span>{isZh ? p.zh : p.en}</span>
                    </button>
                  );
                })}
              </div>

              <FluentTabList
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { value: "overview", label: isZh ? "概览" : "Overview", count: 4 },
                  { value: "tokens", label: isZh ? "令牌" : "Tokens", count: 18 },
                  { value: "devices", label: isZh ? "设备" : "Devices", count: 3 },
                ]}
              />

              <p className="text-xs leading-relaxed text-[var(--fl2-ink-3)]">
                {activeTab === "overview"
                  ? isZh
                    ? "Fluent 2 官方 TabList 使用 3px 品牌蓝圆角底条平滑切换，取代 v8 时代 Pivot，兼容高密度桌面工作区与移动端标签页。"
                    : "Official Fluent 2 TabList glides a 3px rounded Communication Blue bar across sibling views with zero layout shift."
                  : activeTab === "tokens"
                    ? isZh
                      ? "暗色模式严格遵循 @fluentui/tokens 随高度单调变亮（#1f1f1f → #292929 → #333333 → #3d3d3d），通信蓝自动切换 #115ea3 填充配 #479ef5 前景色。"
                      : "Dark theme follows @fluentui/tokens monotonic lightening (#1f1f1f → #292929 → #333333 → #3d3d3d), pairing #115ea3 fills with #479ef5 accents."
                    : isZh
                      ? "支持 Windows 11、Web、macOS 与移动端跨平台一致的 4px/8px 描边控件语言。"
                      : "Consistent 4px/8px stroke-layered control geometry synced across Windows 11, Web, macOS, and mobile."}
              </p>

              {/* Loading Boundary Preview (Spinner + Skeleton) */}
              <div
                style={{
                  backgroundColor: "var(--fl2-surface-3)",
                  borderColor: "var(--fl2-stroke-2)",
                }}
                className="space-y-2.5 rounded-[6px] border p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--fl2-ink-2)]">
                    <FluentSpinner size="xs" />
                    <span>
                      {isZh
                        ? "加载边界态：Spinner 与 Skeleton"
                        : "Loading Boundary: Spinner & Skeleton"}
                    </span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--fl2-font-mono)" }}
                    className="text-[10.5px] text-[var(--fl2-ink-3)]"
                  >
                    720ms / 1400ms
                  </span>
                </div>
                <div className="space-y-1.5">
                  <FluentSkeleton className="h-2.5 w-3/4" />
                  <FluentSkeleton className="h-2.5 w-1/2" />
                </div>
              </div>
            </div>
          </FluentCard>
        </section>

        {/* ================================================================
         * 03. 1.5px Fluent UI System Iconography Calibration
         * ================================================================ */}
        <section style={{ borderColor: "var(--fl2-stroke-2)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "03 · 1.5px Fluent 图标光学标尺"
                  : "03 · 1.5px Fluent System Icon Calibration"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "1.5px 温润圆头描边，适配高密度功能区与导航窗格"
                  : "Friendly 1.5px Rounded Strokes Built for Ribbons & Nav Panes"}
              </h3>
            </div>

            <div className="flex items-center gap-1.5">
              <FluentButton
                variant={strokeCompare === "fluent" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setStrokeCompare("fluent")}
              >
                Fluent 1.5px
              </FluentButton>
              <FluentButton
                variant={strokeCompare === "default" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setStrokeCompare("default")}
              >
                {isZh ? "默认 2.0px" : "Default 2.0px"}
              </FluentButton>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
            <div className="fl2-card min-w-0 space-y-2 p-3.5">
              {(
                [
                  { k: "xs", px: "14px", sw: 1.6, note: isZh ? "徽章 / 元数据" : "Badge / Meta" },
                  {
                    k: "sm",
                    px: "16px",
                    sw: 1.5,
                    note: isZh ? "Ribbon / 输入框" : "Ribbon / Input",
                  },
                  { k: "md", px: "18px", sw: 1.5, note: isZh ? "左侧导航窗格" : "Nav Pane" },
                  {
                    k: "lg",
                    px: "22px",
                    sw: 1.45,
                    note: isZh ? "复合按钮 / 磁贴" : "Compound Tile",
                  },
                ] as const
              ).map((row) => {
                const sw = strokeCompare === "fluent" ? row.sw : 2.0;
                return (
                  <div
                    key={row.k}
                    style={{
                      backgroundColor: "var(--fl2-surface-3)",
                      borderColor: "var(--fl2-stroke-2)",
                    }}
                    className="flex items-center justify-between rounded-[6px] border px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <FluentIcon
                        icon={activeIconMeta.icon}
                        size={row.k}
                        strokeWidth={sw}
                        className="text-[var(--fl2-brand-fg)]"
                      />
                      <div>
                        <div className="text-xs font-semibold">
                          {row.k.toUpperCase()} · {row.px}
                        </div>
                        <div className="text-[10.5px] text-[var(--fl2-ink-3)]">{row.note}</div>
                      </div>
                    </div>
                    <span
                      style={{ fontFamily: "var(--fl2-font-mono)" }}
                      className="text-[11px] text-[var(--fl2-ink-3)]"
                    >
                      {sw}px
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="fl2-card flex min-w-0 flex-col justify-between gap-3 p-4">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {fluentIcons.map((item) => {
                  const active = item.id === selectedIconId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIconId(item.id)}
                      style={{
                        backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-3)",
                        borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                        color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-2)",
                      }}
                      className="fl2-control fl2-focus flex min-w-0 flex-col items-center gap-1.5 rounded-[6px] border px-2 py-2.5 text-center"
                    >
                      <FluentIcon
                        icon={item.icon}
                        size="md"
                        strokeWidth={strokeCompare === "fluent" ? 1.5 : 2.0}
                      />
                      <span className="max-w-full truncate text-[11px] font-medium">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--fl2-surface-3)",
                  borderColor: "var(--fl2-stroke-2)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <FluentIcon
                    icon={activeIconMeta.icon}
                    size="sm"
                    strokeWidth={strokeCompare === "fluent" ? 1.5 : 2.0}
                    className="text-[var(--fl2-brand-fg)]"
                  />
                  <span className="font-semibold">{activeIconMeta.label}</span>
                  <span className="text-[var(--fl2-ink-3)]">· {activeIconMeta.role}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                  className="text-[11px]"
                >
                  strokeWidth={strokeCompare === "fluent" ? "1.5" : "2.0"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Fluent Fast-Out / Slow-In Motion Lab
         * ================================================================ */}
        <section style={{ borderColor: "var(--fl2-stroke-2)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "04 · Fluent Fast-Out / Slow-In 动效实验室"
                  : "04 · Fluent Fast-Out / Slow-In Motion Lab"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "100ms 标准态切换 · 200ms 快速启动柔缓落定"
                  : "100ms Standard Fill · 200ms–300ms Decelerate Entrances"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <FluentButton
                variant={!slowMo ? "primary" : "secondary"}
                size="sm"
                onClick={() => setSlowMo(false)}
              >
                {isZh ? "1× 实速" : "1× Real"}
              </FluentButton>
              <FluentButton
                variant={slowMo ? "primary" : "secondary"}
                size="sm"
                onClick={() => setSlowMo(true)}
              >
                {isZh ? "3× 慢放" : "3× Slow-Mo"}
              </FluentButton>
              <FluentButton variant="secondary" size="sm" onClick={replayTracks}>
                <FluentIcon icon={Play} size="xs" />
                {isZh ? "重播" : "Replay"}
              </FluentButton>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="fl2-card min-w-0 space-y-4 p-5">
              {motionTracks.map((track) => {
                const effMs = track.durationMs * speedMult;
                return (
                  <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                      <span className="font-semibold text-[var(--fl2-ink-1)]">{track.name}</span>
                      <span
                        style={{ fontFamily: "var(--fl2-font-mono)" }}
                        className="text-[10.5px] text-[var(--fl2-ink-3)]"
                      >
                        {effMs}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--fl2-surface-3)",
                        borderColor: "var(--fl2-stroke-2)",
                      }}
                      className="h-7 rounded-[4px] border px-1.5 py-1.5"
                    >
                      <div
                        style={{ containerType: "inline-size" }}
                        className="relative flex h-full w-full items-center"
                      >
                        <span
                          aria-hidden="true"
                          style={{ left: "88%", backgroundColor: "var(--fl2-stroke-1)" }}
                          className="pointer-events-none absolute top-0 bottom-0 w-px"
                        />
                        <span
                          style={{
                            backgroundColor: track.accent,
                            transform: raceActive
                              ? "translateX(calc(88cqi - 14px))"
                              : "translateX(0px)",
                            transition: raceActive
                              ? `transform ${effMs}ms ${track.easing}`
                              : "none",
                          }}
                          className="block h-3.5 w-3.5 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Acrylic Flyout Entrance Sandbox */}
            <div className="fl2-card flex min-w-0 flex-col justify-between gap-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">
                    {isZh ? "Acrylic 弹出层进入（300ms）" : "Acrylic Flyout Entrance (300ms)"}
                  </div>
                  <div className="text-[11px] text-[var(--fl2-ink-3)]">
                    cubic-bezier(0.1, 0.9, 0.2, 1)
                  </div>
                </div>
                <FluentButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setFlyoutKey((k) => k + 1)}
                >
                  <FluentIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重播" : "Trigger"}
                </FluentButton>
              </div>

              <div
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(15,108,189,0.22), transparent 55%), radial-gradient(circle at 80% 80%, rgba(0,153,188,0.2), transparent 55%)",
                  backgroundColor: "var(--fl2-surface-3)",
                }}
                className="rounded-[8px] p-3"
              >
                <div
                  key={flyoutKey}
                  style={{ animationDuration: `${300 * speedMult}ms` }}
                  className="fl2-acrylic fl2-flyout-enter rounded-[8px] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--fl2-ink-1)]">
                      <FluentIcon
                        icon={Sparkles}
                        size="xs"
                        className="text-[var(--fl2-brand-fg)]"
                      />
                      {isZh ? "跨端主题已就绪" : "Cross-platform sync ready"}
                    </span>
                    <FluentBadge tone="success">Shadow16</FluentBadge>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--fl2-ink-2)]">
                    {isZh
                      ? "快速离场并柔和收尾，无弹性过冲，确保浮层如桌面原生面板般稳健落位。"
                      : "Accelerates swiftly and glides to rest with zero bounce, matching native desktop flyouts."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export { FluentPrimitivesDemo };
