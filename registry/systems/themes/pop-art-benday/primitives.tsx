import { Crosshair, Frame, Grid2x2, Layers, Palette, Printer, Sparkles, Stamp } from "lucide-react";
import * as React from "react";

type PopLocale = "zh" | "en";

export type BdyPlateId =
  | "brushstroke-ribbon"
  | "soup-vessel-pop"
  | "telephone-burst"
  | "sunglasses-reflection"
  | "cmyk-quad-grid"
  | "gallery-star-callout";

export type BdyBandTone = "white" | "surface" | "canary" | "cobalt" | "vermilion";
export type BdyDotPitch = "coarse" | "medium" | "fine";
export type BdyIconSize = "xs" | "sm" | "md" | "lg";

const BDY_ICON_SPEC: Record<BdyIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.35 },
  sm: { px: 16, stroke: 2.25 },
  md: { px: 18, stroke: 2.25 },
  lg: { px: 22, stroke: 2.15 },
};

/**
 * Clean-room Mercer Screenprint Gallery (MSG-64) 4-quadrant registration emblem.
 */
export function BdyGalleryMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        fill="var(--bdy-bg-elevated)"
        stroke="var(--bdy-border-strong)"
        strokeWidth="3"
      />
      <rect x="3" y="3" width="17" height="17" fill="var(--bdy-cobalt)" />
      <rect x="20" y="3" width="17" height="17" fill="var(--bdy-canary)" />
      <rect x="3" y="20" width="17" height="17" fill="var(--bdy-vermilion)" />
      <rect x="20" y="20" width="17" height="17" fill="var(--bdy-magenta)" />
      <line x1="20" y1="2" x2="20" y2="38" stroke="var(--bdy-border-strong)" strokeWidth="2.5" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="var(--bdy-border-strong)" strokeWidth="2.5" />
      <circle
        cx="20"
        cy="20"
        r="5.5"
        fill="var(--bdy-bg-elevated)"
        stroke="var(--bdy-border-strong)"
        strokeWidth="2.4"
      />
      <circle cx="20" cy="20" r="1.8" fill="var(--bdy-ink)" />
    </svg>
  );
}

/**
 * Bold 2.25px India-ink screenprint icon wrapper over lucide-react.
 */
export function BdyIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BdyIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BDY_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * 4-channel silkscreen proof & CMYK registration crosshair bar.
 */
export function BdyRegistrationBar({
  edition = "ED. 14/50",
  pitchLabel = "45° BEN-DAY",
  className = "",
}: {
  edition?: string;
  pitchLabel?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--bdy-bg-surface)",
        borderColor: "var(--bdy-border-strong)",
      }}
      className={`flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-2 ${className}`}
    >
      <div className="flex items-center gap-2">
        <div
          style={{ borderColor: "var(--bdy-border-strong)" }}
          className="flex h-3.5 w-20 overflow-hidden border-2"
        >
          <span className="flex-1 bg-[var(--bdy-cobalt)]" />
          <span className="flex-1 bg-[var(--bdy-vermilion)]" />
          <span className="flex-1 bg-[var(--bdy-canary)]" />
          <span className="flex-1 bg-[var(--bdy-magenta)]" />
        </div>
        <span className="bdy-mono text-[10px] font-bold tracking-[0.08em] text-[var(--bdy-ink)]">
          {pitchLabel}
        </span>
      </div>
      <div className="bdy-mono flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[var(--bdy-cobalt-text)]">
        <BdyIcon icon={Crosshair} size="xs" />
        <span>{edition}</span>
      </div>
    </div>
  );
}

/**
 * Museum gallery wall caption plaque with crisp 2px ink framing.
 */
export function BdyCaptionPlaque({
  catalogCode,
  title,
  year,
  medium,
  dimensions,
  edition,
  className = "",
}: {
  catalogCode: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  edition: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--bdy-bg-elevated)",
        borderColor: "var(--bdy-border-strong)",
        boxShadow: "var(--bdy-shadow-control)",
      }}
      className={`min-w-0 border-2 p-3.5 ${className}`}
    >
      <div className="bdy-mono flex items-center justify-between gap-2 border-b-2 border-[var(--bdy-border-strong)] pb-1.5 text-[10px] font-bold tracking-[0.1em] uppercase">
        <span className="text-[var(--bdy-cobalt-text)]">{catalogCode}</span>
        <span className="text-[var(--bdy-vermilion-text)]">{edition}</span>
      </div>
      <div className="bdy-display mt-2 text-base leading-tight font-black text-[var(--bdy-ink)] uppercase">
        {title}
      </div>
      <div className="mt-1 text-xs font-medium text-[var(--bdy-ink-secondary)]">
        {medium} · {year}
      </div>
      <div className="bdy-mono mt-1.5 text-[10.5px] font-semibold text-[var(--bdy-ink-muted)]">
        {dimensions}
      </div>
    </div>
  );
}

/**
 * Six clean-room 1960s Pop Art pure-SVG silkscreen gallery plates with independent
 * Cobalt / Vermilion / Canary / India-Ink channel switches and adjustable Ben-Day dot pitch.
 */
export function BdyPrintPlate({
  plate = "brushstroke-ribbon",
  dotPitch = "medium",
  showCobalt = true,
  showVermilion = true,
  showCanary = true,
  showKeyplate = true,
  caption,
  className = "h-56 w-full",
}: {
  plate?: BdyPlateId;
  dotPitch?: BdyDotPitch;
  showCobalt?: boolean;
  showVermilion?: boolean;
  showCanary?: boolean;
  showKeyplate?: boolean;
  caption?: string;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const dotStep = dotPitch === "coarse" ? 14 : dotPitch === "fine" ? 7 : 10;
  const dotRadius = dotPitch === "coarse" ? 3.2 : dotPitch === "fine" ? 1.5 : 2.2;
  const halfStep = dotStep / 2;

  const patCobalt = `bdy-pat-c-${uid}`;
  const patVermilion = `bdy-pat-v-${uid}`;
  const patCanary = `bdy-pat-y-${uid}`;

  const strokeColor = showKeyplate ? "var(--bdy-border-strong)" : "transparent";

  return (
    <div
      style={{
        backgroundColor: "var(--bdy-bg-elevated)",
        borderColor: "var(--bdy-border-strong)",
      }}
      className={`relative overflow-hidden border-[3px] ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Pop Art Ben-Day silkscreen gallery plate: ${plate}`}
      >
        <defs>
          <pattern id={patCobalt} width={dotStep} height={dotStep} patternUnits="userSpaceOnUse">
            <circle
              cx={dotRadius}
              cy={dotRadius}
              r={dotRadius}
              fill="var(--bdy-cobalt)"
              opacity="0.34"
            />
            <circle
              cx={dotRadius + halfStep}
              cy={dotRadius + halfStep}
              r={dotRadius}
              fill="var(--bdy-cobalt)"
              opacity="0.34"
            />
          </pattern>
          <pattern id={patVermilion} width={dotStep} height={dotStep} patternUnits="userSpaceOnUse">
            <circle
              cx={dotRadius}
              cy={dotRadius}
              r={dotRadius}
              fill="var(--bdy-vermilion)"
              opacity="0.32"
            />
            <circle
              cx={dotRadius + halfStep}
              cy={dotRadius + halfStep}
              r={dotRadius}
              fill="var(--bdy-vermilion)"
              opacity="0.32"
            />
          </pattern>
          <pattern id={patCanary} width={dotStep} height={dotStep} patternUnits="userSpaceOnUse">
            <circle
              cx={dotRadius}
              cy={dotRadius}
              r={dotRadius}
              fill="var(--bdy-canary)"
              opacity="0.6"
            />
            <circle
              cx={dotRadius + halfStep}
              cy={dotRadius + halfStep}
              r={dotRadius}
              fill="var(--bdy-canary)"
              opacity="0.6"
            />
          </pattern>
        </defs>

        {/* Gallery Sheet Backdrop */}
        <rect x="0" y="0" width="320" height="220" fill="var(--bdy-bg)" />

        {plate === "brushstroke-ribbon" && (
          <g>
            {showCanary && (
              <rect x="0" y="0" width="320" height="220" fill={`url(#${patCanary})`} />
            )}
            {showCobalt && (
              <rect
                x="22"
                y="22"
                width="124"
                height="176"
                fill={`url(#${patCobalt})`}
                stroke={strokeColor}
                strokeWidth="3"
              />
            )}
            {/* Monumental Pop Art Paint Brushstroke */}
            <path
              d="M30 144 C78 66, 168 48, 286 78 L272 132 C188 106, 118 122, 68 184 Z"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="4"
            />
            <path
              d="M52 146 C96 86, 174 72, 266 96"
              stroke={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg)"}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M78 158 C126 112, 190 100, 256 114"
              stroke={strokeColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Paint drip circle */}
            <circle
              cx="266"
              cy="168"
              r="14"
              fill={showCobalt ? "var(--bdy-cobalt)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
          </g>
        )}

        {plate === "soup-vessel-pop" && (
          <g>
            {showCobalt && (
              <rect x="0" y="0" width="320" height="220" fill={`url(#${patCobalt})`} />
            )}
            {/* Iconic Pop Art Cylindrical Vessel Silhouette (Clean-Room Generic) */}
            <rect
              x="104"
              y="32"
              width="112"
              height="156"
              rx="10"
              fill="var(--bdy-bg-elevated)"
              stroke={strokeColor}
              strokeWidth="4"
            />
            <rect
              x="104"
              y="32"
              width="112"
              height="74"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="4"
            />
            <ellipse
              cx="160"
              cy="32"
              rx="56"
              ry="10"
              fill={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <circle
              cx="160"
              cy="106"
              r="22"
              fill={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg-elevated)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <rect
              x="122"
              y="144"
              width="76"
              height="14"
              fill={showCobalt ? "var(--bdy-cobalt)" : "var(--bdy-ink)"}
            />
            <rect x="136" y="164" width="48" height="8" fill={strokeColor} />
          </g>
        )}

        {plate === "telephone-burst" && (
          <g>
            {showVermilion && (
              <rect x="0" y="0" width="320" height="220" fill={`url(#${patVermilion})`} />
            )}
            {/* Geometric 1960s Rotary Dial Phone */}
            <path
              d="M90 176 L112 96 L208 96 L230 176 Z"
              fill={showCobalt ? "var(--bdy-cobalt)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="4"
            />
            <path
              d="M72 78 C118 42, 202 42, 248 78 L234 98 C196 74, 124 74, 86 98 Z"
              fill={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg-elevated)"}
              stroke={strokeColor}
              strokeWidth="4"
            />
            <circle
              cx="160"
              cy="138"
              r="28"
              fill="var(--bdy-bg-elevated)"
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <circle
              cx="160"
              cy="138"
              r="12"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3"
            />
            {[0, 45, 90, 135, 180, 225, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={160 + Math.cos(rad) * 20}
                  cy={138 + Math.sin(rad) * 20}
                  r="3.2"
                  fill={strokeColor}
                />
              );
            })}
          </g>
        )}

        {plate === "sunglasses-reflection" && (
          <g>
            {showCanary && (
              <rect x="0" y="0" width="320" height="220" fill={`url(#${patCanary})`} />
            )}
            {/* Oversized 1960s Pop Art Mod Sunglasses */}
            <path d="M28 84 L292 84" stroke={strokeColor} strokeWidth="8" strokeLinecap="square" />
            <rect
              x="44"
              y="72"
              width="102"
              height="74"
              rx="18"
              fill={showCobalt ? "var(--bdy-cobalt)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="5"
            />
            <rect
              x="174"
              y="72"
              width="102"
              height="74"
              rx="18"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="5"
            />
            <path d="M146 98 Q160 88 174 98" stroke={strokeColor} strokeWidth="6" />
            {/* Graphic diagonal lens reflection stripes */}
            <polygon points="62,134 86,84 102,84 78,134" fill="var(--bdy-bg-elevated)" />
            <polygon points="192,134 216,84 232,84 208,134" fill="var(--bdy-canary)" />
          </g>
        )}

        {plate === "cmyk-quad-grid" && (
          <g>
            {/* Serialized 2x2 Warhol Colorway Repeat */}
            <rect
              x="16"
              y="14"
              width="140"
              height="92"
              fill={showCobalt ? "var(--bdy-cobalt)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <rect
              x="164"
              y="14"
              width="140"
              height="92"
              fill={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <rect
              x="16"
              y="114"
              width="140"
              height="92"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <rect
              x="164"
              y="114"
              width="140"
              height="92"
              fill="var(--bdy-magenta)"
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            {[
              { x: 86, y: 60, fill: "var(--bdy-canary)" },
              { x: 234, y: 60, fill: "var(--bdy-cobalt)" },
              { x: 86, y: 160, fill: "var(--bdy-bg-elevated)" },
              { x: 234, y: 160, fill: "var(--bdy-canary)" },
            ].map((cell) => (
              <g key={`${cell.x}-${cell.y}`}>
                <circle
                  cx={cell.x}
                  cy={cell.y}
                  r="26"
                  fill={cell.fill}
                  stroke={strokeColor}
                  strokeWidth="3.5"
                />
                <circle cx={cell.x} cy={cell.y} r="9" fill={strokeColor} />
              </g>
            ))}
          </g>
        )}

        {plate === "gallery-star-callout" && (
          <g>
            {showCobalt && (
              <rect x="0" y="0" width="320" height="220" fill={`url(#${patCobalt})`} />
            )}
            {/* 12-Point Pop Exhibition Medallion */}
            <polygon
              points="160,20 182,66 232,46 216,96 266,110 216,126 232,174 182,154 160,200 138,154 88,174 104,126 54,110 104,96 88,46 138,66"
              fill={showCanary ? "var(--bdy-canary)" : "var(--bdy-bg-elevated)"}
              stroke={strokeColor}
              strokeWidth="4"
            />
            <circle
              cx="160"
              cy="110"
              r="36"
              fill={showVermilion ? "var(--bdy-vermilion)" : "var(--bdy-bg-surface)"}
              stroke={strokeColor}
              strokeWidth="3.5"
            />
            <text
              x="160"
              y="116"
              textAnchor="middle"
              fill={showVermilion ? "var(--bdy-on-vermilion)" : "var(--bdy-ink)"}
              fontSize="16"
              fontWeight="900"
              fontFamily="var(--bdy-font-display)"
            >
              1964
            </text>
          </g>
        )}

        {/* Optional Lower Caption Strip */}
        {caption && (
          <g>
            <rect
              x="14"
              y="176"
              width="292"
              height="30"
              fill="var(--bdy-canary)"
              stroke="var(--bdy-border-strong)"
              strokeWidth="3"
            />
            <text
              x="160"
              y="196"
              textAnchor="middle"
              fill="var(--bdy-on-canary)"
              fontSize="12"
              fontWeight="900"
              fontFamily="var(--bdy-font-display)"
            >
              {caption}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Signature 3px India-ink framed gallery panel with hard offset shadow & optional Ben-Day header.
 */
export function BdyGalleryFrame({
  edition,
  screen,
  title,
  band = "surface",
  benday = false,
  children,
  className = "",
}: {
  edition: string;
  screen?: string;
  title?: string;
  band?: BdyBandTone;
  benday?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const headerStyles: Record<BdyBandTone, { bg: string; fg: string; sub: string }> = {
    white: {
      bg: "var(--bdy-bg-elevated)",
      fg: "var(--bdy-ink)",
      sub: "var(--bdy-cobalt-text)",
    },
    surface: {
      bg: "var(--bdy-bg-surface)",
      fg: "var(--bdy-ink)",
      sub: "var(--bdy-cobalt-text)",
    },
    canary: {
      bg: "var(--bdy-canary)",
      fg: "var(--bdy-on-canary)",
      sub: "var(--bdy-on-canary)",
    },
    cobalt: {
      bg: "var(--bdy-cobalt)",
      fg: "var(--bdy-on-cobalt)",
      sub: "var(--bdy-on-cobalt)",
    },
    vermilion: {
      bg: "var(--bdy-vermilion)",
      fg: "var(--bdy-on-vermilion)",
      sub: "var(--bdy-on-vermilion)",
    },
  };

  const st = headerStyles[band];

  return (
    <section className={`bdy-frame min-w-0 overflow-hidden ${className}`}>
      <div
        style={{
          backgroundColor: st.bg,
          color: st.fg,
          borderBottomColor: "var(--bdy-border-strong)",
        }}
        className={`border-b-[3px] px-4 py-3 sm:px-5 ${benday ? "bdy-benday-ink" : ""}`}
      >
        <div className="bdy-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] uppercase">
          <span style={{ color: st.sub }}>{edition}</span>
          {screen && <span style={{ color: st.fg }}>{screen}</span>}
        </div>
        {title && (
          <h3 className="bdy-display mt-1 text-lg leading-[1.15] font-black uppercase sm:text-xl">
            {title}
          </h3>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export interface BdyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "vermilion" | "canary" | "magenta" | "kelly" | "ink" | "gallery";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Sharp-cornered silkscreen button with tactile 2px offset press snap.
 */
export function BdyButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: BdyButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    "cobalt" | "vermilion" | "canary" | "magenta" | "kelly" | "ink" | "gallery",
    { bg: string; hoverBg: string; fg: string }
  > = {
    cobalt: {
      bg: "var(--bdy-cobalt)",
      hoverBg: "var(--bdy-cobalt-hover)",
      fg: "var(--bdy-on-cobalt)",
    },
    vermilion: {
      bg: "var(--bdy-vermilion)",
      hoverBg: "var(--bdy-vermilion-hover)",
      fg: "var(--bdy-on-vermilion)",
    },
    canary: {
      bg: "var(--bdy-canary)",
      hoverBg: "var(--bdy-canary-hover)",
      fg: "var(--bdy-on-canary)",
    },
    magenta: {
      bg: "var(--bdy-magenta)",
      hoverBg: "var(--bdy-magenta-hover)",
      fg: "var(--bdy-on-magenta)",
    },
    kelly: {
      bg: "var(--bdy-kelly)",
      hoverBg: "var(--bdy-kelly-hover)",
      fg: "var(--bdy-on-kelly)",
    },
    ink: {
      bg: "var(--bdy-ink)",
      hoverBg: "var(--bdy-ink-secondary)",
      fg: "var(--bdy-on-ink)",
    },
    gallery: {
      bg: "var(--bdy-bg-elevated)",
      hoverBg: "var(--bdy-bg-surface)",
      fg: "var(--bdy-ink)",
    },
  };

  const sizeClass =
    size === "sm"
      ? "min-h-9 px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-11 px-5 py-2.5 text-sm gap-2"
        : "min-h-10 px-4 py-2 text-xs sm:text-sm gap-2";

  const p = palette[variant];
  const isDisabled = Boolean(disabled || loading);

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
        borderColor: "var(--bdy-border-strong)",
        boxShadow: isDisabled ? "none" : "var(--bdy-shadow-control)",
      }}
      className={`bdy-transition inline-flex cursor-pointer items-center justify-center border-2 font-bold tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bdy-cobalt)] active:translate-x-[2px] active:translate-y-[2px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export interface BdyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: string;
  hint?: string;
  error?: string;
}

/**
 * Bold India-ink bordered collector input with vermilion role="alert" validation.
 */
export function BdyInput({
  label,
  prefix,
  hint,
  error,
  id,
  className = "",
  ...props
}: BdyInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-bold tracking-[0.04em] text-[var(--bdy-ink)] uppercase"
        >
          {label}
        </label>
      )}
      <div
        style={{
          backgroundColor: "var(--bdy-bg-elevated)",
          borderColor: error ? "var(--bdy-vermilion)" : "var(--bdy-border-strong)",
        }}
        className="bdy-transition flex min-h-10 items-center overflow-hidden border-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--bdy-cobalt)]"
      >
        {prefix && (
          <span
            style={{
              backgroundColor: "var(--bdy-canary)",
              color: "var(--bdy-on-canary)",
              borderRightColor: "var(--bdy-border-strong)",
            }}
            className="bdy-mono flex h-full shrink-0 items-center border-r-2 px-2.5 py-2 text-[10.5px] font-bold"
          >
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="w-full min-w-0 bg-transparent px-3 py-2 text-sm font-medium text-[var(--bdy-ink)] placeholder:text-[var(--bdy-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45"
          {...props}
        />
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-bold text-[var(--bdy-vermilion-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--bdy-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * AA-calibrated Pop Art silkscreen channel badge.
 */
export function BdyBadge({
  tone = "cobalt",
  children,
  className = "",
}: {
  tone?: "cobalt" | "vermilion" | "canary" | "magenta" | "kelly" | "gallery";
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<
    "cobalt" | "vermilion" | "canary" | "magenta" | "kelly" | "gallery",
    { bg: string; fg: string; border: string }
  > = {
    cobalt: {
      bg: "var(--bdy-cobalt-soft)",
      fg: "var(--bdy-cobalt-text)",
      border: "var(--bdy-cobalt)",
    },
    vermilion: {
      bg: "var(--bdy-vermilion-soft)",
      fg: "var(--bdy-vermilion-text)",
      border: "var(--bdy-vermilion)",
    },
    canary: {
      bg: "var(--bdy-canary)",
      fg: "var(--bdy-on-canary)",
      border: "var(--bdy-border-strong)",
    },
    magenta: {
      bg: "var(--bdy-magenta-soft)",
      fg: "var(--bdy-magenta-text)",
      border: "var(--bdy-magenta)",
    },
    kelly: {
      bg: "var(--bdy-kelly-soft)",
      fg: "var(--bdy-kelly-text)",
      border: "var(--bdy-kelly)",
    },
    gallery: {
      bg: "var(--bdy-bg-surface)",
      fg: "var(--bdy-ink)",
      border: "var(--bdy-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
      }}
      className={`bdy-mono inline-flex items-center border-2 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Silkscreen squeegee ink-pass progress loader.
 */
export function BdyLoader({
  label = "PULLING 4-COLOR SILKSCREEN PROOF...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{ borderColor: "var(--bdy-border-strong)" }}
      className={`bdy-recess border-2 p-3 ${className}`}
    >
      <div className="bdy-mono flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[var(--bdy-ink)]">
        <span>{label}</span>
        <span className="text-[var(--bdy-cobalt-text)]">MSG-64</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--bdy-bg-elevated)",
          borderColor: "var(--bdy-border-strong)",
        }}
        className="mt-2 h-2.5 w-full overflow-hidden border-2"
      >
        <div
          style={{ backgroundColor: "var(--bdy-cobalt)" }}
          className="bdy-squeegee-pass h-full w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Sharp gallery tab selector locking active tab into Canary Yellow + #111111 India Ink (11.94:1 AAA).
 */
export function BdyTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--bdy-bg-surface)",
        borderColor: "var(--bdy-border-strong)",
      }}
      className={`inline-flex flex-wrap gap-1 border-2 p-1 ${className}`}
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
            style={{
              backgroundColor: active ? "var(--bdy-canary)" : "transparent",
              color: active ? "var(--bdy-on-canary)" : "var(--bdy-ink)",
              borderColor: active ? "var(--bdy-border-strong)" : "transparent",
            }}
            className="bdy-transition min-h-9 cursor-pointer border-2 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.04em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bdy-cobalt)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Chunky silkscreen switch with square registration thumb.
 */
export function BdySwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-bold text-[var(--bdy-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--bdy-ink-muted)]">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--bdy-cobalt)" : "var(--bdy-bg-recess)",
          borderColor: "var(--bdy-border-strong)",
        }}
        className="bdy-transition relative mt-0.5 inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bdy-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--bdy-canary)" : "var(--bdy-ink)",
            borderColor: "var(--bdy-border-strong)",
            transform: checked ? "translateX(22px)" : "translateX(0px)",
          }}
          className="bdy-transition block h-4 w-4 border"
        />
      </button>
    </div>
  );
}

/**
 * Interactive Primitives Lab showcasing Pop Art Ben-Day dot screens, 3px India ink frames,
 * primary color AAA guarantees, 7-state gallery controls, and 2.25px screenprint icons.
 */
export function PopArtBendayPrimitivesDemo({ locale = "zh" }: { locale?: PopLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"screens" | "controls" | "plates">("screens");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [showError, setShowError] = React.useState(false);
  const [dotBackdrop, setDotBackdrop] = React.useState(true);
  const [editionInput, setEditionInput] = React.useState("MSG64-14");

  const channels = [
    {
      name: isZh ? "主钴蓝 · Primary Cobalt" : "Primary Cobalt",
      token: "--bdy-cobalt",
      bg: "var(--bdy-cobalt)",
      fg: "var(--bdy-on-cobalt)",
      ratio: "7.70:1 / 8.16:1",
    },
    {
      name: isZh ? "波普朱红 · Pop Vermilion" : "Pop Vermilion",
      token: "--bdy-vermilion",
      bg: "var(--bdy-vermilion)",
      fg: "var(--bdy-on-vermilion)",
      ratio: "5.75:1 / 7.73:1",
    },
    {
      name: isZh ? "金丝雀黄 · Canary AAA" : "Canary Yellow AAA",
      token: "--bdy-canary",
      bg: "var(--bdy-canary)",
      fg: "var(--bdy-on-canary)",
      ratio: "11.94:1 AAA",
    },
    {
      name: isZh ? "丝网品红 · Screen Magenta" : "Screenprint Magenta",
      token: "--bdy-magenta",
      bg: "var(--bdy-magenta)",
      fg: "var(--bdy-on-magenta)",
      ratio: "6.97:1 / 8.53:1",
    },
  ];

  return (
    <div
      className={`bdy-root min-h-full w-full overflow-x-hidden ${dotBackdrop ? "bdy-benday-ink" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="bdy-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <BdyGalleryMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="bdy-mono text-[10px] font-bold tracking-[0.14em] text-[var(--bdy-cobalt-text)] uppercase">
                TN-THEME-074 · POP ART BEN-DAY PRIMITIVES
              </div>
              <h2 className="bdy-display text-xl font-black text-[var(--bdy-ink)] uppercase sm:text-2xl">
                {isZh ? "1960s 本戴网点原语实验室" : "1960s Ben-Day Primitives Lab"}
              </h2>
            </div>
          </div>
          <BdyTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { value: "screens", label: isZh ? "网屏与原色" : "Dot Screens & Ink" },
              { value: "controls", label: isZh ? "七态画廊控件" : "7-State Controls" },
              { value: "plates", label: isZh ? "丝网版画与图标" : "Plates & Icons" },
            ]}
          />
        </header>

        {activeTab === "screens" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <BdyGalleryFrame
              edition="4-SCREEN PRIMARY CHANNELS"
              screen="WCAG 2.1 AA / AAA"
              title={isZh ? "波普四色丝网与纯 CSS 本戴网屏" : "Pop Art Primaries & Ben-Day Screens"}
              band="canary"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {channels.map((ch) => (
                  <div
                    key={ch.token}
                    style={{
                      backgroundColor: ch.bg,
                      color: ch.fg,
                      borderColor: "var(--bdy-border-strong)",
                      boxShadow: "var(--bdy-shadow-control)",
                    }}
                    className="border-2 p-3.5"
                  >
                    <div className="bdy-mono flex items-center justify-between text-[10px] font-bold">
                      <span>{ch.token}</span>
                      <span>{ch.ratio}</span>
                    </div>
                    <div className="bdy-display mt-1 text-base font-black uppercase">{ch.name}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t-2 border-[var(--bdy-border-strong)] pt-5 sm:grid-cols-4">
                {[
                  { cls: "bdy-benday-cobalt", label: "COBALT 45°" },
                  { cls: "bdy-benday-vermilion", label: "VERMILION 45°" },
                  { cls: "bdy-benday-canary", label: "CANARY 45°" },
                  { cls: "bdy-benday-coarse", label: "COARSE DUO" },
                ].map((dot) => (
                  <div
                    key={dot.cls}
                    style={{
                      backgroundColor: "var(--bdy-bg-elevated)",
                      borderColor: "var(--bdy-border-strong)",
                    }}
                    className={`flex h-20 flex-col justify-end border-2 p-2 ${dot.cls}`}
                  >
                    <span
                      style={{
                        backgroundColor: "var(--bdy-bg-elevated)",
                        borderColor: "var(--bdy-border-strong)",
                      }}
                      className="bdy-mono inline-block w-fit border px-1.5 py-0.5 text-[9px] font-bold text-[var(--bdy-ink)]"
                    >
                      {dot.label}
                    </span>
                  </div>
                ))}
              </div>
            </BdyGalleryFrame>

            <BdyGalleryFrame
              edition="OFFSET HALFTONE SHADOW"
              screen="3PX KEYPLATE"
              title={isZh ? "错位网点影与展墙标牌" : "Halftone Offset & Wall Plaque"}
              band="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="bdy-halftone-plate mr-2 mb-2">
                  <div
                    style={{
                      backgroundColor: "var(--bdy-bg-elevated)",
                      borderColor: "var(--bdy-border-strong)",
                    }}
                    className="relative z-10 border-[3px] p-4"
                  >
                    <div className="bdy-mono text-[10px] font-bold text-[var(--bdy-cobalt-text)] uppercase">
                      .BDY-HALFTONE-PLATE
                    </div>
                    <div className="bdy-display mt-1 text-lg font-black text-[var(--bdy-ink)] uppercase">
                      {isZh ? "纯 CSS 错位本戴投影板" : "Offset Ben-Day Shadow Plate"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--bdy-ink-secondary)]">
                      {isZh
                        ? "以 8px 偏移径向网点背板替代柔和模糊阴影，致敬 1960 年代纽约波普丝网画廊。"
                        : "Replaces blurry SaaS drop shadows with an 8px offset cobalt Ben-Day halftone plate."}
                    </p>
                  </div>
                </div>
                <BdyCaptionPlaque
                  catalogCode="MSG-64-01"
                  title={isZh ? "巨幅钴蓝笔触四号" : "Cobalt Brushstroke No. 4"}
                  year="1964"
                  medium={
                    isZh
                      ? "310g 棉纸四色丝网与本戴网点"
                      : "4-Screen Serigraph & Ben-Day on 310gsm Rag"
                  }
                  dimensions="91.4 × 66.0 CM"
                  edition="ED. 14/50"
                />
                <BdyRegistrationBar edition="PROOF OK" pitchLabel="45° · 10PX PITCH" />
              </div>
            </BdyGalleryFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <BdyGalleryFrame
              edition="7-STATE PRESS MATRIX"
              screen="SNAP 110MS"
              title={isZh ? "波普画廊按钮与套色标签" : "Gallery Buttons & Channel Stamps"}
              band="cobalt"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <BdyButton variant="cobalt">
                  <BdyIcon icon={Printer} size="sm" />
                  <span>{isZh ? "主钴蓝操作" : "Primary Cobalt"}</span>
                </BdyButton>
                <BdyButton variant="vermilion">{isZh ? "波普朱红" : "Pop Vermilion"}</BdyButton>
                <BdyButton variant="canary">{isZh ? "金丝雀黄 AAA" : "Canary AAA"}</BdyButton>
                <BdyButton variant="magenta">{isZh ? "丝网品红" : "Magenta"}</BdyButton>
                <BdyButton variant="kelly">{isZh ? "对位青绿" : "Kelly Check"}</BdyButton>
                <BdyButton variant="ink">{isZh ? "印度浓墨" : "India Ink"}</BdyButton>
                <BdyButton variant="gallery">{isZh ? "展墙次级" : "Gallery Sheet"}</BdyButton>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t-2 border-[var(--bdy-border-strong)] pt-4">
                <BdyButton
                  variant="cobalt"
                  size="sm"
                  loading={loadingDemo}
                  onClick={() => setLoadingDemo((v) => !v)}
                >
                  <span>
                    {loadingDemo
                      ? isZh
                        ? "丝网刮墨校样中..."
                        : "Pulling Proof..."
                      : isZh
                        ? "切换加载态"
                        : "Toggle Loading"}
                  </span>
                </BdyButton>
                <BdyButton variant="gallery" size="sm" disabled>
                  {isZh ? "已售罄版次 (Disabled)" : "Edition Closed (Disabled)"}
                </BdyButton>
                <BdyBadge tone="cobalt">COBALT</BdyBadge>
                <BdyBadge tone="vermilion">SOLD OUT</BdyBadge>
                <BdyBadge tone="canary">AP 1/5</BdyBadge>
                <BdyBadge tone="kelly">REGISTERED</BdyBadge>
              </div>

              <div className="mt-5">
                <BdyLoader
                  label={
                    isZh
                      ? "正在套印 1964 默瑟画廊四色丝网版..."
                      : "REGISTERING 4-PASS MERCER SERIGRAPH..."
                  }
                />
              </div>
            </BdyGalleryFrame>

            <BdyGalleryFrame
              edition="COLLECTOR INPUT & SWITCHES"
              screen="ARIA-INVALID · ROLE=ALERT"
              title={isZh ? "版次录入与网屏开关" : "Edition Input & Screen Switches"}
              band="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <BdyInput
                  label={isZh ? "画廊版次编号" : "Gallery Edition Serial"}
                  prefix="ED."
                  value={editionInput}
                  onChange={(e) => setEditionInput(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "版次编码须以 MSG64- 开头并附两位编号。"
                        : "Edition code must begin with MSG64- followed by 2 digits."
                      : undefined
                  }
                  hint={
                    isZh
                      ? "金丝雀黄前缀区严格锁定 #111111 印度墨（11.94:1 AAA）。"
                      : "Canary prefix locks to #111111 India ink (11.94:1 AAA)."
                  }
                />
                <BdySwitch
                  checked={showError}
                  onChange={setShowError}
                  label={isZh ? "演示波普朱红校验告警" : "Simulate Vermilion Error Alert"}
                  description={
                    isZh
                      ? "展示 aria-invalid 红框与 role=alert 错误文案。"
                      : "Demonstrates aria-invalid vermilion rule and role=alert copy."
                  }
                />
                <BdySwitch
                  checked={dotBackdrop}
                  onChange={setDotBackdrop}
                  label={isZh ? "显示画廊本戴网点底纹" : "Show Gallery Ben-Day Dot Screen"}
                  description={
                    isZh
                      ? "在纯白或午夜画廊展墙叠加 45° 错排径向本戴网点。"
                      : "Overlays pure-CSS 45° staggered radial Ben-Day dots on the wall."
                  }
                />
              </div>
            </BdyGalleryFrame>
          </div>
        )}

        {activeTab === "plates" && (
          <BdyGalleryFrame
            edition="SERIGRAPH PLATES · 2.25PX INK"
            screen="6 CLEAN-ROOM POP ARTWORKS"
            title={
              isZh ? "纯 SVG 1960s 丝网版画与 2.25px 图标" : "Pure-SVG 1960s Prints & 2.25px Icons"
            }
            band="canary"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "brushstroke-ribbon",
                    zh: "巨幅钴蓝笔触",
                    en: "Cobalt Brushstroke",
                    tag: "ED. 14/50",
                  },
                  {
                    id: "soup-vessel-pop",
                    zh: "波普罐头容器",
                    en: "Pop Vessel No. 2",
                    tag: "ED. 08/50",
                  },
                  {
                    id: "cmyk-quad-grid",
                    zh: "四格套色变体",
                    en: "Quad Colorway",
                    tag: "AP 02/10",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--bdy-bg-surface)",
                    borderColor: "var(--bdy-border-strong)",
                  }}
                  className="border-2 p-3"
                >
                  <BdyPrintPlate plate={item.id} className="h-40 w-full" />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="bdy-display text-sm font-black text-[var(--bdy-ink)] uppercase">
                      {isZh ? item.zh : item.en}
                    </span>
                    <BdyBadge tone="cobalt">{item.tag}</BdyBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--bdy-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: Printer, name: "SERIGRAPH" },
                { icon: Palette, name: "COLORWAY" },
                { icon: Layers, name: "4-SCREEN" },
                { icon: Crosshair, name: "REGISTER" },
                { icon: Grid2x2, name: "QUAD GRID" },
                { icon: Frame, name: "3PX FRAME" },
                { icon: Stamp, name: "PROOF" },
                { icon: Sparkles, name: "BEN-DAY" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    backgroundColor: "var(--bdy-bg-surface)",
                    borderColor: "var(--bdy-border-strong)",
                  }}
                  className="flex items-center gap-2 border-2 p-2.5"
                >
                  <BdyIcon icon={it.icon} size="md" />
                  <span className="bdy-mono text-[10px] font-bold text-[var(--bdy-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </BdyGalleryFrame>
        )}
      </div>
    </div>
  );
}

export default PopArtBendayPrimitivesDemo;
