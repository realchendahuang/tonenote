import { Activity, Clock, Database, Filter, Flame, RefreshCw, Search, Server } from "lucide-react";
import * as React from "react";
import {
  DdgAlert,
  DdgBadge,
  DdgButton,
  DdgFlamegraphBar,
  DdgIcon,
  DdgQueryInput,
  DdgSectionHeader,
  DdgSloBurnGauge,
  HoundTraceMark,
  type DdgSpanLane,
} from "../primitives";

type EnvFilter = "prod-us-east" | "prod-eu-west" | "staging";
type TimeWindow = "15m" | "1h" | "6h" | "24h";

interface TraceSpan {
  id: string;
  lane: DdgSpanLane;
  service: string;
  operation: string;
  durationMs: number;
  selfMs: number;
  offsetPct: number;
  widthPct: number;
  host: string;
  hasError?: boolean;
  statement: string;
  tags: ReadonlyArray<string>;
}

const TRACE_SPANS: ReadonlyArray<TraceSpan> = [
  {
    id: "tr-root",
    lane: "http",
    service: "edge-api-gateway",
    operation: "POST /v2/checkout/authorize",
    durationMs: 214.6,
    selfMs: 11.4,
    offsetPct: 0,
    widthPct: 100,
    host: "kube-edge-04",
    statement: "HTTP/2 200 OK · tls=1.3 · content_len=2,840B",
    tags: ["env:prod-us-east", "version:2.19.4", "region:iad-2"],
  },
  {
    id: "tr-auth",
    lane: "cache",
    service: "redis-session-cluster",
    operation: "HGETALL sess:usr_884210",
    durationMs: 14.2,
    selfMs: 14.2,
    offsetPct: 5,
    widthPct: 16,
    host: "redis-shard-02",
    statement: "HGETALL sess:usr_884210 (cache_hit=true, pool_wait=0.3ms)",
    tags: ["db.system:redis", "cache.hit:true", "shard:02"],
  },
  {
    id: "tr-fraud",
    lane: "http",
    service: "risk-scoring-rpc",
    operation: "gRPC /risk.v1.Scorer/Evaluate",
    durationMs: 48.5,
    selfMs: 26.1,
    offsetPct: 14,
    widthPct: 26,
    host: "risk-pod-19",
    statement: "gRPC status=OK · model=fraud_v9_quantized · score=0.042",
    tags: ["rpc.system:grpc", "model:v9", "tier:critical"],
  },
  {
    id: "tr-db-lock",
    lane: "db",
    service: "pg-orders-primary",
    operation: "SELECT ... FOR UPDATE ledger_accounts",
    durationMs: 96.4,
    selfMs: 96.4,
    offsetPct: 36,
    widthPct: 45,
    host: "pg-primary-01",
    hasError: true,
    statement:
      "SELECT balance, hold FROM ledger_accounts WHERE merchant_id=$1 FOR UPDATE — lock_wait=61.8ms",
    tags: ["db.system:postgresql", "sql.lock_wait:61.8ms", "rows_examined:1"],
  },
  {
    id: "tr-cache-inv",
    lane: "cache",
    service: "redis-cart-cluster",
    operation: "DEL cart:summary:884210",
    durationMs: 12.8,
    selfMs: 12.8,
    offsetPct: 79,
    widthPct: 14,
    host: "redis-shard-05",
    statement: "DEL cart:summary:884210 (ack=1)",
    tags: ["db.system:redis", "op:evict"],
  },
  {
    id: "tr-worker",
    lane: "worker",
    service: "kafka-settlement-bus",
    operation: "produce topic:payments.authorized",
    durationMs: 26.4,
    selfMs: 26.4,
    offsetPct: 83,
    widthPct: 17,
    host: "kafka-broker-03",
    statement: "PRODUCE partition=7 offset=9014822 acks=all",
    tags: ["messaging.system:kafka", "partition:7"],
  },
];

interface ServiceRow {
  service: string;
  env: EnvFilter;
  lane: DdgSpanLane;
  rps: string;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  errorPct: number;
  sloPct: string;
  burnRate: number;
}

const SERVICE_CATALOG: ReadonlyArray<ServiceRow> = [
  {
    service: "edge-api-gateway",
    env: "prod-us-east",
    lane: "http",
    rps: "18,420/s",
    p50Ms: 34.2,
    p95Ms: 118.4,
    p99Ms: 214.6,
    errorPct: 0.14,
    sloPct: "99.96%",
    burnRate: 0.5,
  },
  {
    service: "pg-orders-primary",
    env: "prod-us-east",
    lane: "db",
    rps: "6,810/s",
    p50Ms: 18.6,
    p95Ms: 68.2,
    p99Ms: 162.9,
    errorPct: 0.84,
    sloPct: "99.84%",
    burnRate: 4.8,
  },
  {
    service: "risk-scoring-rpc",
    env: "prod-us-east",
    lane: "http",
    rps: "4,950/s",
    p50Ms: 19.1,
    p95Ms: 41.3,
    p99Ms: 74.0,
    errorPct: 0.03,
    sloPct: "99.98%",
    burnRate: 0.3,
  },
  {
    service: "redis-session-cluster",
    env: "prod-eu-west",
    lane: "cache",
    rps: "42,100/s",
    p50Ms: 2.1,
    p95Ms: 7.4,
    p99Ms: 16.2,
    errorPct: 0.01,
    sloPct: "99.99%",
    burnRate: 0.2,
  },
  {
    service: "kafka-settlement-bus",
    env: "prod-eu-west",
    lane: "worker",
    rps: "9,340/s",
    p50Ms: 11.4,
    p95Ms: 28.9,
    p99Ms: 53.7,
    errorPct: 0.29,
    sloPct: "99.92%",
    burnRate: 2.1,
  },
  {
    service: "checkout-canary-svc",
    env: "staging",
    lane: "http",
    rps: "420/s",
    p50Ms: 24.0,
    p95Ms: 58.1,
    p99Ms: 92.4,
    errorPct: 0.08,
    sloPct: "99.95%",
    burnRate: 0.6,
  },
];

const WINDOW_BURN: Record<
  TimeWindow,
  {
    checkoutCurrent: string;
    checkoutBurn: number;
    checkoutBudget: number;
    dbCurrent: string;
    dbBurn: number;
    dbBudget: number;
  }
> = {
  "15m": {
    checkoutCurrent: "99.93%",
    checkoutBurn: 1.8,
    checkoutBudget: 58,
    dbCurrent: "99.78%",
    dbBurn: 6.2,
    dbBudget: 16,
  },
  "1h": {
    checkoutCurrent: "99.95%",
    checkoutBurn: 0.9,
    checkoutBudget: 74,
    dbCurrent: "99.84%",
    dbBurn: 4.8,
    dbBudget: 24,
  },
  "6h": {
    checkoutCurrent: "99.96%",
    checkoutBurn: 0.6,
    checkoutBudget: 81,
    dbCurrent: "99.90%",
    dbBurn: 2.4,
    dbBudget: 48,
  },
  "24h": {
    checkoutCurrent: "99.97%",
    checkoutBurn: 0.4,
    checkoutBudget: 88,
    dbCurrent: "99.94%",
    dbBurn: 1.1,
    dbBudget: 72,
  },
};

export default function DatadogOpsWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [env, setEnv] = React.useState<"all" | EnvFilter>("all");
  const [windowKey, setWindowKey] = React.useState<TimeWindow>("1h");
  const [laneFilter, setLaneFilter] = React.useState<"all" | DdgSpanLane>("all");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedSpanId, setSelectedSpanId] = React.useState("tr-db-lock");
  const [refreshing, setRefreshing] = React.useState(false);

  const burn = WINDOW_BURN[windowKey];
  const visibleSpans = TRACE_SPANS.filter((sp) => laneFilter === "all" || sp.lane === laneFilter);
  const selectedSpan = TRACE_SPANS.find((s) => s.id === selectedSpanId) ?? TRACE_SPANS[0];

  const filteredServices = SERVICE_CATALOG.filter((row) => {
    const envOk = env === "all" || row.env === env;
    const laneOk = laneFilter === "all" || row.lane === laneFilter;
    const q = searchTerm.trim().toLowerCase();
    const qOk = q.length === 0 || row.service.toLowerCase().includes(q) || row.env.includes(q);
    return envOk && laneOk && qOk;
  });

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 550);
  };

  const resetFilters = () => {
    setEnv("all");
    setLaneFilter("all");
    setSearchTerm("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-bg)",
        color: "var(--ddg-ink)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className="w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top APM Command Strip */}
        <header
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-3 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <HoundTraceMark envLabel={env === "all" ? "ALL ENVS" : env.toUpperCase()} />
            <div className="flex flex-wrap items-center gap-1.5">
              {(["15m", "1h", "6h", "24h"] as const).map((w) => (
                <DdgButton
                  key={w}
                  size="sm"
                  variant={windowKey === w ? "primary" : "default"}
                  leftIcon={w === windowKey ? <DdgIcon icon={Clock} size="xs" /> : undefined}
                  onClick={() => setWindowKey(w)}
                >
                  {w}
                </DdgButton>
              ))}
              <DdgButton
                size="sm"
                variant="ink"
                loading={refreshing}
                leftIcon={<DdgIcon icon={RefreshCw} size="xs" />}
                onClick={handleRefresh}
              >
                {isZh ? "刷新链路" : "Refresh"}
              </DdgButton>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-6">
              <DdgQueryInput
                id="ddg-ws-search"
                label={isZh ? "筛选服务或环境标签" : "Filter Services or Environment"}
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder={
                  isZh ? "例如 pg-orders 或 prod-us-east" : "e.g. pg-orders or prod-us-east"
                }
                leftIcon={<DdgIcon icon={Search} size="sm" />}
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5 md:col-span-6 md:justify-end">
              {(["all", "prod-us-east", "prod-eu-west", "staging"] as const).map((item) => (
                <DdgButton
                  key={item}
                  size="sm"
                  variant={env === item ? "ink" : "default"}
                  onClick={() => setEnv(item)}
                >
                  {item === "all" ? (isZh ? "全部环境" : "All Envs") : item}
                </DdgButton>
              ))}
            </div>
          </div>
        </header>

        {/* Dual SLO Error-Budget Burn-Rate Gauges */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DdgSloBurnGauge
            title={isZh ? "边缘结账网关可用性 SLO" : "Edge Checkout Gateway SLO"}
            targetPct="99.95%"
            currentPct={burn.checkoutCurrent}
            burnRate={burn.checkoutBurn}
            budgetRemainingPct={burn.checkoutBudget}
            windowLabel={`WINDOW ${windowKey.toUpperCase()}`}
          />
          <DdgSloBurnGauge
            title={
              isZh ? "订单账本数据库延迟 SLO (<100ms)" : "Orders Ledger DB Latency SLO (<100ms)"
            }
            targetPct="99.90%"
            currentPct={burn.dbCurrent}
            burnRate={burn.dbBurn}
            budgetRemainingPct={burn.dbBudget}
            windowLabel={`WINDOW ${windowKey.toUpperCase()}`}
          />
        </section>

        {/* Signature Split: Distributed Trace Flamegraph + Span Details Inspector */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="min-w-0 space-y-3 border p-4 lg:col-span-8"
          >
            <DdgSectionHeader
              kicker={isZh ? "分布式链路火焰图" : "DISTRIBUTED TRACE FLAMEGRAPH"}
              title={
                isZh
                  ? "POST /v2/checkout/authorize · 总耗时 214.6ms"
                  : "POST /v2/checkout/authorize · Total 214.6ms"
              }
              liveLabel="TRACE tr_8a41e09c"
              action={
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: "all", label: isZh ? "全部" : "All" },
                      { id: "http", label: "HTTP" },
                      { id: "db", label: "SQL" },
                      { id: "cache", label: "Cache" },
                      { id: "worker", label: "Worker" },
                    ] as const
                  ).map((ln) => (
                    <DdgButton
                      key={ln.id}
                      size="sm"
                      variant={laneFilter === ln.id ? "primary" : "default"}
                      onClick={() => setLaneFilter(ln.id)}
                    >
                      {ln.label}
                    </DdgButton>
                  ))}
                </div>
              }
            />

            {/* Millisecond Timeline Ruler */}
            <div
              style={{
                backgroundColor: "var(--ddg-surface-elevated)",
                borderColor: "var(--ddg-border)",
                color: "var(--ddg-chart-axis)",
                fontFamily: "var(--ddg-font-mono)",
                borderRadius: "var(--ddg-radius-xs)",
              }}
              className="ddg-tabular grid grid-cols-12 border px-2 py-1 text-[10.5px] font-semibold"
            >
              <span className="col-span-4">{isZh ? "服务 / 跨度" : "SERVICE / SPAN"}</span>
              <div className="col-span-8 flex items-center justify-between">
                <span>0ms</span>
                <span>50ms</span>
                <span>100ms</span>
                <span>150ms</span>
                <span>215ms</span>
              </div>
            </div>

            <div className="space-y-1.5">
              {visibleSpans.map((sp) => (
                <DdgFlamegraphBar
                  key={sp.id}
                  lane={sp.lane}
                  service={sp.service}
                  operation={sp.operation}
                  durationMs={sp.durationMs}
                  offsetPct={sp.offsetPct}
                  widthPct={sp.widthPct}
                  hasError={sp.hasError}
                  selected={sp.id === selectedSpan.id}
                  onClick={() => setSelectedSpanId(sp.id)}
                />
              ))}
            </div>
          </div>

          {/* Clickable Span Inspector Drawer */}
          <aside
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="ddg-panel-in flex min-w-0 flex-col justify-between space-y-4 border p-4 lg:col-span-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--ddg-primary-ink)" }}
                  className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] uppercase"
                >
                  <DdgIcon icon={Flame} size="xs" />
                  <span>{isZh ? "跨度详情检视器" : "SPAN INSPECTOR"}</span>
                </span>
                <DdgBadge tone={selectedSpan.hasError ? "danger" : "violet"} mono>
                  {selectedSpan.hasError ? "LOCK WAIT" : selectedSpan.lane.toUpperCase()}
                </DdgBadge>
              </div>

              <div>
                <div style={{ color: "var(--ddg-ink)" }} className="text-[15px] font-bold">
                  {selectedSpan.service}
                </div>
                <div
                  style={{ color: "var(--ddg-ink-muted)", fontFamily: "var(--ddg-font-mono)" }}
                  className="mt-0.5 text-[11.5px] break-all"
                >
                  {selectedSpan.operation}
                </div>
              </div>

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
                    className="text-[10px] font-semibold"
                  >
                    {isZh ? "总耗时" : "DURATION"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-ink)" }}
                    className="ddg-tabular text-[15px] font-bold"
                  >
                    {selectedSpan.durationMs.toFixed(1)}ms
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
                    className="text-[10px] font-semibold"
                  >
                    {isZh ? "自身执行" : "SELF TIME"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-primary-ink)" }}
                    className="ddg-tabular text-[15px] font-bold"
                  >
                    {selectedSpan.selfMs.toFixed(1)}ms
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div
                  style={{ color: "var(--ddg-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  {isZh ? "执行载荷 / SQL 诊断" : "PAYLOAD / SQL STATEMENT"}
                </div>
                <pre
                  style={{
                    backgroundColor: "var(--ddg-surface-inset)",
                    borderColor: "var(--ddg-border)",
                    color: "var(--ddg-ink)",
                    fontFamily: "var(--ddg-font-mono)",
                    borderRadius: "var(--ddg-radius-xs)",
                  }}
                  className="overflow-x-auto border p-2.5 text-[11px] leading-[1.55] break-words whitespace-pre-wrap"
                >
                  {selectedSpan.statement}
                </pre>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <DdgBadge tone="neutral" mono>
                  host:{selectedSpan.host}
                </DdgBadge>
                {selectedSpan.tags.map((tag) => (
                  <DdgBadge key={tag} tone="violet" mono>
                    {tag}
                  </DdgBadge>
                ))}
              </div>
            </div>

            <div
              style={{ borderTopColor: "var(--ddg-border)", color: "var(--ddg-ink-muted)" }}
              className="flex items-center justify-between border-t pt-3 text-[11px]"
            >
              <span className="flex items-center gap-1.5">
                <DdgIcon icon={Server} size="xs" />
                {selectedSpan.host}
              </span>
              <span className="flex items-center gap-1 font-mono">
                <DdgIcon icon={Database} size="xs" />
                {Math.round((selectedSpan.durationMs / 214.6) * 100)}% OF TRACE
              </span>
            </div>
          </aside>
        </section>

        {/* Service Dependency Latency & Burn-Rate Table (overflow-x-auto) */}
        <section
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-3 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <DdgIcon icon={Activity} size="sm" />
              <h3
                style={{ fontFamily: "var(--ddg-font-display)" }}
                className="text-[15px] font-bold"
              >
                {isZh ? "生产服务延迟与 SLO 燃烧清单" : "Service Latency & SLO Burn Ledger"}
              </h3>
              <DdgBadge tone="neutral" mono>
                {filteredServices.length}
              </DdgBadge>
            </div>
            {(env !== "all" || laneFilter !== "all" || searchTerm.trim().length > 0) && (
              <DdgButton
                size="sm"
                variant="ghost"
                leftIcon={<DdgIcon icon={Filter} size="xs" />}
                onClick={resetFilters}
              >
                {isZh ? "重置筛选" : "Reset Filters"}
              </DdgButton>
            )}
          </div>

          {filteredServices.length === 0 ? (
            <DdgAlert
              tone="warn"
              title={isZh ? "当前筛选条件下无匹配服务" : "No Services Match Active Filters"}
              action={
                <DdgButton size="sm" variant="primary" onClick={resetFilters}>
                  {isZh ? "清除全部条件" : "Clear Filters"}
                </DdgButton>
              }
            >
              {isZh
                ? "请清空搜索关键词或恢复全部环境分面以查看完整 APM 拓扑。"
                : "Clear search terms or restore all environment facets to inspect the full APM catalog."}
            </DdgAlert>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[12.5px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--ddg-surface-elevated)",
                      borderBottomColor: "var(--ddg-border)",
                      color: "var(--ddg-ink-muted)",
                    }}
                    className="border-b text-[11px] font-bold tracking-[0.05em] uppercase"
                  >
                    <th className="px-3 py-2">{isZh ? "服务名称" : "Service"}</th>
                    <th className="px-3 py-2">{isZh ? "环境" : "Env"}</th>
                    <th className="px-3 py-2 text-right">{isZh ? "吞吐" : "RPS"}</th>
                    <th className="px-3 py-2 text-right">p50</th>
                    <th className="px-3 py-2 text-right">p95</th>
                    <th className="px-3 py-2 text-right">p99</th>
                    <th className="px-3 py-2 text-right">{isZh ? "错误率" : "Error %"}</th>
                    <th className="px-3 py-2 text-right">{isZh ? "燃烧率" : "Burn"}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredServices.map((row) => (
                    <tr
                      key={row.service}
                      style={{ borderBottomColor: "var(--ddg-border)" }}
                      className="border-b last:border-b-0"
                    >
                      <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ddg-ink)" }}>
                        <span style={{ fontFamily: "var(--ddg-font-mono)" }}>{row.service}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        <DdgBadge tone="neutral" mono>
                          {row.env}
                        </DdgBadge>
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ddg-font-mono)",
                          color: "var(--ddg-ink-secondary)",
                        }}
                        className="ddg-tabular px-3 py-2.5 text-right"
                      >
                        {row.rps}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ddg-font-mono)",
                          color: "var(--ddg-ink-secondary)",
                        }}
                        className="ddg-tabular px-3 py-2.5 text-right"
                      >
                        {row.p50Ms.toFixed(1)}ms
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ddg-font-mono)",
                          color: "var(--ddg-ink-secondary)",
                        }}
                        className="ddg-tabular px-3 py-2.5 text-right"
                      >
                        {row.p95Ms.toFixed(1)}ms
                      </td>
                      <td
                        style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-ink)" }}
                        className="ddg-tabular px-3 py-2.5 text-right font-bold"
                      >
                        {row.p99Ms.toFixed(1)}ms
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ddg-font-mono)",
                          color:
                            row.errorPct >= 0.5 ? "var(--ddg-danger-ink)" : "var(--ddg-ok-ink)",
                        }}
                        className="ddg-tabular px-3 py-2.5 text-right font-semibold"
                      >
                        {row.errorPct.toFixed(2)}%
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <DdgBadge
                          tone={row.burnRate >= 4 ? "danger" : row.burnRate >= 1.5 ? "warn" : "ok"}
                          mono
                        >
                          {row.burnRate.toFixed(1)}x
                        </DdgBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
