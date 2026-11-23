import { ArrowUpDown, Check, Cpu, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";
import { NaiveButton, NaiveCard, NaiveTag, type NaiveTone, QingLianMark } from "../primitives";

type NodeStatus = "healthy" | "canary" | "throttled" | "offline";
type TableDensity = "compact" | "medium" | "large";

interface ClusterNodeRow {
  id: string;
  cluster: { zh: string; en: string };
  region: string;
  gpuModel: string;
  utilPct: number;
  p99Ms: number;
  qps: string;
  status: NodeStatus;
}

const INITIAL_NODES: ClusterNodeRow[] = [
  {
    id: "sh-east-04",
    cluster: { zh: "上海华东主推理池", en: "Shanghai Primary Pool" },
    region: "cn-shanghai",
    gpuModel: "8× H100",
    utilPct: 84,
    p99Ms: 16.8,
    qps: "48,200",
    status: "healthy",
  },
  {
    id: "tyo-core-02",
    cluster: { zh: "东京实时对话节点", en: "Tokyo Realtime Node" },
    region: "ap-tokyo",
    gpuModel: "8× A100",
    utilPct: 72,
    p99Ms: 19.2,
    qps: "36,410",
    status: "canary",
  },
  {
    id: "sg-edge-09",
    cluster: { zh: "新加坡跨境合规池", en: "Singapore Edge Pool" },
    region: "ap-singapore",
    gpuModel: "4× L40S",
    utilPct: 91,
    p99Ms: 27.4,
    qps: "24,850",
    status: "throttled",
  },
  {
    id: "sz-bay-11",
    cluster: { zh: "深圳向量检索引擎", en: "Shenzhen Vector Engine" },
    region: "cn-shenzhen",
    gpuModel: "8× H100",
    utilPct: 67,
    p99Ms: 14.5,
    qps: "52,190",
    status: "healthy",
  },
  {
    id: "hk-fin-03",
    cluster: { zh: "香港金融结算专网", en: "HK Finance Dedicated" },
    region: "ap-hongkong",
    gpuModel: "4× A100",
    utilPct: 0,
    p99Ms: 0,
    qps: "0",
    status: "offline",
  },
];

export default function NaiveWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<ClusterNodeRow[]>(INITIAL_NODES);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | NodeStatus>("all");
  const [density, setDensity] = React.useState<TableDensity>("medium");
  const [sortDesc, setSortDesc] = React.useState(true);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["sh-east-04"]);
  const [inspectId, setInspectId] = React.useState<string | null>("sh-east-04");

  const filtered = rows
    .filter((r) => {
      const matchStatus = statusFilter === "all" || r.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q) ||
        r.cluster.zh.toLowerCase().includes(q) ||
        r.cluster.en.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    })
    .sort((a, b) => (sortDesc ? b.utilPct - a.utilPct : a.utilPct - b.utilPct));

  const padClass =
    density === "compact"
      ? "py-1.5 text-xs"
      : density === "medium"
        ? "py-2.5 text-xs"
        : "py-3.5 text-sm";

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const promoteSelected = () => {
    setRows((prev) =>
      prev.map((row) =>
        selectedIds.includes(row.id)
          ? {
              ...row,
              status: "healthy",
              utilPct: row.utilPct === 0 ? 54 : row.utilPct,
              p99Ms: row.p99Ms === 0 ? 17.6 : row.p99Ms,
            }
          : row
      )
    );
  };

  const statusMeta = (status: NodeStatus): { label: string; tone: NaiveTone } => {
    if (status === "healthy") return { label: isZh ? "健康" : "Healthy", tone: "success" };
    if (status === "canary") return { label: isZh ? "灰度" : "Canary", tone: "info" };
    if (status === "throttled") return { label: isZh ? "限流" : "Throttled", tone: "warning" };
    return { label: isZh ? "维护中" : "Offline", tone: "error" };
  };

  const inspected = rows.find((r) => r.id === inspectId) ?? null;

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--nve-bg-surface)",
          borderColor: "var(--nve-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QingLianMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-semibold">
                {isZh ? "高密度算力集群 NDataTable 工作台" : "High-Density Cluster Data Table"}
              </h1>
              <p className="text-[11px] text-[var(--nve-ink-muted)]">
                {isZh
                  ? "三档行密度 · GPU 利用率排序 · 1px 细丝表格与节点遥测抽屉"
                  : "Three-tier density · sortable utilization · 1px hairline table & telemetry drawer"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[var(--nve-ink-muted)]">
              <SlidersHorizontal size={12} />
              <span>{isZh ? "行高：" : "Size:"}</span>
            </span>
            {(["compact", "medium", "large"] as TableDensity[]).map((mode) => (
              <NaiveButton
                key={mode}
                size="sm"
                variant={density === mode ? "secondary" : "tertiary"}
                onClick={() => setDensity(mode)}
              >
                <span className="capitalize">{mode}</span>
              </NaiveButton>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary NDataTable Container */}
          <NaiveCard
            className={`space-y-4 p-4 sm:p-5 ${inspected ? "lg:col-span-8" : "lg:col-span-12"}`}
          >
            {/* Filter & Batch Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="relative min-w-[200px] flex-1">
                <Search
                  size={14}
                  style={{ color: "var(--nve-ink-muted)" }}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "检索节点 ID、可用区或集群名..." : "Search node ID, region, or pool..."
                  }
                  aria-label={isZh ? "检索集群节点" : "Search cluster nodes"}
                  style={{
                    backgroundColor: "var(--nve-bg-surface)",
                    borderColor: "var(--nve-border)",
                    color: "var(--nve-ink)",
                    borderRadius: "var(--nve-radius-sm)",
                  }}
                  className="nve-ctrl nve-focus h-8 w-full border pr-3 pl-8 text-xs hover:border-[var(--nve-border-focus)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "healthy", "canary", "throttled", "offline"] as const).map((st) => (
                  <NaiveButton
                    key={st}
                    size="sm"
                    variant={statusFilter === st ? "secondary" : "quaternary"}
                    onClick={() => setStatusFilter(st)}
                  >
                    <span className="capitalize">{st === "all" && isZh ? "全部" : st}</span>
                  </NaiveButton>
                ))}
              </div>
            </div>

            {selectedIds.length > 0 ? (
              <div
                style={{
                  backgroundColor: "var(--nve-primary-soft)",
                  borderColor: "var(--nve-primary-border)",
                  borderRadius: "var(--nve-radius-sm)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs"
              >
                <span className="nve-tabular font-medium text-[var(--nve-primary-ink-soft)]">
                  {isZh
                    ? `已勾选 ${selectedIds.length} 个计算节点`
                    : `${selectedIds.length} compute node(s) selected`}
                </span>
                <div className="flex items-center gap-2">
                  <NaiveButton variant="primary" size="sm" onClick={promoteSelected}>
                    {isZh ? "批量切入健康池" : "Mark Healthy"}
                  </NaiveButton>
                  <NaiveButton variant="quaternary" size="sm" onClick={() => setSelectedIds([])}>
                    {isZh ? "取消" : "Clear"}
                  </NaiveButton>
                </div>
              </div>
            ) : null}

            {/* Hairline NDataTable */}
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--nve-bg-subtle)",
                  borderColor: "var(--nve-border)",
                  borderRadius: "var(--nve-radius-sm)",
                }}
                className="flex flex-col items-center justify-center gap-2.5 border border-dashed px-4 py-10 text-center"
              >
                <p className="text-xs text-[var(--nve-ink-secondary)]">
                  {isZh
                    ? "当前筛选条件下未命中任何计算节点。"
                    : "No cluster nodes matched the active filters."}
                </p>
                <NaiveButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setStatusFilter("all");
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{isZh ? "一键重置筛选" : "Reset Filters"}</span>
                </NaiveButton>
              </div>
            ) : (
              <div
                style={{
                  borderColor: "var(--nve-border)",
                  borderRadius: "var(--nve-radius-sm)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--nve-bg-table-head)",
                        borderColor: "var(--nve-border)",
                        color: "var(--nve-ink-muted)",
                      }}
                      className="border-b text-xs font-medium"
                    >
                      <th className="w-9 px-3 py-2.5">{isZh ? "选" : "Sel"}</th>
                      <th className="px-3 py-2.5">{isZh ? "节点 / 集群" : "Node / Pool"}</th>
                      <th className="px-3 py-2.5">{isZh ? "规格" : "GPU"}</th>
                      <th className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => setSortDesc((s) => !s)}
                          className="nve-focus inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--nve-primary-ink)]"
                        >
                          <span>{isZh ? "利用率" : "Util %"}</span>
                          <ArrowUpDown size={11} />
                        </button>
                      </th>
                      <th className="px-3 py-2.5">P99</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--nve-divider)]">
                    {filtered.map((row) => {
                      const checked = selectedIds.includes(row.id);
                      const isInspected = inspectId === row.id;
                      const meta = statusMeta(row.status);
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setInspectId(row.id)}
                          style={{
                            backgroundColor: isInspected
                              ? "var(--nve-primary-soft)"
                              : "transparent",
                          }}
                          className="nve-ctrl cursor-pointer hover:bg-[var(--nve-bg-hover)]"
                        >
                          <td className={`px-3 ${padClass}`}>
                            <button
                              type="button"
                              aria-label={`Select ${row.id}`}
                              aria-pressed={checked}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSelect(row.id);
                              }}
                              style={{
                                backgroundColor: checked
                                  ? "var(--nve-primary)"
                                  : "var(--nve-bg-surface)",
                                borderColor: checked
                                  ? "var(--nve-primary)"
                                  : "var(--nve-border-strong)",
                                color: "var(--nve-ink-on-primary)",
                                borderRadius: "var(--nve-radius-xs)",
                              }}
                              className="nve-focus flex h-4 w-4 cursor-pointer items-center justify-center border"
                            >
                              {checked ? <Check size={11} /> : null}
                            </button>
                          </td>
                          <td className={`px-3 ${padClass}`}>
                            <div
                              style={{ fontFamily: "var(--nve-font-mono)" }}
                              className="font-semibold text-[var(--nve-ink)]"
                            >
                              {row.id}
                            </div>
                            <div className="text-[11px] text-[var(--nve-ink-muted)]">
                              {isZh ? row.cluster.zh : row.cluster.en}
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--nve-font-mono)" }}
                            className={`px-3 text-[var(--nve-ink-secondary)] ${padClass}`}
                          >
                            {row.gpuModel}
                          </td>
                          <td
                            style={{ fontFamily: "var(--nve-font-mono)" }}
                            className={`nve-tabular px-3 font-medium text-[var(--nve-ink)] ${padClass}`}
                          >
                            {row.utilPct}%
                          </td>
                          <td
                            style={{ fontFamily: "var(--nve-font-mono)" }}
                            className={`nve-tabular px-3 text-[var(--nve-ink-secondary)] ${padClass}`}
                          >
                            {row.p99Ms > 0 ? `${row.p99Ms} ms` : "—"}
                          </td>
                          <td className={`px-3 ${padClass}`}>
                            <NaiveTag tone={meta.tone}>{meta.label}</NaiveTag>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </NaiveCard>

          {/* Slide-In Telemetry Drawer */}
          {inspected ? (
            <NaiveCard elevated className="nve-drawer-in space-y-4 p-5 lg:col-span-4">
              <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
                <div className="flex items-center gap-1.5">
                  <Cpu size={15} style={{ color: "var(--nve-primary-ink)" }} />
                  <span className="text-sm font-semibold">
                    {isZh ? "节点遥测抽屉" : "Node Telemetry Drawer"}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => setInspectId(null)}
                  className="nve-ctrl nve-focus cursor-pointer rounded-[3px] p-1 text-[var(--nve-ink-muted)] hover:bg-[var(--nve-bg-hover)]"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--nve-font-mono)" }}
                    className="text-base font-semibold text-[var(--nve-primary-ink)]"
                  >
                    {inspected.id}
                  </span>
                  <NaiveTag tone={statusMeta(inspected.status).tone}>
                    {statusMeta(inspected.status).label}
                  </NaiveTag>
                </div>
                <div className="text-xs text-[var(--nve-ink-secondary)]">
                  {isZh ? inspected.cluster.zh : inspected.cluster.en}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--nve-bg-subtle)",
                  borderColor: "var(--nve-divider)",
                  borderRadius: "var(--nve-radius-sm)",
                  fontFamily: "var(--nve-font-mono)",
                }}
                className="nve-tabular space-y-2 border p-3 text-xs"
              >
                <div className="flex justify-between">
                  <span className="text-[var(--nve-ink-muted)]">Region</span>
                  <span>{inspected.region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--nve-ink-muted)]">Hardware</span>
                  <span>{inspected.gpuModel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--nve-ink-muted)]">QPS</span>
                  <span>{inspected.qps}/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--nve-ink-muted)]">P99 Latency</span>
                  <span className="text-[var(--nve-primary-ink)]">
                    {inspected.p99Ms > 0 ? `${inspected.p99Ms} ms` : "Offline"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <NaiveButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setRows((prev) =>
                      prev.map((r) =>
                        r.id === inspected.id
                          ? { ...r, status: "healthy", utilPct: Math.max(48, r.utilPct) }
                          : r
                      )
                    );
                  }}
                >
                  {isZh ? "刷新健康探针" : "Run Health Probe"}
                </NaiveButton>
                <NaiveButton variant="tertiary" size="sm" onClick={() => setInspectId(null)}>
                  {isZh ? "收起抽屉" : "Close"}
                </NaiveButton>
              </div>
            </NaiveCard>
          ) : null}
        </div>
      </main>
    </div>
  );
}
