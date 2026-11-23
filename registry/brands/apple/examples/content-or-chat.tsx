import * as React from "react";
import {
  Airplay,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
  Wifi,
} from "lucide-react";
import {
  AppleIcon,
  LiquidGlassSlider,
  LiquidGlassSurface,
} from "../primitives";

const TRACKS = [
  {
    title: "Monterey Drift (Acoustic)",
    artist: "Pacific Ensemble — Coastal Studies",
    elapsed: "1:42",
    duration: "4:28",
    artwork: "linear-gradient(135deg, #fb7185 0%, #f59e0b 50%, #38bdf8 100%)",
  },
  {
    title: "Tahoe Glass Horizon",
    artist: "Alpine Chamber — Field Tape 04",
    elapsed: "2:15",
    duration: "5:04",
    artwork: "linear-gradient(135deg, #38bdf8 0%, #5856d6 55%, #bf5af2 100%)",
  },
  {
    title: "Big Sur Rainlight",
    artist: "Marin Strings — Nocturne",
    elapsed: "0:58",
    duration: "3:49",
    artwork: "linear-gradient(135deg, #34d399 0%, #0284c7 52%, #1d4ed8 100%)",
  },
] as const;

const COPY = {
  en: {
    daylight: "Daylight",
    night: "Midnight",
    scrim: "Backdrop Dimming",
    scrimColon: ": ",
    scrimOn: "ON",
    scrimOff: "OFF",
    audioQuality: "Spatial Audio · Lossless",
    progressAria: "Playback position",
    previous: "Previous",
    pause: "Pause",
    play: "Play",
    next: "Next",
    off: "Off",
    livingRoom: "Living Room",
    notConnected: "Not Connected",
    focusTitle: "Focus",
    focusOn: "Deep Work",
    focusOff: "Off",
    volumeAria: "System Volume",
  },
  zh: {
    daylight: "日光场景",
    night: "午夜场景",
    scrim: "背景压暗",
    scrimColon: "：",
    scrimOn: "开",
    scrimOff: "关",
    audioQuality: "空间音频 · 无损",
    progressAria: "播放进度",
    previous: "上一首",
    pause: "暂停",
    play: "播放",
    next: "下一首",
    off: "已关闭",
    livingRoom: "客厅",
    notConnected: "未连接",
    focusTitle: "专注模式",
    focusOn: "深度工作",
    focusOff: "已关闭",
    volumeAria: "系统音量",
  },
} as const;

export function AppleMediaAndControlCenterExample({
  locale = "en",
}: {
  locale?: "zh" | "en";
}) {
  const t = COPY[locale];
  const [brightScene, setBrightScene] = React.useState(true);
  const [scrimEnabled, setScrimEnabled] = React.useState(true);
  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [progress, setProgress] = React.useState(38);
  const [volume, setVolume] = React.useState(74);
  const [wifiOn, setWifiOn] = React.useState(true);
  const [spatialOn, setSpatialOn] = React.useState(true);
  const [focusOn, setFocusOn] = React.useState(true);

  const shouldApplyScrim = brightScene && scrimEnabled;
  const track = TRACKS[trackIdx];

  const stepTrack = (delta: number) => {
    setTrackIdx((i) => (i + delta + TRACKS.length) % TRACKS.length);
    setProgress(12);
    setPlaying(true);
  };

  return (
    <div
      style={{ fontFamily: "var(--apple-font-text)" }}
      className="relative flex min-h-full flex-col justify-between p-4 pb-20 sm:p-8"
    >
      {/* Full-bleed rich coastal daylight vs midnight alpine backdrop */}
      <div
        aria-hidden="true"
        style={{
          background: brightScene
            ? "radial-gradient(circle at 22% 18%, #fef08a 0%, transparent 40%), radial-gradient(circle at 78% 26%, #93c5fd 0%, transparent 45%), linear-gradient(180deg, #3b82f6 0%, #93c5fd 42%, #fcd34d 72%, #d97706 100%)"
            : "radial-gradient(circle at 25% 22%, #1d4ed8 0%, transparent 45%), radial-gradient(circle at 76% 68%, #7c3aed 0%, transparent 48%), linear-gradient(160deg, #020617 0%, #0f172a 55%, #1e1b4b 100%)",
        }}
        className="absolute inset-0 z-0"
      />

      {/* Rich geometric terrain curves for clear backdrop refraction visibility */}
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <path
          d="M0 440 Q 260 320 560 410 T 1200 360 L 1200 700 L 0 700 Z"
          fill={brightScene ? "#0369a1" : "#1e293b"}
          opacity="0.58"
        />
        <path
          d="M0 520 Q 340 430 680 510 T 1200 470 L 1200 700 L 0 700 Z"
          fill={brightScene ? "#0f766e" : "#090d16"}
          opacity="0.68"
        />
      </svg>

      {/* Top Scene & HIG 35% Scrim Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setBrightScene((v) => !v)}
          className="apple-pill-motion inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:bg-black/55"
        >
          <AppleIcon icon={brightScene ? Sun : Moon} size="xs" filled />
          <span>{brightScene ? t.daylight : t.night}</span>
        </button>

        {brightScene ? (
          <button
            type="button"
            onClick={() => setScrimEnabled((v) => !v)}
            className="apple-pill-motion inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:bg-black/55"
          >
            <span>
              {t.scrim}
              {t.scrimColon}
              {scrimEnabled ? t.scrimOn : t.scrimOff}
            </span>
          </button>
        ) : null}
      </div>

      {/* Center Control Center Grid using Clear Liquid Glass */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-4xl gap-4 py-6 md:grid-cols-[1.12fr_0.88fr]">
        {/* Now Playing Clear Liquid Glass Card */}
        <LiquidGlassSurface
          variant="clear"
          dimScrim={shouldApplyScrim}
          className="min-w-0 rounded-[28px] p-5 text-white sm:p-6"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.34)" }}
        >
          <div key={track.title} className="apple-sheet-enter flex items-center gap-4">
            <div
              style={{ background: track.artwork }}
              className="h-15 w-15 shrink-0 rounded-[14px] shadow-md sm:h-16 sm:w-16"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                {t.audioQuality}
              </div>
              <h2
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="truncate text-lg font-semibold sm:text-xl"
              >
                {track.title}
              </h2>
              <p className="truncate text-xs opacity-85">{track.artist}</p>
            </div>
          </div>

          <div className="mt-6 space-y-1.5">
            <LiquidGlassSlider
              value={progress}
              onChange={setProgress}
              trackColor="#ffffff"
              ariaLabel={t.progressAria}
            />
            <div
              style={{ fontFamily: "var(--apple-font-mono)" }}
              className="flex justify-between text-[11px] tabular-nums opacity-85"
            >
              <span>{track.elapsed}</span>
              <span>{track.duration}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => stepTrack(-1)}
              aria-label={t.previous}
              className="apple-pill-motion p-1 opacity-90 hover:opacity-100"
            >
              <AppleIcon icon={SkipBack} size="lg" filled />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? t.pause : t.play}
              style={{
                backgroundColor: "var(--apple-play-btn-bg)",
                color: "var(--apple-play-btn-ink)",
              }}
              className="apple-pill-motion apple-focus flex h-12 w-12 items-center justify-center rounded-full shadow-sm"
            >
              <AppleIcon
                icon={playing ? Pause : Play}
                size="lg"
                filled
                className={playing ? "" : "ml-0.5"}
              />
            </button>
            <button
              type="button"
              onClick={() => stepTrack(1)}
              aria-label={t.next}
              className="apple-pill-motion p-1 opacity-90 hover:opacity-100"
            >
              <AppleIcon icon={SkipForward} size="lg" filled />
            </button>
          </div>
        </LiquidGlassSurface>

        {/* Control Center Tiles & Volume Droplet Slider */}
        <div
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.34)" }}
          className="grid grid-cols-2 gap-3.5 sm:gap-4"
        >
          <LiquidGlassSurface
            variant="clear"
            dimScrim={shouldApplyScrim}
            className="min-w-0 rounded-[24px] p-4 text-white"
          >
            <button
              type="button"
              onClick={() => setWifiOn((v) => !v)}
              className="flex h-full w-full flex-col justify-between text-left"
            >
              <span
                style={{
                  backgroundColor: wifiOn ? "var(--apple-blue)" : "rgba(255,255,255,0.22)",
                }}
                className="apple-pill-motion inline-flex h-10 w-10 items-center justify-center rounded-full"
              >
                <AppleIcon icon={Wifi} size="md" />
              </span>
              <div className="mt-4">
                <div className="text-sm font-semibold">Wi-Fi</div>
                <div className="truncate text-xs opacity-80">{wifiOn ? "Studio Mesh" : t.off}</div>
              </div>
            </button>
          </LiquidGlassSurface>

          <LiquidGlassSurface
            variant="clear"
            dimScrim={shouldApplyScrim}
            className="min-w-0 rounded-[24px] p-4 text-white"
          >
            <button
              type="button"
              onClick={() => setSpatialOn((v) => !v)}
              className="flex h-full w-full flex-col justify-between text-left"
            >
              <span
                style={{
                  backgroundColor: spatialOn ? "var(--apple-green)" : "rgba(255,255,255,0.22)",
                }}
                className="apple-pill-motion inline-flex h-10 w-10 items-center justify-center rounded-full"
              >
                <AppleIcon icon={Airplay} size="md" />
              </span>
              <div className="mt-4">
                <div className="text-sm font-semibold">AirPlay</div>
                <div className="truncate text-xs opacity-80">
                  {spatialOn ? t.livingRoom : t.notConnected}
                </div>
              </div>
            </button>
          </LiquidGlassSurface>

          {/* Focus / Do Not Disturb Pill Tile */}
          <LiquidGlassSurface
            variant="clear"
            dimScrim={shouldApplyScrim}
            className="col-span-2 min-w-0 rounded-[24px] p-3.5 text-white"
          >
            <button
              type="button"
              onClick={() => setFocusOn((v) => !v)}
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  style={{
                    backgroundColor: focusOn ? "var(--apple-indigo)" : "rgba(255,255,255,0.22)",
                  }}
                  className="apple-pill-motion inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                >
                  <AppleIcon icon={Moon} size="sm" filled={focusOn} />
                </span>
                <div>
                  <div className="text-sm font-semibold">{t.focusTitle}</div>
                  <div className="text-xs opacity-80">{focusOn ? t.focusOn : t.focusOff}</div>
                </div>
              </div>
              <span
                style={{ fontFamily: "var(--apple-font-mono)" }}
                className="rounded-full bg-white/16 px-2.5 py-0.5 text-[11px] font-medium"
              >
                {focusOn ? t.scrimOn : t.scrimOff}
              </span>
            </button>
          </LiquidGlassSurface>

          {/* Volume Droplet Slider */}
          <LiquidGlassSurface
            variant="clear"
            dimScrim={shouldApplyScrim}
            className="col-span-2 min-w-0 rounded-[24px] p-4 text-white"
          >
            <div className="flex items-center gap-3">
              <AppleIcon icon={Volume2} size="md" className="opacity-95" />
              <div className="min-w-0 flex-1">
                <LiquidGlassSlider
                  value={volume}
                  onChange={setVolume}
                  trackColor="#ffffff"
                  ariaLabel={t.volumeAria}
                />
              </div>
              <span
                style={{ fontFamily: "var(--apple-font-mono)" }}
                className="w-9 shrink-0 text-right text-xs font-medium tabular-nums"
              >
                {volume}%
              </span>
            </div>
          </LiquidGlassSurface>
        </div>
      </div>
    </div>
  );
}

export default AppleMediaAndControlCenterExample;
