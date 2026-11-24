import {
  Activity,
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  Radar,
  Radio,
  ShieldAlert,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwDeckEmblem,
  ArwFrame,
  ArwGauge,
  ArwIcon,
  ArwRadarDisplay,
  type ArwFrameVariant,
  type ArwLocale,
  type ArwRadarBlip,
} from "../primitives";

interface OrbitalSector {
  id: string;
  code: string;
  zh: string;
  en: string;
  flux: number;
  latency: string;
  inclination: string;
  x: number;
  y: number;
  tone: "cyan" | "amber" | "nominal";
}

const SECTORS: OrbitalSector[] = [
  {
    id: "SEC-04",
    code: "L1",
    zh: "拉格朗日中继站",
    en: "Lagrange L1 Relay",
    flux: 88,
    latency: "14.2 ms",
    inclination: "14.82°",
    x: 146,
    y: 58,
    tone: "cyan",
  },
  {
    id: "SEC-07",
    code: "CR",
    zh: "日冕光谱阵列",
    en: "Corona Spectrum Array",
    flux: 64,
    latency: "29.6 ms",
    inclination: "42.10°",
    x: 62,
    y: 132,
    tone: "amber",
  },
  {
    id: "SEC-11",
    code: "PQ",
    zh: "极轨量子信标",
    en: "Polar Quantum Beacon",
    flux: 95,
    latency: "8.4 ms",
    inclination: "89.40°",
    x: 142,
    y: 142,
    tone: "nominal",
  },
  {
    id: "SEC-14",
    code: "AP",
    zh: "远地点深空望远阵",
    en: "Apogee Deep-Space Array",
    flux: 79,
    latency: "21.8 ms",
    inclination: "63.05°",
    x: 66,
    y: 62,
    tone: "cyan",
  },
];

const FRAME_GALLERY: Array<{
  id: ArwFrameVariant;
  title: string;
  cut: string;
  zh: string;
  en: string;
  fitZh: string;
  fitEn: string;
}> = [
  {
    id: "octa",
    title: "FrameSVGOctagon",
    cut: "4× 45° CHAMFER",
    zh: "四隅对称八边形切角与对角锚点",
    en: "Symmetric 4-corner 45° bevels with dual anchor nodes",
    fitZh: "适用：遥测卡片、雷达视窗、核心摘要盒",
    fitEn: "Best for: Telemetry cards, radar docks, summary plates",
  },
  {
    id: "kranox",
    title: "FrameSVGKranox",
    cut: "20PX AEROSPACE WING",
    zh: "左上/右下 20px 重型斜切与加粗光学护翼",
    en: "Heavy top-left & bottom-right 20px aerospace diagonal wings",
    fitZh: "适用：舰桥主控甲板、关键任务终端",
    fitEn: "Best for: Command bridge heroes, primary tactical consoles",
  },
  {
    id: "nefrex",
    title: "FrameSVGNefrex",
    cut: "4-CORNER BRACKETS",
    zh: "开放侧翼光学括号，高密度表格与检视窗零压迫",
    en: "Open-flank luminous corner brackets for dense diagnostics",
    fitZh: "适用：侧栏检视器、设备状态列表",
    fitEn: "Best for: Diagnostics inspectors, side telemetry rails",
  },
  {
    id: "lines",
    title: "FrameSVGLines",
    cut: "TOP/BOTTOM RAILS",
    zh: "水平光束导轨与双端能量封口，轻盈划分区域",
    en: "Horizontal luminous energy rails with vertical tick caps",
    fitZh: "适用：顶部舰桥状态轨、横向仪表带",
    fitEn: "Best for: Bridge status headers, horizontal telemetry strips",
  },
  {
    id: "underline",
    title: "FrameSVGUnderline",
    cut: "DIAGONAL BASE FIN",
    zh: "强化底边发光基线与 45° 尾鳍，聚焦底部动作",
    en: "Illuminated structural baseline with 45° trailing diagonal fin",
    fitZh: "适用：动作横幅、编排序列器、次级提示框",
    fitEn: "Best for: Sequencer banners, action callouts, sub-panels",
  },
];

export default function ArwesSciFiFrameLanding({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<"nominal" | "override">("nominal");
  const [activeSector, setActiveSector] = React.useState("SEC-04");
  const [radarScan, setRadarScan] = React.useState(true);

  // Interactive Power Matrix controls
  const [corePower, setCorePower] = React.useState(84);
  const [shieldPower, setShieldPower] = React.useState(72);
  const [relayPower, setRelayPower] = React.useState(91);

  // Interactive 5-Frame Gallery comparator
  const [selectedFrame, setSelectedFrame] = React.useState<ArwFrameVariant>("kranox");

  const currentSector = SECTORS.find((s) => s.id === activeSector) ?? SECTORS[0];
  const currentFrameMeta = FRAME_GALLERY.find((f) => f.id === selectedFrame) ?? FRAME_GALLERY[1];
  const deckTone: "cyan" | "amber" = alertMode === "override" ? "amber" : "cyan";

  const radarBlips: ArwRadarBlip[] = SECTORS.map((s) => ({
    id: s.id,
    label: s.code,
    x: s.x,
    y: s.y,
    tone: s.tone,
  }));

  const PILLARS = [
    {
      icon: Compass,
      tag: "SVG 45°",
      title: isZh ? "五形态发光 SVG 切角拓扑" : "5 Illuminated SVG Topologies",
      desc: isZh
        ? "多边形裁剪叠合非缩放 SVG 矢量描边，完整覆盖 Octa、Kranox、Nefrex、Lines 与 Underline 科幻框架。"
        : "Polygonal clip paths meet non-scaling SVG strokes and corner anchor nodes across Octa, Kranox, Nefrex, Lines, and Underline frames.",
    },
    {
      icon: Zap,
      tag: "DUAL CHANNEL",
      title: isZh ? "电光青巡航 × 太阳琥珀覆盖" : "Electric Cyan × Solar Amber",
      desc: isZh
        ? "电光青（#26DAFD）主控常规轨道与矢量导航，太阳琥珀（#FFB833）瞬间接管高优警戒与权限覆盖。"
        : "Electric Cyan (#26DAFD) drives nominal navigation while Solar Amber (#FFB833) signals priority overrides with immediate spatial clarity.",
    },
    {
      icon: Activity,
      tag: "ANIMATOR",
      title: isZh ? "遥测扫描格栅与轨道雷达" : "Telemetry Grids & Live Radar",
      desc: isZh
        ? "20px 坐标点阵、细微扫描纹理与可交互轨道雷达向量图协同运作，塑造冷静克制的深空舰桥秩序。"
        : "20px coordinate dot-matrices, subtle scanline depth, and interactive orbital radar arcs establish calm aerospace command precision.",
    },
  ];

  function rebalanceMatrix(preset: "cruise" | "shield" | "overdrive") {
    if (preset === "cruise") {
      setCorePower(84);
      setShieldPower(72);
      setRelayPower(91);
      setAlertMode("nominal");
    } else if (preset === "shield") {
      setCorePower(68);
      setShieldPower(98);
      setRelayPower(76);
      setAlertMode("override");
    } else {
      setCorePower(96);
      setShieldPower(80);
      setRelayPower(99);
      setAlertMode("override");
    }
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Bridge Telemetry Rail */}
        <ArwFrame variant="lines" tone={deckTone} elevated>
          <nav
            aria-label={isZh ? "赫利俄斯舰桥顶栏" : "Helios bridge telemetry bar"}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <ArwDeckEmblem className="h-6 w-6 shrink-0" />
              <div className="min-w-0">
                <div className="arw-mono truncate text-xs font-bold tracking-[0.12em] text-[var(--arw-ink)]">
                  HELIOS ARWES DECK // OS-9.4
                </div>
                <div className="arw-mono text-[10.5px] text-[var(--arw-ink-muted)]">
                  {isZh
                    ? "轨道向量同步 · 扫描格栅激活 · 4 扇区在线"
                    : "ORBITAL VECTOR LOCK · TELEMETRY GRID ACTIVE · 4 SECTORS"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ArwBadge tone={alertMode === "override" ? "amber" : "nominal"}>
                {alertMode === "override"
                  ? isZh
                    ? "琥珀警戒覆盖"
                    : "AMBER OVERRIDE"
                  : isZh
                    ? "全舰桥稳态"
                    : "NOMINAL"}
              </ArwBadge>
              <ArwButton
                size="sm"
                variant={alertMode === "override" ? "cyan" : "amber"}
                onClick={() => setAlertMode((m) => (m === "nominal" ? "override" : "nominal"))}
              >
                <ArwIcon icon={ShieldAlert} size="xs" />
                <span>
                  {alertMode === "override"
                    ? isZh
                      ? "恢复青色稳态"
                      : "RESTORE CYAN"
                    : isZh
                      ? "触发琥珀警戒"
                      : "AMBER OVERRIDE"}
                </span>
              </ArwButton>
            </div>
          </nav>
        </ArwFrame>

        {/* Primary Hero Kranox Command Deck + Live Orbital Radar SVG */}
        <ArwFrame
          variant="kranox"
          tone={deckTone}
          pulse={alertMode === "override"}
          title={
            isZh
              ? "主控甲板 // 赫利俄斯轨道指挥与向量雷达"
              : "COMMAND BRIDGE // HELIOS ORBITAL DECK & RADAR"
          }
          tag={alertMode === "override" ? "PRIORITY // AMBER" : `LOCK // ${currentSector.id}`}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Command Headline & Interactive Power Matrix */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <ArwBadge tone="cyan">ARWES · SVG FRAMES</ArwBadge>
                <ArwBadge tone="amber">45° CHAMFER OPTICS</ArwBadge>
                <ArwBadge tone="nominal">INCL {currentSector.inclination}</ArwBadge>
              </div>

              <h1 className="arw-display text-[clamp(1.65rem,3.5vw,2.6rem)] leading-[1.12] font-bold tracking-[0.02em] text-[var(--arw-ink)]">
                {isZh
                  ? "参数化 45° 发光切角框体与双通道深空舰桥指挥界面。"
                  : "Illuminated 45-degree parametric SVG frames for futuristic command decks."}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--arw-ink-secondary)]">
                {isZh
                  ? "赫利俄斯星舰主控台采用深渊青黑（#021114 / #061C22）与电光青、太阳琥珀双通道照明，实时联动轨道向量雷达、能源分配矩阵与五形态 SVG 发光框体，还原精密冷静的深空指挥手感。"
                  : "Built on abyssal cyan-black (#021114 / #061C22) with Electric Cyan (#26DAFD) and Solar Amber (#FFB833) optics, Helios links live orbital trajectory radar, power distribution matrices, and five parametric SVG frame topologies."}
              </p>

              {/* Interactive Power Matrix Allocation */}
              <div
                style={{
                  borderColor: "var(--arw-border-subtle)",
                  backgroundColor: "var(--arw-bg-elevated)",
                }}
                className="space-y-3 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="arw-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--arw-cyan-text)]">
                    <ArwIcon icon={Cpu} size="xs" />
                    <span>{isZh ? "能源分配矩阵" : "BRIDGE POWER MATRIX"}</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <ArwButton size="sm" variant="cyan" onClick={() => rebalanceMatrix("cruise")}>
                      {isZh ? "巡航" : "CRUISE"}
                    </ArwButton>
                    <ArwButton size="sm" variant="amber" onClick={() => rebalanceMatrix("shield")}>
                      {isZh ? "护盾优先" : "SHIELD"}
                    </ArwButton>
                    <ArwButton
                      size="sm"
                      variant="ghost"
                      onClick={() => rebalanceMatrix("overdrive")}
                    >
                      {isZh ? "超频" : "OVERDRIVE"}
                    </ArwButton>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <ArwGauge
                    value={corePower}
                    tone={deckTone}
                    label={isZh ? "主核向量驱动 (CORE DRIVE)" : "PRIMARY CORE DRIVE"}
                  />
                  <ArwGauge
                    value={shieldPower}
                    tone="amber"
                    label={isZh ? "日冕偏导护盾 (CORONA SHIELD)" : "CORONA DEFLECTOR SHIELD"}
                  />
                  <ArwGauge
                    value={relayPower}
                    tone="nominal"
                    label={isZh ? "子空间光束阵列 (SUBSPACE ARRAY)" : "SUBSPACE RELAY ARRAY"}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <ArwButton
                    size="sm"
                    variant="cyan"
                    onClick={() => setCorePower((p) => (p >= 100 ? 52 : Math.min(100, p + 10)))}
                  >
                    <span>{isZh ? "核心增益 (+10%)" : "BOOST CORE (+10%)"}</span>
                    <ArwIcon icon={ArrowRight} size="xs" />
                  </ArwButton>
                  <ArwButton size="sm" variant="ghost" onClick={() => setRadarScan((s) => !s)}>
                    <ArwIcon icon={Radar} size="xs" />
                    <span>
                      {radarScan
                        ? isZh
                          ? "暂停雷达扫描"
                          : "HOLD RADAR SWEEP"
                        : isZh
                          ? "恢复雷达扫描"
                          : "RESUME RADAR"}
                    </span>
                  </ArwButton>
                </div>
              </div>
            </div>

            {/* Right Interactive Orbital Radar SVG + Sector Selector */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <ArwRadarDisplay
                tone={deckTone}
                scanning={radarScan}
                activeId={activeSector}
                blips={radarBlips}
                onSelectBlip={setActiveSector}
                caption={`HELIOS RADAR // ${currentSector.id}`}
              />

              <ArwFrame
                variant="nefrex"
                tone={deckTone}
                title={isZh ? "轨道扇区目标锁" : "ORBITAL SECTOR LOCK"}
                tag={currentSector.latency}
                elevated
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SECTORS.map((sec) => {
                    const active = sec.id === activeSector;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setActiveSector(sec.id)}
                        style={{
                          borderColor: active ? "var(--arw-border)" : "var(--arw-border-subtle)",
                          backgroundColor: active ? "var(--arw-cyan-soft)" : "var(--arw-bg-sunken)",
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border px-2.5 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--arw-focus)]"
                      >
                        <div className="min-w-0">
                          <div className="arw-mono text-[11px] font-bold text-[var(--arw-cyan-text)]">
                            {sec.id}
                          </div>
                          <div className="truncate text-[11px] text-[var(--arw-ink)]">
                            {isZh ? sec.zh : sec.en}
                          </div>
                        </div>
                        <span className="arw-mono shrink-0 text-[10px] text-[var(--arw-amber-text)]">
                          {sec.flux}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </ArwFrame>
            </div>
          </div>
        </ArwFrame>

        {/* Interactive 5-Frame Illuminated SVG Geometry Gallery */}
        <ArwFrame
          variant={selectedFrame}
          tone={deckTone}
          title={
            isZh
              ? "ARWES SVG 框体几何画廊 // 点击实时切换对比"
              : "ILLUMINATED SVG FRAME GALLERY // CLICK TO COMPARE LIVE"
          }
          tag={`ACTIVE // ${selectedFrame.toUpperCase()}`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[var(--arw-ink-secondary)]">
                <ArwIcon icon={Layers} size="xs" className="text-[var(--arw-cyan-text)]" />
                <span>
                  {isZh
                    ? `当前检视：${currentFrameMeta.title} — ${currentFrameMeta.fitZh}`
                    : `Inspecting ${currentFrameMeta.title} — ${currentFrameMeta.fitEn}`}
                </span>
              </span>
              <ArwBadge tone="cyan">{currentFrameMeta.cut}</ArwBadge>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {FRAME_GALLERY.map((item) => {
                const isSelected = selectedFrame === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedFrame(item.id)}
                    className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--arw-focus)]"
                  >
                    <ArwFrame
                      variant={item.id}
                      tone={isSelected ? "amber" : "cyan"}
                      pulse={isSelected}
                      elevated
                      className="h-full"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="arw-mono text-xs font-bold uppercase text-[var(--arw-ink)]">
                            {item.id}
                          </span>
                          <ArwIcon
                            icon={Radio}
                            size="xs"
                            className={
                              isSelected
                                ? "text-[var(--arw-amber-text)]"
                                : "text-[var(--arw-cyan-text)]"
                            }
                          />
                        </div>
                        <div className="arw-mono text-[10px] text-[var(--arw-cyan-text)]">
                          {item.cut}
                        </div>
                        <p className="text-[11px] leading-relaxed text-[var(--arw-ink-secondary)]">
                          {isZh ? item.zh : item.en}
                        </p>
                      </div>
                    </ArwFrame>
                  </button>
                );
              })}
            </div>
          </div>
        </ArwFrame>

        {/* Three Sci-Fi Movement Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <ArwFrame key={item.tag} variant="octa" tone="cyan" elevated>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    borderColor: "var(--arw-border)",
                    backgroundColor: "var(--arw-cyan-soft)",
                    color: "var(--arw-cyan-text)",
                  }}
                  className="flex h-9 w-9 items-center justify-center border"
                >
                  <ArwIcon icon={item.icon} size="md" />
                </span>
                <ArwBadge tone="cyan">{item.tag}</ArwBadge>
              </div>
              <h2 className="arw-display text-base font-bold text-[var(--arw-ink)]">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                {item.desc}
              </p>
            </ArwFrame>
          ))}
        </section>
      </div>
    </div>
  );
}
