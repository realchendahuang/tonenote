import {
  Activity,
  AlertCircle,
  AudioLines,
  Disc3,
  FastForward,
  Headphones,
  ListMusic,
  Pause,
  Play,
  Radio,
  Repeat,
  Rewind,
  RotateCcw,
  Shuffle,
  Sliders,
  Speaker,
  Square,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";

export type AmpLocale = "zh" | "en";

export const AMP_EQ_BANDS = [
  "60",
  "170",
  "310",
  "600",
  "1K",
  "3K",
  "6K",
  "12K",
  "14K",
  "16K",
] as const;

export const AMP_EQ_PRESETS: Record<
  string,
  { label: { zh: string; en: string }; values: number[]; preamp: number }
> = {
  flat: {
    label: { zh: "平直监听", en: "Flat" },
    values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    preamp: 0,
  },
  rock: {
    label: { zh: "摇滚现场", en: "Rock" },
    values: [6, 4, -2, -4, -1, 3, 6, 8, 8, 7],
    preamp: 2,
  },
  club: {
    label: { zh: "午夜舞曲", en: "Club" },
    values: [0, 0, 4, 6, 6, 4, 2, 0, 0, 0],
    preamp: 1,
  },
  bass: {
    label: { zh: "低频重炮", en: "Full Bass" },
    values: [9, 8, 6, 3, 1, -2, -4, -5, -4, -3],
    preamp: 3,
  },
  vocal: {
    label: { zh: "人声清澈", en: "Vocal" },
    values: [-3, -2, 0, 4, 7, 7, 4, 1, 0, -1],
    preamp: 1,
  },
};

/**
 * Clean-room SonicDeck 2.9 twin-driver acoustic rack mark (zero proprietary logos).
 */
export function AmpChassisMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="27"
        height="23"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect x="6" y="8" width="20" height="9" rx="1" fill="var(--amp-lcd-bg)" />
      <rect x="8.5" y="13" width="2.2" height="3" fill="var(--amp-phosphor)" />
      <rect x="12" y="10.5" width="2.2" height="5.5" fill="var(--amp-phosphor)" />
      <rect x="15.5" y="9" width="2.2" height="7" fill="var(--amp-amber)" />
      <rect x="19" y="11.5" width="2.2" height="4.5" fill="var(--amp-phosphor)" />
      <rect x="22.5" y="13.5" width="1.8" height="2.5" fill="var(--amp-phosphor)" />
      <circle cx="9.5" cy="22" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14.5" y="20.5" width="11" height="3" rx="1" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/**
 * Calibrated 1.75px Silkscreen Faceplate Icon wrapper over lucide-react.
 */
export type AmpIconSize = "xs" | "sm" | "md" | "lg";

const AMP_ICON_SPEC: Record<AmpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.7 },
  lg: { px: 22, stroke: 1.6 },
};

export function AmpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AmpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = AMP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Optical CD/Reel Buffering Spinner (honors prefers-reduced-motion).
 */
export function AmpLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`amp-mono inline-flex items-center gap-2 text-xs text-[var(--amp-phosphor-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`amp-disc-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2.2"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Bitrate / Hardware LED Badge.
 */
export function AmpLedBadge({
  tone = "metal",
  pulse = false,
  children,
  className = "",
}: {
  tone?: "phosphor" | "amber" | "clip" | "metal" | "lcd";
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<string, React.CSSProperties> = {
    phosphor: {
      backgroundColor: "var(--amp-phosphor-soft)",
      borderColor: "var(--amp-phosphor-text)",
      color: "var(--amp-phosphor-text)",
    },
    amber: {
      backgroundColor: "var(--amp-amber-soft)",
      borderColor: "var(--amp-amber-text)",
      color: "var(--amp-amber-text)",
    },
    clip: {
      backgroundColor: "var(--amp-clip-soft)",
      borderColor: "var(--amp-clip-text)",
      color: "var(--amp-clip-text)",
    },
    metal: {
      backgroundColor: "var(--amp-bg-elevated)",
      borderColor: "var(--amp-border-strong)",
      color: "var(--amp-ink-secondary)",
      boxShadow: "var(--amp-shadow-bevel)",
    },
    lcd: {
      backgroundColor: "var(--amp-lcd-bg)",
      borderColor: "var(--amp-lcd-border)",
      color: "var(--amp-lcd-ink)",
      boxShadow: "var(--amp-shadow-recessed)",
    },
  };

  const dotColor =
    tone === "amber"
      ? "var(--amp-amber)"
      : tone === "clip"
        ? "var(--amp-clip)"
        : "var(--amp-phosphor)";

  return (
    <span
      style={styles[tone]}
      className={`amp-mono inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      {tone === "phosphor" || tone === "amber" || tone === "clip" || tone === "lcd" ? (
        <span
          style={{ backgroundColor: dotColor }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "amp-led-blink" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Brushed Titanium / Silver Aluminum Rackmount Module Enclosure.
 */
export function AmpRackChassis({
  title,
  unitCode = "SD-29",
  active = true,
  rightSlot,
  children,
  className = "",
}: {
  title: string;
  unitCode?: string;
  active?: boolean;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`amp-chassis min-w-0 overflow-hidden ${className}`}>
      <div className="amp-titlebar flex items-center gap-2.5 px-3 py-1.5">
        <span
          style={{
            backgroundColor: active ? "var(--amp-phosphor)" : "var(--amp-ink-muted)",
            boxShadow: active ? "var(--amp-phosphor-glow)" : "none",
          }}
          className="h-2 w-2 shrink-0 rounded-full"
          aria-hidden="true"
        />
        <span className="amp-display shrink-0 text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--amp-ink)]">
          {title}
        </span>
        <div
          className="amp-titlebar-grooves hidden h-2.5 min-w-6 flex-1 sm:block"
          aria-hidden="true"
        />
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {rightSlot}
          <span className="amp-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--amp-ink-muted)]">
            {unitCode}
          </span>
        </div>
      </div>
      <div className="min-w-0 p-3.5 sm:p-4">{children}</div>
    </section>
  );
}

/**
 * Recessed Black Smoked-Glass LCD Window (#060906).
 */
export function AmpLcdPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`amp-lcd min-w-0 overflow-hidden p-3 ${className}`}>{children}</div>;
}

/**
 * Segmented Phosphor Green -> Peak Amber -> Clip Red Spectrum Analyzer.
 */
export function AmpSpectrumBars({
  levels = [42, 68, 86, 60, 92, 78, 54, 72, 88, 64, 48, 76, 82, 58, 44, 62],
  playing = true,
  segments = 10,
  heightClass = "h-16",
  className = "",
}: {
  levels?: number[];
  playing?: boolean;
  segments?: number;
  heightClass?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={playing ? "Active phosphor spectrum analyzer" : "Paused spectrum analyzer"}
      className={`flex w-full items-end gap-[3px] ${heightClass} ${className}`}
    >
      {levels.map((lvl, idx) => {
        const clamped = Math.max(8, Math.min(100, lvl));
        const activeCount = playing
          ? Math.max(1, Math.round((clamped / 100) * segments))
          : Math.max(1, Math.round((clamped / 100) * 2));
        const peakIdx = Math.min(segments - 1, activeCount);

        return (
          <div key={idx} className="flex h-full min-w-0 flex-1 flex-col-reverse gap-[2px]">
            {Array.from({ length: segments }).map((_, seg) => {
              const isLit = seg < activeCount;
              const isPeakCap = playing && seg === peakIdx && activeCount >= 4;
              let color = "rgba(0, 230, 118, 0.11)";
              if (isLit) {
                if (seg >= segments - 1) {
                  color = "var(--amp-clip)";
                } else if (seg >= segments - 3) {
                  color = "var(--amp-amber)";
                } else {
                  color = "var(--amp-phosphor)";
                }
              } else if (isPeakCap) {
                color = "var(--amp-amber)";
              }

              return (
                <div
                  key={seg}
                  style={{
                    backgroundColor: color,
                    boxShadow: isLit && seg >= segments - 3 ? "none" : undefined,
                  }}
                  className="min-h-[2px] flex-1 rounded-[0.5px] transition-colors duration-150"
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Tactile Beveled Hardware Transport / Action Button (with loading, disabled, active, focus-visible).
 */
export interface AmpTransportButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "metal" | "phosphor" | "amber" | "danger";
  size?: "xs" | "sm" | "md";
  active?: boolean;
  loading?: boolean;
}

export function AmpTransportButton({
  variant = "metal",
  size = "md",
  active = false,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: AmpTransportButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  const sizeClass =
    size === "xs"
      ? "h-7 px-2 text-[11px] gap-1"
      : size === "sm"
        ? "h-8 px-3 text-xs gap-1.5"
        : "h-9 px-3.5 text-xs gap-2";

  const customStyle =
    variant === "phosphor"
      ? {
          backgroundImage: "none",
          backgroundColor: "var(--amp-phosphor-fill)",
          borderColor: "var(--amp-phosphor-fill)",
          color: "var(--amp-on-phosphor)",
          boxShadow: "var(--amp-shadow-bevel)",
        }
      : variant === "amber"
        ? {
            backgroundImage: "none",
            backgroundColor: "var(--amp-amber-fill)",
            borderColor: "var(--amp-amber-fill)",
            color: "var(--amp-on-amber)",
            boxShadow: "var(--amp-shadow-bevel)",
          }
        : variant === "danger"
          ? {
              backgroundImage: "none",
              backgroundColor: "var(--amp-clip-fill)",
              borderColor: "var(--amp-clip-fill)",
              color: "var(--amp-on-clip)",
              boxShadow: "var(--amp-shadow-bevel)",
            }
          : active
            ? {
                borderColor: "var(--amp-phosphor-text)",
                color: "var(--amp-phosphor-text)",
                boxShadow: "var(--amp-shadow-recessed)",
              }
            : undefined;

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-pressed={active || undefined}
      style={customStyle}
      className={[
        "amp-key amp-mono inline-flex cursor-pointer items-center justify-center font-semibold tracking-[0.06em] uppercase select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amp-phosphor)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <AmpLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Recessed Hardware Input with full accessible error state (aria-invalid & role="alert").
 */
export interface AmpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function AmpInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: AmpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="amp-mono mb-1.5 block text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--amp-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--amp-bg-well)",
          borderColor: error ? "var(--amp-clip)" : "var(--amp-border-strong)",
          color: "var(--amp-ink)",
          boxShadow: "var(--amp-shadow-recessed)",
          borderRadius: "var(--amp-radius-key)",
        }}
        className={[
          "amp-transition h-9 w-full border px-3 text-sm placeholder:text-[var(--amp-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amp-phosphor)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "amp-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--amp-clip-text)]"
        >
          <AmpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--amp-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Physical Illuminated LED Rocker Switch.
 */
export function AmpToggle({
  checked,
  onChange,
  label,
  description,
  tone = "phosphor",
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  tone?: "phosphor" | "amber";
  disabled?: boolean;
}) {
  const activeColor = tone === "amber" ? "var(--amp-amber)" : "var(--amp-phosphor)";
  const activeGlow = tone === "amber" ? "var(--amp-amber-glow)" : "var(--amp-phosphor-glow)";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: "var(--amp-bg-elevated)",
        borderColor: checked ? "var(--amp-border-strong)" : "var(--amp-border)",
        boxShadow: "var(--amp-shadow-bevel)",
      }}
      className={[
        "amp-transition flex w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] border px-3 py-2.5 text-left",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amp-phosphor)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
      ].join(" ")}
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--amp-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11px] text-[var(--amp-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <div
        style={{
          backgroundColor: "var(--amp-bg-well)",
          borderColor: "var(--amp-border-strong)",
          boxShadow: "var(--amp-shadow-recessed)",
        }}
        className="flex h-6 w-12 shrink-0 items-center justify-between rounded-[2px] border px-1.5"
      >
        <span
          style={{
            backgroundColor: checked ? activeColor : "var(--amp-border)",
            boxShadow: checked ? activeGlow : "none",
          }}
          className="h-2.5 w-2.5 rounded-full transition-all duration-150"
        />
        <span className="amp-mono text-[9px] font-bold text-[var(--amp-ink-muted)]">
          {checked ? "ON" : "OFF"}
        </span>
      </div>
    </button>
  );
}

/**
 * Vertical Metallic 10-Band Equalizer Fader Slider (-12dB to +12dB).
 */
export function AmpEqFader({
  band,
  value,
  onChange,
  accent = false,
}: {
  band: string;
  value: number;
  onChange: (next: number) => void;
  accent?: boolean;
}) {
  const clamped = Math.max(-12, Math.min(12, value));
  const pct = ((clamped + 12) / 24) * 100;

  return (
    <div className="flex min-w-[34px] flex-col items-center gap-1.5 select-none">
      <span
        className="amp-mono text-[9px] font-semibold"
        style={{
          color:
            clamped > 6
              ? "var(--amp-amber-text)"
              : clamped !== 0
                ? "var(--amp-phosphor-text)"
                : "var(--amp-ink-muted)",
        }}
      >
        {clamped > 0 ? `+${clamped}` : clamped}
      </span>

      <div className="relative flex h-24 w-6 items-center justify-center">
        {/* Recessed Fader Slot */}
        <div
          style={{
            backgroundColor: "var(--amp-fader-track)",
            borderColor: "var(--amp-border-strong)",
            boxShadow: "var(--amp-shadow-recessed)",
          }}
          className="relative h-full w-2 overflow-hidden rounded-[1px] border"
        >
          {/* Center 0dB Hairline */}
          <div
            style={{ backgroundColor: "var(--amp-border-strong)" }}
            className="absolute top-1/2 right-0 left-0 h-[1px]"
          />
          {/* Illuminated Phosphor/Amber Fill from Center */}
          <div
            style={{
              backgroundColor: accent ? "var(--amp-amber)" : "var(--amp-phosphor)",
              bottom: clamped >= 0 ? "50%" : `${pct}%`,
              height: `${Math.abs(clamped / 24) * 100}%`,
            }}
            className="absolute right-0 left-0 opacity-85"
          />
        </div>

        {/* Metallic Thumb Cap */}
        <div
          style={{
            bottom: `calc(${pct}% - 7px)`,
            backgroundImage: "var(--amp-fader-thumb)",
            borderColor: "var(--amp-border-strong)",
            boxShadow: "var(--amp-shadow-bevel)",
          }}
          className="pointer-events-none absolute right-0.5 left-0.5 flex h-3.5 items-center justify-center rounded-[1px] border"
        >
          <span
            style={{ backgroundColor: accent ? "var(--amp-amber)" : "var(--amp-phosphor)" }}
            className="h-[2px] w-3"
          />
        </div>

        {/* Accessible Native Range Input Rotated Vertically */}
        <input
          type="range"
          min={-12}
          max={12}
          step={1}
          value={clamped}
          aria-label={`${band} EQ gain ${clamped} dB`}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            transform: "rotate(-90deg)",
          }}
          className="absolute h-6 w-24 cursor-pointer opacity-0 focus-visible:opacity-100"
        />
      </div>

      <span className="amp-mono text-[9px] font-bold tracking-[0.04em] text-[var(--amp-ink-muted)]">
        {band}
      </span>
    </div>
  );
}

/**
 * Beveled Rack Selector Tab Bar.
 */
export function AmpRackTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--amp-bg-well)",
        borderColor: "var(--amp-border)",
        boxShadow: "var(--amp-shadow-recessed)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-[2px] border p-1"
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
            style={
              active
                ? {
                    backgroundColor: "var(--amp-lcd-bg)",
                    borderColor: "var(--amp-phosphor)",
                    color: "var(--amp-lcd-ink)",
                  }
                : {
                    backgroundColor: "transparent",
                    borderColor: "transparent",
                    color: "var(--amp-ink-muted)",
                  }
            }
            className={[
              "amp-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amp-phosphor)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="opacity-75">[{item.count}]</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Bilingual Primitives Showcase Lab (Default Export)
 * ========================================================================== */
export default function WinampHiFiPrimitivesDemo({ locale = "zh" }: { locale?: AmpLocale }) {
  const isZh = locale === "zh";
  const [playing, setPlaying] = React.useState(true);
  const [buffering, setBuffering] = React.useState(false);
  const [presetKey, setPresetKey] = React.useState<string>("rock");
  const [eqValues, setEqValues] = React.useState<number[]>([...AMP_EQ_PRESETS.rock.values]);
  const [preamp, setPreamp] = React.useState<number>(AMP_EQ_PRESETS.rock.preamp);
  const [crossfade, setCrossfade] = React.useState(true);
  const [loudness, setLoudness] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"deck" | "eq" | "dsp">("deck");
  const [relayUrl, setRelayUrl] = React.useState("shout://bad-host");
  const [detentOpen, setDetentOpen] = React.useState(false);
  const [detentRun, setDetentRun] = React.useState(0);

  const hasUrlError = !relayUrl.startsWith("https://");

  const spectrumLevels = React.useMemo(
    () =>
      eqValues.flatMap((v, idx) => {
        const base = 50 + v * 3.5;
        return [
          Math.max(18, Math.min(98, Math.round(base + (idx % 2 === 0 ? 12 : -6)))),
          Math.max(16, Math.min(96, Math.round(base + (idx % 3 === 0 ? -8 : 10)))),
        ];
      }),
    [eqValues]
  );

  const applyPreset = (key: string) => {
    setPresetKey(key);
    setEqValues([...AMP_EQ_PRESETS[key].values]);
    setPreamp(AMP_EQ_PRESETS[key].preamp);
  };

  const ICON_GRID = [
    { icon: Play, name: "Play" },
    { icon: Pause, name: "Pause" },
    { icon: Square, name: "Stop" },
    { icon: Rewind, name: "Prev" },
    { icon: FastForward, name: "Next" },
    { icon: Sliders, name: "EQ" },
    { icon: AudioLines, name: "Spectrum" },
    { icon: ListMusic, name: "Playlist" },
    { icon: Radio, name: "Shoutcast" },
    { icon: Headphones, name: "DAC Out" },
    { icon: Speaker, name: "Monitor" },
    { icon: Volume2, name: "Gain" },
    { icon: Shuffle, name: "Shuffle" },
    { icon: Repeat, name: "Loop" },
    { icon: Disc3, name: "Lossless" },
    { icon: Activity, name: "Peak VU" },
  ];

  const MOTION_TRACKS = [
    {
      id: "click",
      code: "--amp-dur-click",
      label: isZh ? "微动播放键段落压感" : "Micro-Switch Transport Click",
      spec: "90ms · cubic-bezier(0.2, 0.9, 0.3, 1)",
      ms: 90,
      color: "var(--amp-phosphor)",
    },
    {
      id: "latch",
      code: "--amp-dur-latch",
      label: isZh ? "机架模块切换与 EQ 预设" : "Rack Tab & EQ Preset Latch",
      spec: "180ms · cubic-bezier(0.2, 0.9, 0.3, 1)",
      ms: 180,
      color: "var(--amp-amber)",
    },
    {
      id: "decay",
      code: "--amp-dur-decay",
      label: isZh ? "峰值保持灯缓落回归" : "VU Peak-Hold Decay",
      spec: "320ms · cubic-bezier(0.2, 0.9, 0.3, 1)",
      ms: 320,
      color: "var(--amp-clip)",
    },
  ];

  return (
    <div className="amp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--amp-border-strong)] pb-6">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <AmpLedBadge tone="lcd" pulse>
                SONICDECK 2.9 · LAB
              </AmpLedBadge>
              <AmpLedBadge tone="amber">320 KBPS · 44 KHZ</AmpLedBadge>
            </div>
            <h1 className="amp-display text-2xl font-bold uppercase sm:text-4xl">
              {isZh ? "Winamp 音响机架原语实验室" : "Winamp Hi-Fi Deck Primitives Lab"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--amp-ink-secondary)]">
              {isZh
                ? "拉丝钛金/银铝双面机架、下沉式黑底荧光频谱屏、斜切物理播放键 7 态边界与 10 段金属 EQ 推子组。"
                : "Brushed titanium & silver-aluminum faceplates, recessed phosphor spectrum LCDs, 7-state beveled keys, and 10-band metallic EQ faders."}
            </p>
          </div>
          <AmpChassisMark className="h-10 w-10 shrink-0 text-[var(--amp-ink)]" />
        </header>

        {/* SECTION 01: Recessed LCD Spectrum & Transport */}
        <AmpRackChassis
          title={isZh ? "01 · 主播放机架与荧光频谱屏" : "01 · MAIN DECK & PHOSPHOR LCD"}
          unitCode="AMP-01"
          active={playing}
          rightSlot={
            <AmpLedBadge tone={playing ? "phosphor" : "metal"} pulse={playing}>
              {playing ? (isZh ? "播放中" : "PLAYING") : isZh ? "已暂停" : "PAUSED"}
            </AmpLedBadge>
          }
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <AmpLcdPanel>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span
                      style={{ textShadow: "var(--amp-phosphor-glow)" }}
                      className="amp-mono text-3xl font-bold tracking-[0.08em] text-[var(--amp-lcd-ink)]"
                    >
                      02:48
                    </span>
                    <span className="amp-mono text-[11px] text-[var(--amp-lcd-ink-soft)]">
                      01. MIDNIGHT CHROME — SONICDECK TEST TONE
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="rounded-[2px] border border-[var(--amp-lcd-border)] bg-[#0f2417] px-1.5 py-0.5 font-bold text-[var(--amp-lcd-ink)]">
                      320 KBPS
                    </span>
                    <span className="rounded-[2px] border border-[#3a2a0a] bg-[#261a05] px-1.5 py-0.5 font-bold text-[var(--amp-amber)]">
                      44 KHZ · STEREO
                    </span>
                  </div>
                </div>
                <AmpSpectrumBars levels={spectrumLevels} playing={playing} heightClass="h-20" />
              </AmpLcdPanel>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
              <div className="flex flex-wrap gap-1.5">
                <AmpTransportButton size="sm" aria-label="Previous">
                  ◀◀
                </AmpTransportButton>
                <AmpTransportButton
                  size="sm"
                  variant={playing ? "phosphor" : "metal"}
                  active={playing}
                  onClick={() => setPlaying(true)}
                  aria-label="Play"
                >
                  ▶
                </AmpTransportButton>
                <AmpTransportButton
                  size="sm"
                  active={!playing}
                  onClick={() => setPlaying(false)}
                  aria-label="Pause"
                >
                  ⏸
                </AmpTransportButton>
                <AmpTransportButton size="sm" onClick={() => setPlaying(false)} aria-label="Stop">
                  ■
                </AmpTransportButton>
                <AmpTransportButton size="sm" aria-label="Next">
                  ▶▶
                </AmpTransportButton>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <AmpToggle
                  checked={crossfade}
                  onChange={setCrossfade}
                  label={isZh ? "无缝交叉淡入淡出 (3.0s)" : "Gapless Crossfade (3.0s)"}
                  description={
                    isZh ? "切歌时保持母带电平平稳过渡" : "Smooth RMS overlap between tracks"
                  }
                />
                <AmpToggle
                  checked={loudness}
                  onChange={setLoudness}
                  tone="amber"
                  label={isZh ? "模拟胆机响度补偿" : "Analog Tube Loudness"}
                  description={
                    isZh ? "低音量监听时增强低频与空气感" : "Low-volume Fletcher-Munson contour"
                  }
                />
              </div>
            </div>
          </div>
        </AmpRackChassis>

        {/* SECTION 02: 7-State Hardware Control Boundaries */}
        <AmpRackChassis
          title={isZh ? "02 · 7 态交互边界与校验" : "02 · 7-STATE HARDWARE BOUNDARIES"}
          unitCode="AMP-02"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <AmpTransportButton variant="metal">
                  {isZh ? "默认金属键" : "Metal Default"}
                </AmpTransportButton>
                <AmpTransportButton variant="phosphor">
                  {isZh ? "荧光确认" : "Phosphor CTA"}
                </AmpTransportButton>
                <AmpTransportButton variant="amber">
                  {isZh ? "峰值校准" : "Amber Peak"}
                </AmpTransportButton>
                <AmpTransportButton variant="danger">
                  {isZh ? "过载静音" : "Clip Mute"}
                </AmpTransportButton>
                <AmpTransportButton
                  variant="metal"
                  loading={buffering}
                  onClick={() => setBuffering((v) => !v)}
                >
                  {buffering
                    ? isZh
                      ? "缓冲中..."
                      : "Buffering..."
                    : isZh
                      ? "触发加载态"
                      : "Toggle Loading"}
                </AmpTransportButton>
                <AmpTransportButton variant="metal" disabled>
                  {isZh ? "锁定禁用" : "Disabled"}
                </AmpTransportButton>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AmpLoader
                  label={isZh ? "正在同步 24-bit 缓冲..." : "Syncing 24-bit DAC buffer..."}
                />
              </div>

              <AmpRackTabs
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: "deck", label: isZh ? "主控面板" : "MAIN DECK", count: 12 },
                  { id: "eq", label: isZh ? "10 段均衡" : "10-BAND EQ", count: 10 },
                  { id: "dsp", label: isZh ? "DSP 插件" : "DSP RACK", count: 4 },
                ]}
              />
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-6">
              <AmpInput
                label={
                  isZh ? "电台串流源地址（带实时报错边界）" : "STREAM RELAY URL (ERROR BOUNDARY)"
                }
                value={relayUrl}
                onChange={(e) => setRelayUrl(e.target.value)}
                mono
                error={
                  hasUrlError
                    ? isZh
                      ? "串流地址必须以 https:// 开头以确保 TLS 无损传输。"
                      : "Relay stream URL must start with https:// for verified TLS transport."
                    : undefined
                }
                hint={
                  isZh
                    ? "输入 https://radio.sonicdeck.fm/hi-fi 消除告警"
                    : "Enter https://radio.sonicdeck.fm/hi-fi to clear alert"
                }
              />
              <AmpInput
                label={isZh ? "硬件序列号（禁用态）" : "DAC SERIAL (DISABLED STATE)"}
                value="SD29-TITANIUM-0079"
                disabled
                mono
                onChange={() => {}}
              />
            </div>
          </div>
        </AmpRackChassis>

        {/* SECTION 03: Interactive 10-Band Metallic EQ Faders */}
        <AmpRackChassis
          title={isZh ? "03 · 10 段金属均衡器推子组" : "03 · 10-BAND METALLIC EQUALIZER"}
          unitCode="EQ-10"
          rightSlot={
            <div className="flex flex-wrap gap-1">
              {Object.entries(AMP_EQ_PRESETS).map(([key, preset]) => (
                <AmpTransportButton
                  key={key}
                  size="xs"
                  active={presetKey === key}
                  onClick={() => applyPreset(key)}
                >
                  {isZh ? preset.label.zh : preset.label.en}
                </AmpTransportButton>
              ))}
            </div>
          }
        >
          <div className="overflow-x-auto pb-1">
            <div className="flex min-w-[460px] items-center justify-between gap-2 px-1">
              <div className="border-r border-[var(--amp-border-strong)] pr-3">
                <AmpEqFader band="PRE" value={preamp} onChange={setPreamp} accent />
              </div>
              <div className="flex flex-1 items-center justify-between gap-1.5">
                {AMP_EQ_BANDS.map((band, idx) => (
                  <AmpEqFader
                    key={band}
                    band={band}
                    value={eqValues[idx]}
                    onChange={(next) => {
                      setPresetKey("custom");
                      setEqValues((prev) => prev.map((v, i) => (i === idx ? next : v)));
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </AmpRackChassis>

        {/* SECTION 04: 1.75px Silkscreen Iconography & Detent Motion */}
        <AmpRackChassis
          title={isZh ? "04 · 1.75px 丝印图标与微动节律" : "04 · 1.75PX SILKSCREEN ICONS & MOTION"}
          unitCode="SPEC-04"
          rightSlot={
            <AmpTransportButton
              size="xs"
              variant="phosphor"
              onClick={() => {
                setDetentOpen((v) => !v);
                setDetentRun((r) => r + 1);
              }}
            >
              <AmpIcon icon={detentOpen ? RotateCcw : Zap} size="xs" />
              <span>{isZh ? "触发微动测试" : "Test Detent"}</span>
            </AmpTransportButton>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-4 gap-2 sm:grid-cols-8 lg:col-span-7">
              {ICON_GRID.map((item) => (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: "var(--amp-bg-elevated)",
                    borderColor: "var(--amp-border)",
                    boxShadow: "var(--amp-shadow-bevel)",
                  }}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-[2px] border p-2.5 text-center"
                >
                  <AmpIcon icon={item.icon} size="md" className="text-[var(--amp-ink)]" />
                  <span className="amp-mono text-[9px] text-[var(--amp-ink-muted)]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-5">
              {MOTION_TRACKS.map((track) => (
                <div
                  key={`${track.id}-${detentRun}`}
                  style={{
                    backgroundColor: "var(--amp-bg-elevated)",
                    borderColor: "var(--amp-border)",
                  }}
                  className="rounded-[2px] border p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="amp-mono text-[11px] font-semibold text-[var(--amp-phosphor-text)]">
                      {track.code}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--amp-ink)]">
                      {track.label}
                    </span>
                  </div>
                  <div className="amp-mono mb-2 text-[10px] text-[var(--amp-ink-muted)]">
                    {track.spec}
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--amp-lcd-bg)",
                      borderColor: "var(--amp-lcd-border)",
                    }}
                    className="h-3 w-full overflow-hidden rounded-[1px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.color,
                        width: detentOpen ? "88%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.ms}ms`,
                        transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AmpRackChassis>
      </div>
    </div>
  );
}
