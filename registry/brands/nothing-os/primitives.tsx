import * as React from "react";
import {
  Activity,
  BatteryCharging,
  Bell,
  Bluetooth,
  Check,
  Clock,
  Cpu,
  Gauge,
  Headphones,
  Lock,
  Mic,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Volume2,
  Wifi,
  X,
  Zap,
} from "lucide-react";

/* ============================================================================
 * 1. Clean-Room Geometric Brand Emblem (5x5 Dot Matrix — Zero Proprietary Logo)
 * ============================================================================ */
export function NothingDotMark({
  className = "h-6 w-6",
  signalDot = true,
}: {
  className?: string;
  signalDot?: boolean;
}) {
  // Clean-room 5x5 geometric aperture ring pattern
  const pattern = [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 0, 2], // 2 = bottom-right Signal Red live hardware dot
  ];

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {pattern.map((row, r) =>
        row.map((cell, c) => {
          const cx = 3.2 + c * 4.4;
          const cy = 3.2 + r * 4.4;
          if (cell === 0) {
            return (
              <circle
                key={`${r}-${c}`}
                cx={cx}
                cy={cy}
                r={1.15}
                fill="currentColor"
                fillOpacity={0.14}
              />
            );
          }
          if (cell === 2 && signalDot) {
            return (
              <circle
                key={`${r}-${c}`}
                cx={cx}
                cy={cy}
                r={1.55}
                fill="var(--nth-signal)"
              />
            );
          }
          return (
            <circle
              key={`${r}-${c}`}
              cx={cx}
              cy={cy}
              r={1.45}
              fill="currentColor"
            />
          );
        })
      )}
    </svg>
  );
}

/* ============================================================================
 * 2. Calibrated 1.5px Industrial Technical Iconography (lucide-react)
 * ============================================================================ */
export type NothingIconSize = "xs" | "sm" | "md" | "lg";

const ICON_SIZE_SPECS: Record<NothingIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.65 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.45 },
};

export function NothingIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NothingIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ICON_SIZE_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/* ============================================================================
 * 3. Programmatic 5x7 LED Dot-Matrix Character Engine (<DotMatrixDisplay />)
 * ============================================================================ */
const DOT_FONT_5X7: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["01110", "10000", "11110", "10001", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11100", "10010", "10001", "10001", "10001", "10010", "11100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  J: ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  ":": ["000", "010", "010", "000", "010", "010", "000"],
  ".": ["000", "000", "000", "000", "000", "010", "010"],
  "%": ["11001", "11010", "00100", "00100", "01011", "10011", "00000"],
  "°": ["010", "101", "010", "000", "000", "000", "000"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  "+": ["00000", "00100", "00100", "11111", "00100", "00100", "00000"],
  "/": ["00001", "00010", "00010", "00100", "01000", "01000", "10000"],
  "!": ["010", "010", "010", "010", "010", "000", "010"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

export interface DotMatrixDisplayProps {
  value: string;
  /** Diameter of each LED dot in SVG units */
  dotSize?: number;
  /** Gap between adjacent dots inside a character */
  gap?: number;
  /** Extra spacing between characters */
  charGap?: number;
  /** Render dim unlit LED holes for authentic hardware matrix texture */
  showUnlit?: boolean;
  /** Tone for lit dots */
  tone?: "default" | "signal" | "inverted" | "chamber";
  /** Optional character symbols (e.g. ":" or "°" or "%") rendered in Signal Red */
  signalChars?: string;
  /** Dim colon dots (for ticking clock pulses) */
  dimColon?: boolean;
  /** Rendered visual height in px (SVG scales crisply via viewBox) */
  height?: number;
  className?: string;
  ariaLabel?: string;
}

export function DotMatrixDisplay({
  value,
  dotSize = 4,
  gap = 2,
  charGap = 6,
  showUnlit = true,
  tone = "default",
  signalChars = "",
  dimColon = false,
  height,
  className = "",
  ariaLabel,
}: DotMatrixDisplayProps) {
  const normalized = value.toUpperCase();
  const pitch = dotSize + gap;
  const r = dotSize / 2;

  const glyphs = normalized.split("").map((ch) => ({
    ch,
    rows: DOT_FONT_5X7[ch] ?? DOT_FONT_5X7[" "],
  }));

  let cursorX = 0;
  const layouts = glyphs.map((g, idx) => {
    const cols = g.rows[0]?.length ?? 3;
    const xOffset = cursorX;
    const width = cols * pitch - gap;
    cursorX += width + (idx < glyphs.length - 1 ? charGap : 0);
    return { ...g, cols, xOffset };
  });

  const totalWidth = Math.max(cursorX, dotSize);
  const totalHeight = 7 * pitch - gap;

  const litFill =
    tone === "signal"
      ? "var(--nth-signal)"
      : tone === "inverted"
        ? "var(--nth-invert-ink)"
        : tone === "chamber"
          ? "var(--nth-glyph-lit)"
          : "var(--nth-led-lit)";

  const unlitFill =
    tone === "inverted"
      ? "color-mix(in srgb, var(--nth-invert-ink) 16%, transparent)"
      : tone === "chamber"
        ? "var(--nth-glyph-unlit)"
        : "var(--nth-led-dim)";

  const renderedHeight = height ?? totalHeight;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      style={{ height: `${renderedHeight}px`, width: "auto" }}
      className={`block max-w-full shrink-0 select-none ${className}`}
      role="img"
      aria-label={ariaLabel ?? value}
    >
      {layouts.map((g, gi) =>
        g.rows.map((rowStr, ri) =>
          rowStr.split("").map((bit, ci) => {
            const isLit = bit === "1";
            if (!isLit && !showUnlit) return null;
            const isColon = g.ch === ":";
            const isSignalChar = isLit && signalChars.includes(g.ch);
            const cx = g.xOffset + ci * pitch + r;
            const cy = ri * pitch + r;

            const fill =
              isLit && !(isColon && dimColon)
                ? isSignalChar
                  ? "var(--nth-signal)"
                  : litFill
                : unlitFill;

            return (
              <circle
                key={`${gi}-${ri}-${ci}`}
                cx={cx}
                cy={cy}
                r={r}
                fill={fill}
              />
            );
          })
        )
      )}
    </svg>
  );
}

/* ============================================================================
 * 4. Programmatic 7x7 Dot-Matrix Status / Weather Icons (<DotMatrixIcon />)
 * ============================================================================ */
export type DotMatrixIconKind = "sun" | "rain" | "wind" | "bolt" | "mic" | "lock";

const DOT_ICONS_7X7: Record<DotMatrixIconKind, string[]> = {
  sun: [
    "0001000",
    "0100010",
    "0012100",
    "1022201",
    "0012100",
    "0100010",
    "0001000",
  ],
  rain: [
    "0011100",
    "0111110",
    "1111111",
    "0000000",
    "0101010",
    "1001000",
    "0010010",
  ],
  wind: [
    "0000110",
    "1111101",
    "0000000",
    "0111110",
    "0000001",
    "1110010",
    "0001000",
  ],
  bolt: [
    "0001100",
    "0011000",
    "0110000",
    "1122210",
    "0001100",
    "0011000",
    "0110000",
  ],
  mic: [
    "0011100",
    "0012100",
    "0011100",
    "1011101",
    "0100010",
    "0001000",
    "0011100",
  ],
  lock: [
    "0011100",
    "0100010",
    "0100010",
    "1111111",
    "1112111",
    "1111111",
    "0111110",
  ],
};

export function DotMatrixIcon({
  kind,
  size = 28,
  accentSignal = true,
  className = "",
}: {
  kind: DotMatrixIconKind;
  size?: number;
  accentSignal?: boolean;
  className?: string;
}) {
  const rows = DOT_ICONS_7X7[kind];
  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {rows.map((row, r) =>
        row.split("").map((cell, c) => {
          const cx = 2.5 + c * 3.83;
          const cy = 2.5 + r * 3.83;
          const fill =
            cell === "2" && accentSignal
              ? "var(--nth-signal)"
              : cell !== "0"
                ? "var(--nth-led-lit)"
                : "var(--nth-led-dim)";
          return <circle key={`${r}-${c}`} cx={cx} cy={cy} r={1.35} fill={fill} />;
        })
      )}
    </svg>
  );
}

/* ============================================================================
 * 5. Hardware Loading States & Buttons (<NothingSpinner />, <NothingSkeleton />, <NothingButton />)
 * ============================================================================ */
export function NothingSpinner({
  size = 14,
  className = "",
  label = "Loading",
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ width: size, height: size }}
      className={`nth-spinner shrink-0 ${className}`}
    />
  );
}

export function NothingSkeleton({
  className = "h-4 w-full",
  rounded = "pill",
}: {
  className?: string;
  rounded?: "pill" | "key" | "tile";
}) {
  const radiusClass =
    rounded === "tile"
      ? "rounded-[20px]"
      : rounded === "key"
        ? "rounded-[8px]"
        : "rounded-full";
  return <div aria-hidden="true" className={`nth-skeleton ${radiusClass} ${className}`} />;
}

export interface NothingInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function NothingInput({
  id,
  label,
  hint,
  error,
  className = "",
  style,
  ...props
}: NothingInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: "var(--nth-font-mono)",
            color: "var(--nth-ink-muted)",
          }}
          className="block text-[10px] font-medium tracking-[0.12em] uppercase"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--nth-surface-elevated)",
          borderColor: error ? "var(--nth-signal)" : "var(--nth-border-strong)",
          color: "var(--nth-ink)",
          fontFamily: "var(--nth-font-mono)",
          ...style,
        }}
        className={`nth-snap min-h-[44px] w-full rounded-[8px] border px-3.5 text-sm outline-none placeholder:text-[var(--nth-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{
            fontFamily: "var(--nth-font-mono)",
            color: "var(--nth-signal)",
          }}
          className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.04em] uppercase"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--nth-signal)" }}
            className="h-1.5 w-1.5 shrink-0 rounded-full"
          />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{
            fontFamily: "var(--nth-font-mono)",
            color: "var(--nth-ink-muted)",
          }}
          className="text-[11px]"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface NothingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline" | "ghost" | "signal";
  shape?: "pill" | "key";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function NothingButton({
  variant = "solid",
  shape = "pill",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: NothingButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[48px] px-6 text-sm gap-2"
        : "min-h-[42px] px-4.5 text-[13px] gap-2";

  const radiusClass = shape === "pill" ? "rounded-full" : "rounded-[8px]";

  const variantStyle: Record<
    NonNullable<NothingButtonProps["variant"]>,
    React.CSSProperties
  > = {
    solid: {
      backgroundColor: "var(--nth-invert-bg)",
      color: "var(--nth-invert-ink)",
      border: "1px solid transparent",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--nth-ink)",
      border: "1px solid var(--nth-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--nth-ink-secondary)",
      border: "1px solid transparent",
    },
    signal: {
      backgroundColor: "var(--nth-signal)",
      color: "var(--nth-signal-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--nth-font-mono)",
        ...variantStyle[variant],
        ...style,
      }}
      className={[
        "nth-snap inline-flex select-none items-center justify-center whitespace-nowrap font-medium tracking-[0.04em] uppercase",
        variant === "ghost"
          ? "hover:bg-[var(--nth-surface-subtle)] hover:text-[var(--nth-ink)]"
          : variant === "outline"
            ? "hover:bg-[var(--nth-surface-subtle)]"
            : variant === "signal"
              ? "hover:bg-[var(--nth-signal-hover)]"
              : "hover:opacity-90",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        radiusClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NothingSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

/* ============================================================================
 * 6. Tactile Hardware Toggle with Signal Red Active LED (<NothingHardwareToggle />)
 * ============================================================================ */
export function NothingHardwareToggle({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked
          ? "var(--nth-invert-bg)"
          : "var(--nth-surface-elevated)",
        borderColor: checked ? "var(--nth-invert-bg)" : "var(--nth-border-strong)",
      }}
      className="nth-snap relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      {/* Subtle unlit left dot when checked */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: checked
            ? "var(--nth-invert-ink)"
            : "var(--nth-ink-muted)",
          opacity: checked ? 0.35 : 0.25,
        }}
        className="pointer-events-none absolute left-2.5 h-1.5 w-1.5 rounded-full"
      />
      {/* Mechanical sliding thumb with embedded #d71921 Signal Red LED dot when active */}
      <span
        style={{
          backgroundColor: checked ? "var(--nth-invert-ink)" : "var(--nth-ink)",
        }}
        className={`nth-toggle-thumb relative z-10 flex h-5.5 w-5.5 items-center justify-center rounded-full ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--nth-signal)" : "var(--nth-surface)",
          }}
          className="h-2 w-2 rounded-full transition-colors duration-150"
        />
      </span>
    </button>
  );
}

/* ============================================================================
 * 7. Monochrome Sliding Segmented Capsule (<NothingSegmentedControl />)
 * ============================================================================ */
export function NothingSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = "sm",
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const btnRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = React.useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const labelsKey = options.map((o) => `${o.value}:${o.label}`).join("|");

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current[value];
    if (!container || !activeBtn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    setThumb({
      left: bRect.left - cRect.left,
      width: bRect.width,
    });
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, labelsKey]);

  const padClass =
    size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs";

  return (
    <div
      ref={containerRef}
      role="tablist"
      style={{
        backgroundColor: "var(--nth-surface-elevated)",
        borderColor: "var(--nth-border)",
        fontFamily: "var(--nth-font-mono)",
      }}
      className={`relative inline-flex max-w-full items-center overflow-x-auto rounded-full border p-1 ${className}`}
    >
      {thumb.width > 0 ? (
        <span
          aria-hidden="true"
          style={{
            width: `${thumb.width}px`,
            transform: `translateX(${thumb.left - 4}px)`,
            backgroundColor: "var(--nth-invert-bg)",
          }}
          className="nth-toggle-thumb pointer-events-none absolute top-1 bottom-1 left-1 rounded-full"
        />
      ) : null}

      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              color: active ? "var(--nth-invert-ink)" : "var(--nth-ink-secondary)",
            }}
            className={`relative z-10 cursor-pointer whitespace-nowrap rounded-full font-medium tracking-[0.04em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)] ${padClass}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 8. Modular Matte Hardware Widget Frame (<NothingWidgetTile />)
 * ============================================================================ */
export function NothingWidgetTile({
  variant = "tile",
  shape = "card",
  dottedBorder = false,
  dotGrid = false,
  className = "",
  style,
  children,
}: {
  variant?: "tile" | "elevated" | "recessed";
  shape?: "card" | "pill" | "circle";
  dottedBorder?: boolean;
  dotGrid?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const bg =
    variant === "elevated"
      ? "var(--nth-surface-elevated)"
      : variant === "recessed"
        ? "var(--nth-bg)"
        : "var(--nth-surface)";

  const radiusClass =
    shape === "circle"
      ? "rounded-full aspect-square"
      : shape === "pill"
        ? "rounded-full"
        : "rounded-[24px]";

  return (
    <div
      style={{
        backgroundColor: bg,
        borderColor: dottedBorder ? "var(--nth-border-dotted)" : "var(--nth-border)",
        borderStyle: dottedBorder ? "dotted" : "solid",
        ...style,
      }}
      className={[
        "min-w-0 border",
        radiusClass,
        dotGrid ? "nth-dot-grid" : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

/* ============================================================================
 * 9. Clean-Room Concentric LED Ring Simulator (<GlyphRingSimulator />)
 * ============================================================================ */
export type GlyphPattern = "pulse" | "essential" | "timer" | "battery" | "silent";

export function GlyphRingSimulator({
  pattern = "pulse",
  brightness = 85,
  isPlaying = true,
  progress = 72,
  locale = "zh",
  compact = false,
}: {
  pattern?: GlyphPattern;
  brightness?: number;
  isPlaying?: boolean;
  progress?: number;
  locale?: "zh" | "en";
  compact?: boolean;
}) {
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!isPlaying || pattern === "silent") return;
    const interval = window.setInterval(() => {
      setTick((t) => (t + 1) % 24);
    }, 180);
    return () => window.clearInterval(interval);
  }, [isPlaying, pattern]);

  const scale = Math.max(0, Math.min(1, brightness / 100));

  // Determine zone intensities (0..1) cleanly from pattern & step tick
  const arcIntensities = React.useMemo(() => {
    if (pattern === "silent") return [0, 0, 0, 0];
    if (pattern === "pulse") {
      const wave = (offset: number) =>
        0.22 + 0.78 * (0.5 + 0.5 * Math.sin(((tick + offset) / 24) * Math.PI * 2));
      return [wave(0), wave(4), wave(8), wave(12)];
    }
    if (pattern === "essential") {
      const active = tick % 6 < 3 ? 1 : 0.16;
      return [active, 0.14, 0.14, active];
    }
    if (pattern === "timer") {
      const ratio = ((24 - (tick % 24)) / 24) * 4;
      return [0, 1, 2, 3].map((idx) => Math.max(0.08, Math.min(1, ratio - idx)));
    }
    // battery
    const pct = progress / 100;
    const filled = pct * 4;
    const pulseTip = tick % 4 < 2 ? 1 : 0.45;
    return [0, 1, 2, 3].map((idx) => {
      if (filled >= idx + 1) return 1;
      if (filled > idx) return pulseTip;
      return 0.08;
    });
  }, [pattern, tick, progress]);

  const innerDots = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 - 90) * (Math.PI / 180);
    const cx = 100 + Math.cos(angle) * 46;
    const cy = 100 + Math.sin(angle) * 46;
    let lit = 0.12;
    if (pattern === "pulse") {
      const dist = Math.min(
        Math.abs(idx - (tick % 12)),
        12 - Math.abs(idx - (tick % 12))
      );
      lit = dist === 0 ? 1 : dist === 1 ? 0.65 : dist === 2 ? 0.3 : 0.12;
    } else if (pattern === "essential") {
      lit = idx % 3 === 0 && tick % 6 < 3 ? 0.95 : 0.12;
    } else if (pattern === "timer") {
      const remaining = Math.ceil(((24 - (tick % 24)) / 24) * 12);
      lit = idx < remaining ? 0.95 : 0.1;
    } else if (pattern === "battery") {
      const filledDots = Math.round((progress / 100) * 12);
      lit = idx < filledDots ? 0.95 : 0.1;
    }
    return { idx, cx, cy, opacity: Math.max(0.1, lit * scale) };
  });

  const barSegments = Array.from({ length: 6 }, (_, idx) => {
    let active = false;
    if (pattern === "battery") {
      active = idx < Math.round((progress / 100) * 6);
    } else if (pattern === "timer") {
      active = idx < Math.ceil(((24 - (tick % 24)) / 24) * 6);
    } else if (pattern === "pulse") {
      active = idx === tick % 6 || idx === (tick + 1) % 6;
    } else if (pattern === "essential") {
      active = tick % 6 < 3 && (idx === 2 || idx === 3);
    }
    return { idx, active };
  });

  const signalActive =
    pattern === "essential"
      ? tick % 4 < 2
      : pattern === "pulse"
        ? tick % 8 < 2
        : false;

  const readoutText =
    pattern === "silent"
      ? "OFF"
      : pattern === "battery"
        ? `${Math.round(progress)}%`
        : pattern === "timer"
          ? `00:${String(24 - (tick % 24)).padStart(2, "0")}`
          : pattern === "essential"
            ? "ALRT"
            : `${Math.round(brightness)}%`;

  const patternBadge = {
    pulse: locale === "zh" ? "脉冲同步" : "PULSE SYNC",
    essential: locale === "zh" ? "重要提醒" : "ESSENTIAL",
    timer: locale === "zh" ? "倒计时环" : "COUNTDOWN",
    battery: locale === "zh" ? "充电刻度" : "CHARGE METER",
    silent: locale === "zh" ? "静默休眠" : "SILENT OFF",
  }[pattern];

  return (
    <div
      style={{
        backgroundColor: "var(--nth-glyph-chamber)",
        borderColor: "var(--nth-border-strong)",
      }}
      className={`nth-dot-grid-dense relative flex flex-col items-center justify-between overflow-hidden rounded-[28px] border text-white ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      {/* Top optical chamber header */}
      <div
        style={{ fontFamily: "var(--nth-font-mono)" }}
        className="flex w-full items-center justify-between gap-2 text-[10px] tracking-[0.12em] uppercase"
      >
        <span className="inline-flex items-center gap-1.5 text-[#a0a0a4]">
          <span
            style={{
              backgroundColor:
                pattern === "silent"
                  ? "rgba(255,255,255,0.22)"
                  : signalActive || pattern === "essential"
                    ? "var(--nth-signal)"
                    : "#ffffff",
            }}
            className={`h-2 w-2 rounded-full ${
              pattern === "essential" && isPlaying ? "nth-rec-blink" : ""
            }`}
          />
          <span>{patternBadge}</span>
        </span>
        <span className="tabular-nums text-[#a0a0a4]">
          {brightness}% LUM
        </span>
      </div>

      {/* Clean-room concentric geometric LED ring SVG */}
      <div className={`relative my-2 flex items-center justify-center ${compact ? "w-40" : "w-52 sm:w-56"}`}>
        <svg viewBox="0 0 200 200" className="h-auto w-full" role="img" aria-label={patternBadge}>
          {/* Subtle hardware calibration hairlines */}
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <circle
            cx="100"
            cy="100"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />

          {/* 4 outer concentric LED arc zones */}
          {[
            "M 42 56 A 72 72 0 0 1 158 56",
            "M 164 68 A 72 72 0 0 1 158 144",
            "M 146 156 A 72 72 0 0 1 54 156",
            "M 42 144 A 72 72 0 0 1 36 68",
          ].map((d, idx) => {
            const intensity = arcIntensities[idx] * scale;
            return (
              <g key={idx}>
                {/* Unlit track */}
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                {/* Lit optical LED arc */}
                <path
                  d={d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeOpacity={intensity}
                  className="nth-glyph-segment"
                />
              </g>
            );
          })}

          {/* 12 radial inner LED matrix dots */}
          {innerDots.map((dot) => (
            <circle
              key={dot.idx}
              cx={dot.cx}
              cy={dot.cy}
              r={2.8}
              fill="#ffffff"
              fillOpacity={dot.opacity}
            />
          ))}

          {/* Top-right Essential Signal Red LED marker */}
          <circle
            cx="166"
            cy="34"
            r="4.5"
            fill={signalActive ? "#d71921" : "rgba(255,255,255,0.12)"}
          />
          {signalActive ? (
            <circle
              cx="166"
              cy="34"
              r="8.5"
              fill="none"
              stroke="#d71921"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
          ) : null}
        </svg>

        {/* Center dot-matrix readout inside ring */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <DotMatrixDisplay
            value={readoutText}
            tone="chamber"
            signalChars={pattern === "essential" ? "ALRT" : ""}
            height={compact ? 14 : 18}
            showUnlit={false}
          />
        </div>
      </div>

      {/* Bottom 6-segment linear LED meter bar */}
      <div className="flex w-full max-w-[180px] items-center justify-between gap-1.5 pt-1">
        {barSegments.map((seg) => (
          <span
            key={seg.idx}
            style={{
              backgroundColor:
                seg.active && pattern !== "silent"
                  ? pattern === "essential"
                    ? "var(--nth-signal)"
                    : "#ffffff"
                  : "rgba(255,255,255,0.14)",
              opacity: seg.active && pattern !== "silent" ? Math.max(0.25, scale) : 1,
            }}
            className="h-1.5 flex-1 rounded-full transition-opacity duration-200"
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. Default Export: Interactive Nothing OS Primitives Lab
 * ============================================================================ */
type LabLocale = "zh" | "en";

const LAB_ICONS = [
  { id: "wifi", labelZh: "无线网络", labelEn: "Wi-Fi", icon: Wifi },
  { id: "bt", labelZh: "蓝牙连接", labelEn: "Bluetooth", icon: Bluetooth },
  { id: "mic", labelZh: "语音采集", labelEn: "Recorder", icon: Mic },
  { id: "audio", labelZh: "降噪耳机", labelEn: "Audio ANC", icon: Headphones },
  { id: "clock", labelZh: "点阵时钟", labelEn: "Matrix Clock", icon: Clock },
  { id: "battery", labelZh: "电源管理", labelEn: "Battery", icon: BatteryCharging },
  { id: "bell", labelZh: "重要提醒", labelEn: "Essential", icon: Bell },
  { id: "lock", labelZh: "硬件锁", labelEn: "Passkey", icon: Lock },
  { id: "cpu", labelZh: "内核状态", labelEn: "Core Spec", icon: Cpu },
  { id: "sliders", labelZh: "均衡器", labelEn: "Equalizer", icon: Sliders },
  { id: "radio", labelZh: "热点信号", labelEn: "Hotspot", icon: Radio },
  { id: "volume", labelZh: "触觉声效", labelEn: "Acoustic", icon: Volume2 },
] as const;

export default function NothingOsPrimitivesDemo({
  locale = "zh",
}: {
  locale?: LabLocale;
} = {}) {
  const isZh = locale === "zh";

  // (a) Dot-Matrix Lab state
  const [matrixText, setMatrixText] = React.useState("09:41");
  const [matrixPitch, setMatrixPitch] = React.useState<"compact" | "standard" | "macro">(
    "standard"
  );
  const [showUnlitDots, setShowUnlitDots] = React.useState(true);
  const [signalAccentSymbols, setSignalAccentSymbols] = React.useState(true);

  // (b) Signal Red Discipline Tester state
  const [disciplineMode, setDisciplineMode] = React.useState<"do" | "dont">("do");
  const [liveRecSim, setLiveRecSim] = React.useState(true);

  // (c) Iconography Lab state
  const [strokeMode, setStrokeMode] = React.useState<"nth" | "heavy">("nth");
  const [selectedIconId, setSelectedIconId] = React.useState<string>("mic");

  // (d) Widget & Controls Lab state
  const [glyphPattern, setGlyphPattern] = React.useState<GlyphPattern>("pulse");
  const [toggleGlyph, setToggleGlyph] = React.useState(true);
  const [toggleMono, setToggleMono] = React.useState(true);
  const [toggleDnd, setToggleDnd] = React.useState(false);
  const [segmentValue, setSegmentValue] = React.useState<"anc" | "trans" | "off">("anc");

  // (e) Mechanical Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [stepTick, setStepTick] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(
      () => setStepTick((t) => (t + 1) % 8),
      slowMo ? 650 : 220
    );
    return () => window.clearInterval(id);
  }, [slowMo]);

  const replayRace = () => {
    setRaceOn(false);
    setRaceRunId((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const pitchConfig = {
    compact: { dotSize: 3.2, gap: 1.6, charGap: 4.5, height: 28 },
    standard: { dotSize: 4, gap: 2, charGap: 6, height: 38 },
    macro: { dotSize: 5, gap: 2.6, charGap: 7.5, height: 48 },
  }[matrixPitch];

  const selectedIcon =
    LAB_ICONS.find((i) => i.id === selectedIconId) ?? LAB_ICONS[0];

  const motionTracks = [
    {
      id: "press",
      name: isZh ? "硬件微动按压" : "Hardware Micro-Press",
      spec: "120ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      duration: 120,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      allowed: true,
    },
    {
      id: "snap",
      name: isZh ? "官网实测切换" : "nothing.tech Standard Snap",
      spec: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      duration: 150,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      allowed: true,
    },
    {
      id: "slide",
      name: isZh ? "分段胶囊滑动" : "Segmented Mechanical Slide",
      spec: "200ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      duration: 200,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      allowed: true,
    },
    {
      id: "step",
      name: isZh ? "点阵步进时钟" : "Dot-Matrix Step Tick",
      spec: "480ms steps(4, end)",
      duration: 480,
      easing: "steps(4, end)",
      allowed: true,
    },
    {
      id: "banned",
      name: isZh ? "✕ 禁用橡皮筋弹跳" : "✕ Banned Rubber-Band Overshoot",
      spec: "620ms cubic-bezier(0.34, 1.56, 0.64, 1)",
      duration: 620,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      allowed: false,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Lab Header */}
        <NothingWidgetTile dotGrid className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <div
                style={{
                  backgroundColor: "var(--nth-surface-elevated)",
                  borderColor: "var(--nth-border-strong)",
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border"
              >
                <NothingDotMark className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                  className="text-[11px] tracking-[0.14em] uppercase"
                >
                  TN-BRAND-009 // NOTHING OS PRIMITIVES LAB
                </div>
                <h1 className="mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl">
                  {isZh
                    ? "工业极简原语、点阵矩阵与信号红纪律实验室"
                    : "Industrial Monochrome, Dot-Matrix & Signal Red Lab"}
                </h1>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "var(--nth-surface-elevated)",
                borderColor: "var(--nth-border)",
                fontFamily: "var(--nth-font-mono)",
              }}
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px]"
            >
              <span
                style={{ backgroundColor: "var(--nth-signal)" }}
                className="nth-rec-blink h-2 w-2 rounded-full"
              />
              <span style={{ color: "var(--nth-ink-secondary)" }}>
                {isZh ? "OLED 暗黑优先 · 1.5PX 线宽" : "OLED DEFAULT · 1.5PX GRID"}
              </span>
            </div>
          </div>
        </NothingWidgetTile>

        {/* (a) Interactive Dot-Matrix Numeral & Character Matrix */}
        <NothingWidgetTile className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                01 // DOT-MATRIX 5×7 LED ENGINE
              </div>
              <h2 className="mt-1 text-base font-semibold sm:text-lg">
                {isZh ? "交互式 5×7 点阵数字与字符生成器" : "Interactive 5×7 Dot-Matrix Character Engine"}
              </h2>
            </div>
            <NothingSegmentedControl
              value={matrixPitch}
              onChange={setMatrixPitch}
              options={[
                { value: "compact", label: isZh ? "紧凑" : "COMPACT" },
                { value: "standard", label: isZh ? "标准" : "STANDARD" },
                { value: "macro", label: isZh ? "巨幕" : "MACRO" },
              ]}
            />
          </div>

          {/* Live LED Stage */}
          <div
            style={{
              backgroundColor: "var(--nth-bg)",
              borderColor: "var(--nth-border-dotted)",
            }}
            className="nth-dot-grid mt-4 flex min-h-[120px] items-center justify-center overflow-x-auto rounded-[20px] border border-dotted px-4 py-6"
          >
            <DotMatrixDisplay
              value={matrixText || "00:00"}
              dotSize={pitchConfig.dotSize}
              gap={pitchConfig.gap}
              charGap={pitchConfig.charGap}
              height={pitchConfig.height}
              showUnlit={showUnlitDots}
              signalChars={signalAccentSymbols ? ":°%" : ""}
            />
          </div>

          {/* Controls */}
          <div className="mt-4 grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label
                htmlFor="nth-matrix-input"
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="mb-1.5 block text-[10px] tracking-[0.12em] uppercase"
              >
                {isZh ? "自定义字符 (0-9 A-Z : ° %)" : "LIVE INPUT (0-9 A-Z : ° %)"}
              </label>
              <input
                id="nth-matrix-input"
                type="text"
                maxLength={10}
                value={matrixText}
                onChange={(e) => setMatrixText(e.target.value.toUpperCase())}
                style={{
                  backgroundColor: "var(--nth-surface-elevated)",
                  borderColor: "var(--nth-border-strong)",
                  color: "var(--nth-ink)",
                  fontFamily: "var(--nth-font-mono)",
                }}
                className="h-10 w-full rounded-[8px] border px-3 text-sm tracking-widest uppercase focus:outline-2 focus:outline-[var(--nth-signal)]"
              />
            </div>

            <div className="sm:col-span-7">
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="mb-1.5 text-[10px] tracking-[0.12em] uppercase"
              >
                {isZh ? "硬件预设读数" : "HARDWARE TELEMETRY PRESETS"}
              </div>
              <div className="flex flex-wrap gap-2">
                {["09:41", "22°C", "84%", "REC 04", "GLYPH", "120HZ"].map((preset) => {
                  const active = matrixText === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMatrixText(preset)}
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        backgroundColor: active
                          ? "var(--nth-invert-bg)"
                          : "var(--nth-surface-elevated)",
                        color: active ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                        borderColor: "var(--nth-border)",
                      }}
                      className="nth-snap h-10 cursor-pointer rounded-full border px-3.5 text-xs font-medium"
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="nth-dot-divider mt-4 flex flex-wrap items-center justify-between gap-4 pt-4">
            <div className="flex items-center gap-3">
              <NothingHardwareToggle
                checked={showUnlitDots}
                onChange={setShowUnlitDots}
                ariaLabel={isZh ? "显示未点亮矩阵孔洞" : "Show unlit LED matrix holes"}
              />
              <span className="text-xs" style={{ color: "var(--nth-ink-secondary)" }}>
                {isZh ? "显示未点亮 LED 矩阵孔" : "Show unlit LED holes"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <NothingHardwareToggle
                checked={signalAccentSymbols}
                onChange={setSignalAccentSymbols}
                ariaLabel={isZh ? "符号启用信号红" : "Signal Red telemetry symbols"}
              />
              <span className="text-xs" style={{ color: "var(--nth-ink-secondary)" }}>
                {isZh ? "冒号 / 符号启用信号红 (#d71921)" : "Signal Red on : ° % symbols"}
              </span>
            </div>
          </div>
        </NothingWidgetTile>

        {/* (b) Signal Red #d71921 Discipline Tester */}
        <NothingWidgetTile className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                02 // SIGNAL RED #D71921 DISCIPLINE TESTER
              </div>
              <h2 className="mt-1 text-base font-semibold sm:text-lg">
                {isZh ? "信号红功能性纪律对比测试" : "Signal Red Functional Discipline Tester"}
              </h2>
            </div>
            <NothingSegmentedControl
              value={disciplineMode}
              onChange={setDisciplineMode}
              options={[
                { value: "do", label: isZh ? "✓ 规范 (DO)" : "✓ DISCIPLINED (DO)" },
                { value: "dont", label: isZh ? "✕ 滥用 (DON'T)" : "✕ SPAM (DON'T)" },
              ]}
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-12">
            <div className="md:col-span-7">
              {disciplineMode === "do" ? (
                <div
                  style={{
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border-strong)",
                  }}
                  className="rounded-[20px] border p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor: liveRecSim
                            ? "var(--nth-signal)"
                            : "var(--nth-ink-muted)",
                        }}
                        className={`h-2.5 w-2.5 rounded-full ${liveRecSim ? "nth-rec-blink" : ""}`}
                      />
                      <span
                        style={{ fontFamily: "var(--nth-font-mono)" }}
                        className="text-xs font-medium tracking-[0.1em] uppercase"
                      >
                        {liveRecSim
                          ? isZh
                            ? "REC // 音频采集进行中"
                            : "REC // LIVE CAPTURE"
                          : isZh
                            ? "STANDBY // 已就绪"
                            : "STANDBY // IDLE"}
                      </span>
                    </div>
                    <NothingHardwareToggle
                      checked={liveRecSim}
                      onChange={setLiveRecSim}
                      ariaLabel={isZh ? "切换录音信号状态" : "Toggle live recording signal"}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <DotMatrixDisplay
                      value={liveRecSim ? "01:24" : "00:00"}
                      height={26}
                      signalChars={liveRecSim ? ":" : ""}
                    />
                    <NothingButton
                      variant={liveRecSim ? "signal" : "solid"}
                      size="sm"
                      onClick={() => setLiveRecSim((v) => !v)}
                    >
                      <NothingIcon icon={Mic} size="xs" />
                      {liveRecSim
                        ? isZh
                          ? "停止录音"
                          : "STOP REC"
                        : isZh
                          ? "开始录音"
                          : "START REC"}
                    </NothingButton>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #d71921 0%, #8f0f15 65%, #3a0709 100%)",
                    borderColor: "#ef232b",
                  }}
                  className="rounded-[20px] border p-5 text-white"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                    <NothingIcon icon={ShieldAlert} size="sm" />
                    {isZh
                      ? "反面示例：全卡片大面积红渐变泛滥"
                      : "ANTI-PATTERN: FULL-CARD RED GRADIENT BLOAT"}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {isZh
                      ? "当整个磁贴被红色渐变淹没时，真正需要警示的录音红点与硬件状态灯立刻失去辨识度，破坏 OLED 极简黑白张力。"
                      : "Flooding entire tiles with red gradients destroys the optical salience of active REC dots and hardware switch pips, breaking OLED monochrome clarity."}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[11px]">
                    <X size={13} />
                    <span>
                      {isZh ? "色彩占比 92% · 违背 <3% 红线" : "92% RED COVERAGE · FAILS <3% RULE"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                backgroundColor: "var(--nth-bg)",
                borderColor: "var(--nth-border)",
              }}
              className="flex flex-col justify-between gap-3 rounded-[20px] border p-4 md:col-span-5"
            >
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[10px] tracking-[0.12em] uppercase"
              >
                {isZh ? "实时审计指标" : "LIVE AUDIT TELEMETRY"}
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--nth-ink-secondary)" }}>
                    {isZh ? "色值锚点" : "Hex Anchor"}
                  </span>
                  <code style={{ fontFamily: "var(--nth-font-mono)" }}>#d71921</code>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--nth-ink-secondary)" }}>
                    {isZh ? "画面红面积" : "Red Coverage"}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color:
                        disciplineMode === "do" ? "var(--nth-ink)" : "var(--nth-signal)",
                    }}
                    className="font-semibold"
                  >
                    {disciplineMode === "do" ? "1.4% PASS" : "92.0% FAIL"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--nth-ink-secondary)" }}>
                    {isZh ? "允许语义" : "Allowed Roles"}
                  </span>
                  <span style={{ fontFamily: "var(--nth-font-mono)" }}>
                    REC · PIP · ALERT
                  </span>
                </div>
              </div>
              <div className="nth-dot-divider pt-2.5 text-[11px]" style={{ color: "var(--nth-ink-secondary)" }}>
                {disciplineMode === "do"
                  ? isZh
                    ? "✓ 仅用于活跃录音点、开关 LED 芯与核心提醒，保持黑白纯粹。"
                    : "✓ Strictly scoped to active REC dots, switch pips, and live alerts."
                  : isZh
                    ? "✕ 严禁在静态横幅、卡片背景或装饰标签上大面积涂红。"
                    : "✕ Never coat banners, cards, or decorative tags in Signal Red."}
              </div>
            </div>
          </div>
        </NothingWidgetTile>

        {/* (c) Dotted-Line & 1.5px Technical Iconography Spec */}
        <NothingWidgetTile className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                03 // 1.5PX TECHNICAL LINE & 7×7 DOT GLYPHS
              </div>
              <h2 className="mt-1 text-base font-semibold sm:text-lg">
                {isZh ? "点阵与 1.5px 工业丝印图标规范" : "Dot-Matrix & 1.5px Technical Iconography"}
              </h2>
            </div>
            <NothingSegmentedControl
              value={strokeMode}
              onChange={setStrokeMode}
              options={[
                { value: "nth", label: isZh ? "1.5px 工业标准" : "1.5PX TECHNICAL" },
                { value: "heavy", label: isZh ? "2.25px 过重对比" : "2.25PX HEAVY" },
              ]}
            />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            {/* 12 clickable calibrated icons */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:col-span-7">
              {LAB_ICONS.map((item) => {
                const active = item.id === selectedIconId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-surface-elevated)",
                      color: active ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                      borderColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-border)",
                    }}
                    className="nth-snap flex min-h-[64px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[16px] border p-2.5"
                  >
                    <NothingIcon
                      icon={item.icon}
                      size="md"
                      strokeWidth={strokeMode === "nth" ? 1.5 : 2.25}
                    />
                    <span
                      style={{ fontFamily: "var(--nth-font-mono)" }}
                      className="truncate text-[10px] tracking-wide"
                    >
                      {isZh ? item.labelZh : item.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Inspector + 7x7 Dot Matrix Glyphs */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: "var(--nth-border)",
                }}
                className="rounded-[18px] border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    style={{
                      backgroundColor: "var(--nth-surface-elevated)",
                      borderColor: "var(--nth-border-dotted)",
                    }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dotted"
                  >
                    <NothingIcon
                      icon={selectedIcon.icon}
                      size="lg"
                      strokeWidth={strokeMode === "nth" ? 1.5 : 2.25}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">
                      {isZh ? selectedIcon.labelZh : selectedIcon.labelEn}
                    </div>
                    <div
                      style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                      className="mt-0.5 text-[11px]"
                    >
                      stroke={strokeMode === "nth" ? "1.5px" : "2.25px"} · hit≥48px
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: "var(--nth-border-dotted)",
                }}
                className="rounded-[18px] border border-dotted p-4"
              >
                <div
                  style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                  className="mb-3 text-[10px] tracking-[0.12em] uppercase"
                >
                  {isZh ? "7×7 硬件点阵状态符" : "7×7 DOT-MATRIX STATUS GLYPHS"}
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {(["sun", "rain", "wind", "bolt", "mic", "lock"] as DotMatrixIconKind[]).map(
                    (kind) => (
                      <div
                        key={kind}
                        style={{
                          backgroundColor: "var(--nth-surface)",
                          borderColor: "var(--nth-border)",
                        }}
                        className="flex aspect-square items-center justify-center rounded-full border"
                      >
                        <DotMatrixIcon kind={kind} size={22} />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </NothingWidgetTile>

        {/* (d) Widget Geometry, Hardware Controls & Glyph Simulator Showcase */}
        <NothingWidgetTile className="p-5 sm:p-6">
          <div
            style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
            className="text-[11px] tracking-[0.12em] uppercase"
          >
            04 // WIDGET GEOMETRY, CONTROLS & GLYPH RING
          </div>
          <h2 className="mt-1 text-base font-semibold sm:text-lg">
            {isZh ? "小组件骨架、硬件控件与 Glyph 环原语" : "Widget Geometry, Controls & Glyph Ring"}
          </h2>

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            {/* Buttons & Controls */}
            <div className="space-y-4 lg:col-span-7">
              <div
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: "var(--nth-border)",
                }}
                className="space-y-3 rounded-[20px] border p-4"
              >
                <div
                  style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                  className="text-[10px] tracking-[0.12em] uppercase"
                >
                  {isZh ? "按钮变体 (胶囊 & 8px 硬件键)" : "BUTTON VARIANTS (PILL & 8PX KEY)"}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <NothingButton variant="solid" shape="pill">
                    {isZh ? "主单色胶囊" : "SOLID PILL"}
                  </NothingButton>
                  <NothingButton variant="outline" shape="pill">
                    {isZh ? "描边胶囊" : "OUTLINE"}
                  </NothingButton>
                  <NothingButton variant="signal" shape="pill">
                    <NothingIcon icon={Mic} size="xs" />
                    {isZh ? "信号红触发" : "SIGNAL REC"}
                  </NothingButton>
                  <NothingButton variant="outline" shape="key">
                    {isZh ? "硬件方键" : "KEY 8PX"}
                  </NothingButton>
                  <NothingButton variant="ghost" shape="key">
                    {isZh ? "极简幽灵" : "GHOST"}
                  </NothingButton>
                  <NothingButton variant="solid" shape="pill" loading>
                    {isZh ? "固件同步中" : "SYNCING"}
                  </NothingButton>
                </div>

                {/* Loading & Skeleton Boundary States */}
                <div className="nth-dot-divider grid gap-3 pt-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5">
                    <NothingSpinner size={15} />
                    <span
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        color: "var(--nth-ink-secondary)",
                      }}
                      className="text-[11px] uppercase"
                    >
                      {isZh ? "BLE 硬件握手中…" : "BLE ENCLAVE HANDSHAKE..."}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <NothingSkeleton className="h-3 w-3/4" rounded="pill" />
                    <NothingSkeleton className="h-3 w-1/2" rounded="pill" />
                  </div>
                </div>

                {/* Tactile Hardware Input & Signal Red Validation State */}
                <div className="nth-dot-divider grid gap-3 pt-3 sm:grid-cols-2">
                  <NothingInput
                    label={isZh ? "设备配对编号" : "UNIT SERIAL ID"}
                    defaultValue="NTH-09-8841"
                    hint={isZh ? "支持字母、数字与连字符" : "Alphanumeric hardware unit code"}
                  />
                  <NothingInput
                    label={isZh ? "硬件口令校验（错误态）" : "HARDWARE CODE (ERROR STATE)"}
                    defaultValue="000"
                    error={
                      isZh
                        ? "ERR // 需输入完整 4 位硬件口令"
                        : "ERR // ENTER FULL 4-DIGIT HARDWARE CODE"
                    }
                  />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: "var(--nth-border)",
                }}
                className="space-y-3 rounded-[20px] border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                    className="text-[10px] tracking-[0.12em] uppercase"
                  >
                    {isZh ? "降噪分段胶囊" : "MONOCHROME SEGMENTED"}
                  </span>
                  <NothingSegmentedControl
                    value={segmentValue}
                    onChange={setSegmentValue}
                    options={[
                      { value: "anc", label: isZh ? "降噪" : "ANC" },
                      { value: "trans", label: isZh ? "通透" : "TRANSPARENCY" },
                      { value: "off", label: isZh ? "关闭" : "OFF" },
                    ]}
                  />
                </div>

                <div className="nth-dot-divider space-y-2.5 pt-3">
                  {[
                    {
                      label: isZh ? "翻转启动 Glyph 灯效" : "Flip to Glyph",
                      checked: toggleGlyph,
                      set: setToggleGlyph,
                    },
                    {
                      label: isZh ? "强制单色图标主题" : "Monochrome Icon Pack",
                      checked: toggleMono,
                      set: setToggleMono,
                    },
                    {
                      label: isZh ? "免打扰勿扰模式" : "Do Not Disturb",
                      checked: toggleDnd,
                      set: setToggleDnd,
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3">
                      <span className="text-sm">{row.label}</span>
                      <NothingHardwareToggle
                        checked={row.checked}
                        onChange={row.set}
                        ariaLabel={row.label}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Compact Glyph Simulator */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <GlyphRingSimulator
                pattern={glyphPattern}
                brightness={88}
                progress={78}
                locale={locale}
                compact
              />
              <div className="flex flex-wrap justify-center gap-1.5">
                {(["pulse", "essential", "timer", "battery", "silent"] as GlyphPattern[]).map(
                  (p) => {
                    const active = glyphPattern === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setGlyphPattern(p)}
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          backgroundColor: active
                            ? "var(--nth-invert-bg)"
                            : "var(--nth-surface-elevated)",
                          color: active ? "var(--nth-invert-ink)" : "var(--nth-ink-secondary)",
                          borderColor: "var(--nth-border)",
                        }}
                        className="nth-snap cursor-pointer rounded-full border px-2.5 py-1 text-[10px] uppercase"
                      >
                        {p}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </NothingWidgetTile>

        {/* (e) Mechanical Step-Ease vs Hardware Snap Motion Lab */}
        <NothingWidgetTile className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                05 // MECHANICAL STEP-EASE & HARDWARE SNAP MOTION LAB
              </div>
              <h2 className="mt-1 text-base font-semibold sm:text-lg">
                {isZh ? "机械卡点、官网实测曲线与步进动效赛道" : "Mechanical Detent & Step-Ease Motion Lab"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NothingButton
                variant="outline"
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <NothingIcon icon={Gauge} size="xs" />
                {slowMo
                  ? isZh
                    ? "慢放 3×"
                    : "SLOW 3×"
                  : isZh
                    ? "常速 1×"
                    : "SPEED 1×"}
              </NothingButton>
              <NothingButton variant="solid" size="sm" onClick={replayRace}>
                <NothingIcon icon={RotateCcw} size="xs" />
                {isZh ? "重播赛道" : "REPLAY"}
              </NothingButton>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {motionTracks.map((track) => (
              <div
                key={`${track.id}-${raceRunId}`}
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: track.allowed
                    ? "var(--nth-border)"
                    : "var(--nth-signal-border)",
                }}
                className="rounded-[14px] border p-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    style={{
                      color: track.allowed ? "var(--nth-ink)" : "var(--nth-signal)",
                    }}
                    className="font-medium"
                  >
                    {track.name}
                  </span>
                  <code
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px]"
                  >
                    {track.spec}
                  </code>
                </div>
                <div
                  style={{ backgroundColor: "var(--nth-surface-elevated)" }}
                  className="relative h-5 w-full overflow-hidden rounded-full px-1"
                >
                  <div
                    style={{
                      width: "36px",
                      height: "12px",
                      top: "4px",
                      left: raceOn ? "calc(100% - 40px)" : "4px",
                      backgroundColor: track.allowed
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-signal)",
                      transitionProperty: "left",
                      transitionDuration: `${track.duration * (slowMo ? 3 : 1)}ms`,
                      transitionTimingFunction: track.easing,
                    }}
                    className="absolute rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Stepped LED telemetry ticker */}
          <div
            style={{
              backgroundColor: "var(--nth-bg)",
              borderColor: "var(--nth-border-dotted)",
            }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-dotted p-4"
          >
            <div className="flex items-center gap-2.5">
              <NothingIcon icon={Activity} size="sm" />
              <span
                style={{ fontFamily: "var(--nth-font-mono)" }}
                className="text-xs uppercase"
              >
                {isZh ? "离散 LED 步进扫描" : "DISCRETE STEPPED LED SCAN"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 8 }, (_, idx) => {
                const active = idx === stepTick;
                return (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: active
                        ? idx === 7
                          ? "var(--nth-signal)"
                          : "var(--nth-ink)"
                        : "var(--nth-led-dim)",
                    }}
                    className="h-3 w-3 rounded-full"
                  />
                );
              })}
            </div>
          </div>
        </NothingWidgetTile>
      </div>
    </div>
  );
}

export { Check, Pause, Play, Zap };
