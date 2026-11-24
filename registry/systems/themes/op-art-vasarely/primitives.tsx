import {
  Activity,
  Compass,
  Crosshair,
  Eye,
  Grid3x3,
  Layers,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";

type OpLocale = "zh" | "en";

export type OpaPlateId =
  | "vega-sphere"
  | "riley-wave"
  | "checker-vortex"
  | "axon-cubes"
  | "diamond-parity"
  | "moire-grating";

export type OpaBandTone = "white" | "surface" | "band" | "cobalt" | "ink";
export type OpaDensity = "low" | "medium" | "high";
export type OpaIconSize = "xs" | "sm" | "md" | "lg";

const OPA_ICON_SPEC: Record<OpaIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.0 },
  sm: { px: 16, stroke: 1.9 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.8 },
};

/**
 * Clean-room Atelier Cinetique Lumiere (ACL-65) 3x3 stepped-checker optical emblem.
 */
export function OpaOpticalMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        fill="var(--opa-bg-elevated)"
        stroke="var(--opa-border-strong)"
        strokeWidth="2"
      />
      <rect x="2" y="2" width="12" height="12" fill="var(--opa-ink)" />
      <rect x="26" y="2" width="12" height="12" fill="var(--opa-ink)" />
      <rect x="14" y="14" width="12" height="12" fill="var(--opa-cobalt)" />
      <rect x="17" y="17" width="6" height="6" fill="var(--opa-vermilion)" />
      <rect x="2" y="26" width="12" height="12" fill="var(--opa-ink)" />
      <rect x="26" y="26" width="12" height="12" fill="var(--opa-ink)" />
      <rect
        x="14"
        y="2"
        width="12"
        height="12"
        stroke="var(--opa-border-strong)"
        strokeWidth="1.5"
      />
      <rect
        x="2"
        y="14"
        width="12"
        height="12"
        stroke="var(--opa-border-strong)"
        strokeWidth="1.5"
      />
      <rect
        x="26"
        y="14"
        width="12"
        height="12"
        stroke="var(--opa-border-strong)"
        strokeWidth="1.5"
      />
      <rect
        x="14"
        y="26"
        width="12"
        height="12"
        stroke="var(--opa-border-strong)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Calibrated 1.9px mathematical stroke icon wrapper over lucide-react.
 */
export function OpaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: OpaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = OPA_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Horizontal optical calibration scale bar with stepped parity cells and focal squares.
 */
export function OpaPhaseScaleBar({
  phaseLabel = "PHASE 45° · 18 HZ",
  parityLabel = "PARITY +1",
  className = "",
}: {
  phaseLabel?: string;
  parityLabel?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--opa-bg-surface)",
        borderColor: "var(--opa-border-strong)",
      }}
      className={`flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-2 ${className}`}
    >
      <div className="flex items-center gap-2">
        <div
          style={{ borderColor: "var(--opa-border-strong)" }}
          className="flex h-3.5 w-24 overflow-hidden border-2"
        >
          <span className="flex-1 bg-[var(--opa-ink)]" />
          <span className="flex-1 bg-[var(--opa-bg-elevated)]" />
          <span className="flex-1 bg-[var(--opa-ink)]" />
          <span className="flex-1 bg-[var(--opa-cobalt)]" />
          <span className="flex-1 bg-[var(--opa-vermilion)]" />
          <span className="flex-1 bg-[var(--opa-gold)]" />
        </div>
        <span className="opa-mono text-[10px] font-bold tracking-[0.08em] text-[var(--opa-ink)]">
          {phaseLabel}
        </span>
      </div>
      <div className="opa-mono flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[var(--opa-cobalt-text)]">
        <OpaIcon icon={Crosshair} size="xs" />
        <span>{parityLabel}</span>
      </div>
    </div>
  );
}

/**
 * Museum optical plate wall plaque framed in sharp 2px monochrome border.
 */
export function OpaFocalPlaque({
  code,
  title,
  topology,
  frequency,
  dimensions,
  className = "",
}: {
  code: string;
  title: string;
  topology: string;
  frequency: string;
  dimensions: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--opa-bg-elevated)",
        borderColor: "var(--opa-border-strong)",
        boxShadow: "var(--opa-shadow-control)",
      }}
      className={`min-w-0 border-2 p-3.5 ${className}`}
    >
      <div className="opa-mono flex items-center justify-between gap-2 border-b-2 border-[var(--opa-border-strong)] pb-1.5 text-[10px] font-bold tracking-[0.1em] uppercase">
        <span className="text-[var(--opa-cobalt-text)]">{code}</span>
        <span className="text-[var(--opa-vermilion-text)]">{frequency}</span>
      </div>
      <div className="opa-display mt-2 text-base leading-tight font-extrabold text-[var(--opa-ink)] uppercase">
        {title}
      </div>
      <div className="mt-1 text-xs font-medium text-[var(--opa-ink-secondary)]">{topology}</div>
      <div className="opa-mono mt-1.5 text-[10.5px] font-semibold text-[var(--opa-ink-muted)]">
        {dimensions}
      </div>
    </div>
  );
}

/**
 * Six clean-room 1960s Op Art pure-SVG kinetic illusion plates with adjustable grating
 * density, phase angle, monochrome parity inversion, and Cobalt/Vermilion focal squares.
 */
export function OpaIllusionPlate({
  plate = "vega-sphere",
  density = "medium",
  phaseShift = 0,
  inverted = false,
  showCobaltFocal = true,
  showVermilionFocal = true,
  caption,
  className = "h-56 w-full",
}: {
  plate?: OpaPlateId;
  density?: OpaDensity;
  phaseShift?: number;
  inverted?: boolean;
  showCobaltFocal?: boolean;
  showVermilionFocal?: boolean;
  caption?: string;
  className?: string;
}) {
  const fg = inverted ? "var(--opa-bg-elevated)" : "var(--opa-ink)";
  const bg = inverted ? "var(--opa-ink)" : "var(--opa-bg-elevated)";
  const stepCount = density === "high" ? 11 : density === "low" ? 7 : 9;

  return (
    <div
      style={{
        backgroundColor: bg,
        borderColor: "var(--opa-border-strong)",
      }}
      className={`relative overflow-hidden border-2 ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Op Art kinetic illusion plate: ${plate}`}
      >
        <rect x="0" y="0" width="320" height="220" fill={bg} />

        {plate === "vega-sphere" && (
          <g>
            {Array.from({ length: stepCount }, (_r, row) =>
              Array.from({ length: stepCount + 3 }, (_c, col) => {
                const cols = stepCount + 3;
                const cellW = 320 / cols;
                const cellH = 220 / stepCount;
                const cx = (col + 0.5) * cellW;
                const cy = (row + 0.5) * cellH;
                const dx = (cx - 160) / 110;
                const dy = (cy - 110) / 88;
                const dist = Math.hypot(dx, dy);
                const bulge = Math.max(0.28, 1.05 - dist * 0.58);
                const parity = (row + col) % 2 === 0;
                const isCore = dist < 0.24;
                const isRing = dist >= 0.24 && dist < 0.46;
                let fill = parity ? fg : bg;
                if (isCore && showVermilionFocal) {
                  fill = "var(--opa-vermilion)";
                } else if (isRing && parity && showCobaltFocal) {
                  fill = "var(--opa-cobalt)";
                }
                const rw = cellW * (0.46 + bulge * 0.44);
                const rh = cellH * (0.46 + bulge * 0.44);
                const shiftX = Math.sin(((phaseShift + row * 18) * Math.PI) / 180) * 2.5;
                return (
                  <g key={`${row}-${col}`}>
                    <rect
                      x={col * cellW}
                      y={row * cellH}
                      width={cellW}
                      height={cellH}
                      fill={parity ? bg : fg}
                    />
                    <rect
                      x={cx - rw / 2 + shiftX}
                      y={cy - rh / 2}
                      width={rw}
                      height={rh}
                      fill={fill}
                      stroke={fg}
                      strokeWidth="0.6"
                    />
                  </g>
                );
              })
            )}
          </g>
        )}

        {plate === "riley-wave" && (
          <g>
            {Array.from({ length: stepCount * 2 + 4 }, (_, i) => {
              const total = stepCount * 2 + 4;
              const xBase = (i / total) * 340 - 10;
              const amp = 14 + Math.sin(((i * 22 + phaseShift) * Math.PI) / 180) * 9;
              const strokeW = i % 2 === 0 ? 6.5 : 3.2;
              const isCobaltLine = showCobaltFocal && i === Math.floor(total / 2);
              const isVermilionLine = showVermilionFocal && i === Math.floor(total / 2) + 2;
              const strokeColor = isCobaltLine
                ? "var(--opa-cobalt)"
                : isVermilionLine
                  ? "var(--opa-vermilion)"
                  : fg;
              const d = `M ${xBase} -6 Q ${xBase + amp} 52 ${xBase - amp * 0.4} 110 T ${xBase + amp * 0.6} 226`;
              return <path key={i} d={d} stroke={strokeColor} strokeWidth={strokeW} fill="none" />;
            })}
          </g>
        )}

        {plate === "checker-vortex" && (
          <g>
            {Array.from({ length: stepCount }, (_, idx) => {
              const ratio = 1 - idx / (stepCount + 1);
              const w = 296 * ratio;
              const h = 196 * ratio;
              const x = 160 - w / 2;
              const y = 110 - h / 2;
              const rot = (idx * 7 + phaseShift * 0.3) * (idx % 2 === 0 ? 1 : -1);
              const isEven = idx % 2 === 0;
              let fill = isEven ? fg : bg;
              if (idx === stepCount - 2 && showCobaltFocal) fill = "var(--opa-cobalt)";
              if (idx === stepCount - 1 && showVermilionFocal) fill = "var(--opa-vermilion)";
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill={fill}
                  stroke={fg}
                  strokeWidth="1.5"
                  transform={`rotate(${rot} 160 110)`}
                />
              );
            })}
          </g>
        )}

        {plate === "axon-cubes" && (
          <g>
            {Array.from({ length: 4 }, (_r, r) =>
              Array.from({ length: 6 }, (_c, c) => {
                const size = density === "high" ? 22 : density === "low" ? 30 : 26;
                const x = 44 + c * size * 1.85 + (r % 2 === 0 ? 0 : size * 0.92);
                const y = 32 + r * size * 1.65;
                const isCobalt = showCobaltFocal && r === 1 && c === 2;
                const isVermilion = showVermilionFocal && r === 2 && c === 3;
                const topFill = isCobalt
                  ? "var(--opa-cobalt)"
                  : isVermilion
                    ? "var(--opa-vermilion)"
                    : "var(--opa-bg-surface)";
                const leftFill = fg;
                const rightFill = bg;
                const h = size * 0.55;
                const w = size * 0.9;
                const shift = (phaseShift % 15) * 0.35;
                return (
                  <g key={`${r}-${c}`} transform={`translate(${x + shift}, ${y})`}>
                    <polygon
                      points={`0,${-size} ${w},${-h} 0,0 ${-w},${-h}`}
                      fill={topFill}
                      stroke={fg}
                      strokeWidth="1.4"
                    />
                    <polygon
                      points={`${-w},${-h} 0,0 0,${size} ${-w},${h}`}
                      fill={leftFill}
                      stroke={fg}
                      strokeWidth="1.4"
                    />
                    <polygon
                      points={`0,0 ${w},${-h} ${w},${h} 0,${size}`}
                      fill={rightFill}
                      stroke={fg}
                      strokeWidth="1.4"
                    />
                  </g>
                );
              })
            )}
          </g>
        )}

        {plate === "diamond-parity" && (
          <g>
            {Array.from({ length: 4 }, (_r, row) =>
              Array.from({ length: 6 }, (_c, col) => {
                const w = 320 / 6;
                const h = 220 / 4;
                const x = col * w;
                const y = row * h;
                const cx = x + w / 2;
                const cy = y + h / 2;
                const parity = (row + col) % 2 === 0;
                const isCobalt = showCobaltFocal && row === 1 && col === 2;
                const isVermilion = showVermilionFocal && row === 2 && col === 3;
                const innerFill = isCobalt
                  ? "var(--opa-cobalt)"
                  : isVermilion
                    ? "var(--opa-vermilion)"
                    : parity
                      ? bg
                      : fg;
                const scale = density === "high" ? 0.36 : density === "low" ? 0.24 : 0.3;
                const dx = w * scale;
                const dy = h * scale;
                return (
                  <g key={`${row}-${col}`}>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      fill={parity ? fg : bg}
                      stroke={fg}
                      strokeWidth="1"
                    />
                    <polygon
                      points={`${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`}
                      fill={innerFill}
                      transform={`rotate(${phaseShift} ${cx} ${cy})`}
                    />
                  </g>
                );
              })
            )}
          </g>
        )}

        {plate === "moire-grating" && (
          <g>
            {Array.from({ length: stepCount * 3 }, (_, i) => {
              const x = (i / (stepCount * 3)) * 320;
              return (
                <line key={`v-${i}`} x1={x} y1={0} x2={x} y2={220} stroke={fg} strokeWidth="2.4" />
              );
            })}
            <g transform={`rotate(${8 + phaseShift * 0.25} 160 110)`}>
              {Array.from({ length: stepCount * 3 }, (_, i) => {
                const x = (i / (stepCount * 3)) * 360 - 20;
                return (
                  <line
                    key={`r-${i}`}
                    x1={x}
                    y1={-40}
                    x2={x}
                    y2={260}
                    stroke={showCobaltFocal ? "var(--opa-cobalt)" : fg}
                    strokeWidth="2.2"
                  />
                );
              })}
            </g>
            {showVermilionFocal && (
              <g>
                <rect
                  x="130"
                  y="80"
                  width="60"
                  height="60"
                  fill="var(--opa-vermilion)"
                  stroke={fg}
                  strokeWidth="2.5"
                />
                <rect
                  x="146"
                  y="96"
                  width="28"
                  height="28"
                  fill={showCobaltFocal ? "var(--opa-cobalt)" : bg}
                  stroke={fg}
                  strokeWidth="2"
                />
              </g>
            )}
          </g>
        )}
      </svg>

      {caption && (
        <div
          style={{
            backgroundColor: "var(--opa-bg-elevated)",
            borderColor: "var(--opa-border-strong)",
            color: "var(--opa-ink)",
          }}
          className="opa-mono absolute bottom-2 left-2 border-2 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
        >
          {caption}
        </div>
      )}
    </div>
  );
}

/**
 * Signature 2px sharp-cornered Op Art exhibition frame with optional header band tone.
 */
export function OpaChamberFrame({
  code,
  phase,
  title,
  band = "surface",
  children,
  className = "",
}: {
  code?: string;
  phase?: string;
  title?: string;
  band?: OpaBandTone;
  children: React.ReactNode;
  className?: string;
}) {
  const headerStyles: Record<OpaBandTone, { bg: string; fg: string; sub: string }> = {
    white: {
      bg: "var(--opa-bg-elevated)",
      fg: "var(--opa-ink)",
      sub: "var(--opa-cobalt-text)",
    },
    surface: {
      bg: "var(--opa-bg-surface)",
      fg: "var(--opa-ink)",
      sub: "var(--opa-cobalt-text)",
    },
    band: {
      bg: "var(--opa-bg-band)",
      fg: "var(--opa-ink)",
      sub: "var(--opa-cobalt-text)",
    },
    cobalt: {
      bg: "var(--opa-cobalt)",
      fg: "var(--opa-on-cobalt)",
      sub: "var(--opa-on-cobalt)",
    },
    ink: {
      bg: "var(--opa-ink)",
      fg: "var(--opa-on-ink)",
      sub: "var(--opa-on-ink)",
    },
  };
  const tone = headerStyles[band];

  return (
    <section className={`opa-frame min-w-0 overflow-hidden ${className}`}>
      {(code || title || phase) && (
        <div
          style={{
            backgroundColor: tone.bg,
            color: tone.fg,
            borderColor: "var(--opa-border-strong)",
          }}
          className="border-b-2 px-4 py-3 sm:px-5"
        >
          {(code || phase) && (
            <div className="opa-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] uppercase">
              <span style={{ color: tone.sub }}>{code}</span>
              <span style={{ color: tone.fg }}>{phase}</span>
            </div>
          )}
          {title && (
            <h2 className="opa-display mt-1 text-lg leading-tight font-extrabold uppercase sm:text-xl">
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export interface OpaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "vermilion" | "emerald" | "gold" | "ink" | "chamber" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Zero-radius 2px-bordered Op Art focal button with discrete press-snap and loading state.
 */
export function OpaButton({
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
}: OpaButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    NonNullable<OpaButtonProps["variant"]>,
    { bg: string; hoverBg: string; fg: string; border: string; shadow: string }
  > = {
    cobalt: {
      bg: "var(--opa-cobalt)",
      hoverBg: "var(--opa-cobalt-hover)",
      fg: "var(--opa-on-cobalt)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    vermilion: {
      bg: "var(--opa-vermilion)",
      hoverBg: "var(--opa-vermilion-hover)",
      fg: "var(--opa-on-vermilion)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    emerald: {
      bg: "var(--opa-emerald)",
      hoverBg: "var(--opa-emerald-hover)",
      fg: "var(--opa-on-emerald)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    gold: {
      bg: "var(--opa-gold)",
      hoverBg: "var(--opa-gold-hover)",
      fg: "var(--opa-on-gold)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    ink: {
      bg: "var(--opa-ink)",
      hoverBg: "var(--opa-ink-secondary)",
      fg: "var(--opa-on-ink)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    chamber: {
      bg: "var(--opa-bg-elevated)",
      hoverBg: "var(--opa-bg-surface)",
      fg: "var(--opa-ink)",
      border: "var(--opa-border-strong)",
      shadow: "var(--opa-shadow-control)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--opa-bg-surface)",
      fg: "var(--opa-ink)",
      border: "var(--opa-border)",
      shadow: "none",
    },
  };

  const sizes: Record<NonNullable<OpaButtonProps["size"]>, string> = {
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
      className={`opa-transition inline-flex cursor-pointer items-center justify-center gap-2 border-2 font-bold tracking-[0.04em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--opa-cobalt)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 ${sizes[size]} ${className}`}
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

export interface OpaInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Crisp 2px optical input field with accessible vermilion role="alert" error messaging.
 */
export function OpaInput({ id, label, hint, error, className = "", ...rest }: OpaInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="opa-mono block text-[11px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--opa-bg-elevated)",
          color: "var(--opa-ink)",
          borderColor: error ? "var(--opa-vermilion)" : "var(--opa-border-strong)",
        }}
        className="opa-transition min-h-10 w-full border-2 px-3 py-2 text-sm font-medium placeholder:text-[var(--opa-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--opa-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="opa-mono text-[11px] font-bold text-[var(--opa-vermilion-text)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--opa-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Sharp zero-radius optical focal badge calibrated >= 5.49:1 WCAG AA across all modes.
 */
export function OpaBadge({
  tone = "cobalt",
  children,
  className = "",
}: {
  tone?: "cobalt" | "vermilion" | "emerald" | "gold" | "ink" | "surface";
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<NonNullable<typeof tone>, { bg: string; fg: string; border: string }> = {
    cobalt: {
      bg: "var(--opa-cobalt-soft)",
      fg: "var(--opa-cobalt-text)",
      border: "var(--opa-cobalt)",
    },
    vermilion: {
      bg: "var(--opa-vermilion-soft)",
      fg: "var(--opa-vermilion-text)",
      border: "var(--opa-vermilion)",
    },
    emerald: {
      bg: "var(--opa-emerald-soft)",
      fg: "var(--opa-emerald-text)",
      border: "var(--opa-emerald)",
    },
    gold: {
      bg: "var(--opa-gold)",
      fg: "var(--opa-on-gold)",
      border: "var(--opa-border-strong)",
    },
    ink: {
      bg: "var(--opa-ink)",
      fg: "var(--opa-on-ink)",
      border: "var(--opa-border-strong)",
    },
    surface: {
      bg: "var(--opa-bg-surface)",
      fg: "var(--opa-ink)",
      border: "var(--opa-border-strong)",
    },
  };

  const c = map[tone];
  return (
    <span
      style={{ backgroundColor: c.bg, color: c.fg, borderColor: c.border }}
      className={`opa-mono inline-flex items-center gap-1 border-2 px-2 py-0.5 text-[10px] leading-tight font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Controlled vestibular-safe optical moire calibration loader bar.
 */
export function OpaLoader({
  label = "CALIBRATING PHASE...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`space-y-1.5 ${className}`}>
      <div className="opa-mono flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[var(--opa-ink-muted)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--opa-cobalt-text)]">ACL-65</span>
      </div>
      <div
        style={{
          backgroundColor: "var(--opa-bg-recess)",
          borderColor: "var(--opa-border-strong)",
        }}
        className="relative h-3 w-full overflow-hidden border-2"
      >
        <div
          style={{ backgroundColor: "var(--opa-cobalt)" }}
          className="opa-moire-scan absolute inset-y-0 left-0 w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Sharp monochrome parity tab bar snapping active items into solid optical ink.
 */
export function OpaTabs<T extends string>({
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
        backgroundColor: "var(--opa-bg-surface)",
        borderColor: "var(--opa-border-strong)",
      }}
      className={`inline-flex max-w-full flex-wrap border-2 p-1 ${className}`}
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
              backgroundColor: active ? "var(--opa-ink)" : "transparent",
              color: active ? "var(--opa-on-ink)" : "var(--opa-ink)",
            }}
            className="opa-mono opa-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--opa-cobalt)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  backgroundColor: active ? "var(--opa-gold)" : "var(--opa-bg-elevated)",
                  color: active ? "var(--opa-on-gold)" : "var(--opa-ink)",
                  borderColor: "var(--opa-border-strong)",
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
 * Crisp square optical toggle switch with cobalt active lock.
 */
export function OpaSwitch({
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
        <div className="text-sm font-bold text-[var(--opa-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--opa-ink-muted)]">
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
          backgroundColor: checked ? "var(--opa-cobalt)" : "var(--opa-bg-recess)",
          borderColor: "var(--opa-border-strong)",
        }}
        className="opa-transition relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--opa-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--opa-on-cobalt)" : "var(--opa-ink)",
          }}
          className={`opa-transition block h-5 w-5 ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

/**
 * Interactive Op Art Vasarely Primitives Lab default export.
 */
export function OpArtVasarelyPrimitivesDemo({ locale = "zh" }: { locale?: OpLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "plates">("tokens");
  const [demoInput, setDemoInput] = React.useState("ACL65-VEGA-09");
  const [demoError, setDemoError] = React.useState(false);
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [moireBackdrop, setMoireBackdrop] = React.useState(true);
  const [cobaltFocal, setCobaltFocal] = React.useState(true);

  const swatches = [
    {
      name: isZh ? "光学纯白 / 暗室黑曜" : "Optical White / Obsidian",
      token: "--opa-bg",
      bg: "var(--opa-bg)",
      fg: "var(--opa-ink)",
    },
    {
      name: isZh ? "瓦萨雷利钴蓝" : "Vasarely Cobalt",
      token: "--opa-cobalt",
      bg: "var(--opa-cobalt)",
      fg: "var(--opa-on-cobalt)",
    },
    {
      name: isZh ? "动感朱红" : "Kinetic Vermilion",
      token: "--opa-vermilion",
      bg: "var(--opa-vermilion)",
      fg: "var(--opa-on-vermilion)",
    },
    {
      name: isZh ? "视差翠绿" : "Parallax Emerald",
      token: "--opa-emerald",
      bg: "var(--opa-emerald)",
      fg: "var(--opa-on-emerald)",
    },
    {
      name: isZh ? "光学金块 (AAA)" : "Optical Gold (AAA)",
      token: "--opa-gold",
      bg: "var(--opa-gold)",
      fg: "var(--opa-on-gold)",
    },
    {
      name: isZh ? "光学主墨块" : "Optical Ink Slab",
      token: "--opa-ink",
      bg: "var(--opa-ink)",
      fg: "var(--opa-on-ink)",
    },
  ];

  return (
    <div
      className={`opa-root min-h-full w-full overflow-x-hidden ${moireBackdrop ? "opa-checker-field" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="opa-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <OpaOpticalMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="opa-mono text-[10px] font-bold tracking-[0.14em] text-[var(--opa-cobalt-text)] uppercase">
                TN-THEME-091 · OP ART VASARELY PRIMITIVES
              </div>
              <h1 className="opa-display text-lg font-extrabold text-[var(--opa-ink)] uppercase sm:text-2xl">
                {isZh ? "欧普光动几何原语实验室" : "Op Art Kinetic Primitives Lab"}
              </h1>
            </div>
          </div>
          <OpaTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "tokens", label: isZh ? "色阶与光栅" : "Tokens & Moire", count: 6 },
              { id: "controls", label: isZh ? "七态控件" : "7-State Controls", count: 7 },
              { id: "plates", label: isZh ? "欧普图版" : "Illusion Plates", count: 6 },
            ]}
          />
        </header>

        {activeTab === "tokens" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <OpaChamberFrame
              code="PALETTE · WCAG AA+"
              phase="19.43:1 LIGHT · 18.16:1 DARK"
              title={
                isZh ? "极性单色与光学焦点方块" : "Monochrome Polarity & Optical Focal Squares"
              }
              band="band"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {swatches.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--opa-border-strong)",
                    }}
                    className="border-2 p-3.5"
                  >
                    <div className="opa-mono text-[10px] font-bold tracking-[0.1em] uppercase">
                      {sw.token}
                    </div>
                    <div className="opa-display mt-1 text-sm font-extrabold uppercase">
                      {sw.name}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <OpaPhaseScaleBar
                  phaseLabel="MOIRE GRATING · 45° STEP"
                  parityLabel={isZh ? "全配对 >= 5.49:1" : "ALL PAIRS >= 5.49:1"}
                />
              </div>
            </OpaChamberFrame>

            <OpaChamberFrame
              code="PURE-CSS PATTERNS"
              phase="ZERO RASTER BITMAPS"
              title={isZh ? "纯 CSS 摩尔波纹与棋盘矩阵" : "Pure-CSS Moire & Checker Matrices"}
              band="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-3">
                {[
                  { cls: "opa-checker-field", label: ".opa-checker-field" },
                  { cls: "opa-moire-vertical", label: ".opa-moire-vertical" },
                  { cls: "opa-moire-wave", label: ".opa-moire-wave" },
                  { cls: "opa-axon-grid", label: ".opa-axon-grid" },
                ].map((pat) => (
                  <div
                    key={pat.cls}
                    style={{ borderColor: "var(--opa-border-strong)" }}
                    className={`flex h-14 items-center justify-between border-2 px-3 ${pat.cls}`}
                  >
                    <span
                      style={{
                        backgroundColor: "var(--opa-bg-elevated)",
                        borderColor: "var(--opa-border-strong)",
                      }}
                      className="opa-mono border px-2 py-0.5 text-[10.5px] font-bold text-[var(--opa-ink)]"
                    >
                      {pat.label}
                    </span>
                    <OpaBadge tone="cobalt">CSS</OpaBadge>
                  </div>
                ))}
              </div>
            </OpaChamberFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <OpaChamberFrame
              code="INTERACTION · 120MS SNAP"
              phase="7-STATE MATRIX"
              title={isZh ? "锐角焦点按钮与徽章" : "Sharp Focal Buttons & Badges"}
              band="surface"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <OpaButton variant="cobalt" onClick={() => setCobaltFocal((v) => !v)}>
                  <OpaIcon icon={Eye} size="xs" />
                  <span>{isZh ? "瓦萨雷利钴蓝" : "Vasarely Cobalt"}</span>
                </OpaButton>
                <OpaButton variant="vermilion" onClick={() => setDemoError((v) => !v)}>
                  <span>{isZh ? "动感朱红" : "Kinetic Vermilion"}</span>
                </OpaButton>
                <OpaButton variant="emerald">{isZh ? "视差翠绿" : "Parallax Emerald"}</OpaButton>
                <OpaButton variant="gold">{isZh ? "光学金 AAA" : "Optical Gold"}</OpaButton>
                <OpaButton variant="ink">{isZh ? "单色反演" : "Invert Ink"}</OpaButton>
                <OpaButton
                  variant="chamber"
                  loading={demoLoading}
                  onClick={() => setDemoLoading((v) => !v)}
                >
                  <span>{isZh ? "相位加载" : "Toggle Loading"}</span>
                </OpaButton>
                <OpaButton variant="chamber" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </OpaButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-[var(--opa-border-strong)] pt-4">
                <OpaBadge tone="cobalt">VEGA SPHERE</OpaBadge>
                <OpaBadge tone="vermilion">PHASE ALERT</OpaBadge>
                <OpaBadge tone="emerald">CALIBRATED</OpaBadge>
                <OpaBadge tone="gold">11.57:1 AAA</OpaBadge>
                <OpaBadge tone="ink">PARITY -1</OpaBadge>
                <OpaBadge tone="surface">0PX RADIUS</OpaBadge>
              </div>

              <div className="mt-5">
                <OpaLoader
                  label={isZh ? "正在校准光学摩尔相位..." : "CALIBRATING MOIRE PHASE..."}
                />
              </div>
            </OpaChamberFrame>

            <OpaChamberFrame
              code="INPUTS & SWITCHES"
              phase="ACCESSIBLE ALERTS"
              title={isZh ? "光学参数录入与开关" : "Optical Input & Switch Boundary"}
              band="band"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <OpaInput
                  label={isZh ? "图版坐标编码" : "Plate Coordinate Code"}
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  hint={
                    isZh
                      ? "点击“动感朱红”切换无障碍报错态（role=alert）。"
                      : "Click Kinetic Vermilion to toggle accessible role=alert state."
                  }
                  error={
                    demoError
                      ? isZh
                        ? "坐标偏差：编码须以 ACL65- 开头并包含相位编号。"
                        : "Coordinate fault: code must begin with ACL65- prefix."
                      : undefined
                  }
                />
                <div className="space-y-3 border-t-2 border-[var(--opa-border-strong)] pt-4">
                  <OpaSwitch
                    checked={moireBackdrop}
                    onChange={setMoireBackdrop}
                    label={isZh ? "展壁棋盘光栅背景" : "Gallery Checker Backdrop"}
                    description={
                      isZh
                        ? "在阅读框外开启低饱和纯 CSS 阶梯棋盘。"
                        : "Toggle subtle pure-CSS monochrome checker wall outside cards."
                    }
                  />
                  <OpaSwitch
                    checked={cobaltFocal}
                    onChange={setCobaltFocal}
                    label={isZh ? "钴蓝焦点方块高亮" : "Cobalt Focal Highlight"}
                    description={
                      isZh
                        ? "在 SVG 欧普图版中心注入瓦萨雷利钴蓝方块。"
                        : "Inject Vasarely Cobalt optical focal square into SVG plates."
                    }
                  />
                </div>
              </div>
            </OpaChamberFrame>
          </div>
        )}

        {activeTab === "plates" && (
          <OpaChamberFrame
            code="SVG ILLUSION PLATES · 1.9PX STROKE"
            phase="6 CLEAN-ROOM OP ARTWORKS"
            title={
              isZh ? "纯 SVG 欧普视错觉图版与图标刻度" : "Pure-SVG Op Art Plates & 1.9px Icons"
            }
            band="cobalt"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "vega-sphere",
                    zh: "维加球面矩阵",
                    en: "Vega Sphere Matrix",
                    tag: "ACL-01",
                  },
                  { id: "riley-wave", zh: "赖利摩尔波浪", en: "Riley Moire Wave", tag: "ACL-02" },
                  { id: "checker-vortex", zh: "阶梯棋盘漩涡", en: "Checker Vortex", tag: "ACL-03" },
                  { id: "axon-cubes", zh: "轴测立方阵", en: "Axonometric Cubes", tag: "ACL-04" },
                  { id: "diamond-parity", zh: "菱形奇偶矩阵", en: "Diamond Parity", tag: "ACL-05" },
                  {
                    id: "moire-grating",
                    zh: "双角摩尔光栅",
                    en: "Dual Moire Grating",
                    tag: "ACL-06",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--opa-bg-surface)",
                    borderColor: "var(--opa-border-strong)",
                  }}
                  className="border-2 p-3"
                >
                  <OpaIllusionPlate
                    plate={item.id}
                    showCobaltFocal={cobaltFocal}
                    className="h-40 w-full"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="opa-display text-sm font-extrabold text-[var(--opa-ink)] uppercase">
                      {isZh ? item.zh : item.en}
                    </span>
                    <OpaBadge tone="cobalt">{item.tag}</OpaBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--opa-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: Grid3x3, name: "VEGA GRID" },
                { icon: Eye, name: "OPTICAL EYE" },
                { icon: Activity, name: "WAVE PHASE" },
                { icon: Crosshair, name: "PARITY LOCK" },
                { icon: Layers, name: "MOIRE PLANE" },
                { icon: Compass, name: "AXON ANGLE" },
                { icon: SlidersHorizontal, name: "FREQ STEP" },
                { icon: Sparkles, name: "FOCAL CUBE" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    backgroundColor: "var(--opa-bg-surface)",
                    borderColor: "var(--opa-border-strong)",
                  }}
                  className="flex items-center gap-2 border-2 p-2.5"
                >
                  <OpaIcon icon={it.icon} size="md" />
                  <span className="opa-mono text-[10px] font-bold text-[var(--opa-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </OpaChamberFrame>
        )}
      </div>
    </div>
  );
}

export default OpArtVasarelyPrimitivesDemo;
