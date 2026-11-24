import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Play,
  Radar,
  Search,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  BorealisPulseMark,
  EuiBadge,
  EuiButton,
  EuiButtonEmpty,
  EuiCodeBlock,
  EuiHealth,
  EuiIcon,
  EuiKqlPill,
  EuiPanel,
  EuiProgress,
  EuiStat,
} from "../primitives";

type WorkloadId = "logs" | "apm" | "vector" | "siem";
type QueryLang = "esql" | "kql";
type TimeWindow = "15m" | "1h" | "24h";

interface WorkloadProfile {
  id: WorkloadId;
  label: { zh: string; en: string };
  badgeTone: "primary" | "teal" | "accent" | "warning";
  indexPattern: string;
  esql: string;
  kql: string;
  pills: { field: string; value: string; tone: "primary" | "accent" | "teal" | "warning" }[];
  stats: {
    throughput: string;
    p95: string;
    p99: string;
    signalLabel: { zh: string; en: string };
    signalValue: string;
  };
  bars: { label: string; ok: number; warn: number; err: number }[];
  latencyLine: string;
}

const WORKLOADS: WorkloadProfile[] = [
  {
    id: "logs",
    label: { zh: "日志分析 Logs", en: "Logs" },
    badgeTone: "primary",
    indexPattern: "logs-checkout-*",
    esql: `FROM logs-checkout-*
| WHERE @timestamp > NOW() - 15 minutes
| STATS req = COUNT(), err = COUNT_IF(http.response.status_code >= 500) BY bucket = BUCKET(@timestamp, 2 minutes)
| SORT bucket ASC`,
    kql: `service.name: "checkout-api" AND (http.response.status_code >= 500 OR event.duration > 600)`,
    pills: [
      { field: "service.name", value: "checkout-api", tone: "primary" },
      { field: "http.response.status_code", value: ">=500", tone: "accent" },
      { field: "data_stream.dataset", value: "nginx.access", tone: "teal" },
    ],
    stats: {
      throughput: "48,920/m",
      p95: "142 ms",
      p99: "184 ms",
      signalLabel: { zh: "5xx 错误率", en: "5xx Error Rate" },
      signalValue: "0.42%",
    },
    bars: [
      { label: "00", ok: 48, warn: 6, err: 2 },
      { label: "02", ok: 52, warn: 7, err: 3 },
      { label: "04", ok: 44, warn: 11, err: 14 },
      { label: "06", ok: 36, warn: 14, err: 26 },
      { label: "08", ok: 40, warn: 12, err: 19 },
      { label: "10", ok: 51, warn: 8, err: 6 },
      { label: "12", ok: 56, warn: 6, err: 2 },
      { label: "14", ok: 58, warn: 5, err: 2 },
    ],
    latencyLine: "M10 66 L48 62 L86 50 L124 28 L162 36 L200 54 L238 60 L276 64",
  },
  {
    id: "apm",
    label: { zh: "APM 链路", en: "APM Traces" },
    badgeTone: "teal",
    indexPattern: "traces-apm-*",
    esql: `FROM traces-apm-*
| WHERE processor.event == "transaction" AND service.name == "payment-ledger"
| STATS p50 = PERCENTILE(transaction.duration.us, 50), p99 = PERCENTILE(transaction.duration.us, 99) BY transaction.name`,
    kql: `processor.event: "transaction" AND service.name: "payment-ledger" AND transaction.result: "HTTP 5xx"`,
    pills: [
      { field: "service.name", value: "payment-ledger", tone: "teal" },
      { field: "trace.sampled", value: "true", tone: "primary" },
      { field: "span.type", value: "db.postgresql", tone: "warning" },
    ],
    stats: {
      throughput: "19,400/m",
      p95: "218 ms",
      p99: "394 ms",
      signalLabel: { zh: "慢事务占比", en: "Slow Spans" },
      signalValue: "1.85%",
    },
    bars: [
      { label: "00", ok: 54, warn: 8, err: 1 },
      { label: "02", ok: 50, warn: 12, err: 2 },
      { label: "04", ok: 46, warn: 18, err: 5 },
      { label: "06", ok: 42, warn: 22, err: 9 },
      { label: "08", ok: 47, warn: 16, err: 6 },
      { label: "10", ok: 53, warn: 10, err: 3 },
      { label: "12", ok: 58, warn: 7, err: 1 },
      { label: "14", ok: 60, warn: 6, err: 1 },
    ],
    latencyLine: "M10 62 L48 56 L86 44 L124 32 L162 42 L200 52 L238 58 L276 62",
  },
  {
    id: "vector",
    label: { zh: "向量检索 Vector", en: "Vector Search" },
    badgeTone: "primary",
    indexPattern: "catalog-embeddings-v4",
    esql: `FROM catalog-embeddings-v4
| WHERE Knn(embedding, ?query_vec, 100) AND category == "cloud-hardware"
| EVAL hybrid_score = _score * 0.72 + bm25_rank * 0.28
| SORT hybrid_score DESC | LIMIT 20`,
    kql: `category: "cloud-hardware" AND vector.dims: 1536 AND quantization: "bbq_hnsw"`,
    pills: [
      { field: "index.mode", value: "bbq_hnsw", tone: "teal" },
      { field: "vector.dims", value: "1536", tone: "primary" },
      { field: "rank.fusion", value: "RRF", tone: "warning" },
    ],
    stats: {
      throughput: "12,840/m",
      p95: "24 ms",
      p99: "41 ms",
      signalLabel: { zh: "Recall@10", en: "Recall@10" },
      signalValue: "98.4%",
    },
    bars: [
      { label: "00", ok: 62, warn: 2, err: 0 },
      { label: "02", ok: 66, warn: 3, err: 0 },
      { label: "04", ok: 64, warn: 4, err: 1 },
      { label: "06", ok: 70, warn: 3, err: 0 },
      { label: "08", ok: 68, warn: 2, err: 0 },
      { label: "10", ok: 72, warn: 2, err: 0 },
      { label: "12", ok: 69, warn: 3, err: 1 },
      { label: "14", ok: 74, warn: 2, err: 0 },
    ],
    latencyLine: "M10 72 L48 70 L86 68 L124 66 L162 67 L200 65 L238 66 L276 64",
  },
  {
    id: "siem",
    label: { zh: "SIEM 安全", en: "SIEM Security" },
    badgeTone: "accent",
    indexPattern: "logs-endpoint.alerts-*",
    esql: `FROM logs-endpoint.alerts-*
| WHERE signal.rule.severity IN ("high", "critical")
| STATS hits = COUNT(), hosts = COUNT_DISTINCT(host.name) BY signal.rule.name
| SORT hits DESC`,
    kql: `event.kind: "alert" AND signal.rule.severity: ("high" OR "critical") AND host.os.type: "linux"`,
    pills: [
      { field: "signal.rule.severity", value: "critical", tone: "accent" },
      { field: "event.category", value: "authentication", tone: "warning" },
      { field: "host.os.type", value: "linux", tone: "primary" },
    ],
    stats: {
      throughput: "6,210/m",
      p95: "88 ms",
      p99: "136 ms",
      signalLabel: { zh: "待响应威胁", en: "Open Signals" },
      signalValue: "7",
    },
    bars: [
      { label: "00", ok: 34, warn: 10, err: 4 },
      { label: "02", ok: 32, warn: 12, err: 6 },
      { label: "04", ok: 30, warn: 16, err: 12 },
      { label: "06", ok: 28, warn: 18, err: 22 },
      { label: "08", ok: 31, warn: 15, err: 16 },
      { label: "10", ok: 36, warn: 11, err: 8 },
      { label: "12", ok: 39, warn: 9, err: 4 },
      { label: "14", ok: 41, warn: 7, err: 3 },
    ],
    latencyLine: "M10 68 L48 64 L86 52 L124 34 L162 44 L200 58 L238 63 L276 66",
  },
];

export default function EuiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [workloadId, setWorkloadId] = React.useState<WorkloadId>("logs");
  const [queryLang, setQueryLang] = React.useState<QueryLang>("esql");
  const [timeWindow, setTimeWindow] = React.useState<TimeWindow>("15m");
  const [selectedBar, setSelectedBar] = React.useState<number | null>(3);
  const [runningQuery, setRunningQuery] = React.useState(false);

  const active = WORKLOADS.find((w) => w.id === workloadId) ?? WORKLOADS[0];
  const scaleFactor = timeWindow === "15m" ? 1 : timeWindow === "1h" ? 0.88 : 0.76;

  const runPreviewQuery = () => {
    setRunningQuery(true);
    window.setTimeout(() => setRunningQuery(false), 380);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Crisp EUI Platform Header Navigation */}
      <header
        style={{
          backgroundColor: "var(--eui-chrome-bg)",
          borderBottom: "1px solid var(--eui-border)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <BorealisPulseMark className="h-7 w-7" />
              <div className="leading-none">
                <div
                  style={{ fontFamily: "var(--eui-font-display)" }}
                  className="text-sm font-bold tracking-[-0.02em]"
                >
                  Elastic
                </div>
                <div
                  style={{ color: "var(--eui-ink-muted)", fontFamily: "var(--eui-font-mono)" }}
                  className="mt-0.5 text-[9.5px] tracking-[0.06em]"
                >
                  SEARCH AI PLATFORM
                </div>
              </div>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {[
                { zh: "平台架构", en: "Platform" },
                { zh: "可观测性", en: "Observability" },
                { zh: "安全分析", en: "Security" },
                { zh: "向量搜索", en: "Search" },
                { zh: "文档", en: "Docs" },
              ].map((item, idx) => (
                <a
                  key={item.en}
                  href={`#${item.en.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  style={{
                    color: idx === 1 ? "var(--eui-primary-ink)" : "var(--eui-ink-secondary)",
                    backgroundColor: idx === 1 ? "var(--eui-primary-soft)" : "transparent",
                    borderRadius: "var(--eui-radius-xs)",
                  }}
                  className="eui-btn-motion eui-focus-ring px-2.5 py-1.5 text-xs font-semibold hover:bg-[var(--eui-bg-subtle)]"
                >
                  {isZh ? item.zh : item.en}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <EuiButtonEmpty tone="neutral" className="hidden sm:inline-flex">
              {isZh ? "登录云控台" : "Log in"}
            </EuiButtonEmpty>
            <EuiButton variant="primary" size="sm" onClick={runPreviewQuery} loading={runningQuery}>
              <span>{isZh ? "免费试用 Elastic Cloud" : "Start Free Trial"}</span>
              {!runningQuery && <EuiIcon icon={ArrowRight} size="xs" />}
            </EuiButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        {/* Hero Split with Borealis Signal Accents */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <EuiBadge tone="primary" dot>
                {isZh ? "Elastic Search AI · ES|QL 引擎" : "Search AI Platform · ES|QL"}
              </EuiBadge>
              <EuiBadge tone="teal">OpenTelemetry</EuiBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--eui-font-display)" }}
              className="text-3xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {isZh ? (
                <>
                  一条管道查询，
                  <span style={{ color: "var(--eui-primary-ink)" }}>实时穿透</span>
                  日志、链路与向量
                </>
              ) : (
                <>
                  Real-time answers at{" "}
                  <span style={{ color: "var(--eui-primary-ink)" }}>petabyte</span> observability
                  scale.
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--eui-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "在统一的 Elasticsearch 索引引擎上融合日志直方图、APM 分布式链路、混合向量检索与 SIEM 威胁检测，用 ES|QL 与 KQL 毫秒级锁定生产根因。"
                : "Unify high-cardinality logs, OpenTelemetry APM traces, hybrid vector search, and SIEM detection on Elasticsearch with millisecond ES|QL and KQL analytics."}
            </p>

            {/* Borealis Accent Strip */}
            <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
              <span
                style={{ backgroundColor: "var(--eui-primary)" }}
                className="h-1.5 w-10 rounded-full"
              />
              <span
                style={{ backgroundColor: "var(--eui-accent)" }}
                className="h-1.5 w-6 rounded-full"
              />
              <span
                style={{ backgroundColor: "var(--eui-teal)" }}
                className="h-1.5 w-8 rounded-full"
              />
              <span
                style={{ backgroundColor: "var(--eui-warning)" }}
                className="h-1.5 w-4 rounded-full"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <EuiButton
                variant="primary"
                size="lg"
                onClick={runPreviewQuery}
                loading={runningQuery}
              >
                {!runningQuery && <EuiIcon icon={Play} size="sm" />}
                <span>{isZh ? "运行交互式 ES|QL" : "Run Live ES|QL"}</span>
              </EuiButton>
              <EuiButton
                variant="secondary"
                size="lg"
                onClick={() => setQueryLang((l) => (l === "esql" ? "kql" : "esql"))}
              >
                <EuiIcon icon={Search} size="sm" />
                <span>
                  {queryLang === "esql"
                    ? isZh
                      ? "切换为 KQL 语法"
                      : "Switch to KQL"
                    : isZh
                      ? "切换为 ES|QL 管道"
                      : "Switch to ES|QL"}
                </span>
              </EuiButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--eui-bg-panel)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-md)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
            >
              <EuiHealth tone="success">
                {isZh ? "prod-eu-search · 12 节点在线" : "prod-eu-search · 12 Nodes Green"}
              </EuiHealth>
              <span
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="eui-tabular text-[11px]"
              >
                1.84 GB/m ingest
              </span>
            </div>
          </div>

          {/* Right: Interactive Live ES|QL / KQL + Lens Histogram Preview */}
          <EuiPanel elevated className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            {/* Workload Switcher + Time Window */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {WORKLOADS.map((wl) => {
                  const selected = wl.id === active.id;
                  return (
                    <button
                      key={wl.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setWorkloadId(wl.id)}
                      style={{
                        backgroundColor: selected ? "var(--eui-primary)" : "var(--eui-bg-subtle)",
                        color: selected ? "var(--eui-ink-on-primary)" : "var(--eui-ink-secondary)",
                        borderRadius: "var(--eui-radius-xs)",
                      }}
                      className="eui-btn-motion eui-focus-ring cursor-pointer px-2.5 py-1 text-[11px] font-semibold"
                    >
                      {wl.label[locale]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1">
                {(["15m", "1h", "24h"] as const).map((tw) => (
                  <button
                    key={tw}
                    type="button"
                    onClick={() => setTimeWindow(tw)}
                    style={{
                      backgroundColor:
                        timeWindow === tw ? "var(--eui-primary-soft)" : "transparent",
                      color: timeWindow === tw ? "var(--eui-primary-ink)" : "var(--eui-ink-muted)",
                      border: `1px solid ${timeWindow === tw ? "var(--eui-primary)" : "var(--eui-border)"}`,
                      borderRadius: "var(--eui-radius-xs)",
                      fontFamily: "var(--eui-font-mono)",
                    }}
                    className="eui-btn-motion eui-focus-ring cursor-pointer px-2 py-0.5 text-[10px] font-semibold"
                  >
                    {tw}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Query Pills & ES|QL / KQL Code Block */}
            <div className="flex flex-wrap items-center gap-1.5">
              {active.pills.map((p) => (
                <EuiKqlPill
                  key={`${p.field}-${p.value}`}
                  field={p.field}
                  value={p.value}
                  tone={p.tone}
                />
              ))}
            </div>

            <EuiCodeBlock
              code={queryLang === "esql" ? active.esql : active.kql}
              language={`${queryLang.toUpperCase()} · ${active.indexPattern}`}
              copyLabel={isZh ? "复制查询" : "Copy Query"}
              copiedLabel={isZh ? "已复制" : "Copied"}
            />

            {/* 4 Tabular EuiStat Cells */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <EuiStat
                label={isZh ? "吞吐量" : "Throughput"}
                value={active.stats.throughput}
                tone="teal"
              />
              <EuiStat label="P95" value={active.stats.p95} tone="primary" />
              <EuiStat label="P99" value={active.stats.p99} tone="neutral" />
              <EuiStat
                label={active.stats.signalLabel[locale]}
                value={active.stats.signalValue}
                tone="accent"
              />
            </div>

            {/* Interactive Lens SVG Histogram + P99 Latency Percentile Overlay */}
            <div
              style={{
                backgroundColor: "var(--eui-bg-code)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-sm)",
              }}
              className="space-y-2 p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-bold">
                  {isZh
                    ? "Lens 时序直方图 & P99 延迟趋势（点击柱条检视时间桶）"
                    : "Lens Time-Series Histogram & P99 Latency (Click bucket to inspect)"}
                </span>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <span
                      style={{ backgroundColor: "var(--eui-teal)" }}
                      className="h-2 w-2 rounded-[2px]"
                    />
                    <span>2xx</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      style={{ backgroundColor: "var(--eui-warning)" }}
                      className="h-2 w-2 rounded-[2px]"
                    />
                    <span>4xx</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      style={{ backgroundColor: "var(--eui-accent)" }}
                      className="h-2 w-2 rounded-[2px]"
                    />
                    <span>5xx</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span style={{ backgroundColor: "var(--eui-primary)" }} className="h-0.5 w-3" />
                    <span>P99</span>
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 300 96"
                className="h-28 w-full"
                role="img"
                aria-label="Lens histogram"
              >
                {[22, 46, 70, 86].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="300"
                    y2={y}
                    stroke="var(--eui-border)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                ))}
                {active.bars.map((b, i) => {
                  const x = i * 36 + 10;
                  const okH = Math.round(b.ok * 0.85 * scaleFactor);
                  const warnH = Math.round(b.warn * 0.85 * scaleFactor);
                  const errH = Math.round(b.err * 0.85 * scaleFactor);
                  const yOk = 86 - okH;
                  const yWarn = yOk - warnH;
                  const yErr = yWarn - errH;
                  const isSel = selectedBar === i;
                  return (
                    <g key={b.label} onClick={() => setSelectedBar(i)} className="cursor-pointer">
                      {isSel && (
                        <rect
                          x={x - 3}
                          y="6"
                          width="26"
                          height="82"
                          rx="3"
                          fill="var(--eui-primary-soft)"
                          stroke="var(--eui-primary)"
                          strokeWidth="1"
                        />
                      )}
                      <rect x={x} y={yOk} width="20" height={okH} rx="1.5" fill="var(--eui-teal)" />
                      {warnH > 0 && (
                        <rect x={x} y={yWarn} width="20" height={warnH} fill="var(--eui-warning)" />
                      )}
                      {errH > 0 && (
                        <rect
                          x={x}
                          y={yErr}
                          width="20"
                          height={errH}
                          rx="1.5"
                          fill="var(--eui-accent)"
                        />
                      )}
                    </g>
                  );
                })}
                <path
                  d={active.latencyLine}
                  fill="none"
                  stroke="var(--eui-primary)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {selectedBar !== null && active.bars[selectedBar] && (
                <div
                  style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-secondary)" }}
                  className="eui-tabular flex flex-wrap items-center justify-between gap-2 text-[10.5px]"
                >
                  <span>
                    Bucket T+{active.bars[selectedBar].label}m ({timeWindow})
                  </span>
                  <span>
                    2xx: {active.bars[selectedBar].ok}k · 4xx: {active.bars[selectedBar].warn}k ·
                    5xx: {active.bars[selectedBar].err}k
                  </span>
                </div>
              )}
            </div>
          </EuiPanel>
        </section>

        {/* Elastic Stack Architecture Strip */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "ELASTIC STACK 统一数据架构" : "ELASTIC STACK ARCHITECTURE"}
              </div>
              <h2
                style={{ fontFamily: "var(--eui-font-display)" }}
                className="mt-1 text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                {isZh
                  ? "从 OpenTelemetry 采集到热温冷分层检索"
                  : "From OpenTelemetry ingest to hot-warm-cold searchable snapshots"}
              </h2>
            </div>
            <EuiBadge tone="success" dot>
              {isZh ? "全链路零采样丢弃" : "100% Tail Sampling Ready"}
            </EuiBadge>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Radar,
                title: { zh: "OpenTelemetry & Fleet", en: "OTel & Elastic Fleet" },
                desc: {
                  zh: "单 Agent 采集指标、日志与 eBPF 持续性能剖析，统一策略下发。",
                  en: "Single-agent telemetry for logs, traces, metrics, and continuous eBPF profiling.",
                },
                progress: 94,
                tone: "teal" as const,
                metric: "1,420 Agents",
              },
              {
                icon: Database,
                title: { zh: "Elasticsearch 热温冷分层", en: "Elasticsearch Tiers" },
                desc: {
                  zh: "NVMe 热分片亚秒级聚合，S3 对象存储冷快照按需直接检索。",
                  en: "Sub-second hot NVMe aggregations with direct search over S3 cold snapshots.",
                },
                progress: 78,
                tone: "primary" as const,
                metric: "28 / 28 Shards",
              },
              {
                icon: Sparkles,
                title: { zh: "ES|QL 与向量混合排序", en: "ES|QL & Hybrid Vector" },
                desc: {
                  zh: "用管道语法一次完成过滤、聚合与 BBQ 量化向量 RRF 融合排序。",
                  en: "Pipe-based filtering, aggregations, and BBQ quantized kNN hybrid RRF ranking.",
                },
                progress: 89,
                tone: "success" as const,
                metric: "18 ms avg",
              },
              {
                icon: ShieldAlert,
                title: { zh: "SLO 燃尽率与告警路由", en: "SLO Burn-Rate Alerts" },
                desc: {
                  zh: "基于错误预算消耗速率触发 PagerDuty / Slack，抑制偶发抖动。",
                  en: "Trigger PagerDuty and Slack hooks on sustained budget burn instead of noise.",
                },
                progress: 82,
                tone: "accent" as const,
                metric: "99.94% SLO",
              },
            ].map((card) => (
              <EuiPanel
                key={card.title.en}
                className="flex min-w-0 flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--eui-primary-soft)",
                        color: "var(--eui-primary-ink)",
                        borderRadius: "var(--eui-radius-xs)",
                      }}
                      className="inline-flex h-7 w-7 items-center justify-center"
                    >
                      <EuiIcon icon={card.icon} size="sm" />
                    </span>
                    <span
                      style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                      className="eui-tabular text-[10px] font-semibold"
                    >
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold">{card.title[locale]}</h3>
                  <p
                    style={{ color: "var(--eui-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {card.desc[locale]}
                  </p>
                </div>
                <EuiProgress value={card.progress} tone={card.tone} />
              </EuiPanel>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Multi-Column Platform Footer */}
      <footer
        style={{
          backgroundColor: "var(--eui-bg-panel)",
          borderTop: "1px solid var(--eui-border)",
        }}
        className="mt-6"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-2.5 lg:col-span-2">
              <div className="flex items-center gap-2">
                <BorealisPulseMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--eui-font-display)" }}
                  className="text-sm font-bold"
                >
                  Elastic Search AI Platform
                </span>
              </div>
              <p
                style={{ color: "var(--eui-ink-secondary)" }}
                className="max-w-xs text-xs leading-relaxed"
              >
                {isZh
                  ? "统一的日志、指标、APM 分布式链路、安全 SIEM 与实时混合向量检索平台。"
                  : "Unified observability, APM tracing, SIEM threat analytics, and real-time hybrid vector search."}
              </p>
              <div className="flex items-center gap-3 pt-1 text-[11px]">
                <EuiHealth tone="success">
                  {isZh ? "全球集群正常" : "All Cloud Regions Green"}
                </EuiHealth>
              </div>
            </div>

            {[
              {
                heading: isZh ? "解决方案" : "Solutions",
                links: [
                  isZh ? "Elastic 可观测性" : "Elastic Observability",
                  isZh ? "Elastic 安全 SIEM" : "Elastic Security",
                  isZh ? "Elasticsearch 向量搜索" : "Elasticsearch Vector",
                  "OpenTelemetry APM",
                ],
              },
              {
                heading: isZh ? "核心栈组件" : "Elastic Stack",
                links: ["Elasticsearch", "Kibana", "ES|QL Engine", "Elastic Fleet & Agent"],
              },
              {
                heading: isZh ? "开发者资源" : "Developers",
                links: [
                  isZh ? "KQL 与 ES|QL 参考" : "KQL & ES|QL Docs",
                  "Elastic EUI Borealis",
                  isZh ? "集群架构指南" : "Sizing & Tiering Guide",
                  isZh ? "API 与客户端 SDK" : "REST API & SDKs",
                ],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2">
                <div className="text-xs font-bold">{col.heading}</div>
                <ul className="space-y-1.5">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#elastic"
                        onClick={(e) => e.preventDefault()}
                        style={{ color: "var(--eui-ink-secondary)" }}
                        className="text-xs hover:text-[var(--eui-primary-ink)]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid var(--eui-border)",
              color: "var(--eui-ink-muted)",
              fontFamily: "var(--eui-font-mono)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 pt-4 text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5">
              <EuiIcon icon={Layers} size="xs" />
              <span>Elastic EUI Borealis · Kibana Reference</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <EuiIcon icon={Cpu} size="xs" />
              <span>Elasticsearch 8.16 · OpenTelemetry Native</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
