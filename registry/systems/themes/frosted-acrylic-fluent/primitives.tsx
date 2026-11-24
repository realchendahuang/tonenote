import {
  AlertCircle,
  Bell,
  Check,
  ChevronDown,
  Clock,
  Folder,
  Home,
  Layers,
  Monitor,
  Palette,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  Wifi,
} from "lucide-react";
import * as React from "react";

export type AcrLocale = "zh" | "en";
export type AcrIconSize = "xs" | "sm" | "md" | "lg";
export type AcrBadgeTone = "neutral" | "accent" | "teal" | "amber" | "crimson";

export interface AcrCommandItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  badge?: string;
}

const ICON_SIZE_MAP: Record<AcrIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.7 },
  sm: { size: 16, strokeWidth: 1.65 },
  md: { size: 18, strokeWidth: 1.6 },
  lg: { size: 22, strokeWidth: 1.55 },
};

/**
 * Four-pane Fluent desktop emblem for FluentDesk 11.
 */
export function AcrPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="30"
        height="30"
        rx="8"
        fill="var(--acr-pane-elevated)"
        stroke="var(--acr-border-strong)"
        strokeWidth="1.1"
      />
      <rect x="7" y="7" width="10" height="10" rx="2.5" fill="var(--acr-accent-fill)" />
      <rect
        x="19"
        y="7"
        width="10"
        height="10"
        rx="2.5"
        fill="var(--acr-accent-fill)"
        fillOpacity="0.68"
      />
      <rect
        x="7"
        y="19"
        width="10"
        height="10"
        rx="2.5"
        fill="var(--acr-accent-fill)"
        fillOpacity="0.68"
      />
      <rect x="19" y="19" width="10" height="10" rx="2.5" fill="var(--acr-teal-fill)" />
    </svg>
  );
}

export function AcrIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AcrIconSize;
  className?: string;
}) {
  const cfg = ICON_SIZE_MAP[size];
  return (
    <Icon
      size={cfg.size}
      strokeWidth={cfg.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function AcrSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`acr-ring-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path
        d="M10 2.5A7.5 7.5 0 0 1 17.5 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Primary desktop surface pane supporting translucent Acrylic flyouts and calm Mica window shells.
 */
export function AcrAcrylicPane({
  children,
  eyebrow,
  title,
  actions,
  accentRule = false,
  surface = "acrylic",
  padded = true,
  className = "",
}: {
  children: React.ReactNode;
  eyebrow?: string;
  title?: string;
  actions?: React.ReactNode;
  accentRule?: boolean;
  surface?: "acrylic" | "mica";
  padded?: boolean;
  className?: string;
}) {
  const surfaceClass = surface === "mica" ? "acr-mica" : "acr-pane";

  return (
    <section className={`${surfaceClass} acr-pane-reveal min-w-0 ${className}`}>
      {accentRule ? (
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, var(--acr-accent) 0%, var(--acr-teal) 48%, transparent 100%)",
          }}
          className="h-[2px] w-full"
        />
      ) : null}
      <div className={padded ? "p-4 sm:p-6" : ""}>
        {eyebrow || title || actions ? (
          <div
            className={`flex flex-wrap items-start justify-between gap-3 border-b border-[var(--acr-border-faint)] ${
              padded ? "mb-4 pb-3.5" : "px-4 py-3.5 sm:px-6"
            }`}
          >
            <div className="min-w-0">
              {eyebrow ? (
                <div className="acr-mono text-[10.5px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)] uppercase">
                  {eyebrow}
                </div>
              ) : null}
              {title ? (
                <h2 className="acr-display mt-0.5 text-lg font-semibold text-[var(--acr-ink)] sm:text-xl">
                  {title}
                </h2>
              ) : null}
            </div>
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/**
 * Interactive elevated acrylic tile with Reveal Highlight rim and 3px vertical active pill.
 */
export function AcrRevealTile({
  children,
  active = false,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const shared = `acr-layer acr-reveal min-w-0 text-left ${
    active ? "border-[var(--acr-rim-reveal)] ring-1 ring-[var(--acr-accent)]" : ""
  } ${className}`;

  const indicator = active ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full bg-[var(--acr-accent)]"
    />
  ) : null;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`${shared} w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]`}
      >
        {indicator}
        {children}
      </button>
    );
  }

  return (
    <div className={shared}>
      {indicator}
      {children}
    </div>
  );
}

/**
 * Fluent 2 NavigationViewItem with a 3px vertical rounded accent pill indicator on the leading edge.
 */
export function AcrNavItem({
  label,
  icon,
  active = false,
  badge,
  onClick,
  className = "",
}: {
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  active?: boolean;
  badge?: string | number;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`acr-transition relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--acr-radius-ctrl)] py-2 pr-3 pl-3.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] sm:text-sm ${
        active
          ? "bg-[var(--acr-nav-active)] font-semibold text-[var(--acr-ink)] shadow-[var(--acr-shadow-tile)]"
          : "font-medium text-[var(--acr-ink-sub)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)]"
      } ${className}`}
    >
      {active ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1 h-4 w-[3px] -translate-y-1/2 rounded-full bg-[var(--acr-accent)]"
        />
      ) : null}
      <span className="flex min-w-0 items-center gap-2.5">
        <AcrIcon
          icon={icon}
          size="sm"
          className={active ? "text-[var(--acr-accent-text)]" : "text-[var(--acr-ink-muted)]"}
        />
        <span className="truncate">{label}</span>
      </span>
      {badge !== undefined ? (
        <span className="acr-mono shrink-0 rounded-[5px] bg-[var(--acr-bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--acr-ink-muted)]">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

/**
 * WinUI 3 Settings Card with leading icon plate, title, subtitle, trailing control, and optional expander body.
 */
export function AcrSettingsCard({
  icon,
  title,
  subtitle,
  control,
  children,
  defaultExpanded = false,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: string;
  subtitle?: string;
  control?: React.ReactNode;
  children?: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const expandable = Boolean(children);

  return (
    <div className={`acr-layer min-w-0 overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
            <AcrIcon icon={icon} size="md" />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--acr-ink)]">{title}</div>
            {subtitle ? (
              <div className="mt-0.5 text-xs text-[var(--acr-ink-muted)]">{subtitle}</div>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {control}
          {expandable ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-label={title}
              onClick={() => setExpanded((prev) => !prev)}
              className="acr-transition flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] text-[var(--acr-ink-sub)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
            >
              <ChevronDown
                size={16}
                strokeWidth={1.65}
                className={`acr-transition ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          ) : null}
        </div>
      </div>

      {expandable && expanded ? (
        <div className="border-t border-[var(--acr-border-faint)] bg-[var(--acr-bg-surface)] px-4 py-3.5">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Compact fluent command strip with active bottom accent indicator bar.
 */
export function AcrCommandStrip({
  items,
  activeId,
  onSelect,
  ariaLabel = "Fluent command navigation",
  className = "",
}: {
  items: AcrCommandItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`acr-layer inline-flex max-w-full flex-wrap items-center gap-1 p-1.5 ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? "page" : undefined}
            className={`acr-transition relative inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--acr-radius-ctrl)] px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
              isActive
                ? "bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]"
                : "text-[var(--acr-ink-sub)] hover:bg-[var(--acr-bg-surface)] hover:text-[var(--acr-ink)]"
            }`}
          >
            <AcrIcon icon={item.icon} size="xs" />
            <span>{item.label}</span>
            {item.badge ? (
              <span className="acr-mono rounded bg-[var(--acr-bg-active)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--acr-ink)]">
                {item.badge}
              </span>
            ) : null}
            {isActive ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-[var(--acr-accent)]"
              />
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

export function AcrButton({
  children,
  variant = "accent",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "accent" | "neutral" | "acrylic" | "ghost" | "crimson";
  size?: "sm" | "md";
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
}) {
  const isDisabled = disabled || loading;
  const sizeClass =
    size === "sm" ? "px-3 py-1.5 text-xs gap-1.5" : "px-4 py-2 text-xs sm:text-sm gap-2";

  const variantClass: Record<NonNullable<typeof variant>, string> = {
    accent:
      "bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)] border border-transparent hover:bg-[var(--acr-accent-hover)] shadow-[var(--acr-shadow-tile)]",
    neutral:
      "bg-[var(--acr-neutral-fill)] text-[var(--acr-on-neutral)] border border-transparent hover:brightness-95 shadow-[var(--acr-shadow-tile)]",
    acrylic:
      "acr-reveal bg-[var(--acr-pane-elevated)] text-[var(--acr-ink)] border border-[var(--acr-border-strong)] border-t-[var(--acr-rim-top)] hover:bg-[var(--acr-bg-surface)]",
    ghost:
      "bg-transparent text-[var(--acr-ink-sub)] border border-transparent hover:bg-[var(--acr-bg-surface)] hover:text-[var(--acr-ink)]",
    crimson:
      "bg-[var(--acr-crimson-fill)] text-[var(--acr-on-crimson)] border border-transparent hover:brightness-95",
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={`acr-transition inline-flex items-center justify-center rounded-[var(--acr-radius-ctrl)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${sizeClass} ${variantClass[variant]} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:scale-[0.985]"
      } ${className}`}
    >
      {loading ? <AcrSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

export function AcrBadge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: AcrBadgeTone;
  className?: string;
}) {
  const toneStyles: Record<AcrBadgeTone, string> = {
    neutral:
      "bg-[var(--acr-bg-surface)] text-[var(--acr-ink-sub)] border border-[var(--acr-border)]",
    accent:
      "bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)] border border-[var(--acr-border)]",
    teal: "bg-[var(--acr-teal-soft)] text-[var(--acr-teal-text)] border border-[var(--acr-border)]",
    amber:
      "bg-[var(--acr-amber-soft)] text-[var(--acr-amber-text)] border border-[var(--acr-border)]",
    crimson:
      "bg-[var(--acr-crimson-soft)] text-[var(--acr-crimson-text)] border border-[var(--acr-border)]",
  };

  return (
    <span
      className={`acr-mono inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface AcrInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function AcrInput({ label, helper, error, id, className = "", ...rest }: AcrInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--acr-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errId : undefined}
        className={`acr-well acr-transition w-full px-3 py-2 text-sm text-[var(--acr-ink)] placeholder:text-[var(--acr-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
          error
            ? "border-[var(--acr-crimson)] ring-1 ring-[var(--acr-crimson)]"
            : "hover:border-[var(--acr-border-strong)] focus:border-[var(--acr-accent)]"
        }`}
        {...rest}
      />
      {error ? (
        <div
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-[var(--acr-crimson-text)]"
        >
          <AcrIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <p className="text-xs text-[var(--acr-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function AcrToggle({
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
    <div className="acr-well flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--acr-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--acr-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`acr-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
          checked
            ? "border-transparent bg-[var(--acr-accent-fill)]"
            : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
        } ${disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"}`}
      >
        <span
          aria-hidden="true"
          className={`acr-transition h-4 w-4 rounded-full ${
            checked
              ? "translate-x-5 bg-[var(--acr-on-accent)]"
              : "translate-x-0.5 bg-[var(--acr-ink-sub)]"
          }`}
        />
      </button>
    </div>
  );
}

export function AcrTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="acr-well inline-flex max-w-full flex-wrap items-center gap-1 p-1"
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
            className={`acr-transition relative inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
              active
                ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)] shadow-[var(--acr-shadow-tile)]"
                : "text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="acr-mono rounded bg-[var(--acr-bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--acr-ink-muted)]">
                {item.count}
              </span>
            ) : null}
            {active ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-[var(--acr-accent)]"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const PALETTE_SWATCHES = [
  {
    token: "--acr-bg",
    label: { zh: "云母环境画布", en: "Bloom Canvas" },
    meta: "Light #EBF0F6 · Dark #10151C",
  },
  {
    token: "--acr-bg-card",
    label: { zh: "亚克力主面板", en: "Acrylic Surface" },
    meta: "Light #F6F9FC · Dark #19212C",
  },
  {
    token: "--acr-bg-surface",
    label: { zh: "浮层交互卡片", en: "Elevated Card" },
    meta: "Light #EEF3F8 · Dark #212B38",
  },
  {
    token: "--acr-bg-active",
    label: { zh: "列表选中高亮", en: "Active Row" },
    meta: "Light #DFE9F4 · Dark #283546",
  },
  {
    token: "--acr-accent-fill",
    label: { zh: "流光钴蓝强调", en: "Fluent Cobalt" },
    meta: "Light #005A9E · Dark #62B8FF",
  },
  {
    token: "--acr-teal-fill",
    label: { zh: "专注青绿点缀", en: "Focus Teal" },
    meta: "Light #0B6B63 · Dark #4CE0C6",
  },
  {
    token: "--acr-amber-fill",
    label: { zh: "夜间暖光琥珀", en: "Night Amber" },
    meta: "Light #8A4B00 · Dark #F5B958",
  },
  {
    token: "--acr-crimson-fill",
    label: { zh: "告警深红提示", en: "Alert Crimson" },
    meta: "Light #A81C28 · Dark #FF8590",
  },
];

export default function FrostedAcrylicPrimitivesLab({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"home" | "files" | "focus" | "settings">("home");
  const [activeCommand, setActiveCommand] = React.useState("mica");
  const [selectedTile, setSelectedTile] = React.useState<"mica" | "acrylic">("mica");
  const [micaTint, setMicaTint] = React.useState(true);
  const [focusAlerts, setFocusAlerts] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [deviceName, setDeviceName] = React.useState("FLUENT-STUDIO-11");
  const [showError, setShowError] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"surfaces" | "controls" | "icons">("surfaces");

  const commandItems: AcrCommandItem[] = [
    { id: "mica", label: isZh ? "Mica 云母" : "Mica", icon: Layers, badge: "Shell" },
    { id: "acrylic", label: isZh ? "亚克力" : "Acrylic", icon: Sparkles },
    { id: "nav", label: isZh ? "导航项" : "Nav Rail", icon: Home },
    { id: "cards", label: isZh ? "设置卡" : "Settings", icon: Sliders },
  ];

  const iconShowcase = [
    { name: "Home", icon: Home },
    { name: "Folder", icon: Folder },
    { name: "Clock", icon: Clock },
    { name: "Settings", icon: Settings },
    { name: "Wifi", icon: Wifi },
    { name: "Palette", icon: Palette },
    { name: "ShieldCheck", icon: ShieldCheck },
    { name: "Monitor", icon: Monitor },
  ];

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Header Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <AcrPrismMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="acr-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--acr-accent-text)]">
                FLUENTDESK 11 · WINUI PRIMITIVES
              </div>
              <h1 className="acr-display text-xl font-bold text-[var(--acr-ink)] sm:text-2xl">
                {isZh ? "流光桌面 11 亚克力原语库" : "FluentDesk 11 Fluent Primitives"}
              </h1>
            </div>
          </div>

          <AcrCommandStrip
            items={commandItems}
            activeId={activeCommand}
            onSelect={setActiveCommand}
            ariaLabel={isZh ? "原语分类快捷条" : "Primitive category bar"}
          />
        </header>

        {/* Main Mica Showcase Window */}
        <AcrAcrylicPane
          surface="mica"
          accentRule
          eyebrow={isZh ? "MICA 云母窗口 × ACRYLIC 亚克力浮层" : "MICA SHELL × ACRYLIC FLYOUTS"}
          title={
            isZh ? "核心材质、导航胶囊与 WinUI 控件" : "Materials, Navigation Pills & Controls"
          }
          actions={
            <AcrTabs
              value={activeTab}
              onChange={setActiveTab}
              ariaLabel={isZh ? "切换组件面板" : "Switch primitive category"}
              items={[
                { id: "surfaces", label: isZh ? "材质与导航" : "Surfaces & Nav" },
                { id: "controls", label: isZh ? "桌面控件" : "Controls" },
                { id: "icons", label: isZh ? "图标与色板" : "Icons & Palette" },
              ]}
            />
          }
        >
          {activeTab === "surfaces" ? (
            <div className="grid gap-5 lg:grid-cols-12">
              {/* Left Fluent 2 Navigation Pane Preview */}
              <div className="acr-well min-w-0 space-y-1.5 p-3 lg:col-span-4">
                <div className="px-2 pb-1 text-[11px] font-semibold text-[var(--acr-ink-muted)]">
                  {isZh ? "Fluent 导航窗格（3px 竖向钴蓝胶囊）" : "Fluent Navigation Pane"}
                </div>
                <AcrNavItem
                  icon={Home}
                  label={isZh ? "桌面主页" : "Desktop Home"}
                  active={activeNav === "home"}
                  onClick={() => setActiveNav("home")}
                />
                <AcrNavItem
                  icon={Folder}
                  label={isZh ? "文件资源管理" : "File Explorer"}
                  badge={12}
                  active={activeNav === "files"}
                  onClick={() => setActiveNav("files")}
                />
                <AcrNavItem
                  icon={Clock}
                  label={isZh ? "专注时钟" : "Focus Sessions"}
                  badge="25m"
                  active={activeNav === "focus"}
                  onClick={() => setActiveNav("focus")}
                />
                <AcrNavItem
                  icon={Settings}
                  label={isZh ? "系统设置" : "System Settings"}
                  active={activeNav === "settings"}
                  onClick={() => setActiveNav("settings")}
                />
              </div>

              {/* Right Mica vs Acrylic Comparison + WinUI Settings Cards */}
              <div className="min-w-0 space-y-4 lg:col-span-8">
                <div className="grid gap-3 sm:grid-cols-2">
                  <AcrRevealTile
                    active={selectedTile === "mica"}
                    onClick={() => setSelectedTile("mica")}
                    className="p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <AcrBadge tone={selectedTile === "mica" ? "accent" : "neutral"}>
                        MICA
                      </AcrBadge>
                      <AcrIcon icon={Layers} size="sm" className="text-[var(--acr-accent-text)]" />
                    </div>
                    <div className="acr-display mt-2.5 text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? "Mica 云母长驻窗口基底" : "Mica Long-Lived Window Base"}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                      {isZh
                        ? "轻柔折射桌面壁纸色调，适用于文件管理器、设置中心与主应用框架。"
                        : "Gently samples desktop Bloom light tones for calm File Explorer and Settings frames."}
                    </p>
                  </AcrRevealTile>

                  <AcrRevealTile
                    active={selectedTile === "acrylic"}
                    onClick={() => setSelectedTile("acrylic")}
                    className="p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <AcrBadge tone={selectedTile === "acrylic" ? "teal" : "neutral"}>
                        ACRYLIC
                      </AcrBadge>
                      <AcrIcon icon={Sparkles} size="sm" className="text-[var(--acr-teal-text)]" />
                    </div>
                    <div className="acr-display mt-2.5 text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? "Acrylic 亚克力瞬态浮层" : "Acrylic Transient Flyout"}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                      {isZh
                        ? "高通透磨砂与细腻微颗粒，用于开始菜单、快捷设置面板与悬浮任务栏。"
                        : "Crisp frosted translucency with fine tactile texture for Start Menu, Quick Settings, and Taskbar."}
                    </p>
                  </AcrRevealTile>
                </div>

                {/* WinUI 3 Settings Expander Cards */}
                <div className="space-y-2.5">
                  <AcrSettingsCard
                    icon={Sun}
                    title={isZh ? "透明与云母效果" : "Transparency & Mica effects"}
                    subtitle={
                      isZh
                        ? "在窗口背景与瞬态浮层中启用柔和壁纸采光"
                        : "Show subtle translucent depth across windows and flyouts"
                    }
                    defaultExpanded
                    control={
                      <button
                        type="button"
                        role="switch"
                        aria-checked={micaTint}
                        aria-label={isZh ? "透明与云母效果" : "Transparency & Mica effects"}
                        onClick={() => setMicaTint((prev) => !prev)}
                        className={`acr-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                          micaTint
                            ? "border-transparent bg-[var(--acr-accent-fill)]"
                            : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`acr-transition h-4 w-4 rounded-full ${
                            micaTint
                              ? "translate-x-5 bg-[var(--acr-on-accent)]"
                              : "translate-x-0.5 bg-[var(--acr-ink-sub)]"
                          }`}
                        />
                      </button>
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--acr-ink-sub)]">
                      <span>
                        {micaTint
                          ? isZh
                            ? "当前模式：云母窗口基底 + 亚克力快捷面板"
                            : "Active mode: Mica window shells + frosted Acrylic flyouts"
                          : isZh
                            ? "当前模式：纯色高反差窗口表面"
                            : "Active mode: Solid high-clarity window surfaces"}
                      </span>
                      <AcrBadge tone={micaTint ? "teal" : "neutral"}>
                        {micaTint ? (isZh ? "已启用" : "Enabled") : isZh ? "已关闭" : "Off"}
                      </AcrBadge>
                    </div>
                  </AcrSettingsCard>

                  <AcrSettingsCard
                    icon={Bell}
                    title={isZh ? "专注时段通知静音" : "Quiet notifications during Focus"}
                    subtitle={
                      isZh
                        ? "专注倒计时进行中自动收纳横幅与角标提醒"
                        : "Hold desktop banners and badges until your focus session wraps up"
                    }
                    control={
                      <button
                        type="button"
                        role="switch"
                        aria-checked={focusAlerts}
                        aria-label={isZh ? "专注时段通知静音" : "Quiet notifications during Focus"}
                        onClick={() => setFocusAlerts((prev) => !prev)}
                        className={`acr-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                          focusAlerts
                            ? "border-transparent bg-[var(--acr-accent-fill)]"
                            : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`acr-transition h-4 w-4 rounded-full ${
                            focusAlerts
                              ? "translate-x-5 bg-[var(--acr-on-accent)]"
                              : "translate-x-0.5 bg-[var(--acr-ink-sub)]"
                          }`}
                        />
                      </button>
                    }
                  />
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === "controls" ? (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <AcrButton variant="accent" onClick={() => setIsLoading((prev) => !prev)}>
                    <AcrIcon icon={Sparkles} size="sm" />
                    {isZh ? "流光主按钮" : "Primary Fluent"}
                  </AcrButton>
                  <AcrButton variant="neutral">{isZh ? "深岩按钮" : "Neutral Slate"}</AcrButton>
                  <AcrButton variant="acrylic">{isZh ? "亚克力按钮" : "Acrylic Surface"}</AcrButton>
                  <AcrButton variant="ghost">{isZh ? "透明命令" : "Ghost Action"}</AcrButton>
                  <AcrButton variant="crimson">{isZh ? "移除设备" : "Remove"}</AcrButton>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <AcrButton
                    variant="accent"
                    loading={isLoading}
                    onClick={() => setIsLoading(true)}
                  >
                    {isLoading
                      ? isZh
                        ? "正在同步云端…"
                        : "Syncing Profile…"
                      : isZh
                        ? "检查系统更新"
                        : "Check for Updates"}
                  </AcrButton>
                  <AcrButton variant="acrylic" disabled>
                    {isZh ? "不可用操作" : "Disabled Action"}
                  </AcrButton>
                  {isLoading ? (
                    <AcrButton variant="ghost" size="sm" onClick={() => setIsLoading(false)}>
                      <AcrIcon icon={RotateCcw} size="xs" />
                      {isZh ? "取消" : "Cancel"}
                    </AcrButton>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <AcrBadge tone="neutral">{isZh ? "标准状态" : "STANDARD"}</AcrBadge>
                  <AcrBadge tone="accent">{isZh ? "流光强调" : "FLUENT COBALT"}</AcrBadge>
                  <AcrBadge tone="teal">
                    <AcrIcon icon={Check} size="xs" />
                    {isZh ? "云端已同步" : "SYNCED"}
                  </AcrBadge>
                  <AcrBadge tone="amber">{isZh ? "节能模式" : "ENERGY SAVER"}</AcrBadge>
                  <AcrBadge tone="crimson">{isZh ? "需要关注" : "ATTENTION"}</AcrBadge>
                </div>

                <AcrToggle
                  checked={micaTint}
                  onChange={setMicaTint}
                  label={isZh ? "窗口标题栏显示强调色" : "Show accent color on title bars"}
                  description={
                    isZh
                      ? "在活动窗口边框与导航胶囊同步流光钴蓝点缀"
                      : "Apply accent tint to active window borders and navigation pills"
                  }
                />
              </div>

              <div className="acr-layer min-w-0 space-y-3 p-4 lg:col-span-5">
                <AcrInput
                  label={isZh ? "设备名称" : "Device Name"}
                  value={deviceName}
                  onChange={(e) => setDeviceName(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "设备名称仅支持字母、数字与连字符，长度需在 3–15 位之间。"
                        : "Device name must be 3–15 characters using letters, numbers, or hyphens."
                      : undefined
                  }
                  helper={
                    isZh
                      ? "此名称将显示在局域网共享与云端同步设备列表中。"
                      : "Visible to nearby devices and your synced workspace profile."
                  }
                />
                <AcrButton
                  variant="acrylic"
                  size="sm"
                  onClick={() => setShowError((prev) => !prev)}
                >
                  {showError
                    ? isZh
                      ? "恢复正常状态"
                      : "Clear Validation Alert"
                    : isZh
                      ? "预览输入校验提示"
                      : "Preview Validation Alert"}
                </AcrButton>
              </div>
            </div>
          ) : null}

          {activeTab === "icons" ? (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {iconShowcase.map((item) => (
                  <div
                    key={item.name}
                    className="acr-layer acr-reveal flex items-center gap-3 px-3.5 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                      <AcrIcon icon={item.icon} size="md" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                        {item.name}
                      </div>
                      <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                        18px · 1.6px
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PALETTE_SWATCHES.map((sw) => (
                  <div key={sw.token} className="acr-layer flex items-center gap-3 p-3">
                    <span
                      style={{ backgroundColor: `var(${sw.token})` }}
                      className="h-9 w-9 shrink-0 rounded-[8px] border border-[var(--acr-border-strong)] shadow-[var(--acr-shadow-tile)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                        {isZh ? sw.label.zh : sw.label.en}
                      </div>
                      <div className="acr-mono truncate text-[10.5px] text-[var(--acr-accent-text)]">
                        {sw.token}
                      </div>
                      <div className="acr-mono truncate text-[10px] text-[var(--acr-ink-muted)]">
                        {sw.meta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
