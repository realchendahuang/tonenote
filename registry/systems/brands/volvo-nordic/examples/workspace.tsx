import { Eye, Filter, Radar, RotateCcw, ShieldCheck, Wind } from "lucide-react";
import * as React from "react";
import {
  HavenCompassMark,
  VlvBadge,
  VlvButton,
  VlvIcon,
  VlvPanel,
  VlvSafetyTile,
  VlvSegmented,
  VlvSwitch,
  type VlvTone,
} from "../primitives";

interface SensorModule {
  id: string;
  name: { zh: string; en: string };
  zone: "exterior" | "cabin";
  range: string;
  status: "safe" | "warn";
  statusLabel: { zh: string; en: string };
  detail: { zh: string; en: string };
}

const SENSORS: SensorModule[] = [
  {
    id: "roof-lidar",
    name: { zh: "车顶长距激光雷达", en: "Roof Long-Range LiDAR" },
    zone: "exterior",
    range: "250 m",
    status: "safe",
    statusLabel: { zh: "校准正常", en: "Nominal" },
    detail: {
      zh: "暗夜无眩光识别前方静止车辆与行人",
      en: "Low-light obstacle & pedestrian horizon active",
    },
  },
  {
    id: "front-radar",
    name: { zh: "前向毫米波雷达阵列", en: "Forward Millimeter Radar" },
    zone: "exterior",
    range: "180 m",
    status: "safe",
    statusLabel: { zh: "守护中", en: "Guarding" },
    detail: {
      zh: "雨雪雾天持续跟踪 Pilot Assist 跟车间距",
      en: "Tracks Pilot Assist headway in rain and snow",
    },
  },
  {
    id: "driver-cam",
    name: { zh: "Driver Understanding 双目监测", en: "Driver Understanding Optics" },
    zone: "cabin",
    range: "Cabin",
    status: "safe",
    statusLabel: { zh: "专注平稳", en: "Attentive" },
    detail: { zh: "低焦虑视线轨迹分析，零侵入提醒", en: "Non-intrusive gaze stability monitoring" },
  },
  {
    id: "occupant-radar",
    name: { zh: "全舱毫米波乘员感知", en: "Interior Occupant Radar" },
    zone: "cabin",
    range: "3 Rows",
    status: "safe",
    statusLabel: { zh: "就绪", en: "Ready" },
    detail: {
      zh: "离车锁门时防遗留儿童与宠物微动监测",
      en: "Sub-millimeter cabin occupancy check on lock",
    },
  },
  {
    id: "road-friction",
    name: { zh: "北欧路面附着力传感器", en: "Nordic Surface Friction Sense" },
    zone: "exterior",
    range: "1°C Frost",
    status: "warn",
    statusLabel: { zh: "低温霜冻", en: "Frost Notice" },
    detail: {
      zh: "检测到桥面低温微霜，建议保持 2.5 s 以上时距",
      en: "Light bridge frost detected; keep >= 2.5 s gap",
    },
  },
];

export default function VolvoNordicWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [headway, setHeadway] = React.useState<"1.5" | "2.0" | "2.5" | "3.0">("2.5");
  const [cleanZoneBoost, setCleanZoneBoost] = React.useState(true);
  const [calmNightDim, setCalmNightDim] = React.useState(true);
  const [zoneFilter, setZoneFilter] = React.useState<"all" | "exterior" | "cabin">("all");
  const [onlyAdvisories, setOnlyAdvisories] = React.useState(false);

  const filteredSensors = SENSORS.filter((sensor) => {
    const matchesZone = zoneFilter === "all" || sensor.zone === zoneFilter;
    const matchesWarn = !onlyAdvisories || sensor.status === "warn";
    return matchesZone && matchesWarn;
  });

  const pm25Value = cleanZoneBoost ? "4" : "11";
  const cabinTemp = calmNightDim ? "21.0" : "21.5";

  const resetFilters = () => {
    setZoneFilter("all");
    setOnlyAdvisories(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlv-bg)",
        color: "var(--vlv-ink)",
        fontFamily: "var(--vlv-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Cabin HMI Calm Header */}
        <header
          style={{
            backgroundColor: "var(--vlv-surface)",
            borderColor: "var(--vlv-border)",
            borderRadius: "var(--vlv-radius-lg)",
            boxShadow: "var(--vlv-shadow-card)",
          }}
          className="flex flex-col gap-4 border p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <HavenCompassMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[18px] font-semibold tracking-[-0.015em]">
                  {isZh ? "SafeSpace 静谧座舱安全台" : "SafeSpace Calm Cabin HMI"}
                </h1>
                <VlvBadge tone="safe" dot mono>
                  PILOT 4.2 · READY
                </VlvBadge>
              </div>
              <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12.5px]">
                {isZh
                  ? "专为行车一瞥可读性设计：低焦虑感知状态、跟车时距与 CleanZone 空气守护。"
                  : "Engineered for eyes-in-motion clarity: calm perimeter readiness, headway spacing, and CleanZone air."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VlvBadge tone="primary" mono>
              WLTP 585 km
            </VlvBadge>
            <VlvBadge tone="birch" mono>
              {cabinTemp}°C · {isZh ? "静音模式" : "QUIET"}
            </VlvBadge>
          </div>
        </header>

        {/* Glanceable Safety Telemetry Row */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <VlvSafetyTile
            eyebrow="LIDAR PERIMETER"
            value="250"
            unit="m"
            tone="safe"
            statusLabel={isZh ? "清晰" : "CLEAR"}
            caption={
              isZh
                ? "前方车道与路侧盲区持续静默扫描。"
                : "Forward corridor & roadside envelope clear."
            }
          />
          <VlvSafetyTile
            eyebrow="PILOT HEADWAY"
            value={headway}
            unit="s"
            tone="primary"
            statusLabel={isZh ? "平稳" : "CALM"}
            caption={
              isZh ? "依据车速自动维持安全制动距离。" : "Speed-adaptive safe braking cushion."
            }
          />
          <VlvSafetyTile
            eyebrow="CLEANZONE PM2.5"
            value={pm25Value}
            unit="µg/m³"
            tone={cleanZoneBoost ? "safe" : "birch"}
            statusLabel={cleanZoneBoost ? (isZh ? "森林级" : "OPTIMAL") : isZh ? "标准" : "STD"}
            caption={
              isZh
                ? "座舱双层过滤实时监测细微颗粒物。"
                : "Live dual-stage cabin air particulate index."
            }
          />
          <VlvSafetyTile
            eyebrow="DRIVER FOCUS"
            value="99"
            unit="%"
            tone="safe"
            statusLabel={isZh ? "专注" : "STEADY"}
            caption={
              isZh ? "视线稳定，无需任何辅助介入。" : "Gaze steady; zero intervention required."
            }
          />
        </section>

        {/* Main Split: Calm Cabin Controls + Sensor Diagnostics Table */}
        <div className="grid gap-6 lg:grid-cols-12">
          <VlvPanel
            className="lg:col-span-5"
            surface="birch"
            eyebrow={isZh ? "座舱护航调节" : "CABIN SANCTUARY CONTROLS"}
            title={isZh ? "Pilot Assist 时距与空气舒适" : "Pilot Assist Headway & Air Comfort"}
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <div
                  style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                  className="flex items-center gap-1.5 text-[11px] font-medium uppercase"
                >
                  <VlvIcon icon={Radar} size="xs" />
                  <span>{isZh ? "安全跟车时距 (秒)" : "SAFE FOLLOWING GAP (SECONDS)"}</span>
                </div>
                <VlvSegmented
                  label={isZh ? "选择跟车时距" : "Select following headway"}
                  value={headway}
                  onChange={setHeadway}
                  options={[
                    { value: "1.5", label: "1.5 s" },
                    { value: "2.0", label: "2.0 s" },
                    { value: "2.5", label: "2.5 s" },
                    { value: "3.0", label: "3.0 s" },
                  ]}
                />
              </div>

              <div
                style={{ borderColor: "var(--vlv-birch-border)" }}
                className="space-y-4 border-t pt-4"
              >
                <VlvSwitch
                  checked={cleanZoneBoost}
                  onChange={setCleanZoneBoost}
                  tone="safe"
                  label={isZh ? "CleanZone 深度预净化" : "CleanZone Deep Purification"}
                  statusText={cleanZoneBoost ? "4 µg/m³" : "11 µg/m³"}
                  description={
                    isZh
                      ? "开启后座舱空气洁净度维持在北欧森林基准。"
                      : "Maintains cabin particulates at Nordic forest baseline."
                  }
                />
                <VlvSwitch
                  checked={calmNightDim}
                  onChange={setCalmNightDim}
                  tone="primary"
                  label={isZh ? "峡湾夜航低眩光仪表面" : "Fjord Calm Night Display"}
                  statusText={calmNightDim ? (isZh ? "舒缓" : "CALM") : isZh ? "标准" : "STD"}
                  description={
                    isZh
                      ? "隐去非关键次级信息，保留导航与安全核心提示。"
                      : "Tucks non-essential widgets away during night highway drives."
                  }
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--vlv-surface)",
                  borderColor: "var(--vlv-birch-border)",
                  borderRadius: "var(--vlv-radius-md)",
                }}
                className="flex items-center gap-3 border p-3.5 text-[12.5px]"
              >
                <span style={{ color: "var(--vlv-safe-ink)" }}>
                  <VlvIcon icon={Wind} size="md" />
                </span>
                <span style={{ color: "var(--vlv-ink-secondary)" }}>
                  {isZh
                    ? "当前车舱处于静谧巡航状态：声压 54 dB，所有被动与主动安全环路正常。"
                    : "Sanctuary cruising nominal: 54 dB interior quietness, all safety loops active."}
                </span>
              </div>
            </div>
          </VlvPanel>

          {/* Filterable Sensor Diagnostic Table */}
          <VlvPanel
            className="lg:col-span-7"
            eyebrow={isZh ? "全域安全传感器诊断" : "PERIMETER SENSOR DIAGNOSTICS"}
            title={
              isZh
                ? `实时在线模块 (${filteredSensors.length}/${SENSORS.length})`
                : `Active Safety Modules (${filteredSensors.length}/${SENSORS.length})`
            }
            action={
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "exterior", zh: "车外感知", en: "Exterior" },
                    { id: "cabin", zh: "座舱监测", en: "Cabin" },
                  ] as const
                ).map((tab) => {
                  const active = zoneFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setZoneFilter(tab.id)}
                      style={{
                        borderRadius: "var(--vlv-radius-pill)",
                        backgroundColor: active
                          ? "var(--vlv-primary)"
                          : "var(--vlv-surface-elevated)",
                        color: active ? "var(--vlv-ink-on-primary)" : "var(--vlv-ink-secondary)",
                        borderColor: active ? "transparent" : "var(--vlv-border)",
                      }}
                      className="vlv-glide vlv-focus cursor-pointer border px-3 py-1 text-[11.5px] font-medium"
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-pressed={onlyAdvisories}
                  onClick={() => setOnlyAdvisories((prev) => !prev)}
                  style={{
                    borderRadius: "var(--vlv-radius-pill)",
                    backgroundColor: onlyAdvisories
                      ? "var(--vlv-warn-soft)"
                      : "var(--vlv-surface-elevated)",
                    color: onlyAdvisories ? "var(--vlv-warn-ink)" : "var(--vlv-ink-secondary)",
                    borderColor: onlyAdvisories ? "var(--vlv-warn-border)" : "var(--vlv-border)",
                  }}
                  className="vlv-glide vlv-focus cursor-pointer border px-3 py-1 text-[11.5px] font-medium"
                >
                  {isZh ? "仅看提示" : "Advisories"}
                </button>
              </div>
            }
          >
            {filteredSensors.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--vlv-surface-elevated)",
                  borderColor: "var(--vlv-border)",
                  borderRadius: "var(--vlv-radius-md)",
                }}
                className="flex flex-col items-center justify-center gap-3 border border-dashed p-8 text-center"
              >
                <span style={{ color: "var(--vlv-ink-muted)" }}>
                  <VlvIcon icon={Filter} size="lg" />
                </span>
                <div className="space-y-1">
                  <div className="text-[14px] font-semibold">
                    {isZh ? "当前筛选范围暂无告警模块" : "No Advisories in This Sensor Group"}
                  </div>
                  <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12.5px]">
                    {isZh
                      ? "该区域所有安全传感器均运行平稳，可重置筛选查看完整自检列表。"
                      : "Every sensor in this zone is operating smoothly. Reset filters to view all modules."}
                  </p>
                </div>
                <VlvButton variant="secondary" size="sm" onClick={resetFilters}>
                  <VlvIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "恢复全部传感器" : "Show All Sensors"}</span>
                </VlvButton>
              </div>
            ) : (
              <div
                style={{ borderColor: "var(--vlv-border)", borderRadius: "var(--vlv-radius-md)" }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--vlv-surface-elevated)",
                        borderColor: "var(--vlv-border)",
                        color: "var(--vlv-ink-muted)",
                      }}
                      className="border-b font-mono text-[10.5px] uppercase"
                    >
                      <th className="px-3.5 py-2.5 font-medium">
                        {isZh ? "传感器模块" : "Module"}
                      </th>
                      <th className="px-3.5 py-2.5 font-medium">{isZh ? "覆盖" : "Envelope"}</th>
                      <th className="px-3.5 py-2.5 font-medium">{isZh ? "状态" : "State"}</th>
                      <th className="px-3.5 py-2.5 font-medium">
                        {isZh ? "静默说明" : "Calm Note"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSensors.map((sensor) => {
                      const tone: VlvTone = sensor.status === "warn" ? "warn" : "safe";
                      return (
                        <tr
                          key={sensor.id}
                          style={{ borderColor: "var(--vlv-divider)" }}
                          className="border-b last:border-b-0"
                        >
                          <td className="px-3.5 py-3 font-medium">
                            <div className="flex items-center gap-2">
                              <VlvIcon
                                icon={sensor.zone === "cabin" ? Eye : ShieldCheck}
                                size="xs"
                              />
                              <span>{isZh ? sensor.name.zh : sensor.name.en}</span>
                            </div>
                          </td>
                          <td
                            style={{
                              color: "var(--vlv-ink)",
                              fontFamily: "var(--vlv-font-mono)",
                            }}
                            className="vlv-tabular px-3.5 py-3 whitespace-nowrap"
                          >
                            {sensor.range}
                          </td>
                          <td className="px-3.5 py-3 whitespace-nowrap">
                            <VlvBadge tone={tone} dot>
                              {isZh ? sensor.statusLabel.zh : sensor.statusLabel.en}
                            </VlvBadge>
                          </td>
                          <td style={{ color: "var(--vlv-ink-secondary)" }} className="px-3.5 py-3">
                            {isZh ? sensor.detail.zh : sensor.detail.en}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </VlvPanel>
        </div>
      </div>
    </div>
  );
}
