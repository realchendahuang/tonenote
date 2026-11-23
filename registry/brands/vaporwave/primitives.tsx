import * as React from "react";
import {
  Disc3,
  FastForward,
  Flame,
  Gamepad2,
  Gauge,
  Headphones,
  Layers,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Tv,
  Volume2,
  Zap,
} from "lucide-react";

type VaporLocale = "zh" | "en";

/**
 * Clean-room Synthwave Emblem: segmented Outrun sun disc over perspective laser horizon.
 */
export function VaporMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="4"
        fill="var(--vap-elevated)"
        stroke="var(--vap-magenta)"
        strokeWidth="1.5"
      />
      <circle cx="14" cy="12" r="6" fill="var(--vap-gold)" />
      <rect x="7" y="12.5" width="14" height="1.2" fill="var(--vap-elevated)" />
      <rect x="7" y="15" width="14" height="1.4" fill="var(--vap-elevated)" />
      <line x1="3" y1="19" x2="25" y2="19" stroke="var(--vap-cyan-text)" strokeWidth="1.5" />
      <line x1="9" y1="19" x2="5" y2="25" stroke="var(--vap-magenta)" strokeWidth="1.25" />
      <line x1="14" y1="19" x2="14" y2="25" stroke="var(--vap-magenta)" strokeWidth="1.25" />
      <line x1="19" y1="19" x2="23" y2="25" stroke="var(--vap-magenta)" strokeWidth="1.25" />
    </svg>
  );
}

/**
 * Calibrated 1.75px Synthwave Icon wrapper over lucide-react.
 */
export type VaporIconSize = "xs" | "sm" | "md" | "lg";

const VAPOR_ICON_SPEC: Record<VaporIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function VaporIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: VaporIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = VAPOR_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Iconic VHS On-Screen Display (OSD) Timestamp Badge.
 * High-contrast backing ensures >= 7:1 AA/AAA legibility in both Midnight Plum & Mallsoft Light.
 */
export type VhsMode = "PLAY" | "PAUSE" | "FF" | "REC";

export function VaporVhsOsd({
  mode = "PLAY",
  timestamp = "1987-11-22",
  channel = "SP · CH-03",
  className = "",
}: {
  mode?: VhsMode;
  timestamp?: string;
  channel?: string;
  className?: string;
}) {
  const glyph =
    mode === "PLAY" ? "▶" : mode === "PAUSE" ? "❚❚" : mode === "FF" ? "▶▶" : "●";
  const accentColor =
    mode === "REC"
      ? "var(--vap-magenta-text)"
      : mode === "FF"
        ? "var(--vap-gold-text)"
        : "var(--vap-cyan-text)";

  return (
    <div
      style={{
        backgroundColor: "var(--vap-inset)",
        borderColor: "var(--vap-border-strong)",
      }}
      className={`vap-mono inline-flex max-w-full flex-wrap items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] ${className}`}
    >
      <span style={{ color: accentColor }} className="inline-flex items-center gap-1">
        <span>{mode}</span>
        <span>{glyph}</span>
      </span>
      <span className="text-[var(--vap-ink)]">{timestamp}</span>
      <span className="hidden text-[var(--vap-ink-muted)] sm:inline">{channel}</span>
    </div>
  );
}

/**
 * Pure CSS 3D Perspective Laser Grid Horizon + Segmented Outrun Sunset Sun + Wireframe Peaks.
 * Strictly overflow-hidden so 390px mobile viewports remain 0px horizontal overflow.
 */
export function VaporHorizonBackdrop({
  speed = "cruise",
  scanlines = true,
  accent = "magenta",
  osdMode = "PLAY",
  osdTimestamp = "1987-11-22",
  channel = "STEREO HI-FI",
  heightClass = "h-52 sm:h-64",
}: {
  speed?: "cruise" | "turbo" | "paused";
  scanlines?: boolean;
  accent?: "magenta" | "cyan" | "gold";
  osdMode?: VhsMode;
  osdTimestamp?: string;
  channel?: string;
  heightClass?: string;
}) {
  const gridOverrideColor =
    accent === "cyan"
      ? "var(--vap-cyan-border)"
      : accent === "gold"
        ? "var(--vap-gold-border)"
        : undefined;

  const planeAnim =
    speed === "turbo"
      ? "vap-grid-turbo"
      : speed === "cruise"
        ? "vap-grid-cruise"
        : "";

  return (
    <div
      style={{ borderColor: "var(--vap-magenta-border)" }}
      className={`relative w-full overflow-hidden rounded-[8px] border-[1.5px] ${heightClass}`}
    >
      {/* Upper Sky with Segmented Outrun Sunset Sun */}
      <div className="vap-horizon-sky relative flex h-[56%] w-full items-end justify-center overflow-hidden">
        {/* Crisp starfield dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 14% 24%, var(--vap-ink) 1px, transparent 1.5px), radial-gradient(circle at 82% 18%, var(--vap-ink) 1px, transparent 1.5px), radial-gradient(circle at 66% 36%, var(--vap-cyan-text) 1px, transparent 1.5px), radial-gradient(circle at 28% 42%, var(--vap-ink) 1px, transparent 1.5px)",
          }}
        />

        {/* Segmented Horizontal-Stripe Outrun Sunset Disc */}
        <div
          aria-hidden="true"
          className="vap-sun-disc relative z-10 -mb-6 h-28 w-28 sm:-mb-8 sm:h-36 sm:w-36"
        />

        {/* Clean-room Wireframe Synth Mountains */}
        <svg
          viewBox="0 0 600 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 w-full sm:h-18"
        >
          <polygon
            points="0,90 78,26 155,90"
            fill="var(--vap-mountain-fill)"
            stroke="var(--vap-mountain-stroke)"
            strokeWidth="1.5"
          />
          <polygon
            points="110,90 198,18 282,90"
            fill="var(--vap-mountain-fill)"
            stroke="var(--vap-magenta)"
            strokeWidth="1.5"
          />
          <polygon
            points="330,90 426,22 518,90"
            fill="var(--vap-mountain-fill)"
            stroke="var(--vap-magenta)"
            strokeWidth="1.5"
          />
          <polygon
            points="455,90 540,34 600,90"
            fill="var(--vap-mountain-fill)"
            stroke="var(--vap-mountain-stroke)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Top-left VHS OSD Overlay */}
        <div className="absolute top-3 left-3 z-30">
          <VaporVhsOsd mode={osdMode} timestamp={osdTimestamp} channel={channel} />
        </div>
      </div>

      {/* Glowing Horizon Seam */}
      <div
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, var(--vap-cyan) 0%, var(--vap-magenta) 50%, var(--vap-gold) 100%)",
        }}
        className="relative z-30 h-[2px] w-full"
      />

      {/* Lower 3D Perspective Laser Grid Plane */}
      <div className="vap-grid-stage relative h-[44%] w-full">
        <div
          aria-hidden="true"
          style={
            gridOverrideColor
              ? ({ "--vap-grid-override": gridOverrideColor } as React.CSSProperties)
              : undefined
          }
          className={`vap-grid-plane ${planeAnim}`}
        />
      </div>

      {/* Optional Subtle CRT Scanline Layer */}
      {scanlines ? (
        <div
          aria-hidden="true"
          className="vap-scanlines pointer-events-none absolute inset-0 z-40"
        />
      ) : null}
    </div>
  );
}

/**
 * Synthwave Neon Turntable / Tape Spool Loading Indicator (prefers-reduced-motion safe).
 */
export function VaporLoader({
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
      className={`vap-mono inline-flex shrink-0 items-center gap-1.5 ${className}`}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        className="vap-loader-spin shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.5"
        />
        <path
          d="M12 3a9 9 0 0 1 8.49 6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
        />
      </svg>
      {label ? <span className="text-[11px] font-semibold uppercase">{label}</span> : null}
    </span>
  );
}

/**
 * WCAG AA+ Calibrated Synthwave Button:
 * - magenta: deep #c81766 / #b8115c fill + #ffffff text (>= 5.57:1)
 * - cyan: electric #00f0ff fill + #0d0221 dark text (13.8:1)
 * - gold: sunset #ffbe0b fill + #0d0221 dark text (11.7:1)
 * - chrome: surface deck + strong neon/plum border + primary ink
 */
export interface VaporButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "magenta" | "cyan" | "gold" | "chrome";
  size?: "sm" | "md";
  loading?: boolean;
}

export function VaporButton({
  variant = "magenta",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: VaporButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[11px] tracking-[0.05em] gap-1.5"
      : "h-10 px-4 text-xs tracking-[0.05em] gap-1.5";

  const styleMap: Record<NonNullable<VaporButtonProps["variant"]>, React.CSSProperties> = {
    magenta: {
      backgroundColor: "var(--vap-magenta-fill)",
      color: "var(--vap-on-magenta)",
      borderColor: "var(--vap-magenta-border)",
    },
    cyan: {
      backgroundColor: "var(--vap-cyan-fill)",
      color: "var(--vap-on-cyan)",
      borderColor: "var(--vap-cyan-border)",
    },
    gold: {
      backgroundColor: "var(--vap-gold-fill)",
      color: "var(--vap-on-gold)",
      borderColor: "var(--vap-gold-border)",
    },
    chrome: {
      backgroundColor: "var(--vap-elevated)",
      color: "var(--vap-ink)",
      borderColor: "var(--vap-border-strong)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={styleMap[variant]}
      className={[
        "vap-snap vap-mono inline-flex cursor-pointer select-none items-center justify-center rounded-[4px] border-[1.5px] font-bold uppercase whitespace-nowrap",
        "hover:brightness-105 active:translate-y-[1px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <VaporLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Chrome-bordered Synthwave Text Input with accessible validation error & focus-visible ring.
 */
export interface VaporInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string | null;
}

export function VaporInput({
  id,
  label,
  helper,
  error,
  className = "",
  ...props
}: VaporInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="vap-mono mb-1.5 block text-[11px] font-semibold uppercase text-[var(--vap-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errId : undefined}
        style={{
          backgroundColor: "var(--vap-inset)",
          borderColor: hasError ? "var(--vap-magenta)" : "var(--vap-border-strong)",
          color: "var(--vap-ink)",
        }}
        className="vap-mono w-full rounded-[4px] border-[1.5px] px-3 py-2 text-xs placeholder:text-[var(--vap-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)] disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      />
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{
            backgroundColor: "var(--vap-magenta-tint)",
            borderColor: "var(--vap-magenta-border)",
            color: "var(--vap-magenta-text)",
          }}
          className="vap-mono mt-1.5 rounded-[4px] border px-2.5 py-1 text-[11px] font-semibold"
        >
          {error}
        </p>
      ) : helper ? (
        <p className="vap-mono mt-1 text-[10px] text-[var(--vap-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

/**
 * Calibrated Vaporwave Badge (strict >= 4.5:1 AA in both Dark & Mallsoft Light).
 */
export function VaporBadge({
  tone = "cyan",
  solid = false,
  className = "",
  children,
}: {
  tone?: "magenta" | "cyan" | "gold" | "violet";
  solid?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const style: React.CSSProperties = solid
    ? tone === "magenta"
      ? {
          backgroundColor: "var(--vap-magenta-fill)",
          color: "var(--vap-on-magenta)",
          borderColor: "var(--vap-magenta-border)",
        }
      : tone === "cyan"
        ? {
            backgroundColor: "var(--vap-cyan-fill)",
            color: "var(--vap-on-cyan)",
            borderColor: "var(--vap-cyan-border)",
          }
        : tone === "gold"
          ? {
              backgroundColor: "var(--vap-gold-fill)",
              color: "var(--vap-on-gold)",
              borderColor: "var(--vap-gold-border)",
            }
          : {
              backgroundColor: "var(--vap-magenta-fill)",
              color: "var(--vap-on-magenta)",
              borderColor: "var(--vap-magenta-border)",
            }
    : tone === "magenta"
      ? {
          backgroundColor: "var(--vap-magenta-tint)",
          color: "var(--vap-magenta-text)",
          borderColor: "var(--vap-magenta-border)",
        }
      : tone === "cyan"
        ? {
            backgroundColor: "var(--vap-cyan-tint)",
            color: "var(--vap-cyan-text)",
            borderColor: "var(--vap-cyan-border)",
          }
        : tone === "gold"
          ? {
              backgroundColor: "var(--vap-gold-tint)",
              color: "var(--vap-gold-text)",
              borderColor: "var(--vap-gold-border)",
            }
          : {
              backgroundColor: "var(--vap-violet-tint)",
              color: "var(--vap-violet-text)",
              borderColor: "var(--vap-border-strong)",
            };

  return (
    <span
      style={style}
      className={`vap-mono inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Chrome-Framed Synth Panel with top metallic specular edge and optional neon trim.
 */
export function VaporChromeCard({
  accent = "none",
  className = "",
  children,
}: {
  accent?: "magenta" | "cyan" | "gold" | "none";
  className?: string;
  children: React.ReactNode;
}) {
  const ringClass =
    accent === "magenta"
      ? "vap-neon-magenta-ring"
      : accent === "cyan"
        ? "vap-neon-cyan-ring"
        : "";
  const borderTopColor =
    accent === "magenta"
      ? "var(--vap-magenta)"
      : accent === "cyan"
        ? "var(--vap-cyan-text)"
        : accent === "gold"
          ? "var(--vap-gold)"
          : undefined;

  return (
    <div
      style={{
        borderTopColor,
        borderTopWidth: accent !== "none" ? "2px" : undefined,
      }}
      className={`vap-chrome-panel rounded-[8px] ${ringClass} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Arcade Segmented Mode Switcher.
 */
export function VaporSegmented<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--vap-border-strong)",
        backgroundColor: "var(--vap-inset)",
      }}
      className={`inline-flex max-w-full flex-wrap gap-1 rounded-[6px] border p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={
              active
                ? {
                    backgroundColor: "var(--vap-magenta-fill)",
                    color: "var(--vap-on-magenta)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--vap-ink-secondary)",
                  }
            }
            className="vap-snap vap-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-semibold uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Illuminated Synth Hardware Toggle Switch.
 */
export function VaporSwitch({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--vap-cyan-border)" : "var(--vap-border-strong)",
        backgroundColor: checked ? "var(--vap-cyan-fill)" : "var(--vap-inset)",
      }}
      className="vap-snap relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-[4px] border-[1.5px] p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--vap-on-cyan)" : "var(--vap-ink-muted)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
        }}
        className="vap-snap block h-4 w-4 rounded-[2px]"
      />
    </button>
  );
}

export function VaporwavePrimitivesDemo({ locale = "zh" }: { locale?: VaporLocale } = {}) {
  const isZh = locale === "zh";

  // 1. 3D Laser Horizon Lab
  const [speed, setSpeed] = React.useState<"cruise" | "turbo" | "paused">("cruise");
  const [horizonAccent, setHorizonAccent] = React.useState<"magenta" | "cyan" | "gold">("magenta");
  const [scanlines, setScanlines] = React.useState(true);
  const [osdMode, setOsdMode] = React.useState<VhsMode>("PLAY");

  // 2. Hardware Switches & Boundary State Demo
  const [dolbyNr, setDolbyNr] = React.useState(true);
  const [chromeBevel, setChromeBevel] = React.useState(true);
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [demoFreqInput, setDemoFreqInput] = React.useState("FM-");

  // 3. Motion Lab
  const [motionFire, setMotionFire] = React.useState(false);

  const CONTRAST_PAIRS = [
    {
      name: isZh ? "深品红主操作" : "Deep Magenta Primary",
      bg: "var(--vap-magenta-fill)",
      fg: "var(--vap-on-magenta)",
      spec: "#C81766 / #FFFFFF",
      ratio: "5.6 : 1 AA+",
    },
    {
      name: isZh ? "电光青高频触发" : "Electric Cyan Trigger",
      bg: "var(--vap-cyan-fill)",
      fg: "var(--vap-on-cyan)",
      spec: "#00F0FF / #0D0221",
      ratio: "13.8 : 1 AAA",
    },
    {
      name: isZh ? "落日金街机徽章" : "Sunset Gold Trophy",
      bg: "var(--vap-gold-fill)",
      fg: "var(--vap-on-gold)",
      spec: "#FFBE0B / #0D0221",
      ratio: "11.7 : 1 AAA",
    },
  ];

  const MOTION_TRACKS = [
    {
      code: "01",
      label: isZh ? "街机按键瞬时响应 (80ms)" : "Arcade Detent Snap (80ms)",
      dur: 80,
      color: "var(--vap-cyan-fill)",
      spec: "80ms cubic-bezier(0.22, 1, 0.36, 1)",
    },
    {
      code: "02",
      label: isZh ? "霓虹灯管点亮 (180ms)" : "Neon Tube Ignition (180ms)",
      dur: 180,
      color: "var(--vap-magenta-fill)",
      spec: "180ms cubic-bezier(0.22, 1, 0.36, 1)",
    },
    {
      code: "03",
      label: isZh ? "卡带仓切换 (320ms)" : "Cassette Bay Shift (320ms)",
      dur: 320,
      color: "var(--vap-gold-fill)",
      spec: "320ms cubic-bezier(0.22, 1, 0.36, 1)",
    },
  ];

  return (
    <div className="vap-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Header */}
        <header
          style={{ borderColor: "var(--vap-border-strong)" }}
          className="mb-8 border-b pb-6"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <VaporBadge tone="magenta" solid>
              TN-BRAND-042
            </VaporBadge>
            <VaporBadge tone="cyan" solid>
              OUTRUN 1987
            </VaporBadge>
            <VaporBadge tone="gold" solid>
              WCAG AA+ NEON
            </VaporBadge>
          </div>
          <h1 className="vap-display text-[clamp(1.9rem,5vw,3.4rem)] font-extrabold leading-[1.08] text-[var(--vap-ink)]">
            {isZh ? "蒸汽波 / 80s 合成波 · 原语实验室" : "VAPORWAVE & SYNTHWAVE — PRIMITIVES"}
          </h1>
          <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--vap-ink-secondary)]">
            {isZh
              ? "将 1980 年代午夜李紫 Outrun 激光网格、分层落日圆盘、VHS 屏幕时间戳与浅色 Mallsoft 薰衣草奶油广场美学融为一体，全组件通过 AA 级高对比度校核。"
              : "Uniting midnight plum 1980s Outrun laser grids, segmented sunset discs, VHS OSD stamps, and Mallsoft lavender-cream daylight with verified WCAG AA+ neon legibility."}
          </p>
        </header>

        {/* SECTION 01: Interactive 3D Laser Horizon & Outrun Sunset Lab */}
        <section className="mb-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <VaporBadge tone="cyan" solid>
                01
              </VaporBadge>
              <h2 className="vap-display text-base font-bold sm:text-lg">
                {isZh ? "纯 CSS 3D 透视激光网格与落日实验室" : "3D Perspective Laser Grid & Sunset Lab"}
              </h2>
            </div>
            <VaporSegmented
              value={speed}
              onChange={setSpeed}
              options={[
                { value: "cruise", label: isZh ? "巡航" : "CRUISE" },
                { value: "turbo", label: isZh ? "涡轮加速" : "TURBO" },
                { value: "paused", label: isZh ? "静止" : "STATIC" },
              ]}
            />
          </div>

          <VaporChromeCard accent="magenta" className="p-4 sm:p-5">
            <VaporHorizonBackdrop
              speed={speed}
              scanlines={scanlines}
              accent={horizonAccent}
              osdMode={osdMode}
              osdTimestamp="1987-11-22"
              channel="SP · 60HZ"
            />

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="min-w-0 space-y-2">
                <div className="vap-mono text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                  {isZh ? "激光网格色温" : "LASER GRID HUE"}
                </div>
                <VaporSegmented
                  value={horizonAccent}
                  onChange={setHorizonAccent}
                  options={[
                    { value: "magenta", label: isZh ? "霓虹品红" : "MAGENTA" },
                    { value: "cyan", label: isZh ? "电光青" : "CYAN" },
                    { value: "gold", label: isZh ? "落日金" : "GOLD" },
                  ]}
                />
              </div>

              <div className="min-w-0 space-y-2">
                <div className="vap-mono text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                  {isZh ? "VHS 状态戳" : "VHS OSD MODE"}
                </div>
                <VaporSegmented
                  value={osdMode}
                  onChange={setOsdMode}
                  options={[
                    { value: "PLAY", label: "PLAY" },
                    { value: "PAUSE", label: "PAUSE" },
                    { value: "FF", label: "FF" },
                    { value: "REC", label: "REC" },
                  ]}
                />
              </div>

              <div className="min-w-0 flex items-center justify-between gap-3 rounded-[6px] border border-[var(--vap-border)] bg-[var(--vap-elevated)] px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--vap-ink)]">
                    {isZh ? "CRT 扫描线叠加" : "CRT Scanline Filter"}
                  </div>
                  <div className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                    {scanlines ? "ALPHA <= 0.065 · SAFE" : "BYPASSED"}
                  </div>
                </div>
                <VaporSwitch
                  checked={scanlines}
                  onChange={setScanlines}
                  ariaLabel={isZh ? "开关扫描线" : "Toggle CRT scanlines"}
                />
              </div>
            </div>
          </VaporChromeCard>
        </section>

        {/* SECTION 02: WCAG AA+ Neon Buttons, Badges & Contrast Matrix */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <VaporBadge tone="magenta" solid>
              02
            </VaporBadge>
            <h2 className="vap-display text-base font-bold sm:text-lg">
              {isZh ? "AA+ 霓虹按钮、徽章与对比度矩阵" : "WCAG AA+ Neon Controls & Contrast Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <VaporChromeCard accent="cyan" className="min-w-0 space-y-5 p-5 lg:col-span-6">
              <div className="vap-mono text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                {isZh ? "霓虹主操作与铬金按钮" : "NEON TRIGGERS & CHROME ACTIONS"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <VaporButton variant="magenta">
                  <VaporIcon icon={Play} size="xs" />
                  <span>{isZh ? "启动合成器" : "LAUNCH SYNTH"}</span>
                </VaporButton>
                <VaporButton variant="cyan">
                  <VaporIcon icon={Zap} size="xs" />
                  <span>{isZh ? "电光涡轮" : "TURBO GRID"}</span>
                </VaporButton>
                <VaporButton variant="gold">
                  <VaporIcon icon={Flame} size="xs" />
                  <span>{isZh ? "落日通票" : "SUNSET PASS"}</span>
                </VaporButton>
                <VaporButton variant="chrome">
                  <VaporIcon icon={Radio} size="xs" />
                  <span>{isZh ? "铬金线框" : "CHROME DECK"}</span>
                </VaporButton>
              </div>

              <div className="flex flex-wrap gap-2">
                <VaporBadge tone="magenta">FM 88.4</VaporBadge>
                <VaporBadge tone="cyan">STEREO HI-FI</VaporBadge>
                <VaporBadge tone="gold">1987 EDITION</VaporBadge>
                <VaporBadge tone="violet">MALLSOFT</VaporBadge>
              </div>

              <div
                style={{ borderColor: "var(--vap-border)" }}
                className="space-y-3 border-t pt-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[var(--vap-ink)]">
                      {isZh ? "Dolby B 模拟降噪" : "Dolby B Analog Noise Reduction"}
                    </div>
                    <div className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                      {dolbyNr ? "TAPE HISS FILTER: ACTIVE" : "RAW CASSETTE SIGNAL"}
                    </div>
                  </div>
                  <VaporSwitch
                    checked={dolbyNr}
                    onChange={setDolbyNr}
                    ariaLabel={isZh ? "切换模拟降噪" : "Toggle Dolby NR"}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[var(--vap-ink)]">
                      {isZh ? "铬金镜面顶边高光" : "Chrome Specular Rim Highlight"}
                    </div>
                    <div className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                      {chromeBevel ? "INSET 1PX CHROME RIM ON" : "FLAT BORDER MODE"}
                    </div>
                  </div>
                  <VaporSwitch
                    checked={chromeBevel}
                    onChange={setChromeBevel}
                    ariaLabel={isZh ? "切换铬金高光" : "Toggle chrome rim"}
                  />
                </div>
              </div>
            </VaporChromeCard>

            <VaporChromeCard accent="gold" className="min-w-0 p-5 lg:col-span-6">
              <div className="vap-mono mb-4 text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                {isZh ? "高对比度霓虹配色规范表" : "VERIFIED AA/AAA NEON PAIRINGS"}
              </div>
              <div className="space-y-3">
                {CONTRAST_PAIRS.map((pair) => (
                  <div
                    key={pair.spec}
                    style={{
                      backgroundColor: pair.bg,
                      color: pair.fg,
                      borderColor: "var(--vap-border)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-4 py-3"
                  >
                    <div>
                      <div className="text-xs font-bold">{pair.name}</div>
                      <div className="vap-mono text-[11px] opacity-90">{pair.spec}</div>
                    </div>
                    <span className="vap-mono rounded-[4px] border border-current px-2 py-0.5 text-[11px] font-bold">
                      {pair.ratio}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[var(--vap-ink-secondary)]">
                {isZh
                  ? "电光青与落日金表面强制配深午夜紫 #0d0221 文字（>11:1）；深品红 #c81766 配纯白文字（>5.5:1），确保暗色霓虹与浅色 Mallsoft 双模式全部清晰锐利。"
                  : "Bright Electric Cyan and Sunset Gold always take #0d0221 Midnight Plum ink (>11:1), while Deep Magenta #c81766 takes pure white (>5.5:1) for effortless legibility in both Dark and Light modes."}
              </p>
            </VaporChromeCard>
          </div>

          {/* Boundary States Showcase: Loading, Disabled, Validation Error */}
          <VaporChromeCard accent="none" className="mt-5 p-5">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-6">
                <div className="vap-mono text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                  {isZh ? "加载与禁用边界态 · LOADING & DISABLED" : "LOADING & DISABLED BOUNDARY STATES"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <VaporButton
                    size="sm"
                    variant="cyan"
                    loading={demoLoading}
                    onClick={() => {
                      setDemoLoading(true);
                      window.setTimeout(() => setDemoLoading(false), 1200);
                    }}
                  >
                    <span>
                      {demoLoading
                        ? isZh
                          ? "调频锁定中…"
                          : "TUNING…"
                        : isZh
                          ? "触发调频加载态"
                          : "TRIGGER LOADING"}
                    </span>
                  </VaporButton>
                  <VaporButton size="sm" variant="magenta" loading>
                    <span>{isZh ? "读取磁带中" : "BUFFERING"}</span>
                  </VaporButton>
                  <VaporButton size="sm" variant="chrome" disabled>
                    <span>{isZh ? "禁用锁定" : "DISABLED"}</span>
                  </VaporButton>
                  <VaporLoader
                    size="sm"
                    label={isZh ? "同步中" : "SYNC"}
                    className="text-[var(--vap-cyan-text)]"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <VaporInput
                  label={isZh ? "FM 频段输入校验态 (ERROR STATE)" : "FM FREQUENCY VALIDATION"}
                  value={demoFreqInput}
                  onChange={(e) => setDemoFreqInput(e.target.value)}
                  placeholder="FM-88.4"
                  error={
                    !/^FM-\d{2,3}\.\d$/.test(demoFreqInput.trim())
                      ? isZh
                        ? "格式需为 FM-88.4（含小数频段）"
                        : "Use FM-88.4 format (band with decimal)"
                      : null
                  }
                  helper={isZh ? "频段格式有效：已锁定立体声载波" : "Valid FM carrier frequency"}
                />
              </div>
            </div>
          </VaporChromeCard>
        </section>

        {/* SECTION 03: Iconography & Synth Motion Lab */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <VaporBadge tone="gold" solid>
                03
              </VaporBadge>
              <h2 className="vap-display text-base font-bold sm:text-lg">
                {isZh ? "1.75px 街机图标矩阵与合成波动效赛道" : "1.75px Synth Iconography & Motion Tracks"}
              </h2>
            </div>
            <VaporButton size="sm" variant="cyan" onClick={() => setMotionFire((v) => !v)}>
              <VaporIcon icon={motionFire ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "触发轨道脉冲" : "FIRE SYNTH PULSE"}</span>
            </VaporButton>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <VaporChromeCard accent="none" className="min-w-0 p-5 lg:col-span-5">
              <div className="vap-mono mb-3 flex items-center justify-between text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                <span>{isZh ? "复古硬件图标组" : "SYNTH HARDWARE ICONS"}</span>
                <span>1.75PX</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { icon: Radio, name: "FM" },
                  { icon: Disc3, name: "TAPE" },
                  { icon: Gamepad2, name: "ARCADE" },
                  { icon: Tv, name: "CRT" },
                  { icon: Headphones, name: "HIFI" },
                  { icon: Gauge, name: "TURBO" },
                  { icon: Volume2, name: "EQ" },
                  { icon: FastForward, name: "FFWD" },
                  { icon: Pause, name: "PAUSE" },
                  { icon: Layers, name: "GRID" },
                  { icon: SlidersHorizontal, name: "MIX" },
                  { icon: Shield, name: "PASS" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      borderColor: "var(--vap-border)",
                      backgroundColor: "var(--vap-elevated)",
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-[4px] border py-2.5"
                  >
                    <VaporIcon icon={item.icon} size="md" className="text-[var(--vap-cyan-text)]" />
                    <span className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </VaporChromeCard>

            <VaporChromeCard accent="none" className="min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="vap-mono flex items-center justify-between text-[11px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                <span>{isZh ? "合成器触发时间曲线" : "ANALOG DETENT TIMING TRACKS"}</span>
                <span className="inline-flex items-center gap-1 text-[var(--vap-magenta-text)]">
                  <VaporIcon icon={Sparkles} size="xs" />
                  <span>REDUCED-MOTION SAFE</span>
                </span>
              </div>
              {MOTION_TRACKS.map((tr) => (
                <div key={tr.code} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--vap-ink)]">
                      <span className="vap-mono mr-2 text-[var(--vap-cyan-text)]">{tr.code}</span>
                      {tr.label}
                    </span>
                    <span className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                      {tr.spec}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--vap-inset)",
                      borderColor: "var(--vap-border)",
                    }}
                    className="h-6 w-full overflow-hidden rounded-[4px] border p-0.5"
                  >
                    <div
                      style={{
                        width: "40px",
                        backgroundColor: tr.color,
                        transform: motionFire ? "translateX(220px)" : "translateX(0px)",
                        transition: `transform ${tr.dur}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      }}
                      className="h-full rounded-[2px]"
                    />
                  </div>
                </div>
              ))}
            </VaporChromeCard>
          </div>
        </section>
      </div>
    </div>
  );
}

export default VaporwavePrimitivesDemo;
