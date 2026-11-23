import * as React from "react";
import {
  Disc3,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  Radio,
  Repeat,
  Send,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import {
  VaporBadge,
  VaporButton,
  VaporChromeCard,
  VaporIcon,
  VaporSegmented,
  VaporVhsOsd,
} from "../primitives";

type DeckLocale = "zh" | "en";

interface TapeTrack {
  id: string;
  side: "A" | "B";
  duration: string;
  bpm: number;
  title: { zh: string; en: string };
  artist: { zh: string; en: string };
  eq: number[];
}

const TAPE_TRACKS: TapeTrack[] = [
  {
    id: "trk-1",
    side: "A",
    duration: "04:18",
    bpm: 118,
    title: { zh: "午夜高速 1987", en: "Midnight Highway 1987" },
    artist: { zh: "霓虹巡航计划", en: "Neon Cruiser Project" },
    eq: [62, 84, 72, 94, 58, 76, 88, 66, 92, 54, 70, 48],
  },
  {
    id: "trk-2",
    side: "A",
    duration: "03:54",
    bpm: 110,
    title: { zh: "棕榈大道电光信号", en: "Neon Palm Boulevard" },
    artist: { zh: "海滨模拟合成组", en: "Coastal Analog Synth" },
    eq: [48, 66, 90, 74, 82, 62, 70, 88, 60, 78, 52, 42],
  },
  {
    id: "trk-3",
    side: "A",
    duration: "05:02",
    bpm: 128,
    title: { zh: "铬金地平线超频", en: "Chrome Horizon Overdrive" },
    artist: { zh: "涡轮街机电台", en: "Turbo Arcade Radio" },
    eq: [86, 92, 76, 84, 96, 72, 82, 94, 78, 68, 80, 62],
  },
  {
    id: "trk-4",
    side: "B",
    duration: "04:41",
    bpm: 94,
    title: { zh: "薰衣草扶梯梦境 (Mallsoft)", en: "Pastel Escalator Dreams" },
    artist: { zh: "千禧中庭大厅", en: "Atrium Echoes 1989" },
    eq: [40, 56, 68, 58, 74, 62, 54, 66, 48, 58, 44, 34],
  },
  {
    id: "trk-5",
    side: "B",
    duration: "03:47",
    bpm: 104,
    title: { zh: "VHS 落日尾声", en: "VHS Sunset Epilogue" },
    artist: { zh: "磁带档案室", en: "Magnetic Archive 87" },
    eq: [54, 62, 78, 86, 68, 74, 60, 72, 64, 52, 46, 38],
  },
];

interface ShoutMsg {
  id: string;
  time: string;
  caller: string;
  text: { zh: string; en: string };
}

const INITIAL_SHOUTS: ShoutMsg[] = [
  {
    id: "s-1",
    time: "23:41",
    caller: "NIGHT_DRIVER_87",
    text: {
      zh: "正在沿海岸高架夜行，FM 88.4 的 B 面磁带质感太迷人了！",
      en: "Cruising the coastal expressway right now—FM 88.4 Side B hits pure nostalgia!",
    },
  },
  {
    id: "s-2",
    time: "23:44",
    caller: "MALLSOFT_PLAZA",
    text: {
      zh: "点播一首《薰衣草扶梯梦境》，祝午夜电台所有听众好梦。",
      en: "Requesting Pastel Escalator Dreams for everyone tuned in late tonight.",
    },
  },
  {
    id: "s-3",
    time: "23:48",
    caller: "SYNTH_LOVER_04",
    text: {
      zh: "刚切回 CrO2 铬带模式，鼓机和琶音层次清晰极了。",
      en: "Switched to CrO2 Chrome EQ—those Juno basslines sound razor crisp.",
    },
  },
];

/**
 * Pure SVG Dual-Reel Analog Cassette Deck Visual (spools spin smoothly when playing).
 */
function CassetteReelVisual({
  playing,
  side,
  trackTitle,
}: {
  playing: boolean;
  side: "A" | "B";
  trackTitle: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--vap-inset)",
        borderColor: "var(--vap-magenta-border)",
      }}
      className="relative overflow-hidden rounded-[8px] border-[1.5px] p-4"
    >
      {/* Top Cassette Paper Label */}
      <div
        style={{
          backgroundColor: "var(--vap-gold-fill)",
          color: "var(--vap-on-gold)",
        }}
        className="mb-3 flex items-center justify-between gap-2 rounded-[4px] px-3 py-1.5"
      >
        <span className="vap-mono truncate text-[11px] font-bold uppercase">
          SIDE {side} · {trackTitle}
        </span>
        <span className="vap-mono shrink-0 text-[10px] font-bold">C-90 CrO2</span>
      </div>

      {/* Twin Spool Window */}
      <div className="flex items-center justify-around gap-4 py-2">
        {[0, 1].map((spool) => (
          <svg
            key={spool}
            viewBox="0 0 64 64"
            className={`h-16 w-16 shrink-0 sm:h-20 sm:w-20 ${playing ? "vap-reel-spin" : ""}`}
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="var(--vap-elevated)"
              stroke="var(--vap-cyan-text)"
              strokeWidth="2"
            />
            <circle
              cx="32"
              cy="32"
              r="14"
              fill="var(--vap-bg)"
              stroke="var(--vap-magenta)"
              strokeWidth="2"
            />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1="32"
                y1="18"
                x2="32"
                y2="24"
                stroke="var(--vap-gold)"
                strokeWidth="2.5"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
          </svg>
        ))}
      </div>

      {/* Magnetic Tape Ribbon Strip */}
      <div
        style={{ borderColor: "var(--vap-border-strong)" }}
        className="vap-mono mt-2 flex items-center justify-between border-t pt-2 text-[10px] text-[var(--vap-ink-muted)]"
      >
        <span>DOLBY B NR · HI-FI</span>
        <span>{playing ? "TAPE TRANSPORT: RUNNING" : "TAPE TRANSPORT: PAUSED"}</span>
      </div>
    </div>
  );
}

export default function VaporwaveCassetteDeckExample({
  locale = "zh",
}: {
  locale?: DeckLocale;
}) {
  const isZh = locale === "zh";

  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [sideFilter, setSideFilter] = React.useState<"ALL" | "A" | "B">("ALL");
  const [progress, setProgress] = React.useState(42);
  const [shouts, setShouts] = React.useState<ShoutMsg[]>(INITIAL_SHOUTS);
  const [msgInput, setMsgInput] = React.useState("");

  const currentTrack = TAPE_TRACKS[trackIdx];

  const handleNext = () => {
    setTrackIdx((i) => (i + 1) % TAPE_TRACKS.length);
    setProgress(12);
  };

  const handlePrev = () => {
    setTrackIdx((i) => (i - 1 + TAPE_TRACKS.length) % TAPE_TRACKS.length);
    setProgress(8);
  };

  const handleFlipSide = () => {
    const targetSide = currentTrack.side === "A" ? "B" : "A";
    const found = TAPE_TRACKS.findIndex((t) => t.side === targetSide);
    if (found >= 0) {
      setTrackIdx(found);
      setProgress(0);
    }
  };

  const handlePostShout = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = msgInput.trim();
    if (!cleaned) return;
    setShouts((prev) => [
      {
        id: `s-${Date.now()}`,
        time: "23:59",
        caller: "YOU_FM88",
        text: { zh: cleaned, en: cleaned },
      },
      ...prev,
    ]);
    setMsgInput("");
  };

  const filteredQueue =
    sideFilter === "ALL" ? TAPE_TRACKS : TAPE_TRACKS.filter((t) => t.side === sideFilter);

  return (
    <div className="vap-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Radio Deck Masthead */}
        <header
          style={{ borderColor: "var(--vap-border-strong)" }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <VaporBadge tone="magenta" solid>
                <VaporIcon icon={Radio} size="xs" />
                <span>FM 88.4 · SYNTH RADIO</span>
              </VaporBadge>
              <VaporVhsOsd
                mode={playing ? "PLAY" : "PAUSE"}
                timestamp="1987-11-22"
                channel={`SIDE ${currentTrack.side} · ${currentTrack.bpm} BPM`}
              />
            </div>
            <h1 className="vap-display mt-2 text-2xl font-extrabold text-[var(--vap-ink)] sm:text-3xl">
              {isZh ? "合成波磁带电台与午夜点歌墙" : "SYNTHWAVE CASSETTE DECK & FM RADIO"}
            </h1>
          </div>

          <VaporButton size="sm" variant="gold" onClick={handleFlipSide}>
            <VaporIcon icon={Repeat} size="xs" />
            <span>
              {isZh
                ? `翻转至 ${currentTrack.side === "A" ? "B" : "A"} 面`
                : `FLIP TO SIDE ${currentTrack.side === "A" ? "B" : "A"}`}
            </span>
          </VaporButton>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Cassette Transport Deck + Mixtape Queue */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <VaporChromeCard accent="magenta" className="p-5">
              <CassetteReelVisual
                playing={playing}
                side={currentTrack.side}
                trackTitle={isZh ? currentTrack.title.zh : currentTrack.title.en}
              />

              {/* Track Title + 12-Band Neon EQ Bars */}
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="vap-mono text-[11px] font-semibold text-[var(--vap-cyan-text)]">
                    {isZh ? "正在播放" : "NOW PLAYING"} · SIDE {currentTrack.side}
                  </div>
                  <h2 className="vap-display mt-0.5 text-lg font-bold text-[var(--vap-ink)] sm:text-xl">
                    {isZh ? currentTrack.title.zh : currentTrack.title.en}
                  </h2>
                  <div className="text-xs text-[var(--vap-ink-secondary)]">
                    {isZh ? currentTrack.artist.zh : currentTrack.artist.en} · {currentTrack.bpm} BPM
                  </div>
                </div>

                {/* 12-Band EQ Spectrum */}
                <div
                  aria-hidden="true"
                  className="flex h-12 items-end gap-1"
                >
                  {currentTrack.eq.map((val, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${playing ? val : Math.max(16, Math.round(val * 0.35))}%`,
                        backgroundColor:
                          idx % 3 === 0
                            ? "var(--vap-magenta-fill)"
                            : idx % 3 === 1
                              ? "var(--vap-cyan-fill)"
                              : "var(--vap-gold-fill)",
                      }}
                      className="vap-snap block w-2 rounded-t-[2px]"
                    />
                  ))}
                </div>
              </div>

              {/* Interactive Tape Scrubber */}
              <div className="mt-4">
                <div className="vap-mono mb-1.5 flex items-center justify-between text-[10px] text-[var(--vap-ink-muted)]">
                  <span>01:{String(Math.floor(progress * 0.59)).padStart(2, "0")}</span>
                  <span>{currentTrack.duration}</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((mark) => (
                    <button
                      key={mark}
                      type="button"
                      onClick={() => setProgress(mark)}
                      aria-label={`Seek ${mark}%`}
                      style={{
                        backgroundColor:
                          progress >= mark ? "var(--vap-cyan-fill)" : "var(--vap-inset)",
                        borderColor: "var(--vap-border-strong)",
                      }}
                      className="h-2.5 cursor-pointer rounded-[2px] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]"
                    />
                  ))}
                </div>
              </div>

              {/* Transport Controls */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <VaporButton size="sm" variant="chrome" onClick={handlePrev}>
                    <VaporIcon icon={SkipBack} size="xs" />
                    <span>{isZh ? "上一首" : "PREV"}</span>
                  </VaporButton>
                  <VaporButton
                    size="sm"
                    variant="magenta"
                    onClick={() => setPlaying((p) => !p)}
                  >
                    <VaporIcon icon={playing ? Pause : Play} size="xs" />
                    <span>{playing ? (isZh ? "暂停" : "PAUSE") : isZh ? "播放" : "PLAY"}</span>
                  </VaporButton>
                  <VaporButton size="sm" variant="chrome" onClick={handleNext}>
                    <span>{isZh ? "下一首" : "NEXT"}</span>
                    <VaporIcon icon={SkipForward} size="xs" />
                  </VaporButton>
                </div>

                <span className="vap-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--vap-ink-muted)]">
                  <VaporIcon icon={Volume2} size="xs" />
                  <span>STEREO 44.1KHZ</span>
                </span>
              </div>
            </VaporChromeCard>

            {/* Mixtape Tracklist */}
            <VaporChromeCard accent="cyan" className="p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="vap-display inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                  <VaporIcon icon={Disc3} size="sm" className="text-[var(--vap-cyan-text)]" />
                  <span>{isZh ? "C-90 磁带曲目单" : "C-90 MIXTAPE QUEUE"}</span>
                </h3>
                <VaporSegmented
                  value={sideFilter}
                  onChange={setSideFilter}
                  options={[
                    { value: "ALL", label: isZh ? "全部" : "ALL" },
                    { value: "A", label: "SIDE A" },
                    { value: "B", label: "SIDE B" },
                  ]}
                />
              </div>

              <div className="space-y-2">
                {filteredQueue.map((trk) => {
                  const idx = TAPE_TRACKS.findIndex((t) => t.id === trk.id);
                  const active = idx === trackIdx;
                  return (
                    <button
                      key={trk.id}
                      type="button"
                      onClick={() => {
                        setTrackIdx(idx);
                        setPlaying(true);
                      }}
                      style={{
                        borderColor: active ? "var(--vap-cyan-border)" : "var(--vap-border)",
                        backgroundColor: active ? "var(--vap-elevated)" : "var(--vap-surface)",
                      }}
                      className="vap-snap flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <VaporBadge tone={active ? "cyan" : "violet"} solid={active}>
                          {trk.side}0{idx + 1}
                        </VaporBadge>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[var(--vap-ink)]">
                            {isZh ? trk.title.zh : trk.title.en}
                          </div>
                          <div className="truncate text-[11px] text-[var(--vap-ink-muted)]">
                            {isZh ? trk.artist.zh : trk.artist.en}
                          </div>
                        </div>
                      </div>
                      <span className="vap-mono shrink-0 text-[11px] text-[var(--vap-ink-muted)]">
                        {trk.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </VaporChromeCard>
          </div>

          {/* Right: Live FM Radio Broadcast Shoutbox */}
          <div className="min-w-0 lg:col-span-5">
            <VaporChromeCard accent="gold" className="flex h-full flex-col justify-between p-5">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="vap-display inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                    <VaporIcon icon={MessageSquare} size="sm" className="text-[var(--vap-gold-text)]" />
                    <span>{isZh ? "午夜电台听众留言波段" : "LATE-NIGHT CALL-IN FEED"}</span>
                  </h2>
                  <VaporBadge tone="gold" solid>
                    <VaporIcon icon={Headphones} size="xs" />
                    <span>1,987 LIVE</span>
                  </VaporBadge>
                </div>

                <div className="space-y-3">
                  {shouts.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        borderColor: "var(--vap-border)",
                        backgroundColor: "var(--vap-elevated)",
                      }}
                      className="rounded-[6px] border p-3.5"
                    >
                      <div className="vap-mono mb-1 flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-bold text-[var(--vap-cyan-text)]">{msg.caller}</span>
                        <span className="text-[var(--vap-ink-muted)]">[{msg.time} · CH-08]</span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--vap-ink)]">
                        {isZh ? msg.text.zh : msg.text.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Post Listener Shout Form */}
              <form
                onSubmit={handlePostShout}
                style={{ borderColor: "var(--vap-border)" }}
                className="mt-5 border-t pt-4"
              >
                <label
                  htmlFor="vap-shout-input"
                  className="vap-mono mb-1.5 block text-[10px] font-semibold uppercase text-[var(--vap-ink-muted)]"
                >
                  {isZh ? "发送复古时间戳电台点歌" : "TRANSMIT RETRO SHOUTOUT"}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="vap-shout-input"
                    type="text"
                    value={msgInput}
                    onChange={(e) => setMsgInput(e.target.value)}
                    placeholder={
                      isZh ? "输入你的点歌留言..." : "Type a message to FM 88.4..."
                    }
                    style={{
                      backgroundColor: "var(--vap-inset)",
                      borderColor: "var(--vap-border-strong)",
                      color: "var(--vap-ink)",
                    }}
                    className="min-w-0 flex-1 rounded-[4px] border px-3 py-2 text-xs outline-none placeholder:text-[var(--vap-ink-muted)]"
                  />
                  <VaporButton type="submit" variant="cyan" size="sm">
                    <VaporIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送波段" : "SEND"}</span>
                  </VaporButton>
                </div>
              </form>
            </VaporChromeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
