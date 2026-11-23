import { Anchor, Compass, Crosshair, Gauge, Navigation, Radio, Ship, Waves } from "lucide-react";
import * as React from "react";

type NauticalLocale = "zh" | "en";

export type NrtChartPlateId =
  | "strait-soundings"
  | "lighthouse-sector"
  | "sandbank-shoals"
  | "harbor-approach"
  | "tidal-stream-rose"
  | "night-bridge-plot";

export type NrtBandTone = "seafoam" | "sandbank" | "shoal" | "surface";
export type NrtIconSize = "xs" | "sm" | "md" | "lg";

const NRT_ICON_SPEC: Record<NrtIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

/**
 * Clean-room Northreach Hydrographic Office (NHO-1842) anchor & compass emblem.
 */
export function NrtAdmiraltySeal({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--nrt-bg-elevated)"
        stroke="var(--nrt-border-strong)"
        strokeWidth="1.4"
      />
      <circle
        cx="20"
        cy="20"
        r="14"
        fill="var(--nrt-bg-shoal)"
        stroke="var(--nrt-navy)"
        strokeWidth="1.2"
      />
      <line x1="20" y1="6" x2="20" y2="34" stroke="var(--nrt-navy)" strokeWidth="1.3" />
      <line x1="12" y1="15" x2="28" y2="15" stroke="var(--nrt-navy)" strokeWidth="1.3" />
      <path
        d="M11 23 C12 29, 16 32, 20 32 C24 32, 28 29, 29 23"
        stroke="var(--nrt-navy)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="20" cy="10.5" r="2.2" fill="var(--nrt-signal)" />
    </svg>
  );
}

/**
 * Crisp 1.5px copperplate Admiralty icon wrapper over lucide-react.
 */
export function NrtIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NrtIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NRT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-SVG Admiralty rhumb-line compass rose with outer true ring (000°-360°),
 * inner magnetic variation ring, and smooth heading course pointer.
 */
export function NrtCompassRose({
  heading = 248,
  variation = -3.2,
  size = 112,
  className = "",
}: {
  heading?: number;
  variation?: number;
  size?: number;
  className?: string;
}) {
  const radials = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label={`Admiralty compass rose heading ${heading} degrees true`}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="var(--nrt-bg-elevated)"
        stroke="var(--nrt-navy)"
        strokeWidth="1.2"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="var(--nrt-border-strong)"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      <circle cx="60" cy="60" r="34" stroke="var(--nrt-navy)" strokeWidth="0.9" opacity="0.65" />
      {/* 16 Rhumb Lines */}
      {radials.map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="14"
          x2="60"
          y2="106"
          stroke="var(--nrt-navy)"
          strokeWidth={deg % 45 === 0 ? "0.9" : "0.55"}
          opacity={deg % 45 === 0 ? "0.52" : "0.28"}
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      {/* Magnetic variation inner pointer */}
      <g transform={`rotate(${variation} 60 60)`}>
        <line
          x1="60"
          y1="26"
          x2="60"
          y2="94"
          stroke="var(--nrt-brass)"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
      </g>
      {/* Active True Course Bearing Needle */}
      <g
        transform={`rotate(${heading} 60 60)`}
        style={{ transition: "transform var(--nrt-dur-bearing) var(--nrt-ease-compass)" }}
      >
        <polygon points="60,16 65,60 60,54 55,60" fill="var(--nrt-signal)" />
        <polygon points="60,104 65,60 60,66 55,60" fill="var(--nrt-navy)" />
        <circle
          cx="60"
          cy="60"
          r="3.2"
          fill="var(--nrt-bg-elevated)"
          stroke="var(--nrt-navy)"
          strokeWidth="1.3"
        />
      </g>
      <text
        x="60"
        y="12"
        textAnchor="middle"
        fill="var(--nrt-navy-text)"
        fontSize="8"
        fontWeight="700"
        fontFamily="var(--nrt-font-mono)"
      >
        000°
      </text>
      <text
        x="60"
        y="114"
        textAnchor="middle"
        fill="var(--nrt-ink-muted)"
        fontSize="7"
        fontFamily="var(--nrt-font-mono)"
      >
        180°
      </text>
      <text
        x="108"
        y="62.5"
        textAnchor="middle"
        fill="var(--nrt-ink-muted)"
        fontSize="7"
        fontFamily="var(--nrt-font-mono)"
      >
        090°
      </text>
      <text
        x="12"
        y="62.5"
        textAnchor="middle"
        fill="var(--nrt-ink-muted)"
        fontSize="7"
        fontFamily="var(--nrt-font-mono)"
      >
        270°
      </text>
    </svg>
  );
}

/**
 * Admiralty graphic nautical-mile & bathymetric sounding scale bar.
 */
export function NrtSoundingScale({
  scale = "1:25,000",
  unit = "metres",
  className = "",
}: {
  scale?: string;
  unit?: "metres" | "fathoms";
  className?: string;
}) {
  const labels =
    unit === "metres"
      ? ["0 NM", "0.5 NM", "1.0 NM", "2.0 NM"]
      : ["0 CBL", "5 CBL", "1.0 NM", "2.0 NM"];

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <div className="nrt-mono flex items-center justify-between text-[10px] font-semibold tracking-[0.08em] text-[var(--nrt-ink-muted)]">
        <span>SCALE {scale}</span>
        <span>{unit === "metres" ? "METRES · LAT" : "FATHOMS · MLLW"}</span>
      </div>
      <div className="flex h-2 w-full overflow-hidden border border-[var(--nrt-border-strong)]">
        <span className="flex-1 bg-[var(--nrt-navy)]" />
        <span className="flex-1 bg-[var(--nrt-bg-elevated)]" />
        <span className="flex-1 bg-[var(--nrt-navy)]" />
        <span className="flex-1 bg-[var(--nrt-bg-elevated)]" />
      </div>
      <div className="nrt-mono flex items-center justify-between text-[9.5px] text-[var(--nrt-ink-muted)]">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Six clean-room pure-SVG Admiralty hydrographic sea-chart plates with sandbank tints,
 * bathymetric depth contours, tabular soundings, rhumb lines, and lighthouse sectors.
 */
export function NrtSeaChartPlate({
  plate = "strait-soundings",
  showRhumb = true,
  showLightSector = true,
  tideOffset = 1.4,
  unit = "metres",
  heading = 248,
  className = "h-52 w-full",
}: {
  plate?: NrtChartPlateId;
  showRhumb?: boolean;
  showLightSector?: boolean;
  tideOffset?: number;
  unit?: "metres" | "fathoms";
  heading?: number;
  className?: string;
}) {
  const fmtDepth = (baseM: number) => {
    const val = Math.max(0.4, baseM + tideOffset);
    return unit === "metres" ? val.toFixed(1) : (val / 1.8288).toFixed(1);
  };

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      className={`${className} block`}
      role="img"
      aria-label={`Admiralty nautical chart plate: ${plate}`}
    >
      {/* Seafoam water canvas */}
      <rect
        x="1"
        y="1"
        width="358"
        height="198"
        rx="2"
        fill="var(--nrt-bg)"
        stroke="var(--nrt-border-strong)"
        strokeWidth="1.4"
      />

      {/* Bathymetric 5m/10m coastal shoal wash */}
      <path
        d={
          plate === "sandbank-shoals"
            ? "M0 30 C78 46, 128 74, 174 62 C230 48, 290 80, 360 58 L360 200 L0 200 Z"
            : "M0 112 C64 96, 124 120, 196 92 C256 68, 304 82, 360 66 L360 200 L0 200 Z"
        }
        fill="var(--nrt-bg-shoal)"
      />

      {/* Drying Sandbank / Headland */}
      <path
        d={
          plate === "harbor-approach"
            ? "M0 0 L132 0 C118 32, 92 46, 74 66 C56 84, 24 88, 0 98 Z"
            : plate === "sandbank-shoals"
              ? "M86 92 C112 72, 168 74, 194 96 C214 112, 186 142, 144 138 C102 134, 68 112, 86 92 Z"
              : "M0 0 L118 0 C104 28, 76 44, 52 54 C28 64, 14 76, 0 90 Z"
        }
        fill="var(--nrt-bg-sandbank)"
        stroke="var(--nrt-brass)"
        strokeWidth="1.2"
      />

      {/* Bathymetric Contour Curves */}
      <path
        d="M0 104 C56 84, 114 96, 168 74 C224 52, 286 58, 360 40"
        stroke="var(--nrt-navy)"
        strokeWidth="0.95"
        strokeDasharray="5 3"
        opacity="0.6"
      />
      <path
        d="M0 144 C78 122, 142 140, 214 114 C272 94, 314 104, 360 92"
        stroke="var(--nrt-navy)"
        strokeWidth="1.15"
        opacity="0.72"
      />

      {/* Rhumb-Line Rays */}
      {showRhumb && (
        <g opacity="0.42" stroke="var(--nrt-navy)" strokeWidth="0.75">
          <line x1="258" y1="126" x2="22" y2="26" />
          <line x1="258" y1="126" x2="22" y2="126" />
          <line x1="258" y1="126" x2="148" y2="196" />
          <line x1="258" y1="126" x2="354" y2="26" />
          <line x1="258" y1="126" x2="354" y2="178" />
          <circle cx="258" cy="126" r="32" strokeDasharray="2 2" />
          <circle cx="258" cy="126" r="21" />
        </g>
      )}

      {/* Active Course Vector Arrow */}
      <g
        transform={`translate(258, 126) rotate(${heading})`}
        style={{ transition: "transform var(--nrt-dur-bearing) var(--nrt-ease-compass)" }}
      >
        <line
          x1="0"
          y1="26"
          x2="0"
          y2="-36"
          stroke="var(--nrt-signal)"
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />
        <polygon points="0,-40 4,-31 -4,-31" fill="var(--nrt-signal)" />
      </g>

      {/* Lighthouse Crimson Sector Light */}
      {showLightSector && (
        <g>
          <path
            d="M74 52 L170 22 A100 100 0 0 1 176 76 Z"
            fill="var(--nrt-signal)"
            opacity="0.16"
          />
          <path
            d="M74 52 L170 22 M74 52 L176 76"
            stroke="var(--nrt-signal)"
            strokeWidth="0.9"
            strokeDasharray="3 2"
          />
          <circle
            cx="74"
            cy="52"
            r="4.5"
            fill="var(--nrt-signal)"
            stroke="var(--nrt-bg-elevated)"
            strokeWidth="1.2"
          />
          <text
            x="84"
            y="47"
            fill="var(--nrt-signal-text)"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--nrt-font-mono)"
          >
            Fl(2) W 10s
          </text>
        </g>
      )}

      {/* Starboard Buoy Marker */}
      <g transform="translate(182, 134)">
        <polygon points="0,-7 6,4 -6,4" fill="var(--nrt-kelp)" />
        <circle cx="0" cy="5" r="2" fill="var(--nrt-bg-elevated)" stroke="var(--nrt-kelp)" />
      </g>

      {/* Tabular Depth Sounding Figures */}
      <g
        fill="var(--nrt-navy-text)"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--nrt-font-mono)"
      >
        <text x="148" y="64">
          {fmtDepth(6.4)}
        </text>
        <text x="228" y="60">
          {fmtDepth(11.2)}
        </text>
        <text x="114" y="122">
          {fmtDepth(9.8)}
        </text>
        <text x="58" y="164">
          {fmtDepth(14.6)}
        </text>
        <text x="164" y="176">
          {fmtDepth(18.4)}
        </text>
        <text x="298" y="168">
          {fmtDepth(22.6)}
        </text>
      </g>

      {/* Chart Collar Neatline */}
      <rect
        x="7"
        y="7"
        width="346"
        height="186"
        stroke="var(--nrt-border-strong)"
        strokeWidth="0.85"
        opacity="0.6"
      />
    </svg>
  );
}

/**
 * Signature Admiralty chart frame with alternating latitude minute collar and coordinate header.
 */
export function NrtChartFrame({
  chartNo,
  coords,
  title,
  band = "seafoam",
  minuteCollar = false,
  children,
  className = "",
}: {
  chartNo: string;
  coords?: string;
  title?: string;
  band?: NrtBandTone;
  minuteCollar?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const headerBg =
    band === "sandbank"
      ? "var(--nrt-bg-sandbank)"
      : band === "shoal"
        ? "var(--nrt-bg-shoal)"
        : band === "surface"
          ? "var(--nrt-bg-surface)"
          : "var(--nrt-bg-elevated)";

  return (
    <section className={`nrt-neatline min-w-0 overflow-hidden ${className}`}>
      {minuteCollar && (
        <div className="nrt-minute-collar h-1.5 w-full border-b border-[var(--nrt-border-strong)]" />
      )}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nrt-border)] px-4 py-2.5 sm:px-5"
        style={{ backgroundColor: headerBg }}
      >
        <span className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
          {chartNo}
        </span>
        {coords && (
          <span className="nrt-mono text-[10px] font-medium tracking-[0.1em] text-[var(--nrt-ink-muted)]">
            {coords}
          </span>
        )}
      </div>
      <div className="p-4 sm:p-6">
        {title && (
          <h2 className="nrt-serif mb-3 text-2xl leading-[1.16] font-bold text-[var(--nrt-ink)] sm:text-[28px]">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

export type NrtButtonVariant = "navy" | "ink" | "signal" | "kelp" | "brass" | "chart";

export interface NrtButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NrtButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function NrtButton({
  variant = "navy",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: NrtButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-sm gap-2";

  const palette: Record<
    NrtButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    navy: {
      bg: "var(--nrt-navy)",
      hoverBg: "var(--nrt-navy-hover)",
      fg: "var(--nrt-on-navy)",
      border: "var(--nrt-navy)",
    },
    ink: {
      bg: "var(--nrt-ink)",
      hoverBg: "var(--nrt-ink-secondary)",
      fg: "var(--nrt-on-ink)",
      border: "var(--nrt-ink)",
    },
    signal: {
      bg: "var(--nrt-signal)",
      hoverBg: "var(--nrt-signal-hover)",
      fg: "var(--nrt-on-signal)",
      border: "var(--nrt-signal)",
    },
    kelp: {
      bg: "var(--nrt-kelp)",
      hoverBg: "var(--nrt-kelp-hover)",
      fg: "var(--nrt-on-kelp)",
      border: "var(--nrt-kelp)",
    },
    brass: {
      bg: "var(--nrt-brass)",
      hoverBg: "var(--nrt-brass-hover)",
      fg: "var(--nrt-on-brass)",
      border: "var(--nrt-brass)",
    },
    chart: {
      bg: "var(--nrt-bg-elevated)",
      hoverBg: "var(--nrt-bg-surface)",
      fg: "var(--nrt-ink)",
      border: "var(--nrt-border-strong)",
    },
  };

  const p = palette[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--nrt-radius-control)",
      }}
      className={`nrt-transition inline-flex cursor-pointer items-center justify-center border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrt-navy)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

export interface NrtInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

export function NrtInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: NrtInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="nrt-mono block text-[11px] font-semibold tracking-[0.1em] text-[var(--nrt-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <div
        className="nrt-transition flex items-center border bg-[var(--nrt-bg-elevated)]"
        style={{
          borderColor: error ? "var(--nrt-signal)" : "var(--nrt-border-strong)",
          borderRadius: "var(--nrt-radius-control)",
          boxShadow: "var(--nrt-shadow-recess)",
        }}
      >
        {prefix && (
          <span className="nrt-mono shrink-0 border-r border-[var(--nrt-border)] bg-[var(--nrt-bg-surface)] px-2.5 py-2 text-xs font-semibold text-[var(--nrt-ink-muted)]">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--nrt-ink)] placeholder:text-[var(--nrt-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--nrt-navy)] disabled:cursor-not-allowed disabled:opacity-45"
          {...rest}
        />
      </div>
      {error ? (
        <p id={errId} role="alert" className="text-xs font-medium text-[var(--nrt-signal-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--nrt-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type NrtBadgeTone = "navy" | "signal" | "kelp" | "brass" | "sandbank" | "chart";

export function NrtBadge({
  tone = "navy",
  children,
  className = "",
}: {
  tone?: NrtBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<NrtBadgeTone, { bg: string; fg: string; border: string }> = {
    navy: {
      bg: "var(--nrt-navy-soft)",
      fg: "var(--nrt-navy-text)",
      border: "var(--nrt-navy)",
    },
    signal: {
      bg: "var(--nrt-signal-soft)",
      fg: "var(--nrt-signal-text)",
      border: "var(--nrt-signal)",
    },
    kelp: {
      bg: "var(--nrt-kelp-soft)",
      fg: "var(--nrt-kelp-text)",
      border: "var(--nrt-kelp)",
    },
    brass: {
      bg: "var(--nrt-brass-soft)",
      fg: "var(--nrt-brass-text)",
      border: "var(--nrt-brass)",
    },
    sandbank: {
      bg: "var(--nrt-bg-sandbank)",
      fg: "var(--nrt-brass-text)",
      border: "var(--nrt-border-strong)",
    },
    chart: {
      bg: "var(--nrt-bg-surface)",
      fg: "var(--nrt-ink-secondary)",
      border: "var(--nrt-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--nrt-radius-control)",
      }}
      className={`nrt-mono inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function NrtTabs({
  tabs,
  value,
  onChange,
  className = "",
}: {
  tabs: Array<{ id: string; label: string }>;
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`flex flex-wrap gap-1 border border-[var(--nrt-border)] bg-[var(--nrt-bg-surface)] p-1 ${className}`}
      style={{ borderRadius: "var(--nrt-radius-control)" }}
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
              backgroundColor: active ? "var(--nrt-bg-elevated)" : "transparent",
              color: active ? "var(--nrt-ink)" : "var(--nrt-ink-muted)",
              borderBottomColor: active ? "var(--nrt-navy)" : "transparent",
              borderRadius: "var(--nrt-radius-control)",
            }}
            className="nrt-transition nrt-mono min-h-[34px] cursor-pointer border-b-2 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrt-navy)]"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function NrtSwitch({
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
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[var(--nrt-ink)]">{label}</div>
        {description && <p className="mt-0.5 text-xs text-[var(--nrt-ink-muted)]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nrt-navy)" : "var(--nrt-bg-recess)",
          borderColor: checked ? "var(--nrt-navy)" : "var(--nrt-border-strong)",
          borderRadius: "var(--nrt-radius-control)",
        }}
        className="nrt-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrt-navy)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          className="nrt-transition block h-4 w-4 border"
          style={{
            backgroundColor: checked ? "var(--nrt-on-navy)" : "var(--nrt-bg-elevated)",
            borderColor: "var(--nrt-border-strong)",
            borderRadius: "var(--nrt-radius-control)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function NrtLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="nrt-recess space-y-2 border border-[var(--nrt-border-strong)] p-3"
      style={{ borderRadius: "var(--nrt-radius-control)" }}
    >
      <div className="nrt-mono flex items-center justify-between text-[11px] font-semibold tracking-[0.1em] text-[var(--nrt-ink-secondary)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--nrt-navy-text)]">LEAD SOUNDING</span>
      </div>
      <div className="h-2 w-full overflow-hidden border border-[var(--nrt-border-strong)] bg-[var(--nrt-bg-surface)]">
        <div className="nrt-sounding-sweep h-full w-2/5 bg-[var(--nrt-navy)]" />
      </div>
    </div>
  );
}

export default function MaritimeNauticalPrimitivesLab({
  locale = "zh",
}: {
  locale?: NauticalLocale;
}) {
  const isZh = locale === "zh";
  const [activePlate, setActivePlate] = React.useState("strait");
  const [heading, setHeading] = React.useState(248);
  const [showRhumb, setShowRhumb] = React.useState(true);
  const [showLightSector, setShowLightSector] = React.useState(true);
  const [folioCode, setFolioCode] = React.useState("NHO-1842-BA417");
  const [soundingBusy, setSoundingBusy] = React.useState(false);

  const surfaceBands = [
    { token: "--nrt-bg", zh: "淡海沫绿海域基底", en: "Bathymetric Seafoam Canvas" },
    { token: "--nrt-bg-sandbank", zh: "浅滩干出沙洲米黄", en: "Drying Sandbank Buff" },
    { token: "--nrt-bg-shoal", zh: "五噚等深线淡蓝", en: "5-Fathom Contour Tint" },
    { token: "--nrt-bg-surface", zh: "图幅图例衬底", en: "Shallow Shelf Legend Band" },
    { token: "--nrt-bg-elevated", zh: "海图卷宗卡面", en: "Chart Folio Cartouche" },
    { token: "--nrt-bg-recess", zh: "罗盘座凹陷井", en: "Recessed Binnacle Well" },
  ];

  const triggerSounding = () => {
    setSoundingBusy(true);
    window.setTimeout(() => setSoundingBusy(false), 1200);
  };

  return (
    <div className="nrt-root nrt-rhumb-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="nrt-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <NrtAdmiraltySeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
                NORTHREACH HYDROGRAPHIC OFFICE · TN-BRAND-188
              </div>
              <h1 className="nrt-serif text-xl font-bold text-[var(--nrt-ink)] sm:text-2xl">
                {isZh ? "水文海图原语实验室" : "Maritime Nautical Chart Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NrtBadge tone="navy">DATUM LAT</NrtBadge>
            <NrtBadge tone="signal">FL(2) W 10S</NrtBadge>
            <NrtBadge tone="kelp">WCAG AA+</NrtBadge>
          </div>
        </header>

        <div className="nrt-bathymetry-bar h-3 w-full border border-[var(--nrt-border-strong)]" />

        {/* Bathymetric Surface Ladder + Compass & Chart Plate */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <NrtChartFrame
            chartNo="FOLIO 01 · BATHYMETRY STRATA"
            coords="6 SURFACE TIERS"
            minuteCollar
            title={isZh ? "海沫绿、沙洲与五噚等深色阶" : "Seafoam, Sandbank & 5-Fathom Ladder"}
            className="lg:col-span-5"
          >
            <div className="space-y-2.5">
              {surfaceBands.map((band) => (
                <div
                  key={band.token}
                  className="flex items-center justify-between gap-3 border border-[var(--nrt-border-strong)] p-2.5"
                  style={{
                    backgroundColor: `var(${band.token})`,
                    borderRadius: "var(--nrt-radius-control)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--nrt-ink)]">
                      {isZh ? band.zh : band.en}
                    </div>
                    <div className="nrt-mono text-[11px] text-[var(--nrt-ink-muted)]">
                      {band.token}
                    </div>
                  </div>
                  <NrtBadge tone="chart">AA+</NrtBadge>
                </div>
              ))}
            </div>
          </NrtChartFrame>

          <NrtChartFrame
            chartNo="FOLIO 02 · RHUMB COMPASS & SOUNDINGS"
            coords="50°04'18&quot;N 005°42'36&quot;W"
            band="shoal"
            minuteCollar
            title={isZh ? "恒向线罗盘玫瑰与水文图版" : "Rhumb Compass Rose & Chart Plates"}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <NrtTabs
                value={activePlate}
                onChange={setActivePlate}
                tabs={[
                  { id: "strait", label: isZh ? "海峡测深" : "STRAIT" },
                  { id: "sandbank", label: isZh ? "沙洲浅滩" : "SANDBANK" },
                  { id: "harbor", label: isZh ? "进港航道" : "HARBOR" },
                ]}
              />
              <NrtButton
                variant="chart"
                size="sm"
                onClick={() => setHeading((h) => (h + 30) % 360)}
              >
                <NrtIcon icon={Compass} size="xs" />
                <span>{String(heading).padStart(3, "0")}°T</span>
              </NrtButton>
            </div>

            <NrtSeaChartPlate
              plate={
                activePlate === "sandbank"
                  ? "sandbank-shoals"
                  : activePlate === "harbor"
                    ? "harbor-approach"
                    : "strait-soundings"
              }
              showRhumb={showRhumb}
              showLightSector={showLightSector}
              heading={heading}
              className="nrt-chart-unroll h-52 w-full"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--nrt-border)] pt-4">
              <NrtCompassRose heading={heading} variation={-3.2} size={88} />
              <NrtSoundingScale scale="1:25,000" unit="metres" className="min-w-[200px] flex-1" />
            </div>
          </NrtChartFrame>
        </div>

        {/* 7-State Control Matrix & Symbol Icons */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <NrtChartFrame
            chartNo="FOLIO 03 · BRIDGE CONTROLS"
            coords="7 INTERACTIVE STATES"
            title={isZh ? "航海控件七态与校验矩阵" : "Seven-State Controls & Validation"}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              <NrtButton variant="navy" loading={soundingBusy} onClick={triggerSounding}>
                <NrtIcon icon={Navigation} size="xs" />
                <span>{isZh ? "标绘恒向航线" : "Plot Rhumb Course"}</span>
              </NrtButton>
              <NrtButton variant="ink">{isZh ? "铜版深墨" : "Admiralty Ink"}</NrtButton>
              <NrtButton variant="signal">{isZh ? "灯塔警报" : "Beacon Hazard"}</NrtButton>
              <NrtButton variant="kelp">{isZh ? "安全航道" : "Safe Water"}</NrtButton>
              <NrtButton variant="brass">{isZh ? "潮汐基准" : "Tidal Datum"}</NrtButton>
              <NrtButton variant="chart" disabled>
                {isZh ? "封航禁用" : "Closed Berth"}
              </NrtButton>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NrtInput
                label={isZh ? "海图卷宗号校验" : "Admiralty Chart Folio"}
                prefix="BA"
                value={folioCode}
                onChange={(e) => setFolioCode(e.target.value)}
                error={
                  folioCode.trim().length < 5
                    ? isZh
                      ? "请输入至少 5 位有效图号（如 NHO-1842-BA417）。"
                      : "Enter at least 5 characters (e.g. NHO-1842-BA417)."
                    : undefined
                }
                hint={
                  isZh
                    ? "删减字符可观察灯塔朱红报错态。"
                    : "Shorten input to test signal-red alert."
                }
              />
              <div className="space-y-3 border border-[var(--nrt-border)] bg-[var(--nrt-bg-surface)] p-3.5">
                <NrtSwitch
                  checked={showRhumb}
                  onChange={setShowRhumb}
                  label={isZh ? "恒向线辐射网" : "Rhumb-Line Rays"}
                  description={isZh ? "显示罗盘 16 方位恒向标线" : "Overlay 16-point rhumb rays"}
                />
                <NrtSwitch
                  checked={showLightSector}
                  onChange={setShowLightSector}
                  label={isZh ? "灯塔朱红光扇" : "Lighthouse Light Sector"}
                  description={isZh ? "显示灯塔闪光扇区与周期标注" : "Show Fl(2) W 10s crimson arc"}
                />
              </div>
            </div>

            <div className="mt-4">
              <NrtLoader
                label={isZh ? "正在同步潮汐测深数据…" : "Synchronizing bathymetric soundings…"}
              />
            </div>
          </NrtChartFrame>

          <NrtChartFrame
            chartNo="FOLIO 04 · COPPERPLATE SYMBOLS"
            coords="1.5PX STROKE"
            band="sandbank"
            title={isZh ? "1.5px 水文图标与语义徽章" : "1.5px Hydrographic Symbols & Stamps"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-4 gap-2">
              {[
                { icon: Compass, name: "RHUMB" },
                { icon: Anchor, name: "BERTH" },
                { icon: Waves, name: "TIDE" },
                { icon: Ship, name: "VESSEL" },
                { icon: Radio, name: "BEACON" },
                { icon: Navigation, name: "COURSE" },
                { icon: Crosshair, name: "FIX" },
                { icon: Gauge, name: "DEPTH" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="nrt-recess flex flex-col items-center gap-1.5 border border-[var(--nrt-border)] p-2.5 text-center"
                >
                  <NrtIcon icon={item.icon} size="md" className="text-[var(--nrt-navy-text)]" />
                  <span className="nrt-mono text-[9px] font-semibold text-[var(--nrt-ink-muted)]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <NrtBadge tone="navy">ADMIRALTY</NrtBadge>
              <NrtBadge tone="signal">LIGHTHOUSE</NrtBadge>
              <NrtBadge tone="kelp">STARBOARD</NrtBadge>
              <NrtBadge tone="brass">SEXTANT</NrtBadge>
              <NrtBadge tone="sandbank">SANDBANK</NrtBadge>
              <NrtBadge tone="chart">SEAFOAM</NrtBadge>
            </div>
          </NrtChartFrame>
        </div>
      </div>
    </div>
  );
}
