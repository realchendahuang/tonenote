import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  Flame,
  Gauge,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  DdgAlert,
  DdgBadge,
  DdgButton,
  DdgFlamegraphBar,
  DdgIcon,
  DdgSectionHeader,
  DdgSloBurnGauge,
  DdgTabs,
  HoundTraceMark,
  type DdgSpanLane,
} from "../primitives";

type PillarId = "apm" | "logs" | "infra" | "slo";

const HERO_PILLARS: Record<
  PillarId,
  {
    badge: { zh: string; en: string };
    headline: { zh: string; en: string };
    desc: { zh: string; en: string };
    kpi: { labelZh: string; labelEn: string; value: string; delta: string };
    query: string;
    spans: ReadonlyArray<{
      id: string;
      lane: DdgSpanLane;
      service: string;
      operation: string;
      durationMs: number;
      offsetPct: number;
      widthPct: number;
    }>;
  }
> = {
  apm: {
    badge: { zh: "分布式链路追踪", en: "DISTRIBUTED APM" },
    headline: {
      zh: "从边缘网关到 SQL 锁等待，100ms 内锁定慢请求根因",
      en: "Pinpoint p99 latency from edge ingress to SQL lock contention in one flamegraph",
    },
    desc: {
      zh: "自动关联 HTTP、PostgreSQL、Redis 与 Kafka 跨度，无需侵入式打点即可在值班窗口内定位尾部延迟。",
      en: "Correlate HTTP, PostgreSQL, Redis, and Kafka spans automatically without manual instrumentation during P1 triage.",
    },
    kpi: {
      labelZh: "核心结账 P99 延迟",
      labelEn: "CHECKOUT P99 LATENCY",
      value: "142.8ms",
      delta: "-18.4%",
    },
    query: "p99:trace.http.request{service:checkout-api,env:prod-us-east} by {resource_name}",
    spans: [
      {
        id: "h1",
        lane: "http",
        service: "edge-gateway",
        operation: "POST /v2/checkout",
        durationMs: 142.8,
        offsetPct: 0,
        widthPct: 100,
      },
      {
        id: "h2",
        lane: "cache",
        service: "redis-cart",
        operation: "EVALSHA reserve_stock",
        durationMs: 16.2,
        offsetPct: 8,
        widthPct: 18,
      },
      {
        id: "h3",
        lane: "db",
        service: "pg-ledger-01",
        operation: "INSERT INTO payments_tx",
        durationMs: 78.6,
        offsetPct: 24,
        widthPct: 54,
      },
      {
        id: "h4",
        lane: "worker",
        service: "kafka-dispatch",
        operation: "emit order.settled",
        durationMs: 24.5,
        offsetPct: 72,
        widthPct: 22,
      },
    ],
  },
  logs: {
    badge: { zh: "结构化日志尾流", en: "LIVE LOG STREAMS" },
    headline: {
      zh: "每秒百万级结构化日志实时尾流与分面下钻",
      en: "Tail millions of structured JSON events per second with instant facet filtering",
    },
    desc: {
      zh: "零延迟索引按需路由，按 trace_id 一键关联上下文日志帧，将故障排查从数小时压缩至分钟级。",
      en: "Route high-volume streams into selective indexes and pivot straight from trace_id into structured JSON log frames.",
    },
    kpi: {
      labelZh: "实时日志摄取速率",
      labelEn: "LIVE LOG INGESTION",
      value: "2.48M/s",
      delta: "99.99% OK",
    },
    query: "service:payment-router status:(error OR warn) @http.status_code:>=500",
    spans: [
      {
        id: "l1",
        lane: "http",
        service: "ingest-edge",
        operation: "OTLP /v1/logs batch",
        durationMs: 31.4,
        offsetPct: 0,
        widthPct: 100,
      },
      {
        id: "l2",
        lane: "worker",
        service: "grok-parser",
        operation: "extract trace_id + pii_mask",
        durationMs: 12.6,
        offsetPct: 12,
        widthPct: 38,
      },
      {
        id: "l3",
        lane: "cache",
        service: "stream-ring",
        operation: "fanout live-tail-ws",
        durationMs: 8.1,
        offsetPct: 48,
        widthPct: 28,
      },
      {
        id: "l4",
        lane: "db",
        service: "cold-archive",
        operation: "flush parquet shard",
        durationMs: 9.4,
        offsetPct: 70,
        widthPct: 26,
      },
    ],
  },
  infra: {
    badge: { zh: "容器与主机拓扑", en: "INFRASTRUCTURE FLEET" },
    headline: {
      zh: "跨区域 Kubernetes 集群、内核 eBPF 与主机水位全景",
      en: "Unified fleet visibility across multi-region Kubernetes clusters and eBPF network flows",
    },
    desc: {
      zh: "按可用区、命名空间与容器镜像版本即时切分 CPU 节流、内存 RSS 与跨可用区出口流量。",
      en: "Slice CPU throttling, RSS pressure, and cross-AZ egress by namespace, cluster, and container image digest.",
    },
    kpi: {
      labelZh: "纳管生产容器节点",
      labelEn: "ACTIVE CLUSTER HOSTS",
      value: "1,480",
      delta: "4 REGIONS",
    },
    query: "avg:kubernetes.cpu.usage.total{cluster:prod-us-east} by {kube_deployment}",
    spans: [
      {
        id: "i1",
        lane: "http",
        service: "ebpf-collector",
        operation: "tcp_retransmit_probe",
        durationMs: 9.2,
        offsetPct: 0,
        widthPct: 100,
      },
      {
        id: "i2",
        lane: "cache",
        service: "node-agent-ds",
        operation: "rollup container cgroups",
        durationMs: 3.4,
        offsetPct: 14,
        widthPct: 35,
      },
      {
        id: "i3",
        lane: "db",
        service: "tsdb-metrics",
        operation: "append 10s_series_block",
        durationMs: 4.1,
        offsetPct: 46,
        widthPct: 44,
      },
    ],
  },
  slo: {
    badge: { zh: "错误预算与 SLO", en: "SLO BURN MONITORS" },
    headline: {
      zh: "多窗口错误预算燃烧率预警，把告警留给真正影响用户的事故",
      en: "Multi-window error-budget burn alerts so engineers only page on customer-facing impact",
    },
    desc: {
      zh: "同步评估 1h 快速燃烧与 24h 慢性退化窗口，将工程可靠性目标转化为全团队对齐的发布门禁。",
      en: "Evaluate 1h fast-burn spikes alongside 24h slow regressions to gate production rollouts on real reliability budgets.",
    },
    kpi: {
      labelZh: "30 天核心可用性",
      labelEn: "30D CORE AVAILABILITY",
      value: "99.96%",
      delta: "0.4x BURN",
    },
    query: "slo:checkout-availability{window:30d,burn_alert:fast_1h_6h}",
    spans: [
      {
        id: "s1",
        lane: "http",
        service: "slo-evaluator",
        operation: "compute good/total ratio",
        durationMs: 22.0,
        offsetPct: 0,
        widthPct: 100,
      },
      {
        id: "s2",
        lane: "db",
        service: "rollup-store",
        operation: "scan 30d_error_slices",
        durationMs: 11.8,
        offsetPct: 15,
        widthPct: 52,
      },
      {
        id: "s3",
        lane: "worker",
        service: "pager-router",
        operation: "evaluate burn_rate > 4.0",
        durationMs: 5.6,
        offsetPct: 68,
        widthPct: 26,
      },
    ],
  },
};

export default function DatadogOpsLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pillar, setPillar] = React.useState<PillarId>("apm");
  const [fleetHosts, setFleetHosts] = React.useState(120);
  const [selectedSpan, setSelectedSpan] = React.useState("h3");
  const [sandboxLaunched, setSandboxLaunched] = React.useState(false);

  const active = HERO_PILLARS[pillar];
  const estSpansPerSec = (fleetHosts * 42).toLocaleString("en-US");
  const estIngestGb = Math.round(fleetHosts * 1.85);

  const handlePillarChange = (next: PillarId) => {
    setPillar(next);
    setSelectedSpan(HERO_PILLARS[next].spans[0].id);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-bg)",
        color: "var(--ddg-ink)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className="w-full overflow-x-hidden"
    >
      {/* Full-Bleed Observability Violet-Trimmed Top Navigation Bar */}
      <nav
        style={{
          backgroundColor: "var(--ddg-surface-card)",
          borderBottomColor: "var(--ddg-border)",
          borderTopColor: "var(--ddg-primary)",
          boxShadow: "var(--ddg-shadow-card)",
        }}
        className="border-t-2 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-5">
            <HoundTraceMark envLabel="CLOUD v4.8" />
            <div className="hidden items-center gap-1.5 md:flex">
              {(
                [
                  { id: "apm", label: "APM" },
                  { id: "logs", label: isZh ? "日志" : "Logs" },
                  { id: "infra", label: isZh ? "基础设施" : "Infrastructure" },
                  { id: "slo", label: "SLOs" },
                ] as const
              ).map((navItem) => {
                const selected = pillar === navItem.id;
                return (
                  <button
                    key={navItem.id}
                    type="button"
                    onClick={() => handlePillarChange(navItem.id)}
                    style={{
                      backgroundColor: selected ? "var(--ddg-primary-soft)" : "transparent",
                      color: selected ? "var(--ddg-primary-ink)" : "var(--ddg-ink-secondary)",
                      borderRadius: "var(--ddg-radius-xs)",
                    }}
                    className="ddg-focus cursor-pointer px-2.5 py-1 text-xs font-semibold transition-colors hover:text-[var(--ddg-ink)]"
                  >
                    {navItem.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DdgBadge tone="ok" dot mono>
              {isZh ? "US-EAST / EU-WEST 正常" : "ALL REGIONS NOMINAL"}
            </DdgBadge>
            <DdgButton
              variant="primary"
              size="sm"
              leftIcon={<DdgIcon icon={Flame} size="xs" />}
              onClick={() => setSandboxLaunched((v) => !v)}
            >
              {sandboxLaunched
                ? isZh
                  ? "沙盒集群运行中"
                  : "Sandbox Live"
                : isZh
                  ? "启动实时演示集群"
                  : "Launch Live Sandbox"}
            </DdgButton>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        {sandboxLaunched && (
          <DdgAlert
            tone="violet"
            title={
              isZh
                ? "HoundTrace 交互演示集群已接入 148 台模拟节点"
                : "HoundTrace Sandbox Fleet Connected (148 Synthetic Nodes)"
            }
            action={
              <DdgButton variant="default" size="sm" onClick={() => setSandboxLaunched(false)}>
                {isZh ? "收起提示" : "Dismiss"}
              </DdgButton>
            }
          >
            {isZh
              ? "当前所有分布式火焰图与 SLO 燃烧率仪表均已绑定至合成 OTLP 遥测流。"
              : "Distributed flamegraphs and SLO burn gauges are streaming live synthetic OTLP spans."}
          </DdgAlert>
        )}

        {/* Hero Split: Platform Positioning + Interactive Live Telemetry Lens */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="flex min-w-0 flex-col justify-between space-y-5 border p-5 lg:col-span-7"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <DdgBadge tone="violet" dot>
                  {isZh ? active.badge.zh : active.badge.en}
                </DdgBadge>
                <span
                  style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
                  className="ddg-tabular text-[11px] font-semibold"
                >
                  OTLP · eBPF · PROMQL · LOGS
                </span>
              </div>

              <h1
                style={{ fontFamily: "var(--ddg-font-display)", color: "var(--ddg-ink)" }}
                className="text-[24px] leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-[30px]"
              >
                {isZh ? active.headline.zh : active.headline.en}
              </h1>

              <p
                style={{ color: "var(--ddg-ink-secondary)" }}
                className="max-w-2xl text-[14px] leading-[1.65]"
              >
                {isZh ? active.desc.zh : active.desc.en}
              </p>

              <div
                style={{
                  backgroundColor: "var(--ddg-surface-inset)",
                  borderColor: "var(--ddg-border)",
                  borderRadius: "var(--ddg-radius-xs)",
                  fontFamily: "var(--ddg-font-mono)",
                  color: "var(--ddg-primary-ink)",
                }}
                className="overflow-x-auto border px-3 py-2 text-[11.5px] font-medium whitespace-nowrap"
              >
                $ {active.query}
              </div>
            </div>

            <div className="space-y-3">
              <DdgTabs
                activeId={pillar}
                onChange={handlePillarChange}
                items={[
                  { id: "apm", label: isZh ? "APM 火焰图" : "APM Traces" },
                  { id: "logs", label: isZh ? "日志尾流" : "Live Logs" },
                  { id: "infra", label: isZh ? "基础设施" : "Infra Fleet" },
                  { id: "slo", label: isZh ? "SLO 预算" : "SLO Budgets" },
                ]}
              />

              <div className="space-y-1.5">
                {active.spans.map((sp) => (
                  <DdgFlamegraphBar
                    key={sp.id}
                    lane={sp.lane}
                    service={sp.service}
                    operation={sp.operation}
                    durationMs={sp.durationMs}
                    offsetPct={sp.offsetPct}
                    widthPct={sp.widthPct}
                    selected={selectedSpan === sp.id}
                    onClick={() => setSelectedSpan(sp.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live SLO Gauge + Fleet Capacity Simulator */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <DdgSloBurnGauge
              title={isZh ? "生产主链路 SLO 燃烧状态" : "Production Core SLO Health"}
              targetPct="99.95%"
              currentPct="99.96%"
              burnRate={0.4}
              budgetRemainingPct={84}
              windowLabel="30D ROLLING"
            />

            <div
              style={{
                backgroundColor: "var(--ddg-surface-card)",
                borderColor: "var(--ddg-border)",
                borderRadius: "var(--ddg-radius-sm)",
                boxShadow: "var(--ddg-shadow-card)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--ddg-primary-ink)" }}
                  className="text-[11px] font-bold tracking-[0.07em] uppercase"
                >
                  {isZh ? "集群遥测吞吐估算" : "FLEET INGESTION SIMULATOR"}
                </span>
                <span
                  style={{ color: "var(--ddg-ink)", fontFamily: "var(--ddg-font-mono)" }}
                  className="ddg-tabular text-[13px] font-bold"
                >
                  {fleetHosts} {isZh ? "台主机" : "HOSTS"}
                </span>
              </div>

              <input
                type="range"
                min={20}
                max={600}
                step={20}
                value={fleetHosts}
                aria-label={isZh ? "生产主机数量" : "Production host count"}
                onChange={(e) => setFleetHosts(Number(e.target.value))}
                style={{ accentColor: "var(--ddg-primary)" }}
                className="ddg-focus w-full cursor-pointer"
              />

              <div className="grid grid-cols-2 gap-2">
                <div
                  style={{
                    backgroundColor: "var(--ddg-surface-elevated)",
                    borderColor: "var(--ddg-border)",
                    borderRadius: "var(--ddg-radius-xs)",
                  }}
                  className="border p-2.5"
                >
                  <div
                    style={{ color: "var(--ddg-ink-muted)" }}
                    className="text-[10.5px] font-semibold"
                  >
                    {isZh ? "预估每秒 Span 数" : "EST. SPANS / SEC"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-ink)" }}
                    className="ddg-tabular mt-0.5 text-[15px] font-bold"
                  >
                    {estSpansPerSec}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--ddg-surface-elevated)",
                    borderColor: "var(--ddg-border)",
                    borderRadius: "var(--ddg-radius-xs)",
                  }}
                  className="border p-2.5"
                >
                  <div
                    style={{ color: "var(--ddg-ink-muted)" }}
                    className="text-[10.5px] font-semibold"
                  >
                    {isZh ? "每日日志索引量" : "DAILY LOG VOLUME"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-primary-ink)" }}
                    className="ddg-tabular mt-0.5 text-[15px] font-bold"
                  >
                    {estIngestGb} GB/d
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span style={{ color: "var(--ddg-ink-muted)" }} className="text-[11.5px]">
                  {isZh ? active.kpi.labelZh : active.kpi.labelEn}:{" "}
                  <strong style={{ color: "var(--ddg-ink)", fontFamily: "var(--ddg-font-mono)" }}>
                    {active.kpi.value}
                  </strong>
                </span>
                <DdgButton
                  variant="ink"
                  size="sm"
                  leftIcon={<DdgIcon icon={ArrowRight} size="xs" />}
                  onClick={() => setFleetHosts((h) => (h >= 500 ? 80 : h + 80))}
                >
                  {isZh ? "步进扩容" : "Step Scale"}
                </DdgButton>
              </div>
            </div>
          </div>
        </section>

        {/* Four-Pillar Unified Telemetry Matrix */}
        <section
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <DdgSectionHeader
            kicker={isZh ? "统一信号相关性" : "UNIFIED SIGNAL CORRELATION"}
            title={
              isZh
                ? "指标、链路、日志与 SLO 共享同一套标签坐标系"
                : "Metrics, Traces, Logs & SLOs Bound by One Tag Taxonomy"
            }
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flame,
                tone: "violet" as const,
                tag: "APM",
                title: isZh ? "全量尾部采样火焰图" : "Tail-Sampled Flamegraphs",
                body: isZh
                  ? "按服务、SQL 语句与缓存键逐层展开调用链，精准识别锁竞争与 N+1 查询。"
                  : "Break down every request across HTTP, SQL, and cache layers to catch N+1 queries immediately.",
              },
              {
                icon: Terminal,
                tone: "cache" as const,
                tag: "LOGS",
                title: isZh ? "零延迟结构化日志尾流" : "Live Structured Log Tail",
                body: isZh
                  ? "通过 trace_id 与容器标签即时串联上下文日志帧，支持敏感字段自动脱敏。"
                  : "Pivot from any slow trace directly into correlated JSON log lines with automatic PII scrubbing.",
              },
              {
                icon: Gauge,
                tone: "ok" as const,
                tag: "SLOS",
                title: isZh ? "多窗口燃烧率门禁" : "Multi-Window Burn Gates",
                body: isZh
                  ? "实时跟踪 1h / 6h / 24h 错误预算消耗速率，降低 72% 夜间误报打扰。"
                  : "Track 1h, 6h, and 24h budget burn rates to cut noisy after-hours alert fatigue by 72%.",
              },
              {
                icon: Server,
                tone: "db" as const,
                tag: "eBPF",
                title: isZh ? "无侵入内核网络观测" : "Kernel-Level eBPF Maps",
                body: isZh
                  ? "自动测绘跨可用区 TCP 重传与 DNS 解析耗时，无需修改业务代码。"
                  : "Map cross-AZ TCP retransmits and DNS lookup stalls automatically without touching application code.",
              },
            ].map((card) => (
              <div
                key={card.tag}
                style={{
                  backgroundColor: "var(--ddg-surface-elevated)",
                  borderColor: "var(--ddg-border)",
                  borderRadius: "var(--ddg-radius-sm)",
                }}
                className="min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <DdgBadge tone={card.tone} mono>
                    {card.tag}
                  </DdgBadge>
                  <span style={{ color: "var(--ddg-ink-muted)" }}>
                    <DdgIcon icon={card.icon} size="sm" />
                  </span>
                </div>
                <div style={{ color: "var(--ddg-ink)" }} className="text-[13.5px] font-bold">
                  {card.title}
                </div>
                <p
                  style={{ color: "var(--ddg-ink-secondary)" }}
                  className="text-[12px] leading-[1.55]"
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <footer
            style={{ borderTopColor: "var(--ddg-border)", color: "var(--ddg-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]"
          >
            <div className="flex items-center gap-2">
              <DdgIcon icon={Activity} size="xs" />
              <DdgIcon icon={Database} size="xs" />
              <DdgIcon icon={Cpu} size="xs" />
              <DdgIcon icon={Layers} size="xs" />
              <span>
                {isZh
                  ? "HoundTrace Telemetry · 分布式链路与基础设施观测平台"
                  : "HoundTrace Telemetry · Distributed APM & Infrastructure Cloud"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono">
              <DdgIcon icon={ShieldCheck} size="xs" />
              <span>SOC2 · ISO27001 · OTLP 1.3</span>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
