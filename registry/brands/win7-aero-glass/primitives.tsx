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
 * Clean-room four-facet refractive crystal emblem (PrismGlass 7 — zero OS trademarks).
 */
export function AeroPrismOrb({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="w7a-orb-sphere" cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#9be6ff" />
          <stop offset="46%" stopColor="#1e8be8" />
          <stop offset="86%" stopColor="#094a8f" />
          <stop offset="100%" stopColor="#05244a" />
        </radialGradient>
      </defs>
      <circle
        cx="12"
        cy="12"
        r="10.5"
        fill="url(#w7a-orb-sphere)"
        stroke="#c7ebff"
        strokeWidth="1"
      />
      <path
        d="M5 10.5C6.8 6.4 17.2 6.4 19 10.5C15.5 8.8 8.5 8.8 5 10.5Z"
        fill="#ffffff"
        opacity="0.58"
      />
      <rect x="6.6" y="7.4" width="4.6" height="4.1" rx="0.8" fill="#ff735c" />
      <rect x="12.8" y="7.4" width="4.6" height="4.1" rx="0.8" fill="#7be86b" />
      <rect x="6.6" y="12.8" width="4.6" height="4.1" rx="0.8" fill="#63ccff" />
      <rect x="12.8" y="12.8" width="4.6" height="4.1" rx="0.8" fill="#ffd95c" />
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
 * Clean-room Desktop Sky-Aurora SVG Wallpaper Backdrop.
 */
export function AeroAuroraBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 960 360"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="w7a-aurora-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--w7a-aurora-top)" />
          <stop offset="52%" stopColor="var(--w7a-aurora-mid)" />
          <stop offset="100%" stopColor="var(--w7a-aurora-low)" />
        </linearGradient>
      </defs>
      <rect width="960" height="360" fill="url(#w7a-aurora-base)" />
      <path
        d="M-40 280 C180 140, 440 310, 990 95 L990 190 C460 350, 210 215, -40 330 Z"
        fill="#a3e0ff"
        opacity="0.22"
      />
      <path
        d="M-30 120 C240 25, 560 195, 980 42 L980 105 C560 245, 240 90, -30 165 Z"
        fill="#e0f5ff"
        opacity="0.16"
      />
      <ellipse cx="760" cy="76" rx="180" ry="62" fill="#8ad4ff" opacity="0.18" />
    </svg>
  );
}

/**
 * Split-Bevel Aero Glass Push Button (7-state accessible control).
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
 * Recessed Glass-Era Text Input with Accessible Alert Boundary.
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
 * Semantic Glass Status Pill / Badge (AA Verified across Light & Dark).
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
 * Translucent Diagonal-Glint Win7 Aero Window with Joined Caption Cluster & Glowing Ruby Close.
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
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={glassTint ? { backgroundColor: glassTint } : undefined}
      className={`w7a-glass-window w7a-window-appear min-w-0 p-[7px] ${className}`}
    >
      {/* Translucent Glass Titlebar + Joined Caption Cluster */}
      <div className="w7a-glass-titlebar mb-[6px] flex items-center justify-between gap-2 rounded-[4px] px-2 py-1">
        <div className="flex min-w-0 items-center gap-2">
          {icon ?? <AeroPrismOrb className="h-4 w-4 shrink-0" />}
          <span className="truncate text-xs font-semibold tracking-[0.01em] sm:text-[13px]">
            {title}
          </span>
        </div>

        {/* Joined Architectural Caption Buttons (_ □ ×) */}
        <div className="flex shrink-0 items-center overflow-hidden rounded-[4px] shadow-xs">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize"
            className="w7a-cap-btn flex h-5.5 w-6.5 cursor-pointer items-center justify-center rounded-none border-r-0 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={Minus} size="xs" />
          </button>
          <button
            type="button"
            onClick={onMaximize}
            aria-label="Maximize"
            className="w7a-cap-btn flex h-5.5 w-6.5 cursor-pointer items-center justify-center rounded-none border-r-0 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={Square} size="xs" className="h-2.5 w-2.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w7a-close-btn flex h-5.5 w-10 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          >
            <AeroIcon icon={X} size="xs" />
          </button>
        </div>
      </div>

      {/* Crisp Opaque Client Well */}
      <div className="w7a-client-pane min-w-0 overflow-hidden rounded-[3px]">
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
              "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 48%, rgba(0,0,0,0.08) 52%, rgba(255,255,255,0.18) 100%)",
            transition: "width var(--w7a-dur-reveal) var(--w7a-ease-dwm)",
          }}
          className="relative h-full overflow-hidden rounded-[2px]"
        >
          {!paused && clamped > 0 ? (
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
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
 * Smoked Glass Desktop Superbar with Glowing Start Orb & Aero Peek Trigger.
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
  pinnedApps?: { id: string; label: string }[];
  activeAppId?: string;
  onSelectApp?: (id: string) => void;
  trayTime?: string;
  trayDate?: string;
  peekActive?: boolean;
  onTogglePeek?: () => void;
  className?: string;
}) {
  return (
    <div
      className={`w7a-superbar flex min-h-11 w-full flex-wrap items-center justify-between gap-2 px-3 py-1 ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        <button
          type="button"
          aria-expanded={startOpen}
          aria-label="Start Orb"
          onClick={onStartClick}
          className="w7a-start-orb flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--w7a-focus)]"
        >
          <AeroPrismOrb className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {pinnedApps.map((app) => {
            const active = app.id === activeAppId;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp?.(app.id)}
                style={{
                  backgroundColor: active
                    ? "rgba(138, 206, 255, 0.34)"
                    : "rgba(255, 255, 255, 0.12)",
                  borderColor: active ? "rgba(186, 230, 255, 0.8)" : "rgba(186, 224, 255, 0.28)",
                }}
                className="inline-flex h-8 max-w-[168px] cursor-pointer items-center gap-1.5 truncate rounded-[4px] border px-2.5 text-xs font-medium text-[var(--w7a-superbar-ink)] hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--w7a-accent)]" />
                <span className="truncate">{app.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 text-xs text-[var(--w7a-superbar-ink)]">
        <AeroIcon icon={Wifi} size="xs" className="opacity-90" />
        <AeroIcon icon={Volume2} size="xs" className="opacity-90" />
        <div className="w7a-mono text-right text-[10.5px] leading-tight">
          <div className="font-semibold">{trayTime}</div>
          <div className="text-[9.5px] opacity-80">{trayDate}</div>
        </div>
        {onTogglePeek ? (
          <button
            type="button"
            onClick={onTogglePeek}
            aria-pressed={peekActive}
            title="Aero Peek"
            style={{
              backgroundColor: peekActive
                ? "rgba(155, 220, 255, 0.45)"
                : "rgba(255, 255, 255, 0.14)",
              borderColor: "rgba(196, 232, 255, 0.55)",
            }}
            className="h-8 w-3.5 cursor-pointer rounded-[2px] border hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
          />
        ) : null}
      </div>
    </div>
  );
}

/**
 * Full Interactive Primitives Lab for Win7 Aero Glass (TN-BRAND-125).
 */
export function Win7AeroGlassPrimitivesDemo({ locale = "zh" }: { locale?: AeroLocale } = {}) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"chrome" | "controls" | "motion">("chrome");
  const [progress, setProgress] = React.useState(72);
  const [paused, setPaused] = React.useState(false);
  const [glassBlur, setGlassBlur] = React.useState(true);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [sampleName, setSampleName] = React.useState("Aero_Glass_Theme.msstyles");
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);

  const SWATCHES = [
    {
      token: "--w7a-glass-frame-solid",
      label: isZh ? "折射玻璃窗框" : "Aero Glass Frame",
      hex: "#B7D7F2 / #1C314A",
      note: isZh ? "斜向反光半透明边框" : "Diagonal-glint DWM rim",
    },
    {
      token: "--w7a-ruby",
      label: isZh ? "红宝石关闭键" : "Ruby Close Orb",
      hex: "#C42318 / #F56C63",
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
      note: isZh ? "窗内高对比阅读面" : "Crisp non-blurred interior",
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
      label: isZh ? "DWM 窗口轻透入场" : "DWM Window Appear",
      code: "--w7a-dur-window · 220ms",
      durationMs: 220,
      color: "var(--w7a-emerald)",
    },
  ];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <AeroWindow
          title={
            isZh
              ? "凌镜视窗 7 — 折射玻璃原语实验室 (TN-BRAND-125)"
              : "PrismGlass 7 — Aero Glass Primitives Lab (TN-BRAND-125)"
          }
          commandBar={
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <AeroBadge tone="accent">
                  <AeroIcon icon={Layers} size="xs" />
                  <span>{isZh ? "DWM 6.1 折射玻璃" : "DWM 6.1 AERO GLASS"}</span>
                </AeroBadge>
                <AeroBadge tone="emerald">
                  <AeroIcon icon={CheckCircle2} size="xs" />
                  <span>WCAG 2.1 AA</span>
                </AeroBadge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[var(--w7a-ink-secondary)]">
                  {isZh ? "斜向反光层" : "Diagonal Glint"}
                </span>
                <AeroToggle
                  checked={glassBlur}
                  onChange={setGlassBlur}
                  ariaLabel={isZh ? "切换斜向反光" : "Toggle diagonal glint"}
                />
              </div>
            </div>
          }
          statusLeft={
            isZh
              ? "前缀: --w7a-* · 7px 玻璃外框 + 1px 纯白内高光棱线"
              : "Prefix: --w7a-* · 7px glass frame + 1px inner specular rim"
          }
          statusRight="PRISMGLASS 7 · MIT"
        >
          <div className="space-y-6 p-4 sm:p-6">
            {/* 1. Swatches Grid */}
            <section className="space-y-3">
              <div className="w7a-mono text-[11px] font-semibold uppercase text-[var(--w7a-accent-text)]">
                {isZh ? "01 · 折射玻璃双极性色阶" : "01 · DUAL-POLARITY GLASS PALETTE"}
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
                    label: isZh ? "七态输入与徽章" : "7-State Inputs & Badges",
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
                      <AeroButton variant="primary">
                        <AeroIcon icon={Monitor} size="xs" />
                        <span>{isZh ? "应用玻璃配置" : "Apply Glass"}</span>
                      </AeroButton>
                      <AeroButton variant="default">
                        <span>{isZh ? "浏览库目录" : "Browse"}</span>
                      </AeroButton>
                      <AeroButton variant="danger">
                        <span>{isZh ? "终止进程" : "Terminate"}</span>
                      </AeroButton>
                      <AeroButton variant="default" disabled>
                        <span>{isZh ? "已禁用" : "Disabled"}</span>
                      </AeroButton>
                      <AeroButton
                        variant="default"
                        loading={loadingDemo}
                        onClick={() => {
                          setLoadingDemo(true);
                          window.setTimeout(() => setLoadingDemo(false), 900);
                        }}
                      >
                        <span>{isZh ? "测试加载态" : "Test Loading"}</span>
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
                        isZh ? "桌面窗口管理器 (DWM) 索引传输" : "DWM Glass Asset Indexing Progress"
                      }
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <AeroButton
                        size="sm"
                        onClick={() => setProgress((p) => (p >= 100 ? 28 : Math.min(100, p + 14)))}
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
                    label={isZh ? "主题包文件名" : "Visual Style Filename"}
                    value={sampleName}
                    onChange={(e) => setSampleName(e.target.value)}
                    mono
                    hint={
                      isZh
                        ? "支持 .msstyles 与干净玻璃令牌导出"
                        : "Supports .msstyles & clean glass tokens"
                    }
                  />
                  <AeroInput
                    label={isZh ? "校验错误态示例" : "Error Boundary Preview"}
                    defaultValue="INVALID_KEY"
                    error={
                      isZh
                        ? "校验失败：需提供有效管理员凭据以修改 DWM 合成器。"
                        : "Validation failed: elevated credentials required for DWM."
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
                          ? "贝塞尔曲线: cubic-bezier(0.22, 0.9, 0.32, 1) · 零果冻回弹"
                          : "Curve: cubic-bezier(0.22, 0.9, 0.32, 1) · Zero elastic overshoot"}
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
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--w7a-ink-secondary)]">
                <AeroIcon icon={Cpu} size="xs" />
                <span>{isZh ? "熏黑玻璃任务栏 (Superbar)" : "Smoked Glass Superbar"}</span>
              </div>
              <AeroSuperbar
                className="rounded-[5px]"
                pinnedApps={[
                  { id: "lib", label: isZh ? "库资源管理器" : "Libraries" },
                  { id: "gadgets", label: isZh ? "桌面小工具" : "Gadgets" },
                ]}
                activeAppId="lib"
                trayTime="11:07 AM"
                trayDate="2009/10/22"
              />
            </section>
          </div>
        </AeroWindow>
      </div>
    </div>
  );
}

export default Win7AeroGlassPrimitivesDemo;
