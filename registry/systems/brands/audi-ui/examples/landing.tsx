import {
  ArrowRight,
  BatteryCharging,
  Bookmark,
  Compass,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AudBadge,
  AudButton,
  AudIcon,
  AudModeTabs,
  AudRule,
  AudSectionHeader,
  AudTelemetryRing,
  AudTorqueSplitBar,
  VorsprungMark,
} from "../primitives";

type TrimKey = "performance" | "long-range" | "rs-track";
type BeamMode = "highway" | "urban" | "alpine";

interface TrimSpec {
  id: TrimKey;
  label: { zh: string; en: string };
  code: string;
  zeroHundred: string;
  outputKw: string;
  rangeKm: number;
  chargeMin: string;
  frontPct: number;
  torqueNm: number;
  regenKw: number;
  socDemo: number;
  summary: { zh: string; en: string };
}

const TRIMS: Record<TrimKey, TrimSpec> = {
  performance: {
    id: "performance",
    label: { zh: "800V 精进性能版", en: "800V Performance" },
    code: "GT-e Q480",
    zeroHundred: "3.1 s",
    outputKw: "480 kW",
    rangeKm: 564,
    chargeMin: "18 min",
    frontPct: 42,
    torqueNm: 640,
    regenKw: 92,
    socDemo: 84,
    summary: {
      zh: "双碳化硅逆变器与主动气压悬架平衡日常豪华巡航与山路矢量抓地，800V 架构支持 270 kW 稳定快充。",
      en: "Dual SiC inverters and active air suspension balance quiet grand touring with instant axle vectoring and 270 kW 800V charging.",
    },
  },
  "long-range": {
    id: "long-range",
    label: { zh: "长续航巡航版", en: "Grand Tourer LR" },
    code: "GT-e LR640",
    zeroHundred: "4.2 s",
    outputKw: "365 kW",
    rangeKm: 648,
    chargeMin: "19 min",
    frontPct: 58,
    torqueNm: 510,
    regenKw: 105,
    socDemo: 91,
    summary: {
      zh: "前轴电磁离合器高速巡航自动脱开，风阻系数低至 Cd 0.21，实现跨城 648 km WLTP 实测续航。",
      en: "Front-axle decoupling clutch disengages at motorway speeds with a Cd 0.21 aero shell for 648 km WLTP grand-touring range.",
    },
  },
  "rs-track": {
    id: "rs-track",
    label: { zh: "赛道标定版", en: "Ingolstadt Track" },
    code: "GT-e TR620",
    zeroHundred: "2.6 s",
    outputKw: "620 kW",
    rangeKm: 512,
    chargeMin: "17 min",
    frontPct: 32,
    torqueNm: 820,
    regenKw: 118,
    socDemo: 79,
    summary: {
      zh: "后轴偏置 68% 扭矩分配配碳陶复合制动与双阀电子阻尼，专为高速弯道出弯牵引力与连续圈速热稳定打造。",
      en: "68% rear-biased torque vectoring paired with carbon-ceramic rotors and dual-valve dampers built for repeatable circuit thermal stability.",
    },
  },
};

const BEAM_PROFILES: Record<
  BeamMode,
  {
    label: { zh: string; en: string };
    rangeM: number;
    segments: number;
    angleDeg: number;
    desc: { zh: string; en: string };
    spreadY: number;
  }
> = {
  highway: {
    label: { zh: "高速激光远光", en: "Highway Laser" },
    rangeM: 600,
    segments: 64,
    angleDeg: 18,
    desc: {
      zh: "车速高于 70 km/h 自动激活高密度中心激光束，最远照明距离达 600 米并精准遮蔽对向车窗。",
      en: "Activates focused laser core above 70 km/h with 600 m throw and pixel-level glare masking for oncoming traffic.",
    },
    spreadY: 16,
  },
  urban: {
    label: { zh: "城区广角矩阵", en: "Urban Wide" },
    rangeM: 180,
    segments: 48,
    angleDeg: 52,
    desc: {
      zh: "加宽两侧路肩与斑马线照明通道，在低速路口自动投射地面行进光毯指引。",
      en: "Broadens curb and crosswalk illumination while projecting subtle lane guidance carpets at urban intersections.",
    },
    spreadY: 38,
  },
  alpine: {
    label: { zh: "山路随动弯道", en: "Alpine Cornering" },
    rangeM: 340,
    segments: 64,
    angleDeg: 34,
    desc: {
      zh: "结合导航曲率与方向盘转角提前 1.2 秒偏转光轴，清晰照亮发卡弯出弯切点。",
      en: "Pre-steers beam axis 1.2 s ahead using map curvature and steering angle to illuminate hairpin apexes cleanly.",
    },
    spreadY: 26,
  },
};

const SPEC_MATRIX = [
  {
    param: { zh: "高压电驱架构", en: "High-Voltage Architecture" },
    perf: "800V SiC · 270 kW DC",
    lr: "800V SiC · 255 kW DC",
    track: "800V Dual-SiC · 290 kW DC",
  },
  {
    param: { zh: "quattro 轴间响应", en: "quattro Vectoring Latency" },
    perf: "4.2 ms · 42:58",
    lr: "6.0 ms · 58:42",
    track: "2.8 ms · 32:68",
  },
  {
    param: { zh: "空气动力学 Cd", en: "Aerodynamic Drag (Cd)" },
    perf: "0.22 (Active Vent)",
    lr: "0.21 (Aero Blade)",
    track: "0.24 (High Downforce)",
  },
  {
    param: { zh: "虚拟座舱刷新率", en: "Virtual Cockpit Refresh" },
    perf: "120 Hz OLED · 2880×1080",
    lr: "120 Hz OLED · 2880×1080",
    track: "120 Hz OLED · Track HUD",
  },
];

export default function AudiUiLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [trim, setTrim] = React.useState<TrimKey>("performance");
  const [beam, setBeam] = React.useState<BeamMode>("highway");
  const [bookmarked, setBookmarked] = React.useState<TrimKey[]>(["performance"]);

  const activeTrim = TRIMS[trim];
  const activeBeam = BEAM_PROFILES[beam];
  const isSaved = bookmarked.includes(trim);

  const toggleSave = () => {
    setBookmarked((prev) =>
      prev.includes(trim) ? prev.filter((item) => item !== trim) : [...prev, trim]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--aud-bg)",
        color: "var(--aud-ink)",
        fontFamily: "var(--aud-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Architectural Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <VorsprungMark
            subtitle={
              isZh
                ? "《精进智驾座舱》· 800V 旗舰电驱架构"
                : "INGOLSTADT MOBILITY · 800V FLAGSHIP GT"
            }
          />
          <div className="flex flex-wrap items-center gap-2">
            <AudBadge tone="laser" dot>
              {activeTrim.code}
            </AudBadge>
            <AudButton
              variant={isSaved ? "mono" : "default"}
              size="sm"
              leftIcon={<AudIcon icon={Bookmark} size="xs" />}
              onClick={toggleSave}
            >
              {isSaved
                ? isZh
                  ? `已收藏配置 (${bookmarked.length})`
                  : `Saved (${bookmarked.length})`
                : isZh
                  ? "收藏此版本"
                  : "Save Spec"}
            </AudButton>
            <AudButton
              variant="primary"
              size="sm"
              leftIcon={<AudIcon icon={ArrowRight} size="xs" />}
            >
              {isZh ? "预约座舱实测" : "Book Cockpit Drive"}
            </AudButton>
          </div>
        </header>

        <AudRule laserLead />

        {/* Powertrain Trim Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AudModeTabs
            ariaLabel={isZh ? "旗舰动力版本选择" : "Flagship powertrain trim selector"}
            value={trim}
            onChange={setTrim}
            tabs={[
              {
                id: "performance",
                label: isZh ? TRIMS.performance.label.zh : TRIMS.performance.label.en,
                meta: "3.1 s",
              },
              {
                id: "long-range",
                label: isZh ? TRIMS["long-range"].label.zh : TRIMS["long-range"].label.en,
                meta: "648 km",
              },
              {
                id: "rs-track",
                label: isZh ? TRIMS["rs-track"].label.zh : TRIMS["rs-track"].label.en,
                meta: "620 kW",
              },
            ]}
          />
          <span
            style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
            className="aud-tabular text-[11px] uppercase"
          >
            {isZh ? "MODEL YEAR 2026 · 纯电四驱" : "MODEL YEAR 2026 · ELECTRIC QUATTRO"}
          </span>
        </div>

        {/* Hero Architectural Split */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <AudBadge tone="quattro">QUATTRO E-VECTOR</AudBadge>
                <AudBadge tone="regen">
                  {isZh ? `回收峰值 -${activeTrim.regenKw} kW` : `REGEN -${activeTrim.regenKw} kW`}
                </AudBadge>
              </div>
              <h1 className="aud-display text-[28px] font-bold sm:text-[38px]">
                {isZh
                  ? "以建筑级秩序，重塑 800V 虚拟座舱与电驱精度"
                  : "Architectural clarity for 800V electric quattro precision."}
              </h1>
              <p
                style={{ color: "var(--aud-ink-secondary)" }}
                className="max-w-prose text-[14.5px] leading-[1.72]"
              >
                {isZh ? activeTrim.summary.zh : activeTrim.summary.en}
              </p>
            </div>

            {/* 4-Column Razor-Rule Telemetry KPI Bar */}
            <div
              style={{ borderColor: "var(--aud-rule)" }}
              className="grid grid-cols-2 gap-px border bg-[var(--aud-rule)] sm:grid-cols-4"
            >
              {[
                { k: isZh ? "0–100 加速" : "0–100 KM/H", v: activeTrim.zeroHundred },
                { k: isZh ? "综合峰值功率" : "PEAK OUTPUT", v: activeTrim.outputKw },
                { k: isZh ? "WLTP 续航" : "WLTP RANGE", v: `${activeTrim.rangeKm} km` },
                { k: isZh ? "10–80% 快充" : "10–80% DC", v: activeTrim.chargeMin },
              ].map((kpi) => (
                <div
                  key={kpi.k}
                  style={{ backgroundColor: "var(--aud-surface)" }}
                  className="min-w-0 p-3.5"
                >
                  <div
                    style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                    className="text-[10px] font-bold tracking-[0.08em] uppercase"
                  >
                    {kpi.k}
                  </div>
                  <div
                    style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-mono)" }}
                    className="aud-tabular mt-1.5 text-[18px] font-bold sm:text-[20px]"
                  >
                    {kpi.v}
                  </div>
                </div>
              ))}
            </div>

            <AudTorqueSplitBar
              frontPct={activeTrim.frontPct}
              frontLabel={isZh ? "前轴输出" : "FRONT AXLE"}
              rearLabel={isZh ? "后轴输出" : "REAR AXLE"}
              totalNm={activeTrim.torqueNm}
            />
          </div>

          {/* Right 5 Columns: Live Radial Telemetry Preview + Matrix Beam Preview */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <AudTelemetryRing
                value={100 - activeTrim.frontPct}
                max={100}
                displayValue={`${activeTrim.frontPct}:${100 - activeTrim.frontPct}`}
                unit="F/R %"
                label={isZh ? "轴间矢量配比" : "Axle Vectoring"}
                sublabel={`${activeTrim.torqueNm} Nm`}
                tone="laser"
                secondaryPct={activeTrim.frontPct}
                secondaryTone="quattro"
                size={124}
              />
              <AudTelemetryRing
                value={activeTrim.socDemo}
                max={100}
                displayValue={`${activeTrim.socDemo}%`}
                unit={`${activeTrim.rangeKm} km`}
                label={isZh ? "800V 电池状态" : "800V Pack SoC"}
                sublabel={isZh ? "快充 270 kW 就绪" : "270 kW DC Ready"}
                tone="regen"
                size={124}
              />
            </div>

            {/* Interactive Matrix LED Optical Beam Card */}
            <div
              style={{
                backgroundColor: "var(--aud-surface)",
                borderColor: "var(--aud-border)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.1em] uppercase"
                >
                  <AudIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "数字矩阵光束光学演示" : "DIGITAL MATRIX BEAM OPTICS"}</span>
                </span>
                <span
                  style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                  className="aud-tabular text-[11px]"
                >
                  {activeBeam.rangeM}m · {activeBeam.segments} SEG
                </span>
              </div>

              <svg
                viewBox="0 0 300 96"
                className="h-auto w-full border"
                style={{
                  backgroundColor: "var(--aud-surface-inset)",
                  borderColor: "var(--aud-border)",
                }}
                role="img"
                aria-label={isZh ? activeBeam.label.zh : activeBeam.label.en}
              >
                {/* Calibration horizon grid */}
                <line
                  x1="0"
                  y1="48"
                  x2="300"
                  y2="48"
                  stroke="var(--aud-grid-line)"
                  strokeWidth="1"
                />
                <line
                  x1="90"
                  y1="0"
                  x2="90"
                  y2="96"
                  stroke="var(--aud-grid-line)"
                  strokeWidth="1"
                />
                <line
                  x1="190"
                  y1="0"
                  x2="190"
                  y2="96"
                  stroke="var(--aud-grid-line)"
                  strokeWidth="1"
                />
                {/* Optical light cone */}
                <polygon
                  points={`24,48 286,${48 - activeBeam.spreadY} 286,${48 + activeBeam.spreadY}`}
                  fill="var(--aud-quattro-soft)"
                  stroke="var(--aud-quattro)"
                  strokeWidth="1.2"
                />
                {/* Core progressive laser beam */}
                <line
                  x1="24"
                  y1="48"
                  x2={beam === "highway" ? "288" : beam === "alpine" ? "236" : "180"}
                  y2={beam === "alpine" ? "36" : "48"}
                  stroke="var(--aud-primary)"
                  strokeWidth="2.2"
                />
                {/* Emitter head */}
                <rect x="14" y="42" width="12" height="12" fill="var(--aud-ink)" />
                <text
                  x="284"
                  y="88"
                  textAnchor="end"
                  fill="var(--aud-ink-muted)"
                  fontSize="9"
                  fontFamily="var(--aud-font-mono)"
                >
                  {activeBeam.angleDeg}° FOV · {activeBeam.rangeM}M
                </text>
              </svg>

              <div className="flex flex-wrap gap-1.5">
                {(["highway", "urban", "alpine"] as const).map((mode) => (
                  <AudButton
                    key={mode}
                    variant={beam === mode ? "primary" : "default"}
                    size="sm"
                    onClick={() => setBeam(mode)}
                  >
                    {isZh ? BEAM_PROFILES[mode].label.zh : BEAM_PROFILES[mode].label.en}
                  </AudButton>
                ))}
              </div>
              <p
                style={{ color: "var(--aud-ink-secondary)" }}
                className="text-[12.5px] leading-relaxed"
              >
                {isZh ? activeBeam.desc.zh : activeBeam.desc.en}
              </p>
            </div>
          </div>
        </section>

        {/* Engineering Pillars + Comparison Table */}
        <section className="space-y-4">
          <AudSectionHeader
            kicker={isZh ? "02 · 800V 平台规格对比" : "02 · 800V ARCHITECTURE SPECS"}
            title={
              isZh ? "三款动力总成工程参数矩阵" : "Powertrain Engineering Specification Matrix"
            }
            badge={
              <AudBadge tone="neutral">
                {isZh ? "英戈尔施塔特纯电平台" : "INGOLSTADT EV PLATFORM"}
              </AudBadge>
            }
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: isZh ? "双碳化硅 800V 电驱" : "Dual-SiC 800V E-Drive",
                body: isZh
                  ? "逆变器效率达 98.2%，配合油冷定子与热泵回收余热，高速连续加速零热衰减。"
                  : "98.2% inverter efficiency with direct oil-cooled stators and waste-heat harvesting for sustained output.",
              },
              {
                icon: Compass,
                title: isZh ? "电控 quattro 矢量分配" : "Electric quattro Vectoring",
                body: isZh
                  ? "以 4 毫秒级频率在前后双电机间动态重配扭矩，湿滑路面与山路弯心精准贴轨。"
                  : "Redistributes torque between front and rear motors in 4 ms cycles for poised traction in alpine rain.",
              },
              {
                icon: Layers,
                title: isZh ? "120Hz 曜石虚拟座舱" : "120Hz Obsidian Virtual Cockpit",
                body: isZh
                  ? "纯黑曜石 OLED 像素级自发光杜绝夜间挡风玻璃眩光，关键遥测数据一眼直达。"
                  : "True-black obsidian OLED canvas eliminates nocturnal windshield glare while elevating tabular telemetry.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  backgroundColor: "var(--aud-surface)",
                  borderColor: "var(--aud-border)",
                }}
                className="min-w-0 space-y-2 border p-4"
              >
                <span style={{ color: "var(--aud-primary-ink)" }}>
                  <AudIcon icon={pillar.icon} size="lg" />
                </span>
                <h3 className="aud-display text-[16px] font-bold">{pillar.title}</h3>
                <p
                  style={{ color: "var(--aud-ink-secondary)" }}
                  className="text-[13px] leading-relaxed"
                >
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{ borderColor: "var(--aud-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--aud-surface-elevated)",
                    borderBottomColor: "var(--aud-rule)",
                    color: "var(--aud-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.08em] uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "工程维度" : "Dimension"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "精进性能版" : "Performance"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "长续航版" : "Long Range"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "赛道标定版" : "Track Calibration"}</th>
                </tr>
              </thead>
              <tbody>
                {SPEC_MATRIX.map((row) => (
                  <tr
                    key={row.param.en}
                    style={{
                      backgroundColor: "var(--aud-bg)",
                      borderBottomColor: "var(--aud-border)",
                    }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3.5 py-3 font-semibold">
                      {isZh ? row.param.zh : row.param.en}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--aud-font-mono)",
                        color:
                          trim === "performance"
                            ? "var(--aud-primary-ink)"
                            : "var(--aud-ink-secondary)",
                      }}
                      className="aud-tabular px-3.5 py-3 text-[12px] font-medium"
                    >
                      {row.perf}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--aud-font-mono)",
                        color:
                          trim === "long-range"
                            ? "var(--aud-primary-ink)"
                            : "var(--aud-ink-secondary)",
                      }}
                      className="aud-tabular px-3.5 py-3 text-[12px] font-medium"
                    >
                      {row.lr}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--aud-font-mono)",
                        color:
                          trim === "rs-track"
                            ? "var(--aud-primary-ink)"
                            : "var(--aud-ink-secondary)",
                      }}
                      className="aud-tabular px-3.5 py-3 text-[12px] font-medium"
                    >
                      {row.track}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AudRule />

        <footer
          style={{ color: "var(--aud-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <div className="flex items-center gap-2">
            <AudIcon icon={ShieldCheck} size="xs" />
            <span>
              {isZh
                ? "Vorsprung Drive OS · Ingolstadt Mobility · 800V PPE 纯电架构"
                : "Vorsprung Drive OS · Ingolstadt Mobility · 800V PPE Architecture"}
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="aud-tabular flex items-center gap-1">
              <AudIcon icon={BatteryCharging} size="xs" />
              800V DC
            </span>
            <span className="aud-tabular flex items-center gap-1">
              <AudIcon icon={Gauge} size="xs" />
              {activeTrim.code}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
