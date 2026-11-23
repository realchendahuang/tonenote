import {
  Activity,
  AlertCircle,
  Award,
  Check,
  Clock,
  Cog,
  Compass,
  Gauge,
  KeyRound,
  Minus,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Timer,
  Watch,
} from "lucide-react";
import * as React from "react";

export type TtnLocale = "zh" | "en";
export type TtnIconSize = "xs" | "sm" | "md" | "lg";
export type TtnBadgeTone = "lume" | "sapphire" | "gold" | "ruby" | "titanium";
export type TtnSubdialMode = "beat-rate" | "power-reserve" | "tachymeter";

const ICON_SCALE: Record<TtnIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.65 },
  sm: { size: 16, strokeWidth: 1.55 },
  md: { size: 18, strokeWidth: 1.5 },
  lg: { size: 22, strokeWidth: 1.45 },
};

const SUBDIAL_TICKS = Array.from({ length: 60 }, (_, idx) => {
  const rad = ((idx * 6 - 90) * Math.PI) / 180;
  const isCardinal = idx % 15 === 0;
  const isFive = idx % 5 === 0;
  const rOuter = 74;
  const rInner = isCardinal ? 61 : isFive ? 65 : 69;
  return {
    idx,
    isCardinal,
    isFive,
    x1: Number((90 + Math.cos(rad) * rInner).toFixed(2)),
    y1: Number((90 + Math.sin(rad) * rInner).toFixed(2)),
    x2: Number((90 + Math.cos(rad) * rOuter).toFixed(2)),
    y2: Number((90 + Math.sin(rad) * rOuter).toFixed(2)),
  };
});

/**
 * Clean-room Swiss mechanical horology emblem for Atelier Calibre-V.
 */
export function TtnCalibreMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="Atelier Calibre-V Horology Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        fill="var(--ttn-bg-surface)"
        stroke="var(--ttn-border-strong)"
        strokeWidth="1.35"
      />
      <circle
        cx="18"
        cy="18"
        r="12.5"
        fill="var(--ttn-bg-deep)"
        stroke="var(--ttn-border)"
        strokeWidth="1"
      />
      {/* 12-o'clock Super-LumiNova cardinal triangle pip */}
      <polygon points="18,6.5 16.2,9.8 19.8,9.8" fill="var(--ttn-lume)" />
      {/* 3 / 6 / 9 machined baton indices */}
      <line
        x1="28.5"
        y1="18"
        x2="25.5"
        y2="18"
        stroke="var(--ttn-ink-sub)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="28.5"
        x2="18"
        y2="25.5"
        stroke="var(--ttn-ink-sub)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="7.5"
        y1="18"
        x2="10.5"
        y2="18"
        stroke="var(--ttn-ink-sub)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Baton hour hand & Super-LumiNova chronograph sweep hand */}
      <line
        x1="18"
        y1="18"
        x2="13.2"
        y2="13.4"
        stroke="var(--ttn-ink)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="21.5"
        x2="18"
        y2="10.5"
        stroke="var(--ttn-lume)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="18"
        r="2.2"
        fill="var(--ttn-bg-card)"
        stroke="var(--ttn-lume)"
        strokeWidth="1.25"
      />
    </svg>
  );
}

/**
 * Calibrated 1.55px horological lucide icon wrapper.
 */
export function TtnIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TtnIconSize;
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
 * Rotating mechanical balance-wheel loader for loading buttons and regulation sync.
 */
export function TtnSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`ttn-balance-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.1" />
      <path
        d="M12 3 A9 9 0 0 1 21 12"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Machined Grade-5 titanium watch-case frame with isolated brushed hairline grain and chamfer rim.
 */
export function TtnWatchCase({
  children,
  active = false,
  calibreCode,
  showScrews = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  calibreCode?: string;
  showScrews?: boolean;
  className?: string;
}) {
  return (
    <div className={`ttn-case min-w-0 ${active ? "ttn-case-active" : ""} ${className}`}>
      {/* Machined top bezel chamfer rule */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          backgroundImage: active
            ? "linear-gradient(90deg, var(--ttn-lume), var(--ttn-sapphire) 56%, transparent)"
            : "linear-gradient(90deg, var(--ttn-chamfer-light), var(--ttn-border-strong) 45%, transparent)",
        }}
      />
      {calibreCode ? (
        <div className="flex items-center justify-between border-b border-[var(--ttn-border-faint)] px-4 py-2 sm:px-5">
          <span className="ttn-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--ttn-ink-muted)] uppercase">
            {calibreCode}
          </span>
          {showScrews ? (
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full border border-[var(--ttn-border-strong)] bg-[var(--ttn-bg-surface)]" />
              <span className="h-2 w-2 rounded-full border border-[var(--ttn-border-strong)] bg-[var(--ttn-bg-surface)]" />
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Interactive recessed SVG chronograph subdial supporting Beat-Rate, Power-Reserve, and Tachymeter scales.
 */
export function TtnChronoSubdial({
  mode = "beat-rate",
  onModeChange,
  beatRateVph = 28800,
  powerReserveHours = 64,
  tachymeterUnits = 180,
  sweepActive = true,
  locale = "zh",
}: {
  mode?: TtnSubdialMode;
  onModeChange?: (next: TtnSubdialMode) => void;
  beatRateVph?: number;
  powerReserveHours?: number;
  tachymeterUnits?: number;
  sweepActive?: boolean;
  locale?: TtnLocale;
}) {
  const isZh = locale === "zh";

  const clampedBeat = Math.max(21600, Math.min(36000, beatRateVph));
  const clampedPower = Math.max(0, Math.min(72, powerReserveHours));
  const clampedTachy = Math.max(60, Math.min(400, tachymeterUnits));

  const ratio =
    mode === "beat-rate"
      ? (clampedBeat - 21600) / (36000 - 21600)
      : mode === "power-reserve"
        ? clampedPower / 72
        : (clampedTachy - 60) / (400 - 60);

  // Arc sweeps from -135 deg to +135 deg (270 deg span)
  const handAngle = -135 + Math.max(0, Math.min(1, ratio)) * 270;
  const arcRadius = 56;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const arcSpan = arcCircumference * 0.75;
  const arcFilled = arcSpan * Math.max(0.06, Math.min(1, ratio));

  const primaryReadout =
    mode === "beat-rate"
      ? clampedBeat.toLocaleString()
      : mode === "power-reserve"
        ? `${clampedPower} h`
        : String(clampedTachy);

  const unitReadout =
    mode === "beat-rate"
      ? `${(clampedBeat / 7200).toFixed(1)} HZ · VPH`
      : mode === "power-reserve"
        ? isZh
          ? "双发条盒动储 / 72H"
          : "TWIN BARREL / 72H"
        : isZh
          ? "测速圈 KM/H"
          : "TACHYMETER U/H";

  const scaleTitle =
    mode === "beat-rate"
      ? isZh
        ? "擒纵振频副盘"
        : "BEAT-RATE SUBDIAL"
      : mode === "power-reserve"
        ? isZh
          ? "动力储存副盘"
          : "POWER-RESERVE SUBDIAL"
        : isZh
          ? "测速计副盘"
          : "TACHYMETER SUBDIAL";

  const scaleTabs: Array<{ id: TtnSubdialMode; label: string }> = [
    { id: "beat-rate", label: isZh ? "振频" : "Beat" },
    { id: "power-reserve", label: isZh ? "动储" : "Reserve" },
    { id: "tachymeter", label: isZh ? "测速" : "Tachy" },
  ];

  return (
    <div className="ttn-subdial-well ttn-sapphire-ring p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="ttn-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--ttn-ink-muted)] uppercase">
          {scaleTitle}
        </span>
        {onModeChange ? (
          <div
            role="group"
            aria-label={isZh ? "副盘刻度切换" : "Subdial scale mode"}
            className="inline-flex items-center gap-1 rounded-[var(--ttn-radius-pill)] border border-[var(--ttn-border)] bg-[var(--ttn-bg-card)] p-0.5"
          >
            {scaleTabs.map((t) => {
              const active = t.id === mode;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onModeChange(t.id)}
                  className="ttn-transition ttn-mono cursor-pointer rounded-[var(--ttn-radius-pill)] px-2 py-0.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)]"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--ttn-lume-fill)",
                          color: "var(--ttn-on-lume)",
                        }
                      : {
                          backgroundColor: "transparent",
                          color: "var(--ttn-ink-sub)",
                        }
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        ) : (
          <TtnBadge tone="lume">SUPER-LUMINOVA X1</TtnBadge>
        )}
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <svg
          viewBox="0 0 180 180"
          className="h-[186px] w-[186px]"
          role="img"
          aria-label={`${scaleTitle}: ${primaryReadout}`}
        >
          {/* Outer sapphire-crystal bezel ring & machined titanium lip */}
          <circle
            cx="90"
            cy="90"
            r="84"
            fill="var(--ttn-bg-surface)"
            stroke="var(--ttn-border-strong)"
            strokeWidth="1.5"
          />
          <circle
            cx="90"
            cy="90"
            r="77"
            fill="var(--ttn-bg-deep)"
            stroke="var(--ttn-chamfer-light)"
            strokeWidth="1"
          />

          {/* Engine-turned concentric guilloche snailing grooves */}
          <circle
            cx="90"
            cy="90"
            r="56"
            stroke="var(--ttn-border-faint)"
            strokeWidth="0.9"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r="44"
            stroke="var(--ttn-border-faint)"
            strokeWidth="0.9"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r="32"
            stroke="var(--ttn-border)"
            strokeWidth="0.85"
            fill="none"
          />

          {/* Sapphire AR crystal arc reflection */}
          <path
            d="M36 56 A64 64 0 0 1 138 48"
            stroke="var(--ttn-sapphire)"
            strokeWidth="1.4"
            strokeOpacity="0.45"
            strokeLinecap="round"
            fill="none"
          />

          {/* 60 radial engraved subdial ticks with Super-LumiNova cardinal markers */}
          {SUBDIAL_TICKS.map((tick) => (
            <line
              key={tick.idx}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={
                tick.isCardinal
                  ? "var(--ttn-lume)"
                  : tick.isFive
                    ? "var(--ttn-ink-sub)"
                    : "var(--ttn-border-strong)"
              }
              strokeWidth={tick.isCardinal ? "2.4" : tick.isFive ? "1.3" : "0.8"}
              strokeLinecap="round"
            />
          ))}

          {/* 270-degree luminous scale progress track */}
          <circle
            cx="90"
            cy="90"
            r={arcRadius}
            fill="none"
            stroke="var(--ttn-border)"
            strokeWidth="4.5"
            strokeDasharray={`${arcSpan} ${arcCircumference}`}
            strokeLinecap="round"
            transform="rotate(135 90 90)"
          />
          <circle
            cx="90"
            cy="90"
            r={arcRadius}
            fill="none"
            stroke="var(--ttn-lume)"
            strokeWidth="4.5"
            strokeDasharray={`${arcFilled} ${arcCircumference}`}
            strokeLinecap="round"
            transform="rotate(135 90 90)"
          />

          {/* Optional sweeping mechanical small-seconds needle */}
          {sweepActive ? (
            <g className="ttn-sweep-tick">
              <line
                x1="90"
                y1="98"
                x2="90"
                y2="34"
                stroke="var(--ttn-sapphire)"
                strokeWidth="1.15"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {/* Primary calibrated Super-LumiNova chronograph indicator hand */}
          <g
            transform={`rotate(${handAngle} 90 90)`}
            style={{
              transition: "transform var(--ttn-dur-sweep) var(--ttn-ease-escapement)",
            }}
          >
            <line
              x1="90"
              y1="104"
              x2="90"
              y2="30"
              stroke="var(--ttn-lume)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="90" cy="40" r="2.2" fill="var(--ttn-lume)" />
          </g>

          {/* Center jewel-capped pinion */}
          <circle
            cx="90"
            cy="90"
            r="6.5"
            fill="var(--ttn-bg-card)"
            stroke="var(--ttn-border-strong)"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="90" r="2.3" fill="var(--ttn-ruby)" />

          {/* Recessed digital telemetry plate at 6 o'clock */}
          <rect
            x="45"
            y="108"
            width="90"
            height="34"
            rx="7"
            fill="var(--ttn-bg-card)"
            stroke="var(--ttn-border)"
            strokeWidth="1"
          />
          <text
            x="90"
            y="124"
            textAnchor="middle"
            fill="var(--ttn-ink)"
            style={{ fontFamily: "var(--ttn-font-mono)", fontSize: "14px", fontWeight: 700 }}
          >
            {primaryReadout}
          </text>
          <text
            x="90"
            y="136"
            textAnchor="middle"
            fill="var(--ttn-lume-text)"
            style={{ fontFamily: "var(--ttn-font-mono)", fontSize: "7.8px", fontWeight: 600 }}
          >
            {unitReadout}
          </text>
        </svg>

        <div className="mt-1.5 flex w-full items-center justify-between border-t border-[var(--ttn-border-faint)] pt-2.5 text-[11.5px]">
          <span className="font-medium text-[var(--ttn-ink-sub)]">
            {isZh ? "蓝宝石防眩光表镜 · 27 钻" : "AR Sapphire · 27 Jewels"}
          </span>
          <span className="ttn-mono font-semibold text-[var(--ttn-lume-text)]">
            {mode === "power-reserve"
              ? `${Math.round((clampedPower / 72) * 100)}%`
              : mode === "beat-rate"
                ? "-1.1 s/d"
                : "COSC ISO 3159"}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive machined knurled titanium crown stepper / rotary dial control.
 */
export function TtnKnurledDial({
  label,
  value,
  min,
  max,
  step = 4,
  unit,
  onChange,
  locale = "zh",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (next: number) => void;
  locale?: TtnLocale;
}) {
  const isZh = locale === "zh";
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  const decrement = () => onChange(Math.max(min, value - step));
  const increment = () => onChange(Math.min(max, value + step));

  return (
    <div className="ttn-brushed-plate space-y-2.5 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12.5px] font-semibold text-[var(--ttn-ink)]">{label}</span>
        <span className="ttn-mono text-[13px] font-bold text-[var(--ttn-lume-text)]">
          {value.toLocaleString()} {unit}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          aria-label={isZh ? `减少 ${label}` : `Decrease ${label}`}
          className="ttn-transition inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--ttn-radius-ctrl)] border border-[var(--ttn-border-strong)] bg-[var(--ttn-bg-card)] text-[var(--ttn-ink)] hover:border-[var(--ttn-lume)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <TtnIcon icon={Minus} size="xs" />
        </button>

        {/* Knurled titanium crown barrel with live detent marker */}
        <div className="ttn-knurled relative h-8 min-w-0 flex-1">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 bg-[var(--ttn-lume-soft)]"
            style={{ width: `${pct}%` }}
          />
          <div
            aria-hidden="true"
            className="ttn-transition absolute top-1 bottom-1 w-1.5 rounded-full bg-[var(--ttn-lume)]"
            style={{ left: `calc(${pct}% - 3px)` }}
          />
        </div>

        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          aria-label={isZh ? `增加 ${label}` : `Increase ${label}`}
          className="ttn-transition inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--ttn-radius-ctrl)] border border-[var(--ttn-border-strong)] bg-[var(--ttn-bg-card)] text-[var(--ttn-ink)] hover:border-[var(--ttn-lume)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <TtnIcon icon={Plus} size="xs" />
        </button>
      </div>

      <div className="ttn-mono flex justify-between text-[10.5px] text-[var(--ttn-ink-muted)]">
        <span>
          {min.toLocaleString()} {unit}
        </span>
        <span>{isZh ? "滚花棘轮微调" : "KNURLED CROWN DETENT"}</span>
        <span>
          {max.toLocaleString()} {unit}
        </span>
      </div>
    </div>
  );
}

export interface TtnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "sapphire" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * 7-state tactile horological button (default, hover, focus-visible, active, selected, loading, disabled).
 */
export function TtnButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: TtnButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--ttn-lume-fill)] bg-[var(--ttn-lume-fill)] text-[var(--ttn-on-lume)] hover:border-[var(--ttn-lume-hover)] hover:bg-[var(--ttn-lume-hover)]";
  } else if (variant === "sapphire") {
    variantClass =
      "border-[var(--ttn-sapphire-fill)] bg-[var(--ttn-sapphire-fill)] text-[var(--ttn-on-sapphire)] hover:border-[var(--ttn-sapphire-hover)] hover:bg-[var(--ttn-sapphire-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--ttn-lume)] bg-[var(--ttn-lume-soft)] text-[var(--ttn-lume-text)] hover:bg-[var(--ttn-bg-surface)]"
      : "border-[var(--ttn-border-strong)] bg-[var(--ttn-bg-card)] text-[var(--ttn-ink)] hover:border-[var(--ttn-lume)] hover:bg-[var(--ttn-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--ttn-lume-soft)] text-[var(--ttn-lume-text)] hover:bg-[var(--ttn-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--ttn-ink-sub)] hover:bg-[var(--ttn-bg-surface)] hover:text-[var(--ttn-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`ttn-transition inline-flex items-center justify-center gap-2 rounded-[var(--ttn-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)] active:scale-[0.98] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <TtnSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified horology hallmark badge.
 */
export function TtnBadge({
  children,
  tone = "lume",
  className = "",
}: {
  children: React.ReactNode;
  tone?: TtnBadgeTone;
  className?: string;
}) {
  const palette: Record<TtnBadgeTone, { bg: string; fg: string; border: string }> = {
    lume: {
      bg: "var(--ttn-lume-soft)",
      fg: "var(--ttn-lume-text)",
      border: "var(--ttn-lume)",
    },
    sapphire: {
      bg: "var(--ttn-sapphire-soft)",
      fg: "var(--ttn-sapphire-text)",
      border: "var(--ttn-sapphire)",
    },
    gold: {
      bg: "var(--ttn-gold-soft)",
      fg: "var(--ttn-gold-text)",
      border: "var(--ttn-gold)",
    },
    ruby: {
      bg: "var(--ttn-ruby-soft)",
      fg: "var(--ttn-ruby-text)",
      border: "var(--ttn-ruby)",
    },
    titanium: {
      bg: "var(--ttn-bg-surface)",
      fg: "var(--ttn-ink-sub)",
      border: "var(--ttn-border-strong)",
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
      className={`ttn-mono inline-flex items-center gap-1 rounded-[var(--ttn-radius-pill)] border px-2.5 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface TtnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed subdial-well horology input with accessible ruby alert state.
 */
export function TtnInput({ id, label, helper, error, className = "", ...rest }: TtnInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--ttn-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--ttn-bg-deep)",
          color: "var(--ttn-ink)",
          borderColor: error ? "var(--ttn-ruby)" : "var(--ttn-border-strong)",
        }}
        className={`ttn-transition w-full rounded-[var(--ttn-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--ttn-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ttn-ruby-text)]"
        >
          <TtnIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--ttn-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Machined crown detent switch control.
 */
export function TtnToggle({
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
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--ttn-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ttn-ink-muted)]">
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
          backgroundColor: checked ? "var(--ttn-lume-fill)" : "var(--ttn-bg-surface)",
          borderColor: checked ? "var(--ttn-lume-fill)" : "var(--ttn-border-strong)",
        }}
        className={`ttn-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--ttn-on-lume)" : "var(--ttn-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="ttn-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Machined titanium bezel tab channel.
 */
export function TtnTabs<T extends string>({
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
      className="ttn-brushed-plate flex flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--ttn-lume-fill)",
                    color: "var(--ttn-on-lume)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--ttn-ink-sub)",
                  }
            }
            className="ttn-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span
                className="ttn-mono rounded-full px-1.5 py-0.5 text-[10.5px] font-bold"
                style={
                  active
                    ? {
                        backgroundColor: "var(--ttn-bg-deep)",
                        color: "var(--ttn-lume-text)",
                      }
                    : {
                        backgroundColor: "var(--ttn-bg-card)",
                        color: "var(--ttn-ink-muted)",
                      }
                }
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Brushed Titanium Watch Primitives Lab showcase.
 */
export default function BrushedTitaniumWatchPrimitives({ locale = "zh" }: { locale?: TtnLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [subdialMode, setSubdialMode] = React.useState<TtnSubdialMode>("beat-rate");
  const [powerHours, setPowerHours] = React.useState(64);
  const [beatRate, setBeatRate] = React.useState(28800);
  const [sweepActive, setSweepActive] = React.useState(true);
  const [simLoading, setSimLoading] = React.useState(false);
  const [benchKey, setBenchKey] = React.useState("CHR-28800-TI5");

  const keyInvalid = !benchKey.trim().startsWith("CHR-") || benchKey.trim().length < 10;

  const tokenSwatches = [
    {
      token: "--ttn-bg",
      label: isZh ? "烟熏钛暗底 / 喷砂银画布" : "Smoked Ti-5 / Bead-Blasted Silver",
    },
    { token: "--ttn-bg-card", label: isZh ? "拉丝钛表板 / 银白表盘" : "Machined Dial Plate" },
    { token: "--ttn-bg-surface", label: isZh ? "倒角表圈甲板" : "Chamfered Bezel Deck" },
    { token: "--ttn-bg-deep", label: isZh ? "下沉计时副盘井" : "Recessed Subdial Well" },
    { token: "--ttn-lume-fill", label: isZh ? "Super-LumiNova 夜光青" : "Super-LumiNova Teal" },
    {
      token: "--ttn-sapphire-fill",
      label: isZh ? "蓝宝石防眩光烤蓝" : "Sapphire AR & Blued Steel",
    },
    { token: "--ttn-gold-fill", label: isZh ? "摆轮玫瑰黄铜" : "Glucydur Balance Gold" },
    { token: "--ttn-ruby-fill", label: isZh ? "红宝石轴承警示" : "Corundum Ruby Bearing" },
  ];

  const iconDeck = [
    { icon: Watch, name: "Watch" },
    { icon: Timer, name: "Timer" },
    { icon: Gauge, name: "Gauge" },
    { icon: Clock, name: "Clock" },
    { icon: Cog, name: "Cog" },
    { icon: Compass, name: "Compass" },
    { icon: Activity, name: "Activity" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: Award, name: "Award" },
    { icon: ShieldCheck, name: "ShieldCheck" },
    { icon: KeyRound, name: "KeyRound" },
    { icon: Sliders, name: "Sliders" },
  ];

  return (
    <div className="ttn-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Header Case */}
        <TtnWatchCase active calibreCode="ATELIER CALIBRE-V · TN-BRAND-185 · --TTN-*" showScrews>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <TtnCalibreMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <h1 className="ttn-display text-[22px] leading-tight font-bold text-[var(--ttn-ink)] sm:text-[26px]">
                  {isZh ? "拉丝钛金机械腕表原语工坊" : "Brushed Titanium Horology Primitives Lab"}
                </h1>
                <p className="mt-1 text-[13px] text-[var(--ttn-ink-sub)]">
                  {isZh
                    ? "五级拉丝钛发丝肌理、蓝宝石防眩光表圈、下沉计时副盘与 Super-LumiNova 双极色阶。"
                    : "Directional Grade-5 brushed titanium grain, AR sapphire bezels, recessed subdials, and dual-polarity Super-LumiNova optics."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TtnBadge tone="lume">WCAG 2.1 AA</TtnBadge>
              <TtnBadge tone="sapphire">TI-6AL-4V</TtnBadge>
            </div>
          </div>
        </TtnWatchCase>

        {/* Main Lab Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <TtnTabs
              ariaLabel={isZh ? "原语工坊分类" : "Primitives lab sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { value: "tokens", label: isZh ? "双极金属色阶" : "Metallic Ladder", count: 8 },
                { value: "controls", label: isZh ? "七态机械控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.55px 制表图标" : "1.55px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <TtnWatchCase calibreCode="METALLURGICAL SURFACE & LUME TOKENS">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="ttn-display text-[17px] font-bold text-[var(--ttn-ink)]">
                    {isZh
                      ? "烟熏五级钛 / 白昼喷砂银表面阶梯"
                      : "Smoked Ti-5 & Bead-Blasted Silver Ladder"}
                  </h2>
                  <TtnBadge tone="lume">&gt;= 5.27:1 AA</TtnBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {tokenSwatches.map((sw) => (
                    <div key={sw.token} className="ttn-brushed-plate flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[10px] border border-[var(--ttn-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="ttn-mono truncate text-[12px] font-semibold text-[var(--ttn-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[11.5px] text-[var(--ttn-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <TtnBadge tone="lume">{isZh ? "夜光刻度" : "SUPER-LUMINOVA"}</TtnBadge>
                  <TtnBadge tone="sapphire">{isZh ? "蓝宝石 AR" : "SAPPHIRE AR"}</TtnBadge>
                  <TtnBadge tone="gold">{isZh ? "摆轮黄铜" : "BALANCE GOLD"}</TtnBadge>
                  <TtnBadge tone="ruby">{isZh ? "27 钻红宝石" : "27 JEWELS RUBY"}</TtnBadge>
                  <TtnBadge tone="titanium">{isZh ? "五级拉丝钛" : "GRADE-5 TI"}</TtnBadge>
                </div>
              </TtnWatchCase>
            ) : activeTab === "controls" ? (
              <TtnWatchCase calibreCode="SEVEN-STATE TACTILE HOROLOGY CONTROLS">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2.5">
                    <TtnButton variant="primary">
                      <TtnIcon icon={Check} size="xs" />
                      <span>{isZh ? "主操作夜光键" : "Primary Lume"}</span>
                    </TtnButton>
                    <TtnButton variant="sapphire">
                      <TtnIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "烤蓝计时键" : "Sapphire Action"}</span>
                    </TtnButton>
                    <TtnButton variant="outline" selected>
                      <span>{isZh ? "已锁定表圈" : "Selected Bezel"}</span>
                    </TtnButton>
                    <TtnButton
                      variant="outline"
                      loading={simLoading}
                      onClick={() => {
                        setSimLoading(true);
                        window.setTimeout(() => setSimLoading(false), 1200);
                      }}
                    >
                      <span>{isZh ? "同步校表仪" : "Sync Bench"}</span>
                    </TtnButton>
                    <TtnButton variant="ghost" disabled>
                      <span>{isZh ? "锁定禁用" : "Disabled"}</span>
                    </TtnButton>
                  </div>

                  <TtnInput
                    id="ttn-primitives-key"
                    label={
                      isZh ? "工坊校验密钥（需 CHR-* 前缀）" : "Bench Key (Requires CHR-* Prefix)"
                    }
                    value={benchKey}
                    onChange={(e) => setBenchKey(e.target.value)}
                    error={
                      keyInvalid
                        ? isZh
                          ? "密钥格式错误：必须以 CHR- 开头且不少于 10 位字符。"
                          : "Invalid key: must start with CHR- and be at least 10 characters."
                        : undefined
                    }
                    helper={
                      isZh
                        ? "删除 CHR- 前缀即可预览红宝石无障碍告警态。"
                        : "Remove the CHR- prefix to inspect the accessible ruby alert state."
                    }
                  />

                  <TtnToggle
                    checked={sweepActive}
                    onChange={setSweepActive}
                    label={isZh ? "机械小秒针连续扫掠" : "Continuous Small-Seconds Sweep"}
                    description={
                      isZh
                        ? "以 28,800 vph 韵律驱动蓝宝石副盘指针，并自动响应减弱动效偏好。"
                        : "Drives the sapphire subdial sweep needle while honoring prefers-reduced-motion."
                    }
                  />
                </div>
              </TtnWatchCase>
            ) : (
              <TtnWatchCase calibreCode="1.55PX HOROLOGY ENGRAVING ICONOGRAPHY">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {iconDeck.map((entry) => (
                    <div
                      key={entry.name}
                      className="ttn-brushed-plate flex flex-col items-center gap-2 p-3 text-center"
                    >
                      <TtnIcon
                        icon={entry.icon}
                        size="md"
                        className="text-[var(--ttn-lume-text)]"
                      />
                      <span className="ttn-mono text-[11px] font-medium text-[var(--ttn-ink-sub)]">
                        {entry.name}
                      </span>
                    </div>
                  ))}
                </div>
              </TtnWatchCase>
            )}
          </div>

          {/* Right Column: Live Interactive Chronograph Subdial & Knurled Crown */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <TtnWatchCase active calibreCode="LIVE RECESSED CHRONOGRAPH INSTRUMENT" showScrews>
              <div className="space-y-4">
                <TtnChronoSubdial
                  mode={subdialMode}
                  onModeChange={setSubdialMode}
                  beatRateVph={beatRate}
                  powerReserveHours={powerHours}
                  tachymeterUnits={120 + powerHours * 3}
                  sweepActive={sweepActive}
                  locale={locale}
                />

                <TtnKnurledDial
                  label={isZh ? "主发条盒手动上链动储" : "Manual Mainspring Power Reserve"}
                  value={powerHours}
                  min={8}
                  max={72}
                  step={8}
                  unit="h"
                  onChange={(next) => {
                    setPowerHours(next);
                    setSubdialMode("power-reserve");
                  }}
                  locale={locale}
                />

                <div className="flex flex-wrap gap-2">
                  {[21600, 28800, 36000].map((rate) => (
                    <TtnButton
                      key={rate}
                      variant="outline"
                      size="sm"
                      selected={beatRate === rate && subdialMode === "beat-rate"}
                      onClick={() => {
                        setBeatRate(rate);
                        setSubdialMode("beat-rate");
                      }}
                    >
                      <span className="ttn-mono">{rate.toLocaleString()} vph</span>
                    </TtnButton>
                  ))}
                </div>
              </div>
            </TtnWatchCase>
          </div>
        </div>
      </div>
    </div>
  );
}
