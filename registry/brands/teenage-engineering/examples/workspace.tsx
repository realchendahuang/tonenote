import { Disc3, Layers, Play, RotateCcw, Sliders, Square } from "lucide-react";
import * as React from "react";
import {
  KlangverkMark,
  TgeBadge,
  TgeButton,
  TgeEncoderKnob,
  TgeOledScreen,
  TgePanel,
  type TgeTone,
} from "../primitives";

interface TrackDef {
  id: string;
  code: string;
  nameZh: string;
  nameEn: string;
  tone: TgeTone;
  oledColor: string;
  midiCh: string;
  engine: string;
  initialSteps: number[];
}

const TRACKS: TrackDef[] = [
  {
    id: "kick",
    code: "TRK-1",
    nameZh: "脉冲底鼓 Kick",
    nameEn: "Pulse Kick",
    tone: "signal",
    oledColor: "var(--tge-oled-orange)",
    midiCh: "CH 01 · C2",
    engine: "DRUM / ANALOG",
    initialSteps: [0, 4, 8, 12],
  },
  {
    id: "snare",
    code: "TRK-2",
    nameZh: "机械军鼓 Snare",
    nameEn: "Machined Snare",
    tone: "cobalt",
    oledColor: "var(--tge-oled-cobalt)",
    midiCh: "CH 02 · D2",
    engine: "DRUM / NOISE",
    initialSteps: [4, 12, 14],
  },
  {
    id: "hat",
    code: "TRK-3",
    nameZh: "金属踩镲 HiHat",
    nameEn: "Metallic HiHat",
    tone: "ochre",
    oledColor: "var(--tge-oled-ochre)",
    midiCh: "CH 03 · F#2",
    engine: "FM / METALLIC",
    initialSteps: [2, 6, 10, 14, 15],
  },
  {
    id: "chord",
    code: "TRK-4",
    nameZh: "复音和弦 Chord",
    nameEn: "Cluster Chord",
    tone: "mint",
    oledColor: "var(--tge-oled-mint)",
    midiCh: "CH 04 · POLY",
    engine: "SYNTH / CLUSTER",
    initialSteps: [0, 3, 7, 11],
  },
];

const TAPE_REELS = [
  { id: "studio", labelZh: "4-TRK 演播室磁带", labelEn: "Studio 4-Track", speed: "124.0 BPM" },
  { id: "vintage", labelZh: "复古四轨盘带", labelEn: "Vintage Reel", speed: "118.5 BPM" },
  { id: "porta", labelZh: "便携卡带模式", labelEn: "Porta Cassette", speed: "96.0 BPM" },
];

export default function TeenageEngineeringWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tapeMode, setTapeMode] = React.useState("studio");
  const [playing, setPlaying] = React.useState(true);
  const [activeStep, setActiveStep] = React.useState(4);
  const [steps, setSteps] = React.useState<Record<string, boolean[]>>(() => {
    const map: Record<string, boolean[]> = {};
    for (const trk of TRACKS) {
      map[trk.id] = Array.from({ length: 16 }, (_, idx) => trk.initialSteps.includes(idx));
    }
    return map;
  });

  const [cutoff, setCutoff] = React.useState(70);
  const [resonance, setResonance] = React.useState(45);
  const [drive, setDrive] = React.useState(35);
  const [lfo, setLfo] = React.useState(60);

  const toggleStep = (trackId: string, stepIdx: number) => {
    setSteps((prev) => {
      const nextRow = [...prev[trackId]];
      nextRow[stepIdx] = !nextRow[stepIdx];
      return { ...prev, [trackId]: nextRow };
    });
    setActiveStep(stepIdx);
  };

  const resetPattern = () => {
    const map: Record<string, boolean[]> = {};
    for (const trk of TRACKS) {
      map[trk.id] = Array.from({ length: 16 }, (_, idx) => trk.initialSteps.includes(idx));
    }
    setSteps(map);
    setActiveStep(0);
  };

  const activeTotal: number = Object.values(steps).reduce(
    (sum: number, row: boolean[]) => sum + row.filter(Boolean).length,
    0
  );
  const currentReel = TAPE_REELS.find((r) => r.id === tapeMode) ?? TAPE_REELS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--tge-bg)",
        color: "var(--tge-ink)",
        fontFamily: "var(--tge-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--tge-surface)",
          borderColor: "var(--tge-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KlangverkMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="tge-silk text-[var(--tge-ink-muted)]">
                KV-1 FIELD · 16-STEP POLY SEQUENCER
              </div>
              <h1
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="truncate text-base font-bold text-[var(--tge-ink)] sm:text-lg"
              >
                {isZh ? "OLED 步进音序器与四色编码器工作台" : "OLED Step Sequencer & Encoder Deck"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TgeBadge tone={playing ? "signal" : "neutral"} dot pulse={playing} mono>
              {playing ? `RUN · ${currentReel.speed}` : "STOPPED"}
            </TgeBadge>
            <TgeButton variant="primary" size="sm" onClick={() => setPlaying((p) => !p)}>
              {playing ? <Square size={12} /> : <Play size={12} />}
              <span>{playing ? (isZh ? "停止" : "Stop") : isZh ? "播放" : "Play"}</span>
            </TgeButton>
            <TgeButton variant="outline" size="sm" onClick={resetPattern}>
              <RotateCcw size={12} />
              <span>{isZh ? "重置乐句" : "Reset"}</span>
            </TgeButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Top Deck: Live OLED Playhead Oscilloscope + Tape Reel Selector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <TgeOledScreen
              leftLabel={`SEQ · STEP ${String(activeStep + 1).padStart(2, "0")} / 16 · ${activeTotal} TRIGS`}
              rightLabel={`${currentReel.speed} · 4/4`}
            >
              <div className="space-y-3">
                {/* OLED 4-Track Visual Timeline */}
                <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                  {Array.from({ length: 16 }, (_step, idx) => {
                    const isHead = idx === activeStep;
                    const hits = TRACKS.filter((t) => steps[t.id]?.[idx]).length;
                    return (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Select playhead step ${idx + 1}`}
                        onClick={() => setActiveStep(idx)}
                        style={{
                          backgroundColor: isHead
                            ? "var(--tge-oled-orange)"
                            : "var(--tge-oled-grid)",
                          color: isHead ? "var(--tge-oled)" : "var(--tge-oled-muted)",
                          borderRadius: "var(--tge-radius-xs)",
                        }}
                        className="tge-ctrl tge-focus flex h-12 cursor-pointer flex-col items-center justify-between p-1 font-mono text-[9px] font-bold"
                      >
                        <span className="tge-tabular">{String(idx + 1).padStart(2, "0")}</span>
                        <span className="flex gap-0.5">
                          {Array.from({ length: hits }, (_dot, dotIdx) => (
                            <span
                              key={dotIdx}
                              style={{
                                backgroundColor: isHead
                                  ? "var(--tge-oled)"
                                  : "var(--tge-oled-cobalt)",
                              }}
                              className="h-1 w-1 rounded-full"
                            />
                          ))}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* OLED Parameter Strip */}
                <div
                  style={{ borderColor: "var(--tge-oled-grid)" }}
                  className="grid grid-cols-2 gap-2 border-t pt-2.5 font-mono text-[11px] sm:grid-cols-4"
                >
                  <div className="tge-tabular" style={{ color: "var(--tge-oled-orange)" }}>
                    CUTOFF {(cutoff * 42).toFixed(0)} Hz
                  </div>
                  <div className="tge-tabular" style={{ color: "var(--tge-oled-cobalt)" }}>
                    RES {resonance}%
                  </div>
                  <div className="tge-tabular" style={{ color: "var(--tge-oled-ochre)" }}>
                    DRIVE +{(drive * 0.12).toFixed(1)} dB
                  </div>
                  <div className="tge-tabular" style={{ color: "var(--tge-oled-mint)" }}>
                    LFO {(lfo * 0.15).toFixed(1)} Hz
                  </div>
                </div>
              </div>
            </TgeOledScreen>
          </div>

          <TgePanel
            className="lg:col-span-4"
            silkLabel="TAPE MEDIUM · 4-TRACK"
            header={
              <span className="inline-flex items-center gap-2">
                <Disc3 size={14} style={{ color: "var(--tge-primary-ink)" }} />
                <span>{isZh ? "虚拟磁带介质" : "Virtual Tape Reel"}</span>
              </span>
            }
          >
            <div className="space-y-2">
              {TAPE_REELS.map((reel) => {
                const active = reel.id === tapeMode;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setTapeMode(reel.id)}
                    style={{
                      backgroundColor: active ? "var(--tge-primary-soft)" : "var(--tge-elevated)",
                      borderColor: active ? "var(--tge-primary-border)" : "var(--tge-hairline)",
                      borderRadius: "var(--tge-radius-sm)",
                    }}
                    className="tge-ctrl tge-focus flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left"
                  >
                    <span
                      style={{
                        color: active ? "var(--tge-primary-ink)" : "var(--tge-ink)",
                      }}
                      className="text-xs font-semibold"
                    >
                      {isZh ? reel.labelZh : reel.labelEn}
                    </span>
                    <span
                      style={{ fontFamily: "var(--tge-font-mono)" }}
                      className="tge-tabular text-[11px] font-medium text-[var(--tge-ink-muted)]"
                    >
                      {reel.speed}
                    </span>
                  </button>
                );
              })}
            </div>
          </TgePanel>
        </div>

        {/* Interactive 16-Step × 4-Track Polyrhythmic Grid */}
        <TgePanel
          silkLabel="SEQUENCER MATRIX · CLICK PADS TO ARM STEPS"
          header={
            <span className="inline-flex items-center gap-2">
              <Layers size={14} style={{ color: "var(--tge-cobalt-ink)" }} />
              <span>{isZh ? "16 步复节奏音序矩阵" : "16-Step Polyrhythmic Matrix"}</span>
            </span>
          }
          extra={
            <TgeBadge tone="signal" mono>
              {activeTotal} {isZh ? "激活步" : "ACTIVE"}
            </TgeBadge>
          }
        >
          <div className="overflow-x-auto">
            <div className="min-w-[600px] space-y-2">
              {TRACKS.map((trk) => (
                <div key={trk.id} className="flex items-center gap-2">
                  <div className="w-32 shrink-0">
                    <div className="tge-silk text-[var(--tge-ink-muted)]">{trk.code}</div>
                    <div className="truncate text-xs font-semibold text-[var(--tge-ink)]">
                      {isZh ? trk.nameZh : trk.nameEn}
                    </div>
                  </div>
                  <div className="grid flex-1 grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                    {steps[trk.id].map((armed, stepIdx) => {
                      const isBeat = stepIdx % 4 === 0;
                      const isPlayhead = stepIdx === activeStep;
                      return (
                        <button
                          key={stepIdx}
                          type="button"
                          aria-pressed={armed}
                          aria-label={`${trk.code} step ${stepIdx + 1}`}
                          onClick={() => toggleStep(trk.id, stepIdx)}
                          style={{
                            backgroundColor: armed
                              ? "var(--tge-primary)"
                              : isBeat
                                ? "var(--tge-elevated)"
                                : "var(--tge-recessed)",
                            color: armed ? "var(--tge-on-primary)" : "var(--tge-ink-muted)",
                            borderColor: isPlayhead
                              ? "var(--tge-border-focus)"
                              : armed
                                ? "var(--tge-primary)"
                                : "var(--tge-line)",
                            borderRadius: "var(--tge-radius-xs)",
                            fontFamily: "var(--tge-font-mono)",
                          }}
                          className="tge-ctrl tge-focus tge-tabular flex h-8 cursor-pointer items-center justify-center border text-[10px] font-bold"
                        >
                          {stepIdx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TgePanel>

        {/* Four Color-Coded Rotary Encoders */}
        <TgePanel
          silkLabel="QUAD ENCODER BANK · REAL-TIME MODULATION"
          header={
            <span className="inline-flex items-center gap-2">
              <Sliders size={14} style={{ color: "var(--tge-ochre-ink)" }} />
              <span>{isZh ? "四通道编码器参数组" : "Four-Channel Encoder Bank"}</span>
            </span>
          }
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <TgeEncoderKnob
              channel="signal"
              code="ENC-A"
              label={isZh ? "低通截止" : "LPF Cutoff"}
              value={cutoff}
              onChange={setCutoff}
            />
            <TgeEncoderKnob
              channel="cobalt"
              code="ENC-B"
              label={isZh ? "滤波谐振" : "Resonance"}
              value={resonance}
              onChange={setResonance}
            />
            <TgeEncoderKnob
              channel="ochre"
              code="ENC-C"
              label={isZh ? "磁带饱和" : "Tape Drive"}
              value={drive}
              onChange={setDrive}
            />
            <TgeEncoderKnob
              channel="mint"
              code="ENC-D"
              label={isZh ? "LFO 速率" : "LFO Rate"}
              value={lfo}
              onChange={setLfo}
            />
          </div>
        </TgePanel>

        {/* Scrollable MIDI & Track Routing Ledger Table */}
        <TgePanel
          silkLabel="MIDI & AUDIO ROUTING TABLE"
          header={isZh ? "轨道引擎与 MIDI 跳线表" : "Track Engine & MIDI Patch Ledger"}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--tge-recessed)",
                    borderColor: "var(--tge-hairline)",
                  }}
                  className="border-b"
                >
                  <th className="tge-silk px-3 py-2 text-[var(--tge-ink-muted)]">
                    {isZh ? "轨道" : "TRACK"}
                  </th>
                  <th className="tge-silk px-3 py-2 text-[var(--tge-ink-muted)]">
                    {isZh ? "合成引擎" : "ENGINE"}
                  </th>
                  <th className="tge-silk px-3 py-2 text-[var(--tge-ink-muted)]">MIDI</th>
                  <th className="tge-silk px-3 py-2 text-[var(--tge-ink-muted)]">
                    {isZh ? "激活步数" : "TRIGS"}
                  </th>
                  <th className="tge-silk px-3 py-2 text-[var(--tge-ink-muted)]">
                    {isZh ? "通道色码" : "CHANNEL"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tge-hairline)]">
                {TRACKS.map((trk) => {
                  const count = steps[trk.id].filter(Boolean).length;
                  return (
                    <tr key={trk.id}>
                      <td className="px-3 py-2.5 font-semibold text-[var(--tge-ink)]">
                        {trk.code} · {isZh ? trk.nameZh : trk.nameEn}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tge-font-mono)" }}
                        className="px-3 py-2.5 text-[var(--tge-ink-secondary)]"
                      >
                        {trk.engine}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tge-font-mono)" }}
                        className="tge-tabular px-3 py-2.5 text-[var(--tge-ink-muted)]"
                      >
                        {trk.midiCh}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tge-font-mono)" }}
                        className="tge-tabular px-3 py-2.5 font-bold text-[var(--tge-ink)]"
                      >
                        {count} / 16
                      </td>
                      <td className="px-3 py-2.5">
                        <TgeBadge tone={trk.tone} dot mono>
                          {trk.tone.toUpperCase()}
                        </TgeBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </TgePanel>
      </main>
    </div>
  );
}
