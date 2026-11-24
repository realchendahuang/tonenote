import {
  Activity,
  AlertCircle,
  BatteryCharging,
  CheckCircle2,
  Compass,
  Gauge,
  Info,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Thermometer,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Vorsprung Drive OS / Ingolstadt Mobility progressive telemetry emblem.
 * Uses concentric open radial arcs bisected by a horizontal laser beam (zero interlocking rings).
 */
export function VorsprungMark({
  compact = false,
  subtitle,
  className = "",
}: {
  compact?: boolean;
  subtitle?: string;
  className?: string;
}) {
  const emblem = (
    <svg
      viewBox="0 0 40 20"
      className={compact ? "h-[16px] w-[32px] shrink-0" : "h-[20px] w-[40px] shrink-0"}
      aria-hidden="true"
    >
      <path
        d="M 11 4 A 6 6 0 1 0 11 16"
        fill="none"
        stroke="var(--aud-ink)"
        strokeWidth="1.6"
        strokeLinecap="butt"
      />
      <path
        d="M 19 2 A 8 8 0 1 0 19 18"
        fill="none"
        stroke="var(--aud-ink-muted)"
        strokeWidth="1.25"
        strokeLinecap="butt"
      />
      <line x1="2" y1="10" x2="37" y2="10" stroke="var(--aud-primary)" strokeWidth="1.75" />
      <rect x="33" y="8" width="4" height="4" fill="var(--aud-primary)" />
    </svg>
  );

  if (compact) {
    return (
      <div
        style={{
          backgroundColor: "var(--aud-surface)",
          borderColor: "var(--aud-border)",
          borderRadius: "var(--aud-radius-xs)",
        }}
        className={`inline-flex h-8 shrink-0 items-center justify-center border px-2 select-none ${className}`}
        aria-label="Vorsprung Drive OS"
      >
        {emblem}
      </div>
    );
  }

  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <div
        style={{
          backgroundColor: "var(--aud-surface)",
          borderColor: "var(--aud-border)",
          borderRadius: "var(--aud-radius-xs)",
        }}
        className="inline-flex h-9 shrink-0 items-center justify-center border px-2.5"
      >
        {emblem}
      </div>
      <div className="min-w-0">
        <div
          style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-display)" }}
          className="truncate text-[14px] leading-tight font-bold tracking-[0.06em] uppercase"
        >
          Vorsprung Drive OS
        </div>
        <div
          style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
          className="aud-tabular truncate text-[10.5px] tracking-[0.08em] uppercase"
        >
          {subtitle ?? "INGOLSTADT MOBILITY · 800V ARCHITECTURE"}
        </div>
      </div>
    </div>
  );
}

/**
 * Razor 1px horizontal architectural rule with optional Progressive Laser Red calibration lead.
 */
export function AudRule({
  strong = false,
  laserLead = false,
  className = "",
}: {
  strong?: boolean;
  laserLead?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: strong ? "var(--aud-rule-strong)" : "var(--aud-rule)",
      }}
      className={`relative h-px w-full ${className}`}
      aria-hidden="true"
    >
      {laserLead ? (
        <span
          style={{ backgroundColor: "var(--aud-primary)" }}
          className="absolute top-0 left-0 h-[2px] w-12 -translate-y-[0.5px]"
        />
      ) : null}
    </div>
  );
}

export function AudIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.65 : size === "sm" ? 1.55 : size === "lg" ? 1.45 : 1.5;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function AudSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="aud-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type AudButtonVariant = "default" | "primary" | "mono" | "regen" | "danger" | "ghost";

export function AudButton({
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
  variant?: AudButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--aud-control-h-sm)"
      : size === "lg"
        ? "var(--aud-control-h-lg)"
        : "var(--aud-control-h)";

  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-5 text-[14px]"
        : "px-3.5 text-[13px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--aud-primary-hover)" : "var(--aud-primary)",
        color: "var(--aud-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--aud-primary-hover)" : "var(--aud-primary)",
      };
    }
    if (variant === "mono") {
      return {
        backgroundColor:
          hovered && !isDisabled ? "var(--aud-mono-btn-hover)" : "var(--aud-mono-btn-bg)",
        color: "var(--aud-mono-btn-fg)",
        borderColor:
          hovered && !isDisabled ? "var(--aud-mono-btn-hover)" : "var(--aud-mono-btn-bg)",
      };
    }
    if (variant === "regen") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--aud-regen-hover)" : "var(--aud-regen)",
        color: "var(--aud-ink-on-regen)",
        borderColor: hovered && !isDisabled ? "var(--aud-regen-hover)" : "var(--aud-regen)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--aud-danger-hover)" : "var(--aud-danger)",
        color: "var(--aud-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--aud-danger-hover)" : "var(--aud-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--aud-surface-hover)" : "transparent",
        color: "var(--aud-ink)",
        borderColor: "transparent",
      };
    }
    return {
      backgroundColor: hovered && !isDisabled ? "var(--aud-surface-hover)" : "var(--aud-surface)",
      color: "var(--aud-ink)",
      borderColor: hovered && !isDisabled ? "var(--aud-border-strong)" : "var(--aud-border)",
    };
  })();

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        borderRadius: "var(--aud-radius-xs)",
        fontFamily: "var(--aud-font-sans)",
        ...palette,
      }}
      className={`aud-ctrl aud-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:translate-y-[0.5px]"
      } ${className}`}
    >
      {loading ? <AudSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type AudBadgeTone = "laser" | "quattro" | "regen" | "thermal" | "danger" | "neutral";

export function AudBadge({
  tone = "neutral",
  solid = false,
  dot = false,
  children,
  className = "",
}: {
  tone?: AudBadgeTone;
  solid?: boolean;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const styleMap: Record<AudBadgeTone, React.CSSProperties> = {
    laser: solid
      ? { backgroundColor: "var(--aud-primary)", color: "var(--aud-ink-on-primary)" }
      : { backgroundColor: "var(--aud-primary-soft)", color: "var(--aud-primary-ink)" },
    quattro: solid
      ? { backgroundColor: "var(--aud-quattro)", color: "var(--aud-ink-on-quattro)" }
      : { backgroundColor: "var(--aud-quattro-soft)", color: "var(--aud-quattro-ink)" },
    regen: solid
      ? { backgroundColor: "var(--aud-regen)", color: "var(--aud-ink-on-regen)" }
      : { backgroundColor: "var(--aud-regen-soft)", color: "var(--aud-regen-ink)" },
    thermal: solid
      ? { backgroundColor: "var(--aud-thermal)", color: "var(--aud-ink-on-thermal)" }
      : { backgroundColor: "var(--aud-thermal-soft)", color: "var(--aud-thermal-ink)" },
    danger: solid
      ? { backgroundColor: "var(--aud-danger)", color: "var(--aud-ink-on-danger)" }
      : { backgroundColor: "var(--aud-danger-soft)", color: "var(--aud-danger-ink)" },
    neutral: {
      backgroundColor: "var(--aud-surface-elevated)",
      color: "var(--aud-ink-secondary)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--aud-radius-xs)",
        fontFamily: "var(--aud-font-mono)",
        ...styleMap[tone],
      }}
      className={`aud-tabular inline-flex items-center gap-1.5 px-2 py-0.5 text-[10.5px] leading-[1.35] font-semibold tracking-[0.06em] uppercase ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: "currentColor", borderRadius: "var(--aud-radius-pill)" }}
          className={`inline-block h-1.5 w-1.5 ${tone === "laser" ? "aud-beam-dot" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function AudSectionHeader({
  kicker,
  title,
  badge,
  action,
  withRule = true,
  className = "",
}: {
  kicker: string;
  title: string;
  badge?: React.ReactNode;
  action?: React.ReactNode;
  withRule?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {withRule ? <AudRule laserLead className="mb-3" /> : null}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
              className="text-[10.5px] font-bold tracking-[0.12em] uppercase"
            >
              {kicker}
            </span>
            {badge}
          </div>
          <h2 className="aud-display mt-1 text-[20px] font-bold sm:text-[24px]">{title}</h2>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}

export function AudModeTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: {
  tabs: ReadonlyArray<{ id: T; label: string; meta?: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderBottomColor: "var(--aud-rule)" }}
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
              color: active ? "var(--aud-ink)" : "var(--aud-ink-muted)",
              borderBottomColor: active ? "var(--aud-primary)" : "transparent",
              fontFamily: "var(--aud-font-sans)",
            }}
            className={`aud-ctrl aud-focus -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[12.5px] ${
              active ? "font-bold" : "font-medium"
            }`}
          >
            <span>{tab.label}</span>
            {tab.meta ? (
              <span
                style={{
                  color: active ? "var(--aud-primary-ink)" : "var(--aud-ink-muted)",
                  fontFamily: "var(--aud-font-mono)",
                }}
                className="aud-tabular text-[10.5px]"
              >
                {tab.meta}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export type AudRingTone = "laser" | "quattro" | "regen" | "thermal";

/**
 * Signature Virtual Cockpit SVG Radial Telemetry Ring.
 * Supports primary value ring plus optional secondary inner arc (e.g., quattro front/rear torque split).
 */
export function AudTelemetryRing({
  value,
  max = 100,
  displayValue,
  unit,
  label,
  sublabel,
  tone = "laser",
  secondaryPct,
  secondaryTone = "quattro",
  size = 136,
}: {
  value: number;
  max?: number;
  displayValue?: string;
  unit?: string;
  label: string;
  sublabel?: string;
  tone?: AudRingTone;
  secondaryPct?: number;
  secondaryTone?: AudRingTone;
  size?: number;
}) {
  const ratio = Math.max(0, Math.min(1, value / max));
  const rOuter = 44;
  const circOuter = 2 * Math.PI * rOuter;
  const dashOuter = ratio * circOuter;

  const rInner = 34;
  const circInner = 2 * Math.PI * rInner;
  const hasSecondary = typeof secondaryPct === "number";
  const dashInner = hasSecondary ? (Math.max(0, Math.min(100, secondaryPct)) / 100) * circInner : 0;

  const strokeVar: Record<AudRingTone, string> = {
    laser: "var(--aud-primary)",
    quattro: "var(--aud-quattro)",
    regen: "var(--aud-regen)",
    thermal: "var(--aud-thermal)",
  };

  const inkVar: Record<AudRingTone, string> = {
    laser: "var(--aud-primary-ink)",
    quattro: "var(--aud-quattro-ink)",
    regen: "var(--aud-regen-ink)",
    thermal: "var(--aud-thermal-ink)",
  };

  return (
    <div
      style={{
        backgroundColor: "var(--aud-surface)",
        borderColor: "var(--aud-border)",
        borderRadius: "var(--aud-radius-none)",
      }}
      className="flex min-w-0 flex-col items-center border p-3.5 text-center"
    >
      <svg
        viewBox="0 0 112 112"
        style={{ width: size, height: size }}
        className="max-w-full shrink-0"
        role="img"
        aria-label={`${label}: ${displayValue ?? value}${unit ? ` ${unit}` : ""}`}
      >
        {/* Outer precision calibration track */}
        <circle
          cx="56"
          cy="56"
          r={rOuter}
          fill="none"
          stroke="var(--aud-ring-track)"
          strokeWidth="6"
        />
        {/* Primary progressive telemetry arc */}
        <circle
          cx="56"
          cy="56"
          r={rOuter}
          fill="none"
          stroke={strokeVar[tone]}
          strokeWidth="6"
          strokeDasharray={`${dashOuter.toFixed(1)} ${circOuter.toFixed(1)}`}
          strokeLinecap="butt"
          transform="rotate(-90 56 56)"
          style={{
            transition: "stroke-dasharray var(--aud-dur-telemetry) var(--aud-ease-progressive)",
          }}
        />
        {/* Optional secondary inner arc for dual-channel telemetry */}
        {hasSecondary ? (
          <>
            <circle
              cx="56"
              cy="56"
              r={rInner}
              fill="none"
              stroke="var(--aud-ring-track)"
              strokeWidth="2.5"
              opacity="0.65"
            />
            <circle
              cx="56"
              cy="56"
              r={rInner}
              fill="none"
              stroke={strokeVar[secondaryTone]}
              strokeWidth="2.5"
              strokeDasharray={`${dashInner.toFixed(1)} ${circInner.toFixed(1)}`}
              strokeLinecap="butt"
              transform="rotate(-90 56 56)"
              style={{
                transition: "stroke-dasharray var(--aud-dur-telemetry) var(--aud-ease-progressive)",
              }}
            />
          </>
        ) : null}
        {/* Cardinal calibration ticks */}
        <line x1="56" y1="6" x2="56" y2="10" stroke="var(--aud-border-strong)" strokeWidth="1" />
        <line x1="106" y1="56" x2="102" y2="56" stroke="var(--aud-border-strong)" strokeWidth="1" />
        <line x1="56" y1="106" x2="56" y2="102" stroke="var(--aud-border-strong)" strokeWidth="1" />
        <line x1="6" y1="56" x2="10" y2="56" stroke="var(--aud-border-strong)" strokeWidth="1" />

        <text
          x="56"
          y={unit ? "55" : "60"}
          textAnchor="middle"
          fill="var(--aud-ink)"
          fontSize="18"
          fontWeight="700"
          fontFamily="var(--aud-font-mono)"
        >
          {displayValue ?? value}
        </text>
        {unit ? (
          <text
            x="56"
            y="69"
            textAnchor="middle"
            fill={inkVar[tone]}
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--aud-font-mono)"
          >
            {unit}
          </text>
        ) : null}
      </svg>

      <div
        style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-sans)" }}
        className="mt-1.5 text-[12px] font-bold tracking-[0.02em]"
      >
        {label}
      </div>
      {sublabel ? (
        <div
          style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
          className="aud-tabular mt-0.5 text-[10.5px]"
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Architectural horizontal quattro front/rear axle torque-vectoring split readout.
 */
export function AudTorqueSplitBar({
  frontPct,
  frontLabel,
  rearLabel,
  totalNm,
}: {
  frontPct: number;
  frontLabel: string;
  rearLabel: string;
  totalNm?: number;
}) {
  const clampedFront = Math.max(0, Math.min(100, frontPct));
  const rearPct = 100 - clampedFront;
  const frontNm = totalNm ? Math.round((totalNm * clampedFront) / 100) : null;
  const rearNm = totalNm && frontNm !== null ? totalNm - frontNm : null;

  return (
    <div
      style={{
        backgroundColor: "var(--aud-surface)",
        borderColor: "var(--aud-border)",
        borderRadius: "var(--aud-radius-none)",
      }}
      className="min-w-0 space-y-2 border p-3.5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11.5px]">
        <span
          style={{ color: "var(--aud-quattro-ink)", fontFamily: "var(--aud-font-mono)" }}
          className="aud-tabular font-bold"
        >
          {frontLabel} {clampedFront}%{frontNm !== null ? ` · ${frontNm} Nm` : ""}
        </span>
        <span
          style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
          className="aud-tabular font-bold"
        >
          {rearLabel} {rearPct}%{rearNm !== null ? ` · ${rearNm} Nm` : ""}
        </span>
      </div>
      <div
        style={{ backgroundColor: "var(--aud-ring-track)" }}
        className="relative flex h-2 w-full overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            width: `${clampedFront}%`,
            backgroundColor: "var(--aud-quattro)",
            transition: "width var(--aud-dur-telemetry) var(--aud-ease-progressive)",
          }}
          className="h-full"
        />
        <div
          style={{
            width: `${rearPct}%`,
            backgroundColor: "var(--aud-primary)",
            transition: "width var(--aud-dur-telemetry) var(--aud-ease-progressive)",
          }}
          className="h-full"
        />
        <span
          style={{ backgroundColor: "var(--aud-bg)" }}
          className="absolute top-0 left-1/2 h-full w-px"
        />
      </div>
    </div>
  );
}

export function AudInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  type = "text",
  leftIcon,
  disabled = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  type?: "text" | "email" | "search";
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}) {
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-sans)" }}
        className="block text-[12px] font-semibold"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--aud-control-h)",
          backgroundColor: "var(--aud-surface-inset)",
          borderColor: error ? "var(--aud-danger)" : "var(--aud-border)",
          borderRadius: "var(--aud-radius-xs)",
        }}
        className={`aud-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "aud-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--aud-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : hint ? hintId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-sans)" }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-60"
        />
      </div>
      {error ? (
        <div
          id={errId}
          role="alert"
          style={{ color: "var(--aud-danger-ink)" }}
          className="flex items-start gap-1.5 text-[12px] font-medium"
        >
          <AudIcon icon={AlertCircle} size="sm" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <div id={hintId} style={{ color: "var(--aud-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export function AudSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--aud-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--aud-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-snug"
          >
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--aud-primary)" : "var(--aud-surface-elevated)",
          borderColor: checked ? "var(--aud-primary)" : "var(--aud-border-strong)",
          borderRadius: "var(--aud-radius-xs)",
        }}
        className={`aud-ctrl aud-focus relative inline-flex h-[22px] w-[42px] shrink-0 items-center border p-[2px] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--aud-ink-on-primary)" : "var(--aud-ink)",
            borderRadius: "var(--aud-radius-none)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="aud-ctrl inline-block h-[16px] w-[16px]"
        />
      </button>
    </div>
  );
}

export function AudAlert({
  tone = "laser",
  title,
  children,
  action,
}: {
  tone?: "laser" | "quattro" | "regen" | "thermal";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const map = {
    laser: {
      bg: "var(--aud-primary-soft)",
      border: "var(--aud-primary)",
      ink: "var(--aud-primary-ink)",
      icon: Activity,
    },
    quattro: {
      bg: "var(--aud-quattro-soft)",
      border: "var(--aud-quattro)",
      ink: "var(--aud-quattro-ink)",
      icon: Compass,
    },
    regen: {
      bg: "var(--aud-regen-soft)",
      border: "var(--aud-regen)",
      ink: "var(--aud-regen-ink)",
      icon: CheckCircle2,
    },
    thermal: {
      bg: "var(--aud-thermal-soft)",
      border: "var(--aud-thermal)",
      ink: "var(--aud-thermal-ink)",
      icon: Thermometer,
    },
  }[tone];

  return (
    <div
      style={{
        backgroundColor: map.bg,
        borderLeftColor: map.border,
        borderRadius: "var(--aud-radius-none)",
      }}
      className="aud-panel-in flex flex-wrap items-start justify-between gap-3 border-l-2 px-3.5 py-3"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: map.ink }} className="mt-0.5 shrink-0">
          <AudIcon icon={map.icon} size="md" />
        </span>
        <div className="min-w-0">
          <div style={{ color: map.ink }} className="text-[12.5px] font-bold tracking-[0.02em]">
            {title}
          </div>
          <div
            style={{ color: "var(--aud-ink-secondary)" }}
            className="mt-0.5 text-[12.5px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function AudSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--aud-radius-none)" }}
      className={`aud-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default export: Interactive Progressive Cockpit Primitives Lab.
 */
export default function AudiUiPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driveMode, setDriveMode] = React.useState<"efficiency" | "auto" | "dynamic">("dynamic");
  const [calibrating, setCalibrating] = React.useState(false);
  const [pairCode, setPairCode] = React.useState("ING-2026");
  const [preheat, setPreheat] = React.useState(true);

  const modeTelemetry = {
    efficiency: { frontPct: 68, regenKw: 84, soc: 88, rangeKm: 612, nm: 490 },
    auto: { frontPct: 50, regenKw: 62, soc: 84, rangeKm: 564, nm: 580 },
    dynamic: { frontPct: 36, regenKw: 96, soc: 81, rangeKm: 518, nm: 680 },
  }[driveMode];

  const pairError =
    pairCode.trim().length > 0 && !/^ING-\d{4}-[A-Z0-9]{4}$/.test(pairCode.trim())
      ? isZh
        ? "请按 ING-2026-84Q2 格式输入 13 位车辆安全配对码。"
        : "Use 13-character vehicle pairing format ING-2026-84Q2."
      : null;

  const triggerCalibration = () => {
    setCalibrating(true);
    window.setTimeout(() => setCalibrating(false), 620);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--aud-bg)",
        color: "var(--aud-ink)",
        fontFamily: "var(--aud-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <VorsprungMark
            subtitle={
              isZh ? "《精进智驾座舱》· 原语实验室" : "INGOLSTADT MOBILITY · PRIMITIVES LAB"
            }
          />
          <div className="flex flex-wrap items-center gap-2">
            <AudBadge tone="laser" dot>
              {isZh ? "800V 实时遥测" : "800V TELEMETRY"}
            </AudBadge>
            <AudButton
              variant="default"
              size="sm"
              loading={calibrating}
              leftIcon={<AudIcon icon={RefreshCw} size="xs" />}
              onClick={triggerCalibration}
            >
              {isZh ? "校准传感器" : "Calibrate Sensors"}
            </AudButton>
          </div>
        </header>

        <AudRule laserLead />

        {/* Drive Select Tabs + Live Telemetry Rings */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AudModeTabs
              ariaLabel={isZh ? "驾驶模式切换" : "Drive Select mode switcher"}
              value={driveMode}
              onChange={setDriveMode}
              tabs={[
                {
                  id: "efficiency",
                  label: isZh ? "高效 Efficiency" : "Efficiency",
                  meta: "612 km",
                },
                { id: "auto", label: isZh ? "自动 Auto" : "Auto", meta: "50:50" },
                { id: "dynamic", label: isZh ? "动态 Dynamic" : "Dynamic", meta: "36:64" },
              ]}
            />
            <AudBadge tone="quattro">
              {isZh ? `峰值扭矩 ${modeTelemetry.nm} Nm` : `PEAK ${modeTelemetry.nm} Nm`}
            </AudBadge>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <AudTelemetryRing
              value={100 - modeTelemetry.frontPct}
              max={100}
              displayValue={`${modeTelemetry.frontPct}:${100 - modeTelemetry.frontPct}`}
              unit="F/R %"
              label={isZh ? "quattro 轴间扭矩分配" : "quattro Torque Split"}
              sublabel={isZh ? "双电机毫秒级矢量" : "Dual-motor vectoring"}
              tone="laser"
              secondaryPct={modeTelemetry.frontPct}
              secondaryTone="quattro"
            />
            <AudTelemetryRing
              value={modeTelemetry.regenKw}
              max={120}
              displayValue={`-${modeTelemetry.regenKw}`}
              unit="kW"
              label={isZh ? "e-tron 动能回收" : "e-tron Recuperation"}
              sublabel={isZh ? "三挡拨片动态回充" : "3-stage paddle regen"}
              tone="regen"
            />
            <AudTelemetryRing
              value={modeTelemetry.soc}
              max={100}
              displayValue={`${modeTelemetry.soc}%`}
              unit={`${modeTelemetry.rangeKm} km`}
              label={isZh ? "800V 电池电量与续航" : "800V Battery SoC"}
              sublabel={isZh ? "电池包温控 29°C" : "Pack thermal 29°C"}
              tone="thermal"
            />
          </div>

          <AudTorqueSplitBar
            frontPct={modeTelemetry.frontPct}
            frontLabel={isZh ? "前轴 FRONT" : "FRONT AXLE"}
            rearLabel={isZh ? "后轴 REAR" : "REAR AXLE"}
            totalNm={modeTelemetry.nm}
          />
        </section>

        {/* 7-State Architectural Button Matrix & Semantic Chips */}
        <section className="space-y-4">
          <AudSectionHeader
            kicker={isZh ? "01 · 精密控制原语" : "01 · PRECISION CONTROLS"}
            title={
              isZh
                ? "激光红、单色反相按钮与语义徽章"
                : "Laser Red, Monochrome Actions & Semantic Badges"
            }
          />

          <div
            style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
            className="space-y-4 border p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <AudButton variant="primary" leftIcon={<AudIcon icon={Zap} size="sm" />}>
                {isZh ? "启动动态模式" : "Engage Dynamic"}
              </AudButton>
              <AudButton variant="mono" leftIcon={<AudIcon icon={Gauge} size="sm" />}>
                {isZh ? "锁定座舱布局" : "Lock Cockpit"}
              </AudButton>
              <AudButton
                variant="default"
                leftIcon={<AudIcon icon={SlidersHorizontal} size="sm" />}
              >
                {isZh ? "微调阻尼" : "Tune Damping"}
              </AudButton>
              <AudButton variant="regen" leftIcon={<AudIcon icon={BatteryCharging} size="sm" />}>
                {isZh ? "开启强回收" : "Max Regen"}
              </AudButton>
              <AudButton variant="ghost">{isZh ? "恢复默认" : "Reset"}</AudButton>
              <AudButton variant="danger">{isZh ? "紧急断电" : "HV Cutoff"}</AudButton>
              <AudButton variant="primary" loading>
                {isZh ? "标定中" : "Calibrating"}
              </AudButton>
              <AudButton variant="default" disabled>
                {isZh ? "已锁定" : "Locked"}
              </AudButton>
            </div>

            <AudRule />

            <div className="flex flex-wrap items-center gap-2">
              <AudBadge tone="laser" solid>
                {isZh ? "激光红主标" : "LASER ACTIVE"}
              </AudBadge>
              <AudBadge tone="laser" dot>
                {isZh ? "遥测在线" : "TELEMETRY LIVE"}
              </AudBadge>
              <AudBadge tone="quattro">{isZh ? "QUATTRO 矢量" : "QUATTRO VECTOR"}</AudBadge>
              <AudBadge tone="regen">{isZh ? "能量回充 +96kW" : "REGEN -96kW"}</AudBadge>
              <AudBadge tone="thermal">{isZh ? "热泵预热 29°C" : "THERMAL 29°C"}</AudBadge>
              <AudBadge tone="danger">{isZh ? "胎压提示" : "TPMS ALERT"}</AudBadge>
              <AudBadge tone="neutral">{isZh ? "VORSPRUNG OS 4.2" : "VORSPRUNG OS 4.2"}</AudBadge>
            </div>
          </div>
        </section>

        {/* Validation Form, Switchgear, Alert & Skeleton */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div
            style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
            className="min-w-0 space-y-4 border p-4 md:col-span-7"
          >
            <AudInput
              id="aud-prim-pair"
              label={
                isZh ? "车辆配对密钥（触发实时校验）" : "Vehicle Pairing Key (Live Validation)"
              }
              value={pairCode}
              onChange={setPairCode}
              placeholder="ING-2026-84Q2"
              leftIcon={<AudIcon icon={ShieldCheck} size="sm" />}
              hint={
                isZh
                  ? "输入完整格式 ING-2026-84Q2 即可通过校验。"
                  : "Enter full ING-2026-84Q2 format to clear validation alert."
              }
              error={pairError}
            />
            <AudRule />
            <AudSwitch
              label={isZh ? "800V 超充抵达前自动热预调" : "800V Arrival Battery Pre-Conditioning"}
              description={
                isZh
                  ? "距离规划超充站 25 公里时将电芯温度稳控在 31°C，维持 270 kW 峰值输入。"
                  : "Stabilizes cell pack at 31°C within 25 km of planned charger for 270 kW peak draw."
              }
              checked={preheat}
              onChange={setPreheat}
            />
          </div>

          <div className="min-w-0 space-y-3 md:col-span-5">
            <AudAlert
              tone={preheat ? "regen" : "thermal"}
              title={
                preheat
                  ? isZh
                    ? "热管理通道已就绪"
                    : "Thermal Channel Armed"
                  : isZh
                    ? "热预调已暂停"
                    : "Pre-Conditioning Paused"
              }
            >
              {preheat
                ? isZh
                  ? "当前热泵功耗 1.4 kW，预计抵达英戈尔施塔特南站仅需 18 分钟即可从 10% 充至 80%。"
                  : "Heat pump drawing 1.4 kW; estimated 18 min 10–80% charge at Ingolstadt South hub."
                : isZh
                  ? "低温环境下快充峰值功率可能下调至 165 kW。"
                  : "Cold-soak arrival may cap fast-charge peak near 165 kW."}
            </AudAlert>

            <div
              style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
              className="space-y-2.5 border p-4"
            >
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.08em] uppercase">
                <span style={{ color: "var(--aud-ink-muted)" }}>
                  {isZh ? "OTA 遥测包加载骨架" : "OTA TELEMETRY SKELETON"}
                </span>
                <AudIcon icon={Info} size="xs" />
              </div>
              <AudSkeleton className="h-3.5 w-2/3" />
              <AudSkeleton className="h-3 w-full" />
              <AudSkeleton className="h-3 w-4/5" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
