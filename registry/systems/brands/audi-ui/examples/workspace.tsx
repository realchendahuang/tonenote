import {
  Activity,
  CheckCircle2,
  Compass,
  Filter,
  Gauge,
  Lock,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Thermometer,
  Unlock,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AudAlert,
  AudBadge,
  AudButton,
  AudIcon,
  AudInput,
  AudModeTabs,
  AudRule,
  AudSectionHeader,
  AudTelemetryRing,
  AudTorqueSplitBar,
  VorsprungMark,
  type AudBadgeTone,
} from "../primitives";

type DriveMode = "efficiency" | "comfort" | "auto" | "dynamic" | "individual";
type DiagStatus = "all" | "nominal" | "regen" | "thermal" | "advisory";

interface SubsystemNode {
  id: string;
  busId: string;
  domain: { zh: string; en: string };
  name: { zh: string; en: string };
  status: Exclude<DiagStatus, "all">;
  metric: string;
  tempC: number;
  locked: boolean;
  note: { zh: string; en: string };
}

interface DrivePreset {
  label: { zh: string; en: string };
  frontPct: number;
  regenKw: number;
  socPct: number;
  rangeKm: number;
  packTempC: number;
  totalNm: number;
  rideHeightMm: string;
  steeringRatio: string;
  rearSteerDeg: string;
}

const DRIVE_PRESETS: Record<DriveMode, DrivePreset> = {
  efficiency: {
    label: { zh: "高效", en: "Efficiency" },
    frontPct: 72,
    regenKw: 94,
    socPct: 86,
    rangeKm: 618,
    packTempC: 26,
    totalNm: 470,
    rideHeightMm: "-15 mm",
    steeringRatio: "14.8 : 1",
    rearSteerDeg: "2.5°",
  },
  comfort: {
    label: { zh: "舒适", en: "Comfort" },
    frontPct: 54,
    regenKw: 58,
    socPct: 85,
    rangeKm: 576,
    packTempC: 28,
    totalNm: 540,
    rideHeightMm: "0 mm",
    steeringRatio: "15.2 : 1",
    rearSteerDeg: "3.5°",
  },
  auto: {
    label: { zh: "自动", en: "Auto" },
    frontPct: 50,
    regenKw: 68,
    socPct: 84,
    rangeKm: 562,
    packTempC: 29,
    totalNm: 600,
    rideHeightMm: "-5 mm",
    steeringRatio: "13.9 : 1",
    rearSteerDeg: "4.0°",
  },
  dynamic: {
    label: { zh: "动态", en: "Dynamic" },
    frontPct: 36,
    regenKw: 112,
    socPct: 82,
    rangeKm: 518,
    packTempC: 33,
    totalNm: 720,
    rideHeightMm: "-20 mm",
    steeringRatio: "12.4 : 1",
    rearSteerDeg: "5.0°",
  },
  individual: {
    label: { zh: "自定义", en: "Individual" },
    frontPct: 40,
    regenKw: 88,
    socPct: 84,
    rangeKm: 548,
    packTempC: 30,
    totalNm: 680,
    rideHeightMm: "-12 mm",
    steeringRatio: "12.8 : 1",
    rearSteerDeg: "4.5°",
  },
};

const INITIAL_SUBSYSTEMS: SubsystemNode[] = [
  {
    id: "sub-quattro",
    busId: "CAN-QT01",
    domain: { zh: "电控四驱", en: "quattro AWD" },
    name: { zh: "双电机毫秒扭矩矢量控制器", en: "Dual-Motor Torque Vector ECU" },
    status: "nominal",
    metric: "4.2 ms · 720 Nm",
    tempC: 44,
    locked: true,
    note: {
      zh: "前后轴碳化硅逆变器同步锁定，弯道侧向加速度传感器漂移小于 0.02g。",
      en: "Front and rear SiC inverters synced; lateral acceleration gyro drift within 0.02g.",
    },
  },
  {
    id: "sub-regen",
    busId: "CAN-RG04",
    domain: { zh: "动能回收", en: "e-tron Regen" },
    name: { zh: "线控制动与三挡能量回充阀组", en: "Brake-by-Wire & 3-Stage Regen" },
    status: "regen",
    metric: "-112 kW · 0.31g",
    tempC: 38,
    locked: true,
    note: {
      zh: "下坡与弯前滑行 92% 制动力由电机发电回收，机械卡钳处于零拖滞待命。",
      en: "92% of braking load handled electrically; friction calipers held at zero-drag clearance.",
    },
  },
  {
    id: "sub-thermal",
    busId: "CAN-TH08",
    domain: { zh: "800V 热管理", en: "800V Thermal" },
    name: { zh: "四通热泵与电芯预热回路", en: "4-Way Heat Pump & Cell Loop" },
    status: "thermal",
    metric: "29.4°C · Δ1.1°C",
    tempC: 29,
    locked: false,
    note: {
      zh: "正在为前方 22 km 处的英戈尔施塔特 800V 超充站执行电芯均温预调。",
      en: "Pre-warming cell modules ahead of the Ingolstadt 800V Ion-Hub 22 km downrange.",
    },
  },
  {
    id: "sub-air",
    busId: "CAN-CH12",
    domain: { zh: "底盘悬架", en: "Chassis Air" },
    name: { zh: "双腔主动空气悬架与后轮转向", en: "Dual-Chamber Air & Rear Steer" },
    status: "nominal",
    metric: "-20 mm · 5.0°",
    tempC: 35,
    locked: true,
    note: {
      zh: "高速气动低姿态已就位，后轮同向偏转 1.8° 增强变道稳定性。",
      en: "Aero-low ride height active; 1.8° in-phase rear steer stabilizes motorway lane changes.",
    },
  },
  {
    id: "sub-optics",
    busId: "CAN-MX19",
    domain: { zh: "矩阵光学", en: "Matrix Optics" },
    name: { zh: "64 像素激光远光与前视热像仪", en: "64-Zone Laser Beam & Thermal Cam" },
    status: "advisory",
    metric: "600 m · Fog 18%",
    tempC: 41,
    locked: false,
    note: {
      zh: "前方多瑙河谷轻雾检测已触发自动降眩光衰减，建议保持自适应雾光开启。",
      en: "Danube valley mist detected; automatic glare attenuation active—keep adaptive fog mask armed.",
    },
  },
];

const STATUS_META: Record<
  Exclude<DiagStatus, "all">,
  { tone: AudBadgeTone; zh: string; en: string; dot?: boolean }
> = {
  nominal: { tone: "quattro", zh: "标定正常", en: "NOMINAL" },
  regen: { tone: "regen", zh: "强回收中", en: "ACTIVE REGEN" },
  thermal: { tone: "thermal", zh: "热预调中", en: "PRE-HEAT" },
  advisory: { tone: "laser", zh: "光学提示", en: "ADVISORY", dot: true },
};

export default function AudiUiWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driveMode, setDriveMode] = React.useState<DriveMode>("dynamic");
  const [customFrontBias, setCustomFrontBias] = React.useState<number>(40);
  const [subsystems, setSubsystems] = React.useState<SubsystemNode[]>(INITIAL_SUBSYSTEMS);
  const [statusFilter, setStatusFilter] = React.useState<DiagStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sub-quattro");

  const basePreset = DRIVE_PRESETS[driveMode];
  const liveFrontPct = driveMode === "individual" ? customFrontBias : basePreset.frontPct;
  const liveRearPct = 100 - liveFrontPct;

  const filtered = subsystems.filter((node) => {
    if (statusFilter !== "all" && node.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${node.busId} ${node.domain.zh} ${node.domain.en} ${node.name.zh} ${node.name.en} ${node.metric}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeNode =
    subsystems.find((item) => item.id === selectedId) ?? filtered[0] ?? subsystems[0];
  const lockedCount = subsystems.filter((item) => item.locked).length;

  const toggleCalibrationLock = (id: string) => {
    setSubsystems((prev) =>
      prev.map((row) => (row.id === id ? { ...row, locked: !row.locked } : row))
    );
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setQuery("");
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
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Virtual Cockpit Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <VorsprungMark compact />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="text-[10.5px] font-bold tracking-[0.12em] uppercase"
                >
                  {isZh ? "虚拟座舱与 QUATTRO 遥测 OS" : "VIRTUAL COCKPIT & QUATTRO TELEMETRY OS"}
                </span>
                <AudBadge tone="laser" dot>
                  {isZh
                    ? `模式 · ${basePreset.label.zh}`
                    : `MODE · ${basePreset.label.en.toUpperCase()}`}
                </AudBadge>
              </div>
              <h1 className="aud-display text-[21px] font-bold sm:text-[26px]">
                {isZh
                  ? "Drive Select 矢量遥测与子系统诊断台"
                  : "Drive Select Radial Telemetry & Bus Diagnostics"}
              </h1>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
            className="flex flex-wrap items-center gap-4 border px-3.5 py-2"
          >
            <div>
              <div
                style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                className="text-[9.5px] font-bold uppercase"
              >
                {isZh ? "悬架高度" : "RIDE HEIGHT"}
              </div>
              <div
                style={{ fontFamily: "var(--aud-font-mono)" }}
                className="aud-tabular text-[13px] font-bold"
              >
                {basePreset.rideHeightMm}
              </div>
            </div>
            <div style={{ borderLeftColor: "var(--aud-rule)" }} className="border-l pl-4">
              <div
                style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                className="text-[9.5px] font-bold uppercase"
              >
                {isZh ? "转向比 / 后轮" : "STEER / REAR"}
              </div>
              <div
                style={{ fontFamily: "var(--aud-font-mono)" }}
                className="aud-tabular text-[13px] font-bold"
              >
                {basePreset.steeringRatio} · {basePreset.rearSteerDeg}
              </div>
            </div>
            <div style={{ borderLeftColor: "var(--aud-rule)" }} className="border-l pl-4">
              <div
                style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                className="text-[9.5px] font-bold uppercase"
              >
                {isZh ? "已锁标定" : "LOCKED ECU"}
              </div>
              <div
                style={{ fontFamily: "var(--aud-font-mono)", color: "var(--aud-primary-ink)" }}
                className="aud-tabular text-[13px] font-bold"
              >
                {lockedCount}/{subsystems.length}
              </div>
            </div>
          </div>
        </header>

        <AudRule laserLead />

        {/* 5-Mode Drive Select Bar */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AudModeTabs
              ariaLabel={isZh ? "Drive Select 驾驶模式" : "Drive Select mode switcher"}
              value={driveMode}
              onChange={setDriveMode}
              tabs={(["efficiency", "comfort", "auto", "dynamic", "individual"] as const).map(
                (m) => ({
                  id: m,
                  label: isZh ? DRIVE_PRESETS[m].label.zh : DRIVE_PRESETS[m].label.en,
                  meta: `${m === "individual" ? customFrontBias : DRIVE_PRESETS[m].frontPct}:${
                    100 - (m === "individual" ? customFrontBias : DRIVE_PRESETS[m].frontPct)
                  }`,
                })
              )}
            />
            <span
              style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
              className="aud-tabular text-[11px]"
            >
              {isZh ? "采样率 240 Hz · 800V 总线" : "240 HZ SAMPLE · 800V BUS"}
            </span>
          </div>

          {/* 4 Signature Radial Telemetry Rings */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <AudTelemetryRing
              value={liveRearPct}
              max={100}
              displayValue={`${liveFrontPct}:${liveRearPct}`}
              unit="F/R %"
              label={isZh ? "quattro 扭矩分配" : "quattro Torque Split"}
              sublabel={`${basePreset.totalNm} Nm`}
              tone="laser"
              secondaryPct={liveFrontPct}
              secondaryTone="quattro"
            />
            <AudTelemetryRing
              value={basePreset.regenKw}
              max={130}
              displayValue={`-${basePreset.regenKw}`}
              unit="kW"
              label={isZh ? "e-tron 动能回收" : "Recuperation Power"}
              sublabel={isZh ? "三挡拨片动态回充" : "Active axle regen"}
              tone="regen"
            />
            <AudTelemetryRing
              value={basePreset.socPct}
              max={100}
              displayValue={`${basePreset.socPct}%`}
              unit="800V"
              label={isZh ? "高压电池 SoC" : "HV Battery SoC"}
              sublabel={isZh ? "可用容量 89.4 kWh" : "89.4 kWh usable"}
              tone="quattro"
            />
            <AudTelemetryRing
              value={basePreset.rangeKm}
              max={700}
              displayValue={`${basePreset.rangeKm}`}
              unit="km"
              label={isZh ? "热管理预估续航" : "Thermal Range"}
              sublabel={`${basePreset.packTempC}°C ${isZh ? "电芯均温" : "pack avg"}`}
              tone="thermal"
            />
          </div>

          {/* Torque Split Bar + Interactive Individual Bias Tuner */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <AudTorqueSplitBar
                frontPct={liveFrontPct}
                frontLabel={isZh ? "前轴 FRONT" : "FRONT AXLE"}
                rearLabel={isZh ? "后轴 REAR" : "REAR AXLE"}
                totalNm={basePreset.totalNm}
              />
            </div>
            <div
              style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
              className="flex min-w-0 flex-col justify-center space-y-2 border p-3.5 lg:col-span-4"
            >
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <label
                  htmlFor="aud-bias-slider"
                  style={{ color: "var(--aud-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="flex items-center gap-1.5 font-bold uppercase"
                >
                  <AudIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "自定义前轴偏置" : "CUSTOM FRONT BIAS"}</span>
                </label>
                <span
                  style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="aud-tabular font-bold"
                >
                  {liveFrontPct}% / {liveRearPct}%
                </span>
              </div>
              <input
                id="aud-bias-slider"
                type="range"
                min={20}
                max={80}
                step={2}
                value={liveFrontPct}
                onChange={(e) => {
                  setDriveMode("individual");
                  setCustomFrontBias(Number(e.target.value));
                }}
                style={{ accentColor: "var(--aud-primary)" }}
                className="aud-focus w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Subsystem Diagnostics Filter Bar + Ledger & Calibration Inspector */}
        <section className="space-y-4">
          <AudSectionHeader
            kicker={isZh ? "CAN-FD 总线遥测节点" : "CAN-FD TELEMETRY BUS"}
            title={
              isZh
                ? "实时子系统诊断与标定锁止台账"
                : "Live Subsystem Diagnostics & Calibration Ledger"
            }
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <AudInput
                id="aud-bus-search"
                type="search"
                label={isZh ? "检索节点编号、域或指标" : "Search CAN ID, Subsystem, or Metric"}
                value={query}
                onChange={setQuery}
                placeholder={
                  isZh ? "输入 CAN-QT01、回收、热泵..." : "Try CAN-QT01, Regen, Matrix..."
                }
                leftIcon={<AudIcon icon={Search} size="sm" />}
              />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 md:col-span-7 md:justify-end">
              <span
                style={{ color: "var(--aud-ink-muted)" }}
                className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold"
              >
                <AudIcon icon={Filter} size="xs" />
                {isZh ? "筛选：" : "Filter:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "All" },
                  { id: "nominal", zh: "正常", en: "Nominal" },
                  { id: "regen", zh: "回收", en: "Regen" },
                  { id: "thermal", zh: "热管理", en: "Thermal" },
                  { id: "advisory", zh: "提示", en: "Advisory" },
                ] as const
              ).map((st) => (
                <AudButton
                  key={st.id}
                  variant={statusFilter === st.id ? "primary" : "default"}
                  size="sm"
                  onClick={() => setStatusFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </AudButton>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 8 Columns: Scrollable Diagnostics Table */}
            <div className="min-w-0 lg:col-span-8">
              {filtered.length > 0 ? (
                <div
                  style={{ borderColor: "var(--aud-border)" }}
                  className="overflow-x-auto border"
                >
                  <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--aud-surface-elevated)",
                          borderBottomColor: "var(--aud-rule)",
                          color: "var(--aud-ink-muted)",
                        }}
                        className="border-b text-[10.5px] font-bold tracking-[0.08em] uppercase"
                      >
                        <th className="px-3 py-2.5">{isZh ? "总线 / 域" : "Bus / Domain"}</th>
                        <th className="px-3 py-2.5">{isZh ? "子系统控制器" : "Controller"}</th>
                        <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                        <th className="px-3 py-2.5 text-right">
                          {isZh ? "实时读数" : "Telemetry"}
                        </th>
                        <th className="px-3 py-2.5 text-right">{isZh ? "标定锁" : "Lock"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const isSelected = activeNode.id === row.id;
                        const st = STATUS_META[row.status];
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              backgroundColor: isSelected ? "var(--aud-surface)" : "var(--aud-bg)",
                              borderBottomColor: "var(--aud-border)",
                            }}
                            className="aud-ctrl cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-3 py-3 align-top">
                              <div
                                style={{
                                  fontFamily: "var(--aud-font-mono)",
                                  color: "var(--aud-primary-ink)",
                                }}
                                className="aud-tabular text-[11px] font-bold"
                              >
                                {row.busId}
                              </div>
                              <div
                                style={{ color: "var(--aud-ink-muted)" }}
                                className="mt-0.5 text-[11px]"
                              >
                                {isZh ? row.domain.zh : row.domain.en}
                              </div>
                            </td>
                            <td className="px-3 py-3 align-top">
                              <div className="font-semibold">
                                {isZh ? row.name.zh : row.name.en}
                              </div>
                              <div
                                style={{
                                  color: "var(--aud-ink-muted)",
                                  fontFamily: "var(--aud-font-mono)",
                                }}
                                className="aud-tabular mt-0.5 text-[11px]"
                              >
                                {row.tempC}°C
                              </div>
                            </td>
                            <td className="px-3 py-3 align-top whitespace-nowrap">
                              <AudBadge tone={st.tone} dot={st.dot}>
                                {isZh ? st.zh : st.en}
                              </AudBadge>
                            </td>
                            <td
                              style={{ fontFamily: "var(--aud-font-mono)" }}
                              className="aud-tabular px-3 py-3 text-right align-top text-[12px] font-semibold whitespace-nowrap"
                            >
                              {row.metric}
                            </td>
                            <td className="px-3 py-3 text-right align-top">
                              <AudButton
                                variant={row.locked ? "mono" : "default"}
                                size="sm"
                                leftIcon={<AudIcon icon={row.locked ? Lock : Unlock} size="xs" />}
                                onClick={() => toggleCalibrationLock(row.id)}
                              >
                                {row.locked ? (isZh ? "已锁" : "Locked") : isZh ? "锁定" : "Lock"}
                              </AudButton>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: "var(--aud-surface)",
                    borderColor: "var(--aud-border)",
                  }}
                  className="space-y-3 border p-6 text-center"
                >
                  <div className="aud-display text-[18px] font-bold">
                    {isZh ? "未找到匹配的 CAN-FD 遥测节点" : "No Matching CAN-FD Telemetry Nodes"}
                  </div>
                  <p style={{ color: "var(--aud-ink-muted)" }} className="text-[13px]">
                    {isZh
                      ? "请重置状态过滤或清空搜索关键词以恢复全部座舱诊断通道。"
                      : "Reset status filters or clear search query to restore all active cockpit diagnostic channels."}
                  </p>
                  <AudButton
                    variant="primary"
                    size="sm"
                    leftIcon={<AudIcon icon={RotateCcw} size="xs" />}
                    onClick={resetFilters}
                  >
                    {isZh ? "重置总线筛选" : "Reset Bus Filters"}
                  </AudButton>
                </div>
              )}
            </div>

            {/* Right 4 Columns: Live Calibration Inspector */}
            <aside className="min-w-0 space-y-4 lg:col-span-4">
              <div
                style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
                className="aud-panel-in space-y-3.5 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                    className="text-[11px] font-bold tracking-[0.1em] uppercase"
                  >
                    {activeNode.busId}
                  </span>
                  <AudBadge
                    tone={STATUS_META[activeNode.status].tone}
                    dot={STATUS_META[activeNode.status].dot}
                  >
                    {isZh ? STATUS_META[activeNode.status].zh : STATUS_META[activeNode.status].en}
                  </AudBadge>
                </div>

                <h3 className="aud-display text-[18px] font-bold">
                  {isZh ? activeNode.name.zh : activeNode.name.en}
                </h3>

                <AudRule />

                <div className="grid grid-cols-2 gap-3 text-[12px]">
                  <div>
                    <div
                      style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                      className="text-[10px] uppercase"
                    >
                      {isZh ? "实时通道" : "LIVE CHANNEL"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--aud-font-mono)" }}
                      className="aud-tabular mt-0.5 font-bold"
                    >
                      {activeNode.metric}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                      className="text-[10px] uppercase"
                    >
                      {isZh ? "模块温度" : "MODULE TEMP"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--aud-font-mono)" }}
                      className="aud-tabular mt-0.5 flex items-center gap-1 font-bold"
                    >
                      <AudIcon icon={Thermometer} size="xs" />
                      {activeNode.tempC}°C
                    </div>
                  </div>
                </div>

                <p
                  style={{ color: "var(--aud-ink-secondary)" }}
                  className="text-[13px] leading-relaxed"
                >
                  {isZh ? activeNode.note.zh : activeNode.note.en}
                </p>

                <AudButton
                  variant={activeNode.locked ? "default" : "primary"}
                  size="sm"
                  leftIcon={<AudIcon icon={activeNode.locked ? Unlock : CheckCircle2} size="xs" />}
                  onClick={() => toggleCalibrationLock(activeNode.id)}
                >
                  {activeNode.locked
                    ? isZh
                      ? "解锁在线微调"
                      : "Unlock Calibration"
                    : isZh
                      ? "确认并锁定标定"
                      : "Lock Calibration"}
                </AudButton>
              </div>

              <AudAlert
                tone="quattro"
                title={isZh ? "电控四驱预见性抓地" : "Predictive quattro Grip"}
              >
                {isZh
                  ? "结合前视摄像头与轮速差，系统可在车轮打滑前 120 毫秒预加载后轴扭矩。"
                  : "Fuses forward optics and wheel-speed deltas to preload rear torque 120 ms ahead of slip."}
              </AudAlert>
            </aside>
          </div>
        </section>

        <AudRule />

        <footer
          style={{ color: "var(--aud-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <span className="flex items-center gap-1.5">
            <AudIcon icon={Activity} size="xs" />
            {isZh
              ? "Vorsprung Drive OS · 虚拟座舱遥测工作台"
              : "Vorsprung Drive OS · Virtual Cockpit Telemetry OS"}
          </span>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="aud-tabular flex items-center gap-1">
              <AudIcon icon={Compass} size="xs" />
              {liveFrontPct}:{liveRearPct}
            </span>
            <span className="aud-tabular flex items-center gap-1">
              <AudIcon icon={Zap} size="xs" />-{basePreset.regenKw} kW
            </span>
            <span className="aud-tabular flex items-center gap-1">
              <AudIcon icon={Gauge} size="xs" />
              {filtered.length}/{subsystems.length} ECU
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
