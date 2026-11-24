import {
  AlertCircle,
  AlignLeft,
  BookMarked,
  BookOpen,
  Columns2,
  Compass,
  Feather,
  FileText,
  Highlighter,
  Library,
  LineChart,
  Play,
  RotateCcw,
  Ruler,
  Scale,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import * as React from "react";

type TufteLocale = "zh" | "en";

/**
 * Clean-room Folio Monograph press colophon emblem (open spread + right-margin crimson anchor).
 */
export function TufteColophonMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="26" height="24" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
      <line
        x1="19.5"
        y1="4"
        x2="19.5"
        y2="28"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
      />
      <line x1="7" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1.2" />
      <line x1="7" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      <line x1="7" y1="18" x2="16" y2="18" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      <line x1="7" y1="22" x2="13" y2="22" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <circle cx="24" cy="11.5" r="2.1" fill="var(--tft-crimson)" />
      <line x1="22" y1="16.5" x2="26.5" y2="16.5" stroke="var(--tft-crimson)" strokeWidth="1.1" />
      <line
        x1="22"
        y1="19.5"
        x2="25.5"
        y2="19.5"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
}

/**
 * Calibrated 1.35px Copperplate Engraving Icon wrapper over lucide-react.
 */
export type TufteIconSize = "xs" | "sm" | "md" | "lg";

const TFT_ICON_SPEC: Record<TufteIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.45 },
  sm: { px: 15, stroke: 1.35 },
  md: { px: 17, stroke: 1.35 },
  lg: { px: 20, stroke: 1.25 },
};

export function TufteIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TufteIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TFT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Signature Tufte small-caps essay section lead-in (.tft-newthought).
 */
export function TufteNewThought({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`tft-newthought text-[var(--tft-ink)] ${className}`}>{children}</span>;
}

/**
 * Interactive superscript sidenote / marginnote anchor inside running prose.
 */
export function TufteSidenoteAnchor({
  number,
  symbol,
  active = false,
  onSelect,
  ariaLabel,
}: {
  number?: number | string;
  symbol?: string;
  active?: boolean;
  onSelect?: () => void;
  ariaLabel?: string;
}) {
  const glyph = symbol ?? (number !== undefined ? String(number) : "⊕");
  return (
    <sup className="ml-0.5 inline-block align-baseline text-[0.72em] leading-none">
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        aria-label={ariaLabel ?? `Sidenote ${glyph}`}
        style={{
          color: active ? "var(--tft-on-crimson)" : "var(--tft-crimson-text)",
          backgroundColor: active ? "var(--tft-crimson-fill)" : "var(--tft-crimson-soft)",
          borderColor: active ? "var(--tft-crimson-fill)" : "transparent",
          borderRadius: "var(--tft-radius-sharp)",
        }}
        className="tft-mono tft-transition inline-flex min-w-[1.25rem] cursor-pointer items-center justify-center border px-1 py-0.5 text-[10px] font-semibold leading-none hover:border-[var(--tft-crimson)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]"
      >
        {glyph}
      </button>
    </sup>
  );
}

/**
 * True right-margin Sidenote (numbered) or Marginnote (unnumbered) companion block.
 */
export function TufteMarginNote({
  number,
  label,
  active = false,
  children,
  className = "",
}: {
  number?: number | string;
  label?: string;
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <aside
      style={{
        borderLeftColor: active ? "var(--tft-crimson)" : "var(--tft-rule)",
        backgroundColor: active ? "var(--tft-crimson-soft)" : "transparent",
      }}
      className={[
        "tft-transition min-w-0 border-l pl-3.5 text-[13.5px] leading-[1.62] text-[var(--tft-ink-secondary)]",
        active ? "tft-sidenote-highlight" : "",
        className,
      ].join(" ")}
    >
      <div className="mb-1 flex flex-wrap items-baseline gap-1.5">
        {number !== undefined ? (
          <span className="tft-mono text-[11px] font-semibold text-[var(--tft-crimson-text)]">
            {number}.
          </span>
        ) : (
          <span className="tft-mono text-[11px] font-semibold text-[var(--tft-crimson-text)]">
            ⊕
          </span>
        )}
        {label ? (
          <span className="tft-mono text-[10px] tracking-[0.08em] uppercase text-[var(--tft-ink-muted)]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="min-w-0">{children}</div>
    </aside>
  );
}

/**
 * Word-sized inline clean-room SVG Sparkline (high data-ink ratio, normal band, crimson terminal dot).
 */
export function TufteSparkline({
  data,
  width = 86,
  height = 20,
  unit = "",
  showBand = true,
  showLastValue = true,
  precision = 0,
  tone = "ink",
  label,
  className = "",
}: {
  data: number[];
  width?: number;
  height?: number;
  unit?: string;
  showBand?: boolean;
  showLastValue?: boolean;
  precision?: number;
  tone?: "ink" | "slate" | "crimson" | "sage";
  label?: string;
  className?: string;
}) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const padX = 3;
  const padY = 3;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = data.map((val, idx) => {
    const x = padX + (idx / (data.length - 1)) * innerW;
    const y = padY + (1 - (val - min) / span) * innerH;
    return { x, y, val };
  });

  const sorted = [...data].sort((a, b) => a - b);
  const q1 = sorted[Math.floor(sorted.length * 0.25)];
  const q3 = sorted[Math.floor(sorted.length * 0.75)];
  const bandTop = padY + (1 - (q3 - min) / span) * innerH;
  const bandBottom = padY + (1 - (q1 - min) / span) * innerH;

  const polylinePoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const last = points[points.length - 1];
  const strokeColor =
    tone === "slate"
      ? "var(--tft-slate)"
      : tone === "crimson"
        ? "var(--tft-crimson)"
        : tone === "sage"
          ? "var(--tft-sage)"
          : "var(--tft-ink)";

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 align-baseline ${className}`}
      title={label}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="inline-block shrink-0 translate-y-[2px] overflow-visible"
        role="img"
        aria-label={label ?? `Sparkline ending at ${last.val.toFixed(precision)}${unit}`}
      >
        {showBand ? (
          <rect
            x={padX}
            y={bandTop}
            width={innerW}
            height={Math.max(2, bandBottom - bandTop)}
            fill="var(--tft-bg-band)"
          />
        ) : null}
        <polyline
          points={polylinePoints}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={last.x} cy={last.y} r="2.2" fill="var(--tft-crimson)" />
      </svg>
      {showLastValue ? (
        <span className="tft-mono text-[0.82em] font-medium text-[var(--tft-crimson-text)]">
          {last.val.toFixed(precision)}
          {unit}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Clean-room Two-Epoch Slopegraph with direct labeling, zero chartjunk, and interactive row focus.
 */
export interface TufteSlopeRow {
  id: string;
  label: string;
  leftValue: number;
  rightValue: number;
  unit?: string;
  tone?: "ink" | "crimson" | "slate" | "ochre" | "sage";
}

export function TufteSlopegraph({
  leftHeader,
  rightHeader,
  rows,
  activeId,
  onSelectRow,
  caption,
  className = "",
}: {
  leftHeader: string;
  rightHeader: string;
  rows: TufteSlopeRow[];
  activeId?: string | null;
  onSelectRow?: (id: string) => void;
  caption?: string;
  className?: string;
}) {
  const allValues = rows.flatMap((r) => [r.leftValue, r.rightValue]);
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);
  const span = maxVal - minVal || 1;

  const svgW = 360;
  const svgH = Math.max(180, rows.length * 34 + 34);
  const topY = 26;
  const bottomY = svgH - 20;
  const leftX = 112;
  const rightX = 248;

  const yFor = (v: number) => topY + (1 - (v - minVal) / span) * (bottomY - topY);

  const toneColor = (tone?: TufteSlopeRow["tone"]) => {
    if (tone === "crimson") return "var(--tft-crimson)";
    if (tone === "slate") return "var(--tft-slate)";
    if (tone === "ochre") return "var(--tft-ochre)";
    if (tone === "sage") return "var(--tft-sage)";
    return "var(--tft-ink)";
  };

  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full min-w-[290px]"
          role="img"
          aria-label={caption ?? `${leftHeader} vs ${rightHeader} slopegraph`}
        >
          {/* Epoch headers */}
          <text
            x={leftX}
            y="14"
            textAnchor="end"
            fill="var(--tft-ink-muted)"
            fontSize="10"
            style={{ fontFamily: "var(--tft-font-mono)" }}
          >
            {leftHeader}
          </text>
          <text
            x={rightX}
            y="14"
            textAnchor="start"
            fill="var(--tft-ink-muted)"
            fontSize="10"
            style={{ fontFamily: "var(--tft-font-mono)" }}
          >
            {rightHeader}
          </text>

          {/* Subtle vertical spine ticks */}
          <line
            x1={leftX}
            y1={topY - 4}
            x2={leftX}
            y2={bottomY + 4}
            stroke="var(--tft-rule)"
            strokeWidth="0.85"
          />
          <line
            x1={rightX}
            y1={topY - 4}
            x2={rightX}
            y2={bottomY + 4}
            stroke="var(--tft-rule)"
            strokeWidth="0.85"
          />

          {rows.map((row) => {
            const y1 = yFor(row.leftValue);
            const y2 = yFor(row.rightValue);
            const isSelected = activeId === row.id;
            const isDimmed = Boolean(activeId) && !isSelected;
            const stroke = isSelected ? "var(--tft-crimson)" : toneColor(row.tone);
            const unit = row.unit ?? "";

            return (
              <g
                key={row.id}
                onClick={() => onSelectRow?.(row.id)}
                style={{
                  cursor: onSelectRow ? "pointer" : "default",
                  opacity: isDimmed ? 0.34 : 1,
                  transition: "opacity 160ms ease",
                }}
              >
                <line
                  x1={leftX}
                  y1={y1}
                  x2={rightX}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={isSelected ? 2.1 : 1.2}
                />
                <circle cx={leftX} cy={y1} r={isSelected ? 3.2 : 2.1} fill={stroke} />
                <circle cx={rightX} cy={y2} r={isSelected ? 3.2 : 2.1} fill={stroke} />

                <text
                  x={leftX - 8}
                  y={y1 + 3.5}
                  textAnchor="end"
                  fill={isSelected ? "var(--tft-crimson-text)" : "var(--tft-ink)"}
                  fontSize="10.5"
                  fontWeight={isSelected ? 600 : 400}
                  style={{ fontFamily: "var(--tft-font-serif)" }}
                >
                  {row.label}
                </text>
                <text
                  x={leftX + 5}
                  y={y1 - 4}
                  textAnchor="start"
                  fill="var(--tft-ink-muted)"
                  fontSize="9"
                  style={{ fontFamily: "var(--tft-font-mono)" }}
                >
                  {row.leftValue}
                  {unit}
                </text>
                <text
                  x={rightX + 8}
                  y={y2 + 3.5}
                  textAnchor="start"
                  fill={isSelected ? "var(--tft-crimson-text)" : "var(--tft-ink-secondary)"}
                  fontSize="10"
                  fontWeight={isSelected ? 600 : 500}
                  style={{ fontFamily: "var(--tft-font-mono)" }}
                >
                  {row.rightValue}
                  {unit} ({row.rightValue >= row.leftValue ? "+" : ""}
                  {row.rightValue - row.leftValue}
                  {unit})
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs italic text-[var(--tft-ink-muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Editorial Three-Bar Press Cadence Loader (honors prefers-reduced-motion).
 */
export function TufteLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const barW = size === "xs" ? "w-2.5" : size === "md" ? "w-4" : "w-3";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`tft-mono inline-flex items-center gap-2 text-xs text-[var(--tft-crimson-text)] ${className}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        <span className={`tft-press-pulse h-[2px] ${barW} bg-current`} />
        <span
          style={{ animationDelay: "180ms" }}
          className={`tft-press-pulse h-[2px] ${barW} bg-current`}
        />
        <span
          style={{ animationDelay: "360ms" }}
          className={`tft-press-pulse h-[2px] ${barW} bg-current`}
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Restrained Editorial Button supporting full 7-state boundaries (loading, disabled, focus-visible).
 */
export interface TufteButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "crimson" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function TufteButton({
  variant = "outline",
  size = "md",
  loading = false,
  disabled,
  children,
  className = "",
  style,
  ...props
}: TufteButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "crimson"
      ? {
          backgroundColor: "var(--tft-crimson-fill)",
          borderColor: "var(--tft-crimson-fill)",
          color: "var(--tft-on-crimson)",
        }
      : variant === "ink"
        ? {
            backgroundColor: "var(--tft-ink)",
            borderColor: "var(--tft-ink)",
            color: "var(--tft-bg)",
          }
        : variant === "ghost"
          ? {
              backgroundColor: "transparent",
              borderColor: "transparent",
              color: "var(--tft-ink)",
            }
          : {
              backgroundColor: "var(--tft-bg-elevated)",
              borderColor: "var(--tft-rule-strong)",
              color: "var(--tft-ink)",
            };

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--tft-radius-sharp)",
        ...variantStyle,
        ...style,
      }}
      className={[
        "tft-transition inline-flex cursor-pointer items-center justify-center gap-2 border font-medium",
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
        "hover:opacity-90 active:translate-y-[0.5px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TufteLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Archival Editorial Form Input with accessible error state (aria-invalid + role="alert").
 */
export interface TufteInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function TufteInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: TufteInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="tft-mono mb-1.5 block text-[10.5px] tracking-[0.09em] uppercase text-[var(--tft-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--tft-crimson)" : "var(--tft-rule-strong)",
          backgroundColor: "var(--tft-bg-elevated)",
          color: "var(--tft-ink)",
          borderRadius: "var(--tft-radius-sharp)",
        }}
        className={[
          "tft-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--tft-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "tft-mono text-xs" : "tft-serif",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--tft-crimson-text)]"
        >
          <TufteIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-xs italic text-[var(--tft-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Hairline Editorial Badge for monograph classification and edition codes.
 */
export function TufteBadge({
  tone = "muted",
  children,
  className = "",
}: {
  tone?: "crimson" | "ink" | "slate" | "ochre" | "sage" | "muted";
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "crimson"
      ? {
          color: "var(--tft-crimson-text)",
          backgroundColor: "var(--tft-crimson-soft)",
          borderColor: "var(--tft-crimson)",
        }
      : tone === "ink"
        ? {
            color: "var(--tft-bg)",
            backgroundColor: "var(--tft-ink)",
            borderColor: "var(--tft-ink)",
          }
        : tone === "slate"
          ? {
              color: "var(--tft-slate)",
              backgroundColor: "var(--tft-bg-surface)",
              borderColor: "var(--tft-slate)",
            }
          : tone === "ochre"
            ? {
                color: "var(--tft-ochre)",
                backgroundColor: "var(--tft-bg-surface)",
                borderColor: "var(--tft-ochre)",
              }
            : tone === "sage"
              ? {
                  color: "var(--tft-sage)",
                  backgroundColor: "var(--tft-bg-surface)",
                  borderColor: "var(--tft-sage)",
                }
              : {
                  color: "var(--tft-ink-muted)",
                  backgroundColor: "var(--tft-bg-surface)",
                  borderColor: "var(--tft-rule)",
                };

  return (
    <span
      style={{
        borderRadius: "var(--tft-radius-sharp)",
        ...toneStyle,
      }}
      className={`tft-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[10.5px] tracking-[0.06em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Hairline Editorial Chapter Tabs (underline active indicator, zero pill clutter).
 */
export function TufteTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Editorial Tabs",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderColor: "var(--tft-rule)" }}
      className="flex flex-wrap items-center gap-1 border-b"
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
              borderBottomColor: active ? "var(--tft-crimson)" : "transparent",
              color: active ? "var(--tft-crimson-text)" : "var(--tft-ink-muted)",
            }}
            className="tft-transition -mb-px cursor-pointer border-b-2 px-3 py-2 text-sm font-medium hover:text-[var(--tft-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Quiet Editorial Preference Switch.
 */
export function TufteToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--tft-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs italic text-[var(--tft-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--tft-crimson-fill)" : "var(--tft-bg-well)",
          borderColor: checked ? "var(--tft-crimson-fill)" : "var(--tft-rule-strong)",
          borderRadius: "var(--tft-radius-sharp)",
        }}
        className="tft-transition relative mt-0.5 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tft-crimson)]"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--tft-on-crimson)" : "var(--tft-ink-muted)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            borderRadius: "1px",
          }}
          className="tft-transition block h-3.5 w-3.5"
        />
      </button>
    </div>
  );
}

const LAB_SLOPE_ROWS: TufteSlopeRow[] = [
  {
    id: "data-ink",
    label: "Data-Ink Ratio",
    leftValue: 41,
    rightValue: 88,
    unit: "%",
    tone: "crimson",
  },
  {
    id: "margin-notes",
    label: "In-Place Sidenotes",
    leftValue: 18,
    rightValue: 74,
    unit: "%",
    tone: "slate",
  },
  {
    id: "prose-measure",
    label: "62-Char Measure",
    leftValue: 64,
    rightValue: 66,
    unit: "ch",
    tone: "ink",
  },
  {
    id: "chart-chrome",
    label: "Boxed Grid Chrome",
    leftValue: 68,
    rightValue: 9,
    unit: "%",
    tone: "ochre",
  },
];

export function TufteEditorialPrimitivesDemo({ locale = "zh" }: { locale?: TufteLocale }) {
  const isZh = locale === "zh";
  const [activeNote, setActiveNote] = React.useState<number>(1);
  const [showNormalBand, setShowNormalBand] = React.useState(true);
  const [activeSlope, setActiveSlope] = React.useState<string | null>("data-ink");
  const [tab, setTab] = React.useState<"quarto" | "octavo" | "folio">("quarto");
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const motionTracks = [
    {
      id: "ink",
      code: "--tft-dur-ink",
      label: isZh ? "墨线链接与微控切换" : "Ink Underline & Tab Shift",
      spec: `${140 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 140 * slowFactor,
      accent: "var(--tft-crimson)",
    },
    {
      id: "sidenote",
      code: "--tft-dur-sidenote",
      label: isZh ? "旁注角标联动高亮" : "Sidenote Anchor Focus",
      spec: `${220 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 220 * slowFactor,
      accent: "var(--tft-slate)",
    },
    {
      id: "folio",
      code: "--tft-dur-folio",
      label: isZh ? "图版与斜率图轻落" : "Plate & Slopegraph Settle",
      spec: `${340 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 340 * slowFactor,
      accent: "var(--tft-ink)",
    },
  ];

  return (
    <div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header Colophon */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TufteColophonMark className="h-8 w-8 text-[var(--tft-ink)]" />
              <div className="min-w-0">
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "笺注辑刊 · 原语与排印标本实验室"
                    : "FOLIO MONOGRAPH · PRIMITIVES SPECIMEN LAB"}
                </div>
                <h1 className="tft-display text-3xl font-medium tracking-tight text-[var(--tft-ink)] sm:text-4xl">
                  {isZh ? "塔夫特旁注排印原语" : "Tufte Editorial Primitives"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TufteBadge tone="crimson">TN-THEME-025</TufteBadge>
              <TufteBadge tone="muted">62% / 38% GRID</TufteBadge>
            </div>
          </div>
          <div className="tft-rule-double" />
        </header>

        {/* SECTION 01: Asymmetric Sidenote & Sparkline Spread */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                {isZh
                  ? "01 · 非对称双栏旁注与行内微线图"
                  : "01 · ASYMMETRIC SIDENOTES & SPARKLINES"}
              </div>
              <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
                {isZh
                  ? "让注释与证据停留在视线的同一行"
                  : "Keep Notes & Evidence on the Reading Line"}
              </h2>
            </div>
            <TufteToggle
              checked={showNormalBand}
              onChange={setShowNormalBand}
              label={isZh ? "显示微线图四分位正常带" : "Interquartile Normal Band"}
            />
          </div>

          <div className="tft-sidenote-grid items-start">
            <div className="min-w-0 space-y-5 text-[16.5px] leading-[1.8] text-[var(--tft-ink)]">
              <p>
                <TufteNewThought>
                  {isZh
                    ? "纵观四百年科学专著的版面演化，"
                    : "Across four centuries of scientific books,"}
                </TufteNewThought>{" "}
                {isZh
                  ? "将注释紧贴正文右侧的宽幅边栏，能显著降低读者的视线回跳成本"
                  : "anchoring commentary in a dedicated right margin prevents the eye from hunting down distant endnotes"}
                <TufteSidenoteAnchor
                  number={1}
                  active={activeNote === 1}
                  onSelect={() => setActiveNote(1)}
                />
                {isZh
                  ? "。同时，数据墨水比在近年精排刊物中持续攀升至 "
                  : ". Meanwhile, editorial data-ink ratios rose steadily to "}
                <TufteSparkline
                  data={[44, 49, 53, 52, 61, 68, 74, 83, 88]}
                  unit="%"
                  showBand={showNormalBand}
                  label={isZh ? "数据墨水比趋势" : "Data-ink ratio trend"}
                />
                {isZh
                  ? "，无需外框或彩色图例即可在句内传达完整变化趋势。"
                  : ", delivering quantitative context at cap-height without a single surrounding box."}
              </p>

              <p>
                <TufteNewThought>
                  {isZh
                    ? "当正文采用小型大写句首引语时，"
                    : "When sections open with small-caps lead-ins,"}
                </TufteNewThought>{" "}
                {isZh
                  ? "版面无需依赖粗重黑体或弹窗徽章建立层级。历年笺注辑刊的单页字距误差稳定回落至 "
                  : "hierarchy emerges without loud banners or thick borders. Folio Monograph kerning drift narrowed to "}
                <TufteSparkline
                  data={[4.2, 3.8, 3.5, 3.1, 2.7, 2.4, 1.9, 1.4]}
                  unit="pt"
                  precision={1}
                  tone="slate"
                  showBand={showNormalBand}
                  label={isZh ? "字距误差走势" : "Kerning drift series"}
                />
                <TufteSidenoteAnchor
                  number={2}
                  active={activeNote === 2}
                  onSelect={() => setActiveNote(2)}
                />
                {isZh
                  ? "，在 390px 窄屏上旁注则自然收折为行间随文注脚。"
                  : ", while narrow 390px screens fold notes seamlessly beneath their paragraph."}
              </p>
            </div>

            <div className="min-w-0 space-y-5">
              <TufteMarginNote
                number={1}
                label={isZh ? "边栏排印法则" : "MARGINAL NOTE"}
                active={activeNote === 1}
              >
                {isZh
                  ? "点击正文中的朱砂角标 1 或 2，右侧对应旁注将轻度高亮，引导视线无损往返于主文与考据之间。"
                  : "Click crimson superscript 1 or 2 in the main measure to illuminate its paired right-margin annotation without breaking flow."}
              </TufteMarginNote>

              <TufteMarginNote
                number={2}
                label={isZh ? "无图表垃圾原则" : "DATA-INK DISCIPLINE"}
                active={activeNote === 2}
              >
                {isZh
                  ? "微线图内置浅灰四分位正常带（--tft-bg-band）与朱砂末点标记，拒绝三维阴影、网状格线与多余图例框。"
                  : "Inline sparklines pair a quiet interquartile band with a single crimson terminal dot — zero grid cages or decorative boxes."}
              </TufteMarginNote>
            </div>
          </div>
        </section>

        {/* SECTION 02: Direct-Labeled Slopegraph */}
        <section style={{ borderColor: "var(--tft-rule)" }} className="space-y-5 border-t pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                {isZh ? "02 · 双纪元直标斜率图" : "02 · DIRECT-LABELED SLOPEGRAPH"}
              </div>
              <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
                {isZh
                  ? "点击任意斜率线检视两代版式变迁"
                  : "Inspect Typographic Shift Across Editions"}
              </h2>
            </div>
            <TufteButton size="sm" variant="outline" onClick={() => setActiveSlope(null)}>
              <span>{isZh ? "显示全部对照" : "Show All Series"}</span>
            </TufteButton>
          </div>

          <div className="tft-sidenote-grid items-center">
            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="min-w-0 border p-5"
            >
              <TufteSlopegraph
                leftHeader="ED. I · 1983"
                rightHeader="ED. IV · 2026"
                rows={LAB_SLOPE_ROWS}
                activeId={activeSlope}
                onSelectRow={(id) => setActiveSlope((prev) => (prev === id ? null : id))}
                caption={
                  isZh
                    ? "图 1.2：笺注辑刊四版排印密度指标对比（点击斜线可单独凸显条目）。"
                    : "Fig. 1.2 — Edition I vs Edition IV editorial clarity metrics (select any slope line to isolate)."
                }
              />
            </div>

            <TufteMarginNote
              label={isZh ? "斜率读法" : "READING SLOPEGRAPHS"}
              active={Boolean(activeSlope)}
            >
              {isZh
                ? "斜率图把排名、绝对值与变化速率压缩进一条直线中。当边框与格线（Boxed Grid Chrome）从 68% 降至 9%，读者得以直接专注于数据斜率本身。"
                : "Slopegraphs unify rank, magnitude, and rate of change into a single stroke. Cutting boxed grid chrome from 68% to 9% lets comparative slopes speak directly."}
            </TufteMarginNote>
          </div>
        </section>

        {/* SECTION 03: 7-State Boundary Controls & 1.35px Engraved Icons */}
        <section style={{ borderColor: "var(--tft-rule)" }} className="space-y-6 border-t pt-10">
          <div>
            <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
              {isZh
                ? "03 · 七态交互边界与 1.35PX 刻线图标"
                : "03 · 7-STATE BOUNDARIES & 1.35PX ENGRAVED ICONS"}
            </div>
            <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
              {isZh
                ? "克制的编校控件、校验告警与雕版图标"
                : "Editorial Controls, Accessible Validation & Engraved Glyphs"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="min-w-0 space-y-5 border p-5 lg:col-span-6"
            >
              <TufteTabs
                value={tab}
                onChange={setTab}
                items={[
                  { id: "quarto", label: isZh ? "四开精装" : "Quarto" },
                  { id: "octavo", label: isZh ? "八开袖珍" : "Octavo" },
                  { id: "folio", label: isZh ? "对开图版" : "Folio Plate" },
                ]}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <TufteButton variant="crimson" size="sm">
                  <TufteIcon icon={Feather} size="xs" />
                  <span>{isZh ? "付印校样" : "Approve Proof"}</span>
                </TufteButton>
                <TufteButton variant="ink" size="sm">
                  <TufteIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "查阅版次" : "Inspect Edition"}</span>
                </TufteButton>
                <TufteButton variant="outline" size="sm" loading>
                  <span>{isZh ? "排印中" : "Typesetting"}</span>
                </TufteButton>
                <TufteButton variant="outline" size="sm" disabled>
                  <span>{isZh ? "已封版" : "Locked"}</span>
                </TufteButton>
              </div>

              <div style={{ borderColor: "var(--tft-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <TufteLoader
                    size="sm"
                    label={
                      isZh
                        ? `正在校对 ${tab.toUpperCase()} 边注页码`
                        : `Collating ${tab.toUpperCase()} marginalia`
                    }
                  />
                  <TufteBadge tone="slate">120GSM RAG</TufteBadge>
                </div>

                <TufteInput
                  label={
                    isZh ? "辑刊编目号（ERROR 态示例）" : "MONOGRAPH CATALOG CODE (ERROR STATE)"
                  }
                  value="FMG-INVALID"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "编目号格式错误：须为 FMG- 加 4 位卷期数字（如 FMG-0492）。"
                      : "Invalid catalog code: must start with FMG- followed by 4 digits (e.g. FMG-0492)."
                  }
                />
              </div>

              <div
                style={{ borderColor: "var(--tft-rule)" }}
                className="flex flex-wrap items-center gap-2 border-t pt-4"
              >
                <TufteBadge tone="crimson">PL. IV</TufteBadge>
                <TufteBadge tone="ink">ED. IV</TufteBadge>
                <TufteBadge tone="ochre">ARCHIVAL</TufteBadge>
                <TufteBadge tone="sage">AA+ 7.5:1</TufteBadge>
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="min-w-0 border p-5 lg:col-span-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="tft-mono text-[10.5px] tracking-[0.12em] uppercase text-[var(--tft-ink-muted)]">
                  {isZh ? "1.35PX 雕版细线图标矩阵" : "1.35PX ENGRAVED NIB ICON MATRIX"}
                </span>
                <span className="tft-mono text-[11px] text-[var(--tft-crimson-text)]">
                  STROKE 1.35PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: BookOpen, label: "FOLIO" },
                  { icon: Feather, label: "INK" },
                  { icon: Columns2, label: "MARGIN" },
                  { icon: LineChart, label: "SPARK" },
                  { icon: TrendingUp, label: "SLOPE" },
                  { icon: AlignLeft, label: "PROSE" },
                  { icon: BookMarked, label: "NOTE" },
                  { icon: Library, label: "PRESS" },
                  { icon: Ruler, label: "MEASURE" },
                  { icon: Compass, label: "PLATE" },
                  { icon: FileText, label: "SHEET" },
                  { icon: Scale, label: "RATIO" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--tft-rule-faint)",
                      backgroundColor: "var(--tft-bg-elevated)",
                      borderRadius: "var(--tft-radius-sharp)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <TufteIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--tft-crimson-text)]"
                    />
                    <span className="tft-mono text-[9.5px] text-[var(--tft-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Quiet Folio Motion & Redlines */}
        <section style={{ borderColor: "var(--tft-rule)" }} className="space-y-6 border-t pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                {isZh ? "04 · 书页沉墨动效与版式戒律" : "04 · QUIET FOLIO MOTION & REDLINES"}
              </div>
              <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
                {isZh
                  ? "零回弹过冲 · 仅服务于视线导引"
                  : "Zero Bounce — Motion Strictly Guides the Eye"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TufteButton
                size="sm"
                variant={slowFactor === 2 ? "crimson" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× PACE"}</span>
              </TufteButton>
              <TufteButton
                size="sm"
                variant="ink"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <TufteIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "演示书页节律" : "Replay Folio Cadence"}</span>
              </TufteButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--tft-rule)",
              backgroundColor: "var(--tft-bg-surface)",
              borderRadius: "var(--tft-radius-plate)",
            }}
            className="divide-y border"
          >
            {motionTracks.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--tft-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="tft-mono text-xs font-semibold text-[var(--tft-crimson-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--tft-ink)]">{track.label}</span>
                  </div>
                  <div className="tft-mono mt-0.5 text-[11px] text-[var(--tft-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--tft-rule)",
                      backgroundColor: "var(--tft-bg)",
                      borderRadius: "var(--tft-radius-sharp)",
                    }}
                    className="h-5 w-full overflow-hidden border"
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
                borderColor: "var(--tft-rule)",
                borderTopColor: "var(--tft-crimson)",
                backgroundColor: "var(--tft-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="tft-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--tft-crimson-text)]">
                <TufteIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "排印准绳 · DO" : "FOLIO CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--tft-ink-secondary)]">
                {isZh
                  ? "坚持暖象牙藏书纸面、62% 正文栏宽配 38% 右侧真实旁注、小型大写句首引语与行内嵌字微线图，让文字与数据共享同一阅读平面。"
                  : "Pair warm archival rag paper with a 62/38 asymmetric sidenote grid, small-caps lead-ins, word-sized inline sparklines, and directly labeled slopegraphs."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--tft-rule)",
                borderTopColor: "var(--tft-ink)",
                backgroundColor: "var(--tft-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="tft-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--tft-ink)]">
                <TufteIcon icon={Highlighter} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--tft-ink-secondary)]">
                {isZh
                  ? "禁止将正文装进大圆角阴影卡片、禁止堆砌厚重图表网格框与独立图例盒，也绝不使用刺眼纯白背景或弹簧过冲动画破坏阅读心流。"
                  : "Never wrap monograph prose in drop-shadow SaaS cards, never draw heavy chart grid cages or detached legends, and avoid sterile glare or bouncy springs."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TufteEditorialPrimitivesDemo;
