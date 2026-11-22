import * as React from "react";
import {
  Bold,
  Check,
  Image,
  Italic,
  List,
  Minus,
  Package,
  Plus,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  PolarisBadge,
  PolarisBanner,
  PolarisButton,
  PolarisCard,
  PolarisIcon,
  PolarisSwitch,
  type PolarisTone,
} from "../primitives";

interface VariantRow {
  sku: string;
  optionZh: string;
  optionEn: string;
  price: number;
  stock: number;
  warehouseZh: string;
  warehouseEn: string;
  swatch: string;
}

const INITIAL_VARIANTS: VariantRow[] = [
  {
    sku: "KST-KTL-BLK-09",
    optionZh: "哑光炭黑 / 0.9L",
    optionEn: "Matte Charcoal / 0.9L",
    price: 168,
    stock: 4,
    warehouseZh: "上海保税仓",
    warehouseEn: "Portland Hub",
    swatch: "#303030",
  },
  {
    sku: "KST-KTL-STN-09",
    optionZh: "暖石灰 / 0.9L",
    optionEn: "Warm Stone / 0.9L",
    price: 168,
    stock: 28,
    warehouseZh: "上海保税仓",
    warehouseEn: "Portland Hub",
    swatch: "#b8b2a6",
  },
  {
    sku: "KST-KTL-EMR-06",
    optionZh: "森屿绿 / 0.6L",
    optionEn: "Forest Emerald / 0.6L",
    price: 148,
    stock: 0,
    warehouseZh: "东京直邮仓",
    warehouseEn: "Austin Hub",
    swatch: "#008060",
  },
  {
    sku: "KST-KTL-COP-09",
    optionZh: "拉丝暖铜 / 0.9L",
    optionEn: "Brushed Copper / 0.9L",
    price: 192,
    stock: 15,
    warehouseZh: "上海保税仓",
    warehouseEn: "Portland Hub",
    swatch: "#b86b42",
  },
];

export default function ShopifyPolarisContentEditor({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [title, setTitle] = React.useState(
    isZh
      ? "Kestrel 精准温控手冲壶 Pro (PID 恒温版)"
      : "Kestrel Precision Pour-Over Kettle Pro (PID Edition)"
  );
  const [description, setDescription] = React.useState(
    isZh
      ? "采用 0.1℃ PID 恒温底座与 60° 鹅颈细口壶嘴，适配精品手冲与精品茶萃取。机身覆有哑光防指纹石感涂层，支持一键定时保温。"
      : "Engineered with a 0.1°C PID base and counterbalanced gooseneck spout for pour-over coffee and loose-leaf tea. Matte stone finish resists fingerprints."
  );
  const [status, setStatus] = React.useState<"active" | "draft">("active");
  const [channelOnline, setChannelOnline] = React.useState(true);
  const [channelPos, setChannelPos] = React.useState(true);
  const [channelB2B, setChannelB2B] = React.useState(false);
  const [variants, setVariants] = React.useState<VariantRow[]>(INITIAL_VARIANTS);
  const [savedNotice, setSavedNotice] = React.useState(false);

  React.useEffect(() => {
    setTitle(
      isZh
        ? "Kestrel 精准温控手冲壶 Pro (PID 恒温版)"
        : "Kestrel Precision Pour-Over Kettle Pro (PID Edition)"
    );
    setDescription(
      isZh
        ? "采用 0.1℃ PID 恒温底座与 60° 鹅颈细口壶嘴，适配精品手冲与精品茶萃取。机身覆有哑光防指纹石感涂层，支持一键定时保温。"
        : "Engineered with a 0.1°C PID base and counterbalanced gooseneck spout for pour-over coffee and loose-leaf tea. Matte stone finish resists fingerprints."
    );
  }, [isZh]);

  const adjustStock = (sku: string, delta: number) => {
    setVariants((prev) =>
      prev.map((v) =>
        v.sku === sku ? { ...v, stock: Math.max(0, v.stock + delta) } : v
      )
    );
    setSavedNotice(false);
  };

  const restockOutOfStock = () => {
    setVariants((prev) =>
      prev.map((v) => (v.stock < 10 ? { ...v, stock: v.stock + 20 } : v))
    );
    setSavedNotice(true);
  };

  const outOfStockCount = variants.filter((v) => v.stock === 0).length;
  const lowStockCount = variants.filter((v) => v.stock > 0 && v.stock <= 6).length;
  const totalInventory = variants.reduce((sum, v) => sum + v.stock, 0);

  const stockTone = (qty: number): { tone: PolarisTone; label: string } => {
    if (qty === 0) return { tone: "critical", label: isZh ? "已售罄" : "Out of stock" };
    if (qty <= 6) return { tone: "warning", label: isZh ? "低库存" : "Low stock" };
    return { tone: "success", label: isZh ? "库存充足" : "In stock" };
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
        {/* Sticky Save Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <h1 className="truncate text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)]">
              {isZh ? "编辑商品与库存变体" : "Edit product & variants"}
            </h1>
            <PolarisBadge
              tone={status === "active" ? "success" : "info"}
              progress="complete"
            >
              {status === "active"
                ? isZh
                  ? "在售 Active"
                  : "Active"
                : isZh
                  ? "草稿 Draft"
                  : "Draft"}
            </PolarisBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PolarisButton
              variant="secondary"
              size="md"
              onClick={() => setStatus((s) => (s === "active" ? "draft" : "active"))}
            >
              {status === "active"
                ? isZh
                  ? "转为草稿"
                  : "Set as draft"
                : isZh
                  ? "上架销售"
                  : "Publish active"}
            </PolarisButton>
            <PolarisButton
              variant="primary"
              size="md"
              onClick={() => setSavedNotice(true)}
            >
              <PolarisIcon icon={Check} size="sm" />
              <span>{isZh ? "保存商品" : "Save product"}</span>
            </PolarisButton>
          </div>
        </div>

        {/* Dynamic Low / Out of Stock Banners */}
        {outOfStockCount > 0 ? (
          <PolarisBanner
            tone="critical"
            title={
              isZh
                ? `有 ${outOfStockCount} 个 SKU 已售罄，${lowStockCount} 个 SKU 库存告急`
                : `${outOfStockCount} variant(s) out of stock, ${lowStockCount} running low`
            }
            actionLabel={isZh ? "一键为低库存补货 +20" : "Quick restock low SKUs (+20)"}
            onAction={restockOutOfStock}
          >
            {isZh
              ? "售罄变体在前台将自动置灰并停止加购。你可以下方逐行微调数量或直接点击补货按钮。"
              : "Out-of-stock variants are hidden from instant checkout. Adjust quantities inline below or trigger a quick restock."}
          </PolarisBanner>
        ) : savedNotice ? (
          <PolarisBanner
            tone="success"
            title={
              isZh
                ? "商品信息与全渠道 SKU 库存已保存同步"
                : "Product details and variant inventory synced across all channels"
            }
            onDismiss={() => setSavedNotice(false)}
          />
        ) : null}

        {/* Two-Column Polaris Merchandising Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Primary Editor Column */}
          <main className="min-w-0 space-y-5 lg:col-span-8">
            {/* Title & Description Card */}
            <PolarisCard className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "商品标题" : "Title"}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setSavedNotice(false);
                  }}
                  style={{
                    backgroundColor: "var(--pol-surface)",
                    borderColor: "var(--pol-border-input)",
                    color: "var(--pol-ink-strong)",
                  }}
                  className="pol-focus h-9 w-full rounded-[8px] border px-3 text-[13.5px] font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "商品描述" : "Description"}
                  </label>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--pol-link)]">
                    <PolarisIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "支持结构化卖点" : "Structured rich text"}</span>
                  </span>
                </div>

                <div
                  style={{ borderColor: "var(--pol-border-input)" }}
                  className="overflow-hidden rounded-[8px] border"
                >
                  <div
                    style={{
                      backgroundColor: "var(--pol-surface-secondary)",
                      borderColor: "var(--pol-border)",
                    }}
                    className="flex flex-wrap items-center gap-1 border-b px-2.5 py-1.5 text-[var(--pol-ink-secondary)]"
                  >
                    {[Bold, Italic, List, Image].map((Icon, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label="Format text"
                        className="pol-btn pol-focus cursor-pointer rounded-[6px] p-1.5 hover:bg-[var(--pol-surface-selected)] hover:text-[var(--pol-ink-strong)]"
                      >
                        <PolarisIcon icon={Icon} size="xs" />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setSavedNotice(false);
                    }}
                    style={{
                      backgroundColor: "var(--pol-surface)",
                      color: "var(--pol-ink)",
                    }}
                    className="pol-focus block w-full resize-none p-3 text-[13px] leading-relaxed"
                  />
                </div>
              </div>
            </PolarisCard>

            {/* Rich Inventory Variant Matrix */}
            <PolarisCard className="min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--pol-border)] px-5 py-3.5">
                <div>
                  <h2 className="text-[14.5px] font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "多规格库存变体矩阵 (Variants)" : "Inventory Variant Matrix"}
                  </h2>
                  <p className="text-xs text-[var(--pol-ink-secondary)]">
                    {isZh
                      ? `共 ${variants.length} 个变体 · 可售总库存 ${totalInventory} 件`
                      : `${variants.length} variants · ${totalInventory} total available units`}
                  </p>
                </div>
                <PolarisButton variant="secondary" size="sm" onClick={restockOutOfStock}>
                  <PolarisIcon icon={Plus} size="xs" />
                  <span>{isZh ? "低库存补货 +20" : "Restock low +20"}</span>
                </PolarisButton>
              </div>

              <div className="w-full min-w-0 overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pol-surface-secondary)",
                        borderColor: "var(--pol-border)",
                        color: "var(--pol-ink-secondary)",
                      }}
                      className="border-b text-[11.5px] font-medium"
                    >
                      <th className="px-4 py-2.5">{isZh ? "规格 / SKU" : "Variant / SKU"}</th>
                      <th className="px-2 py-2.5">{isZh ? "发货仓" : "Location"}</th>
                      <th className="px-2 py-2.5 text-right">{isZh ? "售价" : "Price"}</th>
                      <th className="px-2 py-2.5">{isZh ? "库存状态" : "Status"}</th>
                      <th className="px-4 py-2.5 text-right">{isZh ? "可用库存" : "Available"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {variants.map((v) => {
                      const s = stockTone(v.stock);
                      return (
                        <tr
                          key={v.sku}
                          style={{ borderColor: "var(--pol-border-secondary)" }}
                          className="pol-row border-b last:border-b-0"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <span
                                style={{ backgroundColor: v.swatch }}
                                className="h-6 w-6 shrink-0 rounded-[6px] border border-black/15"
                              />
                              <div className="min-w-0">
                                <div className="font-medium text-[var(--pol-ink-strong)] whitespace-nowrap">
                                  {isZh ? v.optionZh : v.optionEn}
                                </div>
                                <div
                                  style={{ fontFamily: "var(--pol-font-mono)" }}
                                  className="text-[11px] text-[var(--pol-ink-muted)]"
                                >
                                  {v.sku}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-2 py-3 text-xs text-[var(--pol-ink-secondary)] whitespace-nowrap">
                            {isZh ? v.warehouseZh : v.warehouseEn}
                          </td>
                          <td className="pol-tabular px-2 py-3 text-right font-semibold text-[var(--pol-ink-strong)] whitespace-nowrap">
                            ${v.price.toFixed(2)}
                          </td>
                          <td className="px-2 py-3">
                            <PolarisBadge tone={s.tone} progress="complete">
                              {s.label}
                            </PolarisBadge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <PolarisButton
                                variant="secondary"
                                size="sm"
                                aria-label={`Decrease stock for ${v.sku}`}
                                onClick={() => adjustStock(v.sku, -1)}
                              >
                                <PolarisIcon icon={Minus} size="xs" />
                              </PolarisButton>
                              <span className="pol-tabular w-8 text-center text-[13px] font-semibold text-[var(--pol-ink-strong)]">
                                {v.stock}
                              </span>
                              <PolarisButton
                                variant="secondary"
                                size="sm"
                                aria-label={`Increase stock for ${v.sku}`}
                                onClick={() => adjustStock(v.sku, 1)}
                              >
                                <PolarisIcon icon={Plus} size="xs" />
                              </PolarisButton>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </PolarisCard>
          </main>

          {/* Right Merchandising Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <PolarisCard className="space-y-3.5 p-5">
              <h2 className="text-[14px] font-semibold text-[var(--pol-ink-strong)]">
                {isZh ? "销售渠道发布" : "Publishing Channels"}
              </h2>
              <div className="space-y-3 text-[13px]">
                <label className="flex cursor-pointer items-center justify-between gap-2">
                  <div>
                    <div className="font-medium text-[var(--pol-ink-strong)]">
                      {isZh ? "在线独立站" : "Online Store"}
                    </div>
                    <div className="text-[11.5px] text-[var(--pol-ink-secondary)]">
                      kestrelgoods.shop
                    </div>
                  </div>
                  <PolarisSwitch
                    checked={channelOnline}
                    onChange={setChannelOnline}
                    ariaLabel="Toggle Online Store channel"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-2 border-t border-[var(--pol-border-secondary)] pt-3">
                  <div>
                    <div className="font-medium text-[var(--pol-ink-strong)]">
                      {isZh ? "线下门店 POS" : "Point of Sale"}
                    </div>
                    <div className="text-[11.5px] text-[var(--pol-ink-secondary)]">
                      {isZh ? "3 家体验店同步" : "3 retail locations"}
                    </div>
                  </div>
                  <PolarisSwitch
                    checked={channelPos}
                    onChange={setChannelPos}
                    ariaLabel="Toggle POS channel"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-2 border-t border-[var(--pol-border-secondary)] pt-3">
                  <div>
                    <div className="font-medium text-[var(--pol-ink-strong)]">
                      {isZh ? "B2B 批发目录" : "B2B Catalog"}
                    </div>
                    <div className="text-[11.5px] text-[var(--pol-ink-secondary)]">
                      {isZh ? "净额 30 天账期" : "Net 30 wholesale"}
                    </div>
                  </div>
                  <PolarisSwitch
                    checked={channelB2B}
                    onChange={setChannelB2B}
                    ariaLabel="Toggle B2B channel"
                  />
                </label>
              </div>
            </PolarisCard>

            <PolarisCard className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <PolarisIcon icon={Tag} size="sm" className="text-[var(--pol-ink-secondary)]" />
                <h2 className="text-[14px] font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "商品归类与标签" : "Product organization"}
                </h2>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--pol-ink-secondary)]">
                    {isZh ? "品类" : "Category"}
                  </span>
                  <span className="font-medium text-[var(--pol-ink-strong)]">
                    {isZh ? "手冲咖啡器具" : "Coffee Brewing Gear"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--pol-ink-secondary)]">
                    {isZh ? "品牌商" : "Vendor"}
                  </span>
                  <span className="font-medium text-[var(--pol-ink-strong)]">
                    Kestrel Workshop
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["PID", "Pour-Over", "Flagship", "2026"].map((tag) => (
                  <PolarisBadge key={tag} tone="neutral">
                    {tag}
                  </PolarisBadge>
                ))}
              </div>
            </PolarisCard>

            <PolarisCard subdued className="flex items-center gap-3 p-4">
              <PolarisIcon icon={Package} size="lg" className="text-[var(--pol-emerald)]" />
              <div className="min-w-0 text-xs leading-relaxed text-[var(--pol-ink-secondary)]">
                {isZh
                  ? "库存同步延迟 < 180ms，已开启跨仓超卖保护锁。"
                  : "Inventory sync latency < 180ms with oversell lock protection active."}
              </div>
            </PolarisCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
