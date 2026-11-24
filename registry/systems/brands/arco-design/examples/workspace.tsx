import { Check, Filter, Plus, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";
import {
  ArcoAlert,
  ArcoButton,
  ArcoCard,
  ArcoProHeader,
  ArcoTag,
  type ArcoTone,
} from "../primitives";

type RowStatus = "published" | "review" | "queued" | "blocked";
type TableDensity = "mini" | "small" | "default";

interface AssetRow {
  id: string;
  title: { zh: string; en: string };
  channel: { zh: string; en: string };
  owner: string;
  updated: string;
  views: string;
  status: RowStatus;
  summary: { zh: string; en: string };
}

const INITIAL_ROWS: AssetRow[] = [
  {
    id: "AST-9042",
    title: { zh: "秋季创作者激励计划落地页", en: "Autumn Creator Incentive Landing" },
    channel: { zh: "亚太主站", en: "APAC Web" },
    owner: "Chen Ming",
    updated: "14:26",
    views: "142,800",
    status: "published",
    summary: {
      zh: "已同步华东、华南与新加坡 CDN 节点，支持报名表单与激励榜单实时查询。",
      en: "Synced across East/South China and Singapore edge nodes with live leaderboard queries.",
    },
  },
  {
    id: "AST-9039",
    title: { zh: "双十一选品直播专题 Banner 组", en: "Peak Commerce Livestream Banner Pack" },
    channel: { zh: "电商频道", en: "Commerce" },
    owner: "Lin Yue",
    updated: "13:52",
    views: "38,410",
    status: "review",
    summary: {
      zh: "包含 6 套高点击率开屏与直播间贴片素材，待法务确认促销倒计时文案。",
      en: "Includes 6 splash and stream overlay banners awaiting final promotional copy approval.",
    },
  },
  {
    id: "AST-9034",
    title: { zh: "欧洲区合规隐私提示横幅", en: "EU Regional Privacy Consent Strip" },
    channel: { zh: "欧洲站点", en: "EU Portal" },
    owner: "Hanna V.",
    updated: "12:40",
    views: "64,190",
    status: "queued",
    summary: {
      zh: "适配欧盟 7 国语言 Cookie 偏好弹窗，排期于今晚 22:00 灰度 20% 流量。",
      en: "Localized across 7 EU languages; queued for 20% canary rollout at 22:00 UTC.",
    },
  },
  {
    id: "AST-9028",
    title: { zh: "创作者结算导出 CSV 字段升级", en: "Creator Payout CSV Export Upgrade" },
    channel: { zh: "财务中台", en: "FinOps" },
    owner: "Zhou Kai",
    updated: "11:15",
    views: "12,050",
    status: "blocked",
    summary: {
      zh: "因日元小数位四舍五入校验未通过暂停上线，等待对账服务补丁合并。",
      en: "Paused pending JPY rounding reconciliation patch from the ledger service.",
    },
  },
  {
    id: "AST-9021",
    title: { zh: "双语字幕批量转码模板组", en: "Bilingual Subtitle Batch Presets" },
    channel: { zh: "音视频云", en: "Media Cloud" },
    owner: "Sora T.",
    updated: "10:08",
    views: "89,320",
    status: "published",
    summary: {
      zh: "支持中英日三语 ASS/SRT 字幕自动压制与安全边距保护。",
      en: "Automated ZH/EN/JA subtitle burn-in presets with safe-area margin clamping.",
    },
  },
];

export default function ArcoWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<AssetRow[]>(INITIAL_ROWS);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | RowStatus>("all");
  const [density, setDensity] = React.useState<TableDensity>("small");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["AST-9042"]);
  const [inspectId, setInspectId] = React.useState<string | null>("AST-9039");
  const [creating, setCreating] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);

  const filtered = rows.filter((r) => {
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.title.zh.toLowerCase().includes(q) ||
      r.title.en.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const cellPad =
    density === "mini"
      ? "py-1.5 text-xs"
      : density === "small"
        ? "py-2.5 text-xs"
        : "py-3.5 text-sm";

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const approveSelected = () => {
    setRows((prev) =>
      prev.map((r) => (selectedIds.includes(r.id) ? { ...r, status: "published" } : r))
    );
    setToast(
      isZh
        ? `已批量批准 ${selectedIds.length} 条分发任务上线`
        : `Batch published ${selectedIds.length} asset(s)`
    );
  };

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `AST-${9045 + rows.length}`;
    const nextRow: AssetRow = {
      id,
      title: { zh: newTitle.trim(), en: newTitle.trim() },
      channel: { zh: "亚太主站", en: "APAC Web" },
      owner: "Chen Ming",
      updated: isZh ? "刚刚" : "Now",
      views: "0",
      status: "review",
      summary: {
        zh: "新建内容分发工单，等待运营与合规双签确认。",
        en: "Newly created distribution task awaiting ops & compliance sign-off.",
      },
    };
    setRows((prev) => [nextRow, ...prev]);
    setInspectId(id);
    setNewTitle("");
    setCreating(false);
    setToast(isZh ? `已新建分发任务 ${id}` : `Created task ${id}`);
  };

  const statusConfig = (status: RowStatus): { label: string; tone: ArcoTone } => {
    if (status === "published") return { label: isZh ? "已上线" : "Published", tone: "success" };
    if (status === "review") return { label: isZh ? "审核中" : "In Review", tone: "primary" };
    if (status === "queued") return { label: isZh ? "排队中" : "Queued", tone: "warning" };
    return { label: isZh ? "已拦截" : "Blocked", tone: "danger" };
  };

  const inspectedRow = rows.find((r) => r.id === inspectId) ?? null;

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <ArcoProHeader
        locale={locale}
        activeNav="table"
        searchValue={query}
        onSearchChange={setQuery}
        rightSlot={
          <div className="flex items-center gap-1.5">
            {(["mini", "small", "default"] as TableDensity[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDensity(d)}
                style={{
                  backgroundColor: density === d ? "var(--arc-primary-soft)" : "var(--arc-fill-2)",
                  color: density === d ? "var(--arc-primary-ink-soft)" : "var(--arc-ink-secondary)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="arc-ctrl arc-focus cursor-pointer px-2 py-1 text-xs font-medium capitalize"
              >
                {d}
              </button>
            ))}
          </div>
        }
      />

      <main className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
        {toast ? (
          <ArcoAlert
            tone="success"
            title={isZh ? "任务队列已更新" : "Queue Updated"}
            message={toast}
          />
        ) : null}

        {/* Query Filter Card */}
        <ArcoCard className="space-y-3 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative min-w-0 flex-1">
              <Search
                size={14}
                style={{ color: "var(--arc-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索工单编号、资产名称或负责人…" : "Search asset ID, title, or owner…"
                }
                style={{
                  backgroundColor: "var(--arc-fill-1)",
                  color: "var(--arc-ink)",
                  borderColor: "var(--arc-border-strong)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="arc-ctrl arc-focus w-full border py-1.5 pr-3 pl-8 text-xs sm:text-sm placeholder:text-[var(--arc-ink-muted)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Filter size={13} style={{ color: "var(--arc-ink-muted)" }} />
              {(["all", "published", "review", "queued", "blocked"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  style={{
                    backgroundColor:
                      statusFilter === st ? "var(--arc-primary)" : "var(--arc-fill-2)",
                    color:
                      statusFilter === st
                        ? "var(--arc-ink-on-primary)"
                        : "var(--arc-ink-secondary)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
                >
                  {st === "all" ? (isZh ? "全部" : "All") : statusConfig(st).label}
                </button>
              ))}
              <ArcoButton variant="primary" size="sm" onClick={() => setCreating((v) => !v)}>
                <Plus size={12} />
                <span>{isZh ? "新建任务" : "New Task"}</span>
              </ArcoButton>
            </div>
          </div>

          {creating ? (
            <form
              onSubmit={handleAddRow}
              className="flex flex-wrap items-center gap-2 border-t border-[var(--arc-border)] pt-3"
            >
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={
                  isZh ? "输入新内容分发标题，例如：冬季年货节专题页…" : "Enter asset title…"
                }
                style={{
                  backgroundColor: "var(--arc-fill-1)",
                  color: "var(--arc-ink)",
                  borderColor: "var(--arc-border-strong)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="arc-ctrl arc-focus min-w-[220px] flex-1 border px-3 py-1.5 text-xs"
              />
              <ArcoButton type="submit" variant="primary" size="sm">
                {isZh ? "加入审核队列" : "Submit to Queue"}
              </ArcoButton>
              <ArcoButton variant="secondary" size="sm" onClick={() => setCreating(false)}>
                {isZh ? "取消" : "Cancel"}
              </ArcoButton>
            </form>
          ) : null}
        </ArcoCard>

        {/* Contextual Bulk Action Strip */}
        {selectedIds.length > 0 ? (
          <div
            style={{
              backgroundColor: "var(--arc-primary-soft)",
              borderColor: "var(--arc-primary-border)",
              borderRadius: "var(--arc-radius-sm)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2 text-xs"
          >
            <span style={{ color: "var(--arc-primary-ink-soft)" }} className="font-semibold">
              {isZh
                ? `已勾选 ${selectedIds.length} 条分发任务`
                : `${selectedIds.length} item(s) selected`}
            </span>
            <div className="flex items-center gap-2">
              <ArcoButton variant="primary" size="sm" onClick={approveSelected}>
                {isZh ? "批量批准上线" : "Batch Publish"}
              </ArcoButton>
              <ArcoButton variant="secondary" size="sm" onClick={() => setSelectedIds([])}>
                {isZh ? "取消选择" : "Clear"}
              </ArcoButton>
            </div>
          </div>
        ) : null}

        {/* Table + Side Inspection Drawer */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ArcoCard
            className={`overflow-hidden ${inspectedRow ? "lg:col-span-8" : "lg:col-span-12"}`}
          >
            <div className="flex items-center justify-between border-b border-[var(--arc-border)] px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <SlidersHorizontal size={13} style={{ color: "var(--arc-primary-ink)" }} />
                <span>
                  {isZh
                    ? `分发队列 (${filtered.length}/${rows.length})`
                    : `Asset Queue (${filtered.length}/${rows.length})`}
                </span>
              </span>
              <span
                style={{ fontFamily: "var(--arc-font-mono)" }}
                className="text-[var(--arc-ink-muted)]"
              >
                {density.toUpperCase()}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2.5 px-4 py-12 text-center">
                <div className="text-sm font-semibold text-[var(--arc-ink)]">
                  {isZh ? "没有符合当前筛选条件的数据记录" : "No asset records match your filters"}
                </div>
                <p className="text-xs text-[var(--arc-ink-muted)]">
                  {isZh
                    ? "请清空搜索关键词或重置状态筛选。"
                    : "Clear your search query or reset status filters."}
                </p>
                <ArcoButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setStatusFilter("all");
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                </ArcoButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--arc-fill-1)",
                        borderColor: "var(--arc-border)",
                      }}
                      className="border-b text-[11px] font-semibold text-[var(--arc-ink-muted)]"
                    >
                      <th className="w-10 px-3 py-2.5" aria-label="Select" />
                      <th className="px-3 py-2.5">{isZh ? "编号 / 资产名称" : "ID / Asset"}</th>
                      <th className="px-3 py-2.5">{isZh ? "渠道" : "Channel"}</th>
                      <th className="px-3 py-2.5">{isZh ? "曝光量" : "Views"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3 py-2.5">{isZh ? "操作" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arc-border)]">
                    {filtered.map((row) => {
                      const checked = selectedIds.includes(row.id);
                      const cfg = statusConfig(row.status);
                      return (
                        <tr
                          key={row.id}
                          style={{
                            backgroundColor: checked
                              ? "var(--arc-primary-soft)"
                              : "var(--arc-bg-surface)",
                          }}
                          className="arc-ctrl"
                        >
                          <td className={`px-3 ${cellPad}`}>
                            <button
                              type="button"
                              aria-label={`Select ${row.id}`}
                              onClick={() => toggleSelect(row.id)}
                              style={{
                                backgroundColor: checked
                                  ? "var(--arc-primary)"
                                  : "var(--arc-bg-surface)",
                                borderColor: checked
                                  ? "var(--arc-primary)"
                                  : "var(--arc-border-strong)",
                                borderRadius: "var(--arc-radius-xs)",
                              }}
                              className="arc-ctrl arc-focus flex h-4 w-4 cursor-pointer items-center justify-center border"
                            >
                              {checked ? (
                                <Check
                                  size={11}
                                  strokeWidth={3}
                                  style={{ color: "var(--arc-ink-on-primary)" }}
                                />
                              ) : null}
                            </button>
                          </td>
                          <td className={`px-3 ${cellPad}`}>
                            <div className="font-semibold text-[var(--arc-ink)]">
                              {row.title[locale]}
                            </div>
                            <div
                              style={{ fontFamily: "var(--arc-font-mono)" }}
                              className="arc-tabular text-[11px] text-[var(--arc-ink-muted)]"
                            >
                              {row.id} · {row.owner}
                            </div>
                          </td>
                          <td className={`px-3 text-[var(--arc-ink-secondary)] ${cellPad}`}>
                            {row.channel[locale]}
                          </td>
                          <td
                            style={{ fontFamily: "var(--arc-font-mono)" }}
                            className={`arc-tabular px-3 font-medium ${cellPad}`}
                          >
                            {row.views}
                          </td>
                          <td className={`px-3 ${cellPad}`}>
                            <ArcoTag tone={cfg.tone}>{cfg.label}</ArcoTag>
                          </td>
                          <td className={`px-3 ${cellPad}`}>
                            <ArcoButton
                              variant="text"
                              size="sm"
                              onClick={() => setInspectId(row.id)}
                            >
                              {isZh ? "详情" : "Inspect"}
                            </ArcoButton>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </ArcoCard>

          {inspectedRow ? (
            <ArcoCard className="arc-drawer-in space-y-4 p-4 lg:col-span-4">
              <div className="flex items-center justify-between border-b border-[var(--arc-border)] pb-3">
                <div>
                  <div
                    style={{ fontFamily: "var(--arc-font-mono)" }}
                    className="text-xs font-semibold text-[var(--arc-primary-ink)]"
                  >
                    {inspectedRow.id}
                  </div>
                  <div className="text-sm font-bold">{inspectedRow.title[locale]}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectId(null)}
                  aria-label="Close inspector"
                  style={{ borderRadius: "var(--arc-radius-xs)" }}
                  className="arc-ctrl arc-focus cursor-pointer p-1 text-[var(--arc-ink-muted)]"
                >
                  <X size={15} />
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
                {inspectedRow.summary[locale]}
              </p>

              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[var(--arc-ink-muted)]">{isZh ? "负责成员" : "Owner"}</dt>
                  <dd className="font-medium">{inspectedRow.owner}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--arc-ink-muted)]">{isZh ? "发布渠道" : "Channel"}</dt>
                  <dd className="font-medium">{inspectedRow.channel[locale]}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--arc-ink-muted)]">{isZh ? "最近更新" : "Updated"}</dt>
                  <dd
                    style={{ fontFamily: "var(--arc-font-mono)" }}
                    className="arc-tabular font-medium"
                  >
                    {inspectedRow.updated}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--arc-ink-muted)]">{isZh ? "当前状态" : "Status"}</dt>
                  <dd>
                    <ArcoTag tone={statusConfig(inspectedRow.status).tone}>
                      {statusConfig(inspectedRow.status).label}
                    </ArcoTag>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2 border-t border-[var(--arc-border)] pt-3">
                <ArcoButton
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    setRows((prev) =>
                      prev.map((r) =>
                        r.id === inspectedRow.id ? { ...r, status: "published" } : r
                      )
                    );
                    setToast(
                      isZh ? `已批准 ${inspectedRow.id} 上线` : `Approved ${inspectedRow.id}`
                    );
                  }}
                >
                  {isZh ? "批准发布" : "Approve"}
                </ArcoButton>
                <ArcoButton
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setRows((prev) =>
                      prev.map((r) => (r.id === inspectedRow.id ? { ...r, status: "blocked" } : r))
                    );
                    setToast(isZh ? `已拦截 ${inspectedRow.id}` : `Blocked ${inspectedRow.id}`);
                  }}
                >
                  {isZh ? "拦截" : "Block"}
                </ArcoButton>
              </div>
            </ArcoCard>
          ) : null}
        </div>
      </main>
    </div>
  );
}
