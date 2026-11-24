import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import * as React from "react";
import {
  PolarisAdminFrame,
  PolarisBadge,
  PolarisButton,
  PolarisCard,
  PolarisIcon,
  PolarisMetricValue,
  type PolarisProductArtId,
  PolarisProductThumb,
  PolarisSalesChart,
} from "../primitives";

interface StorefrontItem {
  id: PolarisProductArtId;
  sku: string;
  nameZh: string;
  nameEn: string;
  variantZh: string;
  variantEn: string;
  price: number;
  stock: number;
}

const STOREFRONT_ITEMS: StorefrontItem[] = [
  {
    id: "kettle",
    sku: "KST-KTL-09",
    nameZh: "精准温控手冲壶 Pro",
    nameEn: "Precision Pour-Over Kettle",
    variantZh: "哑光炭黑 · 0.9L",
    variantEn: "Matte Charcoal · 0.9L",
    price: 168,
    stock: 4,
  },
  {
    id: "dripper",
    sku: "KST-DRP-02",
    nameZh: "双壁陶瓷滤杯套装",
    nameEn: "Double-Wall Ceramic Dripper",
    variantZh: "暖石灰 · V02",
    variantEn: "Warm Stone · V02",
    price: 64,
    stock: 28,
  },
  {
    id: "scale",
    sku: "KST-SCL-14",
    nameZh: "0.1g 意式电子秤",
    nameEn: "0.1g Espresso Flow Scale",
    variantZh: "拉丝阳极银 · USB-C",
    variantEn: "Anodized Silver · USB-C",
    price: 112,
    stock: 19,
  },
];

interface SyncedOrder {
  id: string;
  customer: string;
  itemZh: string;
  itemEn: string;
  total: number;
  fulfilled: boolean;
  justArrived?: boolean;
}

const INITIAL_ORDERS: SyncedOrder[] = [
  {
    id: "#1052",
    customer: "Lin Mei",
    itemZh: "精准温控手冲壶 Pro × 1",
    itemEn: "Precision Pour-Over Kettle × 1",
    total: 168,
    fulfilled: true,
  },
  {
    id: "#1051",
    customer: "Devon Park",
    itemZh: "0.1g 意式电子秤 × 2",
    itemEn: "0.1g Espresso Flow Scale × 2",
    total: 224,
    fulfilled: false,
  },
  {
    id: "#1050",
    customer: "Hannah Sato",
    itemZh: "双壁陶瓷滤杯套装 × 1",
    itemEn: "Double-Wall Ceramic Dripper × 1",
    total: 64,
    fulfilled: false,
  },
];

const RANGE_DATA = {
  today: {
    series: [1240, 1890, 2410, 2180, 3120, 3840, 3740],
    comparison: [1100, 1520, 1980, 2050, 2600, 2940, 3210],
    labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "Now"],
    sessions: "1,482",
    conversion: "4.62%",
    ordersDelta: "+14.2%",
  },
  "7d": {
    series: [14200, 16800, 15900, 19400, 22100, 24600, 21800],
    comparison: [12900, 14100, 14800, 16200, 18500, 20100, 19200],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    sessions: "11,240",
    conversion: "4.38%",
    ordersDelta: "+18.6%",
  },
  "30d": {
    series: [72400, 81200, 88600, 94100, 102500, 114200, 128450],
    comparison: [64000, 69500, 74200, 79800, 86100, 92400, 101200],
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "Now"],
    sessions: "48,910",
    conversion: "4.51%",
    ordersDelta: "+22.4%",
  },
} as const;

export default function ShopifyPolarisLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [range, setRange] = React.useState<"today" | "7d" | "30d">("today");
  const [selectedItemId, setSelectedItemId] = React.useState<PolarisProductArtId>("kettle");
  const [qty, setQty] = React.useState(1);
  const [orders, setOrders] = React.useState<SyncedOrder[]>(INITIAL_ORDERS);
  const [gmv, setGmv] = React.useState(18420.5);
  const [orderSeq, setOrderSeq] = React.useState(1053);

  const selectedItem = STOREFRONT_ITEMS.find((i) => i.id === selectedItemId) ?? STOREFRONT_ITEMS[0];
  const chartSpec = RANGE_DATA[range];
  const unfulfilledCount = orders.filter((o) => !o.fulfilled).length;

  const displaySales = range === "today" ? gmv : range === "7d" ? gmv + 116380 : gmv + 462180;

  const simulateCheckout = () => {
    const subtotal = selectedItem.price * qty;
    const nextOrder: SyncedOrder = {
      id: `#${orderSeq}`,
      customer: isZh ? "新访客 · 实时下单" : "Live Storefront Buyer",
      itemZh: `${selectedItem.nameZh} × ${qty}`,
      itemEn: `${selectedItem.nameEn} × ${qty}`,
      total: subtotal,
      fulfilled: false,
      justArrived: true,
    };
    setOrderSeq((n) => n + 1);
    setGmv((prev) => prev + subtotal);
    setOrders((prev) => [
      nextOrder,
      ...prev.map((o) => ({ ...o, justArrived: false })).slice(0, 3),
    ]);
  };

  const toggleFulfill = (id: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, fulfilled: !o.fulfilled } : o)));
  };

  return (
    <PolarisAdminFrame activeNav="home" unfulfilledBadge={unfulfilledCount} locale={locale}>
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Page Header + Timeframe Controls */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)]">
              {isZh ? "早上好，Kestrel Goods" : "Good morning, Kestrel Goods"}
            </h1>
            <p className="text-xs text-[var(--pol-ink-secondary)]">
              {isZh
                ? "所有线上与门店渠道已同步 · 下次结算将于明日 09:00 到账"
                : "All sales channels synced · Next scheduled payout arrives tomorrow"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "today", label: isZh ? "今日" : "Today" },
                { id: "7d", label: isZh ? "近 7 天" : "Last 7 days" },
                { id: "30d", label: isZh ? "近 30 天" : "Last 30 days" },
              ] as const
            ).map((r) => {
              const active = range === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRange(r.id)}
                  style={{
                    backgroundColor: active ? "var(--pol-surface)" : "transparent",
                    color: active ? "var(--pol-ink-strong)" : "var(--pol-ink-secondary)",
                    boxShadow: active ? "var(--pol-shadow-100)" : "none",
                    borderColor: active ? "var(--pol-border-strong)" : "transparent",
                  }}
                  className="pol-focus cursor-pointer rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-colors"
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Authentic Shopify Admin Analytics Card with Live Area Chart */}
        <PolarisCard className="space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-4 border-b border-[var(--pol-border)] pb-4 lg:grid-cols-4">
            <PolarisMetricValue
              label={isZh ? "总销售额 (GMV)" : "Total sales"}
              value={`$${displaySales.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
              delta={chartSpec.ordersDelta}
              tone="success"
            />
            <PolarisMetricValue
              label={isZh ? "活跃访客会话" : "Sessions"}
              value={chartSpec.sessions}
              delta="+9.4%"
              tone="info"
            />
            <PolarisMetricValue
              label={isZh ? "结账转化率" : "Conversion rate"}
              value={chartSpec.conversion}
              delta="+0.4pt"
              tone="success"
            />
            <PolarisMetricValue
              label={isZh ? "待履约订单" : "Orders to fulfill"}
              value={String(unfulfilledCount)}
              delta={
                unfulfilledCount > 0 ? (isZh ? "待打单" : "Action") : isZh ? "已清空" : "All clear"
              }
              tone={unfulfilledCount > 0 ? "attention" : "success"}
            />
          </div>

          <PolarisSalesChart
            series={[...chartSpec.series]}
            comparison={[...chartSpec.comparison]}
            labels={[...chartSpec.labels]}
          />
        </PolarisCard>

        {/* Merchant Actionable Strip (Signature Polaris Compact Action Pills) */}
        <div className="grid gap-3 sm:grid-cols-2">
          <PolarisCard className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <PolarisIcon icon={Truck} size="md" className="text-[var(--pol-ink-strong)]" />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-[var(--pol-ink-strong)]">
                  {isZh
                    ? `${unfulfilledCount} 笔订单等待打单发货`
                    : `${unfulfilledCount} order(s) ready to fulfill`}
                </div>
                <div className="truncate text-[11px] text-[var(--pol-ink-secondary)]">
                  {isZh ? "DHL Express 截单时间为 17:00" : "DHL Express pickup cutoff at 5:00 PM"}
                </div>
              </div>
            </div>
            <PolarisBadge tone={unfulfilledCount > 0 ? "attention" : "success"}>
              {unfulfilledCount > 0 ? (isZh ? "待处理" : "Ready") : isZh ? "已完成" : "Done"}
            </PolarisBadge>
          </PolarisCard>

          <PolarisCard className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <PolarisIcon
                icon={AlertTriangle}
                size="md"
                className="text-[var(--pol-warning-fill)]"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "1 个主力 SKU 库存低于安全阈值" : "1 flagship variant running low"}
                </div>
                <div className="truncate text-[11px] text-[var(--pol-ink-secondary)]">
                  {isZh
                    ? "温控手冲壶 Pro · 哑光炭黑仅剩 4 件"
                    : "Pour-Over Kettle · Matte Charcoal (4 left)"}
                </div>
              </div>
            </div>
            <PolarisBadge tone="warning">{isZh ? "低库存" : "Low stock"}</PolarisBadge>
          </PolarisCard>
        </div>

        {/* Live Storefront <-> Admin Real-Time Order Sync Studio */}
        <section className="grid items-stretch gap-4 lg:grid-cols-12">
          {/* Left: Storefront Checkout Simulator with Bespoke Product Vector Artwork */}
          <PolarisCard className="flex min-w-0 flex-col justify-between space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                <div className="flex items-center gap-2">
                  <PolarisIcon icon={Store} size="sm" className="text-[var(--pol-emerald)]" />
                  <span className="text-xs font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "线上店铺实时下单模拟器" : "Live Storefront Checkout"}
                  </span>
                </div>
                <span
                  style={{ fontFamily: "var(--pol-font-mono)" }}
                  className="text-[11px] text-[var(--pol-ink-muted)]"
                >
                  kestrelgoods.shop
                </span>
              </div>

              {/* Selected Product Preview with Custom Industrial SVG */}
              <div
                style={{
                  backgroundColor: "var(--pol-surface-secondary)",
                  borderColor: "var(--pol-border)",
                }}
                className="flex items-center justify-between gap-3 rounded-[10px] border p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <PolarisProductThumb kind={selectedItem.id} className="h-14 w-14" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[var(--pol-ink-strong)]">
                      {isZh ? selectedItem.nameZh : selectedItem.nameEn}
                    </div>
                    <div className="truncate text-xs text-[var(--pol-ink-secondary)]">
                      {isZh ? selectedItem.variantZh : selectedItem.variantEn}
                    </div>
                    <div
                      style={{ fontFamily: "var(--pol-font-mono)" }}
                      className="mt-0.5 text-[10px] text-[var(--pol-ink-muted)]"
                    >
                      SKU: {selectedItem.sku}
                    </div>
                  </div>
                </div>
                <div className="pol-tabular shrink-0 text-right">
                  <div className="text-base font-bold text-[var(--pol-ink-strong)]">
                    ${selectedItem.price}
                  </div>
                  <div className="text-[11px] text-[var(--pol-ink-muted)]">
                    {isZh ? `库存 ${selectedItem.stock}` : `${selectedItem.stock} in stock`}
                  </div>
                </div>
              </div>

              {/* Product Picker Pills */}
              <div className="grid grid-cols-3 gap-2">
                {STOREFRONT_ITEMS.map((item) => {
                  const active = item.id === selectedItemId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItemId(item.id)}
                      style={{
                        backgroundColor: active
                          ? "var(--pol-surface)"
                          : "var(--pol-surface-secondary)",
                        borderColor: active ? "var(--pol-ink-strong)" : "var(--pol-border)",
                      }}
                      className="pol-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-[8px] border p-2 text-center transition-colors"
                    >
                      <PolarisProductThumb kind={item.id} className="h-9 w-9" />
                      <span className="w-full truncate text-[11px] font-semibold text-[var(--pol-ink-strong)]">
                        {isZh ? item.nameZh.slice(0, 5) : item.id}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--pol-ink-secondary)]">
                  {isZh ? "购买数量" : "Quantity"}
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <PolarisButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                  >
                    −
                  </PolarisButton>
                  <span className="pol-tabular w-7 text-center font-mono text-xs font-bold">
                    {qty}
                  </span>
                  <PolarisButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setQty((n) => Math.min(5, n + 1))}
                  >
                    +
                  </PolarisButton>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <PolarisButton
                variant="emerald"
                size="lg"
                onClick={simulateCheckout}
                className="w-full"
              >
                <PolarisIcon icon={Sparkles} size="sm" />
                <span className="pol-tabular">
                  {isZh
                    ? `模拟顾客结账 · $${(selectedItem.price * qty).toFixed(2)}`
                    : `Simulate Checkout · $${(selectedItem.price * qty).toFixed(2)}`}
                </span>
              </PolarisButton>
            </div>
          </PolarisCard>

          {/* Right: Live Admin Orders Ledger synced instantaneously */}
          <PolarisCard className="flex min-w-0 flex-col justify-between space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                <div className="flex items-center gap-2">
                  <PolarisIcon
                    icon={PackageCheck}
                    size="sm"
                    className="text-[var(--pol-ink-strong)]"
                  />
                  <span className="text-xs font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "后台实时订单流水" : "Live Admin Order Stream"}
                  </span>
                </div>
                <PolarisBadge tone="info" progress="complete">
                  {isZh ? "即时同步" : "Real-time"}
                </PolarisBadge>
              </div>

              <div className="divide-y divide-[var(--pol-border)]">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className={`flex items-center justify-between gap-3 py-2.5 ${
                      order.justArrived ? "pol-appear" : ""
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--pol-font-mono)" }}
                          className="text-xs font-bold text-[var(--pol-link)]"
                        >
                          {order.id}
                        </span>
                        <span className="truncate text-xs font-semibold text-[var(--pol-ink-strong)]">
                          {order.customer}
                        </span>
                        {order.justArrived ? (
                          <PolarisBadge tone="success">{isZh ? "新单" : "New"}</PolarisBadge>
                        ) : null}
                      </div>
                      <div className="truncate text-[11px] text-[var(--pol-ink-secondary)]">
                        {isZh ? order.itemZh : order.itemEn}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="pol-tabular font-mono text-xs font-semibold text-[var(--pol-ink-strong)]">
                        ${order.total.toFixed(2)}
                      </span>
                      <PolarisButton
                        variant={order.fulfilled ? "secondary" : "primary"}
                        size="sm"
                        onClick={() => toggleFulfill(order.id)}
                      >
                        {order.fulfilled ? (
                          <>
                            <PolarisIcon icon={CheckCircle2} size="xs" />
                            <span>{isZh ? "已发" : "Fulfilled"}</span>
                          </>
                        ) : (
                          <span>{isZh ? "发货" : "Fulfill"}</span>
                        )}
                      </PolarisButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payout & Sales Channel Summary Footer inside Card */}
            <div
              style={{
                backgroundColor: "var(--pol-surface-secondary)",
                borderColor: "var(--pol-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2.5 text-xs"
            >
              <div className="inline-flex items-center gap-2">
                <PolarisIcon icon={CreditCard} size="xs" className="text-[var(--pol-emerald)]" />
                <span className="font-medium text-[var(--pol-ink-secondary)]">
                  {isZh ? "下一笔结算入账：" : "Next scheduled payout:"}
                </span>
                <span className="pol-tabular font-mono font-bold text-[var(--pol-ink-strong)]">
                  $14,820.40
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 font-semibold text-[var(--pol-link)]">
                <span>{isZh ? "查看明细" : "View payouts"}</span>
                <PolarisIcon icon={ArrowUpRight} size="xs" />
              </span>
            </div>
          </PolarisCard>
        </section>

        {/* Sales Channel Performance Breakdown */}
        <PolarisCard className="p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--pol-ink-strong)]">
              {isZh ? "各销售渠道成交分布" : "Sales by channel"}
            </h2>
            <span className="text-xs text-[var(--pol-ink-muted)]">
              {isZh ? "含线上商店、Shop App 与实体 POS" : "Online Store, Shop App & Retail POS"}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                name: isZh ? "线上商店 Online Store" : "Online Store",
                share: "68%",
                amount: "$12,526.00",
                icon: Store,
              },
              {
                name: "Shop App",
                share: "21%",
                amount: "$3,868.50",
                icon: ShoppingBag,
              },
              {
                name: isZh ? "线下门店 POS Retail" : "Point of Sale",
                share: "11%",
                amount: "$2,026.00",
                icon: CreditCard,
              },
            ].map((ch) => (
              <div
                key={ch.name}
                style={{
                  backgroundColor: "var(--pol-surface-secondary)",
                  borderColor: "var(--pol-border)",
                }}
                className="space-y-2 rounded-[8px] border p-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--pol-ink-strong)]">
                    <PolarisIcon icon={ch.icon} size="xs" />
                    <span>{ch.name}</span>
                  </span>
                  <span className="pol-tabular font-mono text-[11px] font-bold text-[var(--pol-emerald-ink)]">
                    {ch.share}
                  </span>
                </div>
                <div className="pol-tabular font-mono text-base font-bold text-[var(--pol-ink-strong)]">
                  {ch.amount}
                </div>
              </div>
            ))}
          </div>
        </PolarisCard>
      </div>
    </PolarisAdminFrame>
  );
}
