import * as React from "react";
import {
  Activity,
  CheckCircle2,
  CloudMoon,
  Compass,
  Radio,
  RefreshCw,
  Search,
  Telescope,
  Wind,
  Zap,
} from "lucide-react";
import {
  AurButton,
  AurCrestMark,
  AurGlassPanel,
  AurIcon,
  AurLuminousBadge,
  AurMetricMeter,
  AurSegmented,
  AurShell,
  AurSkeleton,
  AurSpinner,
  type AurLocale,
  type AurMood,
} from "../primitives";

type Timeframe = "6h" | "24h" | "7d";

const TELEMETRY_BY_RANGE: Record<
  Timeframe,
  {
    mood: AurMood;
    kpPeak: string;
    windAvg: string;
    bzMin: string;
    clarity: string;
    bars: number[];
    hours: string[];
  }
> = {
  "6h": {
    mood: "boreal",
    kpPeak: "Kp 5.4",
    windAvg: "548 km/s",
    bzMin: "-6.8 nT",
    clarity: "92%",
    bars: [42, 50, 58, 64, 71, 78, 84, 91, 88, 79, 74, 68],
    hours: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30", "00:00", "00:30"],
  },
  "24h": {
    mood: "cosmic",
    kpPeak: "Kp 6.2",
    windAvg: "612 km/s",
    bzMin: "-9.4 nT",
    clarity: "89%",
    bars: [36, 48, 52, 66, 74, 86, 94, 89, 77, 83, 90, 81],
    hours: ["02h", "04h", "06h", "08h", "10h", "12h", "14h", "16h", "18h", "20h", "22h", "00h"],
  },
  "7d": {
    mood: "dawn",
    kpPeak: "Kp 6.8",
    windAvg: "685 km/s",
    bzMin: "-11.2 nT",
    clarity: "84%",
    bars: [45, 55, 62, 59, 73, 81, 95, 88, 76, 84, 91, 87],
    hours: ["D1", "D1+", "D2", "D2+", "D3", "D3+", "D4", "D4+", "D5", "D5+", "D6", "D7"],
  },
};

interface SensorChannel {
  id: string;
  zh: string;
  en: string;
  station: string;
  signalPct: number;
  online: boolean;
}

const INITIAL_SENSORS: SensorChannel[] = [
  {
    id: "s1",
    zh: "特罗姆瑟磁力计阵列",
    en: "Tromsø Fluxgate Magnetometer",
    station: "TRO-69N · 18.9E",
    signalPct: 96,
    online: true,
  },
  {
    id: "s2",
    zh: "阿比斯库全天鱼眼相机",
    en: "Abisko All-Sky Imager",
    station: "ABK-68N · 18.8E",
    signalPct: 92,
    online: true,
  },
  {
    id: "s3",
    zh: "电离层闪烁探测信标",
    en: "Ionosphere Scintillation Beacon",
    station: "KIR-67N · 20.4E",
    signalPct: 84,
    online: true,
  },
  {
    id: "s4",
    zh: "斯奈山红外云顶雷达",
    en: "Snæfellsnes IR Cloud Radar",
    station: "SNF-64N · 23.7W",
    signalPct: 78,
    online: false,
  },
];

export default function AuroraGlassWorkspaceExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [range, setRange] = React.useState<Timeframe>("24h");
  const [selectedBar, setSelectedBar] = React.useState<number>(6);
  const [sensors, setSensors] = React.useState<SensorChannel[]>(INITIAL_SENSORS);
  const [sensorQuery, setSensorQuery] = React.useState<string>("");
  const [syncing, setSyncing] = React.useState<boolean>(false);

  const data = TELEMETRY_BY_RANGE[range];

  const toggleSensor = (id: string) => {
    setSensors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, online: !s.online } : s))
    );
  };

  const handleRefreshTelemetry = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 650);
  };

  const filteredSensors = sensors.filter((s) => {
    const q = sensorQuery.trim().toLowerCase();
    if (!q) return true;
    return `${s.zh} ${s.en} ${s.station}`.toLowerCase().includes(q);
  });

  const KPI_CARDS = [
    {
      icon: Zap,
      tone: "teal" as const,
      labelZh: "峰值地磁指数",
      labelEn: "Peak Kp Index",
      value: data.kpPeak,
      delta: isZh ? "G2 活跃" : "G2 Active",
    },
    {
      icon: Wind,
      tone: "indigo" as const,
      labelZh: "太阳风平均速率",
      labelEn: "Solar Wind Speed",
      value: data.windAvg,
      delta: "+64 km/s",
    },
    {
      icon: Compass,
      tone: "rose" as const,
      labelZh: "南向磁场 Bz 极值",
      labelEn: "Min IMF Bz",
      value: data.bzMin,
      delta: isZh ? "强耦合" : "Coupled",
    },
    {
      icon: CloudMoon,
      tone: "teal" as const,
      labelZh: "北极圈晴空均值",
      labelEn: "Clear Sky Index",
      value: data.clarity,
      delta: isZh ? "14 站在线" : "14 Online",
    },
  ];

  const barGradient =
    data.mood === "dawn"
      ? "linear-gradient(180deg, var(--aur-rose) 0%, var(--aur-violet) 100%)"
      : data.mood === "boreal"
        ? "linear-gradient(180deg, var(--aur-teal) 0%, var(--aur-indigo) 100%)"
        : "linear-gradient(180deg, var(--aur-violet) 0%, var(--aur-indigo) 100%)";

  return (
    <AurShell mood={data.mood} className="min-h-[700px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-4 py-5 sm:px-6 sm:py-6">
        {/* Observatory Console Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="aur-glass-elevated inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[var(--aur-teal-ink)]">
              <AurCrestMark className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="aur-font-display truncate text-lg font-bold text-[var(--aur-ink)] sm:text-2xl">
                  {isZh ? "磁层与极光站点遥测台" : "Magnetosphere & Station Telemetry"}
                </h1>
                <AurLuminousBadge tone="teal">
                  <AurIcon icon={Radio} size="xs" />
                  <span>{isZh ? "L1 卫星直连" : "L1 LIVE"}</span>
                </AurLuminousBadge>
              </div>
              <p className="text-xs text-[var(--aur-ink-secondary)]">
                {isZh
                  ? "按时段回放地磁活跃波段，并实时调度北极圈观测传感器通道。"
                  : "Inspect geomagnetic storm wave bands by window and manage live Arctic observatory sensors."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AurSegmented
              value={range}
              onChange={setRange}
              ariaLabel={isZh ? "遥测时间窗口" : "Telemetry window"}
              options={[
                { value: "6h", label: "6H" },
                { value: "24h", label: "24H" },
                { value: "7d", label: "7D" },
              ]}
            />
            <AurButton
              size="sm"
              variant="glass"
              loading={syncing}
              onClick={handleRefreshTelemetry}
            >
              {!syncing ? <AurIcon icon={RefreshCw} size="xs" /> : null}
              <span>{syncing ? (isZh ? "同步中…" : "Syncing…") : isZh ? "刷新遥测" : "Sync Feed"}</span>
            </AurButton>
          </div>
        </header>

        {/* 4 Telemetry KPI Cards (with live Skeleton loading transition) */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_CARDS.map((card) => (
            <AurGlassPanel key={card.labelEn} tier="base" prism className="min-w-0 p-4">
              {syncing ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <AurSkeleton className="h-8 w-8 rounded-full" />
                    <AurSkeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <AurSkeleton className="h-3.5 w-24" />
                  <AurSkeleton className="h-6 w-28" />
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="aur-glass-elevated inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
                      <AurIcon icon={card.icon} size="sm" />
                    </span>
                    <AurLuminousBadge tone={card.tone}>{card.delta}</AurLuminousBadge>
                  </div>
                  <div className="mt-3 text-xs font-medium text-[var(--aur-ink-muted)]">
                    {isZh ? card.labelZh : card.labelEn}
                  </div>
                  <div className="aur-font-display mt-0.5 text-xl font-bold text-[var(--aur-ink)]">
                    {card.value}
                  </div>
                </>
              )}
            </AurGlassPanel>
          ))}
        </div>

        {/* Main 12-Col Split */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Geomagnetic Wave Chart (7 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={Activity} size="sm" className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "地磁扰动能量波段（点击采样）" : "Geomagnetic Substorm Flux Wave"}
                </h2>
              </div>
              <span className="aur-font-mono text-xs font-semibold text-[var(--aur-accent-ink)]">
                {data.hours[selectedBar]} · {data.bars[selectedBar]} GW
              </span>
            </div>

            {syncing ? (
              <div className="flex h-52 flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
                <AurSpinner size={20} className="text-[var(--aur-teal-ink)]" />
                <span className="text-xs text-[var(--aur-ink-muted)]">
                  {isZh ? "正在拉取最新太阳风磁场序列…" : "Fetching latest magnetosphere wave series…"}
                </span>
              </div>
            ) : (
              <div className="rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
                <div className="flex h-44 items-end gap-2">
                  {data.bars.map((val, idx) => {
                    const isActive = idx === selectedBar;
                    return (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`${data.hours[idx]}: ${val} GW`}
                        aria-pressed={isActive}
                        onClick={() => setSelectedBar(idx)}
                        className="group flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
                      >
                        <span
                          style={{
                            height: `${val}%`,
                            background: isActive ? barGradient : "var(--aur-glass-strong)",
                            opacity: isActive ? 1 : 0.72,
                            borderColor: isActive ? "var(--aur-rim-top)" : "var(--aur-border)",
                          }}
                          className="w-full rounded-t-xl border transition-all duration-300 group-hover:opacity-95"
                        />
                        <span className="aur-font-mono truncate text-[10px] font-medium text-[var(--aur-ink-muted)]">
                          {data.hours[idx]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AurMetricMeter
                label={isZh ? "半球极光功率注入" : "Hemispheric Power Input"}
                valueText={`${data.bars[selectedBar]} GW`}
                percent={data.bars[selectedBar]}
                tone="teal"
              />
              <AurMetricMeter
                label={isZh ? "大气晴空通透率" : "Atmospheric Seeing"}
                valueText={data.clarity}
                percent={Number.parseInt(data.clarity, 10)}
                tone="violet"
              />
            </div>
          </AurGlassPanel>

          {/* Right: Live Sensor Array with Filter & Empty State (5 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={Telescope} size="sm" className="text-[var(--aur-rose-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "站点传感器通道" : "Observatory Sensor Array"}
                </h2>
              </div>
              <AurLuminousBadge tone="indigo">
                <span>
                  {sensors.filter((s) => s.online).length}/{sensors.length}
                </span>
              </AurLuminousBadge>
            </div>

            {/* Search Filter Input */}
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--aur-ink-muted)]">
                <AurIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={sensorQuery}
                onChange={(e) => setSensorQuery(e.target.value)}
                placeholder={isZh ? "筛选观测站或传感器…" : "Filter station or sensor…"}
                aria-label={isZh ? "筛选传感器" : "Filter sensors"}
                className="w-full rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] py-2 pr-3.5 pl-9 text-xs text-[var(--aur-ink)] placeholder:text-[var(--aur-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
              />
            </div>

            {filteredSensors.length === 0 ? (
              <AurGlassPanel tier="subtle" className="space-y-2 p-6 text-center">
                <div className="text-xs font-semibold text-[var(--aur-ink)]">
                  {isZh ? "未找到匹配的观测传感器" : "No matching observatory sensors"}
                </div>
                <p className="text-[11px] text-[var(--aur-ink-muted)]">
                  {isZh ? "尝试清空关键词以恢复全部北极圈通道。" : "Clear the search query to view all active Arctic channels."}
                </p>
                <AurButton size="sm" variant="glass" onClick={() => setSensorQuery("")}>
                  <span>{isZh ? "重置筛选" : "Reset Filter"}</span>
                </AurButton>
              </AurGlassPanel>
            ) : (
              <div className="space-y-2.5">
                {filteredSensors.map((sensor) => (
                  <AurGlassPanel key={sensor.id} tier="subtle" className="space-y-2.5 p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[var(--aur-ink)]">
                          {isZh ? sensor.zh : sensor.en}
                        </div>
                        <div className="aur-font-mono mt-0.5 text-[10px] font-medium text-[var(--aur-ink-muted)]">
                          {sensor.station}
                        </div>
                      </div>
                      <AurButton
                        size="sm"
                        variant={sensor.online ? "aurora" : "glass"}
                        onClick={() => toggleSensor(sensor.id)}
                      >
                        <AurIcon icon={CheckCircle2} size="xs" />
                        <span>
                          {sensor.online
                            ? isZh
                              ? "在线"
                              : "Online"
                            : isZh
                              ? "休眠"
                              : "Standby"}
                        </span>
                      </AurButton>
                    </div>
                    <AurMetricMeter
                      label={isZh ? "链路信号强度" : "Signal Integrity"}
                      valueText={`${sensor.signalPct}%`}
                      percent={sensor.signalPct}
                      tone={sensor.online ? "teal" : "rose"}
                    />
                  </AurGlassPanel>
                ))}
              </div>
            )}
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
