import {
  Activity,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Cpu,
  Database,
  Download,
  RefreshCw,
  Search,
  Server,
  ShieldAlert,
  SlidersHorizontal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CarbonAiLabel,
  CarbonButton,
  CarbonGridMark,
  CarbonIcon,
  CarbonNotification,
  CarbonTabs,
  CarbonTag,
  type CarbonLocale,
  type CarbonTagTone,
} from "../primitives";

type RegionFilter = "all" | "us-east" | "eu-central" | "ap-tokyo";
type SortField = "latency" | "cpu" | "throughput";
type DensityMode = "compact" | "short" | "normal";

interface ClusterNode {
  id: string;
  name: string;
  region: Exclude<RegionFilter, "all">;
  status: "running" | "degraded" | "provisioning" | "maintenance";
  latency: number;
  cpu: number;
  throughput: number;
  pods: string;
  sha: string;
  aiFlag?: boolean;
  zhDiagnosis: string;
  enDiagnosis: string;
}

const INITIAL_CLUSTERS: ClusterNode[] = [
  {
    id: "cl-01",
    name: "prod-ledger-east-01",
    region: "us-east",
    status: "running",
    latency: 11.4,
    cpu: 54,
    throughput: 18420,
    pods: "48 / 48",
    sha: "9f41c8a",
    zhDiagnosis: "所有副本负载均衡，内存分配斜率平稳。",
    enDiagnosis: "All replicas balanced; memory allocation slope nominal.",
  },
  {
    id: "cl-02",
    name: "ai-inference-east-04",
    region: "us-east",
    status: "degraded",
    latency: 46.8,
    cpu: 89,
    throughput: 9310,
    pods: "14 / 16",
    sha: "c204e71",
    aiFlag: true,
    zhDiagnosis:
      "检测到 batch-worker 队列堆积导致 KV Cache 碎片化，建议扩容至 20 副本并触发滚动回收。",
    enDiagnosis:
      "Detected KV cache fragmentation from batch-worker backlog; recommend scaling to 20 replicas.",
  },
  {
    id: "cl-03",
    name: "vault-kms-eu-02",
    region: "eu-central",
    status: "running",
    latency: 14.2,
    cpu: 38,
    throughput: 12150,
    pods: "24 / 24",
    sha: "7a88d12",
    zhDiagnosis: "HSM 硬件加密通道延迟稳定，最近 24h 零策略拒绝。",
    enDiagnosis: "HSM cryptographic pipeline nominal with zero admission rejections in 24h.",
  },
  {
    id: "cl-04",
    name: "edge-gateway-tokyo-01",
    region: "ap-tokyo",
    status: "provisioning",
    latency: 22.9,
    cpu: 61,
    throughput: 15080,
    pods: "18 / 20",
    sha: "4e19b03",
    zhDiagnosis: "正在执行零停机蓝绿切换（已完成 90% 流量迁移）。",
    enDiagnosis: "Blue-green rollout in progress (90% ingress traffic migrated cleanly).",
  },
  {
    id: "cl-05",
    name: "audit-sink-eu-05",
    region: "eu-central",
    status: "maintenance",
    latency: 19.1,
    cpu: 24,
    throughput: 6420,
    pods: "12 / 12",
    sha: "1b67f90",
    zhDiagnosis: "处于计划内核安全补丁窗口，写缓冲已安全镜像至备用区。",
    enDiagnosis:
      "Scheduled kernel security patch window; write buffer mirrored safely to standby AZ.",
  },
  {
    id: "cl-06",
    name: "stream-ingest-tokyo-03",
    region: "ap-tokyo",
    status: "running",
    latency: 13.7,
    cpu: 47,
    throughput: 21940,
    pods: "32 / 32",
    sha: "8d31a55",
    zhDiagnosis: "高吞吐遥测流稳定，压缩比维持在 11.4x。",
    enDiagnosis: "High-throughput telemetry stream stable at 11.4x index compression.",
  },
];

const STATUS_META: Record<ClusterNode["status"], { tone: CarbonTagTone; zh: string; en: string }> =
  {
    running: { tone: "green", zh: "运行正常", en: "Running" },
    degraded: { tone: "red", zh: "性能降级", en: "Degraded" },
    provisioning: { tone: "blue", zh: "扩容中", en: "Provisioning" },
    maintenance: { tone: "yellow", zh: "维护窗口", en: "Maintenance" },
  };

export default function IbmCarbonWorkspaceExample({ locale = "zh" }: { locale?: CarbonLocale }) {
  const isZh = locale === "zh";

  const [railSection, setRailSection] = React.useState<"clusters" | "storage" | "telemetry">(
    "clusters"
  );
  const [region, setRegion] = React.useState<RegionFilter>("all");
  const [query, setQuery] = React.useState("");
  const [density, setDensity] = React.useState<DensityMode>("short");
  const [sortField, setSortField] = React.useState<SortField>("latency");
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("desc");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["cl-02"]);
  const [expandedIds, setExpandedIds] = React.useState<string[]>(["cl-02"]);
  const [clusters, setClusters] = React.useState<ClusterNode[]>(INITIAL_CLUSTERS);
  const [actionFeedback, setActionFeedback] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return clusters
      .filter((row) => (region === "all" ? true : row.region === region))
      .filter((row) =>
        q
          ? row.name.toLowerCase().includes(q) || row.region.includes(q) || row.sha.includes(q)
          : true
      )
      .sort((a, b) => {
        const diff = a[sortField] - b[sortField];
        return sortDir === "asc" ? diff : -diff;
      });
  }, [clusters, region, query, sortField, sortDir]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const allVisibleSelected =
    filtered.length > 0 && filtered.every((row) => selectedIds.includes(row.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((r) => r.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpandRow = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBatchRestart = () => {
    setClusters((prev) =>
      prev.map((row) =>
        selectedIds.includes(row.id)
          ? {
              ...row,
              status: "running",
              latency: Math.max(10.5, Number((row.latency * 0.65).toFixed(1))),
              cpu: Math.min(row.cpu, 58),
            }
          : row
      )
    );
    setActionFeedback(
      isZh
        ? `已对 ${selectedIds.length} 个集群节点执行滚动重启并恢复正常 SLA。`
        : `Executed rolling restart across ${selectedIds.length} selected cluster(s); SLA nominal.`
    );
    setSelectedIds([]);
  };

  const handleBatchQuarantine = () => {
    setClusters((prev) =>
      prev.map((row) => (selectedIds.includes(row.id) ? { ...row, status: "maintenance" } : row))
    );
    setActionFeedback(
      isZh
        ? `已将 ${selectedIds.length} 个集群切入隔离维护窗口。`
        : `Moved ${selectedIds.length} selected cluster(s) into maintenance isolation.`
    );
    setSelectedIds([]);
  };

  const rowPadClass = density === "compact" ? "py-1.5" : density === "short" ? "py-2.5" : "py-3.5";

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field)
      return <CarbonIcon icon={ArrowUpDown} size="sm" className="opacity-50" />;
    return sortDir === "asc" ? (
      <CarbonIcon icon={ArrowUp} size="sm" className="text-[var(--cbn-link)]" />
    ) : (
      <CarbonIcon icon={ArrowDown} size="sm" className="text-[var(--cbn-link)]" />
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbn-bg)",
        color: "var(--cbn-ink)",
        fontFamily: "var(--cbn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* 48px Dark Carbon UI Shell */}
      <header
        style={{
          backgroundColor: "var(--cbn-shell-bg)",
          borderBottomColor: "var(--cbn-shell-border)",
          color: "var(--cbn-shell-ink)",
        }}
        className="flex h-12 items-center justify-between border-b px-4"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <CarbonGridMark className="h-5 w-5 text-[var(--cbn-shell-ink)]" />
          <span className="truncate text-sm">
            <span className="text-[var(--cbn-shell-ink-muted)]">Meridian</span>{" "}
            <span className="font-semibold text-[var(--cbn-shell-ink)]">
              {isZh ? "遥测与集群控制台" : "Telemetry Console"}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CarbonTag tone="blue">{isZh ? "生产环境 · PROD" : "PRODUCTION"}</CarbonTag>
        </div>
      </header>

      <div className="grid min-h-[600px] lg:grid-cols-12">
        {/* Left Side Navigation Rail (Stacks to horizontal bar on mobile) */}
        <aside className="min-w-0 border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] lg:col-span-3 lg:border-r lg:border-b-0 xl:col-span-2">
          <div className="hidden border-b border-[var(--cbn-border-subtle)] px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--cbn-ink-helper)] lg:block">
            {isZh ? "基础设施视图" : "INFRASTRUCTURE"}
          </div>
          <nav className="flex max-w-full overflow-x-auto lg:flex-col">
            {[
              {
                id: "clusters" as const,
                icon: Server,
                zh: "计算集群",
                en: "Compute Clusters",
                count: clusters.length,
              },
              {
                id: "storage" as const,
                icon: Database,
                zh: "账本存储卷",
                en: "Ledger Volumes",
                count: 14,
              },
              {
                id: "telemetry" as const,
                icon: Activity,
                zh: "SLA 遥测流",
                en: "SLA Telemetry",
                count: 4,
              },
            ].map((item) => {
              const active = railSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRailSection(item.id)}
                  className={`cbn-btn-motion cbn-focus flex shrink-0 cursor-pointer items-center justify-between gap-2.5 px-4 py-3 text-left text-sm lg:w-full ${
                    active
                      ? "bg-[var(--cbn-layer-selected-01)] font-semibold text-[var(--cbn-ink)] border-b-2 border-b-[var(--cbn-blue-60)] lg:border-b-0 lg:border-l-[3px] lg:border-l-[var(--cbn-blue-60)]"
                      : "text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)] hover:text-[var(--cbn-ink)] lg:border-l-[3px] lg:border-l-transparent"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={active ? "text-[var(--cbn-link)]" : ""}>
                      <CarbonIcon icon={item.icon} size="sm" />
                    </span>
                    <span className="whitespace-nowrap">{isZh ? item.zh : item.en}</span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-xs tabular-nums text-[var(--cbn-ink-helper)]"
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Compact Resource Gauge on Desktop Rail */}
          <div className="hidden space-y-3 border-t border-[var(--cbn-border-subtle)] p-4 lg:block">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--cbn-ink-helper)]">
              {isZh ? "全局配额水位" : "GLOBAL QUOTA"}
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between">
                  <span className="text-[var(--cbn-ink-secondary)]">vCPU</span>
                  <span style={{ fontFamily: "var(--cbn-font-mono)" }}>62%</span>
                </div>
                <div className="mt-1 h-1.5 w-full bg-[var(--cbn-layer-accent-01)]">
                  <div className="h-full w-[62%] bg-[var(--cbn-blue-60)]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-[var(--cbn-ink-secondary)]">GPU H100</span>
                  <span style={{ fontFamily: "var(--cbn-font-mono)" }}>84%</span>
                </div>
                <div className="mt-1 h-1.5 w-full bg-[var(--cbn-layer-accent-01)]">
                  <div className="h-full w-[84%] bg-[var(--cbn-support-warning)]" />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Telemetry Workspace */}
        <main className="min-w-0 space-y-5 p-4 sm:p-6 lg:col-span-9 xl:col-span-10">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 gap-px border border-[var(--cbn-border-subtle)] bg-[var(--cbn-border-subtle)] xl:grid-cols-4">
            {[
              {
                labelZh: "全局服务可用性",
                labelEn: "Global SLA",
                val: "99.98%",
                subZh: "+0.02% 较上周",
                subEn: "+0.02% vs 7d",
                tone: "green" as CarbonTagTone,
              },
              {
                labelZh: "平均 P95 延迟",
                labelEn: "Mean P95 Latency",
                val: `${(clusters.reduce((acc, c) => acc + c.latency, 0) / clusters.length).toFixed(
                  1
                )} ms`,
                subZh: "目标阈值 < 25ms",
                subEn: "Budget < 25ms",
                tone: "blue" as CarbonTagTone,
              },
              {
                labelZh: "实时吞吐量",
                labelEn: "Aggregate Req/s",
                val: clusters.reduce((acc, c) => acc + c.throughput, 0).toLocaleString(),
                subZh: "6 个活跃集群",
                subEn: "6 active clusters",
                tone: "teal" as CarbonTagTone,
              },
              {
                labelZh: "AI 异常检测",
                labelEn: "AI Anomalies",
                val: `${clusters.filter((c) => c.status === "degraded").length}`,
                subZh: "已附带可解释归因",
                subEn: "Explainability attached",
                tone: clusters.some((c) => c.status === "degraded")
                  ? ("red" as CarbonTagTone)
                  : ("green" as CarbonTagTone),
              },
            ].map((kpi) => (
              <div key={kpi.labelEn} className="bg-[var(--cbn-layer-01)] p-4">
                <div className="text-xs text-[var(--cbn-ink-secondary)]">
                  {isZh ? kpi.labelZh : kpi.labelEn}
                </div>
                <div
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="mt-1.5 text-xl font-normal tabular-nums text-[var(--cbn-ink)] sm:text-2xl"
                >
                  {kpi.val}
                </div>
                <div className="mt-2">
                  <CarbonTag tone={kpi.tone}>{isZh ? kpi.subZh : kpi.subEn}</CarbonTag>
                </div>
              </div>
            ))}
          </div>

          {actionFeedback ? (
            <CarbonNotification
              kind="success"
              title={isZh ? "批量操作已执行：" : "Batch action completed:"}
              subtitle={actionFeedback}
              onClose={() => setActionFeedback(null)}
            />
          ) : null}

          {/* Carbon DataTable Container */}
          <div className="min-w-0 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]">
            {/* Table Title & Region Tabs */}
            <div className="flex min-w-0 flex-col gap-3 border-b border-[var(--cbn-border-subtle)] px-4 pt-4 pb-0 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0 pb-3">
                <h2 className="text-lg font-normal text-[var(--cbn-ink)]">
                  {isZh ? "活跃计算集群与遥测数据表" : "Active Compute Clusters & Telemetry"}
                </h2>
                <p className="text-xs text-[var(--cbn-ink-secondary)]">
                  {isZh
                    ? "支持列头排序、勾选节点启用批量运维操作，点击行首箭头展开行内实时诊断。"
                    : "Click column headers to sort, select rows for batch operations, or expand rows for inline diagnostics."}
                </p>
              </div>
              <div className="min-w-0 max-w-full pb-0">
                <CarbonTabs
                  value={region}
                  onChange={setRegion}
                  items={[
                    { value: "all", label: isZh ? "全部区域" : "All", count: clusters.length },
                    { value: "us-east", label: "us-east" },
                    { value: "eu-central", label: "eu-central" },
                    { value: "ap-tokyo", label: "ap-tokyo" },
                  ]}
                />
              </div>
            </div>

            {/* Morphing Toolbar: Standard Search/Density Bar vs Solid Batch Selection Bar */}
            {selectedIds.length > 0 ? (
              <div
                style={{ backgroundColor: "var(--cbn-blue-60)" }}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[var(--cbn-ink-on-color)]"
              >
                <div className="flex items-center gap-3 text-sm">
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="font-semibold tabular-nums"
                  >
                    {isZh
                      ? `已选择 ${selectedIds.length} 项`
                      : `${selectedIds.length} item${selectedIds.length > 1 ? "s" : ""} selected`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={handleBatchRestart}
                    className="cbn-btn-motion cbn-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-xs text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-blue-60-hover)]"
                  >
                    <CarbonIcon icon={RefreshCw} size="sm" />
                    <span>{isZh ? "滚动重启" : "Restart"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBatchQuarantine}
                    className="cbn-btn-motion cbn-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-xs text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-blue-60-hover)]"
                  >
                    <CarbonIcon icon={ShieldAlert} size="sm" />
                    <span>{isZh ? "隔离维护" : "Quarantine"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActionFeedback(
                        isZh
                          ? `已导出 ${selectedIds.length} 条遥测记录至 CSV 审计包。`
                          : `Exported ${selectedIds.length} telemetry records to CSV bundle.`
                      )
                    }
                    className="cbn-btn-motion cbn-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-xs text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-blue-60-hover)]"
                  >
                    <CarbonIcon icon={Download} size="sm" />
                    <span>{isZh ? "导出" : "Export"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="cbn-btn-motion cbn-focus ml-1 inline-flex h-8 cursor-pointer items-center gap-1 border-l border-white/30 pl-3 pr-2 text-xs text-[var(--cbn-ink-on-color)] hover:bg-[var(--cbn-blue-60-hover)]"
                  >
                    <CarbonIcon icon={X} size="sm" />
                    <span>{isZh ? "取消" : "Cancel"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] px-3 py-2">
                <div className="relative flex min-w-[180px] flex-1 items-center">
                  <span className="pointer-events-none absolute left-3 text-[var(--cbn-ink-helper)]">
                    <CarbonIcon icon={Search} size="sm" />
                  </span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isZh
                        ? "按集群名称、区域或 SHA 检索…"
                        : "Filter by cluster name, region, or SHA…"
                    }
                    className="cbn-focus h-9 w-full bg-[var(--cbn-layer-02)] pr-3 pl-9 text-xs text-[var(--cbn-ink)] placeholder:text-[var(--cbn-ink-placeholder)]"
                  />
                </div>
                <div className="flex items-center gap-1">
                  <span className="hidden items-center gap-1 px-2 text-xs text-[var(--cbn-ink-helper)] sm:inline-flex">
                    <CarbonIcon icon={SlidersHorizontal} size="sm" />
                    <span>{isZh ? "行高" : "Density"}:</span>
                  </span>
                  {(["compact", "short", "normal"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDensity(d)}
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className={`cbn-btn-motion cbn-focus h-8 cursor-pointer px-2.5 text-[11px] uppercase ${
                        density === d
                          ? "bg-[var(--cbn-ink)] text-[var(--cbn-ink-inverse)]"
                          : "bg-[var(--cbn-layer-02)] text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)]"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Horizontally Scrollable High-Density Carbon Table */}
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-accent-01)] text-[var(--cbn-ink)]">
                    <th className="w-9 px-2 py-2.5" aria-label="Expand" />
                    <th className="w-9 px-2 py-2.5">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        aria-label={isZh ? "全选可见集群" : "Select all visible clusters"}
                        className="h-3.5 w-3.5 cursor-pointer accent-[var(--cbn-blue-60)]"
                      />
                    </th>
                    <th className="px-3 py-2.5 font-semibold">
                      {isZh ? "集群节点" : "Cluster Node"}
                    </th>
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "区域" : "Region"}</th>
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "状态" : "Status"}</th>
                    <th className="px-3 py-2.5 font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("latency")}
                        className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:text-[var(--cbn-link)]"
                      >
                        <span>{isZh ? "P95 延迟" : "P95 Latency"}</span>
                        {renderSortIcon("latency")}
                      </button>
                    </th>
                    <th className="px-3 py-2.5 font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("cpu")}
                        className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:text-[var(--cbn-link)]"
                      >
                        <span>CPU</span>
                        {renderSortIcon("cpu")}
                      </button>
                    </th>
                    <th className="px-3 py-2.5 text-right font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort("throughput")}
                        className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:text-[var(--cbn-link)]"
                      >
                        <span>{isZh ? "吞吐 (req/s)" : "Req / s"}</span>
                        {renderSortIcon("throughput")}
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--cbn-border-subtle)]">
                  {filtered.map((row) => {
                    const selected = selectedIds.includes(row.id);
                    const expanded = expandedIds.includes(row.id);
                    const statusInfo = STATUS_META[row.status];

                    return (
                      <React.Fragment key={row.id}>
                        <tr
                          className={`cbn-row-motion ${
                            selected
                              ? "bg-[var(--cbn-layer-selected-01)]"
                              : "bg-[var(--cbn-layer-01)] hover:bg-[var(--cbn-layer-hover-01)]"
                          }`}
                        >
                          <td className={`px-2 ${rowPadClass}`}>
                            <button
                              type="button"
                              onClick={() => toggleExpandRow(row.id)}
                              aria-expanded={expanded}
                              aria-label={isZh ? `展开 ${row.name}` : `Expand ${row.name}`}
                              className="cbn-focus flex h-6 w-6 cursor-pointer items-center justify-center text-[var(--cbn-ink-secondary)] hover:text-[var(--cbn-ink)]"
                            >
                              <CarbonIcon icon={expanded ? ChevronDown : ChevronRight} size="sm" />
                            </button>
                          </td>
                          <td className={`px-2 ${rowPadClass}`}>
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleSelectRow(row.id)}
                              aria-label={isZh ? `选择 ${row.name}` : `Select ${row.name}`}
                              className="h-3.5 w-3.5 cursor-pointer accent-[var(--cbn-blue-60)]"
                            />
                          </td>
                          <td className={`px-3 font-medium text-[var(--cbn-ink)] ${rowPadClass}`}>
                            <div className="flex items-center gap-2">
                              <span style={{ fontFamily: "var(--cbn-font-mono)" }}>{row.name}</span>
                              {row.aiFlag ? <CarbonTag tone="purple">AI</CarbonTag> : null}
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--cbn-font-mono)" }}
                            className={`px-3 text-[var(--cbn-ink-secondary)] ${rowPadClass}`}
                          >
                            {row.region}
                          </td>
                          <td className={`px-3 ${rowPadClass}`}>
                            <CarbonTag tone={statusInfo.tone}>
                              {isZh ? statusInfo.zh : statusInfo.en}
                            </CarbonTag>
                          </td>
                          <td
                            style={{ fontFamily: "var(--cbn-font-mono)" }}
                            className={`px-3 tabular-nums ${
                              row.latency > 35
                                ? "font-semibold text-[var(--cbn-support-error)]"
                                : "text-[var(--cbn-ink)]"
                            } ${rowPadClass}`}
                          >
                            {row.latency.toFixed(1)} ms
                          </td>
                          <td className={`px-3 ${rowPadClass}`}>
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-14 bg-[var(--cbn-layer-accent-01)]">
                                <div
                                  style={{
                                    width: `${row.cpu}%`,
                                    backgroundColor:
                                      row.cpu > 80
                                        ? "var(--cbn-support-error)"
                                        : "var(--cbn-blue-60)",
                                  }}
                                  className="h-full"
                                />
                              </div>
                              <span
                                style={{ fontFamily: "var(--cbn-font-mono)" }}
                                className="tabular-nums text-[var(--cbn-ink-secondary)]"
                              >
                                {row.cpu}%
                              </span>
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--cbn-font-mono)" }}
                            className={`px-3 text-right tabular-nums text-[var(--cbn-ink)] ${rowPadClass}`}
                          >
                            {row.throughput.toLocaleString()}
                          </td>
                        </tr>

                        {/* Expanded Layer 02 Detail Row with Carbon for AI Root-Cause Explainability */}
                        {expanded ? (
                          <tr className="bg-[var(--cbn-layer-02)]">
                            <td colSpan={8} className="p-0">
                              <div
                                className={`flex flex-col gap-4 border-l-[3px] p-4 sm:flex-row sm:items-start sm:justify-between ${
                                  row.aiFlag
                                    ? "cbn-ai-surface border-l-[var(--cbn-blue-60)]"
                                    : "border-l-[var(--cbn-border-strong)] bg-[var(--cbn-layer-02)]"
                                }`}
                              >
                                <div className="min-w-0 space-y-2">
                                  <div className="flex flex-wrap items-center gap-3 text-[11px]">
                                    <span
                                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                                      className="font-semibold text-[var(--cbn-ink)]"
                                    >
                                      PODS: {row.pods}
                                    </span>
                                    <span
                                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                                      className="text-[var(--cbn-ink-helper)]"
                                    >
                                      DEPLOY SHA: {row.sha}
                                    </span>
                                    {row.aiFlag ? (
                                      <span className="inline-flex items-center gap-1.5 text-[var(--cbn-link)]">
                                        <CarbonIcon icon={Cpu} size="sm" />
                                        <span>
                                          {isZh ? "AI 根因诊断" : "AI Root-Cause Diagnosis"}
                                        </span>
                                      </span>
                                    ) : null}
                                  </div>
                                  <p className="text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                                    {isZh ? row.zhDiagnosis : row.enDiagnosis}
                                  </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                  {row.aiFlag ? (
                                    <CarbonAiLabel
                                      locale={locale}
                                      meta={{
                                        model: "Granite-3.2-SRE",
                                        confidence: 95,
                                        summary: isZh ? row.zhDiagnosis : row.enDiagnosis,
                                        sources: [
                                          `k8s://${row.name}/events`,
                                          `prom://${row.region}/kv-cache`,
                                        ],
                                        updatedAt: "1m ago",
                                      }}
                                    />
                                  ) : null}
                                  <CarbonButton
                                    size="sm"
                                    variant="tertiary"
                                    onClick={() => {
                                      setSelectedIds([row.id]);
                                      setActionFeedback(
                                        isZh
                                          ? `已选中节点 ${row.name}，可在顶部批量操作栏执行运维动作。`
                                          : `Selected ${row.name}; ready for action in the batch action bar.`
                                      );
                                    }}
                                  >
                                    {isZh ? "选中节点" : "Select node"}
                                  </CarbonButton>
                                </div>
                              </div>
                            </td>
                          </tr>
                        ) : null}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
