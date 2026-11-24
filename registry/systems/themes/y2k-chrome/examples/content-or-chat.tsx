import {
  AudioWaveform,
  BookOpen,
  Disc3,
  MessageSquare,
  Pause,
  Play,
  Radio,
  Send,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  Y2kBarcodeStrip,
  Y2kButton,
  Y2kChromeDisc,
  Y2kChromeFrame,
  Y2kOrbitalSvg,
  Y2kPillBadge,
  Y2kShell,
  Y2kStarburstSvg,
  type Y2kLocale,
} from "../primitives";

interface LabelTrack {
  id: string;
  no: string;
  titleZh: string;
  titleEn: string;
  artist: string;
  bpm: number;
  gear: string;
  duration: string;
}

const TRACKS: LabelTrack[] = [
  {
    id: "t1",
    no: "01",
    titleZh: "液态银铬脉冲 (Club Mix)",
    titleEn: "Liquid Chrome Pulse (Club Mix)",
    artist: "KIRA-00",
    bpm: 138,
    gear: "TR-909 / Acid Bass",
    duration: "04:42",
  },
  {
    id: "t2",
    no: "02",
    titleZh: "涩谷轨道站 2000",
    titleEn: "Shibuya Orbital Deck 2000",
    artist: "NEXUS FOIL",
    bpm: 142,
    gear: "FM Synth / Breakbeat",
    duration: "05:16",
  },
  {
    id: "t3",
    no: "03",
    titleZh: "全息折射与超粉波段",
    titleEn: "Holographic Hyper-Pink Drift",
    artist: "VEXA LAB",
    bpm: 134,
    gear: "Modular 303 / Tape Delay",
    duration: "03:58",
  },
  {
    id: "t4",
    no: "04",
    titleZh: "零点条码宣言",
    titleEn: "Zero-Hour Barcode Anthem",
    artist: "CYBER-MINT",
    bpm: 146,
    gear: "2-Step Garage / Chrome Pad",
    duration: "04:21",
  },
  {
    id: "t5",
    no: "05",
    titleZh: "金属折射余晖 (Outro)",
    titleEn: "Specular Horizon (Outro)",
    artist: "MONO SILVER",
    bpm: 126,
    gear: "Ambient Polysynth",
    duration: "03:34",
  },
];

const WAVE_BARS = [38, 66, 84, 52, 94, 72, 46, 88, 62, 98, 76, 54, 82, 64, 90, 48, 70, 58];

export default function Y2kChromeContentExample({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  const [activeTrackId, setActiveTrackId] = React.useState<string>("t1");
  const [playing, setPlaying] = React.useState<boolean>(true);
  const [chapter, setChapter] = React.useState<"manifesto" | "pressing" | "club">("manifesto");
  const [noteInput, setNoteInput] = React.useState<string>("");
  const [notes, setNotes] = React.useState<
    { id: string; user: string; textZh: string; textEn: string; tag: string }[]
  >([
    {
      id: "n1",
      user: "DJ_KAI00",
      textZh: "第 02 首的 FM 金属铜管音色太纯正了，像是刚拆封的千禧银箔 CD。",
      textEn: "Track 02 FM metallic stabs hit like a freshly unwrapped millennium CD-R.",
      tag: "TOKYO",
    },
    {
      id: "n2",
      user: "MINA_ACID",
      textZh: "酸性绿和拉丝银的内页折页质感拉满，收藏双黑胶版！",
      textEn: "Acid lime + brushed silver liner foldout looks razor sharp on the double vinyl.",
      tag: "BERLIN",
    },
  ]);

  const activeTrack = TRACKS.find((t) => t.id === activeTrackId) ?? TRACKS[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      {
        id: `n-${Date.now()}`,
        user: "LISTENER_00",
        textZh: trimmed,
        textEn: trimmed,
        tag: "LIVE",
      },
      ...prev,
    ]);
    setNoteInput("");
  };

  const CHAPTERS = [
    {
      id: "manifesto" as const,
      shortZh: "01 厂牌宣言",
      shortEn: "01 Manifesto",
      headingZh: "为什么我们仍然迷恋 2000 年的液态金属声音？",
      headingEn: "Why Millennium Liquid-Chrome Audio Still Cuts Through",
      bodyZh:
        "在千禧年之交，电子音乐封面与便携硬件共享同一套美学信仰：透明聚碳酸酯、镜面拉丝铝、酸性荧光油墨与锐利星芒矢量。本辑 CHROMATICA 2000 由五组独立制作人使用经典鼓机与数字合成器录制，还原高反差、零含糊的未来乐观主义。",
      bodyEn:
        "At the turn of the millennium, electronic label sleeves and portable audio decks shared one visual creed: brushed liquid chrome, translucent polycarbonate, acid-lime ink, and razor-sharp vector starbursts. CHROMATICA 2000 gathers five independent producers exploring crisp hardware synthesis.",
      quoteZh: "“让金属反光像鼓点一样干脆，让酸性绿成为黑夜里的信号灯。”",
      quoteEn:
        '"Keep chrome reflections as crisp as a 909 rimshot, and let acid lime beacon through obsidian night."',
    },
    {
      id: "pressing" as const,
      shortZh: "02 箔印工艺",
      shortEn: "02 Foil Press",
      headingZh: "全息激光烫印与 180g 透明双胶规格",
      headingEn: "Holographic Foil Stamping & 180g Clear Pressing",
      bodyZh:
        "实体封面采用 350g 银卡覆全息镭射膜，经二次局部 UV 上光呈现 135 度斜向折光。内页小志以等宽字体记录每首曲目的 BPM、合成器型号与母带电平，并附独立序列条形码。",
      bodyEn:
        "Physical jackets are printed on 350g silver board laminated with 5-band holographic foil and calibrated at a 135-degree specular angle. Liner pages document exact BPM, synth racks, and serialized barcodes in crisp monospace.",
      quoteZh: "“每一张黑胶封套都是一块可握在手中的液态银镜。”",
      quoteEn: '"Every vinyl sleeve doubles as a handheld liquid-silver mirror."',
    },
    {
      id: "club" as const,
      shortZh: "03 现场参数",
      shortEn: "03 Club Spec",
      headingZh: "地下俱乐部声场与视觉同步规范",
      headingEn: "Underground Club Sound & Visual Sync Notes",
      bodyZh:
        "演出视觉严格遵循鼓点节拍同步，大屏采用黑曜石底配酸性荧光绿激光频闪，避免刺眼全屏白闪，同时保证昏暗现场中舞台导视与曲目字幕清晰可读。",
      bodyEn:
        "Live stage visuals lock to drum-machine beats on obsidian canvases with acid-lime telemetry cues, eliminating harsh white strobe fatigue while preserving razor-sharp venue legibility.",
      quoteZh: "“克制而锋利的光影是狂欢现场最好的视觉礼仪。”",
      quoteEn: '"Crisp, disciplined lighting is the purest visual courtesy on a dark dancefloor."',
    },
  ];

  const activeChapter = CHAPTERS.find((c) => c.id === chapter) ?? CHAPTERS[0];

  return (
    <Y2kShell className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] px-4 py-3 shadow-[var(--y2k-shadow-chrome)]">
          <div className="flex min-w-0 items-center gap-2.5">
            <Y2kOrbitalSvg size={30} />
            <div className="min-w-0">
              <div className="y2k-font-display truncate text-xs font-extrabold tracking-[0.04em] uppercase text-[var(--y2k-ink)] sm:text-sm">
                {isZh
                  ? "CHROMATICA 2000 // 厂牌曲目单与内页志"
                  : "CHROMATICA 2000 // LABEL TRACKLIST ZINE"}
              </div>
              <div className="y2k-font-mono truncate text-[10px] font-semibold uppercase text-[var(--y2k-ink-muted)]">
                {isZh
                  ? "独立电音合辑 · 180G 双黑胶 & CD-R"
                  : "INDEPENDENT COMPILATION · 180G DOUBLE LP & CD-R"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Y2kPillBadge variant="outline">CAT // CA-2000</Y2kPillBadge>
            <Y2kPillBadge variant="acid">
              <AudioWaveform size={11} />
              <span>{activeTrack.bpm} BPM</span>
            </Y2kPillBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Electronic Label Tracklist Player (6 cols) */}
          <Y2kChromeFrame
            code="CAT // CA-2000"
            title={isZh ? "电音合辑曲目单与波形播放台" : "Compilation Tracklist & Deck"}
            material="chrome"
            headerRight={
              <Y2kPillBadge variant="pink">
                <Radio size={11} />
                <span>{activeTrack.bpm} BPM</span>
              </Y2kPillBadge>
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Now Playing Deck */}
              <div className="flex flex-col items-center gap-4 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-recessed)] p-4 sm:flex-row">
                <Y2kChromeDisc
                  material="holo"
                  spinning={playing}
                  size={112}
                  label={`TRK ${activeTrack.no}`}
                />
                <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                    <Y2kPillBadge variant="acid">
                      <AudioWaveform size={11} />
                      <span>
                        {playing ? (isZh ? "播放中" : "PLAYING") : isZh ? "已暂停" : "PAUSED"}
                      </span>
                    </Y2kPillBadge>
                    <span className="y2k-font-mono text-[11px] font-bold text-[var(--y2k-ink-muted)]">
                      {activeTrack.gear}
                    </span>
                  </div>
                  <div className="y2k-font-display truncate text-base font-extrabold text-[var(--y2k-ink)]">
                    {isZh ? activeTrack.titleZh : activeTrack.titleEn}
                  </div>
                  <div className="y2k-font-mono text-xs font-semibold text-[var(--y2k-ink-secondary)]">
                    {activeTrack.artist} · {activeTrack.duration}
                  </div>

                  {/* Waveform & Play Toggle */}
                  <div className="flex items-center gap-3 pt-1">
                    <Y2kButton size="sm" variant="acid" onClick={() => setPlaying((p) => !p)}>
                      {playing ? <Pause size={13} /> : <Play size={13} />}
                      <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
                    </Y2kButton>
                    <div
                      aria-hidden="true"
                      className="flex h-7 flex-1 items-end gap-1 overflow-hidden"
                    >
                      {WAVE_BARS.map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${playing ? h : Math.max(22, h * 0.45)}%` }}
                          className={`flex-1 rounded-sm transition-all duration-200 ${
                            i % 4 === 0
                              ? "bg-[var(--y2k-pink-deep)]"
                              : i % 3 === 0
                                ? "border border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)]"
                                : "bg-[var(--y2k-ink-muted)]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Selectable Tracklist */}
              <div className="space-y-2">
                {TRACKS.map((track) => {
                  const selected = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setActiveTrackId(track.id);
                        setPlaying(true);
                      }}
                      className={[
                        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--y2k-acid)]",
                        selected
                          ? "border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] text-[var(--y2k-ink-on-acid)] shadow-[var(--y2k-shadow-acid)]"
                          : "border-[var(--y2k-border)] bg-[var(--y2k-surface)] text-[var(--y2k-ink)] hover:border-[var(--y2k-border-strong)]",
                      ].join(" ")}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={[
                            "y2k-font-mono shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold",
                            selected
                              ? "bg-[var(--y2k-obsidian)] text-[var(--y2k-acid)]"
                              : "bg-[var(--y2k-surface-elevated)] text-[var(--y2k-ink-secondary)]",
                          ].join(" ")}
                        >
                          {track.no}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-extrabold">
                            {isZh ? track.titleZh : track.titleEn}
                          </div>
                          <div
                            className={[
                              "y2k-font-mono truncate text-[10px] font-semibold",
                              selected
                                ? "text-[var(--y2k-obsidian-sub)]"
                                : "text-[var(--y2k-ink-muted)]",
                            ].join(" ")}
                          >
                            {track.artist} · {track.bpm} BPM
                          </div>
                        </div>
                      </div>
                      <span className="y2k-font-mono shrink-0 text-[11px] font-bold">
                        {track.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Y2kChromeFrame>

          {/* Right: Millennium Liner Notes Zine & Listener Shoutbox (6 cols) */}
          <Y2kChromeFrame
            code="ZINE // ISSUE 00"
            title={isZh ? "千禧内页折页志与乐迷留言墙" : "Liner Notes Zine & Listener Shoutbox"}
            material="holo"
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Chapter Tabs */}
              <div className="flex flex-wrap gap-1.5">
                {CHAPTERS.map((ch) => (
                  <Y2kButton
                    key={ch.id}
                    size="sm"
                    variant={chapter === ch.id ? "chrome" : "ghost"}
                    onClick={() => setChapter(ch.id)}
                  >
                    <BookOpen size={12} />
                    <span>{isZh ? ch.shortZh : ch.shortEn}</span>
                  </Y2kButton>
                ))}
              </div>

              {/* Zine Article Body */}
              <article className="space-y-3 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="y2k-font-display text-base font-extrabold leading-snug text-[var(--y2k-ink)]">
                    {isZh ? activeChapter.headingZh : activeChapter.headingEn}
                  </h3>
                  <Y2kStarburstSvg size={26} variant="chrome" />
                </div>

                <p className="text-xs leading-relaxed text-[var(--y2k-ink-secondary)]">
                  {isZh ? activeChapter.bodyZh : activeChapter.bodyEn}
                </p>

                <blockquote className="rounded-lg border border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] px-3.5 py-2.5 text-xs font-extrabold text-[var(--y2k-ink-on-acid)]">
                  {isZh ? activeChapter.quoteZh : activeChapter.quoteEn}
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="y2k-font-mono inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--y2k-ink-muted)]">
                    <Disc3 size={13} />
                    <span>
                      {isZh ? "印数 550 册 · 银箔专色印刷" : "RUN OF 550 · METALLIC SPOT INK"}
                    </span>
                  </span>
                  <Y2kBarcodeStrip code="ZINE-CA-2000" compact />
                </div>
              </article>

              {/* Listener Shoutbox */}
              <div className="space-y-2.5 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--y2k-ink)]">
                    <MessageSquare size={14} />
                    <span>{isZh ? "乐迷电台留言" : "Label Shoutbox"}</span>
                  </span>
                  <Y2kPillBadge variant="holo">
                    <Sparkles size={10} />
                    <span>{notes.length}</span>
                  </Y2kPillBadge>
                </div>

                <div className="space-y-2">
                  {notes.slice(0, 3).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-lg border border-[var(--y2k-border)] bg-[var(--y2k-surface-elevated)] p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="y2k-font-mono font-bold text-[var(--y2k-pink-ink)]">
                          @{n.user}
                        </span>
                        <span className="y2k-font-mono text-[10px] font-bold text-[var(--y2k-ink-muted)]">
                          {n.tag}
                        </span>
                      </div>
                      <p className="mt-1 leading-relaxed text-[var(--y2k-ink-secondary)]">
                        {isZh ? n.textZh : n.textEn}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddNote} className="flex flex-wrap gap-2 pt-1 sm:flex-nowrap">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder={
                      isZh ? "写下你的千禧电音听感..." : "Drop a liner note or BPM shoutout..."
                    }
                    className="min-w-0 flex-1 rounded-full border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] px-3.5 py-1.5 text-xs text-[var(--y2k-ink)] placeholder:text-[var(--y2k-ink-muted)] focus:outline-2 focus:outline-[var(--y2k-acid)]"
                  />
                  <Y2kButton type="submit" size="sm" variant="pink">
                    <Send size={12} />
                    <span>{isZh ? "发送" : "Post"}</span>
                  </Y2kButton>
                </form>
              </div>
            </div>
          </Y2kChromeFrame>
        </div>
      </div>
    </Y2kShell>
  );
}
