import {
  Compass,
  Cpu,
  Crosshair,
  Database,
  Radar,
  Send,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  LcarsAlertSwitch,
  LcarsBadge,
  LcarsElbowFrame,
  LcarsIcon,
  LcarsInput,
  LcarsPillButton,
  LcarsStatusBar,
  lcarsConditionClass,
  type LcarsCondition,
  type LcarsLocale,
  type LcarsTone,
} from "../primitives";

interface SectorContact {
  id: string;
  x: number;
  y: number;
  tone: LcarsTone;
  hex: string;
  nameZh: string;
  nameEn: string;
  classZh: string;
  classEn: string;
  distanceLy: number;
  bearing: string;
  signature: string;
  detailZh: string;
  detailEn: string;
}

const SECTOR_CONTACTS: SectorContact[] = [
  {
    id: "WPT-01",
    x: 248,
    y: 78,
    tone: "sky",
    hex: "#99ccff",
    nameZh: "子午 09 号前哨站",
    nameEn: "Meridian Outpost 09",
    classZh: "星际补给与中继站",
    classEn: "Deep-Space Relay Outpost",
    distanceLy: 3.4,
    bearing: "048 MARK 012",
    signature: "SUBSPACE-BEACON 407.2",
    detailZh: "常规应答正常，船坞 02 号泊位开放，最新星图星历表已同步。",
    detailEn: "Transponder nominal; Docking Bay 02 open with updated sector ephemeris synced.",
  },
  {
    id: "WPT-02",
    x: 296,
    y: 164,
    tone: "lavender",
    hex: "#cc99cc",
    nameZh: "船帆座电离星云",
    nameEn: "Vela Ion Nebula",
    classZh: "高密度电离尘埃云",
    classEn: "Ionized Plasma Cloud",
    distanceLy: 6.8,
    bearing: "114 MARK 005",
    signature: "ION-SPECTRUM 84.6 THz",
    detailZh: "星云边缘存在微弱亚空间散射，建议将长程传感器增益提升至 85% 以上。",
    detailEn: "Mild subspace scattering along rim; raise long-range sensor gain above 85%.",
  },
  {
    id: "WPT-03",
    x: 108,
    y: 184,
    tone: "amber",
    hex: "#ffaa00",
    nameZh: "开普勒 44 号中继浮标",
    nameEn: "Kepler Relay Buoy 44",
    classZh: "自动量子通信浮标",
    classEn: "Autonomous Quantum Buoy",
    distanceLy: 4.9,
    bearing: "219 MARK -08",
    signature: "QUANTUM-SYNC +4.2 dB",
    detailZh: "高频信道信号完整度 99.8%，已完成本周期子空间时钟漂移补偿。",
    detailEn: "High-band carrier integrity 99.8%; cyclic quantum clock drift compensated.",
  },
  {
    id: "WPT-04",
    x: 92,
    y: 72,
    tone: "crimson",
    hex: "#ff7a70",
    nameZh: "407-X 引力潮汐裂隙",
    nameEn: "Gravimetric Rift 407-X",
    classZh: "空间剪切异常区",
    classEn: "Spatial Shear Anomaly",
    distanceLy: 9.6,
    bearing: "302 MARK 024",
    signature: "GRAV-SHEAR 11.4 G/km",
    detailZh: "检测到周期性微引力波脉冲，规避航线建议保持至少 0.6 光年安全边距。",
    detailEn: "Periodic gravimetric pulses detected; maintain minimum 0.6 LY navigation clearance.",
  },
  {
    id: "WPT-05",
    x: 204,
    y: 44,
    tone: "peach",
    hex: "#ff9966",
    nameZh: "未知子空间回波",
    nameEn: "Subspace Echo Contact",
    classZh: "待识别瞬态信号",
    classEn: "Transient Echo Signature",
    distanceLy: 11.4,
    bearing: "017 MARK -14",
    signature: "ECHO-BURST 407-ECHO",
    detailZh: "周期 18.4 秒的窄带反射波，初步判定为天然脉冲星在星云壁上的折射回波。",
    detailEn:
      "18.4s narrow-band reflection; preliminary model suggests pulsar refraction off dust wall.",
  },
];

interface PowerAllocation {
  warp: number;
  shields: number;
  sensors: number;
  life: number;
}

const POWER_PRESETS: Record<
  "cruise" | "scan" | "tactical" | "impulse",
  { labelZh: string; labelEn: string; values: PowerAllocation }
> = {
  cruise: {
    labelZh: "标准巡航",
    labelEn: "STANDARD CRUISE",
    values: { warp: 82, shields: 70, sensors: 74, life: 96 },
  },
  scan: {
    labelZh: "深空测绘",
    labelEn: "DEEP SCAN",
    values: { warp: 60, shields: 65, sensors: 98, life: 96 },
  },
  tactical: {
    labelZh: "战术防御",
    labelEn: "TACTICAL DEFENSE",
    values: { warp: 78, shields: 100, sensors: 86, life: 94 },
  },
  impulse: {
    labelZh: "低耗脉冲",
    labelEn: "LOW-DRAW IMPULSE",
    values: { warp: 34, shields: 58, sensors: 70, life: 100 },
  },
};

interface QueryEntry {
  id: string;
  stardate: string;
  channel: string;
  tone: LcarsTone;
  promptZh: string;
  promptEn: string;
  verdictZh: string;
  verdictEn: string;
  metrics: string[];
}

const INITIAL_ENTRIES: QueryEntry[] = [
  {
    id: "Q-4071",
    stardate: "40782.38",
    channel: "ASTROMETRICS // 04",
    tone: "sky",
    promptZh: "检索 407-X 引力潮汐裂隙的最新导航规避参数",
    promptEn: "Retrieve updated navigation clearance for Gravimetric Rift 407-X",
    verdictZh: "裂隙剪切梯度当前为 11.4 G/km，维持 0.6 光年规避半径可确保曲速场零谐波抖动。",
    verdictEn:
      "Shear gradient holds at 11.4 G/km; maintaining 0.6 LY clearance eliminates warp field jitter.",
    metrics: ["SHEAR 11.4 G/KM", "CLEARANCE 0.60 LY", "COURSE VERIFIED"],
  },
  {
    id: "Q-4072",
    stardate: "40782.40",
    channel: "PROPULSION // 18",
    tone: "peach",
    promptZh: "核验曲速 6.2 巡航状态下反物质反应腔磁约束效率",
    promptEn: "Verify antimatter containment efficiency at Warp 6.2 cruise",
    verdictZh: "双晶约束场对称度 99.6%，EPS 主干总线余裕 24.4%，可即时响应护盾或传感器峰值调配。",
    verdictEn:
      "Containment symmetry holds 99.6% with 24.4% EPS headroom available for tactical or sensor spikes.",
    metrics: ["SYMMETRY 99.6%", "EPS HEADROOM 24.4%", "NOMINAL"],
  },
];

export default function LcarsContentOrChatScene({ locale = "zh" }: { locale?: LcarsLocale }) {
  const isZh = locale === "zh";

  const [condition, setCondition] = React.useState<LcarsCondition>("normal");
  const [activeContactId, setActiveContactId] = React.useState<string>("WPT-04");
  const [power, setPower] = React.useState<PowerAllocation>(POWER_PRESETS.cruise.values);
  const [entries, setEntries] = React.useState<QueryEntry[]>(INITIAL_ENTRIES);
  const [command, setCommand] = React.useState("");
  const [querying, setQuerying] = React.useState(false);

  const activeContact = SECTOR_CONTACTS.find((c) => c.id === activeContactId) ?? SECTOR_CONTACTS[0];

  const totalLoad = power.warp + power.shields + power.sensors + power.life;
  const loadRatio = Math.round((totalLoad / 400) * 100);
  const isOverBudget = totalLoad > 345;

  const etaHours = Math.max(
    0.4,
    (activeContact.distanceLy * 14) / Math.max(20, power.warp)
  ).toFixed(1);

  const submitQuery = (rawPromptZh: string, rawPromptEn: string, tone: LcarsTone = "lavender") => {
    setQuerying(true);
    window.setTimeout(() => {
      const nextNum = 4073 + entries.length;
      const sd = `40782.${41 + entries.length}`;
      const newEntry: QueryEntry = {
        id: `Q-${nextNum}`,
        stardate: sd,
        channel: `LIBRARY CORE // ${activeContact.id}`,
        tone,
        promptZh: rawPromptZh,
        promptEn: rawPromptEn,
        verdictZh: `等线性主核检索完成：当前锁定目标「${activeContact.nameZh}」（${activeContact.bearing}，距 ${activeContact.distanceLy} 光年），EPS 综合负载 ${loadRatio}%，推荐航速抵达耗时约 ${etaHours} 小时。`,
        verdictEn: `Isolinear query complete: Target locked on ${activeContact.nameEn} (${activeContact.bearing}, ${activeContact.distanceLy} LY). Combined EPS load ${loadRatio}%; estimated transit ${etaHours} hrs.`,
        metrics: [`TARGET ${activeContact.id}`, `EPS LOAD ${loadRatio}%`, `ETA ${etaHours} HRS`],
      };
      setEntries((prev) => [newEntry, ...prev]);
      setCommand("");
      setQuerying(false);
    }, 360);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = command.trim();
    if (!trimmed) return;
    submitQuery(trimmed, trimmed, "sky");
  };

  return (
    <div
      className={`lcr-root min-h-full w-full overflow-x-hidden ${lcarsConditionClass(condition)}`}
    >
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-10">
        <LcarsElbowFrame
          code="LCARS-Q"
          title={isZh ? "舰载图书馆电脑与战术星图诊断" : "LIBRARY COMPUTER & TACTICAL SENSOR DECK"}
          subtitle={`SECTOR 407 · LOCK ${activeContact.id}`}
          footerCode="LCARS 407.8 // ASTROMETRICS + EPS REACTOR + ISOLINEAR QUERY"
          condition={condition}
          railItems={[
            {
              code: "01-SCAN",
              label: isZh ? "扇区星图" : "STARCHART",
              tone: "sky",
              active: true,
            },
            {
              code: "02-EPS",
              label: isZh ? "核心配电" : "EPS GRID",
              tone: "peach",
              active: true,
            },
            {
              code: "03-LIB",
              label: isZh ? "电脑检索" : "COMPUTER",
              tone: "lavender",
              active: true,
            },
          ]}
          headerSlot={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <LcarsBadge tone="sky">
                  <LcarsIcon icon={Radar} size="xs" />
                  <span>{activeContact.signature}</span>
                </LcarsBadge>
                <LcarsBadge tone={isOverBudget ? "crimson" : "amber"} solid={isOverBudget}>
                  <LcarsIcon icon={Zap} size="xs" />
                  <span>{isZh ? `EPS 总载 ${loadRatio}%` : `EPS BUS ${loadRatio}%`}</span>
                </LcarsBadge>
              </div>
              <LcarsAlertSwitch condition={condition} onChange={setCondition} locale={locale} />
            </div>
          }
        >
          {/* TOP SPLIT: INTERACTIVE STARCHART SVG + EPS POWER ALLOCATION */}
          <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 7: Interactive Sector 407 SVG Starchart */}
            <section
              style={{
                borderColor: "var(--lcr-rule-strong)",
                backgroundColor: "var(--lcr-bg-surface)",
              }}
              className="min-w-0 rounded-[4px] border p-4 lg:col-span-7"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <LcarsIcon icon={Compass} size="sm" className="text-[var(--lcr-sky-text)]" />
                  <h1 className="lcr-display text-lg font-bold text-[var(--lcr-ink)]">
                    {isZh
                      ? "扇区 407 实时子空间星图扫描仪"
                      : "SECTOR 407 SUBSPACE STARCHART SCANNER"}
                  </h1>
                </div>
                <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-amber-text)]">
                  {isZh ? "点击任意星标锁定遥测" : "SELECT CONTACT NODE TO LOCK"}
                </span>
              </div>

              {/* Dark Optical Starchart Viewport */}
              <div
                style={{
                  backgroundColor: "var(--lcr-screen-bg)",
                  borderColor: "var(--lcr-screen-rule)",
                }}
                className="lcr-starchart-grid relative overflow-hidden rounded-[4px] border"
              >
                <svg
                  viewBox="0 0 380 230"
                  className="block h-auto w-full"
                  role="img"
                  aria-label={isZh ? "扇区 407 交互式星图" : "Sector 407 interactive starchart"}
                >
                  {/* Concentric Range Rings */}
                  <circle
                    cx="190"
                    cy="118"
                    r="36"
                    fill="none"
                    stroke="#99ccff"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <circle
                    cx="190"
                    cy="118"
                    r="74"
                    fill="none"
                    stroke="#99ccff"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="190"
                    cy="118"
                    r="108"
                    fill="none"
                    stroke="#cc99cc"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />

                  {/* Axis Crosshairs */}
                  <line
                    x1="16"
                    y1="118"
                    x2="364"
                    y2="118"
                    stroke="#99ccff"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />
                  <line
                    x1="190"
                    y1="12"
                    x2="190"
                    y2="222"
                    stroke="#99ccff"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />

                  {/* Plotted Vector from USS Meridian to Locked Contact */}
                  <line
                    x1="190"
                    y1="118"
                    x2={activeContact.x}
                    y2={activeContact.y}
                    stroke={activeContact.hex}
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                  />

                  {/* Center Vessel Marker: USS Meridian NCC-407 */}
                  <circle cx="190" cy="118" r="6" fill="#ff9966" />
                  <circle cx="190" cy="118" r="12" fill="none" stroke="#ff9966" strokeWidth="1.4" />
                  <text
                    x="190"
                    y="141"
                    textAnchor="middle"
                    fill="#f8e9d6"
                    fontSize="8.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="700"
                  >
                    NCC-407
                  </text>

                  {/* Interactive Sector Contacts */}
                  {SECTOR_CONTACTS.map((pt) => {
                    const selected = pt.id === activeContact.id;
                    return (
                      <g
                        key={pt.id}
                        onClick={() => setActiveContactId(pt.id)}
                        className="cursor-pointer"
                      >
                        {selected ? (
                          <>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r="16"
                              fill="none"
                              stroke={pt.hex}
                              strokeWidth="1.5"
                              strokeDasharray="6 3"
                            />
                            <circle cx={pt.x} cy={pt.y} r="10" fill={pt.hex} fillOpacity="0.22" />
                          </>
                        ) : null}
                        <circle cx={pt.x} cy={pt.y} r={selected ? "5.5" : "4.2"} fill={pt.hex} />
                        <text
                          x={pt.x + 9}
                          y={pt.y + 3}
                          fill={selected ? "#ffffff" : pt.hex}
                          fontSize="8.5"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight="700"
                        >
                          {pt.id}
                        </text>
                      </g>
                    );
                  })}

                  {/* Scale Legend */}
                  <text
                    x="14"
                    y="218"
                    fill="#b0a294"
                    fontSize="8"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    RANGE RINGS: 4 / 8 / 12 LY
                  </text>
                  <text
                    x="366"
                    y="218"
                    textAnchor="end"
                    fill="#ffaa00"
                    fontSize="8"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    GAIN {power.sensors}%
                  </text>
                </svg>
              </div>

              {/* Waypoint Quick-Select Pill Strip */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SECTOR_CONTACTS.map((pt) => (
                  <LcarsPillButton
                    key={pt.id}
                    size="sm"
                    shape="pill"
                    tone={pt.id === activeContact.id ? pt.tone : "outline"}
                    onClick={() => setActiveContactId(pt.id)}
                  >
                    <span>{pt.id}</span>
                  </LcarsPillButton>
                ))}
              </div>

              {/* Locked Contact Readout Card */}
              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  backgroundColor: "var(--lcr-bg-elevated)",
                }}
                className="mt-3.5 rounded-[4px] border p-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <LcarsBadge tone={activeContact.tone} solid>
                        <LcarsIcon icon={Crosshair} size="xs" />
                        <span>{activeContact.id}</span>
                      </LcarsBadge>
                      <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-amber-text)]">
                        {activeContact.bearing} · {activeContact.distanceLy} LY · ETA {etaHours}H
                      </span>
                    </div>
                    <h2 className="lcr-display mt-1.5 text-lg font-bold text-[var(--lcr-ink)]">
                      {isZh ? activeContact.nameZh : activeContact.nameEn}
                    </h2>
                    <div className="lcr-mono mt-0.5 text-[10px] font-semibold uppercase text-[var(--lcr-sky-text)]">
                      {isZh ? activeContact.classZh : activeContact.classEn}
                    </div>
                    <p className="mt-1 text-xs text-[var(--lcr-ink-secondary)]">
                      {isZh ? activeContact.detailZh : activeContact.detailEn}
                    </p>
                  </div>
                  <LcarsPillButton
                    size="sm"
                    tone="peach"
                    shape="pill"
                    onClick={() =>
                      submitQuery(
                        `深度光谱分析：${activeContact.nameZh}（${activeContact.id}）`,
                        `Deep spectral analysis for ${activeContact.nameEn} (${activeContact.id})`,
                        activeContact.tone
                      )
                    }
                  >
                    <LcarsIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "送入电脑分析" : "ANALYZE"}</span>
                  </LcarsPillButton>
                </div>
              </div>
            </section>

            {/* Right 5: Live Warp Core & EPS Power Allocation Console */}
            <section
              style={{
                borderColor: "var(--lcr-rule-strong)",
                backgroundColor: "var(--lcr-bg-surface)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[4px] border p-4 lg:col-span-5"
            >
              <div className="min-w-0 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <LcarsIcon
                      icon={SlidersHorizontal}
                      size="sm"
                      className="text-[var(--lcr-peach-text)]"
                    />
                    <h2 className="lcr-display text-lg font-bold text-[var(--lcr-ink)]">
                      {isZh ? "曲速核心与 EPS 能源配电台" : "WARP CORE & EPS ALLOCATION"}
                    </h2>
                  </div>
                  <span className="lcr-mono text-xs font-bold text-[var(--lcr-amber-text)]">
                    {Math.round(totalLoad * 4.4)} TJ
                  </span>
                </div>

                {/* Preset Tactical Power Profiles */}
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(POWER_PRESETS) as Array<keyof typeof POWER_PRESETS>).map((key) => {
                    const preset = POWER_PRESETS[key];
                    return (
                      <LcarsPillButton
                        key={key}
                        size="sm"
                        shape="block"
                        tone={key === "tactical" ? "amber" : key === "scan" ? "sky" : "lavender"}
                        onClick={() => setPower(preset.values)}
                      >
                        {isZh ? preset.labelZh : preset.labelEn}
                      </LcarsPillButton>
                    );
                  })}
                </div>

                {/* Interactive EPS Channel Sliders + Segmented Bars */}
                <div className="space-y-3.5 pt-1">
                  {(
                    [
                      {
                        key: "warp",
                        code: "EPS-W",
                        labelZh: "曲速推进短舱",
                        labelEn: "WARP DRIVE NACELLES",
                        tone: "peach" as LcarsTone,
                      },
                      {
                        key: "shields",
                        code: "EPS-S",
                        labelZh: "主偏导护盾矩阵",
                        labelEn: "DEFLECTOR SHIELD GRID",
                        tone: "sky" as LcarsTone,
                      },
                      {
                        key: "sensors",
                        code: "EPS-R",
                        labelZh: "子空间传感器增益",
                        labelEn: "SUBSPACE SENSOR GAIN",
                        tone: "lavender" as LcarsTone,
                      },
                      {
                        key: "life",
                        code: "EPS-L",
                        labelZh: "生命维持与惯性阻尼",
                        labelEn: "LIFE SUPPORT & DAMPERS",
                        tone: "amber" as LcarsTone,
                      },
                    ] as const
                  ).map((ch) => (
                    <div key={ch.key} className="min-w-0 space-y-1.5">
                      <LcarsStatusBar
                        code={ch.code}
                        label={isZh ? ch.labelZh : ch.labelEn}
                        value={power[ch.key]}
                        tone={ch.tone}
                      />
                      <input
                        type="range"
                        min={20}
                        max={100}
                        value={power[ch.key]}
                        aria-label={isZh ? ch.labelZh : ch.labelEn}
                        onChange={(e) =>
                          setPower((prev) => ({
                            ...prev,
                            [ch.key]: Number(e.target.value),
                          }))
                        }
                        className="h-1.5 w-full cursor-pointer accent-[var(--lcr-peach)]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderColor: isOverBudget ? "var(--lcr-crimson)" : "var(--lcr-rule)",
                  backgroundColor: isOverBudget
                    ? "var(--lcr-crimson-soft)"
                    : "var(--lcr-bg-elevated)",
                }}
                className="rounded-[3px] border p-3 text-xs"
              >
                <div className="lcr-mono font-bold uppercase text-[var(--lcr-ink)]">
                  {isOverBudget
                    ? isZh
                      ? "注意：EPS 瞬时负荷超出标准巡航配额"
                      : "ADVISORY: EPS DRAW EXCEEDS CRUISE ENVELOPE"
                    : isZh
                      ? "EPS 配电网络热平衡标称"
                      : "EPS MANIFOLD THERMAL BALANCE NOMINAL"}
                </div>
                <p className="mt-1 text-[11px] text-[var(--lcr-ink-secondary)]">
                  {isOverBudget
                    ? isZh
                      ? "辅助聚变堆已自动并网分担峰值负载，建议完成扫描后恢复标准巡航配比。"
                      : "Auxiliary fusion reactors online to buffer peak draw; restore cruise allocation after scan."
                    : isZh
                      ? "四路能源分配均在反物质反应腔安全冗余范围内，磁约束波动 < 0.2%。"
                      : "All four channels remain inside containment safety margins with < 0.2% harmonic variance."}
                </p>
              </div>
            </section>
          </div>

          {/* BOTTOM SECTION: STRUCTURED LIBRARY COMPUTER QUERY STREAM */}
          <section
            style={{
              borderColor: "var(--lcr-rule-strong)",
              backgroundColor: "var(--lcr-bg-surface)",
            }}
            className="min-w-0 rounded-[4px] border p-4 sm:p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <LcarsIcon icon={Database} size="sm" className="text-[var(--lcr-lavender-text)]" />
                <h2 className="lcr-display text-lg font-bold text-[var(--lcr-ink)]">
                  {isZh ? "舰载图书馆电脑指令查询流" : "LIBRARY COMPUTER QUERY & DIAGNOSTIC LOG"}
                </h2>
              </div>
              <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-sky-text)]">
                CORE 407.8 · {entries.length} {isZh ? "条应答记录" : "RESPONSES"}
              </span>
            </div>

            {/* Quick Query Pills */}
            <div className="mb-3.5 flex flex-wrap gap-1.5">
              {[
                {
                  zh: "计算前往锁定目标的曲速跃迁窗口",
                  en: "Plot optimal warp transit window to locked contact",
                  tone: "peach" as LcarsTone,
                },
                {
                  zh: "核验船帆座电离星云护盾谐波补偿方案",
                  en: "Verify shield harmonic compensation for Vela Ion Nebula",
                  tone: "sky" as LcarsTone,
                },
                {
                  zh: "汇总 24 层甲板 EPS 过载风险节点",
                  en: "Summarize EPS thermal advisory nodes across Decks 01-24",
                  tone: "amber" as LcarsTone,
                },
              ].map((q) => (
                <LcarsPillButton
                  key={q.en}
                  size="sm"
                  shape="pill"
                  tone={q.tone}
                  onClick={() => submitQuery(q.zh, q.en, q.tone)}
                >
                  {isZh ? q.zh : q.en}
                </LcarsPillButton>
              ))}
            </div>

            {/* Custom Query Command Form */}
            <form
              onSubmit={handleFormSubmit}
              className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-end"
            >
              <div className="min-w-0 sm:col-span-9">
                <LcarsInput
                  label={isZh ? "输入舰载电脑指令" : "ENTER LIBRARY COMPUTER QUERY"}
                  code="LCARS-CMD"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder={
                    isZh
                      ? "例如：分析 407-X 引力裂隙对曲速短舱的影响..."
                      : "e.g. Analyze gravimetric shear impact on starboard nacelle..."
                  }
                />
              </div>
              <div className="min-w-0 sm:col-span-3">
                <LcarsPillButton
                  type="submit"
                  tone="peach"
                  shape="pill"
                  loading={querying}
                  disabled={!command.trim() && !querying}
                  className="w-full"
                >
                  <LcarsIcon icon={Send} size="xs" />
                  <span>
                    {querying ? (isZh ? "检索中" : "RUNNING") : isZh ? "执行查询" : "EXECUTE"}
                  </span>
                </LcarsPillButton>
              </div>
            </form>

            {/* Audio-Visual LCARS Response Cards */}
            <div className="space-y-3">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  style={{
                    borderColor: "var(--lcr-rule)",
                    borderLeftColor: `var(--lcr-${entry.tone})`,
                    backgroundColor: "var(--lcr-bg-elevated)",
                  }}
                  className="lcr-panel-boot min-w-0 rounded-[4px] border border-l-[8px] p-4"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <LcarsBadge tone={entry.tone}>
                        <LcarsIcon icon={Cpu} size="xs" />
                        <span>{entry.channel}</span>
                      </LcarsBadge>
                      <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-amber-text)]">
                        {entry.id}
                      </span>
                    </div>
                    <span className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">
                      STARDATE {entry.stardate}
                    </span>
                  </div>
                  <div className="lcr-display text-sm font-bold text-[var(--lcr-peach-text)]">
                    &gt; {isZh ? entry.promptZh : entry.promptEn}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--lcr-ink)]">
                    {isZh ? entry.verdictZh : entry.verdictEn}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {entry.metrics.map((m) => (
                      <span
                        key={m}
                        style={{
                          borderColor: "var(--lcr-rule)",
                          backgroundColor: "var(--lcr-bg-surface)",
                        }}
                        className="lcr-mono rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold text-[var(--lcr-sky-text)]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </LcarsElbowFrame>
      </div>
    </div>
  );
}
