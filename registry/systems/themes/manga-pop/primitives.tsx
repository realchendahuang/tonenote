import {
  AlertCircle,
  BookOpen,
  Check,
  Flame,
  Grid2x2,
  Layers,
  MessageSquare,
  PenTool,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  Stamp,
  Type,
  Zap,
} from "lucide-react";
import * as React from "react";

export type MangaLocale = "zh" | "en";

/**
 * Clean-room Koma Press geometric 3-panel manga studio mark (zero proprietary logos).
 */
export function MngKomaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="2"
        fill="var(--mng-bg-elevated)"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <rect
        x="5.5"
        y="5.5"
        width="13"
        height="12"
        fill="var(--mng-yellow)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="21"
        y="5.5"
        width="9.5"
        height="25"
        fill="var(--mng-vermilion)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="5.5" y="20" width="13" height="10.5" fill="currentColor" />
      <circle cx="10" cy="25.2" r="1.4" fill="var(--mng-bg-elevated)" />
      <circle cx="14.5" cy="25.2" r="1.4" fill="var(--mng-bg-elevated)" />
    </svg>
  );
}

/**
 * Calibrated 2.2px G-pen nib bold ink icon wrapper over lucide-react.
 */
export type MngIconSize = "xs" | "sm" | "md" | "lg";

const MNG_ICON_SPEC: Record<MngIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.3 },
  sm: { px: 16, stroke: 2.2 },
  md: { px: 18, stroke: 2.1 },
  lg: { px: 22, stroke: 2.0 },
};

export function MngIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MngIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MNG_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Heavy 2.5px ink comic panel with solid 4px 4px 0 hard offset shadow and optional screentone.
 */
export interface MngPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  shadow?: "ink" | "pop" | "none";
  halftone?: "none" | "corner" | "full" | "dense" | "pop";
  surface?: "elevated" | "surface" | "ink";
  komaNumber?: string;
  children: React.ReactNode;
}

export function MngPanel({
  shadow = "ink",
  halftone = "none",
  surface = "elevated",
  komaNumber,
  className = "",
  style,
  children,
  ...props
}: MngPanelProps) {
  const bgMap: Record<NonNullable<MngPanelProps["surface"]>, string> = {
    elevated: "var(--mng-bg-elevated)",
    surface: "var(--mng-bg-surface)",
    ink: "var(--mng-bg-ink)",
  };

  const shadowMap: Record<NonNullable<MngPanelProps["shadow"]>, string> = {
    ink: "var(--mng-shadow)",
    pop: "var(--mng-shadow-pop)",
    none: "none",
  };

  const fullHalftoneClass =
    halftone === "full"
      ? "mng-halftone"
      : halftone === "dense"
        ? "mng-halftone-dense"
        : halftone === "pop"
          ? "mng-halftone-pop"
          : "";

  return (
    <div
      style={{
        borderWidth: "var(--mng-border-width)",
        borderStyle: "solid",
        borderColor: "var(--mng-border)",
        borderRadius: "var(--mng-radius-panel)",
        backgroundColor: bgMap[surface],
        color: surface === "ink" ? "var(--mng-on-ink)" : "var(--mng-ink)",
        boxShadow: shadowMap[shadow],
        ...style,
      }}
      className={`relative min-w-0 overflow-hidden ${fullHalftoneClass} ${className}`}
      {...props}
    >
      {halftone === "corner" ? (
        <div
          aria-hidden="true"
          className="mng-halftone-dense pointer-events-none absolute top-0 right-0 h-24 w-28 opacity-75"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)" }}
        />
      ) : null}

      {komaNumber ? (
        <div className="relative z-10 inline-flex items-center border-r-[2.5px] border-b-[2.5px] border-[var(--mng-border)] bg-[var(--mng-yellow)] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--mng-on-yellow)] mng-mono">
          {komaNumber}
        </div>
      ) : null}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * SVG speed-line starburst badge with multi-point comic impact burst and guaranteed AA text pairs.
 */
export function MngStarburst({
  children,
  tone = "vermilion",
  size = "md",
  pulse = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: "vermilion" | "yellow" | "ink";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
}) {
  const dim =
    size === "sm"
      ? "h-16 w-16 text-[11px]"
      : size === "lg"
        ? "h-28 w-28 text-base"
        : "h-22 w-22 text-xs";

  const palette: Record<typeof tone, { fill: string; text: string; ray: string }> = {
    vermilion: {
      fill: "var(--mng-vermilion)",
      text: "var(--mng-on-vermilion)",
      ray: "var(--mng-yellow)",
    },
    yellow: {
      fill: "var(--mng-yellow)",
      text: "var(--mng-on-yellow)",
      ray: "var(--mng-vermilion)",
    },
    ink: {
      fill: "var(--mng-bg-ink)",
      text: "var(--mng-on-ink)",
      ray: "var(--mng-yellow)",
    },
  };

  const p = palette[tone];

  return (
    <div
      className={`relative inline-flex shrink-0 select-none items-center justify-center ${dim} ${
        pulse ? "mng-burst-pulse" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Hard offset burst silhouette */}
        <polygon
          points="60,6 71,24 91,13 88,34 111,36 96,53 114,68 94,75 103,96 81,91 77,113 60,99 43,113 39,91 17,96 26,75 6,68 24,53 9,36 32,34 29,13 49,24"
          transform="translate(3,3)"
          fill="var(--mng-shadow-color)"
        />
        {/* Primary starburst polygon */}
        <polygon
          points="60,6 71,24 91,13 88,34 111,36 96,53 114,68 94,75 103,96 81,91 77,113 60,99 43,113 39,91 17,96 26,75 6,68 24,53 9,36 32,34 29,13 49,24"
          fill={p.fill}
          stroke="var(--mng-border)"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        {/* Inner speed-line accents */}
        <line x1="60" y1="15" x2="60" y2="26" stroke={p.ray} strokeWidth="2.2" />
        <line x1="103" y1="60" x2="92" y2="60" stroke={p.ray} strokeWidth="2.2" />
        <line x1="60" y1="105" x2="60" y2="94" stroke={p.ray} strokeWidth="2.2" />
        <line x1="17" y1="60" x2="28" y2="60" stroke={p.ray} strokeWidth="2.2" />
      </svg>
      <span
        style={{ color: p.text }}
        className="mng-comic relative z-10 px-2 text-center leading-[1.05] font-bold tracking-[0.06em] uppercase"
      >
        {children}
      </span>
    </div>
  );
}

/**
 * Dynamic -3deg skewed comic ribbon banner with solid border and hard offset shadow.
 */
export function MngRibbon({
  children,
  tone = "yellow",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "vermilion" | "yellow" | "ink";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    vermilion: {
      backgroundColor: "var(--mng-vermilion)",
      color: "var(--mng-on-vermilion)",
    },
    yellow: {
      backgroundColor: "var(--mng-yellow)",
      color: "var(--mng-on-yellow)",
    },
    ink: {
      backgroundColor: "var(--mng-bg-ink)",
      color: "var(--mng-on-ink)",
    },
  };

  return (
    <span
      style={toneStyles[tone]}
      className={`mng-ribbon mng-mono px-3 py-1 text-[11px] font-bold tracking-[0.1em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Expressive manga speech, thought, and shout callout bubbles.
 */
export function MngSpeechBubble({
  children,
  variant = "speech",
  tail = "left",
  speaker,
  tone = "paper",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "speech" | "thought" | "shout";
  tail?: "left" | "right";
  speaker?: string;
  tone?: "paper" | "yellow" | "vermilion";
  className?: string;
}) {
  const resolvedTone = variant === "shout" && tone === "paper" ? "yellow" : tone;

  const toneStyles: Record<typeof resolvedTone, { bg: string; color: string }> = {
    paper: { bg: "var(--mng-bg-elevated)", color: "var(--mng-ink)" },
    yellow: { bg: "var(--mng-yellow)", color: "var(--mng-on-yellow)" },
    vermilion: { bg: "var(--mng-vermilion)", color: "var(--mng-on-vermilion)" },
  };

  const t = toneStyles[resolvedTone];
  const isThought = variant === "thought";
  const isShout = variant === "shout";

  return (
    <div className={`relative min-w-0 pb-3 ${className}`}>
      <div
        style={{
          backgroundColor: t.bg,
          color: t.color,
          borderWidth: "var(--mng-border-width)",
          borderStyle: isThought ? "dashed" : "solid",
          borderColor: "var(--mng-border)",
          borderRadius: isShout ? "2px" : isThought ? "22px" : "var(--mng-radius-bubble)",
          boxShadow: isShout ? "var(--mng-shadow-pop)" : "var(--mng-shadow-sm)",
        }}
        className="relative px-4 py-3"
      >
        {speaker ? (
          <div className="mng-mono mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] uppercase opacity-80">
            <span>{speaker}</span>
            {isShout ? <span>!!</span> : isThought ? <span>...</span> : null}
          </div>
        ) : null}
        <div
          className={
            isShout
              ? "mng-display text-sm leading-snug font-extrabold tracking-tight uppercase"
              : "text-xs leading-relaxed font-semibold"
          }
        >
          {children}
        </div>
      </div>

      {/* Bubble Tail */}
      {isThought ? (
        <div
          aria-hidden="true"
          className={`mt-1 flex items-center gap-1.5 px-5 ${
            tail === "right" ? "justify-end" : "justify-start"
          }`}
        >
          <span
            style={{
              backgroundColor: t.bg,
              borderColor: "var(--mng-border)",
            }}
            className="h-2.5 w-2.5 rounded-full border-2"
          />
          <span
            style={{
              backgroundColor: t.bg,
              borderColor: "var(--mng-border)",
            }}
            className="h-1.5 w-1.5 rounded-full border-2"
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 22 14"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 h-3.5 w-5.5 ${
            tail === "right" ? "right-6 -scale-x-100" : "left-6"
          }`}
        >
          <path d="M2 0 L19 0 L5 12 Z" fill={t.bg} />
          <path
            d="M2 0 L5 12 L19 0"
            stroke="var(--mng-border)"
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
        </svg>
      )}
    </div>
  );
}

/**
 * Clean-room high-contrast SVG manga panel artworks with optional screentone, speed-lines & SFX.
 */
export type MngArtScene =
  | "shibuya-dash"
  | "rooftop-duel"
  | "midnight-ramen"
  | "mecha-hangar"
  | "subway-rush"
  | "shrine-rain";

export type MngToneDensity = "off" | "fine" | "dense";

export function MngPanelArt({
  scene,
  tone = "fine",
  speedLines = true,
  sfx,
  komaTag,
  selected = false,
  aspect = "16/10",
  onClick,
  className = "",
}: {
  scene: MngArtScene;
  tone?: MngToneDensity;
  speedLines?: boolean;
  sfx?: string;
  komaTag?: string;
  selected?: boolean;
  aspect?: "16/10" | "4/3" | "1/1";
  onClick?: () => void;
  className?: string;
}) {
  const aspectCls =
    aspect === "1/1" ? "aspect-square" : aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]";

  const renderArtwork = () => {
    switch (scene) {
      case "shibuya-dash":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#fffdf7" />
            <polygon points="0,152 360,122 360,225 0,225" fill="#111114" />
            <rect x="18" y="24" width="66" height="128" fill="#111114" />
            <rect x="28" y="38" width="18" height="22" fill="#ffd500" />
            <rect x="54" y="38" width="18" height="22" fill="#fffdf7" />
            <rect x="28" y="72" width="44" height="14" fill="#e61938" />
            <rect x="268" y="16" width="76" height="114" fill="#111114" />
            <rect x="280" y="30" width="52" height="26" fill="#ffd500" />
            <rect x="280" y="68" width="22" height="16" fill="#fffdf7" />
            <rect x="310" y="68" width="22" height="16" fill="#e61938" />
            {/* Crossing zebra stripes */}
            <polygon points="62,225 112,150 136,150 96,225" fill="#fffdf7" />
            <polygon points="146,225 168,144 192,144 182,225" fill="#fffdf7" />
            <polygon points="228,225 224,138 248,138 268,225" fill="#fffdf7" />
            {/* Sprinting silhouette */}
            <circle cx="176" cy="96" r="14" fill="#111114" />
            <path
              d="M168 112 L194 128 L178 168 L142 154 Z"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <path
              d="M164 114 L132 132 M186 122 L222 108"
              stroke="#111114"
              strokeWidth="7"
              strokeLinecap="square"
            />
            <path
              d="M160 156 L128 194 M182 162 L214 198"
              stroke="#111114"
              strokeWidth="7"
              strokeLinecap="square"
            />
          </svg>
        );
      case "rooftop-duel":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#ffd500" />
            <circle cx="180" cy="94" r="56" fill="#fffdf7" stroke="#111114" strokeWidth="3.5" />
            <rect x="0" y="156" width="360" height="69" fill="#111114" />
            {/* Chain-link fence posts */}
            <line x1="0" y1="120" x2="360" y2="120" stroke="#111114" strokeWidth="3" />
            <line x1="48" y1="120" x2="48" y2="160" stroke="#111114" strokeWidth="3" />
            <line x1="180" y1="120" x2="180" y2="160" stroke="#111114" strokeWidth="3" />
            <line x1="312" y1="120" x2="312" y2="160" stroke="#111114" strokeWidth="3" />
            {/* Dynamic diagonal slash */}
            <polygon
              points="0,192 360,36 360,54 0,210"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
            {/* Left & Right silhouettes */}
            <polygon points="74,156 96,92 124,104 114,156" fill="#111114" />
            <circle cx="104" cy="78" r="12" fill="#111114" />
            <polygon points="246,156 262,88 292,98 286,156" fill="#111114" />
            <circle cx="272" cy="74" r="12" fill="#111114" />
          </svg>
        );
      case "midnight-ramen":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#111114" />
            <rect
              x="26"
              y="24"
              width="308"
              height="176"
              fill="#fffdf7"
              stroke="#111114"
              strokeWidth="3"
            />
            {/* Noren curtains */}
            <rect
              x="38"
              y="24"
              width="66"
              height="58"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="112"
              y="24"
              width="66"
              height="58"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="186"
              y="24"
              width="66"
              height="58"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="260"
              y="24"
              width="62"
              height="58"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
            {/* Hanging paper lantern */}
            <ellipse
              cx="288"
              cy="112"
              rx="22"
              ry="28"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="3"
            />
            <line x1="268" y1="104" x2="308" y2="104" stroke="#111114" strokeWidth="2" />
            <line x1="268" y1="120" x2="308" y2="120" stroke="#111114" strokeWidth="2" />
            {/* Counter & steaming ramen bowl */}
            <rect x="26" y="156" width="308" height="44" fill="#111114" />
            <path d="M104 156 Q148 188 192 156 Z" fill="#ffd500" stroke="#111114" strokeWidth="3" />
            <path
              d="M126 146 Q118 130 130 116"
              stroke="#111114"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M148 144 Q142 126 154 112"
              stroke="#111114"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M170 146 Q164 130 176 116"
              stroke="#111114"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        );
      case "mecha-hangar":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#f7f3e6" />
            {/* Hangar gantry beams */}
            <path d="M0 32 H360 M0 192 H360" stroke="#111114" strokeWidth="4" />
            <polygon points="94,192 132,48 228,48 266,192" fill="#111114" />
            {/* Armor chest & visor */}
            <polygon
              points="122,78 238,78 222,154 138,154"
              fill="#fffdf7"
              stroke="#111114"
              strokeWidth="3.5"
            />
            <polygon
              points="148,54 212,54 202,78 158,78"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <rect
              x="160"
              y="61"
              width="40"
              height="9"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2"
            />
            <rect
              x="162"
              y="96"
              width="36"
              height="22"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2.5"
            />
            {/* Caution stripes */}
            <rect
              x="18"
              y="168"
              width="60"
              height="16"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="282"
              y="168"
              width="60"
              height="16"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="2.5"
            />
          </svg>
        );
      case "subway-rush":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#fffdf7" />
            <polygon points="0,48 360,16 360,174 0,198" fill="#111114" />
            {/* Express train car */}
            <polygon
              points="24,68 334,42 334,154 24,174"
              fill="#fffdf7"
              stroke="#111114"
              strokeWidth="3.5"
            />
            <polygon points="24,116 334,94 334,114 24,136" fill="#e61938" />
            <rect
              x="54"
              y="76"
              width="54"
              height="30"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="132"
              y="70"
              width="54"
              height="30"
              fill="#00a3e0"
              stroke="#111114"
              strokeWidth="2.5"
            />
            <rect
              x="210"
              y="64"
              width="54"
              height="30"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2.5"
            />
            {/* Platform safety line */}
            <polygon
              points="0,206 360,186 360,202 0,222"
              fill="#ffd500"
              stroke="#111114"
              strokeWidth="2"
            />
          </svg>
        );
      case "shrine-rain":
        return (
          <svg viewBox="0 0 360 225" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="225" fill="#f7f3e6" />
            {/* Torii gate */}
            <path
              d="M52 54 Q180 74 308 54 L298 76 Q180 92 62 76 Z"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <rect
              x="78"
              y="96"
              width="204"
              height="16"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <rect
              x="108"
              y="74"
              width="22"
              height="148"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <rect
              x="230"
              y="74"
              width="22"
              height="148"
              fill="#e61938"
              stroke="#111114"
              strokeWidth="3"
            />
            <rect x="166" y="76" width="28" height="36" fill="#111114" />
            <rect x="172" y="84" width="16" height="20" fill="#ffd500" />
            {/* Rain streaks */}
            <line x1="42" y1="16" x2="18" y2="112" stroke="#111114" strokeWidth="2" />
            <line x1="150" y1="12" x2="128" y2="108" stroke="#111114" strokeWidth="2" />
            <line x1="278" y1="18" x2="256" y2="118" stroke="#111114" strokeWidth="2" />
            <line x1="334" y1="36" x2="310" y2="148" stroke="#111114" strokeWidth="2" />
            <rect x="0" y="198" width="360" height="27" fill="#111114" />
          </svg>
        );
    }
  };

  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        borderWidth: "var(--mng-border-width)",
        borderStyle: "solid",
        borderColor: selected ? "var(--mng-vermilion)" : "var(--mng-border)",
        borderRadius: "var(--mng-radius-panel)",
        boxShadow: selected ? "var(--mng-shadow-pop)" : "none",
      }}
      className={[
        "mng-transition relative block w-full overflow-hidden bg-[var(--mng-bg)] text-left",
        aspectCls,
        onClick
          ? "cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
          : "",
        className,
      ].join(" ")}
    >
      {renderArtwork()}

      {/* Pure-CSS Screentone Overlay */}
      {tone !== "off" ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            tone === "dense" ? "mng-halftone-dense" : "mng-halftone"
          }`}
        />
      ) : null}

      {/* Converging SVG Radial Speed-Lines */}
      {speedLines ? (
        <svg
          viewBox="0 0 360 225"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {[
            [0, 0, 92, 58],
            [0, 56, 76, 86],
            [0, 128, 72, 118],
            [0, 210, 88, 162],
            [92, 0, 134, 48],
            [268, 0, 226, 48],
            [360, 0, 268, 58],
            [360, 74, 286, 94],
            [360, 152, 288, 134],
            [360, 225, 272, 164],
            [116, 225, 148, 178],
            [244, 225, 212, 178],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#111114"
              strokeWidth={idx % 2 === 0 ? "2.4" : "1.4"}
              opacity="0.72"
            />
          ))}
        </svg>
      ) : null}

      {/* Top-Left Koma Frame Index Pill */}
      {komaTag ? (
        <span
          style={{ boxShadow: "var(--mng-shadow-sm)" }}
          className="mng-mono pointer-events-none absolute top-2 left-2 border-2 border-[var(--mng-border)] bg-[var(--mng-yellow)] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--mng-on-yellow)]"
        >
          {komaTag}
        </span>
      ) : null}

      {/* Dynamic SFX Onomatopoeia Stamp */}
      {sfx ? (
        <span
          style={{ transform: "rotate(-6deg)", boxShadow: "var(--mng-shadow-sm)" }}
          className="mng-comic pointer-events-none absolute right-2.5 bottom-2.5 border-2 border-[var(--mng-border)] bg-[var(--mng-vermilion)] px-2.5 py-0.5 text-base leading-none font-bold tracking-[0.08em] text-[var(--mng-on-vermilion)]"
        >
          {sfx}
        </span>
      ) : null}
    </Wrapper>
  );
}

/**
 * Halftone Ink Loader (honors prefers-reduced-motion).
 */
export function MngLoader({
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
      className={`mng-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--mng-vermilion-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`mng-ink-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path
          d="M12 3a9 9 0 0 1 8.485 6"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Hard-shadow Manga Pop Action Button with tactile +2px press physics, loading, and disabled states.
 */
export interface MngButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "vermilion" | "yellow" | "ink" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function MngButton({
  variant = "vermilion",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: MngButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.04em]" : "h-10 px-4 text-xs tracking-[0.06em]";

  const variantStyle: Record<NonNullable<MngButtonProps["variant"]>, React.CSSProperties> = {
    vermilion: {
      backgroundColor: "var(--mng-vermilion)",
      color: "var(--mng-on-vermilion)",
      boxShadow: "var(--mng-shadow-sm)",
    },
    yellow: {
      backgroundColor: "var(--mng-yellow)",
      color: "var(--mng-on-yellow)",
      boxShadow: "var(--mng-shadow-sm)",
    },
    ink: {
      backgroundColor: "var(--mng-bg-ink)",
      color: "var(--mng-on-ink)",
      boxShadow: "var(--mng-shadow-sm)",
    },
    outline: {
      backgroundColor: "var(--mng-bg-elevated)",
      color: "var(--mng-ink)",
      boxShadow: "var(--mng-shadow-sm)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderWidth: "var(--mng-border-width)",
        borderStyle: "solid",
        borderColor: "var(--mng-border)",
        borderRadius: "var(--mng-radius-chip)",
        ...variantStyle[variant],
        ...style,
      }}
      className={[
        "mng-transition mng-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-bold uppercase whitespace-nowrap",
        "hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]",
        "disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-x-0 disabled:hover:translate-y-0",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <MngLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Manga Form Input with ink frame, aria-invalid, aria-describedby, and role="alert" validation copy.
 */
export interface MngInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function MngInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: MngInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mng-mono mb-1.5 block text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--mng-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderWidth: "var(--mng-border-width)",
          borderStyle: "solid",
          borderColor: error ? "var(--mng-vermilion)" : "var(--mng-border)",
          backgroundColor: "var(--mng-bg-elevated)",
          color: "var(--mng-ink)",
          borderRadius: "var(--mng-radius-chip)",
        }}
        className={[
          "mng-transition h-10 w-full px-3 text-sm font-medium placeholder:text-[var(--mng-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "mng-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-bold text-[var(--mng-vermilion-text)]"
        >
          <MngIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-xs text-[var(--mng-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * High-contrast Manga Pop Editorial Badge.
 */
export function MngBadge({
  children,
  tone = "paper",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "vermilion" | "yellow" | "cyan" | "ink" | "paper";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    vermilion: {
      backgroundColor: "var(--mng-vermilion)",
      color: "var(--mng-on-vermilion)",
      borderColor: "var(--mng-border)",
    },
    yellow: {
      backgroundColor: "var(--mng-yellow)",
      color: "var(--mng-on-yellow)",
      borderColor: "var(--mng-border)",
    },
    cyan: {
      backgroundColor: "var(--mng-cyan-soft)",
      color: "var(--mng-cyan-text)",
      borderColor: "var(--mng-cyan)",
    },
    ink: {
      backgroundColor: "var(--mng-bg-ink)",
      color: "var(--mng-on-ink)",
      borderColor: "var(--mng-border)",
    },
    paper: {
      backgroundColor: "var(--mng-bg-surface)",
      color: "var(--mng-ink)",
      borderColor: "var(--mng-border)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--mng-radius-chip)", ...toneStyles[tone] }}
      className={`mng-mono inline-flex items-center gap-1.5 border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.09em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Comic Koma Tab Selector (role="tablist").
 */
export function MngTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; count?: string | number; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderWidth: "var(--mng-border-width)",
        borderStyle: "solid",
        borderColor: "var(--mng-border)",
        backgroundColor: "var(--mng-bg-surface)",
        borderRadius: "var(--mng-radius-chip)",
        boxShadow: "var(--mng-shadow-sm)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 p-1"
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
            style={{
              backgroundColor: active ? "var(--mng-vermilion)" : "transparent",
              color: active ? "var(--mng-on-vermilion)" : "var(--mng-ink)",
              borderColor: active ? "var(--mng-border)" : "transparent",
              borderRadius: "1px",
            }}
            className="mng-transition mng-mono inline-flex cursor-pointer items-center gap-1.5 border-2 px-2.5 py-1 text-[11px] font-bold uppercase whitespace-nowrap hover:bg-[var(--mng-yellow)] hover:text-[var(--mng-on-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
          >
            <span>{opt.label}</span>
            {opt.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active ? "var(--mng-yellow)" : "var(--mng-bg-elevated)",
                  color: active ? "var(--mng-on-yellow)" : "var(--mng-ink)",
                }}
                className="px-1 text-[9px] font-extrabold"
              >
                {opt.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Snappy Ink Switch Toggle (role="switch").
 */
export function MngToggle({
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
        borderWidth: "var(--mng-border-width)",
        borderStyle: "solid",
        borderColor: "var(--mng-border)",
        backgroundColor: checked ? "var(--mng-yellow)" : "var(--mng-bg-surface)",
        borderRadius: "var(--mng-radius-chip)",
      }}
      className="mng-transition relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--mng-vermilion)" : "var(--mng-ink)",
          borderColor: "var(--mng-border)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--mng-dur-snap) var(--mng-ease-impact)",
        }}
        className="block h-4.5 w-4.5 border-2"
      />
    </button>
  );
}

/**
 * Interactive Bilingual Primitives Lab for Manga Halftone Pop (TN-THEME-036).
 */
export function MangaPopPrimitivesDemo({ locale = "zh" }: { locale?: MangaLocale } = {}) {
  const isZh = locale === "zh";

  const [toneDensity, setToneDensity] = React.useState<MngToneDensity>("fine");
  const [speedLinesOn, setSpeedLinesOn] = React.useState(true);
  const [bubbleVariant, setBubbleVariant] = React.useState<"speech" | "thought" | "shout">(
    "speech"
  );
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [impactOpen, setImpactOpen] = React.useState(true);
  const [impactRun, setImpactRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--mng-bg",
      label: isZh ? "原稿纸白 / 深夜墨页" : "Comic Paper / Midnight Ink",
      hex: "#FFFDF7 / #111114",
      note: isZh ? "双模官方主画布" : "Dual Official Canvas",
    },
    {
      token: "--mng-bg-surface",
      label: isZh ? "网点米纸 / 墨槽深灰" : "Screentone Cream / Ink Gutter",
      hex: "#F7F3E6 / #1A1A20",
      note: isZh ? "工具条与连载目录面" : "Toolbar & Strip Surface",
    },
    {
      token: "--mng-vermilion",
      label: isZh ? "波普朱红" : "Pop Vermilion",
      hex: "#E61938",
      note: isZh ? "配 #FFFDF7 白字 (4.53:1 AA)" : "Pairs w/ #FFFDF7 (4.53:1 AA)",
    },
    {
      token: "--mng-yellow",
      label: isZh ? "电光柠黄" : "Electric Yellow",
      hex: "#FFD500",
      note: isZh ? "必配 #111114 墨黑字 (13.3:1)" : "Always #111114 Ink (13.3:1 AAA)",
    },
    {
      token: "--mng-cyan",
      label: isZh ? "分镜蓝线" : "Non-Photo Cyan",
      hex: "#00A3E0",
      note: isZh ? "原稿草图辅助线与标签" : "Storyboard Rough Guide",
    },
    {
      token: "--mng-border",
      label: isZh ? "2.5px 浓墨边框" : "2.5px Ink Panel Frame",
      hex: "#111114 / #F4F1E8",
      note: isZh ? "硬偏移阴影锚定色" : "Hard Offset Frame Anchor",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "snap",
      code: "120ms",
      label: isZh ? "印章硬压反馈 (120ms)" : "Ink Stamp Offset Press (120ms)",
      spec: "120ms · --mng-dur-snap · translate(+2px, +2px)",
      durationMs: 120 * slowFactor,
      accent: "var(--mng-vermilion)",
    },
    {
      id: "panel",
      code: "220ms",
      label: isZh ? "分镜格切换 (220ms)" : "Koma Panel Cut Shift (220ms)",
      spec: "220ms · --mng-dur-panel · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 220 * slowFactor,
      accent: "var(--mng-yellow)",
    },
    {
      id: "slam",
      code: "320ms",
      label: isZh ? "跨页大魄力落版 (320ms)" : "Splash Page Impact Slam (320ms)",
      spec: "320ms · --mng-dur-slam · zero floaty bounce",
      durationMs: 320 * slowFactor,
      accent: "var(--mng-ink)",
    },
  ];

  return (
    <div className="mng-root mng-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="mb-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <MngRibbon tone="yellow">
                <MngIcon icon={Zap} size="xs" />
                <span>TN-THEME-036 · KOMA PRESS</span>
              </MngRibbon>
              <MngBadge tone="ink">
                <span>60 LPI · 2.5PX INK</span>
              </MngBadge>
            </div>
            <MngStarburst tone="vermilion" size="sm" pulse>
              {isZh ? "网点!" : "POP!"}
            </MngStarburst>
          </div>

          <MngPanel shadow="pop" halftone="corner" className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="min-w-0 md:col-span-8">
                <p className="mng-mono mb-2 text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                  {isZh ? "分镜社设计圣经 · 原语实验室" : "KOMA PRESS SPEC · PRIMITIVES LAB"}
                </p>
                <h1 className="mng-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] font-black text-[var(--mng-ink)]">
                  {isZh ? "漫画网点波普 · 原语系统" : "Manga Halftone Pop — Core Primitives"}
                </h1>
              </div>
              <div className="min-w-0 md:col-span-4 md:text-right">
                <p className="text-sm leading-relaxed font-medium text-[var(--mng-ink-secondary)]">
                  {isZh
                    ? "纯 CSS 径向网点纸、2.5px 浓墨分镜框、4px 硬偏移投影、-3deg 斜切飘带与速度线爆裂徽章。"
                    : "Pure-CSS radial halftone screentones, 2.5px ink frames, 4px hard offset shadows, skewed ribbons, and starburst badges."}
                </p>
              </div>
            </div>
          </MngPanel>
        </header>

        {/* SECTION 01: Interactive Halftone, Starburst & Speech Bubble Specimen */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="mng-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                {isZh
                  ? "01 · 网点、速度线与漫画气泡实验台"
                  : "01 · HALFTONE, SPEED-LINES & CALLOUT BUBBLES"}
              </span>
              <h2 className="mng-display mt-1 text-2xl font-black sm:text-3xl">
                {isZh
                  ? "实时切换网点密度与对白气泡造型"
                  : "Toggle Screentone Density & Bubble Silhouettes"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MngTabs
                value={toneDensity}
                onChange={setToneDensity}
                options={[
                  { value: "off", label: isZh ? "无网点" : "Clean" },
                  { value: "fine", label: isZh ? "60 LPI 细网" : "60 LPI Fine" },
                  { value: "dense", label: isZh ? "重网点" : "Dense Tone" },
                ]}
              />
              <div className="inline-flex items-center gap-2">
                <span className="mng-mono text-[11px] font-bold uppercase text-[var(--mng-ink-secondary)]">
                  {isZh ? "速度线" : "SPEED LINES"}
                </span>
                <MngToggle
                  checked={speedLinesOn}
                  onChange={setSpeedLinesOn}
                  ariaLabel={isZh ? "切换径向速度线" : "Toggle radial speed-lines"}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <MngPanel komaNumber="KOMA 01" shadow="ink" className="p-5 lg:col-span-7">
              <MngPanelArt
                scene="shibuya-dash"
                tone={toneDensity}
                speedLines={speedLinesOn}
                komaTag="60 LPI · 45°"
                sfx={isZh ? "轰!! DON!!" : "DON!!"}
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <MngRibbon tone="vermilion">
                    <span>{isZh ? "-3DEG 动感飘带" : "-3DEG DYNAMIC RIBBON"}</span>
                  </MngRibbon>
                  <MngBadge tone="yellow">
                    <span>4PX HARD SHADOW</span>
                  </MngBadge>
                </div>
                <div className="flex items-center gap-2">
                  <MngStarburst tone="yellow" size="sm">
                    {isZh ? "必看!" : "HOT!"}
                  </MngStarburst>
                  <MngStarburst tone="ink" size="sm">
                    {isZh ? "第60期" : "VOL.60"}
                  </MngStarburst>
                </div>
              </div>
            </MngPanel>

            <MngPanel
              komaNumber="KOMA 02"
              halftone="corner"
              shadow="pop"
              className="p-5 lg:col-span-5"
            >
              <div className="mb-4">
                <div className="mng-mono mb-2 text-[11px] font-bold uppercase text-[var(--mng-ink-muted)]">
                  {isZh ? "切换漫画气泡类型" : "CALLOUT BUBBLE STYLE"}
                </div>
                <MngTabs
                  value={bubbleVariant}
                  onChange={setBubbleVariant}
                  options={[
                    { value: "speech", label: isZh ? "对白" : "Speech" },
                    { value: "thought", label: isZh ? "内心" : "Thought" },
                    { value: "shout", label: isZh ? "呐喊!" : "Shout!" },
                  ]}
                />
              </div>

              <div className="space-y-4 pt-2">
                <MngSpeechBubble
                  variant={bubbleVariant}
                  tail="left"
                  speaker={isZh ? "莲晴人 · 主笔" : "HARUTO · MANGAKA"}
                >
                  {bubbleVariant === "shout"
                    ? isZh
                      ? "轰！！第 14 话跨页已经贴完 60 号网点，立刻送印！"
                      : "DON!! Chapter 14 double spread is screened at 60 LPI—send it to press!"
                    : bubbleVariant === "thought"
                      ? isZh
                        ? "如果把右格边框加粗到 2.5px，视线的冲击力会不会翻倍？"
                        : "If we thicken the right gutter to 2.5px, the eye-path impact doubles..."
                      : isZh
                        ? "欢迎来到分镜社！每一块组件都遵循实体漫画纸与浓墨硬投影法则。"
                        : "Welcome to Koma Press! Every block follows physical comic paper and hard ink shadow rules."}
                </MngSpeechBubble>

                <MngSpeechBubble
                  variant="speech"
                  tail="right"
                  tone="vermilion"
                  speaker={isZh ? "责编 · 水木" : "EDITOR MIZUKI"}
                >
                  {isZh
                    ? "朱红底强制配纯纸白字，明黄底强制配浓墨黑字，绝不失焦！"
                    : "Vermilion always pairs with comic white, electric yellow always with jet black ink!"}
                </MngSpeechBubble>
              </div>
            </MngPanel>
          </div>
        </section>

        {/* SECTION 02: Color & WCAG AA Contrast Ledger */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="mng-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                {isZh
                  ? "02 · 印刷色板与 WCAG AA 对比度纪律"
                  : "02 · PRINT PALETTE & WCAG AA INK PAIRS"}
              </span>
              <h2 className="mng-display mt-1 text-2xl font-black sm:text-3xl">
                {isZh ? "浅色漫画原稿纸 × 深色深夜墨印页" : "Pure Comic Paper × Midnight Ink Page"}
              </h2>
            </div>
            <MngBadge tone="yellow">
              <MngIcon icon={Check} size="xs" />
              <span>WCAG AA &gt;= 4.5:1 VERIFIED</span>
            </MngBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <MngPanel key={sw.token} shadow="ink" className="p-4">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--mng-border)",
                    }}
                    className="h-12 w-12 shrink-0 border-[2.5px]"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--mng-ink)]">{sw.label}</div>
                    <div className="mng-mono mt-0.5 text-xs font-bold text-[var(--mng-vermilion-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--mng-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </MngPanel>
            ))}
          </div>
        </section>

        {/* SECTION 03: Controls, 7-States & 2.2px G-Pen Icons */}
        <section className="mb-16">
          <div className="mb-6">
            <span className="mng-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
              {isZh
                ? "03 · 全状态控件与 2.2PX G 笔图标矩阵"
                : "03 · BOUNDARY STATES & 2.2PX G-PEN ICONS"}
            </span>
            <h2 className="mng-display mt-1 text-2xl font-black sm:text-3xl">
              {isZh
                ? "实体硬投影按钮、错误告警与漫画工具图标"
                : "Hard-Shadow Controls, Validation Alerts & Icon Grid"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <MngPanel shadow="ink" className="space-y-5 p-5 lg:col-span-5">
              <div className="mng-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--mng-ink-muted)]">
                {isZh ? "印章操作按钮与状态" : "INK STAMP BUTTONS & STATES"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <MngButton variant="vermilion">
                  <MngIcon icon={Flame} size="xs" />
                  <span>{isZh ? "发布新话" : "Publish Issue"}</span>
                </MngButton>
                <MngButton variant="yellow">
                  <MngIcon icon={Zap} size="xs" />
                  <span>{isZh ? "贴网预览" : "Apply Tone"}</span>
                </MngButton>
                <MngButton variant="ink">
                  <MngIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "校对盖章" : "Stamp OK"}</span>
                </MngButton>
                <MngButton variant="outline">
                  <MngIcon icon={Scissors} size="xs" />
                  <span>{isZh ? "裁切出血" : "Trim Bleed"}</span>
                </MngButton>
                <MngButton variant="vermilion" loading>
                  <span>{isZh ? "拼版中..." : "Typesetting..."}</span>
                </MngButton>
                <MngButton variant="outline" disabled>
                  <span>{isZh ? "已锁稿" : "Locked"}</span>
                </MngButton>
              </div>

              <div className="space-y-3 border-t-2 border-[var(--mng-rule)] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <MngLoader
                    size="sm"
                    label={
                      isZh ? "正在导出 600 DPI 印刷分色稿..." : "Exporting 600 DPI print plates..."
                    }
                  />
                  <MngBadge tone="cyan">
                    <span>CMYK + K</span>
                  </MngBadge>
                </div>
                <MngInput
                  label={isZh ? "稿件通行证编号（Error 态示例）" : "PRESS PASS CODE (ERROR STATE)"}
                  value="KM-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "格式无效：创作者通行证需以 KOMA- 开头并含 4 位以上编号。"
                      : "Invalid code: Creator Press Pass must start with KOMA- followed by 4+ chars."
                  }
                />
              </div>
            </MngPanel>

            <MngPanel shadow="ink" halftone="corner" className="p-5 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="mng-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--mng-ink-muted)]">
                  {isZh ? "2.2PX G 笔蘸墨图标标本" : "2.2PX G-PEN BOLD ICON SPECIMEN"}
                </span>
                <MngBadge tone="yellow">STROKE 2.2PX</MngBadge>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: PenTool, label: "G-PEN" },
                  { icon: Grid2x2, label: "KOMA" },
                  { icon: Layers, label: "TONE" },
                  { icon: Zap, label: "SFX" },
                  { icon: MessageSquare, label: "BUBBLE" },
                  { icon: BookOpen, label: "ISSUE" },
                  { icon: Stamp, label: "PROOF" },
                  { icon: Scissors, label: "BLEED" },
                  { icon: Type, label: "LETTER" },
                  { icon: Flame, label: "CLIMAX" },
                  { icon: Sparkles, label: "BURST" },
                  { icon: Check, label: "PRESS" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--mng-border)",
                      backgroundColor: "var(--mng-bg-surface)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border-2 py-3"
                  >
                    <MngIcon icon={item.icon} size="md" className="text-[var(--mng-ink)]" />
                    <span className="mng-mono text-[10px] font-bold text-[var(--mng-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </MngPanel>
          </div>
        </section>

        {/* SECTION 04: Snap-Cut Motion Lab & Do / Don't Redlines */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="mng-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                {isZh ? "04 · 硬切分镜动效实验室" : "04 · SNAP-CUT IMPACT MOTION LAB"}
              </span>
              <h2 className="mng-display mt-1 text-2xl font-black sm:text-3xl">
                {isZh
                  ? "利落压感切镜 · 拒绝黏腻果冻弹跳"
                  : "Decisive Comic Snap-Cuts · Zero Elastic Jelly"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <MngButton
                size="sm"
                variant={slowFactor === 2 ? "yellow" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× IMPACT"}</span>
              </MngButton>
              <MngButton
                size="sm"
                variant="vermilion"
                onClick={() => {
                  setImpactOpen((v) => !v);
                  setImpactRun((r) => r + 1);
                }}
              >
                <MngIcon icon={impactOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发切镜演示" : "Trigger Snap-Cut"}</span>
              </MngButton>
            </div>
          </div>

          <MngPanel shadow="ink" className="mb-6 divide-y-2 divide-[var(--mng-rule)]">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${impactRun}`}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="mng-mono bg-[var(--mng-yellow)] px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--mng-on-yellow)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-bold text-[var(--mng-ink)]">{track.label}</span>
                  </div>
                  <div className="mng-mono mt-1 text-[11px] text-[var(--mng-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--mng-border)",
                      backgroundColor: "var(--mng-bg-surface)",
                    }}
                    className="relative h-7 w-full overflow-hidden border-2"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: impactOpen ? "88%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full border-r-2 border-[var(--mng-border)]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </MngPanel>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <MngPanel shadow="ink" className="p-5">
              <div className="mb-2 flex items-center gap-2">
                <MngBadge tone="yellow">
                  <MngIcon icon={Check} size="xs" />
                  <span>{isZh ? "漫画印刷法则 · DO" : "PRINT CRAFT · DO"}</span>
                </MngBadge>
              </div>
              <p className="text-sm leading-relaxed text-[var(--mng-ink-secondary)]">
                {isZh
                  ? "使用纯 CSS 径向网点、2.5px 浓墨边框、4px 实体硬投影、-3deg 飘带与明黄配黑墨 / 朱红配纸白高对比组合，在浅色原稿纸与深色墨印页中都锋利夺目。"
                  : "Layer pure-CSS radial halftones, 2.5px ink frames, 4px solid offset shadows, -3deg ribbons, and AA-locked yellow/black & vermilion/white pairings across Light and Dark modes."}
              </p>
            </MngPanel>

            <MngPanel shadow="pop" className="p-5">
              <div className="mb-2 flex items-center gap-2">
                <MngBadge tone="vermilion">
                  <MngIcon icon={AlertCircle} size="xs" />
                  <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
                </MngBadge>
              </div>
              <p className="text-sm leading-relaxed text-[var(--mng-ink-secondary)]">
                {isZh
                  ? "禁止在白色画布上直接写 #ffd500 浅黄小字、禁止套用模糊毛玻璃渐变或柔和圆角 SaaS 阴影，也严禁混入受版权保护的商业日漫角色或位图网点图片。"
                  : "Never place raw #ffd500 text directly on white paper, never use soft blurry SaaS shadows or frosted glass gradients, and never embed copyrighted manga IP or raster screentone PNGs."}
              </p>
            </MngPanel>
          </div>
        </section>
      </div>
    </div>
  );
}

export default MangaPopPrimitivesDemo;
