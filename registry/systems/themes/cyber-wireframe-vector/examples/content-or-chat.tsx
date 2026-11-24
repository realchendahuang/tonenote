import { Activity, BookOpen, Cpu, Play, Radio, Send, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctIcon,
  VctInput,
  VctScopePlot,
  VctTabs,
  VctToggle,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctLocale,
} from "../primitives";

type ManualChapter = "coils" | "lissajous" | "pipeline";
type ProbeId = "cathode" | "focus" | "yoke" | "phosphor";

interface ProbeSpec {
  id: ProbeId;
  code: string;
  zh: string;
  en: string;
  voltage: string;
  timing: string;
  noteZh: string;
  noteEn: string;
  cx: number;
  cy: number;
}

const SCHEMATIC_PROBES: ProbeSpec[] = [
  {
    id: "cathode",
    code: "TP-01",
    zh: "热阴极发射枪",
    en: "Cathode Gun Emitter",
    voltage: "-1.85 kV DC",
    timing: "6.3V Heater",
    noteZh: "加热钨丝发射准直电子束流，通过栅极调制控制线条亮度与消隐脉冲。",
    noteEn:
      "Heated tungsten cathode emits a collimated electron stream modulated by blanking grid pulses.",
    cx: 38,
    cy: 62,
  },
  {
    id: "focus",
    code: "TP-02",
    zh: "静电聚焦阳极",
    en: "Electrostatic Focus Anode",
    voltage: "+2.40 kV",
    timing: "0.28 mm Spot",
    noteZh: "将离散电子束压缩为 1px 锐利光斑，确保正交网格交叉处无光晕发散。",
    noteEn:
      "Compresses beam divergence into a razor 0.28 mm spot so orthogonal grid intersections stay crisp.",
    cx: 102,
    cy: 62,
  },
  {
    id: "yoke",
    code: "TP-03",
    zh: "X/Y 磁偏转线圈",
    en: "X/Y Deflection Yoke",
    voltage: "±42.0 V Saw",
    timing: "14 µs Slew",
    noteZh: "双轴正交线圈接收 12-bit DAC 模拟电流，将电子束直接牵引至下一顶点坐标。",
    noteEn:
      "Orthogonal coils convert 12-bit DAC currents into magnetic fields steering the beam directly from vertex to vertex.",
    cx: 174,
    cy: 62,
  },
  {
    id: "phosphor",
    code: "TP-04",
    zh: "P31/P11 荧光涂屏",
    en: "P31 / P11 Phosphor Screen",
    voltage: "+14.2 kV Anode",
    timing: "45 ms Decay",
    noteZh: "高速电子撞击硫化锌铜荧光层，激发出高纯度磷光青（#3BF4FB）与矢量翡翠（#47F58B）轨迹。",
    noteEn:
      "Accelerated electrons excite ZnS phosphor into luminous cyan and emerald calligraphic vectors with 45 ms persistence.",
    cx: 288,
    cy: 62,
  },
];

const HARMONIC_PRESETS = [
  { id: "1:2", a: 1, b: 2, freqHz: "440 / 880 Hz" },
  { id: "2:3", a: 2, b: 3, freqHz: "520 / 780 Hz" },
  { id: "3:4", a: 3, b: 4, freqHz: "600 / 800 Hz" },
  { id: "5:4", a: 5, b: 4, freqHz: "1000 / 800 Hz" },
] as const;

interface TelemetryEntry {
  id: string;
  ts: string;
  kind: "cmd" | "resp";
  tag: string;
  textZh: string;
  textEn: string;
}

const INITIAL_TELEMETRY: TelemetryEntry[] = [
  {
    id: "log-1",
    ts: "00:14:02",
    kind: "cmd",
    tag: "PROBE",
    textZh: "PROBE_NODE TP-03 --yoke-slew",
    textEn: "PROBE_NODE TP-03 --yoke-slew",
  },
  {
    id: "log-2",
    ts: "00:14:02",
    kind: "resp",
    tag: "NOMINAL",
    textZh: "TP-03 X/Y 偏转线圈响应 14.1 µs · 过冲 < 0.3% · 零顶点漂移。",
    textEn: "TP-03 X/Y yoke slew measured 14.1 µs · overshoot < 0.3% · zero vertex drift.",
  },
  {
    id: "log-3",
    ts: "00:14:09",
    kind: "cmd",
    tag: "SCOPE",
    textZh: "LOCK_LISSAJ A=3 B=4 PHASE=45DEG",
    textEn: "LOCK_LISSAJ A=3 B=4 PHASE=45DEG",
  },
  {
    id: "log-4",
    ts: "00:14:09",
    kind: "resp",
    tag: "CH1+CH2",
    textZh: "双电子束 3:4 谐波相位锁相成功，CH1 磷光青 / CH2 矢量翡翠重合度 99.8%。",
    textEn: "Dual-beam 3:4 harmonic lock achieved · CH1 Cyan / CH2 Emerald alignment 99.8%.",
  },
];

const QUICK_DISPATCHES = [
  "EXEC_DEFLECT_TEST",
  "PROBE_ANODE_HV",
  "BLANK_BEAM 12us",
  "DUMP_DAC_TABLE",
];

export default function CyberWireframeVectorContent({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [chapter, setChapter] = React.useState<ManualChapter>("coils");
  const [probeId, setProbeId] = React.useState<ProbeId>("yoke");

  // Chapter 2 Lissajous interactive controls
  const [presetId, setPresetId] = React.useState<(typeof HARMONIC_PRESETS)[number]["id"]>("3:4");
  const [phaseDeg, setPhaseDeg] = React.useState<0 | 45 | 90>(45);
  const [dualBeam, setDualBeam] = React.useState(true);

  // Live Appendable Oscilloscope Telemetry Stream
  const [entries, setEntries] = React.useState<TelemetryEntry[]>(INITIAL_TELEMETRY);
  const [dispatchInput, setDispatchInput] = React.useState("");

  const activeProbe = SCHEMATIC_PROBES.find((p) => p.id === probeId) ?? SCHEMATIC_PROBES[2];
  const preset = HARMONIC_PRESETS.find((p) => p.id === presetId) ?? HARMONIC_PRESETS[2];

  function appendDispatch(raw: string) {
    const clean = raw.trim();
    if (!clean) return;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    const upper = clean.toUpperCase();

    let respZh = `已执行指令 ${upper} · 束流通道 ${beam.toUpperCase()} · 60.0 Hz 同步稳定。`;
    let respEn = `Executed ${upper} · active channel ${beam.toUpperCase()} · 60.0 Hz sync locked.`;
    let respTag = "OK";

    if (upper.includes("HV") || upper.includes("ANODE")) {
      respZh = "高压阳极读数 +14.21 kV DC · 纹波 < 0.04% · 荧光屏激发稳定。";
      respEn = "HV anode reads +14.21 kV DC · ripple < 0.04% · phosphor excitation nominal.";
      respTag = "HV_OK";
    } else if (upper.includes("BLANK")) {
      respZh = "消隐栅极切换至 12 µs 回扫抑制，线段起止端点零拖尾。";
      respEn = "Blanking grid latched to 12 µs retrace suppression · clean vector endpoints.";
      respTag = "BLANK";
    } else if (upper.includes("DAC")) {
      respZh = "DAC 12-bit 线性查找表校验完成：X=4096 阶 / Y=4096 阶，积分非线性 ±0.5 LSB。";
      respEn = "12-bit DAC lookup verified: 4096×4096 steps · INL ±0.5 LSB.";
      respTag = "DAC12";
    } else if (upper.includes("DEFLECT")) {
      respZh = `偏转测试扫描完成（${preset.id} @ ${phaseDeg}°）：0 裁切线段，单帧耗时 148 µs。`;
      respEn = `Deflection sweep passed (${preset.id} @ ${phaseDeg}°): 0 clipped vectors, 148 µs frame.`;
      respTag = "PASS";
    }

    setEntries((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, ts, kind: "cmd", tag: "TX", textZh: clean, textEn: clean },
      { id: `r-${Date.now() + 1}`, ts, kind: "resp", tag: respTag, textZh: respZh, textEn: respEn },
    ]);
    setDispatchInput("");
  }

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        <VctWireframeBox active className="p-5 sm:p-6">
          {/* Manual Masthead */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--vct-border)] pb-4">
            <div className="min-w-0">
              <div className="vct-mono flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[var(--vct-emerald-text)]">
                <VctIcon icon={BookOpen} size="xs" />
                <span>VECTRA-82 HARDWARE REFERENCE MANUAL · REV 1982.4</span>
              </div>
              <h1 className="vct-display mt-1 text-2xl font-bold text-[var(--vct-ink)]">
                {isZh
                  ? "1982 矢量 CRT 硬件技术手册与示波遥测流"
                  : "1982 Calligraphic CRT Hardware Manual & Telemetry Dispatch"}
              </h1>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          {/* Chapter Navigation Tabs */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <VctTabs
              value={chapter}
              onChange={setChapter}
              ariaLabel={isZh ? "技术手册章节" : "Hardware manual chapters"}
              items={[
                { id: "coils", label: isZh ? "01 · 磁偏转线圈原理" : "01 · DEFLECTION COILS" },
                { id: "lissajous", label: isZh ? "02 · 利萨如谐波扫描" : "02 · LISSAJOUS SWEEPS" },
                { id: "pipeline", label: isZh ? "03 · 显示列表管线" : "03 · DISPLAY PIPELINE" },
              ]}
            />
            <VctBadge tone="amber">DOC-82-04 · 1PX SCHEMATIC</VctBadge>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Left Technical Chapters & Pure-1px SVG Schematics */}
            <article className="min-w-0 space-y-4 lg:col-span-7">
              {chapter === "coils" ? (
                <div className="space-y-4">
                  <div className="vct-chamber space-y-3 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="vct-mono text-xs font-semibold text-[var(--vct-beam-text)]">
                        FIG 1.1 · CALLIGRAPHIC CRT TUBE CROSS-SECTION
                      </span>
                      <VctBadge tone="emerald">
                        {activeProbe.code} · {activeProbe.voltage}
                      </VctBadge>
                    </div>

                    {/* Pure-1px SVG Schematic of CRT Deflection Coils */}
                    <div className="border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-2">
                      <svg
                        viewBox="0 0 330 124"
                        fill="none"
                        className="h-40 w-full sm:h-44"
                        role="img"
                        aria-label="CRT deflection coil schematic diagram"
                      >
                        {/* Outer CRT Glass Envelope Outline */}
                        <path
                          d="M16,44 L152,44 L294,14 L306,18 L306,106 L294,110 L152,80 L16,80 Z"
                          stroke="var(--vct-border-strong)"
                          strokeWidth="1.15"
                        />
                        {/* Cathode Heater & Gun */}
                        <rect
                          x="24"
                          y="54"
                          width="26"
                          height="16"
                          stroke="var(--vct-beam)"
                          strokeWidth="1.1"
                        />
                        <line
                          x1="50"
                          y1="62"
                          x2="72"
                          y2="62"
                          stroke="var(--vct-amber)"
                          strokeWidth="1"
                        />
                        {/* Focus Anode Cylinders */}
                        <rect
                          x="86"
                          y="49"
                          width="32"
                          height="26"
                          stroke="var(--vct-beam)"
                          strokeWidth="1.1"
                        />
                        <line
                          x1="102"
                          y1="49"
                          x2="102"
                          y2="75"
                          stroke="var(--vct-border-strong)"
                          strokeWidth="0.9"
                          strokeDasharray="2 2"
                        />
                        {/* Magnetic Deflection Yoke Coils (Top & Bottom) */}
                        <path
                          d="M154,34 C162,24 186,24 194,36 L194,46 L154,46 Z"
                          stroke="var(--vct-emerald)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M154,90 C162,100 186,100 194,88 L194,78 L154,78 Z"
                          stroke="var(--vct-emerald)"
                          strokeWidth="1.2"
                        />
                        {/* Deflected Electron Beam Trajectories */}
                        <polyline
                          points="50,62 174,62 294,30"
                          stroke="var(--vct-beam)"
                          strokeWidth="1.15"
                        />
                        <polyline
                          points="174,62 294,62"
                          stroke="var(--vct-emerald)"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <polyline
                          points="174,62 294,94"
                          stroke="var(--vct-beam)"
                          strokeWidth="1.15"
                        />
                        {/* Phosphor Faceplate Layer */}
                        <line
                          x1="294"
                          y1="18"
                          x2="294"
                          y2="106"
                          stroke="var(--vct-emerald)"
                          strokeWidth="1.5"
                        />

                        {/* Interactive Schematic Probe Markers */}
                        {SCHEMATIC_PROBES.map((node) => {
                          const selected = node.id === probeId;
                          return (
                            <g key={node.id}>
                              <circle
                                cx={node.cx}
                                cy={node.cy}
                                r={selected ? 7 : 4.5}
                                stroke={selected ? "var(--vct-amber)" : "var(--vct-beam)"}
                                strokeWidth={selected ? "1.5" : "1"}
                              />
                              <circle
                                cx={node.cx}
                                cy={node.cy}
                                r="1.5"
                                stroke="var(--vct-emerald)"
                                strokeWidth="1.2"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Interactive Probe Selector Buttons */}
                    <div className="space-y-2">
                      <div className="vct-mono text-[11px] text-[var(--vct-ink-muted)]">
                        {isZh
                          ? "点击原理图测试探针 (TP-01 ~ TP-04)"
                          : "SELECT SCHEMATIC TEST PROBE (TP-01 – TP-04)"}
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {SCHEMATIC_PROBES.map((node) => (
                          <VctButton
                            key={node.id}
                            size="sm"
                            variant={probeId === node.id ? "solid" : "outline"}
                            onClick={() => {
                              setProbeId(node.id);
                              appendDispatch(`PROBE_NODE ${node.code} (${node.voltage})`);
                            }}
                          >
                            {node.code}
                          </VctButton>
                        ))}
                      </div>
                    </div>

                    {/* Selected Probe Readout Card */}
                    <div className="border border-[var(--vct-border-strong)] bg-[var(--vct-bg-card)] p-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="vct-display font-bold text-[var(--vct-ink)]">
                          {activeProbe.code} · {isZh ? activeProbe.zh : activeProbe.en}
                        </span>
                        <span className="vct-mono text-[var(--vct-amber-text)]">
                          {activeProbe.voltage} / {activeProbe.timing}
                        </span>
                      </div>
                      <p className="mt-2 leading-relaxed text-[var(--vct-ink-sub)]">
                        {isZh ? activeProbe.noteZh : activeProbe.noteEn}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {chapter === "lissajous" ? (
                <div className="space-y-4">
                  <VctScopePlot
                    ratioA={preset.a}
                    ratioB={preset.b}
                    phaseDeg={phaseDeg}
                    dualBeam={dualBeam}
                  />

                  <div className="vct-chamber space-y-3 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="vct-mono text-[11px] font-semibold text-[var(--vct-ink-sub)]">
                        {isZh ? "利萨如谐波频率比（X:Y）" : "LISSAJOUS HARMONIC RATIO (X:Y)"}
                      </span>
                      <VctBadge tone="cyan">{preset.freqHz}</VctBadge>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {HARMONIC_PRESETS.map((item) => (
                        <VctButton
                          key={item.id}
                          size="sm"
                          variant={presetId === item.id ? "solid" : "outline"}
                          onClick={() => setPresetId(item.id)}
                        >
                          {item.id}
                        </VctButton>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--vct-border)] pt-3">
                      <span className="vct-mono text-[11px] text-[var(--vct-ink-muted)]">
                        {isZh ? "相位偏转角 (δ)" : "PHASE SHIFT (δ)"}
                      </span>
                      <div className="flex gap-1.5">
                        {([0, 45, 90] as const).map((deg) => (
                          <VctButton
                            key={deg}
                            size="sm"
                            variant={phaseDeg === deg ? "solid" : "muted"}
                            onClick={() => setPhaseDeg(deg)}
                          >
                            {deg}°
                          </VctButton>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[var(--vct-border)] pt-1">
                      <VctToggle
                        checked={dualBeam}
                        onChange={setDualBeam}
                        label={
                          isZh ? "叠加 CH2 矢量翡翠正交束" : "Overlay CH2 Vector Emerald Trace"
                        }
                        description={
                          isZh
                            ? "x(t) = A·sin(at + δ), y(t) = B·sin(bt) 正交相位对比"
                            : "Parametric quadrature trace x(t)=A·sin(at+δ), y(t)=B·sin(bt)"
                        }
                      />
                    </div>
                  </div>
                </div>
              ) : null}

              {chapter === "pipeline" ? (
                <div className="vct-chamber space-y-4 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="vct-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--vct-beam-text)]">
                      <VctIcon icon={Cpu} size="xs" />
                      FIG 3.1 · DISPLAY-LIST TO BEAM PIPELINE
                    </span>
                    <VctBadge tone="emerald">60.0 HZ</VctBadge>
                  </div>

                  {/* Pure-1px SVG Block Diagram */}
                  <div className="overflow-x-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-3">
                    <svg
                      viewBox="0 0 420 96"
                      fill="none"
                      className="h-28 w-full min-w-[360px]"
                      role="img"
                      aria-label="Vector display-list pipeline block diagram"
                    >
                      {[
                        { x: 8, title: "VEC RAM", sub: "16KB LIST", stroke: "var(--vct-beam)" },
                        {
                          x: 112,
                          title: "12B DAC",
                          sub: "4096×4096",
                          stroke: "var(--vct-emerald)",
                        },
                        { x: 216, title: "YOKE AMP", sub: "±42V SLEW", stroke: "var(--vct-amber)" },
                        { x: 320, title: "P31 CRT", sub: "1PX BEAM", stroke: "var(--vct-beam)" },
                      ].map((blk, i) => (
                        <g key={blk.title}>
                          <rect
                            x={blk.x}
                            y="22"
                            width="84"
                            height="52"
                            stroke={blk.stroke}
                            strokeWidth="1.2"
                          />
                          <text
                            x={blk.x + 42}
                            y="45"
                            textAnchor="middle"
                            fill="var(--vct-ink)"
                            fontSize="10"
                            fontFamily="monospace"
                          >
                            {blk.title}
                          </text>
                          <text
                            x={blk.x + 42}
                            y="61"
                            textAnchor="middle"
                            fill="var(--vct-ink-muted)"
                            fontSize="8.5"
                            fontFamily="monospace"
                          >
                            {blk.sub}
                          </text>
                          {i < 3 ? (
                            <polyline
                              points={`${blk.x + 84},48 ${blk.x + 104},48 ${blk.x + 99},44 ${blk.x + 104},48 ${blk.x + 99},52`}
                              stroke="var(--vct-emerald)"
                              strokeWidth="1.1"
                            />
                          ) : null}
                        </g>
                      ))}
                    </svg>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--vct-ink-sub)]">
                    {isZh
                      ? "与光栅帧缓冲逐像素扫描不同，VECTRA-82 处理器直接读取 16KB 矢量显示列表中的 MOVE_ABS / DRAW_VEC 操作码，经由双 12-bit DAC 驱动偏转放大器，使空心 1px 多边形在 60Hz 刷新下保持零闪烁清晰度。"
                      : "Unlike raster framebuffers scanning every pixel row, VECTRA-82 streams MOVE_ABS and DRAW_VEC opcodes from 16KB vector RAM through dual 12-bit DACs straight into magnetic deflection amps."}
                  </p>
                </div>
              ) : null}
            </article>

            {/* Right Live Appendable Oscilloscope Log Stream & Dispatch */}
            <aside className="min-w-0 lg:col-span-5">
              <div className="vct-chamber flex h-full flex-col justify-between gap-4 p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="vct-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--vct-beam-text)]">
                      <VctIcon icon={Terminal} size="sm" />
                      {isZh ? "示波器遥测日志流" : "OSCILLOSCOPE TELEMETRY LOG"}
                    </span>
                    <VctBadge tone="emerald">
                      <VctIcon icon={Activity} size="xs" />
                      {entries.length} MSG
                    </VctBadge>
                  </div>

                  {/* Scrollable Log Feed */}
                  <div className="max-h-72 space-y-2 overflow-y-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-3">
                    {entries.map((entry) => (
                      <div
                        key={entry.id}
                        className={`border-l-2 pl-2.5 text-[11.5px] leading-relaxed ${
                          entry.kind === "cmd"
                            ? "border-[var(--vct-beam)] text-[var(--vct-ink)]"
                            : "border-[var(--vct-emerald)] text-[var(--vct-ink-sub)]"
                        }`}
                      >
                        <div className="vct-mono flex items-center justify-between text-[10px] text-[var(--vct-ink-muted)]">
                          <span>
                            [{entry.ts}] {entry.kind === "cmd" ? "$ TX" : "▸ RX"}
                          </span>
                          <span className="text-[var(--vct-beam-text)]">{entry.tag}</span>
                        </div>
                        <div className="vct-mono mt-0.5">{isZh ? entry.textZh : entry.textEn}</div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Hardware Diagnostic Presets */}
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_DISPATCHES.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => appendDispatch(cmd)}
                        className="vct-mono vct-transition cursor-pointer border border-[var(--vct-border-strong)] px-2 py-1 text-[10px] font-semibold text-[var(--vct-beam-text)] hover:border-[var(--vct-beam)] hover:bg-[var(--vct-beam-soft)]"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Appendable Dispatch Command Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    appendDispatch(dispatchInput);
                  }}
                  className="space-y-2.5 border-t border-[var(--vct-border)] pt-3"
                >
                  <VctInput
                    label={isZh ? "发送示波器诊断指令" : "DISPATCH OSCILLOSCOPE OPCODE"}
                    value={dispatchInput}
                    onChange={(e) => setDispatchInput(e.target.value)}
                    placeholder={
                      isZh
                        ? "输入 EXEC_DEFLECT_TEST 或自定义探针..."
                        : "Type EXEC_DEFLECT_TEST or probe command..."
                    }
                  />
                  <div className="flex flex-wrap gap-2">
                    <VctButton type="submit" variant="solid" size="sm" className="flex-1">
                      <VctIcon icon={Send} size="xs" />
                      {isZh ? "发射并记录" : "DISPATCH & LOG"}
                    </VctButton>
                    <VctButton
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendDispatch(`EXEC_DEFLECT_TEST ${preset.id}`)}
                    >
                      <VctIcon icon={Play} size="xs" />
                      <VctIcon icon={Zap} size="xs" />
                      {isZh ? "快速扫描" : "QUICK SWEEP"}
                    </VctButton>
                  </div>
                  <div className="vct-mono flex items-center justify-between text-[10px] text-[var(--vct-ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <VctIcon icon={Radio} size="xs" />
                      SYNC 60.0 HZ
                    </span>
                    <span className="text-[var(--vct-emerald-text)]">0 CLIPPED VECTORS</span>
                  </div>
                </form>
              </div>
            </aside>
          </div>
        </VctWireframeBox>
      </div>
    </div>
  );
}
