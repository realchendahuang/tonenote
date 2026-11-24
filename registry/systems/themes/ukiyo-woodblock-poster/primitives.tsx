import { BookOpen, Brush, Compass, Feather, Frame, Layers, ScrollText, Stamp } from "lucide-react";
import * as React from "react";

type UkyLocale = "zh" | "en";

export type UkyPrintId =
  | "sumida-bridge-rain"
  | "red-maple-pagoda"
  | "carp-waterfall-banner"
  | "moon-pine-harbor"
  | "lantern-street-kabuki"
  | "crane-cloud-triptych";

export type UkyBandTone = "washi" | "surface" | "band" | "prussian" | "vermilion";
export type UkyIconSize = "xs" | "sm" | "md" | "lg";

const UKY_ICON_SPEC: Record<UkyIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.7 },
  lg: { px: 22, stroke: 1.65 },
};

/**
 * Clean-room Asakusa Nishiki-e Hanmoto (ANH-1856) publisher mon seal.
 */
export function UkyHanmotoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--uky-vermilion)"
        stroke="var(--uky-border-strong)"
        strokeWidth="2"
      />
      <rect
        x="4.5"
        y="4.5"
        width="31"
        height="31"
        fill="none"
        stroke="var(--uky-on-vermilion)"
        strokeWidth="1.5"
      />
      <path d="M9 26 Q20 15 31 26" stroke="var(--uky-on-vermilion)" strokeWidth="2.4" fill="none" />
      <circle cx="20" cy="14" r="4.5" fill="var(--uky-on-vermilion)" />
      <line x1="11" y1="30" x2="29" y2="30" stroke="var(--uky-on-vermilion)" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Carved 1.75px sumi keyblock icon wrapper over lucide-react.
 */
export function UkyIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: UkyIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = UKY_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic Edo vertical red cartouche title seal (tanzaku / shikishi).
 */
export function UkyCartoucheSeal({
  title,
  subtitle,
  className = "",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--uky-vermilion)",
        color: "var(--uky-on-vermilion)",
        borderColor: "var(--uky-border-strong)",
        boxShadow: "var(--uky-shadow-seal)",
      }}
      className={`inline-flex shrink-0 flex-col items-center gap-1.5 border-2 p-1.5 ${className}`}
    >
      <div
        style={{ borderColor: "var(--uky-on-vermilion)" }}
        className="flex flex-col items-center gap-1.5 border px-1.5 py-2"
      >
        <span className="uky-display uky-vertical-seal text-xs leading-none font-extrabold tracking-[0.16em]">
          {title}
        </span>
        {subtitle && (
          <span className="uky-mono border-t border-current pt-1 text-[8.5px] leading-none font-bold tracking-[0.06em] uppercase">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Polychrome nishiki-e kento L-notch registration bar with 4 woodblock pigments.
 */
export function UkyKentoBar({
  blockSpec = "12-BLOCK · OBAN 39×26 CM",
  editionCode = "ANH-1856",
  className = "",
}: {
  blockSpec?: string;
  editionCode?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--uky-bg-surface)",
        borderColor: "var(--uky-border-strong)",
      }}
      className={`flex flex-wrap items-center justify-between gap-2 rounded-[var(--uky-radius-control)] border-2 px-3 py-2 ${className}`}
    >
      <div className="flex items-center gap-2">
        <div
          style={{ borderColor: "var(--uky-border-strong)" }}
          className="flex h-3.5 w-20 overflow-hidden border"
        >
          <span className="flex-1 bg-[var(--uky-prussian)]" />
          <span className="flex-1 bg-[var(--uky-vermilion)]" />
          <span className="flex-1 bg-[var(--uky-pine)]" />
          <span className="flex-1 bg-[var(--uky-ochre)]" />
        </div>
        <span className="uky-mono text-[10px] font-bold tracking-[0.08em] text-[var(--uky-ink)]">
          {blockSpec}
        </span>
      </div>
      <div className="uky-mono flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[var(--uky-prussian-text)]">
        <UkyIcon icon={Stamp} size="xs" />
        <span>{editionCode}</span>
      </div>
    </div>
  );
}

/**
 * Six clean-room Edo polychrome pure-SVG woodblock posters with live multi-block overprint
 * toggles (Sumi Keyblock, Prussian Blue, Persimmon Vermilion, Bokashi Sky) & cartouche seal.
 */
export function UkyWoodblockPrint({
  print = "sumida-bridge-rain",
  showKeyblock = true,
  showPrussian = true,
  showVermilion = true,
  showBokashi = true,
  cartoucheTitle,
  className = "h-64 w-full",
}: {
  print?: UkyPrintId;
  showKeyblock?: boolean;
  showPrussian?: boolean;
  showVermilion?: boolean;
  showBokashi?: boolean;
  cartoucheTitle?: string;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const skyGrad = `uky-sky-${uid}`;
  const waterGrad = `uky-water-${uid}`;
  const keyStroke = showKeyblock ? "var(--uky-ink)" : "transparent";

  return (
    <div
      style={{
        backgroundColor: "var(--uky-bg-elevated)",
        borderColor: "var(--uky-border-strong)",
      }}
      className={`relative overflow-hidden rounded-[var(--uky-radius-sheet)] border-2 ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Edo polychrome nishiki-e woodblock print: ${print}`}
      >
        <defs>
          <linearGradient id={skyGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--uky-prussian)" stopOpacity="0.88" />
            <stop offset="55%" stopColor="var(--uky-prussian)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--uky-bg-elevated)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={waterGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--uky-prussian)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--uky-prussian-hover)" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Aged Mulberry Washi Sheet Base */}
        <rect x="0" y="0" width="320" height="220" fill="var(--uky-bg)" />

        {/* Bokashi Graded Sky Horizon Band */}
        {showBokashi && <rect x="0" y="0" width="320" height="96" fill={`url(#${skyGrad})`} />}

        {print === "sumida-bridge-rain" && (
          <g>
            {/* Distant Pine Bank */}
            <path
              d="M0 132 L72 110 L146 126 L224 106 L320 124 L320 220 L0 220 Z"
              fill="var(--uky-pine)"
            />
            {/* Prussian Blue Sumida River */}
            {showPrussian && (
              <path
                d="M0 140 Q80 132 160 140 T320 138 L320 220 L0 220 Z"
                fill={`url(#${waterGrad})`}
              />
            )}
            {/* Arched Edo Timber Bridge */}
            <path
              d="M-6 174 Q160 116 326 174 L326 188 Q160 132 -6 188 Z"
              fill={showVermilion ? "var(--uky-vermilion)" : "var(--uky-ochre)"}
              stroke={keyStroke}
              strokeWidth="2.5"
            />
            {/* Bridge Pilings */}
            {[56, 118, 202, 264].map((x) => (
              <rect
                key={x}
                x={x}
                y="156"
                width="9"
                height="64"
                fill="var(--uky-ochre)"
                stroke={keyStroke}
                strokeWidth="2"
              />
            ))}
            {/* Hiroshige Slanted Evening Rain Lines */}
            {showKeyblock &&
              Array.from({ length: 14 }, (_, i) => (
                <line
                  key={i}
                  x1={i * 26 - 10}
                  y1="0"
                  x2={i * 26 + 38}
                  y2="220"
                  stroke="var(--uky-ink)"
                  strokeWidth="1.1"
                  opacity="0.45"
                />
              ))}
          </g>
        )}

        {print === "red-maple-pagoda" && (
          <g>
            {/* Persimmon Sun Disc */}
            {showVermilion && <circle cx="88" cy="76" r="30" fill="var(--uky-vermilion)" />}
            {/* Distant Prussian Hills */}
            {showPrussian && (
              <path
                d="M0 170 Q94 120 184 156 T320 144 L320 220 L0 220 Z"
                fill={`url(#${waterGrad})`}
              />
            )}
            {/* Five-Tiered Temple Pagoda Silhouette */}
            {[0, 1, 2, 3].map((tier) => {
              const y = 160 - tier * 24;
              const half = 44 - tier * 7;
              return (
                <polygon
                  key={tier}
                  points={`${188 - half},${y} ${188 + half},${y} ${188 + half - 10},${y - 14} ${188 - half + 10},${y - 14}`}
                  fill={showVermilion ? "var(--uky-vermilion)" : "var(--uky-ink)"}
                  stroke={keyStroke}
                  strokeWidth="2"
                />
              );
            })}
            <line x1="188" y1="36" x2="188" y2="74" stroke={keyStroke} strokeWidth="3" />
            {/* Foreground Autumn Maple Branch */}
            <path d="M0 44 Q64 56 106 88" stroke={keyStroke} strokeWidth="3.5" />
            {showVermilion && (
              <g fill="var(--uky-vermilion)">
                <circle cx="48" cy="54" r="10" />
                <circle cx="76" cy="68" r="12" />
                <circle cx="102" cy="86" r="9" />
              </g>
            )}
          </g>
        )}

        {print === "carp-waterfall-banner" && (
          <g>
            {/* Vertical Prussian Waterfall Ribbons */}
            {showPrussian && (
              <g>
                <rect x="96" y="0" width="128" height="220" fill={`url(#${waterGrad})`} />
                {[118, 144, 174, 200].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="220"
                    stroke="var(--uky-bg)"
                    strokeWidth="2.4"
                    strokeDasharray="16 8"
                  />
                ))}
              </g>
            )}
            {/* Ascending Kuniyoshi Persimmon Carp */}
            <path
              d="M116 168 C134 120, 174 86, 206 54 C216 86, 198 134, 152 174 Z"
              fill={showVermilion ? "var(--uky-vermilion)" : "var(--uky-ochre)"}
              stroke={keyStroke}
              strokeWidth="2.8"
            />
            <polygon
              points="118,166 94,194 128,186 146,204 152,172"
              fill={showVermilion ? "var(--uky-vermilion)" : "var(--uky-ochre)"}
              stroke={keyStroke}
              strokeWidth="2.4"
            />
            <circle
              cx="188"
              cy="84"
              r="4"
              fill="var(--uky-bg)"
              stroke={keyStroke}
              strokeWidth="1.5"
            />
          </g>
        )}

        {print === "moon-pine-harbor" && (
          <g>
            {/* Full Mulberry Harvest Moon */}
            <circle
              cx="116"
              cy="66"
              r="28"
              fill="var(--uky-bg-elevated)"
              stroke={showVermilion ? "var(--uky-vermilion)" : keyStroke}
              strokeWidth="2.4"
            />
            {/* Prussian Harbor Sea */}
            {showPrussian && (
              <rect x="0" y="138" width="320" height="82" fill={`url(#${waterGrad})`} />
            )}
            {/* Wooden Sailboat */}
            <polygon
              points="130,152 178,152 168,168 140,168"
              fill="var(--uky-ochre)"
              stroke={keyStroke}
              strokeWidth="2"
            />
            <polygon
              points="154,96 154,148 184,148"
              fill={showVermilion ? "var(--uky-vermilion)" : "var(--uky-bg-elevated)"}
              stroke={keyStroke}
              strokeWidth="2"
            />
            {/* Pine Boughs Framing Left Cliff */}
            <path
              d="M0 116 Q56 104 98 122 L0 160 Z"
              fill="var(--uky-pine)"
              stroke={keyStroke}
              strokeWidth="2"
            />
          </g>
        )}

        {print === "lantern-street-kabuki" && (
          <g>
            {/* Edo Theatre Street Facades */}
            {showPrussian && (
              <rect x="0" y="126" width="320" height="94" fill={`url(#${waterGrad})`} />
            )}
            <line x1="0" y1="68" x2="320" y2="68" stroke={keyStroke} strokeWidth="3" />
            {/* Hanging Persimmon Paper Lanterns */}
            {[64, 128, 192, 256].map((cx, idx) => (
              <g key={cx}>
                <line x1={cx} y1="68" x2={cx} y2="86" stroke={keyStroke} strokeWidth="2" />
                <ellipse
                  cx={cx}
                  cy="110"
                  rx="20"
                  ry="26"
                  fill={
                    idx % 2 === 0 && showVermilion ? "var(--uky-vermilion)" : "var(--uky-ochre)"
                  }
                  stroke={keyStroke}
                  strokeWidth="2.4"
                />
                <line
                  x1={cx - 17}
                  y1="102"
                  x2={cx + 17}
                  y2="102"
                  stroke={keyStroke}
                  strokeWidth="1.2"
                />
                <line
                  x1={cx - 17}
                  y1="118"
                  x2={cx + 17}
                  y2="118"
                  stroke={keyStroke}
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </g>
        )}

        {print === "crane-cloud-triptych" && (
          <g>
            {/* Vermilion Dawn Sun */}
            {showVermilion && <circle cx="160" cy="110" r="46" fill="var(--uky-vermilion)" />}
            {/* Stylized Edo Cloud Bands */}
            {showPrussian && (
              <g fill="var(--uky-prussian)">
                <rect x="0" y="152" width="136" height="20" rx="10" />
                <rect x="184" y="168" width="136" height="20" rx="10" />
              </g>
            )}
            {/* Geometric Flying Cranes */}
            {[
              { x: 94, y: 82 },
              { x: 184, y: 66 },
              { x: 152, y: 128 },
            ].map((c, idx) => (
              <g key={idx} transform={`translate(${c.x}, ${c.y})`}>
                <path
                  d="M-28 8 Q-8 -16 0 0 Q10 -18 30 6 Q10 2 0 10 Q-12 2 -28 8 Z"
                  fill="var(--uky-bg-elevated)"
                  stroke={keyStroke}
                  strokeWidth="2"
                />
                <circle cx="0" cy="-2" r="2.8" fill="var(--uky-vermilion)" />
              </g>
            ))}
          </g>
        )}

        {/* Inner Carved Sumi Keyblock Print Margin Frame */}
        <rect
          x="8"
          y="8"
          width="304"
          height="204"
          fill="none"
          stroke={keyStroke}
          strokeWidth="2.5"
        />
      </svg>

      {/* Authentic Corner Vertical Red Cartouche Title Seal */}
      {cartoucheTitle && (
        <div className="absolute top-3 right-3">
          <UkyCartoucheSeal title={cartoucheTitle} />
        </div>
      )}
    </div>
  );
}

/**
 * Mounted Edo oban woodblock sheet container with 2px sumi keyline & bokashi/pigment header.
 */
export function UkySheetFrame({
  code,
  blocks,
  title,
  band = "band",
  children,
  className = "",
}: {
  code?: string;
  blocks?: string;
  title?: string;
  band?: UkyBandTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<UkyBandTone, { bg: string; fg: string; sub: string }> = {
    washi: {
      bg: "var(--uky-bg-elevated)",
      fg: "var(--uky-ink)",
      sub: "var(--uky-prussian-text)",
    },
    surface: {
      bg: "var(--uky-bg-surface)",
      fg: "var(--uky-ink)",
      sub: "var(--uky-prussian-text)",
    },
    band: {
      bg: "var(--uky-bg-band)",
      fg: "var(--uky-ink)",
      sub: "var(--uky-prussian-text)",
    },
    prussian: {
      bg: "var(--uky-prussian)",
      fg: "var(--uky-on-prussian)",
      sub: "var(--uky-on-prussian)",
    },
    vermilion: {
      bg: "var(--uky-vermilion)",
      fg: "var(--uky-on-vermilion)",
      sub: "var(--uky-on-vermilion)",
    },
  };
  const tone = styles[band];

  return (
    <section className={`uky-sheet-frame min-w-0 overflow-hidden ${className}`}>
      {(code || title || blocks) && (
        <div
          style={{
            backgroundColor: tone.bg,
            color: tone.fg,
            borderColor: "var(--uky-border-strong)",
          }}
          className="border-b-2 px-4 py-3 sm:px-5"
        >
          {(code || blocks) && (
            <div className="uky-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] uppercase">
              <span style={{ color: tone.sub }}>{code}</span>
              <span style={{ color: tone.fg }}>{blocks}</span>
            </div>
          )}
          {title && (
            <h2 className="uky-display mt-1 text-lg leading-tight font-extrabold sm:text-xl">
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export interface UkyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "prussian" | "vermilion" | "pine" | "ochre" | "ink" | "washi" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Carved woodblock press button with stamp-collapse press feedback and loading state.
 */
export function UkyButton({
  variant = "prussian",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: UkyButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    NonNullable<UkyButtonProps["variant"]>,
    { bg: string; hoverBg: string; fg: string; border: string; shadow: string }
  > = {
    prussian: {
      bg: "var(--uky-prussian)",
      hoverBg: "var(--uky-prussian-hover)",
      fg: "var(--uky-on-prussian)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    vermilion: {
      bg: "var(--uky-vermilion)",
      hoverBg: "var(--uky-vermilion-hover)",
      fg: "var(--uky-on-vermilion)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    pine: {
      bg: "var(--uky-pine)",
      hoverBg: "var(--uky-pine-hover)",
      fg: "var(--uky-on-pine)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    ochre: {
      bg: "var(--uky-ochre)",
      hoverBg: "var(--uky-ochre-hover)",
      fg: "var(--uky-on-ochre)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    ink: {
      bg: "var(--uky-ink)",
      hoverBg: "var(--uky-ink-secondary)",
      fg: "var(--uky-on-ink)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    washi: {
      bg: "var(--uky-bg-elevated)",
      hoverBg: "var(--uky-bg-surface)",
      fg: "var(--uky-ink)",
      border: "var(--uky-border-strong)",
      shadow: "var(--uky-shadow-seal)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--uky-bg-surface)",
      fg: "var(--uky-ink)",
      border: "var(--uky-border)",
      shadow: "none",
    },
  };

  const sizes: Record<NonNullable<UkyButtonProps["size"]>, string> = {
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
        backgroundColor: hovered && !isDisabled ? tone.hoverBg : tone.bg,
        color: tone.fg,
        borderColor: tone.border,
        boxShadow: isDisabled ? "none" : tone.shadow,
      }}
      className={`uky-transition inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--uky-radius-control)] border-2 font-bold tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uky-prussian)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 ${sizes[size]} ${className}`}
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

export interface UkyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Mulberry washi form input with Persimmon Vermilion accessible role="alert" validation.
 */
export function UkyInput({ id, label, hint, error, className = "", ...rest }: UkyInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="uky-mono block text-[11px] font-bold tracking-[0.1em] text-[var(--uky-ink)] uppercase"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--uky-bg-elevated)",
          color: "var(--uky-ink)",
          borderColor: error ? "var(--uky-vermilion)" : "var(--uky-border-strong)",
        }}
        className="uky-transition min-h-10 w-full rounded-[var(--uky-radius-control)] border-2 px-3 py-2 text-sm font-medium placeholder:text-[var(--uky-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uky-prussian)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="uky-mono text-[11px] font-bold text-[var(--uky-vermilion-text)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--uky-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Edo pigment seal badge calibrated >= 4.77:1 WCAG AA across Light and Dark polarity.
 */
export function UkyBadge({
  tone = "prussian",
  children,
  className = "",
}: {
  tone?: "prussian" | "vermilion" | "pine" | "ochre" | "ink" | "surface";
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<NonNullable<typeof tone>, { bg: string; fg: string; border: string }> = {
    prussian: {
      bg: "var(--uky-prussian-soft)",
      fg: "var(--uky-prussian-text)",
      border: "var(--uky-prussian)",
    },
    vermilion: {
      bg: "var(--uky-vermilion-soft)",
      fg: "var(--uky-vermilion-text)",
      border: "var(--uky-vermilion)",
    },
    pine: {
      bg: "var(--uky-pine-soft)",
      fg: "var(--uky-pine-text)",
      border: "var(--uky-pine)",
    },
    ochre: {
      bg: "var(--uky-ochre-soft)",
      fg: "var(--uky-ochre-text)",
      border: "var(--uky-ochre)",
    },
    ink: {
      bg: "var(--uky-ink)",
      fg: "var(--uky-on-ink)",
      border: "var(--uky-border-strong)",
    },
    surface: {
      bg: "var(--uky-bg-surface)",
      fg: "var(--uky-ink)",
      border: "var(--uky-border-strong)",
    },
  };
  const c = map[tone];
  return (
    <span
      style={{ backgroundColor: c.bg, color: c.fg, borderColor: c.border }}
      className={`uky-mono inline-flex items-center gap-1 rounded-[var(--uky-radius-control)] border-2 px-2 py-0.5 text-[10px] leading-tight font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Hand-rubbed baren woodblock proof loader bar.
 */
export function UkyLoader({
  label = "RUBBING BAREN PROOF...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`space-y-1.5 ${className}`}>
      <div className="uky-mono flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[var(--uky-ink-muted)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--uky-prussian-text)]">ANH-1856</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--uky-bg-recess)",
          borderColor: "var(--uky-border-strong)",
        }}
        className="relative h-3 w-full overflow-hidden border-2"
      >
        <div
          style={{ backgroundColor: "var(--uky-vermilion)" }}
          className="uky-baren-pass absolute inset-y-0 left-0 w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Woodblock publisher tab bar locking active tabs into Prussian Berlin Blue.
 */
export function UkyTabs<T extends string>({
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
        backgroundColor: "var(--uky-bg-surface)",
        borderColor: "var(--uky-border-strong)",
      }}
      className={`inline-flex max-w-full flex-wrap rounded-[var(--uky-radius-control)] border-2 p-1 ${className}`}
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
              backgroundColor: active ? "var(--uky-prussian)" : "transparent",
              color: active ? "var(--uky-on-prussian)" : "var(--uky-ink)",
            }}
            className="uky-mono uky-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uky-prussian)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  backgroundColor: active ? "var(--uky-vermilion)" : "var(--uky-bg-elevated)",
                  color: active ? "var(--uky-on-vermilion)" : "var(--uky-ink)",
                }}
                className="px-1.5 py-0.5 text-[9.5px] leading-none"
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
 * Tactile woodblock registration switch with Prussian Blue active state.
 */
export function UkySwitch({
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
        <div className="text-sm font-bold text-[var(--uky-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--uky-ink-muted)]">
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
          backgroundColor: checked ? "var(--uky-prussian)" : "var(--uky-bg-recess)",
          borderColor: "var(--uky-border-strong)",
        }}
        className="uky-transition relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-[var(--uky-radius-control)] border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uky-prussian)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--uky-on-prussian)" : "var(--uky-ink)",
          }}
          className={`uky-transition block h-5 w-5 ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

/**
 * Interactive Ukiyo Woodblock Poster Primitives Lab default export.
 */
export function UkiyoWoodblockPosterPrimitivesDemo({ locale = "zh" }: { locale?: UkyLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"pigments" | "controls" | "prints">("pigments");
  const [editionInput, setEditionInput] = React.useState("ANH56-01");
  const [showError, setShowError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [bokashiSky, setBokashiSky] = React.useState(true);
  const [showBokashiInPrint, setShowBokashiInPrint] = React.useState(true);

  const pigments = [
    {
      name: isZh ? "古楮和纸 / 江户夜漆" : "Mulberry Washi / Lacquer",
      token: "--uky-bg",
      bg: "var(--uky-bg)",
      fg: "var(--uky-ink)",
    },
    {
      name: isZh ? "柏林普鲁士蓝 (Bero-ai)" : "Prussian Berlin Blue",
      token: "--uky-prussian",
      bg: "var(--uky-prussian)",
      fg: "var(--uky-on-prussian)",
    },
    {
      name: isZh ? "柿朱红 (Shu-iro)" : "Persimmon Vermilion",
      token: "--uky-vermilion",
      bg: "var(--uky-vermilion)",
      fg: "var(--uky-on-vermilion)",
    },
    {
      name: isZh ? "松叶绿青 (Rokusho)" : "Botanical Pine",
      token: "--uky-pine",
      bg: "var(--uky-pine)",
      fg: "var(--uky-on-pine)",
    },
    {
      name: isZh ? "黄檗赭金 (Ki-hada)" : "Ki-hada Ochre",
      token: "--uky-ochre",
      bg: "var(--uky-ochre)",
      fg: "var(--uky-on-ochre)",
    },
    {
      name: isZh ? "雕版松烟墨" : "Carved Sumi Keyblock",
      token: "--uky-ink",
      bg: "var(--uky-ink)",
      fg: "var(--uky-on-ink)",
    },
  ];

  return (
    <div
      className={`uky-root min-h-full w-full overflow-x-hidden ${bokashiSky ? "uky-bokashi-sky" : "uky-washi-grain"}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="uky-sheet-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <UkyHanmotoMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="uky-mono text-[10px] font-bold tracking-[0.14em] text-[var(--uky-prussian-text)] uppercase">
                TN-THEME-094 · UKIYO WOODBLOCK POSTER PRIMITIVES
              </div>
              <h1 className="uky-display text-lg font-extrabold text-[var(--uky-ink)] sm:text-2xl">
                {isZh ? "浮世锦绘木刻原语实验室" : "Ukiyo Woodblock Primitives Lab"}
              </h1>
            </div>
          </div>
          <UkyTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "pigments", label: isZh ? "纸墨与晕染" : "Washi & Bokashi", count: 6 },
              { id: "controls", label: isZh ? "七态控件" : "7-State Controls", count: 7 },
              { id: "prints", label: isZh ? "江户锦绘" : "Nishiki-e Prints", count: 6 },
            ]}
          />
        </header>

        {activeTab === "pigments" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <UkySheetFrame
              code="NISHIKI-E PIGMENTS · WCAG AA+"
              blocks="14.19:1 LIGHT · 14.67:1 DARK"
              title={
                isZh ? "古楮和纸与江户木刻四主色版" : "Aged Mulberry Washi & Edo Woodblock Pigments"
              }
              band="band"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pigments.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--uky-border-strong)",
                    }}
                    className="rounded-[var(--uky-radius-control)] border-2 p-3.5"
                  >
                    <div className="uky-mono text-[10px] font-bold tracking-[0.1em] uppercase">
                      {sw.token}
                    </div>
                    <div className="uky-display mt-1 text-sm font-extrabold">{sw.name}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <UkyKentoBar
                  blockSpec="12-BLOCK · OBAN 39×26 CM"
                  editionCode={isZh ? "全配对 >= 4.77:1 AA" : "ALL PAIRS >= 4.77:1 AA"}
                />
              </div>
            </UkySheetFrame>

            <UkySheetFrame
              code="CARTOUCHE SEAL & BOKASHI"
              blocks="VERTICAL-RL · PURE CSS"
              title={
                isZh ? "竖排朱红题签框与晕染天际色带" : "Vertical Cartouche Seal & Bokashi Bands"
              }
              band="surface"
              className="lg:col-span-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1 space-y-3">
                  {[
                    { cls: "uky-bokashi-sky", label: ".uky-bokashi-sky" },
                    { cls: "uky-bokashi-dawn", label: ".uky-bokashi-dawn" },
                    { cls: "uky-washi-grain", label: ".uky-washi-grain" },
                  ].map((w) => (
                    <div
                      key={w.cls}
                      style={{ borderColor: "var(--uky-border-strong)" }}
                      className={`flex h-14 items-center justify-between border-2 px-3 ${w.cls}`}
                    >
                      <span
                        style={{
                          backgroundColor: "var(--uky-bg-elevated)",
                          borderColor: "var(--uky-border-strong)",
                        }}
                        className="uky-mono border px-2 py-0.5 text-[10px] font-bold text-[var(--uky-ink)]"
                      >
                        {w.label}
                      </span>
                      <UkyBadge tone="prussian">CSS</UkyBadge>
                    </div>
                  ))}
                </div>
                <UkyCartoucheSeal title={isZh ? "名所江户百景" : "EDO OBAN"} subtitle="1856" />
              </div>
            </UkySheetFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <UkySheetFrame
              code="INTERACTION · 130MS STAMP"
              blocks="7-STATE CONTROLS"
              title={isZh ? "版画套印按钮与朱印徽章" : "Woodblock Stamp Buttons & Seal Badges"}
              band="surface"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <UkyButton variant="prussian" onClick={() => setShowBokashiInPrint((v) => !v)}>
                  <UkyIcon icon={Brush} size="xs" />
                  <span>{isZh ? "柏林普鲁士蓝" : "Prussian Blue"}</span>
                </UkyButton>
                <UkyButton variant="vermilion" onClick={() => setShowError((v) => !v)}>
                  <span>{isZh ? "切换柿朱报错" : "Toggle Alert"}</span>
                </UkyButton>
                <UkyButton variant="pine">{isZh ? "松叶绿青" : "Botanical Pine"}</UkyButton>
                <UkyButton variant="ochre">{isZh ? "黄檗赭金" : "Ki-hada Ochre"}</UkyButton>
                <UkyButton variant="ink">{isZh ? "松烟主墨" : "Sumi Keyblock"}</UkyButton>
                <UkyButton
                  variant="washi"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  <span>{isZh ? "马连拓印中" : "Toggle Baren"}</span>
                </UkyButton>
                <UkyButton variant="washi" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </UkyButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-[var(--uky-border-strong)] pt-4">
                <UkyBadge tone="prussian">BERO-AI</UkyBadge>
                <UkyBadge tone="vermilion">CARTOUCHE</UkyBadge>
                <UkyBadge tone="pine">1ST STATE</UkyBadge>
                <UkyBadge tone="ochre">KOZO WASHI</UkyBadge>
                <UkyBadge tone="ink">12-BLOCK</UkyBadge>
                <UkyBadge tone="surface">OBAN</UkyBadge>
              </div>

              <div className="mt-5">
                <UkyLoader
                  label={
                    isZh ? "正在以马连手工拭印套色版..." : "RUBBING MULTI-BLOCK BAREN PROOF..."
                  }
                />
              </div>
            </UkySheetFrame>

            <UkySheetFrame
              code="HANMOTO INPUT & SWITCHES"
              blocks="ROLE=ALERT"
              title={isZh ? "版元堂编号录入与晕染开关" : "Publisher Input & Bokashi Switches"}
              band="band"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <UkyInput
                  label={isZh ? "版元堂印鉴编号" : "Hanmoto Registry Code"}
                  value={editionInput}
                  onChange={(e) => setEditionInput(e.target.value)}
                  hint={
                    isZh
                      ? "点击“切换柿朱报错”预览无障碍告警文案。"
                      : "Click Toggle Alert to inspect Persimmon Vermilion validation."
                  }
                  error={
                    showError
                      ? isZh
                        ? "印鉴校核未通过：编号须以 ANH56- 开头。"
                        : "Guild check failed: registry code must start with ANH56-."
                      : undefined
                  }
                />
                <div className="space-y-3 border-t-2 border-[var(--uky-border-strong)] pt-4">
                  <UkySwitch
                    checked={bokashiSky}
                    onChange={setBokashiSky}
                    label={isZh ? "外框普鲁士蓝晕染天际带" : "Outer Bokashi Horizon Wash"}
                    description={
                      isZh
                        ? "在古楮和纸与夜漆画布上下缘施加拭擦晕染渐变。"
                        : "Apply graded Prussian blue and persimmon bokashi bands along canvas edges."
                    }
                  />
                  <UkySwitch
                    checked={showBokashiInPrint}
                    onChange={setShowBokashiInPrint}
                    label={isZh ? "版画天空晕染色版" : "Print Sky Bokashi Block"}
                    description={
                      isZh
                        ? "控制六幅纯 SVG 江户锦绘顶部的普鲁士蓝渐变天色。"
                        : "Toggle top Prussian blue sky gradation across the six SVG prints."
                    }
                  />
                </div>
              </div>
            </UkySheetFrame>
          </div>
        )}

        {activeTab === "prints" && (
          <UkySheetFrame
            code="6 EDO NISHIKI-E POSTERS · 1.75PX SUMI"
            blocks="MULTI-BLOCK PURE SVG"
            title={
              isZh
                ? "纯 SVG 江户锦绘大判版画与图标"
                : "Pure-SVG Edo Woodblock Prints & 1.75px Icons"
            }
            band="prussian"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "sumida-bridge-rain",
                    zh: "隅田川骤雨桥",
                    en: "Sumida Rain Bridge",
                    seal: "隅田夕立",
                  },
                  {
                    id: "red-maple-pagoda",
                    zh: "红叶五重塔",
                    en: "Maple Pagoda",
                    seal: "红叶古塔",
                  },
                  {
                    id: "carp-waterfall-banner",
                    zh: "跃鲤飞瀑锦旗",
                    en: "Carp Waterfall",
                    seal: "跃鲤登龙",
                  },
                  {
                    id: "moon-pine-harbor",
                    zh: "月夜松帆港",
                    en: "Moonlit Pine Harbor",
                    seal: "松月渔舟",
                  },
                  {
                    id: "lantern-street-kabuki",
                    zh: "芝居灯笼街",
                    en: "Kabuki Lantern Row",
                    seal: "浅草夜灯",
                  },
                  {
                    id: "crane-cloud-triptych",
                    zh: "瑞鹤朝云三联",
                    en: "Crane Dawn Triptych",
                    seal: "瑞鹤朝云",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--uky-bg-surface)",
                    borderColor: "var(--uky-border-strong)",
                  }}
                  className="rounded-[var(--uky-radius-control)] border-2 p-3"
                >
                  <UkyWoodblockPrint
                    print={item.id}
                    showBokashi={showBokashiInPrint}
                    cartoucheTitle={item.seal}
                    className="h-44 w-full"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="uky-display text-sm font-extrabold text-[var(--uky-ink)]">
                      {isZh ? item.zh : item.en}
                    </span>
                    <UkyBadge tone="vermilion">OBAN</UkyBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--uky-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: Stamp, name: "HANKO SEAL" },
                { icon: Brush, name: "BOKASHI" },
                { icon: Layers, name: "12-BLOCK" },
                { icon: Frame, name: "OBAN SHEET" },
                { icon: ScrollText, name: "CARTOUCHE" },
                { icon: BookOpen, name: "HANMOTO" },
                { icon: Feather, name: "KOZO WASHI" },
                { icon: Compass, name: "KENTO MARK" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    backgroundColor: "var(--uky-bg-surface)",
                    borderColor: "var(--uky-border-strong)",
                  }}
                  className="flex items-center gap-2 rounded-[var(--uky-radius-control)] border-2 p-2.5"
                >
                  <UkyIcon icon={it.icon} size="md" />
                  <span className="uky-mono text-[10px] font-bold text-[var(--uky-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </UkySheetFrame>
        )}
      </div>
    </div>
  );
}

export default UkiyoWoodblockPosterPrimitivesDemo;
