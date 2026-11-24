import { Download, HardDrive, Heart, RotateCcw, ShoppingBag, Sparkles, Tag } from "lucide-react";
import * as React from "react";
import {
  KiboDockMark,
  NswActionLegend,
  NswAlert,
  NswBadge,
  NswButton,
  NswCard,
  NswIcon,
} from "../primitives";

type StoreCategory = "all" | "deals" | "coop" | "new";

interface StoreItem {
  id: string;
  title: { zh: string; en: string };
  category: Exclude<StoreCategory, "all">;
  price: number;
  originalPrice?: number;
  discountPct?: number;
  sizeGb: number;
  location: "microSD" | "System";
  status: "installed" | "downloading" | "available";
  progressPct?: number;
}

const CATALOG: StoreItem[] = [
  {
    id: "cloudrail",
    title: { zh: "云轨快线：群山铁道", en: "Cloudrail Express" },
    category: "new",
    price: 39.99,
    sizeGb: 4.8,
    location: "microSD",
    status: "downloading",
    progressPct: 68,
  },
  {
    id: "prism-kart",
    title: { zh: "棱镜卡丁车 极速版", en: "Prism Kart Turbo" },
    category: "deals",
    price: 34.99,
    originalPrice: 49.99,
    discountPct: 30,
    sizeGb: 6.4,
    location: "microSD",
    status: "installed",
  },
  {
    id: "starlight-kitchen",
    title: { zh: "星光厨房大作战", en: "Starlight Kitchen Co-op" },
    category: "coop",
    price: 19.99,
    originalPrice: 29.99,
    discountPct: 33,
    sizeGb: 2.1,
    location: "System",
    status: "installed",
  },
  {
    id: "breeze-island",
    title: { zh: "微风岛物语：灯笼工坊", en: "Breeze Island: Lantern Craft" },
    category: "coop",
    price: 44.99,
    sizeGb: 5.6,
    location: "microSD",
    status: "available",
  },
  {
    id: "acorn-rhythm",
    title: { zh: "橡果节奏大合奏 DX", en: "Acorn Rhythm DX" },
    category: "deals",
    price: 14.99,
    originalPrice: 24.99,
    discountPct: 40,
    sizeGb: 1.9,
    location: "System",
    status: "available",
  },
];

export default function NintendoSwitchStoreWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<StoreCategory>("all");
  const [wishlist, setWishlist] = React.useState<string[]>(["breeze-island"]);
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["cloudrail"]);

  const filtered =
    category === "all" ? CATALOG : CATALOG.filter((item) => item.category === category);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleDownload = (id: string) => {
    setQueuedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const categories: Array<{ id: StoreCategory; label: { zh: string; en: string } }> = [
    { id: "all", label: { zh: "精选推荐", en: "Featured" } },
    { id: "deals", label: { zh: "限时特惠", en: "Great Deals" } },
    { id: "coop", label: { zh: "同屏合作", en: "Co-op Picks" } },
    { id: "new", label: { zh: "近期新作", en: "Recent Releases" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nsw-bg)",
        color: "var(--nsw-ink)",
        fontFamily: "var(--nsw-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Digital Store Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: "var(--nsw-primary)",
                color: "var(--nsw-ink-on-primary)",
                borderRadius: "var(--nsw-radius-tile)",
              }}
              className="flex h-10 w-10 items-center justify-center"
            >
              <NswIcon icon={ShoppingBag} size="md" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[20px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
                {isZh ? "Kibō 数字商店与下载中心" : "Kibō Digital eShop & Downloads"}
              </h1>
              <div style={{ color: "var(--nsw-ink-muted)" }} className="text-[12px] font-semibold">
                {isZh
                  ? "即买即下 · 支持心愿单降价提醒与 microSD 存储管理"
                  : "Instant downloads · Wishlist sale alerts & microSD capacity monitor"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NswBadge tone="crimson" mono>
              <NswIcon icon={Heart} size="xs" />
              {wishlist.length} {isZh ? "心愿单" : "WISHLIST"}
            </NswBadge>
            <NswBadge tone="aqua" mono>
              <NswIcon icon={Download} size="xs" />
              {queuedIds.length} {isZh ? "队列中" : "ACTIVE"}
            </NswBadge>
          </div>
        </header>

        {/* Main Split Layout: Crimson Category Rail + Catalog & Storage */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Category Sidebar */}
          <aside className="space-y-4 lg:col-span-3">
            <NswCard bodyClassName="p-2.5 space-y-1.5">
              {categories.map((cat) => {
                const active = cat.id === category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat.id)}
                    style={{
                      backgroundColor: active ? "var(--nsw-primary)" : "transparent",
                      color: active ? "var(--nsw-ink-on-primary)" : "var(--nsw-ink)",
                      borderRadius: "var(--nsw-radius-md)",
                    }}
                    className="nsw-btn-motion nsw-focus-ring flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-[13.5px] font-extrabold"
                  >
                    <span>{isZh ? cat.label.zh : cat.label.en}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-current" />}
                  </button>
                );
              })}
            </NswCard>

            {/* microSD Capacity Meter Card */}
            <NswCard
              title={isZh ? "microSD 容量" : "microSD Storage"}
              subtitle="128 GB Card"
              bodyClassName="p-4 space-y-3"
            >
              <div className="flex items-center justify-between text-[12px] font-bold">
                <span style={{ color: "var(--nsw-ink-muted)" }}>
                  {isZh ? "可用空间" : "Free Space"}
                </span>
                <span
                  style={{ color: "var(--nsw-aqua-ink)", fontFamily: "var(--nsw-font-mono)" }}
                  className="nsw-tabular"
                >
                  74.2 GB
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--nsw-surface-elevated)",
                  borderRadius: "var(--nsw-radius-pill)",
                }}
                className="h-2.5 w-full overflow-hidden"
              >
                <div
                  style={{
                    width: "42%",
                    backgroundColor: "var(--nsw-aqua)",
                    borderRadius: "var(--nsw-radius-pill)",
                  }}
                  className="h-full"
                />
              </div>
              <div
                className="flex items-center gap-1.5 text-[11.5px] font-semibold"
                style={{ color: "var(--nsw-ink-muted)" }}
              >
                <NswIcon icon={HardDrive} size="xs" />
                <span>{isZh ? "优先下载至高速 microSD 卡" : "Default target: microSD card"}</span>
              </div>
            </NswCard>
          </aside>

          {/* Right Catalog Grid + Storage Breakdown Table */}
          <div className="space-y-5 lg:col-span-9">
            {filtered.length === 0 ? (
              <NswCard bodyClassName="p-6 text-center space-y-3">
                <p style={{ color: "var(--nsw-ink-muted)" }} className="text-[13.5px] font-bold">
                  {isZh ? "当前分类暂无软件" : "No titles in this filter."}
                </p>
                <NswButton variant="aqua" size="sm" onClick={() => setCategory("all")}>
                  <NswIcon icon={RotateCcw} size="xs" />
                  {isZh ? "查看全部推荐" : "Show All Featured"}
                </NswButton>
              </NswCard>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filtered.map((item) => {
                  const isWished = wishlist.includes(item.id);
                  const isQueued = queuedIds.includes(item.id) || item.status === "downloading";
                  return (
                    <NswCard
                      key={item.id}
                      bodyClassName="p-4 flex flex-col justify-between gap-3.5 h-full"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.discountPct ? (
                              <NswBadge tone="crimson" mono>
                                <NswIcon icon={Tag} size="xs" />-{item.discountPct}%
                              </NswBadge>
                            ) : (
                              <NswBadge tone="aqua">
                                <NswIcon icon={Sparkles} size="xs" />
                                {isZh ? "新作" : "NEW"}
                              </NswBadge>
                            )}
                            <NswBadge tone="neutral" mono>
                              {item.sizeGb.toFixed(1)} GB
                            </NswBadge>
                          </div>

                          <button
                            type="button"
                            aria-label={isZh ? "切换心愿单" : "Toggle wishlist"}
                            aria-pressed={isWished}
                            onClick={() => toggleWishlist(item.id)}
                            style={{
                              color: isWished ? "var(--nsw-primary-ink)" : "var(--nsw-ink-muted)",
                              backgroundColor: isWished
                                ? "var(--nsw-primary-soft)"
                                : "var(--nsw-surface-elevated)",
                              borderRadius: "var(--nsw-radius-pill)",
                            }}
                            className="nsw-btn-motion nsw-focus-ring flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center"
                          >
                            <NswIcon icon={Heart} size="xs" />
                          </button>
                        </div>

                        <h2 className="text-[15.5px] leading-snug font-extrabold">
                          {isZh ? item.title.zh : item.title.en}
                        </h2>

                        {isQueued && (
                          <div className="space-y-1">
                            <div className="flex justify-between font-mono text-[11px] font-bold">
                              <span style={{ color: "var(--nsw-aqua-ink)" }}>
                                {isZh ? "下载中..." : "Downloading..."}
                              </span>
                              <span className="nsw-tabular">{item.progressPct ?? 18}%</span>
                            </div>
                            <div
                              style={{
                                backgroundColor: "var(--nsw-surface-elevated)",
                                borderRadius: "var(--nsw-radius-pill)",
                              }}
                              className="h-2 w-full overflow-hidden"
                            >
                              <div
                                style={{
                                  width: `${item.progressPct ?? 18}%`,
                                  backgroundColor: "var(--nsw-aqua)",
                                }}
                                className="h-full"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div
                        style={{ borderColor: "var(--nsw-divider)" }}
                        className="flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <div className="flex items-baseline gap-2">
                          <span
                            style={{ fontFamily: "var(--nsw-font-mono)" }}
                            className="nsw-tabular text-[16px] font-extrabold"
                          >
                            ${item.price.toFixed(2)}
                          </span>
                          {item.originalPrice && (
                            <span
                              style={{
                                color: "var(--nsw-ink-muted)",
                                fontFamily: "var(--nsw-font-mono)",
                              }}
                              className="nsw-tabular text-[11.5px] line-through"
                            >
                              ${item.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>

                        {item.status === "installed" ? (
                          <NswBadge tone="success">{isZh ? "已安装" : "Installed"}</NswBadge>
                        ) : (
                          <NswButton
                            variant={isQueued ? "aqua" : "crimson"}
                            size="sm"
                            onClick={() => toggleDownload(item.id)}
                          >
                            <NswIcon icon={Download} size="xs" />
                            {isQueued
                              ? isZh
                                ? "排队中"
                                : "Queued"
                              : isZh
                                ? "立即下载"
                                : "Download"}
                          </NswButton>
                        )}
                      </div>
                    </NswCard>
                  );
                })}
              </div>
            )}

            {/* microSD & System Software Data Table */}
            <NswCard
              title={isZh ? "软件存储占用与队列明细" : "Software Storage & Queue Ledger"}
              subtitle={
                isZh
                  ? "支持归档节省空间并保留所有本地存档"
                  : "Archive anytime while preserving save data"
              }
              bodyClassName="p-0"
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--nsw-surface-elevated)",
                        color: "var(--nsw-ink-muted)",
                        fontFamily: "var(--nsw-font-mono)",
                      }}
                      className="text-[10.5px] uppercase"
                    >
                      <th className="px-4 py-2.5 font-bold">{isZh ? "软件名称" : "TITLE"}</th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "存储位置" : "TARGET"}</th>
                      <th className="px-4 py-2.5 text-right font-bold">{isZh ? "体积" : "SIZE"}</th>
                      <th className="px-4 py-2.5 text-right font-bold">
                        {isZh ? "状态" : "STATUS"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--nsw-divider)" }}>
                    {CATALOG.map((row) => {
                      const queued = queuedIds.includes(row.id) || row.status === "downloading";
                      return (
                        <tr key={row.id} style={{ borderColor: "var(--nsw-divider)" }}>
                          <td className="px-4 py-2.5 font-bold whitespace-nowrap">
                            {isZh ? row.title.zh : row.title.en}
                          </td>
                          <td
                            style={{
                              color: "var(--nsw-ink-muted)",
                              fontFamily: "var(--nsw-font-mono)",
                            }}
                            className="px-4 py-2.5 text-[11.5px] whitespace-nowrap"
                          >
                            {row.location}
                          </td>
                          <td
                            style={{ fontFamily: "var(--nsw-font-mono)" }}
                            className="nsw-tabular px-4 py-2.5 text-right font-bold whitespace-nowrap"
                          >
                            {row.sizeGb.toFixed(1)} GB
                          </td>
                          <td className="px-4 py-2.5 text-right whitespace-nowrap">
                            {row.status === "installed" ? (
                              <NswBadge tone="success">{isZh ? "已安装" : "Installed"}</NswBadge>
                            ) : queued ? (
                              <NswBadge tone="aqua">{isZh ? "下载中" : "Downloading"}</NswBadge>
                            ) : (
                              <NswBadge tone="neutral">{isZh ? "未购买" : "Store"}</NswBadge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </NswCard>

            <NswAlert
              tone="aqua"
              title={isZh ? "休眠自动下载已开启" : "Sleep-Mode Auto Download Active"}
            >
              <span className="inline-flex items-center gap-1.5">
                <KiboDockMark className="h-4 w-4" />
                <span>
                  {isZh
                    ? "合上掌机进入休眠后仍会以 42.8 MB/s 完成剩余软件与更新包下载。"
                    : "Downloads continue silently at up to 42.8 MB/s while the console rests in Sleep Mode."}
                </span>
              </span>
            </NswAlert>
          </div>
        </div>

        <NswActionLegend
          leftNote="KIBŌ ESHOP · DIGITAL"
          items={[
            { keyCap: "Y", label: isZh ? "切换分类" : "Category" },
            { keyCap: "X", label: isZh ? "加入心愿单" : "Wishlist" },
            { keyCap: "A", label: isZh ? "确认购买" : "Select" },
          ]}
        />
      </div>
    </div>
  );
}
