import {
  AlertCircle,
  Bell,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  Folder,
  FolderOpen,
  Globe,
  HardDrive,
  Lock,
  MessageSquare,
  Minus,
  Monitor,
  Palette,
  Play,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Square,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import * as React from "react";

export type XpLocale = "zh" | "en";

/**
 * Clean-room four-pane glossy prism desktop emblem (LunaDesk 2001 — zero OS trademarks).
 */
export function XpFlagMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="3" width="8.5" height="8" rx="1.5" fill="#ef5b3a" />
      <rect x="13" y="3" width="8.5" height="8" rx="1.5" fill="#57b947" />
      <rect x="2.5" y="13" width="8.5" height="8" rx="1.5" fill="#2d9bf0" />
      <rect x="13" y="13" width="8.5" height="8" rx="1.5" fill="#f5b82e" />
      <path
        d="M3.5 4.2H10M14 4.2H20.5M3.5 14.2H10M14 14.2H20.5"
        stroke="#ffffff"
        strokeOpacity="0.6"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Calibrated 1.75px Desktop Bitmap-Era Icon wrapper over lucide-react.
 */
export type XpIconSize = "xs" | "sm" | "md" | "lg";

const WXP_ICON_SPEC: Record<XpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function XpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: XpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = WXP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Classic XP Segmented Block Loader (honors prefers-reduced-motion).
 */
export function XpLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const boxCls = size === "xs" ? "h-3 w-10" : size === "md" ? "h-4 w-16" : "h-3.5 w-12";
  const segCls = size === "xs" ? "h-2 w-2" : size === "md" ? "h-3 w-2.5" : "h-2.5 w-2";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-xs text-[var(--wxp-ink-secondary)] ${className}`}
    >
      <span
        style={{
          borderColor: "var(--wxp-rule-strong)",
          backgroundColor: "var(--wxp-bg-sunken)",
        }}
        className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-[2px] border p-[1px] ${boxCls}`}
        aria-hidden="true"
      >
        <span className="wxp-marquee-blocks inline-flex items-center gap-[2px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                background:
                  "linear-gradient(180deg, #8df585 0%, var(--wxp-green) 55%, #1d7a24 100%)",
              }}
              className={`block rounded-[1px] ${segCls}`}
            />
          ))}
        </span>
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Crisp 3px Beveled XP Button with Warm Orange Hover Glow (7-state boundary ready).
 */
export interface XpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "start" | "danger" | "toolbar";
  size?: "sm" | "md";
  loading?: boolean;
}

export function XpButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: XpButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-xs sm:text-[13px]";

  const variantCls: Record<NonNullable<XpButtonProps["variant"]>, string> = {
    default: "wxp-btn font-medium",
    primary: "wxp-btn-primary font-semibold",
    start: "wxp-start-pill font-bold italic",
    danger:
      "rounded-[3px] border border-[#8f180b] bg-[linear-gradient(180deg,#f27860_0%,#d63220_52%,#b52112_100%)] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:brightness-105",
    toolbar:
      "rounded-[3px] border border-transparent bg-transparent text-[var(--wxp-ink)] hover:border-[var(--wxp-rule-strong)] hover:bg-[var(--wxp-bg-elevated)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wxp-orange)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls[variant],
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <XpLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Recessed XP Sunken Text Field with accessible error boundary (aria-invalid + role="alert").
 */
export interface XpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function XpInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: XpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 block text-xs font-semibold text-[var(--wxp-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--wxp-crimson)" : "var(--wxp-rule-strong)",
          backgroundColor: "var(--wxp-bg-sunken)",
          color: "var(--wxp-ink)",
        }}
        className={[
          "wxp-sunken h-9 w-full rounded-[2px] px-2.5 text-sm placeholder:text-[var(--wxp-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--wxp-orange)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "wxp-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--wxp-crimson-text)]"
        >
          <XpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--wxp-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * System Property & Status Badge.
 */
export function XpBadge({
  children,
  tone = "cobalt",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "cobalt" | "green" | "orange" | "crimson" | "beige";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    cobalt: {
      borderColor: "var(--wxp-cobalt)",
      backgroundColor: "var(--wxp-cobalt-soft)",
      color: "var(--wxp-cobalt-text)",
    },
    green: {
      borderColor: "var(--wxp-green)",
      backgroundColor: "var(--wxp-green-soft)",
      color: "var(--wxp-green-text)",
    },
    orange: {
      borderColor: "var(--wxp-orange)",
      backgroundColor: "var(--wxp-orange-soft)",
      color: "var(--wxp-orange-text)",
    },
    crimson: {
      borderColor: "var(--wxp-crimson)",
      backgroundColor: "var(--wxp-crimson-soft)",
      color: "var(--wxp-crimson-text)",
    },
    beige: {
      borderColor: "var(--wxp-rule-strong)",
      backgroundColor: "var(--wxp-bg-surface)",
      color: "var(--wxp-ink-secondary)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Iconic Glossy Cobalt / Royale Noir XP Window Container.
 */
export function XpWindow({
  title,
  icon,
  inactive = false,
  menuItems,
  statusLeft,
  statusRight,
  onClose,
  onMinimize,
  onMaximize,
  children,
  className = "",
}: {
  title: string;
  icon?: React.ReactNode;
  inactive?: boolean;
  menuItems?: string[];
  statusLeft?: React.ReactNode;
  statusRight?: React.ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`wxp-window wxp-window-pop min-w-0 overflow-hidden ${className}`}>
      {/* Glossy Window Titlebar */}
      <div
        className={`${inactive ? "wxp-titlebar-inactive" : "wxp-titlebar"} flex items-center justify-between gap-2 px-3 py-1.5`}
      >
        <div className="flex min-w-0 items-center gap-2">
          {icon ?? <XpFlagMark className="h-4 w-4 shrink-0" />}
          <span className="wxp-title truncate text-xs font-bold tracking-[0.01em] sm:text-[13px]">
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize"
            style={{
              background: "linear-gradient(180deg, #6ab2ff 0%, #2468df 52%, #194fc0 100%)",
            }}
            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white shadow-inner hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--wxp-orange)]"
          >
            <XpIcon icon={Minus} size="xs" />
          </button>
          <button
            type="button"
            onClick={onMaximize}
            aria-label="Maximize"
            style={{
              background: "linear-gradient(180deg, #6ab2ff 0%, #2468df 52%, #194fc0 100%)",
            }}
            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white shadow-inner hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--wxp-orange)]"
          >
            <XpIcon icon={Square} size="xs" className="h-2.5 w-2.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "linear-gradient(180deg, #f58269 0%, #dc3a26 52%, #b51f10 100%)",
            }}
            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white shadow-inner hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--wxp-orange)]"
          >
            <XpIcon icon={X} size="xs" />
          </button>
        </div>
      </div>

      {/* Optional Classic Menu Bar */}
      {menuItems && menuItems.length > 0 ? (
        <div
          style={{
            borderColor: "var(--wxp-rule)",
            backgroundColor: "var(--wxp-bg-surface)",
          }}
          className="flex flex-wrap items-center gap-1 border-b px-2 py-1 text-xs text-[var(--wxp-ink-secondary)]"
        >
          {menuItems.map((item) => (
            <span
              key={item}
              className="rounded-[2px] px-2 py-0.5 hover:bg-[var(--wxp-cobalt)] hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}

      {/* Window Content */}
      <div className="min-w-0">{children}</div>

      {/* Optional Classic Recessed Status Bar */}
      {statusLeft || statusRight ? (
        <div
          style={{
            borderColor: "var(--wxp-rule)",
            backgroundColor: "var(--wxp-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-1 text-[11px] text-[var(--wxp-ink-muted)]"
        >
          <div className="min-w-0 truncate">{statusLeft}</div>
          <div className="wxp-mono shrink-0">{statusRight}</div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Collapsible Explorer Blue / Royale Noir Task-Pane Accordion Card.
 */
export function XpTaskPaneCard({
  title,
  icon,
  defaultOpen = true,
  accent = false,
  children,
  className = "",
}: {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  accent?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className={`wxp-pane-card min-w-0 overflow-hidden shadow-xs ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={
          accent
            ? {
                background: "linear-gradient(90deg, var(--wxp-cobalt) 0%, #2468df 100%)",
                color: "#ffffff",
              }
            : undefined
        }
        className={`${accent ? "" : "wxp-pane-card-header"} flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--wxp-orange)]`}
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          {icon}
          <span className="truncate">{title}</span>
        </span>
        <span
          style={{
            borderColor: accent ? "rgba(255,255,255,0.65)" : "var(--wxp-rule-strong)",
            backgroundColor: accent ? "rgba(255,255,255,0.18)" : "var(--wxp-bg-elevated)",
          }}
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
        >
          <XpIcon icon={open ? ChevronUp : ChevronDown} size="xs" className="h-3 w-3" />
        </span>
      </button>

      {open ? <div className="space-y-1.5 px-3 py-2.5 text-xs">{children}</div> : null}
    </div>
  );
}

/**
 * Classic XP Segmented Lime-Green Block Progress Bar.
 */
export function XpProgressBar({
  value = 68,
  indeterminate = false,
  label,
  className = "",
}: {
  value?: number;
  indeterminate?: boolean;
  label?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const totalBlocks = 18;
  const activeBlocks = Math.round((clamped / 100) * totalBlocks);

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--wxp-ink-secondary)]">{label}</span>
          {!indeterminate ? (
            <span className="wxp-mono text-[11px] font-semibold text-[var(--wxp-cobalt-text)]">
              {clamped}%
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: "var(--wxp-rule-strong)",
          backgroundColor: "var(--wxp-bg-sunken)",
        }}
        className="wxp-sunken relative h-4.5 w-full overflow-hidden rounded-[3px] p-[2px]"
      >
        {indeterminate ? (
          <div className="wxp-marquee-blocks flex h-full w-14 items-center gap-[2px]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                style={{
                  background:
                    "linear-gradient(180deg, #95f88f 0%, var(--wxp-green) 50%, #1c8525 100%)",
                }}
                className="h-full flex-1 rounded-[1px]"
              />
            ))}
          </div>
        ) : (
          <div className="grid h-full w-full grid-cols-18 gap-[2px]">
            {Array.from({ length: totalBlocks }).map((_, idx) => (
              <span
                key={idx}
                style={
                  idx < activeBlocks
                    ? {
                        background:
                          "linear-gradient(180deg, #95f88f 0%, var(--wxp-green) 50%, #1c8525 100%)",
                      }
                    : { backgroundColor: "transparent" }
                }
                className="h-full rounded-[1px]"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Classic XP Property Sheet Tabs with Warm Orange Top Accent Stripe on Active Tab.
 */
export function XpTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: {
    value: T;
    label: string;
    icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--wxp-rule-strong)" }}
      className={`flex max-w-full flex-wrap items-end gap-1 border-b px-1 ${className}`}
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
              backgroundColor: active ? "var(--wxp-bg-elevated)" : "var(--wxp-bg-surface)",
              borderColor: "var(--wxp-rule-strong)",
              borderTopColor: active ? "var(--wxp-orange)" : "var(--wxp-rule-strong)",
              color: active ? "var(--wxp-ink)" : "var(--wxp-ink-secondary)",
            }}
            className={[
              "inline-flex cursor-pointer items-center gap-1.5 rounded-t-[4px] border border-b-0 px-3 py-1.5 text-xs whitespace-nowrap",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--wxp-orange)]",
              active
                ? "relative -mb-[1px] border-t-2 pb-[7px] font-bold"
                : "hover:bg-[var(--wxp-bg-elevated)]",
            ].join(" ")}
          >
            {opt.icon ? <XpIcon icon={opt.icon} size="xs" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Tactile XP Check-Switch Control (role="switch").
 */
export function XpToggle({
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
        borderColor: checked ? "var(--wxp-cobalt)" : "var(--wxp-rule-strong)",
        backgroundColor: checked ? "var(--wxp-cobalt-soft)" : "var(--wxp-bg-sunken)",
      }}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[3px] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wxp-orange)]"
    >
      <span
        style={{
          background: checked
            ? "linear-gradient(180deg, #62b859 0%, var(--wxp-green) 100%)"
            : "var(--wxp-btn-bg)",
          borderColor: checked ? "var(--wxp-start-border)" : "var(--wxp-rule-strong)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--wxp-dur-press) var(--wxp-ease-shell)",
        }}
        className="block h-4 w-4 rounded-[2px] border"
      />
    </button>
  );
}

/**
 * Iconic Glossy Luna Taskbar with Grassy Green Start Pill & Sky System Tray.
 */
export function XpTaskbar({
  startLabel = "start",
  startOpen = false,
  onStartClick,
  windows = [],
  activeWindowId,
  onSelectWindow,
  trayTime = "10:25 AM",
  trayStatus,
  className = "",
}: {
  startLabel?: string;
  startOpen?: boolean;
  onStartClick?: () => void;
  windows?: { id: string; title: string }[];
  activeWindowId?: string;
  onSelectWindow?: (id: string) => void;
  trayTime?: string;
  trayStatus?: string;
  className?: string;
}) {
  return (
    <div
      className={`wxp-taskbar flex min-h-10 w-full flex-wrap items-center justify-between gap-2 overflow-hidden rounded-[4px] ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onStartClick}
          aria-expanded={startOpen}
          className="wxp-start-pill inline-flex h-10 cursor-pointer items-center gap-1.5 pr-4 pl-3 text-sm font-bold italic focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--wxp-orange)]"
        >
          <XpFlagMark className="h-4 w-4" />
          <span>{startLabel}</span>
        </button>

        <div className="flex min-w-0 flex-wrap items-center gap-1 px-1 py-1">
          {windows.map((win) => {
            const active = win.id === activeWindowId;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onSelectWindow?.(win.id)}
                style={{
                  backgroundColor: active ? "rgba(12, 34, 98, 0.56)" : "rgba(255, 255, 255, 0.16)",
                  borderColor: active ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.25)",
                }}
                className="inline-flex h-7 max-w-[180px] cursor-pointer items-center gap-1.5 truncate rounded-[3px] border px-2.5 text-xs font-medium text-white hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-[var(--wxp-orange)]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#8cf583]" />
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recessed Sky Notification Tray */}
      <div className="wxp-tray flex h-10 shrink-0 items-center gap-2 px-3 text-xs text-white">
        <XpIcon icon={Wifi} size="xs" className="opacity-90" />
        <XpIcon icon={Volume2} size="xs" className="opacity-90" />
        {trayStatus ? (
          <span className="hidden text-[11px] opacity-90 sm:inline">{trayStatus}</span>
        ) : null}
        <span className="wxp-mono font-semibold">{trayTime}</span>
      </div>
    </div>
  );
}

/**
 * Clean-Room Millennium Rolling Meadow & Cerulean Sky Backdrop (SVG).
 */
export function XpBlissBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 960 320"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="wxp-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--wxp-desktop-sky)" />
          <stop offset="100%" stopColor="#88c7fc" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="wxp-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65c446" />
          <stop offset="100%" stopColor="var(--wxp-desktop-hill)" />
        </linearGradient>
      </defs>
      <rect width="960" height="320" fill="url(#wxp-sky-grad)" />
      <ellipse cx="210" cy="68" rx="110" ry="26" fill="#ffffff" opacity="0.48" />
      <ellipse cx="275" cy="76" rx="76" ry="20" fill="#ffffff" opacity="0.42" />
      <ellipse cx="720" cy="54" rx="135" ry="28" fill="#ffffff" opacity="0.36" />
      <path d="M0 198 Q260 112 560 176 T960 144 L960 320 L0 320 Z" fill="#54b33c" opacity="0.92" />
      <path d="M0 236 Q320 162 670 220 T960 196 L960 320 L0 320 Z" fill="url(#wxp-hill-front)" />
    </svg>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for XP Luna Desktop (TN-THEME-039).
 */
export function WinXpLunaPrimitivesDemo({ locale = "zh" }: { locale?: XpLocale } = {}) {
  const isZh = locale === "zh";

  const [activeTab, setActiveTab] = React.useState<"luna" | "noir" | "controls">("luna");
  const [progress, setProgress] = React.useState(68);
  const [marquee, setMarquee] = React.useState(false);
  const [soundFx, setSoundFx] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);
  const [startOpen, setStartOpen] = React.useState(false);

  const SWATCHES = [
    {
      token: "--wxp-cobalt",
      label: isZh ? "高光钴蓝标题栏" : "Luna Cobalt Blue",
      hex: "#0053EE / #4B8BFF",
      note: isZh ? "窗口标题栏与高亮选中" : "Titlebar & Active Selection",
    },
    {
      token: "--wxp-green",
      label: isZh ? "草绿开始胶囊" : "Start Meadow Green",
      hex: "#3C9A3C / #4ADE80",
      note: isZh ? "开始按钮与绿块进度条" : "Start Pill & Progress Blocks",
    },
    {
      token: "--wxp-bg",
      label: isZh ? "暖米白画布 / Zune 炭黑" : "Warm Beige / Royale Noir",
      hex: "#ECE9D8 / #1E1F24",
      note: isZh ? "经典对话框与面板基底" : "Dialog Canvas & Noir Shell",
    },
    {
      token: "--wxp-orange",
      label: isZh ? "悬停暖橙光晕" : "Focus Warm Orange",
      hex: "#E59700 / #F59E0B",
      note: isZh ? "按钮悬停内框与选项卡顶条" : "Hover Glow & Active Tab",
    },
    {
      token: "--wxp-crimson",
      label: isZh ? "珊瑚红关闭键" : "Caption Coral Red",
      hex: "#D63220 / #F87171",
      note: isZh ? "窗口关闭键与表单错误态" : "Close Button & Alert Border",
    },
    {
      token: "--wxp-ink",
      label: isZh ? "系统墨黑 / 银白字" : "System Ink / Silver White",
      hex: "#11141A / #F3F4F6",
      note: isZh ? "全模式 >= 13:1 高对比正文" : "High-Contrast Primary Ink",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "press",
      code: "90ms",
      label: isZh ? "3px 斜角按钮压下与暖橙光晕" : "3px Bevel Detent & Warm Orange Glow",
      spec: "90ms · --wxp-dur-press · cubic-bezier(0.2, 0.85, 0.3, 1)",
      durationMs: 90 * slowFactor,
      accent: "var(--wxp-orange)",
    },
    {
      id: "fold",
      code: "160ms",
      label: isZh ? "资源管理器蓝卡折叠展开" : "Explorer Task-Pane Card Collapse",
      spec: "160ms · --wxp-dur-fold · crisp accordion settle",
      durationMs: 160 * slowFactor,
      accent: "var(--wxp-cobalt)",
    },
    {
      id: "window",
      code: "240ms",
      label: isZh ? "高光窗口弹出显现" : "Glossy Dialog Window Pop Reveal",
      spec: "240ms · --wxp-dur-window · scale(0.985 → 1)",
      durationMs: 240 * slowFactor,
      accent: "var(--wxp-green)",
    },
  ];

  return (
    <div className="wxp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <XpBadge tone="cobalt">
                <XpFlagMark className="h-3.5 w-3.5" />
                <span>TN-THEME-039</span>
              </XpBadge>
              <XpBadge tone="green">
                <span>LUNADESK 2001 · LUNA & ROYALE NOIR</span>
              </XpBadge>
            </div>
            <XpBadge tone="orange">
              <XpIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "3px 立体斜角 · 暖橙悬停光晕" : "3PX BEVEL · WARM ORANGE GLOW"}</span>
            </XpBadge>
          </div>

          <div
            style={{ borderColor: "var(--wxp-rule-strong)" }}
            className="grid grid-cols-1 gap-5 border-t border-b py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="wxp-mono mb-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--wxp-cobalt-text)]">
                {isZh ? "露娜桌面 2001 · 原语实验室" : "LUNADESK 2001 · PRIMITIVES LAB"}
              </p>
              <h1 className="wxp-title text-[clamp(1.85rem,4.4vw,3.1rem)] leading-[1.08] font-bold text-[var(--wxp-ink)]">
                {isZh ? "千禧蓝绿桌面 · 原语系统" : "XP Luna Desktop — Shell Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="text-xs leading-relaxed text-[var(--wxp-ink-muted)]">
                {isZh
                  ? "高光钴蓝渐变标题栏、草绿开始胶囊、暖米白画布（深色为 Zune 炭黑配暖橙）与可折叠资源管理器蓝卡。"
                  : "Glossy cobalt titlebars, grassy Start pills, warm beige dialogs (Zune charcoal + amber in dark), and collapsible Explorer cards."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Interactive Glossy Window, Explorer Pane & Taskbar */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="wxp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--wxp-cobalt-text)]">
                {isZh
                  ? "01 · 窗口框架、可折叠蓝卡与任务栏"
                  : "01 · GLOSSY WINDOWS, TASK PANE & TASKBAR"}
              </span>
              <h2 className="wxp-title mt-1 text-xl font-bold sm:text-2xl">
                {isZh
                  ? "点击卡片折叠与进度条滑块体验千禧交互"
                  : "Interact with Collapsible Explorer Cards & Progress"}
              </h2>
            </div>

            <XpTabs
              value={activeTab}
              onChange={setActiveTab}
              options={[
                { value: "luna", label: isZh ? "经典窗口" : "Luna Shell", icon: Monitor },
                { value: "noir", label: isZh ? "进度与开关" : "Meters", icon: Sliders },
                { value: "controls", label: isZh ? "七态边界" : "7-State Lab", icon: ShieldCheck },
              ]}
            />
          </div>

          <XpWindow
            title={
              isZh
                ? "露娜桌面 2001 — 组件控制面板 (C:\\LunaDesk\\Primitives)"
                : "LunaDesk 2001 — Component Control Panel (C:\\LunaDesk\\Primitives)"
            }
            menuItems={
              isZh
                ? ["文件(F)", "编辑(E)", "查看(V)", "收藏夹(A)", "帮助(H)"]
                : ["File", "Edit", "View", "Favorites", "Help"]
            }
            statusLeft={
              isZh
                ? `当前视图：${activeTab.toUpperCase()} · 鼠标悬停按钮可查看暖橙内光晕`
                : `Active tab: ${activeTab.toUpperCase()} · Hover any beveled button for warm orange glow`
            }
            statusRight="BUILD 2600 · SP3"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Collapsible Explorer Task Pane */}
              <div className="wxp-pane min-w-0 space-y-3 p-4 lg:col-span-4">
                <XpTaskPaneCard
                  title={isZh ? "系统任务" : "System Tasks"}
                  icon={<XpIcon icon={Settings} size="xs" />}
                  accent
                  defaultOpen
                >
                  <button
                    type="button"
                    onClick={() => setProgress((p) => (p >= 100 ? 24 : p + 16))}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-[2px] px-1.5 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                  >
                    <XpIcon icon={HardDrive} size="xs" />
                    <span>{isZh ? "推进分段进度条 (+16%)" : "Advance progress blocks (+16%)"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarquee((m) => !m)}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-[2px] px-1.5 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                  >
                    <XpIcon icon={Cpu} size="xs" />
                    <span>
                      {marquee
                        ? isZh
                          ? "切换为确定百分比进度"
                          : "Switch to determinate meter"
                        : isZh
                          ? "切换为滚动绿块加载态"
                          : "Toggle marquee block loader"}
                    </span>
                  </button>
                </XpTaskPaneCard>

                <XpTaskPaneCard
                  title={isZh ? "其他位置" : "Other Places"}
                  icon={<XpIcon icon={FolderOpen} size="xs" />}
                  defaultOpen
                >
                  <div className="space-y-1 text-[var(--wxp-pane-link)]">
                    <div className="flex items-center gap-2 px-1.5 py-0.5">
                      <XpIcon icon={Folder} size="xs" />
                      <span>{isZh ? "我的文档 (My Documents)" : "My Documents"}</span>
                    </div>
                    <div className="flex items-center gap-2 px-1.5 py-0.5">
                      <XpIcon icon={Globe} size="xs" />
                      <span>{isZh ? "网上邻居 (Luna LAN)" : "My Network Places"}</span>
                    </div>
                  </div>
                </XpTaskPaneCard>
              </div>

              {/* Main Dialog Canvas */}
              <div className="min-w-0 space-y-5 p-5 lg:col-span-8">
                <div
                  style={{
                    borderColor: activeTab === "controls" ? "var(--wxp-orange)" : "var(--wxp-rule)",
                    backgroundColor: "var(--wxp-bg-elevated)",
                  }}
                  className="space-y-4 rounded-[3px] border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-[var(--wxp-ink)]">
                      {activeTab === "noir"
                        ? isZh
                          ? "分段绿块进度条与桌面开关"
                          : "Segmented Progress Meter & Toggles"
                        : activeTab === "controls"
                          ? isZh
                            ? "七态控件边界（Default / Loading / Disabled / Error）"
                            : "7-State Control Boundaries (Default / Loading / Disabled / Error)"
                          : isZh
                            ? "3px 立体斜角按钮 & 七态边界实验室"
                            : "3px Beveled Buttons & 7-State Boundaries"}
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <span className="text-xs text-[var(--wxp-ink-muted)]">
                        {isZh ? "启动音效" : "Logon Sound"}
                      </span>
                      <XpToggle
                        checked={soundFx}
                        onChange={setSoundFx}
                        ariaLabel={isZh ? "切换系统提示音" : "Toggle desktop chime"}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <XpButton variant="primary">
                      <span>{isZh ? "确定 (OK)" : "OK"}</span>
                    </XpButton>
                    <XpButton variant="default">
                      <span>{isZh ? "应用设置" : "Apply"}</span>
                    </XpButton>
                    <XpButton variant="danger">
                      <span>{isZh ? "结束任务" : "End Task"}</span>
                    </XpButton>
                    <XpButton variant="default" loading>
                      <span>{isZh ? "正在索引" : "Indexing..."}</span>
                    </XpButton>
                    <XpButton variant="default" disabled>
                      <XpIcon icon={Lock} size="xs" />
                      <span>{isZh ? "管理员锁定" : "Disabled"}</span>
                    </XpButton>
                  </div>

                  <XpProgressBar
                    value={progress}
                    indeterminate={marquee}
                    label={
                      marquee
                        ? isZh
                          ? "正在扫描本地磁盘 C:\\ 碎片..."
                          : "Scanning Local Disk (C:) sectors..."
                        : isZh
                          ? "LunaDesk 主题资源打包进度"
                          : "LunaDesk visual style pack progress"
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                    <XpInput
                      label={isZh ? "工作组路径（正常态）" : "Workgroup Path (Default)"}
                      defaultValue="C:\LunaDesk\Themes\Luna.msstyles"
                      mono
                      hint={
                        isZh
                          ? "按 Tab 可查看焦点暖橙外框"
                          : "Press Tab to inspect focus-visible ring"
                      }
                    />
                    <XpInput
                      label={
                        isZh ? "产品密钥校验（Error 态示例）" : "Product Key Check (Error State)"
                      }
                      value="LUNA-INVALID"
                      readOnly
                      mono
                      error={
                        isZh
                          ? "密钥格式不合法：需满足 LUNA-XXXX-2001 规范。"
                          : "Invalid key format: expected LUNA-XXXX-2001."
                      }
                    />
                  </div>
                </div>

                {/* Live Interactive Taskbar Strip */}
                <XpTaskbar
                  startLabel={isZh ? "开始" : "start"}
                  startOpen={startOpen}
                  onStartClick={() => setStartOpen((s) => !s)}
                  windows={[
                    { id: "ctrl", title: isZh ? "控制面板" : "Control Panel" },
                    { id: "msg", title: "LunaMessenger" },
                  ]}
                  activeWindowId="ctrl"
                  trayStatus={startOpen ? (isZh ? "菜单已展开" : "Menu Open") : undefined}
                  trayTime="10:25 AM"
                />
              </div>
            </div>
          </XpWindow>
        </section>

        {/* SECTION 02: Dual-Era Color Palette */}
        <section style={{ borderColor: "var(--wxp-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="wxp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--wxp-cobalt-text)]">
              {isZh ? "02 · 双时代色板体系" : "02 · LUNA LIGHT × ROYALE NOIR PALETTE"}
            </span>
            <h2 className="wxp-title mt-1 text-xl font-bold sm:text-2xl">
              {isZh
                ? "经典暖米白钴蓝 × 深色 Zune 炭黑暖橙"
                : "Warm Beige Cobalt × Dark Zune Charcoal & Amber"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--wxp-rule-strong)",
                  backgroundColor: "var(--wxp-bg-elevated)",
                }}
                className="flex min-w-0 items-center gap-3.5 rounded-[4px] border p-3.5"
              >
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--wxp-rule-strong)",
                  }}
                  className="h-11 w-11 shrink-0 rounded-[3px] border"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--wxp-ink)]">{sw.label}</div>
                  <div className="wxp-mono text-[11px] font-semibold text-[var(--wxp-cobalt-text)]">
                    {sw.hex}
                  </div>
                  <div className="text-xs text-[var(--wxp-ink-muted)]">{sw.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 1.75px Desktop Icon Specimen & Motion Lab */}
        <section style={{ borderColor: "var(--wxp-rule)" }} className="border-t pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Icon Matrix */}
            <div
              style={{
                borderColor: "var(--wxp-rule-strong)",
                backgroundColor: "var(--wxp-bg-elevated)",
              }}
              className="min-w-0 rounded-[4px] border p-5 lg:col-span-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="wxp-mono text-[11px] font-semibold uppercase text-[var(--wxp-cobalt-text)]">
                  {isZh ? "03 · 1.75PX 桌面图标矩阵" : "03 · 1.75PX DESKTOP ICON MATRIX"}
                </span>
                <span className="wxp-mono text-[11px] text-[var(--wxp-ink-muted)]">
                  STROKE 1.75PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Monitor, label: "DISPLAY" },
                  { icon: FolderOpen, label: "EXPLORER" },
                  { icon: HardDrive, label: "DISK C:" },
                  { icon: MessageSquare, label: "CHAT" },
                  { icon: Palette, label: "THEMES" },
                  { icon: Search, label: "FIND" },
                  { icon: ShieldCheck, label: "FIREWALL" },
                  { icon: Bell, label: "TRAY" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--wxp-rule)",
                      backgroundColor: "var(--wxp-bg-surface)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[3px] border py-3"
                  >
                    <XpIcon icon={item.icon} size="md" className="text-[var(--wxp-cobalt-text)]" />
                    <span className="wxp-mono text-[10px] font-medium text-[var(--wxp-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Motion Signature Lab */}
            <div
              style={{
                borderColor: "var(--wxp-rule-strong)",
                backgroundColor: "var(--wxp-bg-elevated)",
              }}
              className="min-w-0 rounded-[4px] border p-5 lg:col-span-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="wxp-mono text-[11px] font-semibold uppercase text-[var(--wxp-cobalt-text)]">
                  {isZh ? "04 · 桌面外壳动效节律" : "04 · SHELL MOTION TIMING"}
                </span>
                <div className="flex items-center gap-2">
                  <XpButton
                    size="sm"
                    variant="default"
                    onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
                  >
                    <XpIcon icon={Clock} size="xs" />
                    <span>{slowFactor === 2 ? "2× SLOW" : "1× REAL"}</span>
                  </XpButton>
                  <XpButton
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      setMotionOpen((v) => !v);
                      setMotionRun((r) => r + 1);
                    }}
                  >
                    <XpIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                    <span>{isZh ? "触发演示" : "Trigger"}</span>
                  </XpButton>
                </div>
              </div>

              <div className="space-y-3.5">
                {MOTION_TRACKS.map((track) => (
                  <div key={`${track.id}-${motionRun}`} className="min-w-0">
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--wxp-ink)]">{track.label}</span>
                      <span className="wxp-mono text-[11px] text-[var(--wxp-cobalt-text)]">
                        {track.code}
                      </span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--wxp-rule-strong)",
                        backgroundColor: "var(--wxp-bg-sunken)",
                      }}
                      className="h-5 w-full overflow-hidden rounded-[2px] border p-[2px]"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: motionOpen ? "84%" : "12%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.2, 0.85, 0.3, 1)",
                        }}
                        className="h-full rounded-[1px]"
                      />
                    </div>
                    <div className="wxp-mono mt-0.5 text-[10px] text-[var(--wxp-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default WinXpLunaPrimitivesDemo;
