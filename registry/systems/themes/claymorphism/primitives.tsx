import {
  AlertCircle,
  Award,
  Bell,
  BookOpen,
  Check,
  CloudSun,
  Compass,
  Flame,
  Heart,
  Layers,
  Palette,
  Play,
  Sliders,
  Smile,
  Sparkles,
  Sprout,
  Star,
  Sun,
  Zap,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
export type ClayTone = "cream" | "lavender" | "peach" | "mint" | "butter" | "rose";

/**
 * Clean-room 3D sculpted matte-clay brand orb (zero proprietary mascots or logos).
 */
export function ClayBrandOrb({ className = "h-8 w-8" }: { className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`cly-orb-a-${uid}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="var(--cly-lavender-hi)" />
          <stop offset="52%" stopColor="var(--cly-lavender)" />
          <stop offset="100%" stopColor="var(--cly-lavender-deep)" />
        </radialGradient>
        <radialGradient id={`cly-orb-b-${uid}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="var(--cly-peach-hi)" />
          <stop offset="55%" stopColor="var(--cly-peach)" />
          <stop offset="100%" stopColor="var(--cly-peach-deep)" />
        </radialGradient>
      </defs>
      <circle cx="17" cy="21" r="13" fill={`url(#cly-orb-a-${uid})`} />
      <ellipse
        cx="13"
        cy="14.5"
        rx="4.5"
        ry="2.6"
        transform="rotate(-24 13 14.5)"
        fill="var(--cly-specular)"
        opacity="0.52"
      />
      <circle cx="27" cy="14.5" r="8.2" fill={`url(#cly-orb-b-${uid})`} />
      <ellipse
        cx="24.5"
        cy="10.8"
        rx="2.8"
        ry="1.6"
        transform="rotate(-20 24.5 10.8)"
        fill="var(--cly-specular)"
        opacity="0.6"
      />
    </svg>
  );
}

/**
 * Chunky 2.25px rounded icon wrapper over lucide-react calibrated for clay pillow geometry.
 */
export type ClayIconSize = "xs" | "sm" | "md" | "lg";

const CLAY_ICON_SPECS: Record<ClayIconSize, { px: number; stroke: number }> = {
  xs: { px: 15, stroke: 2.35 },
  sm: { px: 18, stroke: 2.25 },
  md: { px: 21, stroke: 2.2 },
  lg: { px: 26, stroke: 2.1 },
};

export function ClayIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ClayIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CLAY_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room sculpted 3D matte-clay SVG tokens with radial specular lighting.
 */
export type ClaySpotKind = "flame" | "sprout" | "trophy" | "spark" | "cloud" | "heart";

export function ClaySpotToken({
  kind,
  className = "h-12 w-12",
}: {
  kind: ClaySpotKind;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");

  const paletteMap: Record<ClaySpotKind, { light: string; mid: string; deep: string }> = {
    flame: { light: "var(--cly-peach-hi)", mid: "var(--cly-peach)", deep: "var(--cly-peach-deep)" },
    sprout: { light: "var(--cly-mint-hi)", mid: "var(--cly-mint)", deep: "var(--cly-mint-deep)" },
    trophy: {
      light: "var(--cly-butter-hi)",
      mid: "var(--cly-butter)",
      deep: "var(--cly-butter-deep)",
    },
    spark: {
      light: "var(--cly-lavender-hi)",
      mid: "var(--cly-lavender)",
      deep: "var(--cly-lavender-deep)",
    },
    cloud: {
      light: "var(--cly-lavender-soft)",
      mid: "var(--cly-lavender-hi)",
      deep: "var(--cly-lavender)",
    },
    heart: { light: "var(--cly-rose-hi)", mid: "var(--cly-rose)", deep: "var(--cly-rose-deep)" },
  };

  const p = paletteMap[kind];

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`cly-spot-${kind}-${uid}`} cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="52%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>
      </defs>
      {/* Inflated rounded clay pillow backing */}
      <rect x="4" y="4" width="40" height="40" rx="14" fill={`url(#cly-spot-${kind}-${uid})`} />
      {/* Top-left matte ceramic specular pill */}
      <ellipse
        cx="16"
        cy="12.5"
        rx="7"
        ry="3.2"
        transform="rotate(-18 16 12.5)"
        fill="var(--cly-specular)"
        opacity="0.44"
      />
      {/* Sculpted center relief symbol */}
      {kind === "flame" ? (
        <path
          d="M24.5 14C24.5 14 31 19.2 31 25.4C31 29.6 27.9 33 24 33C20.1 33 17 29.6 17 25.4C17 22.8 18.6 20.5 20.2 19.2C20.1 21 21 22.3 22 22.7C21.8 19.6 23.1 16.2 24.5 14Z"
          fill="var(--cly-on-accent)"
          opacity="0.95"
        />
      ) : null}
      {kind === "sprout" ? (
        <path
          d="M24 33V23M24 25C24 20.2 27.6 17 32.5 17C32.5 21.8 29.2 25 24 25ZM24 27C24 22.4 20.5 19.5 15.8 19.5C15.8 24 19 27 24 27Z"
          stroke="var(--cly-on-accent)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === "trophy" ? (
        <path
          d="M17.5 16.5H30.5V21C30.5 24.6 27.6 27.5 24 27.5C20.4 27.5 17.5 24.6 17.5 21V16.5ZM24 27.5V32.5M19.5 32.5H28.5M17.5 18.5H14.5C14.5 21.5 15.8 23.2 17.8 23.5M30.5 18.5H33.5C33.5 21.5 32.2 23.2 30.2 23.5"
          stroke="var(--cly-on-butter)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === "spark" ? (
        <path
          d="M24 13.5L26.8 21.2L34.5 24L26.8 26.8L24 34.5L21.2 26.8L13.5 24L21.2 21.2L24 13.5Z"
          fill="var(--cly-on-accent)"
          opacity="0.96"
        />
      ) : null}
      {kind === "cloud" ? (
        <path
          d="M18 30.5H30.5C33 30.5 35 28.6 35 26.2C35 23.9 33.2 22 30.9 21.9C30.3 18.6 27.4 16.2 24 16.2C20.8 16.2 18.1 18.4 17.3 21.4C14.9 21.7 13 23.7 13 26.1C13 28.6 15.2 30.5 18 30.5Z"
          fill="var(--cly-on-accent)"
          opacity="0.95"
        />
      ) : null}
      {kind === "heart" ? (
        <path
          d="M24 32.5C24 32.5 15 27.1 15 21C15 17.9 17.4 15.8 20.1 15.8C21.8 15.8 23.3 16.7 24 18.1C24.7 16.7 26.2 15.8 27.9 15.8C30.6 15.8 33 17.9 33 21C33 27.1 24 32.5 24 32.5Z"
          fill="var(--cly-on-accent)"
          opacity="0.95"
        />
      ) : null}
    </svg>
  );
}

const CARD_TONE_STYLE: Record<ClayTone, React.CSSProperties> = {
  cream: {
    backgroundColor: "var(--cly-surface)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
  lavender: {
    backgroundColor: "var(--cly-lavender-soft)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
  peach: {
    backgroundColor: "var(--cly-peach-soft)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
  mint: {
    backgroundColor: "var(--cly-mint-soft)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
  butter: {
    backgroundColor: "var(--cly-butter-soft)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
  rose: {
    backgroundColor: "var(--cly-rose-soft)",
    boxShadow: "var(--cly-shadow-card)",
    borderColor: "var(--cly-rim-light)",
  },
};

/**
 * Inflated 3D clay pillow container with triple-layer volumetric shadows.
 */
export function ClayCard({
  tone = "cream",
  radius = "lg",
  recessed = false,
  className = "",
  style,
  children,
}: {
  tone?: ClayTone;
  radius?: "md" | "lg" | "xl";
  recessed?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const radiusVar =
    radius === "xl"
      ? "var(--cly-radius-xl)"
      : radius === "md"
        ? "var(--cly-radius-md)"
        : "var(--cly-radius-lg)";

  if (recessed) {
    return (
      <div style={{ borderRadius: radiusVar, ...style }} className={`cly-tray ${className}`}>
        {children}
      </div>
    );
  }

  if (tone === "cream") {
    return (
      <div style={{ borderRadius: radiusVar, ...style }} className={`cly-card ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div
      style={{ borderRadius: radiusVar, ...CARD_TONE_STYLE[tone], ...style }}
      className={`border ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Squishy 3D inflated matte-clay button with calibrated WCAG ink contrast and loading state.
 */
export interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ClayTone;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const BUTTON_TONE_STYLE: Record<ClayTone, React.CSSProperties> = {
  lavender: {
    background: "linear-gradient(145deg, var(--cly-lavender) 0%, var(--cly-lavender-deep) 100%)",
    color: "var(--cly-on-accent)",
    boxShadow: "var(--cly-shadow-lavender)",
  },
  peach: {
    background: "linear-gradient(145deg, var(--cly-peach) 0%, var(--cly-peach-deep) 100%)",
    color: "var(--cly-on-accent)",
    boxShadow: "var(--cly-shadow-peach)",
  },
  mint: {
    background: "linear-gradient(145deg, var(--cly-mint-hi) 0%, var(--cly-mint-deep) 100%)",
    color: "var(--cly-on-mint)",
    boxShadow: "var(--cly-shadow-mint)",
  },
  butter: {
    background: "linear-gradient(145deg, var(--cly-butter-hi) 0%, var(--cly-butter-deep) 100%)",
    color: "var(--cly-on-butter)",
    boxShadow: "var(--cly-shadow-butter)",
  },
  rose: {
    background: "linear-gradient(145deg, var(--cly-rose) 0%, var(--cly-rose-deep) 100%)",
    color: "var(--cly-on-accent)",
    boxShadow: "var(--cly-shadow-rose)",
  },
  cream: {
    backgroundColor: "var(--cly-surface)",
    color: "var(--cly-ink)",
    boxShadow: "var(--cly-shadow-pill)",
    border: "1px solid var(--cly-rim-light)",
  },
};

export function ClayButton({
  tone = "lavender",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...props
}: ClayButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[38px] px-4 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[50px] px-6 py-3 text-[15px] gap-2.5"
        : "min-h-[44px] px-5 py-2.5 text-sm gap-2";

  const radiusVar =
    size === "sm" ? "var(--cly-radius-sm)" : size === "lg" ? "var(--cly-radius-md)" : "20px";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--cly-font-display)",
        borderRadius: radiusVar,
        ...BUTTON_TONE_STYLE[tone],
        ...style,
      }}
      className={[
        "cly-squish inline-flex cursor-pointer select-none items-center justify-center font-extrabold tracking-[-0.01em]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cly-lavender)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-current opacity-95 cly-float" />
          <span className="h-2 w-2 rounded-full bg-current opacity-70 cly-float-delayed" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Playful matte-clay 3-bead pillow loader with status announcement.
 */
export function ClaySpinner({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3 text-xs font-extrabold text-[var(--cly-ink-secondary)] ${className}`}
    >
      <span
        style={{ backgroundColor: "var(--cly-surface-cream)", boxShadow: "var(--cly-shadow-tray)" }}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2"
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: "var(--cly-lavender)",
            boxShadow: "var(--cly-shadow-lavender)",
          }}
          className="cly-float h-2.5 w-2.5 rounded-full"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--cly-peach)", boxShadow: "var(--cly-shadow-peach)" }}
          className="cly-float-delayed h-2.5 w-2.5 rounded-full"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--cly-mint)", boxShadow: "var(--cly-shadow-mint)" }}
          className="cly-float h-2.5 w-2.5 rounded-full"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </div>
  );
}

/**
 * Recessed matte-clay input tray with focus-visible halo and Peach Coral error alert.
 */
export interface ClayInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function ClayInput({ label, error, icon, id, className = "", ...props }: ClayInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-extrabold text-[var(--cly-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderRadius: "var(--cly-radius-sm)",
          backgroundColor: error ? "var(--cly-peach-soft)" : "var(--cly-surface-soft)",
          boxShadow: "var(--cly-shadow-tray)",
          borderColor: error ? "var(--cly-peach)" : "transparent",
        }}
        className="flex items-center gap-2.5 border-2 px-3.5 py-2.5 transition-all focus-within:border-[var(--cly-lavender)] focus-within:ring-2 focus-within:ring-[var(--cly-lavender-soft)]"
      >
        {icon ? <span className="shrink-0 text-[var(--cly-ink-muted)]">{icon}</span> : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          className={`w-full min-w-0 bg-transparent text-sm font-bold text-[var(--cly-ink)] outline-none placeholder:text-[var(--cly-ink-muted)] disabled:cursor-not-allowed disabled:opacity-55 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-extrabold text-[var(--cly-peach-ink)]"
        >
          <ClayIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Pillowy 3D clay status/metric badge.
 */
export function ClayBadge({
  tone = "lavender",
  className = "",
  children,
}: {
  tone?: ClayTone;
  className?: string;
  children: React.ReactNode;
}) {
  const badgeStyle: Record<ClayTone, React.CSSProperties> = {
    cream: {
      backgroundColor: "var(--cly-surface)",
      color: "var(--cly-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
    lavender: {
      backgroundColor: "var(--cly-lavender-soft)",
      color: "var(--cly-lavender-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
    peach: {
      backgroundColor: "var(--cly-peach-soft)",
      color: "var(--cly-peach-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
    mint: {
      backgroundColor: "var(--cly-mint-soft)",
      color: "var(--cly-mint-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
    butter: {
      backgroundColor: "var(--cly-butter-soft)",
      color: "var(--cly-butter-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
    rose: {
      backgroundColor: "var(--cly-rose-soft)",
      color: "var(--cly-rose-ink)",
      boxShadow: "var(--cly-shadow-pill)",
    },
  };

  return (
    <span
      style={{
        fontFamily: "var(--cly-font-display)",
        ...badgeStyle[tone],
      }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Plump inflated clay toggle switch with squishy sliding pearl knob.
 */
export function ClayToggle({
  checked,
  onChange,
  label,
  description,
  tone = "lavender",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  tone?: "lavender" | "mint" | "peach" | "rose";
}) {
  const activeBg =
    tone === "mint"
      ? "var(--cly-mint-deep)"
      : tone === "peach"
        ? "var(--cly-peach-deep)"
        : tone === "rose"
          ? "var(--cly-rose-deep)"
          : "var(--cly-lavender-deep)";

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="truncate text-sm font-bold text-[var(--cly-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--cly-ink-muted)]">{description}</div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? activeBg : "var(--cly-surface-soft)",
          boxShadow: checked
            ? "inset 3px 3px 7px rgba(0,0,0,0.2), inset -2px -2px 6px rgba(255,255,255,0.22)"
            : "var(--cly-shadow-tray)",
        }}
        className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cly-lavender)]"
      >
        <span
          style={{
            transform: checked ? "translateX(24px)" : "translateX(0px)",
            transition: "transform 340ms var(--cly-ease-squish)",
            backgroundColor: "var(--cly-on-accent)",
            boxShadow:
              "0 4px 8px rgba(38, 33, 61, 0.22), inset 2px 2px 4px rgba(255,255,255,0.95), inset -2px -2px 5px rgba(145, 132, 204, 0.28)",
          }}
          className="flex h-6 w-6 items-center justify-center rounded-full"
        >
          {checked ? <Check size={12} strokeWidth={3} style={{ color: activeBg }} /> : null}
        </span>
      </button>
    </div>
  );
}

/**
 * Bubbly 3D circular clay progress ring with rounded thick stroke cap.
 */
export function ClayProgressRing({
  percent,
  size = 92,
  label,
  tone = "mint",
}: {
  percent: number;
  size?: number;
  label?: string;
  tone?: "mint" | "lavender" | "peach";
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const stroke = 10;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ - (clamped / 100) * circ;

  const strokeColor =
    tone === "lavender"
      ? "var(--cly-lavender)"
      : tone === "peach"
        ? "var(--cly-peach)"
        : "var(--cly-mint)";

  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: "var(--cly-surface)",
        boxShadow: "var(--cly-shadow-card)",
      }}
      className="relative inline-flex shrink-0 items-center justify-center rounded-full"
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--cly-surface-soft)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dash}
          style={{ transition: "stroke-dashoffset 420ms var(--cly-ease-squish)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          style={{ fontFamily: "var(--cly-font-display)" }}
          className="text-lg leading-none font-extrabold text-[var(--cly-ink)] tabular-nums"
        >
          {clamped}%
        </span>
        {label ? (
          <span className="mt-0.5 text-[10px] font-bold text-[var(--cly-ink-muted)]">{label}</span>
        ) : null}
      </div>
    </div>
  );
}

type InflationLevel = "low" | "pillow" | "plush";

export function ClaymorphismPrimitivesDemo({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  // Interactive Clay Depth & Cushion Lab state
  const [inflation, setInflation] = React.useState<InflationLevel>("plush");
  const [radiusPx, setRadiusPx] = React.useState<20 | 26 | 32>(26);
  const [labHue, setLabHue] = React.useState<ClayTone>("lavender");
  const [squishCount, setSquishCount] = React.useState(0);

  // Controls demo
  const [toggleSound, setToggleSound] = React.useState(true);
  const [toggleNudge, setToggleNudge] = React.useState(true);

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceEnd, setRaceEnd] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const hueConfigs: Record<
    ClayTone,
    {
      labelZh: string;
      labelEn: string;
      bg: string;
      depthRgba: string;
      floatRgba: string;
      ink: string;
    }
  > = {
    cream: {
      labelZh: "奶油白",
      labelEn: "Cream",
      bg: "var(--cly-surface)",
      depthRgba: "rgba(155, 138, 218, 0.28)",
      floatRgba: "rgba(105, 88, 184, 0.2)",
      ink: "var(--cly-ink)",
    },
    lavender: {
      labelZh: "薰衣草",
      labelEn: "Lavender",
      bg: "linear-gradient(145deg, #9a8cf8 0%, #6d5ce2 100%)",
      depthRgba: "rgba(68, 48, 178, 0.4)",
      floatRgba: "rgba(124, 107, 240, 0.44)",
      ink: "#ffffff",
    },
    peach: {
      labelZh: "蜜桃橙",
      labelEn: "Peach",
      bg: "linear-gradient(145deg, #ff9982 0%, #e46347 100%)",
      depthRgba: "rgba(186, 60, 34, 0.36)",
      floatRgba: "rgba(255, 138, 112, 0.44)",
      ink: "#ffffff",
    },
    mint: {
      labelZh: "晴空绿",
      labelEn: "Mint",
      bg: "linear-gradient(145deg, #68dcc4 0%, #30aa92 100%)",
      depthRgba: "rgba(22, 122, 102, 0.34)",
      floatRgba: "rgba(76, 201, 176, 0.42)",
      ink: "#122b26",
    },
    butter: {
      labelZh: "黄油黄",
      labelEn: "Butter",
      bg: "linear-gradient(145deg, #ffde88 0%, #e4ae2c 100%)",
      depthRgba: "rgba(184, 128, 14, 0.34)",
      floatRgba: "rgba(242, 188, 60, 0.42)",
      ink: "#2e2100",
    },
    rose: {
      labelZh: "浆果粉",
      labelEn: "Rose",
      bg: "linear-gradient(145deg, #f787c2 0%, #d14c93 100%)",
      depthRgba: "rgba(164, 34, 104, 0.36)",
      floatRgba: "rgba(244, 114, 182, 0.42)",
      ink: "#ffffff",
    },
  };

  const depthSpec: Record<
    InflationLevel,
    {
      floatY: number;
      floatBlur: number;
      hiInset: number;
      loInset: number;
      labelZh: string;
      labelEn: string;
    }
  > = {
    low: { floatY: 8, floatBlur: 18, hiInset: 3, loInset: 4, labelZh: "轻薄", labelEn: "Soft" },
    pillow: {
      floatY: 14,
      floatBlur: 28,
      hiInset: 4,
      loInset: 6,
      labelZh: "抱枕",
      labelEn: "Pillow",
    },
    plush: {
      floatY: 22,
      floatBlur: 40,
      hiInset: 6,
      loInset: 9,
      labelZh: "膨化",
      labelEn: "Super Plush",
    },
  };

  const activeHue = hueConfigs[labHue];
  const d = depthSpec[inflation];
  const computedShadow = `0 ${d.floatY}px ${d.floatBlur}px -8px ${activeHue.floatRgba}, inset ${d.hiInset}px ${d.hiInset}px ${d.hiInset * 2.5}px rgba(255,255,255,${labHue === "cream" ? "0.9" : "0.48"}), inset -${d.loInset}px -${d.loInset}px ${d.loInset * 2.3}px ${activeHue.depthRgba}`;

  const swatches = [
    { name: isZh ? "薰衣草紫" : "Lavender", hex: "#8B7CF6", color: "var(--cly-lavender)" },
    { name: isZh ? "蜜桃珊瑚" : "Peach Coral", hex: "#FF8A70", color: "var(--cly-peach)" },
    { name: isZh ? "晴空薄荷" : "Sky Mint", hex: "#4CC9B0", color: "var(--cly-mint)" },
    { name: isZh ? "黄油暖黄" : "Butter", hex: "#FFD166", color: "var(--cly-butter)" },
    { name: isZh ? "浆果玫瑰" : "Berry Rose", hex: "#F472B6", color: "var(--cly-rose)" },
  ];

  const iconGrid = [
    {
      icon: Flame,
      label: isZh ? "连胜" : "Streak",
      tone: "var(--cly-peach-soft)",
      ink: "var(--cly-peach-ink)",
    },
    {
      icon: Sprout,
      label: isZh ? "成长" : "Grow",
      tone: "var(--cly-mint-soft)",
      ink: "var(--cly-mint-ink)",
    },
    {
      icon: Award,
      label: isZh ? "奖章" : "Award",
      tone: "var(--cly-butter-soft)",
      ink: "var(--cly-butter-ink)",
    },
    {
      icon: Sparkles,
      label: isZh ? "灵感" : "Spark",
      tone: "var(--cly-lavender-soft)",
      ink: "var(--cly-lavender-ink)",
    },
    {
      icon: Heart,
      label: isZh ? "心情" : "Mood",
      tone: "var(--cly-rose-soft)",
      ink: "var(--cly-rose-ink)",
    },
    {
      icon: CloudSun,
      label: isZh ? "晨间" : "Morning",
      tone: "var(--cly-butter-soft)",
      ink: "var(--cly-butter-ink)",
    },
    {
      icon: BookOpen,
      label: isZh ? "微课" : "Lesson",
      tone: "var(--cly-lavender-soft)",
      ink: "var(--cly-lavender-ink)",
    },
    {
      icon: Compass,
      label: isZh ? "探索" : "Quest",
      tone: "var(--cly-mint-soft)",
      ink: "var(--cly-mint-ink)",
    },
  ];

  const spotTokens: { kind: ClaySpotKind; label: string }[] = [
    { kind: "flame", label: isZh ? "火焰连胜" : "Streak" },
    { kind: "sprout", label: isZh ? "习惯嫩芽" : "Habit" },
    { kind: "trophy", label: isZh ? "陶瓷奖杯" : "Trophy" },
    { kind: "spark", label: isZh ? "星芒灵光" : "Spark" },
    { kind: "cloud", label: isZh ? "云朵专注" : "Calm" },
    { kind: "heart", label: isZh ? "愉悦红心" : "Joy" },
  ];

  return (
    <div className="cly-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Intro Card */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <ClayBrandOrb className="h-9 w-9 shrink-0" />
                <ClayBadge tone="lavender">
                  <ClayIcon icon={Layers} size="xs" />
                  TN-THEME-006 · CLAYMORPHISM
                </ClayBadge>
              </div>
              <h1
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="text-2xl font-extrabold tracking-[-0.025em] text-[var(--cly-ink)] sm:text-3xl"
              >
                {isZh ? "黏土拟态 / 软拟物原语工坊" : "Claymorphism Primitives & Cushion Lab"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--cly-ink-secondary)]">
                {isZh
                  ? "用 20–32px 抱枕圆角与三层立体阴影（左上高光 + 右下同色内深影 + 底部彩色环境漂浮）打造温润可触的 3D 哑光陶瓷黏土界面。"
                  : "Sculpt warm, touchable 3D matte-polymer interfaces with 20–32px pillow corners, triple-layer volumetric shadows, and elastic squishy physics."}
              </p>
            </div>

            <ClayProgressRing
              percent={84}
              size={84}
              label={isZh ? "膨化度" : "PLUSH"}
              tone="lavender"
            />
          </div>

          {/* Balanced Editorial Pastel-Clay Swatches */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {swatches.map((sw) => (
              <div key={sw.hex} className="cly-tray flex items-center gap-2.5 rounded-[18px] p-2.5">
                <span
                  style={{
                    backgroundColor: sw.color,
                    boxShadow:
                      "inset 2px 2px 5px rgba(255,255,255,0.55), inset -3px -3px 6px rgba(38,33,61,0.22)",
                  }}
                  className="h-8 w-8 shrink-0 rounded-[12px]"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-[var(--cly-ink)]">
                    {sw.name}
                  </div>
                  <div className="font-mono text-[10px] text-[var(--cly-ink-muted)]">{sw.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </ClayCard>

        {/* Section 1: Interactive Clay Depth & Cushion Lab */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <ClayBadge tone="peach">
                <ClayIcon icon={Sliders} size="xs" />
                {isZh ? "01 · 交互式黏土厚度实验室" : "01 · INTERACTIVE CLAY DEPTH LAB"}
              </ClayBadge>
              <h2
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--cly-ink)]"
              >
                {isZh
                  ? "实时调节膨化厚度、圆角与釉色"
                  : "Tune Inflation, Pillow Radius & Glaze Hue"}
              </h2>
            </div>
            <ClayBadge tone="butter">
              {isZh ? `捏压次数 ${squishCount}` : `SQUISHES ${squishCount}`}
            </ClayBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Live Interactive 3D Clay Specimen Stage */}
            <div className="cly-tray flex flex-col items-center justify-center rounded-[26px] p-6 sm:p-8 lg:col-span-6">
              <button
                type="button"
                onClick={() => setSquishCount((c) => c + 1)}
                style={{
                  background: activeHue.bg,
                  color: activeHue.ink,
                  borderRadius: `${radiusPx}px`,
                  boxShadow: computedShadow,
                }}
                className="cly-squish flex w-full max-w-[270px] cursor-pointer flex-col items-center gap-3 p-6 text-center"
              >
                <span
                  style={{
                    backgroundColor: "rgba(255,255,255,0.28)",
                    boxShadow: "inset 2px 2px 5px rgba(255,255,255,0.5)",
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-[18px]"
                >
                  <ClayIcon icon={Smile} size="lg" />
                </span>
                <div>
                  <div
                    style={{ fontFamily: "var(--cly-font-display)" }}
                    className="text-lg font-extrabold"
                  >
                    {isZh ? "点我感受弹性黏土" : "Tap to Squish Clay"}
                  </div>
                  <div className="mt-1 text-xs font-semibold opacity-90">
                    {isZh
                      ? `${d.labelZh}深度 · ${radiusPx}px 圆角`
                      : `${d.labelEn} depth · ${radiusPx}px radius`}
                  </div>
                </div>
              </button>

              <div className="mt-4 w-full rounded-[16px] bg-[var(--cly-surface)]/80 px-3 py-2 font-mono text-[10px] leading-relaxed text-[var(--cly-ink-secondary)]">
                <div className="font-bold text-[var(--cly-ink)]">
                  {isZh ? "三层立体阴影公式:" : "Triple-Layer Shadow Formula:"}
                </div>
                <div className="mt-0.5 break-all">
                  float 0 {d.floatY}px {d.floatBlur}px + top-left inset {d.hiInset}px + depth inset
                  -{d.loInset}px
                </div>
              </div>
            </div>

            {/* Depth / Radius / Hue Controls */}
            <div className="space-y-4 lg:col-span-6">
              {/* Inflation selector */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                  {isZh ? "膨化深度 · INFLATION DEPTH" : "INFLATION DEPTH"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["low", "pillow", "plush"] as InflationLevel[]).map((lvl) => (
                    <ClayButton
                      key={lvl}
                      size="sm"
                      tone={inflation === lvl ? "lavender" : "cream"}
                      onClick={() => setInflation(lvl)}
                    >
                      {isZh ? depthSpec[lvl].labelZh : depthSpec[lvl].labelEn}
                    </ClayButton>
                  ))}
                </div>
              </div>

              {/* Corner radius selector */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                  {isZh ? "抱枕圆角 · PILLOW RADIUS" : "PILLOW CORNER RADIUS"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {([20, 26, 32] as const).map((r) => (
                    <ClayButton
                      key={r}
                      size="sm"
                      tone={radiusPx === r ? "peach" : "cream"}
                      onClick={() => setRadiusPx(r)}
                    >
                      {r}px
                    </ClayButton>
                  ))}
                </div>
              </div>

              {/* Glaze Hue selector */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                  {isZh ? "黏土釉色 · CLAY GLAZE" : "CLAY GLAZE HUE"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(hueConfigs) as ClayTone[]).map((tone) => (
                    <ClayButton
                      key={tone}
                      size="sm"
                      tone={labHue === tone ? tone : "cream"}
                      onClick={() => setLabHue(tone)}
                    >
                      {isZh ? hueConfigs[tone].labelZh : hueConfigs[tone].labelEn}
                    </ClayButton>
                  ))}
                </div>
              </div>

              {/* Quick Plump Toggle Row */}
              <div className="cly-tray space-y-3 rounded-[22px] p-4">
                <ClayToggle
                  checked={toggleSound}
                  onChange={setToggleSound}
                  tone="mint"
                  label={isZh ? "软弹音效反馈" : "Squishy Sound Cues"}
                  description={
                    isZh ? "完成打卡时播放柔和木琴音" : "Gentle marimba chime on check-in"
                  }
                />
                <ClayToggle
                  checked={toggleNudge}
                  onChange={setToggleNudge}
                  tone="peach"
                  label={isZh ? "温柔每日提醒" : "Gentle Daily Nudge"}
                />
              </div>
            </div>
          </div>
        </ClayCard>

        {/* Section 2: Chunky 2.25px Icons & Sculpted 3D Clay Spot Badges */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <ClayBadge tone="mint">
                <ClayIcon icon={Palette} size="xs" />
                {isZh
                  ? "02 · 2.25px 圆润图标与 3D 黏土徽章"
                  : "02 · 2.25PX ROUNDED ICONS & 3D TOKENS"}
              </ClayBadge>
              <h2
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--cly-ink)]"
              >
                {isZh ? "粗润触感图标体系" : "Chunky Tactile Iconography"}
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* 2.25px Rounded Functional Icons */}
            <div className="cly-tray rounded-[24px] p-4">
              <div className="mb-3 text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                {isZh ? "LUCIDE 2.25PX 圆头描边" : "LUCIDE 2.25PX ROUNDED STROKE"}
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {iconGrid.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: item.tone,
                      color: item.ink,
                      boxShadow: "var(--cly-shadow-pill)",
                    }}
                    className="cly-squish flex flex-col items-center gap-1.5 rounded-[18px] py-3"
                  >
                    <ClayIcon icon={item.icon} size="md" />
                    <span className="text-[11px] font-extrabold">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Sculpted 3D Clay Spot Badges */}
            <div className="cly-tray rounded-[24px] p-4">
              <div className="mb-3 text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                {isZh ? "净室 3D 立体黏土徽章" : "CLEAN-ROOM 3D CLAY BADGES"}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {spotTokens.map((item) => (
                  <div
                    key={item.kind}
                    style={{
                      backgroundColor: "var(--cly-surface)",
                      boxShadow: "var(--cly-shadow-pill)",
                    }}
                    className="cly-squish flex flex-col items-center gap-1.5 rounded-[20px] p-3"
                  >
                    <ClaySpotToken kind={item.kind} className="h-11 w-11" />
                    <span className="text-xs font-extrabold text-[var(--cly-ink)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ClayCard>

        {/* Section 3: Elastic Squishy-Spring Motion Lab */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <ClayBadge tone="rose">
                <ClayIcon icon={Zap} size="xs" />
                {isZh ? "03 · 果冻弹性动效赛道" : "03 · SQUISHY SPRING MOTION LAB"}
              </ClayBadge>
              <h2
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--cly-ink)]"
              >
                {isZh ? "弹性果冻回弹 vs 生硬线性位移" : "Elastic Squishy Rebound vs Stiff Linear"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ClayButton
                size="sm"
                tone={slowMo ? "butter" : "cream"}
                onClick={() => setSlowMo((v) => !v)}
              >
                {isZh ? "慢动作 2.2x" : "Slow-Mo 2.2x"}
              </ClayButton>
              <ClayButton
                size="sm"
                tone="lavender"
                onClick={() => {
                  setRaceEnd((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <ClayIcon icon={Play} size="xs" />
                {isZh ? "触发弹跳" : "Bounce"}
              </ClayButton>
            </div>
          </div>

          <div className="cly-tray space-y-4 rounded-[24px] p-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-[var(--cly-lavender-ink)]">
                  {isZh
                    ? "✓ 黏土弹性弹簧 · 380ms cubic-bezier(0.34, 1.56, 0.64, 1)"
                    : "✓ Clay Squish Spring · 380ms cubic-bezier(0.34, 1.56, 0.64, 1)"}
                </span>
                <span className="font-mono text-[10px] text-[var(--cly-ink-muted)]">
                  #{raceRun}
                </span>
              </div>
              <div className="relative h-11 rounded-full bg-[var(--cly-surface)] p-1.5 shadow-inner">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 860 : 380}ms`,
                    transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    background:
                      "linear-gradient(145deg, var(--cly-lavender) 0%, var(--cly-lavender-deep) 100%)",
                    boxShadow: "var(--cly-shadow-lavender)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center gap-1.5 rounded-full text-xs font-extrabold text-white transition-transform"
                >
                  <ClayIcon icon={Star} size="xs" />
                  SQUISH
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-[var(--cly-ink-muted)]">
                  {isZh ? "✕ 生硬线性移动 · 380ms linear" : "✕ Lifeless Flat Linear · 380ms linear"}
                </span>
              </div>
              <div className="relative h-11 rounded-full bg-[var(--cly-surface)] p-1.5 opacity-75">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 860 : 380}ms`,
                    transitionTimingFunction: "linear",
                    backgroundColor: "var(--cly-surface-soft)",
                    color: "var(--cly-ink-secondary)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center rounded-full text-xs font-bold transition-transform"
                >
                  FLAT
                </div>
              </div>
            </div>
          </div>

          {/* Do / Don't Guardrails */}
          <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            <ClayCard tone="mint" radius="md" className="space-y-1 p-4">
              <div className="font-extrabold text-[var(--cly-mint-ink)]">
                {isZh ? "✓ 黏土拟态原则 (DO)" : "✓ CLAYMORPHISM CRAFT (DO)"}
              </div>
              <p className="leading-relaxed text-[var(--cly-ink)]">
                {isZh
                  ? "坚持三层彩色立体阴影（左上白高光 + 右下同色内深影 + 柔和漂浮影）、20–32px 圆角与 2.25px 粗润圆头图标。"
                  : "Stack all three shadow layers (top-left specular + bottom-right tinted depth + colored float), 20–32px corners, and chunky 2.25px rounded icons."}
              </p>
            </ClayCard>
            <ClayCard tone="peach" radius="md" className="space-y-1 p-4">
              <div className="font-extrabold text-[var(--cly-peach-ink)]">
                {isZh ? "✕ 禁止劣质套路 (DON'T)" : "✕ BANNED CLAY SLOP (DON'T)"}
              </div>
              <p className="leading-relaxed text-[var(--cly-ink)]">
                {isZh
                  ? "禁止在浅色粉彩黏土下使用肮脏纯黑投影，禁止高饱和荧光刺眼配色，禁止把白字直接压在淡黄或浅薄荷色块上。"
                  : "Never cast muddy gray/black drop shadows on pastel clay, never use neon candy colors, and never place white text on Butter Yellow or pale Mint blocks."}
              </p>
            </ClayCard>
          </div>
        </ClayCard>

        {/* Section 4: Boundary States — Loading, Error & Disabled */}
        <ClayCard tone="cream" radius="xl" className="space-y-4 p-5 sm:p-6">
          <div>
            <ClayBadge tone="peach">
              <ClayIcon icon={Sliders} size="xs" />
              {isZh
                ? "04 · 交互边界态（加载 / 报错 / 禁用）"
                : "04 · INTERACTION STATES (LOADING / ERROR / DISABLED)"}
            </ClayBadge>
            <h2
              style={{ fontFamily: "var(--cly-font-display)" }}
              className="mt-2 text-xl font-extrabold text-[var(--cly-ink)]"
            >
              {isZh
                ? "软陶加载豆、蜜桃表单报错与禁用态"
                : "Clay Bead Loader, Peach Validation & Disabled"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="cly-tray min-w-0 space-y-4 rounded-[24px] p-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <ClayButton tone="lavender" size="sm" loading>
                  {isZh ? "保存连胜中..." : "Saving streak..."}
                </ClayButton>
                <ClayButton tone="cream" size="sm" disabled>
                  {isZh ? "未解锁" : "Locked"}
                </ClayButton>
              </div>
              <ClaySpinner
                label={isZh ? "正在塑形今日微习惯卡片..." : "Sculpting today's habit cards..."}
              />
              <div
                style={{ fontFamily: "var(--cly-font-mono)" }}
                className="text-[11px] font-bold text-[var(--cly-ink-muted)] tabular-nums"
              >
                {isZh
                  ? "加载提示自动播报 aria-live=polite"
                  : "Status announced via aria-live=polite"}
              </div>
            </div>

            <div className="cly-tray min-w-0 rounded-[24px] p-4">
              <ClayInput
                label={isZh ? "昵称校验示例" : "Nickname Validation Specimen"}
                defaultValue="!"
                error={
                  isZh
                    ? "昵称至少需要 2 个字符，才能为你塑形专属软陶名牌。"
                    : "Please enter at least 2 characters for your clay studio badge."
                }
              />
            </div>
          </div>
        </ClayCard>

        <footer className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-bold text-[var(--cly-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <ClayIcon icon={Sun} size="xs" />
            {isZh ? "黏土拟态 · 软拟物三维体系" : "Claymorphism · Tactile Soft-3D System"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ClayIcon icon={Bell} size="xs" />
            TN-THEME-006
          </span>
        </footer>
      </div>
    </div>
  );
}

export default ClaymorphismPrimitivesDemo;
