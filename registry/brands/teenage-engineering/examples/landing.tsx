import {
  Activity,
  ArrowUpRight,
  BatteryCharging,
  Disc3,
  Radio,
  Sliders,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  KlangverkMark,
  TgeBadge,
  TgeBanner,
  TgeButton,
  TgeOledScreen,
  TgePanel,
  type TgeTone,
} from "../primitives";

type RigKey = "kv1" | "kv133" | "kv6";
type SynthEngineKey = "pulse" | "fm" | "cluster" | "string";

interface RigSpec {
  key: RigKey;
  model: string;
  subtitle: { zh: string; en: string };
  chassis: { zh: string; en: string };
  weight: string;
  battery: string;
  audio: string;
  dimensions: string;
  encoders: Array<{ code: string; label: string; val: string; tone: TgeTone }>;
  highlights: Array<{
    code: string;
    titleZh: string;
    titleEn: string;
    spec: string;
    tone: TgeTone;
  }>;
}

const RIGS: RigSpec[] = [
  {
    key: "kv1",
    model: "KV-1 FIELD",
    subtitle: {
      zh: "超薄 CNC 喷砂铝壳全立体声合成器与四轨数字磁带工作站",
      en: "Ultra-low-profile CNC bead-blasted aluminum stereo synthesizer & 4-track virtual tape rig",
    },
    chassis: {
      zh: "阳极氧化 CNC 铝壳 · 玻璃齐平 OLED",
      en: "Anodized CNC Aluminum · Flush Glass OLED",
    },
    weight: "580 g",
    battery: "24 HR",
    audio: "32-BIT / 48 KHZ",
    dimensions: "288 × 102 × 11 mm",
    encoders: [
      { code: "ENC-A", label: "CUTOFF", val: "2.42 kHz", tone: "signal" },
      { code: "ENC-B", label: "RESONANCE", val: "44%", tone: "cobalt" },
      { code: "ENC-C", label: "TAPE DRIVE", val: "+3.2 dB", tone: "ochre" },
      { code: "ENC-D", label: "LFO SYNC", val: "1/8 DOT", tone: "mint" },
    ],
    highlights: [
      {
        code: "SYN-01",
        titleZh: "8 组立体声矢量合成引擎",
        titleEn: "8 Stereo Vector Synth Engines",
        spec: "FM / PULSE / CLUSTER",
        tone: "signal",
      },
      {
        code: "TAP-04",
        titleZh: "4 轨无损可切换磁带介质",
        titleEn: "4-Track Swappable Virtual Tape",
        spec: "STUDIO / VINTAGE / PORTA",
        tone: "cobalt",
      },
      {
        code: "IO-USB",
        titleZh: "双向 USB-C 音频与蓝牙 MIDI",
        titleEn: "Bidirectional USB-C Audio & BLE MIDI",
        spec: "0.9 ms ROUNDTRIP",
        tone: "mint",
      },
    ],
  },
  {
    key: "kv133",
    model: "KV-133 BEAT",
    subtitle: {
      zh: "高对比力度感应采样步进鼓机与实时 Punch-In 现场效果器",
      en: "Pressure-sensitive tactile sampler, 16-step sequencer, and live punch-in FX instrument",
    },
    chassis: {
      zh: "高对比双色工程壳 · 12 键力度垫",
      en: "High-Contrast Chassis · 12 Velocity Pads",
    },
    weight: "620 g",
    battery: "20 HR",
    audio: "16-BIT / 46 KHZ",
    dimensions: "240 × 176 × 16 mm",
    encoders: [
      { code: "ENC-A", label: "PITCH", val: "+2.0 ST", tone: "signal" },
      { code: "ENC-B", label: "LPF SWEEP", val: "6.80 kHz", tone: "cobalt" },
      { code: "ENC-C", label: "PUNCH FX", val: "STUTTER", tone: "ochre" },
      { code: "ENC-D", label: "SWING", val: "56%", tone: "mint" },
    ],
    highlights: [
      {
        code: "PAD-12",
        titleZh: "压力感应复节奏步进矩阵",
        titleEn: "Pressure-Sensitive Polyrhythmic Pads",
        spec: "99 PATTERNS / 4 GROUPS",
        tone: "signal",
      },
      {
        code: "FX-06",
        titleZh: "6 通道即按即效现场发送效果",
        titleEn: "6 Live Punch-In Send Effects",
        spec: "FILTER / DELAY / TAPE",
        tone: "ochre",
      },
      {
        code: "MEM-64",
        titleZh: "内置 64 MB 闪存与瞬时切片采样",
        titleEn: "64 MB Flash with Instant Chop Slicing",
        spec: "999 SAMPLE SLOTS",
        tone: "mint",
      },
    ],
  },
  {
    key: "kv6",
    model: "KV-6 MIX",
    subtitle: {
      zh: "掌上 6 通道立体声数字调音台与多轨 USB 音频接口",
      en: "Pocket 6-channel stereo CNC field mixer, multichannel USB interface, and master EQ",
    },
    chassis: {
      zh: "整块铝合金铣削 · 精密微推子",
      en: "Solid CNC Aluminum · Precision Micro Faders",
    },
    weight: "160 g",
    battery: "8 HR",
    audio: "32-BIT / 48 KHZ",
    dimensions: "90 × 62 × 23 mm",
    encoders: [
      { code: "ENC-A", label: "CH1 GAIN", val: "-1.5 dB", tone: "signal" },
      { code: "ENC-B", label: "HIGH EQ", val: "+2.0 dB", tone: "cobalt" },
      { code: "ENC-C", label: "COMP", val: "4:1 SOFT", tone: "ochre" },
      { code: "ENC-D", label: "AUX SEND", val: "CH 5–6", tone: "mint" },
    ],
    highlights: [
      {
        code: "MIX-12",
        titleZh: "6 路立体声（12 通道）极低底噪输入",
        titleEn: "6 Stereo (12-Ch) Ultra-Low-Noise Inputs",
        spec: "-102 dBu NOISE FLOOR",
        tone: "cobalt",
      },
      {
        code: "DSP-02",
        titleZh: "双独立总线效果与板载节拍器",
        titleEn: "Dual Master FX Engines & Tempo Sync",
        spec: "REVERB / CHORUS / FREEZE",
        tone: "ochre",
      },
      {
        code: "USB-12",
        titleZh: "12 进 12 出免驱 USB-C 多轨声卡",
        titleEn: "12-In / 12-Out Class-Compliant USB-C",
        spec: "IOS / MACOS / LINUX",
        tone: "mint",
      },
    ],
  },
];

const ENGINE_WAVEFORMS: Record<
  SynthEngineKey,
  { label: string; hz: string; path: string; envPath: string }
> = {
  pulse: {
    label: "PULSE · PWM",
    hz: "440.0 HZ",
    path: "M8 46 L28 46 L28 18 L64 18 L64 62 L100 62 L100 18 L142 18 L142 62 L182 62 L182 18 L216 18 L216 46 L232 46",
    envPath: "M8 68 L36 16 L112 28 L192 28 L232 68",
  },
  fm: {
    label: "FM · 2-OP",
    hz: "523.3 HZ",
    path: "M8 40 C20 8, 32 72, 44 40 C52 18, 60 64, 70 40 C82 6, 94 74, 108 40 C120 22, 130 58, 144 40 C158 10, 174 70, 190 40 C204 20, 218 60, 232 40",
    envPath: "M8 68 L22 14 L88 46 L170 52 L232 68",
  },
  cluster: {
    label: "CLUSTER · CHORD",
    hz: "329.6 HZ",
    path: "M8 44 L24 30 L40 52 L56 20 L74 58 L92 14 L110 64 L128 24 L146 56 L164 18 L182 60 L200 28 L216 48 L232 40",
    envPath: "M8 68 L62 20 L158 24 L232 68",
  },
  string: {
    label: "STRING · KARPLUS",
    hz: "261.6 HZ",
    path: "M8 40 Q 28 12, 48 40 T 88 40 T 128 40 T 168 40 T 208 40 L232 40",
    envPath: "M8 68 L18 12 L96 34 L184 54 L232 68",
  },
};

export default function TeenageEngineeringLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedRig, setSelectedRig] = React.useState<RigKey>("kv1");
  const [engine, setEngine] = React.useState<SynthEngineKey>("pulse");

  const rig = RIGS.find((r) => r.key === selectedRig) ?? RIGS[0];
  const wave = ENGINE_WAVEFORMS[engine];

  return (
    <div
      style={{
        backgroundColor: "var(--tge-bg)",
        color: "var(--tge-ink)",
        fontFamily: "var(--tge-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Top 1px Machined Hardware Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--tge-surface)",
          borderColor: "var(--tge-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KlangverkMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="tge-silk text-[var(--tge-ink-muted)]">KLANGVERK · STOCKHOLM</div>
              <div
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="truncate text-sm font-bold tracking-tight text-[var(--tge-ink)]"
              >
                {isZh ? "声场工坊便携合成器系统" : "Field Portable Audio System"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TgeBadge tone="signal" dot pulse mono>
              FIELD OS 2.4
            </TgeBadge>
            <TgeButton variant="primary" size="sm">
              {isZh ? "配置主机" : "Configure Rig"}
            </TgeButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        {/* Hero Grid: Aluminum Spec Sheet + Embedded Pitch-Black OLED Oscilloscope */}
        <section
          style={{
            backgroundColor: "var(--tge-surface)",
            borderColor: "var(--tge-hairline)",
            borderRadius: "var(--tge-radius-lg)",
            boxShadow: "var(--tge-shadow-panel)",
          }}
          className="grid grid-cols-1 gap-6 border p-5 lg:grid-cols-12 lg:p-6"
        >
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <TgeBadge tone="neutral" mono>
                CNC ANODIZED
              </TgeBadge>
              <TgeBadge tone="cobalt" mono>
                32-BIT FLOAT
              </TgeBadge>
              <TgeBadge tone="mint" mono>
                BLE MIDI
              </TgeBadge>
            </div>

            <div className="space-y-2">
              <div className="tge-silk text-[var(--tge-primary-ink)]">
                {isZh ? "斯德哥尔摩便携硬件生态" : "STOCKHOLM FIELD ARCHITECTURE"}
              </div>
              <h1
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-[var(--tge-ink)] sm:text-3xl"
              >
                {rig.model} — {isZh ? "阳极铝壳精密乐器" : "Machined Field Instrument"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--tge-ink-secondary)]">
                {isZh ? rig.subtitle.zh : rig.subtitle.en}
              </p>
            </div>

            {/* Hardware Rig Selector Bar */}
            <div
              style={{
                backgroundColor: "var(--tge-recessed)",
                borderColor: "var(--tge-hairline)",
                borderRadius: "var(--tge-radius-sm)",
              }}
              className="flex flex-wrap gap-1.5 border p-1.5"
              role="tablist"
              aria-label={isZh ? "选择便携硬件型号" : "Select field hardware model"}
            >
              {RIGS.map((item) => {
                const active = item.key === selectedRig;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedRig(item.key)}
                    style={{
                      backgroundColor: active ? "var(--tge-primary)" : "transparent",
                      color: active ? "var(--tge-on-primary)" : "var(--tge-ink-secondary)",
                      borderRadius: "var(--tge-radius-xs)",
                      fontFamily: "var(--tge-font-mono)",
                    }}
                    className="tge-ctrl tge-focus flex-1 cursor-pointer px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                  >
                    {item.model}
                  </button>
                );
              })}
            </div>

            {/* Mechanical Key Telemetry Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: isZh ? "机身重量" : "MASS", val: rig.weight },
                { label: isZh ? "续航时间" : "BATTERY", val: rig.battery },
                { label: isZh ? "音频规格" : "ENGINE", val: rig.audio },
                { label: isZh ? "尺寸公差" : "BODY", val: rig.dimensions.split(" ")[0] + " mm" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: "var(--tge-elevated)",
                    borderColor: "var(--tge-hairline)",
                    borderRadius: "var(--tge-radius-sm)",
                  }}
                  className="border px-3 py-2"
                >
                  <div className="tge-silk text-[var(--tge-ink-muted)]">{stat.label}</div>
                  <div
                    style={{ fontFamily: "var(--tge-font-mono)" }}
                    className="tge-tabular mt-1 text-xs font-bold text-[var(--tge-ink)] sm:text-sm"
                  >
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Pane: Embedded Flush Pitch-Black OLED Oscilloscope & Engine Switcher */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-6">
            <TgeOledScreen
              leftLabel={`${rig.model} · ${wave.label}`}
              rightLabel={`${wave.hz} · 124.0 BPM`}
            >
              <svg viewBox="0 0 240 80" fill="none" className="h-28 w-full" aria-hidden="true">
                <line
                  x1="0"
                  y1="40"
                  x2="240"
                  y2="40"
                  stroke="var(--tge-oled-grid)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="0"
                  x2="60"
                  y2="80"
                  stroke="var(--tge-oled-grid)"
                  strokeWidth="1"
                />
                <line
                  x1="120"
                  y1="0"
                  x2="120"
                  y2="80"
                  stroke="var(--tge-oled-grid)"
                  strokeWidth="1"
                />
                <line
                  x1="180"
                  y1="0"
                  x2="180"
                  y2="80"
                  stroke="var(--tge-oled-grid)"
                  strokeWidth="1"
                />
                <path
                  d={wave.envPath}
                  stroke="var(--tge-oled-orange)"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
                <path
                  d={wave.path}
                  stroke="var(--tge-oled-cobalt)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="64" cy="24" r="3" fill="var(--tge-oled-ochre)" />
                <circle cx="168" cy="40" r="3" fill="var(--tge-oled-mint)" />
              </svg>

              <div
                style={{ borderColor: "var(--tge-oled-grid)" }}
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
              >
                <div className="flex flex-wrap gap-1.5">
                  {(["pulse", "fm", "cluster", "string"] as SynthEngineKey[]).map((key) => {
                    const active = engine === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setEngine(key)}
                        style={{
                          backgroundColor: active
                            ? "var(--tge-oled-orange)"
                            : "var(--tge-oled-grid)",
                          color: active ? "var(--tge-oled)" : "var(--tge-oled-ink)",
                          borderRadius: "var(--tge-radius-xs)",
                        }}
                        className="tge-ctrl tge-focus cursor-pointer px-2 py-1 font-mono text-[10px] font-bold uppercase"
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>
                <span
                  style={{ color: "var(--tge-oled-mint)" }}
                  className="tge-tabular font-mono text-[10px] font-semibold"
                >
                  SYNC LOCK · OK
                </span>
              </div>
            </TgeOledScreen>

            {/* Color-Coded 4-Encoder Strip Bound to Selected Hardware */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {rig.encoders.map((enc) => (
                <div
                  key={enc.code}
                  style={{
                    backgroundColor: "var(--tge-elevated)",
                    borderColor: "var(--tge-hairline)",
                    borderRadius: "var(--tge-radius-sm)",
                  }}
                  className="border p-2.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="tge-silk text-[var(--tge-ink-muted)]">{enc.code}</span>
                    <TgeBadge tone={enc.tone} dot mono>
                      {enc.label.slice(0, 3)}
                    </TgeBadge>
                  </div>
                  <div
                    style={{ fontFamily: "var(--tge-font-mono)" }}
                    className="tge-tabular mt-2 text-xs font-bold text-[var(--tge-ink)]"
                  >
                    {enc.val}
                  </div>
                  <div className="truncate text-[11px] text-[var(--tge-ink-muted)]">
                    {enc.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom 2-Column Hardware Architecture & Field Readiness */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TgePanel
            className="lg:col-span-7"
            silkLabel="01 · ENGINE & SIGNAL PATH"
            header={
              <span className="inline-flex items-center gap-2">
                <Activity size={15} style={{ color: "var(--tge-primary-ink)" }} />
                <span>
                  {isZh ? `${rig.model} 核心信号链路规格` : `${rig.model} Signal Path Architecture`}
                </span>
              </span>
            }
            extra={
              <TgeBadge tone="neutral" mono>
                {isZh ? rig.chassis.zh : rig.chassis.en}
              </TgeBadge>
            }
          >
            <div className="divide-y divide-[var(--tge-hairline)]">
              {rig.highlights.map((h) => (
                <div
                  key={h.code}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{
                        backgroundColor: "var(--tge-recessed)",
                        borderColor: "var(--tge-line)",
                        borderRadius: "var(--tge-radius-xs)",
                        fontFamily: "var(--tge-font-mono)",
                      }}
                      className="border px-2 py-0.5 text-[10px] font-bold text-[var(--tge-ink-secondary)]"
                    >
                      {h.code}
                    </span>
                    <span className="min-w-0 text-xs font-semibold text-[var(--tge-ink)] sm:text-sm">
                      {isZh ? h.titleZh : h.titleEn}
                    </span>
                  </div>
                  <TgeBadge tone={h.tone} mono>
                    {h.spec}
                  </TgeBadge>
                </div>
              ))}
            </div>
          </TgePanel>

          <TgePanel
            className="lg:col-span-5"
            silkLabel="02 · FIELD RIG STATUS"
            header={
              <span className="inline-flex items-center gap-2">
                <Disc3 size={15} style={{ color: "var(--tge-cobalt-ink)" }} />
                <span>{isZh ? "外景同步与电源态势" : "Field Sync & Power Posture"}</span>
              </span>
            }
          >
            <div className="space-y-3">
              <TgeBanner
                tone="cobalt"
                title={isZh ? "Field 生态系统零线材互联" : "Zero-Driver Field System Interconnect"}
                description={
                  isZh
                    ? "单根 USB-C 即可串联 KV-1、KV-133 与 KV-6 传输 32-bit 立体声与时钟脉冲。"
                    : "Single USB-C link carries 32-bit stereo audio and MIDI clock across KV-1, KV-133, and KV-6."
                }
              />

              <div className="space-y-2">
                {[
                  {
                    icon: <Sliders size={13} />,
                    zh: "进入 16 步 OLED 步进音序器工作台",
                    en: "Open 16-Step OLED Sequencer Deck",
                    tag: "SEQ-16",
                  },
                  {
                    icon: <Volume2 size={13} />,
                    zh: "浏览四色编码器音色与外景采样库",
                    en: "Browse Quad-Encoder Patch Archive",
                    tag: "BANK-A",
                  },
                  {
                    icon: <BatteryCharging size={13} />,
                    zh: "设备序列号配对与 USB 音频校准",
                    en: "Firmware Serial Pairing & Calibration",
                    tag: "USB-C",
                  },
                ].map((row) => (
                  <div
                    key={row.tag}
                    style={{
                      borderColor: "var(--tge-hairline)",
                      borderRadius: "var(--tge-radius-sm)",
                    }}
                    className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--tge-ink)]">
                      <span className="shrink-0 text-[var(--tge-ink-muted)]">{row.icon}</span>
                      <span className="truncate">{isZh ? row.zh : row.en}</span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--tge-font-mono)" }}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--tge-primary-ink)]"
                    >
                      <Radio size={11} />
                      <span>{row.tag}</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TgePanel>
        </div>
      </main>
    </div>
  );
}
