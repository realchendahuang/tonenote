import {
  AudioLines,
  Cpu,
  Disc3,
  Download,
  Headphones,
  Layers,
  Radio,
  Repeat,
  Shuffle,
  Sliders,
  Sparkles,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  AMP_EQ_BANDS,
  AMP_EQ_PRESETS,
  AmpChassisMark,
  AmpEqFader,
  AmpIcon,
  AmpLcdPanel,
  AmpLedBadge,
  AmpRackChassis,
  AmpSpectrumBars,
  AmpTransportButton,
  type AmpLocale,
} from "../primitives";

interface DemoTrack {
  id: string;
  index: string;
  artist: string;
  title: { zh: string; en: string };
  duration: string;
  bitrate: string;
  sampleRate: string;
  codec: string;
  baseSpectrum: number[];
}

const DEMO_TRACKS: DemoTrack[] = [
  {
    id: "t1",
    index: "01",
    artist: "Nora Vance",
    title: { zh: "午夜铬光 · 模拟磁带混音", en: "Midnight Chrome (Analog Dub)" },
    duration: "04:18",
    bitrate: "320 KBPS",
    sampleRate: "44 KHZ",
    codec: "MP3",
    baseSpectrum: [62, 84, 92, 74, 88, 70, 56, 78, 90, 66, 52, 74, 86, 64, 48, 60],
  },
  {
    id: "t2",
    index: "02",
    artist: "Kuroshio Lab",
    title: { zh: "雨夜电车与 24-Bit 晶体管", en: "Rain Tram & 24-Bit Transistor" },
    duration: "05:06",
    bitrate: "1140 KBPS",
    sampleRate: "96 KHZ",
    codec: "FLAC",
    baseSpectrum: [48, 66, 78, 88, 94, 82, 68, 60, 74, 86, 72, 58, 66, 76, 54, 44],
  },
  {
    id: "t3",
    index: "03",
    artist: "Sub-Zero FM",
    title: { zh: "低频脉冲 1999 (母带重制)", en: "Sub-Bass Pulse 1999 (Remaster)" },
    duration: "03:42",
    bitrate: "1411 KBPS",
    sampleRate: "44 KHZ",
    codec: "WAV",
    baseSpectrum: [94, 90, 84, 72, 62, 54, 68, 76, 82, 70, 58, 64, 72, 60, 48, 42],
  },
  {
    id: "t4",
    index: "04",
    artist: "Velvet Oscillator",
    title: { zh: "银铝机架上的晨雾合成器", en: "Silver Faceplate Morning Synth" },
    duration: "06:11",
    bitrate: "320 KBPS",
    sampleRate: "48 KHZ",
    codec: "MP3",
    baseSpectrum: [44, 58, 70, 76, 82, 88, 92, 84, 72, 64, 78, 86, 74, 62, 52, 46],
  },
];

const RACK_MODULES = [
  {
    icon: AudioLines,
    code: "MOD-01",
    title: { zh: "64-Bit 浮点混音与无损直出", en: "64-Bit Float Engine & Bit-Perfect Out" },
    desc: {
      zh: "绕过系统混音器直连 WASAPI / CoreAudio 独占通道，零重采样劣化还原母带动态。",
      en: "Bypass OS resamplers via exclusive WASAPI / CoreAudio paths for zero-loss mastering clarity.",
    },
  },
  {
    icon: Sliders,
    code: "MOD-02",
    title: { zh: "10 段金属推子与实时预设", en: "10-Band Metallic EQ & Presets" },
    desc: {
      zh: "从 60Hz 超低频到 16K 空气感独立 ±12dB 增益调节，配合前置放大器防削波限幅。",
      en: "Sculpt 60Hz sub-bass to 16K air across ±12dB detented faders with preamp anti-clip limiter.",
    },
  },
  {
    icon: Radio,
    code: "MOD-03",
    title: { zh: "低延迟电台串流与无损录制", en: "Low-Latency Shoutcast & Stream Rip" },
    desc: {
      zh: "内置电台目录与 320 KBPS 缓冲稳态器，断网自动重连且支持分轨元数据写入。",
      en: "Built-in directory and 320 KBPS jitter buffer with instant reconnect and track metadata capture.",
    },
  },
  {
    icon: Layers,
    code: "MOD-04",
    title: { zh: "磁吸式三机架自由拼装", en: "Magnetic 3-Deck Stackable Rack" },
    desc: {
      zh: "主控播放器、均衡器与播放队列沿机架接缝精准吸附，支持钛金黑与银铝双面板无缝切换。",
      en: "Main transport, graphic EQ, and playlist queue snap along hairline seams in Gunmetal or Silver.",
    },
  },
];

export default function WinampHiFiLanding({ locale = "zh" }: { locale?: AmpLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState("t1");
  const [playing, setPlaying] = React.useState(true);
  const [shuffle, setShuffle] = React.useState(false);
  const [repeat, setRepeat] = React.useState(true);
  const [volume, setVolume] = React.useState(82);
  const [presetKey, setPresetKey] = React.useState("rock");
  const [eqBands, setEqBands] = React.useState<number[]>([...AMP_EQ_PRESETS.rock.values]);
  const [preamp, setPreamp] = React.useState<number>(AMP_EQ_PRESETS.rock.preamp);
  const [downloaded, setDownloaded] = React.useState<string | null>(null);

  const activeTrack = DEMO_TRACKS.find((t) => t.id === activeId) ?? DEMO_TRACKS[0];

  const liveLevels = React.useMemo(
    () =>
      activeTrack.baseSpectrum.map((val, i) => {
        const bandGain = eqBands[Math.min(eqBands.length - 1, Math.floor((i * 10) / 16))] ?? 0;
        const scaled = val + bandGain * 2.1 + (volume - 75) * 0.25;
        return Math.max(12, Math.min(99, Math.round(scaled)));
      }),
    [activeTrack, eqBands, volume]
  );

  const stepTrack = (delta: number) => {
    const idx = DEMO_TRACKS.findIndex((t) => t.id === activeTrack.id);
    const next = (idx + delta + DEMO_TRACKS.length) % DEMO_TRACKS.length;
    setActiveId(DEMO_TRACKS[next].id);
    setPlaying(true);
  };

  const applyPreset = (key: string) => {
    setPresetKey(key);
    setEqBands([...AMP_EQ_PRESETS[key].values]);
    setPreamp(AMP_EQ_PRESETS[key].preamp);
  };

  return (
    <div className="amp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Faceplate Navigation Strip */}
        <header className="amp-chassis flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <AmpChassisMark className="h-8 w-8 shrink-0 text-[var(--amp-ink)]" />
            <div className="min-w-0">
              <div className="amp-display text-sm font-bold tracking-[0.14em] uppercase text-[var(--amp-ink)]">
                SONICDECK 2.9
              </div>
              <div className="amp-mono text-[10px] text-[var(--amp-ink-muted)]">
                {isZh ? "声浪机架 · HI-FI 桌面音响系统" : "PRECISION DESKTOP HI-FI AUDIO RACK"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AmpLedBadge tone="lcd" pulse>
              {activeTrack.bitrate} · {activeTrack.sampleRate}
            </AmpLedBadge>
            <AmpTransportButton
              size="sm"
              variant="phosphor"
              onClick={() => setDownloaded("desktop-v29")}
            >
              <AmpIcon icon={Download} size="xs" />
              <span>
                {downloaded === "desktop-v29"
                  ? isZh
                    ? "已加入下载"
                    : "QUEUED v2.95"
                  : isZh
                    ? "获取 v2.95"
                    : "GET v2.95"}
              </span>
            </AmpTransportButton>
          </div>
        </header>

        {/* Hero Headline + Classic Stacked 3-Unit Hi-Fi Rack */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Hero Copy + Spec Highlights */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <AmpLedBadge tone="phosphor" pulse>
                {isZh ? "纯本地无损解码 · 零云端依赖" : "LOCAL LOSSLESS ENGINE · ZERO BLOAT"}
              </AmpLedBadge>
              <AmpLedBadge tone="amber">DSP 2.9</AmpLedBadge>
            </div>

            <h1 className="amp-display text-[clamp(2rem,4.6vw,3.35rem)] leading-[1.06] font-bold uppercase text-[var(--amp-ink)]">
              {isZh
                ? "把拉丝钛金音响机架搬回桌面中央"
                : "Bring Tactile Brushed-Metal Hi-Fi Back to the Desktop"}
            </h1>

            <p className="text-sm leading-relaxed text-[var(--amp-ink-secondary)]">
              {isZh
                ? "SonicDeck 2.9 以机械音响仪器的克制美学重塑本地音乐播放：下沉式黑底荧光绿频谱屏、10 段物理手感均衡器推子、微动播放键与毫秒级无损播放队列。"
                : "SonicDeck 2.9 revives classic desktop rack audio with machined metallic bevels, a recessed phosphor-green spectrum LCD, tactile 10-band EQ faders, and an instant lossless queue."}
            </p>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {[
                { label: isZh ? "内存占用" : "RAM FOOTPRINT", val: "14.2 MB" },
                { label: isZh ? "解码精度" : "INTERNAL DSP", val: "64-BIT" },
                { label: isZh ? "冷启动" : "COLD LAUNCH", val: "42 MS" },
              ].map((stat) => (
                <div
                  key={stat.val}
                  style={{
                    backgroundColor: "var(--amp-bg-elevated)",
                    borderColor: "var(--amp-border)",
                    boxShadow: "var(--amp-shadow-bevel)",
                  }}
                  className="min-w-0 rounded-[2px] border p-2.5"
                >
                  <div className="amp-mono text-base font-bold text-[var(--amp-phosphor-text)]">
                    {stat.val}
                  </div>
                  <div className="amp-mono mt-0.5 text-[9px] tracking-[0.08em] text-[var(--amp-ink-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <AmpTransportButton variant="phosphor" onClick={() => setPlaying((p) => !p)}>
                <AmpIcon icon={Headphones} size="xs" />
                <span>
                  {playing
                    ? isZh
                      ? "暂停实时试听"
                      : "Pause Live Deck"
                    : isZh
                      ? "启动机架试听"
                      : "Start Live Deck"}
                </span>
              </AmpTransportButton>
              <AmpTransportButton
                variant="metal"
                onClick={() => applyPreset(presetKey === "bass" ? "rock" : "bass")}
              >
                <AmpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "切换低频重炮 EQ" : "Cycle Bass Boost EQ"}</span>
              </AmpTransportButton>
            </div>
          </div>

          {/* Right: Authentic Stacked 3-Deck Winamp Hi-Fi Stack */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            {/* DECK 1: MAIN PLAYER & SPECTRUM LCD */}
            <AmpRackChassis
              title="SONICDECK MAIN UNIT"
              unitCode="CH-01"
              active={playing}
              rightSlot={
                <span className="amp-mono text-[10px] font-bold text-[var(--amp-amber-text)]">
                  {activeTrack.codec}
                </span>
              }
            >
              <AmpLcdPanel className="mb-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span
                      style={{ textShadow: "var(--amp-phosphor-glow)" }}
                      className="amp-mono text-2xl font-bold tracking-[0.1em] text-[var(--amp-lcd-ink)] sm:text-3xl"
                    >
                      {playing ? "01:42" : "00:00"}
                    </span>
                    <div className="min-w-0">
                      <div className="amp-mono truncate text-xs font-semibold text-[var(--amp-lcd-ink)]">
                        {activeTrack.index}. {activeTrack.artist} —{" "}
                        {isZh ? activeTrack.title.zh : activeTrack.title.en}
                      </div>
                      <div className="amp-mono mt-0.5 flex flex-wrap gap-2 text-[10px] text-[var(--amp-lcd-muted)]">
                        <span>{activeTrack.bitrate}</span>
                        <span>·</span>
                        <span>{activeTrack.sampleRate}</span>
                        <span>·</span>
                        <span className="text-[var(--amp-amber)]">STEREO</span>
                      </div>
                    </div>
                  </div>
                  <span className="amp-mono shrink-0 text-[11px] text-[var(--amp-lcd-ink-soft)]">
                    /{activeTrack.duration}
                  </span>
                </div>

                <AmpSpectrumBars levels={liveLevels} playing={playing} heightClass="h-16" />
              </AmpLcdPanel>

              {/* Beveled Transport Controls + Volume Slider */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1">
                  <AmpTransportButton
                    size="sm"
                    onClick={() => stepTrack(-1)}
                    aria-label={isZh ? "上一首" : "Previous track"}
                  >
                    ◀◀
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="sm"
                    variant={playing ? "phosphor" : "metal"}
                    active={playing}
                    onClick={() => setPlaying(true)}
                    aria-label={isZh ? "播放" : "Play"}
                  >
                    ▶
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="sm"
                    active={!playing}
                    onClick={() => setPlaying(false)}
                    aria-label={isZh ? "暂停" : "Pause"}
                  >
                    ⏸
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="sm"
                    onClick={() => setPlaying(false)}
                    aria-label={isZh ? "停止" : "Stop"}
                  >
                    ■
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="sm"
                    onClick={() => stepTrack(1)}
                    aria-label={isZh ? "下一首" : "Next track"}
                  >
                    ▶▶
                  </AmpTransportButton>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <AmpIcon icon={Volume2} size="xs" className="text-[var(--amp-ink-muted)]" />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={volume}
                      aria-label={isZh ? "主音量" : "Master volume"}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="h-1.5 w-20 cursor-pointer accent-[var(--amp-phosphor)]"
                    />
                    <span className="amp-mono w-7 text-right text-[10px] font-semibold text-[var(--amp-ink-secondary)]">
                      {volume}%
                    </span>
                  </div>
                  <AmpTransportButton
                    size="xs"
                    active={shuffle}
                    onClick={() => setShuffle((s) => !s)}
                  >
                    <AmpIcon icon={Shuffle} size="xs" />
                    <span>SHF</span>
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="xs"
                    active={repeat}
                    onClick={() => setRepeat((r) => !r)}
                  >
                    <AmpIcon icon={Repeat} size="xs" />
                    <span>REP</span>
                  </AmpTransportButton>
                </div>
              </div>
            </AmpRackChassis>

            {/* DECK 2: LIVE 10-BAND GRAPHIC EQUALIZER */}
            <AmpRackChassis
              title={isZh ? "10 段金属均衡器" : "10-BAND GRAPHIC EQ"}
              unitCode="EQ-29"
              rightSlot={
                <div className="flex flex-wrap gap-1">
                  {(["flat", "rock", "bass", "vocal"] as const).map((k) => (
                    <AmpTransportButton
                      key={k}
                      size="xs"
                      active={presetKey === k}
                      onClick={() => applyPreset(k)}
                    >
                      {isZh ? AMP_EQ_PRESETS[k].label.zh : AMP_EQ_PRESETS[k].label.en}
                    </AmpTransportButton>
                  ))}
                </div>
              }
            >
              <div className="overflow-x-auto pb-1">
                <div className="flex min-w-[440px] items-center justify-between gap-1.5">
                  <div className="border-r border-[var(--amp-border-strong)] pr-2.5">
                    <AmpEqFader band="PRE" value={preamp} onChange={setPreamp} accent />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-1">
                    {AMP_EQ_BANDS.map((band, idx) => (
                      <AmpEqFader
                        key={band}
                        band={band}
                        value={eqBands[idx]}
                        onChange={(next) => {
                          setPresetKey("custom");
                          setEqBands((prev) => prev.map((v, i) => (i === idx ? next : v)));
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </AmpRackChassis>

            {/* DECK 3: RECESSED PLAYLIST QUEUE */}
            <AmpRackChassis
              title={isZh ? "音轨播放队列" : "PLAYLIST EDITOR"}
              unitCode="PL-04"
              rightSlot={
                <span className="amp-mono text-[10px] text-[var(--amp-ink-muted)]">
                  4 TRACKS · 19:17
                </span>
              }
            >
              <AmpLcdPanel className="p-1.5">
                <ul className="divide-y divide-[var(--amp-lcd-border)]">
                  {DEMO_TRACKS.map((track) => {
                    const selected = track.id === activeTrack.id;
                    return (
                      <li key={track.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveId(track.id);
                            setPlaying(true);
                          }}
                          style={{
                            backgroundColor: selected ? "rgba(0, 230, 118, 0.14)" : "transparent",
                            color: selected ? "var(--amp-lcd-ink)" : "var(--amp-lcd-ink-soft)",
                          }}
                          className="amp-mono flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[rgba(0,230,118,0.08)] focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                        >
                          <span className="min-w-0 truncate">
                            {selected ? "▶ " : "  "}
                            {track.index}. {track.artist} — {isZh ? track.title.zh : track.title.en}
                          </span>
                          <span className="flex shrink-0 items-center gap-2 text-[10px]">
                            <span className="text-[var(--amp-amber)]">{track.codec}</span>
                            <span>{track.duration}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </AmpLcdPanel>
            </AmpRackChassis>
          </div>
        </section>

        {/* Hardware Architecture Feature Grid */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="amp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--amp-phosphor-text)]">
                {isZh
                  ? "RACK ARCHITECTURE · 硬件级桌面音频架构"
                  : "RACK ARCHITECTURE · CORE MODULES"}
              </div>
              <h2 className="amp-display mt-1 text-2xl font-bold uppercase text-[var(--amp-ink)]">
                {isZh
                  ? "为发烧友与本地曲库打造的四座声学模块"
                  : "Four Precision Modules Built for Local Audiophiles"}
              </h2>
            </div>
            <AmpLedBadge tone="metal">
              <AmpIcon icon={Cpu} size="xs" />
              <span>ZERO TELEMETRY</span>
            </AmpLedBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RACK_MODULES.map((mod) => (
              <article key={mod.code} className="amp-chassis flex min-w-0 flex-col p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div
                    style={{
                      backgroundColor: "var(--amp-lcd-bg)",
                      borderColor: "var(--amp-lcd-border)",
                      color: "var(--amp-lcd-ink)",
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-[2px] border"
                  >
                    <AmpIcon icon={mod.icon} size="md" />
                  </div>
                  <span className="amp-mono text-[10px] font-bold text-[var(--amp-amber-text)]">
                    {mod.code}
                  </span>
                </div>
                <h3 className="amp-display text-sm font-bold text-[var(--amp-ink)]">
                  {isZh ? mod.title.zh : mod.title.en}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--amp-ink-secondary)]">
                  {isZh ? mod.desc.zh : mod.desc.en}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Download & Supported Format Spec Bar */}
        <AmpRackChassis
          title={isZh ? "发行版本与无损编解码矩阵" : "RELEASE BUILDS & CODEC MATRIX"}
          unitCode="REL-295"
          rightSlot={<AmpLedBadge tone="phosphor">SHA-256 VERIFIED</AmpLedBadge>}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                id: "mac",
                platform: "macOS · Universal",
                spec: "CoreAudio 24-bit · 6.8 MB DMG",
                note: {
                  zh: "原生支持 Apple Silicon 与外置 USB DAC",
                  en: "Native Apple Silicon & USB-C DAC exclusive mode",
                },
              },
              {
                id: "win",
                platform: "Windows · x64 / ARM",
                spec: "WASAPI Exclusive · 5.4 MB ZIP",
                note: {
                  zh: "绿色便携解压即用，兼容经典皮肤包",
                  en: "Portable single folder with classic rack skin parser",
                },
              },
              {
                id: "linux",
                platform: "Linux · PipeWire / ALSA",
                spec: "ALSA Direct · 4.9 MB AppImage",
                note: {
                  zh: "直接硬件时钟输出，低至 2ms 缓冲延迟",
                  en: "Direct ALSA hardware clock down to 2ms latency",
                },
              },
            ].map((pkg) => {
              const isPicked = downloaded === pkg.id;
              return (
                <div
                  key={pkg.id}
                  style={{
                    backgroundColor: "var(--amp-bg-elevated)",
                    borderColor: isPicked ? "var(--amp-phosphor-text)" : "var(--amp-border)",
                    boxShadow: "var(--amp-shadow-bevel)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-3 rounded-[2px] border p-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="amp-display text-sm font-bold text-[var(--amp-ink)]">
                        {pkg.platform}
                      </span>
                      <AmpIcon icon={Disc3} size="xs" className="text-[var(--amp-amber-text)]" />
                    </div>
                    <div className="amp-mono mt-1 text-[11px] font-semibold text-[var(--amp-phosphor-text)]">
                      {pkg.spec}
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--amp-ink-muted)]">
                      {isZh ? pkg.note.zh : pkg.note.en}
                    </p>
                  </div>
                  <AmpTransportButton
                    size="sm"
                    variant={isPicked ? "phosphor" : "metal"}
                    onClick={() => setDownloaded(pkg.id)}
                  >
                    <AmpIcon icon={Download} size="xs" />
                    <span>
                      {isPicked
                        ? isZh
                          ? "已准备安装包"
                          : "BUILD READY"
                        : isZh
                          ? "下载便携版"
                          : "DOWNLOAD"}
                    </span>
                  </AmpTransportButton>
                </div>
              );
            })}
          </div>
        </AmpRackChassis>
      </div>
    </div>
  );
}
