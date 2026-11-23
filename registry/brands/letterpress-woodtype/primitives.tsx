import {
  AlignCenter,
  BookOpen,
  Grid2x2,
  Layers,
  Printer,
  Ruler,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";

type LetterpressLocale = "zh" | "en";

export type LtpPlateId =
  | "broadside-poster"
  | "woodtype-case"
  | "colophon-seal"
  | "platen-press"
  | "ornament-fleuron"
  | "point-scale-gauge";

export type LtpBandTone = "rag" | "surface" | "wood" | "deboss";
export type LtpIconSize = "xs" | "sm" | "md" | "lg";

const LTP_ICON_SPEC: Record<LtpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

/**
 * Clean-room Aldwych Woodtype & Broadside Foundry (AWB-1884) colophon emblem.
 */
export function LtpFoundryMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="2"
        fill="var(--ltp-bg-elevated)"
        stroke="var(--ltp-rule)"
        strokeWidth="2"
      />
      <rect
        x="5"
        y="5"
        width="30"
        height="30"
        fill="var(--ltp-bg-wood)"
        stroke="var(--ltp-crimson)"
        strokeWidth="1.1"
      />
      <polygon points="20,9 30,29 10,29" fill="var(--ltp-ink)" />
      <polygon points="20,16 24.5,25.5 15.5,25.5" fill="var(--ltp-bg-wood)" />
      <rect x="8" y="29" width="24" height="2.4" fill="var(--ltp-crimson)" />
      <circle cx="20" cy="11.5" r="1.4" fill="var(--ltp-crimson)" />
    </svg>
  );
}

/**
 * Crisp 1.6px boxwood-engraving icon wrapper over lucide-react.
 */
export function LtpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LtpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LTP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Ornamental 19th-century crimson colophon double rule with printer's fleuron diamond.
 */
export function LtpBroadsideRule({
  label,
  crimson = true,
  className = "",
}: {
  label?: string;
  crimson?: boolean;
  className?: string;
}) {
  const accentStroke = crimson ? "var(--ltp-crimson)" : "var(--ltp-rule)";
  const accentText = crimson ? "var(--ltp-crimson-text)" : "var(--ltp-ink-muted)";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="h-[5px] flex-1"
        style={{
          borderTop: `2px solid ${accentStroke}`,
          borderBottom: "1px solid var(--ltp-border-strong)",
        }}
      />
      {label ? (
        <span
          className="ltp-mono shrink-0 text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: accentText }}
        >
          ✦ {label} ✦
        </span>
      ) : (
        <span
          className="ltp-mono shrink-0 text-xs font-bold"
          style={{ color: accentText }}
          aria-hidden="true"
        >
          ✦
        </span>
      )}
      <div
        className="h-[5px] flex-1"
        style={{
          borderTop: `2px solid ${accentStroke}`,
          borderBottom: "1px solid var(--ltp-border-strong)",
        }}
      />
    </div>
  );
}

/**
 * Six clean-room pure-SVG 19th-century letterpress & woodtype specimen plates.
 */
export function LtpSpecimenPlate({
  plate = "broadside-poster",
  showCrimsonRule = true,
  deboss = true,
  className = "h-48 w-full",
}: {
  plate?: LtpPlateId;
  showCrimsonRule?: boolean;
  deboss?: boolean;
  className?: string;
}) {
  const accent = showCrimsonRule ? "var(--ltp-crimson)" : "var(--ltp-rule)";

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      className={`${className} block`}
      role="img"
      aria-label={`Letterpress specimen plate: ${plate}`}
    >
      {/* Cotton rag base & chase rule */}
      <rect
        x="2"
        y="2"
        width="356"
        height="196"
        rx="2"
        fill={deboss ? "var(--ltp-bg-recess)" : "var(--ltp-bg-elevated)"}
        stroke="var(--ltp-rule)"
        strokeWidth="2"
      />
      <rect
        x="8"
        y="8"
        width="344"
        height="184"
        fill="var(--ltp-bg-elevated)"
        stroke={accent}
        strokeWidth="1.2"
      />

      {plate === "broadside-poster" && (
        <g>
          <line x1="22" y1="30" x2="338" y2="30" stroke={accent} strokeWidth="2.2" />
          <line
            x1="22"
            y1="35"
            x2="338"
            y2="35"
            stroke="var(--ltp-border-strong)"
            strokeWidth="1"
          />
          <text
            x="180"
            y="78"
            textAnchor="middle"
            fill="var(--ltp-ink)"
            fontSize="36"
            fontWeight="900"
            fontFamily="var(--ltp-font-display)"
          >
            WOODTYPE
          </text>
          <line x1="36" y1="90" x2="324" y2="90" stroke="var(--ltp-rule)" strokeWidth="1.4" />
          <text
            x="180"
            y="115"
            textAnchor="middle"
            fill={accent}
            fontSize="16"
            fontWeight="700"
            letterSpacing="4"
            fontFamily="var(--ltp-font-serif)"
          >
            ★ ALDWYCH FOUNDRY · 1884 ★
          </text>
          <rect
            x="42"
            y="128"
            width="276"
            height="36"
            fill="var(--ltp-bg-wood)"
            stroke="var(--ltp-border-strong)"
            strokeWidth="1"
          />
          <text
            x="180"
            y="151"
            textAnchor="middle"
            fill="var(--ltp-ink)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="var(--ltp-font-mono)"
          >
            12-LINE EGYPTIAN SLAB · 450 GSM RAG
          </text>
          <line x1="22" y1="176" x2="338" y2="176" stroke={accent} strokeWidth="1.8" />
        </g>
      )}

      {plate === "woodtype-case" && (
        <g>
          {/* California Job Case compartments */}
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => {
              const x = 24 + col * 62;
              const y = 24 + row * 50;
              const chars = [
                "A",
                "E",
                "R",
                "S",
                "T",
                "B",
                "M",
                "&",
                "W",
                "¶",
                "12",
                "PT",
                "✦",
                "Q",
                "Z",
              ];
              const ch = chars[row * 5 + col];
              const isCrimson = ch === "&" || ch === "✦" || ch === "A";
              return (
                <g key={`${col}-${row}`}>
                  <rect
                    x={x}
                    y={y}
                    width="56"
                    height="44"
                    fill={row === 1 ? "var(--ltp-bg-wood)" : "var(--ltp-bg-surface)"}
                    stroke="var(--ltp-border-strong)"
                    strokeWidth="1.1"
                  />
                  <text
                    x={x + 28}
                    y={y + 31}
                    textAnchor="middle"
                    fill={isCrimson ? accent : "var(--ltp-ink)"}
                    fontSize={ch.length > 1 ? "16" : "24"}
                    fontWeight="900"
                    fontFamily="var(--ltp-font-display)"
                  >
                    {ch}
                  </text>
                </g>
              );
            })
          )}
        </g>
      )}

      {plate === "colophon-seal" && (
        <g>
          <circle
            cx="180"
            cy="100"
            r="68"
            fill="var(--ltp-bg-wood)"
            stroke="var(--ltp-rule)"
            strokeWidth="2.2"
          />
          <circle
            cx="180"
            cy="100"
            r="58"
            stroke={accent}
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <polygon points="180,52 216,126 144,126" fill="var(--ltp-ink)" />
          <polygon points="180,76 198,114 162,114" fill="var(--ltp-bg-wood)" />
          <rect x="134" y="128" width="92" height="5" fill={accent} />
          <text
            x="180"
            y="148"
            textAnchor="middle"
            fill="var(--ltp-ink)"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="var(--ltp-font-mono)"
          >
            COLOPHON · AWB-1884
          </text>
          <line x1="28" y1="100" x2="94" y2="100" stroke={accent} strokeWidth="1.8" />
          <line x1="266" y1="100" x2="332" y2="100" stroke={accent} strokeWidth="1.8" />
        </g>
      )}

      {plate === "platen-press" && (
        <g>
          {/* Cast-iron jobbing platen press diagram */}
          <rect
            x="48"
            y="152"
            width="264"
            height="16"
            fill="var(--ltp-ink)"
            stroke="var(--ltp-rule)"
            strokeWidth="1.2"
          />
          <path
            d="M84 152 L98 58 L142 58 L156 152"
            fill="var(--ltp-bg-surface)"
            stroke="var(--ltp-rule)"
            strokeWidth="2"
          />
          <rect
            x="110"
            y="68"
            width="14"
            height="68"
            fill={accent}
            stroke="var(--ltp-rule)"
            strokeWidth="1.2"
          />
          <path
            d="M168 62 L248 92 L240 132 L162 110 Z"
            fill="var(--ltp-bg-wood)"
            stroke="var(--ltp-rule)"
            strokeWidth="2"
          />
          <circle
            cx="266"
            cy="112"
            r="34"
            fill="var(--ltp-bg-surface)"
            stroke="var(--ltp-rule)"
            strokeWidth="2.4"
          />
          <circle cx="266" cy="112" r="10" fill={accent} />
          <line x1="266" y1="78" x2="266" y2="146" stroke="var(--ltp-rule)" strokeWidth="1.6" />
          <line x1="232" y1="112" x2="300" y2="112" stroke="var(--ltp-rule)" strokeWidth="1.6" />
          <text
            x="180"
            y="36"
            textAnchor="middle"
            fill="var(--ltp-ink)"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="var(--ltp-font-mono)"
          >
            IRON JOBBING PLATEN · IMPRESSION BED
          </text>
        </g>
      )}

      {plate === "ornament-fleuron" && (
        <g>
          <rect
            x="32"
            y="34"
            width="296"
            height="132"
            fill="var(--ltp-bg-wood)"
            stroke="var(--ltp-rule)"
            strokeWidth="1.6"
          />
          <rect
            x="40"
            y="42"
            width="280"
            height="116"
            stroke={accent}
            strokeWidth="1.2"
            strokeDasharray="6 3"
          />
          {[80, 130, 180, 230, 280].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 100)`}>
              <polygon
                points="0,-24 14,0 0,24 -14,0"
                fill={cx === 180 ? accent : "var(--ltp-ink)"}
              />
              <circle cx="0" cy="0" r="5" fill="var(--ltp-bg-elevated)" />
            </g>
          ))}
          <text
            x="180"
            y="148"
            textAnchor="middle"
            fill="var(--ltp-ink-muted)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="var(--ltp-font-mono)"
          >
            BORDER FLEURONS · 24 PT BRASS MATRIX
          </text>
        </g>
      )}

      {plate === "point-scale-gauge" && (
        <g>
          <text
            x="28"
            y="42"
            fill="var(--ltp-ink)"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="var(--ltp-font-mono)"
          >
            PICA LINE GAUGE · 1 PICA = 12 PT
          </text>
          <rect
            x="28"
            y="58"
            width="304"
            height="42"
            fill="var(--ltp-bg-wood)"
            stroke="var(--ltp-rule)"
            strokeWidth="1.6"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((tick) => {
            const x = 36 + tick * 24;
            const tall = tick % 3 === 0;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1="58"
                  x2={x}
                  y2={tall ? "82" : "72"}
                  stroke={tall ? accent : "var(--ltp-ink)"}
                  strokeWidth={tall ? "1.8" : "1"}
                />
                {tall && (
                  <text
                    x={x}
                    y="94"
                    textAnchor="middle"
                    fill="var(--ltp-ink)"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="var(--ltp-font-mono)"
                  >
                    {tick * 2}P
                  </text>
                )}
              </g>
            );
          })}
          <text
            x="28"
            y="142"
            fill="var(--ltp-ink)"
            fontSize="26"
            fontWeight="900"
            fontFamily="var(--ltp-font-display)"
          >
            Aa Bb 1884
          </text>
          <text
            x="332"
            y="142"
            textAnchor="end"
            fill={accent}
            fontSize="14"
            fontWeight="700"
            fontFamily="var(--ltp-font-mono)"
          >
            72 PT / 6-LINE
          </text>
          <line x1="28" y1="160" x2="332" y2="160" stroke={accent} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

/**
 * Signature double-ruled iron chase frame with registration marks and pica measure header.
 */
export function LtpChaseFrame({
  folio,
  measure,
  title,
  band = "rag",
  crimsonRule = true,
  children,
  className = "",
}: {
  folio: string;
  measure?: string;
  title?: string;
  band?: LtpBandTone;
  crimsonRule?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const headerBg =
    band === "wood"
      ? "var(--ltp-bg-wood)"
      : band === "surface"
        ? "var(--ltp-bg-surface)"
        : band === "deboss"
          ? "var(--ltp-bg-recess)"
          : "var(--ltp-bg-elevated)";

  return (
    <section className={`ltp-chase min-w-0 overflow-hidden ${className}`}>
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-5"
        style={{
          backgroundColor: headerBg,
          borderColor: crimsonRule ? "var(--ltp-crimson)" : "var(--ltp-border-strong)",
          borderBottomWidth: crimsonRule ? "2px" : "1px",
        }}
      >
        <span className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
          ✦ {folio}
        </span>
        {measure && (
          <span className="ltp-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ltp-ink-muted)] uppercase">
            {measure}
          </span>
        )}
      </div>
      <div className="p-4 sm:p-6">
        {title && (
          <h2 className="ltp-display mb-3 text-xl leading-[1.18] text-[var(--ltp-ink)] sm:text-2xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

/**
 * Interactive California Job Case woodtype compartment tile.
 */
export function LtpTypeTrayCell({
  glyph,
  label,
  picaSize,
  selected = false,
  crimson = false,
  onClick,
}: {
  glyph: string;
  label: string;
  picaSize: string;
  selected?: boolean;
  crimson?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className="ltp-transition flex min-w-0 flex-col items-center justify-between border p-2.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)]"
      style={{
        borderRadius: "var(--ltp-radius-control)",
        backgroundColor: selected ? "var(--ltp-bg-recess)" : "var(--ltp-bg-wood)",
        borderColor: selected ? "var(--ltp-crimson)" : "var(--ltp-border-strong)",
        boxShadow: selected ? "var(--ltp-shadow-deboss)" : "none",
      }}
    >
      <span className="ltp-mono text-[9.5px] font-semibold tracking-[0.1em] text-[var(--ltp-ink-muted)]">
        {picaSize}
      </span>
      <span
        className="ltp-display my-1 text-2xl leading-none"
        style={{ color: crimson || selected ? "var(--ltp-crimson-text)" : "var(--ltp-ink)" }}
      >
        {glyph}
      </span>
      <span className="ltp-mono truncate text-[9.5px] font-medium text-[var(--ltp-ink-secondary)]">
        {label}
      </span>
    </button>
  );
}

export type LtpButtonVariant = "crimson" | "ink" | "ochre" | "slate" | "verdigris" | "rag";

export interface LtpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LtpButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function LtpButton({
  variant = "crimson",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: LtpButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-sm gap-2";

  const palette: Record<
    LtpButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    crimson: {
      bg: "var(--ltp-crimson)",
      hoverBg: "var(--ltp-crimson-hover)",
      fg: "var(--ltp-on-crimson)",
      border: "var(--ltp-crimson)",
    },
    ink: {
      bg: "var(--ltp-ink)",
      hoverBg: "var(--ltp-ink-secondary)",
      fg: "var(--ltp-on-ink)",
      border: "var(--ltp-ink)",
    },
    ochre: {
      bg: "var(--ltp-ochre)",
      hoverBg: "var(--ltp-ochre-hover)",
      fg: "var(--ltp-on-ochre)",
      border: "var(--ltp-ochre)",
    },
    slate: {
      bg: "var(--ltp-slate)",
      hoverBg: "var(--ltp-slate-hover)",
      fg: "var(--ltp-on-slate)",
      border: "var(--ltp-slate)",
    },
    verdigris: {
      bg: "var(--ltp-verdigris)",
      hoverBg: "var(--ltp-verdigris-hover)",
      fg: "var(--ltp-on-verdigris)",
      border: "var(--ltp-verdigris)",
    },
    rag: {
      bg: "var(--ltp-bg-elevated)",
      hoverBg: "var(--ltp-bg-surface)",
      fg: "var(--ltp-ink)",
      border: "var(--ltp-border-strong)",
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
        borderRadius: "var(--ltp-radius-control)",
      }}
      className={`ltp-transition inline-flex cursor-pointer items-center justify-center border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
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

export interface LtpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

export function LtpInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: LtpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="ltp-mono block text-[11px] font-semibold tracking-[0.1em] text-[var(--ltp-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <div
        className="ltp-transition flex items-center border bg-[var(--ltp-bg-elevated)]"
        style={{
          borderColor: error ? "var(--ltp-crimson)" : "var(--ltp-border-strong)",
          borderRadius: "var(--ltp-radius-control)",
          boxShadow: "var(--ltp-shadow-deboss)",
        }}
      >
        {prefix && (
          <span className="ltp-mono shrink-0 border-r border-[var(--ltp-border)] bg-[var(--ltp-bg-surface)] px-2.5 py-2 text-xs font-semibold text-[var(--ltp-ink-muted)]">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--ltp-ink)] placeholder:text-[var(--ltp-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ltp-crimson)] disabled:cursor-not-allowed disabled:opacity-45"
          {...rest}
        />
      </div>
      {error ? (
        <p id={errId} role="alert" className="text-xs font-medium text-[var(--ltp-crimson-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--ltp-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type LtpBadgeTone = "crimson" | "ochre" | "slate" | "verdigris" | "ink" | "rag";

export function LtpBadge({
  tone = "crimson",
  children,
  className = "",
}: {
  tone?: LtpBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<LtpBadgeTone, { bg: string; fg: string; border: string }> = {
    crimson: {
      bg: "var(--ltp-crimson-soft)",
      fg: "var(--ltp-crimson-text)",
      border: "var(--ltp-crimson)",
    },
    ochre: {
      bg: "var(--ltp-ochre-soft)",
      fg: "var(--ltp-ochre-text)",
      border: "var(--ltp-ochre)",
    },
    slate: {
      bg: "var(--ltp-slate-soft)",
      fg: "var(--ltp-slate-text)",
      border: "var(--ltp-slate)",
    },
    verdigris: {
      bg: "var(--ltp-verdigris-soft)",
      fg: "var(--ltp-verdigris-text)",
      border: "var(--ltp-verdigris)",
    },
    ink: {
      bg: "var(--ltp-ink)",
      fg: "var(--ltp-on-ink)",
      border: "var(--ltp-ink)",
    },
    rag: {
      bg: "var(--ltp-bg-surface)",
      fg: "var(--ltp-ink-secondary)",
      border: "var(--ltp-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--ltp-radius-control)",
      }}
      className={`ltp-mono inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function LtpTabs({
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
      className={`flex flex-wrap gap-1 border border-[var(--ltp-border)] bg-[var(--ltp-bg-surface)] p-1 ${className}`}
      style={{ borderRadius: "var(--ltp-radius-control)" }}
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
              backgroundColor: active ? "var(--ltp-bg-elevated)" : "transparent",
              color: active ? "var(--ltp-ink)" : "var(--ltp-ink-muted)",
              borderBottomColor: active ? "var(--ltp-crimson)" : "transparent",
              borderRadius: "var(--ltp-radius-control)",
            }}
            className="ltp-transition ltp-mono min-h-[34px] cursor-pointer border-b-2 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)]"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function LtpSwitch({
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
        <div className="text-sm font-semibold text-[var(--ltp-ink)]">{label}</div>
        {description && <p className="mt-0.5 text-xs text-[var(--ltp-ink-muted)]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ltp-crimson)" : "var(--ltp-bg-recess)",
          borderColor: checked ? "var(--ltp-crimson)" : "var(--ltp-border-strong)",
          borderRadius: "var(--ltp-radius-control)",
        }}
        className="ltp-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          className="ltp-transition block h-4 w-4 border"
          style={{
            backgroundColor: checked ? "var(--ltp-on-crimson)" : "var(--ltp-bg-elevated)",
            borderColor: "var(--ltp-border-strong)",
            borderRadius: "var(--ltp-radius-control)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function LtpLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="ltp-deboss space-y-2 border border-[var(--ltp-border-strong)] p-3"
      style={{ borderRadius: "var(--ltp-radius-control)" }}
    >
      <div className="ltp-mono flex items-center justify-between text-[11px] font-semibold tracking-[0.1em] text-[var(--ltp-ink-secondary)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--ltp-crimson-text)]">INK ROLLER</span>
      </div>
      <div className="h-2 w-full overflow-hidden border border-[var(--ltp-border-strong)] bg-[var(--ltp-bg-surface)]">
        <div className="ltp-roller-pass h-full w-2/5 bg-[var(--ltp-crimson)]" />
      </div>
    </div>
  );
}

export default function LetterpressPrimitivesLab({
  locale = "zh",
}: {
  locale?: LetterpressLocale;
}) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState("broadside");
  const [selectedGlyph, setSelectedGlyph] = React.useState("W");
  const [deepDeboss, setDeepDeboss] = React.useState(true);
  const [crimsonRules, setCrimsonRules] = React.useState(true);
  const [sampleInput, setSampleInput] = React.useState("AWB-1884-09");
  const [proofLoading, setProofLoading] = React.useState(false);

  const surfaceLadder = [
    { token: "--ltp-bg", zh: "压凹棉麻纸底", en: "Cotton Rag Sheet" },
    { token: "--ltp-bg-surface", zh: "字盘托衬边栏", en: "Specimen Tray Margin" },
    { token: "--ltp-bg-elevated", zh: "打样铁框纸面", en: "Proof Sheet Stock" },
    { token: "--ltp-bg-wood", zh: "梨木活字格底", en: "End-Grain Pearwood" },
    { token: "--ltp-bg-recess", zh: "深压版床凹槽", en: "Debossed Chase Well" },
  ];

  const glyphs = [
    { glyph: "W", label: "WOODTYPE", pica: "12-LINE", crimson: false },
    { glyph: "&", label: "AMPERSAND", pica: "10-LINE", crimson: true },
    { glyph: "¶", label: "PILCROW", pica: "8-LINE", crimson: false },
    { glyph: "✦", label: "FLEURON", pica: "6-LINE", crimson: true },
  ];

  const triggerProof = () => {
    setProofLoading(true);
    window.setTimeout(() => setProofLoading(false), 1200);
  };

  return (
    <div className="ltp-root ltp-rag-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="ltp-chase flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <LtpFoundryMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
                ALDWYCH FOUNDRY · TN-BRAND-187
              </div>
              <h1 className="ltp-display text-xl text-[var(--ltp-ink)] sm:text-2xl">
                {isZh ? "木活字铅印原语实验室" : "Letterpress Woodtype Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LtpBadge tone="crimson">{isZh ? "套红尾题" : "CRIMSON RULE"}</LtpBadge>
            <LtpBadge tone="ochre">450 GSM RAG</LtpBadge>
            <LtpBadge tone="verdigris">WCAG AA+</LtpBadge>
          </div>
        </header>

        <LtpBroadsideRule
          crimson={crimsonRules}
          label={
            isZh
              ? "棉麻纸阶 · 木活字格 · 铁模七态矩阵"
              : "RAG LADDER · WOODTYPE TRAYS · 7-STATE MATRIX"
          }
        />

        {/* Surface Ladder & Specimen Plate */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LtpChaseFrame
            folio="SPECIMEN 01 · RAG SURFACES"
            measure="5 TIERS"
            crimsonRule={crimsonRules}
            title={isZh ? "压凹棉麻纸与暗夜铁印版床阶梯" : "Cotton Rag & Nocturnal Iron Bed Ladder"}
            className="lg:col-span-5"
          >
            <div className="space-y-2.5">
              {surfaceLadder.map((tier) => (
                <div
                  key={tier.token}
                  className="flex items-center justify-between gap-3 border border-[var(--ltp-border-strong)] p-3"
                  style={{
                    backgroundColor: `var(${tier.token})`,
                    borderRadius: "var(--ltp-radius-control)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ltp-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </div>
                    <div className="ltp-mono text-[11px] text-[var(--ltp-ink-muted)]">
                      {tier.token}
                    </div>
                  </div>
                  <LtpBadge tone="rag">AA+</LtpBadge>
                </div>
              ))}
            </div>
          </LtpChaseFrame>

          <LtpChaseFrame
            folio="SPECIMEN 02 · WOODCUT PLATES"
            measure="24 PICAS"
            band="wood"
            crimsonRule={crimsonRules}
            title={isZh ? "纯 SVG 木活字标本与拣字字盘" : "Pure-SVG Plates & Job Case Cells"}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <LtpTabs
                value={activeTab}
                onChange={setActiveTab}
                tabs={[
                  { id: "broadside", label: isZh ? "大张招贴" : "BROADSIDE" },
                  { id: "case", label: isZh ? "加州字盘" : "JOB CASE" },
                  { id: "platen", label: isZh ? "平压印机" : "PLATEN" },
                  { id: "gauge", label: isZh ? "派卡标尺" : "PICA GAUGE" },
                ]}
              />
            </div>

            <LtpSpecimenPlate
              plate={
                activeTab === "case"
                  ? "woodtype-case"
                  : activeTab === "platen"
                    ? "platen-press"
                    : activeTab === "gauge"
                      ? "point-scale-gauge"
                      : "broadside-poster"
              }
              showCrimsonRule={crimsonRules}
              deboss={deepDeboss}
              className="ltp-proof-strike h-48 w-full"
            />

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {glyphs.map((item) => (
                <LtpTypeTrayCell
                  key={item.glyph}
                  glyph={item.glyph}
                  label={item.label}
                  picaSize={item.pica}
                  crimson={item.crimson}
                  selected={selectedGlyph === item.glyph}
                  onClick={() => setSelectedGlyph(item.glyph)}
                />
              ))}
            </div>
          </LtpChaseFrame>
        </div>

        {/* 7-State Control Matrix & Icon Weight */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LtpChaseFrame
            folio="SPECIMEN 03 · PRESSROOM CONTROLS"
            measure="7 STATES"
            crimsonRule={crimsonRules}
            title={isZh ? "印坊控件七态与校验矩阵" : "Seven-State Controls & Validation"}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              <LtpButton variant="crimson" loading={proofLoading} onClick={triggerProof}>
                <LtpIcon icon={Printer} size="xs" />
                <span>{isZh ? "拉取棉纸校样" : "Pull Rag Proof"}</span>
              </LtpButton>
              <LtpButton variant="ink">
                <LtpIcon icon={Stamp} size="xs" />
                <span>{isZh ? "碳墨锁版" : "Carbon Lockup"}</span>
              </LtpButton>
              <LtpButton variant="ochre">{isZh ? "梨木刻块" : "Pearwood Cut"}</LtpButton>
              <LtpButton variant="slate">{isZh ? "普鲁士校样" : "Proof Slate"}</LtpButton>
              <LtpButton variant="verdigris">{isZh ? "已检印版" : "Verified Form"}</LtpButton>
              <LtpButton variant="rag" disabled>
                {isZh ? "停机禁用" : "Press Halted"}
              </LtpButton>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <LtpInput
                label={isZh ? "铸字坊印版编号" : "Foundry Chase Folio"}
                prefix="AWB"
                value={sampleInput}
                onChange={(e) => setSampleInput(e.target.value)}
                error={
                  sampleInput.trim().length < 5
                    ? isZh
                      ? "请输入至少 5 位印版编号（如 AWB-1884-09）。"
                      : "Enter at least 5 characters (e.g. AWB-1884-09)."
                    : undefined
                }
                hint={
                  isZh
                    ? "清空输入可触发朱红实时告警态。"
                    : "Clear input to test live crimson alert."
                }
              />
              <div className="space-y-3 border border-[var(--ltp-border)] bg-[var(--ltp-bg-surface)] p-3.5">
                <LtpSwitch
                  checked={crimsonRules}
                  onChange={setCrimsonRules}
                  label={isZh ? "朱红尾题双线" : "Crimson Colophon Rules"}
                  description={
                    isZh ? "开启套红二版压线与菱形花饰" : "Enable 2-pass crimson rule lines"
                  }
                />
                <LtpSwitch
                  checked={deepDeboss}
                  onChange={setDeepDeboss}
                  label={isZh ? "棉纸深压凹陷" : "Deep Cotton Deboss"}
                  description={isZh ? "加深活字盘凹槽物理压痕" : "Deepen platen recess shadow"}
                />
              </div>
            </div>

            <div className="mt-4">
              <LtpLoader
                label={
                  isZh ? "平压墨辊正在均匀着墨…" : "Platen ink roller distributing carbon ink…"
                }
              />
            </div>
          </LtpChaseFrame>

          <LtpChaseFrame
            folio="SPECIMEN 04 · WOODCUT ICONS"
            measure="1.6PX STROKE"
            band="surface"
            crimsonRule={crimsonRules}
            title={isZh ? "1.6px 盒木雕版图标与语义徽章" : "1.6px Boxwood Icons & Semantic Stamps"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-4 gap-2">
              {[
                { icon: Printer, name: "PRESS" },
                { icon: Stamp, name: "COLOPHON" },
                { icon: Grid2x2, name: "CASE" },
                { icon: Ruler, name: "PICA" },
                { icon: Layers, name: "PROOF" },
                { icon: BookOpen, name: "FOLIO" },
                { icon: AlignCenter, name: "LOCKUP" },
                { icon: Sparkles, name: "FLEURON" },
              ].map((entry) => (
                <div
                  key={entry.name}
                  className="ltp-deboss flex flex-col items-center gap-1.5 border border-[var(--ltp-border)] p-2.5 text-center"
                >
                  <LtpIcon icon={entry.icon} size="md" className="text-[var(--ltp-ink)]" />
                  <span className="ltp-mono text-[9px] font-semibold text-[var(--ltp-ink-muted)]">
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <LtpBadge tone="crimson">CRIMSON</LtpBadge>
              <LtpBadge tone="ochre">PEARWOOD</LtpBadge>
              <LtpBadge tone="slate">PRUSSIAN</LtpBadge>
              <LtpBadge tone="verdigris">LOCKED</LtpBadge>
              <LtpBadge tone="ink">CARBON</LtpBadge>
              <LtpBadge tone="rag">COTTON RAG</LtpBadge>
            </div>
          </LtpChaseFrame>
        </div>
      </div>
    </div>
  );
}
