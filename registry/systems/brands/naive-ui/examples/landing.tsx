import { Activity, Cpu, Globe, Minus, Plus, Server, Sparkles, Zap } from "lucide-react";
import * as React from "react";
import {
  NaiveAlert,
  NaiveButton,
  NaiveCard,
  NaiveDescriptions,
  NaiveLayoutHeader,
  NaiveTag,
  NaiveTimeline,
} from "../primitives";

type RegionKey = "shanghai" | "tokyo" | "singapore" | "shenzhen";

interface RegionCluster {
  id: RegionKey;
  code: string;
  label: { zh: string; en: string };
  gpuSpec: string;
  gpuUtil: number;
  vramUtil: number;
  qps: string;
  p99: string;
  temp: string;
  activePods: number;
  tone: "success" | "info" | "warning";
  status: { zh: string; en: string };
}

const REGIONS: RegionCluster[] = [
  {
    id: "shanghai",
    code: "sh-east-04",
    label: { zh: "上海华东 · CN", en: "Shanghai · CN" },
    gpuSpec: "256 × H100 SXM",
    gpuUtil: 84,
    vramUtil: 78,
    qps: "194,200/s",
    p99: "16.8 ms",
    temp: "62 °C",
    activePods: 96,
    tone: "success",
    status: { zh: "健康运行", en: "Healthy" },
  },
  {
    id: "tokyo",
    code: "tyo-core-02",
    label: { zh: "东京核心 · JP", en: "Tokyo Core · JP" },
    gpuSpec: "128 × A100 80G",
    gpuUtil: 72,
    vramUtil: 69,
    qps: "148,500/s",
    p99: "19.2 ms",
    temp: "58 °C",
    activePods: 64,
    tone: "info",
    status: { zh: "灰度升级", en: "Canary" },
  },
  {
    id: "singapore",
    code: "sg-edge-09",
    label: { zh: "新加坡边缘 · SG", en: "Singapore · SG" },
    gpuSpec: "96 × L40S",
    gpuUtil: 91,
    vramUtil: 88,
    qps: "88,400/s",
    p99: "27.4 ms",
    temp: "71 °C",
    activePods: 48,
    tone: "warning",
    status: { zh: "负载偏高", en: "Watch" },
  },
  {
    id: "shenzhen",
    code: "sz-bay-11",
    label: { zh: "深圳湾检索 · CN", en: "Shenzhen · CN" },
    gpuSpec: "160 × H100",
    gpuUtil: 67,
    vramUtil: 61,
    qps: "152,190/s",
    p99: "14.5 ms",
    temp: "55 °C",
    activePods: 72,
    tone: "success",
    status: { zh: "健康运行", en: "Healthy" },
  },
];

interface ModelEndpoint {
  id: string;
  name: string;
  quant: string;
  region: RegionKey;
  replicas: number;
  ttft: string;
  tps: string;
  tone: "success" | "info" | "warning";
}

const INITIAL_ENDPOINTS: ModelEndpoint[] = [
  {
    id: "ep-1",
    name: "qwen2.5-72b-instruct",
    quant: "FP8",
    region: "shanghai",
    replicas: 12,
    ttft: "142 ms",
    tps: "68 tok/s",
    tone: "success",
  },
  {
    id: "ep-2",
    name: "deepseek-r1-distill-32b",
    quant: "BF16",
    region: "tokyo",
    replicas: 8,
    ttft: "168 ms",
    tps: "84 tok/s",
    tone: "info",
  },
  {
    id: "ep-3",
    name: "bge-m3-multilingual-embed",
    quant: "FP16",
    region: "singapore",
    replicas: 16,
    ttft: "19 ms",
    tps: "14.2k req/s",
    tone: "warning",
  },
  {
    id: "ep-4",
    name: "whisper-v3-turbo-rt",
    quant: "INT8",
    region: "shenzhen",
    replicas: 6,
    ttft: "44 ms",
    tps: "320x RTF",
    tone: "success",
  },
];

function RingGauge({ pct, label, sub }: { pct: number; label: string; sub: string }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const stroke = pct >= 88 ? "var(--nve-warning)" : "var(--nve-emerald-bright)";
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative h-22 w-22">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="42" cy="42" r={r} fill="none" stroke="var(--nve-divider)" strokeWidth="6" />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="6"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 260ms cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            style={{ fontFamily: "var(--nve-font-mono)" }}
            className="nve-tabular text-sm font-bold text-[var(--nve-ink)]"
          >
            {pct}%
          </span>
          <span className="text-[10px] text-[var(--nve-ink-muted)]">{sub}</span>
        </div>
      </div>
      <span className="text-xs font-medium text-[var(--nve-ink-secondary)]">{label}</span>
    </div>
  );
}

export default function NaiveLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [regionId, setRegionId] = React.useState<RegionKey>("shanghai");
  const [endpoints, setEndpoints] = React.useState<ModelEndpoint[]>(INITIAL_ENDPOINTS);
  const [search, setSearch] = React.useState("");
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const activeRegion = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];

  const adjustReplicas = (id: string, delta: number) => {
    setEndpoints((prev) =>
      prev.map((ep) => {
        if (ep.id !== id) return ep;
        const next = Math.max(1, Math.min(32, ep.replicas + delta));
        setActionNotice(
          isZh ? `已将 ${ep.name} 副本数调整为 ${next}` : `Scaled ${ep.name} to ${next} replicas`
        );
        return { ...ep, replicas: next };
      })
    );
  };

  const visibleEndpoints = endpoints.filter((ep) => {
    const q = search.trim().toLowerCase();
    return !q || ep.name.toLowerCase().includes(q) || ep.quant.toLowerCase().includes(q);
  });

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      <NaiveLayoutHeader
        locale={locale}
        active="overview"
        searchValue={search}
        onSearchChange={setSearch}
        rightSlot={
          <NaiveButton
            variant="primary"
            size="sm"
            onClick={() =>
              setActionNotice(
                isZh
                  ? `已为 ${activeRegion.code} 触发预热扩容，预计 25 秒内就绪`
                  : `Triggered warm scale-out on ${activeRegion.code} (~25s ETA)`
              )
            }
          >
            <Zap size={13} />
            <span>{isZh ? "一键弹性扩容" : "Quick Scale"}</span>
          </NaiveButton>
        }
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        {actionNotice ? (
          <NaiveAlert tone="success" title={isZh ? "调度指令已下发" : "Scheduler Updated"}>
            {actionNotice}
          </NaiveAlert>
        ) : null}

        {/* Section 1: Regional Selector & Live Circular GPU Telemetry */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Cluster Region Selector Cards */}
          <NaiveCard className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
              <div>
                <h1 className="text-base font-semibold tracking-[-0.01em] text-[var(--nve-ink)]">
                  {isZh ? "亚太推理算力集群拓扑" : "APAC Inference Cluster Topology"}
                </h1>
                <p className="mt-0.5 text-xs text-[var(--nve-ink-muted)]">
                  {isZh
                    ? "选择可用区查看实时显存与队列遥测"
                    : "Select a zone to inspect GPU & VRAM telemetry"}
                </p>
              </div>
              <NaiveTag tone="primary">
                <Globe size={11} />
                <span>4 Zones</span>
              </NaiveTag>
            </div>

            <div className="space-y-2">
              {REGIONS.map((r) => {
                const selected = r.id === activeRegion.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRegionId(r.id)}
                    style={{
                      backgroundColor: selected
                        ? "var(--nve-primary-soft)"
                        : "var(--nve-bg-surface)",
                      borderColor: selected ? "var(--nve-primary-border)" : "var(--nve-border)",
                      borderRadius: "var(--nve-radius-sm)",
                    }}
                    className="nve-ctrl nve-focus flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left hover:border-[var(--nve-border-focus)]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--nve-font-mono)" }}
                          className="text-xs font-semibold text-[var(--nve-ink)]"
                        >
                          {r.code}
                        </span>
                        <span className="truncate text-xs text-[var(--nve-ink-secondary)]">
                          {r.label[locale]}
                        </span>
                      </div>
                      <div
                        style={{ fontFamily: "var(--nve-font-mono)" }}
                        className="nve-tabular mt-0.5 text-[11px] text-[var(--nve-ink-muted)]"
                      >
                        {r.gpuSpec} · {r.qps}
                      </div>
                    </div>
                    <NaiveTag tone={r.tone}>{r.status[locale]}</NaiveTag>
                  </button>
                );
              })}
            </div>
          </NaiveCard>

          {/* Right: Circular Ring Gauges & Bordered Hardware Descriptions */}
          <NaiveCard className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nve-divider)] pb-3">
              <div className="flex items-center gap-2">
                <Cpu size={16} style={{ color: "var(--nve-primary-ink)" }} />
                <h2 className="text-sm font-semibold">
                  {activeRegion.label[locale]} ·{" "}
                  <span style={{ fontFamily: "var(--nve-font-mono)" }}>{activeRegion.code}</span>
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <NaiveTag tone={activeRegion.tone}>{activeRegion.status[locale]}</NaiveTag>
                <NaiveButton
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setActionNotice(
                      isZh
                        ? `${activeRegion.code} 健康探针通过，NVLink 带宽 896 GB/s`
                        : `${activeRegion.code} probe passed · NVLink 896 GB/s`
                    )
                  }
                >
                  <Activity size={12} />
                  <span>{isZh ? "探测延迟" : "Ping Probe"}</span>
                </NaiveButton>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 py-1">
              <RingGauge
                pct={activeRegion.gpuUtil}
                label={isZh ? "GPU 算力占比" : "GPU Compute"}
                sub="SM Util"
              />
              <RingGauge
                pct={activeRegion.vramUtil}
                label={isZh ? "HBM 显存占用" : "HBM VRAM"}
                sub="KV Cache"
              />
              <RingGauge
                pct={Math.min(99, Math.round((activeRegion.activePods / 104) * 100))}
                label={isZh ? "在线推理实例" : "Pod Density"}
                sub={`${activeRegion.activePods} pods`}
              />
            </div>

            <NaiveDescriptions
              items={[
                { label: isZh ? "硬件规格" : "Accelerator", value: activeRegion.gpuSpec },
                {
                  label: isZh ? "实时吞吐" : "Live QPS",
                  value: (
                    <span style={{ fontFamily: "var(--nve-font-mono)" }}>{activeRegion.qps}</span>
                  ),
                },
                {
                  label: isZh ? "P99 响应延迟" : "P99 Latency",
                  value: (
                    <span
                      style={{
                        fontFamily: "var(--nve-font-mono)",
                        color: "var(--nve-primary-ink)",
                      }}
                    >
                      {activeRegion.p99}
                    </span>
                  ),
                },
                {
                  label: isZh ? "机柜均温" : "Thermal Avg",
                  value: (
                    <span style={{ fontFamily: "var(--nve-font-mono)" }}>{activeRegion.temp}</span>
                  ),
                },
              ]}
            />
          </NaiveCard>
        </section>

        {/* Section 2: Online Model Serving Endpoints + Autoscaling Timeline */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <NaiveCard className="space-y-3 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Server size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <h2 className="text-sm font-semibold">
                  {isZh ? "在线大模型推理服务 (Live Scaling)" : "Active Model Serving Endpoints"}
                </h2>
              </div>
              <NaiveTag tone="default">
                {visibleEndpoints.reduce((sum, ep) => sum + ep.replicas, 0)}{" "}
                {isZh ? "活跃副本" : "Replicas"}
              </NaiveTag>
            </div>

            <div
              style={{
                borderColor: "var(--nve-border)",
                borderRadius: "var(--nve-radius-sm)",
              }}
              className="overflow-x-auto border"
            >
              <table className="nve-tabular w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--nve-bg-table-head)",
                      borderColor: "var(--nve-border)",
                      color: "var(--nve-ink-muted)",
                    }}
                    className="border-b font-medium"
                  >
                    <th className="px-3 py-2.5">{isZh ? "模型端点" : "Endpoint"}</th>
                    <th className="px-3 py-2.5">{isZh ? "精度" : "Quant"}</th>
                    <th className="px-3 py-2.5">TTFT</th>
                    <th className="px-3 py-2.5">{isZh ? "吞吐" : "Throughput"}</th>
                    <th className="px-3 py-2.5">{isZh ? "副本扩缩" : "Replicas"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--nve-divider)]">
                  {visibleEndpoints.map((ep) => (
                    <tr key={ep.id} className="hover:bg-[var(--nve-bg-hover)]">
                      <td
                        style={{ fontFamily: "var(--nve-font-mono)" }}
                        className="px-3 py-2.5 font-semibold text-[var(--nve-ink)]"
                      >
                        {ep.name}
                      </td>
                      <td className="px-3 py-2.5">
                        <NaiveTag tone={ep.tone}>{ep.quant}</NaiveTag>
                      </td>
                      <td style={{ fontFamily: "var(--nve-font-mono)" }} className="px-3 py-2.5">
                        {ep.ttft}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--nve-font-mono)",
                          color: "var(--nve-primary-ink)",
                        }}
                        className="px-3 py-2.5 font-medium"
                      >
                        {ep.tps}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="inline-flex items-center gap-1.5">
                          <NaiveButton
                            variant="tertiary"
                            size="sm"
                            aria-label={`Scale down ${ep.name}`}
                            onClick={() => adjustReplicas(ep.id, -1)}
                            className="px-1.5"
                          >
                            <Minus size={11} />
                          </NaiveButton>
                          <span
                            style={{ fontFamily: "var(--nve-font-mono)" }}
                            className="w-6 text-center font-bold"
                          >
                            {ep.replicas}
                          </span>
                          <NaiveButton
                            variant="secondary"
                            size="sm"
                            aria-label={`Scale up ${ep.name}`}
                            onClick={() => adjustReplicas(ep.id, 1)}
                            className="px-1.5"
                          >
                            <Plus size={11} />
                          </NaiveButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </NaiveCard>

          <NaiveCard className="space-y-4 p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
              <div className="flex items-center gap-1.5">
                <Sparkles size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <h2 className="text-sm font-semibold">
                  {isZh ? "集群弹性调度事件" : "Autoscaler Timeline"}
                </h2>
              </div>
              <NaiveTag tone="success">LIVE</NaiveTag>
            </div>

            <NaiveTimeline
              events={[
                {
                  id: "ev-1",
                  tone: "success",
                  title: isZh
                    ? "sh-east-04 FP8 权重热加载完成"
                    : "sh-east-04 FP8 weights warm-loaded",
                  detail: isZh
                    ? "12 个副本首字延迟均值下降 18ms"
                    : "Average TTFT dropped 18ms across 12 pods",
                  time: "14:26",
                },
                {
                  id: "ev-2",
                  tone: "info",
                  title: isZh ? "tyo-core-02 切换 30% 灰度流量" : "tyo-core-02 shifted 30% canary",
                  detail: isZh ? "vLLM 0.7.2 连续批处理开启" : "Continuous batching v0.7.2 active",
                  time: "13:52",
                },
                {
                  id: "ev-3",
                  tone: "warning",
                  title: isZh ? "sg-edge-09 触发队列水位预警" : "sg-edge-09 queue watermark alert",
                  detail: isZh ? "已自动申请 2 台 L40S 备用实例" : "Requested 2 standby L40S nodes",
                  time: "13:14",
                },
                {
                  id: "ev-4",
                  tone: "success",
                  title: isZh ? "sz-bay-11 向量索引压缩完成" : "sz-bay-11 vector index compacted",
                  detail: isZh ? "显存碎片率降至 3.1%" : "VRAM fragmentation down to 3.1%",
                  time: "11:40",
                },
              ]}
            />
          </NaiveCard>
        </section>
      </main>
    </div>
  );
}
