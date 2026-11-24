import {
  Bookmark,
  Check,
  Compass,
  Copy,
  Disc,
  Feather,
  Gauge,
  KeyRound,
  Lock,
  Mic,
  Play,
  Power,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Volume2,
  Wrench,
} from "lucide-react";
import * as React from "react";

export type SkmLocale = "zh" | "en";
export type SkmJewelTone = "amber" | "emerald" | "ruby" | "cobalt" | "off";
export type SkmMaterialKey = "leather" | "steel" | "paper" | "glass";

/**
 * Clean-room artisan compass & stitched brass bezel emblem (zero proprietary marks).
 */
export function SkmCraftMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />
      <circle
        cx="16"
        cy="16"
        r="10.2"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2.2 2.2"
        strokeOpacity="0.62"
      />
      <polygon
        points="16,6.5 19.2,16 16,25.5 12.8,16"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="16" cy="16" r="2.2" fill="var(--skm-amber)" />
    </svg>
  );
}

export type SkmIconSize = "xs" | "sm" | "md" | "lg";

const SKM_ICON_SPECS: Record<SkmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

/**
 * Calibrated 1.75px embossed/debossed mechanical hardware icon wrapper over lucide-react.
 */
export function SkmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  depth = "embossed",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SkmIconSize;
  strokeWidth?: number;
  depth?: "embossed" | "debossed" | "none";
  className?: string;
}) {
  const spec = SKM_ICON_SPECS[size];
  const filterStyle =
    depth === "embossed"
      ? "drop-shadow(var(--skm-icon-emboss-shadow))"
      : depth === "debossed"
        ? "drop-shadow(0 -1px 0 rgba(0,0,0,0.75))"
        : undefined;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      style={filterStyle ? { filter: filterStyle } : undefined}
    >
      <Icon size={spec.px} strokeWidth={strokeWidth ?? spec.stroke} />
    </span>
  );
}

/**
 * Slotted brushed-steel or antique-brass corner machine screw detail.
 */
export function SkmScrewHead({
  finish = "steel",
  angle = 32,
  size = 13,
  className = "",
}: {
  finish?: "steel" | "brass";
  angle?: number;
  size?: number;
  className?: string;
}) {
  const grad =
    finish === "brass"
      ? "radial-gradient(circle at 32% 28%, #f4da96 0%, #c8963c 60%, #7f5716 100%)"
      : "radial-gradient(circle at 32% 28%, #f8f9fb 0%, #c6cdd6 58%, #7f8996 100%)";

  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        background: grad,
        boxShadow:
          "inset 0 1px 1px rgba(255,255,255,0.78), 0 1px 2px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.38)",
      }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
    >
      <span
        style={{
          transform: `rotate(${angle}deg)`,
          background: "linear-gradient(180deg, rgba(0,0,0,0.72), rgba(255,255,255,0.28))",
        }}
        className="block h-[2px] w-[72%] rounded-full"
      />
    </span>
  );
}

/**
 * Metallic brass or chrome twin-wire stationery binder rings for ruled paper journals.
 */
export function SkmBinderRings({
  count = 6,
  finish = "brass",
  orientation = "top",
  className = "",
}: {
  count?: number;
  finish?: "brass" | "chrome";
  orientation?: "top" | "left";
  className?: string;
}) {
  const ringGrad =
    finish === "brass"
      ? "linear-gradient(90deg, #7c5616 0%, #f1d38a 38%, #c7953c 68%, #6d4a11 100%)"
      : "linear-gradient(90deg, #646e7a 0%, #ffffff 38%, #bcc4ce 70%, #525c67 100%)";

  if (orientation === "left") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none flex flex-col justify-evenly py-4 ${className}`}
      >
        {Array.from({ length: count }, (_, idx) => (
          <div key={idx} className="flex items-center">
            <span
              style={{
                background:
                  "radial-gradient(circle at 40% 40%, rgba(20,14,8,0.85), rgba(55,44,32,0.5))",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,0.75)",
              }}
              className="h-3 w-3 rounded-full"
            />
            <span
              style={{
                background: ringGrad,
                boxShadow: "0 2px 4px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.75)",
              }}
              className="-ml-2 h-[7px] w-5 rounded-full"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex w-full items-center justify-evenly px-6 ${className}`}
    >
      {Array.from({ length: count }, (_, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <span
            style={{
              background: ringGrad,
              boxShadow: "0 3px 5px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.8)",
            }}
            className="h-5 w-[7px] rounded-full"
          />
          <span
            style={{
              background:
                "radial-gradient(circle at 45% 45%, rgba(24,18,10,0.82), rgba(75,62,46,0.45))",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,0.72)",
            }}
            className="-mt-1.5 h-2.5 w-2.5 rounded-full"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Faceted bezel-mounted illuminated glass jewel status LED.
 */
export function SkmJewelLed({
  tone = "amber",
  pulse = false,
  size = "sm",
  label,
}: {
  tone?: SkmJewelTone;
  pulse?: boolean;
  size?: "xs" | "sm" | "md";
  label?: string;
}) {
  const dim = size === "xs" ? "h-2 w-2" : size === "md" ? "h-3.5 w-3.5" : "h-2.5 w-2.5";

  const jewelStyles: Record<SkmJewelTone, React.CSSProperties> = {
    amber: {
      background:
        "radial-gradient(circle at 34% 30%, #fff4cc 0%, var(--skm-amber) 48%, #a65c00 100%)",
      boxShadow: "0 0 10px var(--skm-amber-glow), inset 0 1px 1px rgba(255,255,255,0.82)",
    },
    emerald: {
      background:
        "radial-gradient(circle at 34% 30%, #d9ffe8 0%, var(--skm-emerald) 48%, #0d6a36 100%)",
      boxShadow: "0 0 10px var(--skm-emerald-glow), inset 0 1px 1px rgba(255,255,255,0.82)",
    },
    ruby: {
      background:
        "radial-gradient(circle at 34% 30%, #ffd8d6 0%, var(--skm-ruby) 48%, #7a1410 100%)",
      boxShadow: "0 0 10px var(--skm-ruby-glow), inset 0 1px 1px rgba(255,255,255,0.78)",
    },
    cobalt: {
      background:
        "radial-gradient(circle at 34% 30%, #d8ecff 0%, var(--skm-cobalt) 48%, #143f82 100%)",
      boxShadow: "0 0 10px var(--skm-cobalt-glow), inset 0 1px 1px rgba(255,255,255,0.8)",
    },
    off: {
      background: "radial-gradient(circle at 36% 32%, #68707a 0%, #373d45 55%, #1d2126 100%)",
      boxShadow: "inset 0 1px 2px rgba(0,0,0,0.75)",
    },
  };

  return (
    <span
      role={label ? "status" : undefined}
      aria-label={label}
      style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.5), rgba(255,255,255,0.35))",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.55)",
      }}
      className="inline-flex shrink-0 items-center justify-center rounded-full p-[2px]"
    >
      <span
        style={jewelStyles[tone]}
        className={`block rounded-full transition-all duration-150 ${dim} ${
          pulse && tone !== "off" ? "skm-jewel-breathe" : ""
        }`}
      />
    </span>
  );
}

/**
 * Mechanical brass/amber escapement spinner for loading & calibration states.
 */
export function SkmLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const px = size === "xs" ? 13 : size === "md" ? 20 : 16;
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex shrink-0 items-center gap-1.5 ${className}`}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        className="skm-loader-spin shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.4"
        />
        <path
          d="M12 3a9 9 0 0 1 8.49 6"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      {label ? (
        <span
          style={{ fontFamily: "var(--skm-font-mono)" }}
          className="text-[11px] font-semibold tracking-wide"
        >
          {label}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Tactile multi-material physical push button (Gloss / Steel / Brass / Leather).
 */
export interface SkmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gloss" | "steel" | "brass" | "leather";
  size?: "sm" | "md" | "lg";
  pressed?: boolean;
  loading?: boolean;
  led?: SkmJewelTone;
}

export function SkmButton({
  variant = "steel",
  size = "md",
  pressed = false,
  loading = false,
  led,
  disabled,
  className = "",
  children,
  ...props
}: SkmButtonProps) {
  const variantClass =
    variant === "gloss"
      ? "skm-btn-gloss"
      : variant === "brass"
        ? "skm-btn-brass"
        : variant === "leather"
          ? "skm-btn-leather"
          : "skm-btn-steel";

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs rounded-[7px] gap-1.5"
      : size === "lg"
        ? "min-h-[46px] px-5 py-2.5 text-sm rounded-[9px] gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-[13px] rounded-[8px] gap-2";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-pressed={pressed ? "true" : undefined}
      style={{ fontFamily: "var(--skm-font-display)" }}
      className={[
        "skm-btn inline-flex cursor-pointer select-none items-center justify-center font-semibold tracking-tight whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SkmLoader size="xs" /> : led ? <SkmJewelLed tone={led} size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Recessed smoked-glass tactile input well with error & focus-visible states.
 */
export interface SkmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string | null;
  leadingIcon?: React.ReactNode;
}

export function SkmInput({
  id,
  label,
  helper,
  error,
  leadingIcon,
  className = "",
  ...props
}: SkmInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="skm-letterpress block text-xs font-bold">
          {label}
        </label>
      ) : null}
      <div
        className={[
          "skm-glass-well flex items-center gap-2.5 rounded-[9px] px-3.5 py-2.5 transition-shadow",
          "focus-within:ring-2 focus-within:ring-[var(--skm-amber)] focus-within:ring-offset-1 focus-within:ring-offset-transparent",
          hasError ? "ring-2 ring-[var(--skm-ruby)]" : "",
        ].join(" ")}
      >
        {leadingIcon ? <span className="relative z-10 shrink-0">{leadingIcon}</span> : null}
        <input
          id={inputId}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : undefined}
          style={{ fontFamily: "var(--skm-font-mono)" }}
          className="relative z-10 w-full min-w-0 bg-transparent text-xs font-semibold text-[var(--skm-glass-ink)] placeholder:text-[var(--skm-glass-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 sm:text-[13px]"
          {...props}
        />
        {hasError ? <SkmJewelLed tone="ruby" size="xs" /> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 rounded-[6px] border border-[var(--skm-ruby)]/40 bg-[var(--skm-err-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--skm-ruby-ink)]"
        >
          <SkmJewelLed tone="ruby" size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-[11px] text-[var(--skm-steel-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

/**
 * Physical Chrome Flip Toggle Switch inside a sunken illuminated glass trough.
 */
export function SkmChromeToggle({
  checked,
  onChange,
  label,
  subLabel,
  tone = "emerald",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  subLabel?: string;
  tone?: "emerald" | "amber";
}) {
  const trackBg = checked
    ? tone === "amber"
      ? "linear-gradient(180deg, #9a5d07 0%, #df8d16 55%, #f5b342 100%)"
      : "linear-gradient(180deg, #0f5f31 0%, #1d9a51 55%, #37c774 100%)"
    : "linear-gradient(180deg, #1b1f24 0%, #2c323b 65%, #39404b 100%)";

  return (
    <div className="flex min-w-0 items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <SkmJewelLed tone={checked ? tone : "off"} size="xs" />
          <span className="skm-letterpress truncate text-xs font-bold sm:text-[13px]">{label}</span>
        </div>
        {subLabel ? (
          <p className="mt-0.5 pl-4 text-[11px] leading-snug text-[var(--skm-steel-ink-muted)]">
            {subLabel}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          background: trackBg,
          boxShadow:
            "inset 0 2px 5px rgba(0,0,0,0.68), inset 0 0 0 1px rgba(0,0,0,0.6), 0 1px 0 var(--skm-steel-top-bevel)",
        }}
        className="relative inline-flex h-8 w-[62px] shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
      >
        <span
          style={{
            fontFamily: "var(--skm-font-mono)",
            opacity: checked ? 0.95 : 0,
          }}
          className="pointer-events-none absolute left-2 text-[9px] font-bold tracking-wider text-[var(--skm-toggle-ink-on)] transition-opacity duration-150"
        >
          ON
        </span>
        <span
          style={{
            fontFamily: "var(--skm-font-mono)",
            opacity: checked ? 0 : 0.78,
          }}
          className="pointer-events-none absolute right-2 text-[9px] font-bold tracking-wider text-[var(--skm-toggle-ink-off)] transition-opacity duration-150"
        >
          OFF
        </span>
        <span
          style={{ transform: checked ? "translateX(30px)" : "translateX(0px)" }}
          className="skm-chrome-thumb flex h-[26px] w-[26px] items-center justify-center rounded-full"
        >
          <span
            style={{
              background:
                "radial-gradient(circle at 40% 40%, rgba(120,130,142,0.45), rgba(255,255,255,0.65))",
            }}
            className="h-2.5 w-2.5 rounded-full"
          />
        </span>
      </button>
    </div>
  );
}

/**
 * Interactive Knurled Brass or Brushed Steel Rotary Volume/Gain Knob.
 */
export function SkmRotaryKnob({
  label,
  value,
  min = 0,
  max = 100,
  step = 5,
  unit = "",
  finish = "brass",
  onChange,
  size = "md",
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  finish?: "brass" | "steel";
  onChange: (next: number) => void;
  size?: "sm" | "md";
}) {
  const ratio = Math.max(0, Math.min(1, (value - min) / Math.max(1, max - min)));
  const angle = -135 + ratio * 270;
  const ringDim = size === "sm" ? 60 : 74;
  const capDim = size === "sm" ? 42 : 52;

  const stepDown = () => onChange(Math.max(min, value - step));
  const stepUp = () => onChange(Math.min(max, value + step));
  const cycleClick = () => {
    const next = value + step > max ? min : Math.min(max, value + step);
    onChange(next);
  };

  const ticks = Array.from({ length: 11 }, (_, idx) => {
    const deg = -135 + idx * 27;
    const isLit = deg <= angle + 1;
    return { deg, isLit };
  });

  const activeTickColor = finish === "brass" ? "var(--skm-amber)" : "var(--skm-emerald)";

  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        style={{ fontFamily: "var(--skm-font-mono)" }}
        className="skm-letterpress-muted text-[10px] font-bold tracking-[0.12em] uppercase"
      >
        {label}
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={stepDown}
          aria-label={`${label} -`}
          className="skm-btn skm-btn-steel flex h-6 w-6 cursor-pointer items-center justify-center rounded-[5px] font-mono text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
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
          onClick={cycleClick}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowRight") {
              e.preventDefault();
              stepUp();
            } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
              e.preventDefault();
              stepDown();
            }
          }}
          style={{ width: ringDim, height: ringDim }}
          className="relative flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
        >
          {/* Calibrated radial graduation scale */}
          <svg
            viewBox="0 0 80 80"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {ticks.map((t, idx) => (
              <line
                key={idx}
                x1="40"
                y1="3.5"
                x2="40"
                y2={idx === 0 || idx === 5 || idx === 10 ? "9.5" : "7.5"}
                stroke={t.isLit ? activeTickColor : "var(--skm-steel-ink-muted)"}
                strokeWidth={idx === 0 || idx === 5 || idx === 10 ? "1.9" : "1.25"}
                strokeLinecap="round"
                transform={`rotate(${t.deg} 40 40)`}
              />
            ))}
          </svg>

          {/* Outer knurled metallic collar */}
          <span
            style={{
              width: capDim + 6,
              height: capDim + 6,
              background:
                "repeating-conic-gradient(from 0deg, rgba(0,0,0,0.45) 0deg 6deg, rgba(255,255,255,0.42) 6deg 12deg)",
              boxShadow: "0 3px 8px rgba(0,0,0,0.42)",
            }}
            className="flex items-center justify-center rounded-full p-[3px]"
          >
            {/* Rotating brushed metal cap */}
            <span
              style={{
                width: capDim,
                height: capDim,
                transform: `rotate(${angle}deg)`,
              }}
              className={`${
                finish === "brass" ? "skm-knob-brass" : "skm-knob-steel"
              } relative flex items-center justify-center rounded-full border border-black/35`}
            >
              <span
                style={{
                  backgroundColor: finish === "brass" ? "#2c1a04" : "var(--skm-amber)",
                  boxShadow:
                    finish === "brass"
                      ? "0 1px 0 rgba(255,238,185,0.65)"
                      : "0 0 5px var(--skm-amber-glow)",
                }}
                className="absolute top-[5px] left-1/2 h-[11px] w-[3px] -translate-x-1/2 rounded-full"
              />
              <span
                style={{
                  borderColor: finish === "brass" ? "rgba(75,45,6,0.32)" : "rgba(40,48,58,0.28)",
                }}
                className="h-4 w-4 rounded-full border"
              />
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={stepUp}
          aria-label={`${label} +`}
          className="skm-btn skm-btn-steel flex h-6 w-6 cursor-pointer items-center justify-center rounded-[5px] font-mono text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
        >
          +
        </button>
      </div>

      <span
        style={{ fontFamily: "var(--skm-font-mono)" }}
        className="skm-glass-well rounded-[5px] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--skm-amber)] tabular-nums"
      >
        {value}
        {unit}
      </span>
    </div>
  );
}

/**
 * Recessed Milled Fader Slider with illuminated fill & specular chrome knob.
 */
export function SkmFaderSlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  label,
  valueDisplay,
  tone = "amber",
}: {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (next: number) => void;
  label?: string;
  valueDisplay?: string;
  tone?: "amber" | "emerald" | "cobalt";
}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(1, max - min)) * 100));
  const fillBg =
    tone === "emerald"
      ? "linear-gradient(90deg, #177840, #2ecc71)"
      : tone === "cobalt"
        ? "linear-gradient(90deg, #1d519e, #5ca0f6)"
        : "linear-gradient(90deg, #b66806, #f5b342)";

  return (
    <div className="w-full min-w-0 space-y-1.5">
      {label || valueDisplay ? (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <span className="skm-letterpress truncate font-semibold">{label}</span>
          ) : (
            <span />
          )}
          {valueDisplay ? (
            <span
              style={{ fontFamily: "var(--skm-font-mono)" }}
              className="skm-glass-well shrink-0 rounded-[4px] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--skm-amber)] tabular-nums"
            >
              {valueDisplay}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="relative flex h-6 items-center">
        <div
          style={{
            background: "linear-gradient(180deg, #12151a 0%, #242931 100%)",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.8), 0 1px 0 var(--skm-steel-top-bevel)",
          }}
          className="pointer-events-none h-2.5 w-full overflow-hidden rounded-full border border-black/50"
        >
          <div
            style={{ width: `${pct}%`, background: fillBg }}
            className="h-full rounded-full transition-[width] duration-75"
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label ?? "Fader"}
          onChange={(e) => onChange(Number(e.target.value))}
          className="skm-range absolute inset-0 h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="flex justify-between px-1 text-[8px] opacity-55"
        style={{ fontFamily: "var(--skm-font-mono)" }}
      >
        <span>|</span>
        <span>|</span>
        <span>|</span>
        <span>|</span>
        <span>|</span>
      </div>
    </div>
  );
}

/**
 * Recessed Glossy Smoked Glass Instrument Well container.
 */
export function SkmGlassWell({
  title,
  status,
  tone = "amber",
  pulse = false,
  className = "",
  children,
}: {
  title?: string;
  status?: string;
  tone?: SkmJewelTone;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`skm-glass-well rounded-[10px] p-3.5 ${className}`}>
      {title || status ? (
        <div className="relative z-10 mb-2.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <span
            style={{ fontFamily: "var(--skm-font-mono)" }}
            className="truncate text-[10px] font-semibold tracking-[0.12em] text-[var(--skm-glass-ink-muted)] uppercase"
          >
            {title}
          </span>
          {status ? (
            <span
              style={{ fontFamily: "var(--skm-font-mono)" }}
              className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--skm-glass-ink)]"
            >
              <SkmJewelLed tone={tone} pulse={pulse} size="xs" />
              {status}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Warm backlit Analog Needle VU / Progress Gauge inside recessed glass.
 */
export function SkmAnalogNeedleGauge({
  value,
  label = "VU",
  unit = "%",
  className = "",
}: {
  value: number;
  label?: string;
  unit?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  // Needle sweeps from -44 deg to +44 deg
  const needleAngle = -44 + (clamped / 100) * 88;

  return (
    <div
      className={`skm-glass-well rounded-[9px] p-2.5 ${className}`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 95%, rgba(245, 174, 58, 0.22), rgba(20, 22, 26, 0.96) 72%)",
      }}
    >
      <div className="relative z-10 flex flex-col items-center">
        <svg viewBox="0 0 180 78" className="h-[68px] w-full max-w-[180px]" aria-hidden="true">
          {/* Warm amber backlit dial arc */}
          <path
            d="M 22 64 A 72 72 0 0 1 158 64"
            fill="none"
            stroke="rgba(255, 226, 168, 0.25)"
            strokeWidth="3"
          />
          <path
            d="M 122 24 A 72 72 0 0 1 158 64"
            fill="none"
            stroke="#e8524a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {[-42, -28, -14, 0, 14, 28, 42].map((deg, idx) => (
            <line
              key={deg}
              x1="90"
              y1="10"
              x2="90"
              y2={idx % 2 === 0 ? "18" : "15"}
              stroke={deg >= 28 ? "#ff6b63" : "#f6dca2"}
              strokeWidth={idx % 2 === 0 ? "1.6" : "1"}
              transform={`rotate(${deg} 90 74)`}
            />
          ))}
          <text
            x="90"
            y="43"
            textAnchor="middle"
            fill="#f5d99c"
            fontSize="9"
            fontFamily="var(--skm-font-mono)"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {label}
          </text>
          {/* Pivoting brass/crimson needle */}
          <g
            style={{
              transformOrigin: "90px 74px",
              transform: `rotate(${needleAngle}deg)`,
              transition: "transform 220ms var(--skm-ease-spring)",
            }}
          >
            <line
              x1="90"
              y1="74"
              x2="90"
              y2="14"
              stroke="#ff7847"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
          <circle cx="90" cy="74" r="6" fill="#c9973e" stroke="#2c1a04" strokeWidth="1.5" />
        </svg>
        <div
          style={{ fontFamily: "var(--skm-font-mono)" }}
          className="-mt-1 text-[10px] font-semibold tracking-wider text-[var(--skm-glass-gold)] tabular-nums"
        >
          {clamped}
          {unit}
        </div>
      </div>
    </div>
  );
}

/**
 * Embossed Crimson Wax or Emerald Ink Seal Badge for paper tasks & approvals.
 */
export function SkmWaxStamp({
  stamped,
  label,
  tone = "wax",
  onClick,
}: {
  stamped: boolean;
  label: string;
  tone?: "wax" | "ink";
  onClick?: () => void;
}) {
  if (tone === "ink") {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{ fontFamily: "var(--skm-font-mono)" }}
        className={`inline-flex cursor-pointer items-center gap-1 rounded-[5px] border-2 px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
          stamped
            ? "-rotate-2 border-[var(--skm-emerald-ink)] bg-[rgba(38,184,100,0.12)] text-[var(--skm-emerald-ink)]"
            : "border-dashed border-[var(--skm-paper-border)] text-[var(--skm-paper-ink-muted)] hover:border-[var(--skm-paper-ink-secondary)]"
        }`}
      >
        {stamped ? <Check size={11} strokeWidth={2.5} /> : null}
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
        stamped
          ? "skm-wax-seal scale-100"
          : "border border-dashed border-[var(--skm-paper-border)] bg-transparent text-[var(--skm-paper-ink-muted)] hover:border-[var(--skm-ruby)] hover:text-[var(--skm-ruby)]"
      }`}
    >
      {stamped ? <Check size={12} strokeWidth={2.4} /> : null}
      <span>{label}</span>
    </button>
  );
}

/**
 * Six clean-room physical material craft SVG medallions (zero proprietary marks).
 */
export type SkmSpecimenKind =
  | "saddle-stitch"
  | "brushed-bevel"
  | "ruled-folio"
  | "glass-dome"
  | "brass-knurl"
  | "wax-seal";

export function SkmMaterialSpecimen({
  kind,
  className = "h-12 w-12",
}: {
  kind: SkmSpecimenKind;
  className?: string;
}) {
  switch (kind) {
    case "saddle-stitch":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="8"
            fill="#5e3a20"
            stroke="#301a0b"
            strokeWidth="1.6"
          />
          <rect
            x="9"
            y="9"
            width="30"
            height="30"
            rx="5"
            stroke="#f5e0be"
            strokeWidth="1.4"
            strokeDasharray="3.2 2.4"
            strokeOpacity="0.82"
          />
          <circle cx="24" cy="24" r="4" fill="#d7a84e" stroke="#301a0b" strokeWidth="1.2" />
        </svg>
      );
    case "brushed-bevel":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="7"
            fill="#d5dae0"
            stroke="#85909d"
            strokeWidth="1.5"
          />
          <line
            x1="8"
            y1="14"
            x2="40"
            y2="14"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="22"
            x2="40"
            y2="22"
            stroke="#6d7682"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="30"
            x2="40"
            y2="30"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle cx="11" cy="11" r="2.2" fill="#9ca6b2" stroke="#4d5661" strokeWidth="1" />
          <circle cx="37" cy="37" r="2.2" fill="#9ca6b2" stroke="#4d5661" strokeWidth="1" />
        </svg>
      );
    case "ruled-folio":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="34" height="36" rx="4" fill="#dfd5bc" />
          <rect
            x="5"
            y="5"
            width="34"
            height="36"
            rx="4"
            fill="#fdfbf3"
            stroke="#c8bc9f"
            strokeWidth="1.4"
          />
          <line
            x1="13"
            y1="6"
            x2="13"
            y2="40"
            stroke="#c44842"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {[14, 21, 28, 35].map((y) => (
            <line
              key={y}
              x1="6"
              y1={y}
              x2="38"
              y2={y}
              stroke="#6992ba"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          ))}
        </svg>
      );
    case "glass-dome":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="8"
            width="40"
            height="32"
            rx="7"
            fill="#14181d"
            stroke="#080a0c"
            strokeWidth="1.6"
          />
          <path d="M6 15C16 11 32 11 42 15V10H6V15Z" fill="#ffffff" fillOpacity="0.16" />
          <path
            d="M10 30L17 22L23 27L30 18L38 24"
            stroke="#f5a623"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="36" cy="15" r="2.5" fill="#26b864" />
        </svg>
      );
    case "brass-knurl":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="17"
            stroke="#8d631e"
            strokeWidth="2.4"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="24" cy="24" r="13" fill="#d9ab51" stroke="#6b4810" strokeWidth="1.4" />
          <line
            x1="24"
            y1="24"
            x2="31"
            y2="15"
            stroke="#2c1a04"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.8" fill="#f7e2a8" />
        </svg>
      );
    case "wax-seal":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="#be2d25" stroke="#7f1610" strokeWidth="2" />
          <circle cx="24" cy="24" r="11" stroke="#f8c8be" strokeWidth="1.2" strokeOpacity="0.65" />
          <path
            d="M18 24.5L22.2 28.5L30.5 19.5"
            stroke="#fff2ee"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/* ==========================================================================
 * Interactive Physical Material Bench (Default Scene Export)
 * ========================================================================== */

export default function SkeuomorphismPrimitivesDemo({ locale = "zh" }: { locale?: SkmLocale }) {
  const isZh = locale === "zh";

  // 1. Material Swatch Explorer State
  const [selectedMat, setSelectedMat] = React.useState<SkmMaterialKey>("leather");
  const [copiedFormula, setCopiedFormula] = React.useState(false);

  // 2. Live Letterpress Depth & Gloss Inspector State
  const [letterpressDepth, setLetterpressDepth] = React.useState(1);
  const [glossSheen, setGlossSheen] = React.useState(68);
  const [stitchOpacity, setStitchOpacity] = React.useState(56);

  // 3. Hardware Control Rig State
  const [tubePower, setTubePower] = React.useState(true);
  const [tapeWarmth, setTapeWarmth] = React.useState(true);
  const [jewelDimmer, setJewelDimmer] = React.useState(false);
  const [gainKnob, setGainKnob] = React.useState(65);
  const [toneKnob, setToneKnob] = React.useState(50);
  const [faderTrim, setFaderTrim] = React.useState(72);
  const [rigPressCount, setRigPressCount] = React.useState(0);
  const [demoCalibrating, setDemoCalibrating] = React.useState(false);
  const [demoSerial, setDemoSerial] = React.useState("SKM-");

  // 4. Iconography Comparison State
  const [iconCraft, setIconCraft] = React.useState<"embossed" | "flat">("embossed");
  const [activeIconId, setActiveIconId] = React.useState("gauge");

  // 5. Weighted Mechanical Spring Motion Lab State
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [leverHeld, setLeverHeld] = React.useState(false);
  const [leverClicks, setLeverClicks] = React.useState(0);

  const vuOutput = tubePower
    ? Math.min(98, Math.round(gainKnob * 0.55 + faderTrim * 0.35 + (tapeWarmth ? 12 : 0)))
    : 4;

  const materialRecipes: Record<
    SkmMaterialKey,
    {
      title: string;
      subtitle: string;
      tokens: string[];
      formula: string;
      notes: string;
    }
  > = {
    leather: {
      title: isZh ? "缝线栗棕鞍革 · Stitched Saddle Leather" : "Stitched Saddle Leather",
      subtitle: isZh
        ? "温润栗棕渐层、微粒皮纹点阵、顶部油光与内缩米白虚线针脚。"
        : "Burnished chestnut hide gradient, fine pebble grain, top sheen, and inset cream stitching.",
      tokens: ["#6a4326 → #4a2c17", "Dark #3d2413 → #26150a", "1px dashed #f5e0be"],
      formula:
        "background: linear-gradient(180deg, #784d2d, #6a4326 46%, #4a2c17); border: 1px dashed rgba(245,224,190,0.52);",
      notes: isZh
        ? "用于顶部匠心栏、精装手账封面与机架包边；搭配烫金米白凹刻文字保证 >9.5:1 对比度。"
        : "Ideal for top atelier headers, journal covers, and rack rails; pairs with debossed cream foil ink (>9.5:1).",
    },
    steel: {
      title: isZh ? "拉丝阳极精钢 · Brushed Stainless Steel" : "Brushed Stainless Steel",
      subtitle: isZh
        ? "142° 金属拉丝渐层、2px 水平发丝纹理、高光倒角与凹印 letterpress 阴影。"
        : "Directional 142° satin sweep, 2px hairline brushing, crisp chamfers, and letterpress ink.",
      tokens: ["#eef0f3 → #cfd4da", "Dark #3c424b → #22262b", "0 1px 0 rgba(255,255,255,0.82)"],
      formula:
        "background: repeating-linear-gradient(0deg, rgba(255,255,255,0.13) 0 1px, rgba(0,0,0,0.025) 1px 2px), linear-gradient(142deg, #eef0f3, #cfd4da, #e2e5e9);",
      notes: isZh
        ? "承载工具栏、旋钮面板与保险柜门板；四角配一字开槽机牙螺钉增强装配真实感。"
        : "Houses toolbars, rotary control decks, and safe doors; anchor corners with slotted SVG screws.",
    },
    paper: {
      title: isZh ? "横线棉麻纸张 · Warm Ruled Ivory Paper" : "Warm Ruled Ivory Paper",
      subtitle: isZh
        ? "象牙棉纸底色、32px 蓝灰横线、双红左侧页边线与四层真实书页叠影。"
        : "Archival cotton sheet, 32px slate ruling, double crimson margin line, and 4-layer page stack.",
      tokens: ["#fdfbf3 Light", "#262420 Dark", "4-Layer Page Stack Shadow"],
      formula:
        "background-image: linear-gradient(90deg, transparent 38px, rgba(196,72,66,0.38) 38px 39px, transparent 39px), repeating-linear-gradient(180deg, transparent 0 31px, rgba(105,146,186,0.28) 31px 32px);",
      notes: isZh
        ? "用于任务账簿、手账阅读器与笔记卡片；拉丁标题可用 Georgia，中文严守 PingFang SC / Noto Sans SC。"
        : "Built for task ledgers and field journals; pairs Latin Georgia titles with crisp PingFang SC / Noto Sans SC.",
    },
    glass: {
      title: isZh ? "嵌入式高光仪表玻璃 · Recessed Glossy Glass" : "Recessed Glossy Glass",
      subtitle: isZh
        ? "深邃内陷烟熏黑曜玻璃槽、44% 顶部镜面弧形反光与暖琥珀/翠绿宝石发光读数。"
        : "Deep sunken smoked obsidian cavity, 44% curved upper glass glare, and illuminated jewel telemetry.",
      tokens: ["#1c2026 → #0e1014", "inset 0 2px 6px #000", "44% Top Specular Glare"],
      formula:
        "background: linear-gradient(180deg, #1c2026, #0e1014); box-shadow: inset 0 2px 6px rgba(0,0,0,0.72), 0 1px 0 rgba(255,255,255,0.78);",
      notes: isZh
        ? "专为 VU 表、录音计时器、密码锁状态窗与实时参数读数打造，等宽数字稳定不抖动。"
        : "Reserved for live VU meters, tape counters, safe locks, and tabular numeric readouts.",
    },
  };

  const activeRecipe = materialRecipes[selectedMat];

  const handleCopyFormula = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(activeRecipe.formula).catch(() => {});
    }
    setCopiedFormula(true);
    window.setTimeout(() => setCopiedFormula(false), 1600);
  };

  const replayRace = () => {
    setRaceOn(false);
    window.setTimeout(() => setRaceOn(true), 70);
  };

  const iconSpecs = [
    { id: "gauge", label: isZh ? "仪表" : "Gauge", icon: Gauge },
    { id: "sliders", label: isZh ? "调音" : "Mixer", icon: Sliders },
    { id: "mic", label: isZh ? "拾音" : "Tape", icon: Mic },
    { id: "lock", label: isZh ? "金库" : "Vault", icon: Lock },
    { id: "key", label: isZh ? "密钥" : "Key", icon: KeyRound },
    { id: "feather", label: isZh ? "手记" : "Quill", icon: Feather },
    { id: "bookmark", label: isZh ? "书签" : "Ribbon", icon: Bookmark },
    { id: "wrench", label: isZh ? "校调" : "Calib", icon: Wrench },
  ];

  const specimens: { kind: SkmSpecimenKind; label: string }[] = [
    { kind: "saddle-stitch", label: isZh ? "鞍革缝线" : "Saddle Stitch" },
    { kind: "brushed-bevel", label: isZh ? "拉丝倒角" : "Brushed Bevel" },
    { kind: "ruled-folio", label: isZh ? "横线页叠" : "Ruled Folio" },
    { kind: "glass-dome", label: isZh ? "烟熏玻璃" : "Smoked Glass" },
    { kind: "brass-knurl", label: isZh ? "滚花黄铜" : "Brass Knurl" },
    { kind: "wax-seal", label: isZh ? "火漆印章" : "Wax Seal" },
  ];

  const durScale = slowMo ? 3 : 1;

  return (
    <div className="skm-desk min-h-screen w-full min-w-0 overflow-x-hidden px-3 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Stitched Saddle Leather Atelier Banner */}
        <header className="skm-leather rounded-[16px] p-2">
          <div className="skm-leather-stitch rounded-[12px] px-4 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <SkmCraftMark className="h-7 w-7 text-[var(--skm-brass-hi)]" />
                  <span
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="rounded-full border border-[rgba(245,224,190,0.38)] bg-black/25 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[var(--skm-leather-ink)] uppercase"
                  >
                    TN-THEME-015 · {isZh ? "物理材质工作台" : "PHYSICAL MATERIAL BENCH"}
                  </span>
                </div>
                <h1
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-leather-deboss text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl"
                >
                  {isZh
                    ? "经典拟物 · 手工物理材质原语"
                    : "Classic Skeuomorphism · Material Craft Bench"}
                </h1>
                <p className="max-w-2xl text-xs leading-relaxed text-[var(--skm-leather-ink-muted)] sm:text-sm">
                  {isZh
                    ? "以 100% 纯 CSS 与轻量内联 SVG 合成四大经典真实材质：缝线鞍革、拉丝精钢、横线棉纸与嵌入式高光玻璃，重现温润精密的实体机械触感。"
                    : "Synthesizing four authentic tactile materials in pure CSS & inline SVG — Stitched Saddle Leather, Brushed Stainless Steel, Ruled Ivory Paper, and Recessed Glossy Glass."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="inline-flex items-center gap-1.5 rounded-[7px] border border-white/15 bg-black/35 px-3 py-1.5 text-[11px] font-semibold text-[var(--skm-leather-ink)]"
                >
                  <SkmJewelLed tone="emerald" size="xs" pulse />4 CSS Materials
                </span>
                <span
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="inline-flex items-center gap-1.5 rounded-[7px] border border-white/15 bg-black/35 px-3 py-1.5 text-[11px] font-semibold text-[var(--skm-leather-ink)]"
                >
                  <SkmJewelLed tone="amber" size="xs" />
                  Zero Raster Assets
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 1: Interactive 4-Material Swatch Explorer */}
        <section className="skm-steel rounded-[16px] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <SkmScrewHead finish="brass" angle={20} />
                <h2
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-letterpress text-lg font-bold sm:text-xl"
                >
                  {isZh ? "1. 四大物理材质采样器" : "1. Interactive Material Swatch Explorer"}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--skm-steel-ink-secondary)]">
                {isZh
                  ? "切换检视每一种物理材质的多层渐层、光影倒角与纯 CSS 合成公式。"
                  : "Switch materials to inspect live physical detailing, light/dark surface layers, and copyable CSS."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "leather", label: isZh ? "缝线鞍革" : "Stitched Leather" },
                  { id: "steel", label: isZh ? "拉丝精钢" : "Brushed Steel" },
                  { id: "paper", label: isZh ? "横线棉纸" : "Ruled Paper" },
                  { id: "glass", label: isZh ? "高光玻璃" : "Recessed Glass" },
                ] as const
              ).map((tab) => (
                <SkmButton
                  key={tab.id}
                  size="sm"
                  variant={selectedMat === tab.id ? "brass" : "steel"}
                  pressed={selectedMat === tab.id}
                  led={selectedMat === tab.id ? "emerald" : "off"}
                  onClick={() => setSelectedMat(tab.id)}
                >
                  {tab.label}
                </SkmButton>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Live Material Stage */}
            <div className="min-w-0 lg:col-span-6">
              {selectedMat === "leather" ? (
                <div className="skm-leather flex min-h-[248px] flex-col justify-between rounded-[14px] p-2.5">
                  <div className="skm-leather-stitch flex flex-1 flex-col justify-between rounded-[10px] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--skm-font-mono)" }}
                        className="text-[10px] font-bold tracking-[0.16em] text-[var(--skm-leather-ink-muted)] uppercase"
                      >
                        SPECIMEN 01 · FULL-GRAIN HIDE
                      </span>
                      <SkmScrewHead finish="brass" angle={48} />
                    </div>
                    <div className="my-4 space-y-1.5">
                      <div
                        style={{ fontFamily: "var(--skm-font-display)" }}
                        className="skm-leather-deboss text-2xl font-extrabold"
                      >
                        {isZh ? "手缝马鞍栗棕皮革" : "Hand-Stitched Saddle Hide"}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--skm-leather-ink-muted)]">
                        {isZh
                          ? "顶部温润油光高光线 + 虚线米白双股缝线凹槽 + 微粒皮革肌理点阵。"
                          : "Top burnished oil sheen, recessed cream dashed saddle stitches, and pebble grain texture."}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <SkmButton variant="brass" size="sm">
                        {isZh ? "黄铜锁扣" : "Brass Clasp"}
                      </SkmButton>
                      <SkmButton variant="gloss" size="sm" led="amber">
                        {isZh ? "压印铭牌" : "Embossed Plate"}
                      </SkmButton>
                    </div>
                  </div>
                </div>
              ) : null}

              {selectedMat === "steel" ? (
                <div className="skm-steel flex min-h-[248px] flex-col justify-between rounded-[14px] p-5">
                  <div className="flex items-center justify-between">
                    <SkmScrewHead finish="steel" angle={18} />
                    <span
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="skm-letterpress-muted text-[10px] font-bold tracking-[0.16em] uppercase"
                    >
                      SPECIMEN 02 · 316L BRUSHED STEEL
                    </span>
                    <SkmScrewHead finish="steel" angle={122} />
                  </div>
                  <div className="my-4 space-y-2 text-center">
                    <div
                      style={{ fontFamily: "var(--skm-font-display)" }}
                      className="skm-letterpress text-2xl font-extrabold tracking-tight"
                    >
                      {isZh ? "拉丝精钢 · 凸版凹印文字" : "Brushed Steel · Letterpress"}
                    </div>
                    <p className="skm-letterpress-muted mx-auto max-w-sm text-xs">
                      {isZh
                        ? "水平拉丝金属发丝纹配合 1px 亮部反光阴影，呈现宛如冲压铭牌的实体深度。"
                        : "Directional satin grain paired with directional 1px catchlight creates stamped metal depth."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <SkmScrewHead finish="steel" angle={75} />
                    <span
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="skm-steel-inset rounded-[6px] px-3 py-1 text-[10px] font-bold text-[var(--skm-steel-ink)]"
                    >
                      ANODIZED CHAMFER · 142°
                    </span>
                    <SkmScrewHead finish="steel" angle={15} />
                  </div>
                </div>
              ) : null}

              {selectedMat === "paper" ? (
                <div className="relative pt-2">
                  <SkmBinderRings count={5} finish="brass" className="-mb-3 relative z-10" />
                  <div className="skm-paper-ruled min-h-[234px] rounded-[12px] py-5 pr-5 pl-14 sm:pl-16">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--skm-font-mono)" }}
                        className="text-[10px] font-bold tracking-[0.14em] text-[var(--skm-paper-ink-muted)] uppercase"
                      >
                        FOLIO NO. 030
                      </span>
                      <SkmWaxStamp stamped label={isZh ? "已核验" : "VERIFIED"} />
                    </div>
                    <h3
                      style={{ fontFamily: "var(--skm-font-paper-title)" }}
                      className="mt-2 text-xl font-bold text-[var(--skm-paper-ink)]"
                    >
                      {isZh
                        ? "Atelier Field Journal · 温暖棉纸"
                        : "Atelier Field Journal · Ivory Linen"}
                    </h3>
                    <p className="mt-3 text-xs leading-[32px] text-[var(--skm-paper-ink-secondary)]">
                      {isZh
                        ? "象牙色棉质横线纸张配左侧双红边线与四层真实页边厚影，拉丁标题自动呈现 Georgia 经典书卷衬线，中文保持利落无衬线。"
                        : "Archival warm ivory stationery with double crimson margins, 32px slate ruling, brass twin-wire rings, and four-layer stacked page shadows."}
                    </p>
                  </div>
                </div>
              ) : null}

              {selectedMat === "glass" ? (
                <SkmGlassWell
                  title="SPECIMEN 04 · SMOKED INSTRUMENT GLASS"
                  status={isZh ? "已通电" : "ENERGIZED"}
                  tone="amber"
                  pulse
                  className="flex min-h-[248px] flex-col justify-between"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <SkmAnalogNeedleGauge
                      value={vuOutput}
                      label="OUTPUT VU"
                      unit="%"
                      className="min-w-0"
                    />
                    <div className="min-w-0 flex flex-col justify-center space-y-2 rounded-[8px] border border-white/10 bg-black/35 p-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--skm-glass-ink-muted)]">
                          {isZh ? "电源宝石灯" : "Power Jewel"}
                        </span>
                        <SkmJewelLed tone="emerald" pulse size="sm" />
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--skm-glass-ink-muted)]">
                          {isZh ? "峰值告警" : "Peak Lamp"}
                        </span>
                        <SkmJewelLed tone="amber" size="sm" />
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--skm-glass-ink-muted)]">
                          {isZh ? "录制状态" : "Rec Latch"}
                        </span>
                        <SkmJewelLed tone="ruby" size="sm" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--skm-glass-ink-muted)]">
                    {isZh
                      ? "内凹深阴影（inset 0 2px 6px）配合 44% 弧形顶部玻璃反光，突出高亮宝石指示灯与模拟指针读数。"
                      : "Deep inset cavity shadow paired with a 44% upper specular glare split elevates glowing jewels and analog needles."}
                  </p>
                </SkmGlassWell>
              ) : null}
            </div>

            {/* Material Breakdown & Copyable CSS */}
            <div className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-6">
              <div className="space-y-3">
                <h3
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-letterpress text-base font-bold sm:text-lg"
                >
                  {activeRecipe.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--skm-steel-ink-secondary)] sm:text-[13px]">
                  {activeRecipe.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeRecipe.tokens.map((tok) => (
                    <span
                      key={tok}
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="skm-steel-inset rounded-[6px] px-2.5 py-1 text-[11px] font-semibold text-[var(--skm-steel-ink)]"
                    >
                      {tok}
                    </span>
                  ))}
                </div>
                <div className="skm-paper rounded-[10px] p-3.5 text-xs leading-relaxed text-[var(--skm-paper-ink-secondary)]">
                  <span className="font-bold text-[var(--skm-paper-ink)]">
                    {isZh ? "工坊应用建议：" : "Craft Usage Note: "}
                  </span>
                  {activeRecipe.notes}
                </div>
              </div>

              <div className="skm-glass-well flex min-w-0 items-center justify-between gap-2 rounded-[9px] px-3 py-2.5">
                <code
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="relative z-10 min-w-0 flex-1 truncate text-[11px] text-[var(--skm-glass-gold-soft)]"
                >
                  {activeRecipe.formula}
                </code>
                <SkmButton
                  size="sm"
                  variant="brass"
                  onClick={handleCopyFormula}
                  className="relative z-10 shrink-0"
                >
                  <SkmIcon icon={copiedFormula ? Check : Copy} size="xs" depth="none" />
                  {copiedFormula ? (isZh ? "已复制" : "Copied") : isZh ? "复制 CSS" : "Copy"}
                </SkmButton>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Live Letterpress Depth & Specular Gloss Inspector */}
        <section className="skm-steel rounded-[16px] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <SkmScrewHead finish="steel" angle={60} />
                <h2
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-letterpress text-lg font-bold sm:text-xl"
                >
                  {isZh
                    ? "2. 实时凹印深度与高光镜面检验仪"
                    : "2. Live Letterpress Depth & Gloss Inspector"}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--skm-steel-ink-secondary)]">
                {isZh
                  ? "拖动下方精密推子，实时调节精钢铭牌的凹印浮雕像素、玻璃槽高光折射与皮革针脚显影度。"
                  : "Adjust milled faders to calibrate live steel letterpress depth, glass gloss glare, and leather stitch visibility."}
              </p>
            </div>
            <span
              style={{ fontFamily: "var(--skm-font-mono)" }}
              className="skm-glass-well rounded-[7px] px-3 py-1.5 text-[11px] font-semibold text-[var(--skm-amber)] tabular-nums"
            >
              BEVEL {letterpressDepth}px · GLOSS {glossSheen}% · STITCH {stitchOpacity}%
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Live Multi-Material Specimen Assembly */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="skm-leather rounded-[14px] p-2">
                <div
                  style={{
                    border: `1px dashed rgba(245, 224, 190, ${stitchOpacity / 100})`,
                    boxShadow: "0 1px 0 rgba(20, 9, 3, 0.55)",
                  }}
                  className="space-y-4 rounded-[10px] p-4"
                >
                  {/* Brushed Steel Plaque with Live Letterpress */}
                  <div className="skm-steel rounded-[10px] p-4">
                    <div className="flex items-center justify-between">
                      <SkmScrewHead finish="brass" angle={12} size={11} />
                      <span
                        style={{
                          fontFamily: "var(--skm-font-mono)",
                          textShadow: `0 calc(${letterpressDepth}px * var(--skm-letterpress-dir)) 0 var(--skm-letterpress-tint)`,
                        }}
                        className="text-[10px] font-bold tracking-[0.16em] text-[var(--skm-steel-ink-secondary)] uppercase"
                      >
                        CALIBRATED NAMEPLATE
                      </span>
                      <SkmScrewHead finish="brass" angle={110} size={11} />
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--skm-font-display)",
                        textShadow: `0 calc(${letterpressDepth}px * var(--skm-letterpress-dir)) 0 var(--skm-letterpress-tint)`,
                      }}
                      className="mt-2.5 text-center text-xl font-extrabold text-[var(--skm-steel-ink)] sm:text-2xl"
                    >
                      {isZh ? "冲压精钢凹印文字质感" : "Stamped Steel Letterpress"}
                    </div>
                  </div>

                  {/* Glossy Smoked Glass Specimen with Live Glare Intensity */}
                  <div
                    className="relative overflow-hidden rounded-[10px] border border-black bg-[var(--skm-glass-well-deep)] p-4"
                    style={{
                      boxShadow: "inset 0 3px 8px rgba(0,0,0,0.82), 0 1px 0 rgba(255,232,196,0.22)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        background: `linear-gradient(180deg, rgba(255,255,255,${(glossSheen / 100) * 0.28}) 0%, rgba(255,255,255,${(glossSheen / 100) * 0.07}) 46%, transparent 47%)`,
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <SkmJewelLed tone="amber" pulse size="sm" />
                        <span
                          style={{ fontFamily: "var(--skm-font-mono)" }}
                          className="text-xs font-semibold text-[var(--skm-glass-gold)]"
                        >
                          {isZh ? "弧面高光镜面折射层" : "Curved Specular Glass Horizon"}
                        </span>
                      </div>
                      <span
                        style={{ fontFamily: "var(--skm-font-mono)" }}
                        className="text-xs font-bold text-[var(--skm-emerald)] tabular-nums"
                      >
                        {glossSheen}% GLARE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Calibration Sliders */}
            <div className="min-w-0 flex flex-col justify-center space-y-5 lg:col-span-5">
              <SkmFaderSlider
                label={isZh ? "凹印浮雕偏移 (Letterpress Depth)" : "Letterpress Bevel Offset"}
                value={letterpressDepth}
                min={0}
                max={2}
                step={0.5}
                onChange={setLetterpressDepth}
                valueDisplay={`${letterpressDepth}px`}
                tone="amber"
              />
              <SkmFaderSlider
                label={isZh ? "高光玻璃折射强度 (Glass Gloss)" : "Specular Glass Gloss"}
                value={glossSheen}
                min={0}
                max={100}
                onChange={setGlossSheen}
                valueDisplay={`${glossSheen}%`}
                tone="cobalt"
              />
              <SkmFaderSlider
                label={isZh ? "鞍革缝线针脚显影 (Stitch Contrast)" : "Leather Stitch Contrast"}
                value={stitchOpacity}
                min={20}
                max={90}
                onChange={setStitchOpacity}
                valueDisplay={`${stitchOpacity}%`}
                tone="emerald"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: Chrome Switches, Knurled Knobs & Glossy Push-Buttons Rig */}
        <section className="skm-steel rounded-[16px] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <SkmScrewHead finish="brass" angle={95} />
                <h2
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-letterpress text-lg font-bold sm:text-xl"
                >
                  {isZh
                    ? "3. 镀铬拨动开关、滚花旋钮与高光按键"
                    : "3. Chrome Switches, Knurled Knobs & Push Buttons"}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--skm-steel-ink-secondary)]">
                {isZh
                  ? "所有实体机械控件均实时联动至嵌入式玻璃模拟 VU 指针表与宝石状态灯。"
                  : "Every switch, rotary knob, fader, and bevel push-button is wired live to the recessed glass VU gauge."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <SkmJewelLed tone={tubePower ? "emerald" : "off"} pulse={tubePower} size="sm" />
              <span
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[11px] font-bold uppercase"
              >
                {tubePower ? (isZh ? "主机通电" : "RIG ARMED") : isZh ? "待机断电" : "STANDBY"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Chrome Flip Switch Bank */}
            <div className="skm-steel-inset min-w-0 space-y-4 rounded-[12px] p-4 lg:col-span-4">
              <div
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
              >
                {isZh ? "镀铬物理开关组" : "CHROME FLIP BANK"}
              </div>
              <SkmChromeToggle
                checked={tubePower}
                onChange={setTubePower}
                label={isZh ? "电子管主电源" : "Tube Master Power"}
                subLabel={isZh ? "点亮模拟指针背光" : "Energizes analog VU lamp"}
                tone="emerald"
              />
              <SkmChromeToggle
                checked={tapeWarmth}
                onChange={setTapeWarmth}
                label={isZh ? "磁带暖声饱和" : "Tape Saturation"}
                subLabel={isZh ? "+12% 模拟谐波增益" : "+12% warm harmonic drive"}
                tone="amber"
              />
              <SkmChromeToggle
                checked={jewelDimmer}
                onChange={setJewelDimmer}
                label={isZh ? "夜间柔和宝石灯" : "Night Jewel Glow"}
                subLabel={isZh ? "启用呼吸灯丝脉动" : "Warm filament breathe"}
                tone="amber"
              />
            </div>

            {/* Knurled Knobs & Fader */}
            <div className="skm-steel-inset min-w-0 space-y-5 rounded-[12px] p-4 lg:col-span-4">
              <div
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
              >
                {isZh ? "滚花黄铜 & 精钢旋钮" : "KNURLED BRASS & STEEL DIALS"}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <SkmRotaryKnob
                    label={isZh ? "输入增益" : "GAIN"}
                    value={gainKnob}
                    onChange={setGainKnob}
                    unit="dB"
                    finish="brass"
                    size="sm"
                  />
                </div>
                <div className="min-w-0">
                  <SkmRotaryKnob
                    label={isZh ? "模拟音色" : "TONE"}
                    value={toneKnob}
                    onChange={setToneKnob}
                    unit="%"
                    finish="steel"
                    size="sm"
                  />
                </div>
              </div>
              <SkmFaderSlider
                label={isZh ? "主通道推子 (Master Trim)" : "Master Output Fader"}
                value={faderTrim}
                onChange={setFaderTrim}
                valueDisplay={`${faderTrim}%`}
                tone="emerald"
              />
            </div>

            {/* Live Recessed VU Gauge + 4 Button Material Variants */}
            <div className="min-w-0 space-y-4 lg:col-span-4">
              <SkmAnalogNeedleGauge
                value={vuOutput}
                label={tubePower ? "ANALOG VU" : "OFFLINE"}
                unit="%"
              />
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
                >
                  {isZh ? "四种物理按压键材质" : "4 TACTILE PUSH-BUTTON FINISHES"}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <SkmButton
                    variant="gloss"
                    led="amber"
                    onClick={() => setRigPressCount((c) => c + 1)}
                    className="min-w-0"
                  >
                    {isZh ? "高光黑曜" : "Gloss Bevel"}
                  </SkmButton>
                  <SkmButton
                    variant="brass"
                    onClick={() => setRigPressCount((c) => c + 1)}
                    className="min-w-0"
                  >
                    {isZh ? "古铜主键" : "Antique Brass"}
                  </SkmButton>
                  <SkmButton
                    variant="steel"
                    led="emerald"
                    onClick={() => setRigPressCount((c) => c + 1)}
                    className="min-w-0"
                  >
                    {isZh ? "拉丝精钢" : "Brushed Steel"}
                  </SkmButton>
                  <SkmButton
                    variant="leather"
                    onClick={() => setRigPressCount((c) => c + 1)}
                    className="min-w-0"
                  >
                    {isZh ? "缝线鞍革" : "Saddle Hide"}
                  </SkmButton>
                </div>
                <div
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="text-[11px] text-[var(--skm-steel-ink-muted)] tabular-nums"
                >
                  {isZh
                    ? `机械按压计数：${rigPressCount} 次 · 键程 1.5px`
                    : `Actuations logged: ${rigPressCount} · 1.5px press travel`}
                </div>
              </div>
            </div>
          </div>

          {/* Boundary States Showcase: Loading, Disabled, Validation Error */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-black/15 pt-5 lg:grid-cols-12">
            <div className="skm-steel-inset min-w-0 space-y-3 rounded-[12px] p-4 lg:col-span-6">
              <div
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
              >
                {isZh
                  ? "加载与禁用边界态 · LOADING & DISABLED"
                  : "LOADING & DISABLED BOUNDARY STATES"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <SkmButton
                  variant="brass"
                  size="sm"
                  loading={demoCalibrating}
                  onClick={() => {
                    setDemoCalibrating(true);
                    window.setTimeout(() => setDemoCalibrating(false), 1200);
                  }}
                >
                  {demoCalibrating
                    ? isZh
                      ? "校调磁头中…"
                      : "Calibrating…"
                    : isZh
                      ? "触发校调加载态"
                      : "Trigger Loading"}
                </SkmButton>
                <SkmButton variant="gloss" size="sm" loading>
                  {isZh ? "锁芯校验中" : "Verifying"}
                </SkmButton>
                <SkmButton variant="steel" size="sm" disabled>
                  {isZh ? "已锁定不可按" : "Disabled"}
                </SkmButton>
                <SkmLoader
                  size="sm"
                  label={isZh ? "机架自检" : "RACK CHECK"}
                  className="text-[var(--skm-amber-ink)]"
                />
              </div>
            </div>

            <div className="skm-steel-inset min-w-0 rounded-[12px] p-4 lg:col-span-6">
              <SkmInput
                label={
                  isZh ? "嵌入式玻璃槽输入校验态 (Error State)" : "Recessed Glass Input Validation"
                }
                value={demoSerial}
                onChange={(e) => setDemoSerial(e.target.value)}
                leadingIcon={<KeyRound size={14} className="text-[var(--skm-amber)]" />}
                placeholder="SKM-030"
                error={
                  !/^SKM-\d{3}$/.test(demoSerial.trim())
                    ? isZh
                      ? "序列号须为 SKM- 加 3 位数字（如 SKM-030）"
                      : "Serial must match SKM-### (e.g. SKM-030)"
                    : null
                }
                helper={isZh ? "格式通过：已匹配精钢机架铭牌" : "Valid chassis serial format"}
              />
            </div>
          </div>
        </section>

        {/* SECTION 4: Mechanical 1.75px Embossed Icons & 6 Craft Specimens */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="skm-steel min-w-0 space-y-4 rounded-[16px] p-4 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--skm-font-display)" }}
                className="skm-letterpress text-base font-bold sm:text-lg"
              >
                {isZh ? "4. 机械 1.75px 凹印图标体系" : "4. Mechanical 1.75px Embossed Icons"}
              </h2>
              <div className="flex gap-1.5">
                <SkmButton
                  size="sm"
                  variant={iconCraft === "embossed" ? "brass" : "steel"}
                  pressed={iconCraft === "embossed"}
                  onClick={() => setIconCraft("embossed")}
                >
                  {isZh ? "1.75px 凹印" : "1.75px Embossed"}
                </SkmButton>
                <SkmButton
                  size="sm"
                  variant={iconCraft === "flat" ? "gloss" : "steel"}
                  pressed={iconCraft === "flat"}
                  onClick={() => setIconCraft("flat")}
                >
                  {isZh ? "1.25px 扁平对照" : "1.25px Flat"}
                </SkmButton>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {iconSpecs.map((item) => {
                const isActive = activeIconId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIconId(item.id)}
                    className={`skm-btn flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-[9px] px-2 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
                      isActive ? "skm-btn-gloss" : "skm-btn-steel"
                    }`}
                  >
                    <SkmIcon
                      icon={item.icon}
                      size="md"
                      strokeWidth={iconCraft === "embossed" ? 1.75 : 1.25}
                      depth={iconCraft === "flat" ? "none" : isActive ? "debossed" : "embossed"}
                      className={isActive ? "text-[var(--skm-amber)]" : ""}
                    />
                    <span className="truncate text-[10px] font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="skm-steel min-w-0 space-y-4 rounded-[16px] p-4 sm:p-6 lg:col-span-6">
            <h2
              style={{ fontFamily: "var(--skm-font-display)" }}
              className="skm-letterpress text-base font-bold sm:text-lg"
            >
              {isZh ? "六大手工材质徽章 (纯内联 SVG)" : "Six Physical Craft Specimens (Inline SVG)"}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {specimens.map((sp) => (
                <div
                  key={sp.kind}
                  className="skm-steel-inset flex min-w-0 flex-col items-center gap-2 rounded-[10px] p-3 text-center"
                >
                  <SkmMaterialSpecimen kind={sp.kind} className="h-12 w-12" />
                  <span className="skm-letterpress text-xs font-bold">{sp.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Weighted Mechanical Spring Motion Lab */}
        <section className="skm-steel rounded-[16px] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="min-w-0">
              <h2
                style={{ fontFamily: "var(--skm-font-display)" }}
                className="skm-letterpress text-lg font-bold sm:text-xl"
              >
                {isZh ? "5. 配重机械弹簧动效实验室" : "5. Weighted Mechanical Spring Motion Lab"}
              </h2>
              <p className="mt-1 text-xs text-[var(--skm-steel-ink-secondary)]">
                {isZh
                  ? "对比金属镀铬开关的配重微弹、旋钮棘轮阻尼停顿与高光实体键的干脆键程。"
                  : "Compare weighted chrome switch spring tension, knurled rotary detents, and crisp button actuation."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SkmButton
                size="sm"
                variant={slowMo ? "brass" : "steel"}
                pressed={slowMo}
                onClick={() => setSlowMo((s) => !s)}
              >
                {slowMo ? "0.35× Slow-Mo" : "1.0× Real-Time"}
              </SkmButton>
              <SkmButton size="sm" variant="gloss" led="amber" onClick={replayRace}>
                <SkmIcon icon={RotateCcw} size="xs" depth="none" />
                {isZh ? "重播机械行程" : "Replay Tracks"}
              </SkmButton>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 3 Mechanical Curves Track */}
            <div className="skm-glass-well min-w-0 space-y-4 rounded-[12px] p-4 lg:col-span-7">
              {[
                {
                  name: isZh
                    ? "镀铬弹簧拨杆 (4% 金属落锁回弹)"
                    : "Chrome Toggle Spring (4% Latch Settle)",
                  ms: 210,
                  curve: "cubic-bezier(0.22, 1.18, 0.36, 1)",
                  color: "var(--skm-emerald)",
                },
                {
                  name: isZh
                    ? "黄铜滚花棘轮 (零晃动精准卡位)"
                    : "Knurled Brass Detent (Zero Wobble)",
                  ms: 150,
                  curve: "cubic-bezier(0.24, 0.9, 0.32, 1)",
                  color: "var(--skm-amber)",
                },
                {
                  name: isZh ? "高光斜边微动 (85ms 瞬时下压)" : "Glossy Micro-Switch (85ms Travel)",
                  ms: 85,
                  curve: "cubic-bezier(0.2, 0.85, 0.3, 1)",
                  color: "var(--skm-cobalt)",
                },
              ].map((track) => (
                <div key={track.name} className="relative z-10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate font-medium text-[var(--skm-glass-ink)]">
                      {track.name}
                    </span>
                    <span
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="shrink-0 text-[10px] text-[var(--skm-glass-ink-muted)] tabular-nums"
                    >
                      {track.ms * durScale}ms
                    </span>
                  </div>
                  <div className="relative h-7 rounded-full border border-white/10 bg-black/55 p-1">
                    <div
                      style={{
                        transform: raceOn ? "translateX(calc(100% * 2.8))" : "translateX(0)",
                        transition: `transform ${track.ms * durScale}ms ${track.curve}`,
                        borderColor: track.color,
                      }}
                      className="skm-chrome-thumb h-5 w-1/4 rounded-full border-2"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Hold-to-Press Tactile Lever Pad */}
            <div className="skm-steel-inset min-w-0 flex flex-col items-center justify-center gap-3 rounded-[12px] p-5 text-center lg:col-span-5">
              <button
                type="button"
                onMouseDown={() => {
                  setLeverHeld(true);
                  setLeverClicks((n) => n + 1);
                }}
                onMouseUp={() => setLeverHeld(false)}
                onMouseLeave={() => setLeverHeld(false)}
                onTouchStart={() => {
                  setLeverHeld(true);
                  setLeverClicks((n) => n + 1);
                }}
                onTouchEnd={() => setLeverHeld(false)}
                onClick={() => setLeverClicks((n) => n + 1)}
                data-pressed={leverHeld ? "true" : undefined}
                className="skm-btn skm-btn-gloss flex h-24 w-48 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
              >
                <SkmJewelLed tone={leverHeld ? "emerald" : "amber"} size="sm" />
                <span className="text-xs font-bold tracking-wide">
                  {leverHeld
                    ? isZh
                      ? "触底锁止 · -1.5px"
                      : "BOTTOMED · -1.5px"
                    : isZh
                      ? "长按体验实体微动"
                      : "Hold to Test Detent"}
                </span>
              </button>
              <span
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="text-[11px] text-[var(--skm-steel-ink-muted)] tabular-nums"
              >
                {isZh
                  ? `实体微动触发 ${leverClicks} 次`
                  : `Mechanical clicks logged: ${leverClicks}`}
              </span>
            </div>
          </div>

          {/* Ruled Paper Do / Don't Craft Guardrails */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="skm-paper min-w-0 rounded-[10px] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--skm-emerald-ink)]">
                <SkmJewelLed tone="emerald" size="xs" />
                {isZh ? "✓ 经典拟物匠心准则 (Do)" : "✓ Authentic Skeuomorphic Craft (Do)"}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--skm-paper-ink-secondary)]">
                {isZh
                  ? "清晰组合缝线皮革、拉丝精钢、横线棉纸与烟熏玻璃四种物理材质，以纯 CSS 渐变与内联 SVG 雕琢针脚、螺钉与高光，并确保明暗双模高对比度。"
                  : "Unite stitched leather, brushed steel, ruled paper, and smoked glass using pure CSS & inline SVG joinery while keeping crisp WCAG contrast in both modes."}
              </p>
            </div>
            <div className="skm-paper min-w-0 rounded-[10px] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--skm-ruby-ink)]">
                <SkmJewelLed tone="ruby" size="xs" />
                {isZh ? "✕ 禁止伪拟物误区 (Don't)" : "✕ Anti-Slop Redlines (Don't)"}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--skm-paper-ink-secondary)]">
                {isZh
                  ? "严禁退化为单色灰白新拟态或哑光平铺卡片，严禁引入外部位图纹理或专有品牌商标，严禁对中文正文使用粗糙宋体。"
                  : "Never collapse into monochromatic Soft UI clay or flat cards, never load external raster textures or proprietary logos, and never apply Songti to CJK UI."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Keep commonly referenced icons cleanly exported for scene ergonomics
export const SKM_WORKBENCH_ICONS = {
  Compass,
  Disc,
  Play,
  Power,
  Radio,
  ShieldCheck,
  Sparkles,
  Volume2,
};
