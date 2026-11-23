import { BellRing, Filter, RotateCcw, Search, Server } from "lucide-react";
import * as React from "react";
import {
  GfnBadge,
  GfnButton,
  GfnIcon,
  GfnPanel,
  GfnThresholdGauge,
  GfnTimeSeriesSvg,
  type GfnTimeSeriesSeries,
  SignalBoardMark,
} from "../primitives";

type AlertState = "all" | "firing" | "pending" | "normal";
type ClusterName = "all" | "prod-eu-1" | "prod-us-east" | "prod-ap-1";

interface AlertRuleRow {
  id: string;
  rule: string;
  service: string;
  cluster: Exclude<ClusterName, "all">;
  state: Exclude<AlertState, "all">;
  expr: string;
  value: string;
  forDuration: string;
}

const ALERT_RULES: AlertRuleRow[] = [
  {
    id: "al-1",
    rule: "Checkout5xxBurnHigh",
    service: "checkout-api",
    cluster: "prod-eu-1",
    state: "firing",
    expr: 'rate(http_requests_total{status=~"5.."}[5m]) > 0.03',
    value: "4.62%",
    forDuration: "11m 20s",
  },
  {
    id: "al-2",
    rule: "IngressP99LatencySpike",
    service: "edge-gateway",
    cluster: "prod-eu-1",
    state: "firing",
    expr: "histogram_quantile(0.99, rate(ingress_latency_bucket[5m])) > 0.25",
    value: "312 ms",
    forDuration: "6m 45s",
  },
  {
    id: "al-3",
    rule: "RedisEvictionPressure",
    service: "redis-mesh",
    cluster: "prod-us-east",
    state: "pending",
    expr: "increase(redis_evicted_keys_total[10m]) > 500",
    value: "640 keys",
    forDuration: "2m 10s",
  },
  {
    id: "al-4",
    rule: "KafkaConsumerLagWarn",
    service: "billing-worker",
    cluster: "prod-ap-1",
    state: "pending",
    expr: "sum(kafka_consumergroup_lag) > 15000",
    value: "18,420",
    forDuration: "3m 05s",
  },
  {
    id: "al-5",
    rule: "AuthTokenSignLatency",
    service: "auth-signer",
    cluster: "prod-us-east",
    state: "normal",
    expr: "histogram_quantile(0.95, rate(jwt_sign_seconds_bucket[5m])) > 0.08",
    value: "18 ms",
    forDuration: "0s",
  },
  {
    id: "al-6",
    rule: "PostgresReplicaLag",
    service: "ledger-db",
    cluster: "prod-ap-1",
    state: "normal",
    expr: "pg_replication_lag_seconds > 5",
    value: "0.4 s",
    forDuration: "0s",
  },
];

const CLUSTER_SERIES: Record<ClusterName, GfnTimeSeriesSeries[]> = {
  all: [
    {
      id: "eu",
      label: "prod-eu-1",
      colorVar: "--gfn-crimson",
      values: [48, 52, 64, 86, 82, 74, 78, 81],
      unit: "%",
    },
    {
      id: "us",
      label: "prod-us-east",
      colorVar: "--gfn-sky",
      values: [39, 41, 43, 47, 51, 49, 46, 48],
      unit: "%",
    },
    {
      id: "ap",
      label: "prod-ap-1",
      colorVar: "--gfn-emerald",
      values: [28, 30, 32, 35, 34, 31, 33, 32],
      unit: "%",
    },
  ],
  "prod-eu-1": [
    {
      id: "eu",
      label: "prod-eu-1 CPU",
      colorVar: "--gfn-crimson",
      values: [48, 52, 64, 86, 82, 74, 78, 81],
      unit: "%",
    },
    {
      id: "eu-mem",
      label: "prod-eu-1 Mem",
      colorVar: "--gfn-flame",
      values: [61, 63, 66, 72, 74, 71, 70, 73],
      unit: "%",
    },
  ],
  "prod-us-east": [
    {
      id: "us",
      label: "prod-us-east CPU",
      colorVar: "--gfn-sky",
      values: [39, 41, 43, 47, 51, 49, 46, 48],
      unit: "%",
    },
    {
      id: "us-mem",
      label: "prod-us-east Mem",
      colorVar: "--gfn-emerald",
      values: [52, 53, 55, 56, 58, 57, 56, 55],
      unit: "%",
    },
  ],
  "prod-ap-1": [
    {
      id: "ap",
      label: "prod-ap-1 CPU",
      colorVar: "--gfn-emerald",
      values: [28, 30, 32, 35, 34, 31, 33, 32],
      unit: "%",
    },
    {
      id: "ap-mem",
      label: "prod-ap-1 Mem",
      colorVar: "--gfn-sky",
      values: [44, 45, 47, 48, 49, 46, 45, 46],
      unit: "%",
    },
  ],
};

const WORKSPACE_TS = ["14:00", "14:05", "14:10", "14:15", "14:20", "14:25", "14:30", "14:35"];

export default function GrafanaWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cluster, setCluster] = React.useState<ClusterName>("all");
  const [stateFilter, setStateFilter] = React.useState<AlertState>("all");
  const [search, setSearch] = React.useState("");

  const q = search.trim().toLowerCase();
  const filteredRules = ALERT_RULES.filter((row) => {
    if (cluster !== "all" && row.cluster !== cluster) return false;
    if (stateFilter !== "all" && row.state !== stateFilter) return false;
    if (!q) return true;
    return `${row.rule} ${row.service} ${row.cluster} ${row.expr}`.toLowerCase().includes(q);
  });

  const resetFilters = () => {
    setCluster("all");
    setStateFilter("all");
    setSearch("");
  };

  const avgCpu =
    cluster === "prod-eu-1"
      ? 81
      : cluster === "prod-us-east"
        ? 48
        : cluster === "prod-ap-1"
          ? 32
          : 68;

  return (
    <div
      style={{
        backgroundColor: "var(--gfn-bg-canvas)",
        color: "var(--gfn-ink)",
        fontFamily: "var(--gfn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Dashboard Breadcrumb + Template Variable Bar */}
        <header
          style={{
            backgroundColor: "var(--gfn-bg-panel)",
            borderColor: "var(--gfn-border)",
            borderRadius: "var(--gfn-radius-md)",
          }}
          className="space-y-3 border p-3.5"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-2">
              <SignalBoardMark className="h-5 w-5" />
              <span style={{ color: "var(--gfn-ink-muted)" }} className="text-xs">
                {isZh ? "运维大盘 /" : "Dashboards /"}
              </span>
              <h1 className="truncate text-sm font-bold">
                {isZh ? "Kubernetes 多集群实时遥测" : "Kubernetes Multi-Cluster Telemetry"}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <GfnBadge tone="crimson" dot pulse>
                2 {isZh ? "告警中" : "Firing"}
              </GfnBadge>
              <GfnBadge tone="amber" dot>
                2 {isZh ? "待触发" : "Pending"}
              </GfnBadge>
              <GfnBadge tone="emerald" dot>
                2 {isZh ? "正常" : "Normal"}
              </GfnBadge>
            </div>
          </div>

          {/* Grafana-style Template Variable & Filter Strip */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1">
                <span
                  style={{
                    backgroundColor: "var(--gfn-bg-subtle)",
                    borderColor: "var(--gfn-border)",
                    color: "var(--gfn-flame-ink)",
                    fontFamily: "var(--gfn-font-mono)",
                    borderRadius: "var(--gfn-radius-xs)",
                  }}
                  className="border px-2 py-1 text-[11px] font-semibold"
                >
                  $cluster
                </span>
                {(["all", "prod-eu-1", "prod-us-east", "prod-ap-1"] as ClusterName[]).map((c) => {
                  const active = c === cluster;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCluster(c)}
                      style={{
                        backgroundColor: active ? "var(--gfn-sky-soft)" : "var(--gfn-bg-code)",
                        borderColor: active ? "var(--gfn-sky)" : "var(--gfn-border)",
                        color: active ? "var(--gfn-sky-ink)" : "var(--gfn-ink-secondary)",
                        borderRadius: "var(--gfn-radius-sm)",
                        fontFamily: "var(--gfn-font-mono)",
                      }}
                      className="gfn-btn-motion gfn-focus-ring cursor-pointer border px-2 py-1 text-[11px] font-semibold"
                    >
                      {c === "all" ? (isZh ? "全部集群" : "All") : c}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1 sm:w-56">
                <span
                  style={{ color: "var(--gfn-ink-muted)" }}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                >
                  <GfnIcon icon={Search} size="xs" />
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isZh ? "搜索告警规则或服务..." : "Filter rules or service..."}
                  aria-label={isZh ? "搜索告警规则" : "Filter alert rules"}
                  style={{
                    backgroundColor: "var(--gfn-bg-code)",
                    borderColor: "var(--gfn-border-strong)",
                    borderRadius: "var(--gfn-radius-sm)",
                    color: "var(--gfn-ink)",
                  }}
                  className="gfn-input-shell w-full border py-1 pr-2.5 pl-7 text-xs outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {(["all", "firing", "pending", "normal"] as AlertState[]).map((st) => {
                  const active = st === stateFilter;
                  const labelMap: Record<AlertState, string> = {
                    all: isZh ? "全部" : "All",
                    firing: isZh ? "告警中" : "Firing",
                    pending: isZh ? "待触发" : "Pending",
                    normal: isZh ? "正常" : "Normal",
                  };
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStateFilter(st)}
                      style={{
                        backgroundColor: active ? "var(--gfn-flame-soft)" : "var(--gfn-bg-code)",
                        borderColor: active ? "var(--gfn-flame)" : "var(--gfn-border)",
                        color: active ? "var(--gfn-flame-ink)" : "var(--gfn-ink-secondary)",
                        borderRadius: "var(--gfn-radius-sm)",
                      }}
                      className="gfn-btn-motion gfn-focus-ring cursor-pointer border px-2 py-1 text-[11px] font-semibold"
                    >
                      {labelMap[st]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Top Telemetry Grid: Multi-Series Time-Series + Threshold Gauge */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GfnPanel
            title={isZh ? "节点 CPU 与内存饱和趋势" : "Node CPU & Memory Saturation"}
            subtitle={`cluster="${cluster}"`}
            className="lg:col-span-8"
          >
            <GfnTimeSeriesSvg
              series={CLUSTER_SERIES[cluster]}
              timestamps={WORKSPACE_TS}
              maxY={100}
              unit="%"
              thresholdY={80}
              thresholdLabel="Alert 80%"
              height={158}
            />
          </GfnPanel>

          <GfnPanel
            title={isZh ? "当前选区峰值水位" : "Selected Scope Peak Load"}
            badge={<GfnBadge tone="sky">{cluster}</GfnBadge>}
            className="lg:col-span-4"
            bodyClassName="flex flex-col items-center justify-center p-4"
          >
            <GfnThresholdGauge
              value={avgCpu}
              warnAt={65}
              critAt={80}
              unit="%"
              label={isZh ? "容器组 CPU 利用率" : "Pod CPU Utilization"}
              sublabel={isZh ? "聚合窗口: 5m rate" : "Aggregation: 5m rate"}
            />
          </GfnPanel>
        </div>

        {/* Dense Alert Rules Table with Empty-State Recovery */}
        <GfnPanel
          title={isZh ? "告警评估规则列表" : "Unified Alerting Rules"}
          badge={
            <GfnBadge tone="neutral">
              {filteredRules.length} / {ALERT_RULES.length}
            </GfnBadge>
          }
          actions={
            cluster !== "all" || stateFilter !== "all" || search.trim() !== "" ? (
              <GfnButton variant="ghost" size="sm" onClick={resetFilters}>
                <GfnIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置筛选" : "Reset filters"}</span>
              </GfnButton>
            ) : null
          }
          bodyClassName="p-0"
        >
          {filteredRules.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
              <span
                style={{
                  backgroundColor: "var(--gfn-bg-subtle)",
                  color: "var(--gfn-flame-ink)",
                  borderRadius: "var(--gfn-radius-md)",
                }}
                className="inline-flex h-10 w-10 items-center justify-center"
              >
                <GfnIcon icon={Filter} size="lg" />
              </span>
              <div className="max-w-sm space-y-1">
                <h3 className="text-sm font-bold">
                  {isZh
                    ? "没有匹配的告警规则或监控面板"
                    : "No alert rules match your active filters"}
                </h3>
                <p style={{ color: "var(--gfn-ink-muted)" }} className="text-xs leading-relaxed">
                  {isZh
                    ? `当前条件（cluster="${cluster}"，状态="${stateFilter}"${q ? `，关键词="${q}"` : ""}）返回 0 条结果。一键恢复默认大盘视图。`
                    : `Filters (cluster="${cluster}", state="${stateFilter}"${q ? `, query="${q}"` : ""}) returned 0 rows. Reset filters to restore the full NOC board.`}
                </p>
              </div>
              <GfnButton variant="flame" size="sm" onClick={resetFilters}>
                <GfnIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清除所有筛选条件" : "Reset all filters"}</span>
              </GfnButton>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--gfn-bg-subtle)",
                      borderColor: "var(--gfn-border)",
                      color: "var(--gfn-ink-secondary)",
                    }}
                    className="border-b text-[11px] font-semibold"
                  >
                    <th className="px-3.5 py-2">{isZh ? "状态" : "State"}</th>
                    <th className="px-3.5 py-2">{isZh ? "规则名称 / 服务" : "Rule / Service"}</th>
                    <th className="px-3.5 py-2">{isZh ? "集群" : "Cluster"}</th>
                    <th className="px-3.5 py-2">PromQL</th>
                    <th className="px-3.5 py-2 text-right">{isZh ? "当前值" : "Value"}</th>
                    <th className="px-3.5 py-2 text-right">{isZh ? "持续时长" : "Duration"}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRules.map((row) => {
                    const tone =
                      row.state === "firing"
                        ? "crimson"
                        : row.state === "pending"
                          ? "amber"
                          : "emerald";
                    return (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--gfn-border)" }}
                        className="border-b last:border-b-0 hover:bg-[var(--gfn-bg-panel-hover)]"
                      >
                        <td className="px-3.5 py-2.5">
                          <GfnBadge tone={tone} dot pulse={row.state === "firing"}>
                            {row.state.toUpperCase()}
                          </GfnBadge>
                        </td>
                        <td className="px-3.5 py-2.5">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <GfnIcon icon={row.state === "firing" ? BellRing : Server} size="xs" />
                            <span>{row.rule}</span>
                          </div>
                          <div
                            style={{
                              color: "var(--gfn-ink-muted)",
                              fontFamily: "var(--gfn-font-mono)",
                            }}
                            className="text-[10px]"
                          >
                            {row.service}
                          </div>
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--gfn-font-mono)",
                            color: "var(--gfn-sky-ink)",
                          }}
                          className="px-3.5 py-2.5 text-[11px]"
                        >
                          {row.cluster}
                        </td>
                        <td className="max-w-[240px] px-3.5 py-2.5">
                          <code
                            style={{
                              backgroundColor: "var(--gfn-bg-code)",
                              borderColor: "var(--gfn-border)",
                              color: "var(--gfn-ink-secondary)",
                              fontFamily: "var(--gfn-font-mono)",
                              borderRadius: "var(--gfn-radius-xs)",
                            }}
                            className="block truncate border px-1.5 py-0.5 text-[10px]"
                          >
                            {row.expr}
                          </code>
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--gfn-font-mono)",
                            color:
                              row.state === "firing"
                                ? "var(--gfn-crimson-ink)"
                                : row.state === "pending"
                                  ? "var(--gfn-amber-ink)"
                                  : "var(--gfn-emerald-ink)",
                          }}
                          className="gfn-tabular px-3.5 py-2.5 text-right font-semibold"
                        >
                          {row.value}
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--gfn-font-mono)",
                            color: "var(--gfn-ink-muted)",
                          }}
                          className="gfn-tabular px-3.5 py-2.5 text-right text-[11px]"
                        >
                          {row.forDuration}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </GfnPanel>
      </div>
    </div>
  );
}
