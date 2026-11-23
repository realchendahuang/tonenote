import { BookOpen, Compass, Crosshair, Eye, Moon, Orbit, Sparkles, Telescope } from "lucide-react";
import * as React from "react";

type CelestialLocale = "zh" | "en";

export type CelStarPlateId =
  | "orion-folio"
  | "ursa-major-borealis"
  | "cygnus-milky-way"
  | "cassiopeia-zenith"
  | "zodiac-ecliptic-ring"
  | "southern-hemisphere";

export type CelBandTone = "folio" | "ecliptic" | "surface";
export type CelIconSize = "xs" | "sm" | "md" | "lg";

const CEL_ICON_SPEC: Record<CelIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.55 },
  sm: { px: 16, stroke: 1.45 },
  md: { px: 18, stroke: 1.45 },
  lg: { px: 22, stroke: 1.35 },
};

/**
 * Clean-room Uranographia Meridian Observatory (UMO-1687) brass armillary emblem.
 */
export function CelAstrolabeSeal({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--cel-bg-elevated)"
        stroke="var(--cel-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="20"
        cy="20"
        r="13.5"
        fill="var(--cel-bg-ecliptic)"
        stroke="var(--cel-gold)"
        strokeWidth="1.3"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="13.5"
        ry="5.5"
        transform="rotate(-23.5 20 20)"
        stroke="var(--cel-gold)"
        strokeWidth="1"
      />
      <line
        x1="20"
        y1="6.5"
        x2="20"
        y2="33.5"
        stroke="var(--cel-border-strong)"
        strokeWidth="0.9"
      />
      <polygon
        points="20,13 21.8,18.2 27,20 21.8,21.8 20,27 18.2,21.8 13,20 18.2,18.2"
        fill="var(--cel-gold)"
      />
    </svg>
  );
}

/**
 * Crisp 1.45px copperplate celestial burin icon wrapper over lucide-react.
 */
export function CelIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CelIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CEL_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-SVG brass astrolabe coordinate dial rotating smoothly with Local Sidereal Time (0h–23h).
 */
export function CelAstrolabeDial({
  siderealHour = 6,
  size = 116,
  className = "",
}: {
  siderealHour?: number;
  size?: number;
  className?: string;
}) {
  const deg = (siderealHour / 24) * 360;
  const hours = [0, 3, 6, 9, 12, 15, 18, 21];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label={`Brass astrolabe dial aligned to sidereal hour ${siderealHour}h`}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="var(--cel-bg-elevated)"
        stroke="var(--cel-gold)"
        strokeWidth="1.4"
      />
      <circle
        cx="60"
        cy="60"
        r="45"
        stroke="var(--cel-border-strong)"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      <circle cx="60" cy="60" r="32" stroke="var(--cel-indigo)" strokeWidth="0.85" opacity="0.65" />

      {hours.map((h) => (
        <line
          key={h}
          x1="60"
          y1="14"
          x2="60"
          y2="20"
          stroke="var(--cel-gold)"
          strokeWidth="1"
          transform={`rotate(${(h / 24) * 360} 60 60)`}
        />
      ))}

      {/* Rotating Rete & Ecliptic Ring */}
      <g
        transform={`rotate(${deg} 60 60)`}
        style={{ transition: "transform var(--cel-dur-orbit) var(--cel-ease-celestial)" }}
      >
        <ellipse
          cx="60"
          cy="55"
          rx="36"
          ry="28"
          stroke="var(--cel-gold)"
          strokeWidth="1.25"
          strokeDasharray="4 2"
        />
        <line
          x1="60"
          y1="18"
          x2="60"
          y2="102"
          stroke="var(--cel-gold)"
          strokeWidth="1"
          opacity="0.8"
        />
        <polygon points="60,16 64,26 56,26" fill="var(--cel-gold)" />
        <circle
          cx="60"
          cy="60"
          r="3"
          fill="var(--cel-bg-elevated)"
          stroke="var(--cel-gold)"
          strokeWidth="1.4"
        />
      </g>

      <text
        x="60"
        y="12"
        textAnchor="middle"
        fill="var(--cel-gold-text)"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="var(--cel-font-mono)"
      >
        00h
      </text>
      <text
        x="109"
        y="62.5"
        textAnchor="middle"
        fill="var(--cel-ink-muted)"
        fontSize="7"
        fontFamily="var(--cel-font-mono)"
      >
        06h
      </text>
      <text
        x="60"
        y="114"
        textAnchor="middle"
        fill="var(--cel-ink-muted)"
        fontSize="7"
        fontFamily="var(--cel-font-mono)"
      >
        12h
      </text>
      <text
        x="11"
        y="62.5"
        textAnchor="middle"
        fill="var(--cel-ink-muted)"
        fontSize="7"
        fontFamily="var(--cel-font-mono)"
      >
        18h
      </text>
    </svg>
  );
}

/**
 * Six-tier Bayer apparent visual magnitude key (Mag I to Mag VI).
 */
export function CelMagnitudeScale({
  maxMagnitude = 6,
  className = "",
}: {
  maxMagnitude?: number;
  className?: string;
}) {
  const tiers = [
    { mag: 1, roman: "I", px: 10 },
    { mag: 2, roman: "II", px: 8.5 },
    { mag: 3, roman: "III", px: 7 },
    { mag: 4, roman: "IV", px: 5.5 },
    { mag: 5, roman: "V", px: 4.5 },
    { mag: 6, roman: "VI", px: 3.5 },
  ];

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 border border-[var(--cel-border)] bg-[var(--cel-bg-surface)] px-3 py-2 ${className}`}
      style={{ borderRadius: "var(--cel-radius-control)" }}
    >
      <span className="cel-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--cel-ink-muted)] uppercase">
        MAGNITUDO
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {tiers.map((tier) => {
          const visible = tier.mag <= Math.floor(maxMagnitude + 0.01);
          return (
            <span
              key={tier.mag}
              className={`cel-mono inline-flex items-center gap-1.5 text-[10px] font-semibold ${visible ? "" : "line-through"}`}
              style={{
                color: visible ? "var(--cel-ink)" : "var(--cel-ink-muted)",
              }}
            >
              <span
                className="inline-block rounded-full border"
                style={{
                  width: `${tier.px}px`,
                  height: `${tier.px}px`,
                  borderColor: tier.mag <= 2 ? "var(--cel-gold)" : "var(--cel-border-strong)",
                  backgroundColor: visible
                    ? tier.mag <= 2
                      ? "var(--cel-gold)"
                      : "var(--cel-ink)"
                    : "transparent",
                }}
              />
              {tier.roman}
            </span>
          );
        })}
      </div>
    </div>
  );
}

interface StarPoint {
  x: number;
  y: number;
  mag: number;
  bayer?: string;
  warm?: boolean;
}

const PLATE_STARS: Record<
  CelStarPlateId,
  { stars: StarPoint[]; lines: Array<[number, number]>; label: string }
> = {
  "orion-folio": {
    label: "ORIONIS · TABULA XXIV",
    stars: [
      { x: 112, y: 50, mag: 0.5, bayer: "α", warm: true },
      { x: 222, y: 64, mag: 1.6, bayer: "γ" },
      { x: 184, y: 102, mag: 1.7, bayer: "ζ" },
      { x: 168, y: 106, mag: 1.7, bayer: "ε" },
      { x: 152, y: 110, mag: 2.2, bayer: "δ" },
      { x: 126, y: 162, mag: 2.1, bayer: "κ" },
      { x: 232, y: 154, mag: 0.1, bayer: "β" },
      { x: 166, y: 34, mag: 3.4, bayer: "λ" },
      { x: 174, y: 132, mag: 4.1, bayer: "θ" },
      { x: 74, y: 84, mag: 4.8 },
      { x: 288, y: 92, mag: 5.2 },
      { x: 88, y: 148, mag: 5.6 },
    ],
    lines: [
      [0, 1],
      [0, 4],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [2, 6],
      [5, 6],
      [0, 7],
      [1, 7],
    ],
  },
  "ursa-major-borealis": {
    label: "URSA MAJOR · TABULA II",
    stars: [
      { x: 74, y: 74, mag: 1.9, bayer: "η" },
      { x: 116, y: 62, mag: 2.2, bayer: "ζ" },
      { x: 154, y: 78, mag: 1.8, bayer: "ε" },
      { x: 192, y: 92, mag: 3.3, bayer: "δ" },
      { x: 204, y: 134, mag: 2.4, bayer: "γ" },
      { x: 266, y: 130, mag: 2.4, bayer: "β" },
      { x: 268, y: 80, mag: 1.8, bayer: "α", warm: true },
      { x: 136, y: 136, mag: 4.5 },
      { x: 304, y: 58, mag: 5.1 },
      { x: 56, y: 132, mag: 5.7 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  "cygnus-milky-way": {
    label: "CYGNUS · TABULA IX",
    stars: [
      { x: 180, y: 38, mag: 1.3, bayer: "α", warm: true },
      { x: 180, y: 96, mag: 2.2, bayer: "γ" },
      { x: 180, y: 164, mag: 3.1, bayer: "β" },
      { x: 102, y: 86, mag: 2.5, bayer: "ε" },
      { x: 258, y: 106, mag: 2.9, bayer: "δ" },
      { x: 64, y: 116, mag: 3.9, bayer: "ζ" },
      { x: 292, y: 74, mag: 4.4, bayer: "ι" },
      { x: 132, y: 48, mag: 5.1 },
      { x: 234, y: 156, mag: 5.8 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4],
      [3, 5],
      [4, 6],
    ],
  },
  "cassiopeia-zenith": {
    label: "CASSIOPEIA · TABULA X",
    stars: [
      { x: 74, y: 72, mag: 2.3, bayer: "β" },
      { x: 128, y: 126, mag: 2.2, bayer: "α", warm: true },
      { x: 180, y: 88, mag: 2.4, bayer: "γ" },
      { x: 236, y: 132, mag: 2.7, bayer: "δ" },
      { x: 286, y: 76, mag: 3.4, bayer: "ε" },
      { x: 154, y: 48, mag: 4.7 },
      { x: 214, y: 62, mag: 5.5 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  "zodiac-ecliptic-ring": {
    label: "ECLIPTICA · TABULA I",
    stars: [
      { x: 90, y: 118, mag: 1.4, bayer: "α Leo", warm: true },
      { x: 152, y: 92, mag: 2.1, bayer: "γ Leo" },
      { x: 204, y: 78, mag: 1.0, bayer: "α Vir" },
      { x: 268, y: 108, mag: 0.9, bayer: "α Sco", warm: true },
      { x: 130, y: 142, mag: 3.5 },
      { x: 238, y: 144, mag: 4.6 },
      { x: 64, y: 76, mag: 5.4 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  "southern-hemisphere": {
    label: "HEMISPHAERIUM AUSTRALE",
    stars: [
      { x: 180, y: 52, mag: 0.8, bayer: "α Cru" },
      { x: 180, y: 144, mag: 1.6, bayer: "γ Cru", warm: true },
      { x: 136, y: 96, mag: 1.3, bayer: "β Cru" },
      { x: 224, y: 98, mag: 2.8, bayer: "δ Cru" },
      { x: 96, y: 142, mag: 0.0, bayer: "α Cen", warm: true },
      { x: 274, y: 62, mag: 4.2 },
      { x: 266, y: 150, mag: 5.3 },
    ],
    lines: [
      [0, 1],
      [2, 3],
    ],
  },
};

/**
 * Six clean-room pure-SVG 17th-century copperplate constellation star-magnitude plates.
 */
export function CelStarPlate({
  plate = "orion-folio",
  maxMagnitude = 6.0,
  showEcliptic = true,
  showAsterism = true,
  siderealRotation = 0,
  className = "h-56 w-full",
}: {
  plate?: CelStarPlateId;
  maxMagnitude?: number;
  showEcliptic?: boolean;
  showAsterism?: boolean;
  siderealRotation?: number;
  className?: string;
}) {
  const data = PLATE_STARS[plate];
  const visibleStars = data.stars.filter((s) => s.mag <= maxMagnitude);

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      className={`${className} block`}
      role="img"
      aria-label={`Celestial star atlas plate ${data.label}`}
    >
      {/* Star-field canvas */}
      <rect
        x="1"
        y="1"
        width="358"
        height="198"
        rx="2"
        fill="var(--cel-bg)"
        stroke="var(--cel-border-strong)"
        strokeWidth="1.4"
      />
      <rect
        x="7"
        y="7"
        width="346"
        height="186"
        stroke="var(--cel-gold)"
        strokeWidth="0.8"
        opacity="0.6"
      />

      {/* Concentric Ecliptic & Equatorial Coordinate Rings */}
      {showEcliptic && (
        <g opacity="0.58">
          <circle
            cx="180"
            cy="100"
            r="84"
            stroke="var(--cel-border-strong)"
            strokeWidth="0.85"
            strokeDasharray="3 3"
          />
          <circle cx="180" cy="100" r="56" stroke="var(--cel-gold)" strokeWidth="0.9" />
          <ellipse
            cx="180"
            cy="100"
            rx="140"
            ry="42"
            transform={`rotate(${-18 + siderealRotation * 0.15} 180 100)`}
            stroke="var(--cel-gold)"
            strokeWidth="1"
            strokeDasharray="5 3"
          />
          <line
            x1="180"
            y1="8"
            x2="180"
            y2="192"
            stroke="var(--cel-border-strong)"
            strokeWidth="0.7"
          />
          <line
            x1="8"
            y1="100"
            x2="352"
            y2="100"
            stroke="var(--cel-border-strong)"
            strokeWidth="0.7"
          />
        </g>
      )}

      {/* Asterism Constellation Lines */}
      {showAsterism && (
        <g stroke="var(--cel-gold)" strokeWidth="1.05" opacity="0.72">
          {data.lines.map(([aIdx, bIdx]) => {
            const a = data.stars[aIdx];
            const b = data.stars[bIdx];
            if (!a || !b || a.mag > maxMagnitude || b.mag > maxMagnitude) return null;
            return <line key={`${aIdx}-${bIdx}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
          })}
        </g>
      )}

      {/* Graded Magnitude Stars & Bayer Greek Labels */}
      {visibleStars.map((star, idx) => {
        const r = Math.max(1.6, 5.2 - star.mag * 0.65);
        const fill = star.warm
          ? "var(--cel-gold)"
          : star.mag <= 1.5
            ? "var(--cel-indigo)"
            : "var(--cel-ink)";

        return (
          <g key={`${star.x}-${star.y}-${idx}`}>
            {star.mag <= 1.8 && (
              <circle
                cx={star.x}
                cy={star.y}
                r={r + 2.8}
                stroke={fill}
                strokeWidth="0.7"
                opacity="0.55"
              />
            )}
            <circle cx={star.x} cy={star.y} r={r} fill={fill} />
            {star.bayer && (
              <text
                x={star.x + r + 4}
                y={star.y + 3}
                fill="var(--cel-gold-text)"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--cel-font-mono)"
              >
                {star.bayer}
              </text>
            )}
          </g>
        );
      })}

      {/* Engraved Plate Cartouche Footer */}
      <text
        x="18"
        y="184"
        fill="var(--cel-ink-muted)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="var(--cel-font-mono)"
      >
        {data.label}
      </text>
      <text
        x="342"
        y="184"
        textAnchor="end"
        fill="var(--cel-gold-text)"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="var(--cel-font-mono)"
      >
        LIM MAG {maxMagnitude.toFixed(1)} · {visibleStars.length} STARS
      </text>
    </svg>
  );
}

/**
 * Signature engraved 17th-century copperplate star-atlas folio frame.
 */
export function CelAtlasFrame({
  plateNo,
  coords,
  title,
  band = "folio",
  children,
  className = "",
}: {
  plateNo: string;
  coords?: string;
  title?: string;
  band?: CelBandTone;
  children: React.ReactNode;
  className?: string;
}) {
  const headerBg =
    band === "ecliptic"
      ? "var(--cel-bg-ecliptic)"
      : band === "surface"
        ? "var(--cel-bg-surface)"
        : "var(--cel-bg-elevated)";

  return (
    <section className={`cel-folio min-w-0 overflow-hidden ${className}`}>
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cel-border)] px-4 py-2.5 sm:px-5"
        style={{ backgroundColor: headerBg }}
      >
        <span className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
          ✦ {plateNo}
        </span>
        {coords && (
          <span className="cel-mono text-[10px] font-medium tracking-[0.1em] text-[var(--cel-ink-muted)]">
            {coords}
          </span>
        )}
      </div>
      <div className="cel-brass-rule w-full" />
      <div className="p-4 sm:p-6">
        {title && (
          <h2 className="cel-display mb-3 text-xl leading-[1.2] font-bold tracking-[0.03em] text-[var(--cel-ink)] sm:text-2xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

export type CelButtonVariant = "gold" | "indigo" | "crimson" | "verdigris" | "ink" | "folio";

export interface CelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CelButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function CelButton({
  variant = "gold",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: CelButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-sm gap-2";

  const palette: Record<
    CelButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    gold: {
      bg: "var(--cel-gold)",
      hoverBg: "var(--cel-gold-hover)",
      fg: "var(--cel-on-gold)",
      border: "var(--cel-gold)",
    },
    indigo: {
      bg: "var(--cel-indigo)",
      hoverBg: "var(--cel-indigo-hover)",
      fg: "var(--cel-on-indigo)",
      border: "var(--cel-indigo)",
    },
    crimson: {
      bg: "var(--cel-crimson)",
      hoverBg: "var(--cel-crimson-hover)",
      fg: "var(--cel-on-crimson)",
      border: "var(--cel-crimson)",
    },
    verdigris: {
      bg: "var(--cel-verdigris)",
      hoverBg: "var(--cel-verdigris-hover)",
      fg: "var(--cel-on-verdigris)",
      border: "var(--cel-verdigris)",
    },
    ink: {
      bg: "var(--cel-ink)",
      hoverBg: "var(--cel-ink-secondary)",
      fg: "var(--cel-on-ink)",
      border: "var(--cel-ink)",
    },
    folio: {
      bg: "var(--cel-bg-elevated)",
      hoverBg: "var(--cel-bg-surface)",
      fg: "var(--cel-ink)",
      border: "var(--cel-border-strong)",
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
        borderRadius: "var(--cel-radius-control)",
      }}
      className={`cel-transition inline-flex cursor-pointer items-center justify-center border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cel-gold)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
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

export interface CelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

export function CelInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: CelInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="cel-mono block text-[11px] font-semibold tracking-[0.1em] text-[var(--cel-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <div
        className="cel-transition flex items-center border bg-[var(--cel-bg-elevated)]"
        style={{
          borderColor: error ? "var(--cel-crimson)" : "var(--cel-border-strong)",
          borderRadius: "var(--cel-radius-control)",
          boxShadow: "var(--cel-shadow-recess)",
        }}
      >
        {prefix && (
          <span className="cel-mono shrink-0 border-r border-[var(--cel-border)] bg-[var(--cel-bg-surface)] px-2.5 py-2 text-xs font-semibold text-[var(--cel-ink-muted)]">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--cel-ink)] placeholder:text-[var(--cel-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--cel-gold)] disabled:cursor-not-allowed disabled:opacity-45"
          {...rest}
        />
      </div>
      {error ? (
        <p id={errId} role="alert" className="text-xs font-medium text-[var(--cel-crimson-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--cel-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type CelBadgeTone = "gold" | "indigo" | "crimson" | "verdigris" | "ink" | "folio";

export function CelBadge({
  tone = "gold",
  children,
  className = "",
}: {
  tone?: CelBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<CelBadgeTone, { bg: string; fg: string; border: string }> = {
    gold: {
      bg: "var(--cel-gold-soft)",
      fg: "var(--cel-gold-text)",
      border: "var(--cel-gold)",
    },
    indigo: {
      bg: "var(--cel-indigo-soft)",
      fg: "var(--cel-indigo-text)",
      border: "var(--cel-indigo)",
    },
    crimson: {
      bg: "var(--cel-crimson-soft)",
      fg: "var(--cel-crimson-text)",
      border: "var(--cel-crimson)",
    },
    verdigris: {
      bg: "var(--cel-verdigris-soft)",
      fg: "var(--cel-verdigris-text)",
      border: "var(--cel-verdigris)",
    },
    ink: {
      bg: "var(--cel-ink)",
      fg: "var(--cel-on-ink)",
      border: "var(--cel-ink)",
    },
    folio: {
      bg: "var(--cel-bg-surface)",
      fg: "var(--cel-ink-secondary)",
      border: "var(--cel-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--cel-radius-control)",
      }}
      className={`cel-mono inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function CelTabs({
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
      className={`flex flex-wrap gap-1 border border-[var(--cel-border)] bg-[var(--cel-bg-surface)] p-1 ${className}`}
      style={{ borderRadius: "var(--cel-radius-control)" }}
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
              backgroundColor: active ? "var(--cel-bg-elevated)" : "transparent",
              color: active ? "var(--cel-ink)" : "var(--cel-ink-muted)",
              borderBottomColor: active ? "var(--cel-gold)" : "transparent",
              borderRadius: "var(--cel-radius-control)",
            }}
            className="cel-transition cel-mono min-h-[34px] cursor-pointer border-b-2 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cel-gold)]"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function CelSwitch({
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
        <div className="text-sm font-semibold text-[var(--cel-ink)]">{label}</div>
        {description && <p className="mt-0.5 text-xs text-[var(--cel-ink-muted)]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--cel-gold)" : "var(--cel-bg-recess)",
          borderColor: checked ? "var(--cel-gold)" : "var(--cel-border-strong)",
          borderRadius: "var(--cel-radius-control)",
        }}
        className="cel-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cel-gold)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          className="cel-transition block h-4 w-4 border"
          style={{
            backgroundColor: checked ? "var(--cel-on-gold)" : "var(--cel-bg-elevated)",
            borderColor: "var(--cel-border-strong)",
            borderRadius: "var(--cel-radius-control)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function CelLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="cel-recess space-y-2 border border-[var(--cel-border-strong)] p-3"
      style={{ borderRadius: "var(--cel-radius-control)" }}
    >
      <div className="cel-mono flex items-center justify-between text-[11px] font-semibold tracking-[0.1em] text-[var(--cel-ink-secondary)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--cel-gold-text)]">MERIDIAN</span>
      </div>
      <div className="h-2 w-full overflow-hidden border border-[var(--cel-border-strong)] bg-[var(--cel-bg-surface)]">
        <div className="cel-meridian-sweep h-full w-2/5 bg-[var(--cel-gold)]" />
      </div>
    </div>
  );
}

export default function AstronomicalStarAtlasPrimitivesLab({
  locale = "zh",
}: {
  locale?: CelestialLocale;
}) {
  const isZh = locale === "zh";
  const [plate, setPlate] = React.useState<CelStarPlateId>("orion-folio");
  const [siderealHour, setSiderealHour] = React.useState(6);
  const [showEcliptic, setShowEcliptic] = React.useState(true);
  const [showAsterism, setShowAsterism] = React.useState(true);
  const [charterCode, setCharterCode] = React.useState("UMO-1687-H24");
  const [aligning, setAligning] = React.useState(false);

  const surfaceTiers = [
    { token: "--cel-bg", zh: "午夜靛蓝星场 / 陈年羊皮纸", en: "Midnight Star-Field / Aged Vellum" },
    { token: "--cel-bg-surface", zh: "穹顶星盘仪室", en: "Planisphere Dome Chamber" },
    { token: "--cel-bg-elevated", zh: "黄铜铜版星图卡", en: "Brass Astrolabe Folio" },
    { token: "--cel-bg-ecliptic", zh: "黄道十二宫光带", en: "Zodiacal Ecliptic Band" },
    { token: "--cel-bg-recess", zh: "天顶星历凹槽", en: "Recessed Zenith Well" },
  ];

  const triggerAlign = () => {
    setAligning(true);
    window.setTimeout(() => setAligning(false), 1200);
  };

  return (
    <div className="cel-root cel-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="cel-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <CelAstrolabeSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
                URANOGRAPHIA MERIDIAN OBSERVATORY · TN-BRAND-190
              </div>
              <h1 className="cel-display text-xl font-bold text-[var(--cel-ink)] sm:text-2xl">
                {isZh ? "古典星图原语实验室" : "Astronomical Star Atlas Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CelBadge tone="gold">EPOCH J1687</CelBadge>
            <CelBadge tone="indigo">BAYER MAG I–VI</CelBadge>
            <CelBadge tone="verdigris">WCAG AA+</CelBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CelAtlasFrame
            plateNo="TABULA 01 · CELESTIAL SURFACES"
            coords="5 STRATA"
            title={isZh ? "午夜星场与陈年羊皮纸色阶" : "Star-Field & Aged Vellum Ladder"}
            className="lg:col-span-5"
          >
            <div className="space-y-2.5">
              {surfaceTiers.map((tier) => (
                <div
                  key={tier.token}
                  className="flex items-center justify-between gap-3 border border-[var(--cel-border-strong)] p-3"
                  style={{
                    backgroundColor: `var(${tier.token})`,
                    borderRadius: "var(--cel-radius-control)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--cel-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </div>
                    <div className="cel-mono text-[11px] text-[var(--cel-ink-muted)]">
                      {tier.token}
                    </div>
                  </div>
                  <CelBadge tone="folio">AA+</CelBadge>
                </div>
              ))}
            </div>
          </CelAtlasFrame>

          <CelAtlasFrame
            plateNo="TABULA 02 · CONSTELLATION & ASTROLABE"
            coords={`LST ${String(siderealHour).padStart(2, "0")}h 00m`}
            band="ecliptic"
            title={isZh ? "铜版星等星座图与黄铜星盘" : "Copperplate Star Plates & Brass Dial"}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <CelTabs
                value={plate}
                onChange={(v) => setPlate(v as CelStarPlateId)}
                tabs={[
                  { id: "orion-folio", label: isZh ? "猎户座" : "ORIONIS" },
                  { id: "ursa-major-borealis", label: isZh ? "大熊座" : "URSA MAJOR" },
                  { id: "cygnus-milky-way", label: isZh ? "天鹅座" : "CYGNUS" },
                ]}
              />
              <CelButton
                variant="folio"
                size="sm"
                onClick={() => setSiderealHour((h) => (h + 3) % 24)}
              >
                <CelIcon icon={Orbit} size="xs" />
                <span>{String(siderealHour).padStart(2, "0")}h LST</span>
              </CelButton>
            </div>

            <CelStarPlate
              plate={plate}
              showEcliptic={showEcliptic}
              showAsterism={showAsterism}
              siderealRotation={siderealHour * 15}
              className="cel-plate-emerge h-52 w-full"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--cel-border)] pt-4">
              <CelAstrolabeDial siderealHour={siderealHour} size={88} />
              <CelMagnitudeScale maxMagnitude={6} className="min-w-[210px] flex-1" />
            </div>
          </CelAtlasFrame>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CelAtlasFrame
            plateNo="TABULA 03 · OBSERVATORY CONTROLS"
            coords="7 INTERACTIVE STATES"
            title={isZh ? "天文台控件七态与校验矩阵" : "Seven-State Controls & Validation"}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              <CelButton variant="gold" loading={aligning} onClick={triggerAlign}>
                <CelIcon icon={Telescope} size="xs" />
                <span>{isZh ? "校准子午黄道环" : "Align Ecliptic Ring"}</span>
              </CelButton>
              <CelButton variant="indigo">{isZh ? "赫维留星盘" : "Hevelius Indigo"}</CelButton>
              <CelButton variant="crimson">{isZh ? "近日点告警" : "Transit Alert"}</CelButton>
              <CelButton variant="verdigris">{isZh ? "星历已核" : "Verified Orbit"}</CelButton>
              <CelButton variant="ink">{isZh ? "铜版墨印" : "Plate Proof"}</CelButton>
              <CelButton variant="folio" disabled>
                {isZh ? "穹顶关闭" : "Dome Closed"}
              </CelButton>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CelInput
                label={isZh ? "天文学家星表印契号" : "Observatory Charter Code"}
                prefix="UMO"
                value={charterCode}
                onChange={(e) => setCharterCode(e.target.value)}
                error={
                  charterCode.trim().length < 6
                    ? isZh
                      ? "请输入至少 6 位印契号（如 UMO-1687-H24）。"
                      : "Enter at least 6 characters (e.g. UMO-1687-H24)."
                    : undefined
                }
                hint={
                  isZh ? "缩短输入可测试近日点朱红报错。" : "Shorten code to preview crimson alert."
                }
              />
              <div className="space-y-3 border border-[var(--cel-border)] bg-[var(--cel-bg-surface)] p-3.5">
                <CelSwitch
                  checked={showEcliptic}
                  onChange={setShowEcliptic}
                  label={isZh ? "黄道坐标同心环" : "Ecliptic Coordinate Rings"}
                  description={
                    isZh ? "叠加 23.5° 黄道与赤道标尺" : "Show 23.5° tilted ecliptic grid"
                  }
                />
                <CelSwitch
                  checked={showAsterism}
                  onChange={setShowAsterism}
                  label={isZh ? "星座连星金线" : "Constellation Asterism Lines"}
                  description={isZh ? "连接拜耳主星构建古典星官" : "Connect Bayer primary stars"}
                />
              </div>
            </div>

            <div className="mt-4">
              <CelLoader
                label={
                  isZh ? "正在推算岁差与恒星时历元…" : "Computing precession & sidereal epoch…"
                }
              />
            </div>
          </CelAtlasFrame>

          <CelAtlasFrame
            plateNo="TABULA 04 · BURIN GLYPHS"
            coords="1.45PX STROKE"
            band="surface"
            title={isZh ? "1.45px 铜版雕刀图标与星等徽章" : "1.45px Burin Icons & Catalogue Stamps"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-4 gap-2">
              {[
                { icon: Orbit, name: "ECLIPTIC" },
                { icon: Telescope, name: "DOME" },
                { icon: Sparkles, name: "MAG I" },
                { icon: Compass, name: "AZIMUTH" },
                { icon: Moon, name: "EPOCH" },
                { icon: Eye, name: "VISUAL" },
                { icon: Crosshair, name: "ZENITH" },
                { icon: BookOpen, name: "FOLIO" },
              ].map((entry) => (
                <div
                  key={entry.name}
                  className="cel-recess flex flex-col items-center gap-1.5 border border-[var(--cel-border)] p-2.5 text-center"
                >
                  <CelIcon icon={entry.icon} size="md" className="text-[var(--cel-gold-text)]" />
                  <span className="cel-mono text-[9px] font-semibold text-[var(--cel-ink-muted)]">
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <CelBadge tone="gold">ASTROLABE</CelBadge>
              <CelBadge tone="indigo">HEVELIUS</CelBadge>
              <CelBadge tone="crimson">TRANSIT</CelBadge>
              <CelBadge tone="verdigris">EPHEMERIS</CelBadge>
              <CelBadge tone="ink">STARLIGHT</CelBadge>
              <CelBadge tone="folio">VELLUM</CelBadge>
            </div>
          </CelAtlasFrame>
        </div>
      </div>
    </div>
  );
}
