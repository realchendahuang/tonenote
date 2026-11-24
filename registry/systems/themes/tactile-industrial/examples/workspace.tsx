import {
  Activity,
  Cpu,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  IndChassisMark,
  IndIcon,
  IndKeycap,
  IndLcdScreen,
  IndLedPip,
  IndRotaryDial,
  IndSilkLabel,
  IndSpeakerGrille,
  IndVuMeter,
} from "../primitives";

type Locale = "zh" | "en";

interface TrackRow {
  id: string;
  code: string;
  labelZh: string;
  labelEn: string;
  gain: number;
  muted: boolean;
  steps: boolean[];
}

const INITIAL_TRACKS: TrackRow[] = [
  {
    id: "kick",
    code: "CH-01",
    labelZh: "底鼓脉冲",
    labelEn: "KICK PULSE",
    gain: 82,
    muted: false,
    steps: [
      true,
      false,
      false,
      false,
      true,
      false,
      false,
      false,
      true,
      false,
      false,
      false,
      true,
      false,
      true,
      false,
    ],
  },
  {
    id: "snare",
    code: "CH-02",
    labelZh: "军鼓噪音",
    labelEn: "SNARE SNAP",
    gain: 68,
    muted: false,
    steps: [
      false,
      false,
      false,
      false,
      true,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      true,
      false,
      false,
      true,
    ],
  },
  {
    id: "bass",
    code: "CH-03",
    labelZh: "模拟贝斯",
    labelEn: "ANALOG SUB",
    gain: 74,
    muted: false,
    steps: [
      true,
      false,
      true,
      false,
      false,
      false,
      true,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      true,
      false,
    ],
  },
  {
    id: "voice",
    code: "CH-04",
    labelZh: "AI 采样",
    labelEn: "AI FORMANT",
    gain: 60,
    muted: false,
    steps: [
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
    ],
  },
];

const COPY = {
  zh: {
    rackTitle: "RACK-04 模块化合成与 AI 参数机架",
    rackSub: "16 步音序矩阵 · 4 通道推子 · 离散棘轮旋钮",
    run: "运行 RUN",
    stop: "暂停 HOLD",
    clear: "清空",
    reset: "恢复预设",
    bpm: "BPM 时钟",
    bankLabel: "参数旋钮组 · BANK A",
    faderLabel: "4 通道模拟推子 · MIXER BUS",
    seqLabel: "16 步实体打击垫音序器 · STEP MATRIX",
    page1: "步进 1–8",
    page2: "步进 9–16",
    mute: "静音",
    live: "通畅",
    lcdTitle: "RACK-04 STEP TELEMETRY",
    stepReadout: "当前步进",
    activeNotes: "已点亮步数",
    aiTemp: "AI 温度",
    oscFreq: "振荡频率",
    filter: "低通滤波",
    feedback: "延迟反馈",
  },
  en: {
    rackTitle: "RACK-04 MODULAR SYNTH & AI PARAMETER RACK",
    rackSub: "16-STEP PAD SEQUENCER · 4-CH FADERS · KNURLED ENCODERS",
    run: "RUN",
    stop: "HOLD",
    clear: "CLEAR",
    reset: "PRESET",
    bpm: "CLOCK BPM",
    bankLabel: "BANK A · PARAMETER ENCODERS",
    faderLabel: "4-CHANNEL MIXER BUS",
    seqLabel: "16-STEP TACTILE PAD SEQUENCER",
    page1: "STEPS 1–8",
    page2: "STEPS 9–16",
    mute: "MUTE",
    live: "LIVE",
    lcdTitle: "RACK-04 STEP TELEMETRY",
    stepReadout: "PLAYHEAD",
    activeNotes: "ARMED PADS",
    aiTemp: "AI TEMP",
    oscFreq: "OSC FREQ",
    filter: "LP FILTER",
    feedback: "FEEDBACK",
  },
};

export default function TactileIndustrialWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [running, setRunning] = React.useState(true);
  const [bpm, setBpm] = React.useState(118);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [page, setPage] = React.useState<0 | 1>(0);
  const [tracks, setTracks] = React.useState<TrackRow[]>(INITIAL_TRACKS);

  const [oscFreq, setOscFreq] = React.useState(60);
  const [filterAmt, setFilterAmt] = React.useState(70);
  const [aiTemp, setAiTemp] = React.useState(40);
  const [feedback, setFeedback] = React.useState(30);

  React.useEffect(() => {
    if (!running) return;
    const intervalMs = Math.max(120, Math.round(60000 / bpm / 2));
    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % 16);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [running, bpm]);

  const toggleStep = (trackId: string, idx: number) => {
    setTracks((prev) =>
      prev.map((tr) =>
        tr.id === trackId ? { ...tr, steps: tr.steps.map((s, i) => (i === idx ? !s : s)) } : tr
      )
    );
  };

  const toggleMute = (trackId: string) => {
    setTracks((prev) => prev.map((tr) => (tr.id === trackId ? { ...tr, muted: !tr.muted } : tr)));
  };

  const updateGain = (trackId: string, nextGain: number) => {
    setTracks((prev) => prev.map((tr) => (tr.id === trackId ? { ...tr, gain: nextGain } : tr)));
  };

  const armedCount = tracks.reduce((sum, tr) => sum + tr.steps.filter(Boolean).length, 0);

  const activeAtPlayhead = tracks.filter((tr) => !tr.muted && tr.steps[stepIndex]);

  const leftVu = running
    ? Math.min(
        98,
        Math.round(
          20 + activeAtPlayhead.reduce((acc, tr) => acc + tr.gain * 0.28, 0) + feedback * 0.16
        )
      )
    : 5;
  const rightVu = running ? Math.max(8, leftVu - (stepIndex % 3) * 4) : 5;

  const pageOffset = page * 8;

  return (
    <div className="ind-chassis min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-4">
        {/* Top Master Rack Header */}
        <header className="ind-panel rounded-[9px] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ind-seam)] pb-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <IndChassisMark className="h-6 w-6 shrink-0 text-[var(--ind-ink)]" />
              <div className="min-w-0">
                <h1
                  style={{ fontFamily: "var(--ind-font-display)" }}
                  className="truncate text-base font-bold tracking-[-0.02em] text-[var(--ind-ink)] sm:text-lg"
                >
                  {t.rackTitle}
                </h1>
                <IndSilkLabel className="block truncate">{t.rackSub}</IndSilkLabel>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <IndKeycap
                size="sm"
                variant="orange"
                led={running ? "olive" : "off"}
                ledPulse={running}
                pressed={running}
                onClick={() => setRunning((v) => !v)}
              >
                <IndIcon icon={running ? Pause : Play} size="xs" />
                {running ? t.stop : t.run}
              </IndKeycap>

              <IndKeycap
                size="sm"
                variant="bone"
                onClick={() => setBpm((b) => (b <= 90 ? 140 : b - 4))}
              >
                - BPM
              </IndKeycap>
              <IndKeycap
                size="sm"
                variant="bone"
                onClick={() => setBpm((b) => (b >= 150 ? 96 : b + 4))}
              >
                + BPM
              </IndKeycap>

              <IndKeycap size="sm" variant="charcoal" onClick={() => setTracks(INITIAL_TRACKS)}>
                <IndIcon icon={RotateCcw} size="xs" />
                {t.reset}
              </IndKeycap>
            </div>
          </div>

          {/* LCD Telemetry + Stereo LED VU Meter Row */}
          <div className="mt-3 grid gap-3 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <IndLcdScreen
                title={t.lcdTitle}
                status={running ? `STEP ${String(stepIndex + 1).padStart(2, "0")}/16` : "HOLD"}
                statusTone={running ? "olive" : "ochre"}
              >
                <div className="grid grid-cols-3 gap-2 text-[11px] tabular-nums">
                  <div>
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">{t.bpm}</div>
                    <div className="text-base font-bold text-[var(--ind-lcd-ink)]">{bpm}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">{t.stepReadout}</div>
                    <div className="text-base font-bold text-[var(--ind-lcd-orange)]">
                      {String(stepIndex + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] text-[var(--ind-lcd-muted)]">{t.activeNotes}</div>
                    <div className="text-base font-bold text-[var(--ind-lcd-ink)]">
                      {armedCount}
                    </div>
                  </div>
                </div>
              </IndLcdScreen>
            </div>

            <div className="space-y-2 md:col-span-5">
              <IndVuMeter level={leftVu} segments={12} label="CH-L" />
              <IndVuMeter level={rightVu} segments={12} label="CH-R" />
              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center gap-2">
                  <IndLedPip
                    color={activeAtPlayhead.length > 0 && running ? "orange" : "off"}
                    size="xs"
                  />
                  <IndSilkLabel>
                    {activeAtPlayhead.length > 0 && running
                      ? `TRIG: ${activeAtPlayhead.map((tr) => tr.code).join(" ")}`
                      : "IDLE BUS"}
                  </IndSilkLabel>
                </div>
                <IndSpeakerGrille className="h-3.5 w-14" />
              </div>
            </div>
          </div>
        </header>

        {/* Middle Deck: Bank A Rotary Encoders + Channel Faders */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Rotary Encoder Module */}
          <section className="ind-panel rounded-[9px] p-4 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--ind-seam)] pb-2">
              <IndSilkLabel>{t.bankLabel}</IndSilkLabel>
              <IndIcon icon={Cpu} size="xs" className="text-[var(--ind-ink-muted)]" />
            </div>
            <div className="ind-well grid grid-cols-2 gap-3 rounded-[7px] p-3">
              <IndRotaryDial
                label={t.oscFreq}
                value={oscFreq}
                min={0}
                max={100}
                step={10}
                unit="%"
                accent="charcoal"
                size="sm"
                onChange={setOscFreq}
              />
              <IndRotaryDial
                label={t.filter}
                value={filterAmt}
                min={0}
                max={100}
                step={10}
                unit="%"
                accent="olive"
                size="sm"
                onChange={setFilterAmt}
              />
              <IndRotaryDial
                label={t.aiTemp}
                value={aiTemp}
                min={0}
                max={100}
                step={10}
                unit="%"
                accent="orange"
                size="sm"
                onChange={setAiTemp}
              />
              <IndRotaryDial
                label={t.feedback}
                value={feedback}
                min={0}
                max={100}
                step={10}
                unit="%"
                accent="charcoal"
                size="sm"
                onChange={setFeedback}
              />
            </div>
          </section>

          {/* 4-Channel Mixer Fader Module */}
          <section className="ind-panel rounded-[9px] p-4 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--ind-seam)] pb-2">
              <IndSilkLabel>{t.faderLabel}</IndSilkLabel>
              <IndIcon icon={SlidersHorizontal} size="xs" className="text-[var(--ind-ink-muted)]" />
            </div>

            <div className="space-y-2.5">
              {tracks.map((tr) => {
                const isFiring = running && !tr.muted && tr.steps[stepIndex];
                return (
                  <div
                    key={tr.id}
                    className="ind-well flex flex-wrap items-center gap-2.5 rounded-[6px] px-3 py-2"
                  >
                    <div className="flex w-28 shrink-0 items-center gap-2">
                      <IndLedPip
                        color={tr.muted ? "off" : isFiring ? "orange" : "olive"}
                        size="xs"
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-bold text-[var(--ind-ink-muted)]">
                          {tr.code}
                        </div>
                        <div className="truncate text-xs font-semibold text-[var(--ind-ink)]">
                          {isZh ? tr.labelZh : tr.labelEn}
                        </div>
                      </div>
                    </div>

                    <div className="flex min-w-[110px] flex-1 items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={tr.gain}
                        aria-label={`${tr.code} gain`}
                        onChange={(e) => updateGain(tr.id, Number(e.target.value))}
                        style={{ accentColor: "var(--ind-orange)" }}
                        className="h-1.5 flex-1 cursor-pointer rounded-full bg-[var(--ind-bg-slot)]"
                      />
                      <span className="w-8 text-right font-mono text-[10px] font-semibold text-[var(--ind-ink)] tabular-nums">
                        {tr.gain}
                      </span>
                    </div>

                    <IndKeycap
                      size="sm"
                      variant={tr.muted ? "charcoal" : "bone"}
                      pressed={tr.muted}
                      onClick={() => toggleMute(tr.id)}
                      className="min-h-[28px] px-2 py-1 text-[10px]"
                    >
                      <IndIcon icon={tr.muted ? VolumeX : Volume2} size="xs" />
                      {tr.muted ? t.mute : t.live}
                    </IndKeycap>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Bottom Module: Interactive Step-Sequencer Matrix (8 visible steps per bank -> 0px mobile overflow!) */}
        <section className="ind-panel rounded-[9px] p-3.5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ind-seam)] pb-2.5">
            <div className="flex items-center gap-2">
              <IndIcon icon={Activity} size="xs" className="text-[var(--ind-orange-ink)]" />
              <IndSilkLabel>{t.seqLabel}</IndSilkLabel>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <IndKeycap
                size="sm"
                variant={page === 0 ? "charcoal" : "bone"}
                pressed={page === 0}
                onClick={() => setPage(0)}
              >
                {t.page1}
              </IndKeycap>
              <IndKeycap
                size="sm"
                variant={page === 1 ? "charcoal" : "bone"}
                pressed={page === 1}
                onClick={() => setPage(1)}
              >
                {t.page2}
              </IndKeycap>
              <IndKeycap
                size="sm"
                variant="bone"
                onClick={() =>
                  setTracks((prev) =>
                    prev.map((tr) => ({ ...tr, steps: tr.steps.map(() => false) }))
                  )
                }
              >
                {t.clear}
              </IndKeycap>
            </div>
          </div>

          <div className="space-y-2.5">
            {tracks.map((tr) => (
              <div key={tr.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[var(--ind-ink-secondary)]">
                    {tr.code} · {isZh ? tr.labelZh : tr.labelEn}
                  </span>
                  <IndSilkLabel>{tr.steps.filter(Boolean).length} / 16</IndSilkLabel>
                </div>

                <div className="ind-well grid grid-cols-8 gap-1 rounded-[6px] p-1.5 sm:gap-1.5">
                  {Array.from({ length: 8 }, (_, col) => {
                    const globalStep = pageOffset + col;
                    const armed = tr.steps[globalStep];
                    const isHead = running && stepIndex === globalStep;
                    return (
                      <button
                        key={globalStep}
                        type="button"
                        aria-label={`${tr.code} step ${globalStep + 1}`}
                        aria-pressed={armed}
                        data-pressed={armed ? "true" : "false"}
                        onClick={() => toggleStep(tr.id, globalStep)}
                        style={{
                          borderColor: isHead
                            ? "var(--ind-orange)"
                            : armed
                              ? "var(--ind-seam-strong)"
                              : "var(--ind-seam)",
                        }}
                        className={[
                          "ind-keycap flex flex-col items-center justify-center gap-1 rounded-[4px] py-2 font-mono text-[9px] font-bold sm:py-2.5",
                          armed ? "ind-keycap-charcoal" : "ind-keycap-bone",
                        ].join(" ")}
                      >
                        <IndLedPip
                          color={
                            isHead && armed ? "orange" : armed ? "olive" : isHead ? "ochre" : "off"
                          }
                          size="xs"
                        />
                        <span className="tabular-nums opacity-75">
                          {String(globalStep + 1).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
