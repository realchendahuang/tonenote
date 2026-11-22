import * as React from "react";
import {
  Activity,
  CheckCircle2,
  Cloud,
  Cpu,
  Globe,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AurButton,
  AurGlassPanel,
  AurLuminousBadge,
  AurMetricMeter,
  AurMoodToolbar,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

type Timeframe = "24h" | "7d" | "30d";

const METRICS_BY_RANGE: Record<
  Timeframe,
  {
    tokens: string;
    latency: string;
    syncRate: string;
    energy: string;
    bars: number[];
  }
> = {
  "24h": {
    tokens: "1.42M",
    latency: "18 ms",
    syncRate: "99.94%",
    energy: "0.42 kWh",
    bars: [54, 68, 62, 82, 76, 92, 84, 71, 88, 95, 79, 86],
  },
  "7d": {
    tokens: "9.86M",
    latency: "21 ms",
    syncRate: "99.91%",
    energy: "2.84 kWh",
    bars: [64, 72, 79, 74, 88, 84, 91, 86, 78, 90, 94, 89],
  },
  "30d": {
    tokens: "41.2M",
    latency: "19 ms",
    syncRate: "99.97%",
    energy: "11.6 kWh",
    bars: [48, 58, 66, 72, 77, 81, 85, 88, 84, 92, 95, 97],
  },
};

interface FocusStream {
  id: string;
  zh: string;
  en: string;
  region: string;
  progress: number;
  active: boolean;
}

const INITIAL_STREAMS: FocusStream[] = [
  {
    id: "f1",
    zh: "北极光语音索引管线",
    en: "Boreal Voice Index Pipeline",
    region: "NORD-01",
    progress: 88,
    active: true,
  },
  {
    id: "f2",
    zh: "多模态视觉嵌入压缩",
    en: "Multimodal Vision Compression",
    region: "TOKYO-03",
    progress: 74,
    active: true,
  },
  {
    id: "f3",
    zh: "静谧上下文缓存预热",
    en: "Calm Context Cache Warmup",
    region: "EU-WEST",
    progress: 94,
    active: false,
  },
];

export default function AuroraGlassWorkspaceExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("cosmic");
  const [range, setRange] = React.useState<Timeframe>("24h");
  const [selectedBar, setSelectedBar] = React.useState<number>(9);
  const [streams, setStreams] = React.useState<FocusStream[]>(INITIAL_STREAMS);

  const data = METRICS_BY_RANGE[range];

  const toggleStream = (id: string) => {
    setStreams((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const KPI_CARDS = [
    {
      icon: Sparkles,
      tone: "teal" as const,
      labelZh: "语义吞吐量",
      labelEn: "Token Flow",
      value: data.tokens,
      delta: "+14.2%",
    },
    {
      icon: Activity,
      tone: "indigo" as const,
      labelZh: "边缘平均延迟",
      labelEn: "Edge Latency",
      value: data.latency,
      delta: "-3.1 ms",
    },
    {
      icon: Cloud,
      tone: "rose" as const,
      labelZh: "空间同步健康度",
      labelEn: "Spatial Sync",
      value: data.syncRate,
      delta: "SLA OK",
    },
    {
      icon: Zap,
      tone: "teal" as const,
      labelZh: "绿色算力能耗",
      labelEn: "Clean Compute",
      value: data.energy,
      delta: "100% Hydro",
    },
  ];

  const barGradient =
    mood === "dawn"
      ? "linear-gradient(180deg, #ec4899 0%, #7c3aed 100%)"
      : mood === "boreal"
        ? "linear-gradient(180deg, #06b6d4 0%, #4f46e5 100%)"
        : "linear-gradient(180deg, #7c3aed 0%, #4f46e5 100%)";

  return (
    <AurShell mood={mood} className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={
            isZh ? "AURORA ANALYTICS // 多卡片极光分析工作台" : "AURORA ANALYTICS // AMBIENT WORKSPACE"
          }
        />

        {/* Timeframe Control Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="aur-font-display text-lg font-bold text-[var(--aur-ink)] sm:text-2xl">
              {isZh ? "环境算力与空间智能脉搏" : "Ambient Compute & Spatial Telemetry"}
            </h1>
            <p className="text-xs text-[var(--aur-ink-secondary)]">
              {isZh
                ? "点击极光波段柱体或右侧专注流卡片，实时查看磨砂玻璃仪表状态。"
                : "Inspect frosted glass wave telemetry or toggle live ambient focus pipelines."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["24h", "7d", "30d"] as const).map((tf) => (
              <AurButton
                key={tf}
                size="sm"
                variant={range === tf ? "aurora" : "glass"}
                onClick={() => setRange(tf)}
              >
                <span className="uppercase">{tf}</span>
              </AurButton>
            ))}
          </div>
        </div>

        {/* 4 Frosted KPI Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_CARDS.map((card) => (
            <AurGlassPanel key={card.labelEn} tier="base" className="min-w-0 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="aur-glass-elevated inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
                  <card.icon size={16} strokeWidth={1.5} />
                </span>
                <AurLuminousBadge tone={card.tone}>{card.delta}</AurLuminousBadge>
              </div>
              <div className="mt-3 text-xs font-medium text-[var(--aur-ink-muted)]">
                {isZh ? card.labelZh : card.labelEn}
              </div>
              <div className="aur-font-display mt-0.5 text-xl font-bold text-[var(--aur-ink)]">
                {card.value}
              </div>
            </AurGlassPanel>
          ))}
        </div>

        {/* Main 12-Col Analytics Split */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Luminous Aurora Wave Telemetry Chart (7 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Globe size={16} strokeWidth={1.5} className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "极光节点并发波段 (点击采样点)" : "Aurora Mesh Throughput Wave"}
                </h2>
              </div>
              <span className="aur-font-mono text-xs font-semibold text-[var(--aur-accent-ink)]">
                {isZh
                  ? `节点 #${selectedBar + 1} · 负载 ${data.bars[selectedBar]}%`
                  : `Node #${selectedBar + 1} · Load ${data.bars[selectedBar]}%`}
              </span>
            </div>

            {/* Interactive Bar Wave on Frosted Well */}
            <div className="rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
              <div className="flex h-44 items-end gap-2">
                {data.bars.map((val, idx) => {
                  const isActive = idx === selectedBar;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Node ${idx + 1}: ${val}%`}
                      onClick={() => setSelectedBar(idx)}
                      className="group flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end gap-1.5"
                    >
                      <span
                        style={{
                          height: `${val}%`,
                          background: isActive ? barGradient : "var(--aur-glass-strong)",
                          opacity: isActive ? 1 : 0.72,
                        }}
                        className={[
                          "w-full rounded-t-xl border transition-all duration-300",
                          isActive
                            ? "border-white/50 shadow-md"
                            : "border-[var(--aur-border)] group-hover:opacity-95",
                        ].join(" ")}
                      />
                      <span className="aur-font-mono text-[10px] font-medium text-[var(--aur-ink-muted)]">
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AurMetricMeter
                label={isZh ? "冰川集群饱和度" : "Boreal Cluster Balance"}
                valueText={`${data.bars[selectedBar]}%`}
                percent={data.bars[selectedBar]}
                tone="teal"
              />
              <AurMetricMeter
                label={isZh ? "磨砂缓存命中率" : "Frosted Cache Hit Rate"}
                valueText="97.4%"
                percent={97.4}
                tone="violet"
              />
            </div>
          </AurGlassPanel>

          {/* Right: Ambient Focus Streams (5 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Layers size={16} strokeWidth={1.5} className="text-[var(--aur-rose-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "环境专注流管线" : "Ambient Focus Streams"}
                </h2>
              </div>
              <AurLuminousBadge tone="indigo">
                <span>
                  {streams.filter((s) => s.active).length}/{streams.length}
                </span>
              </AurLuminousBadge>
            </div>

            <div className="space-y-3">
              {streams.map((stream) => (
                <AurGlassPanel key={stream.id} tier="subtle" className="space-y-3 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[var(--aur-ink)]">
                        {isZh ? stream.zh : stream.en}
                      </div>
                      <div className="aur-font-mono mt-0.5 text-[10px] font-medium text-[var(--aur-ink-muted)]">
                        {stream.region}
                      </div>
                    </div>
                    <AurButton
                      size="sm"
                      variant={stream.active ? "aurora" : "glass"}
                      onClick={() => toggleStream(stream.id)}
                    >
                      <CheckCircle2 size={12} strokeWidth={1.5} />
                      <span>
                        {stream.active
                          ? isZh
                            ? "运行中"
                            : "Active"
                          : isZh
                            ? "待机"
                            : "Paused"}
                      </span>
                    </AurButton>
                  </div>
                  <AurMetricMeter
                    label={isZh ? "同步进度" : "Sync Progress"}
                    valueText={`${stream.progress}%`}
                    percent={stream.progress}
                    tone={stream.active ? "teal" : "rose"}
                  />
                </AurGlassPanel>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] px-3.5 py-2.5 text-xs text-[var(--aur-ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Cpu size={14} strokeWidth={1.5} />
                <span>{isZh ? "所有毛玻璃卡片自动对齐 1px 微光棱边" : "All cards unified on 1px luminous rims"}</span>
              </span>
            </div>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
