import {
  Activity,
  Compass,
  Cpu,
  Gauge,
  Navigation,
  Radar,
  Radio,
  Shield,
  ShieldAlert,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  LcarsAlertSwitch,
  LcarsBadge,
  LcarsElbowFrame,
  LcarsEmblemMark,
  LcarsIcon,
  LcarsPillButton,
  LcarsStatusBar,
  LcarsTelemetryMatrix,
  lcarsConditionClass,
  type LcarsCondition,
  type LcarsLocale,
  type LcarsTone,
} from "../primitives";

type StationId = "ops" | "eng" | "sci" | "tac";
type PropulsionMode = "impulse" | "cruise" | "high-warp";

interface StationSpec {
  id: StationId;
  code: string;
  labelZh: string;
  labelEn: string;
  officerZh: string;
  officerEn: string;
  deck: string;
  tone: LcarsTone;
  summaryZh: string;
  summaryEn: string;
  metrics: { labelZh: string; labelEn: string; value: string }[];
}

const STATIONS: StationSpec[] = [
  {
    id: "ops",
    code: "01-OPS",
    labelZh: "舰桥综合",
    labelEn: "OPERATIONS",
    officerZh: "伊芙琳·万斯中校 · 行动官",
    officerEn: "Cmdr. Evelyn Vance · Operations",
    deck: "DECK 01 · BRIDGE",
    tone: "peach",
    summaryZh:
      "全舰等线性主计算机群运行稳定，子空间中继链路与 24 个甲板生命维持回路均处于标称阈值内。",
    summaryEn:
      "Primary isolinear computer cores nominal; subspace relay links and all 24 deck environmental loops hold within calibrated bands.",
    metrics: [
      { labelZh: "在线甲板", labelEn: "ACTIVE DECKS", value: "24 / 24" },
      { labelZh: "舰员在岗", labelEn: "CREW COMPLEMENT", value: "418" },
      { labelZh: "总线延迟", labelEn: "ISOLINEAR LATENCY", value: "0.04 ms" },
    ],
  },
  {
    id: "eng",
    code: "02-ENG",
    labelZh: "曲速工程",
    labelEn: "PROPULSION",
    officerZh: "塔里克·哈达德少校 · 轮机长",
    officerEn: "Lt. Cmdr. Tariq Haddad · Chief Engineer",
    deck: "DECK 18 · WARP CORE",
    tone: "amber",
    summaryZh:
      "正反物质反应腔磁约束场保持 99.6% 对称平衡，双曲速短舱等离子体喷射器处于最佳巡航温度。",
    summaryEn:
      "Matter-antimatter magnetic containment holds 99.6% symmetry; dual nacelle plasma injectors sit inside nominal cruise envelope.",
    metrics: [
      { labelZh: "核心输出", labelEn: "CORE OUTPUT", value: "1,480 TJ" },
      { labelZh: "磁约束场", labelEn: "CONTAINMENT", value: "99.6%" },
      { labelZh: "冷却循环", labelEn: "COOLANT FLOW", value: "412 L/s" },
    ],
  },
  {
    id: "sci",
    code: "03-SCI",
    labelZh: "星图测绘",
    labelEn: "ASTROMETRICS",
    officerZh: "高桥空博士 · 首席科学官",
    officerEn: "Dr. Sora Takahashi · Chief Science",
    deck: "DECK 04 · SENSOR LAB",
    tone: "sky",
    summaryZh:
      "长程多光谱阵列正在持续扫描船帆座电离星云边界，已完成 14.2 光年扇区的重力波潮汐标定。",
    summaryEn:
      "Long-range multispectral array actively charts the Vela Ion Nebula perimeter across a 14.2 light-year gravimetric sweep.",
    metrics: [
      { labelZh: "扫描半径", labelEn: "SCAN RANGE", value: "14.2 LY" },
      { labelZh: "已标定信标", labelEn: "RELAY BUOYS", value: "09 ONLINE" },
      { labelZh: "异常信号", labelEn: "ANOMALIES", value: "02 TRACKED" },
    ],
  },
  {
    id: "tac",
    code: "04-TAC",
    labelZh: "战术偏导",
    labelEn: "TACTICAL",
    officerZh: "玛雅·奥卡福上尉 · 战术官",
    officerEn: "Lt. Maya Okafor · Tactical Officer",
    deck: "DECK 14 · SHIELD GRID",
    tone: "lavender",
    summaryZh: "四象限主偏导护盾已完成谐波轮换，舰体极化装甲与短程防撞偏导阵列处于即时待命状态。",
    summaryEn:
      "Four-quadrant primary deflector grid completed harmonic rotation; hull polarization and navigational deflectors stand ready.",
    metrics: [
      { labelZh: "护盾谐波", labelEn: "SHIELD HARMONIC", value: "257.4 MHz" },
      { labelZh: "舰体完整度", labelEn: "HULL INTEGRITY", value: "100.0%" },
      { labelZh: "防撞偏导", labelEn: "NAV DEFLECTOR", value: "NOMINAL" },
    ],
  },
];

export default function LcarsLandingScene({ locale = "zh" }: { locale?: LcarsLocale }) {
  const isZh = locale === "zh";

  const [condition, setCondition] = React.useState<LcarsCondition>("normal");
  const [stationId, setStationId] = React.useState<StationId>("ops");
  const [propulsion, setPropulsion] = React.useState<PropulsionMode>("cruise");
  const [runningDiag, setRunningDiag] = React.useState(false);
  const [diagStamp, setDiagStamp] = React.useState("40782.41");

  const activeStation = STATIONS.find((s) => s.id === stationId) ?? STATIONS[0];

  const warpOutput = propulsion === "high-warp" ? 96 : propulsion === "cruise" ? 78 : 34;
  const shieldPower = condition === "red" ? 100 : condition === "yellow" ? 89 : 72;
  const sensorGain = stationId === "sci" ? 94 : condition === "red" ? 92 : 81;
  const lifeSupport = 99;

  const warpLabel =
    propulsion === "high-warp" ? "WARP 8.9" : propulsion === "cruise" ? "WARP 6.2" : "IMPULSE 0.4C";

  const triggerDiagnostic = () => {
    setRunningDiag(true);
    window.setTimeout(() => {
      setRunningDiag(false);
      setDiagStamp(`40782.${Math.floor(42 + Math.random() * 54)}`);
    }, 450);
  };

  const MISSION_CARDS = [
    {
      code: "MSN-407A",
      tone: "peach" as LcarsTone,
      titleZh: "船帆座星云边界测绘",
      titleEn: "Vela Nebula Cartography",
      metaZh: "扇区 407 · 进度 84% · 科学部",
      metaEn: "SECTOR 407 · 84% COMPLETE · SCIENCE",
      descZh: "对电离尘埃云内的亚空间干涉带进行三维等高线采样，建立安全跃迁走廊。",
      descEn:
        "Mapping subspace interference bands across ionized dust shelves to plot safe warp corridors.",
    },
    {
      code: "MSN-407B",
      tone: "sky" as LcarsTone,
      titleZh: "深空中继浮标 44 号校准",
      titleEn: "Relay Buoy 44 Calibration",
      metaZh: "距离 1.8 光年 · 信号 +4.2 dB",
      metaEn: "1.8 LY RANGE · SIGNAL +4.2 DB",
      descZh: "同步远端量子时钟并切换备用高频信道，保障星舰编队零丢包遥测通信。",
      descEn:
        "Synchronizing remote quantum clocks and backup transceivers for lossless fleet telemetry.",
    },
    {
      code: "MSN-407C",
      tone: "amber" as LcarsTone,
      titleZh: "主曲速短舱等离子均衡",
      titleEn: "Nacelle Plasma Balancing",
      metaZh: "甲板 18 · 温差 < 0.3 K",
      metaEn: "DECK 18 · DELTA < 0.3 K",
      descZh: "执行三级等线性导流阀自动微调，降低高速曲速巡航时的子空间尾流扰动。",
      descEn:
        "Fine-tuning isolinear manifold valves to minimize subspace wake distortion at high warp.",
    },
    {
      code: "MSN-407D",
      tone: "lavender" as LcarsTone,
      titleZh: "全舰医疗生物遥测巡检",
      titleEn: "Fleet Biometric Sweep",
      metaZh: "甲板 11 · 418 名舰员标称",
      metaEn: "DECK 11 · 418 CREW NOMINAL",
      descZh: "核验深空辐射屏蔽指标与舱室大气微粒指数，全舰生命支持回路无异常。",
      descEn:
        "Verifying cosmic radiation shielding and atmospheric particulates across all crew quarters.",
    },
  ];

  return (
    <div
      className={`lcr-root min-h-full w-full overflow-x-hidden ${lcarsConditionClass(condition)}`}
    >
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-10">
        <LcarsElbowFrame
          code="NCC-407"
          title={isZh ? "子午号星舰 · 主舰桥总控台" : "USS MERIDIAN · MAIN BRIDGE CONSOLE"}
          subtitle={`STARDATE ${diagStamp} · SECTOR 407`}
          footerCode={
            condition === "red"
              ? "RED ALERT // ALL HANDS BATTLE STATIONS // NCC-407"
              : condition === "yellow"
                ? "YELLOW ALERT // TACTICAL DEFLECTORS RAISED // NCC-407"
                : "LCARS 407.8 // VANGUARD-CLASS EXPLORATORY CRUISER"
          }
          condition={condition}
          railItems={STATIONS.map((s) => ({
            code: s.code,
            label: isZh ? s.labelZh : s.labelEn,
            tone: s.tone,
            active: stationId === s.id,
            onClick: () => setStationId(s.id),
          }))}
          headerSlot={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <LcarsBadge
                  tone={condition === "red" ? "crimson" : "peach"}
                  solid={condition === "red"}
                >
                  <LcarsIcon icon={condition === "red" ? ShieldAlert : Navigation} size="xs" />
                  <span>{warpLabel}</span>
                </LcarsBadge>
                <LcarsBadge tone="sky">
                  <LcarsIcon icon={Compass} size="xs" />
                  <span>HDG 142.8 MARK 019</span>
                </LcarsBadge>
              </div>
              <LcarsAlertSwitch condition={condition} onChange={setCondition} locale={locale} />
            </div>
          }
        >
          {/* HERO COMMAND BANNER */}
          <header
            style={{
              borderColor: "var(--lcr-rule)",
              backgroundColor: "var(--lcr-bg-surface)",
            }}
            className="lcr-panel-boot mb-6 rounded-[4px] border p-4 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-8">
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <LcarsEmblemMark className="h-8 w-8 shrink-0 text-[var(--lcr-ink)]" />
                  <span className="lcr-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-amber-text)]">
                    {isZh
                      ? "先锋级深空勘测舰 · 舷号 NCC-407"
                      : "VANGUARD-CLASS EXPLORATORY CRUISER · REGISTRY NCC-407"}
                  </span>
                </div>
                <h1 className="lcr-display text-[clamp(1.85rem,4.4vw,3.1rem)] leading-[1.06] font-bold text-[var(--lcr-ink)]">
                  {isZh
                    ? "子午号星舰 · 图书馆电脑与舰桥遥测中枢"
                    : "USS MERIDIAN // BRIDGE OPERATIONS & TELEMETRY HUB"}
                </h1>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--lcr-ink-secondary)]">
                  {isZh
                    ? "实时汇聚全舰 24 层甲板等线性数据流。通过左侧弯管脊柱切换行动、工程、科学或战术席位，并直接调度曲速航速与全舰戒备级别。"
                    : "Unified isolinear bridge telemetry across all 24 decks. Switch command stations along the left spine rail, modulate warp propulsion, and trigger live fleet alert choreography."}
                </p>
              </div>

              <div className="min-w-0 space-y-2.5 lg:col-span-4">
                <div className="lcr-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--lcr-ink-muted)]">
                  {isZh ? "推进航速预设" : "PROPULSION ENGAGEMENT"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      {
                        id: "impulse",
                        label: isZh ? "脉冲 0.4C" : "IMPULSE",
                        shape: "cap-left" as const,
                      },
                      {
                        id: "cruise",
                        label: isZh ? "曲速 6.2" : "WARP 6.2",
                        shape: "block" as const,
                      },
                      {
                        id: "high-warp",
                        label: isZh ? "曲速 8.9" : "WARP 8.9",
                        shape: "cap-right" as const,
                      },
                    ] as const
                  ).map((mode) => (
                    <LcarsPillButton
                      key={mode.id}
                      size="sm"
                      shape={mode.shape}
                      tone={propulsion === mode.id ? "peach" : "outline"}
                      onClick={() => setPropulsion(mode.id)}
                    >
                      {mode.label}
                    </LcarsPillButton>
                  ))}
                </div>
                <div className="pt-1">
                  <LcarsPillButton
                    size="sm"
                    tone="sky"
                    shape="pill"
                    loading={runningDiag}
                    onClick={triggerDiagnostic}
                    className="w-full"
                  >
                    <LcarsIcon icon={Sparkles} size="xs" />
                    <span>
                      {runningDiag
                        ? isZh
                          ? "执行三级诊断..."
                          : "RUNNING LEVEL-3 DIAGNOSTIC..."
                        : isZh
                          ? "运行全舰三级诊断"
                          : "RUN LEVEL-3 DIAGNOSTIC"}
                    </span>
                  </LcarsPillButton>
                </div>
              </div>
            </div>
          </header>

          {/* MAIN TELEMETRY + ACTIVE STATION SPLIT */}
          <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 7: Warp & Sensor Status Bars + Telemetry Matrix */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 space-y-3.5 rounded-[4px] border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <LcarsIcon icon={Gauge} size="sm" className="text-[var(--lcr-peach-text)]" />
                    <h2 className="lcr-display text-base font-bold text-[var(--lcr-ink)]">
                      {isZh ? "核心动力与偏导遥测光条" : "PRIMARY PROPULSION & SENSOR BARS"}
                    </h2>
                  </div>
                  <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-sky-text)]">
                    SYNC {diagStamp}
                  </span>
                </div>

                <LcarsStatusBar
                  code="WRP-18"
                  label={isZh ? "反物质曲速核心输出" : "ANTIMATTER WARP CORE"}
                  value={warpOutput}
                  tone={propulsion === "high-warp" || condition === "red" ? "crimson" : "peach"}
                  sublabel={
                    isZh
                      ? `推进状态：${warpLabel} · 磁约束对称度 99.6%`
                      : `VELOCITY: ${warpLabel} · CONTAINMENT SYMMETRY 99.6%`
                  }
                />
                <LcarsStatusBar
                  code="SHD-14"
                  label={isZh ? "主偏导护盾发生器" : "PRIMARY DEFLECTOR SHIELDS"}
                  value={shieldPower}
                  tone={condition === "red" ? "crimson" : condition === "yellow" ? "amber" : "sky"}
                  sublabel={
                    isZh
                      ? "四象限谐波同步 · 257.4 MHz 频率锁定"
                      : "4-QUADRANT HARMONIC LOCK · 257.4 MHZ"
                  }
                />
                <LcarsStatusBar
                  code="SEN-04"
                  label={isZh ? "子空间长程传感器增益" : "LONG-RANGE SUBSPACE GAIN"}
                  value={sensorGain}
                  tone="lavender"
                  sublabel={
                    isZh
                      ? "船帆座扇区 14.2 光年多光谱覆盖"
                      : "VELA SECTOR 14.2 LY MULTISPECTRAL COVERAGE"
                  }
                />
                <LcarsStatusBar
                  code="ENV-11"
                  label={isZh ? "全舰大气与重力场稳定" : "LIFE SUPPORT & INERTIAL DAMPERS"}
                  value={lifeSupport}
                  tone="amber"
                />
              </div>

              <LcarsTelemetryMatrix locale={locale} condition={condition} compact />
            </div>

            {/* Right 5: Active Bridge Station Inspector */}
            <aside
              style={{
                borderColor: "var(--lcr-rule-strong)",
                backgroundColor: "var(--lcr-bg-surface)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[4px] border p-4 sm:p-5 lg:col-span-5"
            >
              <div className="min-w-0 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <LcarsBadge tone={activeStation.tone} solid>
                      <span>{activeStation.code}</span>
                    </LcarsBadge>
                    <h2 className="lcr-display mt-2 text-2xl font-bold text-[var(--lcr-ink)]">
                      {isZh ? activeStation.labelZh : activeStation.labelEn}
                    </h2>
                    <p className="lcr-mono mt-0.5 text-[11px] font-semibold text-[var(--lcr-amber-text)]">
                      {activeStation.deck}
                    </p>
                  </div>
                  <LcarsIcon
                    icon={
                      stationId === "eng"
                        ? Zap
                        : stationId === "sci"
                          ? Radar
                          : stationId === "tac"
                            ? Shield
                            : Cpu
                    }
                    size="lg"
                    className="text-[var(--lcr-peach-text)]"
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--lcr-rule)",
                    backgroundColor: "var(--lcr-bg-elevated)",
                  }}
                  className="rounded-[3px] border p-3"
                >
                  <div className="lcr-mono text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                    {isZh ? "值更官" : "OFFICER ON WATCH"}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--lcr-ink)]">
                    {isZh ? activeStation.officerZh : activeStation.officerEn}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                  {isZh ? activeStation.summaryZh : activeStation.summaryEn}
                </p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                  {activeStation.metrics.map((m) => (
                    <div
                      key={m.labelEn}
                      style={{
                        borderColor: "var(--lcr-rule-faint)",
                        backgroundColor: "var(--lcr-bg-elevated)",
                      }}
                      className="flex items-center justify-between gap-2 rounded-[3px] border px-3 py-2"
                    >
                      <span className="lcr-mono text-[10px] uppercase text-[var(--lcr-ink-muted)]">
                        {isZh ? m.labelZh : m.labelEn}
                      </span>
                      <span className="lcr-mono text-xs font-bold text-[var(--lcr-sky-text)]">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--lcr-rule)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              >
                <span className="lcr-mono inline-flex items-center gap-1.5 text-[10px] font-semibold text-[var(--lcr-ink-muted)]">
                  <LcarsIcon icon={Radio} size="xs" className="text-[var(--lcr-lavender-text)]" />
                  <span>{isZh ? "子空间信道加密锁定" : "SUBSPACE CHANNEL ENCRYPTED"}</span>
                </span>
                <LcarsBadge tone={condition === "red" ? "crimson" : "sky"}>
                  <LcarsIcon icon={Activity} size="xs" />
                  <span>{condition === "red" ? "ALERT" : "ONLINE"}</span>
                </LcarsBadge>
              </div>
            </aside>
          </div>

          {/* MISSION BRIEFINGS STRIP */}
          <section>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-lavender-text)]">
                {isZh ? "当前扇区航行与科研任务" : "ACTIVE SECTOR DIRECTIVES"}
              </span>
              <span className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">
                {isZh
                  ? "点击左侧弯管脊柱切换值更席位"
                  : "SELECT LEFT RAIL BLOCKS TO SWITCH BRIDGE STATION"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MISSION_CARDS.map((card) => (
                <article
                  key={card.code}
                  style={{
                    borderColor: "var(--lcr-rule)",
                    borderLeftColor: `var(--lcr-${card.tone})`,
                    backgroundColor: "var(--lcr-bg-surface)",
                  }}
                  className="min-w-0 rounded-[3px] border border-l-[6px] p-4"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="lcr-mono text-[10px] font-bold text-[var(--lcr-amber-text)]">
                      {card.code}
                    </span>
                    <span className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">
                      {isZh ? card.metaZh : card.metaEn}
                    </span>
                  </div>
                  <h3 className="lcr-display text-base font-bold text-[var(--lcr-ink)]">
                    {isZh ? card.titleZh : card.titleEn}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                    {isZh ? card.descZh : card.descEn}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </LcarsElbowFrame>
      </div>
    </div>
  );
}
