import {
  AlertCircle,
  BookOpen,
  Compass,
  Flame,
  Grid3x3,
  Layers,
  Landmark,
  Palette,
  Play,
  RotateCcw,
  Ruler,
  Shapes,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";

export type GeoLocale = "zh" | "en";
export type GeoFoldOrder = 6 | 8 | 10 | 12;
export type GeoGlazePalette = "lapis" | "turquoise" | "brass" | "alhambra";
export type GeoArchStyle = "horseshoe" | "ogee" | "pointed";
export type GeoIconSize = "xs" | "sm" | "md" | "lg";

/**
 * Clean-room 8-point Khatam geometric star rosette emblem
 * (two interlocking squares rotated 45 deg around an octagonal brass core).
 */
export function GeoKhatamMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="9"
        y="9"
        width="22"
        height="22"
        stroke="var(--geo-cobalt)"
        strokeWidth="1.6"
        fill="var(--geo-cobalt-soft)"
      />
      <rect
        x="9"
        y="9"
        width="22"
        height="22"
        transform="rotate(45 20 20)"
        stroke="var(--geo-gold)"
        strokeWidth="1.6"
        fill="var(--geo-turquoise-soft)"
      />
      <polygon
        points="20,10 23,17 30,20 23,23 20,30 17,23 10,20 17,17"
        fill="var(--geo-bg-elevated)"
        stroke="var(--geo-gold)"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="20" r="3" fill="var(--geo-turquoise)" />
    </svg>
  );
}

/**
 * Clean-room repeating SVG 8-point Khatam star tessellation frieze / border band.
 */
export function GeoKhatamBorder({
  variant = "frieze",
  className = "",
}: {
  variant?: "frieze" | "divider";
  className?: string;
}) {
  const patternId = React.useId();
  const h = variant === "frieze" ? 26 : 16;
  const tile = variant === "frieze" ? 26 : 16;
  const half = tile / 2;
  const sq = variant === "frieze" ? 11 : 7;
  const sqOff = half - sq / 2;

  return (
    <div
      style={{
        borderColor: "var(--geo-gold)",
        backgroundColor: variant === "frieze" ? "var(--geo-bg-surface)" : "transparent",
      }}
      className={`w-full overflow-hidden ${variant === "frieze" ? "border-y" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg className="block w-full" style={{ height: `${h}px` }} preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width={tile} height={tile} patternUnits="userSpaceOnUse">
            <line x1="0" y1={half} x2={tile} y2={half} stroke="var(--geo-rule)" strokeWidth="0.9" />
            <rect
              x={sqOff}
              y={sqOff}
              width={sq}
              height={sq}
              fill="var(--geo-cobalt-soft)"
              stroke="var(--geo-cobalt)"
              strokeWidth="1"
            />
            <rect
              x={sqOff}
              y={sqOff}
              width={sq}
              height={sq}
              transform={`rotate(45 ${half} ${half})`}
              fill="var(--geo-turquoise-soft)"
              stroke="var(--geo-gold)"
              strokeWidth="1"
            />
            <circle cx={half} cy={half} r={variant === "frieze" ? 2 : 1.3} fill="var(--geo-gold)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Calibrated 1.5px Compass-Drafted Icon wrapper over lucide-react.
 */
const GEO_ICON_SPEC: Record<GeoIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function GeoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GeoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GEO_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Rotating 8-point Khatam Compass Loading Indicator (honors prefers-reduced-motion).
 */
export function GeoLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`geo-mono inline-flex items-center gap-2 text-xs text-[var(--geo-cobalt-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`geo-star-rotate shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeOpacity="0.45"
        />
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          transform="rotate(45 12 12)"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Architectural Glazed Action Button with 7-state boundaries (loading, disabled, focus-visible).
 */
export interface GeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "turquoise" | "gold" | "outline" | "plate";
  size?: "sm" | "md";
  loading?: boolean;
}

export function GeoButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: GeoButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3.5 text-xs tracking-[0.03em]" : "h-10 px-4 text-xs tracking-[0.04em]";

  const variantClass: Record<NonNullable<GeoButtonProps["variant"]>, string> = {
    cobalt:
      "border border-[var(--geo-cobalt-fill)] bg-[var(--geo-cobalt-fill)] text-[var(--geo-on-cobalt)] hover:opacity-92",
    turquoise:
      "border border-[var(--geo-turquoise-fill)] bg-[var(--geo-turquoise-fill)] text-[var(--geo-on-turquoise)] hover:opacity-92",
    gold: "border border-[var(--geo-gold-fill)] bg-[var(--geo-gold-fill)] text-[var(--geo-on-gold)] hover:opacity-92",
    outline:
      "border border-[var(--geo-rule-strong)] bg-[var(--geo-bg-elevated)] text-[var(--geo-ink)] hover:border-[var(--geo-cobalt)] hover:text-[var(--geo-cobalt-text)]",
    plate:
      "border border-[var(--geo-plate-gold)] bg-[var(--geo-plate-surface)] text-[var(--geo-plate-ink)] hover:bg-[var(--geo-plate-bg)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--geo-radius-tile)" }}
      className={[
        "geo-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GeoLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Ceramic Glaze & Symmetry Metadata Badge.
 */
export function GeoBadge({
  children,
  tone = "cobalt",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "cobalt" | "turquoise" | "gold" | "terracotta" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    cobalt: {
      borderColor: "var(--geo-cobalt)",
      backgroundColor: "var(--geo-cobalt-soft)",
      color: "var(--geo-cobalt-text)",
    },
    turquoise: {
      borderColor: "var(--geo-turquoise)",
      backgroundColor: "var(--geo-turquoise-soft)",
      color: "var(--geo-turquoise-text)",
    },
    gold: {
      borderColor: "var(--geo-gold)",
      backgroundColor: "var(--geo-gold-soft)",
      color: "var(--geo-gold-text)",
    },
    terracotta: {
      borderColor: "var(--geo-terracotta)",
      backgroundColor: "var(--geo-terracotta-soft)",
      color: "var(--geo-terracotta-text)",
    },
    muted: {
      borderColor: "var(--geo-rule-strong)",
      backgroundColor: "var(--geo-bg-surface)",
      color: "var(--geo-ink-secondary)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--geo-radius-tile)", ...toneStyles[tone] }}
      className={`geo-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Accessible Atelier Form Input with error boundary (aria-invalid + role="alert").
 */
export interface GeoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function GeoInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: GeoInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="geo-mono mb-1.5 block text-[10px] font-semibold tracking-[0.11em] uppercase text-[var(--geo-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--geo-terracotta)" : "var(--geo-rule-strong)",
          backgroundColor: "var(--geo-bg-elevated)",
          color: "var(--geo-ink)",
          borderRadius: "var(--geo-radius-tile)",
        }}
        className={[
          "geo-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--geo-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "geo-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--geo-terracotta-text)]"
        >
          <GeoIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--geo-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Brass-Detent Architectural Toggle Switch (role="switch").
 */
export function GeoToggle({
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
        borderColor: checked ? "var(--geo-cobalt)" : "var(--geo-rule-strong)",
        backgroundColor: checked ? "var(--geo-cobalt-soft)" : "var(--geo-bg-surface)",
        borderRadius: "999px",
      }}
      className="geo-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--geo-cobalt-fill)" : "var(--geo-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--geo-dur-snap) var(--geo-ease-compass)",
        }}
        className="block h-4 w-4 rotate-45 rounded-[2px]"
      />
    </button>
  );
}

/**
 * Geometric Fold & Glaze Segmented Tabs (role="tablist").
 */
export function GeoTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; code?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--geo-rule-strong)",
        backgroundColor: "var(--geo-bg-surface)",
        borderRadius: "var(--geo-radius-tile)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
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
              backgroundColor: active ? "var(--geo-cobalt-fill)" : "transparent",
              color: active ? "var(--geo-on-cobalt)" : "var(--geo-ink-secondary)",
              borderRadius: "3px",
            }}
            className="geo-transition geo-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--geo-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
          >
            {opt.code ? <span className="opacity-80">{opt.code}</span> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Pointed Horseshoe / Ogee Architectural Arch Card Frame with Brass Crown SVG.
 */
export function GeoArchCard({
  arch = "ogee",
  title,
  subtitle,
  badge,
  children,
  className = "",
}: {
  arch?: GeoArchStyle;
  title?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const crownPath =
    arch === "horseshoe"
      ? "M14 54C4 34 26 8 110 6C194 8 216 34 206 54"
      : arch === "pointed"
        ? "M10 54C16 26 60 12 110 4C160 12 204 26 210 54"
        : "M10 54C24 44 36 20 110 4C184 20 196 44 210 54";

  const innerPath =
    arch === "horseshoe"
      ? "M24 54C16 38 36 16 110 14C184 16 204 38 196 54"
      : arch === "pointed"
        ? "M20 54C26 32 66 20 110 13C154 20 194 32 200 54"
        : "M22 54C34 45 46 26 110 13C174 26 186 45 198 54";

  return (
    <article
      style={{
        borderColor: "var(--geo-gold)",
        backgroundColor: "var(--geo-bg-elevated)",
        borderRadius:
          "var(--geo-radius-arch) var(--geo-radius-arch) var(--geo-radius-tile) var(--geo-radius-tile)",
      }}
      className={`relative min-w-0 overflow-hidden border ${className}`}
    >
      {/* Architectural Arch Crown SVG */}
      <div
        style={{
          borderColor: "var(--geo-rule-faint)",
          backgroundColor: "var(--geo-bg-surface)",
        }}
        className="relative border-b px-4 pt-3 pb-2"
      >
        <svg
          viewBox="0 0 220 56"
          fill="none"
          className="mx-auto block h-10 w-full max-w-[240px]"
          aria-hidden="true"
        >
          <path d={crownPath} stroke="var(--geo-gold)" strokeWidth="1.6" />
          <path d={innerPath} stroke="var(--geo-cobalt)" strokeWidth="1.1" strokeDasharray="3 3" />
          <polygon
            points="110,16 114,24 122,28 114,32 110,40 106,32 98,28 106,24"
            fill="var(--geo-turquoise-soft)"
            stroke="var(--geo-gold)"
            strokeWidth="1.1"
          />
          <circle cx="110" cy="28" r="2.2" fill="var(--geo-cobalt)" />
        </svg>

        {title || badge ? (
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              {title ? (
                <h3 className="geo-display truncate text-sm font-bold text-[var(--geo-ink)]">
                  {title}
                </h3>
              ) : null}
              {subtitle ? (
                <p className="geo-mono truncate text-[10px] tracking-[0.08em] uppercase text-[var(--geo-gold-text)]">
                  {subtitle}
                </p>
              ) : null}
            </div>
            {badge ? <div className="shrink-0">{badge}</div> : null}
          </div>
        ) : null}
      </div>

      <div className="p-4 sm:p-5">{children}</div>
    </article>
  );
}

/**
 * Procedural Mathematical Islamic Star Tessellation SVG Renderer.
 * Supports 6-, 8-, 10-, and 12-fold stars, 4 ceramic glaze recipes,
 * compass construction arcs, strapwork thickness, and 1x1 / 2x2 / 3x3 wall tiling.
 */
interface GlazeSpec {
  ground: string;
  primary: string;
  secondary: string;
  petal: string;
  strap: string;
  compass: string;
}

const GLAZE_RECIPES: Record<GeoGlazePalette, GlazeSpec> = {
  lapis: {
    ground: "#102036",
    primary: "#1a4b8c",
    secondary: "#0e7c7b",
    petal: "#faf6ee",
    strap: "#e6b85c",
    compass: "rgba(230, 184, 92, 0.45)",
  },
  turquoise: {
    ground: "#0c2b2c",
    primary: "#0e7c7b",
    secondary: "#1a4b8c",
    petal: "#f4efe4",
    strap: "#d9a949",
    compass: "rgba(56, 217, 192, 0.45)",
  },
  brass: {
    ground: "#1d1811",
    primary: "#8f6716",
    secondary: "#1a4b8c",
    petal: "#faf6ee",
    strap: "#e6b85c",
    compass: "rgba(230, 184, 92, 0.52)",
  },
  alhambra: {
    ground: "#faf6ee",
    primary: "#1a4b8c",
    secondary: "#0e7c7b",
    petal: "#f0e9da",
    strap: "#b08328",
    compass: "rgba(26, 75, 140, 0.36)",
  },
};

function buildStarPoints(
  cx: number,
  cy: number,
  folds: number,
  outerR: number,
  innerR: number,
  angleOffset = 0
): string {
  const pts: string[] = [];
  const total = folds * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const theta = (Math.PI * i) / folds - Math.PI / 2 + angleOffset;
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function buildPolygonPoints(
  cx: number,
  cy: number,
  sides: number,
  radius: number,
  angleOffset = 0
): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const theta = (2 * Math.PI * i) / sides - Math.PI / 2 + angleOffset;
    const x = cx + radius * Math.cos(theta);
    const y = cy + radius * Math.sin(theta);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function GeoTessellationCanvas({
  folds = 8,
  glaze = "lapis",
  repeat = 1,
  showCompass = false,
  strapWidth = 1.6,
  className = "",
}: {
  folds?: GeoFoldOrder;
  glaze?: GeoGlazePalette;
  repeat?: 1 | 2 | 3;
  showCompass?: boolean;
  strapWidth?: number;
  className?: string;
}) {
  const recipe = GLAZE_RECIPES[glaze];
  const cell = 120;
  const totalSize = cell * repeat;
  const half = cell / 2;
  const halfStep = Math.PI / folds;

  const cells: { row: number; col: number }[] = [];
  for (let r = 0; r < repeat; r++) {
    for (let c = 0; c < repeat; c++) {
      cells.push({ row: r, col: c });
    }
  }

  return (
    <div
      style={{
        borderColor: "var(--geo-gold)",
        backgroundColor: recipe.ground,
        borderRadius: "var(--geo-radius-tile)",
      }}
      className={`relative w-full overflow-hidden border ${className}`}
    >
      <svg
        viewBox={`0 0 ${totalSize} ${totalSize}`}
        fill="none"
        className="block aspect-square w-full"
        role="img"
        aria-label={`${folds}-fold geometric star tessellation in ${glaze} ceramic glaze`}
      >
        <rect width={totalSize} height={totalSize} fill={recipe.ground} />

        {cells.map(({ row, col }) => {
          const cx = col * cell + half;
          const cy = row * cell + half;
          const outerStar = buildStarPoints(cx, cy, folds, 52, 31, 0);
          const interlacedStar = buildStarPoints(cx, cy, folds, 44, 24, halfStep);
          const innerRosette = buildStarPoints(cx, cy, folds, 26, 13, 0);
          const outerPoly = buildPolygonPoints(cx, cy, folds, 55, halfStep);

          const radii: { x2: number; y2: number; idx: number }[] = [];
          for (let i = 0; i < folds; i++) {
            const theta = (2 * Math.PI * i) / folds - Math.PI / 2;
            radii.push({
              idx: i,
              x2: cx + 56 * Math.cos(theta),
              y2: cy + 56 * Math.sin(theta),
            });
          }

          return (
            <g key={`${row}-${col}`}>
              {/* Tile mortar boundary */}
              <rect
                x={col * cell + 2}
                y={row * cell + 2}
                width={cell - 4}
                height={cell - 4}
                stroke={recipe.strap}
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />

              {/* Outer framing polygon */}
              <polygon
                points={outerPoly}
                fill={recipe.secondary}
                fillOpacity="0.24"
                stroke={recipe.strap}
                strokeOpacity="0.55"
                strokeWidth={strapWidth * 0.65}
              />

              {/* Primary Rotational Star */}
              <polygon
                points={outerStar}
                fill={recipe.primary}
                stroke={recipe.strap}
                strokeWidth={strapWidth}
                strokeLinejoin="miter"
              />

              {/* Secondary Interlacing Star */}
              <polygon
                points={interlacedStar}
                fill={recipe.secondary}
                fillOpacity="0.9"
                stroke={recipe.strap}
                strokeWidth={strapWidth * 0.9}
                strokeLinejoin="miter"
              />

              {/* Carved Alabaster Inner Rosette */}
              <polygon
                points={innerRosette}
                fill={recipe.petal}
                stroke={recipe.strap}
                strokeWidth={strapWidth * 0.8}
              />

              {/* Center Brass Medallion */}
              <circle cx={cx} cy={cy} r="6.5" fill={recipe.strap} />
              <circle cx={cx} cy={cy} r="2.6" fill={recipe.ground} />

              {/* Optional Brass Compass Construction Overlay */}
              {showCompass ? (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="52"
                    stroke={recipe.compass}
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r="31"
                    stroke={recipe.compass}
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                  />
                  {radii.map((ray) => (
                    <line
                      key={ray.idx}
                      x1={cx}
                      y1={cy}
                      x2={ray.x2}
                      y2={ray.y2}
                      stroke={recipe.compass}
                      strokeWidth="0.7"
                    />
                  ))}
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Full 4-Section Interactive Primitives Lab for Islamic Geometric (TN-THEME-047).
 */
export function IslamicGeometricPrimitivesDemo({ locale = "zh" }: { locale?: GeoLocale } = {}) {
  const isZh = locale === "zh";

  const [folds, setFolds] = React.useState<GeoFoldOrder>(8);
  const [glaze, setGlaze] = React.useState<GeoGlazePalette>("lapis");
  const [archStyle, setArchStyle] = React.useState<GeoArchStyle>("ogee");
  const [showCompass, setShowCompass] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--geo-bg",
      label: isZh ? "暖雕刻雪花石膏 / 天际青金" : "Carved Alabaster / Celestial Lapis",
      hex: "#FAF6EE / #0C1726",
      note: isZh ? "庭院石膏主底 / 穹顶夜幕" : "Courtyard Plaster / Night Vault",
    },
    {
      token: "--geo-bg-surface",
      label: isZh ? "石灰岩回廊 / 夜色拱廊" : "Limestone Plaster / Nocturne",
      hex: "#F0E9DA / #132338",
      note: isZh ? "档案面板与纹样托座" : "Archive Panels & Friezes",
    },
    {
      token: "--geo-cobalt-fill",
      label: isZh ? "皇家青金石蓝" : "Royal Cobalt Lapis",
      hex: "#1A4B8C / #7CB3FF",
      note: isZh ? "主交互釉色与星纹骨架" : "Primary Glaze & Focus Ring",
    },
    {
      token: "--geo-turquoise-fill",
      label: isZh ? "釉彩松石绿" : "Glazed Turquoise",
      hex: "#0E7C7B / #38D9C0",
      note: isZh ? "非斯水池釉面与星瓣镶嵌" : "Fez Ceramic Infill Accent",
    },
    {
      token: "--geo-gold-fill",
      label: isZh ? "锻磨黄铜金" : "Burnished Brass Gold",
      hex: "#B08328 / #E6B85C",
      note: isZh ? "尖拱边框与圆规分度线" : "Arch Filigree & Star Trim",
    },
    {
      token: "--geo-terracotta",
      label: isZh ? "阿尔罕布拉陶土红" : "Alhambra Clay Terracotta",
      hex: "#A9372A / #F07167",
      note: isZh ? "表单错误校验与窑温告警" : "Validation & Kiln Alert",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "snap",
      code: "140MS",
      label: isZh ? "釉砖落位响应 (140ms)" : "Tessera Detent Snap (140ms)",
      spec: "140ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 140 * slowFactor,
      accent: "var(--geo-cobalt-fill)",
    },
    {
      id: "fold",
      code: "280MS",
      label: isZh ? "圆规对称切换 (280ms)" : "Symmetry Fold Shift (280ms)",
      spec: "280ms · --geo-dur-fold · geometric ease",
      durationMs: 280 * slowFactor,
      accent: "var(--geo-turquoise-fill)",
    },
    {
      id: "kiln",
      code: "460MS",
      label: isZh ? "尖拱星纹浮现 (460ms)" : "Courtyard Medallion Emerge (460ms)",
      spec: "460ms · translateY(6px → 0) zero bounce",
      durationMs: 460 * slowFactor,
      accent: "var(--geo-gold-fill)",
    },
  ];

  return (
    <div className="geo-root min-h-full w-full overflow-x-hidden">
      <GeoKhatamBorder variant="frieze" />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <GeoBadge tone="cobalt">
                <GeoIcon icon={Compass} size="xs" />
                <span>TN-THEME-047</span>
              </GeoBadge>
              <GeoBadge tone="gold">
                <GeoIcon icon={Shapes} size="xs" />
                <span>{isZh ? "八芒星釉彩 · QASR TESSERA" : "KHATAM ZELLIGE · QASR TESSERA"}</span>
              </GeoBadge>
            </div>
            <GeoKhatamMark className="h-9 w-9 shrink-0" />
          </div>

          <div
            style={{ borderColor: "var(--geo-rule-strong)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="geo-mono mb-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--geo-gold-text)]">
                {isZh ? "建筑几何规范 · 原语实验室" : "ARCHITECTURAL GEOMETRY · PRIMITIVES LAB"}
              </p>
              <h1 className="geo-display text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.08] font-bold text-[var(--geo-ink)]">
                {isZh ? "伊斯兰几何釉彩 · 原语系统" : "Islamic Geometric — Zellige Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="geo-editorial text-base italic text-[var(--geo-cobalt-text)]">
                {isZh
                  ? "「圆规分度生星纹，三釉烧成昼夜光」"
                  : "“Compass divisions woven in cobalt, turquoise, and brass.”"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--geo-ink-muted)]">
                {isZh
                  ? "纯 SVG 八芒星边框、马蹄/葱形尖拱画框、动态对称构成画布与双模式 AA 釉料体系。"
                  : "Clean-room Khatam friezes, horseshoe & ogee arches, procedural symmetry canvas, and dual-mode AA glazes."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Khatam Star Tessellation & Pointed Arch Framing */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                {isZh
                  ? "01 · 八芒星镶嵌与尖拱画框"
                  : "01 · KHATAM STAR TESSELLATION & POINTED ARCHES"}
              </span>
              <h2 className="geo-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "实时切换对称阶数、釉料配方与拱门形制"
                  : "Configure Symmetry Folds, Glaze & Arch Profile"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <GeoTabs
                value={String(folds)}
                onChange={(v) => setFolds(Number(v) as GeoFoldOrder)}
                options={[
                  { value: "6", label: "6-FOLD" },
                  { value: "8", label: "8-FOLD" },
                  { value: "10", label: "10-FOLD" },
                  { value: "12", label: "12-FOLD" },
                ]}
              />
              <div className="inline-flex items-center gap-2">
                <span className="geo-mono text-[10px] uppercase text-[var(--geo-ink-muted)]">
                  {isZh ? "圆规线" : "COMPASS"}
                </span>
                <GeoToggle
                  checked={showCompass}
                  onChange={setShowCompass}
                  ariaLabel={isZh ? "切换圆规辅助构造线" : "Toggle compass construction lines"}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <GeoArchCard
                arch={archStyle}
                title={isZh ? `${folds} 瓣星纹庭院徽章` : `${folds}-Fold Courtyard Medallion`}
                subtitle={`${(360 / folds).toFixed(0)}° RADIAL · ${glaze.toUpperCase()} GLAZE`}
                badge={
                  <GeoBadge tone="turquoise">
                    <span>{archStyle.toUpperCase()}</span>
                  </GeoBadge>
                }
              >
                <div className="mx-auto max-w-[320px]">
                  <GeoTessellationCanvas folds={folds} glaze={glaze} showCompass={showCompass} />
                </div>
              </GeoArchCard>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-6">
              <div
                style={{
                  borderColor: "var(--geo-rule-strong)",
                  backgroundColor: "var(--geo-bg-surface)",
                  borderRadius: "var(--geo-radius-tile)",
                }}
                className="space-y-4 border p-5"
              >
                <div>
                  <div className="geo-mono mb-2 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                    {isZh ? "陶瓷釉料配方" : "CERAMIC GLAZE RECIPE"}
                  </div>
                  <GeoTabs
                    value={glaze}
                    onChange={setGlaze}
                    options={[
                      { value: "lapis", label: isZh ? "青金石" : "Lapis" },
                      { value: "turquoise", label: isZh ? "松石釉" : "Turquoise" },
                      { value: "brass", label: isZh ? "黄铜金" : "Brass" },
                      { value: "alhambra", label: isZh ? "雪花石膏" : "Alabaster" },
                    ]}
                  />
                </div>

                <div>
                  <div className="geo-mono mb-2 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                    {isZh ? "建筑拱门形制" : "ARCHITECTURAL ARCH CROWN"}
                  </div>
                  <GeoTabs
                    value={archStyle}
                    onChange={setArchStyle}
                    options={[
                      { value: "ogee", label: isZh ? "葱形尖拱" : "Ogee Arch" },
                      { value: "horseshoe", label: isZh ? "马蹄拱" : "Horseshoe" },
                      { value: "pointed", label: isZh ? "波斯尖拱" : "Pointed" },
                    ]}
                  />
                </div>

                <GeoKhatamBorder variant="divider" />

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="rounded-[4px] border p-2.5"
                  >
                    <div className="geo-mono text-[10px] text-[var(--geo-ink-muted)]">
                      {isZh ? "分度角" : "ANGLE"}
                    </div>
                    <div className="geo-mono mt-1 text-sm font-bold text-[var(--geo-cobalt-text)]">
                      {(360 / folds).toFixed(0)}°
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="rounded-[4px] border p-2.5"
                  >
                    <div className="geo-mono text-[10px] text-[var(--geo-ink-muted)]">
                      {isZh ? "星瓣顶角" : "POINTS"}
                    </div>
                    <div className="geo-mono mt-1 text-sm font-bold text-[var(--geo-turquoise-text)]">
                      {folds * 2}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="rounded-[4px] border p-2.5"
                  >
                    <div className="geo-mono text-[10px] text-[var(--geo-ink-muted)]">
                      {isZh ? "烧成窑温" : "KILN"}
                    </div>
                    <div className="geo-mono mt-1 text-sm font-bold text-[var(--geo-gold-text)]">
                      1040°C
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  borderColor: "var(--geo-gold)",
                  backgroundColor: "var(--geo-plate-bg)",
                  color: "var(--geo-plate-ink)",
                  borderRadius: "var(--geo-radius-tile)",
                }}
                className="border p-4"
              >
                <div className="geo-mono text-[10px] tracking-[0.14em] uppercase text-[var(--geo-plate-gold)]">
                  {isZh ? "KHATAM FRIEZE · 八芒星镶嵌饰带" : "KHATAM FRIEZE · CONTINUOUS BORDER"}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--geo-plate-muted)]">
                  {isZh
                    ? "所有饰带采用 SVG Pattern 矢量平铺，在 390px 窄屏与宽幅建筑展墙下皆保持严密接缝与零横向溢出。"
                    : "Continuous SVG pattern friezes tile seamlessly from 390px mobile frames to widescreen architectural walls with zero horizontal overflow."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Dual-Mode Alabaster & Celestial Lapis Swatch Ledger */}
        <section style={{ borderColor: "var(--geo-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                {isZh
                  ? "02 · 昼夜双模式石膏与青金釉板"
                  : "02 · ALABASTER & CELESTIAL LAPIS PALETTE"}
              </span>
              <h2 className="geo-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "暖雕刻雪花石膏 × 深天际青金石" : "Carved Alabaster × Deep Celestial Lapis"}
              </h2>
            </div>
            <GeoBadge tone="gold">
              <GeoIcon icon={Sun} size="xs" />
              <span>WCAG AA &gt;= 4.8:1</span>
            </GeoBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--geo-rule)",
                  backgroundColor: "var(--geo-bg-surface)",
                  borderRadius: "var(--geo-radius-tile)",
                }}
                className="min-w-0 border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--geo-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[4px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--geo-ink)]">{sw.label}</div>
                    <div className="geo-mono mt-0.5 text-[11px] text-[var(--geo-cobalt-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--geo-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 7-State Boundaries & 1.5px Compass-Drafted Icons */}
        <section style={{ borderColor: "var(--geo-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6">
            <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
              {isZh
                ? "03 · 七态交互边界与 1.5PX 圆规图标"
                : "03 · 7-STATE BOUNDARIES & 1.5PX COMPASS ICONS"}
            </span>
            <h2 className="geo-display mt-1 text-2xl font-bold sm:text-3xl">
              {isZh
                ? "完整加载态、禁用态、错误校验与建筑图标矩阵"
                : "Loading, Disabled, Error Alert & Icon Specimen"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--geo-rule)",
                backgroundColor: "var(--geo-bg-surface)",
                borderRadius: "var(--geo-radius-tile)",
              }}
              className="min-w-0 space-y-5 border p-5 lg:col-span-6"
            >
              <div className="geo-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-ink-muted)]">
                {isZh
                  ? "釉彩操作按钮（含 Loading / Disabled）"
                  : "GLAZED ACTIONS (LOADING & DISABLED)"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <GeoButton variant="cobalt">
                  <GeoIcon icon={Compass} size="xs" />
                  <span>{isZh ? "生成星纹" : "Draft Star"}</span>
                </GeoButton>
                <GeoButton variant="turquoise">
                  <GeoIcon icon={Palette} size="xs" />
                  <span>{isZh ? "调配松石釉" : "Apply Glaze"}</span>
                </GeoButton>
                <GeoButton variant="gold">
                  <GeoIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "鎏金描边" : "Gild Trim"}</span>
                </GeoButton>
                <GeoButton variant="outline">
                  <GeoIcon icon={Ruler} size="xs" />
                  <span>{isZh ? "导出切料单" : "Cut Sheet"}</span>
                </GeoButton>
                <GeoButton variant="cobalt" loading>
                  <span>{isZh ? "计算对称网..." : "Drafting..."}</span>
                </GeoButton>
                <GeoButton variant="outline" disabled>
                  <span>{isZh ? "窑炉锁定" : "Kiln Locked"}</span>
                </GeoButton>
              </div>

              <div style={{ borderColor: "var(--geo-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <GeoLoader
                    size="sm"
                    label={
                      isZh ? "1040°C 还原窑恒温烧成校验中" : "Calibrating 1040°C reduction kiln"
                    }
                  />
                  <GeoBadge tone="gold">
                    <span>KHATAM · 45°</span>
                  </GeoBadge>
                </div>

                <GeoInput
                  label={
                    isZh ? "匠师工坊编号（Error 态无障碍校验）" : "GUILD ARTISAN CODE (ERROR STATE)"
                  }
                  value="QSR-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "编号格式不合规范：请以 QSR- 开头并接 4 位以上数字或字母。"
                      : "Invalid artisan code: prefix with QSR- followed by at least 4 characters."
                  }
                />
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--geo-rule)",
                backgroundColor: "var(--geo-bg-surface)",
                borderRadius: "var(--geo-radius-tile)",
              }}
              className="min-w-0 border p-5 lg:col-span-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="geo-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-ink-muted)]">
                  {isZh ? "1.5PX 圆规刻线图标矩阵" : "1.5PX COMPASS-DRAFTED ICON MATRIX"}
                </span>
                <span className="geo-mono text-[11px] font-semibold text-[var(--geo-cobalt-text)]">
                  STROKE 1.50PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Compass, label: "COMPASS" },
                  { icon: Shapes, label: "KHATAM" },
                  { icon: Landmark, label: "ARCH" },
                  { icon: Palette, label: "GLAZE" },
                  { icon: Grid3x3, label: "TESSERA" },
                  { icon: Ruler, label: "GROUT" },
                  { icon: Flame, label: "KILN" },
                  { icon: BookOpen, label: "FOLIO" },
                  { icon: Layers, label: "STRAP" },
                  { icon: Shield, label: "GUILD" },
                  { icon: SlidersHorizontal, label: "SYMMETRY" },
                  { icon: Sparkles, label: "BRASS" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--geo-rule-faint)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[4px] border py-3"
                  >
                    <GeoIcon icon={item.icon} size="md" className="text-[var(--geo-cobalt-text)]" />
                    <span className="geo-mono text-[9px] text-[var(--geo-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Compass Motion Lab & Architectural Do / Don't */}
        <section style={{ borderColor: "var(--geo-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                {isZh ? "04 · 圆规节律与建筑动效" : "04 · COMPASS TIMING & MOTION DISCIPLINE"}
              </span>
              <h2 className="geo-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "精准瓷砖落位 × 沉静星纹舒展"
                  : "Measured Tile Settle × Serene Rosette Reveal"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GeoButton
                size="sm"
                variant={slowFactor === 2 ? "gold" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× PACE"}</span>
              </GeoButton>
              <GeoButton
                size="sm"
                variant="cobalt"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <GeoIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发节律演示" : "Trigger Curve"}</span>
              </GeoButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--geo-rule)",
              backgroundColor: "var(--geo-bg-surface)",
              borderRadius: "var(--geo-radius-tile)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--geo-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="geo-mono text-xs font-semibold text-[var(--geo-cobalt-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--geo-ink)]">{track.label}</span>
                  </div>
                  <div className="geo-mono mt-0.5 text-[11px] text-[var(--geo-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-[4px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionOpen ? "84%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--geo-rule)",
                borderTopColor: "var(--geo-cobalt)",
                backgroundColor: "var(--geo-bg-surface)",
              }}
              className="min-w-0 rounded-[4px] border border-t-2 p-5"
            >
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--geo-cobalt-text)]">
                <GeoIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "建筑准绳 · DO" : "ZELLIGE CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--geo-ink-secondary)]">
                {isZh
                  ? "以精确旋转对称星纹、马蹄/葱形尖拱画框与三釉 AA 对比色构建视觉秩序，让浅色雪花石膏与深色青金夜穹各显建筑张力。"
                  : "Build visual hierarchy from true rotational star geometry, pointed architectural arch frames, and AA-calibrated cobalt, turquoise, and brass text tokens."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--geo-rule)",
                borderTopColor: "var(--geo-terracotta)",
                backgroundColor: "var(--geo-bg-surface)",
              }}
              className="min-w-0 rounded-[4px] border border-t-2 p-5"
            >
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--geo-terracotta-text)]">
                <GeoIcon icon={Flame} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "AVOID · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--geo-ink-secondary)]">
                {isZh
                  ? "禁止在雪花石膏白底上直接使用浅金小字、禁止混入模糊霓虹渐变或无几何规律的装饰贴图，保持圆规分度的肃穆美感。"
                  : "Never render low-contrast bright gold copy on alabaster grounds, ban blurry neon gradients, and avoid non-tessellating generic decorative clipart."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default IslamicGeometricPrimitivesDemo;
