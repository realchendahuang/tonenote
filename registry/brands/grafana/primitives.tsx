import {
  Activity,
  AlertCircle,
  BellRing,
  Cpu,
  Gauge,
  Play,
  RefreshCw,
  RotateCcw,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room SignalBoard Ops telemetry signal emblem (zero Grafana trademarks).
 */
export function SignalBoardMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="4"
        fill="var(--gfn-bg-subtle)"
        stroke="var(--gfn-border-strong)"
        strokeWidth="1.2"
      />
      <rect x="5" y="15" width="3.5" height="8" rx="1" fill="var(--gfn-emerald)" />
      <rect x="10.25" y="10" width="3.5" height="13" rx="1" fill="var(--gfn-sky)" />
      <rect x="15.5" y="6" width="3.5" height="17" rx="1" fill="var(--gfn-flame)" />
      <rect x="20.75" y="12" width="2.5" height="11" rx="1" fill="var(--gfn-crimson)" />
    </svg>
  );
}

export type GfnIconSize = "xs" | "sm" | "md" | "lg";

const GFN_ICON_SPECS: Record<GfnIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function GfnIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GfnIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GFN_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function GfnSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`gfn-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function GfnSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--gfn-radius-sm)" }}
      className={`gfn-skeleton ${className}`}
    />
  );
}

export interface GfnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "flame" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function GfnButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: GfnButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-xs gap-1.5";

  const styleMap: Record<NonNullable<GfnButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--gfn-sky)",
      color: "var(--gfn-ink-on-sky)",
      border: "1px solid transparent",
    },
    flame: {
      backgroundColor: "var(--gfn-flame)",
      color: "var(--gfn-ink-on-flame)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--gfn-bg-subtle)",
      color: "var(--gfn-ink)",
      border: "1px solid var(--gfn-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--gfn-ink-secondary)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--gfn-crimson-soft)",
      color: "var(--gfn-crimson-ink)",
      border: "1px solid var(--gfn-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--gfn-font-sans)",
        borderRadius: "var(--gfn-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "gfn-btn-motion gfn-focus-ring inline-flex min-w-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--gfn-bg-subtle)] hover:text-[var(--gfn-ink)]" : "",
        variant === "secondary" ? "hover:bg-[var(--gfn-bg-panel-hover)]" : "",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GfnSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type GfnBadgeTone = "flame" | "sky" | "emerald" | "crimson" | "amber" | "neutral";

const BADGE_MAP: Record<GfnBadgeTone, { bg: string; color: string; border: string; dot: string }> =
  {
    flame: {
      bg: "var(--gfn-flame-soft)",
      color: "var(--gfn-flame-ink)",
      border: "rgba(244, 104, 0, 0.3)",
      dot: "var(--gfn-flame)",
    },
    sky: {
      bg: "var(--gfn-sky-soft)",
      color: "var(--gfn-sky-ink)",
      border: "rgba(87, 148, 242, 0.3)",
      dot: "var(--gfn-sky)",
    },
    emerald: {
      bg: "var(--gfn-emerald-soft)",
      color: "var(--gfn-emerald-ink)",
      border: "rgba(115, 191, 105, 0.32)",
      dot: "var(--gfn-emerald)",
    },
    crimson: {
      bg: "var(--gfn-crimson-soft)",
      color: "var(--gfn-crimson-ink)",
      border: "var(--gfn-border-danger)",
      dot: "var(--gfn-crimson)",
    },
    amber: {
      bg: "var(--gfn-amber-soft)",
      color: "var(--gfn-amber-ink)",
      border: "rgba(217, 119, 6, 0.32)",
      dot: "var(--gfn-amber)",
    },
    neutral: {
      bg: "var(--gfn-bg-subtle)",
      color: "var(--gfn-ink-secondary)",
      border: "var(--gfn-border)",
      dot: "var(--gfn-ink-muted)",
    },
  };

export function GfnBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: GfnBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderColor: t.border,
        borderRadius: "var(--gfn-radius-sm)",
        fontFamily: "var(--gfn-font-mono)",
      }}
      className="gfn-tabular inline-flex items-center gap-1.5 border px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "gfn-pulse-live" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function GfnPanel({
  title,
  subtitle,
  badge,
  actions,
  elevated = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--gfn-bg-panel)",
        borderColor: "var(--gfn-border)",
        borderRadius: "var(--gfn-radius-md)",
        boxShadow: elevated ? "var(--gfn-shadow-elevated)" : "var(--gfn-shadow-panel)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {title || badge || actions ? (
        <header
          style={{ borderColor: "var(--gfn-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2"
        >
          <div className="flex min-w-0 items-center gap-2">
            {title ? (
              <h2
                style={{ color: "var(--gfn-ink)" }}
                className="truncate text-[13px] font-semibold tracking-[-0.01em]"
              >
                {title}
              </h2>
            ) : null}
            {subtitle ? (
              <span
                style={{ color: "var(--gfn-ink-muted)", fontFamily: "var(--gfn-font-mono)" }}
                className="hidden truncate text-[11px] sm:inline"
              >
                {subtitle}
              </span>
            ) : null}
            {badge}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
        </header>
      ) : null}
      <div className={`min-w-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export interface GfnTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
}

export function GfnTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  className = "",
  ...props
}: GfnTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1">
      <label
        htmlFor={id}
        style={{ color: "var(--gfn-ink-secondary)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--gfn-bg-code)",
          borderColor: error ? "var(--gfn-crimson)" : "var(--gfn-border-strong)",
          borderRadius: "var(--gfn-radius-sm)",
          color: "var(--gfn-ink)",
          fontFamily: mono ? "var(--gfn-font-mono)" : "var(--gfn-font-sans)",
        }}
        className={`gfn-input-shell w-full border px-2.5 py-1.5 text-xs font-medium outline-none disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "gfn-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--gfn-crimson-ink)" }}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
        >
          <GfnIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--gfn-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function GfnSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--gfn-sky)" : "var(--gfn-bg-subtle)",
        borderColor: checked ? "var(--gfn-sky)" : "var(--gfn-border-strong)",
      }}
      className="gfn-focus-ring inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-100 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--gfn-ink-on-sky)" : "var(--gfn-ink-muted)",
        }}
        className={`block h-3.5 w-3.5 rounded-full transition-transform duration-100 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/**
 * Semi-circle SVG threshold gauge (Emerald -> Flame/Amber -> Crimson outer band).
 */
export function GfnThresholdGauge({
  value,
  max = 100,
  warnAt = 65,
  critAt = 85,
  unit = "%",
  label,
  sublabel,
}: {
  value: number;
  max?: number;
  warnAt?: number;
  critAt?: number;
  unit?: string;
  label: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = max > 0 ? clamped / max : 0;
  const rInner = 46;
  const arcLen = Math.PI * rInner;
  const dashOffset = arcLen * (1 - pct);

  const activeColor =
    clamped >= critAt
      ? "var(--gfn-crimson)"
      : clamped >= warnAt
        ? "var(--gfn-flame)"
        : "var(--gfn-emerald)";

  const activeInk =
    clamped >= critAt
      ? "var(--gfn-crimson-ink)"
      : clamped >= warnAt
        ? "var(--gfn-flame-ink)"
        : "var(--gfn-emerald-ink)";

  return (
    <div className="flex min-w-0 flex-col items-center justify-center">
      <svg
        viewBox="0 0 140 84"
        className="w-full max-w-[168px]"
        role="img"
        aria-label={`${label}: ${clamped}${unit}`}
      >
        {/* Outer threshold indicator band (Emerald / Flame / Crimson) */}
        <path
          d="M 12 72 A 58 58 0 0 1 95 20"
          fill="none"
          stroke="var(--gfn-emerald)"
          strokeWidth="3"
        />
        <path
          d="M 95 20 A 58 58 0 0 1 118 39"
          fill="none"
          stroke="var(--gfn-flame)"
          strokeWidth="3"
        />
        <path
          d="M 118 39 A 58 58 0 0 1 128 72"
          fill="none"
          stroke="var(--gfn-crimson)"
          strokeWidth="3"
        />

        {/* Inner track */}
        <path
          d="M 24 72 A 46 46 0 0 1 116 72"
          fill="none"
          stroke="var(--gfn-gauge-track)"
          strokeWidth="10"
          strokeLinecap="butt"
        />
        {/* Active value arc */}
        <path
          d="M 24 72 A 46 46 0 0 1 116 72"
          fill="none"
          stroke={activeColor}
          strokeWidth="10"
          strokeLinecap="butt"
          strokeDasharray={arcLen}
          strokeDashoffset={dashOffset}
          className="gfn-gauge-arc"
        />

        {/* Center tabular readout */}
        <text
          x="70"
          y="63"
          textAnchor="middle"
          fill={activeInk}
          fontSize="20"
          fontWeight="700"
          style={{ fontFamily: "var(--gfn-font-mono)", fontVariantNumeric: "tabular-nums" }}
        >
          {Number.isInteger(clamped) ? clamped : clamped.toFixed(1)}
          {unit}
        </text>
        <text
          x="70"
          y="78"
          textAnchor="middle"
          fill="var(--gfn-ink-muted)"
          fontSize="9"
          fontWeight="600"
          style={{ fontFamily: "var(--gfn-font-mono)" }}
        >
          0 — {max}
          {unit}
        </text>
      </svg>
      <div className="mt-0.5 text-center">
        <div style={{ color: "var(--gfn-ink)" }} className="text-xs font-semibold">
          {label}
        </div>
        {sublabel ? (
          <div
            style={{ color: "var(--gfn-ink-muted)", fontFamily: "var(--gfn-font-mono)" }}
            className="text-[10px]"
          >
            {sublabel}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export interface GfnTimeSeriesSeries {
  id: string;
  label: string;
  colorVar: string;
  values: number[];
  unit?: string;
}

/**
 * Interactive multi-series SVG time-series panel with series isolation & point scrubbing.
 */
export function GfnTimeSeriesSvg({
  series,
  timestamps,
  maxY,
  unit = "",
  thresholdY,
  thresholdLabel,
  height = 160,
}: {
  series: GfnTimeSeriesSeries[];
  timestamps: string[];
  maxY: number;
  unit?: string;
  thresholdY?: number;
  thresholdLabel?: string;
  height?: number;
}) {
  const [hiddenIds, setHiddenIds] = React.useState<string[]>([]);
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const count = Math.max(2, timestamps.length);
  const padL = 34;
  const padR = 10;
  const padT = 10;
  const padB = 22;
  const width = 560;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getX = (i: number) => padL + (i / (count - 1)) * plotW;
  const getY = (val: number) => padT + plotH - (Math.max(0, Math.min(maxY, val)) / maxY) * plotH;

  const visibleSeries = series.filter((s) => !hiddenIds.includes(s.id));

  const toggleSeries = (id: string) => {
    setHiddenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const yTicks = [0, 0.5, 1];
  const inspectIdx = activeIdx ?? count - 1;

  return (
    <div className="min-w-0 space-y-2.5">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[300px]"
          role="img"
          aria-label="Multi-series telemetry chart"
        >
          {/* Horizontal grid axes & Y-axis ticks */}
          {yTicks.map((ratio) => {
            const val = Math.round(maxY * ratio);
            const y = padT + plotH * (1 - ratio);
            return (
              <g key={ratio}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="var(--gfn-grid-line)"
                  strokeWidth="1"
                />
                <text
                  x={padL - 5}
                  y={y + 3}
                  textAnchor="end"
                  fill="var(--gfn-ink-muted)"
                  fontSize="9"
                  style={{ fontFamily: "var(--gfn-font-mono)" }}
                >
                  {val}
                  {unit}
                </text>
              </g>
            );
          })}

          {/* Optional alert threshold dashed line */}
          {thresholdY !== undefined ? (
            <g>
              <line
                x1={padL}
                y1={getY(thresholdY)}
                x2={width - padR}
                y2={getY(thresholdY)}
                stroke="var(--gfn-crimson)"
                strokeDasharray="4 3"
                strokeWidth="1.1"
                strokeOpacity="0.8"
              />
              {thresholdLabel ? (
                <text
                  x={width - padR - 2}
                  y={getY(thresholdY) - 4}
                  textAnchor="end"
                  fill="var(--gfn-crimson-ink)"
                  fontSize="9"
                  fontWeight="600"
                  style={{ fontFamily: "var(--gfn-font-mono)" }}
                >
                  {thresholdLabel}
                </text>
              ) : null}
            </g>
          ) : null}

          {/* Data series translucent area + crisp 1.75px polyline */}
          {visibleSeries.map((s) => {
            const pts = s.values.map((v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`);
            const areaD = `M ${getX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts
              .map((p) => p.replace(",", " "))
              .join(
                " L "
              )} L ${getX(s.values.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;
            return (
              <g key={s.id}>
                <path d={areaD} fill={`var(${s.colorVar})`} fillOpacity="0.09" />
                <polyline
                  fill="none"
                  stroke={`var(${s.colorVar})`}
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                  points={pts.join(" ")}
                />
                {s.values[inspectIdx] !== undefined ? (
                  <circle
                    cx={getX(inspectIdx)}
                    cy={getY(s.values[inspectIdx])}
                    r="3.2"
                    fill={`var(${s.colorVar})`}
                    stroke="var(--gfn-bg-panel)"
                    strokeWidth="1.4"
                  />
                ) : null}
              </g>
            );
          })}

          {/* Vertical inspection guideline */}
          <line
            x1={getX(inspectIdx)}
            y1={padT}
            x2={getX(inspectIdx)}
            y2={padT + plotH}
            stroke="var(--gfn-border-strong)"
            strokeDasharray="2 2"
            strokeWidth="1"
          />

          {/* Interactive hover/click scrubber columns */}
          {timestamps.map((ts, i) => {
            const xCenter = getX(i);
            const sliceW = plotW / count;
            return (
              <g key={ts}>
                <rect
                  x={xCenter - sliceW / 2}
                  y={padT}
                  width={sliceW}
                  height={plotH}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                />
                {i === 0 || i === Math.floor(count / 2) || i === count - 1 ? (
                  <text
                    x={xCenter}
                    y={height - 6}
                    textAnchor={i === 0 ? "start" : i === count - 1 ? "end" : "middle"}
                    fill="var(--gfn-ink-muted)"
                    fontSize="9"
                    style={{ fontFamily: "var(--gfn-font-mono)" }}
                  >
                    {ts}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clickable series legend bar */}
      <div
        style={{ borderColor: "var(--gfn-border)" }}
        className="flex flex-wrap items-center justify-between gap-2 border-t pt-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {series.map((s) => {
            const hidden = hiddenIds.includes(s.id);
            const val = s.values[inspectIdx] ?? 0;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                aria-pressed={!hidden}
                style={{
                  backgroundColor: hidden ? "transparent" : "var(--gfn-bg-subtle)",
                  borderColor: hidden ? "var(--gfn-border)" : "var(--gfn-border-strong)",
                  borderRadius: "var(--gfn-radius-sm)",
                  color: hidden ? "var(--gfn-ink-muted)" : "var(--gfn-ink)",
                }}
                className="gfn-btn-motion gfn-focus-ring gfn-tabular inline-flex cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium"
              >
                <span
                  style={{
                    backgroundColor: `var(${s.colorVar})`,
                    opacity: hidden ? 0.3 : 1,
                  }}
                  className="h-1.5 w-3 shrink-0 rounded-[1px]"
                />
                <span className={hidden ? "line-through" : ""}>{s.label}</span>
                <span
                  style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-ink-secondary)" }}
                  className="font-semibold"
                >
                  {val}
                  {s.unit ?? unit}
                </span>
              </button>
            );
          })}
        </div>
        <span
          style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-ink-muted)" }}
          className="gfn-tabular text-[11px]"
        >
          @ {timestamps[inspectIdx]}
        </span>
      </div>
    </div>
  );
}

const DEMO_SERIES: GfnTimeSeriesSeries[] = [
  {
    id: "p99",
    label: "p99 latency",
    colorVar: "--gfn-flame",
    values: [42, 48, 51, 64, 88, 76, 58, 53],
    unit: "ms",
  },
  {
    id: "p95",
    label: "p95 latency",
    colorVar: "--gfn-sky",
    values: [26, 29, 31, 38, 52, 44, 34, 31],
    unit: "ms",
  },
  {
    id: "p50",
    label: "p50 baseline",
    colorVar: "--gfn-emerald",
    values: [14, 15, 16, 18, 21, 19, 16, 15],
    unit: "ms",
  },
];

const DEMO_TS = ["14:00", "14:05", "14:10", "14:15", "14:20", "14:25", "14:30", "14:35"];

export default function GrafanaPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [gaugeVal, setGaugeVal] = React.useState(76);
  const [queryLoading, setQueryLoading] = React.useState(false);
  const [liveRefresh, setLiveRefresh] = React.useState(true);
  const [scrapeUrl, setScrapeUrl] = React.useState("http://prom-eu-1:9090");

  const urlInvalid =
    scrapeUrl.trim().length > 0 && !/^https:\/\/[a-z0-9.-]+/i.test(scrapeUrl.trim());

  const runProbe = () => {
    setQueryLoading(true);
    window.setTimeout(() => setQueryLoading(false), 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gfn-bg-canvas)",
        color: "var(--gfn-ink)",
        fontFamily: "var(--gfn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header Bar */}
        <GfnPanel bodyClassName="p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <SignalBoardMark className="h-6 w-6" />
                <GfnBadge tone="flame" dot>
                  SignalBoard Ops · TN-BRAND-089
                </GfnBadge>
                <GfnBadge tone="emerald" dot pulse={liveRefresh}>
                  {liveRefresh
                    ? isZh
                      ? "采集 5s 实时流"
                      : "LIVE 5s STREAM"
                    : isZh
                      ? "已暂停"
                      : "PAUSED"}
                </GfnBadge>
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em] sm:text-xl">
                {isZh
                  ? "Grafana 可观测原语实验室 — 深石墨画布、半圆阈值表与七态边界"
                  : "Grafana Observability Primitives Lab — Graphite Panels, Gauges & 7-State Controls"}
              </h1>
              <p style={{ color: "var(--gfn-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "锐利 2px–4px 遥测面板、火焰橙 (#ff9830 / 亮色 AA #c24d00) 与天蓝/翡翠/深红四色谱，适配暗色默认与亮色双极。"
                  : "Sharp 2px–4px telemetry panels, Flame Orange (#ff9830 / AA light #c24d00) with Sky, Emerald, and Crimson series tokens across Dark and Light polarities."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span style={{ color: "var(--gfn-ink-secondary)" }} className="text-xs font-medium">
                {isZh ? "自动刷新" : "Auto-refresh"}
              </span>
              <GfnSwitch
                checked={liveRefresh}
                onChange={setLiveRefresh}
                ariaLabel={isZh ? "切换自动刷新" : "Toggle auto-refresh"}
              />
            </div>
          </div>
        </GfnPanel>

        {/* Row 1: Buttons, Badges, and Interactive Threshold Gauge */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GfnPanel
            title={isZh ? "1. 遥测操作按钮与七态边界" : "1. Telemetry Buttons & 7-State Boundaries"}
            badge={<GfnBadge tone="sky">2px Radius</GfnBadge>}
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <GfnButton variant="primary" loading={queryLoading} onClick={runProbe}>
                <GfnIcon icon={Play} size="xs" />
                <span>{isZh ? "执行 PromQL" : "Run query"}</span>
              </GfnButton>
              <GfnButton variant="flame">
                <GfnIcon icon={Zap} size="xs" />
                <span>{isZh ? "创建告警规则" : "New alert rule"}</span>
              </GfnButton>
              <GfnButton variant="secondary">
                <GfnIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "刷新大盘" : "Refresh"}</span>
              </GfnButton>
              <GfnButton variant="ghost">
                <GfnIcon icon={Terminal} size="xs" />
                <span>{isZh ? "检视指标" : "Inspect"}</span>
              </GfnButton>
              <GfnButton variant="danger" size="sm">
                <GfnIcon icon={BellRing} size="xs" />
                <span>{isZh ? "静默告警" : "Silence"}</span>
              </GfnButton>
              <GfnButton variant="secondary" size="sm" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </GfnButton>
            </div>

            <div
              style={{ borderColor: "var(--gfn-border)" }}
              className="flex flex-wrap items-center gap-1.5 border-t pt-3"
            >
              <GfnBadge tone="emerald" dot>
                {isZh ? "正常 Normal" : "Normal"}
              </GfnBadge>
              <GfnBadge tone="amber" dot>
                {isZh ? "待触发 Pending" : "Pending"}
              </GfnBadge>
              <GfnBadge tone="crimson" dot pulse>
                {isZh ? "告警中 Firing" : "Firing"}
              </GfnBadge>
              <GfnBadge tone="flame">PromQL v2</GfnBadge>
              <GfnBadge tone="sky">Prometheus</GfnBadge>
              <GfnBadge tone="neutral">15s scrape</GfnBadge>
            </div>

            {/* Inline error & skeleton boundary */}
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <GfnTextField
                id="gfn-demo-url"
                mono
                label={
                  isZh
                    ? "Prometheus 抓取端点（实时校验）"
                    : "Prometheus Scrape Endpoint (Live Validation)"
                }
                value={scrapeUrl}
                onChange={(e) => setScrapeUrl(e.target.value)}
                hint={isZh ? "须以 https:// 开头" : "Must begin with https://"}
                error={
                  urlInvalid
                    ? isZh
                      ? "端点必须启用 HTTPS 加密（例如 https://prom-eu-1.internal）。"
                      : "Endpoint must use HTTPS (e.g. https://prom-eu-1.internal)."
                    : null
                }
              />
              <div
                style={{
                  backgroundColor: "var(--gfn-bg-code)",
                  borderColor: "var(--gfn-border)",
                  borderRadius: "var(--gfn-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span style={{ color: "var(--gfn-ink-secondary)" }}>
                    {isZh ? "骨架屏占位 (GfnSkeleton)" : "Panel Loading Skeleton"}
                  </span>
                  <GfnSpinner size={12} />
                </div>
                <GfnSkeleton className="h-2.5 w-3/4" />
                <GfnSkeleton className="h-2.5 w-full" />
                <GfnSkeleton className="h-2.5 w-1/2" />
              </div>
            </div>
          </GfnPanel>

          {/* Interactive Threshold Gauge Lab */}
          <GfnPanel
            title={isZh ? "2. 半圆阈值仪表盘" : "2. Semi-Circle Threshold Gauge"}
            badge={
              <GfnBadge tone={gaugeVal >= 85 ? "crimson" : gaugeVal >= 65 ? "flame" : "emerald"}>
                {gaugeVal}%
              </GfnBadge>
            }
            className="lg:col-span-5"
            bodyClassName="flex flex-col justify-between space-y-4 p-4"
          >
            <GfnThresholdGauge
              value={gaugeVal}
              warnAt={65}
              critAt={85}
              unit="%"
              label={isZh ? "集群 CPU 饱和度" : "Cluster CPU Saturation"}
              sublabel="warn >= 65% · crit >= 85%"
            />
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: "var(--gfn-ink-muted)" }}>
                  {isZh ? "拖动模拟阈值越界" : "Scrub value across thresholds"}
                </span>
                <div className="flex gap-1">
                  {[38, 76, 92].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setGaugeVal(preset)}
                      style={{
                        backgroundColor:
                          gaugeVal === preset ? "var(--gfn-sky-soft)" : "var(--gfn-bg-subtle)",
                        color:
                          gaugeVal === preset ? "var(--gfn-sky-ink)" : "var(--gfn-ink-secondary)",
                        borderColor: "var(--gfn-border)",
                        borderRadius: "var(--gfn-radius-sm)",
                        fontFamily: "var(--gfn-font-mono)",
                      }}
                      className="gfn-focus-ring cursor-pointer border px-1.5 py-0.5 text-[10px] font-semibold"
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={gaugeVal}
                aria-label={isZh ? "调整阈值模拟值" : "Adjust simulated gauge value"}
                onChange={(e) => setGaugeVal(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#ff9830]"
              />
            </div>
          </GfnPanel>
        </div>

        {/* Row 2: Multi-Series Time-Series SVG + Palette Swatches */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GfnPanel
            title={
              isZh
                ? "3. 多序列 SVG 时序图（点击图例隔离）"
                : "3. Multi-Series Time-Series SVG (Click Legend to Isolate)"
            }
            subtitle="histogram_quantile(0.99, rate(http_duration_bucket[5m]))"
            actions={
              <GfnBadge tone="crimson" dot>
                SLO &lt; 80ms
              </GfnBadge>
            }
            className="lg:col-span-8"
          >
            <GfnTimeSeriesSvg
              series={DEMO_SERIES}
              timestamps={DEMO_TS}
              maxY={100}
              unit="ms"
              thresholdY={80}
              thresholdLabel="SLO 80ms"
              height={155}
            />
          </GfnPanel>

          <GfnPanel
            title={isZh ? "4. 遥测色谱与图标刻度" : "4. Telemetry Spectrum & Icon Scale"}
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Flame", varName: "--gfn-flame", hex: "#ff9830 / #c24d00" },
                { name: "Sky", varName: "--gfn-sky", hex: "#5794f2 / #3274d9" },
                { name: "Emerald", varName: "--gfn-emerald", hex: "#73bf69 / #37872d" },
                { name: "Crimson", varName: "--gfn-crimson", hex: "#f2495c / #c4162a" },
              ].map((sw) => (
                <div
                  key={sw.name}
                  style={{
                    backgroundColor: "var(--gfn-bg-code)",
                    borderColor: "var(--gfn-border)",
                    borderRadius: "var(--gfn-radius-sm)",
                  }}
                  className="flex items-center gap-2 border p-2"
                >
                  <span
                    style={{ backgroundColor: `var(${sw.varName})` }}
                    className="h-6 w-2 shrink-0 rounded-[1px]"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">{sw.name}</div>
                    <div
                      style={{ color: "var(--gfn-ink-muted)", fontFamily: "var(--gfn-font-mono)" }}
                      className="truncate text-[10px]"
                    >
                      {sw.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                backgroundColor: "var(--gfn-bg-code)",
                borderColor: "var(--gfn-border)",
                borderRadius: "var(--gfn-radius-sm)",
              }}
              className="flex items-center justify-between border px-3 py-2"
            >
              <div className="flex items-center gap-2.5">
                <GfnIcon icon={Activity} size="xs" />
                <GfnIcon icon={Gauge} size="sm" />
                <GfnIcon icon={Cpu} size="md" />
                <GfnIcon icon={RotateCcw} size="lg" />
              </div>
              <span
                style={{ color: "var(--gfn-ink-muted)", fontFamily: "var(--gfn-font-mono)" }}
                className="text-[10px]"
              >
                1.75px · 2px–4px
              </span>
            </div>
          </GfnPanel>
        </div>
      </div>
    </div>
  );
}
