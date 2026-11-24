import {
  AlertCircle,
  Check,
  Disc,
  Flame,
  Grid2x2,
  Heart,
  Layers,
  Music,
  Palette,
  Play,
  Radio,
  Shapes,
  Shuffle,
  Sliders,
  Smile,
  Sparkles,
  Star,
  Ticket,
  Zap,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
export type MemTone = "yellow" | "coral" | "teal" | "royal" | "berry" | "tangerine" | "paper";
export type MemPattern = "polka" | "zebra" | "squiggle" | "terrazzo" | "grid";
export type MemShapeKind = "squiggle" | "arch" | "zigzag" | "confetti" | "bowtie" | "burst";

/**
 * Clean-room 1980s Memphis geometric totem brand mark.
 */
export function MemBrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="38"
        height="38"
        rx="8"
        fill="var(--mem-yellow)"
        stroke="var(--mem-border)"
        strokeWidth="2.4"
      />
      <circle
        cx="15"
        cy="15"
        r="6"
        fill="var(--mem-teal)"
        stroke="var(--mem-on-yellow)"
        strokeWidth="2.2"
      />
      <polygon
        points="29,9 36,22 22,22"
        fill="var(--mem-coral)"
        stroke="var(--mem-on-yellow)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9 32C12 27.5 15 27.5 18 32C21 36.5 24 36.5 27 32C30 27.5 33 27.5 35 31"
        stroke="var(--mem-on-yellow)"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Animated SVG Squiggle Wave Divider — signature 1980s Memphis graphic rhythm.
 */
export function MemSquiggleDivider({
  color = "var(--mem-coral)",
  animated = true,
  className = "",
}: {
  color?: string;
  animated?: boolean;
  className?: string;
}) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 480 20"
        fill="none"
        preserveAspectRatio="none"
        className={`h-4 w-[108%] max-w-none ${animated ? "mem-squiggle-anim" : ""}`}
      >
        <path
          d="M2 10 Q 17 2, 32 10 T 62 10 T 92 10 T 122 10 T 152 10 T 182 10 T 212 10 T 242 10 T 272 10 T 302 10 T 332 10 T 362 10 T 392 10 T 422 10 T 452 10 T 482 10"
          stroke={color}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Crisp diagonal Zebra-Stripe corner ribbon strip.
 */
export function MemZebraRibbon({ className = "h-3 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mem-pattern-zebra border-y-2 border-[var(--mem-border)] ${className}`}
    />
  );
}

/**
 * Chunky 2.25px graphic icon wrapper over lucide-react.
 */
export type MemIconSize = "xs" | "sm" | "md" | "lg";

const MEM_ICON_SPECS: Record<MemIconSize, { px: number; stroke: number }> = {
  xs: { px: 15, stroke: 2.35 },
  sm: { px: 18, stroke: 2.25 },
  md: { px: 21, stroke: 2.25 },
  lg: { px: 26, stroke: 2.2 },
};

export function MemIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MemIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MEM_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Ettore Sottsass / 1980s Memphis geometric SVG stamps.
 */
export function MemShapeStamp({
  kind,
  className = "h-12 w-12",
}: {
  kind: MemShapeKind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {kind === "squiggle" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-yellow)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.4"
          />
          <path
            d="M11 28 C15 18, 20 18, 24 25 C28 32, 33 32, 37 21"
            stroke="var(--mem-on-yellow)"
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="14"
            cy="14"
            r="3"
            fill="var(--mem-coral)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="1.8"
          />
        </g>
      ) : null}
      {kind === "arch" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-teal)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.4"
          />
          <path
            d="M12 36 V24 C12 17.4 17.4 12 24 12 C30.6 12 36 17.4 36 24 V36 H29 V24 C29 21.2 26.8 19 24 19 C21.2 19 19 21.2 19 24 V36 Z"
            fill="var(--mem-yellow)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
      {kind === "zigzag" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-coral)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.4"
          />
          <polyline
            points="11,33 17,15 24,29 31,13 37,31"
            stroke="var(--mem-yellow)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="11,33 17,15 24,29 31,13 37,31"
            stroke="var(--mem-on-yellow)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
      {kind === "confetti" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-surface)"
            stroke="var(--mem-border)"
            strokeWidth="2.4"
          />
          <circle
            cx="15"
            cy="16"
            r="4.5"
            fill="var(--mem-coral)"
            stroke="var(--mem-border)"
            strokeWidth="2"
          />
          <rect
            x="25"
            y="11"
            width="10"
            height="10"
            rx="2"
            transform="rotate(14 25 11)"
            fill="var(--mem-yellow)"
            stroke="var(--mem-border)"
            strokeWidth="2"
          />
          <polygon
            points="15,27 23,37 9,37"
            fill="var(--mem-teal)"
            stroke="var(--mem-border)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle
            cx="33"
            cy="33"
            r="4"
            fill="var(--mem-royal)"
            stroke="var(--mem-border)"
            strokeWidth="2"
          />
        </g>
      ) : null}
      {kind === "bowtie" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-royal)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.4"
          />
          <polygon
            points="11,14 24,24 11,34"
            fill="var(--mem-yellow)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon
            points="37,14 24,24 37,34"
            fill="var(--mem-tangerine)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24"
            r="3.5"
            fill="var(--mem-on-royal)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2"
          />
        </g>
      ) : null}
      {kind === "burst" ? (
        <g>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="10"
            fill="var(--mem-tangerine)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.4"
          />
          <polygon
            points="24,9 28,18 38,16 31,24 37,33 27,31 24,40 20,31 10,33 17,24 11,16 20,18"
            fill="var(--mem-yellow)"
            stroke="var(--mem-on-yellow)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
    </svg>
  );
}

type CardSurfaceTone =
  | "paper"
  | "soft-yellow"
  | "soft-coral"
  | "soft-teal"
  | "soft-royal"
  | "soft-tangerine";

const CARD_SURFACE_MAP: Record<CardSurfaceTone, string> = {
  paper: "var(--mem-surface)",
  "soft-yellow": "var(--mem-yellow-soft)",
  "soft-coral": "var(--mem-coral-soft)",
  "soft-teal": "var(--mem-teal-soft)",
  "soft-royal": "var(--mem-royal-soft)",
  "soft-tangerine": "var(--mem-tangerine-soft)",
};

/**
 * Crisp 2px ink-bordered Memphis Pop graphic card with optional Zebra ribbon trim.
 */
export function MemCard({
  tone = "paper",
  ribbon = false,
  className = "",
  style,
  children,
}: {
  tone?: CardSurfaceTone;
  ribbon?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: CARD_SURFACE_MAP[tone],
        borderColor: "var(--mem-border)",
        boxShadow: "var(--mem-shadow-md)",
        ...style,
      }}
      className={`relative overflow-hidden rounded-2xl border-2 text-[var(--mem-ink)] ${className}`}
    >
      {ribbon ? (
        <div
          aria-hidden="true"
          className="mem-pattern-zebra absolute top-0 right-0 h-4 w-24 border-b-2 border-l-2 border-[var(--mem-border)]"
        />
      ) : null}
      {children}
    </div>
  );
}

/**
 * High-energy Memphis button with STRICT locked WCAG AA+ ink pairings and pop loading state.
 */
export interface MemButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: MemTone;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const MEM_FILL_LOCK: Record<MemTone, { bg: string; color: string }> = {
  yellow: { bg: "var(--mem-yellow)", color: "var(--mem-on-yellow)" },
  coral: { bg: "var(--mem-coral)", color: "var(--mem-on-coral)" },
  teal: { bg: "var(--mem-teal)", color: "var(--mem-on-teal)" },
  tangerine: { bg: "var(--mem-tangerine)", color: "var(--mem-on-tangerine)" },
  royal: { bg: "var(--mem-royal-fill)", color: "var(--mem-on-royal)" },
  berry: { bg: "var(--mem-berry)", color: "var(--mem-on-berry)" },
  paper: { bg: "var(--mem-surface)", color: "var(--mem-ink)" },
};

export function MemButton({
  tone = "yellow",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...props
}: MemButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs rounded-xl"
      : size === "lg"
        ? "min-h-[48px] px-6 py-2.5 text-sm rounded-2xl"
        : "min-h-[42px] px-4.5 py-2 text-sm rounded-xl";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--mem-font-display)",
        backgroundColor: MEM_FILL_LOCK[tone].bg,
        color: MEM_FILL_LOCK[tone].color,
        ...style,
      }}
      className={[
        "mem-pop-btn inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-extrabold tracking-[-0.01em]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mem-royal)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          <span className="mem-tilt-float h-2 w-2 rounded-full border border-current bg-current" />
          <span className="h-2 w-2 rotate-45 border border-current" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Playful 1980s geometric 3-shape Memphis Pop loader with status announcement.
 */
export function MemSpinner({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        backgroundColor: "var(--mem-surface)",
        borderColor: "var(--mem-border)",
        boxShadow: "var(--mem-shadow-sm)",
      }}
      className={`inline-flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold text-[var(--mem-ink)] ${className}`}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-1.5">
        <span
          style={{ backgroundColor: "var(--mem-yellow)", borderColor: "var(--mem-border)" }}
          className="mem-tilt-float h-3 w-3 rounded-full border-2"
        />
        <span
          style={{ backgroundColor: "var(--mem-coral)", borderColor: "var(--mem-border)" }}
          className="mem-pop-in h-3 w-3 rotate-45 border-2"
        />
        <span
          style={{ backgroundColor: "var(--mem-teal)", borderColor: "var(--mem-border)" }}
          className="mem-tilt-float h-3 w-3 rounded-[2px] border-2"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </div>
  );
}

/**
 * Crisp 2px ink-bordered Memphis input with focus-visible royal outline and Coral Pop error alert.
 */
export interface MemInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function MemInput({ label, error, icon, id, className = "", ...props }: MemInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--mem-ink-secondary)]"
        >
          {icon}
          <span>{label}</span>
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderColor: error ? "var(--mem-coral)" : "var(--mem-border)",
          backgroundColor: error ? "var(--mem-coral-soft)" : "var(--mem-surface-alt)",
          boxShadow: error ? "3px 3px 0 var(--mem-coral)" : "none",
        }}
        className={[
          "w-full rounded-xl border-2 px-3.5 py-2 text-sm font-bold text-[var(--mem-ink)] placeholder:text-[var(--mem-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mem-royal)]",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-extrabold text-[var(--mem-coral-ink)]"
        >
          <MemIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Crisp 2px-bordered Memphis Pop badge with locked WCAG contrast.
 */
export function MemBadge({
  tone = "yellow",
  className = "",
  children,
}: {
  tone?: MemTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      style={{
        fontFamily: "var(--mem-font-display)",
        backgroundColor: MEM_FILL_LOCK[tone].bg,
        color: MEM_FILL_LOCK[tone].color,
        borderColor: "var(--mem-border)",
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-0.5 text-xs font-extrabold ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Chunky 2px-ink Memphis toggle switch.
 */
export function MemToggle({
  checked,
  onChange,
  label,
  description,
  tone = "teal",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  tone?: "teal" | "yellow" | "coral" | "royal";
}) {
  const trackBg =
    tone === "yellow"
      ? "var(--mem-yellow)"
      : tone === "coral"
        ? "var(--mem-coral)"
        : tone === "royal"
          ? "var(--mem-royal-fill)"
          : "var(--mem-teal)";

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="truncate text-sm font-bold text-[var(--mem-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--mem-ink-muted)]">{description}</div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? trackBg : "var(--mem-surface-alt)",
          borderColor: "var(--mem-border)",
          boxShadow: "2px 2px 0 var(--mem-shadow-ink)",
        }}
        className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mem-royal)]"
      >
        <span
          style={{
            transform: checked ? "translateX(24px)" : "translateX(0px)",
            transition: "transform 280ms var(--mem-ease-pop)",
            backgroundColor: "var(--mem-on-royal)",
            borderColor: "var(--mem-on-yellow)",
          }}
          className="flex h-6 w-6 items-center justify-center rounded-full border-2"
        >
          {checked ? (
            <Check size={12} strokeWidth={3} style={{ color: "var(--mem-on-yellow)" }} />
          ) : null}
        </span>
      </button>
    </div>
  );
}

export default function MemphisPopPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Section 1: Live Pattern Fill Explorer
  const [pattern, setPattern] = React.useState<MemPattern>("terrazzo");
  const [backdropTint, setBackdropTint] = React.useState<CardSurfaceTone>("paper");
  const [showRibbon, setShowRibbon] = React.useState(true);

  // Section 2: Memphis Shape Composer
  const [activeShapes, setActiveShapes] = React.useState<MemShapeKind[]>([
    "squiggle",
    "arch",
    "zigzag",
    "burst",
  ]);
  const [tiltStep, setTiltStep] = React.useState(0);

  // Section 3: Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceEnd, setRaceEnd] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);

  const toggleShape = (kind: MemShapeKind) => {
    setActiveShapes((prev) =>
      prev.includes(kind)
        ? prev.length > 1
          ? prev.filter((k) => k !== kind)
          : prev
        : [...prev, kind]
    );
  };

  const swatches = [
    {
      name: isZh ? "金丝雀黄" : "Canary Yellow",
      hex: "#FFD23F",
      bg: "#ffd23f",
      ink: "#181828",
      ratio: "12.1:1",
    },
    {
      name: isZh ? "珊瑚波普" : "Coral Pop",
      hex: "#FF4D6D",
      bg: "#ff4d6d",
      ink: "#181828",
      ratio: "5.4:1",
    },
    {
      name: isZh ? "薄荷青绿" : "Teal Mint",
      hex: "#2EC4B6",
      bg: "#2ec4b6",
      ink: "#181828",
      ratio: "8.1:1",
    },
    {
      name: isZh ? "皇家蓝" : "Royal Pop",
      hex: "#2D4AE0",
      bg: "#2d4ae0",
      ink: "#ffffff",
      ratio: "6.6:1",
    },
    {
      name: isZh ? "橘子橙" : "Tangerine",
      hex: "#FF8C42",
      bg: "#ff8c42",
      ink: "#181828",
      ratio: "7.6:1",
    },
    {
      name: isZh ? "深莓红" : "Deep Berry",
      hex: "#C9184A",
      bg: "#c9184a",
      ink: "#ffffff",
      ratio: "5.7:1",
    },
  ];

  const patternMeta: Record<MemPattern, { zh: string; en: string; cls: string; token: string }> = {
    polka: {
      zh: "波点填充",
      en: "Polka Dots",
      cls: "mem-pattern-polka",
      token: ".mem-pattern-polka",
    },
    zebra: {
      zh: "斑马斜纹",
      en: "Zebra Stripes",
      cls: "mem-pattern-zebra",
      token: ".mem-pattern-zebra",
    },
    squiggle: {
      zh: "波浪律动",
      en: "Squiggle Waves",
      cls: "mem-pattern-grid",
      token: "<MemSquiggleDivider />",
    },
    terrazzo: {
      zh: "水磨石彩屑",
      en: "Terrazzo Confetti",
      cls: "mem-pattern-terrazzo",
      token: ".mem-pattern-terrazzo",
    },
    grid: { zh: "米兰方格", en: "Milan Grid", cls: "mem-pattern-grid", token: ".mem-pattern-grid" },
  };

  const allShapes: { kind: MemShapeKind; zh: string; en: string }[] = [
    { kind: "squiggle", zh: "波浪线", en: "Squiggle" },
    { kind: "arch", zh: "拱门柱", en: "Arch" },
    { kind: "zigzag", zh: "闪电折线", en: "Zigzag" },
    { kind: "confetti", zh: "水磨石", en: "Confetti" },
    { kind: "bowtie", zh: "几何领结", en: "Bowtie" },
    { kind: "burst", zh: "波普星爆", en: "Pop Burst" },
  ];

  const iconGrid = [
    { icon: Zap, label: isZh ? "能量" : "Energy", tone: "yellow" as MemTone },
    { icon: Music, label: isZh ? "合成器" : "Synth", tone: "teal" as MemTone },
    { icon: Ticket, label: isZh ? "门票" : "Ticket", tone: "coral" as MemTone },
    { icon: Disc, label: isZh ? "黑胶" : "Vinyl", tone: "royal" as MemTone },
    { icon: Flame, label: isZh ? "现场" : "Live", tone: "tangerine" as MemTone },
    { icon: Radio, label: isZh ? "电台" : "Radio", tone: "berry" as MemTone },
    { icon: Heart, label: isZh ? "收藏" : "Love", tone: "coral" as MemTone },
    { icon: Smile, label: isZh ? "玩趣" : "Fun", tone: "yellow" as MemTone },
  ];

  const rotations = [-6, 4, -3, 7, -5, 3];

  return (
    <div className="mem-canvas min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Intro */}
        <MemCard tone="paper" ribbon className="p-5 sm:p-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <MemBrandMark className="h-10 w-10 shrink-0" />
              <MemBadge tone="yellow">
                <MemIcon icon={Sparkles} size="xs" />
                TN-THEME-022 · MEMPHIS POP
              </MemBadge>
              <MemBadge tone="royal">1981 MILANO</MemBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--mem-font-display)" }}
              className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--mem-ink)] sm:text-3xl"
            >
              {isZh
                ? "孟菲斯波普 · 80 年代几何原语实验室"
                : "Memphis Pop · 1980s Geometry & Pattern Lab"}
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--mem-ink-secondary)]">
              {isZh
                ? "致敬埃托·索特萨斯与 1980 年代米兰波普精神：纯 CSS 波点、斑马纹、水磨石彩屑与动态波浪分隔线，配以 2px 硬墨描边与严苛锁定 >= 4.5:1 的高能量色块对比度。"
                : "Celebrate Ettore Sottsass and 1980s Milan graphic energy: pure CSS polka dots, zebra ribbons, terrazzo confetti, animated squiggles, crisp 2px ink borders, and locked >= 4.5:1 color-block legibility."}
            </p>

            <MemSquiggleDivider color="var(--mem-coral)" />

            {/* Locked High-Energy Color Swatches */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {swatches.map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    backgroundColor: sw.bg,
                    color: sw.ink,
                    borderColor: "var(--mem-border)",
                    boxShadow: "3px 3px 0 var(--mem-shadow-ink)",
                  }}
                  className="min-w-0 rounded-xl border-2 p-2.5"
                >
                  <div className="truncate text-xs font-extrabold">{sw.name}</div>
                  <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[10px] font-bold">
                    <span>{sw.hex}</span>
                    <span>{sw.ratio}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MemCard>

        {/* Section 01: Live Pattern Fill Explorer */}
        <MemCard tone="paper" className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <MemBadge tone="teal">
                <MemIcon icon={Grid2x2} size="xs" />
                {isZh ? "01 · 实时 CSS 纹理浏览器" : "01 · LIVE PATTERN FILL EXPLORER"}
              </MemBadge>
              <h2
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--mem-ink)]"
              >
                {isZh
                  ? "切换波点、斑马纹、波浪与水磨石彩屑"
                  : "Switch Polka, Zebra, Squiggle & Terrazzo Fills"}
              </h2>
            </div>
            <MemBadge tone="paper">
              <span className="font-mono text-[11px]">{patternMeta[pattern].token}</span>
            </MemBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Pattern Stage */}
            <div className="min-w-0 lg:col-span-6">
              <div
                style={{
                  backgroundColor: CARD_SURFACE_MAP[backdropTint],
                  borderColor: "var(--mem-border)",
                  boxShadow: "var(--mem-shadow-md)",
                }}
                className={`relative flex min-h-[240px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 p-5 ${patternMeta[pattern].cls}`}
              >
                {showRibbon ? (
                  <div
                    aria-hidden="true"
                    className="mem-pattern-zebra absolute top-0 left-0 h-4 w-full border-b-2 border-[var(--mem-border)]"
                  />
                ) : null}

                {pattern === "squiggle" ? (
                  <div className="pointer-events-none absolute inset-x-0 top-10 space-y-6 opacity-90">
                    <MemSquiggleDivider color="var(--mem-coral)" />
                    <MemSquiggleDivider color="var(--mem-teal)" />
                    <MemSquiggleDivider color="var(--mem-yellow)" />
                  </div>
                ) : null}

                {/* Readable Solid Paper Inset Card Over Pattern */}
                <div className="mem-card relative z-10 w-full max-w-[260px] space-y-2.5 rounded-xl p-4 text-center">
                  <MemBadge tone="yellow">
                    <MemIcon icon={Layers} size="xs" />
                    {isZh ? patternMeta[pattern].zh : patternMeta[pattern].en}
                  </MemBadge>
                  <div
                    style={{ fontFamily: "var(--mem-font-display)" }}
                    className="text-base font-extrabold text-[var(--mem-ink)]"
                  >
                    {isZh ? "实底白卡护住正文清晰度" : "Solid Ink-Framed Card Over Pattern"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--mem-ink-secondary)]">
                    {isZh
                      ? "图案负责气氛张力，正文安放于 2px 描边实底卡片内，对比度永不妥协。"
                      : "Patterns energize borders and frames while solid 2px-ink cards keep text razor sharp."}
                  </p>
                </div>
              </div>
            </div>

            {/* Pattern Controls */}
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--mem-ink-secondary)]">
                  {isZh ? "纹理类型 · PATTERN FILL" : "PATTERN FILL"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["polka", "zebra", "squiggle", "terrazzo", "grid"] as MemPattern[]).map((p) => (
                    <MemButton
                      key={p}
                      size="sm"
                      tone={pattern === p ? "yellow" : "paper"}
                      onClick={() => setPattern(p)}
                    >
                      {isZh ? patternMeta[p].zh : patternMeta[p].en}
                    </MemButton>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--mem-ink-secondary)]">
                  {isZh ? "纸面底色 · POSTER TINT" : "POSTER BASE TINT"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: "paper" as CardSurfaceTone, zh: "亮奶油纸", en: "Cream" },
                    { key: "soft-yellow" as CardSurfaceTone, zh: "柔黄底", en: "Soft Yellow" },
                    { key: "soft-teal" as CardSurfaceTone, zh: "柔薄荷", en: "Soft Teal" },
                    { key: "soft-coral" as CardSurfaceTone, zh: "柔珊瑚", en: "Soft Coral" },
                  ].map((item) => (
                    <MemButton
                      key={item.key}
                      size="sm"
                      tone={backdropTint === item.key ? "teal" : "paper"}
                      onClick={() => setBackdropTint(item.key)}
                    >
                      {isZh ? item.zh : item.en}
                    </MemButton>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-3.5">
                <MemToggle
                  checked={showRibbon}
                  onChange={setShowRibbon}
                  tone="coral"
                  label={isZh ? "顶部斑马纹饰带" : "Top Zebra Ribbon Trim"}
                  description={
                    isZh
                      ? "用 -45° 高对比黑白斜纹框住海报边缘"
                      : "Frame poster top edge with -45deg zebra stripe"
                  }
                />
              </div>
            </div>
          </div>
        </MemCard>

        {/* Section 02: Interactive Memphis Shape Composer */}
        <MemCard tone="soft-yellow" ribbon className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <MemBadge tone="coral">
                <MemIcon icon={Shapes} size="xs" />
                {isZh ? "02 · 孟菲斯几何构图台" : "02 · MEMPHIS SHAPE COMPOSER"}
              </MemBadge>
              <h2
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--mem-ink)]"
              >
                {isZh
                  ? "自由拼贴索特萨斯 80 年代几何图腾"
                  : "Compose 1980s Sottsass Geometric Totems"}
              </h2>
            </div>

            <MemButton size="sm" tone="royal" onClick={() => setTiltStep((s) => s + 1)}>
              <MemIcon icon={Shuffle} size="xs" />
              {isZh ? "摇一摇构图" : "Shuffle Angles"}
            </MemButton>
          </div>

          <div className="grid gap-5 md:grid-cols-12 md:items-center">
            {/* Live Collage Stage */}
            <div className="min-w-0 md:col-span-7">
              <div className="mem-card mem-pattern-terrazzo flex min-h-[168px] flex-wrap items-center justify-center gap-4 rounded-2xl p-5">
                {activeShapes.map((kind, i) => {
                  const deg = rotations[(i + tiltStep) % rotations.length];
                  return (
                    <div
                      key={`${kind}-${tiltStep}`}
                      style={{ transform: `rotate(${deg}deg)` }}
                      className="mem-pop-in transition-transform duration-300"
                    >
                      <MemShapeStamp kind={kind} className="h-16 w-16 shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shape Selector Grid */}
            <div className="min-w-0 md:col-span-5">
              <div className="grid grid-cols-2 gap-2.5">
                {allShapes.map((item) => {
                  const active = activeShapes.includes(item.kind);
                  return (
                    <MemButton
                      key={item.kind}
                      size="sm"
                      tone={active ? "teal" : "paper"}
                      onClick={() => toggleShape(item.kind)}
                      className="min-w-0 justify-between"
                    >
                      <span className="truncate">{isZh ? item.zh : item.en}</span>
                      {active ? (
                        <Check size={14} strokeWidth={3} />
                      ) : (
                        <span className="opacity-50">+</span>
                      )}
                    </MemButton>
                  );
                })}
              </div>
            </div>
          </div>
        </MemCard>

        {/* Section 03: Chunky 2.25px Icons & Pop-Bounce Motion Lab */}
        <MemCard tone="paper" className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <MemBadge tone="berry">
                <MemIcon icon={Palette} size="xs" />
                {isZh ? "03 · 2.25px 粗实图标与波普弹跳赛道" : "03 · 2.25PX ICONS & POP-BOUNCE LAB"}
              </MemBadge>
              <h2
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="mt-2 text-xl font-extrabold text-[var(--mem-ink)]"
              >
                {isZh
                  ? "高张力图标体系与波普弹性动效"
                  : "Chunky Poster Iconography & Playful Bounce"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <MemButton
                size="sm"
                tone={slowMo ? "tangerine" : "paper"}
                onClick={() => setSlowMo((v) => !v)}
              >
                <MemIcon icon={Sliders} size="xs" />
                {isZh ? "慢动作 2.2x" : "Slow-Mo 2.2x"}
              </MemButton>
              <MemButton
                size="sm"
                tone="royal"
                onClick={() => {
                  setRaceEnd((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <MemIcon icon={Play} size="xs" />
                {isZh ? "发射弹跳" : "Pop Bounce"}
              </MemButton>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            {/* 2.25px Chunky Icon Grid */}
            <div className="min-w-0 md:col-span-6">
              <div className="grid grid-cols-4 gap-2.5">
                {iconGrid.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: MEM_FILL_LOCK[item.tone].bg,
                      color: MEM_FILL_LOCK[item.tone].color,
                      borderColor: "var(--mem-border)",
                      boxShadow: "3px 3px 0 var(--mem-shadow-ink)",
                    }}
                    className="mem-pop-btn flex min-w-0 flex-col items-center gap-1.5 rounded-xl border-2 py-3"
                  >
                    <MemIcon icon={item.icon} size="md" />
                    <span className="truncate text-[11px] font-extrabold">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pop-Bounce vs Linear Race */}
            <div className="min-w-0 space-y-4 md:col-span-6">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="truncate text-[var(--mem-royal-ink)]">
                    {isZh
                      ? "✓ 波普回弹 · 320ms cubic-bezier(0.34, 1.56, 0.64, 1)"
                      : "✓ Pop Bounce · 320ms cubic-bezier(0.34, 1.56, 0.64, 1)"}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-[var(--mem-ink-muted)]">
                    #{raceRun}
                  </span>
                </div>
                <div className="relative h-11 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-1">
                  <div
                    style={{
                      transform: raceEnd ? "translateX(118%)" : "translateX(0%)",
                      transitionDuration: `${slowMo ? 740 : 320}ms`,
                      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      backgroundColor: "var(--mem-yellow)",
                      color: "var(--mem-on-yellow)",
                      borderColor: "var(--mem-border)",
                    }}
                    className="inline-flex h-full w-[45%] items-center justify-center gap-1.5 rounded-lg border-2 text-xs font-extrabold transition-transform"
                  >
                    <MemIcon icon={Star} size="xs" />
                    POP!
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[var(--mem-ink-muted)]">
                  {isZh ? "✕ 呆板线性 · 320ms linear" : "✕ Flat Linear · 320ms linear"}
                </div>
                <div className="relative h-11 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-1 opacity-75">
                  <div
                    style={{
                      transform: raceEnd ? "translateX(118%)" : "translateX(0%)",
                      transitionDuration: `${slowMo ? 740 : 320}ms`,
                      transitionTimingFunction: "linear",
                      backgroundColor: "var(--mem-surface)",
                      color: "var(--mem-ink-secondary)",
                      borderColor: "var(--mem-border)",
                    }}
                    className="inline-flex h-full w-[45%] items-center justify-center rounded-lg border-2 text-xs font-bold transition-transform"
                  >
                    FLAT
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Boundary States: Loading, Error & Disabled */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <MemCard tone="soft-yellow" className="min-w-0 space-y-3.5 p-4">
              <div
                style={{ color: "var(--mem-yellow-ink)" }}
                className="text-xs font-extrabold uppercase"
              >
                {isZh ? "波普加载态与禁用按钮" : "POP LOADING & DISABLED STATES"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <MemButton tone="royal" size="sm" loading>
                  {isZh ? "核验票号中..." : "Verifying pass..."}
                </MemButton>
                <MemButton tone="paper" size="sm" disabled>
                  {isZh ? "已售罄" : "Sold Out"}
                </MemButton>
              </div>
              <MemSpinner
                label={isZh ? "正在印制水磨石展馆电子票..." : "Printing terrazzo festival pass..."}
              />
              <div
                style={{ fontFamily: "var(--mem-font-mono)", color: "var(--mem-tangerine-ink)" }}
                className="text-[11px] font-bold"
              >
                {isZh ? "状态播报 · role=status" : "LIVE STATUS · role=status"}
              </div>
            </MemCard>

            <MemCard tone="soft-tangerine" className="min-w-0 p-4">
              <MemInput
                label={isZh ? "票面核验码报错示例" : "Ticket Serial Validation Specimen"}
                defaultValue="123"
                error={
                  isZh
                    ? "票面核验码需包含连字符且不少于 6 位，例如 MILAN-1981-86。"
                    : "Enter a serial code of at least 6 characters with a dash, e.g. MILAN-1981-86."
                }
              />
            </MemCard>
          </div>

          <div className="mt-5 grid gap-3 text-xs sm:grid-cols-2">
            <MemCard tone="soft-teal" className="min-w-0 space-y-1 p-4">
              <div className="font-extrabold text-[var(--mem-teal-ink)]">
                {isZh ? "✓ 孟菲斯波普法则 (DO)" : "✓ MEMPHIS POP CRAFT (DO)"}
              </div>
              <p className="leading-relaxed text-[var(--mem-ink)]">
                {isZh
                  ? "黄色/珊瑚红/薄荷青/橘子橙一律锁死深墨字 #181828；皇家蓝 #2d4ae0 与深莓红 #c9184a 配纯白字，并用 2px 硬墨边框住所有色块。"
                  : "Lock #181828 dark ink on Yellow/Coral/Teal/Tangerine, pair #ffffff with Royal #2d4ae0 & Berry #c9184a, and frame every block with crisp 2px ink borders."}
              </p>
            </MemCard>
            <MemCard tone="soft-coral" className="min-w-0 space-y-1 p-4">
              <div className="font-extrabold text-[var(--mem-coral-ink)]">
                {isZh ? "✕ 禁止杂乱失焦 (DON'T)" : "✕ BANNED PATTERNS (DON'T)"}
              </div>
              <p className="leading-relaxed text-[var(--mem-ink)]">
                {isZh
                  ? "禁止在金丝雀黄或薄荷青上放白字，禁止把高密度花纹直接垫在长段落小字正下方，禁止用模糊灰阴影破坏 80 年代平面爽脆感。"
                  : "Never put white text on Canary Yellow or Teal Mint, never place dense terrazzo directly under small body copy, and never replace crisp offset borders with muddy blur shadows."}
              </p>
            </MemCard>
          </div>
        </MemCard>

        <MemZebraRibbon className="h-3.5 w-full rounded-full" />

        <footer className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold text-[var(--mem-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <MemIcon icon={Sparkles} size="xs" />
            {isZh ? "孟菲斯波普 · 1980s 后现代几何体系" : "Memphis Pop · 1980s Postmodern Geometry"}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <MemIcon icon={Zap} size="xs" />
            TN-THEME-022
          </span>
        </footer>
      </div>
    </div>
  );
}

export { MemphisPopPrimitivesDemo };
