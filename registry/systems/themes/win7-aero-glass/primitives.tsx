import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Minus,
  Monitor,
  Play,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Square,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import * as React from "react";

export type AeroLocale = "zh" | "en";

/**
 * Glossy four-facet refractive crystal emblem for Start Orb and window headers.
 */
export function AeroPrismOrb({ className = "h-5 w-5" }: { className?: string }) {
  const uid = React.useId();
  const sphereId = `w7a-orb-sphere-${uid}`;
  const domeId = `w7a-orb-dome-${uid}`;

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={sphereId} cx="50%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#b0ecff" />
          <stop offset="42%" stopColor="#2090ec" />
          <stop offset="82%" stopColor="#094a90" />
          <stop offset="100%" stopColor="#042147" />
        </radialGradient>
        <linearGradient id={domeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <circle
        cx="12"
        cy="12"
        r="10.5"
        fill={`url(#${sphereId})`}
        stroke="#d0f0ff"
        strokeWidth="1"
      />
      <path d="M4.2 10.6C6 5.4 18 5.4 19.8 10.6C16 8.4 8 8.4 4.2 10.6Z" fill={`url(#${domeId})`} />
      <g transform="rotate(-5 12 12)">
        <rect x="6.5" y="7.3" width="4.7" height="4.2" rx="0.9" fill="#ff7056" />
        <rect x="12.8" y="7.3" width="4.7" height="4.2" rx="0.9" fill="#7be86b" />
        <rect x="6.5" y="12.7" width="4.7" height="4.2" rx="0.9" fill="#5ecbff" />
        <rect x="12.8" y="12.7" width="4.7" height="4.2" rx="0.9" fill="#ffd856" />
      </g>
    </svg>
  );
}

export type AeroIconSize = "xs" | "sm" | "md" | "lg";

const W7A_ICON_SPEC: Record<AeroIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function AeroIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AeroIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = W7A_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Luminous 2009 Desktop Sky-Aurora SVG Wallpaper Backdrop.
 */
export function AeroAuroraBackdrop({ className = "" }: { className?: string }) {
  const uid = React.useId();
  const baseId = `w7a-aurora-base-${uid}`;
  const flareId = `w7a-aurora-flare-${uid}`;
  const ribbonId = `w7a-aurora-ribbon-${uid}`;

  return (
    <svg
      viewBox="0 0 960 480"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={baseId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--w7a-aurora-top)" />
          <stop offset="50%" stopColor="var(--w7a-aurora-mid)" />
          <stop offset="100%" stopColor="var(--w7a-aurora-low)" />
        </linearGradient>
        <radialGradient id={flareId} cx="76%" cy="22%" r="44%">
          <stop offset="0%" stopColor="#d9f6ff" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#7ad2ff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#1c78c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ribbonId} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#d4f3ff" stopOpacity="0.3" />
          <stop offset="55%" stopColor="#7cd6ff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect width="960" height="480" fill={`url(#${baseId})`} />
      <rect width="960" height="480" fill={`url(#${flareId})`} />
      <path
        d="M-50 365 C190 175, 455 395, 1010 115 L1010 235 C475 450, 220 275, -50 430 Z"
        fill={`url(#${ribbonId})`}
      />
      <path
        d="M-35 145 C245 35, 565 235, 995 52 L995 128 C565 295, 245 110, -35 205 Z"
        fill="#e0f6ff"
        opacity="0.18"
      />
      <path
        d="M-20 420 C260 325, 590 425, 985 280 L985 350 C590 470, 260 385, -20 465 Z"
        fill="#8ad8ff"
        opacity="0.14"
      />
    </svg>
  );
}

/**
 * Split-Bevel Aero Glass Push Button.
 */
export interface AeroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "ghost" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}

export function AeroButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: AeroButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-xs sm:text-[13px]";

  const variantCls: Record<NonNullable<AeroButtonProps["variant"]>, string> = {
    default: "w7a-btn font-medium",
    primary: "w7a-btn-primary font-semibold",
    ghost:
      "rounded-[3px] border border-transparent bg-transparent text-[var(--w7a-ink)] hover:border-[var(--w7a-rule-strong)] hover:bg-[var(--w7a-accent-soft)]",
    danger: "w7a-close-btn rounded-[3px] font-semibold",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--w7a-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-48",
        variantCls[variant],
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}

/**
 * Recessed Glass-Era Text Input with inline validation feedback.
 */
export interface AeroInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function AeroInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: AeroInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 block text-xs font-semibold text-[var(--w7a-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--w7a-ruby)" : "var(--w7a-rule-strong)",
          backgroundColor: "var(--w7a-bg-sunken)",
          color: "var(--w7a-ink)",
        }}
        className={[
          "h-9 w-full rounded-[3px] border px-2.5 text-sm shadow-[inset_0_1px_2px_rgba(12,30,52,0.08)]",
          "placeholder:text-[var(--w7a-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--w7a-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-48",
          mono ? "w7a-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--w7a-ruby-text)]"
        >
          <AeroIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--w7a-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Semantic Glass Status Pill / Badge across Light & Dark glass surfaces.
 */
export function AeroBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "emerald" | "amber" | "ruby" | "neutral";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--w7a-accent)",
      backgroundColor: "var(--w7a-accent-soft)",
      color: "var(--w7a-accent-text)",
    },
    emerald: {
      borderColor: "var(--w7a-emerald)",
      backgroundColor: "var(--w7a-emerald-soft)",
      color: "var(--w7a-emerald-text)",
    },
    amber: {
      borderColor: "var(--w7a-amber)",
      backgroundColor: "var(--w7a-amber-soft)",
      color: "var(--w7a-amber-text)",
    },
    ruby: {
      borderColor: "var(--w7a-ruby)",
      backgroundColor: "var(--w7a-ruby-soft)",
      color: "var(--w7a-ruby-text)",
    },
    neutral: {
      borderColor: "var(--w7a-rule-strong)",
      backgroundColor: "var(--w7a-bg-surface)",
      color: "var(--w7a-ink-secondary)",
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
 * Translucent Diagonal-Glint Win7 Aero Window with glossy curved specular titlebar,
 * flush joined caption cluster, and glowing ruby close button.
 */
export function AeroWindow({
  title,
  icon,
  commandBar,
  statusLeft,
  statusRight,
  onMinimize,
  onMaximize,
  onClose,
  glassTint,
  enableBlur = true,
  peekGhost = false,
  headerExtras,
  children,
  className = "",
}: {
  title: string;
  icon?: React.ReactNode;
  commandBar?: React.ReactNode;
  statusLeft?: React.ReactNode;
  statusRight?: React.ReactNode;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  glassTint?: string;
  enableBlur?: boolean;
  peekGhost?: boolean;
  headerExtras?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const frameStyle: React.CSSProperties = {
    ...(glassTint ? { backgroundColor: glassTint } : {}),
    ...(peekGhost
      ? {
          backgroundColor: "rgba(216, 240, 255, 0.14)",
          boxShadow: "0 10px 26px rgba(6, 26, 52, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
        }
      : !enableBlur
        ? {
            backdropFilter: "none",
            WebkitBackdropFilter: "none",
          }
        : {}),
  };

  return (
    <div
      style={frameStyle}
      className={`w7a-glass-window w7a-window-appear min-w-0 overflow-hidden p-[7px] pt-0 transition-all ${className}`}
    >
      {/* Glossy Curved Blue-Glass Titlebar with Specular Top-Half Reflection */}
      <div
        style={
          peekGhost
            ? {
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(210,236,255,0.12) 100%)",
              }
            : undefined
        }
        className="w7a-glass-titlebar -mx-[7px] mb-[6px] flex items-start justify-between gap-2 px-2.5 pb-[6px]"
      >
        {/* Curved top-half glass specular sheen arc */}
        <span
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.14) 100%)",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[48%] rounded-b-[45%]"
        />

        <div className="relative z-10 flex min-w-0 items-center gap-2 pt-[6px]">
          {icon ?? <AeroPrismOrb className="h-4 w-4 shrink-0" />}
          <span className="truncate text-xs font-semibold tracking-[0.01em] sm:text-[13px]">
            {title}
          </span>
        </div>

        {/* Flush Top-Anchored Joined Glass Caption Cluster (_ □ ×) */}
        <div className="relative z-10 flex shrink-0 items-center overflow-hidden rounded-b-[4px] border-t-0 shadow-xs">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize"
            className="w7a-cap-btn flex h-[21px] w-7 cursor-pointer items-center justify-center rounded-none border-t-0 border-r-0 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={Minus} size="xs" />
          </button>
          <button
            type="button"
            onClick={onMaximize}
            aria-label="Maximize"
            className="w7a-cap-btn flex h-[21px] w-7 cursor-pointer items-center justify-center rounded-none border-t-0 border-r-0 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={Square} size="xs" className="h-2.5 w-2.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w7a-close-btn flex h-[21px] w-11 cursor-pointer items-center justify-center rounded-none border-t-0 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={X} size="xs" />
          </button>
        </div>
      </div>

      {/* Optional Extended Glass Header Strip (e.g. Explorer Back/Forward + Breadcrumb Bar) */}
      {headerExtras ? (
        <div
          style={{
            opacity: peekGhost ? 0.14 : 1,
            transition: "opacity var(--w7a-dur-window) var(--w7a-ease-dwm)",
          }}
          className="mb-[6px] min-w-0"
        >
          {headerExtras}
        </div>
      ) : null}

      {/* Crisp Opaque Client Well */}
      <div
        style={{
          opacity: peekGhost ? 0.08 : 1,
          transition: "opacity var(--w7a-dur-window) var(--w7a-ease-dwm)",
        }}
        className={`w7a-client-pane min-w-0 overflow-hidden rounded-[3px] ${peekGhost ? "pointer-events-none" : ""}`}
      >
        {commandBar ? <div className="w7a-cmdbar px-3 py-1.5">{commandBar}</div> : null}

        <div className="min-w-0">{children}</div>

        {statusLeft || statusRight ? (
          <div
            style={{
              borderColor: "var(--w7a-rule)",
              backgroundColor: "var(--w7a-bg-surface)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-1.5 text-[11px] text-[var(--w7a-ink-muted)]"
          >
            <div className="min-w-0 truncate">{statusLeft}</div>
            <div className="w7a-mono shrink-0">{statusRight}</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Luminous Emerald Shimmer Progress Bar (Animated Specular Pulse).
 */
export function AeroProgressBar({
  value = 66,
  label,
  paused = false,
  className = "",
}: {
  value?: number;
  label?: string;
  paused?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--w7a-ink-secondary)]">{label}</span>
          <span className="w7a-mono text-[11px] font-semibold text-[var(--w7a-emerald-text)]">
            {clamped}%
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: "var(--w7a-rule-strong)",
          backgroundColor: "var(--w7a-bg-sunken)",
        }}
        className="relative h-4 w-full overflow-hidden rounded-[3px] border p-[1px] shadow-[inset_0_1px_2px_rgba(12,30,52,0.12)]"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: paused ? "var(--w7a-amber)" : "var(--w7a-emerald)",
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.14) 48%, rgba(0,0,0,0.08) 52%, rgba(255,255,255,0.2) 100%)",
            transition: "width var(--w7a-dur-reveal) var(--w7a-ease-dwm)",
          }}
          className="relative h-full overflow-hidden rounded-[2px]"
        >
          {!paused && clamped > 0 ? (
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.72), transparent)",
              }}
              className="w7a-progress-sheen absolute inset-y-0 left-0 w-16"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Aero Glass Dialog Tabs.
 */
export function AeroTabs<T extends string>({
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
      style={{ borderColor: "var(--w7a-rule-strong)" }}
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
              backgroundColor: active ? "var(--w7a-bg-client)" : "var(--w7a-bg-surface)",
              borderColor: active ? "var(--w7a-accent)" : "var(--w7a-rule-strong)",
              color: active ? "var(--w7a-accent-text)" : "var(--w7a-ink-secondary)",
            }}
            className={[
              "inline-flex cursor-pointer items-center gap-1.5 rounded-t-[4px] border border-b-0 px-3 py-1.5 text-xs whitespace-nowrap",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--w7a-focus)]",
              active
                ? "relative -mb-[1px] pb-[7px] font-bold"
                : "hover:bg-[var(--w7a-accent-soft)]",
            ].join(" ")}
          >
            {opt.icon ? <AeroIcon icon={opt.icon} size="xs" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Tactile Glass Switch Control.
 */
export function AeroToggle({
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
        borderColor: checked ? "var(--w7a-accent)" : "var(--w7a-rule-strong)",
        backgroundColor: checked ? "var(--w7a-accent-soft)" : "var(--w7a-bg-sunken)",
      }}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[4px] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--w7a-focus)]"
    >
      <span
        style={{
          backgroundImage: checked ? "var(--w7a-btn-primary-bg)" : "var(--w7a-btn-bg)",
          borderColor: checked ? "var(--w7a-btn-primary-border)" : "var(--w7a-btn-border)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--w7a-dur-glow) var(--w7a-ease-dwm)",
        }}
        className="block h-4.5 w-4.5 rounded-[3px] border"
      />
    </button>
  );
}

/**
 * Smoked Glass Desktop Superbar with raised glossy Vista/7 Start Orb,
 * pinned glass app plates with hover Aero Peek thumbnails, system tray clock,
 * and right-edge Show Desktop glass sliver.
 */
export function AeroSuperbar({
  startOpen = false,
  onStartClick,
  pinnedApps = [],
  activeAppId,
  onSelectApp,
  trayTime = "11:07 AM",
  trayDate = "2009/10/22",
  peekActive = false,
  onTogglePeek,
  className = "",
}: {
  startOpen?: boolean;
  onStartClick?: () => void;
  pinnedApps?: { id: string; label: string; preview?: string }[];
  activeAppId?: string;
  onSelectApp?: (id: string) => void;
  trayTime?: string;
  trayDate?: string;
  peekActive?: boolean;
  onTogglePeek?: () => void;
  className?: string;
}) {
  const [hoveredAppId, setHoveredAppId] = React.useState<string | null>(null);

  return (
    <div
      className={`w7a-superbar relative flex min-h-11 w-full flex-wrap items-center justify-between gap-2 pr-0 pl-3 ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-1">
        {/* Raised Translucent Vista/7 Start Orb */}
        <button
          type="button"
          aria-expanded={startOpen}
          aria-label="Start Orb"
          onClick={onStartClick}
          style={
            startOpen
              ? {
                  boxShadow:
                    "0 0 18px rgba(108, 220, 255, 0.94), inset 0 2px 4px rgba(255, 255, 255, 0.9)",
                }
              : undefined
          }
          className="w7a-start-orb relative -mt-1.5 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--w7a-focus)]"
        >
          <AeroPrismOrb className="h-6 w-6" />
        </button>

        {/* Pinned Glass Taskbar Plates with Hover Aero Peek Preview Tooltip */}
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {pinnedApps.map((app) => {
            const active = app.id === activeAppId;
            const hovered = app.id === hoveredAppId;
            return (
              <div
                key={app.id}
                className="relative"
                onMouseEnter={() => setHoveredAppId(app.id)}
                onMouseLeave={() => setHoveredAppId((curr) => (curr === app.id ? null : curr))}
              >
                {hovered ? (
                  <div
                    role="tooltip"
                    style={{
                      backgroundColor: "var(--w7a-glass-frame)",
                      backgroundImage: "var(--w7a-glass-glint)",
                      borderColor: "var(--w7a-glass-border)",
                      boxShadow: "var(--w7a-glass-shadow)",
                    }}
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 hidden w-44 rounded-[5px] border p-1.5 sm:block"
                  >
                    <div className="mb-1 flex items-center justify-between gap-1 px-0.5 text-[10px] font-semibold text-[var(--w7a-title-ink)]">
                      <span style={{ textShadow: "var(--w7a-title-halo)" }} className="truncate">
                        {app.label}
                      </span>
                      <span className="h-2.5 w-4 shrink-0 rounded-[2px] bg-[#c92a22]" />
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--w7a-bg-client)",
                        borderColor: "var(--w7a-rule-strong)",
                      }}
                      className="rounded-[2px] border p-2 text-[10px] text-[var(--w7a-ink-secondary)]"
                    >
                      <div className="mb-1 h-1.5 w-3/4 rounded-[1px] bg-[var(--w7a-accent-soft)]" />
                      <div className="truncate font-medium text-[var(--w7a-ink)]">
                        {app.preview ?? app.label}
                      </div>
                    </div>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => onSelectApp?.(app.id)}
                  style={{
                    backgroundImage: active
                      ? "linear-gradient(180deg, rgba(168,220,255,0.44) 0%, rgba(92,164,226,0.28) 50%, rgba(58,132,200,0.38) 100%)"
                      : "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)",
                    borderColor: active ? "rgba(202, 236, 255, 0.85)" : "rgba(186, 224, 255, 0.3)",
                    boxShadow: active
                      ? "inset 0 1px 0 rgba(255,255,255,0.52), 0 0 8px rgba(84,186,255,0.34)"
                      : "inset 0 1px 0 rgba(255,255,255,0.22)",
                  }}
                  className="inline-flex h-8 max-w-[168px] cursor-pointer items-center gap-1.5 truncate rounded-[4px] border px-2.5 text-xs font-medium text-[var(--w7a-superbar-ink)] hover:brightness-115 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${active ? "bg-[#7ee0ff] shadow-[0_0_6px_#7ee0ff]" : "bg-[#9ac8f0]/75"}`}
                  />
                  <span className="truncate">{app.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* System Tray Clock & Right-Edge Show Desktop Glass Sliver */}
      <div className="flex shrink-0 items-center gap-2.5 self-stretch pl-2 text-xs text-[var(--w7a-superbar-ink)]">
        <AeroIcon icon={Wifi} size="xs" className="opacity-90" />
        <AeroIcon icon={Volume2} size="xs" className="opacity-90" />
        <div className="w7a-mono py-1 text-right text-[10.5px] leading-tight">
          <div className="font-semibold">{trayTime}</div>
          <div className="text-[9.5px] opacity-80">{trayDate}</div>
        </div>
        {onTogglePeek ? (
          <button
            type="button"
            onClick={onTogglePeek}
            aria-pressed={peekActive}
            aria-label="Show desktop / Aero Peek"
            title="Show desktop (Aero Peek)"
            style={{
              backgroundImage: peekActive
                ? "linear-gradient(180deg, rgba(176,230,255,0.6) 0%, rgba(92,184,248,0.45) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(154,204,244,0.14) 50%, rgba(255,255,255,0.18) 100%)",
              borderColor: "rgba(206, 236, 255, 0.58)",
            }}
            className="h-full min-h-11 w-3.5 cursor-pointer border-l hover:brightness-125 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          />
        ) : (
          <span
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(154,204,244,0.1) 50%, rgba(255,255,255,0.15) 100%)",
              borderColor: "rgba(206, 236, 255, 0.45)",
            }}
            className="h-full min-h-11 w-3 border-l"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Interactive Aero Glass Primitives Lab (TN-THEME-059).
 */
export function Win7AeroGlassPrimitivesDemo({ locale = "zh" }: { locale?: AeroLocale } = {}) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"chrome" | "controls" | "motion">("chrome");
  const [progress, setProgress] = React.useState(72);
  const [paused, setPaused] = React.useState(false);
  const [glassBlur, setGlassBlur] = React.useState(true);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [sampleName, setSampleName] = React.useState("Aero_Glass_Theme.msstyles");
  const [productKey, setProductKey] = React.useState("AERO-7X20-INVALID");
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [actionMsg, setActionMsg] = React.useState<string | null>(null);
  const [windowState, setWindowState] = React.useState<"normal" | "minimized" | "maximized">(
    "normal"
  );
  const [barStartOpen, setBarStartOpen] = React.useState(false);
  const [barActiveApp, setBarActiveApp] = React.useState("lib");
  const [barPeek, setBarPeek] = React.useState(false);

  const SWATCHES = [
    {
      token: "--w7a-glass-frame-solid",
      label: isZh ? "折射玻璃窗框" : "Aero Glass Frame",
      hex: "#B7D7F2 / #1C314A",
      note: isZh ? "斜向反光半透明边框" : "Diagonal-glint glass rim",
    },
    {
      token: "--w7a-ruby",
      label: isZh ? "红宝石关闭键" : "Ruby Close Button",
      hex: "#C92A22 / #F56C63",
      note: isZh ? "连体标题栏关闭与告警" : "Caption close & alert",
    },
    {
      token: "--w7a-accent",
      label: isZh ? "极光晴空蓝" : "Aero Deep Azure",
      hex: "#0C5EA8 / #5CBFFF",
      note: isZh ? "主操作按钮与聚焦高亮" : "Primary actions & focus",
    },
    {
      token: "--w7a-emerald",
      label: isZh ? "翡翠扫光绿" : "Emerald Shimmer",
      hex: "#0B7A38 / #34D67C",
      note: isZh ? "高光扫掠进度条" : "Sheen progress meters",
    },
    {
      token: "--w7a-bg-client",
      label: isZh ? "纯净工作区基底" : "Opaque Client Well",
      hex: "#FFFFFF / #172333",
      note: isZh ? "窗内清晰阅读面" : "Crisp non-blurred interior",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "glow",
      label: isZh ? "红宝石/青蓝悬停微光" : "Ruby & Cyan Hover Glow",
      code: "--w7a-dur-glow · 110ms",
      durationMs: 110,
      color: "var(--w7a-ruby)",
    },
    {
      id: "reveal",
      label: isZh ? "玻璃页签与详情展开" : "Glass Tab & Pane Reveal",
      code: "--w7a-dur-reveal · 180ms",
      durationMs: 180,
      color: "var(--w7a-accent)",
    },
    {
      id: "window",
      label: isZh ? "玻璃窗口轻透入场" : "Glass Window Appear",
      code: "--w7a-dur-window · 220ms",
      durationMs: 220,
      color: "var(--w7a-emerald)",
    },
  ];

  const keyValid = /^AERO-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(productKey.trim());

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div
        className={`mx-auto space-y-6 px-4 py-6 sm:px-8 sm:py-8 ${
          windowState === "maximized" ? "max-w-[1360px]" : "max-w-[1160px]"
        }`}
      >
        <AeroWindow
          title={
            isZh
              ? "凌镜视窗 7 — 折射玻璃控件工作台"
              : "PrismGlass 7 — Aero Glass Controls Workbench"
          }
          enableBlur={glassBlur}
          peekGhost={barPeek}
          onMinimize={() => {
            setWindowState((s) => (s === "minimized" ? "normal" : "minimized"));
            setActionMsg(isZh ? "已切换紧凑标题栏模式。" : "Toggled compact window shade.");
          }}
          onMaximize={() => {
            setWindowState((s) => (s === "maximized" ? "normal" : "maximized"));
            setActionMsg(isZh ? "已切换宽幅展开布局。" : "Toggled expanded window width.");
          }}
          onClose={() => {
            setBarPeek(false);
            setWindowState("normal");
            setActionMsg(
              isZh ? "工作台已重置为默认玻璃视图。" : "Reset workbench to default glass view."
            );
          }}
          commandBar={
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <AeroBadge tone="accent">
                  <AeroIcon icon={Layers} size="xs" />
                  <span>{isZh ? "DWM 6.1 折射玻璃" : "DWM 6.1 AERO GLASS"}</span>
                </AeroBadge>
                <AeroBadge tone="emerald">
                  <AeroIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "硬件合成已就绪" : "Compositor Ready"}</span>
                </AeroBadge>
                {actionMsg ? (
                  <span className="text-[11px] font-medium text-[var(--w7a-accent-text)]">
                    {actionMsg}
                  </span>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[var(--w7a-ink-secondary)]">
                  {isZh ? "玻璃透明模糊" : "Glass Blur"}
                </span>
                <AeroToggle
                  checked={glassBlur}
                  onChange={setGlassBlur}
                  ariaLabel={isZh ? "切换玻璃透明模糊" : "Toggle glass blur"}
                />
              </div>
            </div>
          }
          statusLeft={
            isZh
              ? "前缀: --w7a-* · 曲面高光标题栏 + 连体红宝石关闭键"
              : "Prefix: --w7a-* · Specular curved titlebar + ruby close cluster"
          }
          statusRight={barPeek ? "AERO PEEK" : "PRISMGLASS 7"}
        >
          {windowState === "minimized" ? (
            <div className="flex items-center justify-between gap-3 px-5 py-4 text-xs">
              <span className="text-[var(--w7a-ink-secondary)]">
                {isZh
                  ? "窗口内容已收起，点击右侧按钮或标题栏按钮还原。"
                  : "Window client pane is collapsed. Restore to inspect controls."}
              </span>
              <AeroButton size="sm" variant="primary" onClick={() => setWindowState("normal")}>
                <span>{isZh ? "还原窗口" : "Restore Window"}</span>
              </AeroButton>
            </div>
          ) : (
            <div className="space-y-6 p-4 sm:p-6">
              {/* 1. Swatches Grid */}
              <section className="space-y-3">
                <div className="w7a-mono text-[11px] font-semibold text-[var(--w7a-accent-text)] uppercase">
                  {isZh ? "01 · 折射玻璃色阶与表面" : "01 · AERO GLASS PALETTE & SURFACES"}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {SWATCHES.map((sw) => (
                    <div
                      key={sw.token}
                      style={{
                        borderColor: "var(--w7a-rule)",
                        backgroundColor: "var(--w7a-bg-surface)",
                      }}
                      className="min-w-0 rounded-[5px] border p-3"
                    >
                      <div
                        style={{
                          backgroundColor: `var(${sw.token})`,
                          borderColor: "var(--w7a-rule-strong)",
                        }}
                        className="mb-2.5 h-10 w-full rounded-[3px] border"
                      />
                      <div className="truncate text-xs font-bold text-[var(--w7a-ink)]">
                        {sw.label}
                      </div>
                      <div className="w7a-mono mt-0.5 text-[10px] text-[var(--w7a-accent-text)]">
                        {sw.hex}
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--w7a-ink-muted)]">{sw.note}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2. Interactive Tabbed Control Matrix */}
              <section className="space-y-4">
                <AeroTabs
                  value={activeTab}
                  onChange={setActiveTab}
                  options={[
                    {
                      value: "chrome",
                      label: isZh ? "玻璃按钮与进度条" : "Glass Buttons & Meters",
                      icon: Sliders,
                    },
                    {
                      value: "controls",
                      label: isZh ? "输入框与状态徽章" : "Inputs & Status Badges",
                      icon: Shield,
                    },
                    {
                      value: "motion",
                      label: isZh ? "DWM 合成动效" : "DWM Compositor Motion",
                      icon: Sparkles,
                    },
                  ]}
                />

                {activeTab === "chrome" ? (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div
                      style={{
                        borderColor: "var(--w7a-rule)",
                        backgroundColor: "var(--w7a-bg-surface)",
                      }}
                      className="min-w-0 space-y-4 rounded-[5px] border p-4 lg:col-span-6"
                    >
                      <div className="text-xs font-bold text-[var(--w7a-ink)]">
                        {isZh ? "双段高光按钮族（悬停激发晴空青光）" : "Split-Gloss Push Controls"}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <AeroButton
                          variant="primary"
                          onClick={() =>
                            setActionMsg(
                              isZh
                                ? "已应用当前桌面玻璃配色方案。"
                                : "Applied Aero Glass appearance."
                            )
                          }
                        >
                          <AeroIcon icon={Monitor} size="xs" />
                          <span>{isZh ? "应用玻璃配置" : "Apply Glass"}</span>
                        </AeroButton>
                        <AeroButton
                          variant="default"
                          onClick={() =>
                            setActionMsg(
                              isZh
                                ? "已打开本地主题目录 C:\\Windows\\Resources。"
                                : "Opened local themes folder."
                            )
                          }
                        >
                          <span>{isZh ? "浏览主题目录" : "Browse"}</span>
                        </AeroButton>
                        <AeroButton
                          variant="danger"
                          onClick={() => {
                            setPaused(true);
                            setActionMsg(
                              isZh ? "已中止后台索引任务。" : "Stopped background indexing."
                            );
                          }}
                        >
                          <span>{isZh ? "停止任务" : "Stop Task"}</span>
                        </AeroButton>
                        <AeroButton variant="default" disabled>
                          <span>{isZh ? "已禁用" : "Disabled"}</span>
                        </AeroButton>
                        <AeroButton
                          variant="default"
                          loading={loadingDemo}
                          onClick={() => {
                            setLoadingDemo(true);
                            setActionMsg(
                              isZh ? "正在刷新着色器缓存..." : "Refreshing glass cache..."
                            );
                            window.setTimeout(() => {
                              setLoadingDemo(false);
                              setActionMsg(isZh ? "玻璃缓存刷新完成。" : "Glass cache refreshed.");
                            }, 900);
                          }}
                        >
                          <span>{isZh ? "刷新缓存" : "Refresh Cache"}</span>
                        </AeroButton>
                      </div>
                    </div>

                    <div
                      style={{
                        borderColor: "var(--w7a-rule)",
                        backgroundColor: "var(--w7a-bg-surface)",
                      }}
                      className="min-w-0 space-y-3 rounded-[5px] border p-4 lg:col-span-6"
                    >
                      <AeroProgressBar
                        value={progress}
                        paused={paused}
                        label={
                          isZh
                            ? "桌面媒体库文件索引进度"
                            : "Desktop Media Library Indexing Progress"
                        }
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <AeroButton
                          size="sm"
                          onClick={() =>
                            setProgress((p) => (p >= 100 ? 28 : Math.min(100, p + 14)))
                          }
                        >
                          <span>{isZh ? "推进 +14%" : "Advance +14%"}</span>
                        </AeroButton>
                        <AeroButton size="sm" onClick={() => setPaused((v) => !v)}>
                          <span>
                            {paused
                              ? isZh
                                ? "恢复扫光"
                                : "Resume"
                              : isZh
                                ? "暂停黄色态"
                                : "Pause Amber"}
                          </span>
                        </AeroButton>
                      </div>
                    </div>
                  </div>
                ) : null}

                {activeTab === "controls" ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <AeroInput
                      label={isZh ? "视觉主题包文件" : "Visual Style Filename"}
                      value={sampleName}
                      onChange={(e) => setSampleName(e.target.value)}
                      mono
                      hint={
                        isZh
                          ? "支持 .msstyles 与 .theme 桌面外观包"
                          : "Supports .msstyles and .theme visual packs"
                      }
                    />
                    <AeroInput
                      label={isZh ? "产品密钥格式校验" : "Product Key Check"}
                      value={productKey}
                      onChange={(e) => setProductKey(e.target.value)}
                      mono
                      error={
                        keyValid
                          ? undefined
                          : isZh
                            ? "密钥格式无效：请输入 AERO-XXXX-XXXX（例如 AERO-2009-WIN7）。"
                            : "Invalid format: enter AERO-XXXX-XXXX (e.g. AERO-2009-WIN7)."
                      }
                      hint={
                        keyValid
                          ? isZh
                            ? "产品密钥校验通过。"
                            : "Product key verified."
                          : undefined
                      }
                    />
                    <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                      <AeroBadge tone="accent">{isZh ? "晴空折射" : "Sky Glass"}</AeroBadge>
                      <AeroBadge tone="emerald">{isZh ? "硬件加速开启" : "DWM Active"}</AeroBadge>
                      <AeroBadge tone="amber">{isZh ? "需要 UAC 确认" : "UAC Prompt"}</AeroBadge>
                      <AeroBadge tone="ruby">{isZh ? "红宝石关闭告警" : "Ruby Alert"}</AeroBadge>
                      <AeroBadge tone="neutral">
                        {isZh ? "1.75px 线性图标" : "1.75px Stroke"}
                      </AeroBadge>
                    </div>
                  </div>
                ) : null}

                {activeTab === "motion" ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-[var(--w7a-ink-secondary)]">
                        <AeroIcon icon={Clock} size="xs" />
                        <span>
                          {isZh
                            ? "贝塞尔曲线: cubic-bezier(0.22, 0.9, 0.32, 1) · 克制平滑"
                            : "Curve: cubic-bezier(0.22, 0.9, 0.32, 1) · Smooth compositor glide"}
                        </span>
                      </div>
                      <AeroButton
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          setMotionOpen((v) => !v);
                          setMotionKey((k) => k + 1);
                        }}
                      >
                        <AeroIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                        <span>{isZh ? "重播动效梯队" : "Replay Motion"}</span>
                      </AeroButton>
                    </div>
                    <div className="space-y-3">
                      {MOTION_TRACKS.map((tr) => (
                        <div key={`${tr.id}-${motionKey}`} className="min-w-0">
                          <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[var(--w7a-ink)]">{tr.label}</span>
                            <span className="w7a-mono text-[11px] text-[var(--w7a-accent-text)]">
                              {tr.code}
                            </span>
                          </div>
                          <div
                            style={{
                              borderColor: "var(--w7a-rule-strong)",
                              backgroundColor: "var(--w7a-bg-sunken)",
                            }}
                            className="h-4.5 w-full overflow-hidden rounded-[3px] border p-[2px]"
                          >
                            <div
                              style={{
                                width: motionOpen ? "84%" : "16%",
                                backgroundColor: tr.color,
                                transitionProperty: "width",
                                transitionDuration: `${tr.durationMs}ms`,
                                transitionTimingFunction: "cubic-bezier(0.22, 0.9, 0.32, 1)",
                              }}
                              className="h-full rounded-[2px]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </section>

              {/* 3. Interactive Superbar Strip */}
              <section className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--w7a-ink-secondary)]">
                  <span className="inline-flex items-center gap-2">
                    <AeroIcon icon={Cpu} size="xs" />
                    <span>
                      {isZh
                        ? "熏黑玻璃任务栏（悬停任务项可触发 Aero Peek 缩略预览）"
                        : "Smoked Glass Superbar (hover plates for Aero Peek thumbnail)"}
                    </span>
                  </span>
                  {barStartOpen ? (
                    <AeroBadge tone="accent">
                      {isZh ? "开始圆球已激活" : "Start Orb Active"}
                    </AeroBadge>
                  ) : null}
                </div>
                <AeroSuperbar
                  className="rounded-[5px]"
                  startOpen={barStartOpen}
                  onStartClick={() => setBarStartOpen((v) => !v)}
                  pinnedApps={[
                    {
                      id: "lib",
                      label: isZh ? "库资源管理器" : "Libraries",
                      preview: isZh ? "Summer 2009 · 14 张照片" : "Summer 2009 · 14 photos",
                    },
                    {
                      id: "media",
                      label: isZh ? "媒体中心" : "Media Center",
                      preview: isZh ? "正在播放 · Autumn Breeze" : "Now Playing · Autumn Breeze",
                    },
                    {
                      id: "gadgets",
                      label: isZh ? "桌面小工具" : "Gadgets",
                      preview: isZh ? "时钟 · CPU 仪表 · 天气" : "Clock · CPU Meter · Weather",
                    },
                  ]}
                  activeAppId={barActiveApp}
                  onSelectApp={(id) => {
                    setBarActiveApp(id);
                    setBarPeek(false);
                  }}
                  peekActive={barPeek}
                  onTogglePeek={() => setBarPeek((v) => !v)}
                  trayTime="11:07 AM"
                  trayDate="2009/10/22"
                />
              </section>
            </div>
          )}
        </AeroWindow>
      </div>
    </div>
  );
}

export default Win7AeroGlassPrimitivesDemo;
