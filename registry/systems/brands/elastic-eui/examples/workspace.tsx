import {
  Activity,
  BarChart3,
  Clock,
  Compass,
  Database,
  LayoutDashboard,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldAlert,
} from "lucide-react";
import * as React from "react";
import {
  EuiBadge,
  EuiButton,
  EuiCallOut,
  EuiHeaderBar,
  EuiHealth,
  EuiIcon,
  EuiPanel,
  EuiStat,
  EuiTextField,
} from "../primitives";

type HealthState = "all" | "healthy" | "degraded" | "critical";
type TimeRange = "15m" | "1h" | "24h";

interface TraceSpan {
  id: string;
  service: string;
  operation: string;
  offsetPct: number;
  widthPct: number;
  durationMs: number;
  tone: "primary" | "teal" | "warning" | "accent";
  detail: string;
}

interface ServiceRow {
  id: string;
  service: string;
  runtime: string;
  status: Exclude<HealthState, "all">;
  rpm: number;
  p95Ms: number;
  errorPct: number;
  apdex: string;
  region: string;
  traceId: string;
  totalTraceMs: number;
  spans: TraceSpan[];
}

const SERVICES: ServiceRow[] = [
  {
    id: "svc-checkout",
    service: "checkout-api",
    runtime: "Go 1.23 · OTel",
    status: "critical",
    rpm: 14280,
    p95Ms: 842,
    errorPct: 4.82,
    apdex: "0.74",
    region: "eu-central-1",
    traceId: "tr_8f92e4a10bc7",
    totalTraceMs: 912,
    spans: [
      {
        id: "s1",
        service: "checkout-api",
        operation: "POST /v2/orders/confirm",
        offsetPct: 0,
        widthPct: 100,
        durationMs: 912,
        tone: "primary",
        detail: "HTTP 500 · ingress-nginx -> checkout-api",
      },
      {
        id: "s2",
        service: "redis-cart",
        operation: "HGETALL cart:88412",
        offsetPct: 4,
        widthPct: 9,
        durationMs: 18,
        tone: "teal",
        detail: "Cache hit · 14 fields decoded",
      },
      {
        id: "s3",
        service: "payment-ledger",
        operation: "gRPC Ledger.ReserveFunds",
        offsetPct: 15,
        widthPct: 78,
        durationMs: 742,
        tone: "accent",
        detail: "LockAcquisitionTimeout on shard eu-west-3 (retry 3/3)",
      },
      {
        id: "s4",
        service: "postgres-orders",
        operation: "UPDATE orders SET state='LOCKED'",
        offsetPct: 24,
        widthPct: 62,
        durationMs: 590,
        tone: "warning",
        detail: "Waiting on row lock tx_99241",
      },
      {
        id: "s5",
        service: "kafka-events",
        operation: "PRODUCE order.failed",
        offsetPct: 93,
        widthPct: 6,
        durationMs: 22,
        tone: "teal",
        detail: "Partition 4 · acks=all",
      },
    ],
  },
  {
    id: "svc-ledger",
    service: "payment-ledger",
    runtime: "Java 21 · JVM",
    status: "degraded",
    rpm: 8940,
    p95Ms: 394,
    errorPct: 1.15,
    apdex: "0.86",
    region: "eu-central-1",
    traceId: "tr_8f92e4a10d44",
    totalTraceMs: 412,
    spans: [
      {
        id: "l1",
        service: "payment-ledger",
        operation: "gRPC Ledger.Commit",
        offsetPct: 0,
        widthPct: 100,
        durationMs: 412,
        tone: "primary",
        detail: "HTTP 200 · slow commit warning",
      },
      {
        id: "l2",
        service: "vault-transit",
        operation: "POST /v1/transit/sign",
        offsetPct: 8,
        widthPct: 16,
        durationMs: 64,
        tone: "teal",
        detail: "HSM signature verified",
      },
      {
        id: "l3",
        service: "postgres-ledger",
        operation: "INSERT INTO ledger_entries",
        offsetPct: 26,
        widthPct: 66,
        durationMs: 274,
        tone: "warning",
        detail: "WAL sync latency spike on replica-2",
      },
    ],
  },
  {
    id: "svc-inventory",
    service: "inventory-sync",
    runtime: "Rust · Tokio",
    status: "healthy",
    rpm: 11520,
    p95Ms: 68,
    errorPct: 0.04,
    apdex: "0.99",
    region: "us-east-1",
    traceId: "tr_8f92e4a13c01",
    totalTraceMs: 54,
    spans: [
      {
        id: "i1",
        service: "inventory-sync",
        operation: "POST /v1/sku/reserve",
        offsetPct: 0,
        widthPct: 100,
        durationMs: 54,
        tone: "primary",
        detail: "HTTP 200 · batch 128 SKUs",
      },
      {
        id: "i2",
        service: "postgres-inv",
        operation: "SELECT FOR UPDATE skus",
        offsetPct: 14,
        widthPct: 58,
        durationMs: 31,
        tone: "teal",
        detail: "Index scan · 0 deadlocks",
      },
    ],
  },
  {
    id: "svc-auth",
    service: "auth-gateway",
    runtime: "Go 1.23 · OTel",
    status: "healthy",
    rpm: 21400,
    p95Ms: 42,
    errorPct: 0.02,
    apdex: "0.99",
    region: "global-edge",
    traceId: "tr_8f92e4a14912",
    totalTraceMs: 36,
    spans: [
      {
        id: "a1",
        service: "auth-gateway",
        operation: "GET /oauth2/introspect",
        offsetPct: 0,
        widthPct: 100,
        durationMs: 36,
        tone: "primary",
        detail: "HTTP 200 · JWKS cached",
      },
      {
        id: "a2",
        service: "redis-session",
        operation: "GET session:oidc",
        offsetPct: 18,
        widthPct: 34,
        durationMs: 12,
        tone: "teal",
        detail: "Edge POP hit",
      },
    ],
  },
  {
    id: "svc-ranker",
    service: "search-ranker",
    runtime: "Python 3.12",
    status: "degraded",
    rpm: 6180,
    p95Ms: 288,
    errorPct: 0.74,
    apdex: "0.89",
    region: "ap-northeast-1",
    traceId: "tr_8f92e4a150ab",
    totalTraceMs: 284,
    spans: [
      {
        id: "r1",
        service: "search-ranker",
        operation: "POST /v1/rerank/knn",
        offsetPct: 0,
        widthPct: 100,
        durationMs: 284,
        tone: "primary",
        detail: "HTTP 200 · hybrid RRF",
      },
      {
        id: "r2",
        service: "elasticsearch",
        operation: "POST /catalog/_search",
        offsetPct: 10,
        widthPct: 54,
        durationMs: 154,
        tone: "teal",
        detail: "kNN 1536d HNSW across 6 shards",
      },
      {
        id: "r3",
        service: "onnx-scorer",
        operation: "infer cross-encoder",
        offsetPct: 66,
        widthPct: 30,
        durationMs: 86,
        tone: "warning",
        detail: "GPU batch queue 42ms",
      },
    ],
  },
];

const LENS_SERIES: Record<TimeRange, { label: string; ok: number; err: number }[]> = {
  "15m": [
    { label: "14:00", ok: 52, err: 2 },
    { label: "14:02", ok: 56, err: 3 },
    { label: "14:04", ok: 49, err: 11 },
    { label: "14:06", ok: 42, err: 24 },
    { label: "14:08", ok: 44, err: 19 },
    { label: "14:10", ok: 54, err: 8 },
    { label: "14:12", ok: 58, err: 3 },
    { label: "14:14", ok: 61, err: 2 },
  ],
  "1h": [
    { label: "13:20", ok: 48, err: 2 },
    { label: "13:30", ok: 52, err: 4 },
    { label: "13:40", ok: 55, err: 5 },
    { label: "13:50", ok: 51, err: 9 },
    { label: "14:00", ok: 46, err: 18 },
    { label: "14:05", ok: 44, err: 22 },
    { label: "14:10", ok: 54, err: 7 },
    { label: "14:15", ok: 58, err: 3 },
  ],
  "24h": [
    { label: "00:00", ok: 30, err: 1 },
    { label: "03:00", ok: 26, err: 1 },
    { label: "06:00", ok: 38, err: 2 },
    { label: "09:00", ok: 56, err: 4 },
    { label: "12:00", ok: 62, err: 6 },
    { label: "15:00", ok: 58, err: 14 },
    { label: "18:00", ok: 54, err: 5 },
    { label: "21:00", ok: 44, err: 2 },
  ],
};

function spanBarColor(tone: TraceSpan["tone"]): string {
  if (tone === "accent") return "var(--eui-accent)";
  if (tone === "warning") return "var(--eui-warning)";
  if (tone === "teal") return "var(--eui-teal)";
  return "var(--eui-primary)";
}

export default function EuiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [railOpen, setRailOpen] = React.useState(true);
  const [timeRange, setTimeRange] = React.useState<TimeRange>("15m");
  const [statusFilter, setStatusFilter] = React.useState<HealthState>("all");
  const [query, setQuery] = React.useState("");
  const [selectedServiceId, setSelectedServiceId] = React.useState(SERVICES[0].id);
  const [selectedSpanId, setSelectedSpanId] = React.useState<string>(SERVICES[0].spans[2].id);
  const [selectedBucket, setSelectedBucket] = React.useState<number | null>(3);
  const [refreshing, setRefreshing] = React.useState(false);

  const q = query.trim().toLowerCase();
  const rows = SERVICES.filter((row) => {
    if (statusFilter !== "all" && row.status !== statusFilter) return false;
    if (!q) return true;
    return `${row.service} ${row.runtime} ${row.region}`.toLowerCase().includes(q);
  });

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const activeSpan =
    activeService.spans.find((sp) => sp.id === selectedSpanId) ?? activeService.spans[0];
  const lensBars = LENS_SERIES[timeRange];

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 360);
  };

  const selectService = (svc: ServiceRow) => {
    setSelectedServiceId(svc.id);
    setSelectedSpanId(svc.spans[0].id);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Authentic Kibana Top Header with Breadcrumbs & Time Picker */}
      <EuiHeaderBar
        breadcrumbs={["Observability", "APM", isZh ? "服务监控" : "Services"]}
        onToggleMenu={() => setRailOpen((v) => !v)}
        right={
          <>
            <div
              style={{
                backgroundColor: "var(--eui-bg-subtle)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-xs)",
              }}
              className="inline-flex items-center gap-1 p-0.5"
            >
              <span style={{ color: "var(--eui-ink-muted)" }} className="px-1.5">
                <EuiIcon icon={Clock} size="xs" />
              </span>
              {(["15m", "1h", "24h"] as const).map((tw) => (
                <button
                  key={tw}
                  type="button"
                  onClick={() => setTimeRange(tw)}
                  style={{
                    backgroundColor: timeRange === tw ? "var(--eui-primary)" : "transparent",
                    color:
                      timeRange === tw ? "var(--eui-ink-on-primary)" : "var(--eui-ink-secondary)",
                    borderRadius: "var(--eui-radius-xs)",
                    fontFamily: "var(--eui-font-mono)",
                  }}
                  className="eui-btn-motion eui-focus-ring cursor-pointer px-2 py-0.5 text-[10.5px] font-semibold"
                >
                  Last {tw}
                </button>
              ))}
            </div>
            <EuiButton variant="primary" size="sm" loading={refreshing} onClick={handleRefresh}>
              {!refreshing && <EuiIcon icon={RefreshCw} size="xs" />}
              <span>{isZh ? "刷新" : "Refresh"}</span>
            </EuiButton>
          </>
        }
      />

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Collapsible Kibana Left Navigation Rail */}
        {railOpen && (
          <aside
            style={{
              backgroundColor: "var(--eui-rail-bg)",
              borderColor: "var(--eui-border)",
            }}
            className="shrink-0 space-y-4 border-b p-3 lg:w-52 lg:border-r lg:border-b-0"
          >
            {[
              {
                group: "Analytics",
                items: [
                  { label: "Discover", icon: Compass, active: false },
                  { label: "Dashboards", icon: LayoutDashboard, active: false },
                  { label: "Lens", icon: BarChart3, active: false },
                ],
              },
              {
                group: "Observability",
                items: [
                  { label: "APM Services", icon: Activity, active: true },
                  { label: "Logs Stream", icon: Database, active: false },
                  { label: "SLOs & Alerts", icon: ShieldAlert, active: false },
                ],
              },
              {
                group: "Management",
                items: [{ label: "Stack Management", icon: Settings, active: false }],
              },
            ].map((sec) => (
              <div key={sec.group} className="space-y-1">
                <div
                  style={{ color: "var(--eui-ink-muted)", fontFamily: "var(--eui-font-mono)" }}
                  className="px-2 text-[10px] font-semibold uppercase tracking-[0.08em]"
                >
                  {sec.group}
                </div>
                {sec.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    style={{
                      backgroundColor: item.active ? "var(--eui-primary-soft)" : "transparent",
                      color: item.active ? "var(--eui-primary-ink)" : "var(--eui-ink-secondary)",
                      borderRadius: "var(--eui-radius-xs)",
                    }}
                    className="eui-btn-motion eui-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-xs font-semibold hover:bg-[var(--eui-bg-hover)]"
                  >
                    <EuiIcon icon={item.icon} size="xs" />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </aside>
        )}

        {/* Main Kibana APM Console Area */}
        <main className="min-w-0 flex-1 space-y-4 px-4 py-5 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h1
                style={{ fontFamily: "var(--eui-font-display)" }}
                className="text-xl font-bold tracking-[-0.025em]"
              >
                {isZh
                  ? "Kibana APM 服务与分布式链路观测台"
                  : "Kibana APM Services & Trace Waterfall"}
              </h1>
              <p style={{ color: "var(--eui-ink-secondary)" }} className="text-xs">
                {isZh
                  ? `当前聚焦服务 ${activeService.service} · 追踪 ID ${activeService.traceId}`
                  : `Inspecting service ${activeService.service} · trace ${activeService.traceId}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <EuiHealth
                tone={
                  activeService.status === "critical"
                    ? "danger"
                    : activeService.status === "degraded"
                      ? "warning"
                      : "success"
                }
              >
                {activeService.service}
              </EuiHealth>
              <EuiBadge tone="teal">{activeService.runtime}</EuiBadge>
            </div>
          </div>

          {/* 4 KPI EuiStat Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <EuiStat
              label={isZh ? "吞吐量 (RPM)" : "Throughput (RPM)"}
              value={activeService.rpm.toLocaleString()}
              subtext={activeService.region}
              tone="teal"
            />
            <EuiStat
              label="P95 Latency"
              value={`${activeService.p95Ms} ms`}
              subtext={`Last ${timeRange}`}
              tone="primary"
            />
            <EuiStat
              label={isZh ? "失败事务率" : "Failed Tx %"}
              value={`${activeService.errorPct.toFixed(2)}%`}
              subtext={activeService.errorPct > 1 ? "Above 1% SLO" : "Within SLO"}
              tone={activeService.errorPct > 1 ? "accent" : "success"}
            />
            <EuiStat
              label="Apdex Score"
              value={activeService.apdex}
              subtext="Target >= 0.92"
              tone="neutral"
            />
          </div>

          {/* Interactive Lens Histogram + APM Distributed Trace Waterfall */}
          <div className="grid items-start gap-4 xl:grid-cols-12">
            {/* Lens Request / Error Histogram */}
            <EuiPanel className="min-w-0 space-y-3 p-4 xl:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold">
                  {isZh ? "Lens 请求与错误直方图" : "Lens Requests & Errors"}
                </h2>
                <div className="flex items-center gap-2.5 text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <span
                      style={{ backgroundColor: "var(--eui-teal)" }}
                      className="h-2 w-2 rounded-[2px]"
                    />
                    <span>OK</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      style={{ backgroundColor: "var(--eui-accent)" }}
                      className="h-2 w-2 rounded-[2px]"
                    />
                    <span>5xx</span>
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 260 110"
                className="h-32 w-full"
                role="img"
                aria-label="APM Lens chart"
              >
                {[20, 48, 76, 94].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="260"
                    y2={y}
                    stroke="var(--eui-border)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                ))}
                {lensBars.map((bar, i) => {
                  const x = i * 31 + 10;
                  const okH = Math.round(bar.ok * 1.05);
                  const errH = Math.round(bar.err * 1.15);
                  const yOk = 94 - okH;
                  const yErr = yOk - errH;
                  const sel = selectedBucket === i;
                  return (
                    <g
                      key={bar.label}
                      onClick={() => setSelectedBucket(i)}
                      className="cursor-pointer"
                    >
                      {sel && (
                        <rect
                          x={x - 3}
                          y="4"
                          width="24"
                          height="92"
                          rx="3"
                          fill="var(--eui-primary-soft)"
                          stroke="var(--eui-primary)"
                          strokeWidth="1"
                        />
                      )}
                      <rect x={x} y={yOk} width="18" height={okH} rx="1.5" fill="var(--eui-teal)" />
                      {errH > 0 && (
                        <rect
                          x={x}
                          y={yErr}
                          width="18"
                          height={errH}
                          rx="1.5"
                          fill="var(--eui-accent)"
                        />
                      )}
                      <text
                        x={x + 9}
                        y="106"
                        textAnchor="middle"
                        fill="var(--eui-ink-muted)"
                        fontSize="7.5"
                        fontFamily="var(--eui-font-mono)"
                      >
                        {bar.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {selectedBucket !== null && lensBars[selectedBucket] && (
                <div
                  style={{
                    backgroundColor: "var(--eui-bg-subtle)",
                    borderRadius: "var(--eui-radius-xs)",
                    fontFamily: "var(--eui-font-mono)",
                  }}
                  className="eui-tabular flex items-center justify-between px-2.5 py-1.5 text-[11px]"
                >
                  <span>@ {lensBars[selectedBucket].label}</span>
                  <span>
                    {lensBars[selectedBucket].ok}k ok ·{" "}
                    <strong style={{ color: "var(--eui-accent-ink)" }}>
                      {lensBars[selectedBucket].err}k err
                    </strong>
                  </span>
                </div>
              )}
            </EuiPanel>

            {/* APM Distributed Trace Waterfall */}
            <EuiPanel className="min-w-0 space-y-3 p-4 xl:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold">
                    {isZh ? "APM 分布式链路瀑布图" : "APM Distributed Trace Waterfall"}
                  </h2>
                  <EuiBadge tone="primary">{activeService.traceId}</EuiBadge>
                </div>
                <span
                  style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                  className="eui-tabular text-[11px] font-semibold"
                >
                  Total {activeService.totalTraceMs} ms
                </span>
              </div>

              <div className="space-y-1.5">
                {activeService.spans.map((sp) => {
                  const sel = activeSpan.id === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSelectedSpanId(sp.id)}
                      style={{
                        backgroundColor: sel ? "var(--eui-primary-soft)" : "var(--eui-bg-code)",
                        border: `1px solid ${sel ? "var(--eui-primary)" : "var(--eui-border)"}`,
                        borderRadius: "var(--eui-radius-xs)",
                      }}
                      className="eui-btn-motion eui-focus-ring grid w-full cursor-pointer grid-cols-12 items-center gap-2 px-2.5 py-1.5 text-left text-[11px]"
                    >
                      <div className="col-span-5 min-w-0">
                        <div className="truncate font-semibold">{sp.operation}</div>
                        <div
                          style={{
                            color: "var(--eui-ink-muted)",
                            fontFamily: "var(--eui-font-mono)",
                          }}
                          className="truncate text-[10px]"
                        >
                          {sp.service}
                        </div>
                      </div>
                      <div className="col-span-5">
                        <div
                          style={{ backgroundColor: "var(--eui-bg-subtle)" }}
                          className="relative h-3 w-full overflow-hidden rounded-[2px]"
                        >
                          <div
                            style={{
                              left: `${sp.offsetPct}%`,
                              width: `${Math.max(4, sp.widthPct)}%`,
                              backgroundColor: spanBarColor(sp.tone),
                            }}
                            className="absolute top-0 bottom-0 rounded-[2px]"
                          />
                        </div>
                      </div>
                      <div
                        style={{ fontFamily: "var(--eui-font-mono)" }}
                        className="eui-tabular col-span-2 text-right font-semibold"
                      >
                        {sp.durationMs}ms
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--eui-bg-subtle)",
                  border: "1px solid var(--eui-border)",
                  borderRadius: "var(--eui-radius-xs)",
                  fontFamily: "var(--eui-font-mono)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-[11px]"
              >
                <span className="font-semibold">{activeSpan.operation}</span>
                <span style={{ color: "var(--eui-ink-secondary)" }}>{activeSpan.detail}</span>
              </div>
            </EuiPanel>
          </div>

          {/* Searchable Service Inventory Table */}
          <EuiPanel className="overflow-hidden">
            <div
              style={{ borderBottom: "1px solid var(--eui-border)" }}
              className="flex flex-col justify-between gap-3 p-3.5 md:flex-row md:items-center"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: isZh ? "全部服务 (5)" : "All Services (5)" },
                    { id: "critical", label: isZh ? "异常 (1)" : "Critical (1)" },
                    { id: "degraded", label: isZh ? "降级 (2)" : "Degraded (2)" },
                    { id: "healthy", label: isZh ? "健康 (2)" : "Healthy (2)" },
                  ] as const
                ).map((tab) => {
                  const active = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      style={{
                        backgroundColor: active ? "var(--eui-primary)" : "var(--eui-bg-subtle)",
                        color: active ? "var(--eui-ink-on-primary)" : "var(--eui-ink-secondary)",
                        borderRadius: "var(--eui-radius-xs)",
                      }}
                      className="eui-btn-motion eui-focus-ring cursor-pointer px-2.5 py-1 text-xs font-semibold"
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="w-full min-w-0 md:w-64">
                <EuiTextField
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  mono
                  placeholder={
                    isZh ? "搜索服务名、语言或区域…" : "Search service, runtime, region…"
                  }
                  aria-label="Search APM services"
                  leading={
                    <EuiIcon icon={Search} size="xs" className="text-[var(--eui-ink-muted)]" />
                  }
                />
              </div>
            </div>

            {rows.length === 0 ? (
              <div className="space-y-3 p-5">
                <EuiCallOut
                  tone="warning"
                  title={isZh ? "未匹配到 APM 服务" : "No Matching APM Services"}
                  action={
                    <EuiButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setQuery("");
                        setStatusFilter("all");
                      }}
                    >
                      {isZh ? "显示全部服务" : "Show All Services"}
                    </EuiButton>
                  }
                >
                  {isZh
                    ? `未找到匹配 "${query}" 的服务实例。`
                    : `No instrumented services match "${query}".`}
                </EuiCallOut>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="eui-tabular w-full min-w-[620px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--eui-bg-subtle)",
                        borderBottom: "1px solid var(--eui-border)",
                        color: "var(--eui-ink-secondary)",
                      }}
                    >
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "服务" : "Service"}</th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "状态" : "Health"}</th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "运行时" : "Runtime"}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">RPM</th>
                      <th className="px-4 py-2.5 text-right font-semibold">P95</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "错误率" : "Error %"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold">Apdex</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => {
                      const isSel = r.id === activeService.id;
                      const healthTone =
                        r.status === "critical"
                          ? "danger"
                          : r.status === "degraded"
                            ? "warning"
                            : "success";
                      return (
                        <tr
                          key={r.id}
                          onClick={() => selectService(r)}
                          style={{
                            backgroundColor: isSel ? "var(--eui-primary-soft)" : "transparent",
                            borderBottom: "1px solid var(--eui-border)",
                          }}
                          className="cursor-pointer transition-colors hover:bg-[var(--eui-bg-hover)]"
                        >
                          <td className="px-4 py-2.5 font-semibold">
                            <div className="flex items-center gap-2">
                              <EuiIcon
                                icon={Server}
                                size="xs"
                                className="text-[var(--eui-primary)]"
                              />
                              <span style={{ fontFamily: "var(--eui-font-mono)" }}>
                                {r.service}
                              </span>
                            </div>
                            <div
                              style={{ color: "var(--eui-ink-muted)" }}
                              className="text-[10px] font-normal"
                            >
                              {r.region}
                            </div>
                          </td>
                          <td className="px-4 py-2.5">
                            <EuiHealth tone={healthTone}>
                              {r.status === "critical"
                                ? isZh
                                  ? "异常"
                                  : "Critical"
                                : r.status === "degraded"
                                  ? isZh
                                    ? "降级"
                                    : "Degraded"
                                  : isZh
                                    ? "健康"
                                    : "Healthy"}
                            </EuiHealth>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-secondary)",
                            }}
                            className="px-4 py-2.5 text-[11px]"
                          >
                            {r.runtime}
                          </td>
                          <td
                            style={{ fontFamily: "var(--eui-font-mono)" }}
                            className="px-4 py-2.5 text-right"
                          >
                            {r.rpm.toLocaleString()}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: r.p95Ms > 500 ? "var(--eui-accent-ink)" : "var(--eui-ink)",
                            }}
                            className="px-4 py-2.5 text-right font-semibold"
                          >
                            {r.p95Ms} ms
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color:
                                r.errorPct > 1 ? "var(--eui-accent-ink)" : "var(--eui-success-ink)",
                            }}
                            className="px-4 py-2.5 text-right font-semibold"
                          >
                            {r.errorPct.toFixed(2)}%
                          </td>
                          <td
                            style={{ fontFamily: "var(--eui-font-mono)" }}
                            className="px-4 py-2.5 text-right"
                          >
                            {r.apdex}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </EuiPanel>
        </main>
      </div>
    </div>
  );
}
