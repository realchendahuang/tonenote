import * as React from "react";
import {
  Bookmark,
  Check,
  FileAudio,
  Flag,
  Mic,
  Pause,
  Pin,
  Play,
  Plus,
  Square,
  Volume2,
} from "lucide-react";
import {
  DotMatrixDisplay,
  NothingButton,
  NothingDotMark,
  NothingIcon,
  NothingSegmentedControl,
  NothingWidgetTile,
} from "../primitives";

type Locale = "zh" | "en";
type FilterTab = "all" | "voice" | "essential" | "pinned";

interface CaptureNote {
  id: string;
  tag: "voice" | "essential";
  pinned: boolean;
  timestamp: string;
  durationSec: number;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  transcriptZh: string;
  transcriptEn: string;
  markers: string[];
  bars: number[];
}

const INITIAL_NOTES: CaptureNote[] = [
  {
    id: "cap-01",
    tag: "essential",
    pinned: true,
    timestamp: "09:41 // TODAY",
    durationSec: 84,
    titleZh: "Glyph 灯带声光步进校准记录",
    titleEn: "Glyph LED Step-Sync Calibration",
    summaryZh:
      "确认倒计时模式采用 12 颗内环点阵逐颗熄灭，仅重要提醒激活右上角信号红指示灯。",
    summaryEn:
      "Locked countdown timer to 12 inner ring LEDs stepping down sequentially; Signal Red corner dot strictly fires on Essential Alerts.",
    transcriptZh:
      "“实测在纯黑 OLED 背景下，500ms 的淡出曲线最接近真实扩散灯带。不要给普通通知触发红灯，否则用户会失去优先级直觉。”",
    transcriptEn:
      "\"On pure OLED black, a 500ms linear-deceleration decay mirrors physical diffused LEDs. Never fire the red LED on routine pings or priority instinct breaks.\"",
    markers: ["00:18", "00:52"],
    bars: [28, 42, 66, 84, 54, 72, 90, 48, 36, 60, 78, 88, 52, 40, 62, 74, 46, 30, 56, 68, 44, 34],
  },
  {
    id: "cap-02",
    tag: "voice",
    pinned: false,
    timestamp: "YESTERDAY // 21:15",
    durationSec: 46,
    titleZh: "耳机 8 段参数均衡器试听速记",
    titleEn: "Acoustic Buds 8-Band EQ Session",
    summaryZh:
      "32Hz 与 64Hz 各推 +2dB 后鼓点更紧实，保持 2kHz 人声段透明无齿音。",
    summaryEn:
      "+2dB shelf at 32Hz and 64Hz tightens kick transients while keeping 2kHz vocal clarity dry and sibilance-free.",
    transcriptZh:
      "“通透模式下的麦克风底噪已经压到几乎不可闻，切回降噪档位时增加一个 120ms 的轻触震动反馈。”",
    transcriptEn:
      "\"Transparency mic noise floor is near-inaudible now. Add a crisp 120ms micro-haptic tick when cycling back to Adaptive ANC.\"",
    markers: ["00:14"],
    bars: [22, 34, 48, 70, 82, 64, 52, 44, 76, 86, 60, 46, 38, 58, 72, 64, 40, 28, 44, 52, 36, 24],
  },
  {
    id: "cap-03",
    tag: "essential",
    pinned: true,
    timestamp: "NOV 20 // 14:08",
    durationSec: 112,
    titleZh: "工业设计评审：48px 触控热区基线",
    titleEn: "Hardware Review: 48px Tactile Grid",
    summaryZh:
      "快捷开关网格与 PIN 密码键盘统一采用 48px 最小圆形按键，禁用悬停阴影浮起。",
    summaryEn:
      "Standardized quick toggles and PIN keypads on 48px circular targets; eliminated all soft hover elevation shadows.",
    transcriptZh:
      "“界面应该像桌面上的合成器面板一样稳固：按下时微缩 4%，松开即落位，不做多余回弹。”",
    transcriptEn:
      "\"The UI should feel planted like a tabletop hardware synth: press compresses 4%, release snaps home with zero rubber-band bounce.\"",
    markers: ["00:24", "01:10", "01:42"],
    bars: [30, 50, 74, 62, 44, 80, 92, 70, 54, 46, 68, 84, 76, 58, 42, 66, 78, 50, 38, 60, 48, 32],
  },
];

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function NothingOsContentOrChat({
  locale = "zh",
}: {
  locale?: Locale;
} = {}) {
  const isZh = locale === "zh";

  // Live Recording Deck state
  const [isRecording, setIsRecording] = React.useState(true);
  const [elapsedSec, setElapsedSec] = React.useState(19);
  const [liveMarkers, setLiveMarkers] = React.useState<string[]>(["00:12"]);
  const [waveTick, setWaveTick] = React.useState(0);
  const [savedToast, setSavedToast] = React.useState(false);

  // Notes & playback state
  const [notes, setNotes] = React.useState<CaptureNote[]>(INITIAL_NOTES);
  const [filter, setFilter] = React.useState<FilterTab>("all");
  const [expandedId, setExpandedId] = React.useState<string>("cap-01");
  const [playingNoteId, setPlayingNoteId] = React.useState<string | null>(null);
  const [playbackProgress, setPlaybackProgress] = React.useState<Record<string, number>>({
    "cap-01": 0.34,
    "cap-02": 0,
    "cap-03": 0.18,
  });

  // Live waveform + elapsed timer while recording
  React.useEffect(() => {
    if (!isRecording) return;
    const waveInterval = window.setInterval(() => {
      setWaveTick((t) => t + 1);
    }, 150);
    const secInterval = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => {
      window.clearInterval(waveInterval);
      window.clearInterval(secInterval);
    };
  }, [isRecording]);

  // Playback scrubber ticker
  React.useEffect(() => {
    if (!playingNoteId) return;
    const id = window.setInterval(() => {
      setPlaybackProgress((prev) => {
        const cur = prev[playingNoteId] ?? 0;
        const next = cur + 0.04;
        if (next >= 1) {
          setPlayingNoteId(null);
          return { ...prev, [playingNoteId]: 0 };
        }
        return { ...prev, [playingNoteId]: next };
      });
    }, 240);
    return () => window.clearInterval(id);
  }, [playingNoteId]);

  const addMarker = () => {
    const stamp = formatTime(elapsedSec);
    setLiveMarkers((prev) => (prev.includes(stamp) ? prev : [...prev, stamp]));
  };

  const saveRecording = () => {
    const captureDuration = Math.max(8, elapsedSec);
    const id = `cap-${Date.now()}`;
    const newNote: CaptureNote = {
      id,
      tag: "essential",
      pinned: true,
      timestamp: isZh ? "刚刚 // 实时捕获" : "JUST NOW // LIVE",
      durationSec: captureDuration,
      titleZh: `Essential 语音备忘 #${notes.length + 1}`,
      titleEn: `Essential Voice Memo #${notes.length + 1}`,
      summaryZh: `已记录 ${formatTime(captureDuration)} 语音音频，包含 ${liveMarkers.length} 个时间标记点并自动完成降噪转写。`,
      summaryEn: `Captured ${formatTime(captureDuration)} audio clip with ${liveMarkers.length} timestamp markers and automatic clean-room transcription.`,
      transcriptZh:
        "“这是一条实时录制的 Essential 硬件语音笔记，可直接点击下方波形进度条定位每个标记瞬间。”",
      transcriptEn:
        "\"Freshly captured Essential hardware voice memo. Tap any bar along the waveform scrubber below to seek directly to a marked moment.\"",
      markers: liveMarkers.length > 0 ? liveMarkers : ["00:04"],
      bars: Array.from({ length: 22 }, (_, idx) => 26 + ((idx * 23 + captureDuration * 7) % 68)),
    };
    setNotes((prev) => [newNote, ...prev]);
    setExpandedId(id);
    setIsRecording(false);
    setElapsedSec(0);
    setLiveMarkers([]);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const togglePin = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  const filteredNotes = notes.filter((n) => {
    if (filter === "all") return true;
    if (filter === "pinned") return n.pinned;
    return n.tag === filter;
  });

  // 32 live recording deck bars
  const deckBars = Array.from({ length: 32 }, (_, idx) => {
    if (!isRecording) return 14 + ((idx * 13) % 24);
    const wave =
      Math.sin((idx + waveTick * 0.8) * 0.65) * 32 +
      Math.cos((idx * 1.4 - waveTick) * 0.45) * 24 +
      48;
    return Math.max(12, Math.min(98, Math.round(wave)));
  });

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-5 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <NothingDotMark className="h-6 w-6" />
            <div>
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[10px] tracking-[0.14em] uppercase"
              >
                ESSENTIAL RECORDER // 48KHZ PCM
              </div>
              <h1 className="text-lg font-semibold sm:text-xl">
                {isZh ? "极简录音台与 Essential 笔记流" : "Voice Recorder & Essential Capture Stream"}
              </h1>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--nth-surface)",
              borderColor: "var(--nth-border)",
              fontFamily: "var(--nth-font-mono)",
            }}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px]"
          >
            <span
              style={{
                backgroundColor: isRecording
                  ? "var(--nth-signal)"
                  : "var(--nth-ink-muted)",
              }}
              className={`h-2 w-2 rounded-full ${isRecording ? "nth-rec-blink" : ""}`}
            />
            <span>
              {isRecording
                ? isZh
                  ? "REC 采集中"
                  : "LIVE REC"
                : isZh
                  ? "STANDBY 待机"
                  : "STANDBY"}
            </span>
          </div>
        </div>

        {/* Live Interactive Recording Deck */}
        <NothingWidgetTile dotGrid className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                style={{
                  backgroundColor: isRecording
                    ? "var(--nth-signal)"
                    : "var(--nth-surface-elevated)",
                  color: isRecording ? "var(--nth-signal-ink)" : "var(--nth-ink-muted)",
                  fontFamily: "var(--nth-font-mono)",
                }}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase"
              >
                <span
                  style={{
                    backgroundColor: isRecording
                      ? "var(--nth-signal-ink)"
                      : "var(--nth-ink-muted)",
                  }}
                  className={`h-2 w-2 rounded-full ${isRecording ? "nth-rec-blink" : ""}`}
                />
                {isRecording ? "REC" : "PAUSED"}
              </span>
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-secondary)",
                }}
                className="text-xs uppercase"
              >
                {isZh ? "立体声降噪麦克风" : "DUAL-MIC NOISE GATE"}
              </span>
            </div>

            <DotMatrixDisplay
              value={formatTime(elapsedSec)}
              height={32}
              signalChars={isRecording ? ":" : ""}
              dimColon={isRecording && elapsedSec % 2 === 1}
            />
          </div>

          {/* 32-Bar Real-Time Hardware Waveform */}
          <div
            style={{
              backgroundColor: "var(--nth-bg)",
              borderColor: "var(--nth-border-dotted)",
            }}
            className="mt-5 rounded-[20px] border border-dotted px-3 py-5 sm:px-5"
          >
            <div className="flex h-24 items-center justify-between gap-1 sm:gap-1.5">
              {deckBars.map((val, idx) => {
                const isPeak = isRecording && val >= 84;
                return (
                  <div
                    key={idx}
                    style={{
                      height: `${val}%`,
                      backgroundColor: isPeak
                        ? "var(--nth-signal)"
                        : isRecording
                          ? "var(--nth-ink)"
                          : "var(--nth-led-dim)",
                    }}
                    className="nth-eq-bar min-w-[2px] flex-1 rounded-full"
                  />
                );
              })}
            </div>

            {/* Live Timestamped Markers Strip */}
            <div className="nth-dot-divider mt-4 flex flex-wrap items-center justify-between gap-2 pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[10px] tracking-[0.1em] uppercase"
                >
                  {isZh ? "标记点" : "MARKERS"}:
                </span>
                {liveMarkers.length === 0 ? (
                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px]"
                  >
                    {isZh ? "暂无" : "NONE"}
                  </span>
                ) : (
                  liveMarkers.map((m) => (
                    <span
                      key={m}
                      style={{
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                        fontFamily: "var(--nth-font-mono)",
                      }}
                      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px]"
                    >
                      <span
                        style={{ backgroundColor: "var(--nth-signal)" }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      {m}
                    </span>
                  ))
                )}
              </div>

              {savedToast ? (
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink)",
                  }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase"
                >
                  <NothingIcon icon={Check} size="xs" />
                  {isZh ? "已写入笔记流" : "SAVED TO STREAM"}
                </span>
              ) : null}
            </div>
          </div>

          {/* Hardware Deck Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <NothingButton
                variant={isRecording ? "signal" : "solid"}
                size="lg"
                onClick={() => setIsRecording((r) => !r)}
              >
                <NothingIcon icon={isRecording ? Pause : Mic} size="sm" />
                <span>
                  {isRecording
                    ? isZh
                      ? "暂停录制"
                      : "PAUSE REC"
                    : isZh
                      ? "继续录制"
                      : "RESUME REC"}
                </span>
              </NothingButton>

              <NothingButton variant="outline" shape="key" size="lg" onClick={addMarker}>
                <NothingIcon icon={Flag} size="sm" />
                <span>{isZh ? "打标记" : "MARKER"}</span>
              </NothingButton>
            </div>

            <NothingButton variant="outline" size="lg" onClick={saveRecording}>
              <NothingIcon icon={elapsedSec > 0 ? Square : Plus} size="xs" />
              <span>{isZh ? "保存为 Essential 笔记" : "SAVE CAPTURE"}</span>
            </NothingButton>
          </div>
        </NothingWidgetTile>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <NothingSegmentedControl
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: isZh ? "全部" : "ALL" },
              { value: "voice", label: isZh ? "语音" : "VOICE" },
              { value: "essential", label: "ESSENTIAL" },
              { value: "pinned", label: isZh ? "置顶" : "PINNED" },
            ]}
          />
          <span
            style={{
              fontFamily: "var(--nth-font-mono)",
              color: "var(--nth-ink-muted)",
            }}
            className="text-[11px] uppercase tabular-nums"
          >
            {filteredNotes.length} {isZh ? "条语音记录" : "CAPTURES"}
          </span>
        </div>

        {/* Essential Note Stream */}
        <div className="space-y-3.5">
          {filteredNotes.map((note) => {
            const isPlaying = playingNoteId === note.id;
            const progress = playbackProgress[note.id] ?? 0;
            const isExpanded = expandedId === note.id;
            const playedSec = Math.round(note.durationSec * progress);

            return (
              <NothingWidgetTile key={note.id} className="nth-reveal p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          backgroundColor: "var(--nth-surface-elevated)",
                          borderColor: "var(--nth-border)",
                          color: "var(--nth-ink-secondary)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] uppercase"
                      >
                        <span
                          style={{
                            backgroundColor:
                              note.tag === "essential"
                                ? "var(--nth-signal)"
                                : "var(--nth-ink-muted)",
                          }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        {note.tag}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          color: "var(--nth-ink-muted)",
                        }}
                        className="text-[10px] uppercase tabular-nums"
                      >
                        {note.timestamp}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold">
                      {isZh ? note.titleZh : note.titleEn}
                    </h2>
                    <p
                      style={{ color: "var(--nth-ink-secondary)" }}
                      className="text-sm leading-relaxed"
                    >
                      {isZh ? note.summaryZh : note.summaryEn}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => togglePin(note.id)}
                      aria-label={isZh ? "置顶或取消置顶" : "Toggle pin"}
                      style={{
                        backgroundColor: note.pinned
                          ? "var(--nth-invert-bg)"
                          : "var(--nth-surface-elevated)",
                        color: note.pinned ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                        borderColor: "var(--nth-border)",
                      }}
                      className="nth-snap flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border"
                    >
                      <NothingIcon icon={Pin} size="sm" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((cur) => (cur === note.id ? "" : note.id))
                      }
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                        color: "var(--nth-ink)",
                      }}
                      className="nth-snap h-10 cursor-pointer rounded-full border px-3.5 text-[11px] font-medium uppercase"
                    >
                      {isExpanded
                        ? isZh
                          ? "收起转写"
                          : "HIDE TEXT"
                        : isZh
                          ? "查看转写"
                          : "TRANSCRIPT"}
                    </button>
                  </div>
                </div>

                {/* Interactive Audio Playback Scrubber */}
                <div
                  style={{
                    backgroundColor: "var(--nth-bg)",
                    borderColor: "var(--nth-border)",
                  }}
                  className="mt-4 flex items-center gap-3 rounded-[16px] border p-3"
                >
                  <button
                    type="button"
                    aria-label={isPlaying ? (isZh ? "暂停播放" : "Pause audio") : isZh ? "播放音频" : "Play audio"}
                    onClick={() =>
                      setPlayingNoteId((cur) => (cur === note.id ? null : note.id))
                    }
                    style={{
                      backgroundColor: isPlaying
                        ? "var(--nth-signal)"
                        : "var(--nth-invert-bg)",
                      color: isPlaying
                        ? "var(--nth-signal-ink)"
                        : "var(--nth-invert-ink)",
                    }}
                    className="nth-snap flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <NothingIcon icon={isPlaying ? Pause : Play} size="sm" />
                  </button>

                  {/* Clickable Waveform Scrubber Bars */}
                  <div className="flex h-9 min-w-0 flex-1 items-center gap-1">
                    {note.bars.map((h, idx) => {
                      const ratio = (idx + 1) / note.bars.length;
                      const played = ratio <= progress;
                      return (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Seek ${Math.round(ratio * 100)}%`}
                          onClick={() =>
                            setPlaybackProgress((prev) => ({
                              ...prev,
                              [note.id]: ratio,
                            }))
                          }
                          className="flex h-full flex-1 cursor-pointer items-center justify-center"
                        >
                          <span
                            style={{
                              height: `${h}%`,
                              backgroundColor: played
                                ? isPlaying
                                  ? "var(--nth-signal)"
                                  : "var(--nth-ink)"
                                : "var(--nth-led-dim)",
                            }}
                            className="block w-full max-w-[5px] rounded-full transition-colors duration-150"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-secondary)",
                    }}
                    className="shrink-0 text-[11px] tabular-nums"
                  >
                    {formatTime(playedSec)} / {formatTime(note.durationSec)}
                  </span>
                </div>

                {/* Expandable Verbatim Voice-to-Text Drawer */}
                {isExpanded ? (
                  <div className="nth-dot-divider mt-4 space-y-3 pt-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          color: "var(--nth-ink-muted)",
                        }}
                        className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.12em] uppercase"
                      >
                        <NothingIcon icon={FileAudio} size="xs" />
                        {isZh ? "本地语音转写全文" : "ON-DEVICE VERBATIM TRANSCRIPT"}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {note.markers.map((m) => (
                          <span
                            key={m}
                            style={{
                              fontFamily: "var(--nth-font-mono)",
                              backgroundColor: "var(--nth-surface-elevated)",
                              color: "var(--nth-ink-secondary)",
                            }}
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px]"
                          >
                            <NothingIcon icon={Bookmark} size="xs" />
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p
                      style={{
                        color: "var(--nth-ink-body)",
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                      }}
                      className="rounded-[14px] border p-3.5 text-sm leading-relaxed"
                    >
                      {isZh ? note.transcriptZh : note.transcriptEn}
                    </p>
                  </div>
                ) : null}
              </NothingWidgetTile>
            );
          })}
        </div>

        {/* Footer Technical Footnote */}
        <div
          style={{
            fontFamily: "var(--nth-font-mono)",
            color: "var(--nth-ink-muted)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] uppercase"
        >
          <span className="inline-flex items-center gap-1.5">
            <NothingIcon icon={Volume2} size="xs" />
            {isZh ? "离线本地加密存储 · 零云端上传" : "LOCAL ENCRYPTED STORAGE · ZERO CLOUD"}
          </span>
          <span>PCM 24-BIT</span>
        </div>
      </div>
    </div>
  );
}
