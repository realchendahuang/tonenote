import * as React from "react";
import {
  CheckSquare,
  Download,
  PackageCheck,
  Printer,
  Search,
  Square,
  Truck,
  X,
} from "lucide-react";
import {
  PolarisBadge,
  PolarisBagMark,
  PolarisBanner,
  PolarisButton,
  PolarisCard,
  PolarisIcon,
  PolarisMetricValue,
  PolarisTabs,
  type PolarisTone,
} from "../primitives";

type PaymentState = "paid" | "pending" | "refunded" | "chargeback";
type FulfillState = "fulfilled" | "unfulfilled" | "partial";

interface OrderRecord {
  id: string;
  dateZh: string;
  dateEn: string;
  customer: string;
  channel: string;
  items: number;
  total: number;
  payment: PaymentState;
  fulfillment: FulfillState;
  carrier: string;
  destinationZh: string;
  destinationEn: string;
}

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "#1084",
    dateZh: "今天 14:22",
    dateEn: "Today, 2:22 PM",
    customer: "Clara Lin",
    channel: "Online Store",
    items: 3,
    total: 342.0,
    payment: "paid",
    fulfillment: "unfulfilled",
    carrier: "DHL Express",
    destinationZh: "上海 · 静安区",
    destinationEn: "San Francisco, CA",
  },
  {
    id: "#1083",
    dateZh: "今天 13:48",
    dateEn: "Today, 1:48 PM",
    customer: "Marcus Vance",
    channel: "Shop App",
    items: 1,
    total: 168.0,
    payment: "paid",
    fulfillment: "unfulfilled",
    carrier: "UPS Ground",
    destinationZh: "北京 · 朝阳区",
    destinationEn: "Austin, TX",
  },
  {
    id: "#1082",
    dateZh: "今天 11:05",
    dateEn: "Today, 11:05 AM",
    customer: "Hannah Sato",
    channel: "POS Retail",
    items: 2,
    total: 224.5,
    payment: "paid",
    fulfillment: "partial",
    carrier: "FedEx 2Day",
    destinationZh: "东京 · 涩谷区",
    destinationEn: "Seattle, WA",
  },
  {
    id: "#1081",
    dateZh: "昨天 19:40",
    dateEn: "Yesterday, 7:40 PM",
    customer: "Owen Brooks",
    channel: "B2B Wholesale",
    items: 8,
    total: 1296.0,
    payment: "pending",
    fulfillment: "unfulfilled",
    carrier: "Freight LTL",
    destinationZh: "深圳 · 南山区",
    destinationEn: "Chicago, IL",
  },
  {
    id: "#1080",
    dateZh: "昨天 16:12",
    dateEn: "Yesterday, 4:12 PM",
    customer: "Nadia Chen",
    channel: "Online Store",
    items: 2,
    total: 176.0,
    payment: "paid",
    fulfillment: "fulfilled",
    carrier: "USPS Priority",
    destinationZh: "杭州 · 西湖区",
    destinationEn: "Portland, OR",
  },
  {
    id: "#1079",
    dateZh: "昨天 09:30",
    dateEn: "Yesterday, 9:30 AM",
    customer: "Lucas Meyer",
    channel: "Online Store",
    items: 1,
    total: 112.0,
    payment: "chargeback",
    fulfillment: "fulfilled",
    carrier: "DHL Parcel",
    destinationZh: "柏林 · 米特区",
    destinationEn: "Berlin, DE",
  },
];

type TabFilter = "all" | "unfulfilled" | "unpaid" | "fulfilled";

export default function ShopifyPolarisWorkspace({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [orders, setOrders] = React.useState<OrderRecord[]>(INITIAL_ORDERS);
  const [tab, setTab] = React.useState<TabFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["#1084", "#1083"]);
  const [activeOrderId, setActiveOrderId] = React.useState<string>("#1084");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    return orders.filter((o) => {
      if (tab === "unfulfilled" && o.fulfillment === "fulfilled") return false;
      if (tab === "unpaid" && o.payment !== "pending" && o.payment !== "chargeback")
        return false;
      if (tab === "fulfilled" && o.fulfillment !== "fulfilled") return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.channel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, tab, query]);

  const activeOrder =
    orders.find((o) => o.id === activeOrderId) ?? filtered[0] ?? orders[0];

  const allVisibleSelected =
    filtered.length > 0 && filtered.every((o) => selectedIds.includes(o.id));

  const toggleAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((o) => o.id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const batchFulfill = () => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    setOrders((prev) =>
      prev.map((o) =>
        selectedIds.includes(o.id) ? { ...o, fulfillment: "fulfilled" } : o
      )
    );
    setSelectedIds([]);
    setToastMsg(
      isZh
        ? `已为 ${count} 笔订单完成打单并标记为「已发货」。`
        : `Fulfilled ${count} selected order(s) and dispatched carrier tracking.`
    );
  };

  const batchCapture = () => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    setOrders((prev) =>
      prev.map((o) =>
        selectedIds.includes(o.id) && o.payment === "pending"
          ? { ...o, payment: "paid" }
          : o
      )
    );
    setToastMsg(
      isZh
        ? `已对 ${count} 笔选中订单执行批量收款核销。`
        : `Captured pending payments for ${count} selected order(s).`
    );
  };

  const totalGmv = orders.reduce((acc, o) => acc + o.total, 0);
  const unfulfilledCount = orders.filter((o) => o.fulfillment !== "fulfilled").length;
  const fulfilledCount = orders.filter((o) => o.fulfillment === "fulfilled").length;

  const paymentBadge = (state: PaymentState): { tone: PolarisTone; label: string } => {
    switch (state) {
      case "paid":
        return { tone: "success", label: isZh ? "已支付" : "Paid" };
      case "pending":
        return { tone: "attention", label: isZh ? "待收款" : "Payment pending" };
      case "refunded":
        return { tone: "neutral", label: isZh ? "已退款" : "Refunded" };
      case "chargeback":
        return { tone: "critical", label: isZh ? "拒付争议" : "Chargeback" };
    }
  };

  const fulfillBadge = (
    state: FulfillState
  ): { tone: PolarisTone; progress: "complete" | "partiallyComplete" | "incomplete"; label: string } => {
    switch (state) {
      case "fulfilled":
        return { tone: "success", progress: "complete", label: isZh ? "已发货" : "Fulfilled" };
      case "partial":
        return {
          tone: "warning",
          progress: "partiallyComplete",
          label: isZh ? "部分发货" : "Partially fulfilled",
        };
      case "unfulfilled":
        return {
          tone: "attention",
          progress: "incomplete",
          label: isZh ? "待发货" : "Unfulfilled",
        };
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pol-bg)",
        color: "var(--pol-ink)",
        fontFamily: "var(--pol-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <PolarisBagMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)]">
                {isZh ? "订单与履约" : "Orders"}
              </h1>
              <p className="text-xs text-[var(--pol-ink-secondary)]">
                {isZh
                  ? "Kestrel Goods 旗舰店 · 所有仓库实时同步"
                  : "Kestrel Goods Flagship · All locations synced"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PolarisButton variant="secondary" size="md">
              <PolarisIcon icon={Download} size="sm" />
              <span>{isZh ? "导出 CSV" : "Export"}</span>
            </PolarisButton>
            <PolarisButton variant="primary" size="md" onClick={batchFulfill}>
              <PolarisIcon icon={PackageCheck} size="sm" />
              <span>{isZh ? "创建发货批次" : "Create order"}</span>
            </PolarisButton>
          </div>
        </div>

        {/* Live Action Feedback Banner */}
        {toastMsg ? (
          <PolarisBanner
            tone="success"
            title={toastMsg}
            onDismiss={() => setToastMsg(null)}
          />
        ) : null}

        {/* GMV KPI Summary Bar */}
        <PolarisCard className="p-4">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="min-w-0 border-r border-transparent lg:border-[var(--pol-border)] lg:pr-4">
              <PolarisMetricValue
                label={isZh ? "总订单金额 (GMV)" : "Total GMV"}
                value={`$${totalGmv.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                delta="+12.8%"
                tone="success"
              />
            </div>
            <div className="min-w-0 border-r border-transparent lg:border-[var(--pol-border)] lg:pr-4">
              <PolarisMetricValue
                label={isZh ? "待履约订单" : "Unfulfilled"}
                value={String(unfulfilledCount)}
                delta={unfulfilledCount > 0 ? (isZh ? "需处理" : "Action") : (isZh ? "已清空" : "Clear")}
                tone={unfulfilledCount > 0 ? "attention" : "success"}
              />
            </div>
            <div className="min-w-0 border-r border-transparent lg:border-[var(--pol-border)] lg:pr-4">
              <PolarisMetricValue
                label={isZh ? "已完成履约" : "Fulfilled"}
                value={String(fulfilledCount)}
                delta="98.4% SLA"
                tone="info"
              />
            </div>
            <div className="min-w-0">
              <PolarisMetricValue
                label={isZh ? "拒付争议提醒" : "Open disputes"}
                value="1"
                delta={isZh ? "高优先" : "Urgent"}
                tone="critical"
              />
            </div>
          </div>
        </PolarisCard>

        {/* Main Grid: IndexTable + Side Order Inspector */}
        <div className="grid gap-5 lg:grid-cols-12">
          <PolarisCard className="min-w-0 overflow-hidden lg:col-span-8">
            {/* Filter Tabs & Search Toolbar */}
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--pol-border)] p-3.5 sm:flex-row sm:items-center">
              <PolarisTabs
                value={tab}
                onChange={setTab}
                tabs={[
                  { id: "all", label: isZh ? "全部" : "All", count: orders.length },
                  {
                    id: "unfulfilled",
                    label: isZh ? "待发货" : "Unfulfilled",
                    count: unfulfilledCount,
                  },
                  {
                    id: "unpaid",
                    label: isZh ? "异常/未付" : "Unpaid",
                    count: orders.filter(
                      (o) => o.payment === "pending" || o.payment === "chargeback"
                    ).length,
                  },
                  {
                    id: "fulfilled",
                    label: isZh ? "已发货" : "Fulfilled",
                    count: fulfilledCount,
                  },
                ]}
              />

              <div className="relative min-w-0 sm:w-56">
                <PolarisIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--pol-ink-muted)]"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索订单号或顾客…" : "Filter orders or customers..."}
                  style={{
                    backgroundColor: "var(--pol-surface-secondary)",
                    borderColor: "var(--pol-border-strong)",
                    color: "var(--pol-ink)",
                  }}
                  className="pol-focus h-8 w-full rounded-[8px] border pr-2.5 pl-8 text-xs"
                />
              </div>
            </div>

            {/* Batch Action Bar */}
            {selectedIds.length > 0 ? (
              <div
                style={{
                  backgroundColor: "var(--pol-surface-secondary)",
                  borderColor: "var(--pol-border)",
                }}
                className="pol-appear flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--pol-ink-strong)]">
                  <span>
                    {isZh
                      ? `已选中 ${selectedIds.length} 笔订单`
                      : `${selectedIds.length} selected`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="pol-focus inline-flex cursor-pointer items-center gap-0.5 text-[11.5px] font-medium text-[var(--pol-link)] hover:underline"
                  >
                    <PolarisIcon icon={X} size="xs" />
                    <span>{isZh ? "取消选择" : "Clear"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <PolarisButton variant="primary" size="sm" onClick={batchFulfill}>
                    <PolarisIcon icon={Truck} size="xs" />
                    <span>{isZh ? "批量发货" : "Fulfill orders"}</span>
                  </PolarisButton>
                  <PolarisButton variant="secondary" size="sm" onClick={batchCapture}>
                    <span>{isZh ? "批量收款" : "Capture payments"}</span>
                  </PolarisButton>
                  <PolarisButton variant="secondary" size="sm">
                    <PolarisIcon icon={Printer} size="xs" />
                    <span>{isZh ? "打印面单" : "Print labels"}</span>
                  </PolarisButton>
                </div>
              </div>
            ) : null}

            {/* IndexTable */}
            <div className="w-full min-w-0 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--pol-surface-secondary)",
                      borderColor: "var(--pol-border)",
                      color: "var(--pol-ink-secondary)",
                    }}
                    className="border-b text-[11.5px] font-medium"
                  >
                    <th className="w-10 px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={toggleAll}
                        aria-label="Select all orders"
                        className="pol-focus flex cursor-pointer items-center text-[var(--pol-ink-secondary)] hover:text-[var(--pol-ink-strong)]"
                      >
                        <PolarisIcon
                          icon={allVisibleSelected ? CheckSquare : Square}
                          size="sm"
                        />
                      </button>
                    </th>
                    <th className="px-2 py-2.5">{isZh ? "订单" : "Order"}</th>
                    <th className="px-2 py-2.5">{isZh ? "时间" : "Date"}</th>
                    <th className="px-2 py-2.5">{isZh ? "顾客" : "Customer"}</th>
                    <th className="px-2 py-2.5 text-right">{isZh ? "总额" : "Total"}</th>
                    <th className="px-2 py-2.5">{isZh ? "支付状态" : "Payment"}</th>
                    <th className="px-3 py-2.5">{isZh ? "履约状态" : "Fulfillment"}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((order) => {
                    const checked = selectedIds.includes(order.id);
                    const inspected = activeOrder?.id === order.id;
                    const pBadge = paymentBadge(order.payment);
                    const fBadge = fulfillBadge(order.fulfillment);
                    return (
                      <tr
                        key={order.id}
                        onClick={() => setActiveOrderId(order.id)}
                        style={{
                          backgroundColor: checked
                            ? "var(--pol-surface-selected)"
                            : inspected
                              ? "var(--pol-surface-hover)"
                              : "transparent",
                          borderColor: "var(--pol-border-secondary)",
                        }}
                        className="pol-row cursor-pointer border-b last:border-b-0"
                      >
                        <td
                          className="px-3.5 py-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRow(order.id);
                          }}
                        >
                          <button
                            type="button"
                            aria-label={`Select order ${order.id}`}
                            className="pol-focus flex cursor-pointer items-center text-[var(--pol-ink)]"
                          >
                            <PolarisIcon
                              icon={checked ? CheckSquare : Square}
                              size="sm"
                            />
                          </button>
                        </td>
                        <td className="px-2 py-3">
                          <span
                            style={{ fontFamily: "var(--pol-font-mono)" }}
                            className="font-semibold text-[var(--pol-ink-strong)]"
                          >
                            {order.id}
                          </span>
                        </td>
                        <td className="px-2 py-3 text-xs text-[var(--pol-ink-secondary)] whitespace-nowrap">
                          {isZh ? order.dateZh : order.dateEn}
                        </td>
                        <td className="px-2 py-3 font-medium text-[var(--pol-ink)] whitespace-nowrap">
                          {order.customer}
                        </td>
                        <td className="pol-tabular px-2 py-3 text-right font-semibold text-[var(--pol-ink-strong)] whitespace-nowrap">
                          ${order.total.toFixed(2)}
                        </td>
                        <td className="px-2 py-3">
                          <PolarisBadge tone={pBadge.tone} progress="complete">
                            {pBadge.label}
                          </PolarisBadge>
                        </td>
                        <td className="px-3 py-3">
                          <PolarisBadge tone={fBadge.tone} progress={fBadge.progress}>
                            {fBadge.label}
                          </PolarisBadge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </PolarisCard>

          {/* Right Order Inspector Panel */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            {activeOrder ? (
              <PolarisCard className="space-y-4 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--pol-font-mono)" }}
                        className="text-base font-bold text-[var(--pol-ink-strong)]"
                      >
                        {activeOrder.id}
                      </span>
                      <PolarisBadge tone={fulfillBadge(activeOrder.fulfillment).tone}>
                        {fulfillBadge(activeOrder.fulfillment).label}
                      </PolarisBadge>
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--pol-ink-secondary)]">
                      {activeOrder.customer} · {activeOrder.channel}
                    </div>
                  </div>
                  <span className="pol-tabular text-sm font-bold text-[var(--pol-ink-strong)]">
                    ${activeOrder.total.toFixed(2)}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--pol-ink-secondary)]">
                      {isZh ? "商品件数" : "Line items"}
                    </span>
                    <span className="pol-tabular font-semibold text-[var(--pol-ink-strong)]">
                      {activeOrder.items} {isZh ? "件 SKU" : "items"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--pol-ink-secondary)]">
                      {isZh ? "承运商" : "Carrier"}
                    </span>
                    <span className="font-medium text-[var(--pol-ink)]">
                      {activeOrder.carrier}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--pol-ink-secondary)]">
                      {isZh ? "目的地" : "Destination"}
                    </span>
                    <span className="font-medium text-[var(--pol-ink)]">
                      {isZh ? activeOrder.destinationZh : activeOrder.destinationEn}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-[var(--pol-border)] pt-3">
                  <PolarisButton
                    variant="primary"
                    size="md"
                    className="flex-1"
                    disabled={activeOrder.fulfillment === "fulfilled"}
                    onClick={() => {
                      setOrders((prev) =>
                        prev.map((o) =>
                          o.id === activeOrder.id
                            ? { ...o, fulfillment: "fulfilled" }
                            : o
                        )
                      );
                      setToastMsg(
                        isZh
                          ? `订单 ${activeOrder.id} 已生成 ${activeOrder.carrier} 运单并发货。`
                          : `Order ${activeOrder.id} fulfilled via ${activeOrder.carrier}.`
                      );
                    }}
                  >
                    <PolarisIcon icon={Truck} size="sm" />
                    <span>
                      {activeOrder.fulfillment === "fulfilled"
                        ? isZh
                          ? "已完成发货"
                          : "Already fulfilled"
                        : isZh
                          ? "一键履约发货"
                          : "Fulfill item(s)"}
                    </span>
                  </PolarisButton>
                  <PolarisButton variant="secondary" size="md">
                    <PolarisIcon icon={Printer} size="sm" />
                  </PolarisButton>
                </div>
              </PolarisCard>
            ) : null}

            <PolarisBanner
              tone="warning"
              title={
                isZh
                  ? "DHL Express 截单提醒（17:00）"
                  : "DHL Express pickup cutoff at 5:00 PM"
              }
            >
              {isZh
                ? "请在今日 17:00 前完成所有加急订单打单，以确保当日揽收时效。"
                : "Purchase labels for priority orders before 5:00 PM to make today's carrier dispatch."}
            </PolarisBanner>
          </aside>
        </div>
      </div>
    </div>
  );
}
