import {
  Compass,
  Grid2x2,
  Landmark,
  Orbit,
  Radar,
  Rocket,
  Satellite,
  Sparkles,
} from "lucide-react";
import * as React from "react";

type SvmLocale = "zh" | "en";

export type SvmMuralId =
  | "sputnik-orbit-arc"
  | "cosmonaut-visor-ray"
  | "vostok-launch-plume"
  | "lunar-telemetry-dish"
  | "orbital-station-dock"
  | "star-compass-frieze";

export type SvmBandTone = "stone" | "surface" | "band" | "cobalt" | "vermilion";
export type SvmIconSize = "xs" | "sm" | "md" | "lg";

const SVM_ICON_SPEC: Record<SvmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2.0 },
  md: { px: 18, stroke: 1.95 },
  lg: { px: 22, stroke: 1.9 },
};

/**
 * Clean-room Zvezda Orbital Pavilion (ZOP-61) inlaid cobalt-and-brass smalt emblem.
 */
export function SvmPavilionMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--svm-cobalt)"
        stroke="var(--svm-border-strong)"
        strokeWidth="2"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="14"
        ry="6.5"
        transform="rotate(-28 20 20)"
        stroke="var(--svm-brass-tile)"
        strokeWidth="2.2"
      />
      <path d="M12 28 L29 11 L24 22 Z" fill="var(--svm-vermilion)" />
      <circle cx="28" cy="12" r="3.5" fill="var(--svm-brass-tile)" />
      <rect x="6" y="6" width="5" height="5" fill="var(--svm-on-cobalt)" />
    </svg>
  );
}

/**
 * Monumental 2.0px architectural icon wrapper over lucide-react.
 */
export function SvmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SvmIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SVM_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Horizontal smalt-and-brass orbital telemetry frieze divider.
 */
export function SvmBrassFrieze({
  orbitLabel = "APOGEE 327 KM · INC 64.9°",
  tileCount = "18,400 SMALT TILES",
  className = "",
}: {
  orbitLabel?: string;
  tileCount?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--svm-bg-surface)",
        borderColor: "var(--svm-border-strong)",
      }}
      className={`flex flex-wrap items-center justify-between gap-2 rounded-[var(--svm-radius-control)] border-2 px-3 py-2 ${className}`}
    >
      <div className="flex items-center gap-2">
        <div
          style={{ borderColor: "var(--svm-border-strong)" }}
          className="flex h-3.5 w-20 overflow-hidden border"
        >
          <span className="flex-1 bg-[var(--svm-cobalt)]" />
          <span className="flex-1 bg-[var(--svm-vermilion)]" />
          <span className="flex-1 bg-[var(--svm-brass-tile)]" />
          <span className="flex-1 bg-[var(--svm-pine)]" />
        </div>
        <span className="svm-mono text-[10px] font-bold tracking-[0.08em] text-[var(--svm-ink)]">
          {orbitLabel}
        </span>
      </div>
      <div className="svm-mono flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[var(--svm-cobalt-text)]">
        <SvmIcon icon={Orbit} size="xs" />
        <span>{tileCount}</span>
      </div>
    </div>
  );
}

/**
 * Cast-stone monumental exhibition plaque with brass-accented tabular coordinates.
 */
export function SvmMissionPlaque({
  code,
  title,
  orbitSpec,
  tesserae,
  dimensions,
  className = "",
}: {
  code: string;
  title: string;
  orbitSpec: string;
  tesserae: string;
  dimensions: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--svm-bg-elevated)",
        borderColor: "var(--svm-border-strong)",
        boxShadow: "var(--svm-shadow-control)",
      }}
      className={`min-w-0 rounded-[var(--svm-radius-control)] border-2 p-3.5 ${className}`}
    >
      <div className="svm-mono flex items-center justify-between gap-2 border-b-2 border-[var(--svm-border-strong)] pb-1.5 text-[10px] font-bold tracking-[0.1em] uppercase">
        <span className="text-[var(--svm-cobalt-text)]">{code}</span>
        <span className="text-[var(--svm-vermilion-text)]">{orbitSpec}</span>
      </div>
      <div className="svm-display mt-2 text-base leading-tight font-bold text-[var(--svm-ink)] uppercase">
        {title}
      </div>
      <div className="mt-1 text-xs font-medium text-[var(--svm-ink-secondary)]">{tesserae}</div>
      <div className="svm-mono mt-1.5 text-[10.5px] font-semibold text-[var(--svm-ink-muted)]">
        {dimensions}
      </div>
    </div>
  );
}

/**
 * Six clean-room mid-century cosmonaut pure-SVG smalt tile murals with toggleable
 * tessera grout seams, angular orbital trajectory sweeps, and brass-gold tile inlays.
 */
export function SvmMosaicMural({
  mural = "sputnik-orbit-arc",
  showTesserae = true,
  showOrbits = true,
  showBrassInlay = true,
  inscription,
  className = "h-60 w-full",
}: {
  mural?: SvmMuralId;
  showTesserae?: boolean;
  showOrbits?: boolean;
  showBrassInlay?: boolean;
  inscription?: string;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const groutId = `svm-grout-${uid}`;

  return (
    <div
      style={{
        backgroundColor: "var(--svm-bg-elevated)",
        borderColor: "var(--svm-border-strong)",
      }}
      className={`relative overflow-hidden rounded-[var(--svm-radius-monument)] border-2 ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Mid-century cosmonaut smalt mosaic mural: ${mural}`}
      >
        <defs>
          <pattern id={groutId} width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M 14 0 L 0 0 0 14"
              fill="none"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="1.2"
              opacity="0.34"
            />
          </pattern>
        </defs>

        {/* Deep Cosmic Cobalt Smalt Mural Ground */}
        <rect x="0" y="0" width="320" height="220" fill="var(--svm-cobalt)" />

        {/* Faceted Architectural Sky Bands */}
        <polygon points="0,0 130,0 78,220 0,220" fill="var(--svm-cobalt-hover)" />
        <polygon points="220,0 320,0 320,140 250,220" fill="var(--svm-ink)" opacity="0.24" />

        {mural === "sputnik-orbit-arc" && (
          <g>
            {/* Planetary Horizon Disc */}
            <circle cx="88" cy="186" r="78" fill="var(--svm-pine)" />
            <path d="M18 164 Q88 122 158 166" stroke="var(--svm-brass-tile)" strokeWidth="4" />
            {/* Vermilion Launch Velocity Wedge */}
            <polygon points="74,174 234,64 218,96 106,192" fill="var(--svm-vermilion)" />
            {/* Sputnik Brass Sphere & 4 Swept Antennae */}
            <circle
              cx="236"
              cy="64"
              r="18"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)"}
              stroke="var(--svm-ink)"
              strokeWidth="2.5"
            />
            <line
              x1="224"
              y1="74"
              x2="156"
              y2="122"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.5"
            />
            <line
              x1="228"
              y1="80"
              x2="178"
              y2="146"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.2"
            />
            <line
              x1="220"
              y1="64"
              x2="142"
              y2="92"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.2"
            />
          </g>
        )}

        {mural === "cosmonaut-visor-ray" && (
          <g>
            {/* Radiating Brass Rays */}
            {showBrassInlay &&
              Array.from({ length: 8 }, (_, i) => {
                const a = (-150 + i * 20) * (Math.PI / 180);
                return (
                  <line
                    key={i}
                    x1="160"
                    y1="118"
                    x2={160 + Math.cos(a) * 140}
                    y2={118 + Math.sin(a) * 140}
                    stroke="var(--svm-brass-tile)"
                    strokeWidth="3.5"
                  />
                );
              })}
            {/* Geometric Helmet Silhouette */}
            <path
              d="M104 198 L112 140 C112 96, 208 96, 208 140 L216 198 Z"
              fill="var(--svm-vermilion)"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.5"
            />
            <circle
              cx="160"
              cy="112"
              r="46"
              fill="var(--svm-bg-elevated)"
              stroke="var(--svm-ink)"
              strokeWidth="3"
            />
            {/* Gold Reflective Visor Shield */}
            <rect
              x="128"
              y="90"
              width="64"
              height="40"
              rx="14"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-cobalt-hover)"}
              stroke="var(--svm-ink)"
              strokeWidth="2.5"
            />
            <polygon
              points="140,98 158,98 146,122 134,122"
              fill="var(--svm-bg-elevated)"
              opacity="0.65"
            />
          </g>
        )}

        {mural === "vostok-launch-plume" && (
          <g>
            {/* Stepped Vermilion & Brass Exhaust Plume */}
            <polygon points="160,110 84,220 236,220" fill="var(--svm-vermilion)" />
            <polygon
              points="160,126 122,220 198,220"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)"}
            />
            {/* Monumental Angular Rocket Body */}
            <polygon points="160,22 184,82 184,132 136,132 136,82" fill="var(--svm-bg-elevated)" />
            <polygon points="136,96 112,142 136,134" fill="var(--svm-vermilion)" />
            <polygon points="184,96 208,142 184,134" fill="var(--svm-vermilion)" />
            <rect x="148" y="64" width="24" height="12" fill="var(--svm-cobalt)" />
          </g>
        )}

        {mural === "lunar-telemetry-dish" && (
          <g>
            {/* Geometric Moon Disc */}
            <circle
              cx="236"
              cy="64"
              r="34"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)"}
            />
            <circle cx="246" cy="56" r="24" fill="var(--svm-cobalt)" />
            {/* Parabolic Dish Tower */}
            <polygon points="62,216 98,136 134,216" fill="var(--svm-bg-surface)" />
            <path
              d="M54 96 C78 146, 134 156, 168 124 Z"
              fill="var(--svm-vermilion)"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.5"
            />
            <line
              x1="112"
              y1="114"
              x2="214"
              y2="72"
              stroke="var(--svm-brass-tile)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          </g>
        )}

        {mural === "orbital-station-dock" && (
          <g>
            {/* Geometric Modular Space Station */}
            <rect
              x="74"
              y="96"
              width="172"
              height="28"
              fill="var(--svm-bg-elevated)"
              stroke="var(--svm-ink)"
              strokeWidth="2"
            />
            <rect
              x="140"
              y="74"
              width="40"
              height="72"
              fill="var(--svm-vermilion)"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2"
            />
            {/* Solar Array Tile Wings */}
            <rect
              x="34"
              y="54"
              width="52"
              height="28"
              fill="var(--svm-pine)"
              stroke="var(--svm-brass-tile)"
              strokeWidth="2"
            />
            <rect
              x="234"
              y="138"
              width="52"
              height="28"
              fill="var(--svm-pine)"
              stroke="var(--svm-brass-tile)"
              strokeWidth="2"
            />
            <circle
              cx="160"
              cy="110"
              r="10"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-cobalt)"}
            />
          </g>
        )}

        {mural === "star-compass-frieze" && (
          <g>
            {/* 8-Point Monumental Cosmic Star */}
            <polygon
              points="160,24 176,94 246,110 176,126 160,196 144,126 74,110 144,94"
              fill={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)"}
              stroke="var(--svm-ink)"
              strokeWidth="2.5"
            />
            <polygon
              points="160,52 172,98 218,110 172,122 160,168 148,122 102,110 148,98"
              fill="var(--svm-vermilion)"
            />
            <circle cx="160" cy="110" r="14" fill="var(--svm-cobalt)" />
          </g>
        )}

        {/* Elliptical Angular Orbital Trajectories */}
        {showOrbits && (
          <g>
            <ellipse
              cx="160"
              cy="112"
              rx="132"
              ry="48"
              transform="rotate(-18 160 112)"
              stroke="var(--svm-bg-elevated)"
              strokeWidth="2.4"
            />
            <ellipse
              cx="160"
              cy="112"
              rx="108"
              ry="34"
              transform="rotate(24 160 112)"
              stroke={showBrassInlay ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)"}
              strokeWidth="2"
              strokeDasharray="7 4"
            />
          </g>
        )}

        {/* Glazed Smalt Glass Tessera Grout Grid Overlay */}
        {showTesserae && <rect x="0" y="0" width="320" height="220" fill={`url(#${groutId})`} />}
      </svg>

      {inscription && (
        <div
          style={{
            backgroundColor: "var(--svm-brass-tile)",
            borderColor: "var(--svm-ink)",
            color: "var(--svm-on-brass-tile)",
          }}
          className="svm-mono absolute bottom-2 left-2 border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
        >
          {inscription}
        </div>
      )}
    </div>
  );
}

/**
 * Monumental 2px architectural pavilion panel with cobalt/vermilion/band header.
 */
export function SvmMonumentFrame({
  code,
  orbit,
  title,
  band = "band",
  children,
  className = "",
}: {
  code?: string;
  orbit?: string;
  title?: string;
  band?: SvmBandTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<SvmBandTone, { bg: string; fg: string; sub: string }> = {
    stone: {
      bg: "var(--svm-bg-elevated)",
      fg: "var(--svm-ink)",
      sub: "var(--svm-cobalt-text)",
    },
    surface: {
      bg: "var(--svm-bg-surface)",
      fg: "var(--svm-ink)",
      sub: "var(--svm-cobalt-text)",
    },
    band: {
      bg: "var(--svm-bg-band)",
      fg: "var(--svm-ink)",
      sub: "var(--svm-cobalt-text)",
    },
    cobalt: {
      bg: "var(--svm-cobalt)",
      fg: "var(--svm-on-cobalt)",
      sub: "var(--svm-on-cobalt)",
    },
    vermilion: {
      bg: "var(--svm-vermilion)",
      fg: "var(--svm-on-vermilion)",
      sub: "var(--svm-on-vermilion)",
    },
  };
  const tone = styles[band];

  return (
    <section className={`svm-monument-frame min-w-0 overflow-hidden ${className}`}>
      {(code || title || orbit) && (
        <div
          style={{
            backgroundColor: tone.bg,
            color: tone.fg,
            borderColor: "var(--svm-border-strong)",
          }}
          className="border-b-2 px-4 py-3 sm:px-5"
        >
          {(code || orbit) && (
            <div className="svm-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] uppercase">
              <span style={{ color: tone.sub }}>{code}</span>
              <span style={{ color: tone.fg }}>{orbit}</span>
            </div>
          )}
          {title && (
            <h2 className="svm-display mt-1 text-lg leading-tight font-bold uppercase sm:text-xl">
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export interface SvmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "vermilion" | "brass" | "brassTile" | "pine" | "stone" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Chamfered architectural smalt slab button with detent press collapse and loading state.
 */
export function SvmButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: SvmButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    NonNullable<SvmButtonProps["variant"]>,
    { bg: string; hoverBg: string; fg: string; border: string; shadow: string }
  > = {
    cobalt: {
      bg: "var(--svm-cobalt)",
      hoverBg: "var(--svm-cobalt-hover)",
      fg: "var(--svm-on-cobalt)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    vermilion: {
      bg: "var(--svm-vermilion)",
      hoverBg: "var(--svm-vermilion-hover)",
      fg: "var(--svm-on-vermilion)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    brass: {
      bg: "var(--svm-brass)",
      hoverBg: "var(--svm-brass-hover)",
      fg: "var(--svm-on-brass)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    brassTile: {
      bg: "var(--svm-brass-tile)",
      hoverBg: "var(--svm-brass-hover)",
      fg: "var(--svm-on-brass-tile)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    pine: {
      bg: "var(--svm-pine)",
      hoverBg: "var(--svm-pine-hover)",
      fg: "var(--svm-on-pine)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    stone: {
      bg: "var(--svm-bg-elevated)",
      hoverBg: "var(--svm-bg-surface)",
      fg: "var(--svm-ink)",
      border: "var(--svm-border-strong)",
      shadow: "var(--svm-shadow-control)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--svm-bg-surface)",
      fg: "var(--svm-ink)",
      border: "var(--svm-border)",
      shadow: "none",
    },
  };

  const sizes: Record<NonNullable<SvmButtonProps["size"]>, string> = {
    sm: "min-h-9 px-3 py-1.5 text-xs",
    md: "min-h-10 px-4 py-2 text-xs sm:text-sm",
    lg: "min-h-11 px-5 py-2.5 text-sm",
  };

  const tone = palette[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      style={{
        backgroundColor:
          hovered && !isDisabled ? (variant === "brassTile" ? tone.bg : tone.hoverBg) : tone.bg,
        color: tone.fg,
        borderColor: tone.border,
        boxShadow: isDisabled ? "none" : tone.shadow,
      }}
      className={`svm-transition inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--svm-radius-control)] border-2 font-bold tracking-[0.04em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--svm-cobalt)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 animate-spin border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export interface SvmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Architectural stone-framed input with accessible Cosmonaut Vermilion role="alert".
 */
export function SvmInput({ id, label, hint, error, className = "", ...rest }: SvmInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="svm-mono block text-[11px] font-bold tracking-[0.1em] text-[var(--svm-ink)] uppercase"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--svm-bg-elevated)",
          color: "var(--svm-ink)",
          borderColor: error ? "var(--svm-vermilion)" : "var(--svm-border-strong)",
        }}
        className="svm-transition min-h-10 w-full rounded-[var(--svm-radius-control)] border-2 px-3 py-2 text-sm font-medium placeholder:text-[var(--svm-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--svm-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="svm-mono text-[11px] font-bold text-[var(--svm-vermilion-text)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--svm-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Chamfered smalt glaze badge calibrated >= 4.83:1 WCAG AA across all modes.
 */
export function SvmBadge({
  tone = "cobalt",
  children,
  className = "",
}: {
  tone?: "cobalt" | "vermilion" | "brass" | "brassTile" | "pine" | "surface";
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<NonNullable<typeof tone>, { bg: string; fg: string; border: string }> = {
    cobalt: {
      bg: "var(--svm-cobalt-soft)",
      fg: "var(--svm-cobalt-text)",
      border: "var(--svm-cobalt)",
    },
    vermilion: {
      bg: "var(--svm-vermilion-soft)",
      fg: "var(--svm-vermilion-text)",
      border: "var(--svm-vermilion)",
    },
    brass: {
      bg: "var(--svm-brass-soft)",
      fg: "var(--svm-brass-text)",
      border: "var(--svm-brass)",
    },
    brassTile: {
      bg: "var(--svm-brass-tile)",
      fg: "var(--svm-on-brass-tile)",
      border: "var(--svm-border-strong)",
    },
    pine: {
      bg: "var(--svm-pine-soft)",
      fg: "var(--svm-pine-text)",
      border: "var(--svm-pine)",
    },
    surface: {
      bg: "var(--svm-bg-surface)",
      fg: "var(--svm-ink)",
      border: "var(--svm-border-strong)",
    },
  };
  const c = map[tone];
  return (
    <span
      style={{ backgroundColor: c.bg, color: c.fg, borderColor: c.border }}
      className={`svm-mono inline-flex items-center gap-1 rounded-[var(--svm-radius-control)] border-2 px-2 py-0.5 text-[10px] leading-tight font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Orbital vector telemetry scan bar.
 */
export function SvmLoader({
  label = "TRACKING ORBITAL VECTOR...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`space-y-1.5 ${className}`}>
      <div className="svm-mono flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[var(--svm-ink-muted)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--svm-cobalt-text)]">ZOP-61</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--svm-bg-recess)",
          borderColor: "var(--svm-border-strong)",
        }}
        className="relative h-3 w-full overflow-hidden border-2"
      >
        <div
          style={{ backgroundColor: "var(--svm-vermilion)" }}
          className="svm-orbit-sweep absolute inset-y-0 left-0 w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Architectural tab bar locking active tabs into Cosmic Cobalt glaze.
 */
export function SvmTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--svm-bg-surface)",
        borderColor: "var(--svm-border-strong)",
      }}
      className={`inline-flex max-w-full flex-wrap rounded-[var(--svm-radius-control)] border-2 p-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--svm-cobalt)" : "transparent",
              color: active ? "var(--svm-on-cobalt)" : "var(--svm-ink)",
            }}
            className="svm-mono svm-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--svm-cobalt)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  backgroundColor: active ? "var(--svm-brass-tile)" : "var(--svm-bg-elevated)",
                  color: active ? "var(--svm-on-brass-tile)" : "var(--svm-ink)",
                  borderColor: "var(--svm-border-strong)",
                }}
                className="border px-1.5 py-0.5 text-[9.5px] leading-none"
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Mechanical square architectural switch with Cosmic Cobalt active lock.
 */
export function SvmSwitch({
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
        <div className="text-sm font-bold text-[var(--svm-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--svm-ink-muted)]">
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
          backgroundColor: checked ? "var(--svm-cobalt)" : "var(--svm-bg-recess)",
          borderColor: "var(--svm-border-strong)",
        }}
        className="svm-transition relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-[var(--svm-radius-control)] border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--svm-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--svm-on-cobalt)" : "var(--svm-ink)",
          }}
          className={`svm-transition block h-5 w-5 ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

/**
 * Interactive Soviet Space Mosaic Primitives Lab default export.
 */
export function SovietSpaceMosaicPrimitivesDemo({ locale = "zh" }: { locale?: SvmLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"smalt" | "controls" | "murals">("smalt");
  const [missionCode, setMissionCode] = React.useState("ZOP61-VOSTOK");
  const [showError, setShowError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [tesseraWall, setTesseraWall] = React.useState(true);
  const [showGrout, setShowGrout] = React.useState(true);

  const tiles = [
    {
      name: isZh ? "宇宙钴蓝釉砖" : "Cosmic Cobalt Tile",
      token: "--svm-cobalt",
      bg: "var(--svm-cobalt)",
      fg: "var(--svm-on-cobalt)",
    },
    {
      name: isZh ? "航天员朱红" : "Cosmonaut Vermilion",
      token: "--svm-vermilion",
      bg: "var(--svm-vermilion)",
      fg: "var(--svm-on-vermilion)",
    },
    {
      name: isZh ? "伴星黄铜嵌金 (AAA)" : "Sputnik Brass Tile (AAA)",
      token: "--svm-brass-tile",
      bg: "var(--svm-brass-tile)",
      fg: "var(--svm-on-brass-tile)",
    },
    {
      name: isZh ? "遥测松绿釉" : "Telemetry Pine",
      token: "--svm-pine",
      bg: "var(--svm-pine)",
      fg: "var(--svm-on-pine)",
    },
    {
      name: isZh ? "石灰华 / 轨道玄武岩" : "Travertine / Basalt",
      token: "--svm-bg",
      bg: "var(--svm-bg)",
      fg: "var(--svm-ink)",
    },
    {
      name: isZh ? "深玄武岩刻字墨" : "Basalt Monument Ink",
      token: "--svm-ink",
      bg: "var(--svm-ink)",
      fg: "var(--svm-on-ink)",
    },
  ];

  return (
    <div
      className={`svm-root min-h-full w-full overflow-x-hidden ${tesseraWall ? "svm-tessera-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="svm-monument-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <SvmPavilionMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="svm-mono text-[10px] font-bold tracking-[0.14em] text-[var(--svm-cobalt-text)] uppercase">
                TN-BRAND-193 · SOVIET SPACE MOSAIC PRIMITIVES
              </div>
              <h1 className="svm-display text-lg font-bold text-[var(--svm-ink)] uppercase sm:text-2xl">
                {isZh ? "苏联航天马赛克原语实验室" : "Soviet Space Mosaic Primitives Lab"}
              </h1>
            </div>
          </div>
          <SvmTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "smalt", label: isZh ? "釉色与砖缝" : "Smalt & Grout", count: 6 },
              { id: "controls", label: isZh ? "七态控件" : "7-State Controls", count: 7 },
              { id: "murals", label: isZh ? "航天壁画" : "Space Murals", count: 6 },
            ]}
          />
        </header>

        {activeTab === "smalt" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <SvmMonumentFrame
              code="SMALT GLAZE PALETTE · WCAG AA+"
              orbit="15.58:1 LIGHT · 16.01:1 DARK"
              title={
                isZh
                  ? "宇宙钴蓝、朱红与黄铜釉砖色阶"
                  : "Cosmic Cobalt, Vermilion & Brass Smalt Tiers"
              }
              band="band"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tiles.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--svm-border-strong)",
                    }}
                    className="rounded-[var(--svm-radius-control)] border-2 p-3.5"
                  >
                    <div className="svm-mono text-[10px] font-bold tracking-[0.1em] uppercase">
                      {sw.token}
                    </div>
                    <div className="svm-display mt-1 text-sm font-bold uppercase">{sw.name}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <SvmBrassFrieze
                  orbitLabel="APOGEE 327 KM · INC 64.9°"
                  tileCount={isZh ? "全配对 >= 4.83:1 AA" : "ALL PAIRS >= 4.83:1 AA"}
                />
              </div>
            </SvmMonumentFrame>

            <SvmMonumentFrame
              code="PURE-CSS GROUT GRIDS"
              orbit="ZERO RASTER"
              title={isZh ? "纯 CSS 釉面砖缝与轨道网格" : "Pure-CSS Tessera Grout & Orbital Grids"}
              band="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-3">
                {[
                  { cls: "svm-tessera-grid", label: ".svm-tessera-grid" },
                  { cls: "svm-cobalt-mosaic", label: ".svm-cobalt-mosaic" },
                  { cls: "svm-orbital-grid", label: ".svm-orbital-grid" },
                ].map((pat) => (
                  <div
                    key={pat.cls}
                    style={{ borderColor: "var(--svm-border-strong)" }}
                    className={`flex h-16 items-center justify-between border-2 px-3 ${pat.cls}`}
                  >
                    <span
                      style={{
                        backgroundColor: "var(--svm-bg-elevated)",
                        borderColor: "var(--svm-border-strong)",
                      }}
                      className="svm-mono border px-2 py-0.5 text-[10.5px] font-bold text-[var(--svm-ink)]"
                    >
                      {pat.label}
                    </span>
                    <SvmBadge tone="brassTile">SMALT</SvmBadge>
                  </div>
                ))}
              </div>
            </SvmMonumentFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <SvmMonumentFrame
              code="INTERACTION · 130MS DETENT"
              orbit="7-STATE CONTROLS"
              title={
                isZh ? "石材切角按钮与遥测徽章" : "Architectural Slab Buttons & Telemetry Badges"
              }
              band="surface"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <SvmButton variant="cobalt" onClick={() => setShowGrout((v) => !v)}>
                  <SvmIcon icon={Orbit} size="xs" />
                  <span>{isZh ? "宇宙钴蓝" : "Cosmic Cobalt"}</span>
                </SvmButton>
                <SvmButton variant="vermilion" onClick={() => setShowError((v) => !v)}>
                  <span>{isZh ? "切换告警态" : "Toggle Alert"}</span>
                </SvmButton>
                <SvmButton variant="brass">{isZh ? "青铜黄铜" : "Bronze Brass"}</SvmButton>
                <SvmButton variant="brassTile">
                  {isZh ? "镀金釉砖 AAA" : "Brass Tile AAA"}
                </SvmButton>
                <SvmButton variant="pine">{isZh ? "遥测松绿" : "Telemetry Pine"}</SvmButton>
                <SvmButton
                  variant="stone"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  <span>{isZh ? "轨道扫描" : "Toggle Scan"}</span>
                </SvmButton>
                <SvmButton variant="stone" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </SvmButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-[var(--svm-border-strong)] pt-4">
                <SvmBadge tone="cobalt">ORBIT LOCK</SvmBadge>
                <SvmBadge tone="vermilion">IGNITION</SvmBadge>
                <SvmBadge tone="brass">SPUTNIK 57</SvmBadge>
                <SvmBadge tone="brassTile">7.80:1 AAA</SvmBadge>
                <SvmBadge tone="pine">RESTORED</SvmBadge>
                <SvmBadge tone="surface">2PX SLAB</SvmBadge>
              </div>

              <div className="mt-5">
                <SvmLoader
                  label={isZh ? "正在追踪近地椭圆轨道矢量..." : "TRACKING ELLIPTICAL ORBIT..."}
                />
              </div>
            </SvmMonumentFrame>

            <SvmMonumentFrame
              code="TELEMETRY INPUT & SWITCHES"
              orbit="ROLE=ALERT"
              title={isZh ? "任务编号录入与砖缝开关" : "Mission Input & Tile Switches"}
              band="band"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <SvmInput
                  label={isZh ? "壁画归档编号" : "Mural Archive Code"}
                  value={missionCode}
                  onChange={(e) => setMissionCode(e.target.value)}
                  hint={
                    isZh
                      ? "点击“切换告警态”预览航天员朱红报错横幅。"
                      : "Click Toggle Alert to inspect accessible Cosmonaut Vermilion error state."
                  }
                  error={
                    showError
                      ? isZh
                        ? "轨道索引错误：编码须以 ZOP61- 开头。"
                        : "Telemetry fault: archive code must begin with ZOP61-."
                      : undefined
                  }
                />
                <div className="space-y-3 border-t-2 border-[var(--svm-border-strong)] pt-4">
                  <SvmSwitch
                    checked={tesseraWall}
                    onChange={setTesseraWall}
                    label={isZh ? "外墙 18px 釉面砖缝底纹" : "Outer 18px Smalt Grout Grid"}
                    description={
                      isZh
                        ? "在石灰华与玄武岩展壁上叠加纯 CSS 马赛克砖缝。"
                        : "Overlay subtle pure-CSS tessera grout joints outside masonry frames."
                    }
                  />
                  <SvmSwitch
                    checked={showGrout}
                    onChange={setShowGrout}
                    label={isZh ? "壁画 SVG 釉砖网格叠加" : "Mural SVG Tessera Grid"}
                    description={
                      isZh
                        ? "在纯 SVG 航天员壁画表面叠加真实镶嵌玻璃砖接缝。"
                        : "Render vitreous smalt tile seams across the six SVG murals."
                    }
                  />
                </div>
              </div>
            </SvmMonumentFrame>
          </div>
        )}

        {activeTab === "murals" && (
          <SvmMonumentFrame
            code="6 MONUMENTAL COSMONAUT MURALS"
            orbit="SMALT GLASS · 2.0PX STROKE"
            title={isZh ? "纯 SVG 航天马赛克壁画与图标刻度" : "Pure-SVG Space Murals & 2.0px Icons"}
            band="cobalt"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "sputnik-orbit-arc",
                    zh: "伴星椭圆轨迹",
                    en: "Sputnik Orbit Arc",
                    tag: "ZOP-01",
                  },
                  {
                    id: "cosmonaut-visor-ray",
                    zh: "宇航员面罩星芒",
                    en: "Cosmonaut Visor",
                    tag: "ZOP-02",
                  },
                  {
                    id: "vostok-launch-plume",
                    zh: "东方号升空尾焰",
                    en: "Vostok Plume",
                    tag: "ZOP-03",
                  },
                  {
                    id: "lunar-telemetry-dish",
                    zh: "月球遥测抛物面",
                    en: "Lunar Telemetry",
                    tag: "ZOP-04",
                  },
                  {
                    id: "orbital-station-dock",
                    zh: "轨道空间站对接",
                    en: "Station Dock",
                    tag: "ZOP-05",
                  },
                  {
                    id: "star-compass-frieze",
                    zh: "八芒星辰罗盘",
                    en: "Star Compass",
                    tag: "ZOP-06",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--svm-bg-surface)",
                    borderColor: "var(--svm-border-strong)",
                  }}
                  className="rounded-[var(--svm-radius-control)] border-2 p-3"
                >
                  <SvmMosaicMural
                    mural={item.id}
                    showTesserae={showGrout}
                    className="h-40 w-full"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="svm-display text-sm font-bold text-[var(--svm-ink)] uppercase">
                      {isZh ? item.zh : item.en}
                    </span>
                    <SvmBadge tone="brassTile">{item.tag}</SvmBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--svm-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: Orbit, name: "ELLIPSE ARC" },
                { icon: Rocket, name: "VOSTOK" },
                { icon: Satellite, name: "SPUTNIK" },
                { icon: Radar, name: "TELEMETRY" },
                { icon: Grid2x2, name: "TESSERAE" },
                { icon: Landmark, name: "PAVILION" },
                { icon: Compass, name: "AZIMUTH" },
                { icon: Sparkles, name: "BRASS STAR" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    backgroundColor: "var(--svm-bg-surface)",
                    borderColor: "var(--svm-border-strong)",
                  }}
                  className="flex items-center gap-2 rounded-[var(--svm-radius-control)] border-2 p-2.5"
                >
                  <SvmIcon icon={it.icon} size="md" />
                  <span className="svm-mono text-[10px] font-bold text-[var(--svm-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </SvmMonumentFrame>
        )}
      </div>
    </div>
  );
}

export default SovietSpaceMosaicPrimitivesDemo;
