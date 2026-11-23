import * as React from "react";
import {
  CheckCircle2,
  Edit3,
  Maximize2,
  Minimize2,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  AntAlert,
  AntButton,
  AntDrawer,
  AntIcon,
  AntInputField,
  AntPrismMark,
  AntStatusDot,
  AntTag,
  AntThemeScope,
  type AntDensity,
  type AntLocale,
  type AntStatusKind,
} from "../primitives";

interface ServiceRecord {
  id: string;
  nameZh: string;
  nameEn: string;
  owner: string;
  cluster: string;
  status: AntStatusKind;
  qps: number;
  updatedAt: string;
}

const INITIAL_ROWS: ServiceRecord[] = [
  {
    id: "SVC-2041",
    nameZh: "核心清结算账本网关",
    nameEn: "Core Clearing Ledger Gateway",
    owner: "Lin Zhou",
    cluster: "cn-east-prod-01",
    status: "processing",
    qps: 4820,
    updatedAt: "2026-11-22 08:25",
  },
  {
    id: "SVC-2042",
    nameZh: "商户实时风控决策引擎",
    nameEn: "Merchant Risk Scoring Engine",
    owner: "Maya Chen",
    cluster: "cn-east-prod-02",
    status: "success",
    qps: 3190,
    updatedAt: "2026-11-22 08:19",
  },
  {
    id: "SVC-2043",
    nameZh: "跨境多币种汇率聚合",
    nameEn: "Multi-Currency FX Aggregator",
    owner: "David Park",
    cluster: "ap-sg-prod-01",
    status: "warning",
    qps: 6410,
    updatedAt: "2026-11-22 08:12",
  },
  {
    id: "SVC-2044",
    nameZh: "电子发票异步签名队列",
    nameEn: "E-Invoice Signing Worker",
    owner: "Sofia Patel",
    cluster: "eu-frankfurt-01",
    status: "error",
    qps: 890,
    updatedAt: "2026-11-22 07:58",
  },
  {
    id: "SVC-2045",
    nameZh: "统一身份联邦鉴权中心",
    nameEn: "Federated Identity Authority",
    owner: "Alex Rivera",
    cluster: "cn-north-prod-03",
    status: "success",
    qps: 5230,
    updatedAt: "2026-11-22 07:40",
  },
  {
    id: "SVC-2046",
    nameZh: "合规审计冷存储归档",
    nameEn: "Compliance Cold Archive Sync",
    owner: "Hannah Wu",
    cluster: "cn-west-dr-01",
    status: "default",
    qps: 420,
    updatedAt: "2026-11-22 06:55",
  },
];

export default function AntDesignWorkspaceDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";

  const [density, setDensity] = React.useState<AntDensity>("default");

  const [rows, setRows] = React.useState<ServiceRecord[]>(INITIAL_ROWS);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | AntStatusKind>("all");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["SVC-2041"]);
  const [page, setPage] = React.useState(1);
  const pageSize = 4;

  // Slide-over Drawer Editor state
  const [editingRow, setEditingRow] = React.useState<ServiceRecord | null>(null);
  const [draftName, setDraftName] = React.useState("");
  const [draftOwner, setDraftOwner] = React.useState("");
  const [draftQps, setDraftQps] = React.useState("");
  const [draftStatus, setDraftStatus] = React.useState<AntStatusKind>("success");
  const [feedbackBanner, setFeedbackBanner] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          r.id.toLowerCase().includes(q) ||
          r.nameZh.toLowerCase().includes(q) ||
          r.nameEn.toLowerCase().includes(q) ||
          r.owner.toLowerCase().includes(q) ||
          r.cluster.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [rows, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const statusLabel = (st: AntStatusKind) => {
    const map: Record<AntStatusKind, { zh: string; en: string }> = {
      processing: { zh: "发布中", en: "Processing" },
      success: { zh: "运行正常", en: "Healthy" },
      warning: { zh: "限流预警", en: "Warning" },
      error: { zh: "告警异常", en: "Error" },
      default: { zh: "已归档", en: "Archived" },
    };
    return isZh ? map[st].zh : map[st].en;
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePageAll = () => {
    const ids = visibleRows.map((r) => r.id);
    const allChecked = ids.length > 0 && ids.every((id) => selectedIds.includes(id));
    if (allChecked) {
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  const openEditor = (row: ServiceRecord) => {
    setEditingRow(row);
    setDraftName(isZh ? row.nameZh : row.nameEn);
    setDraftOwner(row.owner);
    setDraftQps(String(row.qps));
    setDraftStatus(row.status);
  };

  const handleSaveDrawer = () => {
    if (!editingRow) return;
    const parsedQps = Number(draftQps);
    if (draftName.trim().length < 2 || Number.isNaN(parsedQps) || parsedQps <= 0) return;

    setRows((prev) =>
      prev.map((r) =>
        r.id === editingRow.id
          ? {
              ...r,
              nameZh: isZh ? draftName.trim() : r.nameZh,
              nameEn: !isZh ? draftName.trim() : r.nameEn,
              owner: draftOwner.trim() || r.owner,
              qps: parsedQps,
              status: draftStatus,
              updatedAt: "2026-11-22 08:45",
            }
          : r
      )
    );
    setFeedbackBanner(
      isZh
        ? `已保存 ${editingRow.id} 的配置变更并刷新 ProTable 状态。`
        : `Saved changes for ${editingRow.id} and updated ProTable live.`
    );
    setEditingRow(null);
  };

  const batchApprove = () => {
    setRows((prev) =>
      prev.map((r) =>
        selectedIds.includes(r.id) ? { ...r, status: "success" } : r
      )
    );
    setFeedbackBanner(
      isZh
        ? `已将选中的 ${selectedIds.length} 项服务批量标记为「运行正常」。`
        : `Marked ${selectedIds.length} selected services as Healthy.`
    );
    setSelectedIds([]);
  };

  const draftQpsNum = Number(draftQps);
  const draftQpsStatus =
    Number.isNaN(draftQpsNum) || draftQpsNum <= 0
      ? "error"
      : draftQpsNum > 5000
        ? "warning"
        : "success";

  return (
    <AntThemeScope seed="blue" density={density}>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AntPrismMark className="h-6 w-6 shrink-0" />
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold text-[var(--ant-text)] sm:text-xl">
                {isZh ? "服务治理 ProTable 控制台" : "Service Governance ProTable"}
              </h1>
            </div>
          </div>
          <AntTag tone="primary">
            {isZh ? `共 ${rows.length} 项微服务` : `${rows.length} Microservices`}
          </AntTag>
        </div>

        {/* KPI Cards */}
        <div
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              zh: "活跃服务数",
              en: "Active Services",
              value: String(rows.length),
              tone: "primary" as const,
              subZh: "100% 注册纳管",
              subEn: "100% registered",
            },
            {
              zh: "运行正常",
              en: "Healthy Nodes",
              value: String(rows.filter((r) => r.status === "success").length),
              tone: "success" as const,
              subZh: "SLA 99.98%",
              subEn: "SLA 99.98%",
            },
            {
              zh: "限流与异常",
              en: "Warnings & Errors",
              value: String(
                rows.filter((r) => r.status === "warning" || r.status === "error").length
              ),
              tone: "error" as const,
              subZh: "待值班处理",
              subEn: "Needs attention",
            },
            {
              zh: "聚合实时 QPS",
              en: "Aggregate QPS",
              value: rows.reduce((acc, r) => acc + r.qps, 0).toLocaleString(),
              tone: "default" as const,
              subZh: "全集群汇总",
              subEn: "Live telemetry",
            },
          ].map((kpi) => (
            <div
              key={kpi.en}
              style={{ padding: "var(--ant-card-pad)" }}
              className="ant-card min-w-0"
            >
              <div className="text-xs text-[var(--ant-text-secondary)]">
                {isZh ? kpi.zh : kpi.en}
              </div>
              <div
                style={{ fontFamily: "var(--ant-font-mono)" }}
                className="mt-1 text-xl font-semibold tabular-nums text-[var(--ant-text)] sm:text-2xl"
              >
                {kpi.value}
              </div>
              <div className="mt-1.5">
                <AntTag tone={kpi.tone}>{isZh ? kpi.subZh : kpi.subEn}</AntTag>
              </div>
            </div>
          ))}
        </div>

        {feedbackBanner ? (
          <div className="ant-notice-enter">
            <AntAlert
              type="success"
              message={feedbackBanner}
              onClose={() => setFeedbackBanner(null)}
            />
          </div>
        ) : null}

        {/* ProTable Query Filter Card */}
        <section
          style={{ padding: "var(--ant-card-pad)" }}
          className="ant-card space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
                <AntIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--ant-text-tertiary)]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  style={{ height: "var(--ant-control-h)" }}
                  placeholder={isZh ? "搜索服务 ID、名称或集群..." : "Search service ID, name, cluster..."}
                  className="ant-input w-full pl-8 pr-3 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs text-[var(--ant-text-secondary)]">
                  <AntIcon icon={SlidersHorizontal} size="xs" />
                </span>
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "processing", zh: "发布中", en: "Processing" },
                    { id: "success", zh: "正常", en: "Healthy" },
                    { id: "warning", zh: "预警", en: "Warning" },
                    { id: "error", zh: "异常", en: "Error" },
                  ] as const
                ).map((f) => {
                  const active = statusFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setStatusFilter(f.id);
                        setPage(1);
                      }}
                      className={`ant-btn-motion ant-focus cursor-pointer rounded-[6px] border px-2.5 py-1 text-xs font-medium ${
                        active
                          ? "border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]"
                          : "border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text-secondary)] hover:text-[var(--ant-text)]"
                      }`}
                    >
                      {isZh ? f.zh : f.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <AntButton
                variant="default"
                icon={
                  <AntIcon
                    icon={density === "compact" ? Maximize2 : Minimize2}
                    size="xs"
                  />
                }
                onClick={() =>
                  setDensity((d) => (d === "default" ? "compact" : "default"))
                }
              >
                {density === "compact"
                  ? isZh
                    ? "标准行高"
                    : "Default Rows"
                  : isZh
                    ? "紧凑行高"
                    : "Compact Rows"}
              </AntButton>
              <AntButton
                variant="default"
                icon={<AntIcon icon={RefreshCw} size="xs" />}
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                  setPage(1);
                }}
              >
                {isZh ? "重置" : "Reset"}
              </AntButton>
              <AntButton
                variant="primary"
                icon={<AntIcon icon={Plus} size="xs" />}
                onClick={() => openEditor(rows[0])}
              >
                {isZh ? "编辑服务" : "Edit Service"}
              </AntButton>
            </div>
          </div>

          {/* Authentic AntD Batch Selection Info Bar */}
          {selectedIds.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] px-3.5 py-2 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ant-primary-text)]">
                <AntIcon icon={CheckCircle2} size="xs" />
                <span>
                  {isZh
                    ? `已选择 ${selectedIds.length} 项服务`
                    : `Selected ${selectedIds.length} item(s)`}
                </span>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <AntButton variant="primary" onClick={batchApprove}>
                  {isZh ? "批量标记正常" : "Batch Mark Healthy"}
                </AntButton>
                <AntButton variant="text" onClick={() => setSelectedIds([])}>
                  {isZh ? "取消选择" : "Clear"}
                </AntButton>
              </div>
            </div>
          ) : null}

          {/* ProTable Responsive Scroll Container */}
          <div className="min-w-0 w-full overflow-x-auto rounded-[6px] border border-[var(--ant-border-secondary)]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] text-xs font-semibold text-[var(--ant-text-secondary)]">
                  <th
                    style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}
                    className="w-10"
                  >
                    <input
                      type="checkbox"
                      aria-label={isZh ? "全选当前页" : "Select current page"}
                      checked={
                        visibleRows.length > 0 &&
                        visibleRows.every((r) => selectedIds.includes(r.id))
                      }
                      onChange={togglePageAll}
                      className="h-4 w-4 cursor-pointer accent-[var(--ant-primary)]"
                    />
                  </th>
                  <th style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                    {isZh ? "服务编号" : "Service ID"}
                  </th>
                  <th style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                    {isZh ? "服务名称与集群" : "Service & Cluster"}
                  </th>
                  <th style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                    {isZh ? "运行状态" : "Status"}
                  </th>
                  <th style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                    {isZh ? "实时 QPS" : "Live QPS"}
                  </th>
                  <th style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                    {isZh ? "负责人" : "Owner"}
                  </th>
                  <th
                    style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}
                    className="text-right"
                  >
                    {isZh ? "操作" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ant-border-secondary)] text-sm">
                {visibleRows.map((row) => {
                  const checked = selectedIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        checked
                          ? "bg-[var(--ant-primary-bg)]"
                          : "bg-[var(--ant-bg-container)] hover:bg-[var(--ant-bg-spotlight)]"
                      }`}
                    >
                      <td style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                        <input
                          type="checkbox"
                          aria-label={row.id}
                          checked={checked}
                          onChange={() => toggleRow(row.id)}
                          className="h-4 w-4 cursor-pointer accent-[var(--ant-primary)]"
                        />
                      </td>
                      <td
                        style={{
                          padding: "var(--ant-cell-py) var(--ant-cell-px)",
                          fontFamily: "var(--ant-font-mono)",
                        }}
                        className="whitespace-nowrap text-xs font-semibold text-[var(--ant-primary-text)]"
                      >
                        {row.id}
                      </td>
                      <td style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                        <div className="font-medium text-[var(--ant-text)]">
                          {isZh ? row.nameZh : row.nameEn}
                        </div>
                        <div
                          style={{ fontFamily: "var(--ant-font-mono)" }}
                          className="text-xs text-[var(--ant-text-tertiary)]"
                        >
                          {row.cluster}
                        </div>
                      </td>
                      <td style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}>
                        <AntStatusDot status={row.status} label={statusLabel(row.status)} />
                      </td>
                      <td
                        style={{
                          padding: "var(--ant-cell-py) var(--ant-cell-px)",
                          fontFamily: "var(--ant-font-mono)",
                        }}
                        className="whitespace-nowrap tabular-nums text-[var(--ant-text)]"
                      >
                        {row.qps.toLocaleString()}
                      </td>
                      <td
                        style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}
                        className="whitespace-nowrap text-[var(--ant-text-secondary)]"
                      >
                        {row.owner}
                      </td>
                      <td
                        style={{ padding: "var(--ant-cell-py) var(--ant-cell-px)" }}
                        className="whitespace-nowrap text-right"
                      >
                        <AntButton
                          variant="text"
                          icon={<AntIcon icon={Edit3} size="xs" />}
                          onClick={() => openEditor(row)}
                        >
                          {isZh ? "抽屉编辑" : "Edit"}
                        </AntButton>
                      </td>
                    </tr>
                  );
                })}
                {visibleRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-sm text-[var(--ant-text-secondary)]"
                    >
                      {isZh ? "未匹配到符合条件的服务记录。" : "No matching services found."}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          {/* Authentic Ant Design Numeric Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[var(--ant-text-secondary)]">
            <span>
              {isZh
                ? `第 ${(safePage - 1) * pageSize + 1}–${Math.min(
                    safePage * pageSize,
                    filtered.length
                  )} 条，共 ${filtered.length} 条`
                : `Showing ${(safePage - 1) * pageSize + 1}–${Math.min(
                    safePage * pageSize,
                    filtered.length
                  )} of ${filtered.length} items`}
            </span>

            <div className="flex items-center gap-1.5">
              <AntButton
                variant="default"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                {isZh ? "上一页" : "Prev"}
              </AntButton>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  style={{
                    height: "var(--ant-control-h)",
                    minWidth: "var(--ant-control-h)",
                  }}
                  className={`ant-btn-motion ant-focus cursor-pointer rounded-[6px] border px-2 text-xs font-semibold ${
                    pNum === safePage
                      ? "border-[var(--ant-primary)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]"
                      : "border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text)] hover:border-[var(--ant-primary-border)]"
                  }`}
                >
                  {pNum}
                </button>
              ))}
              <AntButton
                variant="default"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                {isZh ? "下一页" : "Next"}
              </AntButton>
            </div>
          </div>
        </section>
      </div>

      {/* Authentic Slide-over Right Drawer Row Editor */}
      <AntDrawer
        open={Boolean(editingRow)}
        title={
          editingRow
            ? isZh
              ? `编辑服务配置 · ${editingRow.id}`
              : `Edit Service · ${editingRow.id}`
            : ""
        }
        onClose={() => setEditingRow(null)}
        footer={
          <>
            <AntButton variant="default" onClick={() => setEditingRow(null)}>
              {isZh ? "取消" : "Cancel"}
            </AntButton>
            <AntButton variant="primary" onClick={handleSaveDrawer}>
              {isZh ? "保存更改" : "Save Changes"}
            </AntButton>
          </>
        }
      >
        <div className="space-y-4">
          <AntAlert
            type="info"
            message={
              isZh
                ? "在线修改生产服务参数"
                : "Update production service parameters"
            }
            description={
              isZh
                ? "保存后的配额与状态将立即生效并同步至治理列表。"
                : "Saved quotas and operational status apply immediately to the service registry."
            }
          />

          <AntInputField
            id="ant-drawer-name"
            required
            label={isZh ? "服务显示名称" : "Service display name"}
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            status={draftName.trim().length >= 2 ? "success" : "error"}
            feedback={
              draftName.trim().length >= 2
                ? isZh
                  ? "名称格式有效。"
                  : "Valid service display name."
                : isZh
                  ? "服务名称至少包含 2 个字符。"
                  : "Enter at least 2 characters."
            }
          />

          <AntInputField
            id="ant-drawer-owner"
            label={isZh ? "值班负责人" : "Service owner"}
            value={draftOwner}
            onChange={(e) => setDraftOwner(e.target.value)}
          />

          <AntInputField
            id="ant-drawer-qps"
            required
            label={isZh ? "峰值 QPS 配额" : "Peak QPS quota"}
            value={draftQps}
            onChange={(e) => setDraftQps(e.target.value)}
            status={draftQpsStatus}
            feedback={
              draftQpsStatus === "warning"
                ? isZh
                  ? "预警：超过 5000 QPS 建议启用弹性副本。"
                  : "Warning: over 5000 QPS triggers auto-scaling policy."
                : draftQpsStatus === "error"
                  ? isZh
                    ? "请输入大于 0 的有效数值。"
                    : "Enter a positive numeric value."
                  : isZh
                    ? "配额处于推荐安全阈值内。"
                    : "Within recommended safe capacity."
            }
          />

          <div className="space-y-1.5">
            <label
              htmlFor="ant-drawer-status"
              className="block text-xs font-medium text-[var(--ant-text)] sm:text-sm"
            >
              {isZh ? "运行状态" : "Operational status"}
            </label>
            <select
              id="ant-drawer-status"
              value={draftStatus}
              onChange={(e) => setDraftStatus(e.target.value as AntStatusKind)}
              style={{ height: "var(--ant-control-h)" }}
              className="ant-input w-full px-3 text-sm"
            >
              <option value="processing">{statusLabel("processing")}</option>
              <option value="success">{statusLabel("success")}</option>
              <option value="warning">{statusLabel("warning")}</option>
              <option value="error">{statusLabel("error")}</option>
              <option value="default">{statusLabel("default")}</option>
            </select>
          </div>
        </div>
      </AntDrawer>
    </AntThemeScope>
  );
}
