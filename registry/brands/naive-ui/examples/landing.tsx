import { Activity, ArrowUpRight, Cpu, Globe, Layers, Server, ShieldCheck } from "lucide-react";
import * as React from "react";
import { NaiveButton, NaiveCard, NaiveTag, QingLianMark } from "../primitives";

type RegionScope = "all" | "shanghai" | "tokyo" | "singapore";
type DensityLevel = "compact" | "medium" | "large";

export default function NaiveLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [region, setRegion] = React.useState<RegionScope>("all");
  const [density, setDensity] = React.useState<DensityLevel>("medium");

  const padClass: Record<DensityLevel, string> = {
    compact: "p-3.5",
    medium: "p-4 sm:p-5",
    large: "p-5 sm:p-6",
  };

  const kpis = [
    {
      label: { zh: "亚太在线推理节点", en: "Active APAC Nodes" },
      value: "1,284",
      delta: "+6.4%",
      tone: "success" as const,
      pct: 88,
    },
    {
      label: { zh: "实时推理吞吐 (QPS)", en: "Live Inference QPS" },
      value: "482,900",
      delta: "99.98% SLA",
      tone: "primary" as const,
      pct: 91,
    },
    {
      label: { zh: "跨区 P99 响应延迟", en: "Regional P99 Latency" },
      value: "18.4 ms",
      delta: "-2.1 ms",
      tone: "info" as const,
      pct: 74,
    },
    {
      label: { zh: "限流观察集群", en: "Throttle Watch Nodes" },
      value: "3",
      delta: isZh ? "自动扩缩中" : "Auto-scaling",
      tone: "warning" as const,
      pct: 28,
    },
  ];

  const clusters = [
    {
      id: "sh-east-04",
      region: "shanghai" as const,
      regionLabel: { zh: "上海华东 · CN", en: "Shanghai · CN" },
      name: { zh: "多模态推理主集群", en: "Multimodal Primary Cluster" },
      gpu: "256 × H100",
      qps: "194,200/s",
      p99: "16.8 ms",
      status: { zh: "健康运行", en: "Healthy" },
      tone: "success" as const,
    },
    {
      id: "tyo-core-02",
      region: "tokyo" as const,
      regionLabel: { zh: "东京核心 · JP", en: "Tokyo Core · JP" },
      name: { zh: "低延迟对话路由池", en: "Low-Latency Chat Pool" },
      gpu: "128 × A100",
      qps: "148,500/s",
      p99: "19.2 ms",
      status: { zh: "灰度升级", en: "Canary" },
      tone: "info" as const,
    },
    {
      id: "sg-edge-09",
      region: "singapore" as const,
      regionLabel: { zh: "新加坡边缘 · SG", en: "Singapore Edge · SG" },
      name: { zh: "跨境合规网关集群", en: "Cross-Region Gateway Pool" },
      gpu: "96 × L40S",
      qps: "88,400/s",
      p99: "27.4 ms",
      status: { zh: "负载偏高", en: "Watch" },
      tone: "warning" as const,
    },
  ];

  const visibleClusters = region === "all" ? clusters : clusters.filter((c) => c.region === region);

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Precision Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--nve-bg-surface)",
          borderColor: "var(--nve-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QingLianMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-semibold text-[var(--nve-ink)]">
                {isZh ? "清澜智算平台 · QingLian Ops" : "QingLian Cloud Ops"}
              </div>
              <div className="text-[11px] text-[var(--nve-ink-muted)]">
                {isZh
                  ? "亚太分布式推理集群与 Vue 3 精密控制台"
                  : "APAC Distributed Compute & Precision Control Plane"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--nve-ink-muted)]">
              {isZh ? "界面密度：" : "Density:"}
            </span>
            <div
              style={{
                backgroundColor: "var(--nve-bg-subtle)",
                borderRadius: "var(--nve-radius-sm)",
              }}
              className="inline-flex p-0.5"
            >
              {(["compact", "medium", "large"] as DensityLevel[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDensity(mode)}
                  style={{
                    backgroundColor: density === mode ? "var(--nve-bg-surface)" : "transparent",
                    color: density === mode ? "var(--nve-primary-ink)" : "var(--nve-ink-secondary)",
                    borderRadius: "var(--nve-radius-xs)",
                  }}
                  className="nve-ctrl nve-focus cursor-pointer px-2.5 py-1 text-xs font-medium capitalize"
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Hero Overview Card */}
        <NaiveCard className={padClass[density]}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <NaiveTag tone="primary">Naive UI · Emerald Mint</NaiveTag>
                <NaiveTag tone="default">3px Radius · 1px Hairline</NaiveTag>
                <NaiveTag tone="success">
                  <ShieldCheck size={11} />
                  <span>99.98% SLA</span>
                </NaiveTag>
              </div>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--nve-ink)] sm:text-2xl">
                {isZh
                  ? "以 1px 细丝秩序掌控亚太高密度智算集群"
                  : "Surgical 1px Hairline Clarity for APAC Compute Operations"}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--nve-ink-secondary)] sm:text-sm">
                {isZh
                  ? "融合标志性翡翠薄荷绿（#18A058 / #63E2B7）、克制 3px 微圆角与极简中性平面，让跨区 GPU 调度、推理延迟遥测与中英混排运维工单同屏一览无余。"
                  : "Unite signature emerald-mint polarity (#18A058 / #63E2B7), restrained 3px micro-radii, and crisp neutral hairlines across regional GPU telemetry and bilingual ops."}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <NaiveButton variant="primary" size="md" onClick={() => setRegion("all")}>
                <Server size={14} />
                <span>{isZh ? "调度新节点池" : "Provision Pool"}</span>
              </NaiveButton>
              <NaiveButton
                variant="secondary"
                size="md"
                onClick={() => setDensity(density === "compact" ? "large" : "compact")}
              >
                <Layers size={14} />
                <span>{isZh ? "切换紧凑模式" : "Toggle Compact"}</span>
              </NaiveButton>
            </div>
          </div>
        </NaiveCard>

        {/* Tabular KPI Metric Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((item) => (
            <NaiveCard key={item.value} className="space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-[var(--nve-ink-muted)]">
                  {isZh ? item.label.zh : item.label.en}
                </span>
                <NaiveTag tone={item.tone}>{item.delta}</NaiveTag>
              </div>
              <div
                style={{ fontFamily: "var(--nve-font-mono)" }}
                className="nve-tabular text-2xl font-semibold tracking-[-0.02em] text-[var(--nve-ink)]"
              >
                {item.value}
              </div>
              <div
                style={{
                  backgroundColor: "var(--nve-bg-subtle)",
                  borderRadius: "var(--nve-radius-xs)",
                }}
                className="h-1.5 w-full overflow-hidden"
              >
                <div
                  style={{
                    width: `${item.pct}%`,
                    backgroundColor: "var(--nve-emerald-bright)",
                    borderRadius: "var(--nve-radius-xs)",
                  }}
                  className="h-full"
                />
              </div>
            </NaiveCard>
          ))}
        </div>

        {/* Regional Cluster List */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold sm:text-base">
              <Globe size={15} style={{ color: "var(--nve-primary-ink)" }} />
              <span>{isZh ? "亚太推理集群实时快照" : "APAC Inference Cluster Snapshot"}</span>
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部区域", en: "All Regions" },
                  { id: "shanghai", zh: "上海", en: "Shanghai" },
                  { id: "tokyo", zh: "东京", en: "Tokyo" },
                  { id: "singapore", zh: "新加坡", en: "Singapore" },
                ] as const
              ).map((tab) => (
                <NaiveButton
                  key={tab.id}
                  size="sm"
                  variant={region === tab.id ? "secondary" : "tertiary"}
                  onClick={() => setRegion(tab.id)}
                >
                  {isZh ? tab.zh : tab.en}
                </NaiveButton>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {visibleClusters.map((cluster) => (
              <NaiveCard
                key={cluster.id}
                className="nve-fade-in flex flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "var(--nve-font-mono)" }}
                      className="text-xs font-semibold text-[var(--nve-primary-ink)]"
                    >
                      {cluster.id}
                    </span>
                    <NaiveTag tone={cluster.tone}>
                      {isZh ? cluster.status.zh : cluster.status.en}
                    </NaiveTag>
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--nve-ink)]">
                    {isZh ? cluster.name.zh : cluster.name.en}
                  </h3>
                  <div className="text-xs text-[var(--nve-ink-muted)]">
                    {isZh ? cluster.regionLabel.zh : cluster.regionLabel.en}
                  </div>
                </div>

                <div
                  style={{
                    borderColor: "var(--nve-divider)",
                    fontFamily: "var(--nve-font-mono)",
                  }}
                  className="nve-tabular grid grid-cols-3 gap-2 border-t pt-3 text-xs"
                >
                  <div>
                    <div className="text-[10px] text-[var(--nve-ink-muted)]">GPU</div>
                    <div className="font-medium text-[var(--nve-ink)]">{cluster.gpu}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--nve-ink-muted)]">QPS</div>
                    <div className="font-medium text-[var(--nve-ink)]">{cluster.qps}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--nve-ink-muted)]">P99</div>
                    <div className="font-medium text-[var(--nve-primary-ink)]">{cluster.p99}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--nve-divider)] pt-2.5">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--nve-ink-muted)]">
                    <Activity size={12} />
                    <span>{isZh ? "遥测正常" : "Telemetry nominal"}</span>
                  </span>
                  <NaiveButton variant="quaternary" size="sm">
                    <Cpu size={12} />
                    <span>{isZh ? "监控" : "Inspect"}</span>
                    <ArrowUpRight size={12} />
                  </NaiveButton>
                </div>
              </NaiveCard>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
