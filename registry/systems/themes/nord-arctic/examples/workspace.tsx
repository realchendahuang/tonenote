import {
  Activity,
  Check,
  Radio,
  RotateCcw,
  Search,
  Snowflake,
  Terminal,
  Thermometer,
} from "lucide-react";
import * as React from "react";
import {
  NraAuroraSparkline,
  NraBadge,
  NraButton,
  NraIcon,
  NraInput,
  NraTabs,
  type NraBadgeTone,
  type NraLocale,
} from "../primitives";

type SensorDomain = "all" | "glacier" | "aurora" | "marine" | "ports";

interface PolarSensor {
  id: string;
  code: string;
  domain: "glacier" | "aurora" | "marine" | "ports";
  name: { zh: string; en: string };
  reading: string;
  battery: string;
  nordToken: string;
  status: { zh: string; en: string; tone: NraBadgeTone };
  elevation: string;
  sparkUnit: string;
  sparkTone: "frost" | "green" | "amber" | "purple";
  sparkData: number[];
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
    nordToken: "nord8 · #88c0d0",
    status: { zh: "稳态", en: "Nominal", tone: "green" },
    elevation: "620m ASL",
    sparkUnit: "°C abs",
    sparkTone: "frost",
    sparkData: [13.2, 13.3, 13.4, 13.35, 13.5, 13.42, 13.48, 13.41, 13.39, 13.44, 13.41, 13.4],
    notes: {
      zh: "深层 80m 冰温在过去 72 小时内保持 ±0.02°C 稳定，未见融水渗流。",
      en: "80m firn core stable within ±0.02°C across 72h; zero meltwater percolation detected.",
    },
  },
  {
    id: "s2",
    code: "AUR-557",
    domain: "aurora",
    name: { zh: "全天 557.7nm 极光光谱仪 #2", en: "All-Sky 557.7nm Spectrometer #2" },
    reading: "2.78 kR",
    battery: "88%",
    nordToken: "nord14 · #a3be8c",
    status: { zh: "活跃", en: "Active", tone: "frost" },
    elevation: "474m ASL",
    sparkUnit: "kR",
    sparkTone: "green",
    sparkData: [1.15, 1.32, 1.28, 1.64, 1.92, 1.84, 2.28, 2.46, 2.18, 2.62, 2.54, 2.78],
    notes: {
      zh: "北偏东 18° 出现平缓绿青弧带，大气能见度 38km，云量 < 10%。",
      en: "Calm green-cyan arc at NNE 18 deg; visibility 38km with <10% cirrus veil.",
    },
  },
  {
    id: "s3",
    code: "MRN-118",
    domain: "marine",
    name: { zh: "国王峡湾海冰吃水声呐", en: "Kongsfjorden Sea-Ice Draft Sonar" },
    reading: "1.42 m",
    battery: "61%",
    nordToken: "nord13 · #ebcb8b",
    status: { zh: "关注", en: "Watch", tone: "amber" },
    elevation: "-12m Depth",
    sparkUnit: "m",
    sparkTone: "amber",
    sparkData: [1.62, 1.6, 1.58, 1.56, 1.54, 1.51, 1.49, 1.48, 1.46, 1.45, 1.43, 1.42],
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
    nordToken: "nord12 · #d08770",
    status: { zh: "低温告警", en: "Cold Drift", tone: "orange" },
    elevation: "790m ASL",
    sparkUnit: "cm",
    sparkTone: "amber",
    sparkData: [4, 5.5, 6.2, 8.1, 9.4, 11.0, 12.6, 13.8, 15.1, 16.4, 17.2, 18.0],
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
    nordToken: "nord15 · #b48ead",
    status: { zh: "稳态", en: "Nominal", tone: "purple" },
    elevation: "510m ASL",
    sparkUnit: "kR",
    sparkTone: "purple",
    sparkData: [0.68, 0.74, 0.81, 0.79, 0.92, 0.96, 1.02, 0.98, 1.06, 1.11, 1.09, 1.14],
    notes: {
      zh: "高层 F 区电离层回波清晰，适合与南极共轭站联合比对。",
      en: "Clean F-region emissions ready for conjugate polar station cross-check.",
    },
  },
  {
    id: "s6",
    code: "B16-NVIM",
    domain: "ports",
    name: { zh: "Base16 Neovim / Treesitter 映射", en: "Base16 Neovim & Treesitter Port" },
    reading: "16 / 16",
    battery: "100%",
    nordToken: "nord7 · #8fbcbb",
    status: { zh: "已校准", en: "Verified", tone: "mint" },
    elevation: "YAML v0.11",
    sparkUnit: "pts",
    sparkTone: "frost",
    sparkData: [68, 72, 74, 79, 82, 85, 88, 91, 93, 96, 98, 100],
    notes: {
      zh: "全部 Nord0–Nord15 词法组与 LSP 诊断色已对齐 Polar Night / Snow Storm 昼夜映射。",
      en: "All Nord0–Nord15 highlight groups and LSP diagnostics aligned across Polar Night & Snow Storm.",
    },
  },
  {
    id: "s7",
    code: "B16-TERM",
    domain: "ports",
    name: { zh: "Alacritty / Ghostty ANSI 16 终端套件", en: "Alacritty & Ghostty ANSI-16 Port" },
    reading: "16 ANSI",
    battery: "100%",
    nordToken: "nord10 · #5e81ac",
    status: { zh: "已校准", en: "Verified", tone: "frost" },
    elevation: "TrueColor",
    sparkUnit: "pts",
    sparkTone: "green",
    sparkData: [74, 76, 80, 82, 85, 87, 90, 92, 94, 96, 99, 100],
    notes: {
      zh: "ANSI 0–15 严格绑定 Nord0–Nord15，并针对风雪浅色终端提供高可读霜青与极光文本映射。",
      en: "ANSI 0–15 bound strictly to Nord0–Nord15 with crisp Frost & Aurora foregrounds for daylight terminals.",
    },
  },
];

export default function NordArcticWorkspace({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [domain, setDomain] = React.useState<SensorDomain>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("s2");
  const [pinging, setPinging] = React.useState(false);
  const [lastPing, setLastPing] = React.useState<string>("22:18:04 UTC");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SENSORS.filter((s) => {
      if (domain !== "all" && s.domain !== domain) return false;
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.name.zh.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        s.nordToken.toLowerCase().includes(q)
      );
    });
  }, [domain, query]);

  const activeSensor = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setDomain("all");
    setQuery("");
  };

  const handleDiagnosticPing = () => {
    setPinging(true);
    window.setTimeout(() => {
      setPinging(false);
      setLastPing("22:19:12 UTC");
    }, 520);
  };

  const domainCounts = {
    all: SENSORS.length,
    glacier: SENSORS.filter((s) => s.domain === "glacier").length,
    aurora: SENSORS.filter((s) => s.domain === "aurora").length,
    marine: SENSORS.filter((s) => s.domain === "marine").length,
    ports: SENSORS.filter((s) => s.domain === "ports").length,
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Telemetry Desk Rail */}
        <header className="nra-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] px-5 py-2 font-mono text-[11px] text-[var(--nra-ink-muted)]">
            <span>POLAR SENSOR NETWORK &amp; BASE16 PORT TELEMETRY DESK</span>
            <span className="text-[var(--nra-aurora-green-text)]">LAST SYNC · {lastPing}</span>
          </div>
          <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="nra-display text-xl font-bold text-[var(--nra-ink)]">
                  {isZh ? "极地传感与 Base16 端口遥测台" : "Polar Sensor & Base16 Port Desk"}
                </h1>
                <NraBadge tone="frost">
                  {filtered.length} / {SENSORS.length}
                </NraBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--nra-ink-sub)]">
                {isZh
                  ? "统一巡检斯瓦尔巴冰川、557.7nm 极光、海冰浮标与 Base16 编辑器端口校准状态。"
                  : "Inspect glacier boreholes, 557.7nm aurora arrays, sea-ice sonar, and Base16 editor port calibrations."}
              </p>
            </div>

            <NraTabs
              value={domain}
              onChange={setDomain}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: domainCounts.all },
                { id: "glacier", label: isZh ? "冰川" : "Glacier", count: domainCounts.glacier },
                { id: "aurora", label: isZh ? "极光" : "Aurora", count: domainCounts.aurora },
                { id: "marine", label: isZh ? "海冰" : "Marine", count: domainCounts.marine },
                {
                  id: "ports",
                  label: isZh ? "Base16 端口" : "Base16 Ports",
                  count: domainCounts.ports,
                },
              ]}
            />
          </div>
        </header>

        {/* Search + Quick Telemetry Metrics */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end lg:col-span-8">
            <div className="min-w-0 flex-1">
              <NraInput
                aria-label={isZh ? "检索传感器编号、名称或 Nord Token" : "Search sensors or tokens"}
                placeholder={
                  isZh
                    ? "搜索编号、站点、端口或 Nord 色号（如 AUR-557、Neovim、nord14）..."
                    : "Search code, station, port, or Nord token (e.g. AUR-557, Neovim, nord14)..."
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

          <div className="nra-card grid grid-cols-3 divide-x divide-[var(--nra-rule-faint)] lg:col-span-4">
            <div className="min-w-0 px-3 py-2">
              <div className="nra-mono truncate text-[10px] text-[var(--nra-ink-muted)]">
                557.7nm
              </div>
              <div className="nra-mono text-sm font-bold text-[var(--nra-aurora-green-text)]">
                2.78 kR
              </div>
            </div>
            <div className="min-w-0 px-3 py-2">
              <div className="nra-mono truncate text-[10px] text-[var(--nra-ink-muted)]">
                BASE16
              </div>
              <div className="nra-mono text-sm font-bold text-[var(--nra-frost-text)]">16 / 16</div>
            </div>
            <div className="min-w-0 px-3 py-2">
              <div className="nra-mono truncate text-[10px] text-[var(--nra-ink-muted)]">
                {isZh ? "告警" : "Alerts"}
              </div>
              <div className="nra-mono text-sm font-bold text-[var(--nra-aurora-amber-text)]">
                2 WATCH
              </div>
            </div>
          </div>
        </div>

        {/* Main Split: Responsive Telemetry Ledger + Diagnostic Sparkline Panel */}
        {filtered.length === 0 ? (
          <div className="nra-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <NraIcon icon={Search} size="lg" className="text-[var(--nra-frost-text)]" />
            <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
              {isZh ? "未找到匹配的极地传感或端口节点" : "No Matching Polar Nodes or Ports"}
            </h2>
            <p className="max-w-md text-xs text-[var(--nra-ink-muted)]">
              {isZh
                ? "当前检索或域筛选下无遥测条目，点击下方按钮一键恢复完整观测站与 Base16 端口清单。"
                : "No telemetry nodes match your current filter. Restore the full Svalbard sensor & Base16 registry below."}
            </p>
            <NraButton variant="frost" onClick={resetFilters}>
              <NraIcon icon={RotateCcw} size="xs" />
              {isZh ? "一键恢复全部节点" : "Restore All Nodes"}
            </NraButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="nra-card min-w-0 overflow-hidden lg:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] text-[11px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                      <th className="nra-mono px-4 py-3 font-semibold">{isZh ? "编号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">
                        {isZh ? "观测节点 / 端口" : "Node / Port"}
                      </th>
                      <th className="nra-mono px-4 py-3 font-semibold">
                        {isZh ? "实时读数" : "Reading"}
                      </th>
                      <th className="nra-mono px-4 py-3 font-semibold">Nord Token</th>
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
                          <td className="px-4 py-3">
                            <div className="font-medium text-[var(--nra-ink)]">
                              {isZh ? s.name.zh : s.name.en}
                            </div>
                            <div className="nra-mono text-[10.5px] text-[var(--nra-ink-muted)]">
                              {s.elevation} · {isZh ? "电量/覆率" : "Health"} {s.battery}
                            </div>
                          </td>
                          <td className="nra-mono px-4 py-3 font-semibold text-[var(--nra-ink)]">
                            {s.reading}
                          </td>
                          <td className="nra-mono px-4 py-3 text-[11px] text-[var(--nra-ink-sub)]">
                            {s.nordToken}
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
                    {activeSensor.elevation} · {activeSensor.nordToken}
                  </p>
                </div>

                {/* Live Aurora / Sensor SVG Sparkline */}
                <NraAuroraSparkline
                  label={
                    activeSensor.domain === "aurora"
                      ? "557.7nm / 630nm FLUX"
                      : activeSensor.domain === "ports"
                        ? "PORT COVERAGE INDEX"
                        : "12-INTERVAL TELEMETRY"
                  }
                  series={activeSensor.sparkData}
                  unit={activeSensor.sparkUnit}
                  tone={activeSensor.sparkTone}
                />

                <div className="nra-panel-deep grid grid-cols-2 gap-3 p-3.5">
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--nra-ink-muted)]">
                      <NraIcon
                        icon={activeSensor.domain === "ports" ? Terminal : Thermometer}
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
                      <span>{isZh ? "运行余量" : "Reserve"}</span>
                    </div>
                    <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-aurora-green-text)]">
                      {activeSensor.battery}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="nra-mono text-[11px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    {isZh ? "站点诊断日志" : "Station Diagnostic Note"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? activeSensor.notes.zh : activeSensor.notes.en}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nra-rule)] pt-3">
                  <NraButton
                    size="sm"
                    variant="frost"
                    loading={pinging}
                    onClick={handleDiagnosticPing}
                    className="flex-1"
                  >
                    <NraIcon icon={pinging ? Radio : Check} size="xs" />
                    {isZh ? "执行链路校准探测" : "Run Calibration Ping"}
                  </NraButton>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Snowflake} size="xs" className="text-[var(--nra-frost-text)]" />
                  <span className="nra-mono truncate">
                    {isZh ? `最近回执 ${lastPing}` : `Verified ping ${lastPing}`}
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
