import { Activity, Filter, RotateCcw, Search, SlidersHorizontal, Wind } from "lucide-react";
import * as React from "react";
import {
  AeroVortexMark,
  DysonAlert,
  DysonBadge,
  DysonButton,
  DysonCard,
  type DysonBadgeTone,
} from "../primitives";

type SensorChannel = "all" | "pm01" | "pm25" | "voc" | "no2";

interface ChamberRun {
  id: string;
  channel: Exclude<SensorChannel, "all">;
  chamber: { zh: string; en: string };
  reading: string;
  pressureDrop: string;
  noiseDba: string;
  status: "optimal" | "elevated" | "fault";
  updated: string;
}

const CHAMBER_RUNS: ChamberRun[] = [
  {
    id: "RUN-4091",
    channel: "pm01",
    chamber: { zh: "光学微粒舱 A-01 · 超细气溶胶", en: "Optical Chamber A-01 · Ultrafine Aerosol" },
    reading: "2.4 µg/m³",
    pressureDrop: "-1.3 kPa",
    noiseDba: "48.2 dBA",
    status: "optimal",
    updated: "14:22:08",
  },
  {
    id: "RUN-4092",
    channel: "pm25",
    chamber: { zh: "风洞粉尘舱 B-04 · ISO 细尘负载", en: "Dust Tunnel B-04 · ISO Fine Test Dust" },
    reading: "8.1 µg/m³",
    pressureDrop: "-2.8 kPa",
    noiseDba: "54.6 dBA",
    status: "optimal",
    updated: "14:20:41",
  },
  {
    id: "RUN-4093",
    channel: "voc",
    chamber: { zh: "化学吸附舱 C-02 · 苯系挥发物", en: "Chemical Bay C-02 · Aromatic VOC Load" },
    reading: "312 ppb",
    pressureDrop: "-4.1 kPa",
    noiseDba: "58.9 dBA",
    status: "elevated",
    updated: "14:18:19",
  },
  {
    id: "RUN-4094",
    channel: "no2",
    chamber: { zh: "城市尾气模拟舱 D-03 · 二氧化氮", en: "Urban Exhaust Bay D-03 · NO2 Scrub" },
    reading: "18 ppb",
    pressureDrop: "-1.9 kPa",
    noiseDba: "50.4 dBA",
    status: "optimal",
    updated: "14:15:52",
  },
  {
    id: "RUN-4095",
    channel: "pm01",
    chamber: {
      zh: "极端阻塞测试舱 A-09 · 满载压降",
      en: "Stress Rig A-09 · Saturated Filter Load",
    },
    reading: "46.8 µg/m³",
    pressureDrop: "-9.4 kPa",
    noiseDba: "62.8 dBA",
    status: "fault",
    updated: "14:11:04",
  },
];

export default function DysonWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SensorChannel>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("RUN-4091");
  const [sortDesc, setSortDesc] = React.useState(true);

  const filteredRuns = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CHAMBER_RUNS.filter((run) => {
      if (channel !== "all" && run.channel !== channel) return false;
      if (!q) return true;
      return (
        run.id.toLowerCase().includes(q) ||
        run.chamber.zh.toLowerCase().includes(q) ||
        run.chamber.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      sortDesc ? b.updated.localeCompare(a.updated) : a.updated.localeCompare(b.updated)
    );
  }, [channel, query, sortDesc]);

  const selectedRun =
    filteredRuns.find((r) => r.id === selectedId) ?? filteredRuns[0] ?? CHAMBER_RUNS[0];

  const statusMeta = (status: ChamberRun["status"]): { tone: DysonBadgeTone; label: string } => {
    if (status === "optimal") return { tone: "clean", label: isZh ? "达标" : "OPTIMAL" };
    if (status === "elevated") return { tone: "warning", label: isZh ? "升高" : "ELEVATED" };
    return { tone: "danger", label: isZh ? "压降超限" : "PRESSURE FAULT" };
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Console Header */}
        <div
          style={{
            backgroundColor: "var(--dys-bg-card)",
            borderColor: "var(--dys-border)",
            borderRadius: "var(--dys-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AeroVortexMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-hepa-ink)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                PARTICLE & ACOUSTIC TELEMETRY CONSOLE
              </div>
              <h1
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-lg font-bold tracking-[-0.02em]"
              >
                {isZh
                  ? "光学微粒与声学风洞监测台"
                  : "Optical Particle & Acoustic Wind-Tunnel Console"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DysonBadge tone="hepa">
              <Activity size={11} />
              <span>15 kHz OPTICAL</span>
            </DysonBadge>
            <DysonButton variant="outline" size="sm" onClick={() => setSortDesc((prev) => !prev)}>
              <SlidersHorizontal size={13} />
              <span>
                {sortDesc
                  ? isZh
                    ? "最新优先"
                    : "Newest First"
                  : isZh
                    ? "最早优先"
                    : "Oldest First"}
              </span>
            </DysonButton>
          </div>
        </div>

        {/* Sensor Channel Summary Cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              ch: "PM0.1",
              val: "2.4 µg/m³",
              sub: isZh ? "捕集率 99.97%" : "99.97% capture",
              tone: "hepa" as const,
            },
            {
              ch: "PM2.5",
              val: "8.1 µg/m³",
              sub: isZh ? "ISO 细尘通道" : "ISO fine channel",
              tone: "clean" as const,
            },
            {
              ch: "VOC",
              val: "312 ppb",
              sub: isZh ? "催化炭层吸附" : "Catalytic carbon",
              tone: "warning" as const,
            },
            {
              ch: "NO₂",
              val: "18 ppb",
              sub: isZh ? "尾气模拟正常" : "Urban scrub nominal",
              tone: "copper" as const,
            },
          ].map((stat) => (
            <div
              key={stat.ch}
              style={{
                backgroundColor: "var(--dys-bg-card)",
                borderColor: "var(--dys-border)",
                borderRadius: "var(--dys-radius-md)",
              }}
              className="min-w-0 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  {stat.ch}
                </span>
                <DysonBadge tone={stat.tone}>{stat.ch}</DysonBadge>
              </div>
              <div
                style={{ fontFamily: "var(--dys-font-display)", color: "var(--dys-ink)" }}
                className="dys-tabular mt-1.5 text-xl font-bold"
              >
                {stat.val}
              </div>
              <div style={{ color: "var(--dys-ink-muted)" }} className="mt-0.5 text-xs">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Toolbar + Table + Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <DysonCard
              indexCode="LAB-LOG"
              title={isZh ? "测试舱工况运行记录" : "Chamber Run Telemetry Matrix"}
              action={
                <span
                  style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                  className="dys-tabular text-xs"
                >
                  {filteredRuns.length} / {CHAMBER_RUNS.length}
                </span>
              }
            >
              <div className="space-y-3 p-4">
                {/* Filter controls */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "all", label: isZh ? "全部通道" : "All" },
                        { id: "pm01", label: "PM0.1" },
                        { id: "pm25", label: "PM2.5" },
                        { id: "voc", label: "VOC" },
                        { id: "no2", label: "NO₂" },
                      ] as const
                    ).map((f) => (
                      <DysonButton
                        key={f.id}
                        variant={channel === f.id ? "primary" : "outline"}
                        size="xs"
                        onClick={() => setChannel(f.id)}
                      >
                        <Filter size={11} />
                        <span>{f.label}</span>
                      </DysonButton>
                    ))}
                  </div>

                  <div className="relative min-w-0 flex-1 sm:max-w-[220px]">
                    <Search
                      size={13}
                      style={{ color: "var(--dys-ink-muted)" }}
                      className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                    />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={isZh ? "筛选编号或舱室..." : "Filter run ID or bay..."}
                      aria-label={isZh ? "筛选测试记录" : "Filter chamber runs"}
                      style={{
                        backgroundColor: "var(--dys-bg-subtle)",
                        borderColor: "var(--dys-input)",
                        color: "var(--dys-ink)",
                        borderRadius: "var(--dys-radius-sm)",
                      }}
                      className="dys-ctrl dys-focus w-full border py-1.5 pr-2.5 pl-8 text-xs"
                    />
                  </div>
                </div>

                {/* Telemetry table */}
                {filteredRuns.length === 0 ? (
                  <div
                    style={{
                      backgroundColor: "var(--dys-bg-subtle)",
                      borderColor: "var(--dys-border)",
                      borderRadius: "var(--dys-radius-md)",
                    }}
                    className="space-y-3 border p-6 text-center"
                  >
                    <p
                      style={{ color: "var(--dys-ink-secondary)" }}
                      className="text-sm font-medium"
                    >
                      {isZh
                        ? "当前传感器通道无匹配测试记录"
                        : "No chamber runs match active filters"}
                    </p>
                    <DysonButton
                      variant="carbon"
                      size="sm"
                      onClick={() => {
                        setChannel("all");
                        setQuery("");
                      }}
                    >
                      <RotateCcw size={13} />
                      <span>{isZh ? "重置筛选条件" : "Reset Lab Filters"}</span>
                    </DysonButton>
                  </div>
                ) : (
                  <div
                    style={{
                      borderColor: "var(--dys-border)",
                      borderRadius: "var(--dys-radius-md)",
                    }}
                    className="overflow-x-auto border"
                  >
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--dys-bg-muted)",
                            borderColor: "var(--dys-border)",
                            color: "var(--dys-ink-muted)",
                            fontFamily: "var(--dys-font-mono)",
                          }}
                          className="border-b text-[10.5px] uppercase"
                        >
                          <th className="px-3 py-2 font-semibold">ID</th>
                          <th className="px-3 py-2 font-semibold">
                            {isZh ? "测试舱室" : "CHAMBER"}
                          </th>
                          <th className="px-3 py-2 font-semibold">
                            {isZh ? "实测浓度" : "READING"}
                          </th>
                          <th className="px-3 py-2 font-semibold">
                            {isZh ? "压降 / 噪声" : "DROP / dBA"}
                          </th>
                          <th className="px-3 py-2 font-semibold">{isZh ? "判定" : "STATUS"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRuns.map((run) => {
                          const active = run.id === selectedRun.id;
                          const st = statusMeta(run.status);
                          return (
                            <tr
                              key={run.id}
                              onClick={() => setSelectedId(run.id)}
                              style={{
                                backgroundColor: active ? "var(--dys-bg-hover)" : "transparent",
                                borderColor: "var(--dys-border)",
                              }}
                              className="dys-ctrl cursor-pointer border-b last:border-b-0"
                            >
                              <td
                                style={{
                                  fontFamily: "var(--dys-font-mono)",
                                  color: "var(--dys-primary-ink)",
                                }}
                                className="dys-tabular px-3 py-2.5 font-semibold whitespace-nowrap"
                              >
                                {run.id}
                              </td>
                              <td
                                style={{ color: "var(--dys-ink)" }}
                                className="px-3 py-2.5 font-medium"
                              >
                                {isZh ? run.chamber.zh : run.chamber.en}
                              </td>
                              <td
                                style={{
                                  fontFamily: "var(--dys-font-mono)",
                                  color: "var(--dys-ink)",
                                }}
                                className="dys-tabular px-3 py-2.5 font-semibold whitespace-nowrap"
                              >
                                {run.reading}
                              </td>
                              <td
                                style={{
                                  fontFamily: "var(--dys-font-mono)",
                                  color: "var(--dys-ink-muted)",
                                }}
                                className="dys-tabular px-3 py-2.5 whitespace-nowrap"
                              >
                                {run.pressureDrop} · {run.noiseDba}
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                <DysonBadge tone={st.tone}>{st.label}</DysonBadge>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </DysonCard>
          </div>

          {/* Right 4-column Run Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <DysonCard
              indexCode={selectedRun.id}
              title={isZh ? "单次测试诊断详情" : "Selected Run Inspector"}
            >
              <div className="space-y-4 p-4">
                <div className="space-y-1">
                  <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
                    {isZh ? "所属风洞舱室" : "Assigned Wind-Tunnel Bay"}
                  </div>
                  <div style={{ color: "var(--dys-ink)" }} className="text-sm font-semibold">
                    {isZh ? selectedRun.chamber.zh : selectedRun.chamber.en}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    style={{
                      backgroundColor: "var(--dys-bg-subtle)",
                      borderColor: "var(--dys-border)",
                      borderRadius: "var(--dys-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
                      className="text-[10px]"
                    >
                      {isZh ? "压降" : "PRESSURE"}
                    </div>
                    <div
                      style={{ color: "var(--dys-ink)", fontFamily: "var(--dys-font-mono)" }}
                      className="dys-tabular mt-0.5 text-sm font-bold"
                    >
                      {selectedRun.pressureDrop}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--dys-bg-subtle)",
                      borderColor: "var(--dys-border)",
                      borderRadius: "var(--dys-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
                      className="text-[10px]"
                    >
                      {isZh ? "声压" : "ACOUSTIC"}
                    </div>
                    <div
                      style={{ color: "var(--dys-ink)", fontFamily: "var(--dys-font-mono)" }}
                      className="dys-tabular mt-0.5 text-sm font-bold"
                    >
                      {selectedRun.noiseDba}
                    </div>
                  </div>
                </div>

                <DysonAlert
                  tone={
                    selectedRun.status === "fault"
                      ? "danger"
                      : selectedRun.status === "elevated"
                        ? "warning"
                        : "clean"
                  }
                  title={isZh ? "滤网压差与声学结论" : "Filter & Acoustic Verdict"}
                >
                  {selectedRun.status === "fault"
                    ? isZh
                      ? "压降达到 -9.4 kPa，建议立即执行 HEPA H13 滤芯反吹或更换检定。"
                      : "Pressure drop reached -9.4 kPa; replace or purge HEPA H13 cassette immediately."
                    : selectedRun.status === "elevated"
                      ? isZh
                        ? "挥发性有机物短时升高，系统已自动拉升至 Auto 中高速风道。"
                        : "Elevated VOC spike detected; controller escalated airflow into mid-high Auto band."
                      : isZh
                        ? "激光微粒计数与声学迷宫均处于 ISO 29463 标称区间内。"
                        : "Optical diffraction counts and acoustic attenuation remain inside ISO 29463 bounds."}
                </DysonAlert>

                <div className="flex flex-wrap gap-2">
                  <DysonButton variant="primary" size="sm" className="flex-1">
                    <Wind size={13} />
                    <span>{isZh ? "导出 CSV 曲线" : "Export Curve"}</span>
                  </DysonButton>
                  <DysonButton variant="copper" size="sm" onClick={() => setSelectedId("RUN-4091")}>
                    <span>{isZh ? "基线对比" : "Baseline"}</span>
                  </DysonButton>
                </div>
              </div>
            </DysonCard>
          </div>
        </div>
      </div>
    </div>
  );
}
