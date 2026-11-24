import {
  CloudRain,
  CloudSun,
  Disc3,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  StickyNote,
  Sun,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  AeroAuroraBackdrop,
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroProgressBar,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type EqPresetId = "flat" | "acoustic" | "rock" | "jazz" | "bass";

interface TrackItem {
  id: string;
  title: { zh: string; en: string };
  artist: string;
  album: { zh: string; en: string };
  durationSec: number;
  bitrate: string;
  palette: [string, string, string];
}

const TRACKS: TrackItem[] = [
  {
    id: "autumn-breeze",
    title: { zh: "秋风漫步 (原声版)", en: "Autumn Breeze (Acoustic)" },
    artist: "Harbor Acoustic Trio",
    album: { zh: "港湾黄昏 · 2009", en: "Harbor Dusk · 2009" },
    durationSec: 222,
    bitrate: "FLAC 940 kbps",
    palette: ["#104e8b", "#3aa2e6", "#ffd391"],
  },
  {
    id: "rain-porch",
    title: { zh: "雨落木廊", en: "Rain on the Porch" },
    artist: "Claire & The Pines",
    album: { zh: "松林晴雨集", en: "Pinecone Sessions" },
    durationSec: 255,
    bitrate: "MP3 320 kbps",
    palette: ["#164a5b", "#39a09a", "#bce8e0"],
  },
  {
    id: "midnight-ferry",
    title: { zh: "午夜渡轮", en: "Midnight Ferry Across the Bay" },
    artist: "Northstar Collective",
    album: { zh: "夜航星图", en: "Night Crossing" },
    durationSec: 238,
    bitrate: "FLAC 960 kbps",
    palette: ["#13264c", "#2d60ad", "#7dc4ff"],
  },
  {
    id: "sunday-vinyl",
    title: { zh: "周日黑胶晨光", en: "Sunday Vinyl Morning" },
    artist: "Kaito Sato",
    album: { zh: "京都手记", en: "Kyoto Postcards" },
    durationSec: 198,
    bitrate: "MP3 320 kbps",
    palette: ["#5a2a24", "#c4623c", "#ffe0a3"],
  },
];

const EQ_CURVES: Record<EqPresetId, { zh: string; en: string; weights: number[] }> = {
  flat: {
    zh: "标准",
    en: "Flat",
    weights: [48, 56, 62, 68, 64, 58, 66, 72, 64, 54, 60, 56, 48, 52, 46, 40],
  },
  acoustic: {
    zh: "原声",
    en: "Acoustic",
    weights: [42, 52, 66, 74, 78, 72, 68, 76, 82, 74, 64, 58, 54, 48, 44, 38],
  },
  rock: {
    zh: "摇滚",
    en: "Rock",
    weights: [82, 76, 64, 52, 46, 54, 68, 74, 70, 78, 84, 76, 68, 62, 56, 48],
  },
  jazz: {
    zh: "爵士",
    en: "Jazz",
    weights: [58, 68, 74, 66, 58, 64, 78, 84, 76, 68, 60, 54, 50, 46, 42, 36],
  },
  bass: {
    zh: "重低音",
    en: "Bass Boost",
    weights: [94, 90, 84, 74, 62, 50, 44, 48, 52, 48, 44, 40, 38, 36, 34, 30],
  },
};

interface CityWeather {
  id: string;
  name: { zh: string; en: string };
  tempC: number;
  highLow: string;
  cond: { zh: string; en: string };
  humidity: string;
  icon: "sun" | "cloud-sun" | "rain";
}

const CITIES: CityWeather[] = [
  {
    id: "seattle",
    name: { zh: "西雅图", en: "Seattle" },
    tempC: 18,
    highLow: "20° / 12°",
    cond: { zh: "多云转晴", en: "Partly Sunny" },
    humidity: "58%",
    icon: "cloud-sun",
  },
  {
    id: "tokyo",
    name: { zh: "东京", en: "Tokyo" },
    tempC: 22,
    highLow: "24° / 16°",
    cond: { zh: "晴朗微风", en: "Clear Sky" },
    humidity: "46%",
    icon: "sun",
  },
  {
    id: "shanghai",
    name: { zh: "上海", en: "Shanghai" },
    tempC: 21,
    highLow: "23° / 17°",
    cond: { zh: "小雨清凉", en: "Light Rain" },
    humidity: "74%",
    icon: "rain",
  },
  {
    id: "london",
    name: { zh: "伦敦", en: "London" },
    tempC: 15,
    highLow: "17° / 10°",
    cond: { zh: "阵雨间晴", en: "Passing Showers" },
    humidity: "69%",
    icon: "rain",
  },
];

const STICKY_SAMPLES_ZH = [
  "• 下班路上顺路买一只 16GB U 盘\n• 晚上 8 点前给家里打个电话\n• 把 Summer 2009 照片刻录到 DVD-R",
  "• 周六上午 10:00 约朋友去港湾骑行\n• 检查客厅路由器固件版本\n• 整理车上常听的 MP3 歌单",
];

const STICKY_SAMPLES_EN = [
  "• Pick up 16GB USB flash drive on the way home\n• Call Mom before 8:00 PM\n• Burn Summer 2009 photos to DVD-R",
  "• Saturday 10:00 AM bike ride along the bay\n• Renew library books before Friday\n• Pack camera batteries & charger",
];

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60);
  const s = Math.floor(totalSec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function AlbumArtwork({ track }: { track: TrackItem }) {
  const uid = React.useId();
  const gradId = `w7a-art-${uid}`;
  const [c1, c2, c3] = track.palette;

  return (
    <svg
      viewBox="0 0 112 112"
      className="h-24 w-24 shrink-0 rounded-[5px] border border-[var(--w7a-rule-strong)] shadow-md sm:h-26 sm:w-26"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="56%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
      </defs>
      <rect width="112" height="112" fill={`url(#${gradId})`} />
      <circle cx="56" cy="56" r="34" fill="#091829" opacity="0.58" />
      <circle
        cx="56"
        cy="56"
        r="24"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <circle cx="56" cy="56" r="14" fill={c3} opacity="0.92" />
      <circle cx="56" cy="56" r="4.5" fill="#0c2238" />
      <path d="M0 0 L112 0 L112 42 C72 28, 34 46, 0 58 Z" fill="#ffffff" opacity="0.22" />
    </svg>
  );
}

function AnalogGlassClockGadget({
  secondsTotal,
  darkDial,
}: {
  secondsTotal: number;
  darkDial: boolean;
}) {
  const sec = secondsTotal % 60;
  const min = Math.floor(secondsTotal / 60) % 60;
  const hr = Math.floor(secondsTotal / 3600) % 12;

  const secDeg = sec * 6;
  const minDeg = min * 6 + sec * 0.1;
  const hrDeg = hr * 30 + min * 0.5;

  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id="w7a-clk-bezel" cx="50%" cy="22%" r="76%">
          <stop offset="0%" stopColor="#d8f0ff" />
          <stop offset="55%" stopColor="#4f8cc2" />
          <stop offset="100%" stopColor="#163a5f" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="url(#w7a-clk-bezel)" />
      <circle
        cx="60"
        cy="60"
        r="49"
        fill={darkDial ? "#112236" : "#f7fbff"}
        stroke={darkDial ? "#5c92c4" : "#9ec2e2"}
        strokeWidth="1.5"
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="16"
          x2="60"
          y2={deg % 90 === 0 ? "24" : "20"}
          stroke={darkDial ? "#d8ecff" : "#18395b"}
          strokeWidth={deg % 90 === 0 ? "2.4" : "1.2"}
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      {/* Hour Hand */}
      <line
        x1="60"
        y1="62"
        x2="60"
        y2="34"
        stroke={darkDial ? "#f0f7ff" : "#0e263f"}
        strokeWidth="3.2"
        strokeLinecap="round"
        transform={`rotate(${hrDeg} 60 60)`}
      />
      {/* Minute Hand */}
      <line
        x1="60"
        y1="64"
        x2="60"
        y2="24"
        stroke={darkDial ? "#8ad6ff" : "#155ca6"}
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${minDeg} 60 60)`}
      />
      {/* Second Hand */}
      <line
        x1="60"
        y1="69"
        x2="60"
        y2="21"
        stroke="#c92a22"
        strokeWidth="1.2"
        strokeLinecap="round"
        transform={`rotate(${secDeg} 60 60)`}
      />
      <circle cx="60" cy="60" r="3.6" fill="#c92a22" stroke="#ffffff" strokeWidth="1" />
      {/* Glossy Glass Specular Dome */}
      <path
        d="M17 52 C28 18, 92 18, 103 52 C82 39, 38 39, 17 52 Z"
        fill="#ffffff"
        opacity={darkDial ? "0.18" : "0.45"}
      />
    </svg>
  );
}

function DualDialSpeedometer({ cpu, ram }: { cpu: number; ram: number }) {
  const cpuAngle = -125 + (cpu / 100) * 250;
  const ramAngle = -125 + (ram / 100) * 250;

  return (
    <svg viewBox="0 0 210 112" className="h-26 w-full" aria-hidden="true">
      {/* Main CPU Speedometer Dial */}
      <g transform="translate(64, 58)">
        <circle r="48" fill="#0d1e32" stroke="#6aaee0" strokeWidth="2.5" />
        <circle r="42" fill="#132a44" stroke="#2c537a" strokeWidth="1" />
        <path
          d="M -31 24 A 38 38 0 1 1 31 24"
          fill="none"
          stroke="#2c537a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 16 -34 A 38 38 0 0 1 31 24"
          fill="none"
          stroke="#c92a22"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="6"
          x2="0"
          y2="-31"
          stroke="#ff6252"
          strokeWidth="2.4"
          strokeLinecap="round"
          transform={`rotate(${cpuAngle})`}
        />
        <circle r="5" fill="#e6f4ff" stroke="#18497a" strokeWidth="1.5" />
        <text
          x="0"
          y="25"
          textAnchor="middle"
          fill="#eef8ff"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          {cpu}%
        </text>
        <text x="0" y="36" textAnchor="middle" fill="#9bc7ec" fontSize="8" fontWeight="600">
          CPU
        </text>
      </g>

      {/* Secondary RAM Dial */}
      <g transform="translate(158, 64)">
        <circle r="35" fill="#0d1e32" stroke="#6aaee0" strokeWidth="2" />
        <circle r="30" fill="#132a44" stroke="#2c537a" strokeWidth="1" />
        <path
          d="M -22 17 A 27 27 0 1 1 22 17"
          fill="none"
          stroke="#2c537a"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="4"
          x2="0"
          y2="-21"
          stroke="#67d4ff"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${ramAngle})`}
        />
        <circle r="4" fill="#e6f4ff" stroke="#18497a" strokeWidth="1.2" />
        <text
          x="0"
          y="18"
          textAnchor="middle"
          fill="#eef8ff"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          {ram}%
        </text>
        <text x="0" y="27" textAnchor="middle" fill="#9bc7ec" fontSize="7.5" fontWeight="600">
          RAM
        </text>
      </g>
    </svg>
  );
}

export default function Win7AeroGlassMediaAndGadgets({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [trackIndex, setTrackIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [shuffle, setShuffle] = React.useState(false);
  const [repeat, setRepeat] = React.useState(true);
  const [progressPct, setProgressPct] = React.useState(44);
  const [volume, setVolume] = React.useState(76);
  const [eqPreset, setEqPreset] = React.useState<EqPresetId>("acoustic");
  const [visPhase, setVisPhase] = React.useState(0);

  // Gadgets state
  const [clockSec, setClockSec] = React.useState(10 * 3600 + 10 * 60 + 36);
  const [darkDial, setDarkDial] = React.useState(false);
  const [cpuLoad, setCpuLoad] = React.useState(36);
  const [ramLoad, setRamLoad] = React.useState(58);
  const [cityId, setCityId] = React.useState<string>("seattle");
  const [noteIdx, setNoteIdx] = React.useState(0);
  const [customNote, setCustomNote] = React.useState<string | null>(null);
  const noteText = customNote ?? (isZh ? STICKY_SAMPLES_ZH[noteIdx] : STICKY_SAMPLES_EN[noteIdx]);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setClockSec((s) => (s + 1) % 43200);
      if (playing) {
        setVisPhase((p) => (p + 1) % 12);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const currentTrack = TRACKS[trackIndex];
  const currentCity = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const elapsedSec = Math.round((progressPct / 100) * currentTrack.durationSec);
  const eqCurve = EQ_CURVES[eqPreset];

  function handleNextTrack() {
    setTrackIndex((i) => (shuffle ? (i + 2) % TRACKS.length : (i + 1) % TRACKS.length));
    setProgressPct(18);
    setPlaying(true);
  }

  function handlePrevTrack() {
    setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
    setProgressPct(12);
    setPlaying(true);
  }

  function handleCycleStickyNote() {
    setNoteIdx((idx) => (idx + 1) % STICKY_SAMPLES_ZH.length);
    setCustomNote(null);
  }

  const WeatherIcon =
    currentCity.icon === "sun" ? Sun : currentCity.icon === "rain" ? CloudRain : CloudSun;

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-3 py-4 sm:px-6 sm:py-6">
        <div
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative overflow-hidden rounded-[8px] border p-3 shadow-xl sm:p-5"
        >
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Main Stage: Glossy Aero Glass Windows Media Player / Center */}
            <div className="min-w-0 lg:col-span-8">
              <AeroWindow
                title={isZh ? "媒体播放器 12 — 正在播放" : "Media Player 12 — Now Playing"}
                icon={<AeroIcon icon={Disc3} size="sm" className="text-[var(--w7a-accent-text)]" />}
                onMinimize={() => setPlaying(false)}
                onMaximize={() => setEqPreset((p) => (p === "acoustic" ? "rock" : "acoustic"))}
                onClose={() => {
                  setPlaying(false);
                  setProgressPct(0);
                }}
                statusLeft={
                  playing
                    ? isZh
                      ? `正在播放 · 均衡器：${eqCurve.zh}`
                      : `Playing · EQ: ${eqCurve.en}`
                    : isZh
                      ? "已暂停"
                      : "Playback Paused"
                }
                statusRight={`${currentTrack.bitrate} · ${formatTime(elapsedSec)} / ${formatTime(currentTrack.durationSec)}`}
              >
                <div className="space-y-4 p-4 sm:p-5">
                  {/* Top Media Deck: Album Cover + Smoked Visualizer Stage */}
                  <div
                    style={{
                      background: "linear-gradient(160deg, #0a1f36 0%, #103258 52%, #08182a 100%)",
                      borderColor: "var(--w7a-rule-strong)",
                    }}
                    className="rounded-[5px] border p-4 text-[#eef8ff] shadow-inner"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <AlbumArtwork track={currentTrack} />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <AeroBadge tone={playing ? "emerald" : "amber"}>
                            {playing
                              ? isZh
                                ? "正在播放"
                                : "NOW PLAYING"
                              : isZh
                                ? "已暂停"
                                : "PAUSED"}
                          </AeroBadge>
                          <span className="w7a-mono text-[11px] text-[#a7d7ff]">
                            {currentTrack.bitrate}
                          </span>
                        </div>
                        <h2 className="truncate text-lg font-bold text-white">
                          {isZh ? currentTrack.title.zh : currentTrack.title.en}
                        </h2>
                        <div className="truncate text-xs text-[#c7e4ff]">
                          {currentTrack.artist} —{" "}
                          {isZh ? currentTrack.album.zh : currentTrack.album.en}
                        </div>

                        {/* Interactive Visualizer Bars SVG */}
                        <div className="pt-1">
                          <svg viewBox="0 0 320 46" className="h-11 w-full" aria-hidden="true">
                            {eqCurve.weights.map((base, idx) => {
                              const wave = playing
                                ? Math.sin((visPhase + idx) * 0.85) * 14
                                : -base * 0.55;
                              const h = Math.max(6, Math.min(40, Math.round(base * 0.42 + wave)));
                              return (
                                <g key={idx}>
                                  <rect
                                    x={idx * 20 + 2}
                                    y={44 - h}
                                    width="14"
                                    height={h}
                                    rx="2"
                                    fill={idx % 3 === 0 ? "#45d98a" : "#58c4ff"}
                                    opacity={playing ? 0.9 : 0.4}
                                  />
                                  <rect
                                    x={idx * 20 + 2}
                                    y={Math.max(1, 41 - h)}
                                    width="14"
                                    height="2.5"
                                    rx="1"
                                    fill="#e8f9ff"
                                    opacity={playing ? 0.92 : 0.3}
                                  />
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shimmering Emerald Seek Bar + Scrub Range */}
                  <div className="space-y-1.5">
                    <AeroProgressBar
                      value={progressPct}
                      paused={!playing}
                      label={
                        isZh
                          ? `播放进度 (${formatTime(elapsedSec)} / ${formatTime(currentTrack.durationSec)})`
                          : `Seek (${formatTime(elapsedSec)} / ${formatTime(currentTrack.durationSec)})`
                      }
                    />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={progressPct}
                      onChange={(e) => setProgressPct(Number(e.target.value))}
                      aria-label={isZh ? "拖动曲目播放位置" : "Scrub track position"}
                      className="h-2 w-full cursor-pointer accent-[#0c5ea8]"
                    />
                  </div>

                  {/* Glossy Circular WMP 12 Transport Controls + Volume */}
                  <div
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-bg-surface)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[5px] border px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <AeroButton
                        size="sm"
                        variant={shuffle ? "primary" : "default"}
                        onClick={() => setShuffle((v) => !v)}
                        aria-pressed={shuffle}
                        aria-label={isZh ? "随机播放" : "Shuffle"}
                      >
                        <AeroIcon icon={Shuffle} size="xs" />
                      </AeroButton>
                      <AeroButton
                        size="sm"
                        variant={repeat ? "primary" : "default"}
                        onClick={() => setRepeat((v) => !v)}
                        aria-pressed={repeat}
                        aria-label={isZh ? "循环播放" : "Repeat"}
                      >
                        <AeroIcon icon={Repeat} size="xs" />
                      </AeroButton>
                    </div>

                    {/* Iconic Glossy Round Glass Transport Orbs */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevTrack}
                        aria-label={isZh ? "上一首" : "Previous track"}
                        className="w7a-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                      >
                        <AeroIcon icon={SkipBack} size="xs" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 50% 24%, #95e5ff 0%, #1c88e6 46%, #0a4c94 82%, #062854 100%)",
                          borderColor: "#78ccff",
                          boxShadow:
                            "0 0 12px rgba(42, 158, 250, 0.55), inset 0 2px 3px rgba(255,255,255,0.75)",
                        }}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                      >
                        <AeroIcon icon={playing ? Pause : Play} size="md" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextTrack}
                        aria-label={isZh ? "下一首" : "Next track"}
                        className="w7a-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                      >
                        <AeroIcon icon={SkipForward} size="xs" />
                      </button>
                    </div>

                    {/* Volume Control */}
                    <div className="flex items-center gap-2 text-xs text-[var(--w7a-ink-secondary)]">
                      <AeroIcon icon={Volume2} size="xs" />
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        aria-label={isZh ? "调节音量" : "Volume"}
                        className="h-2 w-20 cursor-pointer accent-[#0c5ea8]"
                      />
                      <span className="w7a-mono w-8 text-right text-[11px]">{volume}%</span>
                    </div>
                  </div>

                  {/* EQ Presets Row */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-semibold text-[var(--w7a-ink-muted)]">
                      {isZh ? "均衡器预设:" : "EQ Preset:"}
                    </span>
                    {(Object.keys(EQ_CURVES) as EqPresetId[]).map((key) => (
                      <AeroButton
                        key={key}
                        size="sm"
                        variant={eqPreset === key ? "primary" : "default"}
                        onClick={() => setEqPreset(key)}
                      >
                        <span>{isZh ? EQ_CURVES[key].zh : EQ_CURVES[key].en}</span>
                      </AeroButton>
                    ))}
                  </div>

                  {/* Interactive Track Queue */}
                  <div
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-bg-surface)",
                    }}
                    className="divide-y divide-[var(--w7a-rule)] rounded-[4px] border"
                  >
                    {TRACKS.map((tr, idx) => {
                      const active = idx === trackIndex;
                      return (
                        <button
                          key={tr.id}
                          type="button"
                          onClick={() => {
                            setTrackIndex(idx);
                            setProgressPct(22);
                            setPlaying(true);
                          }}
                          style={{
                            backgroundColor: active ? "var(--w7a-accent-soft)" : "transparent",
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left text-xs hover:bg-[var(--w7a-accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="w7a-mono w-4 text-[11px] text-[var(--w7a-ink-muted)]">
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`truncate font-semibold ${
                                  active ? "text-[var(--w7a-accent-text)]" : "text-[var(--w7a-ink)]"
                                }`}
                              >
                                {isZh ? tr.title.zh : tr.title.en}
                              </div>
                              <div className="truncate text-[11px] text-[var(--w7a-ink-muted)]">
                                {tr.artist}
                              </div>
                            </div>
                          </div>
                          <span className="w7a-mono shrink-0 text-[11px] text-[var(--w7a-ink-secondary)]">
                            {formatTime(tr.durationSec)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </AeroWindow>
            </div>

            {/* Right Sidebar: Four Authentic 2009 Desktop Gadgets */}
            <div className="min-w-0 space-y-3.5 lg:col-span-4">
              {/* 1. Analog Glass Clock Gadget */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane flex items-center justify-between gap-3 rounded-[3px] p-3">
                  <AnalogGlassClockGadget secondsTotal={clockSec} darkDial={darkDial} />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="text-xs font-bold text-[var(--w7a-ink)]">
                      {isZh ? "模拟玻璃时钟" : "Analog Glass Clock"}
                    </div>
                    <div className="w7a-mono text-sm font-bold text-[var(--w7a-accent-text)]">
                      {String(Math.floor(clockSec / 3600) % 12 || 12).padStart(2, "0")}:
                      {String(Math.floor(clockSec / 60) % 60).padStart(2, "0")}:
                      {String(clockSec % 60).padStart(2, "0")}
                    </div>
                    <AeroButton size="sm" onClick={() => setDarkDial((v) => !v)}>
                      <span>
                        {darkDial
                          ? isZh
                            ? "浅色表盘"
                            : "Light Dial"
                          : isZh
                            ? "深色表盘"
                            : "Dark Dial"}
                      </span>
                    </AeroButton>
                  </div>
                </div>
              </div>

              {/* 2. Dual-Dial CPU / RAM Speedometer Gadget */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane rounded-[3px] p-3">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--w7a-ink)]">
                      {isZh ? "CPU 与内存双表盘" : "CPU & RAM Meter"}
                    </span>
                    <AeroButton
                      size="sm"
                      onClick={() => {
                        setCpuLoad((v) => ((v + 27) % 74) + 18);
                        setRamLoad((v) => ((v + 13) % 45) + 42);
                      }}
                    >
                      <span>{isZh ? "采样" : "Pulse"}</span>
                    </AeroButton>
                  </div>
                  <DualDialSpeedometer cpu={cpuLoad} ram={ramLoad} />
                </div>
              </div>

              {/* 3. Live Weather Tile with City Switcher */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane space-y-2.5 rounded-[3px] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[var(--w7a-ink-muted)]">
                        {isZh ? currentCity.name.zh : currentCity.name.en} ·{" "}
                        <span className="w7a-mono">{currentCity.highLow}</span>
                      </div>
                      <div className="w7a-mono mt-0.5 text-2xl font-bold text-[var(--w7a-ink)]">
                        {currentCity.tempC}°C
                      </div>
                      <div className="text-xs text-[var(--w7a-accent-text)]">
                        {isZh ? currentCity.cond.zh : currentCity.cond.en} ·{" "}
                        {isZh ? "湿度" : "Humidity"} {currentCity.humidity}
                      </div>
                    </div>
                    <span
                      style={{
                        backgroundColor: "var(--w7a-accent-soft)",
                        color: "var(--w7a-accent-text)",
                      }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[5px]"
                    >
                      <AeroIcon icon={WeatherIcon} size="lg" />
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {CITIES.map((city) => (
                      <AeroButton
                        key={city.id}
                        size="sm"
                        variant={city.id === cityId ? "primary" : "default"}
                        onClick={() => setCityId(city.id)}
                      >
                        <span>{isZh ? city.name.zh : city.name.en}</span>
                      </AeroButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Classic Yellow Sticky Note Gadget */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane rounded-[3px] p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--w7a-amber-text)]">
                      <AeroIcon icon={StickyNote} size="xs" />
                      <span>{isZh ? "桌面黄色便笺" : "Sticky Notes"}</span>
                    </span>
                    <AeroButton size="sm" onClick={handleCycleStickyNote}>
                      <span>{isZh ? "换一条" : "Next Note"}</span>
                    </AeroButton>
                  </div>
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setCustomNote(e.target.value)}
                    aria-label={isZh ? "桌面便笺内容" : "Desktop sticky note"}
                    style={{
                      borderColor: "var(--w7a-amber)",
                      backgroundColor: "var(--w7a-amber-soft)",
                      color: "var(--w7a-ink)",
                    }}
                    className="w-full resize-none rounded-[3px] border p-2.5 text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
