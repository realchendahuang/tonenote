import {
  Activity,
  AlertTriangle,
  Compass,
  Cpu,
  Crosshair,
  Eye,
  Lock,
  Navigation,
  Radar,
  Radio,
  RotateCcw,
  Satellite,
  Scan,
  Shield,
  Signal,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
export type HudTone = "cyan" | "amber" | "crimson" | "green" | "neutral";
export type HudThreatLevel = "nominal" | "caution" | "alert";

export function threatToTone(level: HudThreatLevel): HudTone {
  if (level === "alert") return "crimson";
  if (level === "caution") return "amber";
  return "cyan";
}

function getToneVars(tone: HudTone) {
  switch (tone) {
    case "amber":
      return {
        accent: "var(--hud-amber)",
        ink: "var(--hud-amber-ink)",
        border: "var(--hud-amber-border)",
        tint: "var(--hud-amber-tint)",
      };
    case "crimson":
      return {
        accent: "var(--hud-crimson)",
        ink: "var(--hud-crimson-ink)",
        border: "var(--hud-crimson-border)",
        tint: "var(--hud-crimson-tint)",
      };
    case "green":
      return {
        accent: "var(--hud-green)",
        ink: "var(--hud-green-ink)",
        border: "var(--hud-green)",
        tint: "var(--hud-green-tint)",
      };
    case "neutral":
      return {
        accent: "var(--hud-ink-muted)",
        ink: "var(--hud-ink-secondary)",
        border: "var(--hud-border)",
        tint: "var(--hud-bg-elevated)",
      };
    case "cyan":
    default:
      return {
        accent: "var(--hud-cyan)",
        ink: "var(--hud-cyan-ink)",
        border: "var(--hud-cyan-border)",
        tint: "var(--hud-cyan-tint)",
      };
  }
}

/**
 * Clean-room angular orbital crosshair geometric emblem.
 */
export function HudReticleMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <polygon points="7,2 26,2 26,21 21,26 2,26 2,7" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14" cy="14" r="5.2" stroke="var(--hud-cyan)" strokeWidth="1.3" />
      <line x1="14" y1="5" x2="14" y2="8.5" stroke="currentColor" strokeWidth="1.3" />
      <line x1="14" y1="19.5" x2="14" y2="23" stroke="currentColor" strokeWidth="1.3" />
      <line x1="5" y1="14" x2="8.5" y2="14" stroke="currentColor" strokeWidth="1.3" />
      <line x1="19.5" y1="14" x2="23" y2="14" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="14" cy="14" r="1.4" fill="var(--hud-cyan)" />
    </svg>
  );
}

/**
 * Calibrated 1.5px angular technical icon wrapper over lucide-react.
 */
export type HudIconSize = "xs" | "sm" | "md" | "lg";

const HUD_ICON_SPECS: Record<HudIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.7 },
  sm: { px: 15, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function HudIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HudIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = HUD_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Precision corner L-bracket reticle overlay for active/locked HUD containers.
 */
export function HudCornerBrackets({ tone = "cyan", size = 10 }: { tone?: HudTone; size?: number }) {
  const { accent } = getToneVars(tone);
  const style: React.CSSProperties = {
    borderColor: accent,
    width: size,
    height: size,
  };
  return (
    <>
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute top-0 left-0 border-t-2 border-l-2"
      />
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute top-0 right-0 border-t-2 border-r-2"
      />
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute bottom-0 left-0 border-b-2 border-l-2"
      />
      <span
        aria-hidden="true"
        style={style}
        className="pointer-events-none absolute right-0 bottom-0 border-r-2 border-b-2"
      />
    </>
  );
}

/**
 * Signature 45-degree chamfered polygon HUD frame with crisp 1px diagonal borders
 * and optional corner L-bracket reticles.
 */
export function HudChamferPanel({
  chamfer = "md",
  tone = "neutral",
  reticles = false,
  code,
  title,
  rightSlot,
  className = "",
  innerClassName = "p-4",
  children,
}: {
  chamfer?: "sm" | "md" | "lg";
  tone?: HudTone;
  reticles?: boolean;
  code?: string;
  title?: string;
  rightSlot?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  const chamferClass =
    chamfer === "sm" ? "hud-chamfer-sm" : chamfer === "lg" ? "hud-chamfer-lg" : "hud-chamfer";
  const palette = getToneVars(tone);

  return (
    <div className={`relative min-w-0 ${className}`}>
      {reticles ? <HudCornerBrackets tone={tone === "neutral" ? "cyan" : tone} /> : null}
      <div
        className={`hud-frame-shell h-full w-full ${chamferClass}`}
        style={{ backgroundColor: palette.border }}
      >
        <div className={`hud-frame-inner flex flex-col ${chamferClass}`}>
          {code || title || rightSlot ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hud-border-soft)] bg-[var(--hud-bg-elevated)] px-3.5 py-2">
              <div className="flex min-w-0 items-center gap-2">
                {code ? (
                  <span
                    style={{ color: palette.ink }}
                    className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase tabular-nums"
                  >
                    [{code}]
                  </span>
                ) : null}
                {title ? (
                  <span className="truncate font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--hud-ink)] uppercase">
                    {title}
                  </span>
                ) : null}
              </div>
              {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
            </div>
          ) : null}
          <div className={`min-w-0 flex-1 ${innerClassName}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Angular tactical telemetry badge with optional live status beacon.
 */
export function HudBadge({
  tone = "cyan",
  pulse = false,
  children,
  className = "",
}: {
  tone?: HudTone;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const palette = getToneVars(tone);
  return (
    <span
      style={{
        backgroundColor: palette.tint,
        borderColor: palette.border,
        color: palette.ink,
      }}
      className={[
        "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase tabular-nums",
        className,
      ].join(" ")}
    >
      <span
        style={{ backgroundColor: palette.accent }}
        className={`h-1.5 w-1.5 shrink-0 ${pulse ? "hud-beacon" : ""}`}
      />
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
}

/**
 * Chamfered tactical trigger button with crisp 90ms lock-on actuation and beacon loading state.
 */
export interface HudButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "warning" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function HudButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: HudButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[32px] px-3 py-1.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-xs gap-2"
        : "min-h-[38px] px-4 py-2 text-xs gap-2";

  const styleMap: Record<NonNullable<HudButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--hud-cyan)",
      color: "var(--hud-on-accent)",
    },
    warning: {
      backgroundColor: "var(--hud-amber)",
      color: "var(--hud-on-amber)",
    },
    danger: {
      backgroundColor: "var(--hud-crimson-fill)",
      color: "var(--hud-on-danger)",
    },
    ghost: {
      backgroundColor: "var(--hud-bg-elevated)",
      color: "var(--hud-ink)",
      border: "1px solid var(--hud-border-strong)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={styleMap[variant]}
      className={[
        "hud-btn hud-chamfer-sm inline-flex min-w-0 cursor-pointer select-none items-center justify-center font-mono font-semibold tracking-[0.1em] uppercase",
        "hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hud-cyan)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-0.5">
          <span className="hud-beacon h-1.5 w-1.5 bg-current" />
          <span className="h-1.5 w-1.5 border border-current opacity-65" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Orbital Reticle Telemetry Loader with scanning sweep and live status announcement.
 */
export function HudSpinner({
  label,
  tone = "cyan",
  className = "",
}: {
  label?: string;
  tone?: HudTone;
  className?: string;
}) {
  const palette = getToneVars(tone);
  const glowVar =
    tone === "amber"
      ? "var(--hud-amber-glow)"
      : tone === "crimson"
        ? "var(--hud-crimson-glow)"
        : "var(--hud-cyan-glow)";

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        borderColor: palette.border,
        backgroundColor: palette.tint,
        color: palette.ink,
        boxShadow: `0 0 12px ${glowVar}`,
      }}
      className={`hud-chamfer-sm inline-flex items-center gap-2.5 border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center"
      >
        <span
          style={{ borderColor: palette.accent }}
          className="hud-beacon absolute inset-0 border"
        />
        <span style={{ backgroundColor: palette.accent }} className="h-1.5 w-1.5" />
      </span>
      {label ? <span>{label}</span> : null}
    </div>
  );
}

/**
 * Tactical FUI Input Field with focus-visible cyan lock outline and Threat Crimson alert strip.
 */
export interface HudInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function HudInput({ label, error, id, className = "", ...props }: HudInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderColor: error ? "var(--hud-crimson)" : "var(--hud-border)",
          backgroundColor: error ? "var(--hud-crimson-tint)" : "var(--hud-bg-inset)",
        }}
        className={[
          "w-full border px-3 py-2 font-mono text-xs text-[var(--hud-ink)] uppercase placeholder:text-[var(--hud-ink-muted)]",
          "focus:border-[var(--hud-cyan)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hud-cyan)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{
            borderColor: "var(--hud-crimson-border)",
            backgroundColor: "var(--hud-crimson-tint)",
            color: "var(--hud-crimson-ink)",
          }}
          className="hud-lock-in flex items-start gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em]"
        >
          <HudIcon icon={AlertTriangle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Segmented precision telemetry bar gauge with tabular numeric readout.
 */
export function HudTelemetryBar({
  label,
  value,
  segments = 14,
  unit = "%",
  tone = "cyan",
}: {
  label: string;
  value: number;
  segments?: number;
  unit?: string;
  tone?: HudTone;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const lit = Math.round((clamped / 100) * segments);
  const baseTone = getToneVars(tone);

  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase tabular-nums">
        <span className="truncate text-[var(--hud-ink-secondary)]">{label}</span>
        <span style={{ color: baseTone.ink }} className="shrink-0 font-semibold">
          {clamped}
          {unit}
        </span>
      </div>
      <div className="flex items-center gap-[3px] border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] p-1">
        {Array.from({ length: segments }, (_, idx) => {
          const active = idx < lit;
          const pct = (idx + 1) / segments;
          const color = !active
            ? "var(--hud-border-soft)"
            : tone === "cyan" && pct > 0.88
              ? "var(--hud-crimson)"
              : tone === "cyan" && pct > 0.72
                ? "var(--hud-amber)"
                : baseTone.accent;
          return (
            <span
              key={idx}
              style={{
                backgroundColor: color,
                opacity: active ? 1 : 0.35,
              }}
              className="h-2.5 flex-1 transition-colors duration-100"
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Live rotating SVG Radar & Telemetry Compass with clickable contact blips.
 */
export interface HudRadarContact {
  id: string;
  code: string;
  x: number; // 20..180 in 200x200 SVG space
  y: number;
  bearing: string;
  rangeKm: string;
  hostile?: boolean;
}

const DEFAULT_RADAR_CONTACTS: HudRadarContact[] = [
  { id: "orb-1", code: "UAV-04", x: 138, y: 66, bearing: "048°", rangeKm: "14.2 KM" },
  { id: "orb-2", code: "SAT-09", x: 64, y: 74, bearing: "306°", rangeKm: "42.8 KM" },
  {
    id: "orb-3",
    code: "UNK-77",
    x: 146,
    y: 134,
    bearing: "128°",
    rangeKm: "21.6 KM",
    hostile: true,
  },
];

export function HudRadarScope({
  threatLevel = "nominal",
  sweepActive = true,
  density = "standard",
  contacts = DEFAULT_RADAR_CONTACTS,
  selectedContactId,
  onSelectContact,
  className = "",
}: {
  threatLevel?: HudThreatLevel;
  sweepActive?: boolean;
  density?: "low" | "standard" | "dense";
  contacts?: HudRadarContact[];
  selectedContactId?: string;
  onSelectContact?: (id: string) => void;
  className?: string;
}) {
  const gradId = React.useId();
  const tone = threatToTone(threatLevel);
  const palette = getToneVars(tone);
  const ticks = density === "dense" ? 24 : density === "low" ? 8 : 12;

  return (
    <div
      className={[
        "relative flex flex-col items-center justify-center border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] p-3",
        className,
      ].join(" ")}
    >
      <svg
        viewBox="0 0 200 200"
        className="aspect-square w-full max-w-[230px]"
        role="img"
        aria-label="Tactical Radar Telemetry Scope"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.42" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Concentric range rings */}
        <circle cx="100" cy="100" r="88" stroke={palette.border} strokeWidth="1" fill="none" />
        <circle
          cx="100"
          cy="100"
          r="62"
          stroke="var(--hud-border-soft)"
          strokeWidth="1"
          strokeDasharray="3 3"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="34"
          stroke="var(--hud-border-soft)"
          strokeWidth="1"
          fill="none"
        />
        {density === "dense" ? (
          <circle
            cx="100"
            cy="100"
            r="75"
            stroke="var(--hud-border-soft)"
            strokeWidth="0.7"
            strokeDasharray="1 4"
            fill="none"
          />
        ) : null}

        {/* Orthogonal crosshair axes */}
        <line
          x1="100"
          y1="10"
          x2="100"
          y2="190"
          stroke="var(--hud-border-soft)"
          strokeWidth="0.9"
        />
        <line
          x1="10"
          y1="100"
          x2="190"
          y2="100"
          stroke="var(--hud-border-soft)"
          strokeWidth="0.9"
        />
        {density !== "low" ? (
          <>
            <line
              x1="36"
              y1="36"
              x2="164"
              y2="164"
              stroke="var(--hud-border-soft)"
              strokeWidth="0.6"
              strokeDasharray="2 4"
            />
            <line
              x1="164"
              y1="36"
              x2="36"
              y2="164"
              stroke="var(--hud-border-soft)"
              strokeWidth="0.6"
              strokeDasharray="2 4"
            />
          </>
        ) : null}

        {/* Azimuth degree ticks */}
        {Array.from({ length: ticks }, (_, i) => {
          const deg = (i * 360) / ticks;
          const major = i % (ticks / 4) === 0;
          return (
            <line
              key={i}
              x1="100"
              y1="12"
              x2="100"
              y2={major ? "20" : "16"}
              stroke={major ? palette.accent : "var(--hud-border)"}
              strokeWidth={major ? "1.4" : "0.9"}
              transform={`rotate(${deg} 100 100)`}
            />
          );
        })}

        {/* Rotating Radar Sweep Wedge */}
        <g className={sweepActive ? "hud-radar-sweep" : ""}>
          <path d="M100 100 L100 12 A88 88 0 0 1 176 56 Z" fill={`url(#${gradId})`} />
          <line x1="100" y1="100" x2="100" y2="12" stroke={palette.accent} strokeWidth="1.6" />
        </g>

        {/* Clickable Target Contact Blips */}
        {contacts.map((c) => {
          const selected = selectedContactId === c.id;
          const isThreat = c.hostile || threatLevel === "alert";
          const dotColor = isThreat
            ? "var(--hud-crimson)"
            : threatLevel === "caution"
              ? "var(--hud-amber)"
              : "var(--hud-cyan)";
          return (
            <g key={c.id} onClick={() => onSelectContact?.(c.id)} className="cursor-pointer">
              {selected ? (
                <rect
                  x={c.x - 8}
                  y={c.y - 8}
                  width="16"
                  height="16"
                  fill="none"
                  stroke={dotColor}
                  strokeWidth="1.2"
                  strokeDasharray="4 2"
                />
              ) : null}
              <circle cx={c.x} cy={c.y} r="3.2" fill={dotColor} />
              <text
                x={c.x + 7}
                y={c.y - 5}
                fill="var(--hud-ink)"
                fontSize="8"
                fontFamily="var(--hud-font-mono)"
                fontWeight="600"
              >
                {c.code}
              </text>
            </g>
          );
        })}

        {/* Center own-ship reticle */}
        <polygon points="100,95 105,100 100,105 95,100" fill={palette.accent} />
      </svg>

      {/* Cardinal compass labels */}
      <div className="mt-1.5 flex w-full items-center justify-between font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
        <span>HDG 000°N</span>
        <span style={{ color: palette.ink }}>{sweepActive ? "SCAN:ACTIVE" : "SCAN:HOLD"}</span>
        <span>RNG 50KM</span>
      </div>
    </div>
  );
}

/**
 * Six clean-room angular FUI SVG technical specimens.
 */
export type HudSpecimenKind =
  | "chamfer-frame"
  | "corner-reticle"
  | "radar-sweep"
  | "altitude-ladder"
  | "vector-lock"
  | "waveform-link";

export function HudTacticalSpecimen({
  kind,
  className = "h-11 w-11",
}: {
  kind: HudSpecimenKind;
  className?: string;
}) {
  switch (kind) {
    case "chamfer-frame":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,6 38,6 38,32 32,38 6,38 6,12"
            fill="var(--hud-cyan-tint)"
            stroke="var(--hud-cyan)"
            strokeWidth="1.5"
          />
          <line x1="12" y1="15" x2="32" y2="15" stroke="var(--hud-ink)" strokeWidth="1.2" />
          <line x1="12" y1="22" x2="26" y2="22" stroke="var(--hud-ink-muted)" strokeWidth="1.2" />
        </svg>
      );
    case "corner-reticle":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path d="M8 16V8H16" stroke="var(--hud-cyan)" strokeWidth="1.8" />
          <path d="M36 16V8H28" stroke="var(--hud-cyan)" strokeWidth="1.8" />
          <path d="M8 28V36H16" stroke="var(--hud-cyan)" strokeWidth="1.8" />
          <path d="M36 28V36H28" stroke="var(--hud-cyan)" strokeWidth="1.8" />
          <circle cx="22" cy="22" r="4.5" stroke="var(--hud-amber)" strokeWidth="1.4" />
        </svg>
      );
    case "radar-sweep":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle cx="22" cy="22" r="15" stroke="var(--hud-border-strong)" strokeWidth="1.2" />
          <circle
            cx="22"
            cy="22"
            r="8"
            stroke="var(--hud-border)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <path d="M22 22 L22 7 A15 15 0 0 1 35 15 Z" fill="var(--hud-cyan-tint)" />
          <line x1="22" y1="22" x2="22" y2="7" stroke="var(--hud-cyan)" strokeWidth="1.6" />
          <circle cx="29" cy="16" r="2" fill="var(--hud-crimson)" />
        </svg>
      );
    case "altitude-ladder":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <line x1="13" y1="8" x2="13" y2="36" stroke="var(--hud-ink-muted)" strokeWidth="1.2" />
          <line x1="31" y1="8" x2="31" y2="36" stroke="var(--hud-ink-muted)" strokeWidth="1.2" />
          {[12, 17, 22, 27, 32].map((y) => (
            <g key={y}>
              <line x1="13" y1={y} x2="18" y2={y} stroke="var(--hud-cyan)" strokeWidth="1.3" />
              <line x1="26" y1={y} x2="31" y2={y} stroke="var(--hud-cyan)" strokeWidth="1.3" />
            </g>
          ))}
          <polygon points="22,19 25,22 22,25 19,22" fill="var(--hud-amber)" />
        </svg>
      );
    case "vector-lock":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <polygon
            points="22,6 38,22 22,38 6,22"
            stroke="var(--hud-crimson)"
            strokeWidth="1.5"
            fill="var(--hud-crimson-tint)"
          />
          <line x1="22" y1="13" x2="22" y2="31" stroke="var(--hud-ink)" strokeWidth="1.2" />
          <line x1="13" y1="22" x2="31" y2="22" stroke="var(--hud-ink)" strokeWidth="1.2" />
        </svg>
      );
    case "waveform-link":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="32"
            height="24"
            stroke="var(--hud-border-strong)"
            strokeWidth="1.2"
          />
          <path
            d="M9 24H14L17 15L21 29L25 18L28 24H35"
            stroke="var(--hud-cyan)"
            strokeWidth="1.6"
            strokeLinejoin="miter"
          />
        </svg>
      );
  }
}

export default function TacticalHudPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // 1. Chamfer & Bracket Inspector state
  const [chamferSize, setChamferSize] = React.useState<"sm" | "md" | "lg">("md");
  const [showReticles, setShowReticles] = React.useState(true);
  const [showGrid, setShowGrid] = React.useState(true);
  const [threat, setThreat] = React.useState<HudThreatLevel>("nominal");

  // 2. Radar & Telemetry state
  const [sweepOn, setSweepOn] = React.useState(true);
  const [selectedContact, setSelectedContact] = React.useState("orb-1");
  const [pwr, setPwr] = React.useState(78);
  const [thermal, setThermal] = React.useState(44);
  const [uplink, setUplink] = React.useState(92);

  // 3. Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [lockPos, setLockPos] = React.useState<"start" | "end">("end");
  const [lockRun, setLockRun] = React.useState(0);

  const activeTone = threatToTone(threat);
  const mult = slowMo ? 2.5 : 1;

  const threatMatrix = [
    {
      name: isZh ? "常态青 · NOMINAL" : "Nominal Cyan",
      darkHex: "#00F0FF",
      lightHex: "#0077B6",
      swatch: "var(--hud-cyan)",
      role: isZh ? "常态锁定 / 矢量航迹 / 轨道链路" : "Nominal lock / Vector flightpath / Uplink",
    },
    {
      name: isZh ? "警告琥珀 · CAUTION" : "Warning Amber",
      darkHex: "#FCEE0A",
      lightHex: "#B45309",
      swatch: "var(--hud-amber)",
      role: isZh
        ? "热负荷预警 / 异常偏航 / 警戒态势"
        : "Thermal advisory / Drift / Caution posture",
    },
    {
      name: isZh ? "威胁绯红 · ALERT" : "Threat Crimson",
      darkHex: "#FF2A55",
      lightHex: "#DC2626",
      swatch: "var(--hud-crimson)",
      role: isZh ? "敌对目标 / 边界侵入 / 紧急接管" : "Hostile lock / Perimeter breach / Override",
    },
    {
      name: isZh ? "核验绿 · VERIFIED" : "Verified Green",
      darkHex: "#00E676",
      lightHex: "#047857",
      swatch: "var(--hud-green)",
      role: isZh ? "生物权鉴通过 / 链路校验正常" : "Biometric clearance / Integrity pass",
    },
  ];

  const iconDeck = [
    { id: "radar", icon: Radar, label: "RADAR" },
    { id: "crosshair", icon: Crosshair, label: "LOCK" },
    { id: "sat", icon: Satellite, label: "ORBIT" },
    { id: "nav", icon: Navigation, label: "VECTOR" },
    { id: "scan", icon: Scan, label: "SCAN" },
    { id: "shield", icon: Shield, label: "AEGIS" },
    { id: "signal", icon: Signal, label: "UPLINK" },
    { id: "radio", icon: Radio, label: "COMMS" },
    { id: "cpu", icon: Cpu, label: "CORE" },
    { id: "zap", icon: Zap, label: "POWER" },
    { id: "alert", icon: AlertTriangle, label: "ALERT" },
    { id: "lock", icon: Lock, label: "AUTH" },
  ];

  const specimens: { kind: HudSpecimenKind; label: string }[] = [
    { kind: "chamfer-frame", label: isZh ? "45° 切角框" : "CHAMFER" },
    { kind: "corner-reticle", label: isZh ? "L 形角标" : "RETICLES" },
    { kind: "radar-sweep", label: isZh ? "雷达扫描" : "RADAR" },
    { kind: "altitude-ladder", label: isZh ? "高度标尺" : "ALT LADDER" },
    { kind: "vector-lock", label: isZh ? "目标锁定" : "TARGET" },
    { kind: "waveform-link", label: isZh ? "加密链路" : "UPLINK" },
  ];

  const triggerLockRace = () => {
    setLockPos((p) => (p === "end" ? "start" : "end"));
    setLockRun((n) => n + 1);
  };

  return (
    <div
      className={[
        showGrid ? "hud-cockpit" : "hud-cockpit-plain",
        "min-h-full w-full px-3 py-6 sm:px-6 lg:px-8",
      ].join(" ")}
    >
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Top FUI Specification Header */}
        <HudChamferPanel
          chamfer="lg"
          tone={activeTone}
          reticles
          code="TN-THEME-012"
          title={
            isZh
              ? "SCI-FI TACTICAL HUD · FUI 原语实验台"
              : "SCI-FI TACTICAL HUD · FUI PRIMITIVES LAB"
          }
          rightSlot={
            <HudBadge tone={activeTone} pulse>
              {threat.toUpperCase()}
            </HudBadge>
          }
          innerClassName="p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <div className="flex items-center gap-2.5">
                <HudReticleMark className="h-6 w-6 shrink-0 text-[var(--hud-ink)]" />
                <h1
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="text-xl font-bold tracking-[0.06em] text-[var(--hud-ink)] uppercase sm:text-3xl"
                >
                  {isZh ? "赛博战术 HUD · 精密原语矩阵" : "TACTICAL FUI PRIMITIVES"}
                </h1>
              </div>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--hud-ink-secondary)] sm:text-sm">
                {isZh
                  ? "以 45° 切角多边形边框、L 形角标准星、实时 SVG 雷达与等宽遥测读数打造高精尖指挥舱；暗色为深空战术虚空，浅色自动切换高对比昼间航电面板。"
                  : "High-precision cockpit system uniting 45° chamfered polygon frames, corner L-bracket reticles, rotating SVG radar scopes, and calibrated Dark Void / Daylight Avionics contrast."}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["nominal", "caution", "alert"] as HudThreatLevel[]).map((lvl) => (
                <HudButton
                  key={lvl}
                  size="sm"
                  variant={
                    threat === lvl
                      ? lvl === "alert"
                        ? "danger"
                        : lvl === "caution"
                          ? "warning"
                          : "primary"
                      : "ghost"
                  }
                  onClick={() => setThreat(lvl)}
                >
                  {lvl}
                </HudButton>
              ))}
            </div>
          </div>
        </HudChamferPanel>

        {/* Section 1: Chamfered Frame & Corner Bracket Inspector */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--hud-cyan-ink)] uppercase">
                01 / CHAMFERED FRAME &amp; RETICLE INSPECTOR
              </div>
              <h2
                style={{ fontFamily: "var(--hud-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
              >
                {isZh ? "45° 切角边框与角标准星检视器" : "45° Chamfer Frame & Bracket Inspector"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setChamferSize(sz)}
                  className={[
                    "hud-btn border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase",
                    chamferSize === sz
                      ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                      : "border-[var(--hud-border)] bg-[var(--hud-bg-panel)] text-[var(--hud-ink-muted)] hover:text-[var(--hud-ink)]",
                  ].join(" ")}
                >
                  {sz === "sm" ? "8PX" : sz === "md" ? "12PX" : "18PX"}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowReticles((v) => !v)}
                className="hud-btn border border-[var(--hud-border)] bg-[var(--hud-bg-panel)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--hud-ink)] uppercase"
              >
                {showReticles ? "RETICLES:ON" : "RETICLES:OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowGrid((v) => !v)}
                className="hud-btn border border-[var(--hud-border)] bg-[var(--hud-bg-panel)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--hud-ink)] uppercase"
              >
                {showGrid ? "GRID:ON" : "GRID:OFF"}
              </button>
            </div>
          </div>

          <HudChamferPanel
            chamfer={chamferSize}
            tone={activeTone}
            reticles={showReticles}
            code={`CLIP-${chamferSize.toUpperCase()}`}
            title={isZh ? "双层 1PX 切角斜边实景容器" : "EDGED 1PX CHAMFER POLYGON MODULE"}
            rightSlot={
              <HudBadge tone={activeTone}>
                {chamferSize === "sm" ? "8PX" : chamferSize === "md" ? "12PX" : "18PX"} BEVEL
              </HudBadge>
            }
            innerClassName="p-4 sm:p-5"
          >
            <div className="grid gap-4 md:grid-cols-12 md:items-center">
              <div className="min-w-0 space-y-2 md:col-span-8">
                <code className="block overflow-x-auto border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] p-2.5 font-mono text-[11px] text-[var(--hud-cyan-ink)]">
                  clip-path: polygon(
                  {chamferSize === "sm" ? "8px" : chamferSize === "md" ? "12px" : "18px"} 0, 100% 0,
                  100% calc(100% -{" "}
                  {chamferSize === "sm" ? "8px" : chamferSize === "md" ? "12px" : "18px"}),
                  calc(100% -{" "}
                  {chamferSize === "sm" ? "8px" : chamferSize === "md" ? "12px" : "18px"}) 100%, 0
                  100%, 0 {chamferSize === "sm" ? "8px" : chamferSize === "md" ? "12px" : "18px"})
                </code>
                <p className="text-xs leading-relaxed text-[var(--hud-ink-secondary)]">
                  {isZh
                    ? "外层 1px 壳体与内层面板共享相同的 45° 切角路径，使斜切角依然呈现锐利完整的 1px 战术描边，永不出现切边断线。"
                    : "Outer 1px shell and inner surface share synchronized 45° clip-path vertices so every diagonal chamfer carries a crisp continuous border seam."}
                </p>
              </div>
              <div className="flex min-w-0 flex-wrap gap-2 md:col-span-4 md:justify-end">
                <HudButton variant="primary" size="sm">
                  <HudIcon icon={Crosshair} size="xs" />
                  LOCK
                </HudButton>
                <HudButton variant="warning" size="sm">
                  WARN
                </HudButton>
                <HudButton variant="danger" size="sm">
                  ABORT
                </HudButton>
              </div>
            </div>
          </HudChamferPanel>
        </section>

        {/* Section 2: Threat-State Color Matrix */}
        <section className="space-y-3">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--hud-cyan-ink)] uppercase">
              02 / DUAL-POLARITY THREAT COLOR MATRIX
            </div>
            <h2
              style={{ fontFamily: "var(--hud-font-display)" }}
              className="mt-0.5 text-lg font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
            >
              {isZh
                ? "威胁态势色彩矩阵（暗色虚空 / 昼间航电）"
                : "Threat-State Color Matrix (Void / Daylight)"}
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {threatMatrix.map((c) => (
              <HudChamferPanel key={c.name} chamfer="sm" tone="neutral" innerClassName="p-3.5">
                <div className="flex items-center gap-3">
                  <span
                    className="hud-chamfer-sm h-10 w-10 shrink-0"
                    style={{ backgroundColor: c.swatch }}
                  />
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs font-bold text-[var(--hud-ink)]">
                      {c.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                      D {c.darkHex} · L {c.lightHex}
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--hud-ink-secondary)]">
                  {c.role}
                </p>
              </HudChamferPanel>
            ))}
          </div>
        </section>

        {/* Section 3: Live Telemetry Gauges & Rotating SVG Radar */}
        <section className="space-y-3">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--hud-cyan-ink)] uppercase">
              03 / LIVE RADAR COMPASS &amp; TELEMETRY GAUGES
            </div>
            <h2
              style={{ fontFamily: "var(--hud-font-display)" }}
              className="mt-0.5 text-lg font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
            >
              {isZh ? "旋转雷达遥测仪与分段计量条" : "Live Radar Scope & Segmented Gauges"}
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <HudChamferPanel
              chamfer="md"
              tone={activeTone}
              reticles
              code="SCOPE-01"
              title={isZh ? "SVG 轨道雷达" : "SVG ORBITAL RADAR"}
              rightSlot={
                <button
                  type="button"
                  onClick={() => setSweepOn((s) => !s)}
                  className="font-mono text-[10px] font-semibold text-[var(--hud-cyan-ink)] uppercase hover:underline"
                >
                  {sweepOn ? "PAUSE" : "RESUME"}
                </button>
              }
              className="lg:col-span-5"
              innerClassName="p-3.5"
            >
              <HudRadarScope
                threatLevel={threat}
                sweepActive={sweepOn}
                selectedContactId={selectedContact}
                onSelectContact={setSelectedContact}
              />
            </HudChamferPanel>

            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              code="GAUGE-ARRAY"
              title={isZh ? "子系统遥测计量" : "SUBSYSTEM TELEMETRY BARS"}
              className="lg:col-span-7"
              innerClassName="space-y-4 p-4"
            >
              <HudTelemetryBar label="REACTOR OUTPUT" value={pwr} tone="cyan" />
              <HudTelemetryBar label="THERMAL CORE LOAD" value={thermal} tone="amber" />
              <HudTelemetryBar label="SATCOM SIGNAL INTEGRITY" value={uplink} tone="green" />

              <div className="grid grid-cols-3 gap-2 border-t border-[var(--hud-border-soft)] pt-3">
                <HudButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setPwr((v) => (v >= 95 ? 45 : v + 10))}
                >
                  PWR +10%
                </HudButton>
                <HudButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setThermal((v) => (v >= 92 ? 30 : v + 14))}
                >
                  TEMP +14%
                </HudButton>
                <HudButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setUplink((v) => (v <= 60 ? 96 : v - 8))}
                >
                  LINK ±8%
                </HudButton>
              </div>
            </HudChamferPanel>
          </div>
        </section>

        {/* Section 4: 1.5px Angular Technical Icons & 6 FUI Specimens */}
        <section className="space-y-3">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--hud-cyan-ink)] uppercase">
              04 / 1.5PX ANGULAR TECHNICAL ICONOGRAPHY &amp; FUI SPECIMENS
            </div>
            <h2
              style={{ fontFamily: "var(--hud-font-display)" }}
              className="mt-0.5 text-lg font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
            >
              {isZh
                ? "1.5px 锐角技术图标与 FUI 矢量图元"
                : "1.5px Technical Icons & FUI Vector Specimens"}
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <HudChamferPanel
              chamfer="sm"
              tone="neutral"
              className="lg:col-span-7"
              innerClassName="p-4"
            >
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {iconDeck.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-w-0 flex-col items-center gap-1.5 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] px-2 py-2.5"
                  >
                    <HudIcon icon={item.icon} size="md" className="text-[var(--hud-cyan-ink)]" />
                    <span className="truncate font-mono text-[9px] tracking-[0.12em] text-[var(--hud-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </HudChamferPanel>

            <HudChamferPanel
              chamfer="sm"
              tone="neutral"
              className="lg:col-span-5"
              innerClassName="p-4"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {specimens.map((s) => (
                  <div
                    key={s.kind}
                    className="flex min-w-0 flex-col items-center gap-1.5 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] p-2.5 text-center"
                  >
                    <HudTacticalSpecimen kind={s.kind} className="h-10 w-10" />
                    <span className="truncate font-mono text-[9px] tracking-[0.1em] text-[var(--hud-ink-secondary)]">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </HudChamferPanel>
          </div>
        </section>

        {/* Section 5: Tactical Lock-On Snap Motion Lab */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--hud-cyan-ink)] uppercase">
                05 / TACTICAL LOCK-ON SNAP MOTION LAB
              </div>
              <h2
                style={{ fontFamily: "var(--hud-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
              >
                {isZh
                  ? "瞬时锁定动效实验台（90ms 零拖曳）"
                  : "Tactical Lock-On Motion Lab (90ms Snap)"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <HudButton size="sm" variant="ghost" onClick={() => setSlowMo((s) => !s)}>
                <HudIcon icon={Eye} size="xs" />
                {slowMo ? "0.4× SLOW" : "1.0× REAL"}
              </HudButton>
              <HudButton size="sm" variant="primary" onClick={triggerLockRace}>
                <HudIcon icon={RotateCcw} size="xs" />
                {isZh ? "重新锁定目标" : "RE-ACQUIRE LOCK"}
              </HudButton>
            </div>
          </div>

          <HudChamferPanel chamfer="md" tone="neutral" innerClassName="space-y-3.5 p-4">
            {[
              {
                name: isZh
                  ? "目标锁定 · Target Lock-On (90ms 主曲线)"
                  : "Target Lock-On Snap (90ms Primary)",
                curve: "cubic-bezier(0.16, 1, 0.3, 1)",
                ms: Math.round(90 * mult),
                color: "var(--hud-cyan)",
                badge: "90MS",
              },
              {
                name: isZh ? "切角模块展开 · Chamfer Deploy" : "Chamfer Module Deploy",
                curve: "cubic-bezier(0.16, 1, 0.3, 1)",
                ms: Math.round(180 * mult),
                color: "var(--hud-green)",
                badge: "180MS",
              },
              {
                name: isZh ? "警戒态切换 · Posture Shift" : "Alert Posture Shift",
                curve: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                ms: Math.round(140 * mult),
                color: "var(--hud-amber)",
                badge: "140MS",
              },
              {
                name: isZh ? "✕ 禁用软胶弹跳（削弱精度感）" : "✕ Banned Rubbery Elastic Bounce",
                curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                ms: Math.round(460 * mult),
                color: "var(--hud-crimson)",
                badge: "BANNED",
              },
            ].map((track) => (
              <div key={track.name} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[var(--hud-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                    {track.badge} · {track.curve}
                  </span>
                </div>
                <div className="relative h-7 w-full overflow-hidden border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] px-2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 w-px bg-[var(--hud-border-soft)]"
                  />
                  <span
                    key={`${track.name}-${lockRun}`}
                    style={{
                      backgroundColor: track.color,
                      transform: lockPos === "end" ? "translateX(calc(100% * 4))" : "translateX(0)",
                      transition: `transform ${track.ms}ms ${track.curve}`,
                    }}
                    className="hud-chamfer-sm mt-1.5 block h-3.5 w-[20%]"
                  />
                </div>
              </div>
            ))}
          </HudChamferPanel>
        </section>

        {/* Section 6: Boundary States — Loading, Crimson Validation & Disabled */}
        <section>
          <HudChamferPanel
            chamfer="md"
            tone="cyan"
            reticles
            code="STATES"
            title={
              isZh
                ? "交互边界态 · 加载 / 校验告警 / 禁用"
                : "INTERACTION STATES · LOADING / ALERT / DISABLED"
            }
            innerClassName="grid gap-4 p-4 md:grid-cols-2 sm:p-5"
          >
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <HudButton variant="primary" size="sm" loading>
                  {isZh ? "锁定遥测链路..." : "ACQUIRING LOCK..."}
                </HudButton>
                <HudButton variant="danger" size="sm">
                  {isZh ? "紧急熔断" : "ABORT"}
                </HudButton>
                <HudButton variant="ghost" size="sm" disabled>
                  {isZh ? "离线" : "OFFLINE"}
                </HudButton>
              </div>
              <div className="flex flex-wrap gap-2">
                <HudSpinner
                  tone="cyan"
                  label={isZh ? "轨道向量同步中..." : "SYNCING ORBIT VECTOR..."}
                />
                <HudSpinner tone="amber" label="CAUTION SCAN" />
              </div>
            </div>
            <div className="min-w-0">
              <HudInput
                label={isZh ? "呼号校验告警示例" : "CALLSIGN VALIDATION SPECIMEN"}
                defaultValue="X1"
                error={
                  isZh
                    ? "ERR-401 :: 呼号需不少于 4 位字母/数字组合（例：CDR-KESTREL-09）。"
                    : "ERR-401 :: CALLSIGN REQUIRES >= 4 ALPHANUMERIC CHARS (E.G. CDR-KESTREL-09)."
                }
              />
            </div>
          </HudChamferPanel>
        </section>

        {/* Section 7: Anti-Slop Redlines */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 border border-[var(--hud-cyan-border)] bg-[var(--hud-cyan-tint)] p-4 text-xs">
            <div className="font-mono font-bold text-[var(--hud-cyan-ink)]">
              {isZh ? "✓ 航电精准准则 (DO)" : "✓ AVIONICS DISCIPLINE (DO)"}
            </div>
            <p className="mt-1.5 leading-relaxed text-[var(--hud-ink)]">
              {isZh
                ? "使用双层 45° 切角边框、L 形角标与等宽表格数字，仅用青/琥珀/绯红三色编码态势，并在浅色昼间航电模式下自动压暗高饱和色值。"
                : "Enforce 45° edged chamfer frames, corner L-brackets, tabular telemetry figures, strict Cyan/Amber/Crimson signal semantics, and darkened Daylight Avionics accents."}
            </p>
          </div>
          <div className="min-w-0 border border-[var(--hud-crimson-border)] bg-[var(--hud-crimson-tint)] p-4 text-xs">
            <div className="font-mono font-bold text-[var(--hud-crimson-ink)]">
              {isZh ? "✕ 禁止伪赛博杂色 (DON'T)" : "✕ BANNED CYBER-SLOP (DON'T)"}
            </div>
            <p className="mt-1.5 leading-relaxed text-[var(--hud-ink)]">
              {isZh
                ? "禁止滥用粉紫彩虹光晕、大圆角泡沫卡片或白底直接叠亮荧光黄文字，禁止让坐标数字在刷新时左右跳动。"
                : "Never spray purple-pink rainbow glows, bubbly 24px cards, raw unreadable neon yellow text on white light mode, or jittering non-tabular numeric readouts."}
            </p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hud-border-soft)] pt-3 font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <HudIcon icon={Terminal} size="xs" />
            AEGIS FUI SPECIFICATION · REV 2.7
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HudIcon icon={Activity} size="xs" />
            <HudIcon icon={Compass} size="xs" />
            0PX OVERFLOW VERIFIED
          </span>
        </footer>
      </div>
    </div>
  );
}

export { TacticalHudPrimitivesDemo };
