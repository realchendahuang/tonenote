import { Database, RotateCcw, Search, Server } from "lucide-react";
import * as React from "react";
import {
  EuiBadge,
  EuiButton,
  EuiIcon,
  EuiPanel,
  EuiTextField,
  MetricPulseMark,
} from "../primitives";

type HealthState = "all" | "healthy" | "degraded" | "critical";

interface ServiceIndexRow {
  id: string;
  service: string;
  indexName: string;
  status: Exclude<HealthState, "all">;
  rpm: number;
  p95Ms: number;
  errorPct: number;
  shards: string;
  region: string;
}

const SERVICES: ServiceIndexRow[] = [
  {
    id: "svc-1",
    service: "checkout-api",
    indexName: "logs-checkout-2026.11",
    status: "critical",
    rpm: 14280,
    p95Ms: 842,
    errorPct: 4.82,
    shards: "6p / 1r",
    region: "eu-central-1",
  },
  {
    id: "svc-2",
    service: "payment-ledger",
    indexName: "logs-payments-2026.11",
    status: "degraded",
    rpm: 8940,
    p95Ms: 394,
    errorPct: 1.15,
    shards: "4p / 1r",
    region: "eu-central-1",
  },
  {
    id: "svc-3",
    service: "inventory-sync",
    indexName: "logs-inventory-2026.11",
    status: "healthy",
    rpm: 11520,
    p95Ms: 68,
    errorPct: 0.04,
    shards: "4p / 1r",
    region: "us-east-1",
  },
  {
    id: "svc-4",
    service: "auth-gateway",
    indexName: "logs-auth-2026.11",
    status: "healthy",
    rpm: 21400,
    p95Ms: 42,
    errorPct: 0.02,
    shards: "8p / 2r",
    region: "global-edge",
  },
  {
    id: "svc-5",
    service: "search-ranker",
    indexName: "logs-ranker-2026.11",
    status: "degraded",
    rpm: 6180,
    p95Ms: 288,
    errorPct: 0.74,
    shards: "6p / 1r",
    region: "ap-northeast-1",
  },
];

export default function EuiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [statusFilter, setStatusFilter] = React.useState<HealthState>("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const rows = SERVICES.filter((row) => {
    if (statusFilter !== "all" && row.status !== statusFilter) return false;
    if (!q) return true;
    return `${row.service} ${row.indexName} ${row.region}`.toLowerCase().includes(q);
  });

  const resetFilters = () => {
    setStatusFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Header */}
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <MetricPulseMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.08em]"
              >
                {isZh ? "APM 服务与索引管理" : "APM SERVICES & INDICES"}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-[-0.02em]">
              {isZh ? "微服务健康度与索引分片监控" : "Service Health & Shard Telemetry"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <EuiButton
              variant="secondary"
              size="sm"
              onClick={() => setQuery("service:nonexistent-node")}
            >
              <span>{isZh ? "测试空状态" : "Test Empty State"}</span>
            </EuiButton>
          </div>
        </header>

        {/* Summary KPI Strip */}
        <div className="eui-tabular grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: isZh ? "活跃服务" : "Active Services", value: "5", badge: "blue" as const },
            { label: isZh ? "严重告警" : "Critical", value: "1", badge: "pink" as const },
            { label: isZh ? "性能降级" : "Degraded", value: "2", badge: "amber" as const },
            {
              label: isZh ? "健康分片" : "Healthy Shards",
              value: "28 / 28",
              badge: "mint" as const,
            },
          ].map((item) => (
            <EuiPanel key={item.label} className="flex items-center justify-between gap-2 p-3.5">
              <div>
                <div style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
                  {item.label}
                </div>
                <div
                  style={{ fontFamily: "var(--eui-font-mono)" }}
                  className="mt-0.5 text-lg font-bold"
                >
                  {item.value}
                </div>
              </div>
              <EuiBadge tone={item.badge} dot>
                {item.badge.toUpperCase()}
              </EuiBadge>
            </EuiPanel>
          ))}
        </div>

        {/* Filter Toolbar */}
        <EuiPanel className="p-3.5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部 (5)" : "All (5)" },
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
                      backgroundColor: active ? "var(--eui-blue)" : "var(--eui-bg-subtle)",
                      color: active ? "var(--eui-ink-on-blue)" : "var(--eui-ink-secondary)",
                      borderRadius: "var(--eui-radius-xs)",
                    }}
                    className="eui-btn-motion eui-focus-ring cursor-pointer px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full min-w-0 md:w-72">
              <EuiTextField
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                mono
                placeholder={isZh ? "过滤服务名、索引或区域…" : "Filter service, index, or region…"}
                aria-label={isZh ? "搜索服务或索引" : "Filter services or indices"}
                leading={
                  <EuiIcon icon={Search} size="xs" className="text-[var(--eui-ink-muted)]" />
                }
              />
            </div>
          </div>
        </EuiPanel>

        {/* Data Table or Empty-State Recovery */}
        {rows.length === 0 ? (
          <EuiPanel className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
            <div
              style={{
                backgroundColor: "var(--eui-bg-subtle)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-md)",
              }}
              className="flex h-10 w-10 items-center justify-center"
            >
              <EuiIcon icon={Database} size="lg" className="text-[var(--eui-ink-muted)]" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-bold">
                {isZh ? "未匹配到任何服务或日志索引" : "No matching services or log indices"}
              </h2>
              <p style={{ color: "var(--eui-ink-secondary)" }} className="max-w-md text-xs">
                {isZh
                  ? `条件 “${query}” 在当前健康度筛选下返回 0 条结果。点击下方按钮重置筛选以恢复完整集群视图。`
                  : `Query "${query}" returned 0 matches for this health filter. Reset filters to restore the full cluster inventory.`}
              </p>
            </div>
            <EuiButton variant="primary" size="sm" onClick={resetFilters}>
              <EuiIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
            </EuiButton>
          </EuiPanel>
        ) : (
          <EuiPanel className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="eui-tabular w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--eui-bg-subtle)",
                      borderBottom: "1px solid var(--eui-border)",
                      color: "var(--eui-ink-secondary)",
                    }}
                  >
                    <th className="px-4 py-2.5 font-semibold">{isZh ? "服务名" : "Service"}</th>
                    <th className="px-4 py-2.5 font-semibold">{isZh ? "健康状态" : "Status"}</th>
                    <th className="px-4 py-2.5 font-semibold">{isZh ? "索引模式" : "Index"}</th>
                    <th className="px-4 py-2.5 text-right font-semibold">RPM</th>
                    <th className="px-4 py-2.5 text-right font-semibold">P95</th>
                    <th className="px-4 py-2.5 text-right font-semibold">
                      {isZh ? "错误率" : "Error %"}
                    </th>
                    <th className="px-4 py-2.5 text-right font-semibold">
                      {isZh ? "分片" : "Shards"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const badgeTone =
                      r.status === "critical" ? "pink" : r.status === "degraded" ? "amber" : "mint";
                    return (
                      <tr
                        key={r.id}
                        style={{ borderBottom: "1px solid var(--eui-border)" }}
                        className="transition-colors hover:bg-[var(--eui-bg-hover)]"
                      >
                        <td className="px-4 py-3 font-semibold">
                          <div className="flex items-center gap-2">
                            <EuiIcon icon={Server} size="xs" className="text-[var(--eui-blue)]" />
                            <span style={{ fontFamily: "var(--eui-font-mono)" }}>{r.service}</span>
                          </div>
                          <div
                            style={{ color: "var(--eui-ink-muted)" }}
                            className="mt-0.5 text-[10px] font-normal"
                          >
                            {r.region}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <EuiBadge tone={badgeTone} dot>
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
                          </EuiBadge>
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--eui-font-mono)",
                            color: "var(--eui-ink-secondary)",
                          }}
                          className="px-4 py-3 text-[11px]"
                        >
                          {r.indexName}
                        </td>
                        <td
                          style={{ fontFamily: "var(--eui-font-mono)" }}
                          className="px-4 py-3 text-right font-medium"
                        >
                          {r.rpm.toLocaleString()}
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--eui-font-mono)",
                            color: r.p95Ms > 500 ? "var(--eui-pink-ink)" : "var(--eui-ink)",
                          }}
                          className="px-4 py-3 text-right font-semibold"
                        >
                          {r.p95Ms} ms
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--eui-font-mono)",
                            color: r.errorPct > 1 ? "var(--eui-pink-ink)" : "var(--eui-mint-ink)",
                          }}
                          className="px-4 py-3 text-right font-semibold"
                        >
                          {r.errorPct.toFixed(2)}%
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--eui-font-mono)",
                            color: "var(--eui-ink-muted)",
                          }}
                          className="px-4 py-3 text-right"
                        >
                          {r.shards}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </EuiPanel>
        )}
      </div>
    </div>
  );
}
