import {
  Activity,
  Box,
  Check,
  Copy,
  Crosshair,
  Gauge,
  Grid3X3,
  Layers,
  Radio,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctHorizonMesh,
  VctIcon,
  VctPolyMark,
  VctScopePlot,
  VctToggle,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctGridDensity,
  type VctLocale,
  type VctPolyShape,
  type VctScanSpeed,
} from "../primitives";

interface ShapeTelemetry {
  id: VctPolyShape;
  zh: string;
  en: string;
  vertices: number;
  edges: number;
  drawUs: number;
  origin: string;
  noteZh: string;
  noteEn: string;
}

const SHAPE_LIBRARY: ShapeTelemetry[] = [
  {
    id: "octahedron",
    zh: "正八面体",
    en: "OCTAHEDRON",
    vertices: 6,
    edges: 12,
    drawUs: 48,
    origin: "X:+000 Y:+042 Z:-120",
    noteZh: "经典 1982 矢量信标几何，极低偏转耗时，适合 60Hz 稳定旋转。",
    noteEn: "Classic 1982 vector beacon polyhedron with minimal beam deflection load.",
  },
  {
    id: "cycle-grid",
    zh: "光轨线框",
    en: "LIGHT CYCLE",
    vertices: 28,
    edges: 42,
    drawUs: 136,
    origin: "X:-014 Y:+008 Z:-095",
    noteZh: "双椭圆轮毂与尾迹光束线框，模拟高速轨迹偏转。",
    noteEn: "Twin elliptical wheel arcs with trailing emitter vector path.",
  },
  {
    id: "torus",
    zh: "轨道环面",
    en: "ORBIT TORUS",
    vertices: 48,
    edges: 96,
    drawUs: 310,
    origin: "X:+084 Y:+018 Z:-190",
    noteZh: "多经纬椭圆嵌套环面，用于测试高密度 CRT 束流带宽。",
    noteEn: "Concentric orbital wireframe rings testing high-density DAC slew rate.",
  },
  {
    id: "canyon",
    zh: "矢量峡谷",
    en: "VECTOR CANYON",
    vertices: 74,
    edges: 118,
    drawUs: 382,
    origin: "X:+000 Y:-024 Z:-420",
    noteZh: "纵深透视峡谷走廊与中心锁定门框，再现 1982 矢量街机纵深飞行视角。",
    noteEn: "Receding perspective canyon trench with central amber targeting gate.",
  },
];

const LISSAJOUS_RATIOS = [
  { id: "1:2", a: 1, b: 2, freq: "440 / 880 Hz", label: "1:2" },
  { id: "2:3", a: 2, b: 3, freq: "520 / 780 Hz", label: "2:3" },
  { id: "3:4", a: 3, b: 4, freq: "600 / 800 Hz", label: "3:4" },
  { id: "5:4", a: 5, b: 4, freq: "1000 / 800 Hz", label: "5:4" },
] as const;

const SPEC_CARDS = [
  {
    id: "dac",
    code: "DAC · 12-BIT",
    tone: "cyan" as const,
    icon: Crosshair,
    title: { zh: "4096×4096 电子束寻址", en: "4096×4096 Beam Addressing" },
    desc: {
      zh: "零像素锯齿、零实心色块，电子束沿数学坐标直接偏转绘制 1px 发光折线。",
      en: "Zero raster staircases or solid blobs — electrostatic & magnetic yokes draw razor 1px lines directly between XY coordinates.",
    },
    metric: "16.6 MS / 60 HZ",
  },
  {
    id: "mesh",
    code: "MESH · 3D",
    tone: "emerald" as const,
    icon: Grid3X3,
    title: { zh: "实时透视地平线网格", en: "Perspective Horizon Wire Mesh" },
    desc: {
      zh: "支持三档网格密度、三档巡航速率与一键冻结扫描，精确呈现 1982 空间纵深。",
      en: "Live mesh density, sweep speed, and horizon freeze controls reproduce authentic 1982 3D vector perspective.",
    },
    metric: "P31 / P11 CRT",
  },
  {
    id: "scope",
    code: "TEK · 4010",
    tone: "amber" as const,
    icon: Activity,
    title: { zh: "双通道 XY 利萨如示波台", en: "Dual-Beam XY Oscilloscope" },
    desc: {
      zh: "内置 1:2 / 2:3 / 3:4 / 5:4 谐波信号发生器，实时切换磷光青与矢量翡翠双电子束。",
      en: "Built-in harmonic generator (1:2 to 5:4) with quadrature phase lock and live Cyan / Emerald phosphor selection.",
    },
    metric: "CH1 + CH2 LOCK",
  },
];

export default function CyberWireframeVectorLanding({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [shape, setShape] = React.useState<VctPolyShape>("octahedron");
  const [density, setDensity] = React.useState<VctGridDensity>("med");
  const [speed, setSpeed] = React.useState<VctScanSpeed>("normal");
  const [showGrid, setShowGrid] = React.useState(true);
  const [animated, setAnimated] = React.useState(true);

  // Live XY Oscilloscope Lissajous Plotter state
  const [ratioId, setRatioId] = React.useState<(typeof LISSAJOUS_RATIOS)[number]["id"]>("2:3");
  const [phaseDeg, setPhaseDeg] = React.useState<0 | 45 | 90>(45);
  const [dualBeam, setDualBeam] = React.useState(true);

  // Calligraphic Boot Console state
  const [copied, setCopied] = React.useState(false);
  const [bootLog, setBootLog] = React.useState<string[]>([
    "[00.004s] INIT VECTRA-82 CALLIGRAPHIC ENGINE · REV 2.4",
    "[00.018s] HV ANODE 14.2kV NOMINAL · DEFLECTION YOKE CALIBRATED",
    "[00.031s] LOCKED 60.0Hz V-SYNC · ZERO SOLID FILL ENFORCED",
  ]);

  const activeShape = SHAPE_LIBRARY.find((s) => s.id === shape) ?? SHAPE_LIBRARY[0];
  const activeRatio = LISSAJOUS_RATIOS.find((r) => r.id === ratioId) ?? LISSAJOUS_RATIOS[1];

  const bootCmd = `vectra82 boot --beam ${beam} --mesh ${shape} --grid ${density} --speed ${speed} --lissajous ${ratioId}`;

  function handleCopy() {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(bootCmd).catch(() => {});
    }
    window.setTimeout(() => setCopied(false), 1600);
  }

  function handleRunBoot(customLabel?: string) {
    const line =
      customLabel ??
      `[EXEC] DRAW_VEC ${shape.toUpperCase()} (${activeShape.vertices}V/${activeShape.edges}E · ${activeShape.drawUs}µs) · SCOPE ${ratioId} @ ${phaseDeg}°`;
    setBootLog((prev) => [...prev.slice(-4), line]);
  }

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        {/* Top Calligraphic Vector Console Nav */}
        <nav
          aria-label={isZh ? "矢量控制台顶部栏" : "Vectra-82 console navigation"}
          className="vct-wireframe flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <VctPolyMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="vct-display text-sm font-bold text-[var(--vct-ink)]">
                {isZh ? "矢量 82 · VECTRA-82 示波控制台" : "VECTRA-82 CALLIGRAPHIC ENGINE"}
              </div>
              <div className="vct-mono text-[10px] tracking-[0.1em] text-[var(--vct-ink-muted)]">
                VECTREX / TEKTRONIX 4010 · 1PX VECTOR CRT
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <VctBadge tone="emerald">
              <span className="vct-beam-blink h-1.5 w-1.5 bg-[var(--vct-emerald)]" />
              60.0 HZ LOCK
            </VctBadge>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>
        </nav>

        {/* Primary Hero: Interactive 3D Wireframe Stage + Hardware Controls */}
        <VctWireframeBox active className="p-5 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <VctBadge tone="cyan">CRT · 1982 VECTOR</VctBadge>
                <VctBadge tone="amber">{activeShape.drawUs} µS DRAW</VctBadge>
                <VctBadge tone="emerald">FILL: NONE</VctBadge>
              </div>

              <h1 className="vct-display text-2xl leading-[1.14] font-bold text-[var(--vct-ink)] sm:text-4xl">
                {isZh
                  ? "以 1px 发光矢量电子束，在阴极黑幕刻画三维线框空间。"
                  : "Razor 1px electron beams across pitch cathode black."}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--vct-ink-sub)]">
                {isZh
                  ? "再现 1982 Vectrex 矢量显示系统与 Tektronix 4010 荧光存储示波器：每一座多面体、透视地平线网与利萨如曲线皆由 1px 矢量线段直接偏转绘出，拒绝任何实心渐变块或高斯毛玻璃。"
                  : "Inspired by 1982 Vectrex calligraphic consoles and Tektronix 4010 storage oscilloscopes. Every polyhedron, perspective horizon wire mesh, and Lissajous sweep is drawn purely in 1px vector strokes with zero solid blobs."}
              </p>

              {/* 4-Geometry Wireframe Selector */}
              <div className="vct-chamber space-y-2.5 p-3.5">
                <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-muted)]">
                  <span>{isZh ? "三维纯线框模型 (4 组)" : "3D WIREFRAME STAGE (4 MESHES)"}</span>
                  <span className="text-[var(--vct-beam-text)]">{activeShape.origin}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SHAPE_LIBRARY.map((item) => (
                    <VctButton
                      key={item.id}
                      size="sm"
                      variant={shape === item.id ? "solid" : "outline"}
                      onClick={() => setShape(item.id)}
                    >
                      <VctIcon icon={Box} size="xs" />
                      <span className="truncate">{isZh ? item.zh : item.en}</span>
                    </VctButton>
                  ))}
                </div>
                <p className="text-xs text-[var(--vct-ink-muted)]">
                  {isZh ? activeShape.noteZh : activeShape.noteEn}
                </p>
              </div>

              {/* Wireframe Density, Scan Speed & Horizon Grid Controls */}
              <div className="vct-chamber grid gap-3 p-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="vct-mono flex items-center gap-1.5 text-[10.5px] text-[var(--vct-ink-muted)]">
                    <VctIcon icon={Layers} size="xs" />
                    <span>{isZh ? "透视网格密度" : "MESH DENSITY"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["low", "med", "high"] as VctGridDensity[]).map((d) => (
                      <VctButton
                        key={d}
                        size="sm"
                        variant={density === d ? "solid" : "muted"}
                        onClick={() => setDensity(d)}
                      >
                        {d.toUpperCase()}
                      </VctButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="vct-mono flex items-center gap-1.5 text-[10.5px] text-[var(--vct-ink-muted)]">
                    <VctIcon icon={Gauge} size="xs" />
                    <span>{isZh ? "地平线扫描速率" : "SCAN SPEED"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["slow", "normal", "fast"] as VctScanSpeed[]).map((sp) => (
                      <VctButton
                        key={sp}
                        size="sm"
                        variant={speed === sp ? "solid" : "muted"}
                        onClick={() => setSpeed(sp)}
                      >
                        {sp === "normal" ? "STD" : sp.toUpperCase()}
                      </VctButton>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <VctButton variant="outline" onClick={() => setAnimated((v) => !v)}>
                  <VctIcon icon={Radio} size="sm" />
                  {animated
                    ? isZh
                      ? "冻结地平线扫描"
                      : "FREEZE SWEEP"
                    : isZh
                      ? "启动透视扫描"
                      : "ENGAGE SWEEP"}
                </VctButton>
                <VctButton variant="muted" onClick={() => setShowGrid((g) => !g)}>
                  <VctIcon icon={Grid3X3} size="sm" />
                  {showGrid
                    ? isZh
                      ? "隐藏地平线网"
                      : "HIDE HORIZON GRID"
                    : isZh
                      ? "显示地平线网"
                      : "SHOW HORIZON GRID"}
                </VctButton>
                <VctButton variant="solid" onClick={() => handleRunBoot()}>
                  <VctIcon icon={Zap} size="sm" />
                  {isZh ? "发射偏转帧" : "PULSE FRAME"}
                </VctButton>
              </div>
            </div>

            {/* Right Live 3D Perspective Wire Mesh Stage + Telemetry Readout */}
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <VctHorizonMesh
                shape={shape}
                animated={animated}
                density={density}
                speed={speed}
                showGrid={showGrid}
                label={`VECTRA-82 · ${activeShape.en} · ${activeShape.vertices}V/${activeShape.edges}E`}
              />

              {/* Real-Time Geometry Telemetry Strip */}
              <div className="grid grid-cols-3 gap-2">
                <div className="vct-chamber px-3 py-2">
                  <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                    {isZh ? "顶点 / 矢量边" : "VERTICES / EDGES"}
                  </div>
                  <div className="vct-mono mt-0.5 text-sm font-bold text-[var(--vct-beam-text)]">
                    {activeShape.vertices} / {activeShape.edges}
                  </div>
                </div>
                <div className="vct-chamber px-3 py-2">
                  <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                    {isZh ? "束流偏转耗时" : "DEFLECTION TIME"}
                  </div>
                  <div className="vct-mono mt-0.5 text-sm font-bold text-[var(--vct-emerald-text)]">
                    {activeShape.drawUs} µs
                  </div>
                </div>
                <div className="vct-chamber px-3 py-2">
                  <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                    {isZh ? "电子束通道" : "BEAM CHANNEL"}
                  </div>
                  <div className="vct-mono mt-0.5 text-sm font-bold text-[var(--vct-amber-text)]">
                    {beam.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Calligraphic Boot Console */}
              <div className="vct-chamber space-y-2.5 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--vct-border)] pb-2">
                  <div className="vct-mono flex min-w-0 items-center gap-2 overflow-x-auto text-xs text-[var(--vct-ink-sub)]">
                    <VctIcon icon={Terminal} size="xs" className="text-[var(--vct-beam-text)]" />
                    <code className="whitespace-nowrap">{bootCmd}</code>
                  </div>
                  <VctButton size="sm" variant="outline" onClick={handleCopy}>
                    <VctIcon icon={copied ? Check : Copy} size="xs" />
                    {copied ? (isZh ? "已复制" : "COPIED") : isZh ? "复制" : "COPY"}
                  </VctButton>
                </div>
                <div className="vct-mono space-y-1 text-[11px] leading-relaxed">
                  {bootLog.map((line, i) => (
                    <div
                      key={`boot-${i}`}
                      className={
                        line.startsWith("[EXEC]")
                          ? "text-[var(--vct-emerald-text)]"
                          : "text-[var(--vct-ink-muted)]"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </VctWireframeBox>

        {/* Live XY Oscilloscope Lissajous SVG Plotter Section */}
        <VctWireframeBox className="p-5 sm:p-6">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="vct-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--vct-emerald-text)]">
                    XY OSCILLOSCOPE · HARMONIC PLOTTER
                  </div>
                  <h2 className="vct-display mt-0.5 text-lg font-bold text-[var(--vct-ink)] sm:text-xl">
                    {isZh ? "实时 XY 利萨如示波器绘图台" : "Live XY Oscilloscope Lissajous Plotter"}
                  </h2>
                </div>
                <VctBadge tone="cyan">{activeRatio.freq}</VctBadge>
              </div>

              <VctScopePlot
                ratioA={activeRatio.a}
                ratioB={activeRatio.b}
                phaseDeg={phaseDeg}
                dualBeam={dualBeam}
              />
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="vct-chamber space-y-3 p-4">
                <div className="vct-mono flex items-center justify-between text-xs text-[var(--vct-ink-sub)]">
                  <span>{isZh ? "选择 X:Y 谐波频率比" : "SELECT X:Y FREQUENCY RATIO"}</span>
                  <span className="text-[var(--vct-beam-text)]">
                    fX:{activeRatio.a} / fY:{activeRatio.b}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LISSAJOUS_RATIOS.map((r) => (
                    <VctButton
                      key={r.id}
                      size="sm"
                      variant={ratioId === r.id ? "solid" : "outline"}
                      onClick={() => {
                        setRatioId(r.id);
                        handleRunBoot(
                          `[SCOPE] LOCKED LISSAJOUS ${r.id} (${r.freq}) @ ${phaseDeg}°`
                        );
                      }}
                    >
                      {r.label}
                    </VctButton>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--vct-border)] pt-3">
                  <span className="vct-mono text-[11px] text-[var(--vct-ink-muted)]">
                    {isZh ? "正交相位角 (δ)" : "PHASE SHIFT (δ)"}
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
                      isZh
                        ? "双电子束正交叠加 (CH2 矢量翡翠)"
                        : "Dual-Beam Emerald Quadrature (CH2)"
                    }
                    description={
                      isZh
                        ? "以 90° 相差叠加第二条 1px 示波束，实时观测谐波包络。"
                        : "Superimposes a 90° quadrature Vector Emerald trace across the CRT graticule."
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { k: "X-AMP", v: "±5.00 V" },
                  { k: "Y-AMP", v: "±5.00 V" },
                  { k: "PHASE", v: `${phaseDeg}°` },
                  { k: "BEAM", v: dualBeam ? "DUAL" : "SINGLE" },
                ].map((m) => (
                  <div key={m.k} className="vct-chamber px-3 py-2 text-center">
                    <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">{m.k}</div>
                    <div className="vct-mono mt-0.5 text-xs font-bold text-[var(--vct-emerald-text)]">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </VctWireframeBox>

        {/* Three Vector Hardware Spec Matrix Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {SPEC_CARDS.map((card) => (
            <VctWireframeBox key={card.id} className="flex flex-col justify-between gap-3 p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <VctBadge tone={card.tone}>{card.code}</VctBadge>
                  <span className="vct-mono text-xs font-semibold text-[var(--vct-ink-muted)]">
                    {card.metric}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[var(--vct-ink)]">
                  <VctIcon icon={card.icon} size="md" className="text-[var(--vct-beam-text)]" />
                  <h2 className="vct-display text-base font-bold">
                    {isZh ? card.title.zh : card.title.en}
                  </h2>
                </div>
                <p className="text-xs leading-relaxed text-[var(--vct-ink-sub)]">
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </div>
            </VctWireframeBox>
          ))}
        </div>
      </div>
    </div>
  );
}
