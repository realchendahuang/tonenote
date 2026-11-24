import {
  Disc3,
  Headphones,
  Heart,
  Library,
  ListMusic,
  Mic2,
  Pause,
  Play,
  Radio,
  Repeat,
  RotateCcw,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  Waves,
} from "lucide-react";
import * as React from "react";

export type SpotifyLocale = "zh" | "en";
export type SpotifyMood = "emerald" | "crimson" | "indigo" | "amber";

export const SPOTIFY_WASH_VAR: Record<SpotifyMood, string> = {
  emerald: "var(--spt-wash-emerald)",
  crimson: "var(--spt-wash-crimson)",
  indigo: "var(--spt-wash-indigo)",
  amber: "var(--spt-wash-amber)",
};

export const SPOTIFY_LYRICS_VAR: Record<SpotifyMood, string> = {
  emerald: "var(--spt-lyrics-emerald)",
  crimson: "var(--spt-lyrics-crimson)",
  indigo: "var(--spt-lyrics-indigo)",
  amber: "var(--spt-lyrics-amber)",
};

/**
 * Clean-room geometric acoustic equalizer ring emblem (zero proprietary Spotify logos).
 */
export function SpotifySoundwaveMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="14" cy="14" r="13" fill="var(--spt-green)" />
      <rect x="7.5" y="12" width="2.4" height="6" rx="1.2" fill="var(--spt-on-green)" />
      <rect x="11.2" y="8" width="2.4" height="12" rx="1.2" fill="var(--spt-on-green)" />
      <rect x="14.9" y="10" width="2.4" height="9" rx="1.2" fill="var(--spt-on-green)" />
      <rect x="18.6" y="13" width="2.4" height="5" rx="1.2" fill="var(--spt-on-green)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px rounded acoustic icon wrapper over lucide-react.
 */
export type SpotifyIconSize = "xs" | "sm" | "md" | "lg";

const SPOTIFY_ICON_SPECS: Record<SpotifyIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.7 },
};

export function SpotifyIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SpotifyIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SPOTIFY_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room generative geometric album cover artwork across 4 dynamic mood palettes.
 */
const ART_PALETTES: Record<
  SpotifyMood,
  { bg1: string; bg2: string; ring: string; accent: string; soft: string }
> = {
  emerald: {
    bg1: "#0d3b23",
    bg2: "#1ed760",
    ring: "#86efac",
    accent: "#062112",
    soft: "rgba(255,255,255,0.2)",
  },
  crimson: {
    bg1: "#4c0519",
    bg2: "#e11d48",
    ring: "#fda4af",
    accent: "#2a040e",
    soft: "rgba(255,255,255,0.22)",
  },
  indigo: {
    bg1: "#1e1b4b",
    bg2: "#6366f1",
    ring: "#c7d2fe",
    accent: "#110f2e",
    soft: "rgba(255,255,255,0.22)",
  },
  amber: {
    bg1: "#451a03",
    bg2: "#d97706",
    ring: "#fde68a",
    accent: "#290f02",
    soft: "rgba(255,255,255,0.22)",
  },
};

export function SpotifyAlbumArt({
  mood = "emerald",
  variant = 0,
  className = "h-12 w-12",
  rounded = "rounded-[6px]",
}: {
  mood?: SpotifyMood;
  variant?: number;
  className?: string;
  rounded?: string;
}) {
  const p = ART_PALETTES[mood];
  const gradId = React.useId();
  const mode = variant % 4;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`shrink-0 overflow-hidden ${rounded} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.bg2} />
          <stop offset="100%" stopColor={p.bg1} />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#${gradId})`} />
      {mode === 0 && (
        <>
          <circle cx="60" cy="60" r="42" stroke={p.soft} strokeWidth="2" />
          <circle
            cx="60"
            cy="60"
            r="28"
            fill={p.accent}
            fillOpacity="0.52"
            stroke={p.ring}
            strokeWidth="2.5"
          />
          <circle cx="60" cy="60" r="9" fill={p.ring} />
        </>
      )}
      {mode === 1 && (
        <>
          <path d="M0 84C30 58 62 102 120 62V120H0V84Z" fill={p.accent} fillOpacity="0.48" />
          <path
            d="M0 64C34 38 72 78 120 40"
            stroke={p.ring}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="84" cy="34" r="14" fill={p.ring} fillOpacity="0.82" />
        </>
      )}
      {mode === 2 && (
        <>
          <rect x="20" y="20" width="80" height="80" rx="18" stroke={p.soft} strokeWidth="2" />
          <rect x="34" y="48" width="8" height="36" rx="4" fill={p.ring} />
          <rect x="50" y="34" width="8" height="50" rx="4" fill="#ffffff" />
          <rect x="66" y="42" width="8" height="42" rx="4" fill={p.ring} />
          <rect x="82" y="54" width="8" height="30" rx="4" fill={p.soft} />
        </>
      )}
      {mode === 3 && (
        <>
          <polygon
            points="60,18 102,94 18,94"
            fill={p.accent}
            fillOpacity="0.46"
            stroke={p.ring}
            strokeWidth="2.5"
          />
          <circle cx="60" cy="68" r="14" fill={p.ring} fillOpacity="0.9" />
          <circle cx="60" cy="68" r="5" fill={p.accent} />
        </>
      )}
    </svg>
  );
}

/**
 * Signature Spotify Encore #1ed760 Circular Play / Pause Orb (#000000 glyph = 11.5:1 WCAG AAA).
 */
export function SpotifyPlayOrb({
  playing = false,
  size = "md",
  onClick,
  ariaLabel,
  elevated = true,
  className = "",
}: {
  playing?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
  elevated?: boolean;
  className?: string;
}) {
  const dim = size === "sm" ? "h-9 w-9" : size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const iconPx = size === "sm" ? 15 : size === "lg" ? 22 : 18;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={playing}
      style={{
        backgroundColor: "var(--spt-green)",
        color: "var(--spt-on-green)",
        boxShadow: elevated ? "var(--spt-orb-shadow)" : "none",
      }}
      className={`spt-play-orb inline-flex shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)] ${dim} ${className}`}
    >
      {playing ? (
        <Pause size={iconPx} fill="currentColor" strokeWidth={0} />
      ) : (
        <Play size={iconPx} fill="currentColor" strokeWidth={0} className="translate-x-[1px]" />
      )}
    </button>
  );
}

/**
 * Animated 3-bar active track equalizer indicator (--spt-green-text for Light + Dark AA/AAA).
 */
export function SpotifyEqualizerBars({
  playing = true,
  color = "var(--spt-green-text)",
  className = "",
}: {
  playing?: boolean;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-3.5 w-3.5 items-end justify-center gap-[2px] ${className}`}
      aria-hidden="true"
    >
      <span
        style={{ backgroundColor: color }}
        className={`h-full w-[2.5px] rounded-[1px] ${playing ? "spt-eq-bar-1" : "h-[40%]"}`}
      />
      <span
        style={{ backgroundColor: color }}
        className={`h-full w-[2.5px] rounded-[1px] ${playing ? "spt-eq-bar-2" : "h-[70%]"}`}
      />
      <span
        style={{ backgroundColor: color }}
        className={`h-full w-[2.5px] rounded-[1px] ${playing ? "spt-eq-bar-3" : "h-[50%]"}`}
      />
    </span>
  );
}

export function SpotifySpinner({
  size = "sm",
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "md" ? 18 : 14;
  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`spt-spinner shrink-0 ${className}`}
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.9" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function SpotifySkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <span aria-hidden="true" className={`spt-skeleton block rounded-[6px] ${className}`} />;
}

export interface SpotifyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "green" | "chalk" | "surface" | "ghost";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function SpotifyButton({
  variant = "surface",
  size = "sm",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: SpotifyButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "xs"
      ? "h-7 px-3 text-xs gap-1.5"
      : size === "md"
        ? "h-11 px-6 text-sm gap-2"
        : "h-9 px-4 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<SpotifyButtonProps["variant"]>, React.CSSProperties> = {
    green: {
      backgroundColor: "var(--spt-green)",
      color: "var(--spt-on-green)",
      border: "1px solid transparent",
    },
    chalk: {
      backgroundColor: "var(--spt-pill-active-bg)",
      color: "var(--spt-pill-active-fg)",
      border: "1px solid transparent",
    },
    surface: {
      backgroundColor: "var(--spt-pill-bg)",
      color: "var(--spt-pill-fg)",
      border: "1px solid var(--spt-border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--spt-ink-muted)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styleMap[variant],
        ...style,
      }}
      className={[
        "spt-interactive inline-flex select-none items-center justify-center rounded-full font-semibold whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--spt-bg-hover)] hover:text-[var(--spt-ink)]"
          : variant === "green"
            ? "hover:bg-[var(--spt-green-hover)]"
            : "hover:brightness-95",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SpotifySpinner size={size === "xs" ? "xs" : "sm"} /> : null}
      {children}
    </button>
  );
}

/**
 * Spotify Pill Category Filter Bar (9999px rounded chips).
 */
export function SpotifyPillFilter<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div role="tablist" className="flex flex-wrap items-center gap-2">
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
              backgroundColor: active ? "var(--spt-pill-active-bg)" : "var(--spt-pill-bg)",
              color: active ? "var(--spt-pill-active-fg)" : "var(--spt-pill-fg)",
            }}
            className="spt-interactive inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Spotify Progress / Volume Scrubber Bar.
 */
export function SpotifyScrubber({
  value,
  max = 100,
  onChange,
  ariaLabel,
  accentGreen = false,
  onDarkSurface = false,
  className = "",
}: {
  value: number;
  max?: number;
  onChange: (next: number) => void;
  ariaLabel: string;
  accentGreen?: boolean;
  onDarkSurface?: boolean;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, max > 0 ? (value / max) * 100 : 0));

  return (
    <div className={`group relative flex h-4 w-full min-w-0 items-center ${className}`}>
      <div
        style={{
          backgroundColor: onDarkSurface ? "rgba(255, 255, 255, 0.28)" : "var(--spt-track-rail)",
        }}
        className="relative h-1 w-full overflow-hidden rounded-full"
      >
        <div
          style={{
            width: `${pct}%`,
            backgroundColor: accentGreen
              ? "var(--spt-green)"
              : onDarkSurface
                ? "#ffffff"
                : "var(--spt-track-fill)",
          }}
          className="h-full rounded-full transition-colors duration-150 group-hover:bg-[var(--spt-green)]"
        />
      </div>
      <div
        aria-hidden="true"
        style={{
          left: `calc(${pct}% - 6px)`,
          backgroundColor: onDarkSurface ? "#ffffff" : "var(--spt-ink)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
        }}
        className="pointer-events-none absolute h-3 w-3 rounded-full opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      />
      <input
        type="range"
        min={0}
        max={max}
        value={value}
        aria-label={ariaLabel}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}

/**
 * Spotify Rounded Audio Preference Toggle Switch.
 */
export function SpotifySwitch({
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
        backgroundColor: checked ? "var(--spt-green)" : "var(--spt-pill-bg)",
        borderColor: checked ? "transparent" : "var(--spt-border-strong)",
      }}
      className="spt-interactive inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full border p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]"
    >
      <span
        style={{
          transform: checked ? "translateX(18px)" : "translateX(0px)",
          backgroundColor: checked ? "var(--spt-on-green)" : "var(--spt-ink-muted)",
          transition: "transform 160ms var(--spt-ease-out)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function formatTimecode(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem}`;
}

/* ==========================================================================
 * Interactive Spotify Primitives Laboratory
 * ========================================================================== */
export function SpotifyPrimitivesDemo({ locale = "zh" }: { locale?: SpotifyLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Dynamic Album-Color Wash & Charcoal Ladder
  const [mood, setMood] = React.useState<SpotifyMood>("emerald");

  // 02. Play Orbs, Pill Filters & Live Scrubber
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [pillCat, setPillCat] = React.useState<"all" | "music" | "podcasts" | "lossless">("all");
  const [progressSec, setProgressSec] = React.useState(118);
  const [liked, setLiked] = React.useState(true);
  const [crossfade, setCrossfade] = React.useState(true);

  // 03. Iconography Calibration
  const [selectedIconId, setSelectedIconId] = React.useState("library");

  // 04. Encore Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);

  const replayTracks = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const moodMeta: { id: SpotifyMood; label: string; album: string; hex: string }[] = [
    {
      id: "emerald",
      label: isZh ? "祖母绿" : "Emerald",
      album: isZh ? "午夜合成器 · 2026" : "Midnight Synthwave",
      hex: "#1b5e36",
    },
    {
      id: "crimson",
      label: isZh ? "绯红黑胶" : "Crimson",
      album: isZh ? "丝绒不插电" : "Velvet Unplugged",
      hex: "#831d32",
    },
    {
      id: "indigo",
      label: isZh ? "深空靛蓝" : "Indigo",
      album: isZh ? "深度专注声场" : "Deep Focus Orbit",
      hex: "#34308a",
    },
    {
      id: "amber",
      label: isZh ? "日落琥珀" : "Amber",
      album: isZh ? "黄金时刻爵士" : "Golden Hour Jazz",
      hex: "#854912",
    },
  ];

  const activeMood = moodMeta.find((m) => m.id === mood) ?? moodMeta[0];

  const surfaces = [
    {
      level: "S0",
      name: isZh ? "主声场 Canvas" : "Canvas",
      token: "--spt-bg",
      hex: "#121212",
      bg: "var(--spt-bg)",
    },
    {
      level: "S1",
      name: isZh ? "媒体卡片 Card" : "Card Surface",
      token: "--spt-bg-surface",
      hex: "#181818",
      bg: "var(--spt-bg-surface)",
    },
    {
      level: "S2",
      name: isZh ? "控件浮层 Elevated" : "Elevated",
      token: "--spt-bg-elevated",
      hex: "#242424",
      bg: "var(--spt-bg-elevated)",
    },
    {
      level: "S3",
      name: isZh ? "卡片悬停 Hover" : "Highlight",
      token: "--spt-bg-highlight",
      hex: "#282828",
      bg: "var(--spt-bg-highlight)",
    },
  ];

  const acousticIcons = [
    { id: "library", icon: Library, label: isZh ? "音乐库" : "Library", role: "md · Sidebar" },
    { id: "search", icon: Search, label: isZh ? "探索搜索" : "Search", role: "md · Pill Bar" },
    { id: "list", icon: ListMusic, label: isZh ? "播放队列" : "Queue", role: "sm · Transport" },
    { id: "mic", icon: Mic2, label: isZh ? "同步歌词" : "Lyrics", role: "sm · Stage" },
    { id: "radio", icon: Radio, label: isZh ? "电台流" : "Radio", role: "sm · Mixes" },
    { id: "disc", icon: Disc3, label: isZh ? "专辑视图" : "Album", role: "md · Cover" },
    { id: "shuffle", icon: Shuffle, label: isZh ? "随机播放" : "Shuffle", role: "xs · Deck" },
    { id: "repeat", icon: Repeat, label: isZh ? "单曲循环" : "Repeat", role: "xs · Deck" },
    {
      id: "headphones",
      icon: Headphones,
      label: isZh ? "共听会话" : "Jam Session",
      role: "sm · Connect",
    },
    { id: "waves", icon: Waves, label: isZh ? "无损声学" : "Lossless", role: "sm · Quality" },
    { id: "volume", icon: Volume2, label: isZh ? "音量控制" : "Volume", role: "sm · Deck" },
    { id: "eq", icon: SlidersHorizontal, label: isZh ? "均衡器" : "Equalizer", role: "sm · Audio" },
  ];

  const activeIconMeta = acousticIcons.find((i) => i.id === selectedIconId) ?? acousticIcons[0];

  const motionTracks = [
    {
      id: "press",
      name: isZh ? "播放球按压反馈（Press Snap）" : "Play Orb Press Snap",
      durationMs: 100,
      easing: "var(--spt-ease-out)",
      accent: "var(--spt-ink)",
    },
    {
      id: "pill",
      name: isZh ? "胶囊筛选切换（Pill Switch）" : "Category Pill Toggle",
      durationMs: 160,
      easing: "var(--spt-ease-pill)",
      accent: "var(--spt-indigo)",
    },
    {
      id: "orb",
      name: isZh ? "封面悬停播放球浮升（Orb Rise）" : "Card Hover Play Orb Rise",
      durationMs: 200,
      easing: "var(--spt-ease-out)",
      accent: "var(--spt-green)",
    },
    {
      id: "wash",
      name: isZh ? "动态专辑色晕染转场（Hero Wash）" : "Dynamic Album Wash Crossfade",
      durationMs: 420,
      easing: "var(--spt-ease-wash)",
      accent: "var(--spt-amber)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg)", color: "var(--spt-ink)" }}
      className="spt-root min-h-full"
    >
      {/* Dynamic Album-Color Hero Wash Banner */}
      <div
        style={{ backgroundImage: SPOTIFY_WASH_VAR[mood] }}
        className="spt-hero-wash px-5 pt-7 pb-8 sm:px-10 sm:pt-10"
      >
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
              <SpotifyAlbumArt
                mood={mood}
                variant={moodMeta.findIndex((m) => m.id === mood)}
                className="h-16 w-16 shadow-lg sm:h-20 sm:w-20"
                rounded="rounded-[8px]"
              />
              <div className="min-w-0">
                <span
                  style={{ color: "var(--spt-green-text)" }}
                  className="spt-tabular inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider"
                >
                  <SpotifyEqualizerBars playing={isPlaying} />
                  <span>
                    {isZh ? "01 · 动态专辑色顶部晕染" : "01 · Dynamic Album-Color Hero Wash"}
                  </span>
                </span>
                <h2 className="spt-display mt-1 truncate text-2xl font-extrabold sm:text-3xl">
                  {activeMood.album}
                </h2>
                <p
                  style={{ color: "var(--spt-ink-secondary)" }}
                  className="mt-0.5 text-xs sm:text-sm"
                >
                  {isZh
                    ? "点击右侧色温胶囊，实时切换顶部专辑提取渐变与三阶炭黑声场。"
                    : "Switch mood pills to shift the extracted album-art gradient wash seamlessly."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {moodMeta.map((m) => {
                const active = m.id === mood;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    style={{
                      backgroundColor: active ? "var(--spt-pill-active-bg)" : "var(--spt-pill-bg)",
                      color: active ? "var(--spt-pill-active-fg)" : "var(--spt-pill-fg)",
                    }}
                    className="spt-interactive inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold whitespace-nowrap"
                  >
                    <span
                      style={{ backgroundColor: m.hex }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/40"
                    />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Step Charcoal Surface Ladder */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {surfaces.map((s) => (
              <div
                key={s.level}
                style={{
                  backgroundColor: s.bg,
                  borderColor: "var(--spt-border)",
                }}
                className="flex min-w-0 flex-col justify-between gap-5 rounded-[10px] border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--spt-pill-bg)",
                      color: "var(--spt-ink-secondary)",
                    }}
                    className="spt-tabular rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  >
                    {s.level}
                  </span>
                  <span
                    style={{ color: "var(--spt-ink-muted)" }}
                    className="spt-tabular text-[11px]"
                  >
                    {s.hex}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">{s.name}</div>
                  <div
                    style={{ color: "var(--spt-ink-muted)" }}
                    className="spt-tabular mt-0.5 truncate text-[10.5px]"
                  >
                    {s.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-12 px-5 pt-4 pb-10 sm:px-10">
        {/* ================================================================
         * 02. Play Orbs (#000 on #1ed760), Pill Filters & Transport Scrubber
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-5 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: "var(--spt-ink-muted)" }}
                className="spt-tabular text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "02 · 圆形播放球与胶囊操作" : "02 · Play Orbs & Pill Controls"}
              </span>
              <span
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  color: "var(--spt-green-text)",
                }}
                className="spt-tabular rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
              >
                #000 / #1ed760 · 11.5:1
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <SpotifyPlayOrb
                size="lg"
                playing={isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
                ariaLabel={isZh ? "大号播放球" : "Large Play orb"}
              />
              <SpotifyPlayOrb
                size="md"
                playing={isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
                ariaLabel={isZh ? "中号播放球" : "Medium Play orb"}
              />
              <SpotifyPlayOrb
                size="sm"
                playing={isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
                ariaLabel={isZh ? "小号播放球" : "Small Play orb"}
              />

              <div className="flex flex-wrap items-center gap-2">
                <SpotifyButton variant="green" size="sm" onClick={() => setIsPlaying((p) => !p)}>
                  <SpotifyIcon icon={isPlaying ? Pause : Play} size="xs" />
                  <span>
                    {isPlaying ? (isZh ? "正在播放" : "Playing") : isZh ? "播放全部" : "Play all"}
                  </span>
                </SpotifyButton>
                <SpotifyButton variant="chalk" size="sm">
                  {isZh ? "升级会员" : "Explore Pro"}
                </SpotifyButton>
                <SpotifyButton variant="surface" size="sm" onClick={() => setLiked((l) => !l)}>
                  <Heart
                    size={14}
                    strokeWidth={1.8}
                    fill={liked ? "var(--spt-green-text)" : "none"}
                    style={{ color: liked ? "var(--spt-green-text)" : "currentColor" }}
                    className="shrink-0"
                  />
                  <span>{liked ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}</span>
                </SpotifyButton>
                <SpotifyButton variant="surface" size="sm" loading>
                  <span>{isZh ? "缓冲无损中…" : "Buffering FLAC..."}</span>
                </SpotifyButton>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--spt-border)" }}
              className="flex items-center gap-3 border-t pt-3"
            >
              <SpotifySkeleton className="h-9 w-9 shrink-0 rounded-[6px]" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <SpotifySkeleton className="h-3 w-36" />
                <SpotifySkeleton className="h-2.5 w-24" />
              </div>
              <SpotifySpinner size="xs" className="text-[var(--spt-green-text)]" />
            </div>

            <div style={{ borderColor: "var(--spt-border)" }} className="space-y-2.5 border-t pt-4">
              <div style={{ color: "var(--spt-ink-muted)" }} className="text-[11px] font-medium">
                {isZh ? "胶囊分类筛选（9999px）" : "Pill Category Filters (9999px)"}
              </div>
              <SpotifyPillFilter
                value={pillCat}
                onChange={setPillCat}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "music", label: isZh ? "音乐" : "Music" },
                  { value: "podcasts", label: isZh ? "播客" : "Podcasts" },
                  { value: "lossless", label: isZh ? "无损 FLAC" : "Lossless" },
                ]}
              />
            </div>
          </div>

          {/* Live Transport & Scrubber Mini Deck */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <SpotifyAlbumArt mood={mood} variant={2} className="h-12 w-12" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ color: "var(--spt-green-text)" }}
                      className="truncate text-sm font-bold"
                    >
                      {isZh ? "霓虹港湾 · Neon Harbor" : "Neon Harbor (Analog Mix)"}
                    </span>
                    <SpotifyEqualizerBars playing={isPlaying} />
                  </div>
                  <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-xs">
                    {isZh ? "林屿声学 · 24-bit 无损母带" : "Linyu Acoustics · 24-bit Lossless"}
                  </div>
                </div>
              </div>

              <SpotifySwitch
                checked={crossfade}
                onChange={setCrossfade}
                ariaLabel={isZh ? "无缝淡入淡出" : "Toggle crossfade"}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setProgressSec(0)}
                  style={{ color: "var(--spt-ink-muted)" }}
                  className="spt-interactive rounded-full p-1.5 hover:text-[var(--spt-ink)]"
                  aria-label={isZh ? "上一首" : "Previous"}
                >
                  <SpotifyIcon icon={SkipBack} size="md" />
                </button>
                <SpotifyPlayOrb
                  size="sm"
                  elevated={false}
                  playing={isPlaying}
                  onClick={() => setIsPlaying((p) => !p)}
                  ariaLabel={isZh ? "播放或暂停" : "Play or pause"}
                />
                <button
                  type="button"
                  onClick={() => setProgressSec(210)}
                  style={{ color: "var(--spt-ink-muted)" }}
                  className="spt-interactive rounded-full p-1.5 hover:text-[var(--spt-ink)]"
                  aria-label={isZh ? "下一首" : "Next"}
                >
                  <SpotifyIcon icon={SkipForward} size="md" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  style={{ color: "var(--spt-ink-muted)" }}
                  className="spt-tabular w-9 text-right text-[11px]"
                >
                  {formatTimecode(progressSec)}
                </span>
                <SpotifyScrubber
                  value={progressSec}
                  max={246}
                  onChange={setProgressSec}
                  accentGreen={isPlaying}
                  ariaLabel={isZh ? "播放进度条" : "Playback progress"}
                />
                <span
                  style={{ color: "var(--spt-ink-muted)" }}
                  className="spt-tabular w-9 text-[11px]"
                >
                  {formatTimecode(246)}
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                borderColor: "var(--spt-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-xs"
            >
              <span style={{ color: "var(--spt-ink-secondary)" }}>
                {isZh ? "平滑淡入淡出（Crossfade）" : "Gapless Crossfade"}
              </span>
              <span
                style={{ color: "var(--spt-green-text)" }}
                className="spt-tabular font-semibold"
              >
                {crossfade ? "6.0s ON" : "OFF"}
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. Acoustic Iconography & Stroke Spec (1.75px)
         * ================================================================ */}
        <section style={{ borderColor: "var(--spt-border)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ color: "var(--spt-green-text)" }}
                className="spt-tabular text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh
                  ? "03 · 声学图标体系与 1.75px 描边规范"
                  : "03 · Acoustic Iconography & 1.75px Stroke"}
              </span>
              <h3 className="spt-display mt-1 text-xl font-bold">
                {isZh
                  ? "圆润 1.75px 功能图标搭配实心高对比播放三角"
                  : "Rounded 1.75px Utility Strokes Paired with Solid Transport Controls"}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs">
              <SpotifySoundwaveMark className="h-6 w-6" />
              <span style={{ color: "var(--spt-ink-muted)" }} className="spt-tabular">
                Clean-Room Emblem
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-4 rounded-[12px] border p-4"
          >
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {acousticIcons.map((item) => {
                const active = item.id === selectedIconId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    style={{
                      backgroundColor: active ? "var(--spt-bg-highlight)" : "transparent",
                      borderColor: active ? "var(--spt-green-border)" : "var(--spt-border)",
                      color: active ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                    }}
                    className="spt-interactive flex min-w-0 flex-col items-center gap-1.5 rounded-[8px] border px-2 py-2.5 text-center"
                  >
                    <SpotifyIcon icon={item.icon} size="md" />
                    <span
                      style={{ color: active ? "var(--spt-ink)" : "var(--spt-ink-muted)" }}
                      className="max-w-full truncate text-[11px] font-medium"
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                borderColor: "var(--spt-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-xs"
            >
              <span className="inline-flex items-center gap-2">
                <SpotifyIcon icon={activeIconMeta.icon} size="sm" />
                <span className="font-semibold">{activeIconMeta.label}</span>
                <span style={{ color: "var(--spt-ink-muted)" }}>· {activeIconMeta.role}</span>
              </span>
              <span
                style={{ color: "var(--spt-green-text)" }}
                className="spt-tabular text-[11px] font-semibold"
              >
                strokeWidth=1.75
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Encore 200ms Motion Lab
         * ================================================================ */}
        <section style={{ borderColor: "var(--spt-border)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ color: "var(--spt-green-text)" }}
                className="spt-tabular text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "04 · Encore 播放动效赛道" : "04 · Encore 200ms Motion Lab"}
              </span>
              <h3 className="spt-display mt-1 text-xl font-bold">
                {isZh
                  ? "200ms 播放球悬停浮升 · 420ms 动态专辑色渐变"
                  : "200ms Play-Orb Rise · 420ms Album-Color Wash Crossfade"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SpotifyPillFilter
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <SpotifyButton variant="green" size="xs" onClick={replayTracks}>
                <SpotifyIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </SpotifyButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-4 rounded-[12px] border p-5"
          >
            {motionTracks.map((track) => {
              const effMs = track.durationMs * speedMult;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">{track.name}</span>
                    <span
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="spt-tabular text-[11px]"
                    >
                      {effMs}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--spt-bg-elevated)",
                      borderColor: "var(--spt-border)",
                    }}
                    className="h-7 rounded-full border px-2 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{ left: "88%", backgroundColor: "var(--spt-border-strong)" }}
                        className="pointer-events-none absolute top-0 bottom-0 w-px"
                      />
                      <span
                        style={{
                          backgroundColor: track.accent,
                          transform: raceActive
                            ? "translateX(calc(88cqi - 14px))"
                            : "translateX(0px)",
                          transition: raceActive ? `transform ${effMs}ms ${track.easing}` : "none",
                        }}
                        className="block h-3.5 w-3.5 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default SpotifyPrimitivesDemo;
