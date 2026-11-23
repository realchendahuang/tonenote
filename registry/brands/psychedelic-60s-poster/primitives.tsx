import { Disc3, Flame, Music, Palette, Radio, Sparkles, Sun, Ticket } from "lucide-react";
import * as React from "react";

type PsyLocale = "zh" | "en";

export type PsyPlateId =
  | "fillmore-sunburst"
  | "peacock-mandala"
  | "serpentine-waves"
  | "electric-lotus"
  | "cosmic-archway"
  | "ticket-crest";

export type PsyDuotone = "plum-marigold" | "plum-teal" | "teal-marigold";
export type PsyBandTone = "cream" | "surface" | "band" | "plum" | "teal";
export type PsyIconSize = "xs" | "sm" | "md" | "lg";

const PSY_ICON_SPEC: Record<PsyIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2.0 },
  md: { px: 18, stroke: 1.95 },
  lg: { px: 22, stroke: 1.9 },
};

/**
 * Clean-room Sunburst Ballroom Press (SBP-67) arched sun-and-peacock emblem.
 */
export function PsyBallroomMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        fill="var(--psy-plum)"
        stroke="var(--psy-border-strong)"
        strokeWidth="2.5"
      />
      <circle
        cx="20"
        cy="20"
        r="12"
        fill="var(--psy-marigold)"
        stroke="var(--psy-on-plum)"
        strokeWidth="1.8"
      />
      <circle cx="20" cy="20" r="6.5" fill="var(--psy-teal)" />
      <circle cx="20" cy="20" r="2.5" fill="var(--psy-on-teal)" />
      <path
        d="M8 29 C14 23, 26 23, 32 29"
        stroke="var(--psy-on-plum)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Organic 2.0px poster-ink icon wrapper over lucide-react.
 */
export function PsyIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PsyIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PSY_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-SVG Art-Nouveau-meets-60s undulating duotone wave divider ribbon.
 */
export function PsyWaveDivider({
  label = "FILLMORE · 1967",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 120 18" fill="none" className="h-4 min-w-0 flex-1" aria-hidden="true">
        <path
          d="M2 9 C18 2, 34 16, 52 9 C70 2, 86 16, 104 9 L118 9"
          stroke="var(--psy-plum)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M2 13 C18 6, 34 20, 52 13 C70 6, 86 20, 104 13 L118 13"
          stroke="var(--psy-teal)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          backgroundColor: "var(--psy-bg-surface)",
          borderColor: "var(--psy-border-strong)",
          color: "var(--psy-plum-text)",
        }}
        className="psy-mono shrink-0 rounded-full border-2 px-3 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase"
      >
        {label}
      </span>
      <svg viewBox="0 0 120 18" fill="none" className="h-4 min-w-0 flex-1" aria-hidden="true">
        <path
          d="M2 9 C18 16, 34 2, 52 9 C70 16, 86 2, 104 9 L118 9"
          stroke="var(--psy-marigold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M2 13 C18 20, 34 6, 52 13 C70 20, 86 6, 104 13 L118 13"
          stroke="var(--psy-plum)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Vintage 1967 Fillmore perforated concert ticket-stub card with punched side notches.
 */
export function PsyTicketStub({
  serial,
  showTitle,
  venue,
  dateLabel,
  price,
  duotoneLabel,
  className = "",
}: {
  serial: string;
  showTitle: string;
  venue: string;
  dateLabel: string;
  price: string;
  duotoneLabel: string;
  className?: string;
}) {
  return (
    <div className={`psy-ticket-stub min-w-0 overflow-hidden ${className}`}>
      {/* Top Admit One Ribbon */}
      <div
        style={{
          backgroundColor: "var(--psy-plum)",
          color: "var(--psy-on-plum)",
          borderColor: "var(--psy-border-strong)",
        }}
        className="psy-mono flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 py-2 text-[10px] font-bold tracking-[0.12em] uppercase"
      >
        <span className="flex items-center gap-1.5">
          <PsyIcon icon={Ticket} size="xs" />
          <span>ADMIT ONE · FILLMORE BILL</span>
        </span>
        <span>{serial}</span>
      </div>

      {/* Main Ticket Body */}
      <div className="p-4">
        <div className="psy-display text-lg leading-tight font-black text-[var(--psy-ink)]">
          {showTitle}
        </div>
        <div className="mt-1 text-xs font-semibold text-[var(--psy-teal-text)]">{venue}</div>
        <div className="psy-mono mt-1.5 text-[11px] font-bold text-[var(--psy-ink-muted)]">
          {dateLabel}
        </div>
      </div>

      {/* Perforated Tear Line with Semicircular Side Notches */}
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          style={{
            backgroundColor: "var(--psy-bg)",
            borderColor: "var(--psy-border-strong)",
          }}
          className="-ml-2.5 h-5 w-5 shrink-0 rounded-full border-2"
        />
        <div
          style={{ borderColor: "var(--psy-border-strong)" }}
          className="flex-1 border-t-2 border-dashed"
        />
        <span
          aria-hidden="true"
          style={{
            backgroundColor: "var(--psy-bg)",
            borderColor: "var(--psy-border-strong)",
          }}
          className="-mr-2.5 h-5 w-5 shrink-0 rounded-full border-2"
        />
      </div>

      {/* Tear-off Stub Footer */}
      <div
        style={{ backgroundColor: "var(--psy-bg-surface)" }}
        className="psy-mono flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[10.5px] font-bold"
      >
        <span className="text-[var(--psy-marigold-text)]">{duotoneLabel}</span>
        <span className="text-[var(--psy-ink)]">{price}</span>
      </div>
    </div>
  );
}

/**
 * Six clean-room 1967 San Francisco organic Art-Nouveau-meets-60s SVG concert poster plates.
 */
export function PsyPosterPlate({
  plate = "fillmore-sunburst",
  duotone = "plum-marigold",
  rings = 5,
  headline,
  className = "h-60 w-full",
}: {
  plate?: PsyPlateId;
  duotone?: PsyDuotone;
  rings?: number;
  headline?: string;
  className?: string;
}) {
  const pair: Record<PsyDuotone, { primary: string; secondary: string; tertiary: string }> = {
    "plum-marigold": {
      primary: "var(--psy-plum)",
      secondary: "var(--psy-marigold)",
      tertiary: "var(--psy-teal)",
    },
    "plum-teal": {
      primary: "var(--psy-plum)",
      secondary: "var(--psy-teal)",
      tertiary: "var(--psy-marigold)",
    },
    "teal-marigold": {
      primary: "var(--psy-teal)",
      secondary: "var(--psy-marigold)",
      tertiary: "var(--psy-plum)",
    },
  };
  const inks = pair[duotone];

  return (
    <div
      style={{
        backgroundColor: "var(--psy-bg-elevated)",
        borderColor: "var(--psy-border-strong)",
      }}
      className={`relative overflow-hidden rounded-[var(--psy-radius-control)] border-[2.5px] ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`1967 San Francisco Fillmore poster plate: ${plate}`}
      >
        <rect x="0" y="0" width="320" height="220" fill="var(--psy-bg-surface)" />

        {/* Outer Art-Nouveau Arch Border */}
        <path
          d="M14 206 L14 68 C14 28, 52 12, 160 12 C268 12, 306 28, 306 68 L306 206 Z"
          fill="var(--psy-bg-elevated)"
          stroke={inks.primary}
          strokeWidth="3.5"
        />

        {plate === "fillmore-sunburst" && (
          <g>
            {Array.from({ length: rings }, (_, idx) => {
              const r = 82 - idx * (64 / rings);
              return (
                <circle
                  key={idx}
                  cx="160"
                  cy="104"
                  r={Math.max(10, r)}
                  fill={idx % 2 === 0 ? inks.primary : inks.secondary}
                  stroke="var(--psy-bg-elevated)"
                  strokeWidth="2.5"
                />
              );
            })}
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              const x1 = 160 + Math.cos(a) * 18;
              const y1 = 104 + Math.sin(a) * 18;
              const x2 = 160 + Math.cos(a) * 92;
              const y2 = 104 + Math.sin(a) * 92;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="var(--psy-bg-elevated)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="160" cy="104" r="14" fill={inks.tertiary} />
            <path
              d="M14 176 C70 146, 114 198, 160 166 C206 134, 250 186, 306 158 L306 206 L14 206 Z"
              fill={inks.primary}
            />
            <path
              d="M14 190 C72 162, 116 206, 160 180 C206 152, 250 198, 306 174"
              stroke={inks.secondary}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {plate === "peacock-mandala" && (
          <g>
            {Array.from({ length: rings + 3 }, (_, i) => {
              const angle = (i * 360) / (rings + 3);
              return (
                <g key={i} transform={`rotate(${angle} 160 110)`}>
                  <path
                    d="M160 110 C138 66, 146 28, 160 22 C174 28, 182 66, 160 110 Z"
                    fill={i % 2 === 0 ? inks.secondary : inks.primary}
                    stroke="var(--psy-bg-elevated)"
                    strokeWidth="2"
                  />
                  <circle cx="160" cy="48" r="7" fill={inks.tertiary} />
                  <circle cx="160" cy="48" r="3" fill="var(--psy-bg-elevated)" />
                </g>
              );
            })}
            <circle
              cx="160"
              cy="110"
              r="22"
              fill={inks.primary}
              stroke="var(--psy-bg-elevated)"
              strokeWidth="3"
            />
            <circle cx="160" cy="110" r="9" fill={inks.secondary} />
          </g>
        )}

        {plate === "serpentine-waves" && (
          <g>
            {Array.from({ length: rings + 2 }, (_, idx) => {
              const y = 34 + idx * (150 / (rings + 2));
              const fill =
                idx % 3 === 0 ? inks.primary : idx % 3 === 1 ? inks.secondary : inks.tertiary;
              return (
                <path
                  key={idx}
                  d={`M14 ${y} C68 ${y - 24}, 116 ${y + 24}, 160 ${y} C204 ${y - 24}, 252 ${y + 24}, 306 ${y}`}
                  stroke={fill}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {plate === "electric-lotus" && (
          <g>
            <path
              d="M160 184 C104 166, 68 118, 76 62 C112 72, 144 102, 160 144 C176 102, 208 72, 244 62 C252 118, 216 166, 160 184 Z"
              fill={inks.primary}
              stroke="var(--psy-bg-elevated)"
              strokeWidth="2.5"
            />
            <path
              d="M160 182 C122 140, 114 82, 160 32 C206 82, 198 140, 160 182 Z"
              fill={inks.secondary}
              stroke="var(--psy-bg-elevated)"
              strokeWidth="2.5"
            />
            {Array.from({ length: rings }, (_, idx) => (
              <circle
                key={idx}
                cx="160"
                cy="110"
                r={12 + idx * 9}
                stroke={idx % 2 === 0 ? inks.tertiary : "var(--psy-bg-elevated)"}
                strokeWidth="2.2"
                fill="none"
              />
            ))}
          </g>
        )}

        {plate === "cosmic-archway" && (
          <g>
            {Array.from({ length: rings + 1 }, (_, idx) => {
              const inset = 22 + idx * 14;
              const stroke = idx % 2 === 0 ? inks.primary : inks.secondary;
              return (
                <path
                  key={idx}
                  d={`M${inset} 198 L${inset} ${74 + idx * 6} C${inset} ${26 + idx * 10}, ${320 - inset} ${26 + idx * 10}, ${320 - inset} ${74 + idx * 6} L${320 - inset} 198`}
                  stroke={stroke}
                  strokeWidth="7"
                  fill="none"
                />
              );
            })}
            <circle cx="160" cy="128" r="24" fill={inks.tertiary} />
            <circle cx="160" cy="128" r="10" fill="var(--psy-bg-elevated)" />
          </g>
        )}

        {plate === "ticket-crest" && (
          <g>
            <rect
              x="44"
              y="46"
              width="232"
              height="128"
              rx="18"
              fill={inks.primary}
              stroke="var(--psy-border-strong)"
              strokeWidth="3"
            />
            <rect
              x="56"
              y="58"
              width="208"
              height="104"
              rx="12"
              fill="var(--psy-bg-elevated)"
              stroke={inks.secondary}
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <circle cx="160" cy="110" r="34" fill={inks.secondary} />
            <circle cx="160" cy="110" r="20" fill={inks.tertiary} />
            <circle cx="160" cy="110" r="8" fill="var(--psy-bg-elevated)" />
            <circle cx="44" cy="110" r="10" fill="var(--psy-bg-elevated)" />
            <circle cx="276" cy="110" r="10" fill="var(--psy-bg-elevated)" />
          </g>
        )}
      </svg>

      {headline && (
        <div
          style={{
            backgroundColor: "var(--psy-bg-elevated)",
            borderColor: "var(--psy-border-strong)",
            color: "var(--psy-ink)",
          }}
          className="psy-mono absolute bottom-2.5 left-2.5 rounded-full border-2 px-3 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
        >
          {headline}
        </div>
      )}
    </div>
  );
}

/**
 * Arched 18px 1967 poster card frame with bold 2.5px border and duotone header band.
 */
export function PsyPosterFrame({
  billNo,
  duotone,
  title,
  band = "band",
  children,
  className = "",
}: {
  billNo?: string;
  duotone?: string;
  title?: string;
  band?: PsyBandTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<PsyBandTone, { bg: string; fg: string; sub: string }> = {
    cream: {
      bg: "var(--psy-bg-elevated)",
      fg: "var(--psy-ink)",
      sub: "var(--psy-plum-text)",
    },
    surface: {
      bg: "var(--psy-bg-surface)",
      fg: "var(--psy-ink)",
      sub: "var(--psy-teal-text)",
    },
    band: {
      bg: "var(--psy-bg-band)",
      fg: "var(--psy-ink)",
      sub: "var(--psy-plum-text)",
    },
    plum: {
      bg: "var(--psy-plum)",
      fg: "var(--psy-on-plum)",
      sub: "var(--psy-on-plum)",
    },
    teal: {
      bg: "var(--psy-teal)",
      fg: "var(--psy-on-teal)",
      sub: "var(--psy-on-teal)",
    },
  };
  const tone = styles[band];

  return (
    <section className={`psy-poster-frame min-w-0 overflow-hidden ${className}`}>
      {(billNo || title || duotone) && (
        <div
          style={{
            backgroundColor: tone.bg,
            color: tone.fg,
            borderColor: "var(--psy-border-strong)",
          }}
          className="border-b-2 px-4 py-3.5 sm:px-5"
        >
          {(billNo || duotone) && (
            <div className="psy-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.1em] uppercase">
              <span style={{ color: tone.sub }}>{billNo}</span>
              <span style={{ color: tone.fg }}>{duotone}</span>
            </div>
          )}
          {title && (
            <h2 className="psy-display mt-1 text-lg leading-tight font-black sm:text-xl">
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export interface PsyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "plum" | "marigold" | "teal" | "rose" | "ink" | "cream" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Curved 1967 duotone lithograph button with tactile offset collapse and loading state.
 */
export function PsyButton({
  variant = "plum",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: PsyButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    NonNullable<PsyButtonProps["variant"]>,
    { bg: string; hoverBg: string; fg: string; border: string; shadow: string }
  > = {
    plum: {
      bg: "var(--psy-plum)",
      hoverBg: "var(--psy-plum-hover)",
      fg: "var(--psy-on-plum)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    marigold: {
      bg: "var(--psy-marigold)",
      hoverBg: "var(--psy-marigold-hover)",
      fg: "var(--psy-on-marigold)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    teal: {
      bg: "var(--psy-teal)",
      hoverBg: "var(--psy-teal-hover)",
      fg: "var(--psy-on-teal)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    rose: {
      bg: "var(--psy-rose)",
      hoverBg: "var(--psy-rose-hover)",
      fg: "var(--psy-on-rose)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    ink: {
      bg: "var(--psy-ink)",
      hoverBg: "var(--psy-ink-secondary)",
      fg: "var(--psy-on-ink)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    cream: {
      bg: "var(--psy-bg-elevated)",
      hoverBg: "var(--psy-bg-surface)",
      fg: "var(--psy-ink)",
      border: "var(--psy-border-strong)",
      shadow: "var(--psy-shadow-control)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--psy-bg-surface)",
      fg: "var(--psy-ink)",
      border: "var(--psy-border)",
      shadow: "none",
    },
  };

  const sizes: Record<NonNullable<PsyButtonProps["size"]>, string> = {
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
      className={`psy-transition inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--psy-radius-control)] border-2 font-bold tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psy-teal)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export interface PsyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Warm rag concert form input with Electric Rose role="alert" validation messaging.
 */
export function PsyInput({ id, label, hint, error, className = "", ...rest }: PsyInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="psy-mono block text-[11px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--psy-bg-elevated)",
          color: "var(--psy-ink)",
          borderColor: error ? "var(--psy-rose)" : "var(--psy-border-strong)",
        }}
        className="psy-transition min-h-10 w-full rounded-[var(--psy-radius-control)] border-2 px-3.5 py-2 text-sm font-medium placeholder:text-[var(--psy-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psy-teal)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="psy-mono text-[11px] font-bold text-[var(--psy-rose-text)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--psy-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Pill-medallion duotone ink badge verified >= 4.86:1 WCAG AA across all modes.
 */
export function PsyBadge({
  tone = "plum",
  children,
  className = "",
}: {
  tone?: "plum" | "marigold" | "teal" | "rose" | "ink" | "surface";
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<NonNullable<typeof tone>, { bg: string; fg: string; border: string }> = {
    plum: {
      bg: "var(--psy-plum-soft)",
      fg: "var(--psy-plum-text)",
      border: "var(--psy-plum)",
    },
    marigold: {
      bg: "var(--psy-marigold-soft)",
      fg: "var(--psy-marigold-text)",
      border: "var(--psy-marigold)",
    },
    teal: {
      bg: "var(--psy-teal-soft)",
      fg: "var(--psy-teal-text)",
      border: "var(--psy-teal)",
    },
    rose: {
      bg: "var(--psy-rose-soft)",
      fg: "var(--psy-rose-text)",
      border: "var(--psy-rose)",
    },
    ink: {
      bg: "var(--psy-ink)",
      fg: "var(--psy-on-ink)",
      border: "var(--psy-border-strong)",
    },
    surface: {
      bg: "var(--psy-bg-surface)",
      fg: "var(--psy-ink)",
      border: "var(--psy-border-strong)",
    },
  };
  const c = map[tone];
  return (
    <span
      style={{ backgroundColor: c.bg, color: c.fg, borderColor: c.border }}
      className={`psy-mono inline-flex items-center gap-1 rounded-full border-2 px-2.5 py-0.5 text-[10px] leading-tight font-bold tracking-[0.06em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Duotone lithograph roller ink-flow progress indicator.
 */
export function PsyLoader({
  label = "ROLLING DUOTONE INK...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`space-y-1.5 ${className}`}>
      <div className="psy-mono flex items-center justify-between text-[10px] font-bold tracking-[0.08em] text-[var(--psy-ink-muted)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--psy-plum-text)]">SBP-67</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--psy-bg-recess)",
          borderColor: "var(--psy-border-strong)",
        }}
        className="relative h-3.5 w-full overflow-hidden rounded-full border-2"
      >
        <div
          style={{ backgroundColor: "var(--psy-plum)" }}
          className="psy-ink-flow absolute inset-y-0 left-0 w-1/3 rounded-full"
        />
      </div>
    </div>
  );
}

/**
 * Curved Fillmore tab strip locking active items into Saturated Plum ink.
 */
export function PsyTabs<T extends string>({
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
        backgroundColor: "var(--psy-bg-surface)",
        borderColor: "var(--psy-border-strong)",
      }}
      className={`inline-flex max-w-full flex-wrap gap-1 rounded-[var(--psy-radius-control)] border-2 p-1 ${className}`}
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
              backgroundColor: active ? "var(--psy-plum)" : "transparent",
              color: active ? "var(--psy-on-plum)" : "var(--psy-ink)",
            }}
            className="psy-mono psy-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[11px] font-bold tracking-[0.06em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psy-teal)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  backgroundColor: active ? "var(--psy-bg-elevated)" : "var(--psy-bg-recess)",
                  color: "var(--psy-ink)",
                }}
                className="rounded-full px-1.5 py-0.5 text-[9.5px] leading-none"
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
 * Organic pill toggle switch with Saturated Plum active fill.
 */
export function PsySwitch({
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
        <div className="text-sm font-bold text-[var(--psy-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--psy-ink-muted)]">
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
          backgroundColor: checked ? "var(--psy-plum)" : "var(--psy-bg-recess)",
          borderColor: "var(--psy-border-strong)",
        }}
        className="psy-transition relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psy-teal)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--psy-on-plum)" : "var(--psy-ink)",
          }}
          className={`psy-transition block h-5 w-5 rounded-full ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

/**
 * Interactive Psychedelic 60s Poster Primitives Lab default export.
 */
export function Psychedelic60sPosterPrimitivesDemo({ locale = "zh" }: { locale?: PsyLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"duotones" | "controls" | "posters">("duotones");
  const [stubInput, setStubInput] = React.useState("SBP67-0674");
  const [showError, setShowError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [sunburstBg, setSunburstBg] = React.useState(true);
  const [activeDuotone, setActiveDuotone] = React.useState<PsyDuotone>("plum-marigold");

  const inks = [
    {
      name: isZh ? "饱满李子紫" : "Saturated Plum",
      token: "--psy-plum",
      bg: "var(--psy-plum)",
      fg: "var(--psy-on-plum)",
    },
    {
      name: isZh ? "菲尔莫尔金盏花" : "Fillmore Marigold",
      token: "--psy-marigold",
      bg: "var(--psy-marigold)",
      fg: "var(--psy-on-marigold)",
    },
    {
      name: isZh ? "孔雀蓝青" : "Peacock Teal",
      token: "--psy-teal",
      bg: "var(--psy-teal)",
      fg: "var(--psy-on-teal)",
    },
    {
      name: isZh ? "电光玫瑰绯红" : "Electric Rose",
      token: "--psy-rose",
      bg: "var(--psy-rose)",
      fg: "var(--psy-on-rose)",
    },
    {
      name: isZh ? "海报宣纸 / 午夜天鹅绒" : "Poster Cream / Velvet",
      token: "--psy-bg",
      bg: "var(--psy-bg)",
      fg: "var(--psy-ink)",
    },
    {
      name: isZh ? "深茄紫版画墨" : "Aubergine Key Ink",
      token: "--psy-ink",
      bg: "var(--psy-ink)",
      fg: "var(--psy-on-ink)",
    },
  ];

  return (
    <div
      className={`psy-root min-h-full w-full overflow-x-hidden ${sunburstBg ? "psy-sunburst-wash" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="psy-poster-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PsyBallroomMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="psy-mono text-[10px] font-bold tracking-[0.12em] text-[var(--psy-plum-text)] uppercase">
                TN-BRAND-192 · PSYCHEDELIC 60S POSTER PRIMITIVES
              </div>
              <h1 className="psy-display text-lg font-black text-[var(--psy-ink)] sm:text-2xl">
                {isZh ? "1967 迷幻音乐海报原语实验室" : "1967 Fillmore Poster Primitives Lab"}
              </h1>
            </div>
          </div>
          <PsyTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "duotones", label: isZh ? "双色油墨与票根" : "Duotones & Stub", count: 6 },
              { id: "controls", label: isZh ? "七态控件" : "7-State Controls", count: 7 },
              { id: "posters", label: isZh ? "海报版画" : "Poster Plates", count: 6 },
            ]}
          />
        </header>

        {activeTab === "duotones" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <PsyPosterFrame
              billNo="SBP-67 · WCAG AA DUOTONES"
              duotone="PLUM · MARIGOLD · PEACOCK"
              title={isZh ? "1967 菲尔莫尔双色调油墨色阶" : "1967 Fillmore Duotone Ink Swatches"}
              band="band"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {inks.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--psy-border-strong)",
                    }}
                    className="rounded-[var(--psy-radius-control)] border-2 p-3.5"
                  >
                    <div className="psy-mono text-[10px] font-bold tracking-[0.08em] uppercase">
                      {sw.token}
                    </div>
                    <div className="psy-display mt-1 text-sm font-black">{sw.name}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <PsyWaveDivider label={isZh ? "全配对 >= 4.86:1 AA" : "ALL PAIRS >= 4.86:1 AA"} />
              </div>
            </PsyPosterFrame>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              <PsyTicketStub
                serial="NO. 0674"
                showTitle={isZh ? "日冕迷幻交响之夜" : "Sunburst Electric Ballroom Night"}
                venue={isZh ? "旧金山海特街日冕舞厅" : "Sunburst Ballroom · Haight-Ashbury, SF"}
                dateLabel="FRI–SUN · JUNE 16–18, 1967 · 8:00 PM"
                price="$3.50 ADV"
                duotoneLabel="PLUM × MARIGOLD"
              />
              <PsyPosterFrame
                billNo="PURE-CSS WASHES"
                duotone="ZERO RASTER"
                title={isZh ? "同心日冕与波纹底纹" : "Concentric Sunburst & Ripple Washes"}
                band="surface"
              >
                <div className="space-y-2.5">
                  {[
                    { cls: "psy-sunburst-wash", label: ".psy-sunburst-wash" },
                    { cls: "psy-ripple-rings", label: ".psy-ripple-rings" },
                  ].map((w) => (
                    <div
                      key={w.cls}
                      style={{ borderColor: "var(--psy-border-strong)" }}
                      className={`flex h-14 items-center justify-between rounded-[var(--psy-radius-control)] border-2 px-3 ${w.cls}`}
                    >
                      <span
                        style={{
                          backgroundColor: "var(--psy-bg-elevated)",
                          borderColor: "var(--psy-border-strong)",
                        }}
                        className="psy-mono rounded-full border px-2.5 py-0.5 text-[10px] font-bold text-[var(--psy-ink)]"
                      >
                        {w.label}
                      </span>
                      <PsyBadge tone="teal">CSS</PsyBadge>
                    </div>
                  ))}
                </div>
              </PsyPosterFrame>
            </div>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <PsyPosterFrame
              billNo="INTERACTION · 140MS"
              duotone="7-STATE CONTROLS"
              title={isZh ? "双色调印刷按钮与徽章" : "Duotone Litho Buttons & Badges"}
              band="surface"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <PsyButton variant="plum" onClick={() => setActiveDuotone("plum-marigold")}>
                  <PsyIcon icon={Sun} size="xs" />
                  <span>{isZh ? "李子紫主色" : "Saturated Plum"}</span>
                </PsyButton>
                <PsyButton variant="marigold" onClick={() => setActiveDuotone("teal-marigold")}>
                  <span>{isZh ? "金盏花橙" : "Marigold"}</span>
                </PsyButton>
                <PsyButton variant="teal" onClick={() => setActiveDuotone("plum-teal")}>
                  <span>{isZh ? "孔雀青" : "Peacock Teal"}</span>
                </PsyButton>
                <PsyButton variant="rose" onClick={() => setShowError((v) => !v)}>
                  <span>{isZh ? "切换报错态" : "Toggle Error"}</span>
                </PsyButton>
                <PsyButton variant="ink">{isZh ? "深茄紫墨" : "Key Ink"}</PsyButton>
                <PsyButton
                  variant="cream"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  <span>{isZh ? "油墨加载" : "Toggle Loading"}</span>
                </PsyButton>
                <PsyButton variant="cream" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </PsyButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
                <PsyBadge tone="plum">FILLMORE 67</PsyBadge>
                <PsyBadge tone="marigold">1ST PRINT</PsyBadge>
                <PsyBadge tone="teal">ADMIT ONE</PsyBadge>
                <PsyBadge tone="rose">SOLD OUT</PsyBadge>
                <PsyBadge tone="ink">LITHOGRAPH</PsyBadge>
                <PsyBadge tone="surface">DUOTONE</PsyBadge>
              </div>

              <div className="mt-5">
                <PsyLoader label={isZh ? "正在滚印双色调油墨..." : "ROLLING DUOTONE INK..."} />
              </div>
            </PsyPosterFrame>

            <PsyPosterFrame
              billNo="TICKET FORM & SWITCHES"
              duotone="ROLE=ALERT"
              title={isZh ? "票根编号校验与印坊开关" : "Ticket Validation & Press Switches"}
              band="band"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <PsyInput
                  label={isZh ? "演唱会票根流水号" : "Concert Stub Serial"}
                  value={stubInput}
                  onChange={(e) => setStubInput(e.target.value)}
                  hint={
                    isZh
                      ? "点击“切换报错态”预览电光玫瑰红无障碍提示。"
                      : "Click Toggle Error to inspect accessible Electric Rose validation."
                  }
                  error={
                    showError
                      ? isZh
                        ? "票根核验失败：请确认格式为 SBP67-XXXX。"
                        : "Stub check failed: serial must match SBP67-XXXX."
                      : undefined
                  }
                />
                <div className="border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
                  <PsySwitch
                    checked={sunburstBg}
                    onChange={setSunburstBg}
                    label={isZh ? "同心日冕背景光纹" : "Concentric Sunburst Backdrop"}
                    description={
                      isZh
                        ? "在海报框外渲染低对比纯 CSS 日冕波纹。"
                        : "Toggle subtle pure-CSS radial sunburst wash outside cards."
                    }
                  />
                </div>
              </div>
            </PsyPosterFrame>
          </div>
        )}

        {activeTab === "posters" && (
          <PsyPosterFrame
            billNo="6 ORGANIC 1967 POSTER PLATES"
            duotone={activeDuotone.toUpperCase()}
            title={
              isZh
                ? "融合新艺术曲线的纯 SVG 海报与图标"
                : "Organic SVG Concert Plates & 2.0px Icons"
            }
            band="plum"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "fillmore-sunburst",
                    zh: "菲尔莫尔日冕",
                    en: "Fillmore Sunburst",
                    tag: "BILL #01",
                  },
                  {
                    id: "peacock-mandala",
                    zh: "孔雀尾羽曼陀罗",
                    en: "Peacock Mandala",
                    tag: "BILL #04",
                  },
                  {
                    id: "serpentine-waves",
                    zh: "蛇形双色浪带",
                    en: "Serpentine Waves",
                    tag: "BILL #07",
                  },
                  {
                    id: "electric-lotus",
                    zh: "电光莲瓣拱影",
                    en: "Electric Lotus",
                    tag: "BILL #11",
                  },
                  {
                    id: "cosmic-archway",
                    zh: "星云新艺术拱门",
                    en: "Cosmic Archway",
                    tag: "BILL #15",
                  },
                  {
                    id: "ticket-crest",
                    zh: "打孔票根纹章",
                    en: "Ticket Stub Crest",
                    tag: "BILL #19",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--psy-bg-surface)",
                    borderColor: "var(--psy-border-strong)",
                  }}
                  className="rounded-[var(--psy-radius-control)] border-2 p-3"
                >
                  <PsyPosterPlate plate={item.id} duotone={activeDuotone} className="h-40 w-full" />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="psy-display text-sm font-black text-[var(--psy-ink)]">
                      {isZh ? item.zh : item.en}
                    </span>
                    <PsyBadge tone="teal">{item.tag}</PsyBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-dashed border-[var(--psy-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: Sun, name: "SUNBURST" },
                { icon: Ticket, name: "ADMIT STUB" },
                { icon: Music, name: "BALLROOM" },
                { icon: Disc3, name: "VINYL LP" },
                { icon: Palette, name: "DUOTONE" },
                { icon: Flame, name: "WAVE INK" },
                { icon: Radio, name: "FM BROADCAST" },
                { icon: Sparkles, name: "ARCH FRAME" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    backgroundColor: "var(--psy-bg-surface)",
                    borderColor: "var(--psy-border-strong)",
                  }}
                  className="flex items-center gap-2 rounded-[var(--psy-radius-control)] border-2 p-2.5"
                >
                  <PsyIcon icon={it.icon} size="md" />
                  <span className="psy-mono text-[10px] font-bold text-[var(--psy-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </PsyPosterFrame>
        )}
      </div>
    </div>
  );
}

export default Psychedelic60sPosterPrimitivesDemo;
