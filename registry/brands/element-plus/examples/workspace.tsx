import {
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FolderTree,
  RotateCcw,
  Search,
  Square,
} from "lucide-react";
import * as React from "react";
import { ElpButton, ElpCard, ElpTag, QingzhouMark, type ElpTone } from "../primitives";

type DeptId = "all" | "east" | "east-scm" | "east-fin" | "south" | "south-retail";
type RecordStatus = "active" | "pending" | "frozen";

interface OrderRecord {
  id: string;
  title: { zh: string; en: string };
  deptId: Exclude<DeptId, "all" | "east" | "south">;
  deptLabel: { zh: string; en: string };
  owner: string;
  amount: string;
  updatedAt: string;
  status: RecordStatus;
}

const INITIAL_ROWS: OrderRecord[] = [
  {
    id: "PO-8841",
    title: { zh: "华东保税仓自动化分拣备件", en: "East Hub Automated Sorter Spares" },
    deptId: "east-scm",
    deptLabel: { zh: "华东 · 供应链", en: "East · Supply" },
    owner: "Lin Zhou",
    amount: "¥148,600",
    updatedAt: "2026-11-22 14:20",
    status: "active",
  },
  {
    id: "PO-8842",
    title: { zh: "上海核算中心税务审计接口升级", en: "Shanghai Tax Audit API Upgrade" },
    deptId: "east-fin",
    deptLabel: { zh: "华东 · 财务部", en: "East · Finance" },
    owner: "Sun Yan",
    amount: "¥62,400",
    updatedAt: "2026-11-22 11:05",
    status: "pending",
  },
  {
    id: "PO-8845",
    title: { zh: "广深直营门店冷柜温控传感器", en: "South Retail Cold-Chain Sensors" },
    deptId: "south-retail",
    deptLabel: { zh: "华南 · 门店履约", en: "South · Retail" },
    owner: "Gao Rui",
    amount: "¥94,200",
    updatedAt: "2026-11-21 17:48",
    status: "frozen",
  },
  {
    id: "PO-8849",
    title: { zh: "昆山前置仓高密度托盘采购", en: "Kunshan Warehouse High-Density Pallets" },
    deptId: "east-scm",
    deptLabel: { zh: "华东 · 供应链", en: "East · Supply" },
    owner: "Chen Wei",
    amount: "¥215,000",
    updatedAt: "2026-11-21 09:32",
    status: "active",
  },
  {
    id: "PO-8853",
    title: { zh: "珠三角门店收银终端续保服务", en: "PRD Retail POS Hardware Renewal" },
    deptId: "south-retail",
    deptLabel: { zh: "华南 · 门店履约", en: "South · Retail" },
    owner: "Zhao Qi",
    amount: "¥38,900",
    updatedAt: "2026-11-20 16:15",
    status: "pending",
  },
];

export default function ElementPlusWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<OrderRecord[]>(INITIAL_ROWS);
  const [selectedDept, setSelectedDept] = React.useState<DeptId>("all");
  const [eastExpanded, setEastExpanded] = React.useState(true);
  const [southExpanded, setSouthExpanded] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState<"all" | RecordStatus>("all");
  const [query, setQuery] = React.useState("");
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["PO-8842"]);
  const [activeId, setActiveId] = React.useState<string>("PO-8841");

  const visible = rows.filter((row) => {
    const matchDept =
      selectedDept === "all" ||
      row.deptId === selectedDept ||
      (selectedDept === "east" && (row.deptId === "east-scm" || row.deptId === "east-fin")) ||
      (selectedDept === "south" && row.deptId === "south-retail");
    const matchStatus = statusFilter === "all" || row.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      row.id.toLowerCase().includes(q) ||
      row.title.zh.toLowerCase().includes(q) ||
      row.title.en.toLowerCase().includes(q) ||
      row.owner.toLowerCase().includes(q);
    return matchDept && matchStatus && matchQuery;
  });

  const inspected = rows.find((r) => r.id === activeId) ?? rows[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const batchSetStatus = (nextStatus: RecordStatus) => {
    if (checkedIds.length === 0) return;
    setRows((prev) =>
      prev.map((row) => (checkedIds.includes(row.id) ? { ...row, status: nextStatus } : row))
    );
  };

  const resetFilters = () => {
    setSelectedDept("all");
    setStatusFilter("all");
    setQuery("");
  };

  const statusMeta = (status: RecordStatus): { label: string; tone: ElpTone } => {
    if (status === "active") return { label: isZh ? "已生效" : "Active", tone: "success" };
    if (status === "pending") return { label: isZh ? "待审批" : "Pending", tone: "warning" };
    return { label: isZh ? "已冻结" : "Frozen", tone: "danger" };
  };

  return (
    <div
      style={{
        backgroundColor: "var(--elp-bg-page)",
        color: "var(--elp-ink)",
        fontFamily: "var(--elp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--elp-bg)",
          borderColor: "var(--elp-border-light)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <QingzhouMark className="h-6 w-6" />
            <h1 className="text-sm font-bold sm:text-base">
              {isZh ? "青舟组织树与采购 CRUD 控制台" : "Department Tree & PO CRUD Console"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ElpButton
              variant="plain"
              size="sm"
              disabled={checkedIds.length === 0}
              onClick={() => batchSetStatus("active")}
            >
              {isZh ? `批量生效 (${checkedIds.length})` : `Approve (${checkedIds.length})`}
            </ElpButton>
            <ElpButton
              variant="danger"
              size="sm"
              disabled={checkedIds.length === 0}
              onClick={() => batchSetStatus("frozen")}
            >
              {isZh ? "批量冻结" : "Freeze Selected"}
            </ElpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
        {/* Left Classic Element Plus Department Tree Filter Panel */}
        <ElpCard
          className="lg:col-span-3"
          header={
            <span className="inline-flex items-center gap-1.5">
              <FolderTree size={14} style={{ color: "var(--elp-primary-ink)" }} />
              <span>{isZh ? "组织架构树" : "Org Tree Filter"}</span>
            </span>
          }
          bodyClassName="p-3"
        >
          <div className="space-y-1 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              style={{
                backgroundColor: selectedDept === "all" ? "var(--elp-primary-soft)" : "transparent",
                color: selectedDept === "all" ? "var(--elp-primary-ink)" : "var(--elp-ink)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="elp-ctrl elp-focus flex w-full cursor-pointer items-center justify-between px-2.5 py-1.5 text-left font-medium"
            >
              <span>{isZh ? "全部组织节点" : "All Departments"}</span>
              <span className="elp-tabular text-xs text-[var(--elp-ink-muted)]">{rows.length}</span>
            </button>

            {/* East Region Branch */}
            <div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Toggle East Region"
                  onClick={() => setEastExpanded((v) => !v)}
                  className="elp-focus cursor-pointer p-1 text-[var(--elp-ink-muted)]"
                >
                  {eastExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDept("east")}
                  style={{
                    backgroundColor:
                      selectedDept === "east" ? "var(--elp-primary-soft)" : "transparent",
                    color: selectedDept === "east" ? "var(--elp-primary-ink)" : "var(--elp-ink)",
                    borderRadius: "var(--elp-radius-sm)",
                  }}
                  className="elp-ctrl elp-focus flex-1 cursor-pointer px-2 py-1.5 text-left font-medium"
                >
                  {isZh ? "华东大区" : "East Region"}
                </button>
              </div>
              {eastExpanded ? (
                <div
                  style={{ borderColor: "var(--elp-border-lighter)" }}
                  className="ml-4 space-y-1 border-l pl-2"
                >
                  {(
                    [
                      { id: "east-scm", zh: "供应链中心", en: "Supply Chain" },
                      { id: "east-fin", zh: "财务核算部", en: "Finance Ledger" },
                    ] as const
                  ).map((leaf) => (
                    <button
                      key={leaf.id}
                      type="button"
                      onClick={() => setSelectedDept(leaf.id)}
                      style={{
                        backgroundColor:
                          selectedDept === leaf.id ? "var(--elp-primary-soft)" : "transparent",
                        color:
                          selectedDept === leaf.id
                            ? "var(--elp-primary-ink)"
                            : "var(--elp-ink-regular)",
                        borderRadius: "var(--elp-radius-sm)",
                      }}
                      className="elp-ctrl elp-focus block w-full cursor-pointer px-2.5 py-1.5 text-left text-xs"
                    >
                      {isZh ? leaf.zh : leaf.en}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* South Region Branch */}
            <div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Toggle South Region"
                  onClick={() => setSouthExpanded((v) => !v)}
                  className="elp-focus cursor-pointer p-1 text-[var(--elp-ink-muted)]"
                >
                  {southExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDept("south")}
                  style={{
                    backgroundColor:
                      selectedDept === "south" ? "var(--elp-primary-soft)" : "transparent",
                    color: selectedDept === "south" ? "var(--elp-primary-ink)" : "var(--elp-ink)",
                    borderRadius: "var(--elp-radius-sm)",
                  }}
                  className="elp-ctrl elp-focus flex-1 cursor-pointer px-2 py-1.5 text-left font-medium"
                >
                  {isZh ? "华南大区" : "South Region"}
                </button>
              </div>
              {southExpanded ? (
                <div
                  style={{ borderColor: "var(--elp-border-lighter)" }}
                  className="ml-4 space-y-1 border-l pl-2"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDept("south-retail")}
                    style={{
                      backgroundColor:
                        selectedDept === "south-retail" ? "var(--elp-primary-soft)" : "transparent",
                      color:
                        selectedDept === "south-retail"
                          ? "var(--elp-primary-ink)"
                          : "var(--elp-ink-regular)",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="elp-ctrl elp-focus block w-full cursor-pointer px-2.5 py-1.5 text-left text-xs"
                  >
                    {isZh ? "门店履约部" : "Retail Fulfillment"}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </ElpCard>

        {/* Right CRUD Filter Bar, Overflow-Safe Table & Row Inspector */}
        <div className="min-w-0 space-y-5 lg:col-span-9">
          <ElpCard bodyClassName="p-4">
            {/* Filter Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div
                style={{
                  height: "var(--elp-control-md)",
                  backgroundColor: "var(--elp-bg)",
                  borderColor: "var(--elp-border)",
                  borderRadius: "var(--elp-radius-sm)",
                }}
                className="elp-focus flex w-full max-w-xs items-center gap-2 border px-3"
              >
                <Search size={14} className="shrink-0 text-[var(--elp-ink-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "搜索单号、项目名或负责人..." : "Search PO ID, title, owner..."
                  }
                  className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--elp-ink)] outline-none placeholder:text-[var(--elp-ink-muted)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "active", "pending", "frozen"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor:
                        statusFilter === st ? "var(--elp-primary-soft)" : "var(--elp-bg-fill)",
                      color:
                        statusFilter === st ? "var(--elp-primary-ink)" : "var(--elp-ink-regular)",
                      borderColor:
                        statusFilter === st ? "var(--elp-primary-border)" : "transparent",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="elp-ctrl elp-focus cursor-pointer border px-2.5 py-1 text-xs font-medium"
                  >
                    {st === "all"
                      ? isZh
                        ? "全部状态"
                        : "All"
                      : st === "active"
                        ? isZh
                          ? "已生效"
                          : "Active"
                        : st === "pending"
                          ? isZh
                            ? "待审批"
                            : "Pending"
                          : isZh
                            ? "已冻结"
                            : "Frozen"}
                  </button>
                ))}
              </div>
            </div>

            {/* Structured Bordered CRUD Table */}
            <div
              style={{
                borderColor: "var(--elp-border-lighter)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="overflow-x-auto border"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--elp-bg-fill)",
                      borderColor: "var(--elp-border-lighter)",
                    }}
                    className="border-b text-xs font-semibold text-[var(--elp-ink-muted)]"
                  >
                    <th className="w-10 px-3 py-2.5">{isZh ? "选" : "Sel"}</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">{isZh ? "采购单号" : "PO ID"}</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">{isZh ? "事项名称" : "Title"}</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">{isZh ? "归属部门" : "Dept"}</th>
                    <th className="px-3 py-2.5 whitespace-nowrap text-right">
                      {isZh ? "预算金额" : "Amount"}
                    </th>
                    <th className="px-3 py-2.5 whitespace-nowrap">{isZh ? "状态" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center">
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-[var(--elp-ink-regular)]">
                            {isZh
                              ? "当前筛选条件下无匹配业务单据"
                              : "No matching purchase orders found"}
                          </p>
                          <ElpButton variant="default" size="sm" onClick={resetFilters}>
                            <RotateCcw size={12} />
                            <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                          </ElpButton>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    visible.map((row) => {
                      const isSelected = row.id === activeId;
                      const isChecked = checkedIds.includes(row.id);
                      const badge = statusMeta(row.status);
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setActiveId(row.id)}
                          style={{
                            backgroundColor: isSelected
                              ? "var(--elp-primary-soft)"
                              : "var(--elp-bg)",
                            borderColor: "var(--elp-border-lighter)",
                          }}
                          className="elp-ctrl cursor-pointer border-b last:border-b-0"
                        >
                          <td
                            className="px-3 py-2.5"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCheck(row.id);
                            }}
                          >
                            <button
                              type="button"
                              aria-label={`Select ${row.id}`}
                              className="elp-focus cursor-pointer text-[var(--elp-primary-ink)]"
                            >
                              {isChecked ? <CheckSquare size={15} /> : <Square size={15} />}
                            </button>
                          </td>
                          <td
                            style={{ fontFamily: "var(--elp-font-mono)" }}
                            className="elp-tabular px-3 py-2.5 font-semibold whitespace-nowrap text-[var(--elp-primary-ink)]"
                          >
                            {row.id}
                          </td>
                          <td className="px-3 py-2.5 font-medium text-[var(--elp-ink)]">
                            {isZh ? row.title.zh : row.title.en}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-[var(--elp-ink-regular)]">
                            {isZh ? row.deptLabel.zh : row.deptLabel.en}
                          </td>
                          <td
                            style={{ fontFamily: "var(--elp-font-mono)" }}
                            className="elp-tabular px-3 py-2.5 text-right font-medium whitespace-nowrap text-[var(--elp-ink)]"
                          >
                            {row.amount}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <ElpTag tone={badge.tone} effect="light">
                              {badge.label}
                            </ElpTag>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Selected Row Summary Strip */}
            <div
              style={{
                backgroundColor: "var(--elp-bg-fill-light)",
                borderColor: "var(--elp-border-lighter)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border px-3.5 py-3 text-xs"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="font-semibold text-[var(--elp-ink)]">
                  {isZh ? "当前选中单据：" : "Selected Order: "}
                  <span style={{ fontFamily: "var(--elp-font-mono)" }}>{inspected.id}</span> ·{" "}
                  {isZh ? inspected.title.zh : inspected.title.en}
                </div>
                <div className="text-[var(--elp-ink-muted)]">
                  {isZh ? "负责人：" : "Owner: "}
                  {inspected.owner} · {isZh ? "更新时间：" : "Updated: "}
                  <span style={{ fontFamily: "var(--elp-font-mono)" }}>{inspected.updatedAt}</span>
                </div>
              </div>
              <ElpTag tone={statusMeta(inspected.status).tone} effect="plain">
                {statusMeta(inspected.status).label}
              </ElpTag>
            </div>
          </ElpCard>
        </div>
      </main>
    </div>
  );
}
