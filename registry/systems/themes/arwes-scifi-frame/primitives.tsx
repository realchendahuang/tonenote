import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Play,
  Radar,
  Radio,
  RotateCcw,
  Shield,
  Sliders,
} from "lucide-react";
import * as React from "react";

export type ArwLocale = "zh" | "en";
export type ArwFrameVariant = "octa" | "kranox" | "nefrex" | "lines" | "underline";
export type ArwTone = "cyan" | "amber" | "nominal" | "alert";

/**
 * Clean-room octagonal orbital reticle emblem (Helios Arwes Deck).
 */
export function ArwDeckEmblem({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon
        points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7"
        stroke="var(--arw-border)"
        strokeWidth="1.6"
      />
      <polygon
        points="9,6.5 15,6.5 17.5,9 17.5,15 15,17.5 9,17.5 6.5,15 6.5,9"
        stroke="var(--arw-amber)"
        strokeWidth="1.4"
      />
      <rect x="10.5" y="10.5" width="3" height="3" fill="var(--arw-cyan)" />
    </svg>
  );
}

export type ArwIconSize = "xs" | "sm" | "md" | "lg";

const ARW_ICON_SPEC: Record<ArwIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function ArwIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ArwIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ARW_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Illuminated Parametric SVG Sci-Fi Frame (Octa, Kranox, Nefrex, Lines, Underline)
 * with crisp 45-degree chamfered SVG polygons and glowing corner anchor nodes.
 */
export function ArwFrame({
  variant = "octa",
  tone = "cyan",
  title,
  tag,
  elevated = false,
  pulse = false,
  children,
  className = "",
}: {
  variant?: ArwFrameVariant;
  tone?: "cyan" | "amber";
  title?: string;
  tag?: string;
  elevated?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const strokeMain = tone === "amber" ? "var(--arw-amber)" : "var(--arw-border)";
  const strokeAccent = tone === "amber" ? "var(--arw-border)" : "var(--arw-amber)";
  const glowColor = tone === "amber" ? "var(--arw-amber-glow)" : "var(--arw-cyan-glow)";
  const clipCls =
    variant === "octa"
      ? "arw-clip-octa"
      : variant === "kranox"
        ? "arw-clip-kranox"
        : variant === "underline"
          ? "arw-clip-underline"
          : "";

  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--arw-bg-elevated)" : "var(--arw-bg-surface)",
        boxShadow: pulse ? `inset 0 0 18px -6px ${glowColor}` : undefined,
      }}
      className={`arw-frame-energize relative min-w-0 ${clipCls} ${className}`}
    >
      {/* Illuminated Parametric SVG Border Overlay */}
      <svg
        viewBox="0 0 200 120"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${pulse ? "arw-border-pulse" : ""}`}
      >
        {variant === "octa" ? (
          <>
            <polygon
              points="10,1 190,1 199,10 199,110 190,119 10,119 1,110 1,10"
              stroke={strokeMain}
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,26 1,10 10,1 28,1"
              stroke={strokeMain}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="172,119 190,119 199,110 199,94"
              stroke={strokeAccent}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="187" y="4" width="3" height="3" fill={strokeMain} />
            <rect x="10" y="113" width="3" height="3" fill={strokeAccent} />
          </>
        ) : null}

        {variant === "kranox" ? (
          <>
            <polygon
              points="14,1 199,1 199,106 186,119 1,119 1,14"
              stroke={strokeMain}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,36 1,14 14,1 48,1"
              stroke={strokeMain}
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="152,119 186,119 199,106 199,84"
              stroke={strokeAccent}
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="193" y="4" width="3" height="3" fill={strokeMain} />
            <rect x="4" y="113" width="3" height="3" fill={strokeAccent} />
          </>
        ) : null}

        {variant === "nefrex" ? (
          <>
            <rect
              x="1"
              y="1"
              width="198"
              height="118"
              stroke="var(--arw-border-subtle)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,24 1,1 44,1"
              stroke={strokeMain}
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="156,1 199,1 199,24"
              stroke={strokeAccent}
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,96 1,119 44,119"
              stroke={strokeAccent}
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="156,119 199,119 199,96"
              stroke={strokeMain}
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="4" y="4" width="2.5" height="2.5" fill={strokeMain} />
            <rect x="193.5" y="113.5" width="2.5" height="2.5" fill={strokeMain} />
          </>
        ) : null}

        {variant === "lines" ? (
          <>
            <line
              x1="0"
              y1="1"
              x2="200"
              y2="1"
              stroke={strokeMain}
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="119"
              x2="200"
              y2="119"
              stroke={strokeMain}
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1"
              y1="1"
              x2="1"
              y2="20"
              stroke={strokeAccent}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="199"
              y1="100"
              x2="199"
              y2="119"
              stroke={strokeAccent}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}

        {variant === "underline" ? (
          <>
            <polyline
              points="1,1 199,1 199,106 186,119 1,119 1,1"
              stroke="var(--arw-border-subtle)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,119 186,119 199,106"
              stroke={strokeMain}
              strokeWidth="2.8"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1"
              y1="119"
              x2="44"
              y2="119"
              stroke={strokeAccent}
              strokeWidth="3.6"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="193" y="4" width="3" height="3" fill={strokeMain} />
          </>
        ) : null}
      </svg>

      {/* Frame Content */}
      <div className="relative z-10 min-w-0 p-4 sm:p-5">
        {title || tag ? (
          <div
            style={{ borderColor: "var(--arw-border-subtle)" }}
            className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b pb-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                style={{ backgroundColor: strokeMain }}
                className="h-2 w-2 shrink-0"
                aria-hidden="true"
              />
              <span className="arw-mono truncate text-xs font-bold tracking-[0.08em] uppercase text-[var(--arw-ink)]">
                {title}
              </span>
            </div>
            {tag ? (
              <span
                style={{
                  color: tone === "amber" ? "var(--arw-amber-text)" : "var(--arw-cyan-text)",
                }}
                className="arw-mono shrink-0 text-[10.5px] font-semibold tracking-[0.1em] uppercase"
              >
                {tag}
              </span>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export interface ArwRadarBlip {
  id: string;
  label: string;
  x: number;
  y: number;
  tone?: "cyan" | "amber" | "nominal";
}

/**
 * Illuminated Orbital Radar & Vector Trajectory SVG Display.
 */
export function ArwRadarDisplay({
  tone = "cyan",
  scanning = true,
  activeId,
  blips = [
    { id: "SEC-04", label: "L1", x: 144, y: 58, tone: "cyan" },
    { id: "SEC-07", label: "SP", x: 64, y: 132, tone: "amber" },
    { id: "SEC-11", label: "PQ", x: 140, y: 142, tone: "nominal" },
  ],
  onSelectBlip,
  caption = "ORBITAL VECTOR RADAR // 360°",
  className = "",
}: {
  tone?: "cyan" | "amber";
  scanning?: boolean;
  activeId?: string;
  blips?: ArwRadarBlip[];
  onSelectBlip?: (id: string) => void;
  caption?: string;
  className?: string;
}) {
  const beamColor = tone === "amber" ? "var(--arw-amber)" : "var(--arw-cyan)";
  const activeBlip = blips.find((b) => b.id === activeId) ?? blips[0];

  return (
    <div
      style={{
        borderColor: "var(--arw-border-subtle)",
        backgroundColor: "var(--arw-bg-sunken)",
      }}
      className={`relative border p-3 ${className}`}
    >
      <div className="arw-mono mb-2 flex items-center justify-between gap-2 text-[10px] tracking-[0.08em] text-[var(--arw-ink-muted)]">
        <span className="truncate text-[var(--arw-cyan-text)]">{caption}</span>
        <span className="shrink-0 text-[var(--arw-amber-text)]">
          LOCK: {activeBlip ? activeBlip.id : "SCAN"}
        </span>
      </div>

      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="mx-auto h-48 w-48 max-w-full sm:h-52 sm:w-52"
        role="img"
        aria-label={caption}
      >
        {/* Concentric Azimuth Rings */}
        <circle cx="100" cy="100" r="88" stroke="var(--arw-border-subtle)" strokeWidth="1.2" />
        <circle
          cx="100"
          cy="100"
          r="62"
          stroke={beamColor}
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="100" cy="100" r="34" stroke="var(--arw-border-subtle)" strokeWidth="1" />

        {/* Crosshair Axes & 45-deg Diagonals */}
        <line
          x1="100"
          y1="8"
          x2="100"
          y2="192"
          stroke="var(--arw-border-subtle)"
          strokeWidth="0.9"
        />
        <line
          x1="8"
          y1="100"
          x2="192"
          y2="100"
          stroke="var(--arw-border-subtle)"
          strokeWidth="0.9"
        />
        <line
          x1="36"
          y1="36"
          x2="164"
          y2="164"
          stroke="var(--arw-border-subtle)"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
        <line
          x1="164"
          y1="36"
          x2="36"
          y2="164"
          stroke="var(--arw-border-subtle)"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />

        {/* Orbital Transfer Arc */}
        <path
          d="M 42 146 Q 94 42 158 56"
          stroke="var(--arw-nominal)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Rotating Radar Sweep Wedge */}
        <g className={scanning ? "arw-radar-sweep" : ""}>
          <path
            d="M 100 100 L 164 40 A 86 86 0 0 1 186 100 Z"
            fill={beamColor}
            fillOpacity="0.14"
          />
          <line x1="100" y1="100" x2="164" y2="40" stroke={beamColor} strokeWidth="1.6" />
        </g>

        {/* Active Target Lock Line */}
        {activeBlip ? (
          <line
            x1="100"
            y1="100"
            x2={activeBlip.x}
            y2={activeBlip.y}
            stroke="var(--arw-amber)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        ) : null}

        {/* Interactive Sector Blips */}
        {blips.map((b) => {
          const isSelected = activeBlip?.id === b.id;
          const color =
            b.tone === "amber"
              ? "var(--arw-amber)"
              : b.tone === "nominal"
                ? "var(--arw-nominal)"
                : "var(--arw-cyan)";
          return (
            <g
              key={b.id}
              onClick={() => onSelectBlip?.(b.id)}
              style={{ cursor: onSelectBlip ? "pointer" : "default" }}
            >
              {isSelected ? (
                <polygon
                  points={`${b.x},${b.y - 10} ${b.x + 10},${b.y} ${b.x},${b.y + 10} ${b.x - 10},${b.y}`}
                  stroke="var(--arw-amber)"
                  strokeWidth="1.2"
                />
              ) : null}
              <circle cx={b.x} cy={b.y} r={isSelected ? 4.5 : 3.5} fill={color} />
              <text
                x={b.x + 8}
                y={b.y - 6}
                fill="var(--arw-ink)"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {b.label}
              </text>
            </g>
          );
        })}

        {/* Center Command Core */}
        <polygon
          points="100,93 107,100 100,107 93,100"
          stroke={beamColor}
          strokeWidth="1.3"
          fill="var(--arw-bg-elevated)"
        />
      </svg>
    </div>
  );
}

/**
 * Chamfered Sci-Fi Command Button (7-State Boundary Ready).
 */
export interface ArwButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cyan" | "amber" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function ArwButton({
  variant = "cyan",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ArwButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-[11px]" : "h-9 px-4 text-xs";
  const variantCls =
    variant === "amber"
      ? "arw-btn-amber arw-clip-btn font-bold tracking-[0.06em] uppercase"
      : variant === "ghost"
        ? "border border-[var(--arw-border-subtle)] bg-transparent text-[var(--arw-ink-secondary)] hover:border-[var(--arw-border)] hover:text-[var(--arw-ink)]"
        : "arw-btn arw-clip-btn font-bold tracking-[0.06em] uppercase";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "arw-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls,
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="arw-border-pulse inline-block h-2 w-2 bg-current" />
      ) : null}
      {children}
    </button>
  );
}

/**
 * 7-State Sci-Fi Telemetry Input (Default / Focus / Valid / Error / Disabled / Mono).
 */
export interface ArwInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  validMessage?: string;
  mono?: boolean;
}

export function ArwInput({
  id,
  label,
  error,
  hint,
  validMessage,
  mono = false,
  className = "",
  ...props
}: ArwInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const borderColor = error
    ? "var(--arw-alert)"
    : validMessage
      ? "var(--arw-nominal)"
      : "var(--arw-border-subtle)";

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="arw-mono mb-1 block text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--arw-cyan-text)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint || validMessage ? hintId : undefined}
        style={{
          borderColor,
          backgroundColor: "var(--arw-bg-sunken)",
          color: "var(--arw-ink)",
        }}
        className={[
          "h-9 w-full border px-3 text-sm placeholder:text-[var(--arw-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--arw-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "arw-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--arw-alert-text)]"
        >
          <ArwIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : validMessage ? (
        <p
          id={hintId}
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--arw-nominal-text)]"
        >
          <ArwIcon icon={CheckCircle2} size="xs" className="mt-0.5" />
          <span>{validMessage}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--arw-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Chamfered Telemetry Badge (WCAG AA Verified across Light & Dark).
 */
export function ArwBadge({
  children,
  tone = "cyan",
  className = "",
}: {
  children: React.ReactNode;
  tone?: ArwTone;
  className?: string;
}) {
  const styles: Record<ArwTone, React.CSSProperties> = {
    cyan: {
      borderColor: "var(--arw-border)",
      backgroundColor: "var(--arw-cyan-soft)",
      color: "var(--arw-cyan-text)",
    },
    amber: {
      borderColor: "var(--arw-amber)",
      backgroundColor: "var(--arw-amber-soft)",
      color: "var(--arw-amber-text)",
    },
    nominal: {
      borderColor: "var(--arw-nominal)",
      backgroundColor: "var(--arw-nominal-soft)",
      color: "var(--arw-nominal-text)",
    },
    alert: {
      borderColor: "var(--arw-alert)",
      backgroundColor: "var(--arw-alert-soft)",
      color: "var(--arw-alert-text)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`arw-mono arw-clip-btn inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.06em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Telemetry Vector Progress Gauge with Optional Scan Sweep.
 */
export function ArwGauge({
  value = 74,
  tone = "cyan",
  label,
  scanning = true,
  className = "",
}: {
  value?: number;
  tone?: "cyan" | "amber" | "nominal";
  label?: string;
  scanning?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillVar =
    tone === "amber"
      ? "var(--arw-amber)"
      : tone === "nominal"
        ? "var(--arw-nominal)"
        : "var(--arw-cyan)";
  const textVar =
    tone === "amber"
      ? "var(--arw-amber-text)"
      : tone === "nominal"
        ? "var(--arw-nominal-text)"
        : "var(--arw-cyan-text)";

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="arw-mono text-[11px] uppercase tracking-[0.05em] text-[var(--arw-ink-secondary)]">
            {label}
          </span>
          <span style={{ color: textVar }} className="arw-mono text-[11px] font-bold">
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
          borderColor: "var(--arw-border-subtle)",
          backgroundColor: "var(--arw-bg-sunken)",
        }}
        className="relative h-3.5 w-full overflow-hidden border p-[2px]"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: fillVar,
            transition: "width var(--arw-dur-energize) var(--arw-ease-beam)",
          }}
          className="relative h-full overflow-hidden"
        >
          {scanning && clamped > 0 ? (
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
              }}
              className="arw-scan-sweep absolute inset-y-0 left-0 w-14"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Chamfered Command Tab Switcher.
 */
export function ArwTabs<T extends string>({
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
      style={{ borderColor: "var(--arw-border-subtle)" }}
      className={`flex max-w-full flex-wrap items-center gap-1.5 border-b pb-2 ${className}`}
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
              borderColor: active ? "var(--arw-border)" : "var(--arw-border-subtle)",
              backgroundColor: active ? "var(--arw-cyan)" : "var(--arw-bg-surface)",
              color: active ? "var(--arw-on-cyan)" : "var(--arw-ink-secondary)",
            }}
            className="arw-mono arw-clip-btn inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[11px] font-bold tracking-[0.06em] uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]"
          >
            {opt.icon ? <ArwIcon icon={opt.icon} size="xs" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Angular Hardware Switch Control.
 */
export function ArwToggle({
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
        borderColor: checked ? "var(--arw-border)" : "var(--arw-border-subtle)",
        backgroundColor: checked ? "var(--arw-cyan-soft)" : "var(--arw-bg-sunken)",
      }}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--arw-cyan)" : "var(--arw-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--arw-dur-snap) var(--arw-ease-beam)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

const FRAME_SPECS: Array<{
  id: ArwFrameVariant;
  name: string;
  zh: string;
  en: string;
}> = [
  { id: "octa", name: "OCTA", zh: "四隅 45° 八角切角", en: "4-corner 45° octagon" },
  { id: "kranox", name: "KRANOX", zh: "对角 20px 重型双翼", en: "Heavy diagonal aerospace wing" },
  { id: "nefrex", name: "NEFREX", zh: "四角光学括号锚点", en: "Open-flank corner brackets" },
  { id: "lines", name: "LINES", zh: "上下能量导轨封端", en: "Horizontal rail with endcaps" },
  {
    id: "underline",
    name: "UNDERLINE",
    zh: "底部发光切斜基线",
    en: "Illuminated diagonal baseline",
  },
];

/**
 * Full Interactive Primitives Lab for Arwes Sci-Fi Frame (TN-THEME-060).
 */
export function ArwesSciFiFramePrimitivesDemo({ locale = "zh" }: { locale?: ArwLocale } = {}) {
  const isZh = locale === "zh";
  const [frameVariant, setFrameVariant] = React.useState<ArwFrameVariant>("kranox");
  const [opticsChannel, setOpticsChannel] = React.useState<"cyan" | "amber">("cyan");
  const [activeTab, setActiveTab] = React.useState<"frames" | "radar" | "controls" | "motion">(
    "frames"
  );
  const [pulseOn, setPulseOn] = React.useState(false);
  const [vectorPct, setVectorPct] = React.useState(82);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [callsign, setCallsign] = React.useState("HELIOS-04");
  const [radarTarget, setRadarTarget] = React.useState("SEC-04");
  const [animatorStage, setAnimatorStage] = React.useState<number>(4);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--arw-bg",
      label: isZh ? "深渊青黑 / 轨道蓝图" : "Abyssal Void / Blueprint",
      hex: "#EDF6F8 / #021114",
      note: isZh ? "点阵遥测画布基底" : "Telemetry dot-grid deck",
    },
    {
      token: "--arw-cyan",
      label: isZh ? "电光青线框" : "Electric Cyan",
      hex: "#00657A / #26DAFD",
      note: isZh ? "主多边形边框与向量交互" : "Primary wireframe stroke",
    },
    {
      token: "--arw-amber",
      label: isZh ? "太阳琥珀警戒" : "Solar Amber",
      hex: "#8F5600 / #FFB833",
      note: isZh ? "优先级覆盖与安全提示" : "Priority override channel",
    },
    {
      token: "--arw-nominal",
      label: isZh ? "生物青稳态" : "Bio-Emerald Nominal",
      hex: "#076E4B / #2EE6A6",
      note: isZh ? "链路就绪与稳态仪表" : "Verified link telemetry",
    },
    {
      token: "--arw-alert",
      label: isZh ? "舰体红警" : "Breach Crimson",
      hex: "#B51F3B / #FF5C77",
      note: isZh ? "密匙报错与异常告警" : "Cipher error & alerts",
    },
  ];

  function replaySequencer() {
    setAnimatorStage(0);
    window.setTimeout(() => setAnimatorStage(1), 110);
    window.setTimeout(() => setAnimatorStage(2), 230);
    window.setTimeout(() => setAnimatorStage(3), 360);
    window.setTimeout(() => setAnimatorStage(4), 490);
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant={frameVariant}
          tone={opticsChannel}
          pulse={pulseOn}
          title={
            isZh
              ? "赫利俄斯星舰界面 — Arwes 发光切角原语实验室 (TN-THEME-060)"
              : "Helios Arwes Deck — Illuminated SVG Frame Primitives Lab (TN-THEME-060)"
          }
          tag={`${frameVariant.toUpperCase()} // ${opticsChannel.toUpperCase()}`}
        >
          <div className="space-y-6">
            {/* 01 · Dual-Channel Cyan/Amber Optics & Swatch Lab */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="arw-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--arw-cyan-text)]">
                  {isZh
                    ? "01 · 电光青 / 太阳琥珀双通道光学色阶"
                    : "01 · DUAL-CHANNEL CYAN / AMBER OPTICS LAB"}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <ArwButton
                    size="sm"
                    variant={opticsChannel === "cyan" ? "cyan" : "ghost"}
                    onClick={() => setOpticsChannel("cyan")}
                  >
                    CYAN #26DAFD
                  </ArwButton>
                  <ArwButton
                    size="sm"
                    variant={opticsChannel === "amber" ? "amber" : "ghost"}
                    onClick={() => setOpticsChannel("amber")}
                  >
                    AMBER #FFB833
                  </ArwButton>
                  <div className="flex items-center gap-1.5 pl-1 text-xs">
                    <span className="arw-mono text-[10.5px] text-[var(--arw-ink-muted)]">
                      {isZh ? "脉冲" : "PULSE"}
                    </span>
                    <ArwToggle
                      checked={pulseOn}
                      onChange={setPulseOn}
                      ariaLabel={isZh ? "切换脉冲边线" : "Toggle border pulse"}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--arw-border-subtle)",
                      backgroundColor: "var(--arw-bg-elevated)",
                    }}
                    className="min-w-0 border p-3"
                  >
                    <div
                      style={{ backgroundColor: `var(${sw.token})` }}
                      className="mb-2.5 h-9 w-full border border-[var(--arw-border-subtle)]"
                    />
                    <div className="truncate text-xs font-bold text-[var(--arw-ink)]">
                      {sw.label}
                    </div>
                    <div className="arw-mono mt-0.5 text-[10px] text-[var(--arw-cyan-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--arw-ink-muted)]">{sw.note}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 · Interactive Lab Tabs */}
            <section className="space-y-4">
              <ArwTabs
                value={activeTab}
                onChange={setActiveTab}
                options={[
                  {
                    value: "frames",
                    label: isZh ? "五形态 SVG 框体与序列器" : "5 SVG Frames & Animator",
                    icon: Layers,
                  },
                  {
                    value: "radar",
                    label: isZh ? "轨道雷达与遥测仪表" : "Radar & Gauges",
                    icon: Radar,
                  },
                  {
                    value: "controls",
                    label: isZh ? "七态科幻控件" : "7-State Inputs & Controls",
                    icon: Shield,
                  },
                  {
                    value: "motion",
                    label: isZh ? "光束动效节拍" : "Beam Motion Scale",
                    icon: Activity,
                  },
                ]}
              />

              {activeTab === "frames" ? (
                <div className="space-y-4">
                  {/* Live 5-Frame Topology Switcher */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {FRAME_SPECS.map((spec) => {
                      const active = frameVariant === spec.id;
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => setFrameVariant(spec.id)}
                          className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--arw-focus)]"
                        >
                          <ArwFrame
                            variant={spec.id}
                            tone={active ? "amber" : opticsChannel}
                            elevated
                            className="h-full"
                          >
                            <div className="arw-mono text-xs font-bold text-[var(--arw-ink)]">
                              {spec.name}
                            </div>
                            <div className="mt-1 text-[11px] text-[var(--arw-ink-muted)]">
                              {isZh ? spec.zh : spec.en}
                            </div>
                          </ArwFrame>
                        </button>
                      );
                    })}
                  </div>

                  {/* Arwes Animator Stagger Sequencer */}
                  <ArwFrame
                    variant="underline"
                    tone={opticsChannel}
                    title={
                      isZh
                        ? "ARWES ANIMATOR // 序列点亮编排器"
                        : "ARWES ANIMATOR // STAGGERED SEQUENCER"
                    }
                    tag={`STAGE ${animatorStage}/4`}
                    elevated
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-[var(--arw-ink-secondary)]">
                          {isZh
                            ? "模拟 Arwes <Animator manager='stagger'> 逐级点亮 4 个舰桥子框（0ms → 110ms → 230ms → 360ms）。"
                            : "Simulates Arwes <Animator manager='stagger'> energizing 4 bridge sub-frames sequentially."}
                        </span>
                        <ArwButton size="sm" variant="amber" onClick={replaySequencer}>
                          <ArwIcon icon={Play} size="xs" />
                          <span>{isZh ? "重播点亮序列" : "REPLAY STAGGER"}</span>
                        </ArwButton>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {[
                          { step: 1, code: "01 · HULL", delay: "0ms" },
                          { step: 2, code: "02 · NAV", delay: "110ms" },
                          { step: 3, code: "03 · RADAR", delay: "230ms" },
                          { step: 4, code: "04 · COMMS", delay: "360ms" },
                        ].map((node) => {
                          const lit = animatorStage >= node.step;
                          return (
                            <div
                              key={node.code}
                              style={{
                                borderColor: lit ? "var(--arw-border)" : "var(--arw-border-subtle)",
                                backgroundColor: lit
                                  ? "var(--arw-cyan-soft)"
                                  : "var(--arw-bg-sunken)",
                                opacity: lit ? 1 : 0.35,
                                transition: "opacity 180ms ease, border-color 180ms ease",
                              }}
                              className="arw-mono border p-2.5 text-center text-[11px]"
                            >
                              <div className="font-bold text-[var(--arw-ink)]">{node.code}</div>
                              <div className="mt-0.5 text-[10px] text-[var(--arw-cyan-text)]">
                                {lit ? `ENERGIZED · ${node.delay}` : "STANDBY"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </ArwFrame>
                </div>
              ) : null}

              {activeTab === "radar" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="min-w-0 md:col-span-5">
                    <ArwRadarDisplay
                      tone={opticsChannel}
                      activeId={radarTarget}
                      onSelectBlip={setRadarTarget}
                    />
                  </div>
                  <div className="min-w-0 space-y-4 md:col-span-7">
                    <ArwFrame
                      variant="nefrex"
                      tone={opticsChannel}
                      title="TELEMETRY // GAUGES"
                      elevated
                    >
                      <div className="space-y-3">
                        <ArwGauge
                          value={vectorPct}
                          tone={opticsChannel}
                          label={isZh ? "子空间载体同步率" : "Subspace Carrier Lock"}
                        />
                        <ArwGauge
                          value={94}
                          tone="nominal"
                          label={isZh ? "生命维持与光学总线" : "Optical Bus Integrity"}
                        />
                        <div className="flex flex-wrap gap-2 pt-1">
                          <ArwButton
                            size="sm"
                            onClick={() =>
                              setVectorPct((v) => (v >= 100 ? 36 : Math.min(100, v + 16)))
                            }
                          >
                            <span>{isZh ? "增益 +16%" : "BOOST +16%"}</span>
                          </ArwButton>
                          <ArwButton
                            size="sm"
                            variant="amber"
                            loading={loadingDemo}
                            onClick={() => {
                              setLoadingDemo(true);
                              window.setTimeout(() => setLoadingDemo(false), 900);
                            }}
                          >
                            <span>{isZh ? "脉冲加载" : "PULSE LOAD"}</span>
                          </ArwButton>
                        </div>
                      </div>
                    </ArwFrame>
                    <ArwFrame variant="lines" tone="amber" title="ACTIVE SECTOR LOCK" elevated>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap gap-1.5">
                          <ArwBadge tone="cyan">TARGET: {radarTarget}</ArwBadge>
                          <ArwBadge tone="nominal">LINK 99.8%</ArwBadge>
                          <ArwBadge tone="amber">OVERRIDE READY</ArwBadge>
                        </div>
                        <span className="arw-mono text-[11px] text-[var(--arw-ink-muted)]">
                          {isZh ? "点击雷达信标切换锁定" : "Click radar blips to lock"}
                        </span>
                      </div>
                    </ArwFrame>
                  </div>
                </div>
              ) : null}

              {activeTab === "controls" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ArwInput
                    label={isZh ? "1. 默认交互态 (Callsign)" : "1. Default Interactive"}
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    mono
                    hint={isZh ? "标准格式：HELIOS-XX" : "Format: HELIOS-XX"}
                  />
                  <ArwInput
                    label={isZh ? "2. 校验通过态 (Bio-Emerald)" : "2. Verified Nominal"}
                    defaultValue="ARW-9402-ORBIT"
                    mono
                    validMessage={
                      isZh ? "量子密匙签名校验通过。" : "Quantum cipher signature verified."
                    }
                  />
                  <ArwInput
                    label={isZh ? "3. 异常报错态 (Alert Boundary)" : "3. Error Boundary"}
                    defaultValue="ERR-000"
                    mono
                    error={
                      isZh
                        ? "密匙前缀不匹配：需要 ARW- 开头的高级轨道令牌。"
                        : "Cipher mismatch: expected an ARW- prefixed orbital token."
                    }
                  />
                  <ArwInput
                    label={isZh ? "4. 只读锁定态 (Disabled)" : "4. Disabled Locked"}
                    defaultValue="SECTOR-01-LAGRANGE"
                    mono
                    disabled
                    hint={isZh ? "由舰桥主控锁死" : "Locked by bridge command"}
                  />
                  <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                    <ArwButton variant="cyan">
                      <ArwIcon icon={Radio} size="xs" />
                      <span>{isZh ? "激活通道" : "ENGAGE"}</span>
                    </ArwButton>
                    <ArwButton variant="amber">
                      <ArwIcon icon={Cpu} size="xs" />
                      <span>{isZh ? "琥珀覆盖" : "OVERRIDE"}</span>
                    </ArwButton>
                    <ArwButton variant="ghost">
                      <ArwIcon icon={Sliders} size="xs" />
                      <span>{isZh ? "辅助线框" : "SECONDARY"}</span>
                    </ArwButton>
                    <ArwButton loading>{isZh ? "加载中" : "LOADING"}</ArwButton>
                    <ArwButton disabled>{isZh ? "锁定禁用" : "LOCKED"}</ArwButton>
                  </div>
                </div>
              ) : null}

              {activeTab === "motion" ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="arw-mono flex items-center gap-2 text-xs text-[var(--arw-ink-secondary)]">
                      <ArwIcon icon={Clock} size="xs" />
                      <span>cubic-bezier(0.16, 0.92, 0.28, 1)</span>
                    </div>
                    <ArwButton
                      size="sm"
                      variant="amber"
                      onClick={() => {
                        setMotionOpen((v) => !v);
                        setMotionRun((r) => r + 1);
                      }}
                    >
                      <ArwIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                      <span>{isZh ? "触发序列" : "TRIGGER SEQUENCE"}</span>
                    </ArwButton>
                  </div>
                  {[
                    { id: "snap", label: "SNAP · 120ms", ms: 120, color: "var(--arw-cyan)" },
                    {
                      id: "energize",
                      label: "ENERGIZE · 240ms",
                      ms: 240,
                      color: "var(--arw-amber)",
                    },
                    { id: "lock", label: "LOCK-IN · 360ms", ms: 360, color: "var(--arw-nominal)" },
                  ].map((t) => (
                    <div key={`${t.id}-${motionRun}`} className="min-w-0">
                      <div className="arw-mono mb-1 flex justify-between text-[11px] text-[var(--arw-ink-secondary)]">
                        <span>{t.label}</span>
                        <span>{motionOpen ? "86%" : "14%"}</span>
                      </div>
                      <div
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="h-4 border p-[2px]"
                      >
                        <div
                          style={{
                            width: motionOpen ? "86%" : "14%",
                            backgroundColor: t.color,
                            transitionProperty: "width",
                            transitionDuration: `${t.ms}ms`,
                            transitionTimingFunction: "cubic-bezier(0.16, 0.92, 0.28, 1)",
                          }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          </div>
        </ArwFrame>
      </div>
    </div>
  );
}

export default ArwesSciFiFramePrimitivesDemo;
