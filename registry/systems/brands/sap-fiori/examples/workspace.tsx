import {
  ArrowUpDown,
  BarChart2,
  CheckCircle2,
  Eye,
  Filter,
  PauseCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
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
type FilterBarMode = "visual" | "compact";
type SortField = "netEur" | "deliveryDate";

interface PurchaseOrderRow {
  po: string;
  material: { zh: string; en: string };
  supplier: string;
  plant: "DE-MUC-04" | "NL-RTM-02" | "PL-WRO-01" | "AT-GRZ-03";
  netEur: number;
  deliveryDate: string;
  incoterms: string;
  costCenter: string;
  variance: string;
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
    incoterms: "DDP Munich",
    costCenter: "CC-EU-4200",
    variance: "+0.2%",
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
    incoterms: "DAP Munich",
    costCenter: "CC-EU-4200",
    variance: "0.0%",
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
    incoterms: "CIF Rotterdam",
    costCenter: "CC-NL-1180",
    variance: "0.0%",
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
    incoterms: "FCA Wroclaw",
    costCenter: "CC-PL-3040",
    variance: "+4.2%",
    statusKey: "negative",
    statusText: { zh: "差异阻断", en: "Blocked Variance" },
  },
  {
    po: "PO-2026-88442",
    material: { zh: "PLC 工业现场总线模块", en: "Industrial Fieldbus I/O Modules" },
    supplier: "AlpenControl Systems",
    plant: "AT-GRZ-03",
    netEur: 152900,
    deliveryDate: "2026-12-05",
    incoterms: "DDP Graz",
    costCenter: "CC-AT-2090",
    variance: "+0.4%",
    statusKey: "critical",
    statusText: { zh: "待审批", en: "Pending Approval" },
  },
  {
    po: "PO-2026-88451",
    material: { zh: "高频变频器散热模组", en: "Inverter Liquid Cooling Assembly" },
    supplier: "RheinMetall Precision GmbH",
    plant: "NL-RTM-02",
    netEur: 214000,
    deliveryDate: "2026-12-01",
    incoterms: "DDP Rotterdam",
    costCenter: "CC-NL-1180",
    variance: "0.0%",
    statusKey: "positive",
    statusText: { zh: "已放行", en: "Released" },
  },
  {
    po: "PO-2026-88463",
    material: { zh: "光学定位传感器套件", en: "Optical Positioning Sensor Kit" },
    supplier: "AlpenControl Systems",
    plant: "PL-WRO-01",
    netEur: 78500,
    deliveryDate: "2026-11-27",
    incoterms: "DAP Wroclaw",
    costCenter: "CC-PL-3040",
    variance: "+3.8%",
    statusKey: "negative",
    statusText: { zh: "差异阻断", en: "Blocked Variance" },
  },
];

const PLANTS = ["DE-MUC-04", "NL-RTM-02", "PL-WRO-01", "AT-GRZ-03"] as const;

function formatEur(amount: number): string {
  return `€${amount.toLocaleString("en-US")}`;
}

export default function SapFioriWorkspaceExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [orders, setOrders] = React.useState<PurchaseOrderRow[]>(INITIAL_ORDERS);
  const [filterMode, setFilterMode] = React.useState<FilterBarMode>("visual");
  const [statusFilter, setStatusFilter] = React.useState<PoStatusKey>("all");
  const [plantFilter, setPlantFilter] = React.useState<string>("ALL");
  const [vendorFilter, setVendorFilter] = React.useState<string>("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortField, setSortField] = React.useState<SortField>("netEur");
  const [sortAsc, setSortAsc] = React.useState(false);
  const [selectedPos, setSelectedPos] = React.useState<string[]>(["PO-2026-88410"]);
  const [inspectedPo, setInspectedPo] = React.useState<string | null>("PO-2026-88410");
  const [feedbackBanner, setFeedbackBanner] = React.useState<{
    tone: Exclude<FriStatusTone, "neutral">;
    text: string;
  } | null>(null);

  const vendors = React.useMemo(() => Array.from(new Set(orders.map((o) => o.supplier))), [orders]);

  const visibleOrders = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = orders.filter((row) => {
      if (statusFilter !== "all" && row.statusKey !== statusFilter) return false;
      if (plantFilter !== "ALL" && row.plant !== plantFilter) return false;
      if (vendorFilter !== "ALL" && row.supplier !== vendorFilter) return false;
      if (!q) return true;
      return (
        row.po.toLowerCase().includes(q) ||
        row.supplier.toLowerCase().includes(q) ||
        row.plant.toLowerCase().includes(q) ||
        row.material.zh.toLowerCase().includes(q) ||
        row.material.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const diff =
        sortField === "netEur" ? a.netEur - b.netEur : a.deliveryDate.localeCompare(b.deliveryDate);
      return sortAsc ? diff : -diff;
    });
  }, [orders, statusFilter, plantFilter, vendorFilter, searchQuery, sortField, sortAsc]);

  const plantStats = React.useMemo(() => {
    const totals = PLANTS.map((pl) => ({
      plant: pl,
      short: pl.slice(3, 6),
      total: orders.filter((o) => o.plant === pl).reduce((acc, o) => acc + o.netEur, 0),
    }));
    const max = Math.max(...totals.map((t) => t.total), 1);
    return totals.map((t) => ({
      ...t,
      heightPct: Math.max(22, Math.round((t.total / max) * 100)),
    }));
  }, [orders]);

  const statusCounts = React.useMemo(
    () => ({
      positive: orders.filter((o) => o.statusKey === "positive").length,
      critical: orders.filter((o) => o.statusKey === "critical").length,
      negative: orders.filter((o) => o.statusKey === "negative").length,
    }),
    [orders]
  );

  const vendorStats = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const o of orders) {
      map.set(o.supplier, (map.get(o.supplier) ?? 0) + o.netEur);
    }
    const entries = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    const max = Math.max(...entries.map((e) => e[1]), 1);
    return entries.map(([name, total]) => ({
      name,
      short: name.split(" ")[0],
      total,
      pct: Math.max(24, Math.round((total / max) * 100)),
    }));
  }, [orders]);

  const filteredNetTotal = visibleOrders.reduce((acc, r) => acc + r.netEur, 0);
  const inspectedOrder = orders.find((o) => o.po === inspectedPo) ?? null;

  const allVisibleSelected =
    visibleOrders.length > 0 && visibleOrders.every((r) => selectedPos.includes(r.po));

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedPos([]);
    } else {
      setSelectedPos(visibleOrders.map((r) => r.po));
    }
  };

  const toggleRow = (po: string) => {
    setSelectedPos((prev) =>
      prev.includes(po) ? prev.filter((item) => item !== po) : [...prev, po]
    );
  };

  const updateOrderStatus = (poList: string[], nextStatus: Exclude<PoStatusKey, "all">) => {
    if (poList.length === 0) return;
    const statusText =
      nextStatus === "positive"
        ? { zh: "已放行", en: "Released" }
        : { zh: "暂挂核查", en: "On Hold" };
    setOrders((prev) =>
      prev.map((row) =>
        poList.includes(row.po) ? { ...row, statusKey: nextStatus, statusText } : row
      )
    );
    setFeedbackBanner({
      tone: nextStatus === "positive" ? "positive" : "critical",
      text:
        nextStatus === "positive"
          ? isZh
            ? `已核准并放行 ${poList.length} 笔采购订单至供应商 EDI 网关。`
            : `Released ${poList.length} purchase order(s) to the supplier EDI gateway.`
          : isZh
            ? `已将 ${poList.length} 笔采购订单置为暂挂状态并通知成本控制团队。`
            : `Placed ${poList.length} purchase order(s) on hold and notified plant control.`,
    });
    setSelectedPos([]);
  };

  const resetAllFilters = () => {
    setStatusFilter("all");
    setPlantFilter("ALL");
    setVendorFilter("ALL");
    setSearchQuery("");
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // Donut SVG geometry (circumference = 2 * PI * 24 ≈ 150.8)
  const totalCount = Math.max(orders.length, 1);
  const circ = 150.8;
  const posLen = (statusCounts.positive / totalCount) * circ;
  const critLen = (statusCounts.critical / totalCount) * circ;
  const negLen = (statusCounts.negative / totalCount) * circ;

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
        plant={plantFilter === "ALL" ? "DE-MUC-04" : plantFilter}
        onPlantSelect={(pl) => setPlantFilter(pl)}
        onSearchSelect={(code) => setSearchQuery(code)}
        title={isZh ? "供应链分析列表" : "Analytical List"}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {feedbackBanner ? (
          <FriMessageStrip
            tone={feedbackBanner.tone}
            title={feedbackBanner.text}
            onDismiss={() => setFeedbackBanner(null)}
          />
        ) : null}

        {/* ALP Header + Compact/Visual Filter Bar Toggle */}
        <section className="fri-card space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-lg font-extrabold"
              >
                {isZh ? "采购订单分析型列表 (ALP)" : "Purchase Order Analytical List"}
              </h1>
              <p style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
                {isZh
                  ? "点击视觉图表柱条或环形分段即可与下方分析表实时联动筛选。"
                  : "Click visual chart bars or donut segments to cross-filter the procurement table."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor: "var(--fri-border)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="inline-flex border p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setFilterMode("visual")}
                  style={{
                    backgroundColor: filterMode === "visual" ? "var(--fri-blue)" : "transparent",
                    color:
                      filterMode === "visual"
                        ? "var(--fri-ink-on-blue)"
                        : "var(--fri-ink-secondary)",
                    borderRadius: "6px",
                  }}
                  className="fri-focus inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold transition-colors"
                >
                  <FriIcon icon={BarChart2} size="xs" />
                  <span>{isZh ? "视觉筛选" : "Visual Filter"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("compact")}
                  style={{
                    backgroundColor: filterMode === "compact" ? "var(--fri-blue)" : "transparent",
                    color:
                      filterMode === "compact"
                        ? "var(--fri-ink-on-blue)"
                        : "var(--fri-ink-secondary)",
                    borderRadius: "6px",
                  }}
                  className="fri-focus inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold transition-colors"
                >
                  <FriIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "紧凑筛选" : "Compact Filter"}</span>
                </button>
              </div>

              <FriButton size="sm" variant="transparent" onClick={resetAllFilters}>
                <FriIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置筛选" : "Reset"}</span>
              </FriButton>
            </div>
          </div>

          {filterMode === "visual" ? (
            <div className="grid gap-4 md:grid-cols-3">
              {/* Visual Filter 1: Spend by Plant (SVG Bar Chart) */}
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor:
                    plantFilter !== "ALL" ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{isZh ? "按工厂采购额" : "Spend by Plant"}</span>
                  <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-[10px]">
                    {plantFilter === "ALL" ? "ALL" : plantFilter}
                  </span>
                </div>
                <div className="grid grid-cols-4 items-end gap-2 pt-1">
                  {plantStats.map((item) => {
                    const active = plantFilter === item.plant;
                    const barH = Math.round((item.heightPct / 100) * 58);
                    return (
                      <button
                        key={item.plant}
                        type="button"
                        onClick={() =>
                          setPlantFilter((prev) => (prev === item.plant ? "ALL" : item.plant))
                        }
                        className="fri-focus flex flex-col items-center gap-1 rounded py-0.5"
                      >
                        <span
                          style={{
                            color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-muted)",
                          }}
                          className="fri-tabular font-mono text-[10px] font-bold"
                        >
                          €{Math.round(item.total / 1000)}K
                        </span>
                        <div className="flex h-16 items-end">
                          <svg
                            width="24"
                            height={barH}
                            viewBox={`0 0 24 ${barH}`}
                            aria-hidden="true"
                          >
                            <rect
                              x="0"
                              y="0"
                              width="24"
                              height={barH}
                              rx="4"
                              fill={active ? "var(--fri-blue)" : "var(--fri-border-strong)"}
                              opacity={plantFilter === "ALL" || active ? 1 : 0.35}
                            />
                          </svg>
                        </div>
                        <span className="font-mono text-[10px] font-semibold">{item.short}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual Filter 2: Orders by Status (SVG Donut Chart) */}
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor:
                    statusFilter !== "all" ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{isZh ? "按审批状态分布" : "Orders by Status"}</span>
                  <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-[10px]">
                    {orders.length} POs
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <svg
                    width="68"
                    height="68"
                    viewBox="0 0 68 68"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle
                      cx="34"
                      cy="34"
                      r="24"
                      fill="none"
                      stroke="var(--fri-border-subtle)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="34"
                      cy="34"
                      r="24"
                      fill="none"
                      stroke="var(--fri-positive)"
                      strokeWidth="9"
                      strokeDasharray={`${posLen} ${circ}`}
                      strokeDashoffset="0"
                      transform="rotate(-90 34 34)"
                      opacity={statusFilter === "all" || statusFilter === "positive" ? 1 : 0.25}
                    />
                    <circle
                      cx="34"
                      cy="34"
                      r="24"
                      fill="none"
                      stroke="var(--fri-critical)"
                      strokeWidth="9"
                      strokeDasharray={`${critLen} ${circ}`}
                      strokeDashoffset={-posLen}
                      transform="rotate(-90 34 34)"
                      opacity={statusFilter === "all" || statusFilter === "critical" ? 1 : 0.25}
                    />
                    <circle
                      cx="34"
                      cy="34"
                      r="24"
                      fill="none"
                      stroke="var(--fri-negative)"
                      strokeWidth="9"
                      strokeDasharray={`${negLen} ${circ}`}
                      strokeDashoffset={-(posLen + critLen)}
                      transform="rotate(-90 34 34)"
                      opacity={statusFilter === "all" || statusFilter === "negative" ? 1 : 0.25}
                    />
                  </svg>
                  <div className="min-w-0 flex-1 space-y-1">
                    {(
                      [
                        {
                          key: "positive",
                          label: isZh ? "已放行" : "Released",
                          count: statusCounts.positive,
                          dot: "var(--fri-positive)",
                        },
                        {
                          key: "critical",
                          label: isZh ? "待审批" : "Pending",
                          count: statusCounts.critical,
                          dot: "var(--fri-critical)",
                        },
                        {
                          key: "negative",
                          label: isZh ? "阻断/暂挂" : "Blocked",
                          count: statusCounts.negative,
                          dot: "var(--fri-negative)",
                        },
                      ] as const
                    ).map((seg) => {
                      const active = statusFilter === seg.key;
                      return (
                        <button
                          key={seg.key}
                          type="button"
                          onClick={() =>
                            setStatusFilter((prev) => (prev === seg.key ? "all" : seg.key))
                          }
                          style={{
                            backgroundColor: active ? "var(--fri-surface-selected)" : "transparent",
                            borderRadius: "6px",
                          }}
                          className="fri-focus flex w-full items-center justify-between px-2 py-1 text-xs font-semibold"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              style={{ backgroundColor: seg.dot }}
                              className="h-2 w-2 rounded-full"
                            />
                            <span>{seg.label}</span>
                          </span>
                          <span className="fri-tabular font-mono font-bold">{seg.count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Visual Filter 3: Top Vendors (SVG Horizontal Bars) */}
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor:
                    vendorFilter !== "ALL" ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{isZh ? "核心供应商占比" : "Top Vendors"}</span>
                  <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-[10px]">
                    EUR
                  </span>
                </div>
                <div className="space-y-2 pt-1">
                  {vendorStats.map((v) => {
                    const active = vendorFilter === v.name;
                    return (
                      <button
                        key={v.name}
                        type="button"
                        onClick={() =>
                          setVendorFilter((prev) => (prev === v.name ? "ALL" : v.name))
                        }
                        className="fri-focus block w-full space-y-1 rounded text-left"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="truncate font-semibold">{v.short}</span>
                          <span className="fri-tabular font-mono font-bold">
                            €{Math.round(v.total / 1000)}K
                          </span>
                        </div>
                        <div
                          style={{ backgroundColor: "var(--fri-surface-alt)" }}
                          className="h-2.5 w-full overflow-hidden rounded-full"
                        >
                          <div
                            style={{
                              width: `${v.pct}%`,
                              backgroundColor: active
                                ? "var(--fri-blue)"
                                : "var(--fri-border-strong)",
                            }}
                            className="h-full rounded-full transition-all"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-12">
              <div className="flex flex-wrap items-center gap-1.5 md:col-span-5">
                <span
                  style={{ color: "var(--fri-ink-muted)" }}
                  className="inline-flex items-center gap-1 text-xs font-semibold"
                >
                  <FriIcon icon={Filter} size="xs" />
                  <span>{isZh ? "工厂" : "Plant"}:</span>
                </span>
                {(["ALL", ...PLANTS] as const).map((pl) => {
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
                      className="fri-focus border px-2 py-1 font-mono text-[11px] font-semibold"
                    >
                      {pl === "ALL" ? (isZh ? "全部" : "All") : pl}
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label={isZh ? "供应商筛选" : "Filter vendor"}
                  value={vendorFilter}
                  onChange={(e) => setVendorFilter(e.target.value)}
                  className="fri-input w-full px-2.5 py-1.5 text-xs"
                >
                  <option value="ALL">{isZh ? "全部供应商" : "All Vendors"}</option>
                  {vendors.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative md:col-span-4">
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
                    isZh ? "搜索 PO 号、供应商或物料..." : "Search PO, vendor, material..."
                  }
                  className="fri-input w-full py-1.5 pr-3 pl-8 text-xs"
                />
              </div>
            </div>
          )}

          {/* Always-accessible search line in Visual Mode */}
          {filterMode === "visual" ? (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="relative w-full sm:w-80">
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
                    isZh
                      ? "在当前视图检索 PO、物料或供应商..."
                      : "Search PO, material, or vendor..."
                  }
                  className="fri-input w-full py-1.5 pr-3 pl-8 text-xs"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {plantFilter !== "ALL" ? (
                  <FriObjectStatus tone="info" showIcon={false}>
                    {plantFilter}
                  </FriObjectStatus>
                ) : null}
                {statusFilter !== "all" ? (
                  <FriObjectStatus tone={statusFilter} showIcon={false}>
                    {statusFilter.toUpperCase()}
                  </FriObjectStatus>
                ) : null}
                {vendorFilter !== "ALL" ? (
                  <FriObjectStatus tone="neutral" showIcon={false}>
                    {vendorFilter.split(" ")[0]}
                  </FriObjectStatus>
                ) : null}
              </div>
            </div>
          ) : null}
        </section>

        {/* Live Filtered KPI Strip */}
        <section className="grid gap-4 sm:grid-cols-3">
          <FriKpiTile
            title={isZh ? "筛选结果采购净额" : "Filtered Net Value"}
            subtitle={
              isZh
                ? `共 ${visibleOrders.length} 笔匹配订单`
                : `${visibleOrders.length} matching orders`
            }
            value={formatEur(filteredNetTotal)}
            tone="info"
          />
          <FriKpiTile
            title={isZh ? "待审批采购单" : "Pending Approval"}
            subtitle={isZh ? "点击切换筛选" : "Click to toggle filter"}
            value={String(statusCounts.critical)}
            unit="POs"
            tone="critical"
            active={statusFilter === "critical"}
            onClick={() => setStatusFilter((s) => (s === "critical" ? "all" : "critical"))}
          />
          <FriKpiTile
            title={isZh ? "异常阻断单" : "Blocked Exceptions"}
            subtitle={isZh ? "点击切换筛选" : "Click to toggle filter"}
            value={String(statusCounts.negative)}
            unit="POs"
            tone="negative"
            active={statusFilter === "negative"}
            onClick={() => setStatusFilter((s) => (s === "negative" ? "all" : "negative"))}
          />
        </section>

        {/* Analytical Table + Flexible Column Detail Inspection Drawer */}
        <div className="grid gap-5 xl:grid-cols-12">
          <section
            className={`fri-card min-w-0 overflow-hidden ${inspectedOrder ? "xl:col-span-8" : "xl:col-span-12"}`}
          >
            <div
              style={{ borderColor: "var(--fri-border-subtle)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
            >
              <div className="flex items-center gap-2">
                <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-sm font-bold">
                  {isZh ? "采购明细分析表" : "Procurement Analytical Table"} ({visibleOrders.length}
                  )
                </h2>
                {selectedPos.length > 0 ? (
                  <FriObjectStatus tone="info" showIcon={false}>
                    {selectedPos.length} {isZh ? "已选" : "selected"}
                  </FriObjectStatus>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <FriButton
                  size="sm"
                  variant="negative"
                  disabled={selectedPos.length === 0}
                  onClick={() => updateOrderStatus(selectedPos, "negative")}
                >
                  <FriIcon icon={PauseCircle} size="xs" />
                  <span>{isZh ? "批量暂挂" : "Hold Selected"}</span>
                </FriButton>
                <FriButton
                  size="sm"
                  variant="emphasized"
                  disabled={selectedPos.length === 0}
                  onClick={() => updateOrderStatus(selectedPos, "positive")}
                >
                  <FriIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "批量放行" : "Release Selected"}</span>
                </FriButton>
              </div>
            </div>

            {visibleOrders.length === 0 ? (
              <div className="flex flex-col items-center gap-2.5 p-10 text-center">
                <p className="text-sm font-bold">
                  {isZh ? "当前筛选条件下没有采购订单" : "No purchase orders match your filters"}
                </p>
                <p style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "请尝试清空关键词或重置视觉交叉筛选条件。"
                    : "Clear your search query or reset active visual cross-filters."}
                </p>
                <FriButton size="sm" variant="default" onClick={resetAllFilters}>
                  {isZh ? "恢复全部订单" : "Reset All Filters"}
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
                      <th className="w-10 px-4 py-2.5">
                        <input
                          type="checkbox"
                          checked={allVisibleSelected}
                          onChange={toggleAllVisible}
                          aria-label={isZh ? "全选可见订单" : "Select all visible orders"}
                          className="h-4 w-4 accent-current"
                        />
                      </th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "订单编号" : "PO Number"}</th>
                      <th className="px-4 py-2.5 font-bold">
                        {isZh ? "物料与供应商" : "Material & Vendor"}
                      </th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "工厂" : "Plant"}</th>
                      <th className="px-4 py-2.5 text-right font-bold">
                        <button
                          type="button"
                          onClick={() => handleSort("netEur")}
                          className="fri-focus inline-flex items-center gap-1 font-bold hover:underline"
                        >
                          <span>{isZh ? "净额 (EUR)" : "Net Amount"}</span>
                          <FriIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                      <th className="px-4 py-2.5 font-bold">
                        <button
                          type="button"
                          onClick={() => handleSort("deliveryDate")}
                          className="fri-focus inline-flex items-center gap-1 font-bold hover:underline"
                        >
                          <span>{isZh ? "交期" : "Delivery"}</span>
                          <FriIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "对象状态" : "Status"}</th>
                      <th className="px-3 py-2.5 text-right font-bold">
                        {isZh ? "详情" : "Inspect"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleOrders.map((row) => {
                      const checked = selectedPos.includes(row.po);
                      const inspecting = inspectedPo === row.po;
                      return (
                        <tr
                          key={row.po}
                          onClick={() => toggleRow(row.po)}
                          style={{
                            backgroundColor: inspecting
                              ? "var(--fri-surface-selected)"
                              : checked
                                ? "var(--fri-surface-hover)"
                                : "var(--fri-surface)",
                            borderBottom: "1px solid var(--fri-border-subtle)",
                          }}
                          className="fri-row-interactive cursor-pointer transition-colors"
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
                          <td className="px-4 py-3 font-mono font-bold">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setInspectedPo(row.po);
                              }}
                              style={{ color: "var(--fri-blue-ink)" }}
                              className="fri-focus hover:underline"
                            >
                              {row.po}
                            </button>
                          </td>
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
                          <td className="px-3 py-3 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setInspectedPo(row.po);
                              }}
                              aria-label={isZh ? `查看 ${row.po} 详情` : `Inspect ${row.po}`}
                              style={{
                                color: inspecting ? "var(--fri-blue-ink)" : "var(--fri-ink-muted)",
                                borderRadius: "var(--fri-radius-control)",
                              }}
                              className="fri-focus inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold hover:underline"
                            >
                              <FriIcon icon={Eye} size="xs" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Flexible Column Detail Inspection Drawer */}
          {inspectedOrder ? (
            <aside className="fri-card fri-sheet-enter min-w-0 space-y-4 p-5 xl:col-span-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div
                    style={{ color: "var(--fri-ink-muted)" }}
                    className="font-mono text-[11px] font-semibold"
                  >
                    {inspectedOrder.po} · {inspectedOrder.plant}
                  </div>
                  <h3
                    style={{ fontFamily: "var(--fri-font-display)" }}
                    className="mt-0.5 text-base font-bold"
                  >
                    {isZh ? inspectedOrder.material.zh : inspectedOrder.material.en}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedPo(null)}
                  aria-label={isZh ? "关闭详情抽屉" : "Close inspection drawer"}
                  style={{ color: "var(--fri-ink-muted)" }}
                  className="fri-focus rounded p-1 hover:opacity-75"
                >
                  <FriIcon icon={X} size="sm" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <FriObjectStatus tone={inspectedOrder.statusKey}>
                  {isZh ? inspectedOrder.statusText.zh : inspectedOrder.statusText.en}
                </FriObjectStatus>
                <span
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="fri-tabular font-mono text-xl font-extrabold"
                >
                  {formatEur(inspectedOrder.netEur)}
                </span>
              </div>

              <dl className="space-y-2.5 text-xs">
                {[
                  [isZh ? "供应商" : "Vendor", inspectedOrder.supplier],
                  [isZh ? "成本中心" : "Cost Center", inspectedOrder.costCenter],
                  [isZh ? "贸易条款" : "Incoterms", inspectedOrder.incoterms],
                  [isZh ? "计划交期" : "Target Delivery", inspectedOrder.deliveryDate],
                  [isZh ? "三单价差" : "Price Variance", inspectedOrder.variance],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{ borderColor: "var(--fri-border-subtle)" }}
                    className="flex justify-between gap-2 border-b pb-2"
                  >
                    <dt style={{ color: "var(--fri-ink-muted)" }}>{label}</dt>
                    <dd className="text-right font-mono font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap gap-2 pt-1">
                <FriButton
                  size="sm"
                  variant="emphasized"
                  className="flex-1"
                  onClick={() => updateOrderStatus([inspectedOrder.po], "positive")}
                >
                  <FriIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "核准放行" : "Release PO"}</span>
                </FriButton>
                <FriButton
                  size="sm"
                  variant="default"
                  className="flex-1"
                  onClick={() => updateOrderStatus([inspectedOrder.po], "negative")}
                >
                  <FriIcon icon={PauseCircle} size="xs" />
                  <span>{isZh ? "标记暂挂" : "Place Hold"}</span>
                </FriButton>
              </div>
            </aside>
          ) : null}
        </div>
      </main>
    </div>
  );
}
