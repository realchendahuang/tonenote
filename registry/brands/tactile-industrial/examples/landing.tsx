import * as React from "react";
import {
  AudioWaveform,
  Disc,
  Pause,
  Play,
  Radio,
  Repeat,
  SlidersHorizontal,
  Square,
  Terminal,
} from "lucide-react";
import {
  IndChassisMark,
  IndHardwareSpecimen,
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
type DeckTab = "engine" | "specs" | "manual";

const COPY = {
  zh: {
    modelTag: "TN-01 · 精密音频 / AI 信号仪器",
    serial: "SN 014-882 · REV 4.2",
    tabs: [
      { id: "engine" as DeckTab, label: "主机 ENGINE" },
      { id: "specs" as DeckTab, label: "规格 SPECS" },
      { id: "manual" as DeckTab, label: "结构 BUILD" },
    ],
    eyebrow: "少，但更好 · 功能主义硬件界面",
    headline: "精密如实体的桌面信号仪器。",
    subhead:
      "拒绝装饰性渐变与浮夸微交互。用喷砂阳极铝机壳、2px 实体斜切键帽、离散刻度旋钮与内嵌深色 LCD，让每一次参数调节都清晰可触。",
    primaryCta: "启动音频引擎",
    stopCta: "停止输出",
    secondaryCta: "查看技术规格",
    lcdTitle: "TN-01 SIGNAL SYNTH · 48KHZ / 24-BIT",
    statusRec: "录制 ARM",
    statusPlay: "运行中",
    statusStop: "待机 STBY",
    presetLabel: "当前音色",
    presets: ["01 · 模拟方波", "02 · 语音共振", "03 · 磁带脉冲"],
    transportLabel: "实体走带键位 · PHYSICAL TRANSPORT",
    transport: {
      rec: "REC",
      play: "PLAY",
      stop: "STOP",
      loop: "LOOP",
      sync: "SYNC",
    },
    dialsLabel: "实时滤波编码器 · REALTIME ENCODERS",
    pillars: [
      {
        code: "01 / CHASSIS",
        title: "喷砂暖铝与枪灰机壳",
        body: "浅色模式还原经典德系喷砂铝外壳 (#e9e7e2)，暗色模式切换为阳极氧化哑光枪灰 (#18191b) 与 1px 机加工倒角接缝。",
        specimen: "speaker-grille" as const,
      },
      {
        code: "02 / ACTUATION",
        title: "2px 实体键程与棘轮刻度",
        body: "三维斜切键帽按压即刻下陷 2px，旋钮按离散机械棘轮步进，全部采用 140ms 零回弹阻尼曲线。",
        specimen: "rotary-encoder" as const,
      },
      {
        code: "03 / COLOR CODE",
        title: "拉姆斯功能色编码",
        body: "中性机壳之上仅保留三组功能色：信号橙负责电源与录制，橄榄绿标记激活 LED，赭黄警示过载与幻象电压。",
        specimen: "lcd-meter" as const,
      },
    ],
    specSummary: [
      { k: "CHASSIS", v: "CNC 6061 阳极氧化铝" },
      { k: "KEY TRAVEL", v: "2.0 mm 机械微动开关" },
      { k: "DISPLAY", v: "内嵌高对比单色矩阵 LCD" },
      { k: "COLOR RULE", v: "#FF4F00 / #2E8B57 / #D99B00" },
    ],
  },
  en: {
    modelTag: "TN-01 · PRECISION AUDIO / AI INSTRUMENT",
    serial: "SN 014-882 · REV 4.2",
    tabs: [
      { id: "engine" as DeckTab, label: "ENGINE" },
      { id: "specs" as DeckTab, label: "SPECS" },
      { id: "manual" as DeckTab, label: "BUILD" },
    ],
    eyebrow: "LESS, BUT BETTER · FUNCTIONALIST HARDWARE UI",
    headline: "Software machined like a precision instrument.",
    subhead:
      "Zero decorative gradients or weightless bounce. Bead-blasted anodized aluminum, 2px-travel beveled keycaps, discrete knurled encoders, and recessed dark LCD glass bring physical clarity to every parameter.",
    primaryCta: "ENGAGE ENGINE",
    stopCta: "HALT ENGINE",
    secondaryCta: "SPEC SHEET",
    lcdTitle: "TN-01 SIGNAL SYNTH · 48KHZ / 24-BIT",
    statusRec: "REC ARM",
    statusPlay: "RUNNING",
    statusStop: "STANDBY",
    presetLabel: "VOICE PATCH",
    presets: ["01 · ANALOG SQR", "02 · VOCAL FORMANT", "03 · TAPE PULSE"],
    transportLabel: "PHYSICAL TRANSPORT DECK",
    transport: {
      rec: "REC",
      play: "PLAY",
      stop: "STOP",
      loop: "LOOP",
      sync: "SYNC",
    },
    dialsLabel: "REALTIME FILTER ENCODERS",
    pillars: [
      {
        code: "01 / CHASSIS",
        title: "Anodized Aluminum & Gunmetal",
        body: "Light Mode renders warm bead-blasted aluminum (#e9e7e2); Dark Mode shifts to matte gunmetal (#18191b) framed by crisp 1px machined chamfer seams.",
        specimen: "speaker-grille" as const,
      },
      {
        code: "02 / ACTUATION",
        title: "2px Keycap Travel & Detents",
        body: "Beveled keycaps visibly depress 2px on press while knurled encoders click cleanly between detents on a zero-overshoot 140ms damping curve.",
        specimen: "rotary-encoder" as const,
      },
      {
        code: "03 / COLOR CODE",
        title: "Rams Functional Color Coding",
        body: "Neutral hardware surfaces reserve Signal Orange strictly for power/record, Armed Olive for active LEDs, and Warning Ochre for peak caution.",
        specimen: "lcd-meter" as const,
      },
    ],
    specSummary: [
      { k: "CHASSIS", v: "CNC 6061 Anodized Aluminum" },
      { k: "KEY TRAVEL", v: "2.0 mm Tactile Micro-Switch" },
      { k: "DISPLAY", v: "Recessed High-Contrast Matrix LCD" },
      { k: "COLOR RULE", v: "#FF4F00 / #2E8B57 / #D99B00" },
    ],
  },
};

export default function TactileIndustrialLandingExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const [activeTab, setActiveTab] = React.useState<DeckTab>("engine");
  const [playing, setPlaying] = React.useState(true);
  const [recording, setRecording] = React.useState(false);
  const [loopOn, setLoopOn] = React.useState(true);
  const [syncOn, setSyncOn] = React.useState(true);
  const [presetIdx, setPresetIdx] = React.useState(0);

  const [cutoff, setCutoff] = React.useState(60);
  const [reso, setReso] = React.useState(40);
  const [drive, setDrive] = React.useState(30);
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTick((n) => (n + 1) % 32);
    }, 240);
    return () => window.clearInterval(id);
  }, [playing]);

  const bars = React.useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      if (!playing) return 10;
      const wave =
        Math.sin((i + tick * 0.8) * (0.35 + cutoff * 0.008)) * 0.55 +
        Math.cos((i * 1.4 - tick * 0.5) * (0.25 + reso * 0.007)) * 0.45;
      const energy = Math.abs(wave) * (0.65 + drive * 0.0055);
      return Math.max(12, Math.min(96, Math.round(energy * 90)));
    });
  }, [playing, tick, cutoff, reso, drive]);

  const vuLevel = playing
    ? Math.min(96, Math.round(42 + drive * 0.42 + ((tick * 13) % 18) + (recording ? 10 : 0)))
    : 6;

  return (
    <div className="ind-chassis min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Machined Chassis Bar */}
        <header className="ind-panel flex flex-wrap items-center justify-between gap-3 rounded-[9px] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <IndChassisMark className="h-6 w-6 shrink-0 text-[var(--ind-ink)]" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  style={{ fontFamily: "var(--ind-font-display)" }}
                  className="truncate text-sm font-bold tracking-[-0.02em] text-[var(--ind-ink)]"
                >
                  TN-01 FIELD UNIT
                </span>
                <IndLedPip
                  color={recording ? "orange" : playing ? "olive" : "off"}
                  pulse={playing}
                  size="xs"
                />
              </div>
              <IndSilkLabel className="block truncate">{t.serial}</IndSilkLabel>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {t.tabs.map((tab) => (
              <IndKeycap
                key={tab.id}
                size="sm"
                variant={activeTab === tab.id ? "charcoal" : "bone"}
                pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </IndKeycap>
            ))}
          </div>
        </header>

        {/* Main Hero Instrument Enclosure */}
        <section className="ind-panel rounded-[10px] p-4 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Functionalist Manifesto & Primary Actuators */}
            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--ind-seam)] pb-3">
                <IndSilkLabel>{t.modelTag}</IndSilkLabel>
                <IndSpeakerGrille className="h-6 w-16 shrink-0" />
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--ind-seam)] bg-[var(--ind-bg-well)] px-2.5 py-1">
                  <IndLedPip color="orange" size="xs" />
                  <IndSilkLabel>{t.eyebrow}</IndSilkLabel>
                </div>

                <h1
                  style={{ fontFamily: "var(--ind-font-display)" }}
                  className="text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[var(--ind-ink)] sm:text-4xl"
                >
                  {t.headline}
                </h1>

                <p className="text-sm leading-relaxed text-[var(--ind-ink-secondary)]">
                  {t.subhead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <IndKeycap
                  variant="orange"
                  size="lg"
                  led={playing ? "olive" : "off"}
                  ledPulse={playing}
                  onClick={() => setPlaying((v) => !v)}
                >
                  <IndIcon icon={playing ? Pause : Play} size="sm" />
                  {playing ? t.stopCta : t.primaryCta}
                </IndKeycap>

                <IndKeycap
                  variant="charcoal"
                  size="lg"
                  onClick={() => setActiveTab(activeTab === "specs" ? "engine" : "specs")}
                >
                  <IndIcon icon={Terminal} size="sm" />
                  {t.secondaryCta}
                </IndKeycap>
              </div>

              {/* Quick Hardware Spec Strip */}
              <div className="ind-well grid grid-cols-2 gap-2 rounded-[7px] p-3">
                {t.specSummary.map((item) => (
                  <div key={item.k} className="min-w-0 space-y-0.5">
                    <IndSilkLabel className="block truncate">{item.k}</IndSilkLabel>
                    <div className="truncate font-mono text-[11px] font-semibold text-[var(--ind-ink)]">
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Hardware Instrument Faceplate */}
            <div className="ind-well space-y-4 rounded-[9px] p-3.5 sm:p-4 lg:col-span-7">
              {/* Recessed Dark LCD Telemetry Screen */}
              <IndLcdScreen
                title={t.lcdTitle}
                status={recording ? t.statusRec : playing ? t.statusPlay : t.statusStop}
                statusTone={recording ? "orange" : playing ? "olive" : "off"}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPresetIdx((idx) => (idx + 1) % t.presets.length)}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[rgba(215,229,198,0.18)] bg-[var(--ind-lcd-surface)] px-2 py-1 text-[11px] font-semibold text-[var(--ind-lcd-ink)] transition-colors hover:border-[rgba(215,229,198,0.38)]"
                  >
                    <IndIcon icon={AudioWaveform} size="xs" />
                    <span>{t.presets[presetIdx]}</span>
                  </button>

                  <div className="flex items-center gap-3 text-[11px] tabular-nums">
                    <span className="text-[var(--ind-lcd-muted)]">
                      BPM <strong className="text-[var(--ind-lcd-ink)]">124.0</strong>
                    </span>
                    <span className="text-[var(--ind-lcd-muted)]">
                      LPF{" "}
                      <strong className="text-[var(--ind-lcd-orange)]">
                        {Math.round(240 + cutoff * 120)}Hz
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Live Spectrum Bars */}
                <div className="flex h-24 items-end gap-1 rounded-[4px] bg-[var(--ind-lcd-surface)] px-2.5 py-2.5">
                  {bars.map((h, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${h}%`,
                        backgroundColor:
                          recording && idx % 4 === 0
                            ? "var(--ind-lcd-orange)"
                            : idx === tick % bars.length && playing
                              ? "var(--ind-lcd-orange)"
                              : "var(--ind-lcd-ink)",
                        opacity: playing ? 0.92 : 0.28,
                      }}
                      className="flex-1 rounded-[1px] transition-all duration-150"
                    />
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-[var(--ind-lcd-muted)] tabular-nums">
                  <span>{t.presetLabel} · CLICK PATCH TO CYCLE</span>
                  <span>
                    {loopOn ? "LOOP:ON" : "LOOP:OFF"} · {syncOn ? "EXT SYNC" : "INT CLK"}
                  </span>
                </div>
              </IndLcdScreen>

              {/* Stereo Output Meter */}
              <IndVuMeter level={vuLevel} segments={14} label="L/R" />

              {/* Three Knurled Encoders */}
              <div className="rounded-[7px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] p-3">
                <div className="mb-2.5 flex items-center justify-between">
                  <IndSilkLabel>{t.dialsLabel}</IndSilkLabel>
                  <IndIcon
                    icon={SlidersHorizontal}
                    size="xs"
                    className="text-[var(--ind-ink-muted)]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-around gap-3">
                  <IndRotaryDial
                    label="CUTOFF"
                    value={cutoff}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="charcoal"
                    size="sm"
                    onChange={setCutoff}
                  />
                  <IndRotaryDial
                    label="RESO"
                    value={reso}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="olive"
                    size="sm"
                    onChange={setReso}
                  />
                  <IndRotaryDial
                    label="DRIVE"
                    value={drive}
                    min={0}
                    max={100}
                    step={10}
                    unit="%"
                    accent="orange"
                    size="sm"
                    onChange={setDrive}
                  />
                </div>
              </div>

              {/* Physical 5-Key Transport Deck */}
              <div className="rounded-[7px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] p-3">
                <div className="mb-2.5 flex items-center justify-between">
                  <IndSilkLabel>{t.transportLabel}</IndSilkLabel>
                  <IndSpeakerGrille className="h-4 w-14" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <IndKeycap
                    size="sm"
                    variant="orange"
                    led={recording ? "orange" : "off"}
                    ledPulse={recording}
                    pressed={recording}
                    onClick={() => {
                      setRecording((v) => !v);
                      if (!playing) setPlaying(true);
                    }}
                  >
                    <IndIcon icon={Disc} size="xs" />
                    {t.transport.rec}
                  </IndKeycap>

                  <IndKeycap
                    size="sm"
                    variant="bone"
                    led={playing ? "olive" : "off"}
                    pressed={playing}
                    onClick={() => setPlaying(true)}
                  >
                    <IndIcon icon={Play} size="xs" />
                    {t.transport.play}
                  </IndKeycap>

                  <IndKeycap
                    size="sm"
                    variant="charcoal"
                    onClick={() => {
                      setPlaying(false);
                      setRecording(false);
                    }}
                  >
                    <IndIcon icon={Square} size="xs" />
                    {t.transport.stop}
                  </IndKeycap>

                  <IndKeycap
                    size="sm"
                    variant="bone"
                    led={loopOn ? "olive" : "off"}
                    pressed={loopOn}
                    onClick={() => setLoopOn((v) => !v)}
                  >
                    <IndIcon icon={Repeat} size="xs" />
                    {t.transport.loop}
                  </IndKeycap>

                  <IndKeycap
                    size="sm"
                    variant="bone"
                    led={syncOn ? "olive" : "off"}
                    pressed={syncOn}
                    onClick={() => setSyncOn((v) => !v)}
                  >
                    <IndIcon icon={Radio} size="xs" />
                    {t.transport.sync}
                  </IndKeycap>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom 3-Module Machined Spec Grid */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.pillars.map((pillar) => (
            <article
              key={pillar.code}
              className="ind-panel flex flex-col justify-between gap-4 rounded-[9px] p-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--ind-seam)] pb-2.5">
                  <IndSilkLabel>{pillar.code}</IndSilkLabel>
                  <IndHardwareSpecimen kind={pillar.specimen} className="h-9 w-9" />
                </div>
                <h2
                  style={{ fontFamily: "var(--ind-font-display)" }}
                  className="text-base font-bold tracking-[-0.015em] text-[var(--ind-ink)]"
                >
                  {pillar.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--ind-ink-secondary)]">
                  {pillar.body}
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <IndLedPip color="olive" size="xs" />
                <IndSilkLabel>TOLERANCE ±0.02MM</IndSilkLabel>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
