import * as React from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Globe,
  Layers,
  Package,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import {
  PolarisBadge,
  PolarisBagMark,
  PolarisButton,
  PolarisCard,
  PolarisIcon,
  PolarisMetricValue,
} from "../primitives";

interface StorefrontItem {
  id: string;
  sku: string;
  nameZh: string;
  nameEn: string;
  shortZh: string;
  shortEn: string;
  variantZh: string;
  variantEn: string;
  price: number;
  swatch: string;
}

const STOREFRONT_ITEMS: StorefrontItem[] = [
  {
    id: "kettle",
    sku: "KST-KTL-09",
    nameZh: "精准温控手冲壶",
    nameEn: "Precision Pour-Over Kettle",
    shortZh: "温控手冲壶",
    shortEn: "Kettle",
    variantZh: "哑光炭黑 · 0.9L",
    variantEn: "Matte Charcoal · 0.9L",
    price: 168,
    swatch: "#303030",
  },
  {
    id: "dripper",
    sku: "KST-DRP-02",
    nameZh: "双壁陶瓷滤杯套装",
    nameEn: "Double-Wall Ceramic Dripper",
    shortZh: "陶瓷滤杯",
    shortEn: "Dripper",
    variantZh: "暖石灰 · V02",
    variantEn: "Warm Stone · V02",
    price: 64,
    swatch: "#8c867d",
  },
  {
    id: "scale",
    sku: "KST-SCL-14",
    nameZh: "0.1g 意式电子秤",
    nameEn: "0.1g Espresso Flow Scale",
    shortZh: "意式电子秤",
    shortEn: "Flow Scale",
    variantZh: "拉丝阳极银 · USB-C",
    variantEn: "Anodized Silver · USB-C",
    price: 112,
    swatch: "#008060",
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
    itemZh: "精准温控手冲壶 × 1",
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
];

export default function ShopifyPolarisLanding({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [selectedItemId, setSelectedItemId] = React.useState<string>("kettle");
  const [qty, setQty] = React.useState(1);
  const [orders, setOrders] = React.useState<SyncedOrder[]>(INITIAL_ORDERS);
  const [gmv, setGmv] = React.useState(18420.5);
  const [orderSeq, setOrderSeq] = React.useState(1053);

  const selectedItem =
    STOREFRONT_ITEMS.find((i) => i.id === selectedItemId) ?? STOREFRONT_ITEMS[0];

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
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, fulfilled: !o.fulfilled } : o))
    );
  };

  const capabilities = [
    {
      icon: ShoppingBag,
      title: isZh ? "高密度 IndexTable 订单流" : "High-Density IndexTable Orders",
      desc: isZh
        ? "冷静石灰画布叠加微斜面纯白卡片，支持批量打单、部分发货与五态语义徽章。"
        : "Calm stone canvas with micro-beveled white cards, batch labels, and 5-tone badges.",
    },
    {
      icon: Layers,
      title: isZh ? "多规格 SKU 变体矩阵" : "Multi-Variant SKU Matrix",
      desc: isZh
        ? "实时库存联动预警横幅与等宽货币数字（tabular-nums），百万级 SKU 依然井然有序。"
        : "Real-time stock alerts and tabular currency precision across multi-warehouse SKUs.",
    },
    {
      icon: Globe,
      title: isZh ? "全球结算与自动税务引擎" : "Global Payouts & Tax Rules",
      desc: isZh
        ? "内置 US/EU/APAC 税率规则与即时结算调度，兼顾企业级合规与商家极简操作。"
        : "Automated US/EU/APAC tax engines, instant payouts, and granular staff permissions.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--pol-bg)",
        color: "var(--pol-ink)",
        fontFamily: "var(--pol-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Admin-Style Navigation Header */}
      <header
        style={{
          backgroundColor: "var(--pol-surface)",
          borderColor: "var(--pol-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PolarisBagMark className="h-7 w-7" />
            <div className="leading-tight">
              <div className="text-sm font-semibold text-[var(--pol-ink-strong)]">
                {isZh ? "Kestrel Commerce" : "Kestrel Commerce"}
              </div>
              <div className="text-[11px] text-[var(--pol-ink-secondary)]">
                {isZh ? "Polaris 现代商家运营平台" : "Polaris Merchant Operating System"}
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-[13px] font-medium text-[var(--pol-ink-secondary)]">
            <span className="text-[var(--pol-ink-strong)]">
              {isZh ? "平台概览" : "Overview"}
            </span>
            <span>{isZh ? "订单履约" : "Fulfillment"}</span>
            <span>{isZh ? "全球收款" : "Payouts"}</span>
            <span>{isZh ? "开发文档" : "API"}</span>
          </nav>

          <div className="flex items-center gap-2">
            <PolarisButton variant="secondary" size="sm">
              {isZh ? "登录后台" : "Log in"}
            </PolarisButton>
            <PolarisButton variant="primary" size="sm">
              {isZh ? "免费开店" : "Start free trial"}
            </PolarisButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-10">
        {/* Hero Section */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="inline-flex flex-wrap items-center gap-2">
              <PolarisBadge tone="success" progress="complete">
                {isZh ? "实时前台 ↔ 后台同步" : "Live Storefront ↔ Admin Sync"}
              </PolarisBadge>
              <PolarisBadge tone="neutral">Polaris v13</PolarisBadge>
            </div>

            <h1 className="text-3xl leading-[1.14] font-bold tracking-[-0.03em] text-[var(--pol-ink-strong)] sm:text-4xl">
              {isZh
                ? "为高频商业运营打造的冷静秩序与触感后台"
                : "Calm tactile precision for every order, SKU, and payout."}
            </h1>

            <p className="text-[14.5px] leading-relaxed text-[var(--pol-ink-secondary)]">
              {isZh
                ? "在右侧前台模拟顾客下单，观察订单如何瞬时落入 Polaris 微斜面商家后台卡片，并实时刷新等宽 GMV 与履约状态。"
                : "Simulate a customer checkout in the storefront preview and watch the order land instantly inside the beveled Polaris Admin ledger with live tabular GMV."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <PolarisButton variant="primary" size="lg" onClick={simulateCheckout}>
                <PolarisIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "模拟一笔前台下单" : "Simulate live order"}</span>
              </PolarisButton>
              <PolarisButton variant="secondary" size="lg">
                <span>{isZh ? "探索后台工作台" : "Explore Admin"}</span>
                <PolarisIcon icon={ArrowRight} size="sm" />
              </PolarisButton>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <PolarisCard className="p-3">
                <div className="text-[11px] text-[var(--pol-ink-secondary)]">
                  {isZh ? "结账转化" : "Checkout"}
                </div>
                <div className="pol-tabular mt-1 text-base font-bold text-[var(--pol-ink-strong)]">
                  +15.4%
                </div>
              </PolarisCard>
              <PolarisCard className="p-3">
                <div className="text-[11px] text-[var(--pol-ink-secondary)]">
                  {isZh ? "可用性 SLA" : "Uptime SLA"}
                </div>
                <div className="pol-tabular mt-1 text-base font-bold text-[var(--pol-ink-strong)]">
                  99.99%
                </div>
              </PolarisCard>
              <PolarisCard className="p-3">
                <div className="text-[11px] text-[var(--pol-ink-secondary)]">
                  {isZh ? "全球币种" : "Currencies"}
                </div>
                <div className="pol-tabular mt-1 text-base font-bold text-[var(--pol-ink-strong)]">
                  135+
                </div>
              </PolarisCard>
            </div>
          </div>

          {/* Interactive Storefront-to-Admin Split Preview */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Left: Storefront Checkout Card */}
            <PolarisCard className="flex min-w-0 flex-col justify-between p-4 sm:p-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                  <div className="flex items-center gap-2">
                    <PolarisIcon
                      icon={Store}
                      size="sm"
                      className="text-[var(--pol-emerald)]"
                    />
                    <span className="text-xs font-semibold text-[var(--pol-ink-strong)]">
                      {isZh ? "线上店铺 · Storefront" : "Online Storefront"}
                    </span>
                  </div>
                  <span
                    style={{ fontFamily: "var(--pol-font-mono)" }}
                    className="text-[11px] text-[var(--pol-ink-muted)]"
                  >
                    kestrelgoods.shop
                  </span>
                </div>

                {/* Visual Product Swatch Tile */}
                <div
                  style={{
                    backgroundColor: "var(--pol-surface-secondary)",
                    borderColor: "var(--pol-border)",
                  }}
                  className="flex items-center justify-between gap-3 rounded-[10px] border p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      style={{ backgroundColor: selectedItem.swatch }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-white shadow-sm"
                    >
                      <PolarisIcon icon={Package} size="md" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-[var(--pol-ink-strong)]">
                        {isZh ? selectedItem.nameZh : selectedItem.nameEn}
                      </div>
                      <div className="truncate text-[11.5px] text-[var(--pol-ink-secondary)]">
                        {isZh ? selectedItem.variantZh : selectedItem.variantEn}
                      </div>
                    </div>
                  </div>
                  <div className="pol-tabular shrink-0 text-sm font-bold text-[var(--pol-ink-strong)]">
                    ${selectedItem.price}
                  </div>
                </div>

                {/* Variant Selector Pills */}
                <div className="space-y-1.5">
                  <div className="text-[11.5px] font-medium text-[var(--pol-ink-secondary)]">
                    {isZh ? "选择商品体验下单同步" : "Pick product to test checkout sync"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {STOREFRONT_ITEMS.map((item) => {
                      const active = item.id === selectedItemId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedItemId(item.id)}
                          style={{
                            backgroundColor: active
                              ? "var(--pol-brand)"
                              : "var(--pol-surface-secondary)",
                            color: active ? "var(--pol-brand-ink)" : "var(--pol-ink)",
                            borderColor: active
                              ? "var(--pol-brand)"
                              : "var(--pol-border)",
                          }}
                          className="pol-btn pol-focus cursor-pointer rounded-[7px] border px-2.5 py-1 text-xs font-medium"
                        >
                          {isZh ? item.shortZh : item.shortEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Qty Row */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--pol-ink-secondary)]">
                    {isZh ? "购买数量" : "Quantity"}
                  </span>
                  <div className="inline-flex items-center gap-1.5">
                    <PolarisButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </PolarisButton>
                    <span className="pol-tabular w-6 text-center font-semibold text-[var(--pol-ink-strong)]">
                      {qty}
                    </span>
                    <PolarisButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setQty((q) => Math.min(9, q + 1))}
                    >
                      +
                    </PolarisButton>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-[var(--pol-border)] pt-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--pol-ink-secondary)]">
                    {isZh ? "订单合计" : "Checkout total"}
                  </span>
                  <span className="pol-tabular text-sm font-bold text-[var(--pol-ink-strong)]">
                    ${(selectedItem.price * qty).toFixed(2)}
                  </span>
                </div>
                <PolarisButton
                  variant="emerald"
                  size="md"
                  className="w-full"
                  onClick={simulateCheckout}
                >
                  <PolarisIcon icon={CreditCard} size="sm" />
                  <span>
                    {isZh ? "立即支付并同步后台" : "Pay now & sync to Admin"}
                  </span>
                </PolarisButton>
              </div>
            </PolarisCard>

            {/* Right: Live Polaris Admin Feed Card */}
            <PolarisCard className="flex min-w-0 flex-col justify-between p-4 sm:p-5">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                  <div className="flex items-center gap-2">
                    <PolarisIcon
                      icon={BarChart3}
                      size="sm"
                      className="text-[var(--pol-ink-strong)]"
                    />
                    <span className="text-xs font-semibold text-[var(--pol-ink-strong)]">
                      {isZh ? "Polaris 商家后台" : "Polaris Admin Live"}
                    </span>
                  </div>
                  <PolarisBadge tone="info" progress="complete">
                    {isZh ? `${orders.length} 笔最新` : `${orders.length} live`}
                  </PolarisBadge>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--pol-surface-secondary)",
                    borderColor: "var(--pol-border)",
                  }}
                  className="rounded-[9px] border p-3"
                >
                  <PolarisMetricValue
                    label={isZh ? "实时净成交额 (USD)" : "Live Net GMV (USD)"}
                    value={`$${gmv.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}`}
                    delta={isZh ? "实时入账" : "Live"}
                    tone="success"
                  />
                </div>

                <div className="space-y-2">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      style={{
                        backgroundColor: order.justArrived
                          ? "var(--pol-success-bg)"
                          : "var(--pol-surface)",
                        borderColor: order.justArrived
                          ? "var(--pol-success-border)"
                          : "var(--pol-border)",
                      }}
                      className="pol-appear flex items-center justify-between gap-2 rounded-[8px] border px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{ fontFamily: "var(--pol-font-mono)" }}
                            className="text-xs font-semibold text-[var(--pol-ink-strong)]"
                          >
                            {order.id}
                          </span>
                          <span className="truncate text-[11.5px] text-[var(--pol-ink-secondary)]">
                            {isZh ? order.itemZh : order.itemEn}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <PolarisBadge
                            tone={order.fulfilled ? "success" : "attention"}
                            progress={order.fulfilled ? "complete" : "incomplete"}
                          >
                            {order.fulfilled
                              ? isZh
                                ? "已发货"
                                : "Fulfilled"
                              : isZh
                                ? "待发货"
                                : "Unfulfilled"}
                          </PolarisBadge>
                          <span className="pol-tabular text-[11.5px] font-semibold text-[var(--pol-ink)]">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <PolarisButton
                        variant={order.fulfilled ? "secondary" : "primary"}
                        size="sm"
                        onClick={() => toggleFulfill(order.id)}
                      >
                        <PolarisIcon
                          icon={order.fulfilled ? CheckCircle2 : Truck}
                          size="xs"
                        />
                        <span>
                          {order.fulfilled
                            ? isZh
                              ? "已发"
                              : "Done"
                            : isZh
                              ? "发货"
                              : "Ship"}
                        </span>
                      </PolarisButton>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--pol-border)] pt-2.5 text-[11px] text-[var(--pol-ink-muted)]">
                <span>{isZh ? "点击「发货」体验即时履约" : "Click Ship to fulfill inline"}</span>
                <span className="pol-tabular font-medium text-[var(--pol-emerald)]">
                  Webhook 42ms
                </span>
              </div>
            </PolarisCard>
          </div>
        </section>

        {/* Capability Grid */}
        <section className="grid gap-4 md:grid-cols-3">
          {capabilities.map((cap) => (
            <PolarisCard key={cap.title} className="min-w-0 space-y-2.5 p-5">
              <div
                style={{
                  backgroundColor: "var(--pol-surface-secondary)",
                  borderColor: "var(--pol-border)",
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border text-[var(--pol-ink-strong)]"
              >
                <PolarisIcon icon={cap.icon} size="md" />
              </div>
              <h2 className="text-[14.5px] font-semibold text-[var(--pol-ink-strong)]">
                {cap.title}
              </h2>
              <p className="text-[13px] leading-relaxed text-[var(--pol-ink-secondary)]">
                {cap.desc}
              </p>
            </PolarisCard>
          ))}
        </section>
      </main>
    </div>
  );
}
