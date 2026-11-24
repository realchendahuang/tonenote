import {
  Activity,
  AudioWaveform,
  Cpu,
  Disc,
  Gauge,
  Headphones,
  Lock,
  Mic,
  Pause,
  Play,
  Power,
  Radio,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Square,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";

/**
 * Clean-room geometric machined chassis & rotary encoder mark (zero proprietary brand logos).
 */
export function IndChassisMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="11.5" cy="14" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M11.5 14L14.8 10.7"
        stroke="var(--ind-orange)"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
      <circle cx="21" cy="8.5" r="1.4" fill="var(--ind-orange)" />
      <circle cx="21" cy="14" r="1.15" fill="currentColor" opacity="0.55" />
      <circle cx="21" cy="19.5" r="1.15" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/**
 * Calibrated 1.5px technical drafting icon wrapper over lucide-react.
 */
export type IndIconSize = "xs" | "sm" | "md" | "lg";

const IND_ICON_SPECS: Record<IndIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.7 },
  sm: { px: 15, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function IndIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: IndIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = IND_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Silk-screened 10px uppercase monospace hardware legend.
 */
export function IndSilkLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`ind-silk select-none ${className}`}>{children}</span>;
}

/**
 * Recessed micro-LED status indicator pip with realistic specular core & halo.
 */
export type IndLedColor = "off" | "olive" | "orange" | "ochre";

export function IndLedPip({
  color = "off",
  pulse = false,
  size = "sm",
  label,
}: {
  color?: IndLedColor;
  pulse?: boolean;
  size?: "xs" | "sm" | "md";
  label?: string;
}) {
  const dim = size === "xs" ? "h-1.5 w-1.5" : size === "md" ? "h-2.5 w-2.5" : "h-2 w-2";
  const styleMap: Record<IndLedColor, React.CSSProperties> = {
    off: {
      backgroundColor: "var(--ind-led-off)",
      boxShadow: "inset 0 1px 1.5px rgba(0,0,0,0.45)",
    },
    olive: {
      backgroundColor: "var(--ind-olive)",
      boxShadow: "0 0 8px var(--ind-olive-glow), inset 0 1px 1px rgba(255,255,255,0.65)",
    },
    orange: {
      backgroundColor: "var(--ind-orange)",
      boxShadow: "0 0 9px var(--ind-orange-glow), inset 0 1px 1px rgba(255,255,255,0.6)",
    },
    ochre: {
      backgroundColor: "var(--ind-ochre)",
      boxShadow: "0 0 8px var(--ind-ochre-glow), inset 0 1px 1px rgba(255,255,255,0.65)",
    },
  };

  return (
    <span
      role={label ? "status" : undefined}
      aria-label={label}
      className="inline-flex items-center justify-center rounded-full p-[1.5px]"
      style={{
        backgroundColor: "rgba(0,0,0,0.22)",
        boxShadow: "0 1px 0 var(--ind-chamfer-light)",
      }}
    >
      <span
        style={styleMap[color]}
        className={`block rounded-full transition-all duration-150 ${dim} ${
          pulse && color !== "off" ? "ind-led-pulse" : ""
        }`}
      />
    </span>
  );
}

/**
 * Physical 3D beveled keycap with visible 2px vertical press travel.
 */
export interface IndKeycapProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "bone" | "charcoal" | "orange";
  size?: "sm" | "md" | "lg";
  led?: IndLedColor;
  ledPulse?: boolean;
  pressed?: boolean;
  loading?: boolean;
  subLabel?: string;
}

export function IndKeycap({
  variant = "bone",
  size = "md",
  led,
  ledPulse = false,
  pressed = false,
  loading = false,
  disabled = false,
  subLabel,
  className = "",
  style,
  children,
  ...props
}: IndKeycapProps) {
  const variantClass =
    variant === "orange"
      ? "ind-keycap-orange"
      : variant === "charcoal"
        ? "ind-keycap-charcoal"
        : "ind-keycap-bone";

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-2.5 py-1.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "min-h-[46px] px-4 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-3.5 py-2 text-xs gap-2";

  const effectiveLed: IndLedColor | undefined = loading
    ? variant === "orange"
      ? "ochre"
      : "orange"
    : led;
  const effectivePulse = loading || ledPulse;
  const isDisabled = disabled || loading;

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-pressed={pressed || loading ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{
        fontFamily: "var(--ind-font-mono)",
        borderRadius: size === "lg" ? "var(--ind-radius-md)" : "var(--ind-radius-sm)",
        ...style,
      }}
      className={[
        "ind-keycap inline-flex select-none items-center justify-center font-semibold tracking-[0.04em] uppercase",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ind-orange)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        variantClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {effectiveLed ? <IndLedPip color={effectiveLed} pulse={effectivePulse} size="xs" /> : null}
      <span className="inline-flex items-center gap-1.5">{children}</span>
      {subLabel ? (
        <span className="ml-0.5 text-[9px] font-medium opacity-70">{subLabel}</span>
      ) : null}
    </button>
  );
}

/**
 * Hardware bus-scan LED sequencer loader (replaces generic floating spinners).
 */
export function IndSpinner({
  label,
  tone = "ochre",
  className = "",
}: {
  label?: string;
  tone?: Exclude<IndLedColor, "off">;
  className?: string;
}) {
  const colorVar =
    tone === "orange"
      ? "var(--ind-orange)"
      : tone === "olive"
        ? "var(--ind-olive)"
        : "var(--ind-ochre)";
  const glowVar =
    tone === "orange"
      ? "var(--ind-orange-glow)"
      : tone === "olive"
        ? "var(--ind-olive-glow)"
        : "var(--ind-ochre-glow)";

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        backgroundColor: "var(--ind-bg-chassis)",
        borderRadius: "var(--ind-radius-sm)",
      }}
      className={`inline-flex items-center gap-2.5 border border-[var(--ind-seam)] px-2.5 py-1.5 ${className}`}
    >
      <div
        style={{ borderRadius: "var(--ind-radius-xs)" }}
        className="ind-well inline-flex items-center gap-1 px-1.5 py-1"
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((step) => (
          <span
            key={step}
            style={{
              backgroundColor: colorVar,
              boxShadow: `0 0 6px ${glowVar}`,
              borderRadius: "var(--ind-radius-xs)",
              animationDelay: `${step * 180}ms`,
            }}
            className="ind-led-pulse block h-2 w-2"
          />
        ))}
      </div>
      {label ? <IndSilkLabel className="text-[var(--ind-ink)]">{label}</IndSilkLabel> : null}
    </div>
  );
}

/**
 * Recessed machined hardware parameter input with Signal Orange fault alert.
 */
export interface IndInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  hint?: string;
  unit?: string;
}

export function IndInput({
  id,
  label,
  error,
  hint,
  unit,
  className = "",
  style,
  disabled,
  ...props
}: IndInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? `ind-input-${generatedId}`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={inputId}
            className="ind-silk inline-flex cursor-pointer items-center gap-1.5 select-none"
          >
            <IndLedPip color={error ? "orange" : "off"} pulse={Boolean(error)} size="xs" />
            <span>{label}</span>
          </label>
          {unit ? <IndSilkLabel>{unit}</IndSilkLabel> : null}
        </div>
      ) : null}

      <div className="relative">
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          style={{
            fontFamily: "var(--ind-font-mono)",
            borderRadius: "var(--ind-radius-sm)",
            borderColor: error ? "var(--ind-orange)" : "var(--ind-seam-strong)",
            ...style,
          }}
          className={[
            "ind-well w-full border px-3 py-2 text-xs font-semibold text-[var(--ind-ink)] tabular-nums",
            "placeholder:text-[var(--ind-ink-muted)] placeholder:opacity-75",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ind-orange)]",
            "disabled:cursor-not-allowed disabled:opacity-55",
            className,
          ].join(" ")}
          {...props}
        />
      </div>

      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{
            backgroundColor: "var(--ind-orange-tint)",
            borderColor: "var(--ind-orange)",
            color: "var(--ind-orange-ink)",
            borderRadius: "var(--ind-radius-xs)",
          }}
          className="flex items-start gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] font-semibold"
        >
          <IndIcon icon={ShieldAlert} size="xs" className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <p id={hintId} className="font-mono text-[10px] text-[var(--ind-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Interactive knurled rotary encoder with discrete detent stepping and radial tick marks.
 */
export function IndRotaryDial({
  label,
  value,
  min = 0,
  max = 100,
  step = 10,
  unit = "",
  accent = "orange",
  onChange,
  size = "md",
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  accent?: "orange" | "olive" | "charcoal";
  onChange: (next: number) => void;
  size?: "sm" | "md";
}) {
  const ratio = Math.max(0, Math.min(1, (value - min) / Math.max(1, max - min)));
  const angle = -135 + ratio * 270;
  const dialDim = size === "sm" ? 54 : 66;
  const knobDim = size === "sm" ? 38 : 46;

  const increment = () => {
    const next = value + step > max ? min : Math.min(max, value + step);
    onChange(next);
  };

  const decrement = () => {
    const next = value - step < min ? min : value - step;
    onChange(next);
  };

  const stepUpClamped = () => {
    onChange(Math.min(max, value + step));
  };

  const notchColor =
    accent === "olive"
      ? "var(--ind-olive)"
      : accent === "charcoal"
        ? "var(--ind-ink)"
        : "var(--ind-orange)";

  const ticks = Array.from({ length: 11 }, (_, idx) => {
    const deg = -135 + idx * 27;
    const isLit = deg <= angle + 1;
    return { deg, isLit };
  });

  return (
    <div className="flex flex-col items-center gap-1.5">
      <IndSilkLabel>{label}</IndSilkLabel>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={decrement}
          aria-label={`${label} -`}
          className="flex h-6 w-5 items-center justify-center rounded-[3px] border border-[var(--ind-seam)] bg-[var(--ind-bg-well)] font-mono text-[11px] font-bold text-[var(--ind-ink-secondary)] transition-colors hover:border-[var(--ind-seam-strong)] hover:text-[var(--ind-ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ind-orange)] active:translate-y-px"
        >
          -
        </button>

        <button
          type="button"
          role="slider"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          onClick={increment}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") {
              e.preventDefault();
              stepUpClamped();
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
              e.preventDefault();
              decrement();
            }
          }}
          style={{ width: dialDim, height: dialDim }}
          className="relative flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ind-orange)]"
        >
          {/* Radial calibrated detent ticks */}
          <svg
            viewBox="0 0 72 72"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {ticks.map((t, idx) => (
              <line
                key={idx}
                x1="36"
                y1="4"
                x2="36"
                y2={idx === 0 || idx === 5 || idx === 10 ? "9" : "7.5"}
                stroke={t.isLit ? notchColor : "var(--ind-seam-strong)"}
                strokeWidth={idx === 0 || idx === 5 || idx === 10 ? "1.6" : "1.15"}
                strokeLinecap="square"
                transform={`rotate(${t.deg} 36 36)`}
              />
            ))}
          </svg>

          {/* Machined knurled cap */}
          <span
            style={{
              width: knobDim,
              height: knobDim,
              transform: `rotate(${angle}deg)`,
              backgroundColor: "var(--ind-key-bone)",
              borderColor: "var(--ind-seam-strong)",
            }}
            className="ind-dial-cap relative flex items-center justify-center rounded-full border"
          >
            <span
              style={{ borderColor: "var(--ind-seam)" }}
              className="pointer-events-none absolute inset-[4px] rounded-full border border-dashed opacity-70"
            />
            <span
              style={{ backgroundColor: notchColor }}
              className="absolute top-[5px] left-1/2 h-[11px] w-[3px] -translate-x-1/2 rounded-[1px]"
            />
            <span
              style={{ backgroundColor: "var(--ind-bg-well)" }}
              className="h-2.5 w-2.5 rounded-full opacity-55"
            />
          </span>
        </button>

        <button
          type="button"
          onClick={stepUpClamped}
          aria-label={`${label} +`}
          className="flex h-6 w-5 items-center justify-center rounded-[3px] border border-[var(--ind-seam)] bg-[var(--ind-bg-well)] font-mono text-[11px] font-bold text-[var(--ind-ink-secondary)] transition-colors hover:border-[var(--ind-seam-strong)] hover:text-[var(--ind-ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ind-orange)] active:translate-y-px"
        >
          +
        </button>
      </div>

      <span
        style={{ fontFamily: "var(--ind-font-mono)" }}
        className="rounded-[3px] bg-[var(--ind-bg-well)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ind-ink)] tabular-nums"
      >
        {value}
        {unit}
      </span>
    </div>
  );
}

/**
 * Physical two-position industrial rocker toggle switch with Armed Olive LED.
 */
export function IndRockerSwitch({
  checked,
  onChange,
  label,
  subLabel,
  accent = "olive",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  subLabel?: string;
  accent?: "olive" | "orange";
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <IndLedPip color={checked ? accent : "off"} size="xs" />
          <span className="truncate text-xs font-semibold text-[var(--ind-ink)]">{label}</span>
        </div>
        {subLabel ? (
          <div className="mt-0.5 pl-4 text-[11px] text-[var(--ind-ink-muted)]">{subLabel}</div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className="ind-well relative inline-flex h-7 w-13 shrink-0 items-center rounded-[5px] p-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ind-orange)]"
      >
        <span
          style={{
            transform: checked ? "translateX(22px)" : "translateX(0)",
            backgroundColor: checked ? "var(--ind-key-charcoal)" : "var(--ind-key-bone)",
            color: checked ? "var(--ind-ink-on-dark)" : "var(--ind-ink-muted)",
            borderColor: checked ? "rgba(0,0,0,0.45)" : "var(--ind-seam-strong)",
            boxShadow: "0 2px 3px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.28)",
          }}
          className="ind-rocker-thumb flex h-[22px] w-6 items-center justify-center rounded-[3px] border font-mono text-[9px] font-bold"
        >
          {checked ? "I" : "O"}
        </span>
      </button>
    </div>
  );
}

/**
 * Machined Braun-inspired speaker perforation dot matrix panel.
 */
export function IndSpeakerGrille({ className = "h-8 w-24" }: { className?: string }) {
  return <div aria-hidden="true" className={`ind-grille rounded-[4px] opacity-85 ${className}`} />;
}

/**
 * Recessed dark LCD display well (#1c201e light / #0f1311 dark) with bone-green & orange telemetry.
 */
export function IndLcdScreen({
  title,
  status,
  statusTone = "olive",
  children,
  className = "",
}: {
  title?: string;
  status?: string;
  statusTone?: IndLedColor;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`ind-lcd ind-lcd-boot rounded-[7px] p-3 sm:p-3.5 ${className}`}>
      {title || status ? (
        <div className="mb-2 flex items-center justify-between gap-2 border-b border-[rgba(215,229,198,0.12)] pb-1.5 text-[10px] tracking-[0.1em] uppercase">
          <span className="truncate text-[var(--ind-lcd-muted)]">{title}</span>
          {status ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[var(--ind-lcd-ink)]">
              <IndLedPip color={statusTone} size="xs" />
              <span>{status}</span>
            </span>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

/**
 * Segmented hardware LED VU meter bar (Armed Olive -> Warning Ochre -> Signal Orange peak).
 */
export function IndVuMeter({
  level,
  segments = 12,
  label,
}: {
  level: number;
  segments?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, level));
  const litCount = Math.round((clamped / 100) * segments);

  return (
    <div className="flex items-center gap-2">
      {label ? <IndSilkLabel className="w-7 shrink-0">{label}</IndSilkLabel> : null}
      <div className="ind-well flex flex-1 items-center gap-[3px] rounded-[4px] p-1">
        {Array.from({ length: segments }, (_, i) => {
          const active = i < litCount;
          const pct = (i + 1) / segments;
          const bg = !active
            ? "var(--ind-led-off)"
            : pct > 0.85
              ? "var(--ind-orange)"
              : pct > 0.65
                ? "var(--ind-ochre)"
                : "var(--ind-olive)";
          const glow = !active
            ? "none"
            : pct > 0.85
              ? "0 0 6px var(--ind-orange-glow)"
              : pct > 0.65
                ? "0 0 5px var(--ind-ochre-glow)"
                : "0 0 5px var(--ind-olive-glow)";
          return (
            <span
              key={i}
              style={{
                backgroundColor: bg,
                boxShadow: glow,
                opacity: active ? 1 : 0.32,
              }}
              className="h-2.5 flex-1 rounded-[1.5px] transition-all duration-100"
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Six clean-room machined hardware SVG specimens (zero proprietary marks).
 */
export type IndSpecimenKind =
  | "speaker-grille"
  | "rotary-encoder"
  | "lcd-meter"
  | "patch-bay"
  | "rocker-bank"
  | "hex-fastener";

export function IndHardwareSpecimen({
  kind,
  className = "h-11 w-11",
}: {
  kind: IndSpecimenKind;
  className?: string;
}) {
  switch (kind) {
    case "speaker-grille":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="36"
            height="36"
            rx="6"
            fill="var(--ind-bg-well)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.4"
          />
          {[13, 19, 25, 31].map((y) =>
            [13, 19, 25, 31].map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.45" fill="var(--ind-ink-secondary)" />
            ))
          )}
        </svg>
      );
    case "rotary-encoder":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r="16"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />
          <circle
            cx="22"
            cy="22"
            r="11"
            fill="var(--ind-key-bone)"
            stroke="var(--ind-ink)"
            strokeWidth="1.4"
          />
          <path
            d="M22 22L28 15"
            stroke="var(--ind-orange)"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
        </svg>
      );
    case "lcd-meter":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="9"
            width="36"
            height="26"
            rx="4"
            fill="var(--ind-lcd-bg)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.4"
          />
          <path
            d="M9 24L14 17L19 26L25 14L30 22L35 19"
            stroke="var(--ind-lcd-ink)"
            strokeWidth="1.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="34" cy="14" r="1.8" fill="var(--ind-lcd-orange)" />
        </svg>
      );
    case "patch-bay":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="6"
            width="36"
            height="32"
            rx="5"
            fill="var(--ind-bg-well)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.4"
          />
          {[15, 29].map((cx) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="22"
                r="5.5"
                fill="var(--ind-key-bone)"
                stroke="var(--ind-ink)"
                strokeWidth="1.4"
              />
              <circle cx={cx} cy="22" r="2.2" fill="var(--ind-lcd-bg)" />
            </g>
          ))}
          <circle cx="15" cy="12" r="1.5" fill="var(--ind-olive)" />
          <circle cx="29" cy="12" r="1.5" fill="var(--ind-orange)" />
        </svg>
      );
    case "rocker-bank":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="8"
            width="32"
            height="28"
            rx="4"
            fill="var(--ind-bg-well)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.4"
          />
          <rect
            x="10"
            y="13"
            width="10"
            height="18"
            rx="2"
            fill="var(--ind-key-charcoal)"
            stroke="var(--ind-ink)"
            strokeWidth="1.2"
          />
          <rect
            x="24"
            y="13"
            width="10"
            height="18"
            rx="2"
            fill="var(--ind-key-bone)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.2"
          />
          <circle cx="15" cy="17" r="1.5" fill="var(--ind-olive)" />
        </svg>
      );
    case "hex-fastener":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r="14"
            fill="var(--ind-bg-well)"
            stroke="var(--ind-seam-strong)"
            strokeWidth="1.4"
          />
          <polygon
            points="22,13 30,17.5 30,26.5 22,31 14,26.5 14,17.5"
            fill="var(--ind-key-bone)"
            stroke="var(--ind-ink)"
            strokeWidth="1.4"
          />
          <circle cx="22" cy="22" r="2.5" fill="var(--ind-ink-muted)" />
        </svg>
      );
  }
}

export function TactileIndustrialPrimitivesDemo({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  // Interactive Hardware Control Bench state
  const [armed, setArmed] = React.useState(true);
  const [recLatch, setRecLatch] = React.useState(false);
  const [phantom48v, setPhantom48v] = React.useState(false);
  const [gainDb, setGainDb] = React.useState(68);
  const [cutoffHz, setCutoffHz] = React.useState(40);
  const [driveAmt, setDriveAmt] = React.useState(30);
  const [pressCount, setPressCount] = React.useState(0);

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [detentRun, setDetentRun] = React.useState(0);
  const [detentPos, setDetentPos] = React.useState<"start" | "end">("end");
  const [simulatedPress, setSimulatedPress] = React.useState(false);

  // Boundary States Lab state
  const [busScanning, setBusScanning] = React.useState(false);
  const [calInput, setCalInput] = React.useState("19");
  const calFault = !/^\d{4}$/.test(calInput.trim());

  const vuLevel = armed
    ? Math.min(98, Math.round(gainDb * 0.72 + driveAmt * 0.34 + (recLatch ? 12 : 0)))
    : 4;

  const triggerDetentRace = () => {
    setDetentPos((prev) => (prev === "end" ? "start" : "end"));
    setDetentRun((n) => n + 1);
  };

  const waveformBars = React.useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const phase = (i + 1) * (0.45 + cutoffHz * 0.012);
      const raw = Math.abs(
        Math.sin(phase) * (gainDb / 100) + Math.cos(phase * 0.6) * (driveAmt / 180)
      );
      return armed ? Math.max(14, Math.min(96, Math.round(raw * 88))) : 8;
    });
  }, [armed, gainDb, cutoffHz, driveAmt]);

  const functionalPalette = [
    {
      name: isZh ? "博朗信号橙" : "Braun Signal Orange",
      code: "#FF4F00",
      swatch: "var(--ind-orange)",
      role: isZh ? "电源 / 录制 / 确认主操作" : "Power / Record / Confirm only",
    },
    {
      name: isZh ? "仪器橄榄绿" : "Armed Olive",
      code: "#2E8B57",
      swatch: "var(--ind-olive)",
      role: isZh ? "激活 LED / 时钟锁定 / 自检通过" : "Armed LED / Sync lock / Pass",
    },
    {
      name: isZh ? "警告赭黄" : "Warning Ochre",
      code: "#D99B00",
      swatch: "var(--ind-ochre)",
      role: isZh ? "+48V 警示 / 电平过载阈值" : "+48V Caution / Headroom peak",
    },
  ];

  const iconDeck = [
    { id: "power", icon: Power, label: "PWR" },
    { id: "play", icon: Play, label: "PLAY" },
    { id: "pause", icon: Pause, label: "HOLD" },
    { id: "stop", icon: Square, label: "STOP" },
    { id: "mic", icon: Mic, label: "IN-1" },
    { id: "wave", icon: AudioWaveform, label: "OSC" },
    { id: "sliders", icon: SlidersHorizontal, label: "EQ" },
    { id: "gauge", icon: Gauge, label: "VU" },
    { id: "radio", icon: Radio, label: "SYNC" },
    { id: "cpu", icon: Cpu, label: "DSP" },
    { id: "lock", icon: Lock, label: "LOCK" },
    { id: "alert", icon: ShieldAlert, label: "CLIP" },
  ];

  const specimens: { kind: IndSpecimenKind; label: string }[] = [
    { kind: "speaker-grille", label: isZh ? "冲孔格栅" : "GRILLE" },
    { kind: "rotary-encoder", label: isZh ? "棘轮旋钮" : "ENCODER" },
    { kind: "lcd-meter", label: isZh ? "内嵌 LCD" : "LCD WELL" },
    { kind: "patch-bay", label: isZh ? "跳线插口" : "PATCH I/O" },
    { kind: "rocker-bank", label: isZh ? "翘板开关" : "ROCKER" },
    { kind: "hex-fastener", label: isZh ? "六角螺钉" : "FASTENER" },
  ];

  return (
    <div className="ind-chassis min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Faceplate Header */}
        <header className="ind-panel rounded-[10px] p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--ind-seam)] pb-4">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <IndChassisMark className="h-6 w-6 text-[var(--ind-ink)]" />
                <IndSilkLabel>TN-THEME-005 · HARDWARE PRIMITIVES LAB</IndSilkLabel>
                <IndLedPip color={armed ? "olive" : "off"} pulse={armed} size="sm" />
              </div>
              <h1
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="text-2xl font-bold tracking-[-0.03em] text-[var(--ind-ink)] sm:text-3xl"
              >
                {isZh ? "工业硬件 / 博朗原语实验台" : "Tactile Industrial Primitives Lab"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--ind-ink-secondary)]">
                {isZh
                  ? "以迪特·拉姆斯功能主义为纲：喷砂暖铝 / 阳极枪灰机壳、3D 斜切 2px 实体键帽、离散刻度棘轮旋钮与内嵌深色 LCD 视窗。"
                  : "Engineered under Dieter Rams functionalism: bead-blasted aluminum / gunmetal housing, 2px-travel beveled keycaps, discrete knurled dials, and recessed dark LCD wells."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <IndSpeakerGrille className="h-10 w-24" />
              <div className="hidden flex-col items-end gap-1 sm:flex">
                <IndSilkLabel>REV 4.2 · 1.5PX</IndSilkLabel>
                <IndSilkLabel>UNIT 014-RAM</IndSilkLabel>
              </div>
            </div>
          </div>

          {/* Functional Color Coding Strip */}
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {functionalPalette.map((item) => (
              <div key={item.code} className="ind-well flex items-center gap-3 rounded-[6px] p-2.5">
                <span
                  style={{ backgroundColor: item.swatch }}
                  className="h-8 w-8 shrink-0 rounded-[4px] border border-black/20 shadow-inner"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-semibold text-[var(--ind-ink)]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--ind-ink-muted)]">
                      {item.code}
                    </span>
                  </div>
                  <div className="truncate text-[11px] text-[var(--ind-ink-secondary)]">
                    {item.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Section 1: Live Hardware Control Bench */}
        <section className="ind-panel rounded-[10px] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <IndSilkLabel>01 / LIVE HARDWARE BENCH</IndSilkLabel>
              <h2
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[var(--ind-ink)]"
              >
                {isZh
                  ? "可交互实体键帽、棘轮旋钮与内嵌 LCD"
                  : "Keycaps, Knurled Dials & Recessed LCD"}
              </h2>
            </div>
            <IndSilkLabel>
              {isZh ? `触发计数: ${pressCount}` : `ACTUATIONS: ${pressCount}`}
            </IndSilkLabel>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left: Recessed LCD + VU Meter + Keycap Bank */}
            <div className="space-y-4 lg:col-span-7">
              <IndLcdScreen
                title={isZh ? "CH-01 模拟信号监视器" : "CH-01 ANALOG SIGNAL MONITOR"}
                status={
                  !armed
                    ? isZh
                      ? "待机"
                      : "STBY"
                    : recLatch
                      ? isZh
                        ? "录制中"
                        : "REC"
                      : isZh
                        ? "就绪"
                        : "ARMED"
                }
                statusTone={!armed ? "off" : recLatch ? "orange" : "olive"}
              >
                <div className="grid grid-cols-3 gap-2 pb-2.5 text-[11px] tabular-nums">
                  <div className="rounded-[4px] bg-[var(--ind-lcd-surface)] px-2 py-1.5">
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">GAIN</div>
                    <div className="text-sm font-semibold text-[var(--ind-lcd-ink)]">
                      +{(gainDb / 5).toFixed(1)} dB
                    </div>
                  </div>
                  <div className="rounded-[4px] bg-[var(--ind-lcd-surface)] px-2 py-1.5">
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">CUTOFF</div>
                    <div className="text-sm font-semibold text-[var(--ind-lcd-ink)]">
                      {Math.round(180 + cutoffHz * 142)} Hz
                    </div>
                  </div>
                  <div className="rounded-[4px] bg-[var(--ind-lcd-surface)] px-2 py-1.5">
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">DRIVE</div>
                    <div
                      style={{
                        color: driveAmt >= 70 ? "var(--ind-lcd-orange)" : "var(--ind-lcd-ink)",
                      }}
                      className="text-sm font-semibold"
                    >
                      {driveAmt}%
                    </div>
                  </div>
                </div>

                {/* Live LCD Bar Scope */}
                <div className="flex h-16 items-end gap-1 rounded-[4px] bg-[var(--ind-lcd-surface)] px-2 py-2">
                  {waveformBars.map((h, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${h}%`,
                        backgroundColor:
                          recLatch && idx % 3 === 0
                            ? "var(--ind-lcd-orange)"
                            : "var(--ind-lcd-ink)",
                        opacity: armed ? 0.92 : 0.25,
                      }}
                      className="flex-1 rounded-[1px] transition-all duration-150"
                    />
                  ))}
                </div>
              </IndLcdScreen>

              <IndVuMeter level={vuLevel} segments={14} label="OUT" />

              {/* Tactile 3D Beveled Keycap Row */}
              <div className="ind-well rounded-[7px] p-3">
                <div className="mb-2 flex items-center justify-between">
                  <IndSilkLabel>
                    {isZh ? "3D 斜切键帽 · 2px 实体键程" : "3D BEVELED KEYCAPS · 2PX TRAVEL"}
                  </IndSilkLabel>
                  <IndSilkLabel>CLICK / LATCH</IndSilkLabel>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <IndKeycap
                    variant="orange"
                    led={recLatch ? "orange" : "off"}
                    ledPulse={recLatch}
                    pressed={recLatch}
                    onClick={() => {
                      setRecLatch((v) => !v);
                      setPressCount((c) => c + 1);
                    }}
                  >
                    <IndIcon icon={Disc} size="sm" />
                    {isZh ? "录制 REC" : "REC"}
                  </IndKeycap>

                  <IndKeycap
                    variant="bone"
                    led={armed ? "olive" : "off"}
                    pressed={armed}
                    onClick={() => {
                      setArmed((v) => !v);
                      setPressCount((c) => c + 1);
                    }}
                  >
                    <IndIcon icon={Power} size="sm" />
                    {isZh ? "电源 ARM" : "ARM"}
                  </IndKeycap>

                  <IndKeycap
                    variant="charcoal"
                    onClick={() => {
                      setGainDb(68);
                      setCutoffHz(40);
                      setDriveAmt(30);
                      setRecLatch(false);
                      setPressCount((c) => c + 1);
                    }}
                  >
                    <IndIcon icon={RotateCcw} size="sm" />
                    {isZh ? "归零" : "RESET"}
                  </IndKeycap>
                </div>
              </div>
            </div>

            {/* Right: 3 Knurled Rotary Dials + Rocker Switch Bank */}
            <div className="space-y-4 lg:col-span-5">
              <div className="ind-well rounded-[7px] p-3.5">
                <div className="mb-3 flex items-center justify-between">
                  <IndSilkLabel>
                    {isZh ? "棘轮编码器组 (点击步进)" : "ROTARY ENCODERS (CLICK TO STEP)"}
                  </IndSilkLabel>
                  <IndSilkLabel>11 DETENTS</IndSilkLabel>
                </div>
                <div className="flex flex-wrap items-center justify-around gap-3">
                  <IndRotaryDial
                    label="GAIN"
                    value={gainDb}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="olive"
                    size="sm"
                    onChange={setGainDb}
                  />
                  <IndRotaryDial
                    label="CUTOFF"
                    value={cutoffHz}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="charcoal"
                    size="sm"
                    onChange={setCutoffHz}
                  />
                  <IndRotaryDial
                    label="DRIVE"
                    value={driveAmt}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="orange"
                    size="sm"
                    onChange={setDriveAmt}
                  />
                </div>
              </div>

              <div className="ind-well space-y-3 rounded-[7px] p-3.5">
                <IndSilkLabel>{isZh ? "实体翘板开关阵列" : "MECHANICAL ROCKER BANK"}</IndSilkLabel>
                <IndRockerSwitch
                  checked={armed}
                  onChange={setArmed}
                  label={isZh ? "主总线监听" : "Main Bus Monitor"}
                  subLabel={isZh ? "启用 24-bit 无损通道" : "24-bit lossless signal path"}
                  accent="olive"
                />
                <div className="border-t border-[var(--ind-seam)] pt-2.5">
                  <IndRockerSwitch
                    checked={phantom48v}
                    onChange={setPhantom48v}
                    label={isZh ? "+48V 幻象供电" : "+48V Phantom Power"}
                    subLabel={
                      phantom48v
                        ? isZh
                          ? "警告：输入口带电"
                          : "CAUTION: XLR input energized"
                        : isZh
                          ? "电容麦输入未通电"
                          : "Condenser rail isolated"
                    }
                    accent="orange"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Technical Iconography & Machined Specimens */}
        <section className="ind-panel rounded-[10px] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <IndSilkLabel>02 / 1.5PX DRAFTING ICONOGRAPHY</IndSilkLabel>
              <h2
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[var(--ind-ink)]"
              >
                {isZh
                  ? "1.5px 丝印制图图标与净室硬件图形"
                  : "1.5px Silk-Screen Icons & Hardware Specimens"}
              </h2>
            </div>
            <IndSilkLabel>STROKE 1.5PX · ZERO LOGOS</IndSilkLabel>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="ind-well rounded-[7px] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <IndSilkLabel>{isZh ? "面板功能图标阵列" : "FACEPLATE GLYPH MATRIX"}</IndSilkLabel>
                <IndSilkLabel>LUCIDE 1.5PX</IndSilkLabel>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {iconDeck.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col items-center gap-1 rounded-[5px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] py-2 text-[var(--ind-ink)]"
                  >
                    <IndIcon icon={item.icon} size="sm" />
                    <span className="font-mono text-[9px] font-semibold text-[var(--ind-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ind-well rounded-[7px] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <IndSilkLabel>{isZh ? "机加工结构图形" : "MACHINED SPECIMENS"}</IndSilkLabel>
                <IndSilkLabel>CLEAN-ROOM SVG</IndSilkLabel>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {specimens.map((spec) => (
                  <div
                    key={spec.kind}
                    className="flex flex-col items-center gap-1.5 rounded-[5px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] p-2"
                  >
                    <IndHardwareSpecimen kind={spec.kind} className="h-10 w-10" />
                    <span className="font-mono text-[9px] font-semibold tracking-[0.06em] text-[var(--ind-ink-muted)]">
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Critically Damped Mechanical Detent Motion Lab */}
        <section className="ind-panel rounded-[10px] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <IndSilkLabel>03 / MECHANICAL DETENT MOTION LAB</IndSilkLabel>
              <h2
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[var(--ind-ink)]"
              >
                {isZh ? "零回弹机械阻尼动效对比" : "Zero-Overshoot Detent Motion Lab"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <IndKeycap
                size="sm"
                variant="bone"
                led={slowMo ? "ochre" : "off"}
                pressed={slowMo}
                onClick={() => setSlowMo((v) => !v)}
              >
                {isZh ? "慢动作 2.5x" : "SLOW-MO 2.5x"}
              </IndKeycap>
              <IndKeycap size="sm" variant="orange" onClick={triggerDetentRace}>
                <IndIcon icon={Zap} size="xs" />
                {isZh ? "触发行程对比" : "ACTUATE"}
              </IndKeycap>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            {/* Track comparison */}
            <div className="ind-well space-y-3 rounded-[7px] p-3.5 md:col-span-8">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-[var(--ind-olive-ink)]">
                    {isZh
                      ? "✓ 工业机械阻尼 · 140ms cubic-bezier(0.2, 0.9, 0.3, 1)"
                      : "✓ Industrial Detent · 140ms cubic-bezier(0.2, 0.9, 0.3, 1)"}
                  </span>
                  <IndSilkLabel>RUN #{detentRun}</IndSilkLabel>
                </div>
                <div className="relative h-9 rounded-[5px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] p-1">
                  <div
                    style={{
                      transform:
                        detentPos === "end" ? "translateX(calc(100% + 12px))" : "translateX(0)",
                      transitionDuration: `${slowMo ? 520 : 140}ms`,
                      transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                      backgroundColor: "var(--ind-key-charcoal)",
                      color: "var(--ind-ink-on-dark)",
                    }}
                    className="flex h-full w-[44%] items-center justify-center gap-1.5 rounded-[3px] font-mono text-[10px] font-semibold transition-transform"
                  >
                    <IndLedPip color="olive" size="xs" />
                    DETENT
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-[var(--ind-orange-ink)]">
                    {isZh
                      ? "✕ 禁用弹性过冲 · 420ms cubic-bezier(0.34, 1.56, 0.64, 1)"
                      : "✕ Banned Rubbery Bounce · 420ms overshoot"}
                  </span>
                  <IndSilkLabel>DO NOT USE</IndSilkLabel>
                </div>
                <div className="relative h-9 rounded-[5px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] p-1 opacity-75">
                  <div
                    style={{
                      transform:
                        detentPos === "end" ? "translateX(calc(100% + 12px))" : "translateX(0)",
                      transitionDuration: `${slowMo ? 900 : 420}ms`,
                      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      backgroundColor: "var(--ind-bg-slot)",
                      color: "var(--ind-ink-secondary)",
                    }}
                    className="flex h-full w-[44%] items-center justify-center rounded-[3px] font-mono text-[10px] font-semibold transition-transform"
                  >
                    OVERSHOOT
                  </div>
                </div>
              </div>
            </div>

            {/* 2px Physical Keycap Travel Inspector */}
            <div className="ind-well flex flex-col justify-between gap-3 rounded-[7px] p-3.5 md:col-span-4">
              <div>
                <IndSilkLabel>{isZh ? "2PX 键程下压演示" : "2PX ACTUATION PROBE"}</IndSilkLabel>
                <p className="mt-1 text-xs text-[var(--ind-ink-secondary)]">
                  {isZh
                    ? "点击保持或松开键帽，观察底边斜切阴影塌陷与机械落位。"
                    : "Toggle hold state to inspect 3px bezel shadow collapse and 2px travel."}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <IndKeycap
                  variant="bone"
                  size="lg"
                  pressed={simulatedPress}
                  led={simulatedPress ? "orange" : "off"}
                  onClick={() => setSimulatedPress((v) => !v)}
                  className="flex-1"
                >
                  <IndIcon icon={Activity} size="sm" />
                  {simulatedPress
                    ? isZh
                      ? "已下压 -2px"
                      : "PRESSED -2PX"
                    : isZh
                      ? "点击测试键程"
                      : "TEST TRAVEL"}
                </IndKeycap>
              </div>
            </div>
          </div>

          {/* Hardware Do / Don't Redlines */}
          <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--ind-olive-tint)",
                borderColor: "var(--ind-seam)",
              }}
              className="space-y-1 rounded-[6px] border p-3"
            >
              <div className="font-mono font-bold text-[var(--ind-olive-ink)]">
                {isZh ? "✓ 硬件诚实原则 (DO)" : "✓ HARDWARE HONESTY (DO)"}
              </div>
              <p className="leading-relaxed text-[var(--ind-ink)]">
                {isZh
                  ? "保持机壳与常规按键呈中性铝灰/炭黑，把信号橙严格留给电源与录制，实时数值统一放进内嵌深色 LCD 与等宽字体。"
                  : "Keep chassis and neutral keys strictly aluminum/charcoal, reserve Signal Orange for power/record, and anchor live metrics inside recessed dark tabular-nums LCD wells."}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--ind-orange-tint)",
                borderColor: "var(--ind-seam)",
              }}
              className="space-y-1 rounded-[6px] border p-3"
            >
              <div className="font-mono font-bold text-[var(--ind-orange-ink)]">
                {isZh ? "✕ 禁止装饰滥用 (DON'T)" : "✕ BANNED DECORATIVE SLOP (DON'T)"}
              </div>
              <p className="leading-relaxed text-[var(--ind-ink)]">
                {isZh
                  ? "禁止给工业面板加彩虹渐变、磨砂毛玻璃浮卡或橡皮筋弹跳动画，禁止使用超出功能语义的装饰性多色标签。"
                  : "Never introduce rainbow gradients, blurred glassmorphism cards, rubbery spring bounce, or multi-hue decorative tags that dilute functional color signals."}
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Boundary States — Bus Scan Loading, Disabled & Signal Fault */}
        <section style={{ borderRadius: "var(--ind-radius-lg)" }} className="ind-panel p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <IndSilkLabel>04 / BOUNDARY STATES · BUS SCAN & FAULT</IndSilkLabel>
              <h2
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[var(--ind-ink)]"
              >
                {isZh
                  ? "边界态：硬件总线加载、禁用与故障告警"
                  : "Boundary States: Bus Scan, Disabled & Fault"}
              </h2>
            </div>
            <IndSilkLabel>FOCUS-VISIBLE · ARIA-BUSY · ROLE=ALERT</IndSilkLabel>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--ind-bg-chassis)",
                borderRadius: "var(--ind-radius-md)",
              }}
              className="space-y-3 border border-[var(--ind-seam)] p-3.5"
            >
              <IndSilkLabel>{isZh ? "键帽加载与禁用态" : "KEYCAP LOADING & DISABLED"}</IndSilkLabel>
              <div className="flex flex-wrap items-center gap-2.5">
                <IndKeycap
                  variant="orange"
                  loading={busScanning}
                  onClick={() => {
                    setBusScanning(true);
                    window.setTimeout(() => setBusScanning(false), 1100);
                  }}
                >
                  {busScanning
                    ? isZh
                      ? "总线扫描中…"
                      : "SCANNING…"
                    : isZh
                      ? "触发总线自检"
                      : "TEST BUS SCAN"}
                </IndKeycap>
                <IndKeycap variant="bone" disabled>
                  {isZh ? "写保护锁定" : "WRITE LOCKED"}
                </IndKeycap>
              </div>
              <IndSpinner
                tone={busScanning ? "orange" : "ochre"}
                label={
                  busScanning
                    ? isZh
                      ? "ADC / EEPROM 校验中"
                      : "VERIFYING ADC / EEPROM"
                    : isZh
                      ? "4 通道总线就绪轮询"
                      : "4-CH BUS POLL STANDBY"
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--ind-bg-chassis)",
                borderRadius: "var(--ind-radius-md)",
              }}
              className="space-y-2.5 border border-[var(--ind-seam)] p-3.5"
            >
              <IndInput
                label={isZh ? "服务校准码输入" : "SERVICE CALIBRATION PIN"}
                unit="4-DIGIT"
                maxLength={4}
                value={calInput}
                onChange={(e) => setCalInput(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="1968"
                error={
                  calFault
                    ? isZh
                      ? "FAULT-04: 需完整 4 位数字校准码（点击右侧一键填入 1968）"
                      : "FAULT-04: 4-digit numeric PIN required (use quick fill 1968)"
                    : undefined
                }
                hint={
                  isZh ? "格式已通过校验 · 可提交解锁" : "Checksum format valid · ready to commit"
                }
              />
              {calFault ? (
                <IndKeycap size="sm" variant="charcoal" onClick={() => setCalInput("1968")}>
                  {isZh ? "填入 1968" : "LOAD 1968"}
                </IndKeycap>
              ) : null}
            </div>
          </div>
        </section>

        {/* Footer Hardware Serial Strip */}
        <footer className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px]">
          <div className="flex items-center gap-2">
            <IndIcon icon={Headphones} size="xs" className="text-[var(--ind-ink-muted)]" />
            <IndSilkLabel>TACTILE INDUSTRIAL · FUNCTIONAL INSTRUMENT SYSTEM</IndSilkLabel>
          </div>
          <div className="flex items-center gap-2">
            <IndIcon icon={Volume2} size="xs" className="text-[var(--ind-ink-muted)]" />
            <IndSilkLabel>CLEAN-ROOM SPECIFICATION</IndSilkLabel>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default TactileIndustrialPrimitivesDemo;
