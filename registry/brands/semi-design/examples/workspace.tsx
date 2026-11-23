import * as React from "react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Filter,
  RotateCcw,
  Search,
  ShieldCheck,
  Tag,
  X,
} from "lucide-react";
import {
  OrbitMark,
  SemiButton,
  SemiCard,
  SemiCheckbox,
  SemiIcon,
  SemiTag,
  type SemiTagTone,
} from "../primitives";

type WorkflowStatus = "pending" | "approved" | "review" | "blocked";
type WorkflowTag = "Prod" | "IAM" | "DSM" | "Billing";

interface WorkflowRecord {
  id: string;
  title: { zh: string; en: string };
  tenant: string;
  owner: string;
  status: WorkflowStatus;
  tags: WorkflowTag[];
  impact: { zh: string; en: string };
  updatedAt: { zh: string; en: string };
  summary: { zh: string; en: string };
  approvers: string[];
}

const INITIAL_RECORDS: WorkflowRecord[] = [
  {
    id: "REQ-4082",
    title: { zh: "亚太区结算集群 RBAC 策略扩容", en: "APAC Settlement RBAC Policy Rollout" },
    tenant: "orbit-apac-fin",
    owner: "Chen Ming",
    status: "pending",
    tags: ["Prod", "IAM"],
    impact: { zh: "影响 142 个服务账号", en: "142 service accounts" },
    updatedAt: { zh: "10 分钟前", en: "10m ago" },
    summary: {
      zh: "将只读审计角色与财务审批角色解耦，并在 Prod 节点强制启用短期凭证轮换。",
      en: "Decouples read-only audit roles from treasury approvers and enforces short-lived Prod tokens.",
    },
    approvers: ["Lin Wei (SecOps)", "Gao Yun (FinOps)"],
  },
  {
    id: "REQ-4079",
    title: { zh: "Feishu Teal 多主题 DSM 令牌发布", en: "Feishu Teal DSM Token Release v2.4" },
    tenant: "orbit-design-sys",
    owner: "Su Qian",
    status: "review",
    tags: ["DSM", "Prod"],
    impact: { zh: "同步 18 个中台子应用", en: "18 console micro-apps" },
    updatedAt: { zh: "34 分钟前", en: "34m ago" },
    summary: {
      zh: "更新深色模式下的次级文字对比度与四级透明填充色阶，回归对比度测试全部通过。",
      en: "Refines dark-mode secondary ink contrast and 4-step alpha fill tokens across all 18 console apps.",
    },
    approvers: ["Zhou Kai (Design)", "Han Lu (FE Infra)"],
  },
  {
    id: "REQ-4074",
    title: { zh: "欧洲大客户阶梯计费配额调整", en: "EMEA Enterprise Tier Billing Quota Update" },
    tenant: "orbit-eu-west",
    owner: "M. Lindholm",
    status: "approved",
    tags: ["Billing"],
    impact: { zh: "月度 API 配额提升至 50M", en: "50M monthly API quota" },
    updatedAt: { zh: "2 小时前", en: "2h ago" },
    summary: {
      zh: "已完成法务与财务双签，自动同步至计费网关并开启 85% 用量预警通知。",
      en: "Signed off by Legal and Finance; synced to metering gateway with 85% threshold alerts.",
    },
    approvers: ["R. Patel (Billing)", "Gao Yun (FinOps)"],
  },
  {
    id: "REQ-4068",
    title: { zh: "旧版 SAML 1.1 回调白名单清理", en: "Legacy SAML 1.1 Callback Deprecation" },
    tenant: "orbit-core-sso",
    owner: "Wu Fan",
    status: "blocked",
    tags: ["IAM", "Prod"],
    impact: { zh: "存在 2 个未迁移旧租户", en: "2 unmigrated tenants" },
    updatedAt: { zh: "昨天 17:40", en: "Yesterday 17:40" },
    summary: {
      zh: "自动预检发现两家外部供应商仍依赖旧回调地址，已暂时阻断发布等待迁移完成。",
      en: "Preflight check detected two external vendors still calling legacy callback endpoints.",
    },
    approvers: ["Lin Wei (SecOps)"],
  },
  {
    id: "REQ-4061",
    title: { zh: "Studio Indigo 暗黑仪表盘令牌包", en: "Studio Indigo Dark Dashboard Skin Pack" },
    tenant: "orbit-ai-ops",
    owner: "Tang Jie",
    status: "pending",
    tags: ["DSM"],
    impact: { zh: "覆盖 AI 评测工作台", en: "AI evaluation workbench" },
    updatedAt: { zh: "昨天 11:15", en: "Yesterday 11:15" },
    summary: {
      zh: "为高密度模型日志面板注入 Studio Indigo 主强调色并保持中性表格底色不变。",
      en: "Applies Studio Indigo primary accent to model evaluation tables while preserving neutral rows.",
    },
    approvers: ["Zhou Kai (Design)"],
  },
];

const STATUS_META: Record<
  WorkflowStatus,
  { tone: SemiTagTone; zh: string; en: string }
> = {
  pending: { tone: "warning", zh: "待审批", en: "Pending" },
  review: { tone: "primary", zh: "复核中", en: "In Review" },
  approved: { tone: "success", zh: "已批准", en: "Approved" },
  blocked: { tone: "danger", zh: "已拦截", en: "Blocked" },
};

export default function SemiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [records, setRecords] = React.useState<WorkflowRecord[]>(INITIAL_RECORDS);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | WorkflowStatus>("all");
  const [tagFilter, setTagFilter] = React.useState<WorkflowTag | null>(null);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["REQ-4082", "REQ-4079"]);
  const [drawerId, setDrawerId] = React.useState<string | null>("REQ-4082");
  const [bulkBusy, setBulkBusy] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const filtered = records.filter((row) => {
    if (statusFilter !== "all" && row.status !== statusFilter) return false;
    if (tagFilter && !row.tags.includes(tagFilter)) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${row.id} ${row.title.zh} ${row.title.en} ${row.tenant} ${row.owner}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const visibleIds = filtered.map((r) => r.id);
  const selectedVisibleCount = visibleIds.filter((id) => selectedIds.includes(id)).length;
  const allVisibleSelected = visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const someVisibleSelected = selectedVisibleCount > 0 && !allVisibleSelected;

  const activeDrawerRecord = records.find((r) => r.id === drawerId) ?? null;

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateStatus = (ids: string[], nextStatus: WorkflowStatus) => {
    setBulkBusy(true);
    window.setTimeout(() => {
      setRecords((prev) =>
        prev.map((row) => (ids.includes(row.id) ? { ...row, status: nextStatus } : row))
      );
      setBulkBusy(false);
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
      setToast(
        isZh
          ? `已将 ${ids.length} 条变更单更新为「${STATUS_META[nextStatus].zh}」`
          : `Updated ${ids.length} workflow(s) to ${STATUS_META[nextStatus].en}`
      );
    }, 260);
  };

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
    setTagFilter(null);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Console Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OrbitMark className="h-7 w-7" />
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-[-0.02em] text-[var(--smi-ink)]">
                {isZh ? "星环变更审批数据台" : "OrbitAdmin Change Approval Table"}
              </h1>
              <p className="truncate text-xs text-[var(--smi-ink-muted)]">
                {isZh
                  ? "支持批量多选操作、组合标签筛选与右侧审批工作流抽屉"
                  : "Bulk row selection, multi-tag filters, empty-state recovery & workflow drawer"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SemiButton variant="outline" size="sm" onClick={resetFilters}>
              <SemiIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置视图" : "Reset view"}</span>
            </SemiButton>
            <SemiButton
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast(isZh ? "已导出当前筛选视图 CSV" : "Exported filtered view to CSV")
              }
            >
              <SemiIcon icon={Download} size="xs" />
              <span>{isZh ? "导出 CSV" : "Export CSV"}</span>
            </SemiButton>
          </div>
        </div>

        {/* Filter Toolbar Card */}
        <SemiCard className="space-y-3 p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative min-w-0 flex-1 lg:max-w-sm">
              <SemiIcon
                icon={Search}
                size="xs"
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--smi-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索单号、标题、租户或负责人…" : "Search ID, title, tenant, owner…"
                }
                style={{
                  backgroundColor: "var(--smi-fill-0)",
                  borderColor: "var(--smi-border-strong)",
                  borderRadius: "var(--smi-radius-sm)",
                  color: "var(--smi-ink)",
                }}
                className="smi-ctrl smi-input-focus w-full border py-1.5 pr-3 pl-8 text-xs font-medium outline-none"
              />
            </div>

            {/* Status Segmented Tabs */}
            <div className="flex flex-wrap items-center gap-1">
              {(["all", "pending", "review", "approved", "blocked"] as const).map((st) => {
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor: active ? "var(--smi-primary-soft)" : "var(--smi-fill-0)",
                      color: active ? "var(--smi-primary)" : "var(--smi-ink-secondary)",
                      borderRadius: "var(--smi-radius-xs)",
                    }}
                    className="smi-ctrl cursor-pointer px-2.5 py-1 text-xs font-semibold hover:bg-[var(--smi-fill-1)]"
                  >
                    {st === "all"
                      ? isZh
                        ? `全部 (${records.length})`
                        : `All (${records.length})`
                      : isZh
                        ? STATUS_META[st].zh
                        : STATUS_META[st].en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tag Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--smi-border)] pt-2.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--smi-ink-muted)]">
              <SemiIcon icon={Tag} size="xs" />
              <span>{isZh ? "标签筛选：" : "Tags:"}</span>
            </span>
            {(["Prod", "IAM", "DSM", "Billing"] as WorkflowTag[]).map((tg) => {
              const active = tagFilter === tg;
              return (
                <button
                  key={tg}
                  type="button"
                  onClick={() => setTagFilter(active ? null : tg)}
                  style={{
                    backgroundColor: active ? "var(--smi-primary)" : "var(--smi-fill-1)",
                    color: active ? "var(--smi-ink-on-primary)" : "var(--smi-ink-secondary)",
                    borderRadius: "var(--smi-radius-xs)",
                  }}
                  className="smi-ctrl cursor-pointer px-2 py-0.5 text-[11px] font-semibold"
                >
                  {tg}
                </button>
              );
            })}
            {query || statusFilter !== "all" || tagFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto cursor-pointer text-[11px] font-semibold text-[var(--smi-primary)] hover:underline"
              >
                {isZh ? "清空全部筛选" : "Clear filters"}
              </button>
            ) : null}
          </div>
        </SemiCard>

        {/* Contextual Bulk Action Bar */}
        {selectedIds.length > 0 ? (
          <div
            style={{
              backgroundColor: "var(--smi-primary-soft)",
              borderColor: "var(--smi-primary-border)",
              borderRadius: "var(--smi-radius-sm)",
            }}
            className="smi-fade-up flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
          >
            <div className="font-semibold text-[var(--smi-primary)]">
              {isZh
                ? `已选择 ${selectedIds.length} 条变更审批单`
                : `${selectedIds.length} workflow(s) selected`}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SemiButton
                variant="primary"
                size="sm"
                loading={bulkBusy}
                onClick={() => updateStatus(selectedIds, "approved")}
              >
                <SemiIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "批量批准" : "Batch Approve"}</span>
              </SemiButton>
              <SemiButton
                variant="danger"
                size="sm"
                disabled={bulkBusy}
                onClick={() => updateStatus(selectedIds, "blocked")}
              >
                <span>{isZh ? "批量拦截" : "Block Selected"}</span>
              </SemiButton>
              <SemiButton
                variant="tertiary"
                size="sm"
                onClick={() => setSelectedIds([])}
              >
                <span>{isZh ? "取消选择" : "Deselect"}</span>
              </SemiButton>
            </div>
          </div>
        ) : null}

        {toast ? (
          <div
            style={{
              backgroundColor: "var(--smi-success-soft)",
              color: "var(--smi-success-ink)",
              borderRadius: "var(--smi-radius-sm)",
            }}
            className="smi-fade-up flex items-center justify-between gap-2 px-3 py-2 text-xs font-semibold"
          >
            <span className="inline-flex items-center gap-1.5">
              <SemiIcon icon={CheckCircle2} size="xs" />
              <span>{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label={isZh ? "关闭提示" : "Dismiss"}
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <SemiIcon icon={X} size="xs" />
            </button>
          </div>
        ) : null}

        {/* Main Split: Dense Enterprise Data Table + Slide-Over Workflow Drawer */}
        <section className="grid items-start gap-4 lg:grid-cols-12">
          <SemiCard
            className={`min-w-0 overflow-hidden ${
              activeDrawerRecord ? "lg:col-span-8" : "lg:col-span-12"
            }`}
          >
            {/* Table Header */}
            <div
              style={{
                backgroundColor: "var(--smi-fill-0)",
                borderColor: "var(--smi-border)",
              }}
              className="flex items-center gap-3 border-b px-3.5 py-2.5 text-[11px] font-semibold text-[var(--smi-ink-muted)]"
            >
              <SemiCheckbox
                checked={allVisibleSelected}
                indeterminate={someVisibleSelected}
                onChange={toggleAllVisible}
                ariaLabel={isZh ? "全选当前列表" : "Select all visible rows"}
              />
              <span className="w-20 shrink-0">{isZh ? "单号" : "ID"}</span>
              <span className="min-w-0 flex-1">{isZh ? "变更主题与标签" : "Change & Tags"}</span>
              <span className="hidden w-24 shrink-0 sm:block">{isZh ? "负责人" : "Owner"}</span>
              <span className="w-20 shrink-0 text-right">{isZh ? "状态" : "Status"}</span>
            </div>

            {filtered.length === 0 ? (
              /* Empty State with One-Click Recovery */
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <div
                  style={{
                    backgroundColor: "var(--smi-fill-1)",
                    color: "var(--smi-ink-muted)",
                    borderRadius: "var(--smi-radius-md)",
                  }}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <SemiIcon icon={Filter} size="lg" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[var(--smi-ink)]">
                    {isZh ? "未找到匹配的审批变更单" : "No matching workflow records"}
                  </div>
                  <p className="max-w-sm text-xs text-[var(--smi-ink-muted)]">
                    {isZh
                      ? "当前关键词或标签组合未命中任何记录。点击下方按钮即可恢复全部中台审批记录。"
                      : "Your active search query or tag filters excluded every record. Reset filters to restore the full queue."}
                  </p>
                </div>
                <SemiButton variant="primary" size="sm" onClick={resetFilters}>
                  <SemiIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置全部筛选条件" : "Reset all filters"}</span>
                </SemiButton>
              </div>
            ) : (
              <div className="divide-y divide-[var(--smi-border)]">
                {filtered.map((row) => {
                  const checked = selectedIds.includes(row.id);
                  const inspecting = drawerId === row.id;
                  const meta = STATUS_META[row.status];
                  return (
                    <div
                      key={row.id}
                      style={{
                        backgroundColor: inspecting
                          ? "var(--smi-primary-soft)"
                          : checked
                            ? "var(--smi-fill-0)"
                            : "transparent",
                      }}
                      className="smi-ctrl flex items-center gap-3 px-3.5 py-3 text-xs hover:bg-[var(--smi-fill-0)]"
                    >
                      <SemiCheckbox
                        checked={checked}
                        onChange={() => toggleRow(row.id)}
                        ariaLabel={`Select ${row.id}`}
                      />
                      <button
                        type="button"
                        onClick={() => setDrawerId(row.id)}
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                      >
                        <span
                          style={{ fontFamily: "var(--smi-font-mono)" }}
                          className="smi-tabular w-20 shrink-0 font-semibold text-[var(--smi-primary)]"
                        >
                          {row.id}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="truncate font-semibold text-[var(--smi-ink)]">
                            {row.title[locale]}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              style={{ fontFamily: "var(--smi-font-mono)" }}
                              className="text-[10.5px] text-[var(--smi-ink-muted)]"
                            >
                              {row.tenant}
                            </span>
                            {row.tags.map((t) => (
                              <SemiTag key={t} tone="neutral">
                                {t}
                              </SemiTag>
                            ))}
                          </div>
                        </div>
                        <span className="hidden w-24 shrink-0 truncate text-[var(--smi-ink-secondary)] sm:block">
                          {row.owner}
                        </span>
                        <div className="flex w-20 shrink-0 items-center justify-end gap-1">
                          <SemiTag tone={meta.tone} dot>
                            {isZh ? meta.zh : meta.en}
                          </SemiTag>
                          <SemiIcon
                            icon={ChevronRight}
                            size="xs"
                            className="hidden text-[var(--smi-ink-muted)] sm:block"
                          />
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </SemiCard>

          {/* Slide-Over Workflow Inspection Drawer */}
          {activeDrawerRecord ? (
            <aside
              style={{
                backgroundColor: "var(--smi-bg-drawer)",
                borderColor: "var(--smi-border-strong)",
                borderRadius: "var(--smi-radius-md)",
                boxShadow: "var(--smi-shadow-elevated)",
              }}
              className="smi-drawer-in min-w-0 space-y-4 border p-4 lg:col-span-4"
            >
              <div className="flex items-start justify-between gap-2 border-b border-[var(--smi-border)] pb-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ fontFamily: "var(--smi-font-mono)" }}
                      className="text-xs font-bold text-[var(--smi-primary)]"
                    >
                      {activeDrawerRecord.id}
                    </span>
                    <SemiTag tone={STATUS_META[activeDrawerRecord.status].tone} dot>
                      {isZh
                        ? STATUS_META[activeDrawerRecord.status].zh
                        : STATUS_META[activeDrawerRecord.status].en}
                    </SemiTag>
                  </div>
                  <h2 className="text-sm font-bold text-[var(--smi-ink)]">
                    {activeDrawerRecord.title[locale]}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerId(null)}
                  aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                  style={{ borderRadius: "var(--smi-radius-xs)" }}
                  className="smi-ctrl shrink-0 cursor-pointer p-1 text-[var(--smi-ink-muted)] hover:bg-[var(--smi-fill-1)] hover:text-[var(--smi-ink)]"
                >
                  <SemiIcon icon={X} size="sm" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p className="leading-relaxed text-[var(--smi-ink-secondary)]">
                  {activeDrawerRecord.summary[locale]}
                </p>

                <div
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="grid grid-cols-2 gap-2.5 p-3"
                >
                  <div>
                    <div className="text-[10.5px] text-[var(--smi-ink-muted)]">
                      {isZh ? "影响范围" : "Impact Scope"}
                    </div>
                    <div className="mt-0.5 font-semibold text-[var(--smi-ink)]">
                      {activeDrawerRecord.impact[locale]}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] text-[var(--smi-ink-muted)]">
                      {isZh ? "最近更新" : "Updated"}
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[var(--smi-ink)]">
                      <SemiIcon icon={Clock} size="xs" />
                      <span>{activeDrawerRecord.updatedAt[locale]}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[var(--smi-ink-muted)]">
                    {isZh ? "审批节点链路" : "Approval Chain"}
                  </div>
                  {activeDrawerRecord.approvers.map((person) => (
                    <div
                      key={person}
                      style={{
                        borderColor: "var(--smi-border)",
                        borderRadius: "var(--smi-radius-xs)",
                      }}
                      className="flex items-center justify-between border px-2.5 py-2"
                    >
                      <span className="font-medium text-[var(--smi-ink)]">{person}</span>
                      <SemiTag
                        tone={activeDrawerRecord.status === "approved" ? "success" : "neutral"}
                      >
                        {activeDrawerRecord.status === "approved"
                          ? isZh
                            ? "已通过"
                            : "Signed"
                          : isZh
                            ? "待签核"
                            : "Queued"}
                      </SemiTag>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--smi-border)] pt-3">
                <SemiButton
                  variant="primary"
                  size="sm"
                  loading={bulkBusy}
                  className="flex-1"
                  onClick={() => updateStatus([activeDrawerRecord.id], "approved")}
                >
                  <SemiIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "批准发布" : "Approve"}</span>
                </SemiButton>
                <SemiButton
                  variant="danger"
                  size="sm"
                  disabled={bulkBusy}
                  onClick={() => updateStatus([activeDrawerRecord.id], "blocked")}
                >
                  <span>{isZh ? "驳回拦截" : "Block"}</span>
                </SemiButton>
              </div>
            </aside>
          ) : null}
        </section>
      </div>
    </div>
  );
}
