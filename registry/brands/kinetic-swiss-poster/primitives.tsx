import {
  AudioWaveform,
  Compass,
  Disc3,
  Grid2x2,
  Music2,
  Radio,
  SlidersHorizontal,
  Ticket,
} from "lucide-react";
import * as React from "react";

type KineticLocale = "zh" | "en";

export type KntPosterId =
  | "acoustic-arcs"
  | "diagonal-crescendo"
  | "staccato-bars"
  | "polyphonic-spiral"
  | "phase-shift"
  | "counterpoint-blocks";

export type KntAccentTone = "cobalt" | "vermilion" | "ochre" | "teal";
export type KntRatioMode = "sqrt2" | "fibonacci" | "harmonic";
export type KntIconSize = "xs" | "sm" | "md" | "lg";

const KNT_ICON_SPEC: Record<KntIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

const RATIO_STEPS: Record<KntRatioMode, ReadonlyArray<number>> = {
  sqrt2: [10, 14, 20, 28, 40],
  fibonacci: [8, 13, 21, 34, 55],
  harmonic: [8, 16, 24, 32, 48],
};

/**
 * Clean-room Klanghalle Limmat (KHL · 1964) kinetic geometric poster emblem.
 */
export function KntHallMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        fill="var(--knt-bg-elevated)"
        stroke="var(--knt-border-strong)"
        strokeWidth="2"
      />
      <g clipPath="url(#knt-mark-clip)">
        <defs>
          <clipPath id="knt-mark-clip">
            <rect x="2" y="2" width="40" height="40" />
          </clipPath>
        </defs>
        <g transform="rotate(-30 22 22)">
          <rect x="6" y="-8" width="5" height="60" fill="var(--knt-ink)" />
          <rect x="14" y="-8" width="8" height="60" fill="var(--knt-cobalt)" />
          <rect x="25" y="-8" width="12" height="60" fill="var(--knt-vermilion)" />
        </g>
        <path d="M 6 38 A 18 18 0 0 1 24 20" stroke="var(--knt-bg-elevated)" strokeWidth="3.5" />
      </g>
    </svg>
  );
}

/**
 * Decisive 1.75px geometric concert-poster icon wrapper over lucide-react.
 */
export function KntIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KntIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = KNT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Monumental edge-cropped grotesk display numeral (always render inside overflow-hidden frame).
 */
export function KntCroppedNumeral({
  value,
  tone = "ink",
  size = "lg",
  className = "",
}: {
  value: string;
  tone?: "ink" | KntAccentTone;
  size?: "md" | "lg" | "xl";
  className?: string;
}) {
  const colorVar =
    tone === "cobalt"
      ? "var(--knt-cobalt)"
      : tone === "vermilion"
        ? "var(--knt-vermilion)"
        : tone === "ochre"
          ? "var(--knt-ochre)"
          : tone === "teal"
            ? "var(--knt-teal)"
            : "var(--knt-ink)";

  const sizeClass =
    size === "md"
      ? "text-[56px] sm:text-[68px]"
      : size === "xl"
        ? "text-[88px] sm:text-[124px]"
        : "text-[72px] sm:text-[96px]";

  return (
    <span
      style={{ color: colorVar }}
      className={`knt-numeral block leading-[0.78] font-black select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {value}
    </span>
  );
}

/**
 * Mathematically-stepped kinetic typographic bars encoding √2, Fibonacci, or harmonic intervals.
 */
export function KntKineticBars({
  ratio = "sqrt2",
  orientation = "horizontal",
  accent = "cobalt",
  className = "",
}: {
  ratio?: KntRatioMode;
  orientation?: "horizontal" | "vertical";
  accent?: KntAccentTone;
  className?: string;
}) {
  const weights = RATIO_STEPS[ratio];
  const primaryFill =
    accent === "vermilion"
      ? "var(--knt-vermilion)"
      : accent === "ochre"
        ? "var(--knt-ochre)"
        : accent === "teal"
          ? "var(--knt-teal)"
          : "var(--knt-cobalt)";

  const secondaryFill = accent === "vermilion" ? "var(--knt-cobalt)" : "var(--knt-vermilion)";

  if (orientation === "vertical") {
    return (
      <div className={`flex h-24 items-end gap-1.5 ${className}`} aria-hidden="true">
        {weights.map((w, idx) => (
          <span
            key={`${ratio}-v-${w}`}
            style={{
              height: `${Math.min(100, Math.round((w / weights[weights.length - 1]) * 100))}%`,
              backgroundColor:
                idx === 2 ? primaryFill : idx === 3 ? secondaryFill : "var(--knt-ink)",
            }}
            className="knt-transition flex-1"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`flex h-3 w-full gap-1.5 ${className}`} aria-hidden="true">
      {weights.map((w, idx) => (
        <span
          key={`${ratio}-h-${w}`}
          style={{
            flexGrow: w,
            backgroundColor: idx === 1 ? primaryFill : idx === 2 ? secondaryFill : "var(--knt-ink)",
          }}
          className="knt-transition h-full"
        />
      ))}
    </div>
  );
}

/**
 * Six clean-room pure-SVG 1960s Swiss Kinetic Concert Poster compositions.
 * Supports live diagonal axis rotation, mathematical grid hairlines, and cropped numeral watermark.
 */
export function KntPosterStage({
  composition,
  angle = 30,
  numeral = "64",
  showGrid = true,
  className = "h-64 w-full",
}: {
  composition: KntPosterId;
  angle?: number;
  numeral?: string;
  showGrid?: boolean;
  className?: string;
}) {
  const clipId = React.useId();

  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      className={className}
      role="img"
      aria-label={`Kinetic Swiss concert poster: ${composition}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="320" height="260" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Stark poster canvas */}
        <rect x="0" y="0" width="320" height="260" fill="var(--knt-bg-elevated)" />

        {/* Optional Swiss orthogonal + 45-degree acoustic grid */}
        {showGrid ? (
          <g stroke="var(--knt-ink)" strokeOpacity="0.09" strokeWidth="0.8">
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="260" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={`hy-${y}`} x1="0" y1={y} x2="320" y2={y} />
            ))}
            <line x1="0" y1="260" x2="260" y2="0" strokeDasharray="3 3" />
          </g>
        ) : null}

        {/* Oversized cropped background numeral */}
        <text
          x="166"
          y="234"
          fill="var(--knt-ink)"
          fillOpacity="0.1"
          fontSize="164"
          fontWeight="900"
          letterSpacing="-10"
          fontFamily='"Space Grotesk", "Archivo", sans-serif'
        >
          {numeral}
        </text>

        {composition === "acoustic-arcs" && (
          <g transform={`rotate(${-angle} 160 130)`}>
            {/* Concentric Beethoven / Musica Viva style acoustic arcs */}
            <path d="M 30 220 A 150 150 0 0 1 180 70" stroke="var(--knt-ink)" strokeWidth="22" />
            <path d="M 58 220 A 122 122 0 0 1 180 98" stroke="var(--knt-cobalt)" strokeWidth="18" />
            <path
              d="M 84 220 A 96 96 0 0 1 180 124"
              stroke="var(--knt-vermilion)"
              strokeWidth="14"
            />
            <path d="M 108 220 A 72 72 0 0 1 180 148" stroke="var(--knt-ink)" strokeWidth="10" />
            <path d="M 128 220 A 52 52 0 0 1 180 168" stroke="var(--knt-cobalt)" strokeWidth="6" />
            <circle cx="180" cy="220" r="18" fill="var(--knt-vermilion)" />
          </g>
        )}

        {composition === "diagonal-crescendo" && (
          <g transform={`rotate(${-angle} 160 130)`}>
            {/* √2 Mathematically-stepped diagonal acoustic bars */}
            <rect x="34" y="-60" width="8" height="380" fill="var(--knt-ink)" />
            <rect x="52" y="-60" width="12" height="380" fill="var(--knt-cobalt)" />
            <rect x="76" y="-60" width="18" height="380" fill="var(--knt-ink)" />
            <rect x="108" y="-60" width="26" height="380" fill="var(--knt-vermilion)" />
            <rect x="150" y="-60" width="38" height="380" fill="var(--knt-cobalt)" />
            <rect x="206" y="-60" width="54" height="380" fill="var(--knt-ink)" />
          </g>
        )}

        {composition === "staccato-bars" && (
          <g transform={`rotate(${-angle * 0.6} 160 130)`}>
            {/* Syncopated staccato vertical & horizontal percussion blocks */}
            {[
              { x: 26, y: 34, w: 34, h: 192, fill: "var(--knt-ink)" },
              { x: 68, y: 74, w: 28, h: 152, fill: "var(--knt-cobalt)" },
              { x: 104, y: 24, w: 42, h: 112, fill: "var(--knt-vermilion)" },
              { x: 104, y: 148, w: 42, h: 78, fill: "var(--knt-ink)" },
              { x: 156, y: 58, w: 54, h: 168, fill: "var(--knt-cobalt)" },
              { x: 220, y: 26, w: 26, h: 86, fill: "var(--knt-ink)" },
              { x: 220, y: 124, w: 72, h: 102, fill: "var(--knt-vermilion)" },
              { x: 256, y: 26, w: 36, h: 86, fill: "var(--knt-ochre)" },
            ].map((b) => (
              <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.fill} />
            ))}
          </g>
        )}

        {composition === "polyphonic-spiral" && (
          <g transform={`rotate(${angle} 160 130)`}>
            {/* Interlocking quarter-circle polyphony */}
            <circle cx="136" cy="130" r="88" stroke="var(--knt-ink)" strokeWidth="18" />
            <circle
              cx="184"
              cy="130"
              r="68"
              stroke="var(--knt-cobalt)"
              strokeWidth="16"
              strokeDasharray="160 60"
            />
            <circle
              cx="154"
              cy="130"
              r="42"
              stroke="var(--knt-vermilion)"
              strokeWidth="14"
              strokeDasharray="110 42"
            />
            <rect x="148" y="20" width="12" height="220" fill="var(--knt-ink)" />
            <circle cx="154" cy="130" r="14" fill="var(--knt-cobalt)" />
          </g>
        )}

        {composition === "phase-shift" && (
          <g transform={`rotate(${-angle * 0.8} 160 130)`}>
            {/* Two overlapping harmonic combs drifting out of phase */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <g key={i}>
                <rect
                  x={28 + i * 38}
                  y={22 + i * 10}
                  width="18"
                  height="168"
                  fill={i % 2 === 0 ? "var(--knt-ink)" : "var(--knt-cobalt)"}
                />
                <rect
                  x={42 + i * 38}
                  y={66 - i * 8}
                  width="10"
                  height="148"
                  fill="var(--knt-vermilion)"
                  fillOpacity="0.92"
                />
              </g>
            ))}
          </g>
        )}

        {composition === "counterpoint-blocks" && (
          <g transform={`rotate(${angle * 0.5} 160 130)`}>
            {/* Armin Hofmann inspired figure-ground counterpoint squares */}
            <rect x="24" y="24" width="118" height="118" fill="var(--knt-ink)" />
            <circle cx="83" cy="83" r="38" fill="var(--knt-bg-elevated)" />
            <rect x="152" y="24" width="144" height="66" fill="var(--knt-cobalt)" />
            <rect x="152" y="100" width="66" height="136" fill="var(--knt-vermilion)" />
            <rect x="228" y="100" width="68" height="64" fill="var(--knt-ink)" />
            <rect x="228" y="174" width="68" height="62" fill="var(--knt-teal)" />
            <rect
              x="24"
              y="152"
              width="118"
              height="84"
              fill="var(--knt-bg-surface)"
              stroke="var(--knt-ink)"
              strokeWidth="4"
            />
            <line
              x1="24"
              y1="152"
              x2="142"
              y2="236"
              stroke="var(--knt-vermilion)"
              strokeWidth="6"
            />
          </g>
        )}

        {/* Crisp 2px outer poster frame */}
        <rect
          x="1"
          y="1"
          width="318"
          height="258"
          stroke="var(--knt-border-strong)"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

/**
 * Razor-cut 0px Swiss concert poster card with optional edge-cropped numeral bleed.
 */
export function KntPosterCard({
  index,
  tag,
  title,
  bleedNumeral,
  tone = "elevated",
  className = "",
  children,
}: {
  index?: string;
  tag?: string;
  title?: string;
  bleedNumeral?: string;
  tone?: "elevated" | "surface";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: tone === "surface" ? "var(--knt-bg-surface)" : "var(--knt-bg-elevated)",
        borderColor: "var(--knt-border-strong)",
        boxShadow: "var(--knt-shadow-poster)",
      }}
      className={`relative min-w-0 overflow-hidden border-2 p-4 sm:p-5 ${className}`}
    >
      {bleedNumeral ? (
        <div
          className="pointer-events-none absolute -right-2 -bottom-4 opacity-10"
          aria-hidden="true"
        >
          <KntCroppedNumeral value={bleedNumeral} size="xl" />
        </div>
      ) : null}

      <div className="relative z-10 min-w-0">
        {(index || tag || title) && (
          <header
            style={{ borderColor: "var(--knt-border-strong)" }}
            className="mb-4 border-b-2 pb-3"
          >
            {(index || tag) && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                {index ? (
                  <span className="knt-mono bg-[var(--knt-ink)] px-1.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[var(--knt-on-ink)] uppercase">
                    {index}
                  </span>
                ) : (
                  <span />
                )}
                {tag ? (
                  <span className="knt-mono text-[10px] font-bold tracking-[0.14em] text-[var(--knt-cobalt-text)] uppercase">
                    {tag}
                  </span>
                ) : null}
              </div>
            )}
            {title ? (
              <h2 className="knt-display mt-2 text-xl leading-[1.08] font-black text-[var(--knt-ink)] uppercase sm:text-2xl">
                {title}
              </h2>
            ) : null}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export type KntButtonVariant = "cobalt" | "vermilion" | "ochre" | "teal" | "ink" | "chalk";

export interface KntButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KntButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Razor-cut 0px kinetic poster action button with crisp 3px offset hover.
 */
export function KntButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: KntButtonProps) {
  const variantClasses: Record<KntButtonVariant, string> = {
    cobalt:
      "bg-[var(--knt-cobalt)] text-[var(--knt-on-cobalt)] border-[var(--knt-border-strong)] hover:bg-[var(--knt-cobalt-hover)]",
    vermilion:
      "bg-[var(--knt-vermilion)] text-[var(--knt-on-vermilion)] border-[var(--knt-border-strong)] hover:bg-[var(--knt-vermilion-hover)]",
    ochre:
      "bg-[var(--knt-ochre)] text-[var(--knt-on-ochre)] border-[var(--knt-border-strong)] hover:bg-[var(--knt-ochre-hover)]",
    teal: "bg-[var(--knt-teal)] text-[var(--knt-on-teal)] border-[var(--knt-border-strong)] hover:bg-[var(--knt-teal-hover)]",
    ink: "bg-[var(--knt-ink)] text-[var(--knt-on-ink)] border-[var(--knt-border-strong)] hover:opacity-90",
    chalk:
      "bg-[var(--knt-bg-elevated)] text-[var(--knt-ink)] border-[var(--knt-border-strong)] hover:bg-[var(--knt-bg-surface)]",
  };

  const sizeClasses =
    size === "sm"
      ? "min-h-9 px-3 py-1.5 text-xs"
      : size === "lg"
        ? "min-h-11 px-5 py-2.5 text-sm"
        : "min-h-10 px-4 py-2 text-[13px]";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`knt-transition inline-flex cursor-pointer items-center justify-center gap-2 rounded-none border-2 font-bold tracking-[0.04em] uppercase hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--knt-shadow-chip)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knt-cobalt)] active:translate-x-0 active:translate-y-0 active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-none ${variantClasses[variant]} ${sizeClasses} ${className}`}
      {...rest}
    >
      {loading ? (
        <span
          className="inline-block h-3.5 w-3.5 animate-spin rounded-none border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

export interface KntInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

/**
 * Bold 2px-framed concert poster input with signal vermilion AA error state.
 */
export function KntInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: KntInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="knt-mono block text-[11px] font-bold tracking-[0.08em] text-[var(--knt-ink)] uppercase"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--knt-bg-elevated)",
          borderColor: error ? "var(--knt-vermilion)" : "var(--knt-border-strong)",
        }}
        className="knt-transition flex min-h-10 items-center border-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--knt-cobalt)]"
      >
        {prefix ? (
          <span className="knt-mono shrink-0 border-r-2 border-[var(--knt-border-strong)] bg-[var(--knt-bg-surface)] px-2.5 py-2 text-[11px] font-bold text-[var(--knt-ink)]">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          className={`min-w-0 flex-1 bg-transparent px-3 py-2 text-sm font-medium text-[var(--knt-ink)] placeholder:text-[var(--knt-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...rest}
        />
      </div>
      {error ? (
        <p role="alert" className="knt-mono text-[11px] font-bold text-[var(--knt-vermilion-text)]">
          [!] {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--knt-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * AA-verified razor-cut kinetic concert badge.
 * Use `solid` when placing a badge inside inverted `.knt-stage-band` headers.
 */
export function KntBadge({
  tone = "cobalt",
  solid = false,
  className = "",
  children,
}: {
  tone?: KntAccentTone | "chalk";
  solid?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const softStyles: Record<KntAccentTone | "chalk", React.CSSProperties> = {
    cobalt: {
      backgroundColor: "var(--knt-cobalt-soft)",
      color: "var(--knt-cobalt-text)",
      borderColor: "var(--knt-cobalt)",
    },
    vermilion: {
      backgroundColor: "var(--knt-vermilion-soft)",
      color: "var(--knt-vermilion-text)",
      borderColor: "var(--knt-vermilion)",
    },
    ochre: {
      backgroundColor: "var(--knt-ochre-soft)",
      color: "var(--knt-ochre-text)",
      borderColor: "var(--knt-ochre)",
    },
    teal: {
      backgroundColor: "var(--knt-teal-soft)",
      color: "var(--knt-teal-text)",
      borderColor: "var(--knt-teal)",
    },
    chalk: {
      backgroundColor: "var(--knt-bg-surface)",
      color: "var(--knt-ink)",
      borderColor: "var(--knt-border-strong)",
    },
  };

  const solidStyles: Record<KntAccentTone | "chalk", React.CSSProperties> = {
    cobalt: {
      backgroundColor: "var(--knt-cobalt)",
      color: "var(--knt-on-cobalt)",
      borderColor: "var(--knt-cobalt)",
    },
    vermilion: {
      backgroundColor: "var(--knt-vermilion)",
      color: "var(--knt-on-vermilion)",
      borderColor: "var(--knt-vermilion)",
    },
    ochre: {
      backgroundColor: "var(--knt-ochre)",
      color: "var(--knt-on-ochre)",
      borderColor: "var(--knt-ochre)",
    },
    teal: {
      backgroundColor: "var(--knt-teal)",
      color: "var(--knt-on-teal)",
      borderColor: "var(--knt-teal)",
    },
    chalk: {
      backgroundColor: "var(--knt-bg-elevated)",
      color: "var(--knt-ink)",
      borderColor: "var(--knt-border-strong)",
    },
  };

  return (
    <span
      style={solid ? solidStyles[tone] : softStyles[tone]}
      className={`knt-mono inline-flex items-center gap-1 rounded-none border px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Metronomic stepped tempo progress loader.
 */
export function KntLoader({ label }: { label?: string }) {
  return (
    <div className="min-w-0 space-y-1.5" role="status" aria-live="polite">
      {label ? (
        <div className="knt-mono text-[10px] font-bold tracking-[0.12em] text-[var(--knt-ink-muted)] uppercase">
          {label}
        </div>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--knt-bg-recess)",
          borderColor: "var(--knt-border-strong)",
        }}
        className="relative h-3 w-full overflow-hidden border-2"
      >
        <div
          style={{ backgroundColor: "var(--knt-cobalt)" }}
          className="knt-tempo-sweep absolute inset-y-0 left-0 w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * High-contrast inverted concert tab rail.
 */
export function KntTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: ReadonlyArray<{ id: T; label: string; index?: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--knt-bg-surface)",
        borderColor: "var(--knt-border-strong)",
      }}
      className="flex flex-wrap border-2"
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
              backgroundColor: active ? "var(--knt-ink)" : "transparent",
              color: active ? "var(--knt-on-ink)" : "var(--knt-ink)",
            }}
            className="knt-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] uppercase focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--knt-cobalt)]"
          >
            {item.index ? (
              <span className="knt-mono text-[10px] opacity-80">{item.index}</span>
            ) : null}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Crisp 0px mechanical stage toggle switch.
 */
export function KntSwitch({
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
        <div className="text-sm font-bold text-[var(--knt-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--knt-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--knt-cobalt)" : "var(--knt-bg-recess)",
          borderColor: "var(--knt-border-strong)",
        }}
        className="knt-transition relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knt-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--knt-on-cobalt)" : "var(--knt-ink)",
            transform: checked ? "translateX(22px)" : "translateX(0px)",
          }}
          className="knt-transition block h-4 w-4"
        />
      </button>
    </div>
  );
}

/**
 * Interactive Kinetic Swiss Poster Primitives Lab.
 */
export function KineticSwissPosterPrimitivesDemo({ locale = "zh" }: { locale?: KineticLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"rhythm" | "controls" | "posters">("rhythm");
  const [ratio, setRatio] = React.useState<KntRatioMode>("sqrt2");
  const [angle, setAngle] = React.useState(30);
  const [showGrid, setShowGrid] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [ticketCode, setTicketCode] = React.useState("KHL-64-01");

  const codeError =
    ticketCode.trim().length > 0 && !/^KHL-\d{2}-\d{2}$/i.test(ticketCode.trim())
      ? isZh
        ? "演出编号必须符合 KHL-64-01 格式"
        : "Concert code must match KHL-64-01"
      : undefined;

  const swatches = [
    {
      name: isZh ? "冷冽粉笔白" : "Stark Chalk White",
      token: "--knt-bg",
      bg: "var(--knt-bg)",
      fg: "var(--knt-ink)",
      ratio: "18.28:1",
    },
    {
      name: isZh ? "舞台黑曜墨" : "Stage Obsidian",
      token: "--knt-ink",
      bg: "var(--knt-ink)",
      fg: "var(--knt-on-ink)",
      ratio: "18.28:1",
    },
    {
      name: isZh ? "电光音乐厅钴蓝" : "Electric Cobalt",
      token: "--knt-cobalt",
      bg: "var(--knt-cobalt)",
      fg: "var(--knt-on-cobalt)",
      ratio: "8.12:1 / 8.40:1",
    },
    {
      name: isZh ? "信号朱红" : "Signal Vermilion",
      token: "--knt-vermilion",
      bg: "var(--knt-vermilion)",
      fg: "var(--knt-on-vermilion)",
      ratio: "5.43:1 / 7.46:1",
    },
    {
      name: isZh ? "声学铜管赭" : "Acoustic Ochre",
      token: "--knt-ochre",
      bg: "var(--knt-ochre)",
      fg: "var(--knt-on-ochre)",
      ratio: "6.62:1 / 10.78:1",
    },
    {
      name: isZh ? "动态松石绿" : "Kinetic Teal",
      token: "--knt-teal",
      bg: "var(--knt-teal)",
      fg: "var(--knt-on-teal)",
      ratio: "6.74:1 / 11.43:1",
    },
  ];

  return (
    <div
      className={`knt-root min-h-full w-full overflow-x-hidden ${showGrid ? "knt-poster-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Stage Ribbon Header */}
        <header className="knt-stage-band flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <KntHallMark className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="knt-mono text-[10px] font-bold tracking-[0.16em] uppercase opacity-80">
                KHL · SAISON 1964 · KINETIC SPECIMEN
              </div>
              <h1 className="knt-display text-xl font-black uppercase sm:text-2xl">
                {isZh ? "瑞士动态音乐会海报原语实验室" : "Kinetic Swiss Poster Primitives Lab"}
              </h1>
            </div>
          </div>

          <KntTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "rhythm", label: isZh ? "色阶与节奏柱" : "Ink & Rhythm", index: "01" },
              { id: "controls", label: isZh ? "七态舞台控件" : "7-State Controls", index: "02" },
              { id: "posters", label: isZh ? "六幅声学海报" : "6 Acoustic Stages", index: "03" },
            ]}
          />
        </header>

        {activeTab === "rhythm" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <KntPosterCard
              className="lg:col-span-7"
              index="01"
              tag="18.28:1 CHALK / OBSIDIAN"
              title={isZh ? "丝网音乐会油墨与数学级数" : "Silkscreen Inks & Stepped Ratios"}
              bleedNumeral="64"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {swatches.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--knt-border-strong)",
                    }}
                    className="border-2 p-3"
                  >
                    <div className="knt-mono text-[10px] font-bold tracking-[0.1em] uppercase opacity-90">
                      {sw.token}
                    </div>
                    <div className="knt-display mt-1 text-base font-black uppercase">{sw.name}</div>
                    <div className="knt-mono mt-1.5 text-[10px] font-bold">AA · {sw.ratio}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 border-t-2 border-[var(--knt-border-strong)] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="knt-mono text-[10px] font-bold tracking-[0.12em] text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? "切换数学步进比例：" : "MATHEMATICAL PROGRESSION:"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(["sqrt2", "fibonacci", "harmonic"] as const).map((mode) => (
                      <KntButton
                        key={mode}
                        size="sm"
                        variant={ratio === mode ? "cobalt" : "chalk"}
                        onClick={() => setRatio(mode)}
                      >
                        {mode === "sqrt2" ? "√2 DIN" : mode.toUpperCase()}
                      </KntButton>
                    ))}
                  </div>
                </div>
                <KntKineticBars ratio={ratio} orientation="horizontal" accent="cobalt" />
                <KntKineticBars ratio={ratio} orientation="vertical" accent="vermilion" />
              </div>
            </KntPosterCard>

            <KntPosterCard
              className="lg:col-span-5"
              tone="surface"
              index="02"
              tag="EDGE-CROPPED GROTESK"
              title={isZh ? "巨幅裁切无衬线展示数字" : "Oversized Cropped Numerals"}
            >
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: "64", tone: "ink" as const, label: "SAISON" },
                  { val: "01", tone: "cobalt" as const, label: "OPUS I" },
                  { val: "88", tone: "vermilion" as const, label: "ALLEGRO" },
                  { val: "19", tone: "teal" as const, label: "BASEL" },
                ].map((n) => (
                  <div
                    key={n.val}
                    style={{
                      backgroundColor: "var(--knt-bg-elevated)",
                      borderColor: "var(--knt-border-strong)",
                    }}
                    className="relative h-28 overflow-hidden border-2 p-2.5"
                  >
                    <span className="knt-mono text-[10px] font-bold tracking-[0.12em] text-[var(--knt-ink-muted)]">
                      {n.label}
                    </span>
                    <div className="absolute -right-2 -bottom-3">
                      <KntCroppedNumeral value={n.val} tone={n.tone} size="md" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <KntBadge tone="cobalt">COBALT · 8.12:1</KntBadge>
                <KntBadge tone="vermilion">VERMILION · 5.43:1</KntBadge>
                <KntBadge tone="ochre">OCHRE · 6.62:1</KntBadge>
                <KntBadge tone="teal">TEAL · 6.74:1</KntBadge>
              </div>
            </KntPosterCard>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <KntPosterCard
              className="lg:col-span-7"
              index="03"
              tag="7-STATE STAGE CONTROLS"
              title={isZh ? "高反差交互控件与节拍加载器" : "Poster Controls & Tempo Loader"}
            >
              <div className="flex flex-wrap gap-2.5">
                <KntButton variant="cobalt">{isZh ? "音乐厅钴蓝" : "Electric Cobalt"}</KntButton>
                <KntButton variant="vermilion">{isZh ? "信号朱红" : "Signal Vermilion"}</KntButton>
                <KntButton variant="ochre">{isZh ? "铜管赭金" : "Acoustic Ochre"}</KntButton>
                <KntButton variant="teal">{isZh ? "松石声部" : "Kinetic Teal"}</KntButton>
                <KntButton variant="ink">{isZh ? "黑曜反色" : "Stage Ink"}</KntButton>
                <KntButton variant="chalk">{isZh ? "粉笔白框" : "Chalk Ghost"}</KntButton>
                <KntButton
                  variant="cobalt"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  {isLoading
                    ? isZh
                      ? "同步节拍…"
                      : "Syncing…"
                    : isZh
                      ? "切换加载态"
                      : "Toggle Loading"}
                </KntButton>
                <KntButton variant="ink" disabled>
                  {isZh ? "售罄禁用" : "Disabled"}
                </KntButton>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <KntInput
                  label={
                    isZh
                      ? "乐季编号校验（改错触发朱红报警）"
                      : "Concert Code (Break format for alert)"
                  }
                  prefix="OPUS"
                  value={ticketCode}
                  onChange={(e) => setTicketCode(e.target.value)}
                  error={codeError}
                  hint="KHL-64-01"
                />
                <div className="flex flex-col justify-end">
                  <KntLoader
                    label={isZh ? "声学节拍扫描 · 128 BPM" : "METRONOME SWEEP · 128 BPM"}
                  />
                </div>
              </div>
            </KntPosterCard>

            <KntPosterCard
              className="lg:col-span-5"
              tone="surface"
              index="04"
              tag="GRID & AXIS"
              title={isZh ? "斜向构成轴线设定" : "Diagonal Axis & Grid"}
            >
              <div className="space-y-4">
                <KntSwitch
                  checked={showGrid}
                  onChange={setShowGrid}
                  label={isZh ? "叠加 32px + 45° 海报构造网格" : "Overlay 32px + 45° Poster Grid"}
                  description={
                    isZh
                      ? "在粉笔白或舞台黑曜背景上显示瑞士几何斜轴基准线。"
                      : "Exposes orthogonal + 45-degree acoustic drafting lines over the stage."
                  }
                />
                <div className="space-y-2 border-t-2 border-[var(--knt-border)] pt-3">
                  <div className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? `当前 SVG 斜轴倾角：-${angle}°` : `ACTIVE POSTER AXIS: -${angle}°`}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[0, 15, 30, 45].map((deg) => (
                      <KntButton
                        key={deg}
                        size="sm"
                        variant={angle === deg ? "vermilion" : "chalk"}
                        onClick={() => setAngle(deg)}
                      >
                        -{deg}°
                      </KntButton>
                    ))}
                  </div>
                </div>
              </div>
            </KntPosterCard>
          </div>
        )}

        {activeTab === "posters" && (
          <KntPosterCard
            index="05"
            tag="6 PURE-SVG CONCERT STAGES · 1.75PX"
            title={
              isZh
                ? "1960s 动态瑞士音乐会海报图谱与几何图标"
                : "Six Kinetic Poster Stages & 1.75px Icons"
            }
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  { id: "acoustic-arcs", zh: "声学同心弧", en: "Acoustic Arcs", num: "01" },
                  {
                    id: "diagonal-crescendo",
                    zh: "斜向 √2 渐强柱",
                    en: "Diagonal Crescendo",
                    num: "02",
                  },
                  { id: "staccato-bars", zh: "断奏脉冲条", en: "Staccato Bars", num: "03" },
                  { id: "polyphonic-spiral", zh: "复调螺线阵", en: "Polyphonic Spiral", num: "04" },
                  { id: "phase-shift", zh: "双声部相位偏移", en: "Phase Shift", num: "05" },
                  {
                    id: "counterpoint-blocks",
                    zh: "巴塞尔对位块",
                    en: "Counterpoint Blocks",
                    num: "06",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderColor: "var(--knt-border-strong)",
                    backgroundColor: "var(--knt-bg-surface)",
                  }}
                  className="border-2 p-2.5"
                >
                  <KntPosterStage
                    composition={item.id}
                    angle={angle}
                    numeral={item.num}
                    showGrid={showGrid}
                    className="h-40 w-full"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="knt-display text-sm font-black text-[var(--knt-ink)] uppercase">
                        {isZh ? item.zh : item.en}
                      </div>
                      <div className="knt-mono text-[10px] text-[var(--knt-ink-muted)]">
                        AXIS -{angle}° · KHL-64-{item.num}
                      </div>
                    </div>
                    <KntBadge tone="cobalt">{item.num}</KntBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--knt-border-strong)] pt-5 sm:grid-cols-4">
              {[
                { icon: AudioWaveform, name: "ACOUSTIC" },
                { icon: Music2, name: "CADENCE" },
                { icon: Disc3, name: "ROTATION" },
                { icon: Grid2x2, name: "MODULAR" },
                { icon: SlidersHorizontal, name: "TEMPO" },
                { icon: Radio, name: "BROADCAST" },
                { icon: Ticket, name: "SEATING" },
                { icon: Compass, name: "AXIS 30°" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    borderColor: "var(--knt-border-strong)",
                    backgroundColor: "var(--knt-bg-surface)",
                  }}
                  className="flex items-center gap-2 border-2 p-2.5"
                >
                  <KntIcon icon={it.icon} size="md" />
                  <span className="knt-mono text-[10px] font-bold text-[var(--knt-ink)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </KntPosterCard>
        )}
      </div>
    </div>
  );
}

export default KineticSwissPosterPrimitivesDemo;
