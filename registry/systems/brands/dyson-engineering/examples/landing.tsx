import { ArrowRight, Check, Cpu, Gauge, ShieldCheck, Sparkles, Volume2, Wind } from "lucide-react";
import * as React from "react";
import {
  AeroVortexMark,
  DysonAirflowDiagram,
  DysonBadge,
  DysonButton,
  DysonCard,
  DysonSegmented,
  DysonSpecMatrix,
  type AirflowStageId,
} from "../primitives";

type PowerMode = "eco" | "auto" | "boost";
type CmfFinish = "nickel-fuchsia" | "carbon-copper";
type NavCategory = "floorcare" | "haircare" | "airtreatment" | "headphones" | "support";
type ProductId = "v15" | "bigquiet" | "nural";

const MODE_TELEMETRY: Record<
  PowerMode,
  {
    rpm: string;
    airwatts: string;
    noise: string;
    runtime: string;
    airflow: string;
    multiplier: number;
  }
> = {
  eco: {
    rpm: "68,200",
    airwatts: "92 AW",
    noise: "43.8 dBA",
    runtime: "68 min",
    airflow: "14.2 L/s",
    multiplier: 0.48,
  },
  auto: {
    rpm: "96,400",
    airwatts: "178 AW",
    noise: "52.0 dBA",
    runtime: "42 min",
    airflow: "21.6 L/s",
    multiplier: 0.78,
  },
  boost: {
    rpm: "125,000",
    airwatts: "280 AW",
    noise: "61.4 dBA",
    runtime: "14 min",
    airflow: "31.4 L/s",
    multiplier: 1.0,
  },
};

interface PiezoBin {
  id: string;
  micron: string;
  labelZh: string;
  labelEn: string;
  baseCount: number;
  pctHeight: number;
  color: string;
}

const PIEZO_BINS: PiezoBin[] = [
  {
    id: "10um",
    micron: "<10µm",
    labelZh: "过敏原与微尘",
    labelEn: "Allergens & Pollen",
    baseCount: 14280,
    pctHeight: 92,
    color: "#e8b85c",
  },
  {
    id: "60um",
    micron: "60µm",
    labelZh: "细微皮屑纤维",
    labelEn: "Microscopic Dust",
    baseCount: 4160,
    pctHeight: 74,
    color: "#ff6eb0",
  },
  {
    id: "180um",
    micron: "180µm",
    labelZh: "尘螨与细砂",
    labelEn: "Dust Mites & Grit",
    baseCount: 890,
    pctHeight: 54,
    color: "#7c2286",
  },
  {
    id: "500um",
    micron: "500µm",
    labelZh: "颗粒碎屑",
    labelEn: "Flea-Sized Debris",
    baseCount: 164,
    pctHeight: 36,
    color: "#4fd9ea",
  },
  {
    id: "500plus",
    micron: ">500µm",
    labelZh: "大颗粒残渣",
    labelEn: "Coarse Debris",
    baseCount: 42,
    pctHeight: 22,
    color: "#9fd9e0",
  },
];

interface FlagshipMachine {
  id: ProductId;
  category: NavCategory;
  name: string;
  seriesZh: string;
  seriesEn: string;
  motor: string;
  sensorZh: string;
  sensorEn: string;
  filtration: string;
  acoustic: string;
  cmf: string;
  summaryZh: string;
  summaryEn: string;
}

const FLAGSHIP_MACHINES: FlagshipMachine[] = [
  {
    id: "v15",
    category: "floorcare",
    name: "V15 Detect",
    seriesZh: "智能光学探测无绳吸尘器",
    seriesEn: "Cordless Laser Detect Vacuum",
    motor: "125,000 RPM · 240 AW",
    sensorZh: "压电声学微粒传感器 (15,000 次/秒) + 绿光显尘",
    sensorEn: "Piezo Acoustic Sensor (15,000/s) + Fluffy Optic Laser",
    filtration: "HEPA H13 · 99.97% @ 0.1µm",
    acoustic: "61.4 dBA Boost",
    cmf: "Yellow / Iron / Nickel",
    summaryZh: "14 锥径向 Root Cyclone 产生 100,000 G 离心力，根据灰尘浓度自动调节吸力。",
    summaryEn:
      "14 Radial Root Cyclones generate 100,000 G centrifugal separation with automatic piezo suction scaling.",
  },
  {
    id: "bigquiet",
    category: "airtreatment",
    name: "Purifier Big+Quiet",
    seriesZh: "大空间静音空气净化器",
    seriesEn: "Long-Range Cone Air Purifier",
    motor: "Cone Aerodynamics · 10 m Throw",
    sensorZh: "固态甲醛传感器 + PM0.1 / NO₂ / CO₂ 阵列",
    sensorEn: "Solid-State Formaldehyde + PM0.1 / NO₂ / CO₂ Array",
    filtration: "360° HEPA H13 + K-Carbon",
    acoustic: "56 dBA Max · 39 dBA Night",
    cmf: "Prussian Blue / Bright Nickel",
    summaryZh: "锥形气流聚合技术实现 10 米远距静音循环净化，HEPA 滤网寿命长达 5 年。",
    summaryEn:
      "Cone Aerodynamics projects purified laminar airflow over 10 meters while maintaining whisper-quiet acoustics.",
  },
  {
    id: "nural",
    category: "haircare",
    name: "Supersonic Nural",
    seriesZh: "智能温控高速吹风机",
    seriesEn: "Intelligent Sensor Hair Dryer",
    motor: "Hyperdymium · 110,000 RPM",
    sensorZh: "ToF 飞行时间头皮保护传感器 + 霍尔配件识别",
    sensorEn: "Time-of-Flight Scalp Protect + Hall Attachment Memory",
    filtration: "Removable Micro-Mesh Cage",
    acoustic: "77 dBA Tuned Motor",
    cmf: "Ceramic Patina / Topaz",
    summaryZh: "随距离自动下调至 55°C 头皮保护温区，并记忆每款风嘴惯用风速与温度档位。",
    summaryEn:
      "Automatically lowers airflow to 55°C as it approaches the scalp and recalls attachment heat presets.",
  },
];

function CyclonePiezoHistogramSvg({
  powerMode,
  selectedBinId,
  onSelectBin,
  isZh,
}: {
  powerMode: PowerMode;
  selectedBinId: string;
  onSelectBin: (id: string) => void;
  isZh: boolean;
}) {
  const mult = MODE_TELEMETRY[powerMode].multiplier;
  const activeBin = PIEZO_BINS.find((b) => b.id === selectedBinId) ?? PIEZO_BINS[0];
  const liveCount = Math.round(activeBin.baseCount * mult * 100);

  return (
    <div className="space-y-3 rounded-[10px] border border-[#2c2f36] bg-[#101215] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          style={{ fontFamily: "var(--dys-font-mono)" }}
          className="text-[10px] font-semibold tracking-[0.14em] text-[#a4aab6] uppercase"
        >
          RADIAL ROOT CYCLONE · PIEZO 15 KHZ LCD
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#7c2286] bg-[#26112b] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#ff85bd]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6eb0]" />
          {powerMode.toUpperCase()} · {MODE_TELEMETRY[powerMode].airwatts}
        </span>
      </div>

      <svg
        viewBox="0 0 420 225"
        className="h-auto w-full select-none"
        role="img"
        aria-label={
          isZh
            ? "径向气旋与 Piezo 5 段激光微粒计数直方图"
            : "Radial Root Cyclone schematic and 5-bar Piezo particle counter histogram"
        }
      >
        {/* Background instrument bezel */}
        <rect
          x="1"
          y="1"
          width="418"
          height="223"
          rx="6"
          fill="#0b0c0e"
          stroke="#2a2d33"
          strokeWidth="1"
        />

        {/* LEFT HALF: Radial Root Cyclone 14-Cone Cross Section */}
        <g>
          <text x="16" y="22" fill="#a4aab6" fontSize="8" fontFamily="monospace" fontWeight="600">
            14-CONE RADIAL CYCLONE
          </text>
          {/* Outer machined shroud */}
          <circle cx="94" cy="112" r="68" fill="#14161a" stroke="#3a3f48" strokeWidth="1.2" />
          <circle
            cx="94"
            cy="112"
            r="52"
            fill="none"
            stroke="#2a2d33"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* 14 radial cyclone cones around stator hub */}
          {Array.from({ length: 14 }).map((_, idx) => {
            const angle = (idx * 360) / 14;
            const rad = (angle * Math.PI) / 180;
            const cx = 94 + Math.cos(rad) * 44;
            const cy = 112 + Math.sin(rad) * 44;
            return (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="8"
                  fill="#1e1524"
                  stroke={idx % 2 === 0 ? "#7c2286" : "#ff6eb0"}
                  strokeWidth="1.2"
                />
                <circle cx={cx} cy={cy} r="2.6" fill="#0b0c0e" />
              </g>
            );
          })}

          {/* Animated laminar airflow spiral paths */}
          <path
            d="M34 112 A60 60 0 0 1 154 112"
            fill="none"
            stroke="#4fd9ea"
            strokeWidth="1.6"
            className="dys-airflow-stream"
          />
          <path
            d="M154 112 A60 60 0 0 1 34 112"
            fill="none"
            stroke="#e8b85c"
            strokeWidth="1.4"
            className="dys-airflow-stream"
          />

          {/* Center Hyperdymium Digital Motor Stator Core */}
          <circle cx="94" cy="112" r="24" fill="#18191b" stroke="#e8b85c" strokeWidth="1.8" />
          <circle cx="94" cy="112" r="14" fill="#26112b" stroke="#ff6eb0" strokeWidth="1.2" />
          <text
            x="94"
            y="110"
            textAnchor="middle"
            fill="#f2f3f5"
            fontSize="7.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            100kG
          </text>
          <text
            x="94"
            y="119"
            textAnchor="middle"
            fill="#4fd9ea"
            fontSize="6"
            fontFamily="monospace"
          >
            SEALED
          </text>

          {/* Piezo acoustic intake indicator */}
          <line
            x1="162"
            y1="112"
            x2="196"
            y2="112"
            stroke="#4fd9ea"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="179" cy="112" r="4" fill="#7c2286" stroke="#ff6eb0" strokeWidth="1" />
          <text x="16" y="205" fill="#7ae6f3" fontSize="7.5" fontFamily="monospace">
            532nm LASER · PIEZO ACOUSTIC
          </text>
        </g>

        {/* Divider seam */}
        <line x1="196" y1="16" x2="196" y2="208" stroke="#252830" strokeWidth="1" />

        {/* RIGHT HALF: 5-Bar Live Piezo Particle Counter Histogram */}
        <g>
          <text x="212" y="22" fill="#a4aab6" fontSize="8" fontFamily="monospace" fontWeight="600">
            PIEZO PARTICLE HISTOGRAM (CLICK BAR)
          </text>

          {/* Horizontal reference gridlines */}
          {[46, 82, 118, 154, 180].map((gy) => (
            <line key={gy} x1="212" y1={gy} x2="404" y2={gy} stroke="#1f2228" strokeWidth="0.9" />
          ))}

          {/* 5 Interactive Micron Size Bars */}
          {PIEZO_BINS.map((bin, idx) => {
            const barW = 28;
            const gap = 11;
            const bx = 216 + idx * (barW + gap);
            const scaledH = Math.max(18, Math.round(bin.pctHeight * 1.28 * mult));
            const by = 180 - scaledH;
            const selected = bin.id === selectedBinId;
            return (
              <g
                key={bin.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectBin(bin.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectBin(bin.id);
                  }
                }}
                aria-label={`${bin.micron} ${bin.labelEn}`}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={bx - 3}
                  y="38"
                  width={barW + 6}
                  height="168"
                  rx="3"
                  fill={selected ? "rgba(255,255,255,0.06)" : "transparent"}
                  stroke={selected ? bin.color : "transparent"}
                  strokeWidth="1"
                />
                {/* Bar body */}
                <rect
                  x={bx}
                  y={by}
                  width={barW}
                  height={scaledH}
                  rx="2.5"
                  fill={bin.color}
                  opacity={selected ? 1 : 0.78}
                />
                {/* Count readout above bar */}
                <text
                  x={bx + barW / 2}
                  y={by - 5}
                  textAnchor="middle"
                  fill="#f2f3f5"
                  fontSize="7"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {Math.round(bin.baseCount * mult)}k
                </text>
                {/* Micron label below baseline */}
                <text
                  x={bx + barW / 2}
                  y="196"
                  textAnchor="middle"
                  fill={selected ? "#ffffff" : "#a4aab6"}
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight={selected ? "700" : "500"}
                >
                  {bin.micron}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Selected Micron Bin Live Diagnostic Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262930] pt-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span
            style={{ backgroundColor: activeBin.color }}
            className="h-2.5 w-2.5 shrink-0 rounded-full"
          />
          <span className="font-mono font-semibold text-[#f2f3f5]">{activeBin.micron}</span>
          <span className="text-[#cfd3da]">{isZh ? activeBin.labelZh : activeBin.labelEn}</span>
        </div>
        <span className="font-mono font-bold text-[#7ae6f3] tabular-nums">
          {liveCount.toLocaleString()} {isZh ? "颗微粒 / 分钟" : "PARTICLES / MIN"}
        </span>
      </div>
    </div>
  );
}

export default function DysonLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<NavCategory>("floorcare");
  const [powerMode, setPowerMode] = React.useState<PowerMode>("boost");
  const [stage, setStage] = React.useState<AirflowStageId>("cyclone");
  const [cmf, setCmf] = React.useState<CmfFinish>("nickel-fuchsia");
  const [selectedBinId, setSelectedBinId] = React.useState<string>("10um");
  const [selectedProduct, setSelectedProduct] = React.useState<ProductId>("v15");
  const [dossierRequested, setDossierRequested] = React.useState(false);

  const metrics = MODE_TELEMETRY[powerMode];
  const activeMachine =
    FLAGSHIP_MACHINES.find((m) => m.id === selectedProduct) ?? FLAGSHIP_MACHINES[0];

  const navItems: { id: NavCategory; zh: string; en: string }[] = [
    { id: "floorcare", zh: "地板清洁", en: "Floorcare" },
    { id: "haircare", zh: "头发护理", en: "Hair care" },
    { id: "airtreatment", zh: "空气净化", en: "Air treatment" },
    { id: "headphones", zh: "音频耳机", en: "Headphones" },
    { id: "support", zh: "客户支持", en: "Support" },
  ];

  const handleNavClick = (id: NavCategory) => {
    setActiveNav(id);
    if (id === "floorcare") setSelectedProduct("v15");
    if (id === "airtreatment") setSelectedProduct("bigquiet");
    if (id === "haircare") setSelectedProduct("nural");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Authentic Matte-Black dyson.com Global Navigation */}
      <header className="sticky top-0 z-20 border-b border-[#26282e] bg-[#000000] text-[#f2f3f5]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <AeroVortexMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-sm font-bold tracking-[-0.02em] text-white"
              >
                {isZh ? "AeroVortex 工程旗舰" : "AeroVortex Engineering"}
              </div>
              <div
                style={{ fontFamily: "var(--dys-font-mono)" }}
                className="truncate text-[10px] text-[#a4aab6]"
              >
                MALMESBURY LABS · UK
              </div>
            </div>
          </div>

          <nav
            aria-label={isZh ? "全局导航" : "Global navigation"}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`dys-ctrl cursor-pointer rounded-[4px] px-3 py-1.5 text-xs font-medium ${
                    active
                      ? "bg-[#26282f] text-white"
                      : "text-[#c4c8d0] hover:bg-[#1a1c20] hover:text-white"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDossierRequested((prev) => !prev)}
              className="dys-ctrl inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#7c2286] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#942aa0]"
            >
              {dossierRequested ? <Check size={13} /> : <ArrowRight size={13} />}
              <span>
                {dossierRequested
                  ? isZh
                    ? "已预约体验"
                    : "Demo Queued"
                  : isZh
                    ? "预约工程演示"
                    : "Book Demo"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile category strip */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#1e2026] bg-[#111215] px-4 py-2 lg:hidden">
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer rounded-[3px] px-2.5 py-1 text-[11px] font-medium ${
                  active ? "bg-[#7c2286] text-white" : "bg-[#1d1f24] text-[#c4c8d0]"
                }`}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </header>

      {/* Dramatic Full-Bleed Dark Engineering Launch Band */}
      <section className="border-b border-[#26282e] bg-[#141517] px-4 py-8 text-[#f2f3f5] sm:px-6 sm:py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Launch Statement & Live Power/CMF Controls */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[3px] border border-[#7c2286] bg-[#26112b] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#ff85bd]">
                ISO 29463 · HEPA H13
              </span>
              <span className="rounded-[3px] border border-[#256873] bg-[#112e33] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7ae6f3]">
                532nm OPTIC LASER
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--dys-font-display)" }}
              className="text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-4xl"
            >
              {isZh
                ? "125,000 转气旋工程与光学微粒实证"
                : "125,000 RPM Cyclone & Laser Particle Science"}
            </h1>
            <p className="text-sm leading-relaxed text-[#cfd3da]">
              {isZh
                ? "压电声学传感器每秒计数 15,000 次，按 10µm 至 500µm 实时分级统计微粒，并驱动 14 锥径向气旋与整机密闭 HEPA H13 过滤系统自动调节吸力。"
                : "An acoustic piezo sensor sizes and counts microscopic dust 15,000 times a second—automatically scaling 14 Radial Root Cyclones and sealed HEPA H13 airflow."}
            </p>

            {/* Power Mode Selector */}
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#a4aab6] uppercase">
                {isZh ? "实时马达工况档位" : "LIVE MOTOR POWER MODE"}
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-[6px] border border-[#2c2f36] bg-[#1c1e22] p-1">
                {(
                  [
                    { id: "eco", label: isZh ? "节能 Eco" : "Eco", sub: "92 AW" },
                    { id: "auto", label: isZh ? "自动 Auto" : "Auto", sub: "178 AW" },
                    { id: "boost", label: isZh ? "强效 Boost" : "Boost", sub: "280 AW" },
                  ] as const
                ).map((mode) => {
                  const active = powerMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPowerMode(mode.id)}
                      className={`dys-ctrl cursor-pointer rounded-[4px] px-2.5 py-2 text-left ${
                        active ? "bg-[#ff6eb0] text-[#180610]" : "text-[#cfd3da] hover:bg-[#272a31]"
                      }`}
                    >
                      <div className="text-xs font-bold">{mode.label}</div>
                      <div className="font-mono text-[10px] opacity-80">{mode.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CMF Hardware Edition Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCmf("nickel-fuchsia")}
                className={`dys-ctrl inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-semibold ${
                  cmf === "nickel-fuchsia"
                    ? "border-[#ff6eb0] bg-[#381628] text-[#ff85bd]"
                    : "border-[#32363e] bg-[#1e2024] text-[#cfd3da]"
                }`}
              >
                <Sparkles size={13} />
                <span>{isZh ? "镍灰 / 工程品红" : "Nickel / Fuchsia"}</span>
              </button>
              <button
                type="button"
                onClick={() => setCmf("carbon-copper")}
                className={`dys-ctrl inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-semibold ${
                  cmf === "carbon-copper"
                    ? "border-[#e3945e] bg-[#332014] text-[#f0aa7b]"
                    : "border-[#32363e] bg-[#1e2024] text-[#cfd3da]"
                }`}
              >
                <ShieldCheck size={13} />
                <span>{isZh ? "哑光碳 / 拉丝古铜" : "Carbon / Copper"}</span>
              </button>
            </div>

            {/* 4-Metric Tabular Telemetry Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  icon: <Gauge size={13} />,
                  label: isZh ? "数字马达" : "MOTOR",
                  val: `${metrics.rpm} RPM`,
                },
                {
                  icon: <Wind size={13} />,
                  label: isZh ? "吸入功率" : "SUCTION",
                  val: metrics.airwatts,
                },
                {
                  icon: <Volume2 size={13} />,
                  label: isZh ? "消声室声压" : "ACOUSTICS",
                  val: metrics.noise,
                },
                {
                  icon: <Cpu size={13} />,
                  label: isZh ? "续航 / 流量" : "FLOW",
                  val: `${metrics.runtime} · ${metrics.airflow}`,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="min-w-0 rounded-[6px] border border-[#2c2f36] bg-[#1c1e22] p-3"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#a4aab6] uppercase">
                    {kpi.icon}
                    <span className="truncate">{kpi.label}</span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--dys-font-display)" }}
                    className="dys-tabular mt-1 text-base font-bold text-white"
                  >
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Radial Root Cyclone & 5-Bar Piezo Histogram SVG */}
          <div className="min-w-0 lg:col-span-7">
            <CyclonePiezoHistogramSvg
              powerMode={powerMode}
              selectedBinId={selectedBinId}
              onSelectBin={setSelectedBinId}
              isZh={isZh}
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        {/* Interactive Flagship Engineering Comparison */}
        <DysonCard
          indexCode="LINEUP-01"
          title={isZh ? "旗舰机型核心气动与传感器对比" : "Flagship Hardware Engineering Comparison"}
          action={
            <DysonSegmented
              ariaLabel={isZh ? "选择对比旗舰" : "Select flagship model"}
              value={selectedProduct}
              onChange={setSelectedProduct}
              options={[
                { value: "v15", label: "V15 Detect" },
                { value: "bigquiet", label: "Big+Quiet" },
                { value: "nural", label: "Nural" },
              ]}
            />
          }
        >
          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
            {FLAGSHIP_MACHINES.map((item) => {
              const active = item.id === selectedProduct;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedProduct(item.id)}
                  style={{
                    backgroundColor: active ? "var(--dys-primary-soft)" : "var(--dys-bg-subtle)",
                    borderColor: active ? "var(--dys-primary-border)" : "var(--dys-border)",
                    borderRadius: "var(--dys-radius-md)",
                  }}
                  className="dys-ctrl dys-focus flex min-w-0 cursor-pointer flex-col justify-between gap-3 border p-4 text-left"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--dys-font-display)", color: "var(--dys-ink)" }}
                        className="text-base font-bold"
                      >
                        {item.name}
                      </span>
                      <DysonBadge tone={active ? "fuchsia" : "neutral"}>
                        {active ? (isZh ? "当前检视" : "SELECTED") : item.category.toUpperCase()}
                      </DysonBadge>
                    </div>
                    <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs font-medium">
                      {isZh ? item.seriesZh : item.seriesEn}
                    </div>
                    <p
                      style={{ color: "var(--dys-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? item.summaryZh : item.summaryEn}
                    </p>
                  </div>

                  <div
                    style={{ borderColor: "var(--dys-border)", fontFamily: "var(--dys-font-mono)" }}
                    className="space-y-1 border-t pt-2.5 text-[11px]"
                  >
                    <div className="flex justify-between gap-2">
                      <span style={{ color: "var(--dys-ink-muted)" }}>MOTOR</span>
                      <span style={{ color: "var(--dys-ink)" }} className="truncate font-semibold">
                        {item.motor}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span style={{ color: "var(--dys-ink-muted)" }}>FILTER</span>
                      <span style={{ color: "var(--dys-ink)" }} className="truncate font-semibold">
                        {item.filtration}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span style={{ color: "var(--dys-ink-muted)" }}>SOUND</span>
                      <span style={{ color: "var(--dys-ink)" }} className="truncate font-semibold">
                        {item.acoustic}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              borderColor: "var(--dys-border)",
              backgroundColor: "var(--dys-bg-card)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs"
          >
            <span style={{ color: "var(--dys-ink-secondary)" }}>
              <strong style={{ color: "var(--dys-ink)" }}>{activeMachine.name}</strong> —{" "}
              {isZh ? activeMachine.sensorZh : activeMachine.sensorEn}
            </span>
            <DysonBadge tone="copper">{activeMachine.cmf}</DysonBadge>
          </div>
        </DysonCard>

        {/* Cutaway Aerodynamics Stage Diagram */}
        <DysonCard
          indexCode="CUTAWAY-02"
          title={
            isZh
              ? "四级气旋与密闭 HEPA H13 剖面气流图解"
              : "4-Stage Cyclone & Sealed HEPA H13 Airflow Cutaway"
          }
          action={
            <DysonButton
              variant={cmf === "nickel-fuchsia" ? "primary" : "copper"}
              size="sm"
              onClick={() =>
                setCmf((c) => (c === "nickel-fuchsia" ? "carbon-copper" : "nickel-fuchsia"))
              }
            >
              <span>{cmf === "nickel-fuchsia" ? "Nickel / Fuchsia" : "Carbon / Copper"}</span>
            </DysonButton>
          }
        >
          <div className="p-3.5 sm:p-4">
            <DysonAirflowDiagram
              activeStage={stage}
              onSelectStage={setStage}
              powerMode={powerMode}
              locale={locale}
            />
          </div>
        </DysonCard>

        {/* Engineered Specification Matrix */}
        <DysonCard
          indexCode="MATRIX-03"
          title={
            isZh
              ? "整机空气动力学与材料工程参数矩阵"
              : "Whole-Machine Aerodynamics & CMF Specification Matrix"
          }
          action={<DysonBadge tone="neutral">IEC 62885-4 · UK LAB</DysonBadge>}
        >
          <div className="p-4">
            <DysonSpecMatrix
              locale={locale}
              rows={[
                {
                  parameter: isZh ? "当前激活工况吸力" : "Active Mode Suction Output",
                  value: metrics.airwatts,
                  tolerance: "IEC 62885-4",
                  status: isZh ? "风洞实测" : "VERIFIED",
                },
                {
                  parameter: isZh ? "径向多级气旋离心加速度" : "Radial Cyclone Centrifugal Force",
                  value: "100,000 G",
                  tolerance: "14 Cones · Dual Tier",
                  status: isZh ? "无衰减" : "ZERO LOSS",
                },
                {
                  parameter: isZh ? "机壳与定子 CMF 表面处理" : "Chassis & Stator CMF Treatment",
                  value:
                    cmf === "nickel-fuchsia"
                      ? isZh
                        ? "喷砂镍灰 + 工程品红阳极环"
                        : "Bead-Blasted Nickel + Fuchsia Ring"
                      : isZh
                        ? "哑光碳纤维 + 拉丝古铜定子"
                        : "Matte Carbon + Brushed Copper Stator",
                  tolerance: "Anodized 18 µm",
                  status: isZh ? "耐磨达标" : "PASSED",
                },
                {
                  parameter: isZh ? "压电光学微粒探测精度" : "Piezo Acoustic Particle Floor",
                  value: "0.1 µm (99.97%)",
                  tolerance: "15,000 samples/s",
                  status: isZh ? "H13 级" : "H13 CLASS",
                },
              ]}
            />
          </div>
        </DysonCard>
      </main>

      {/* Crisp dyson.com Multi-Column Support Footer */}
      <footer className="mt-6 border-t border-[#26282e] bg-[#0e0f12] px-4 py-8 text-[#cfd3da] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              {
                heading: isZh ? "产品系列" : "PRODUCTS",
                links: ["V15 Detect", "Purifier Big+Quiet", "Supersonic Nural", "OnTrac Audio"],
              },
              {
                heading: isZh ? "精密工程" : "ENGINEERING",
                links: isZh
                  ? ["数字马达实验室", "径向气旋流体研究", "消声室声学测试", "HEPA H13 过滤标准"]
                  : [
                      "Digital Motor Lab",
                      "Radial Cyclone Physics",
                      "Acoustic Chambers",
                      "HEPA H13 Sealing",
                    ],
              },
              {
                heading: isZh ? "设备支持" : "SUPPORT",
                links: isZh
                  ? ["序列号注册与保修", "原装滤网与配件", "故障排查指南", "MyDyson 移动应用"]
                  : ["Register Machine", "Filters & Spare Parts", "Troubleshooting", "MyDyson App"],
              },
              {
                heading: isZh ? "英国研发园区" : "CAMPUS",
                links: isZh
                  ? ["马姆斯伯里风洞基地", "新加坡研发中心", "企业采购方案", "联系工程客服"]
                  : [
                      "Malmesbury Campus",
                      "Singapore R&D Hub",
                      "Commercial Air",
                      "Contact Engineers",
                    ],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#8d93a0] uppercase">
                  {col.heading}
                </div>
                <ul className="space-y-1.5 text-xs text-[#c4c8d0]">
                  {col.links.map((label) => (
                    <li key={label} className="truncate">
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#22252b] pt-4 font-mono text-[10px] tracking-[0.1em] text-[#8d93a0] uppercase">
            <span>MALMESBURY · 51.5841° N, 2.0983° W</span>
            <span>2-YEAR & 5-YEAR PRECISION HARDWARE GUARANTEE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
