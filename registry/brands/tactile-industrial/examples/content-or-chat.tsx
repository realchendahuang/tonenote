import * as React from "react";
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Mic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import {
  IndChassisMark,
  IndIcon,
  IndKeycap,
  IndLcdScreen,
  IndLedPip,
  IndRotaryDial,
  IndSilkLabel,
  IndSpeakerGrille,
} from "../primitives";

type Locale = "zh" | "en";
type CalloutId = "A" | "B" | "C" | "D";

interface TakeItem {
  id: string;
  code: string;
  titleZh: string;
  titleEn: string;
  duration: string;
  sampleRate: string;
  bars: number[];
}

const TAKES: TakeItem[] = [
  {
    id: "t1",
    code: "TAKE-01",
    titleZh: "消声室铝壳声学采录",
    titleEn: "Anechoic Chassis Mic Test",
    duration: "01:42",
    sampleRate: "96kHz / 24-bit",
    bars: [26, 44, 62, 52, 78, 84, 68, 42, 36, 58, 74, 88, 64, 48, 30, 52],
  },
  {
    id: "t2",
    code: "TAKE-02",
    titleZh: "四轨模拟磁带底噪校准",
    titleEn: "4-Track Analog Tape Floor",
    duration: "02:18",
    sampleRate: "48kHz / 24-bit",
    bars: [34, 38, 42, 46, 52, 48, 44, 50, 56, 48, 42, 40, 46, 54, 42, 36],
  },
  {
    id: "t3",
    code: "TAKE-03",
    titleZh: "外景环境语音备忘",
    titleEn: "Field Ambient Voice Memo",
    duration: "00:54",
    sampleRate: "48kHz / 16-bit",
    bars: [18, 66, 82, 46, 22, 74, 90, 58, 28, 62, 78, 40, 20, 54, 70, 32],
  },
];

const CALLOUTS: Record<
  CalloutId,
  {
    code: string;
    titleZh: string;
    titleEn: string;
    specZh: string;
    specEn: string;
    metric: string;
  }
> = {
  A: {
    code: "REF [A]",
    titleZh: "CNC 冲孔扬声器阵列",
    titleEn: "CNC Perforated Speaker Array",
    specZh: "直径 1.35mm 等距冲孔矩阵，内置 2W 监听微单元，用于外景无耳机快速核听。",
    specEn: "1.35mm precision pitch perforation grid housing a 2W reference monitor driver for headphone-free field checks.",
    metric: "1.35MM PITCH · 2W MONO",
  },
  B: {
    code: "REF [B]",
    titleZh: "内嵌低反光 LCD 玻璃窗",
    titleEn: "Recessed Anti-Glare LCD Well",
    specZh: "下沉 1.8mm 防刮光学窗，高对比暖骨绿背光字符确保室外强光与暗室双向清晰读数。",
    specEn: "1.8mm recessed anti-glare glass well with high-contrast bone-green matrix typography for daylight and darkroom clarity.",
    metric: "1.8MM INSET · 128×64 PX",
  },
  C: {
    code: "REF [C]",
    titleZh: "24 档机械棘轮编码器",
    titleEn: "24-Detent Knurled Encoder",
    specZh: "阳极铝滚花帽搭配明确机械棘轮手感，单手盲操即可精确微调输入增益与高通截止。",
    specEn: "Knurled anodized cap with positive tactile detents enabling eyes-free input trim and HPF sweeps.",
    metric: "24 DETENTS · ±0.5 dB",
  },
  D: {
    code: "REF [D]",
    titleZh: "博朗信号橙主控键帽",
    titleEn: "Signal Orange Master Keycap",
    specZh: "严格遵循功能色规范，仅主录制与电源确认键使用 #FF4F00 信号橙并配 2mm 实测键程。",
    specEn: "Strictly functional #FF4F00 Signal Orange molding reserved solely for primary record/confirm with 2.0mm switch travel.",
    metric: "#FF4F00 · 2.0MM TRAVEL",
  },
};

const COPY = {
  zh: {
    docCode: "DOC-014 · OPERATING MANUAL · REV 4.2",
    title: "外景录音机与工程技术手册",
    subtitle: "TN-01 便携硬件使用指南、机箱结构标注与声学校准参数",
    deckTitle: "FIELD RECORDER · 实时采录回放带仓",
    play: "播放",
    pause: "暂停",
    mark: "打点 MARK",
    markedToast: "已插入时间码标记",
    trimLabel: "监听电平",
    schematicTitle: "§01 机箱功能分区标注图（点击 [A]–[D] 查验参数）",
    sec2Title: "§02 信号链路与机械容差规范",
    sec2Body:
      "TN-01 采用全平衡双单声道前端放大电路，所有高频操作键位均以 10px 等宽丝印标注于喷砂阳极铝面板之上。为避免在昏暗外景误触，功能区仅在激活时点亮对应微凹橄榄绿或信号橙 LED。",
    cautionTitle: "警告 · +48V 幻象供电操作红线",
    cautionBody:
      "在插入或拔出 XLR 平衡麦克风前，请务必将侧边实体翘板开关拨至 [O] 断开位置并等待红色/橙色 LED 完全熄灭，防止瞬态脉冲损伤振膜。",
    specHead: ["参数项", "标准值", "容差 / 备注"],
    specRows: [
      ["底盘材质", "6061-T6 喷砂铝", "阳极氧化 18µm"],
      ["动态范围", "114 dB (A-Weighted)", "24-bit / 96 kHz"],
      ["按键寿命", "50,000,000 次", "2.0mm 线性微动"],
      ["工作温度", "-10°C 至 +55°C", "无风扇被动散热"],
    ],
  },
  en: {
    docCode: "DOC-014 · OPERATING MANUAL · REV 4.2",
    title: "Field Recorder & Technical Manual",
    subtitle: "TN-01 portable hardware handbook, annotated schematic callouts, and acoustic calibration specs",
    deckTitle: "FIELD RECORDER · LIVE TAKE PLAYBACK DECK",
    play: "PLAY",
    pause: "PAUSE",
    mark: "MARK",
    markedToast: "Timecode cue logged",
    trimLabel: "MON TRIM",
    schematicTitle: "§01 Annotated Chassis Schematic (Click [A]–[D] to Inspect)",
    sec2Title: "§02 Signal Path & Mechanical Tolerance",
    sec2Body:
      "TN-01 runs a balanced dual-mono preamp stage with every high-frequency control silk-screened in 10px uppercase monospace directly onto bead-blasted aluminum. Recessed olive and signal-orange LEDs illuminate only when circuits are armed.",
    cautionTitle: "CAUTION · +48V PHANTOM POWER PROTOCOL",
    cautionBody:
      "Always throw the physical side rocker switch to [O] OFF and verify the amber/orange rail LED is dark before connecting or disconnecting balanced XLR condensers to prevent transient capsule spikes.",
    specHead: ["PARAMETER", "NOMINAL VALUE", "TOLERANCE / NOTE"],
    specRows: [
      ["CHASSIS", "6061-T6 Bead-Blasted Al", "18µm Anodized"],
      ["DYNAMIC RANGE", "114 dB (A-Weighted)", "24-bit / 96 kHz"],
      ["SWITCH LIFE", "50,000,000 Cycles", "2.0mm Micro-Switch"],
      ["THERMAL", "-10°C to +55°C", "Fanless Passive"],
    ],
  },
};

export default function TactileIndustrialManualExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [takeIdx, setTakeIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [cursor, setCursor] = React.useState(5);
  const [trim, setTrim] = React.useState(70);
  const [marks, setMarks] = React.useState<number[]>([4, 11]);
  const [activeCallout, setActiveCallout] = React.useState<CalloutId>("B");

  const currentTake = TAKES[takeIdx]!;

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setCursor((c) => (c + 1) % currentTake.bars.length);
    }, 320);
    return () => window.clearInterval(id);
  }, [playing, currentTake.bars.length]);

  const callout = CALLOUTS[activeCallout];

  const toggleMark = () => {
    setMarks((prev) =>
      prev.includes(cursor) ? prev.filter((m) => m !== cursor) : [...prev, cursor]
    );
  };

  return (
    <div className="ind-chassis min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Manual Titleplate */}
        <header className="ind-panel flex flex-wrap items-center justify-between gap-3 rounded-[9px] p-4 sm:p-5">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <IndChassisMark className="h-5 w-5 shrink-0 text-[var(--ind-ink)]" />
              <IndSilkLabel>{t.docCode}</IndSilkLabel>
            </div>
            <h1
              style={{ fontFamily: "var(--ind-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] text-[var(--ind-ink)] sm:text-2xl"
            >
              {t.title}
            </h1>
            <p className="text-xs text-[var(--ind-ink-secondary)] sm:text-sm">
              {t.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <IndIcon icon={BookOpen} size="md" className="text-[var(--ind-ink-muted)]" />
            <IndSpeakerGrille className="h-7 w-16" />
          </div>
        </header>

        {/* Field Recorder Live Playback Strip */}
        <section className="ind-panel rounded-[9px] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ind-seam)] pb-2.5">
            <div className="flex items-center gap-2">
              <IndIcon icon={Mic} size="xs" className="text-[var(--ind-orange-ink)]" />
              <IndSilkLabel>{t.deckTitle}</IndSilkLabel>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TAKES.map((item, idx) => (
                <IndKeycap
                  key={item.id}
                  size="sm"
                  variant={idx === takeIdx ? "charcoal" : "bone"}
                  pressed={idx === takeIdx}
                  onClick={() => {
                    setTakeIdx(idx);
                    setCursor(0);
                  }}
                >
                  {item.code}
                </IndKeycap>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <div className="space-y-3 md:col-span-9">
              <IndLcdScreen
                title={`${currentTake.code} · ${isZh ? currentTake.titleZh : currentTake.titleEn}`}
                status={playing ? "PLAY" : "READY"}
                statusTone={playing ? "olive" : "off"}
              >
                <div className="mb-2 flex items-center justify-between text-[10px] text-[var(--ind-lcd-muted)] tabular-nums">
                  <span>{currentTake.sampleRate}</span>
                  <span>
                    00:{String(cursor * 4).padStart(2, "0")} / {currentTake.duration}
                  </span>
                </div>
                <div className="flex h-14 items-end gap-1 rounded-[4px] bg-[var(--ind-lcd-surface)] px-2 py-2">
                  {currentTake.bars.map((val, i) => {
                    const isMarked = marks.includes(i);
                    const isHead = i === cursor;
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Jump to segment ${i + 1}`}
                        onClick={() => setCursor(i)}
                        style={{
                          height: `${val}%`,
                          backgroundColor: isHead
                            ? "var(--ind-lcd-orange)"
                            : isMarked
                              ? "var(--ind-olive)"
                              : "var(--ind-lcd-ink)",
                          opacity: i <= cursor ? 0.95 : 0.35,
                        }}
                        className="flex-1 cursor-pointer rounded-[1px] transition-all duration-100"
                      />
                    );
                  })}
                </div>
              </IndLcdScreen>

              <div className="flex flex-wrap items-center gap-2">
                <IndKeycap
                  size="sm"
                  variant="orange"
                  led={playing ? "olive" : "off"}
                  pressed={playing}
                  onClick={() => setPlaying((v) => !v)}
                >
                  <IndIcon icon={playing ? Pause : Play} size="xs" />
                  {playing ? t.pause : t.play}
                </IndKeycap>
                <IndKeycap
                  size="sm"
                  variant="bone"
                  onClick={() => setCursor((c) => Math.max(0, c - 1))}
                >
                  <IndIcon icon={SkipBack} size="xs" />
                </IndKeycap>
                <IndKeycap
                  size="sm"
                  variant="bone"
                  onClick={() =>
                    setCursor((c) => (c + 1) % currentTake.bars.length)
                  }
                >
                  <IndIcon icon={SkipForward} size="xs" />
                </IndKeycap>
                <IndKeycap
                  size="sm"
                  variant="charcoal"
                  led={marks.includes(cursor) ? "olive" : "off"}
                  onClick={toggleMark}
                >
                  <IndIcon icon={Bookmark} size="xs" />
                  {t.mark} ({marks.length})
                </IndKeycap>
              </div>
            </div>

            <div className="ind-well flex justify-center rounded-[7px] py-3 md:col-span-3">
              <IndRotaryDial
                label={t.trimLabel}
                value={trim}
                min={0}
                max={100}
                step={10}
                unit="%"
                accent="olive"
                size="sm"
                onChange={setTrim}
              />
            </div>
          </div>
        </section>

        {/* Manual Content Grid: Interactive Annotated Schematic + Engineering Spec */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Interactive Annotated Hardware Diagram */}
          <section className="ind-panel space-y-4 rounded-[9px] p-4 sm:p-5 lg:col-span-6">
            <h2
              style={{ fontFamily: "var(--ind-font-display)" }}
              className="text-base font-bold text-[var(--ind-ink)]"
            >
              {t.schematicTitle}
            </h2>

            {/* Schematic Frame */}
            <div className="ind-well relative rounded-[8px] p-4">
              <div className="grid grid-cols-12 gap-2.5 rounded-[6px] border border-[var(--ind-seam-strong)] bg-[var(--ind-bg-panel)] p-3">
                {/* [A] Speaker Grille */}
                <button
                  type="button"
                  onClick={() => setActiveCallout("A")}
                  style={{
                    borderColor:
                      activeCallout === "A" ? "var(--ind-orange)" : "var(--ind-seam)",
                  }}
                  className="col-span-4 flex flex-col justify-between rounded-[5px] border-2 bg-[var(--ind-bg-well)] p-2 text-left transition-colors"
                >
                  <span className="font-mono text-[10px] font-bold text-[var(--ind-orange-ink)]">
                    [A]
                  </span>
                  <IndSpeakerGrille className="mt-2 h-10 w-full" />
                </button>

                {/* [B] Recessed LCD */}
                <button
                  type="button"
                  onClick={() => setActiveCallout("B")}
                  style={{
                    borderColor:
                      activeCallout === "B" ? "var(--ind-orange)" : "transparent",
                  }}
                  className="ind-lcd col-span-8 flex flex-col justify-between rounded-[5px] border-2 p-2.5 text-left transition-colors"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[var(--ind-lcd-orange)]">[B] LCD</span>
                    <span className="text-[var(--ind-lcd-muted)]">96KHZ</span>
                  </div>
                  <div className="mt-3 font-mono text-xs text-[var(--ind-lcd-ink)] tabular-nums">
                    -12.4 dBFS · MONO
                  </div>
                </button>

                {/* [C] Knurled Encoder */}
                <button
                  type="button"
                  onClick={() => setActiveCallout("C")}
                  style={{
                    borderColor:
                      activeCallout === "C" ? "var(--ind-orange)" : "var(--ind-seam)",
                  }}
                  className="col-span-6 flex items-center justify-between rounded-[5px] border-2 bg-[var(--ind-bg-well)] px-3 py-2.5 transition-colors"
                >
                  <span className="font-mono text-[10px] font-bold text-[var(--ind-orange-ink)]">
                    [C] DIAL
                  </span>
                  <span className="h-7 w-7 rounded-full border border-[var(--ind-seam-strong)] bg-[var(--ind-key-bone)] shadow-sm" />
                </button>

                {/* [D] Signal Orange Master Key */}
                <button
                  type="button"
                  onClick={() => setActiveCallout("D")}
                  style={{
                    borderColor:
                      activeCallout === "D" ? "var(--ind-ink)" : "transparent",
                  }}
                  className="ind-keycap-orange col-span-6 flex items-center justify-between rounded-[5px] border-2 px-3 py-2.5 font-mono text-[10px] font-bold transition-colors"
                >
                  <span>[D] REC</span>
                  <IndLedPip color="olive" size="xs" />
                </button>
              </div>
            </div>

            {/* Callout Readout Inspector */}
            <IndLcdScreen title={callout.code} status={callout.metric} statusTone="olive">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[var(--ind-lcd-ink)]">
                  {isZh ? callout.titleZh : callout.titleEn}
                </div>
                <p className="font-sans text-xs leading-relaxed text-[var(--ind-lcd-muted)]">
                  {isZh ? callout.specZh : callout.specEn}
                </p>
              </div>
            </IndLcdScreen>
          </section>

          {/* Engineering Prose, Warning Ochre Caution & Spec Table */}
          <section className="ind-panel space-y-4 rounded-[9px] p-4 sm:p-5 lg:col-span-6">
            <div className="space-y-2">
              <h2
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="text-base font-bold text-[var(--ind-ink)]"
              >
                {t.sec2Title}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--ind-ink-secondary)] sm:text-[13px]">
                {t.sec2Body}
              </p>
            </div>

            {/* Warning Ochre Caution Box (Rams Functional Color) */}
            <div
              style={{
                backgroundColor: "var(--ind-ochre-tint)",
                borderColor: "var(--ind-ochre)",
              }}
              className="flex items-start gap-2.5 rounded-[6px] border p-3"
            >
              <IndIcon
                icon={AlertTriangle}
                size="sm"
                className="mt-0.5 text-[var(--ind-ochre-ink)]"
              />
              <div className="min-w-0 space-y-1">
                <div className="font-mono text-[11px] font-bold tracking-[0.04em] text-[var(--ind-ochre-ink)] uppercase">
                  {t.cautionTitle}
                </div>
                <p className="text-xs leading-relaxed text-[var(--ind-ink)]">
                  {t.cautionBody}
                </p>
              </div>
            </div>

            {/* Monospace Technical Specification Table */}
            <div className="ind-well overflow-hidden rounded-[7px]">
              <div className="grid grid-cols-3 border-b border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] px-3 py-2 font-mono text-[10px] font-bold text-[var(--ind-ink-silk)] uppercase">
                {t.specHead.map((h) => (
                  <span key={h} className="truncate">
                    {h}
                  </span>
                ))}
              </div>
              <div className="divide-y divide-[var(--ind-seam)]">
                {t.specRows.map((row) => (
                  <div
                    key={row[0]}
                    className="grid grid-cols-3 gap-2 px-3 py-2 text-[11px] tabular-nums"
                  >
                    <span className="truncate font-mono font-semibold text-[var(--ind-ink-secondary)]">
                      {row[0]}
                    </span>
                    <span className="truncate font-mono font-semibold text-[var(--ind-ink)]">
                      {row[1]}
                    </span>
                    <span className="truncate text-[var(--ind-ink-muted)]">{row[2]}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
