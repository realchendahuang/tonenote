import {
  ArrowDown,
  ArrowUp,
  ListMusic,
  RotateCcw,
  Search,
  Sliders,
  Star,
  Trash2,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  AMP_EQ_BANDS,
  AMP_EQ_PRESETS,
  AmpEqFader,
  AmpIcon,
  AmpInput,
  AmpLcdPanel,
  AmpLedBadge,
  AmpRackChassis,
  AmpRackTabs,
  AmpSpectrumBars,
  AmpToggle,
  AmpTransportButton,
  type AmpLocale,
} from "../primitives";

type CodecFilter = "ALL" | "FLAC" | "MP3" | "WAV";

interface QueueTrack {
  id: string;
  artist: string;
  title: { zh: string; en: string };
  album: string;
  codec: "FLAC" | "MP3" | "WAV";
  bitrate: string;
  sampleRate: string;
  durationSec: number;
  starred: boolean;
  spectrum: number[];
}

const INITIAL_QUEUE: QueueTrack[] = [
  {
    id: "q1",
    artist: "Nora Vance",
    title: { zh: "午夜铬光 · 模拟磁带混音", en: "Midnight Chrome (Analog Dub)" },
    album: "Titanium Sessions",
    codec: "FLAC",
    bitrate: "1088 KBPS",
    sampleRate: "96 KHZ",
    durationSec: 258,
    starred: true,
    spectrum: [68, 86, 92, 76, 84, 68, 54, 72, 88, 70, 58, 76, 82, 60, 48, 56],
  },
  {
    id: "q2",
    artist: "Kuroshio Lab",
    title: { zh: "雨夜电车与晶体管共鸣", en: "Rain Tram Transistor" },
    album: "Bayline 1999",
    codec: "MP3",
    bitrate: "320 KBPS",
    sampleRate: "44 KHZ",
    durationSec: 306,
    starred: false,
    spectrum: [50, 64, 78, 90, 94, 80, 66, 60, 74, 84, 72, 56, 64, 74, 52, 42],
  },
  {
    id: "q3",
    artist: "Sub-Zero FM",
    title: { zh: "超低频脉冲测试母带", en: "Sub-Bass Pulse Master" },
    album: "Rack Calibration Vol.2",
    codec: "WAV",
    bitrate: "1411 KBPS",
    sampleRate: "44 KHZ",
    durationSec: 222,
    starred: true,
    spectrum: [96, 92, 84, 70, 60, 52, 66, 74, 80, 68, 56, 62, 70, 58, 46, 40],
  },
  {
    id: "q4",
    artist: "Velvet Oscillator",
    title: { zh: "拉丝铝面板上的晨雾", en: "Brushed Aluminum Morning" },
    album: "Silver Receiver",
    codec: "FLAC",
    bitrate: "964 KBPS",
    sampleRate: "48 KHZ",
    durationSec: 371,
    starred: false,
    spectrum: [46, 58, 68, 74, 82, 90, 92, 82, 70, 64, 76, 84, 72, 60, 50, 46],
  },
  {
    id: "q5",
    artist: "Osaka Breakbeat",
    title: { zh: "磁头磨损与黑胶噼啪声", en: "Tape Head Flutter 04" },
    album: "Late Night Deck",
    codec: "MP3",
    bitrate: "320 KBPS",
    sampleRate: "44 KHZ",
    durationSec: 244,
    starred: false,
    spectrum: [72, 80, 76, 88, 74, 62, 78, 86, 90, 72, 66, 80, 74, 58, 52, 64],
  },
  {
    id: "q6",
    artist: "Helios Modular",
    title: { zh: "荧光绿示波器夜曲", en: "Phosphor Scope Nocturne" },
    album: "VFD Studies",
    codec: "WAV",
    bitrate: "2116 KBPS",
    sampleRate: "48 KHZ",
    durationSec: 289,
    starred: true,
    spectrum: [58, 72, 82, 78, 86, 92, 76, 68, 82, 88, 78, 66, 72, 80, 64, 54],
  },
];

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function WinampHiFiWorkspace({ locale = "zh" }: { locale?: AmpLocale }) {
  const isZh = locale === "zh";
  const [tracks, setTracks] = React.useState<QueueTrack[]>(INITIAL_QUEUE);
  const [activeId, setActiveId] = React.useState<string>("q1");
  const [playing, setPlaying] = React.useState(true);
  const [progressSec, setProgressSec] = React.useState(104);
  const [codecFilter, setCodecFilter] = React.useState<CodecFilter>("ALL");
  const [query, setQuery] = React.useState("");
  const [starredOnly, setStarredOnly] = React.useState(false);
  const [eqEnabled, setEqEnabled] = React.useState(true);
  const [presetKey, setPresetKey] = React.useState("club");
  const [eqValues, setEqValues] = React.useState<number[]>([...AMP_EQ_PRESETS.club.values]);
  const [preamp, setPreamp] = React.useState<number>(AMP_EQ_PRESETS.club.preamp);

  const activeTrack = tracks.find((t) => t.id === activeId) ?? tracks[0];

  const filteredTracks = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return tracks.filter((t) => {
      if (codecFilter !== "ALL" && t.codec !== codecFilter) return false;
      if (starredOnly && !t.starred) return false;
      if (!q) return true;
      return (
        t.artist.toLowerCase().includes(q) ||
        t.title.zh.toLowerCase().includes(q) ||
        t.title.en.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
      );
    });
  }, [tracks, codecFilter, starredOnly, query]);

  const totalDuration = filteredTracks.reduce((acc, t) => acc + t.durationSec, 0);

  const liveLevels = React.useMemo(() => {
    if (!activeTrack) return [20, 24, 18, 22, 26, 20, 18, 22, 24, 20, 18, 22, 24, 20, 18, 16];
    return activeTrack.spectrum.map((val, idx) => {
      const gain = eqEnabled ? (eqValues[Math.floor((idx * 10) / 16)] ?? 0) * 2.2 : 0;
      return Math.max(12, Math.min(99, Math.round(val + gain + (eqEnabled ? preamp : 0))));
    });
  }, [activeTrack, eqEnabled, eqValues, preamp]);

  const selectTrack = (track: QueueTrack) => {
    setActiveId(track.id);
    setProgressSec(0);
    setPlaying(true);
  };

  const stepTrack = (delta: number) => {
    if (tracks.length === 0) return;
    const idx = tracks.findIndex((t) => t.id === activeId);
    const next = (idx + delta + tracks.length) % tracks.length;
    selectTrack(tracks[next]);
  };

  const toggleStar = (id: string) => {
    setTracks((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));
  };

  const moveTrack = (id: string, dir: -1 | 1) => {
    setTracks((prev) => {
      const idx = prev.findIndex((t) => t.id === id);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const removeTrack = (id: string) => {
    setTracks((prev) => prev.filter((t) => t.id !== id));
  };

  const resetFiltersAndQueue = () => {
    setQuery("");
    setCodecFilter("ALL");
    setStarredOnly(false);
    if (tracks.length === 0) {
      setTracks(INITIAL_QUEUE);
      setActiveId(INITIAL_QUEUE[0].id);
    }
  };

  const applyPreset = (key: string) => {
    setPresetKey(key);
    setEqValues([...AMP_EQ_PRESETS[key].values]);
    setPreamp(AMP_EQ_PRESETS[key].preamp);
    setEqEnabled(true);
  };

  return (
    <div className="amp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Deck Master Control Rack */}
        <AmpRackChassis
          title={
            isZh
              ? "SONICDECK 2.9 · 主控播放与调音工作台"
              : "SONICDECK 2.9 · MASTER TRANSPORT WORKBENCH"
          }
          unitCode="DECK-WS"
          active={playing}
          rightSlot={
            activeTrack ? (
              <AmpLedBadge tone="lcd" pulse={playing}>
                {activeTrack.bitrate} · {activeTrack.sampleRate}
              </AmpLedBadge>
            ) : null
          }
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <AmpLcdPanel>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span
                      style={{ textShadow: "var(--amp-phosphor-glow)" }}
                      className="amp-mono text-2xl font-bold tracking-[0.1em] text-[var(--amp-lcd-ink)] sm:text-3xl"
                    >
                      {formatTime(progressSec)}
                    </span>
                    <div className="min-w-0">
                      <div className="amp-mono truncate text-xs font-semibold text-[var(--amp-lcd-ink)]">
                        {activeTrack
                          ? `${activeTrack.artist} — ${isZh ? activeTrack.title.zh : activeTrack.title.en}`
                          : isZh
                            ? "队列空闲 · 请装入音轨"
                            : "NO TRACK LOADED"}
                      </div>
                      <div className="amp-mono text-[10px] text-[var(--amp-lcd-muted)]">
                        {activeTrack
                          ? `${activeTrack.album} · ${activeTrack.codec} · ${eqEnabled ? "EQ ON" : "EQ BYPASS"}`
                          : "STANDBY"}
                      </div>
                    </div>
                  </div>
                  <span className="amp-mono text-[11px] text-[var(--amp-amber)]">
                    {activeTrack ? formatTime(activeTrack.durationSec) : "00:00"}
                  </span>
                </div>

                <AmpSpectrumBars
                  levels={liveLevels}
                  playing={playing && Boolean(activeTrack)}
                  heightClass="h-14"
                />

                {/* Interactive Scrubber */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="amp-mono text-[9px] text-[var(--amp-lcd-muted)]">POS</span>
                  <input
                    type="range"
                    min={0}
                    max={activeTrack?.durationSec ?? 100}
                    value={Math.min(progressSec, activeTrack?.durationSec ?? 100)}
                    disabled={!activeTrack}
                    aria-label={isZh ? "播放进度条" : "Track position scrubber"}
                    onChange={(e) => setProgressSec(Number(e.target.value))}
                    className="h-1.5 flex-1 cursor-pointer accent-[var(--amp-phosphor)] disabled:opacity-40"
                  />
                  <span className="amp-mono text-[9px] text-[var(--amp-lcd-ink-soft)]">
                    -{formatTime(Math.max(0, (activeTrack?.durationSec ?? 0) - progressSec))}
                  </span>
                </div>
              </AmpLcdPanel>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-1.5">
                <AmpTransportButton size="sm" onClick={() => stepTrack(-1)} aria-label="Previous">
                  ◀◀
                </AmpTransportButton>
                <AmpTransportButton
                  size="sm"
                  variant={playing ? "phosphor" : "metal"}
                  active={playing}
                  onClick={() => setPlaying(true)}
                  aria-label="Play"
                >
                  ▶
                </AmpTransportButton>
                <AmpTransportButton
                  size="sm"
                  active={!playing}
                  onClick={() => setPlaying(false)}
                  aria-label="Pause"
                >
                  ⏸
                </AmpTransportButton>
                <AmpTransportButton
                  size="sm"
                  onClick={() => {
                    setPlaying(false);
                    setProgressSec(0);
                  }}
                  aria-label="Stop"
                >
                  ■
                </AmpTransportButton>
                <AmpTransportButton size="sm" onClick={() => stepTrack(1)} aria-label="Next">
                  ▶▶
                </AmpTransportButton>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                <AmpToggle
                  checked={eqEnabled}
                  onChange={setEqEnabled}
                  label={isZh ? "启用 10 段图形均衡器" : "Enable 10-Band Equalizer"}
                  description={
                    isZh ? "关闭后切换为母带直通模式" : "Bypass for flat bit-perfect path"
                  }
                />
                <AmpToggle
                  checked={starredOnly}
                  onChange={setStarredOnly}
                  tone="amber"
                  label={isZh ? "仅显示星标精选曲目" : "Show Starred Tracks Only"}
                  description={
                    isZh ? "快速聚焦当前收藏的试音母带" : "Filter queue to starred masters"
                  }
                />
              </div>
            </div>
          </div>
        </AmpRackChassis>

        {/* Main 2-Column Split: Playlist Queue (Left 7) + 10-Band Metallic EQ (Right 5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Playlist Queue Module */}
          <AmpRackChassis
            title={isZh ? "播放队列管理器" : "PLAYLIST QUEUE EDITOR"}
            unitCode="PL-06"
            className="lg:col-span-7"
            rightSlot={
              <span className="amp-mono text-[10px] text-[var(--amp-ink-muted)]">
                {filteredTracks.length} / {tracks.length} · {formatTime(totalDuration)}
              </span>
            }
          >
            {/* Search & Codec Filter Bar */}
            <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative min-w-0 flex-1">
                <AmpInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "按艺人、曲名或专辑检索..." : "Search artist, title, or album..."
                  }
                  aria-label={isZh ? "检索播放队列" : "Search playlist queue"}
                  mono
                />
              </div>
              <AmpRackTabs<CodecFilter>
                value={codecFilter}
                onChange={setCodecFilter}
                items={[
                  { id: "ALL", label: isZh ? "全部" : "ALL", count: tracks.length },
                  { id: "FLAC", label: "FLAC" },
                  { id: "MP3", label: "MP3" },
                  { id: "WAV", label: "WAV" },
                ]}
              />
            </div>

            {/* Recessed Black Playlist LCD */}
            <AmpLcdPanel className="min-h-[270px] p-2">
              {filteredTracks.length === 0 ? (
                /* Mandatory Clear Empty-State Recovery */
                <div className="flex min-h-[246px] flex-col items-center justify-center gap-3 px-4 py-8 text-center">
                  <div
                    style={{
                      borderColor: "var(--amp-lcd-border)",
                      backgroundColor: "var(--amp-lcd-surface)",
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-[2px] border text-[var(--amp-amber)]"
                  >
                    <AmpIcon icon={Search} size="md" />
                  </div>
                  <div className="space-y-1">
                    <div className="amp-mono text-xs font-bold tracking-[0.08em] uppercase text-[var(--amp-lcd-ink)]">
                      {isZh ? "未匹配到符合条件的音轨" : "NO MATCHING TRACKS IN QUEUE"}
                    </div>
                    <p className="max-w-sm text-xs text-[var(--amp-lcd-muted)]">
                      {isZh
                        ? "当前搜索词、格式筛选或星标开关过滤掉了所有曲目。可一键重置筛选并恢复全部母带队列。"
                        : "Your search query, codec tab, or starred toggle hid every track. Reset filters to restore the full queue."}
                    </p>
                  </div>
                  <AmpTransportButton size="sm" variant="phosphor" onClick={resetFiltersAndQueue}>
                    <AmpIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选并恢复队列" : "Reset Filters & Restore Queue"}</span>
                  </AmpTransportButton>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--amp-lcd-border)]">
                  {filteredTracks.map((track, idx) => {
                    const isCurrent = track.id === activeTrack?.id;
                    return (
                      <li
                        key={track.id}
                        style={{
                          backgroundColor: isCurrent ? "rgba(0, 230, 118, 0.14)" : "transparent",
                        }}
                        className="flex items-center justify-between gap-2 px-2 py-2 transition-colors hover:bg-[rgba(0,230,118,0.07)]"
                      >
                        <button
                          type="button"
                          onClick={() => selectTrack(track)}
                          className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                        >
                          <div
                            className="amp-mono truncate text-xs font-semibold"
                            style={{
                              color: isCurrent ? "var(--amp-lcd-ink)" : "var(--amp-lcd-ink-soft)",
                            }}
                          >
                            {isCurrent ? "▶ " : `${String(idx + 1).padStart(2, "0")}. `}
                            {track.artist} — {isZh ? track.title.zh : track.title.en}
                          </div>
                          <div className="amp-mono mt-0.5 flex flex-wrap items-center gap-2 text-[10px] text-[var(--amp-lcd-muted)]">
                            <span>{track.album}</span>
                            <span>·</span>
                            <span className="text-[var(--amp-amber)]">{track.codec}</span>
                            <span>{track.bitrate}</span>
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          <span className="amp-mono mr-1 hidden text-[11px] text-[var(--amp-lcd-ink-soft)] sm:inline">
                            {formatTime(track.durationSec)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleStar(track.id)}
                            aria-label={isZh ? "切换星标" : "Toggle star"}
                            className="cursor-pointer rounded-[2px] p-1 text-[var(--amp-lcd-muted)] hover:text-[var(--amp-amber)] focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                          >
                            <AmpIcon
                              icon={Star}
                              size="xs"
                              className={
                                track.starred
                                  ? "fill-[var(--amp-amber)] text-[var(--amp-amber)]"
                                  : ""
                              }
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveTrack(track.id, -1)}
                            aria-label={isZh ? "上移音轨" : "Move track up"}
                            className="cursor-pointer rounded-[2px] p-1 text-[var(--amp-lcd-muted)] hover:text-[var(--amp-lcd-ink)] focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                          >
                            <AmpIcon icon={ArrowUp} size="xs" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveTrack(track.id, 1)}
                            aria-label={isZh ? "下移音轨" : "Move track down"}
                            className="cursor-pointer rounded-[2px] p-1 text-[var(--amp-lcd-muted)] hover:text-[var(--amp-lcd-ink)] focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                          >
                            <AmpIcon icon={ArrowDown} size="xs" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeTrack(track.id)}
                            aria-label={isZh ? "移出队列" : "Remove track"}
                            className="cursor-pointer rounded-[2px] p-1 text-[var(--amp-lcd-muted)] hover:text-[var(--amp-clip)] focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                          >
                            <AmpIcon icon={Trash2} size="xs" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </AmpLcdPanel>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="amp-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--amp-ink-muted)]">
                <AmpIcon icon={ListMusic} size="xs" />
                <span>
                  {isZh
                    ? "提示：可输入不存在的关键词测试空态恢复"
                    : "Tip: search any unmatched keyword to test empty recovery"}
                </span>
              </div>
              {tracks.length < INITIAL_QUEUE.length ? (
                <AmpTransportButton
                  size="xs"
                  onClick={() => {
                    setTracks(INITIAL_QUEUE);
                    setActiveId(INITIAL_QUEUE[0].id);
                  }}
                >
                  <AmpIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "还原初始 6 首" : "Restore 6 Tracks"}</span>
                </AmpTransportButton>
              ) : null}
            </div>
          </AmpRackChassis>

          {/* 10-Band EQ & Curve Module */}
          <AmpRackChassis
            title={isZh ? "10 段均衡器与前置放大" : "10-BAND GRAPHIC EQ & PREAMP"}
            unitCode="EQ-10"
            active={eqEnabled}
            className="lg:col-span-5"
            rightSlot={
              <AmpLedBadge tone={eqEnabled ? "phosphor" : "metal"}>
                {eqEnabled ? "ACTIVE" : "BYPASS"}
              </AmpLedBadge>
            }
          >
            <div className="mb-3 flex flex-wrap gap-1.5">
              {Object.entries(AMP_EQ_PRESETS).map(([key, preset]) => (
                <AmpTransportButton
                  key={key}
                  size="xs"
                  active={presetKey === key && eqEnabled}
                  onClick={() => applyPreset(key)}
                >
                  {isZh ? preset.label.zh : preset.label.en}
                </AmpTransportButton>
              ))}
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="flex min-w-[420px] items-center justify-between gap-1">
                <div className="border-r border-[var(--amp-border-strong)] pr-2">
                  <AmpEqFader band="PRE" value={preamp} onChange={setPreamp} accent />
                </div>
                <div className="flex flex-1 items-center justify-between gap-1">
                  {AMP_EQ_BANDS.map((band, idx) => (
                    <AmpEqFader
                      key={band}
                      band={band}
                      value={eqValues[idx]}
                      onChange={(next) => {
                        setPresetKey("custom");
                        setEqEnabled(true);
                        setEqValues((prev) => prev.map((v, i) => (i === idx ? next : v)));
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Live EQ Summary Strip */}
            <div
              style={{
                backgroundColor: "var(--amp-bg-elevated)",
                borderColor: "var(--amp-border)",
                boxShadow: "var(--amp-shadow-bevel)",
              }}
              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[2px] border p-3"
            >
              <div className="flex items-center gap-2 text-xs text-[var(--amp-ink-secondary)]">
                <AmpIcon icon={Sliders} size="xs" className="text-[var(--amp-phosphor-text)]" />
                <span>
                  {isZh ? "前置增益" : "Preamp"}:{" "}
                  <strong className="amp-mono text-[var(--amp-amber-text)]">
                    {preamp > 0 ? `+${preamp}` : preamp} dB
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--amp-ink-secondary)]">
                <AmpIcon icon={Volume2} size="xs" className="text-[var(--amp-phosphor-text)]" />
                <span className="amp-mono text-[11px]">
                  {isZh ? "防削波限幅: -0.3 dBFS" : "LIMITER: -0.3 dBFS"}
                </span>
              </div>
            </div>
          </AmpRackChassis>
        </div>
      </div>
    </div>
  );
}
