import { ArrowUpDown, Download, RotateCcw } from "lucide-react";
import * as React from "react";
import {
  AuraGridMark,
  PrimeButton,
  PrimeCard,
  PrimeMessage,
  PrimeSplitButton,
  PrimeTag,
  PrimeTreeSelect,
  SAMPLE_ORG_TREE,
  type PrimeSeverity,
} from "../primitives";

interface InventoryRecord {
  sku: string;
  name: { zh: string; en: string };
  nodeKey: string;
  nodeLabel: string;
  stock: number;
  unitPrice: number;
  status: "instock" | "lowstock" | "outofstock";
}

const INVENTORY_ITEMS: InventoryRecord[] = [
  {
    sku: "AG-2041",
    name: { zh: "企业数据表内联引擎", en: "Enterprise DataTable Core" },
    nodeKey: "platform/datatable",
    nodeLabel: "DataTable Engine",
    stock: 148,
    unitPrice: 420,
    status: "instock",
  },
  {
    sku: "AG-2044",
    name: { zh: "Aura 三层令牌编译器", en: "Aura 3-Tier Token Compiler" },
    nodeKey: "platform/tokens",
    nodeLabel: "Design Tokens",
    stock: 92,
    unitPrice: 290,
    status: "instock",
  },
  {
    sku: "AG-2048",
    name: { zh: "仓储扫码同步网关", en: "Warehouse Sync Gateway" },
    nodeKey: "operations/warehouse",
    nodeLabel: "Warehouse Sync",
    stock: 14,
    unitPrice: 680,
    status: "lowstock",
  },
  {
    sku: "AG-2052",
    name: { zh: "自动对账与发票账本", en: "Automated Billing Ledger" },
    nodeKey: "operations/billing",
    nodeLabel: "Ledger & Billing",
    stock: 0,
    unitPrice: 540,
    status: "outofstock",
  },
  {
    sku: "AG-2059",
    name: { zh: "虚拟滚动树形列表", en: "Virtual TreeTable Module" },
    nodeKey: "platform/datatable",
    nodeLabel: "DataTable Engine",
    stock: 64,
    unitPrice: 360,
    status: "instock",
  },
];

export default function PrimeVueWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [treeFilter, setTreeFilter] = React.useState<string | null>(null);
  const [skuFilter, setSkuFilter] = React.useState("");
  const [nameFilter, setNameFilter] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | InventoryRecord["status"]>("all");
  const [sortAsc, setSortAsc] = React.useState(false);
  const [exportLog, setExportLog] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const skuQ = skuFilter.trim().toLowerCase();
    const nameQ = nameFilter.trim().toLowerCase();
    const list = INVENTORY_ITEMS.filter((item) => {
      if (treeFilter && !item.nodeKey.startsWith(treeFilter)) return false;
      if (skuQ && !item.sku.toLowerCase().includes(skuQ)) return false;
      if (
        nameQ &&
        !item.name.zh.toLowerCase().includes(nameQ) &&
        !item.name.en.toLowerCase().includes(nameQ)
      ) {
        return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      return true;
    });
    return [...list].sort((a, b) => (sortAsc ? a.stock - b.stock : b.stock - a.stock));
  }, [treeFilter, skuFilter, nameFilter, statusFilter, sortAsc]);

  const statusTag = (
    status: InventoryRecord["status"]
  ): { severity: PrimeSeverity; label: string } => {
    if (status === "instock") return { severity: "success", label: isZh ? "充足" : "INSTOCK" };
    if (status === "lowstock") return { severity: "warn", label: isZh ? "低库存" : "LOWSTOCK" };
    return { severity: "danger", label: isZh ? "缺货" : "OUTOFSTOCK" };
  };

  const resetAll = () => {
    setTreeFilter(null);
    setSkuFilter("");
    setNameFilter("");
    setStatusFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Enterprise Toolbar Header */}
        <div
          style={{
            backgroundColor: "var(--prv-bg-card)",
            borderColor: "var(--prv-border)",
            borderRadius: "var(--prv-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AuraGridMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-primary-ink)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                DATATABLE INLINE FILTERS · TREESELECT · SPLITBUTTON
              </div>
              <h1 className="truncate text-lg font-bold tracking-[-0.02em]">
                {isZh ? "AuraGrid 企业资产与模块库存台" : "AuraGrid Enterprise Module Ledger"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PrimeTreeSelect
              nodes={SAMPLE_ORG_TREE}
              value={treeFilter}
              onChange={setTreeFilter}
              placeholder={isZh ? "按组织树筛选..." : "Filter by TreeSelect..."}
              clearLabel={isZh ? "清空组织筛选" : "Clear tree filter"}
            />
            <PrimeSplitButton
              label={isZh ? "导出 CSV" : "Export CSV"}
              icon={<Download size={13} />}
              onPrimaryClick={() =>
                setExportLog(
                  isZh
                    ? `已导出当前 ${filtered.length} 条记录为 CSV 文件。`
                    : `Exported ${filtered.length} filtered rows to CSV.`
                )
              }
              menuLabel={isZh ? "切换导出格式" : "Export options"}
              items={[
                {
                  id: "json",
                  label: isZh ? "导出 JSON 明细" : "Export JSON Payload",
                  meta: ".json",
                  onClick: () =>
                    setExportLog(
                      isZh
                        ? `已导出 ${filtered.length} 条 JSON 明细。`
                        : `Exported ${filtered.length} rows as JSON.`
                    ),
                },
                {
                  id: "print",
                  label: isZh ? "生成打印台账" : "Print Audit Sheet",
                  meta: "PDF",
                  onClick: () =>
                    setExportLog(
                      isZh ? "已生成 Aura 打印格式台账。" : "Prepared printable Aura audit ledger."
                    ),
                },
              ]}
            />
          </div>
        </div>

        {exportLog && (
          <PrimeMessage
            severity="success"
            title={isZh ? "SplitButton 执行反馈" : "SplitButton Action"}
          >
            {exportLog}
          </PrimeMessage>
        )}

        {/* Signature Inline-Filter DataTable */}
        <PrimeCard
          title={
            isZh
              ? "列内联筛选数据表 (Inline Column Filters)"
              : "DataTable with Inline Column Filters"
          }
          subtitle={
            isZh
              ? "在列标题下方直接键入 SKU / 名称或切换库存状态，无需弹出筛选弹窗"
              : "Type directly inside the header filter row or pick a TreeSelect node above"
          }
          action={
            <div className="flex flex-wrap items-center gap-2">
              <PrimeButton variant="outlined" size="xs" onClick={() => setSortAsc((s) => !s)}>
                <ArrowUpDown size={12} />
                <span>
                  {sortAsc ? (isZh ? "库存升序" : "Stock ↑") : isZh ? "库存降序" : "Stock ↓"}
                </span>
              </PrimeButton>
              <PrimeButton variant="secondary" size="xs" onClick={resetAll}>
                <RotateCcw size={12} />
                <span>{isZh ? "清空筛选" : "Reset"}</span>
              </PrimeButton>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-xs">
              <thead>
                {/* Row 1: Column Labels */}
                <tr
                  style={{
                    backgroundColor: "var(--prv-bg-muted)",
                    borderColor: "var(--prv-border)",
                    color: "var(--prv-ink-muted)",
                    fontFamily: "var(--prv-font-mono)",
                  }}
                  className="border-b text-[11px] uppercase"
                >
                  <th className="px-3.5 py-2.5 font-semibold">SKU</th>
                  <th className="px-3.5 py-2.5 font-semibold">{isZh ? "模块名称" : "MODULE"}</th>
                  <th className="px-3.5 py-2.5 font-semibold">{isZh ? "组织节点" : "TREE NODE"}</th>
                  <th className="px-3.5 py-2.5 font-semibold">{isZh ? "库存" : "STOCK"}</th>
                  <th className="px-3.5 py-2.5 font-semibold">{isZh ? "单价" : "PRICE"}</th>
                  <th className="px-3.5 py-2.5 font-semibold">{isZh ? "状态" : "SEVERITY"}</th>
                </tr>

                {/* Row 2: Inline Column Filter Inputs */}
                <tr
                  style={{
                    backgroundColor: "var(--prv-bg-subtle)",
                    borderColor: "var(--prv-border)",
                  }}
                  className="border-b"
                >
                  <th className="px-3.5 py-2">
                    <input
                      type="text"
                      value={skuFilter}
                      onChange={(e) => setSkuFilter(e.target.value)}
                      placeholder="AG-20..."
                      aria-label={isZh ? "按 SKU 筛选" : "Filter by SKU"}
                      style={{
                        backgroundColor: "var(--prv-bg-card)",
                        borderColor: "var(--prv-input)",
                        color: "var(--prv-ink)",
                        borderRadius: "var(--prv-radius-xs)",
                      }}
                      className="prv-ctrl prv-focus w-24 border px-2 py-1 font-mono text-[11.5px] font-normal"
                    />
                  </th>
                  <th className="px-3.5 py-2">
                    <input
                      type="text"
                      value={nameFilter}
                      onChange={(e) => setNameFilter(e.target.value)}
                      placeholder={isZh ? "内联搜索模块名..." : "Filter module name..."}
                      aria-label={isZh ? "按模块名称筛选" : "Filter by module name"}
                      style={{
                        backgroundColor: "var(--prv-bg-card)",
                        borderColor: "var(--prv-input)",
                        color: "var(--prv-ink)",
                        borderRadius: "var(--prv-radius-xs)",
                      }}
                      className="prv-ctrl prv-focus w-full min-w-[140px] border px-2 py-1 text-[11.5px] font-normal"
                    />
                  </th>
                  <th className="px-3.5 py-2">
                    <span
                      style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink-muted)" }}
                      className="text-[11px] font-normal"
                    >
                      {treeFilter ?? (isZh ? "全部树节点" : "All nodes")}
                    </span>
                  </th>
                  <th className="px-3.5 py-2" />
                  <th className="px-3.5 py-2" />
                  <th className="px-3.5 py-2">
                    <select
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as "all" | InventoryRecord["status"])
                      }
                      aria-label={isZh ? "按状态筛选" : "Filter by status"}
                      style={{
                        backgroundColor: "var(--prv-bg-card)",
                        borderColor: "var(--prv-input)",
                        color: "var(--prv-ink)",
                        borderRadius: "var(--prv-radius-xs)",
                      }}
                      className="prv-ctrl prv-focus border px-2 py-1 text-[11.5px] font-medium"
                    >
                      <option value="all">{isZh ? "全部状态" : "All"}</option>
                      <option value="instock">{isZh ? "充足" : "INSTOCK"}</option>
                      <option value="lowstock">{isZh ? "低库存" : "LOWSTOCK"}</option>
                      <option value="outofstock">{isZh ? "缺货" : "OUTOFSTOCK"}</option>
                    </select>
                  </th>
                </tr>
              </thead>

              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center">
                      <p
                        style={{ color: "var(--prv-ink-secondary)" }}
                        className="text-sm font-medium"
                      >
                        {isZh
                          ? "没有符合当前列筛选条件的记录"
                          : "No records match the active column filters"}
                      </p>
                      <div className="mt-3">
                        <PrimeButton variant="primary" size="xs" onClick={resetAll}>
                          {isZh ? "清空全部筛选" : "Clear All Filters"}
                        </PrimeButton>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => {
                    const tag = statusTag(item.status);
                    return (
                      <tr
                        key={item.sku}
                        style={{ borderColor: "var(--prv-border)" }}
                        className="prv-ctrl border-b last:border-b-0 hover:bg-[var(--prv-bg-hover)]"
                      >
                        <td
                          style={{
                            fontFamily: "var(--prv-font-mono)",
                            color: "var(--prv-primary-ink)",
                          }}
                          className="prv-tabular px-3.5 py-2.5 font-semibold whitespace-nowrap"
                        >
                          {item.sku}
                        </td>
                        <td
                          style={{ color: "var(--prv-ink)" }}
                          className="px-3.5 py-2.5 font-medium"
                        >
                          {isZh ? item.name.zh : item.name.en}
                        </td>
                        <td
                          style={{ color: "var(--prv-ink-secondary)" }}
                          className="px-3.5 py-2.5 whitespace-nowrap"
                        >
                          {item.nodeLabel}
                        </td>
                        <td
                          style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink)" }}
                          className="prv-tabular px-3.5 py-2.5 font-semibold whitespace-nowrap"
                        >
                          {item.stock}
                        </td>
                        <td
                          style={{
                            fontFamily: "var(--prv-font-mono)",
                            color: "var(--prv-ink-muted)",
                          }}
                          className="prv-tabular px-3.5 py-2.5 whitespace-nowrap"
                        >
                          ${item.unitPrice}
                        </td>
                        <td className="px-3.5 py-2.5 whitespace-nowrap">
                          <PrimeTag severity={tag.severity}>{tag.label}</PrimeTag>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Aura Paginator Footer */}
          <div
            style={{
              backgroundColor: "var(--prv-bg-subtle)",
              borderColor: "var(--prv-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-xs"
          >
            <span
              style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink-muted)" }}
              className="prv-tabular"
            >
              {isZh
                ? `显示 1–${filtered.length} 条，共 ${INVENTORY_ITEMS.length} 条记录`
                : `Showing 1–${filtered.length} of ${INVENTORY_ITEMS.length} entries`}
            </span>
            <div className="flex items-center gap-1.5">
              <PrimeTag severity="success">PAGE 1 / 1</PrimeTag>
            </div>
          </div>
        </PrimeCard>
      </div>
    </div>
  );
}
