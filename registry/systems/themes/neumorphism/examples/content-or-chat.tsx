import {
  Disc3,
  Heart,
  Headphones,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Sliders,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  NeuBadge,
  NeuButton,
  NeuIcon,
  NeuLedDot,
  NeuSegmentedControl,
  NeuSlider,
  NeuSurface,
  NeuToggle,
} from "../primitives";

type AudioLocale = "zh" | "en";
type EqPresetId = "flat" | "vocal" | "bass" | "night";

interface TrackItem {
  id: string;
  titleZh: string;
  titleEn: string;
  artistZh: string;
  artistEn: string;
  durationSec: number;
  bitrate: string;
  chapters: { sec: number; zh: string; en: string }[];
}

const TRACKS: TrackItem[] = [
  {
    id: "t1",
    titleZh: "EP.42 物理触感与工业设计美学",
    titleEn: "EP.42 Tactile Physics & Industrial Craft",
    artistZh: "造物电台 · Studio Session",
    artistEn: "Craft Radio · Studio Session",
    durationSec: 264,
    bitrate: "24-bit / 96kHz",
    chapters: [
      {
        sec: 12,
        zh: "00:12 为什么人手偏爱温润倒角",
        en: "00:12 Why human hands prefer soft radii",
      },
      {
        sec: 88,
        zh: "01:28 软硅胶外壳的声学吸振结构",
        en: "01:28 Silicone chassis acoustic damping",
      },
      { sec: 176, zh: "02:56 硬件 LED 指示灯的克制哲学", en: "02:56 Hardware LED restraint" },
    ],
  },
  {
    id: "t2",
    titleZh: "雨夜灰调钢琴与模拟磁带",
    titleEn: "Rainy Slate Piano & Analog Tape",
    artistZh: "K. Takahashi · Acoustic Trio",
    artistEn: "K. Takahashi · Acoustic Trio",
    durationSec: 218,
    bitrate: "FLAC Lossless",
    chapters: [
      { sec: 0, zh: "00:00 序曲 · 模拟底噪铺陈", en: "00:00 Prelude · Tape hiss ambience" },
      { sec: 74, zh: "01:14 柔光钢琴主题进入", en: "01:14 Soft felt piano motif" },
      { sec: 152, zh: "02:32 尾声淡出", en: "02:32 Warm acoustic decay" },
    ],
  },
  {
    id: "t3",
    titleZh: "EP.41 监听音箱的房间声学校准",
    titleEn: "EP.41 Room Acoustics & Nearfield Calibration",
    artistZh: "声学实验室 · Sound Lab",
    artistEn: "Sound Lab · Mastering Talk",
    durationSec: 310,
    bitrate: "24-bit / 192kHz",
    chapters: [
      { sec: 18, zh: "00:18 桌面反射波的消除", en: "00:18 Eliminating desk reflections" },
      { sec: 115, zh: "01:55 5 段均衡器微调实战", en: "01:55 Dialing a 5-band EQ curve" },
      { sec: 224, zh: "03:44 听感盲测总结", en: "03:44 Blind listening takeaways" },
    ],
  },
];

const EQ_BANDS = ["60Hz", "230Hz", "910Hz", "3.6kHz", "14kHz"];

const EQ_PRESETS: Record<EqPresetId, number[]> = {
  flat: [0, 0, 0, 0, 0],
  vocal: [-2, 1, 4, 3, 1],
  bass: [5, 3, 0, 1, 2],
  night: [-4, -1, 2, 1, -2],
};

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export default function NeumorphismAudioExample({ locale = "zh" }: { locale?: AudioLocale }) {
  const isZh = locale === "zh";

  const [trackIndex, setTrackIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [progressSec, setProgressSec] = React.useState(88);
  const [shuffle, setShuffle] = React.useState(false);
  const [repeat, setRepeat] = React.useState(true);
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({ t1: true });
  const [volume, setVolume] = React.useState(72);
  const [eqPreset, setEqPreset] = React.useState<EqPresetId>("vocal");
  const [eqValues, setEqValues] = React.useState<number[]>(EQ_PRESETS.vocal);
  const [spatialOut, setSpatialOut] = React.useState(true);
  const [crossfade, setCrossfade] = React.useState(false);

  const track = TRACKS[trackIndex];
  const isLiked = Boolean(likedIds[track.id]);

  React.useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgressSec((cur) => {
        if (cur + 1 >= track.durationSec) {
          return repeat ? 0 : track.durationSec;
        }
        return cur + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, track.durationSec, repeat]);

  const selectTrack = (idx: number) => {
    const wrapped = (idx + TRACKS.length) % TRACKS.length;
    setTrackIndex(wrapped);
    setProgressSec(0);
    setPlaying(true);
  };

  const applyEqPreset = (preset: EqPresetId) => {
    setEqPreset(preset);
    setEqValues(EQ_PRESETS[preset]);
  };

  const updateEqBand = (idx: number, val: number) => {
    setEqValues((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  return (
    <div className="neu-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Studio Header */}
        <header className="neu-flat flex flex-wrap items-center justify-between gap-3 rounded-[22px] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="neu-convex flex h-10 w-10 items-center justify-center rounded-full">
              <NeuIcon icon={Headphones} size="md" active />
            </div>
            <div>
              <h1
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-base font-extrabold text-[var(--neu-ink-strong)]"
              >
                {isZh ? "温润声场 · Hi-Fi 播客工作台" : "Veloce Hi-Fi & Podcast Studio"}
              </h1>
              <p className="text-xs text-[var(--neu-ink-muted)]">
                {isZh ? "DAC 直通输出 · 硬件级 5 段均衡" : "Direct DAC output · 5-band tactile EQ"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NeuBadge led={playing ? "teal" : "amber"}>
              {playing ? (isZh ? "正在播放" : "PLAYING") : isZh ? "已暂停" : "PAUSED"}
            </NeuBadge>
            <NeuBadge led="accent">{track.bitrate}</NeuBadge>
          </div>
        </header>

        {/* Main Studio Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Main Hi-Fi Player Console */}
          <NeuSurface
            relief="flat"
            depth="lg"
            className="flex flex-col justify-between space-y-6 rounded-[28px] p-6 lg:col-span-5"
          >
            {/* Top Like + Status Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--neu-ink-secondary)]">
                <NeuLedDot tone={playing ? "teal" : "off"} pulse={playing} size="sm" />
                <span>{isZh ? "无损母带通道" : "Lossless Direct"}</span>
              </div>
              <NeuButton
                iconOnly
                size="sm"
                variant={isLiked ? "inset" : "flat"}
                pressed={isLiked}
                aria-label={isZh ? "收藏曲目" : "Favorite track"}
                onClick={() => setLikedIds((prev) => ({ ...prev, [track.id]: !prev[track.id] }))}
              >
                <NeuIcon icon={Heart} size="sm" active={isLiked} tone="coral" />
              </NeuButton>
            </div>

            {/* Concave Platter / Tactile Disc Medallion */}
            <div className="flex flex-col items-center gap-5 py-1">
              <div className="neu-concave flex h-52 w-52 items-center justify-center rounded-full p-4 sm:h-56 sm:w-56">
                <div
                  className={`neu-convex relative flex h-full w-full items-center justify-center rounded-full ${
                    playing ? "neu-disc-spinning" : ""
                  }`}
                >
                  {/* Concentric Acoustic Grooves */}
                  <div className="pointer-events-none absolute inset-4 rounded-full border border-[var(--neu-divider)] opacity-70" />
                  <div className="pointer-events-none absolute inset-8 rounded-full border border-[var(--neu-divider)] opacity-55" />
                  <div className="neu-inset flex h-16 w-16 flex-col items-center justify-center rounded-full">
                    <NeuIcon icon={Disc3} size="md" active={playing} />
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-center">
                <h2
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-lg font-extrabold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? track.titleZh : track.titleEn}
                </h2>
                <p className="text-xs font-medium text-[var(--neu-ink-secondary)]">
                  {isZh ? track.artistZh : track.artistEn}
                </p>
              </div>
            </div>

            {/* Recessed Progress Trough */}
            <div className="space-y-2">
              <NeuSlider
                value={progressSec}
                min={0}
                max={track.durationSec}
                onChange={setProgressSec}
                label={formatTime(progressSec)}
                valueDisplay={formatTime(track.durationSec)}
                tone="accent"
              />
            </div>

            {/* Tactile Hardware Transport Controls */}
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <NeuButton
                iconOnly
                size="sm"
                variant={shuffle ? "inset" : "flat"}
                pressed={shuffle}
                aria-label={isZh ? "随机播放" : "Shuffle"}
                onClick={() => setShuffle((s) => !s)}
              >
                <NeuIcon icon={Shuffle} size="xs" active={shuffle} />
              </NeuButton>

              <NeuButton
                iconOnly
                size="md"
                variant="flat"
                aria-label={isZh ? "上一首" : "Previous"}
                onClick={() => selectTrack(trackIndex - 1)}
              >
                <NeuIcon icon={SkipBack} size="md" />
              </NeuButton>

              <NeuButton
                iconOnly
                size="lg"
                variant="accent"
                aria-label={playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? (
                  <Pause size={22} strokeWidth={2.2} />
                ) : (
                  <Play size={22} strokeWidth={2.2} />
                )}
              </NeuButton>

              <NeuButton
                iconOnly
                size="md"
                variant="flat"
                aria-label={isZh ? "下一首" : "Next"}
                onClick={() => selectTrack(trackIndex + 1)}
              >
                <NeuIcon icon={SkipForward} size="md" />
              </NeuButton>

              <NeuButton
                iconOnly
                size="sm"
                variant={repeat ? "inset" : "flat"}
                pressed={repeat}
                aria-label={isZh ? "循环播放" : "Repeat"}
                onClick={() => setRepeat((r) => !r)}
              >
                <NeuIcon icon={Repeat} size="xs" active={repeat} tone="teal" />
              </NeuButton>
            </div>

            {/* Output Volume */}
            <div className="flex items-center gap-3 pt-1">
              <NeuIcon icon={Volume2} size="sm" active />
              <NeuSlider
                value={volume}
                min={0}
                max={100}
                onChange={setVolume}
                valueDisplay={`${volume}%`}
                tone="teal"
              />
            </div>
          </NeuSurface>

          {/* RIGHT: 5-Band Tactile EQ Faders + Queue & Chapters */}
          <div className="space-y-6 lg:col-span-7">
            {/* 5-Band EQ Fader Deck */}
            <NeuSurface relief="flat" className="space-y-5 rounded-[26px] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <NeuIcon icon={Sliders} size="md" active />
                  <h2
                    style={{ fontFamily: "var(--neu-font-display)" }}
                    className="text-base font-bold text-[var(--neu-ink-strong)]"
                  >
                    {isZh ? "5 段硬件模拟均衡推子" : "5-Band Tactile EQ Faders"}
                  </h2>
                </div>
                <NeuSegmentedControl
                  value={eqPreset}
                  onChange={applyEqPreset}
                  options={[
                    { value: "flat", label: isZh ? "平直" : "Flat" },
                    { value: "vocal", label: isZh ? "人声" : "Vocal" },
                    { value: "bass", label: isZh ? "低音" : "Bass" },
                    { value: "night", label: isZh ? "夜间" : "Night" },
                  ]}
                />
              </div>

              {/* 5 Recessed Fader Channels (Stacked + / trough / - for crisp 390px mobile ergonomics) */}
              <div className="grid grid-cols-5 gap-2 sm:gap-3.5">
                {EQ_BANDS.map((band, idx) => {
                  const val = eqValues[idx];
                  const fillPct = ((val + 6) / 12) * 100;
                  return (
                    <div
                      key={band}
                      className="flex min-w-0 flex-col items-center gap-2 rounded-[16px] px-1 py-3 neu-inset-sm sm:px-2"
                    >
                      <span
                        style={{ fontFamily: "var(--neu-font-mono)" }}
                        className="text-[10px] font-bold tabular-nums text-[var(--neu-accent)] sm:text-[11px]"
                      >
                        {val > 0 ? `+${val}` : val}dB
                      </span>

                      <button
                        type="button"
                        aria-label={`${band} up`}
                        onClick={() => updateEqBand(idx, Math.min(6, val + 1))}
                        className="neu-pressable neu-focusable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-xs font-bold text-[var(--neu-accent)]"
                      >
                        +
                      </button>

                      {/* Recessed Vertical Fader Trough */}
                      <div className="relative flex h-24 w-4 items-end overflow-hidden rounded-full p-0.5 neu-inset">
                        <div
                          style={{
                            height: `${fillPct}%`,
                            background:
                              "linear-gradient(180deg, var(--neu-accent), var(--neu-teal))",
                          }}
                          className="w-full rounded-full transition-[height] duration-150"
                        />
                      </div>

                      <button
                        type="button"
                        aria-label={`${band} down`}
                        onClick={() => updateEqBand(idx, Math.max(-6, val - 1))}
                        className="neu-pressable neu-focusable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-xs font-bold text-[var(--neu-ink-strong)]"
                      >
                        -
                      </button>

                      <span
                        style={{ fontFamily: "var(--neu-font-mono)" }}
                        className="text-[10px] font-semibold text-[var(--neu-ink-muted)]"
                      >
                        {band}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Acoustic Output Toggles */}
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="neu-inset-sm flex items-center justify-between gap-3 rounded-[16px] px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-[var(--neu-ink-strong)]">
                      {isZh ? "空间声场扩展" : "Spatial Soundstage"}
                    </div>
                    <div className="text-[11px] text-[var(--neu-ink-muted)]">
                      {isZh ? "耳罩声学交叉馈送" : "Headphone crossfeed"}
                    </div>
                  </div>
                  <NeuToggle
                    checked={spatialOut}
                    onChange={setSpatialOut}
                    ariaLabel="Spatial output"
                    tone="accent"
                  />
                </div>
                <div className="neu-inset-sm flex items-center justify-between gap-3 rounded-[16px] px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-[var(--neu-ink-strong)]">
                      {isZh ? "无缝交叉淡入" : "Gapless Crossfade"}
                    </div>
                    <div className="text-[11px] text-[var(--neu-ink-muted)]">
                      {isZh ? "4 秒柔和衔接" : "4s smooth transition"}
                    </div>
                  </div>
                  <NeuToggle
                    checked={crossfade}
                    onChange={setCrossfade}
                    ariaLabel="Crossfade"
                    tone="teal"
                  />
                </div>
              </div>
            </NeuSurface>

            {/* Chapters & Queue Panel */}
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Chapters */}
              <NeuSurface relief="flat" className="space-y-3 rounded-[22px] p-5">
                <h3
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-sm font-bold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? "当前节目章节（点击跳转）" : "Episode Chapters"}
                </h3>
                <div className="space-y-2">
                  {track.chapters.map((ch) => {
                    const active = Math.abs(progressSec - ch.sec) < 35;
                    return (
                      <button
                        key={ch.sec}
                        type="button"
                        onClick={() => {
                          setProgressSec(ch.sec);
                          setPlaying(true);
                        }}
                        className={`neu-focusable flex w-full cursor-pointer items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                          active
                            ? "neu-inset-sm text-[var(--neu-accent)]"
                            : "neu-pressable text-[var(--neu-ink)]"
                        }`}
                      >
                        <span className="truncate">{isZh ? ch.zh : ch.en}</span>
                        <NeuLedDot tone={active ? "accent" : "off"} size="xs" />
                      </button>
                    );
                  })}
                </div>
              </NeuSurface>

              {/* Queue */}
              <NeuSurface relief="flat" className="space-y-3 rounded-[22px] p-5">
                <div className="flex items-center justify-between">
                  <h3
                    style={{ fontFamily: "var(--neu-font-display)" }}
                    className="flex items-center gap-2 text-sm font-bold text-[var(--neu-ink-strong)]"
                  >
                    <NeuIcon icon={ListMusic} size="sm" active />
                    {isZh ? "播放队列" : "Up Next"}
                  </h3>
                  <span
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-[11px] text-[var(--neu-ink-muted)]"
                  >
                    {TRACKS.length} {isZh ? "首" : "tracks"}
                  </span>
                </div>
                <div className="space-y-2">
                  {TRACKS.map((item, i) => {
                    const active = i === trackIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectTrack(i)}
                        className={`neu-focusable flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[14px] px-3.5 py-2.5 text-left transition-all ${
                          active ? "neu-inset-sm" : "neu-pressable"
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`truncate text-xs font-bold ${
                              active ? "text-[var(--neu-accent)]" : "text-[var(--neu-ink-strong)]"
                            }`}
                          >
                            {isZh ? item.titleZh : item.titleEn}
                          </div>
                          <div className="truncate text-[11px] text-[var(--neu-ink-muted)]">
                            {isZh ? item.artistZh : item.artistEn}
                          </div>
                        </div>
                        <span
                          style={{ fontFamily: "var(--neu-font-mono)" }}
                          className="shrink-0 text-[11px] tabular-nums text-[var(--neu-ink-secondary)]"
                        >
                          {formatTime(item.durationSec)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </NeuSurface>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
