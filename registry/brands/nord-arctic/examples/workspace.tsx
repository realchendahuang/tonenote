import { Activity, RotateCcw, Search, Snowflake, Thermometer } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraIcon,
  NraInput,
  NraTabs,
  type NraBadgeTone,
  type NraLocale,
} from "../primitives";

type SensorDomain = "all" | "glacier" | "aurora" | "marine";

interface PolarSensor {
  id: string;
  code: string;
  domain: "glacier" | "aurora" | "marine";
  name: { zh: string; en: string };
  reading: string;
  battery: string;
  status: { zh: string; en: string; tone: NraBadgeTone };
  elevation: string;
  notes: { zh: string; en: string };
}

const SENSORS: PolarSensor[] = [
  {
    id: "s1",
    code: "GLC-402",
    domain: "glacier",
    name: { zh: "孔斯布林冰芯钻孔温度链", en: "Kongsvegen Borehole Thermistor" },
    reading: "-13.4°C",
    battery: "94%",
    status: { zh: "稳态", en: "Nominal", tone: "green" },
    elevation: "620m ASL",
    notes: {
      zh: "深层 80m 冰温在过去 72 小时内保持 +/-0.02°C 稳定，未见融水渗流。",
      en: "80m firn core stable within +/-0.02°C across 72h; zero meltwater percolation detected.",
    },
  },
  {
    id: "s2",
    code: "AUR-557",
    domain: "aurora",
    name: { zh: "全天极光光谱摄影仪 #2", en: "All-Sky 557.7nm Spectrometer #2" },
    reading: "Kp 2.8",
    battery: "88%",
    status: { zh: "活跃", en: "Active", tone: "frost" },
    elevation: "474m ASL",
    notes: {
      zh: "北偏东 18° 出现平缓绿青弧带，大气能见度 38km，云量 < 10%。",
      en: "Calm green-cyan arc at NNE 18 deg; visibility 38km with <10% cirrus veil.",
    },
  },
  {
    id: "s3",
    code: "MRN-118",
    domain: "marine",
    name: { zh: "峡湾潮汐与海冰厚度声呐", en: "Fjord Sea-Ice Draft Sonar" },
    reading: "1.42 m",
    battery: "61%",
    status: { zh: "关注", en: "Watch", tone: "amber" },
    elevation: "-12m Depth",
    notes: {
      zh: "暖洋流舌端逼近外湾，建议提高声呐采样频率至每 10 分钟一次。",
      en: "Atlantic warm inflow tongue near outer bay; recommend 10-minute ping cadence.",
    },
  },
  {
    id: "s4",
    code: "GLC-519",
    domain: "glacier",
    name: { zh: "北坡风吹雪沉积激光雷达", en: "North Ridge Snowdrift LiDAR" },
    reading: "+18 cm",
    battery: "43%",
    status: { zh: "低温告警", en: "Cold Drift", tone: "orange" },
    elevation: "790m ASL",
    notes: {
      zh: "阵风达 16m/s 伴随表层雪晶搬运，加热光学窗口已自动开启。",
      en: "16m/s katabatic gusts shifting surface snow; optical window heater engaged.",
    },
  },
  {
    id: "s5",
    code: "AUR-630",
    domain: "aurora",
    name: { zh: "630nm 红光高空电离层探针", en: "630nm High-Altitude Ion Probe" },
    reading: "1.14 kR",
    battery: "97%",
    status: { zh: "稳态", en: "Nominal", tone: "purple" },
    elevation: "510m ASL",
    notes: {
      zh: "高层 F 区电离层回波清晰，适合与南极共轭站联合比对。",
      en: "Clean F-region emissions ready for conjugate polar station cross-check.",
    },
  },
];

export default function NordArcticWorkspace({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [domain, setDomain] = React.useState<SensorDomain>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("s1");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SENSORS.filter((s) => {
      if (domain !== "all" && s.domain !== domain) return false;
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.name.zh.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q)
      );
    });
  }, [domain, query]);

  const activeSensor = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setDomain("all");
    setQuery("");
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Toolbar */}
        <header className="nra-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="nra-display text-xl font-bold text-[var(--nra-ink)]">
                {isZh ? "极地传感监测工作台" : "Polar Telemetry Workbench"}
              </h1>
              <NraBadge tone="frost">
                {filtered.length} / {SENSORS.length}
              </NraBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--nra-ink-sub)]">
              {isZh
                ? "筛选冰川、极光与海冰节点，实时查看校准读数与现场诊断日志。"
                : "Filter glacier, aurora, and sea-ice nodes to inspect calibrated readings and field diagnostics."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <NraTabs
              value={domain}
              onChange={setDomain}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: SENSORS.length },
                { id: "glacier", label: isZh ? "冰川" : "Glacier", count: 2 },
                { id: "aurora", label: isZh ? "极光" : "Aurora", count: 2 },
                { id: "marine", label: isZh ? "海冰" : "Marine", count: 1 },
              ]}
            />
          </div>
        </header>

        {/* Search strip */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <NraInput
              aria-label={isZh ? "检索传感器编号或名称" : "Search sensors"}
              placeholder={
                isZh
                  ? "搜索编号或站名（如 GLC-402、极光、Sonar）..."
                  : "Search by code or sensor name (e.g. GLC-402, Aurora)..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query || domain !== "all" ? (
            <NraButton variant="outline" onClick={resetFilters}>
              <NraIcon icon={RotateCcw} size="xs" />
              {isZh ? "重置筛选" : "Reset"}
            </NraButton>
          ) : null}
        </div>

        {/* Main Split: Responsive Table + Inspector */}
        {filtered.length === 0 ? (
          <div className="nra-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <NraIcon icon={Search} size="lg" className="text-[var(--nra-frost-text)]" />
            <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
              {isZh ? "未找到匹配的极地传感节点" : "No Matching Polar Sensors"}
            </h2>
            <p className="max-w-md text-xs text-[var(--nra-ink-muted)]">
              {isZh
                ? "当前筛选条件下没有传感记录，点击下方按钮即可恢复全部斯瓦尔巴站点。"
                : "No telemetry nodes match your current filter. Restore the full Svalbard registry below."}
            </p>
            <NraButton variant="frost" onClick={resetFilters}>
              <NraIcon icon={RotateCcw} size="xs" />
              {isZh ? "一键恢复全部节点" : "Restore All Sensors"}
            </NraButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="nra-card min-w-0 overflow-hidden lg:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] text-[11px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                      <th className="nra-mono px-4 py-3 font-semibold">{isZh ? "编号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "观测节点" : "Node"}</th>
                      <th className="nra-mono px-4 py-3 font-semibold">
                        {isZh ? "实时读数" : "Reading"}
                      </th>
                      <th className="nra-mono px-4 py-3 font-semibold">
                        {isZh ? "电量" : "Power"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--nra-rule-faint)]">
                    {filtered.map((s) => {
                      const isSel = activeSensor?.id === s.id;
                      return (
                        <tr
                          key={s.id}
                          onClick={() => setSelectedId(s.id)}
                          className={[
                            "nra-transition cursor-pointer",
                            isSel
                              ? "bg-[var(--nra-fjord-soft)]"
                              : "hover:bg-[var(--nra-bg-elevated)]/60",
                          ].join(" ")}
                        >
                          <td className="nra-mono px-4 py-3 font-semibold text-[var(--nra-frost-text)]">
                            {s.code}
                          </td>
                          <td className="px-4 py-3 font-medium text-[var(--nra-ink)]">
                            {isZh ? s.name.zh : s.name.en}
                          </td>
                          <td className="nra-mono px-4 py-3 font-semibold text-[var(--nra-ink)]">
                            {s.reading}
                          </td>
                          <td className="nra-mono px-4 py-3 text-[var(--nra-ink-sub)]">
                            {s.battery}
                          </td>
                          <td className="px-4 py-3">
                            <NraBadge tone={s.status.tone}>
                              {isZh ? s.status.zh : s.status.en}
                            </NraBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {activeSensor ? (
              <aside className="nra-card min-w-0 space-y-4 p-5 lg:col-span-4">
                <div className="flex items-center justify-between gap-2">
                  <NraBadge tone="frost">{activeSensor.code}</NraBadge>
                  <NraBadge tone={activeSensor.status.tone}>
                    {isZh ? activeSensor.status.zh : activeSensor.status.en}
                  </NraBadge>
                </div>
                <div>
                  <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                    {isZh ? activeSensor.name.zh : activeSensor.name.en}
                  </h2>
                  <p className="nra-mono mt-1 text-xs text-[var(--nra-ink-muted)]">
                    {activeSensor.elevation}
                  </p>
                </div>

                <div className="nra-panel-deep grid grid-cols-2 gap-3 p-3.5">
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--nra-ink-muted)]">
                      <NraIcon
                        icon={Thermometer}
                        size="xs"
                        className="text-[var(--nra-frost-text)]"
                      />
                      <span>{isZh ? "读数" : "Reading"}</span>
                    </div>
                    <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-ink)]">
                      {activeSensor.reading}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--nra-ink-muted)]">
                      <NraIcon
                        icon={Activity}
                        size="xs"
                        className="text-[var(--nra-aurora-green-text)]"
                      />
                      <span>{isZh ? "蓄电池" : "Battery"}</span>
                    </div>
                    <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-aurora-green-text)]">
                      {activeSensor.battery}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="nra-mono text-[11px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    {isZh ? "现场诊断备注" : "Field Diagnostic Note"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? activeSensor.notes.zh : activeSensor.notes.en}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-[var(--nra-rule)] pt-3 text-xs text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Snowflake} size="xs" className="text-[var(--nra-frost-text)]" />
                  <span>
                    {isZh ? "极夜低噪链路已校准" : "Polar-night low-noise link calibrated"}
                  </span>
                </div>
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
