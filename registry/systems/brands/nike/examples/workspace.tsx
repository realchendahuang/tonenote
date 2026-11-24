import { Flame, RotateCcw, Search, ShoppingBag, Sparkles } from "lucide-react";
import * as React from "react";
import {
  NKE_COLORWAYS,
  NkeBadge,
  NkeButton,
  type NkeColorway,
  NkeIcon,
  NkePlinthCard,
  NkeSneakerIllustration,
  StrideLabMark,
} from "../primitives";

type FootwearCategory = "all" | "racing" | "trail" | "training" | "drop";

interface CatalogShoe {
  id: string;
  name: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  category: Exclude<FootwearCategory, "all">;
  priceUsd: number;
  badge?: { tone: "volt" | "infrared" | "positive"; zh: string; en: string };
  colorways: NkeColorway[];
}

const CATALOG_SHOES: CatalogShoe[] = [
  {
    id: "SL-01",
    name: { zh: "Aero-Carbon 01 竞速版", en: "Aero-Carbon 01 Proto" },
    subtitle: { zh: "马拉松全掌碳板跑鞋", en: "Marathon Carbon Racer" },
    category: "racing",
    priceUsd: 245,
    badge: { tone: "volt", zh: "会员首发", en: "VOLT DROP" },
    colorways: [NKE_COLORWAYS[0], NKE_COLORWAYS[2], NKE_COLORWAYS[1]],
  },
  {
    id: "SL-02",
    name: { zh: "Infrared Sprint 400", en: "Infrared Sprint 400" },
    subtitle: { zh: "短距离场内爆发跑鞋", en: "Track Tempo Limited" },
    category: "drop",
    priceUsd: 255,
    badge: { tone: "infrared", zh: "限量抽签", en: "LIMITED" },
    colorways: [NKE_COLORWAYS[1], NKE_COLORWAYS[0]],
  },
  {
    id: "SL-03",
    name: { zh: "Apex Ridge Terra", en: "Apex Ridge Terra" },
    subtitle: { zh: "全地形山地越野跑鞋", en: "All-Terrain Trail" },
    category: "trail",
    priceUsd: 185,
    badge: { tone: "positive", zh: "现货速发", en: "IN STOCK" },
    colorways: [NKE_COLORWAYS[2], NKE_COLORWAYS[3]],
  },
  {
    id: "SL-04",
    name: { zh: "Tempo Glide Knit", en: "Tempo Glide Knit" },
    subtitle: { zh: "日常节奏训练缓震鞋", en: "Daily Tempo Trainer" },
    category: "training",
    priceUsd: 160,
    colorways: [NKE_COLORWAYS[3], NKE_COLORWAYS[0], NKE_COLORWAYS[2]],
  },
  {
    id: "SL-05",
    name: { zh: "Velocity Cage Zero", en: "Velocity Cage Zero" },
    subtitle: { zh: "力量与敏捷综合训练", en: "Agility Metcon" },
    category: "training",
    priceUsd: 150,
    colorways: [NKE_COLORWAYS[2], NKE_COLORWAYS[1]],
  },
  {
    id: "SL-06",
    name: { zh: "Obsidian Ultra 50K", en: "Obsidian Ultra 50K" },
    subtitle: { zh: "长距离超马碳板越野", en: "Ultra Trail Carbon" },
    category: "trail",
    priceUsd: 220,
    badge: { tone: "infrared", zh: "仅剩少量", en: "LOW STOCK" },
    colorways: [NKE_COLORWAYS[0], NKE_COLORWAYS[2]],
  },
];

export default function NikeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<FootwearCategory>("all");
  const [query, setQuery] = React.useState("");
  const [cardCwIndex, setCardCwIndex] = React.useState<Record<string, number>>({});
  const [bagItems, setBagItems] = React.useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const visible = CATALOG_SHOES.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (!q) return true;
    return `${item.id} ${item.name.zh} ${item.name.en} ${item.subtitle.zh} ${item.subtitle.en}`
      .toLowerCase()
      .includes(q);
  });

  const resetCatalog = () => {
    setCategory("all");
    setQuery("");
  };

  const tabs: { id: FootwearCategory; label: { zh: string; en: string } }[] = [
    { id: "all", label: { zh: "全部鞋款", en: "All Footwear" } },
    { id: "racing", label: { zh: "马拉松竞速", en: "Racing" } },
    { id: "drop", label: { zh: "限量发售", en: "Drop Exclusives" } },
    { id: "trail", label: { zh: "山地越野", en: "Trail" } },
    { id: "training", label: { zh: "日常训练", en: "Training" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Catalog Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <StrideLabMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--nke-font-mono)", color: "var(--nke-ink-muted)" }}
                className="text-xs font-bold uppercase tracking-wider"
              >
                {isZh ? "STRIDE LAB 2026 画廊目录" : "STRIDE LAB 2026 ARCHIVE"}
              </span>
            </div>
            <h1 className="nke-display-shout text-4xl font-black sm:text-5xl">
              {isZh ? "竞速与训练鞋款墙" : "PERFORMANCE FOOTWEAR WALL"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NkeBadge tone="plinth">
              <span className="nke-tabular">
                {visible.length} {isZh ? "款在售" : "MODELS"}
              </span>
            </NkeBadge>
            <NkeButton variant="solid" size="sm">
              <NkeIcon icon={ShoppingBag} size="xs" />
              <span className="nke-tabular">
                {isZh ? `已选 (${bagItems.length})` : `Bag (${bagItems.length})`}
              </span>
            </NkeButton>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  style={{
                    backgroundColor: active ? "var(--nke-cta-bg)" : "var(--nke-bg-plinth)",
                    color: active ? "var(--nke-cta-ink)" : "var(--nke-ink)",
                  }}
                  className="nke-pill-motion cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none"
                >
                  {tab.label[locale]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <span
              style={{ color: "var(--nke-ink-muted)" }}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
            >
              <NkeIcon icon={Search} size="xs" />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={isZh ? "搜索鞋款名称或用途" : "Search silhouette or category"}
              placeholder={isZh ? "搜索鞋款、碳板、越野…" : "Search carbon, trail, sprint…"}
              style={{
                backgroundColor: "var(--nke-bg-plinth)",
                borderColor: "var(--nke-border-strong)",
                color: "var(--nke-ink)",
              }}
              className="nke-input-ring w-full rounded-full border py-2 pr-4 pl-9 text-xs font-medium outline-none"
            />
          </div>
        </div>

        {/* Gallery Grid OR Empty-State Recovery */}
        {visible.length === 0 ? (
          <NkePlinthCard
            plinth
            className="flex flex-col items-center justify-center space-y-3 border-dashed px-6 py-14 text-center"
          >
            <span
              style={{
                backgroundColor: "var(--nke-volt)",
                color: "var(--nke-ink-on-volt)",
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full"
            >
              <NkeIcon icon={Sparkles} size="lg" />
            </span>
            <div className="space-y-1">
              <h2
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-xl font-extrabold uppercase"
              >
                {isZh ? "未找到匹配的鞋款轮廓" : "NO MATCHING SILHOUETTES"}
              </h2>
              <p style={{ color: "var(--nke-ink-secondary)" }} className="max-w-sm text-xs">
                {isZh
                  ? "当前搜索词或品类筛选下没有可展示的鞋款，点击下方按钮一键重置画廊筛选。"
                  : "Zero silhouettes matched your current search or category filter. Reset filters to restore the full wall."}
              </p>
            </div>
            <NkeButton variant="solid" size="sm" onClick={resetCatalog}>
              <NkeIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置目录筛选" : "Reset catalog filters"}</span>
            </NkeButton>
          </NkePlinthCard>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((shoe) => {
              const activeCw = shoe.colorways[cardCwIndex[shoe.id] ?? 0] ?? shoe.colorways[0];
              const inBag = bagItems.includes(shoe.id);
              return (
                <NkePlinthCard key={shoe.id} className="min-w-0 overflow-hidden p-4">
                  {/* Stark Plinth Area */}
                  <div
                    style={{
                      backgroundColor: "var(--nke-bg-plinth)",
                      borderRadius: "var(--nke-radius-sm)",
                    }}
                    className="relative p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          fontFamily: "var(--nke-font-mono)",
                          color: "var(--nke-ink-muted)",
                        }}
                        className="text-[10px] font-bold"
                      >
                        {shoe.id}
                      </span>
                      {shoe.badge ? (
                        <NkeBadge tone={shoe.badge.tone}>
                          {shoe.badge.tone === "infrared" ? (
                            <NkeIcon icon={Flame} size="xs" />
                          ) : null}
                          <span>{shoe.badge[locale]}</span>
                        </NkeBadge>
                      ) : null}
                    </div>
                    <div className="py-3">
                      <NkeSneakerIllustration colorway={activeCw} className="h-28 w-full" />
                    </div>
                  </div>

                  {/* Card Footer Info */}
                  <div className="mt-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-extrabold">{shoe.name[locale]}</h3>
                        <p style={{ color: "var(--nke-ink-muted)" }} className="truncate text-xs">
                          {shoe.subtitle[locale]}
                        </p>
                      </div>
                      <span
                        style={{ fontFamily: "var(--nke-font-mono)" }}
                        className="nke-tabular shrink-0 text-sm font-extrabold"
                      >
                        ${shoe.priceUsd}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {shoe.colorways.map((cw, idx) => {
                          const selected = (cardCwIndex[shoe.id] ?? 0) === idx;
                          return (
                            <button
                              key={cw.id}
                              type="button"
                              aria-label={cw.name[locale]}
                              onClick={() =>
                                setCardCwIndex((prev) => ({ ...prev, [shoe.id]: idx }))
                              }
                              style={{
                                backgroundColor: cw.swatch,
                                borderColor: selected
                                  ? "var(--nke-ink)"
                                  : "var(--nke-border-strong)",
                              }}
                              className={`nke-pill-motion h-5 w-5 cursor-pointer rounded-full border-2 ${
                                selected ? "scale-110" : ""
                              }`}
                            />
                          );
                        })}
                      </div>
                      <NkeButton
                        variant={inBag ? "volt" : "solid"}
                        size="sm"
                        onClick={() =>
                          setBagItems((prev) =>
                            prev.includes(shoe.id)
                              ? prev.filter((id) => id !== shoe.id)
                              : [...prev, shoe.id]
                          )
                        }
                      >
                        <span>
                          {inBag
                            ? isZh
                              ? "已在袋中"
                              : "In Bag"
                            : isZh
                              ? "加入购物袋"
                              : "Quick Add"}
                        </span>
                      </NkeButton>
                    </div>
                  </div>
                </NkePlinthCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
