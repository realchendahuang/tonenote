import {
  CloudSun,
  Cpu,
  Disc3,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  StickyNote,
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

interface TrackItem {
  id: string;
  title: { zh: string; en: string };
  artist: string;
  duration: string;
  bitrate: string;
  progress: number;
}

const TRACKS: TrackItem[] = [
  {
    id: "aurora",
    title: { zh: "极光玻璃奏鸣曲 (Glass Harp)", en: "Aurora Glass Sonata (Glass Harp)" },
    artist: "Prism Acoustic Ensemble",
    duration: "03:42",
    bitrate: "320 kbps",
    progress: 64,
  },
  {
    id: "rain",
    title: { zh: "雨后晴窗 2009", en: "Sunlit Windowpane 2009" },
    artist: "ClearType Quartet",
    duration: "04:15",
    bitrate: "FLAC 940 kbps",
    progress: 38,
  },
  {
    id: "midnight",
    title: { zh: "午夜石墨序曲", en: "Midnight Slate Prelude" },
    artist: "DWM Studio Sessions",
    duration: "02:58",
    bitrate: "320 kbps",
    progress: 82,
  },
];

export default function Win7AeroGlassMediaAndGadgets({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [trackIndex, setTrackIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [cpuLoad, setCpuLoad] = React.useState(34);
  const [noteText, setNoteText] = React.useState(
    isZh
      ? "14:30 复核 7px 折射玻璃圆角与红宝石关闭键对比度。"
      : "14:30 Verify 7px glass radii & ruby close button contrast."
  );

  const currentTrack = TRACKS[trackIndex];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-8">
        <div
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative overflow-hidden rounded-[8px] border p-4 shadow-lg sm:p-6"
        >
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Main Frosted Glass Media Deck */}
            <div className="min-w-0 lg:col-span-8">
              <AeroWindow
                title={isZh ? "凌镜玻璃媒体台 — 正在播放" : "PrismGlass Media Deck — Now Playing"}
                icon={<AeroIcon icon={Disc3} size="sm" className="text-[var(--w7a-accent-text)]" />}
                statusLeft={
                  playing
                    ? isZh
                      ? "正在播放 · 24-bit 高清音频输出"
                      : "Playing · 24-bit HD Audio Pipeline"
                    : isZh
                      ? "已暂停"
                      : "Playback Paused"
                }
                statusRight={currentTrack.bitrate}
              >
                <div className="space-y-5 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <AeroBadge tone={playing ? "emerald" : "amber"}>
                        {playing
                          ? isZh
                            ? "翡翠扫光播放中"
                            : "PLAYING · SHIMMER"
                          : isZh
                            ? "已暂停"
                            : "PAUSED"}
                      </AeroBadge>
                      <h2 className="mt-2 text-lg font-bold text-[var(--w7a-ink)]">
                        {isZh ? currentTrack.title.zh : currentTrack.title.en}
                      </h2>
                      <div className="mt-0.5 text-xs text-[var(--w7a-ink-secondary)]">
                        {currentTrack.artist} ·{" "}
                        <span className="w7a-mono">{currentTrack.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <AeroButton
                        size="sm"
                        aria-label="Previous Track"
                        onClick={() =>
                          setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length)
                        }
                      >
                        <AeroIcon icon={SkipBack} size="xs" />
                      </AeroButton>
                      <AeroButton size="sm" variant="primary" onClick={() => setPlaying((p) => !p)}>
                        <AeroIcon icon={playing ? Pause : Play} size="xs" />
                        <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
                      </AeroButton>
                      <AeroButton
                        size="sm"
                        aria-label="Next Track"
                        onClick={() => setTrackIndex((i) => (i + 1) % TRACKS.length)}
                      >
                        <AeroIcon icon={SkipForward} size="xs" />
                      </AeroButton>
                    </div>
                  </div>

                  <AeroProgressBar
                    value={currentTrack.progress}
                    paused={!playing}
                    label={isZh ? "当前曲目缓冲与进度" : "Track Playback & Buffer"}
                  />

                  {/* Playlist Queue */}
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
                            setPlaying(true);
                          }}
                          style={{
                            backgroundColor: active ? "var(--w7a-accent-soft)" : "transparent",
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-left text-xs hover:bg-[var(--w7a-accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                        >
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
                          <div className="w7a-mono flex shrink-0 items-center gap-2 text-[11px] text-[var(--w7a-ink-secondary)]">
                            <AeroIcon icon={Volume2} size="xs" />
                            <span>{tr.duration}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </AeroWindow>
            </div>

            {/* Right Sidebar: Authentic Glass Desktop Gadgets */}
            <div className="min-w-0 space-y-4 lg:col-span-4">
              {/* CPU & RAM Glass Gadget */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane rounded-[3px] p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--w7a-ink)]">
                      <AeroIcon icon={Cpu} size="xs" className="text-[var(--w7a-accent-text)]" />
                      <span>{isZh ? "性能仪表小工具" : "CPU Meter Gadget"}</span>
                    </span>
                    <AeroButton size="sm" onClick={() => setCpuLoad((v) => ((v + 23) % 75) + 18)}>
                      <span>{isZh ? "采样" : "Sample"}</span>
                    </AeroButton>
                  </div>
                  <AeroProgressBar value={cpuLoad} label="CPU Core 0–3" />
                  <div className="w7a-mono mt-2 flex items-center justify-between text-[11px] text-[var(--w7a-ink-muted)]">
                    <span>RAM 2.4 / 4.0 GB</span>
                    <span className="font-semibold text-[var(--w7a-emerald-text)]">DWM OK</span>
                  </div>
                </div>
              </div>

              {/* Weather Glass Tile */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane flex items-center justify-between gap-3 rounded-[3px] p-3.5">
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[var(--w7a-ink-muted)]">
                      {isZh ? "晴空气象浮片" : "Sky Weather Gadget"}
                    </div>
                    <div className="mt-0.5 text-xl font-bold text-[var(--w7a-ink)]">21°C</div>
                    <div className="text-xs text-[var(--w7a-accent-text)]">
                      {isZh ? "清澈微风 · 能见度 24 km" : "Clear Sky · Visibility 24 km"}
                    </div>
                  </div>
                  <span
                    style={{
                      backgroundColor: "var(--w7a-accent-soft)",
                      color: "var(--w7a-accent-text)",
                    }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[5px]"
                  >
                    <AeroIcon icon={CloudSun} size="lg" />
                  </span>
                </div>
              </div>

              {/* Editable Desktop Sticky Note Gadget */}
              <div className="w7a-glass-window p-2">
                <div className="w7a-client-pane rounded-[3px] p-3.5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[var(--w7a-amber-text)]">
                    <AeroIcon icon={StickyNote} size="xs" />
                    <span>{isZh ? "桌面便签" : "Desktop Sticky Note"}</span>
                  </div>
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    aria-label={isZh ? "桌面便签内容" : "Desktop sticky note"}
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-amber-soft)",
                      color: "var(--w7a-ink)",
                    }}
                    className="w-full resize-none rounded-[3px] border p-2 text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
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
