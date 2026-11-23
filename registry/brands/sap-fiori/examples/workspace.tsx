import { CheckCircle2, Filter, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  FriButton,
  FriIcon,
  FriKpiTile,
  FriMessageStrip,
  FriObjectStatus,
  FriShellBar,
  type FriLocale,
  type FriStatusTone,
} from "../primitives";

type PoStatusKey = "all" | "positive" | "critical" | "negative";

interface PurchaseOrderRow {
  po: string;
  material: { zh: string; en: string };
  supplier: string;
  plant: "DE-MUC-04" | "NL-RTM-02" | "PL-WRO-01";
  netEur: number;
  deliveryDate: string;
  statusKey: Exclude<PoStatusKey, "all">;
  statusText: { zh: string; en: string };
}

const INITIAL_ORDERS: PurchaseOrderRow[] = [
  {
    po: "PO-2026-88410",
    material: { zh: "精密伺服减速机总成", en: "Precision Servo Gearbox Assembly" },
    supplier: "RheinMetall Precision GmbH",
    plant: "DE-MUC-04",
    netEur: 412600,
    deliveryDate: "2026-11-28",
    statusKey: "critical",
    statusText: { zh: "待审批", en: "Pending Approval" },
  },
  {
    po: "PO-2026-88414",
    material: { zh: "工业耐压液压阀块", en: "High-Pressure Hydraulic Manifold" },
    supplier: "Bavaria FluidTech AG",
    plant: "DE-MUC-04",
    netEur: 268400,
    deliveryDate: "2026-11-26",
    statusKey: "positive",
    statusText: { zh: "已放行", en: "Released" },
  },
  {
    po: "PO-2026-88427",
    material: { zh: "碳钢冷轧结构板材", en: "Cold-Rolled Structural Steel Sheet" },
    supplier: "MaasPort Logistics BV",
    plant: "NL-RTM-02",
    netEur: 186400,
    deliveryDate: "2026-12-03",
    statusKey: "positive",
    statusText: { zh: "已放行", en: "Released" },
  },
  {
    po: "PO-2026-88435",
    material: { zh: "高速主轴角接触轴承", en: "Angular-Contact Spindle Bearings" },
    supplier: "Silesia Bearings Sp.",
    plant: "PL-WRO-01",
    netEur: 94150,
    deliveryDate: "2026-11-29",
    statusKey: "negative",
    statusText: { zh: "差异阻断", en: "Blocked Variance" },
  },
  {
    po: "PO-2026-88442",
    material: { zh: "PLC 工业现场总线模块", en: "Industrial Fieldbus I/O Modules" },
    supplier: "AlpenControl Systems",
    plant: "NL-RTM-02",
    netEur: 152900,
    deliveryDate: "2026-12-05",
    statusKey: "critical",
    statusText: { zh: "待审批", en: "Pending Approval" },
  },
];

function formatEur(amount: number): string {
  return `€${amount.toLocaleString("en-US")}`;
}

export default function SapFioriWorkspaceExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [orders, setOrders] = React.useState<PurchaseOrderRow[]>(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = React.useState<PoStatusKey>("all");
  const [plantFilter, setPlantFilter] = React.useState<string>("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedPos, setSelectedPos] = React.useState<string[]>(["PO-2026-88410"]);
  const [releaseBanner, setReleaseBanner] = React.useState<string | null>(null);

  const visibleOrders = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((row) => {
      if (statusFilter !== "all" && row.statusKey !== statusFilter) return false;
      if (plantFilter !== "ALL" && row.plant !== plantFilter) return false;
      if (!q) return true;
      return (
        row.po.toLowerCase().includes(q) ||
        row.supplier.toLowerCase().includes(q) ||
        row.material.zh.toLowerCase().includes(q) ||
        row.material.en.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, plantFilter, searchQuery]);

  const toggleRow = (po: string) => {
    setSelectedPos((prev) =>
      prev.includes(po) ? prev.filter((item) => item !== po) : [...prev, po]
    );
  };

  const handleBatchRelease = () => {
    if (selectedPos.length === 0) return;
    setOrders((prev) =>
      prev.map((row) =>
        selectedPos.includes(row.po)
          ? {
              ...row,
              statusKey: "positive",
              statusText: { zh: "已放行", en: "Released" },
            }
          : row
      )
    );
    setReleaseBanner(
      isZh
        ? `已批量核准并放行 ${selectedPos.length} 笔采购订单至供应商 EDI 网关。`
        : `Released ${selectedPos.length} purchase order(s) to the supplier EDI gateway.`
    );
    setSelectedPos([]);
  };

  const countByTone = (tone: Exclude<PoStatusKey, "all">) =>
    orders.filter((o) => o.statusKey === tone).length;

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar
        locale={locale}
        title={isZh ? "供应链分析型清单 (ALP)" : "Analytical List Page (ALP)"}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {releaseBanner ? (
          <FriMessageStrip
            tone="positive"
            title={releaseBanner}
            onDismiss={() => setReleaseBanner(null)}
          />
        ) : null}

        {/* Interactive Cross-Filtering Visual KPI Header */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-lg font-extrabold"
              >
                {isZh ? "采购订单分析型工作台" : "Purchase Order Analytical Ledger"}
              </h1>
              <p style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
                {isZh
                  ? "点击任意语义 KPI 磁贴即可交叉筛选下方分析表。"
                  : "Click any semantic KPI tile to cross-filter the analytical ledger table below."}
              </p>
            </div>
            <FriButton
              size="sm"
              variant="transparent"
              onClick={() => {
                setStatusFilter("all");
                setPlantFilter("ALL");
                setSearchQuery("");
              }}
            >
              <FriIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置交叉筛选" : "Reset Cross-Filters"}</span>
            </FriButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <FriKpiTile
              title={isZh ? "已放行订单" : "Released Orders"}
              subtitle={isZh ? "正常履约中" : "Active fulfillment"}
              value={String(countByTone("positive"))}
              unit="POs"
              tone="positive"
              active={statusFilter === "positive"}
              onClick={() => setStatusFilter((s) => (s === "positive" ? "all" : "positive"))}
            />
            <FriKpiTile
              title={isZh ? "待审批采购" : "Pending Approval"}
              subtitle={isZh ? "需经理确认放行" : "Awaiting buyer release"}
              value={String(countByTone("critical"))}
              unit="POs"
              tone="critical"
              active={statusFilter === "critical"}
              onClick={() => setStatusFilter((s) => (s === "critical" ? "all" : "critical"))}
            />
            <FriKpiTile
              title={isZh ? "价格/交期阻断" : "Blocked Exceptions"}
              subtitle={isZh ? "需供应商复核" : "Requires variance clearance"}
              value={String(countByTone("negative"))}
              unit="POs"
              tone="negative"
              active={statusFilter === "negative"}
              onClick={() => setStatusFilter((s) => (s === "negative" ? "all" : "negative"))}
            />
          </div>
        </section>

        {/* Horizon Filter Bar */}
        <section className="fri-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ color: "var(--fri-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
              >
                <FriIcon icon={Filter} size="xs" />
                <span>{isZh ? "工厂" : "Plant"}:</span>
              </span>
              {(["ALL", "DE-MUC-04", "NL-RTM-02", "PL-WRO-01"] as const).map((pl) => {
                const active = plantFilter === pl;
                return (
                  <button
                    key={pl}
                    type="button"
                    onClick={() => setPlantFilter(pl)}
                    style={{
                      backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                      color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink-secondary)",
                      borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="fri-focus border px-2.5 py-1 font-mono text-xs font-semibold"
                  >
                    {pl === "ALL" ? (isZh ? "全部工厂" : "All Plants") : pl}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <span
                style={{ color: "var(--fri-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >
                <FriIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索 PO 号、供应商或物料..." : "Search PO, supplier, material..."
                }
                className="fri-input w-full py-1.5 pr-3 pl-8 text-xs"
              />
            </div>
          </div>
        </section>

        {/* Analytical Table Card */}
        <section className="fri-card overflow-hidden">
          <div
            style={{ borderColor: "var(--fri-border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
          >
            <div className="flex items-center gap-2">
              <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-sm font-bold">
                {isZh ? "采购明细表" : "Procurement Ledger"} ({visibleOrders.length})
              </h2>
              {selectedPos.length > 0 ? (
                <FriObjectStatus tone="info" showIcon={false}>
                  {selectedPos.length} {isZh ? "已选中" : "selected"}
                </FriObjectStatus>
              ) : null}
            </div>
            <FriButton
              size="sm"
              variant="emphasized"
              disabled={selectedPos.length === 0}
              onClick={handleBatchRelease}
            >
              <FriIcon icon={CheckCircle2} size="xs" />
              <span>{isZh ? "批量放行选中订单" : "Batch Release Selected"}</span>
            </FriButton>
          </div>

          {visibleOrders.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-8 text-center">
              <p className="text-sm font-bold">
                {isZh ? "当前筛选条件下没有采购订单" : "No purchase orders match your filters"}
              </p>
              <FriButton
                size="sm"
                variant="default"
                onClick={() => {
                  setStatusFilter("all");
                  setPlantFilter("ALL");
                  setSearchQuery("");
                }}
              >
                {isZh ? "显示全部订单" : "Show All Orders"}
              </FriButton>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--fri-surface-alt)",
                      borderBottom: "1px solid var(--fri-border)",
                      color: "var(--fri-ink-muted)",
                    }}
                  >
                    <th className="w-10 px-4 py-2.5" aria-label="Select" />
                    <th className="px-4 py-2.5 font-bold">{isZh ? "订单编号" : "PO Number"}</th>
                    <th className="px-4 py-2.5 font-bold">
                      {isZh ? "物料与供应商" : "Material & Supplier"}
                    </th>
                    <th className="px-4 py-2.5 font-bold">{isZh ? "工厂" : "Plant"}</th>
                    <th className="px-4 py-2.5 text-right font-bold">
                      {isZh ? "净额 (EUR)" : "Net Amount"}
                    </th>
                    <th className="px-4 py-2.5 font-bold">{isZh ? "交期" : "Delivery"}</th>
                    <th className="px-4 py-2.5 font-bold">{isZh ? "对象状态" : "Object Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleOrders.map((row) => {
                    const checked = selectedPos.includes(row.po);
                    return (
                      <tr
                        key={row.po}
                        onClick={() => toggleRow(row.po)}
                        style={{
                          backgroundColor: checked
                            ? "var(--fri-surface-selected)"
                            : "var(--fri-surface)",
                          borderBottom: "1px solid var(--fri-border-subtle)",
                        }}
                        className="cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleRow(row.po)}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Select ${row.po}`}
                            className="h-4 w-4 accent-current"
                          />
                        </td>
                        <td className="px-4 py-3 font-mono font-bold">{row.po}</td>
                        <td className="px-4 py-3">
                          <div className="font-semibold">
                            {isZh ? row.material.zh : row.material.en}
                          </div>
                          <div style={{ color: "var(--fri-ink-muted)" }} className="text-[11px]">
                            {row.supplier}
                          </div>
                        </td>
                        <td
                          style={{ color: "var(--fri-ink-secondary)" }}
                          className="px-4 py-3 font-mono font-semibold"
                        >
                          {row.plant}
                        </td>
                        <td className="fri-tabular px-4 py-3 text-right font-mono font-bold">
                          {formatEur(row.netEur)}
                        </td>
                        <td
                          style={{ color: "var(--fri-ink-muted)" }}
                          className="fri-tabular px-4 py-3 font-mono"
                        >
                          {row.deliveryDate}
                        </td>
                        <td className="px-4 py-3">
                          <FriObjectStatus tone={row.statusKey as FriStatusTone}>
                            {isZh ? row.statusText.zh : row.statusText.en}
                          </FriObjectStatus>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
