import { Disc3, Languages, ListMusic, Mic2, Plus, ThumbsUp, Users } from "lucide-react";
import * as React from "react";
import {
  formatTimecode,
  SPOTIFY_LYRICS_VAR,
  SpotifyAlbumArt,
  SpotifyButton,
  SpotifyEqualizerBars,
  SpotifyIcon,
  SpotifyPlayOrb,
  SpotifyScrubber,
  type SpotifyLocale,
  type SpotifyMood,
} from "../primitives";

interface LyricLine {
  timeSec: number;
  zh: string;
  en: string;
}

interface LyricTrack {
  id: string;
  mood: SpotifyMood;
  variant: number;
  titleZh: string;
  titleEn: string;
  artistZh: string;
  artistEn: string;
  durationSec: number;
  creditsZh: string;
  creditsEn: string;
  bpm: number;
  keySig: string;
  lines: LyricLine[];
}

const LYRIC_TRACKS: LyricTrack[] = [
  {
    id: "lyr-emerald",
    mood: "emerald",
    variant: 0,
    titleZh: "霓虹港湾 (Analog Mix)",
    titleEn: "Neon Harbor (Analog Mix)",
    artistZh: "林屿声学",
    artistEn: "Linyu Acoustics",
    durationSec: 234,
    creditsZh: "词曲：林屿 · 模拟合成器：Prophet-6 · 母带：24-bit / 96kHz",
    creditsEn: "Written by Linyu · Synth: Prophet-6 · Mastered at 24-bit / 96kHz",
    bpm: 112,
    keySig: "F# Minor",
    lines: [
      {
        timeSec: 18,
        zh: "雨滴敲在码头玻璃上，城市放慢了节拍",
        en: "Rain taps along the harbor glass, the skyline slows its beat",
      },
      {
        timeSec: 42,
        zh: "耳机里的低频脉冲，把霓虹折进深海",
        en: "Low-end pulses fold the neon down into the quiet sea",
      },
      {
        timeSec: 68,
        zh: "我们穿过零点后的隧道，光影在窗边连成线",
        en: "We drift through tunnels past midnight, streaking light across the frame",
      },
      {
        timeSec: 96,
        zh: "不用急着抵达终点，旋律会接住每一次呼吸",
        en: "No rush to reach the final stop, the chorus holds each breath",
      },
      {
        timeSec: 132,
        zh: "当鼓点再次亮起，整个夜空都是透明声场",
        en: "When the snare ignites again, the night opens into sound",
      },
      {
        timeSec: 168,
        zh: "留住这一刻的余温，直到天际泛出微光",
        en: "Hold the warmth of this refrain until the horizon turns pale",
      },
    ],
  },
  {
    id: "lyr-crimson",
    mood: "crimson",
    variant: 1,
    titleZh: "红砖酒馆的尾班车",
    titleEn: "Last Train at Redbrick Hall",
    artistZh: "苏禾二重奏",
    artistEn: "Suhe Duo",
    durationSec: 215,
    creditsZh: "近场单麦现场实录 · 木吉他：Martin D-28 · 暖色调磁带压缩",
    creditsEn: "Single-mic live cut · Acoustic: Martin D-28 · Warm tape saturation",
    bpm: 88,
    keySig: "D Major",
    lines: [
      {
        timeSec: 15,
        zh: "吧台的橘色台灯刚熄灭一半，吉他弦还有余震",
        en: "Half the amber bar lamps fade while acoustic strings still ring",
      },
      {
        timeSec: 44,
        zh: "窗外尾班车的铃声，轻轻落在和弦转换之间",
        en: "The last tram bell outside lands softly right between the chords",
      },
      {
        timeSec: 76,
        zh: "你把黑胶封套折起一角，笑着说今晚别散场",
        en: "You turn the vinyl sleeve aside and ask to stretch the night",
      },
      {
        timeSec: 112,
        zh: "木质琴箱里的回声，比所有寒暄都诚实",
        en: "The resonance inside cedar wood speaks truer than small talk",
      },
      {
        timeSec: 154,
        zh: "明天清晨街角见，趁霜还没落满长椅",
        en: "Meet me on the corner at dawn before frost claims the bench",
      },
    ],
  },
  {
    id: "lyr-indigo",
    mood: "indigo",
    variant: 2,
    titleZh: "静止轨道 · 声景手记",
    titleEn: "Geostationary Orbit · Notes",
    artistZh: "白夜室内乐团",
    artistEn: "White Night Chamber",
    durationSec: 268,
    creditsZh: "毡音立式钢琴 + 大提琴弱音器 · 空间混响：柏林教堂采样",
    creditsEn: "Felt upright piano + muted cello · Reverb: Berlin hall impulse",
    bpm: 72,
    keySig: "C Minor",
    lines: [
      {
        timeSec: 20,
        zh: "[00:20 · 引子] 毡音钢琴轻触低音区，保留琴槌毛毡呼吸声",
        en: "[00:20 · Intro] Felt piano enters softly with audible hammer warmth",
      },
      {
        timeSec: 64,
        zh: "[01:04 · 展开] 大提琴以长弓托起和声，声场向两侧缓慢延展",
        en: "[01:04 · Swell] Cello bows sustain across a wide harmonic horizon",
      },
      {
        timeSec: 118,
        zh: "[01:58 · 悬停] 节拍隐入寂静，仅余合成器泛音在轨道漂浮",
        en: "[01:58 · Drift] Pulse dissolves leaving subtle overtones suspended",
      },
      {
        timeSec: 178,
        zh: "[02:58 · 回落] 主题旋律回归单音，为下一段专注留白",
        en: "[02:58 · Resolve] Motif returns to single notes for calm transition",
      },
    ],
  },
];

interface JamQueueEntry {
  id: string;
  titleZh: string;
  titleEn: string;
  artistZh: string;
  artistEn: string;
  addedByZh: string;
  addedByEn: string;
  votes: number;
  voted: boolean;
}

const INITIAL_JAM: JamQueueEntry[] = [
  {
    id: "j1",
    titleZh: "玻璃雨幕 02:14",
    titleEn: "Glass Rain 02:14",
    artistZh: "北极星合奏",
    artistEn: "Polaris Ensemble",
    addedByZh: "林汐",
    addedByEn: "Linxi",
    votes: 6,
    voted: true,
  },
  {
    id: "j2",
    titleZh: "涉谷黄昏五点半",
    titleEn: "5:30 PM Over Shibuya",
    artistZh: "高桥三重奏",
    artistEn: "Takahashi Trio",
    addedByZh: "阿川",
    addedByEn: "Chuan",
    votes: 4,
    voted: false,
  },
  {
    id: "j3",
    titleZh: "翡翠频段 808",
    titleEn: "Emerald Frequency 808",
    artistZh: "脉冲工房",
    artistEn: "Pulse Foundry",
    addedByZh: "Mina",
    addedByEn: "Mina",
    votes: 2,
    voted: false,
  },
];

export default function SpotifyContentOrChat({ locale = "zh" }: { locale?: SpotifyLocale }) {
  const isZh = locale === "zh";

  const [trackId, setTrackId] = React.useState<string>(LYRIC_TRACKS[0].id);
  const [activeLineIdx, setActiveLineIdx] = React.useState(2);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [bilingualOn, setBilingualOn] = React.useState(false);
  const [jamQueue, setJamQueue] = React.useState<JamQueueEntry[]>(INITIAL_JAM);
  const [draftSong, setDraftSong] = React.useState("");

  const track = LYRIC_TRACKS.find((t) => t.id === trackId) ?? LYRIC_TRACKS[0];
  const clampedIdx = Math.min(activeLineIdx, track.lines.length - 1);
  const currentSec = track.lines[clampedIdx]?.timeSec ?? 0;

  const selectTrack = (nextId: string) => {
    setTrackId(nextId);
    setActiveLineIdx(1);
    setIsPlaying(true);
  };

  const toggleVote = (id: string) => {
    setJamQueue((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, voted: !item.voted, votes: item.voted ? item.votes - 1 : item.votes + 1 }
            : item
        )
        .sort((a, b) => b.votes - a.votes)
    );
  };

  const addToJam = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftSong.trim();
    if (!text) return;
    setJamQueue((prev) => [
      ...prev,
      {
        id: `j-${Date.now()}`,
        titleZh: text,
        titleEn: text,
        artistZh: "共听点歌",
        artistEn: "Jam Request",
        addedByZh: "你",
        addedByEn: "You",
        votes: 1,
        voted: true,
      },
    ]);
    setDraftSong("");
  };

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg)", color: "var(--spt-ink)" }}
      className="spt-root min-h-full p-4 sm:p-6"
    >
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)]">
        {/* Left: Full-Bleed Color-Washed Synced Lyrics Stage (Always Deep Jewel + Crisp White Ink) */}
        <section
          style={{ backgroundImage: SPOTIFY_LYRICS_VAR[track.mood] }}
          className="spt-hero-wash flex min-w-0 flex-col justify-between gap-6 rounded-[14px] p-5 text-white shadow-xl sm:p-7"
        >
          {/* Stage Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <SpotifyAlbumArt
                mood={track.mood}
                variant={track.variant}
                className="h-12 w-12 shadow-md"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                    <SpotifyIcon icon={Mic2} size="xs" />
                    <span>{isZh ? "同步歌词" : "Synced Lyrics"}</span>
                  </span>
                  <SpotifyEqualizerBars playing={isPlaying} color="#ffffff" />
                </div>
                <h1 className="spt-display mt-1 truncate text-lg font-extrabold text-white sm:text-xl">
                  {isZh ? track.titleZh : track.titleEn}
                </h1>
                <div className="truncate text-xs text-white/80">
                  {isZh ? track.artistZh : track.artistEn}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBilingualOn((b) => !b)}
              style={{
                backgroundColor: bilingualOn ? "#ffffff" : "rgba(0,0,0,0.3)",
                color: bilingualOn ? "#121212" : "#ffffff",
              }}
              className="spt-interactive inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold whitespace-nowrap"
            >
              <SpotifyIcon icon={Languages} size="xs" />
              <span>{isZh ? "双语对照" : "Dual Line"}</span>
            </button>
          </div>

          {/* Click-to-Seek Synced Lyrics Feed */}
          <div className="space-y-3.5 py-2">
            {track.lines.map((line, idx) => {
              const isCurrent = idx === clampedIdx;
              const isPast = idx < clampedIdx;
              return (
                <button
                  key={line.timeSec}
                  type="button"
                  onClick={() => {
                    setActiveLineIdx(idx);
                    setIsPlaying(true);
                  }}
                  className="spt-interactive block w-full min-w-0 rounded-[8px] px-2.5 py-1.5 text-left hover:bg-white/10"
                >
                  <div
                    style={{
                      color: isCurrent
                        ? "#ffffff"
                        : isPast
                          ? "rgba(255,255,255,0.68)"
                          : "rgba(255,255,255,0.82)",
                    }}
                    className={`spt-display leading-snug transition-all ${
                      isCurrent
                        ? "text-xl font-extrabold sm:text-2xl"
                        : "text-base font-bold sm:text-lg"
                    }`}
                  >
                    {isZh ? line.zh : line.en}
                  </div>
                  {bilingualOn ? (
                    <div className="mt-1 text-xs font-medium text-white/75">
                      {isZh ? line.en : line.zh}
                    </div>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Lyrics Scrubber & Track Switcher */}
          <div className="space-y-4 border-t border-white/20 pt-4">
            <div className="flex items-center gap-3">
              <SpotifyPlayOrb
                size="sm"
                elevated={false}
                playing={isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
                ariaLabel={isZh ? "播放或暂停歌词" : "Play or pause lyrics"}
              />
              <span className="spt-tabular text-xs text-white/85">
                {formatTimecode(currentSec)}
              </span>
              <div className="min-w-0 flex-1">
                <SpotifyScrubber
                  value={currentSec}
                  max={track.durationSec}
                  accentGreen
                  onDarkSurface
                  onChange={(sec) => {
                    let best = 0;
                    for (let i = 0; i < track.lines.length; i++) {
                      if (track.lines[i].timeSec <= sec) best = i;
                    }
                    setActiveLineIdx(best);
                  }}
                  ariaLabel={isZh ? "歌词进度跳转" : "Seek lyric timeline"}
                />
              </div>
              <span className="spt-tabular text-xs text-white/85">
                {formatTimecode(track.durationSec)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {LYRIC_TRACKS.map((item) => {
                const active = item.id === track.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTrack(item.id)}
                    style={{
                      backgroundColor: active ? "#ffffff" : "rgba(0,0,0,0.3)",
                      color: active ? "#121212" : "#ffffff",
                    }}
                    className="spt-interactive inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold"
                  >
                    <span className="truncate">{isZh ? item.titleZh : item.titleEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Artist Liner Notes + Live Collaborative Jam Queue */}
        <aside className="flex min-w-0 flex-col gap-4">
          {/* Liner Notes & Mastering Card */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-3 rounded-[12px] border p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <SpotifyIcon icon={Disc3} size="sm" className="text-[var(--spt-green-text)]" />
                <span>{isZh ? "制作手记与声学参数" : "Liner Notes & Mastering"}</span>
              </span>
              <span
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  color: "var(--spt-green-text)",
                }}
                className="spt-tabular rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
              >
                {track.bpm} BPM · {track.keySig}
              </span>
            </div>
            <p style={{ color: "var(--spt-ink-secondary)" }} className="text-xs leading-relaxed">
              {isZh ? track.creditsZh : track.creditsEn}
            </p>
          </div>

          {/* Collaborative Jam Listening Room */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="flex min-w-0 flex-1 flex-col justify-between gap-4 rounded-[12px] border p-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SpotifyIcon icon={Users} size="sm" className="text-[var(--spt-green-text)]" />
                  <h2 className="text-sm font-bold">
                    {isZh ? "实时共听队列 · Jam" : "Live Jam Queue"}
                  </h2>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--spt-pill-bg)",
                    color: "var(--spt-ink-secondary)",
                  }}
                  className="spt-tabular inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                >
                  <span
                    style={{ backgroundColor: "var(--spt-green)" }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                  <span>{isZh ? "4 人在线同步" : "4 listening live"}</span>
                </span>
              </div>

              <div className="space-y-2">
                {jamQueue.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--spt-bg-elevated)",
                      borderColor: "var(--spt-border)",
                    }}
                    className="flex min-w-0 items-center justify-between gap-2.5 rounded-[8px] border px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{ color: "var(--spt-ink-muted)" }}
                        className="spt-tabular w-4 text-center text-xs font-semibold"
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">
                          {isZh ? item.titleZh : item.titleEn}
                        </div>
                        <div
                          style={{ color: "var(--spt-ink-muted)" }}
                          className="truncate text-[11px]"
                        >
                          {isZh ? item.artistZh : item.artistEn} ·{" "}
                          {isZh ? `由 ${item.addedByZh} 点歌` : `Added by ${item.addedByEn}`}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleVote(item.id)}
                      style={{
                        backgroundColor: item.voted ? "var(--spt-green)" : "var(--spt-pill-bg)",
                        color: item.voted ? "var(--spt-on-green)" : "var(--spt-ink)",
                      }}
                      className="spt-interactive inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-bold"
                    >
                      <SpotifyIcon icon={ThumbsUp} size="xs" />
                      <span className="spt-tabular">{item.votes}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Track to Collaborative Queue */}
            <form onSubmit={addToJam} className="flex min-w-0 items-center gap-2 pt-1">
              <div
                style={{
                  backgroundColor: "var(--spt-bg-elevated)",
                  borderColor: "var(--spt-border)",
                }}
                className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border px-3"
              >
                <SpotifyIcon icon={ListMusic} size="xs" className="text-[var(--spt-ink-muted)]" />
                <input
                  type="text"
                  value={draftSong}
                  onChange={(e) => setDraftSong(e.target.value)}
                  placeholder={isZh ? "向共听房间点一首歌…" : "Suggest next song for Jam..."}
                  style={{ color: "var(--spt-ink)" }}
                  className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--spt-ink-muted)]"
                />
              </div>
              <SpotifyButton type="submit" variant="green" size="sm">
                <SpotifyIcon icon={Plus} size="xs" />
                <span>{isZh ? "加入" : "Queue"}</span>
              </SpotifyButton>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
