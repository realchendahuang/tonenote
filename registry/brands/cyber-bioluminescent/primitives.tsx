import {
  Activity,
  AlertCircle,
  Check,
  Compass,
  Droplets,
  Eye,
  Gauge,
  Radio,
  Radar,
  Shield,
  Sliders,
  Sparkles,
  Waves,
} from "lucide-react";
import * as React from "react";

export type BlmLocale = "zh" | "en";
export type BlmChannelId = "cyan" | "violet";
export type BlmIconSize = "xs" | "sm" | "md" | "lg";
export type BlmBadgeTone = "channel" | "cyan" | "violet" | "plankton" | "amber" | "coral" | "muted";

export function blmChannelClass(channel: BlmChannelId): string {
  return `blm-channel-${channel}`;
}

const ICON_SCALE: Record<BlmIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.65 },
  sm: { size: 16, strokeWidth: 1.6 },
  md: { size: 18, strokeWidth: 1.55 },
  lg: { size: 22, strokeWidth: 1.5 },
};

/**
 * Clean-room bioluminescent medusa photophore emblem.
 */
export function BlmMedusaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="PELAGOS-IV Bioluminescent Medusa Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke="var(--blm-channel)"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M8.5 19.5 C8.5 12.2, 12.6 8.5, 18 8.5 C23.4 8.5, 27.5 12.2, 27.5 19.5 C24.4 18.2, 21.2 20.4, 18 19 C14.8 20.4, 11.6 18.2, 8.5 19.5 Z"
        fill="var(--blm-channel-soft)"
        stroke="var(--blm-channel)"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 17.5 C13.8 13.5, 15.6 11.8, 18 11.8 C20.4 11.8, 22.2 13.5, 23.5 17.5"
        stroke="var(--blm-violet)"
        strokeWidth="1.2"
      />
      <path
        d="M13.5 19.8 C12.4 23.4, 14.2 26.2, 12.8 29.4"
        stroke="var(--blm-channel)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M18 19.2 C18.8 23.8, 16.8 27, 18.4 30.8"
        stroke="var(--blm-violet)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M22.5 19.8 C23.6 23.2, 21.8 26.2, 23.2 29.2"
        stroke="var(--blm-channel)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="18" cy="14.8" r="2" fill="var(--blm-channel)" />
    </svg>
  );
}

/**
 * Undulating organic bathymetric contour-membrane wave backdrop.
 */
export function BlmContourBackdrop({
  animated = true,
  className = "",
}: {
  animated?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 640 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${animated ? "blm-membrane-drift" : ""} ${className}`}
    >
      <path
        d="M-20 42 C96 14, 198 76, 320 44 C432 14, 536 72, 660 36"
        stroke="var(--blm-contour-line)"
        strokeWidth="1.3"
      />
      <path
        d="M-20 76 C112 46, 212 108, 336 74 C446 44, 548 98, 660 68"
        stroke="var(--blm-contour-secondary)"
        strokeWidth="1.2"
      />
      <path
        d="M-20 112 C104 88, 220 144, 344 108 C460 76, 562 128, 660 100"
        stroke="var(--blm-contour-line)"
        strokeWidth="1.1"
        strokeDasharray="6 6"
      />
      <path
        d="M-20 152 C118 122, 232 178, 356 146 C468 118, 566 168, 660 138"
        stroke="var(--blm-contour-secondary)"
        strokeWidth="1.25"
      />
      <circle cx="164" cy="64" r="3" fill="var(--blm-channel)" fillOpacity="0.65" />
      <circle cx="448" cy="96" r="2.6" fill="var(--blm-violet)" fillOpacity="0.65" />
      <circle cx="536" cy="140" r="2.4" fill="var(--blm-plankton)" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Circular deep-ocean sonar & hydrostatic pressure telemetry gauge.
 */
export function BlmSonarGauge({
  depthMeters,
  wavelengthNm = 472,
  pingActive = true,
  locale = "zh",
}: {
  depthMeters: number;
  wavelengthNm?: number;
  pingActive?: boolean;
  locale?: BlmLocale;
}) {
  const isZh = locale === "zh";
  const clampedDepth = Math.max(200, Math.min(4800, depthMeters));
  const pressureMpa = (clampedDepth * 0.01008 + 0.1).toFixed(1);
  const progress = (clampedDepth - 200) / (4800 - 200);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.max(0.08, progress));

  const zoneLabel =
    clampedDepth < 1000
      ? isZh
        ? "中层暮光带"
        : "MESOPELAGIC"
      : clampedDepth < 3500
        ? isZh
          ? "深层午夜带"
          : "BATHYPELAGIC"
        : isZh
          ? "深渊海沟带"
          : "ABYSSOPELAGIC";

  return (
    <div className="blm-chamber relative overflow-hidden p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="blm-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--blm-ink-muted)] uppercase">
          {isZh ? "声呐测深与静水压" : "SONAR & HYDROSTATIC"}
        </span>
        <BlmBadge tone="channel">{wavelengthNm} NM</BlmBadge>
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <svg
          viewBox="0 0 180 180"
          className="h-[172px] w-[172px]"
          role="img"
          aria-label={zoneLabel}
        >
          {/* Outer bathymetric scale rings */}
          <circle
            cx="90"
            cy="90"
            r="76"
            stroke="var(--blm-border)"
            strokeWidth="1"
            strokeDasharray="2 4"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r="46"
            stroke="var(--blm-sonar-ring)"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="90" cy="90" r="24" stroke="var(--blm-border)" strokeWidth="1" fill="none" />

          {/* Crosshair bearings */}
          <line x1="90" y1="12" x2="90" y2="168" stroke="var(--blm-border-faint)" strokeWidth="1" />
          <line x1="12" y1="90" x2="168" y2="90" stroke="var(--blm-border-faint)" strokeWidth="1" />

          {/* Animated acoustic sonar ping ripple */}
          {pingActive ? (
            <circle
              cx="90"
              cy="90"
              r="54"
              stroke="var(--blm-channel)"
              strokeWidth="1.4"
              fill="none"
              className="blm-sonar-ping"
            />
          ) : null}

          {/* Depth pressure progress ring */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="var(--blm-border)"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="var(--blm-channel)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 90 90)"
          />

          {/* Photophore sonar echo blips */}
          <circle cx="122" cy="64" r="4" fill="var(--blm-violet)" />
          <circle cx="62" cy="116" r="3.2" fill="var(--blm-plankton)" />
          <circle cx="118" cy="118" r="2.8" fill="var(--blm-channel)" />

          {/* Center digital telemetry readout */}
          <text
            x="90"
            y="84"
            textAnchor="middle"
            fill="var(--blm-ink)"
            style={{ fontFamily: "var(--blm-font-mono)", fontSize: "19px", fontWeight: 700 }}
          >
            {clampedDepth.toLocaleString()}m
          </text>
          <text
            x="90"
            y="102"
            textAnchor="middle"
            fill="var(--blm-channel-text)"
            style={{ fontFamily: "var(--blm-font-mono)", fontSize: "11px", fontWeight: 600 }}
          >
            {pressureMpa} MPa
          </text>
        </svg>

        <div className="mt-1 flex w-full items-center justify-between border-t border-[var(--blm-border-faint)] pt-2.5 text-[11.5px]">
          <span className="font-medium text-[var(--blm-ink-sub)]">{zoneLabel}</span>
          <span className="blm-mono font-semibold text-[var(--blm-channel-text)]">
            {clampedDepth >= 3000 ? "1.6 °C" : clampedDepth >= 1000 ? "3.8 °C" : "8.4 °C"}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.6px organic telemetry stroke.
 */
export function BlmIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BlmIconSize;
  className?: string;
}) {
  const spec = ICON_SCALE[size];
  return (
    <Icon
      size={spec.size}
      strokeWidth={spec.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Hydrodynamic orbital spinner for loading buttons and sonar sync states.
 */
export function BlmSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`blm-spinner-orbit ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.26" strokeWidth="2.2" />
      <path
        d="M12 3 A9 9 0 0 1 21 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Organic luminous membrane container card.
 */
export function BlmMembraneCard({
  children,
  active = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "blm-panel-active" : "blm-panel"} min-w-0 overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          backgroundImage: active
            ? "linear-gradient(90deg, var(--blm-channel), var(--blm-violet), transparent)"
            : "linear-gradient(90deg, var(--blm-border-strong), transparent 72%)",
        }}
      />
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Live photophore spectral channel switcher (Jellyfish Cyan 472nm / Pelagic Violet 418nm).
 */
export function BlmChannelSwitcher({
  channel,
  onChange,
  locale = "zh",
}: {
  channel: BlmChannelId;
  onChange: (next: BlmChannelId) => void;
  locale?: BlmLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: BlmChannelId; label: string; nm: string }> = [
    { id: "cyan", label: isZh ? "水母青" : "Medusa Cyan", nm: "472 nm" },
    { id: "violet", label: isZh ? "浮游紫" : "Pelagic Violet", nm: "418 nm" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "生物荧光通道切换" : "Bioluminescent channel switcher"}
      className="blm-deck inline-flex flex-wrap items-center gap-1 p-1"
    >
      {options.map((opt) => {
        const isSelected = channel === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.id)}
            className="blm-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)]"
            style={
              isSelected
                ? {
                    backgroundColor:
                      opt.id === "cyan" ? "var(--blm-cyan-fill)" : "var(--blm-violet-fill)",
                    color: opt.id === "cyan" ? "var(--blm-on-cyan)" : "var(--blm-on-violet)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--blm-ink-sub)",
                  }
            }
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: isSelected
                  ? opt.id === "cyan"
                    ? "var(--blm-on-cyan)"
                    : "var(--blm-on-violet)"
                  : opt.id === "cyan"
                    ? "var(--blm-cyan)"
                    : "var(--blm-violet)",
              }}
            />
            <span>{opt.label}</span>
            <span className="blm-mono text-[10.5px] opacity-85">{opt.nm}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface BlmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "violet" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * 7-state pelagic button component (default, hover, focus-visible, active, loading, disabled, selected).
 */
export function BlmButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: BlmButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--blm-channel-fill)] bg-[var(--blm-channel-fill)] text-[var(--blm-on-channel)] hover:border-[var(--blm-channel-hover)] hover:bg-[var(--blm-channel-hover)]";
  } else if (variant === "violet") {
    variantClass =
      "border-[var(--blm-violet-fill)] bg-[var(--blm-violet-fill)] text-[var(--blm-on-violet)] hover:border-[var(--blm-violet-hover)] hover:bg-[var(--blm-violet-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--blm-channel)] bg-[var(--blm-channel-soft)] text-[var(--blm-channel-text)] hover:bg-[var(--blm-bg-surface)]"
      : "border-[var(--blm-border-strong)] bg-[var(--blm-bg-card)] text-[var(--blm-ink)] hover:border-[var(--blm-channel)] hover:bg-[var(--blm-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--blm-channel-soft)] text-[var(--blm-channel-text)] hover:bg-[var(--blm-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--blm-ink-sub)] hover:bg-[var(--blm-bg-surface)] hover:text-[var(--blm-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`blm-transition inline-flex items-center justify-center gap-2 rounded-[var(--blm-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)] active:scale-[0.985] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <BlmSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified photophore telemetry badge.
 */
export function BlmBadge({
  children,
  tone = "channel",
  className = "",
}: {
  children: React.ReactNode;
  tone?: BlmBadgeTone;
  className?: string;
}) {
  const palette: Record<BlmBadgeTone, { bg: string; fg: string; border: string }> = {
    channel: {
      bg: "var(--blm-channel-soft)",
      fg: "var(--blm-channel-text)",
      border: "var(--blm-channel)",
    },
    cyan: {
      bg: "var(--blm-cyan-soft)",
      fg: "var(--blm-cyan-text)",
      border: "var(--blm-cyan)",
    },
    violet: {
      bg: "var(--blm-violet-soft)",
      fg: "var(--blm-violet-text)",
      border: "var(--blm-violet)",
    },
    plankton: {
      bg: "var(--blm-plankton-soft)",
      fg: "var(--blm-plankton-text)",
      border: "var(--blm-plankton)",
    },
    amber: {
      bg: "var(--blm-amber-soft)",
      fg: "var(--blm-amber-text)",
      border: "var(--blm-amber)",
    },
    coral: {
      bg: "var(--blm-coral-soft)",
      fg: "var(--blm-coral-text)",
      border: "var(--blm-coral)",
    },
    muted: {
      bg: "var(--blm-bg-surface)",
      fg: "var(--blm-ink-sub)",
      border: "var(--blm-border)",
    },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`blm-mono inline-flex items-center gap-1 rounded-[var(--blm-radius-pill)] border px-2.5 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface BlmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed bathypelagic telemetry input with accessible error alert.
 */
export function BlmInput({ id, label, helper, error, className = "", ...rest }: BlmInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--blm-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--blm-bg-deep)",
          color: "var(--blm-ink)",
          borderColor: error ? "var(--blm-coral)" : "var(--blm-border-strong)",
        }}
        className={`blm-transition w-full rounded-[var(--blm-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--blm-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--blm-coral-text)]"
        >
          <BlmIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--blm-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile bioluminescent switch control.
 */
export function BlmToggle({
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
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--blm-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--blm-ink-muted)]">
            {description}
          </p>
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
          backgroundColor: checked ? "var(--blm-channel-fill)" : "var(--blm-bg-surface)",
          borderColor: checked ? "var(--blm-channel-fill)" : "var(--blm-border-strong)",
        }}
        className={`blm-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--blm-on-channel)" : "var(--blm-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="blm-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive membrane tab bar.
 */
export function BlmTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="blm-deck flex flex-wrap items-center gap-1.5 p-1"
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
            style={
              active
                ? {
                    backgroundColor: "var(--blm-channel-fill)",
                    color: "var(--blm-on-channel)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--blm-ink-sub)",
                  }
            }
            className="blm-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="blm-mono text-[11px] opacity-80">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Cyber Bioluminescent Primitives Lab showcase.
 */
export default function CyberBioluminescentPrimitives({ locale = "zh" }: { locale?: BlmLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<BlmChannelId>("cyan");
  const [depth, setDepth] = React.useState(3240);
  const [sonarPing, setSonarPing] = React.useState(true);
  const [contourDrift, setContourDrift] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [simLoading, setSimLoading] = React.useState(false);
  const [beaconCode, setBeaconCode] = React.useState("PLG04-MEDUSA");

  const wavelength = channel === "cyan" ? 472 : 418;
  const codeInvalid = !beaconCode.trim().startsWith("PLG04-");

  const tokenSwatches = [
    { token: "--blm-bg", label: isZh ? "海沟基底 / 浅礁雾" : "Trench Void / Reef Mist" },
    { token: "--blm-bg-card", label: isZh ? "遥测舱板 / 观测卡" : "Hull Card / Lab Sheet" },
    { token: "--blm-bg-surface", label: isZh ? "甲板次层" : "Telemetry Deck" },
    { token: "--blm-cyan-fill", label: isZh ? "水母青 / 深海青" : "Medusa Cyan / Marine Teal" },
    { token: "--blm-violet-fill", label: isZh ? "浮游紫 / 远洋靛" : "Pelagic Violet / Indigo" },
    { token: "--blm-plankton-fill", label: isZh ? "浮游生物绿" : "Plankton Emerald" },
  ];

  const iconDeck = [
    { icon: Radar, name: "Radar" },
    { icon: Waves, name: "Waves" },
    { icon: Gauge, name: "Gauge" },
    { icon: Radio, name: "Radio" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: Compass, name: "Compass" },
    { icon: Droplets, name: "Droplets" },
    { icon: Activity, name: "Activity" },
    { icon: Eye, name: "Eye" },
    { icon: Shield, name: "Shield" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
  ];

  return (
    <div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Header Strip */}
        <BlmMembraneCard active className="relative">
          <BlmContourBackdrop
            animated={contourDrift}
            className="absolute inset-x-0 bottom-0 h-32 w-full opacity-75"
          />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <BlmMedusaMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="blm-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--blm-channel-text)] uppercase">
                  PELAGOS-IV · TN-BRAND-169 · --BLM-*
                </div>
                <h1 className="blm-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--blm-ink)] sm:text-[26px]">
                  {isZh ? "深渊生物荧光原语实验室" : "Cyber Bioluminescent Primitives Lab"}
                </h1>
              </div>
            </div>
            <BlmChannelSwitcher channel={channel} onChange={setChannel} locale={locale} />
          </div>
        </BlmMembraneCard>

        {/* Tabs + Interactive Sonar + Controls Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <BlmTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { value: "tokens", label: isZh ? "双极色阶与表面" : "Polarity & Tokens", count: 6 },
                { value: "controls", label: isZh ? "七态交互控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.6px 遥测图标" : "1.6px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <BlmMembraneCard>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                    {isZh ? "海沟暗色 / 浅礁亮色表面阶梯" : "Abyssal Trench & Coastal Reef Ladder"}
                  </h2>
                  <BlmBadge tone="plankton">WCAG 2.1 AA</BlmBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {tokenSwatches.map((sw) => (
                    <div key={sw.token} className="blm-deck flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[10px] border border-[var(--blm-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="blm-mono truncate text-[12px] font-semibold text-[var(--blm-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--blm-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <BlmBadge tone="channel">{isZh ? "主光通道" : "Active Channel"}</BlmBadge>
                  <BlmBadge tone="cyan">472 nm Cyan</BlmBadge>
                  <BlmBadge tone="violet">418 nm Violet</BlmBadge>
                  <BlmBadge tone="plankton">{isZh ? "浮游绿正常" : "Plankton Nominal"}</BlmBadge>
                  <BlmBadge tone="amber">{isZh ? "热液警告" : "Vent Advisory"}</BlmBadge>
                  <BlmBadge tone="coral">{isZh ? "耐压临界" : "Hull Critical"}</BlmBadge>
                </div>
              </BlmMembraneCard>
            ) : null}

            {activeTab === "controls" ? (
              <BlmMembraneCard>
                <h2 className="blm-display mb-3 text-[17px] font-bold text-[var(--blm-ink)]">
                  {isZh
                    ? "七态有机膜按钮与遥测输入"
                    : "7-State Membrane Controls & Telemetry Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <BlmButton variant="primary" onClick={() => setSimLoading((v) => !v)}>
                    <BlmIcon icon={Radio} size="sm" />
                    <span>{isZh ? "发射声呐" : "Emit Sonar"}</span>
                  </BlmButton>
                  <BlmButton variant="violet">
                    <BlmIcon icon={Sparkles} size="sm" />
                    <span>{isZh ? "浮游紫激发" : "Violet Pulse"}</span>
                  </BlmButton>
                  <BlmButton variant="outline" selected>
                    {isZh ? "已锁定层" : "Locked Layer"}
                  </BlmButton>
                  <BlmButton
                    variant="primary"
                    loading={simLoading}
                    onClick={() => setSimLoading((v) => !v)}
                  >
                    {simLoading
                      ? isZh
                        ? "校准中"
                        : "Syncing"
                      : isZh
                        ? "切换加载态"
                        : "Toggle Load"}
                  </BlmButton>
                  <BlmButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </BlmButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <BlmInput
                    id="blm-lab-beacon"
                    label={isZh ? "信标编号（须以 PLG04- 开头）" : "Beacon ID (Prefix PLG04-)"}
                    value={beaconCode}
                    onChange={(e) => setBeaconCode(e.target.value)}
                    helper={isZh ? "实时触发无障碍行内校验" : "Triggers accessible inline alert"}
                    error={
                      codeInvalid
                        ? isZh
                          ? "编号必须以 PLG04- 开头以匹配深潜信道。"
                          : "ID must start with PLG04- to match ROV telemetry."
                        : undefined
                    }
                  />
                  <div className="blm-deck space-y-1 p-3">
                    <BlmToggle
                      checked={sonarPing}
                      onChange={setSonarPing}
                      label={isZh ? "声呐回波涟漪" : "Sonar Ping Ripple"}
                      description={
                        isZh ? "遵循 reduced-motion 动效约束" : "Honors prefers-reduced-motion"
                      }
                    />
                    <BlmToggle
                      checked={contourDrift}
                      onChange={setContourDrift}
                      label={isZh ? "等深膜缓荡" : "Contour Membrane Drift"}
                    />
                  </div>
                </div>
              </BlmMembraneCard>
            ) : null}

            {activeTab === "icons" ? (
              <BlmMembraneCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                    {isZh ? "1.6px 深海遥测图标矩阵" : "1.6px Bathypelagic Telemetry Icons"}
                  </h2>
                  <span className="blm-mono text-[11px] text-[var(--blm-ink-muted)]">
                    lucide-react · 1.6px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="blm-deck flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <BlmIcon
                        icon={item.icon}
                        size="md"
                        className="text-[var(--blm-channel-text)]"
                      />
                      <span className="blm-mono text-[11px] text-[var(--blm-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </BlmMembraneCard>
            ) : null}
          </div>

          {/* Right Column: Live Interactive Sonar & Pressure Gauge */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <BlmMembraneCard active>
              <BlmSonarGauge
                depthMeters={depth}
                wavelengthNm={wavelength}
                pingActive={sonarPing}
                locale={locale}
              />
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <label htmlFor="blm-prim-depth" className="font-semibold text-[var(--blm-ink)]">
                    {isZh ? "模拟潜深（米）" : "Simulated Depth (m)"}
                  </label>
                  <span className="blm-mono font-semibold text-[var(--blm-channel-text)]">
                    {depth.toLocaleString()} m
                  </span>
                </div>
                <input
                  id="blm-prim-depth"
                  type="range"
                  min={200}
                  max={4800}
                  step={40}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  style={{ accentColor: "var(--blm-channel-fill)" }}
                  className="w-full cursor-pointer"
                />
                <div className="blm-mono flex justify-between text-[10.5px] text-[var(--blm-ink-muted)]">
                  <span>200 m</span>
                  <span>2,400 m</span>
                  <span>4,800 m</span>
                </div>
              </div>
            </BlmMembraneCard>
          </div>
        </div>
      </div>
    </div>
  );
}
