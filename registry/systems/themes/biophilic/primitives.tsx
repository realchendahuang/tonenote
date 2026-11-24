import {
  AlertCircle,
  Check,
  CloudSun,
  Compass,
  Droplets,
  Feather,
  Flower2,
  Leaf,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sprout,
  Sun,
  TreePine,
  Wind,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
export type BioTone = "linen" | "oat" | "sage" | "terracotta" | "ochre" | "dew";
export type BioShape = "pebble" | "leaf" | "stone";

/**
 * Clean-room organic twin-leaf emblem with botanical stem veins.
 */
export function BioBrandLeaf({ className = "h-8 w-8" }: { className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient
          id={`bio-leaf-a-${uid}`}
          x1="6"
          y1="6"
          x2="34"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--bio-sage)" />
          <stop offset="100%" stopColor="var(--bio-sage-deep)" />
        </linearGradient>
        <linearGradient
          id={`bio-leaf-b-${uid}`}
          x1="12"
          y1="10"
          x2="35"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--bio-terracotta)" />
          <stop offset="100%" stopColor="var(--bio-terracotta-deep)" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="14"
        fill="var(--bio-sage-soft)"
        stroke="var(--bio-border-strong)"
        strokeWidth="1"
      />
      <path
        d="M11 28C11 18.2 18.2 11 28.5 11C28.5 21.3 21.3 28 11 28Z"
        fill={`url(#bio-leaf-a-${uid})`}
      />
      <path
        d="M11 28C16.2 22.8 21.2 18.2 26.2 13.5"
        stroke="var(--bio-on-sage)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="27.5" cy="26.5" r="4.2" fill={`url(#bio-leaf-b-${uid})`} opacity="0.92" />
    </svg>
  );
}

/**
 * Delicate concentric botanical topographic & tree-ring SVG contour overlay.
 */
export function BioContourRings({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M42 128C32 82 78 34 148 36C218 38 282 72 276 124C270 176 206 196 138 188C78 181 50 166 42 128Z"
        stroke="var(--bio-contour)"
        strokeWidth="1.1"
      />
      <path
        d="M68 124C61 90 98 56 150 58C204 60 250 86 244 124C238 162 190 174 140 168C94 162 74 150 68 124Z"
        stroke="var(--bio-contour)"
        strokeWidth="1"
      />
      <path
        d="M98 120C93 98 118 78 152 80C188 82 216 98 212 122C208 146 178 154 146 150C116 146 102 138 98 120Z"
        stroke="var(--bio-contour)"
        strokeWidth="0.9"
        strokeDasharray="4 4"
      />
      <path
        d="M126 118C124 106 138 96 156 98C174 100 186 108 184 120C182 132 166 136 150 134C135 132 128 127 126 118Z"
        stroke="var(--bio-contour)"
        strokeWidth="0.85"
      />
    </svg>
  );
}

/**
 * Calm 1.65px botanical icon wrapper over lucide-react.
 */
export type BioIconSize = "xs" | "sm" | "md" | "lg";

const BIO_ICON_SPECS: Record<BioIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 20, stroke: 1.6 },
  lg: { px: 24, stroke: 1.55 },
};

export function BioIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BioIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BIO_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room minimalist botanical herbarium SVG sprigs.
 */
export type BioSprigKind = "eucalyptus" | "fern" | "olive" | "seed" | "droplet" | "sun";

export function BioLeafSprig({
  kind,
  className = "h-12 w-12",
}: {
  kind: BioSprigKind;
  className?: string;
}) {
  const bgMap: Record<BioSprigKind, string> = {
    eucalyptus: "var(--bio-sage-soft)",
    fern: "var(--bio-dew-soft)",
    olive: "var(--bio-ochre-soft)",
    seed: "var(--bio-terracotta-soft)",
    droplet: "var(--bio-dew-soft)",
    sun: "var(--bio-ochre-soft)",
  };
  const inkMap: Record<BioSprigKind, string> = {
    eucalyptus: "var(--bio-sage-ink)",
    fern: "var(--bio-dew-ink)",
    olive: "var(--bio-ochre-ink)",
    seed: "var(--bio-terracotta-ink)",
    droplet: "var(--bio-dew-ink)",
    sun: "var(--bio-ochre-ink)",
  };

  const bg = bgMap[kind];
  const ink = inkMap[kind];

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 22C8 11.5 14 7 25 7C35 7 41 12.5 41 24C41 35 34.5 41 23 41C12.5 41 8 33.5 8 22Z"
        fill={bg}
        stroke="var(--bio-border)"
        strokeWidth="1"
      />
      {kind === "eucalyptus" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 35V14" />
          <ellipse
            cx="18.5"
            cy="26"
            rx="4.2"
            ry="3.2"
            transform="rotate(-24 18.5 26)"
            fill={ink}
            fillOpacity="0.16"
          />
          <ellipse
            cx="29.5"
            cy="23"
            rx="4.2"
            ry="3.2"
            transform="rotate(22 29.5 23)"
            fill={ink}
            fillOpacity="0.16"
          />
          <ellipse
            cx="19.5"
            cy="17.5"
            rx="3.5"
            ry="2.6"
            transform="rotate(-18 19.5 17.5)"
            fill={ink}
            fillOpacity="0.16"
          />
          <circle cx="24" cy="12.5" r="2.2" fill={ink} fillOpacity="0.24" />
        </g>
      ) : null}
      {kind === "fern" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 35C18 26 23 19 32 13" />
          <path d="M19 29L14 25M22 24L17 20M26 19L22 15.5" />
          <path d="M20.5 28.5L26 30M23.5 23.5L29 25M27.5 18.5L32.5 20" />
        </g>
      ) : null}
      {kind === "olive" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 33C20 27 25 22 34 15" />
          <path d="M21 26C17 22 17 17 22 16C25 19 24 23 21 26Z" fill={ink} fillOpacity="0.18" />
          <path d="M27 21C31 20 35 22 34 27C30 27 27 25 27 21Z" fill={ink} fillOpacity="0.18" />
          <circle cx="23.5" cy="29.5" r="2.8" fill={ink} fillOpacity="0.28" />
        </g>
      ) : null}
      {kind === "seed" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 34C18 30 16 23 24 13C32 23 30 30 24 34Z" fill={ink} fillOpacity="0.16" />
          <path d="M24 34V18" />
          <path d="M24 26L20.5 23M24 22.5L27.5 19.5" />
        </g>
      ) : null}
      {kind === "droplet" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M24 13C24 13 15.5 22.2 15.5 27.6C15.5 32.3 19.3 35.8 24 35.8C28.7 35.8 32.5 32.3 32.5 27.6C32.5 22.2 24 13 24 13Z"
            fill={ink}
            fillOpacity="0.18"
          />
          <path d="M20.5 28C20.5 30 21.8 31.6 23.8 32" />
        </g>
      ) : null}
      {kind === "sun" ? (
        <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="24" r="6" fill={ink} fillOpacity="0.18" />
          <path d="M24 12.5V15M24 33V35.5M12.5 24H15M33 24H35.5M16 16L17.8 17.8M30.2 30.2L32 32M32 16L30.2 17.8M17.8 30.2L16 32" />
        </g>
      ) : null}
    </svg>
  );
}

const SHAPE_RADIUS: Record<BioShape, string> = {
  pebble: "var(--bio-radius-pebble)",
  leaf: "var(--bio-radius-leaf)",
  stone: "var(--bio-radius-stone)",
};

const CARD_TONE_STYLE: Record<BioTone, React.CSSProperties> = {
  linen: {
    backgroundColor: "var(--bio-surface)",
    borderColor: "var(--bio-border)",
    boxShadow: "var(--bio-shadow-soft)",
  },
  oat: {
    backgroundColor: "var(--bio-surface-alt)",
    borderColor: "var(--bio-border)",
  },
  sage: {
    backgroundColor: "var(--bio-sage-soft)",
    borderColor: "var(--bio-border)",
  },
  terracotta: {
    backgroundColor: "var(--bio-terracotta-soft)",
    borderColor: "var(--bio-border)",
  },
  ochre: {
    backgroundColor: "var(--bio-ochre-soft)",
    borderColor: "var(--bio-border)",
  },
  dew: {
    backgroundColor: "var(--bio-dew-soft)",
    borderColor: "var(--bio-border)",
  },
};

/**
 * Asymmetric organic pebble / leaf container card.
 */
export function BioCard({
  tone = "linen",
  shape = "pebble",
  className = "",
  style,
  children,
}: {
  tone?: BioTone;
  shape?: BioShape;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        borderRadius: SHAPE_RADIUS[shape],
        ...CARD_TONE_STYLE[tone],
        ...style,
      }}
      className={`border ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Organic botanical button with WCAG AA+ polarity-locked ink contrast and calm loading state.
 */
export interface BioButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "sage" | "terracotta" | "linen" | "oat";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const BUTTON_TONE_STYLE: Record<NonNullable<BioButtonProps["tone"]>, React.CSSProperties> = {
  sage: {
    backgroundColor: "var(--bio-sage)",
    color: "var(--bio-on-sage)",
    borderColor: "transparent",
  },
  terracotta: {
    backgroundColor: "var(--bio-terracotta)",
    color: "var(--bio-on-terracotta)",
    borderColor: "transparent",
  },
  linen: {
    backgroundColor: "var(--bio-surface)",
    color: "var(--bio-ink)",
    borderColor: "var(--bio-border-strong)",
  },
  oat: {
    backgroundColor: "var(--bio-surface-alt)",
    color: "var(--bio-ink)",
    borderColor: "var(--bio-border)",
  },
};

export function BioButton({
  tone = "sage",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...props
}: BioButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs"
      : size === "lg"
        ? "min-h-[48px] px-6 py-2.5 text-sm"
        : "min-h-[42px] px-5 py-2 text-sm";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "22px 14px 22px 14px",
        ...BUTTON_TONE_STYLE[tone],
        ...style,
      }}
      className={[
        "bio-interactive inline-flex cursor-pointer select-none items-center justify-center gap-1.5 border font-semibold tracking-[-0.01em]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
        >
          <span
            style={{ borderColor: "currentColor" }}
            className="bio-ripple absolute inset-0 rounded-full border"
          />
          <span style={{ backgroundColor: "currentColor" }} className="h-1.5 w-1.5 rounded-full" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Calm botanical ripple loader & breathing skeleton.
 */
export function BioSpinner({
  label,
  size = "md",
  className = "",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dim = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-10 w-10" : "h-7 w-7";
  const core = size === "sm" ? "h-2 w-2" : size === "lg" ? "h-3.5 w-3.5" : "h-2.5 w-2.5";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2.5 text-xs font-medium text-[var(--bio-ink-secondary)] ${className}`}
    >
      <span className={`relative inline-flex shrink-0 items-center justify-center ${dim}`}>
        <span
          aria-hidden="true"
          style={{ borderColor: "var(--bio-sage)" }}
          className="bio-ripple absolute inset-0 rounded-full border-2"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--bio-sage-soft)", borderColor: "var(--bio-border)" }}
          className="bio-breathe-idle absolute inset-1 rounded-full border"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--bio-sage)" }}
          className={`relative rounded-full ${core}`}
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Calm unbleached-linen input field with focus-visible ring and terracotta validation alert.
 */
export interface BioInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function BioInput({
  label,
  hint,
  error,
  icon,
  id,
  className = "",
  ...props
}: BioInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bio-ink-secondary)]"
        >
          {icon}
          <span>{label}</span>
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--bio-terracotta)" : "var(--bio-border-strong)",
          backgroundColor: error ? "var(--bio-terracotta-soft)" : "var(--bio-surface-alt)",
        }}
        className={[
          "w-full rounded-2xl border px-3.5 py-2.5 text-sm text-[var(--bio-ink)] placeholder:text-[var(--bio-ink-muted)] transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-semibold text-[var(--bio-terracotta-ink)]"
        >
          <BioIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--bio-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Calm organic tag pill with guaranteed icon+text inline-flex alignment.
 */
export function BioBadge({
  tone = "sage",
  className = "",
  children,
}: {
  tone?: BioTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<BioTone, React.CSSProperties> = {
    linen: {
      backgroundColor: "var(--bio-surface)",
      color: "var(--bio-ink)",
      borderColor: "var(--bio-border)",
    },
    oat: {
      backgroundColor: "var(--bio-surface-alt)",
      color: "var(--bio-ink-secondary)",
      borderColor: "var(--bio-border)",
    },
    sage: {
      backgroundColor: "var(--bio-sage-soft)",
      color: "var(--bio-sage-ink)",
      borderColor: "var(--bio-border)",
    },
    terracotta: {
      backgroundColor: "var(--bio-terracotta-soft)",
      color: "var(--bio-terracotta-ink)",
      borderColor: "var(--bio-border)",
    },
    ochre: {
      backgroundColor: "var(--bio-ochre-soft)",
      color: "var(--bio-ochre-ink)",
      borderColor: "var(--bio-border)",
    },
    dew: {
      backgroundColor: "var(--bio-dew-soft)",
      color: "var(--bio-dew-ink)",
      borderColor: "var(--bio-border)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--bio-radius-pill)", ...styles[tone] }}
      className={`inline-flex items-center gap-1.5 border px-3 py-1 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Calm river-stone toggle switch for mindful settings.
 */
export function BioToggle({
  checked,
  onChange,
  label,
  description,
  tone = "sage",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  tone?: "sage" | "terracotta";
}) {
  const activeBg = tone === "terracotta" ? "var(--bio-terracotta)" : "var(--bio-sage)";
  const knobCheckColor = tone === "terracotta" ? "var(--bio-terracotta)" : "var(--bio-sage)";

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-[var(--bio-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--bio-ink-muted)]">
            {description}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? activeBg : "var(--bio-surface-alt)",
          borderColor: checked ? "transparent" : "var(--bio-border-strong)",
        }}
        className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]"
      >
        <span
          style={{
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform 340ms var(--bio-ease-settle)",
            backgroundColor: "var(--bio-surface)",
          }}
          className="flex h-5.5 w-5.5 items-center justify-center rounded-full shadow-sm"
        >
          {checked ? <Check size={11} strokeWidth={2.6} style={{ color: knobCheckColor }} /> : null}
        </span>
      </button>
    </div>
  );
}

type BreathPresetKey = "478" | "444" | "55";
type BreathPhase = "inhale" | "hold" | "exhale";

const BREATH_PRESETS: Record<
  BreathPresetKey,
  {
    code: string;
    labelZh: string;
    labelEn: string;
    inhale: number;
    hold: number;
    exhale: number;
  }
> = {
  "478": {
    code: "4-7-8",
    labelZh: "4-7-8 舒缓深息",
    labelEn: "4-7-8 Calm",
    inhale: 4,
    hold: 7,
    exhale: 8,
  },
  "444": {
    code: "4-4-4",
    labelZh: "4-4-4 均衡方息",
    labelEn: "4-4-4 Box",
    inhale: 4,
    hold: 4,
    exhale: 4,
  },
  "55": {
    code: "5-0-5",
    labelZh: "5-5 心律共振",
    labelEn: "5-5 Resonance",
    inhale: 5,
    hold: 0,
    exhale: 5,
  },
};

/**
 * Interactive 4-7-8 Guided Breathing Pace Orb with live countdown and contour ripples.
 */
export function BioBreathingOrb({
  locale = "zh",
  compact = false,
}: {
  locale?: Locale;
  compact?: boolean;
}) {
  const isZh = locale === "zh";
  const [presetKey, setPresetKey] = React.useState<BreathPresetKey>("478");
  const [running, setRunning] = React.useState(false);
  const [phase, setPhase] = React.useState<BreathPhase>("inhale");
  const [remaining, setRemaining] = React.useState(BREATH_PRESETS["478"].inhale);
  const [cycles, setCycles] = React.useState(0);

  const preset = BREATH_PRESETS[presetKey];

  const selectPreset = (nextKey: BreathPresetKey) => {
    setPresetKey(nextKey);
    setRunning(false);
    setPhase("inhale");
    setRemaining(BREATH_PRESETS[nextKey].inhale);
  };

  const resetBreath = () => {
    setRunning(false);
    setPhase("inhale");
    setRemaining(preset.inhale);
    setCycles(0);
  };

  React.useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev > 1) return prev - 1;
        // Advance phase
        if (phase === "inhale") {
          if (preset.hold > 0) {
            setPhase("hold");
            return preset.hold;
          }
          setPhase("exhale");
          return preset.exhale;
        }
        if (phase === "hold") {
          setPhase("exhale");
          return preset.exhale;
        }
        setCycles((c) => c + 1);
        setPhase("inhale");
        return preset.inhale;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, phase, preset.inhale, preset.hold, preset.exhale]);

  const phaseLabel =
    phase === "inhale"
      ? isZh
        ? "吸气 · 舒展"
        : "Inhale Slowly"
      : phase === "hold"
        ? isZh
          ? "屏息 · 沉淀"
          : "Hold Gently"
        : isZh
          ? "呼气 · 释放"
          : "Exhale Fully";

  const orbScale = !running ? 0.94 : phase === "inhale" ? 1.12 : phase === "hold" ? 1.12 : 0.84;

  const orbDurationMs = !running
    ? 600
    : phase === "inhale"
      ? preset.inhale * 1000
      : phase === "hold"
        ? 450
        : preset.exhale * 1000;

  return (
    <div className="relative overflow-hidden border border-[var(--bio-border)] bg-[var(--bio-surface)] p-4 sm:p-5 bio-pebble">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <BioContourRings />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 text-center">
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <BioBadge tone="sage">
            <BioIcon icon={Wind} size="xs" />
            {preset.code} {isZh ? "引导呼吸" : "Guided Breath"}
          </BioBadge>
          <span className="font-mono text-xs font-medium text-[var(--bio-ink-muted)] tabular-nums">
            {isZh ? `已完成 ${cycles} 轮` : `${cycles} cycles`}
          </span>
        </div>

        {/* Breathing Pace Orb Stage */}
        <div
          className={`relative flex items-center justify-center ${
            compact ? "h-40 w-40" : "h-48 w-48"
          }`}
        >
          {/* Outer contour halo */}
          <span
            aria-hidden="true"
            style={{
              borderColor: "var(--bio-contour)",
              transform: `scale(${running ? orbScale * 1.1 : 1})`,
              transition: `transform ${orbDurationMs}ms var(--bio-ease-breathe)`,
            }}
            className={`absolute inset-2 rounded-full border border-dashed ${running ? "bio-ripple" : ""}`}
          />
          <span
            aria-hidden="true"
            style={{
              backgroundColor: "var(--bio-orb-glow)",
              transform: `scale(${orbScale * 1.04})`,
              transition: `transform ${orbDurationMs}ms var(--bio-ease-breathe)`,
            }}
            className={`absolute inset-6 rounded-full ${running ? "" : "bio-breathe-idle"}`}
          />

          {/* Core Living Pebble Orb */}
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={
              running
                ? isZh
                  ? "暂停呼吸"
                  : "Pause breathing"
                : isZh
                  ? "开始呼吸"
                  : "Start breathing"
            }
            style={{
              backgroundColor: phase === "hold" ? "var(--bio-terracotta)" : "var(--bio-sage)",
              color: phase === "hold" ? "var(--bio-on-terracotta)" : "var(--bio-on-sage)",
              borderRadius: "54% 46% 52% 48% / 48% 54% 46% 52%",
              transform: `scale(${orbScale})`,
              transition: `transform ${orbDurationMs}ms var(--bio-ease-breathe), background-color 600ms ease`,
              boxShadow: "var(--bio-shadow-float)",
            }}
            className="relative flex h-28 w-28 cursor-pointer flex-col items-center justify-center gap-0.5 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--bio-sage)]"
          >
            <span
              style={{ fontFamily: "var(--bio-font-mono)" }}
              className="text-2xl leading-none font-semibold tabular-nums"
            >
              {remaining}s
            </span>
            <span className="text-[11px] font-semibold tracking-wide opacity-95">
              {running ? phaseLabel : isZh ? "轻触开始" : "Tap to Start"}
            </span>
          </button>
        </div>

        {/* Cadence Preset Selector */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {(Object.keys(BREATH_PRESETS) as BreathPresetKey[]).map((key) => {
            const item = BREATH_PRESETS[key];
            const active = presetKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => selectPreset(key)}
                style={{
                  backgroundColor: active ? "var(--bio-sage-soft)" : "var(--bio-surface-alt)",
                  color: active ? "var(--bio-sage-ink)" : "var(--bio-ink-secondary)",
                  borderColor: active ? "var(--bio-sage)" : "var(--bio-border)",
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
              >
                {isZh ? item.labelZh : item.labelEn}
              </button>
            );
          })}
        </div>

        {/* Start / Pause & Reset */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <BioButton
            size="sm"
            tone={running ? "terracotta" : "sage"}
            onClick={() => setRunning((r) => !r)}
          >
            <BioIcon icon={running ? Pause : Play} size="xs" />
            {running ? (isZh ? "暂停节律" : "Pause Pace") : isZh ? "开始 4-7-8" : "Start Session"}
          </BioButton>
          <BioButton size="sm" tone="oat" onClick={resetBreath}>
            <BioIcon icon={RotateCcw} size="xs" />
            {isZh ? "重置" : "Reset"}
          </BioButton>
        </div>
      </div>
    </div>
  );
}

export default function BiophilicPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Section 1: Organic Radius & Surface Lab
  const [labShape, setLabShape] = React.useState<BioShape>("pebble");
  const [labTone, setLabTone] = React.useState<BioTone>("linen");
  const [showContours, setShowContours] = React.useState(true);
  const [calmToggleA, setCalmToggleA] = React.useState(true);
  const [calmToggleB, setCalmToggleB] = React.useState(false);

  // Section 2: Breathing Motion Race
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceEnd, setRaceEnd] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);

  const shapeMeta: Record<BioShape, { zh: string; en: string; css: string }> = {
    pebble: { zh: "鹅卵石曲面", en: "River Pebble", css: "28px 18px 28px 18px" },
    leaf: { zh: "植物叶片角", en: "Botanical Leaf", css: "32px 12px 32px 12px" },
    stone: { zh: "溪石自然角", en: "Moss Stone", css: "24px 28px 20px 26px" },
  };

  const toneMeta: Record<BioTone, { zh: string; en: string }> = {
    linen: { zh: "温润亚麻", en: "Warm Linen" },
    oat: { zh: "燕麦陶土", en: "Oat Clay" },
    sage: { zh: "鼠尾草雾", en: "Sage Mist" },
    terracotta: { zh: "赤陶浅土", en: "Clay Blush" },
    ochre: { zh: "日光麦穗", en: "Sun Ochre" },
    dew: { zh: "晨露青苔", en: "Morning Dew" },
  };

  const swatches = [
    { name: isZh ? "温润亚麻" : "Warm Linen", hex: "#F6F2EA", swatchBg: "#f6f2ea" },
    { name: isZh ? "燕麦陶土" : "Oat Clay", hex: "#EBE4D6", swatchBg: "#ebe4d6" },
    { name: isZh ? "鼠尾草叶" : "Sage Leaf", hex: "#3F6249", swatchBg: "#3f6249" },
    { name: isZh ? "赤陶暖土" : "Terracotta", hex: "#B85A3A", swatchBg: "#b85a3a" },
    { name: isZh ? "深苔墨色" : "Deep Moss", hex: "#1D2E22", swatchBg: "#1d2e22" },
    { name: isZh ? "林间暮色" : "Forest Dusk", hex: "#121A14", swatchBg: "#121a14" },
  ];

  const iconGrid = [
    {
      icon: Leaf,
      label: isZh ? "叶片" : "Leaf",
      bg: "var(--bio-sage-soft)",
      ink: "var(--bio-sage-ink)",
    },
    {
      icon: Sprout,
      label: isZh ? "萌芽" : "Sprout",
      bg: "var(--bio-dew-soft)",
      ink: "var(--bio-dew-ink)",
    },
    {
      icon: Droplets,
      label: isZh ? "晨露" : "Dew",
      bg: "var(--bio-dew-soft)",
      ink: "var(--bio-dew-ink)",
    },
    {
      icon: Sun,
      label: isZh ? "日照" : "Sun",
      bg: "var(--bio-ochre-soft)",
      ink: "var(--bio-ochre-ink)",
    },
    {
      icon: Wind,
      label: isZh ? "呼吸" : "Breath",
      bg: "var(--bio-sage-soft)",
      ink: "var(--bio-sage-ink)",
    },
    {
      icon: Flower2,
      label: isZh ? "草本" : "Flora",
      bg: "var(--bio-terracotta-soft)",
      ink: "var(--bio-terracotta-ink)",
    },
    {
      icon: Moon,
      label: isZh ? "暮色" : "Dusk",
      bg: "var(--bio-surface-alt)",
      ink: "var(--bio-ink-secondary)",
    },
    {
      icon: TreePine,
      label: isZh ? "林冠" : "Canopy",
      bg: "var(--bio-sage-soft)",
      ink: "var(--bio-sage-ink)",
    },
  ];

  const sprigs: { kind: BioSprigKind; label: string }[] = [
    { kind: "eucalyptus", label: isZh ? "尤加利枝" : "Eucalyptus" },
    { kind: "fern", label: isZh ? "森林蕨叶" : "Forest Fern" },
    { kind: "olive", label: isZh ? "橄榄嫩枝" : "Olive Sprig" },
    { kind: "seed", label: isZh ? "原生种子" : "Wild Seed" },
    { kind: "droplet", label: isZh ? "雨水凝露" : "Rain Dew" },
    { kind: "sun", label: isZh ? "林隙晨光" : "Dawn Sun" },
  ];

  return (
    <div className="bio-canvas min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Intro */}
        <BioCard tone="linen" shape="pebble" className="relative overflow-hidden p-5 sm:p-7">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-72 opacity-65">
            <BioContourRings />
          </div>
          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BioBrandLeaf className="h-9 w-9 shrink-0" />
                  <BioBadge tone="sage">
                    <BioIcon icon={Leaf} size="xs" />
                    TN-THEME-021 · ORGANIC BIOPHILIC
                  </BioBadge>
                </div>
                <h1
                  style={{ fontFamily: "var(--bio-font-display)" }}
                  className="text-2xl font-semibold tracking-[-0.02em] text-[var(--bio-ink)] sm:text-3xl"
                >
                  {isZh
                    ? "有机自然 / 植物疗愈原语工坊"
                    : "Organic Biophilic Primitives & Rhythm Lab"}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--bio-ink-secondary)]">
                  {isZh
                    ? "以温润亚麻纸底、非对称鹅卵石曲面、鼠尾草与赤陶大地色盘，以及 4-7-8 自然呼吸节律，构建可持续且令人平静的数字栖息地。"
                    : "Craft restorative digital sanctuaries with unbleached linen surfaces, asymmetric pebble radii, earth-derived Sage & Terracotta hues, and 4-7-8 breathing calm."}
                </p>
              </div>
              <BioLeafSprig kind="eucalyptus" className="bio-sway h-14 w-14 shrink-0" />
            </div>

            {/* Earth Swatches */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {swatches.map((sw) => (
                <div
                  key={sw.hex}
                  className="bio-oat-surface bio-stone flex min-w-0 items-center gap-2.5 p-2.5"
                >
                  <span
                    style={{ backgroundColor: sw.swatchBg }}
                    className="h-8 w-8 shrink-0 rounded-full border border-[var(--bio-border-strong)]"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--bio-ink)]">
                      {sw.name}
                    </div>
                    <div className="font-mono text-[10px] text-[var(--bio-ink-muted)]">
                      {sw.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BioCard>

        {/* Section 01: Organic Radius & Botanical Surface Lab */}
        <BioCard tone="linen" shape="pebble" className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <BioBadge tone="terracotta">
                <BioIcon icon={Sliders} size="xs" />
                {isZh ? "01 · 有机非对称曲面实验室" : "01 · ORGANIC RADIUS & SURFACE LAB"}
              </BioBadge>
              <h2
                style={{ fontFamily: "var(--bio-font-display)" }}
                className="mt-2 text-xl font-semibold text-[var(--bio-ink)]"
              >
                {isZh
                  ? "鹅卵石圆角、纸面色泽与等高线实验"
                  : "Tune Asymmetric Pebble Geometry & Living Pigments"}
              </h2>
            </div>
            <BioBadge tone="oat">
              <span className="font-mono text-[11px]">{shapeMeta[labShape].css}</span>
            </BioBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Live Organic Specimen */}
            <div className="min-w-0 lg:col-span-6">
              <div className="bio-oat-surface bio-stone flex flex-col items-center justify-center p-5 sm:p-7">
                <BioCard
                  tone={labTone}
                  shape={labShape}
                  className="relative w-full max-w-[300px] overflow-hidden p-5 transition-all duration-300"
                >
                  {showContours ? (
                    <div className="pointer-events-none absolute inset-0 opacity-85">
                      <BioContourRings />
                    </div>
                  ) : null}
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <BioLeafSprig kind="olive" className="h-10 w-10 shrink-0" />
                      <BioBadge tone={labTone === "terracotta" ? "linen" : "terracotta"}>
                        {isZh ? shapeMeta[labShape].zh : shapeMeta[labShape].en}
                      </BioBadge>
                    </div>
                    <div
                      style={{ fontFamily: "var(--bio-font-display)" }}
                      className="text-lg font-semibold text-[var(--bio-ink)]"
                    >
                      {isZh ? "林隙自然容器样本" : "Living Organic Vessel"}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--bio-ink-secondary)]">
                      {isZh
                        ? "对角不对称的圆润曲线柔和引导视线，避免生硬工业切角造成的心理紧绷。"
                        : "Diagonally paired curves echo water-worn stones and botanical petals rather than rigid industrial frames."}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <BioButton size="sm" tone="sage">
                        <BioIcon icon={Sprout} size="xs" />
                        {isZh ? "鼠尾草主钮" : "Sage Action"}
                      </BioButton>
                      <BioButton size="sm" tone="terracotta">
                        <BioIcon icon={Feather} size="xs" />
                        {isZh ? "赤陶辅钮" : "Terracotta"}
                      </BioButton>
                    </div>
                  </div>
                </BioCard>

                <div className="mt-4 w-full rounded-2xl border border-[var(--bio-border)] bg-[var(--bio-surface)] px-3.5 py-2.5 font-mono text-[11px] text-[var(--bio-ink-secondary)]">
                  border-radius:{" "}
                  <span className="font-semibold text-[var(--bio-ink)]">
                    {shapeMeta[labShape].css}
                  </span>
                  ;
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--bio-ink-secondary)]">
                  {isZh ? "曲面形态 · SILHOUETTE" : "ORGANIC SILHOUETTE"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(shapeMeta) as BioShape[]).map((sh) => (
                    <BioButton
                      key={sh}
                      size="sm"
                      tone={labShape === sh ? "sage" : "linen"}
                      onClick={() => setLabShape(sh)}
                    >
                      {isZh ? shapeMeta[sh].zh : shapeMeta[sh].en}
                    </BioButton>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--bio-ink-secondary)]">
                  {isZh ? "纸面色泽 · SURFACE TONE" : "BOTANICAL SURFACE TONE"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(toneMeta) as BioTone[]).map((tn) => (
                    <BioButton
                      key={tn}
                      size="sm"
                      tone={labTone === tn ? "terracotta" : "linen"}
                      onClick={() => setLabTone(tn)}
                    >
                      {isZh ? toneMeta[tn].zh : toneMeta[tn].en}
                    </BioButton>
                  ))}
                </div>
              </div>

              <div className="bio-oat-surface bio-stone space-y-3 p-4">
                <BioToggle
                  checked={showContours}
                  onChange={setShowContours}
                  tone="sage"
                  label={isZh ? "植物等高线纹理" : "Botanical Contour Rings"}
                  description={
                    isZh
                      ? "为卡片背景叠加细腻的年轮等高线"
                      : "Overlay subtle topographic tree rings"
                  }
                />
                <BioToggle
                  checked={calmToggleA}
                  onChange={setCalmToggleA}
                  tone="sage"
                  label={isZh ? "晨间轻雾提示" : "Morning Mist Reminder"}
                />
                <BioToggle
                  checked={calmToggleB}
                  onChange={setCalmToggleB}
                  tone="terracotta"
                  label={isZh ? "日落静默护眼" : "Sunset Quiet Dimming"}
                />
              </div>
            </div>
          </div>
        </BioCard>

        {/* Section 02: Interactive 4-7-8 Breathing Orb & Motion Cadence Lab */}
        <BioCard tone="linen" shape="leaf" className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <BioBadge tone="dew">
                <BioIcon icon={Wind} size="xs" />
                {isZh ? "02 · 4-7-8 呼吸节律与自然动效实验室" : "02 · 4-7-8 BREATHING & MOTION LAB"}
              </BioBadge>
              <h2
                style={{ fontFamily: "var(--bio-font-display)" }}
                className="mt-2 text-xl font-semibold text-[var(--bio-ink)]"
              >
                {isZh
                  ? "生理节律呼吸光球与柔和吐纳曲线"
                  : "Physiological Breath Orb & Organic Easing Race"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BioButton
                size="sm"
                tone={slowMo ? "terracotta" : "linen"}
                onClick={() => setSlowMo((v) => !v)}
              >
                {isZh ? "慢速观察 2.2x" : "Slow-Mo 2.2x"}
              </BioButton>
              <BioButton
                size="sm"
                tone="sage"
                onClick={() => {
                  setRaceEnd((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <BioIcon icon={Play} size="xs" />
                {isZh ? "演练吐纳" : "Run Easing"}
              </BioButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5">
              <BioBreathingOrb locale={locale} compact />
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="bio-oat-surface bio-pebble space-y-4 p-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="truncate text-[var(--bio-sage-ink)]">
                      {isZh
                        ? "✓ 有机呼吸曲线 · cubic-bezier(0.37, 0, 0.23, 1)"
                        : "✓ Organic Breathe Curve · cubic-bezier(0.37, 0, 0.23, 1)"}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--bio-ink-muted)]">
                      #{raceRun}
                    </span>
                  </div>
                  <div className="relative h-10 rounded-full border border-[var(--bio-border)] bg-[var(--bio-surface)] p-1">
                    <div
                      style={{
                        transform: raceEnd ? "translateX(118%)" : "translateX(0%)",
                        transitionDuration: `${slowMo ? 1350 : 620}ms`,
                        transitionTimingFunction: "cubic-bezier(0.37, 0, 0.23, 1)",
                        backgroundColor: "var(--bio-sage)",
                        color: "var(--bio-on-sage)",
                      }}
                      className="inline-flex h-full w-[45%] items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-transform"
                    >
                      <BioIcon icon={Wind} size="xs" />
                      {isZh ? "舒展" : "BREATHE"}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--bio-ink-muted)]">
                    {isZh ? "✕ 机械匀速移动 · linear" : "✕ Mechanical Linear · linear"}
                  </div>
                  <div className="relative h-10 rounded-full border border-[var(--bio-border)] bg-[var(--bio-surface)] p-1 opacity-75">
                    <div
                      style={{
                        transform: raceEnd ? "translateX(118%)" : "translateX(0%)",
                        transitionDuration: `${slowMo ? 1350 : 620}ms`,
                        transitionTimingFunction: "linear",
                        backgroundColor: "var(--bio-surface-alt)",
                        color: "var(--bio-ink-secondary)",
                      }}
                      className="inline-flex h-full w-[45%] items-center justify-center rounded-full text-xs font-semibold transition-transform"
                    >
                      LINEAR
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <BioCard tone="sage" shape="stone" className="min-w-0 space-y-1 p-4">
                  <div className="font-semibold text-[var(--bio-sage-ink)]">
                    {isZh ? "✓ 自然疗愈原则 (DO)" : "✓ BIOPHILIC CRAFT (DO)"}
                  </div>
                  <p className="leading-relaxed text-[var(--bio-ink-secondary)]">
                    {isZh
                      ? "使用非对称鹅卵石曲面、温润亚麻底与赤陶/鼠尾草大地色，让动效如缓慢吐纳般无压迫。"
                      : "Pair asymmetric pebble curves, warm linen paper, and earth pigments with unhurried exhale-cadence transitions."}
                  </p>
                </BioCard>
                <BioCard tone="terracotta" shape="stone" className="min-w-0 space-y-1 p-4">
                  <div className="font-semibold text-[var(--bio-terracotta-ink)]">
                    {isZh ? "✕ 禁止破坏平静 (DON'T)" : "✕ BANNED PATTERNS (DON'T)"}
                  </div>
                  <p className="leading-relaxed text-[var(--bio-ink-secondary)]">
                    {isZh
                      ? "禁止荧光酸绿、刺眼纯黑描边、闪烁焦虑红点以及低对比度发灰浅米色小字。"
                      : "Never use neon acid green, harsh #000 borders, anxious flashing badges, or low-contrast washed-out beige body text."}
                  </p>
                </BioCard>
              </div>
            </div>
          </div>
        </BioCard>

        {/* Section 03: Interactive States — Loading, Error & Disabled */}
        <BioCard tone="linen" shape="stone" className="p-5 sm:p-6">
          <div className="mb-4">
            <BioBadge tone="terracotta">
              <BioIcon icon={Sliders} size="xs" />
              {isZh
                ? "03 · 交互边界态（加载 / 校验报错 / 禁用）"
                : "03 · INTERACTION STATES (LOADING / ERROR / DISABLED)"}
            </BioBadge>
            <h2
              style={{ fontFamily: "var(--bio-font-display)" }}
              className="mt-2 text-xl font-semibold text-[var(--bio-ink)]"
            >
              {isZh
                ? "柔和呼吸加载与温和赤陶表单报错"
                : "Unhurried Ripple Loading & Terracotta Validation"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div
              style={{ backgroundColor: "var(--bio-surface-soft)" }}
              className="bio-pebble min-w-0 space-y-4 border border-[var(--bio-border)] p-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <BioButton tone="sage" size="sm" loading>
                  {isZh ? "同步植护日志..." : "Syncing ritual..."}
                </BioButton>
                <BioButton tone="oat" size="sm" disabled>
                  {isZh ? "休眠中" : "Resting"}
                </BioButton>
              </div>
              <BioSpinner
                label={
                  isZh ? "正在采样温湿度与日照曲线" : "Sampling conservatory humidity & daylight"
                }
              />
              <div
                style={{ backgroundColor: "var(--bio-bg-wash)" }}
                className="space-y-2 rounded-2xl border border-[var(--bio-border)] p-3"
              >
                <div className="bio-breathe-idle h-2.5 w-2/3 rounded-full bg-[var(--bio-sage-soft)]" />
                <div className="bio-breathe-idle h-2 w-5/6 rounded-full bg-[var(--bio-surface-alt)]" />
              </div>
            </div>

            <div className="bio-oat-surface bio-pebble min-w-0 p-4">
              <BioInput
                label={isZh ? "邮箱校验示例" : "Email Validation Specimen"}
                defaultValue="linxi-not-an-email"
                error={
                  isZh
                    ? "请输入包含 @ 与域名的有效邮箱地址，例如 linxi@silvan.earth。"
                    : "Enter a valid email address with @ and domain, e.g. clara@silvan.earth."
                }
              />
            </div>
          </div>
        </BioCard>

        {/* Section 04: Botanical 1.65px Icons & Herbarium Sprigs */}
        <BioCard tone="linen" shape="pebble" className="p-5 sm:p-6">
          <div className="mb-4">
            <BioBadge tone="ochre">
              <BioIcon icon={Compass} size="xs" />
              {isZh ? "04 · 1.65px 草本图标与净室植物标本" : "04 · 1.65PX ICONS & HERBARIUM SPRIGS"}
            </BioBadge>
            <h2
              style={{ fontFamily: "var(--bio-font-display)" }}
              className="mt-2 text-xl font-semibold text-[var(--bio-ink)]"
            >
              {isZh
                ? "轻盈草本线性图标与 6 枚植物纹样"
                : "Serene Botanical Iconography & 6 Clean-Room Sprigs"}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="bio-oat-surface bio-stone min-w-0 p-4">
              <div className="mb-3 text-xs font-semibold text-[var(--bio-ink-secondary)]">
                {isZh ? "LUCIDE 1.65PX 圆润草本描边" : "LUCIDE 1.65PX ROUNDED BOTANICAL STROKE"}
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {iconGrid.map((item) => (
                  <div
                    key={item.label}
                    style={{ backgroundColor: item.bg, color: item.ink }}
                    className="bio-interactive bio-pebble flex min-w-0 flex-col items-center gap-1.5 border border-[var(--bio-border)] py-3"
                  >
                    <BioIcon icon={item.icon} size="md" />
                    <span className="truncate text-[11px] font-semibold">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bio-oat-surface bio-stone min-w-0 p-4">
              <div className="mb-3 text-xs font-semibold text-[var(--bio-ink-secondary)]">
                {isZh ? "6 枚净室植物标本纹样" : "6 CLEAN-ROOM HERBARIUM SPRIGS"}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {sprigs.map((item) => (
                  <div
                    key={item.kind}
                    className="bio-interactive bio-pebble flex min-w-0 flex-col items-center gap-1.5 border border-[var(--bio-border)] bg-[var(--bio-surface)] p-3"
                  >
                    <BioLeafSprig kind={item.kind} className="h-11 w-11 shrink-0" />
                    <span className="truncate text-xs font-semibold text-[var(--bio-ink)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </BioCard>

        <footer className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[var(--bio-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <BioIcon icon={CloudSun} size="xs" />
            {isZh ? "有机自然 · 植物疗愈美学体系" : "Organic Biophilic · Botanical Wellness System"}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <BioIcon icon={Leaf} size="xs" />
            TN-THEME-021
          </span>
        </footer>
      </div>
    </div>
  );
}

export { BiophilicPrimitivesDemo };
