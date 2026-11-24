import {
  Compass,
  Crosshair,
  Layers,
  Map as MapIcon,
  Mountain,
  Navigation,
  Ruler,
  Waves,
} from "lucide-react";
import * as React from "react";

type TopoLocale = "zh" | "en";

export type TpoPlateId =
  | "alpine-massif"
  | "glacial-cirque"
  | "river-delta"
  | "col-traverse"
  | "ridge-profile"
  | "night-radar-quad";

export type TpoBandTone = "parchment" | "lowland" | "alpine" | "surface";
export type TpoIconSize = "xs" | "sm" | "md" | "lg";

const TPO_ICON_SPEC: Record<TpoIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

/**
 * Clean-room Meridian Topographic Bureau (MTB-47) triangulation & compass emblem.
 */
export function TpoSurveyMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--tpo-bg-elevated)"
        stroke="var(--tpo-border-strong)"
        strokeWidth="1.4"
      />
      <rect
        x="4"
        y="4"
        width="32"
        height="32"
        fill="var(--tpo-bg-lowland)"
        stroke="var(--tpo-border)"
        strokeWidth="0.9"
      />
      <line x1="20" y1="4" x2="20" y2="36" stroke="var(--tpo-border)" strokeWidth="0.8" />
      <line x1="4" y1="20" x2="36" y2="20" stroke="var(--tpo-border)" strokeWidth="0.8" />
      <circle
        cx="20"
        cy="20"
        r="11"
        stroke="var(--tpo-contour-index)"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />
      <polygon points="20,10 28,27 12,27" fill="var(--tpo-hydro)" opacity="0.2" />
      <polygon points="20,11 27,26 13,26" stroke="var(--tpo-ink)" strokeWidth="1.4" fill="none" />
      <circle cx="20" cy="21" r="2.2" fill="var(--tpo-beacon)" />
    </svg>
  );
}

/**
 * Crisp 1.5px cartographic copperplate icon wrapper over lucide-react.
 */
export function TpoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TpoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TPO_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-SVG cartographic compass rose with true-north star and magnetic declination needle.
 */
export function TpoCompassRose({
  declination = 3.4,
  size = 76,
  className = "",
}: {
  declination?: number;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label={`Compass rose magnetic declination ${declination} degrees`}
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        fill="var(--tpo-bg-elevated)"
        stroke="var(--tpo-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="40"
        cy="40"
        r="28"
        stroke="var(--tpo-border)"
        strokeWidth="0.8"
        strokeDasharray="2 2"
      />
      <line x1="40" y1="8" x2="40" y2="72" stroke="var(--tpo-border)" strokeWidth="0.9" />
      <line x1="8" y1="40" x2="72" y2="40" stroke="var(--tpo-border)" strokeWidth="0.9" />
      {/* Magnetic declination needle */}
      <g
        transform={`rotate(${declination} 40 40)`}
        style={{ transition: "transform var(--tpo-dur-plate) var(--tpo-ease-survey)" }}
      >
        <polygon points="40,14 44.5,40 40,36 35.5,40" fill="var(--tpo-beacon)" />
        <polygon points="40,66 44.5,40 40,44 35.5,40" fill="var(--tpo-ink)" />
        <circle
          cx="40"
          cy="40"
          r="2.6"
          fill="var(--tpo-bg-elevated)"
          stroke="var(--tpo-ink)"
          strokeWidth="1.2"
        />
      </g>
      <text
        x="40"
        y="12"
        textAnchor="middle"
        fill="var(--tpo-ink)"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="var(--tpo-font-mono)"
      >
        N
      </text>
      <text
        x="40"
        y="74"
        textAnchor="middle"
        fill="var(--tpo-ink-muted)"
        fontSize="6.5"
        fontFamily="var(--tpo-font-mono)"
      >
        S
      </text>
      <text
        x="71"
        y="42.5"
        textAnchor="middle"
        fill="var(--tpo-ink-muted)"
        fontSize="6.5"
        fontFamily="var(--tpo-font-mono)"
      >
        E
      </text>
      <text
        x="9"
        y="42.5"
        textAnchor="middle"
        fill="var(--tpo-ink-muted)"
        fontSize="6.5"
        fontFamily="var(--tpo-font-mono)"
      >
        W
      </text>
    </svg>
  );
}

/**
 * Dual-segment USGS/Swisstopo graphic scale bar.
 */
export function TpoScaleBar({
  scaleLabel = "1:25,000",
  unit = "metric",
  className = "",
}: {
  scaleLabel?: string;
  unit?: "metric" | "imperial";
  className?: string;
}) {
  const ticks = unit === "metric" ? ["0", "250m", "500m", "1 km"] : ["0", "0.2mi", "0.5mi", "1 mi"];
  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      <div className="tpo-mono flex items-center justify-between text-[10px] font-semibold tracking-[0.08em] text-[var(--tpo-ink-muted)]">
        <span>RF {scaleLabel}</span>
        <span>{unit === "metric" ? "METRIC · WGS 84" : "FEET · NAD83"}</span>
      </div>
      <div className="flex h-2 w-full overflow-hidden border border-[var(--tpo-border-strong)]">
        <span className="flex-1 bg-[var(--tpo-ink)]" />
        <span className="flex-1 bg-[var(--tpo-bg-elevated)]" />
        <span className="flex-1 bg-[var(--tpo-ink)]" />
        <span className="flex-1 bg-[var(--tpo-bg-elevated)]" />
      </div>
      <div className="tpo-mono flex items-center justify-between text-[9.5px] text-[var(--tpo-ink-muted)]">
        {ticks.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Six clean-room scientific topographic map SVG plates with dual-weight contours,
 * hypsometric altitude tints, alpine hydrography, and triangulation benchmarks.
 */
export function TpoContourPlate({
  plate = "alpine-massif",
  contourInterval = 20,
  snowline = 2700,
  showHydro = true,
  showGraticule = true,
  className = "h-48 w-full",
}: {
  plate?: TpoPlateId;
  contourInterval?: 10 | 20 | 50;
  snowline?: number;
  showHydro?: boolean;
  showGraticule?: boolean;
  className?: string;
}) {
  const dense = contourInterval === 10;
  const coarse = contourInterval === 50;
  const snowScale = Math.max(0.55, Math.min(1.25, (3600 - snowline) / 1400 + 0.55));

  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      className={className}
      role="img"
      aria-label={`Topographic survey plate ${plate} contour interval ${contourInterval}m`}
    >
      {/* Base parchment sheet */}
      <rect
        x="1"
        y="1"
        width="318"
        height="178"
        fill="var(--tpo-bg)"
        stroke="var(--tpo-border-strong)"
        strokeWidth="1.4"
      />

      {/* Hypsometric Lowland Sage Wash */}
      {plate !== "night-radar-quad" && (
        <path
          d="M1 124 C68 106, 134 134, 198 112 C248 94, 286 106, 319 92 L319 179 L1 179 Z"
          fill="var(--tpo-bg-lowland)"
        />
      )}
      {plate === "night-radar-quad" && (
        <rect x="2" y="2" width="316" height="176" fill="var(--tpo-bg-recess)" />
      )}

      {/* Optional Lat/Lon Graticule Crosshairs */}
      {showGraticule && (
        <g stroke="var(--tpo-graticule)" strokeWidth="0.85">
          {[64, 128, 192, 256].map((x) => (
            <line key={x} x1={x} y1="1" x2={x} y2="179" />
          ))}
          {[45, 90, 135].map((y) => (
            <line key={y} x1="1" y1={y} x2="319" y2={y} />
          ))}
        </g>
      )}

      {plate === "alpine-massif" && (
        <>
          {/* Alpine snowline cap scaled dynamically */}
          <ellipse
            cx="208"
            cy="68"
            rx={Math.round(52 * snowScale)}
            ry={Math.round(30 * snowScale)}
            fill="var(--tpo-bg-alpine)"
            opacity="0.85"
          />
          {/* Index contours (100m) */}
          <path
            d="M1 138 C70 116, 128 144, 192 114 C244 90, 284 96, 319 80"
            stroke="var(--tpo-contour-index)"
            strokeWidth="1.45"
          />
          <path
            d="M126 78 C144 44, 210 28, 256 48 C294 64, 282 106, 232 114 C178 122, 110 104, 126 78 Z"
            stroke="var(--tpo-contour-index)"
            strokeWidth="1.5"
          />
          {/* Intermediate contours */}
          {!coarse && (
            <>
              <path
                d="M1 156 C76 136, 136 162, 200 132 C252 108, 288 116, 319 102"
                stroke="var(--tpo-contour)"
                strokeWidth="0.9"
              />
              <path
                d="M148 75 C164 52, 212 42, 244 56 C270 68, 260 94, 224 100 C184 106, 136 92, 148 75 Z"
                stroke="var(--tpo-contour)"
                strokeWidth="0.95"
              />
              <path
                d="M172 72 C184 60, 214 55, 232 63 C246 70, 238 84, 216 88 C192 92, 164 82, 172 72 Z"
                stroke="var(--tpo-contour)"
                strokeWidth="0.95"
              />
            </>
          )}
          {dense && (
            <>
              <path
                d="M137 76 C154 48, 211 35, 250 52 C282 66, 271 100, 228 107 C181 114, 123 98, 137 76 Z"
                stroke="var(--tpo-contour)"
                strokeWidth="0.7"
                strokeDasharray="3 1.5"
              />
              <path
                d="M160 73 C174 56, 213 48, 238 59 C258 69, 249 89, 220 94 C188 99, 150 87, 160 73 Z"
                stroke="var(--tpo-contour)"
                strokeWidth="0.7"
              />
            </>
          )}
          {showHydro && (
            <>
              <path
                d="M208 82 C192 106, 174 124, 144 140 C110 158, 74 162, 34 179"
                stroke="var(--tpo-hydro)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M172 122 C196 130, 222 144, 252 162"
                stroke="var(--tpo-hydro)"
                strokeWidth="1.15"
                strokeDasharray="4 2"
              />
            </>
          )}
          {/* Summit Trig Benchmark */}
          <polygon points="208,64 214,74 202,74" fill="var(--tpo-beacon)" />
          <text
            x="220"
            y="72"
            fill="var(--tpo-ink)"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--tpo-font-mono)"
          >
            3,463m
          </text>
          <text
            x="18"
            y="148"
            fill="var(--tpo-contour-index)"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="var(--tpo-font-mono)"
          >
            2,200
          </text>
        </>
      )}

      {plate === "glacial-cirque" && (
        <>
          <path
            d="M52 24 C118 16, 228 24, 272 64 C298 92, 266 138, 198 134 C138 130, 74 114, 48 80 C34 62, 26 28, 52 24 Z"
            fill="var(--tpo-bg-alpine)"
            opacity="0.88"
          />
          {[0, 1, 2, 3].map((i) => {
            if (coarse && i % 2 === 1) return null;
            const pad = i * 16;
            return (
              <path
                key={i}
                d={`M${34 + pad} ${34 + pad * 0.5} C118 ${18 + pad * 0.6}, 216 ${26 + pad * 0.6}, ${278 - pad} ${68 + pad * 0.25} C${290 - pad} ${112 - pad * 0.2}, 220 ${146 - pad * 0.45}, 148 ${138 - pad * 0.4} C88 ${132 - pad * 0.35}, ${22 + pad} ${90 - pad * 0.2}, ${34 + pad} ${34 + pad * 0.5} Z`}
                stroke={i % 2 === 0 ? "var(--tpo-contour-index)" : "var(--tpo-contour)"}
                strokeWidth={i % 2 === 0 ? "1.45" : "0.95"}
              />
            );
          })}
          {dense && (
            <path
              d="M74 52 C132 42, 198 48, 232 76 C246 94, 206 116, 152 112 C104 108, 60 76, 74 52 Z"
              stroke="var(--tpo-contour)"
              strokeWidth="0.75"
              strokeDasharray="3 2"
            />
          )}
          {showHydro && (
            <>
              <ellipse
                cx="162"
                cy="86"
                rx="32"
                ry="16"
                fill="var(--tpo-hydro-soft)"
                stroke="var(--tpo-hydro)"
                strokeWidth="1.5"
              />
              <path
                d="M162 102 C164 128, 178 152, 214 179"
                stroke="var(--tpo-hydro)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}
          <polygon points="94,46 99,55 89,55" fill="var(--tpo-beacon)" />
          <text
            x="104"
            y="53"
            fill="var(--tpo-ink)"
            fontSize="8"
            fontWeight="700"
            fontFamily="var(--tpo-font-mono)"
          >
            3,118m
          </text>
        </>
      )}

      {plate === "river-delta" && (
        <>
          <rect x="1" y="1" width="318" height="178" fill="var(--tpo-bg-lowland)" opacity="0.6" />
          {[32, 58, 86, 118, 148].map((y, idx) => {
            if (coarse && idx % 2 === 1) return null;
            return (
              <path
                key={y}
                d={`M1 ${y} C86 ${y - 12}, 156 ${y + 18}, 232 ${y - 6} C274 ${y - 18}, 298 ${y + 6}, 319 ${y - 4}`}
                stroke={idx % 2 === 0 ? "var(--tpo-contour-index)" : "var(--tpo-contour)"}
                strokeWidth={idx % 2 === 0 ? "1.35" : "0.9"}
              />
            );
          })}
          {showHydro && (
            <>
              <path
                d="M1 88 C68 86, 118 92, 162 90 C216 88, 262 62, 319 46"
                stroke="var(--tpo-hydro)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M156 90 C206 96, 256 108, 319 102"
                stroke="var(--tpo-hydro)"
                strokeWidth="2"
              />
              <path
                d="M188 94 C224 122, 266 142, 319 154"
                stroke="var(--tpo-hydro)"
                strokeWidth="1.5"
              />
            </>
          )}
          <polygon points="108,74 113,83 103,83" fill="var(--tpo-beacon)" />
          <text
            x="118"
            y="81"
            fill="var(--tpo-ink)"
            fontSize="8"
            fontWeight="700"
            fontFamily="var(--tpo-font-mono)"
          >
            412m
          </text>
        </>
      )}

      {plate === "col-traverse" && (
        <>
          <ellipse cx="88" cy="78" rx="64" ry="44" fill="var(--tpo-bg-surface)" opacity="0.85" />
          <ellipse cx="236" cy="96" rx="64" ry="44" fill="var(--tpo-bg-alpine)" opacity="0.72" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <ellipse
                cx="88"
                cy="78"
                rx={54 - i * 15}
                ry={36 - i * 10}
                stroke={i === 0 ? "var(--tpo-contour-index)" : "var(--tpo-contour)"}
                strokeWidth={i === 0 ? "1.45" : "0.95"}
              />
              <ellipse
                cx="236"
                cy="96"
                rx={56 - i * 15}
                ry={38 - i * 10}
                stroke={i === 0 ? "var(--tpo-contour-index)" : "var(--tpo-contour)"}
                strokeWidth={i === 0 ? "1.45" : "0.95"}
              />
            </g>
          ))}
          {/* Traverse trail through the saddle col */}
          <path
            d="M22 154 C74 126, 128 112, 162 88 C196 64, 248 48, 298 26"
            stroke="var(--tpo-beacon)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          {showHydro && (
            <path
              d="M162 96 C158 128, 150 156, 134 179"
              stroke="var(--tpo-hydro)"
              strokeWidth="1.7"
            />
          )}
          <polygon points="88,73 93,82 83,82" fill="var(--tpo-beacon)" />
          <polygon points="236,91 241,100 231,100" fill="var(--tpo-beacon)" />
          <text
            x="140"
            y="84"
            fill="var(--tpo-ink)"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="var(--tpo-font-mono)"
          >
            COL 2,480m
          </text>
        </>
      )}

      {plate === "ridge-profile" && (
        <>
          {/* Cross-section elevation profile */}
          <path
            d="M12 156 L58 134 L106 108 L156 54 L198 78 L242 42 L284 96 L308 148 L308 166 L12 166 Z"
            fill="var(--tpo-bg-lowland)"
          />
          <path
            d="M106 108 L156 54 L198 78 L242 42 L268 74 L106 108 Z"
            fill="var(--tpo-bg-alpine)"
            opacity="0.72"
          />
          <path
            d="M12 156 L58 134 L106 108 L156 54 L198 78 L242 42 L284 96 L308 148"
            stroke="var(--tpo-contour-index)"
            strokeWidth="2"
            fill="none"
          />
          {/* Snowline horizontal datum */}
          <line
            x1="12"
            y1={Math.round(150 - (snowline - 1600) * 0.048)}
            x2="308"
            y2={Math.round(150 - (snowline - 1600) * 0.048)}
            stroke="var(--tpo-hydro)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <polygon points="242,35 247,44 237,44" fill="var(--tpo-beacon)" />
          <text
            x="212"
            y="31"
            fill="var(--tpo-ink)"
            fontSize="8"
            fontWeight="700"
            fontFamily="var(--tpo-font-mono)"
          >
            ▲ 3,612m
          </text>
        </>
      )}

      {plate === "night-radar-quad" && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${40 + i * 20} 148 C96 ${60 + i * 12}, 210 ${48 + i * 16}, ${286 - i * 18} 136`}
              stroke={i % 2 === 0 ? "var(--tpo-contour-index)" : "var(--tpo-contour)"}
              strokeWidth={i % 2 === 0 ? "1.4" : "0.95"}
            />
          ))}
          {showHydro && (
            <path d="M24 38 C98 72, 172 98, 294 148" stroke="var(--tpo-hydro)" strokeWidth="1.8" />
          )}
          <circle
            cx="164"
            cy="88"
            r="34"
            stroke="var(--tpo-hydro)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <polygon points="164,81 170,91 158,91" fill="var(--tpo-beacon)" />
        </>
      )}

      {/* Inner map collar border */}
      <rect
        x="7"
        y="7"
        width="306"
        height="166"
        stroke="var(--tpo-border-strong)"
        strokeWidth="0.75"
        opacity="0.65"
      />
    </svg>
  );
}

/**
 * Signature double-ruled topographic quadrangle frame with optional coordinate collar and ruler ticks.
 */
export function TpoMapFrame({
  sheetNo,
  coords,
  title,
  band = "parchment",
  rulerTicks = false,
  className = "",
  children,
}: {
  sheetNo?: string;
  coords?: string;
  title?: string;
  band?: TpoBandTone;
  rulerTicks?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const headerBg =
    band === "lowland"
      ? "var(--tpo-bg-lowland)"
      : band === "alpine"
        ? "var(--tpo-bg-alpine)"
        : band === "surface"
          ? "var(--tpo-bg-surface)"
          : "var(--tpo-bg)";

  return (
    <section className={`tpo-neatline min-w-0 overflow-hidden ${className}`}>
      {(sheetNo || coords || title) && (
        <div
          style={{ backgroundColor: headerBg, borderColor: "var(--tpo-border)" }}
          className="border-b px-4 py-3 sm:px-5"
        >
          {(sheetNo || coords) && (
            <div className="tpo-mono flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold tracking-[0.11em] text-[var(--tpo-ink-muted)] uppercase">
              <span>{sheetNo}</span>
              <span className="text-[var(--tpo-sepia-text)]">{coords}</span>
            </div>
          )}
          {title && (
            <h3 className="tpo-serif mt-1 text-lg font-bold tracking-[-0.01em] text-[var(--tpo-ink)]">
              {title}
            </h3>
          )}
        </div>
      )}
      {rulerTicks && (
        <div
          style={{ borderColor: "var(--tpo-border)" }}
          className="tpo-ruler-ticks h-2 w-full border-b opacity-70"
          aria-hidden="true"
        />
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export type TpoButtonVariant = "hydro" | "ink" | "sepia" | "pine" | "beacon" | "sheet";

export function TpoButton({
  variant = "hydro",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: TpoButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-sm gap-2";

  const variantClasses: Record<TpoButtonVariant, string> = {
    hydro:
      "border-[var(--tpo-hydro)] bg-[var(--tpo-hydro)] text-[var(--tpo-on-hydro)] hover:bg-[var(--tpo-hydro-hover)] hover:border-[var(--tpo-hydro-hover)]",
    ink: "border-[var(--tpo-ink)] bg-[var(--tpo-ink)] text-[var(--tpo-on-ink)] hover:opacity-90",
    sepia:
      "border-[var(--tpo-sepia)] bg-[var(--tpo-sepia)] text-[var(--tpo-on-sepia)] hover:bg-[var(--tpo-sepia-hover)] hover:border-[var(--tpo-sepia-hover)]",
    pine: "border-[var(--tpo-pine)] bg-[var(--tpo-pine)] text-[var(--tpo-on-pine)] hover:bg-[var(--tpo-pine-hover)] hover:border-[var(--tpo-pine-hover)]",
    beacon:
      "border-[var(--tpo-beacon)] bg-[var(--tpo-beacon)] text-[var(--tpo-on-beacon)] hover:bg-[var(--tpo-beacon-hover)] hover:border-[var(--tpo-beacon-hover)]",
    sheet:
      "border-[var(--tpo-border-strong)] bg-[var(--tpo-bg-elevated)] text-[var(--tpo-ink)] hover:bg-[var(--tpo-bg-surface)]",
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--tpo-radius-control)" }}
      className={`tpo-transition inline-flex cursor-pointer items-center justify-center border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tpo-hydro)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${variantClasses[variant]} ${className}`}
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

export function TpoInput({
  label,
  hint,
  error,
  prefix,
  id,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: string;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="tpo-mono block text-[11px] font-semibold tracking-[0.09em] text-[var(--tpo-ink-secondary)] uppercase"
        >
          {label}
        </label>
      )}
      <div
        style={{
          borderRadius: "var(--tpo-radius-control)",
          borderColor: error ? "var(--tpo-beacon)" : "var(--tpo-border-strong)",
          backgroundColor: "var(--tpo-bg-elevated)",
        }}
        className="tpo-transition flex items-center border focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-[var(--tpo-hydro)]"
      >
        {prefix && (
          <span
            style={{
              borderColor: "var(--tpo-border)",
              backgroundColor: "var(--tpo-bg-surface)",
            }}
            className="tpo-mono shrink-0 border-r px-2.5 py-2 text-[11px] font-semibold text-[var(--tpo-ink-muted)]"
          >
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          className={`w-full min-w-0 bg-transparent px-3 py-2 text-sm text-[var(--tpo-ink)] placeholder:text-[var(--tpo-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...rest}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          className="tpo-mono text-[11px] font-semibold text-[var(--tpo-beacon-text)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--tpo-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type TpoBadgeTone = "hydro" | "sepia" | "pine" | "beacon" | "lowland" | "sheet";

export function TpoBadge({
  tone = "sheet",
  className = "",
  children,
}: {
  tone?: TpoBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<TpoBadgeTone, React.CSSProperties> = {
    hydro: {
      backgroundColor: "var(--tpo-hydro-soft)",
      color: "var(--tpo-hydro-text)",
      borderColor: "var(--tpo-hydro)",
    },
    sepia: {
      backgroundColor: "var(--tpo-sepia-soft)",
      color: "var(--tpo-sepia-text)",
      borderColor: "var(--tpo-sepia)",
    },
    pine: {
      backgroundColor: "var(--tpo-pine-soft)",
      color: "var(--tpo-pine-text)",
      borderColor: "var(--tpo-pine)",
    },
    beacon: {
      backgroundColor: "var(--tpo-beacon-soft)",
      color: "var(--tpo-beacon-text)",
      borderColor: "var(--tpo-beacon)",
    },
    lowland: {
      backgroundColor: "var(--tpo-bg-lowland)",
      color: "var(--tpo-pine-text)",
      borderColor: "var(--tpo-border-strong)",
    },
    sheet: {
      backgroundColor: "var(--tpo-bg-surface)",
      color: "var(--tpo-ink-secondary)",
      borderColor: "var(--tpo-border-strong)",
    },
  };

  return (
    <span
      style={{ ...styles[tone], borderRadius: "var(--tpo-radius-control)" }}
      className={`tpo-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.07em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function TpoLoader({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`} role="status" aria-live="polite">
      {label && (
        <div className="tpo-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-muted)] uppercase">
          {label}
        </div>
      )}
      <div
        style={{ borderColor: "var(--tpo-border-strong)", borderRadius: "var(--tpo-radius-plate)" }}
        className="tpo-recess relative h-2.5 w-full overflow-hidden border"
      >
        <div
          style={{ backgroundColor: "var(--tpo-hydro)" }}
          className="tpo-survey-sweep absolute inset-y-0 left-0 w-1/3"
        />
      </div>
    </div>
  );
}

export function TpoTabs<T extends string>({
  tabs,
  value,
  onChange,
  className = "",
}: {
  tabs: { id: T; label: string; meta?: string }[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--tpo-border-strong)",
        backgroundColor: "var(--tpo-bg-surface)",
        borderRadius: "var(--tpo-radius-plate)",
      }}
      className={`flex flex-wrap border p-1 gap-1 ${className}`}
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
              borderRadius: "var(--tpo-radius-control)",
              backgroundColor: active ? "var(--tpo-bg-elevated)" : "transparent",
              borderColor: active ? "var(--tpo-hydro)" : "transparent",
              color: active ? "var(--tpo-hydro-text)" : "var(--tpo-ink-secondary)",
            }}
            className="tpo-transition inline-flex min-h-[34px] cursor-pointer items-center gap-2 border-b-2 px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tpo-hydro)]"
          >
            <span>{tab.label}</span>
            {tab.meta && (
              <span className="tpo-mono text-[10px] text-[var(--tpo-ink-muted)]">{tab.meta}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TpoSwitch({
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
        <div className="text-sm font-semibold text-[var(--tpo-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--tpo-ink-muted)]">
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
          borderColor: checked ? "var(--tpo-hydro)" : "var(--tpo-border-strong)",
          backgroundColor: checked ? "var(--tpo-hydro)" : "var(--tpo-bg-recess)",
          borderRadius: "var(--tpo-radius-control)",
        }}
        className="tpo-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tpo-hydro)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--tpo-on-hydro)" : "var(--tpo-ink)",
            borderRadius: "1px",
          }}
          className={`tpo-transition block h-4 w-4 ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

export function TopographicCartographyPrimitivesDemo({ locale = "zh" }: { locale?: TopoLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"palette" | "controls" | "plates">("palette");
  const [coordInput, setCoordInput] = React.useState("46°32'18\"N 07°59'04\"E");
  const [showError, setShowError] = React.useState(false);
  const [showGraticule, setShowGraticule] = React.useState(true);
  const [loadingDemo, setLoadingDemo] = React.useState(false);

  const hypsometricBands = [
    {
      token: "--tpo-bg-lowland",
      elev: "0 – 600 m",
      zh: "鼠尾草谷地低地",
      en: "Sage Lowland Valley",
      bg: "var(--tpo-bg-lowland)",
    },
    {
      token: "--tpo-bg-surface",
      elev: "600 – 1,400 m",
      zh: "丘陵坡地底色",
      en: "Foothill Margin Band",
      bg: "var(--tpo-bg-surface)",
    },
    {
      token: "--tpo-bg",
      elev: "1,400 – 2,600 m",
      zh: "暖羊皮纸山脊",
      en: "Warm Parchment Ridge",
      bg: "var(--tpo-bg)",
    },
    {
      token: "--tpo-bg-alpine",
      elev: "2,600 – 3,800 m",
      zh: "冰川高山水系带",
      en: "Alpine Glacier Basin",
      bg: "var(--tpo-bg-alpine)",
    },
  ];

  const semanticAccents = [
    {
      name: isZh ? "高山水系蓝" : "Alpine Hydrography",
      token: "--tpo-hydro",
      bg: "var(--tpo-hydro)",
      fg: "var(--tpo-on-hydro)",
    },
    {
      name: isZh ? "计曲线棕褐" : "Index Contour Sepia",
      token: "--tpo-sepia",
      bg: "var(--tpo-sepia)",
      fg: "var(--tpo-on-sepia)",
    },
    {
      name: isZh ? "林地松针绿" : "Woodland Pine",
      token: "--tpo-pine",
      bg: "var(--tpo-pine)",
      fg: "var(--tpo-on-pine)",
    },
    {
      name: isZh ? "三角点朱红" : "Survey Beacon Red",
      token: "--tpo-beacon",
      bg: "var(--tpo-beacon)",
      fg: "var(--tpo-on-beacon)",
    },
  ];

  return (
    <div
      className={`tpo-root min-h-full w-full overflow-x-hidden ${showGraticule ? "tpo-graticule-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="tpo-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <TpoSurveyMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="tpo-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--tpo-sepia-text)] uppercase">
                {isZh
                  ? "TN-THEME-069 · 地形测绘原语实验室"
                  : "TN-THEME-069 · CARTOGRAPHIC PRIMITIVES LAB"}
              </div>
              <h1 className="tpo-serif text-2xl font-bold tracking-[-0.01em] sm:text-3xl">
                {isZh ? "等高线地形测绘系统" : "Topographic Cartography"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TpoBadge tone="hydro">RF 1:25,000</TpoBadge>
            <TpoBadge tone="pine">WCAG 2.1 AA</TpoBadge>
          </div>
        </header>

        <TpoTabs
          value={activeTab}
          onChange={setActiveTab}
          tabs={[
            {
              id: "palette",
              label: isZh ? "分层设色与字阶" : "Hypsometric Scale & Type",
              meta: "01",
            },
            {
              id: "controls",
              label: isZh ? "七态测绘控件" : "7-State Survey Controls",
              meta: "02",
            },
            {
              id: "plates",
              label: isZh ? "等高线图板与罗盘" : "Contour Plates & Compass",
              meta: "03",
            },
          ]}
        />

        {activeTab === "palette" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <TpoMapFrame
              sheetNo="HYPSOMETRIC SCALE · IMHOF 1965"
              coords="0M → 3,800M"
              title={isZh ? "高程分层设色阶梯" : "Hypsometric Altitude Tint Scale"}
              rulerTicks
              className="lg:col-span-7"
            >
              <div className="tpo-hypsometric-bar mb-4 h-5 w-full border border-[var(--tpo-border-strong)]" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {hypsometricBands.map((band) => (
                  <div
                    key={band.token}
                    style={{ backgroundColor: band.bg, borderColor: "var(--tpo-border-strong)" }}
                    className="border p-3"
                  >
                    <div className="tpo-mono flex items-center justify-between text-[10px] font-semibold text-[var(--tpo-ink-muted)]">
                      <span>{band.elev}</span>
                      <span>{band.token}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--tpo-ink)]">
                      {isZh ? band.zh : band.en}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {semanticAccents.map((acc) => (
                  <div
                    key={acc.token}
                    style={{ backgroundColor: acc.bg, color: acc.fg }}
                    className="border border-[var(--tpo-border-strong)] p-3"
                  >
                    <div className="text-xs font-semibold">{acc.name}</div>
                    <div className="tpo-mono mt-1 text-[10px] opacity-90">{acc.token}</div>
                  </div>
                ))}
              </div>
            </TpoMapFrame>

            <TpoMapFrame
              sheetNo="TYPOGRAPHY SPECIMEN"
              coords="SOURCE SERIF 4 · JETBRAINS MONO"
              title={isZh ? "雕版衬线与等宽坐标体系" : "Engraved Serif & Tabular Coordinates"}
              band="lowland"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="border-b border-[var(--tpo-border)] pb-3">
                  <div className="tpo-mono text-[10px] font-semibold text-[var(--tpo-sepia-text)]">
                    CARTOGRAPHIC SERIF · PEAK & RIVER NOMENCLATURE
                  </div>
                  <div className="tpo-serif mt-1 text-2xl font-bold text-[var(--tpo-ink)]">
                    {isZh ? "阿莱奇冰川主峰" : "Aletschhorn Massif"}
                  </div>
                  <div className="tpo-serif text-base italic text-[var(--tpo-hydro-text)]">
                    {isZh ? "罗讷河上游冰融水系 · 2,840 m" : "Upper Rhône Glacial Basin · 2,840 m"}
                  </div>
                </div>
                <div className="tpo-recess border border-[var(--tpo-border)] p-3">
                  <div className="tpo-mono space-y-1 text-xs text-[var(--tpo-ink)]">
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--tpo-ink-muted)]">DATUM</span>
                      <span>CH1903+ / WGS 84</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--tpo-ink-muted)]">TRIG POINT</span>
                      <span className="text-[var(--tpo-beacon-text)]">▲ 3,463.4 m</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--tpo-ink-muted)]">COORDINATE</span>
                      <span>46°32&apos;18&quot;N 07°59&apos;04&quot;E</span>
                    </div>
                  </div>
                </div>
                <TpoScaleBar scaleLabel="1:25,000" />
              </div>
            </TpoMapFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <TpoMapFrame
              sheetNo="ACTION MATRIX · 7 STATES"
              coords="FOCUS · DISABLED · LOADING"
              title={isZh ? "测绘按钮与徽章原语" : "Survey Actions & Metadata Stamps"}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <TpoButton variant="hydro">
                  <TpoIcon icon={Compass} size="sm" />
                  <span>{isZh ? "水系主操作" : "Hydro Primary"}</span>
                </TpoButton>
                <TpoButton variant="ink">{isZh ? "雕版墨色" : "Engraved Ink"}</TpoButton>
                <TpoButton variant="sepia">{isZh ? "计曲线棕" : "Index Sepia"}</TpoButton>
                <TpoButton variant="pine">{isZh ? "林地确认" : "Woodland Verify"}</TpoButton>
                <TpoButton variant="beacon">{isZh ? "三角点警示" : "Trig Alert"}</TpoButton>
                <TpoButton variant="sheet">{isZh ? "次级图面" : "Sheet Secondary"}</TpoButton>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--tpo-border)] pt-4">
                <TpoButton
                  variant="hydro"
                  size="sm"
                  loading={loadingDemo}
                  onClick={() => setLoadingDemo((v) => !v)}
                >
                  <span>
                    {loadingDemo
                      ? isZh
                        ? "等高线插值中..."
                        : "Interpolating..."
                      : isZh
                        ? "切换加载态"
                        : "Toggle Loading"}
                  </span>
                </TpoButton>
                <TpoButton variant="sheet" size="sm" disabled>
                  {isZh ? "锁定图幅 (Disabled)" : "Locked Sheet (Disabled)"}
                </TpoButton>
                <TpoBadge tone="hydro">{isZh ? "冰川水系" : "HYDRO"}</TpoBadge>
                <TpoBadge tone="sepia">CI 20M</TpoBadge>
                <TpoBadge tone="pine">{isZh ? "高程已校" : "VERIFIED"}</TpoBadge>
                <TpoBadge tone="beacon">▲ TRIG</TpoBadge>
              </div>

              <div className="mt-5">
                <TpoLoader
                  label={
                    isZh
                      ? "正在扫描 1:25,000 数字高程格网..."
                      : "CALIBRATING 1:25,000 ELEVATION GRID..."
                  }
                />
              </div>
            </TpoMapFrame>

            <TpoMapFrame
              sheetNo="INPUT & LAYER TOGGLES"
              coords="ARIA-INVALID · ROLE=ALERT"
              title={isZh ? "坐标录入与图层开关" : "Coordinate Entry & Layer Switches"}
              band="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <TpoInput
                  label={isZh ? "图幅中心经纬度" : "Quadrangle Center DMS"}
                  prefix="DMS"
                  value={coordInput}
                  onChange={(e) => setCoordInput(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "基准面超出 CH1903+ 测区边界，请核验北纬度数。"
                        : "Coordinate exceeds CH1903+ quadrangle bounds; verify latitude."
                      : undefined
                  }
                  hint={
                    isZh
                      ? "支持度分秒或十进制度，自动以等宽数字对齐。"
                      : "Accepts DMS or decimal degrees with tabular numeral alignment."
                  }
                />
                <TpoSwitch
                  checked={showError}
                  onChange={setShowError}
                  label={isZh ? "演示错误校验态" : "Simulate Validation Error"}
                  description={
                    isZh
                      ? "展示 aria-invalid 与 role=alert 三角点朱红警示。"
                      : "Demonstrates aria-invalid and beacon-red role=alert message."
                  }
                />
                <TpoSwitch
                  checked={showGraticule}
                  onChange={setShowGraticule}
                  label={isZh ? "显示经纬网格底纹" : "Show Lat/Lon Graticule Mesh"}
                  description={
                    isZh
                      ? "在羊皮纸或夜间测绘底面上叠加 48px 细经纬线。"
                      : "Overlays delicate 48px coordinate meridians across the sheet."
                  }
                />
              </div>
            </TpoMapFrame>
          </div>
        )}

        {activeTab === "plates" && (
          <TpoMapFrame
            sheetNo="ENGRAVED PLATES · 1.5PX STROKE"
            coords="6 CLEAN-ROOM SVG SPECIMENS"
            title={
              isZh ? "纯 SVG 地形图板、罗盘与雕版图标" : "Pure-SVG Contour Plates, Compass & Icons"
            }
            rulerTicks
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  { id: "alpine-massif", zh: "高海拔主峰等高线", en: "Alpine Massif" },
                  { id: "glacial-cirque", zh: "冰斗湖与冰碛脊", en: "Glacial Cirque" },
                  { id: "col-traverse", zh: "双峰鞍部穿越线", en: "Saddle Col Traverse" },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderColor: "var(--tpo-border)",
                    backgroundColor: "var(--tpo-bg-surface)",
                  }}
                  className="border p-3"
                >
                  <TpoContourPlate plate={item.id} className="h-36 w-full" />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="tpo-serif text-sm font-semibold text-[var(--tpo-ink)]">
                      {isZh ? item.zh : item.en}
                    </span>
                    <TpoBadge tone="sepia">20M</TpoBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--tpo-border)] pt-5">
              <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Mountain, name: "RELIEF" },
                  { icon: Waves, name: "HYDRO" },
                  { icon: Crosshair, name: "DATUM" },
                  { icon: Navigation, name: "AZIMUTH" },
                  { icon: MapIcon, name: "QUAD" },
                  { icon: Ruler, name: "SCALE" },
                  { icon: Layers, name: "STRATA" },
                  { icon: Compass, name: "NORTH" },
                ].map((it) => (
                  <div
                    key={it.name}
                    style={{
                      borderColor: "var(--tpo-border)",
                      backgroundColor: "var(--tpo-bg-surface)",
                    }}
                    className="flex items-center gap-2 border p-2"
                  >
                    <TpoIcon icon={it.icon} size="md" />
                    <span className="tpo-mono text-[10px] font-semibold text-[var(--tpo-ink-secondary)]">
                      {it.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 border border-[var(--tpo-border)] bg-[var(--tpo-bg-surface)] px-4 py-2.5">
                <TpoCompassRose declination={3.4} size={64} />
                <div className="tpo-mono text-[10.5px] leading-relaxed text-[var(--tpo-ink-secondary)]">
                  <div className="font-semibold text-[var(--tpo-ink)]">MAG +3.4° E</div>
                  <div className="text-[var(--tpo-ink-muted)]">ANNUAL +0.08°</div>
                </div>
              </div>
            </div>
          </TpoMapFrame>
        )}
      </div>
    </div>
  );
}

export default TopographicCartographyPrimitivesDemo;
